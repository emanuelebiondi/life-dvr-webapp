package api

import (
	"context"
	"encoding/json"
	"io"
	"log"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/emanuelebiondi/life-dvr-webapp/backend/internal/auth"
	"github.com/emanuelebiondi/life-dvr-webapp/backend/internal/config"
	"github.com/emanuelebiondi/life-dvr-webapp/backend/internal/dvrip"
)

func TestHandleLiveMP4StreamsAndCancelsUpstream(t *testing.T) {
	upstreamCanceled := make(chan struct{}, 1)
	go2rtcSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/api/stream.mp4" || r.URL.Query().Get("src") != "dvr_cam1" {
			http.NotFound(w, r)
			return
		}
		w.Header().Set("Content-Type", `video/mp4; codecs="avc1.640029"`)
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte("ftypmoovmoof"))
		if f, ok := w.(http.Flusher); ok {
			f.Flush()
		}
		<-r.Context().Done()
		select {
		case upstreamCanceled <- struct{}{}:
		default:
		}
	}))
	defer go2rtcSrv.Close()

	cfg := config.Config{
		HubChannels:    "1",
		HubProtoOffset: -1,
		HubPortBase:    9100,
		Go2RTCURL:      go2rtcSrv.URL,
	}
	dvrClient, err := dvrip.NewClient(cfg, log.New(io.Discard, "", 0))
	if err != nil {
		t.Fatalf("NewClient: %v", err)
	}
	authMgr := auth.NewManager("admin", "secret", []byte("0123456789abcdef0123456789abcdef"), false, time.Hour)
	srv := NewServer(cfg, authMgr, dvrClient, log.New(io.Discard, "", 0))
	appSrv := httptest.NewServer(srv.Handler())
	defer appSrv.Close()

	// Unauthenticated request must be rejected.
	unauthResp, err := http.Get(appSrv.URL + "/api/live/1/stream.mp4")
	if err != nil {
		t.Fatalf("unauth GET: %v", err)
	}
	_ = unauthResp.Body.Close()
	if unauthResp.StatusCode != http.StatusUnauthorized {
		t.Fatalf("expected 401, got %d", unauthResp.StatusCode)
	}

	tok, _, err := authMgr.IssueToken("admin")
	if err != nil {
		t.Fatalf("IssueToken: %v", err)
	}

	ctx, cancel := context.WithCancel(context.Background())
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, appSrv.URL+"/api/live/1/stream.mp4", nil)
	if err != nil {
		t.Fatalf("NewRequest: %v", err)
	}
	req.Header.Set("Authorization", "Bearer "+tok)

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatalf("stream GET: %v", err)
	}
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("expected 200, got %d", resp.StatusCode)
	}
	if ct := resp.Header.Get("Content-Type"); ct != `video/mp4; codecs="avc1.640029"` {
		t.Fatalf("unexpected Content-Type: %q", ct)
	}

	buf := make([]byte, 12)
	if _, err := io.ReadFull(resp.Body, buf); err != nil {
		t.Fatalf("ReadFull: %v", err)
	}
	if string(buf) != "ftypmoovmoof" {
		t.Fatalf("unexpected payload: %q", buf)
	}

	cancel()
	_ = resp.Body.Close()

	select {
	case <-upstreamCanceled:
	case <-time.After(time.Second):
		t.Fatal("upstream go2rtc request was not canceled on client disconnect")
	}
}

