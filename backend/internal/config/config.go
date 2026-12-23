package config

import (
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"net"
	"os"
	"strconv"
	"strings"
	"time"
)

// Config holds runtime settings for the DVR engine, hub, and web API.
type Config struct {
	AppListen       string
	AppUser         string
	AppPassword     string
	AuthSecret      []byte
	CookieSecure    bool
	StaticDir       string
	Go2RTCURL       string
	DVRHost         string
	DVRCmdPort      int
	DVRDataPort     int
	DVRUser         string
	DVRPassword     string
	Stream          int
	KeepAlive       time.Duration
	Reconnect       time.Duration
	SubReconnect    time.Duration
	HubBind         string
	HubPortBase     int
	HubChannels     string
	HubProtoOffset  int
	ChannelMapSpec  string
	ChannelMap      map[int]int
	Verbose         bool
	SubscribeAddr   string
}

// LoadFromEnv loads configuration from environment variables with safe defaults.
func LoadFromEnv() (Config, error) {
	cfg := Config{
		AppListen:      envOr("APP_LISTEN", ":8080"),
		AppUser:        envOr("APP_USER", "admin"),
		AppPassword:    os.Getenv("APP_PASSWORD"),
		CookieSecure:   envBool("APP_COOKIE_SECURE", false),
		StaticDir:      envOr("APP_STATIC_DIR", "/app/static"),
		Go2RTCURL:      strings.TrimRight(envOr("GO2RTC_URL", "http://127.0.0.1:1984"), "/"),
		DVRHost:        envOr("DVR_IP", "192.168.1.10"),
		DVRCmdPort:     envInt("DVR_CMD_PORT", 6001),
		DVRDataPort:    envInt("DVR_DATA_PORT", 6002),
		DVRUser:        envOr("DVR_USER", "Admin"),
		DVRPassword:    os.Getenv("DVR_PASSWORD"),
		Stream:         envInt("DVR_STREAM", 0),
		KeepAlive:      envDuration("DVR_KEEPALIVE", time.Second),
		Reconnect:      envDuration("DVR_RECONNECT", 3*time.Second),
		SubReconnect:   envDuration("DVR_SUB_RECONNECT", 500*time.Millisecond),
		HubBind:        envOr("DVR_HUB_BIND", "127.0.0.1"),
		HubPortBase:    envInt("DVR_HUB_PORT_BASE", 9100),
		HubChannels:    envOr("DVR_HUB_CHANNELS", "1,2,3,4,5"),
		HubProtoOffset: envInt("DVR_PROTOCOL_OFFSET", -1),
		ChannelMapSpec: os.Getenv("DVR_CHANNEL_MAP"),
		Verbose:        envBool("DVR_VERBOSE", false),
	}

	listenAddr, err := NormalizeListenAddr(cfg.AppListen)
	if err != nil {
		return cfg, fmt.Errorf("invalid APP_LISTEN %q: %w", cfg.AppListen, err)
	}
	cfg.AppListen = listenAddr

	if cfg.AppPassword == "" {
		return cfg, fmt.Errorf("APP_PASSWORD must be set")
	}

	secret := strings.TrimSpace(os.Getenv("APP_AUTH_SECRET"))
	if secret == "" {
		buf := make([]byte, 32)
		if _, err := rand.Read(buf); err != nil {
			return cfg, fmt.Errorf("generate auth secret: %w", err)
		}
		cfg.AuthSecret = buf
	} else {
		cfg.AuthSecret = []byte(secret)
	}

	chMap, err := ParseChannelMap(cfg.ChannelMapSpec)
	if err != nil {
		return cfg, err
	}
	cfg.ChannelMap = chMap
	return cfg, nil
}

// ParseChannelMap parses user:proto comma-separated mappings.
func ParseChannelMap(spec string) (map[int]int, error) {
	spec = strings.TrimSpace(spec)
	if spec == "" {
		return nil, nil
	}
	out := make(map[int]int)
	usedProto := make(map[int]struct{})
	for _, tok := range strings.Split(spec, ",") {
		p := strings.TrimSpace(tok)
		if p == "" {
			continue
		}
		parts := strings.Split(p, ":")
		if len(parts) != 2 {
			return nil, fmt.Errorf("invalid channel-map token %q (expected user:proto)", p)
		}
		userCh, err := strconv.Atoi(strings.TrimSpace(parts[0]))
		if err != nil {
			return nil, fmt.Errorf("invalid user channel in %q: %w", p, err)
		}
		protoCh, err := strconv.Atoi(strings.TrimSpace(parts[1]))
		if err != nil {
			return nil, fmt.Errorf("invalid protocol channel in %q: %w", p, err)
		}
		if userCh <= 0 {
			return nil, fmt.Errorf("user channel must be >= 1 in %q", p)
		}
		if protoCh < 0 || protoCh > 7 {
			return nil, fmt.Errorf("protocol channel out of range in %q", p)
		}
		if _, ok := out[userCh]; ok {
			return nil, fmt.Errorf("duplicate user channel %d in channel-map", userCh)
		}
		if _, ok := usedProto[protoCh]; ok {
			return nil, fmt.Errorf("duplicate protocol channel %d in channel-map", protoCh)
		}
		out[userCh] = protoCh
		usedProto[protoCh] = struct{}{}
	}
	if len(out) == 0 {
		return nil, nil
	}
	return out, nil
}

// NormalizeListenAddr accepts either host:port, :port, or a bare TCP port number.
func NormalizeListenAddr(raw string) (string, error) {
	s := strings.TrimSpace(raw)
	if s == "" {
		return ":8080", nil
	}
	if port, err := strconv.Atoi(s); err == nil {
		if port < 1 || port > 65535 {
			return "", fmt.Errorf("port out of range: %d", port)
		}
		return ":" + strconv.Itoa(port), nil
	}
	_, portStr, err := net.SplitHostPort(s)
	if err != nil {
		return "", err
	}
	port, err := strconv.Atoi(portStr)
	if err != nil || port < 1 || port > 65535 {
		return "", fmt.Errorf("invalid port %q", portStr)
	}
	return s, nil
}

func envOr(key, fallback string) string {
	if v := strings.TrimSpace(os.Getenv(key)); v != "" {
		return v
	}
	return fallback
}

func envInt(key string, fallback int) int {
	v := strings.TrimSpace(os.Getenv(key))
	if v == "" {
		return fallback
	}
	n, err := strconv.Atoi(v)
	if err != nil {
		return fallback
	}
	return n
}

func envBool(key string, fallback bool) bool {
	v := strings.TrimSpace(os.Getenv(key))
	if v == "" {
		return fallback
	}
	return v == "1" || strings.EqualFold(v, "true") || strings.EqualFold(v, "yes")
}

func envDuration(key string, fallback time.Duration) time.Duration {
	v := strings.TrimSpace(os.Getenv(key))
	if v == "" {
		return fallback
	}
	d, err := time.ParseDuration(v)
	if err != nil {
		return fallback
	}
	return d
}

// RandomHex generates n random bytes encoded as hex.
func RandomHex(n int) string {
	b := make([]byte, n)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}
