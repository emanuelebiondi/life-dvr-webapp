package api

import (
	"context"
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

	tok, _, err := authMgr.IssueToken("admin")
	if err != nil {
		t.Fatalf("IssueToken: %v", err)
	}

	reqBad, _ := http.NewRequest(http.MethodPut, appSrv.URL+"/api/settings", strings.NewReader(`{"ntp":{"server":"time.google.com;id"}}`))
	reqBad.Header.Set("Authorization", "Bearer "+tok)
	reqBad.Header.Set("Content-Type", "application/json")
	respBad, err := http.DefaultClient.Do(reqBad)
	if err != nil {
		t.Fatalf("invalid PUT: %v", err)
	}
	_ = respBad.Body.Close()
	if respBad.StatusCode != http.StatusBadRequest {
		t.Fatalf("expected 400 for invalid NTP server, got %d", respBad.StatusCode)
	}
}