func TestHandleUpdateSettingsAuthAndValidation(t *testing.T) {
	cfg := config.Config{
		HubChannels:    "1",
		HubProtoOffset: -1,
		HubPortBase:    9100,
		Go2RTCURL:      "http://127.0.0.1:1984",
	}
	dvrClient, err := dvrip.NewClient(cfg, log.New(io.Discard, "", 0))
	if err != nil {
		t.Fatalf("NewClient: %v", err)
	}
	authMgr := auth.NewManager("admin", "secret", []byte("0123456789abcdef0123456789abcdef"), false, time.Hour)
	srv := NewServer(cfg, authMgr, dvrClient, log.New(io.Discard, "", 0))
	appSrv := httptest.NewServer(srv.Handler())
	defer appSrv.Close()

	reqUnauth, _ := http.NewRequest(http.MethodPut, appSrv.URL+"/api/settings", strings.NewReader(`{"ntp":{"enable":true}}`))
	respUnauth, err := http.DefaultClient.Do(reqUnauth)
	if err != nil {
		t.Fatalf("unauth PUT: %v", err)
	}
	_ = respUnauth.Body.Close()
	if respUnauth.StatusCode != http.StatusUnauthorized {
		t.Fatalf("expected 401, got %d", respUnauth.StatusCode)
	}

	reqUnlockUnauth, _ := http.NewRequest(http.MethodPost, appSrv.URL+"/api/settings/unlock", strings.NewReader(`{"password":"secret"}`))
	respUnlockUnauth, err := http.DefaultClient.Do(reqUnlockUnauth)
	if err != nil {
		t.Fatalf("unauth unlock POST: %v", err)
	}
	_ = respUnlockUnauth.Body.Close()
	if respUnlockUnauth.StatusCode != http.StatusUnauthorized {
		t.Fatalf("expected 401 for unauth unlock, got %d", respUnlockUnauth.StatusCode)
	}

	tok, _, err := authMgr.IssueToken("admin")
	if err != nil {
		t.Fatalf("IssueToken: %v", err)
	}

	// Without X-Settings-Token, both GET and PUT /api/settings must return 403.
	for _, tc := range []struct {
		method string
		body   string
		header string
	}{
		{http.MethodGet, "", ""},
		{http.MethodPut, `{"ntp":{"enable":true}}`, ""},
		{http.MethodGet, "", tok}, // session token cannot double as settings token
		{http.MethodPut, `{"ntp":{"enable":true}}`, tok},
	} {
		var bodyReader io.Reader
		if tc.body != "" {
			bodyReader = strings.NewReader(tc.body)
		}
		reqLocked, _ := http.NewRequest(tc.method, appSrv.URL+"/api/settings", bodyReader)
		reqLocked.Header.Set("Authorization", "Bearer "+tok)
		if tc.header != "" {
			reqLocked.Header.Set(auth.SettingsTokenHeader, tc.header)
		}
		respLocked, err := http.DefaultClient.Do(reqLocked)
		if err != nil {
			t.Fatalf("locked %s: %v", tc.method, err)
		}
		_ = respLocked.Body.Close()
		if respLocked.StatusCode != http.StatusForbidden {
			t.Fatalf("expected 403 for locked %s (header=%v), got %d", tc.method, tc.header != "", respLocked.StatusCode)
		}
	}

	// Wrong password must fail with 403.
	reqBadPass, _ := http.NewRequest(http.MethodPost, appSrv.URL+"/api/settings/unlock", strings.NewReader(`{"password":"wrong"}`))
	reqBadPass.Header.Set("Authorization", "Bearer "+tok)
	reqBadPass.Header.Set("Content-Type", "application/json")
	respBadPass, err := http.DefaultClient.Do(reqBadPass)
	if err != nil {
		t.Fatalf("bad unlock POST: %v", err)
	}
	_ = respBadPass.Body.Close()
	if respBadPass.StatusCode != http.StatusForbidden {
		t.Fatalf("expected 403 for invalid password, got %d", respBadPass.StatusCode)
	}

	// Valid password issues a scoped settings token.
	reqUnlock, _ := http.NewRequest(http.MethodPost, appSrv.URL+"/api/settings/unlock", strings.NewReader(`{"password":"secret"}`))
	reqUnlock.Header.Set("Authorization", "Bearer "+tok)
	reqUnlock.Header.Set("Content-Type", "application/json")
	respUnlock, err := http.DefaultClient.Do(reqUnlock)
	if err != nil {
		t.Fatalf("unlock POST: %v", err)
	}
	var unlockRes struct {
		Token string `json:"token"`
	}
	if err := json.NewDecoder(respUnlock.Body).Decode(&unlockRes); err != nil {
		_ = respUnlock.Body.Close()
		t.Fatalf("decode unlock response: %v", err)
	}
	_ = respUnlock.Body.Close()
	if respUnlock.StatusCode != http.StatusOK || unlockRes.Token == "" {
		t.Fatalf("expected 200 and non-empty token, got %d / %q", respUnlock.StatusCode, unlockRes.Token)
	}

	// Settings token cannot be used as main session Bearer token.
	reqScope, _ := http.NewRequest(http.MethodGet, appSrv.URL+"/api/auth/me", nil)
	reqScope.Header.Set("Authorization", "Bearer "+unlockRes.Token)
	respScope, err := http.DefaultClient.Do(reqScope)
	if err != nil {
		t.Fatalf("scope check GET: %v", err)
	}
	_ = respScope.Body.Close()
	if respScope.StatusCode != http.StatusUnauthorized {
		t.Fatalf("expected 401 when using settings token as Bearer, got %d", respScope.StatusCode)
	}

	for _, badBody := range []string{
		`{"ntp":{"server":"time.google.com;id"}}`,
		`{"device":{"diskOverwrite":false}}`,
		`{"device":{"dvrName":"TEST"}}`,
		`{"device":{"dvrId":"2"}}`,
		`{"device":{"videoStandard":"1"}}`,
	} {
		reqBad, _ := http.NewRequest(http.MethodPut, appSrv.URL+"/api/settings", strings.NewReader(badBody))
		reqBad.Header.Set("Authorization", "Bearer "+tok)
		reqBad.Header.Set(auth.SettingsTokenHeader, unlockRes.Token)
		reqBad.Header.Set("Content-Type", "application/json")
		respBad, err := http.DefaultClient.Do(reqBad)
		if err != nil {
			t.Fatalf("invalid PUT (%s): %v", badBody, err)
		}
		_ = respBad.Body.Close()
		if respBad.StatusCode != http.StatusBadRequest {
			t.Fatalf("expected 400 for %s, got %d", badBody, respBad.StatusCode)
		}
	}
}
