package auth

import (
	"crypto/hmac"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"encoding/json"
	"errors"
	"net"
	"net/http"
	"strings"
	"sync"
	"time"
)

const (
	SessionCookieName   = "life_dvr_session"
	SettingsTokenHeader = "X-Settings-Token"
	ScopeSession        = "session"
	ScopeSettings       = "settings"
)

// Claims represents the signed session payload.
type Claims struct {
	User  string `json:"usr"`
	Scope string `json:"scp,omitempty"`
	Exp   int64  `json:"exp"`
}

// Manager provides stateless HMAC-SHA256 token auth and login rate limiting.
type Manager struct {
	username     string
	password     string
	secret       []byte
	cookieSecure bool
	ttl          time.Duration

	mu       sync.Mutex
	attempts map[string]*rateBucket
}

type rateBucket struct {
	fails   int
	resetAt time.Time
}

// NewManager creates an auth Manager.
func NewManager(username, password string, secret []byte, cookieSecure bool, ttl time.Duration) *Manager {
	if ttl <= 0 {
		ttl = 24 * time.Hour
	}
	return &Manager{
		username:     username,
		password:     password,
		secret:       append([]byte(nil), secret...),
		cookieSecure: cookieSecure,
		ttl:          ttl,
		attempts:     make(map[string]*rateBucket),
	}
}

// AllowAttempt checks and tracks failed login attempts by client IP.
func (m *Manager) AllowAttempt(ip string) bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	now := time.Now()
	b, ok := m.attempts[ip]
	if !ok || now.After(b.resetAt) {
		return true
	}
	return b.fails < 10
}

// RecordResult updates rate limit state after a login attempt.
func (m *Manager) RecordResult(ip string, success bool) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if success {
		delete(m.attempts, ip)
		return
	}
	now := time.Now()
	b, ok := m.attempts[ip]
	if !ok || now.After(b.resetAt) {
		m.attempts[ip] = &rateBucket{fails: 1, resetAt: now.Add(time.Minute)}
		return
	}
	b.fails++
}

// VerifyCredentials checks username/password in constant time.
func (m *Manager) VerifyCredentials(user, pass string) bool {
	uOk := subtle.ConstantTimeCompare([]byte(user), []byte(m.username)) == 1
	pOk := subtle.ConstantTimeCompare([]byte(pass), []byte(m.password)) == 1
	return uOk && pOk
}

// VerifyPassword checks the application password in constant time.
func (m *Manager) VerifyPassword(pass string) bool {
	return subtle.ConstantTimeCompare([]byte(pass), []byte(m.password)) == 1
}

func (m *Manager) issueScopedToken(user, scope string, ttl time.Duration) (string, time.Time, error) {
	exp := time.Now().Add(ttl)
	claims := Claims{User: user, Scope: scope, Exp: exp.Unix()}
	raw, err := json.Marshal(claims)
	if err != nil {
		return "", time.Time{}, err
	}
	payload := base64.RawURLEncoding.EncodeToString(raw)
	sig := m.sign(payload)
	return payload + "." + sig, exp, nil
}

// IssueToken creates a signed compact session token and expiration timestamp.
func (m *Manager) IssueToken(user string) (string, time.Time, error) {
	return m.issueScopedToken(user, ScopeSession, m.ttl)
}

// IssueSettingsToken creates a short-lived signed token scoped exclusively to DVR settings access.
func (m *Manager) IssueSettingsToken(user string, ttl time.Duration) (string, time.Time, error) {
	if ttl <= 0 {
		ttl = 15 * time.Minute
	}
	return m.issueScopedToken(user, ScopeSettings, ttl)
}

// VerifySettingsToken validates signature, expiration, and settings scope.
func (m *Manager) VerifySettingsToken(token string) (*Claims, error) {
	c, err := m.VerifyToken(token)
	if err != nil {
		return nil, err
	}
	if c.Scope != ScopeSettings {
		return nil, errors.New("invalid token scope")
	}
	return c, nil
}

// VerifyToken validates signature and expiration.
func (m *Manager) VerifyToken(token string) (*Claims, error) {
	parts := strings.Split(token, ".")
	if len(parts) != 2 {
		return nil, errors.New("invalid token format")
	}
	expected := m.sign(parts[0])
	if subtle.ConstantTimeCompare([]byte(parts[1]), []byte(expected)) != 1 {
		return nil, errors.New("invalid token signature")
	}
	raw, err := base64.RawURLEncoding.DecodeString(parts[0])
	if err != nil {
		return nil, err
	}
	var c Claims
	if err := json.Unmarshal(raw, &c); err != nil {
		return nil, err
	}
	if time.Now().Unix() > c.Exp {
		return nil, errors.New("token expired")
	}
	return &c, nil
}

func (m *Manager) sign(payload string) string {
	mac := hmac.New(sha256.New, m.secret)
	_, _ = mac.Write([]byte(payload))
	return base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
}

// SetCookie writes the HttpOnly session cookie.
func (m *Manager) SetCookie(w http.ResponseWriter, token string, exp time.Time) {
	http.SetCookie(w, &http.Cookie{
		Name:     SessionCookieName,
		Value:    token,
		Path:     "/",
		Expires:  exp,
		HttpOnly: true,
		SameSite: http.SameSiteLaxMode,
		Secure:   m.cookieSecure,
	})
}

// ClearCookie removes the session cookie.
func (m *Manager) ClearCookie(w http.ResponseWriter) {
	http.SetCookie(w, &http.Cookie{
		Name:     SessionCookieName,
		Value:    "",
		Path:     "/",
		MaxAge:   -1,
		HttpOnly: true,
		SameSite: http.SameSiteLaxMode,
		Secure:   m.cookieSecure,
	})
}

// ExtractToken checks Bearer header first, then session cookie.
func ExtractToken(r *http.Request) string {
	if h := strings.TrimSpace(r.Header.Get("Authorization")); strings.HasPrefix(strings.ToLower(h), "bearer ") {
		return strings.TrimSpace(h[7:])
	}
	if c, err := r.Cookie(SessionCookieName); err == nil && c.Value != "" {
		return c.Value
	}
	return ""
}

// RequireAuth wraps an HTTP handler with session token verification.
func (m *Manager) RequireAuth(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		tok := ExtractToken(r)
		if tok == "" {
			http.Error(w, `{"error":"unauthorized"}`, http.StatusUnauthorized)
			return
		}
		c, err := m.VerifyToken(tok)
		if err != nil || (c.Scope != "" && c.Scope != ScopeSession) {
			http.Error(w, `{"error":"unauthorized"}`, http.StatusUnauthorized)
			return
		}
		next(w, r)
	}
}

// ClientIP returns the remote host IP without port.
func ClientIP(r *http.Request) string {
	host, _, err := net.SplitHostPort(strings.TrimSpace(r.RemoteAddr))
	if err != nil {
		return r.RemoteAddr
	}
	return host
}
