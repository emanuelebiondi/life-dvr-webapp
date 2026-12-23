package api

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"net"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	"github.com/emanuelebiondi/life-dvr-webapp/backend/internal/auth"
	"github.com/emanuelebiondi/life-dvr-webapp/backend/internal/config"
	"github.com/emanuelebiondi/life-dvr-webapp/backend/internal/dvrip"
)

// Server wires HTTP endpoints, auth, go2rtc proxying, playback remuxing, and SPA serving.
type Server struct {
	cfg        config.Config
	auth       *auth.Manager
	dvr        *dvrip.Client
	http       *http.Client
	streamHTTP *http.Client
	logger     *log.Logger
}

// NewServer creates a configured HTTP API server.
func NewServer(cfg config.Config, authMgr *auth.Manager, dvr *dvrip.Client, logger *log.Logger) *Server {
	return &Server{
		cfg:  cfg,
		auth: authMgr,
		dvr:  dvr,
		http: &http.Client{Timeout: 15 * time.Second},
		streamHTTP: &http.Client{
			Transport: &http.Transport{
				DialContext: (&net.Dialer{Timeout: 5 * time.Second}).DialContext,
			},
		},
		logger: logger,
	}
}

// Handler builds the root http.Handler with all routes.
func (s *Server) Handler() http.Handler {
	mux := http.NewServeMux()

	mux.HandleFunc("GET /healthz", s.handleHealth)
	mux.HandleFunc("POST /api/auth/login", s.handleLogin)
	mux.HandleFunc("POST /api/auth/logout", s.handleLogout)
	mux.HandleFunc("GET /api/auth/me", s.auth.RequireAuth(s.handleMe))

	mux.HandleFunc("GET /api/system/status", s.auth.RequireAuth(s.handleSystemStatus))
	mux.HandleFunc("GET /api/channels", s.auth.RequireAuth(s.handleChannels))
	mux.HandleFunc("POST /api/live/{channel}/webrtc", s.auth.RequireAuth(s.handleLiveWebRTC))
	mux.HandleFunc("GET /api/live/{channel}/stream.mp4", s.auth.RequireAuth(s.handleLiveMP4))
	mux.HandleFunc("GET /api/live/{channel}/snapshot", s.auth.RequireAuth(s.handleLiveSnapshot))

	mux.HandleFunc("GET /api/playback/dates", s.auth.RequireAuth(s.handlePlaybackDates))
	mux.HandleFunc("GET /api/playback/files", s.auth.RequireAuth(s.handlePlaybackFiles))
	mux.HandleFunc("GET /api/playback/stream", s.auth.RequireAuth(s.handlePlaybackStream))
	mux.HandleFunc("GET /api/playback/download", s.auth.RequireAuth(s.handlePlaybackDownload))

	mux.HandleFunc("POST /api/settings/unlock", s.auth.RequireAuth(s.handleUnlockSettings))
	mux.HandleFunc("GET /api/settings", s.auth.RequireAuth(s.requireSettingsUnlock(s.handleSettings)))
	mux.HandleFunc("PUT /api/settings", s.auth.RequireAuth(s.requireSettingsUnlock(s.handleUpdateSettings)))

	mux.HandleFunc("/", s.handleSPA)
	return mux
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func writeErr(w http.ResponseWriter, status int, msg string) {
	writeJSON(w, status, map[string]string{"error": msg})
}

func (s *Server) handleHealth(w http.ResponseWriter, _ *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

func (s *Server) handleLogin(w http.ResponseWriter, r *http.Request) {
	ip := auth.ClientIP(r)
	if !s.auth.AllowAttempt(ip) {
		writeErr(w, http.StatusTooManyRequests, "too many login attempts; try again in a minute")
		return
	}
	var req struct {
		Username string `json:"username"`
		Password string `json:"password"`
	}
	if err := json.NewDecoder(io.LimitReader(r.Body, 4096)).Decode(&req); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid request body")
		return
	}
	if !s.auth.VerifyCredentials(req.Username, req.Password) {
		s.auth.RecordResult(ip, false)
		writeErr(w, http.StatusUnauthorized, "invalid credentials")
		return
	}
	s.auth.RecordResult(ip, true)
	tok, exp, err := s.auth.IssueToken(req.Username)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "failed to issue session")
		return
	}
	s.auth.SetCookie(w, tok, exp)
	writeJSON(w, http.StatusOK, map[string]any{
		"user":      req.Username,
		"token":     tok,
		"expiresAt": exp.UTC().Format(time.RFC3339),
	})
}

func (s *Server) handleLogout(w http.ResponseWriter, _ *http.Request) {
	s.auth.ClearCookie(w)
	writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
}

func (s *Server) handleMe(w http.ResponseWriter, r *http.Request) {
	claims, err := s.auth.VerifyToken(auth.ExtractToken(r))
	if err != nil {
		writeErr(w, http.StatusUnauthorized, "unauthorized")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"user":      claims.User,
		"expiresAt": time.Unix(claims.Exp, 0).UTC().Format(time.RFC3339),
	})
}

func (s *Server) handleSystemStatus(w http.ResponseWriter, r *http.Request) {
	st := s.dvr.GetSystemStatus(r.Context())
	writeJSON(w, http.StatusOK, st)
}

func (s *Server) handleChannels(w http.ResponseWriter, r *http.Request) {
	chs, err := s.dvr.GetChannels(r.Context())
	if err != nil {
		writeErr(w, http.StatusBadGateway, err.Error())
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"channels": chs})
}

func (s *Server) resolveUserChannel(raw string) (int, int, bool) {
	ch, err := strconv.Atoi(strings.TrimSpace(raw))
	if err != nil || ch <= 0 {
		return 0, 0, false
	}
	proto, ok := s.dvr.ChannelProto(ch)
	return ch, proto, ok
}

func (s *Server) handleLiveWebRTC(w http.ResponseWriter, r *http.Request) {
	userCh, _, ok := s.resolveUserChannel(r.PathValue("channel"))
	if !ok {
		writeErr(w, http.StatusNotFound, "unknown channel")
		return
	}
	sdpOffer, err := io.ReadAll(io.LimitReader(r.Body, 256*1024))
	if err != nil || len(bytes.TrimSpace(sdpOffer)) == 0 {
		writeErr(w, http.StatusBadRequest, "missing SDP offer")
		return
	}
	target := fmt.Sprintf("%s/api/webrtc?src=%s", s.cfg.Go2RTCURL, url.QueryEscape(fmt.Sprintf("dvr_cam%d", userCh)))
	req, err := http.NewRequestWithContext(r.Context(), http.MethodPost, target, bytes.NewReader(sdpOffer))
	if err != nil {
		writeErr(w, http.StatusInternalServerError, err.Error())
		return
	}
	req.Header.Set("Content-Type", "application/sdp")

	resp, err := s.http.Do(req)
	if err != nil {
		writeErr(w, http.StatusBadGateway, "go2rtc unreachable: "+err.Error())
		return
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(io.LimitReader(resp.Body, 512*1024))
	if err != nil {
		writeErr(w, http.StatusBadGateway, "failed to read go2rtc response")
		return
	}
	if ct := resp.Header.Get("Content-Type"); ct != "" {
		w.Header().Set("Content-Type", ct)
	} else {
		w.Header().Set("Content-Type", "application/sdp")
	}
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(resp.StatusCode)
	_, _ = w.Write(body)
}

func (s *Server) handleLiveSnapshot(w http.ResponseWriter, r *http.Request) {
	userCh, _, ok := s.resolveUserChannel(r.PathValue("channel"))
	if !ok {
		writeErr(w, http.StatusNotFound, "unknown channel")
		return
	}
	target := fmt.Sprintf("%s/api/frame.jpeg?src=%s", s.cfg.Go2RTCURL, url.QueryEscape(fmt.Sprintf("dvr_cam%d", userCh)))
	req, err := http.NewRequestWithContext(r.Context(), http.MethodGet, target, nil)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, err.Error())
		return
	}
	resp, err := s.http.Do(req)
	if err != nil {
		writeErr(w, http.StatusBadGateway, "go2rtc unreachable")
		return
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		writeErr(w, resp.StatusCode, "snapshot unavailable")
		return
	}
	w.Header().Set("Content-Type", "image/jpeg")
	w.Header().Set("Cache-Control", "no-store")
	_, _ = io.Copy(w, io.LimitReader(resp.Body, 10*1024*1024))
}

func (s *Server) handleLiveMP4(w http.ResponseWriter, r *http.Request) {
	userCh, _, ok := s.resolveUserChannel(r.PathValue("channel"))
	if !ok {
		writeErr(w, http.StatusNotFound, "unknown channel")
		return
	}
	target := fmt.Sprintf("%s/api/stream.mp4?src=%s", s.cfg.Go2RTCURL, url.QueryEscape(fmt.Sprintf("dvr_cam%d", userCh)))
	req, err := http.NewRequestWithContext(r.Context(), http.MethodGet, target, nil)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, err.Error())
		return
	}
	resp, err := s.streamHTTP.Do(req)
	if err != nil {
		if r.Context().Err() == nil {
			writeErr(w, http.StatusBadGateway, "go2rtc unreachable: "+err.Error())
		}
		return
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		writeErr(w, resp.StatusCode, "live mp4 stream unavailable")
		return
	}
	if ct := resp.Header.Get("Content-Type"); ct != "" {
		w.Header().Set("Content-Type", ct)
	} else {
		w.Header().Set("Content-Type", "video/mp4")
	}
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.WriteHeader(http.StatusOK)

	flusher, canFlush := w.(http.Flusher)
	buf := make([]byte, 32*1024)
	for {
		n, rerr := resp.Body.Read(buf)
		if n > 0 {
			if _, werr := w.Write(buf[:n]); werr != nil {
				return
			}
			if canFlush {
				flusher.Flush()
			}
		}
		if rerr != nil {
			return
		}
	}
}

func (s *Server) handlePlaybackDates(w http.ResponseWriter, r *http.Request) {
	userCh, protoCh, ok := s.resolveUserChannel(r.URL.Query().Get("channel"))
	if !ok {
		writeErr(w, http.StatusBadRequest, "invalid channel")
		return
	}
	refresh := r.URL.Query().Get("refresh") == "1" || r.URL.Query().Get("refresh") == "true"
	res, err := s.dvr.FindAvailableDates(r.Context(), userCh, protoCh, refresh)
	if err != nil {
		writeErr(w, http.StatusBadGateway, err.Error())
		return
	}
	if res.Dates == nil {
		res.Dates = []string{}
	}
	writeJSON(w, http.StatusOK, res)
}

func (s *Server) handlePlaybackFiles(w http.ResponseWriter, r *http.Request) {
	userCh, protoCh, ok := s.resolveUserChannel(r.URL.Query().Get("channel"))
	if !ok {
		writeErr(w, http.StatusBadRequest, "invalid channel")
		return
	}
	dateStr := strings.TrimSpace(r.URL.Query().Get("date"))
	if dateStr == "" {
		dateStr = time.Now().Format("2006-01-02")
	}
	// DVR recording timestamps encode wall-clock date/time as UTC epochs.
	dayStart, err := time.Parse("2006-01-02", dateStr)
	if err != nil {
		writeErr(w, http.StatusBadRequest, "invalid date (expected YYYY-MM-DD)")
		return
	}
	startTS := dayStart.UTC().Unix()
	stopTS := startTS + 86399

	files, err := s.dvr.FindFiles(r.Context(), protoCh, startTS, stopTS)
	if err != nil {
		writeErr(w, http.StatusBadGateway, err.Error())
		return
	}
	if files == nil {
		files = []dvrip.RecordingFile{}
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"channel": userCh,
		"date":    dateStr,
		"files":   files,
	})
}

func parsePlaybackRange(r *http.Request) (startTS, stopTS, seekTS int64, err error) {
	q := r.URL.Query()
	startTS, err = strconv.ParseInt(q.Get("start"), 10, 64)
	if err != nil || startTS <= 0 {
		return 0, 0, 0, errors.New("invalid start timestamp")
	}
	stopTS, err = strconv.ParseInt(q.Get("stop"), 10, 64)
	if err != nil || stopTS <= startTS {
		return 0, 0, 0, errors.New("invalid stop timestamp")
	}
	seekTS = startTS
	if rawSeek := strings.TrimSpace(q.Get("seek")); rawSeek != "" {
		v, serr := strconv.ParseInt(rawSeek, 10, 64)
		if serr != nil {
			return 0, 0, 0, errors.New("invalid seek timestamp")
		}
		if v >= startTS && v < stopTS {
			seekTS = v
		}
	}
	return startTS, stopTS, seekTS, nil
}

func (s *Server) handlePlaybackStream(w http.ResponseWriter, r *http.Request) {
	_, protoCh, ok := s.resolveUserChannel(r.URL.Query().Get("channel"))
	if !ok {
		writeErr(w, http.StatusBadRequest, "invalid channel")
		return
	}
	startTS, stopTS, seekTS, err := parsePlaybackRange(r)
	if err != nil {
		writeErr(w, http.StatusBadRequest, err.Error())
		return
	}

	ctx, cancel := context.WithCancel(r.Context())
	defer cancel()

	releaseSlot, err := s.dvr.AcquirePlaybackSlot(ctx, protoCh, cancel)
	if err != nil {
		if ctx.Err() == nil {
			writeErr(w, http.StatusBadGateway, err.Error())
		}
		return
	}
	defer releaseSlot()

	cmd := exec.CommandContext(ctx,
		"ffmpeg",
		"-hide_banner", "-loglevel", "error",
		"-analyzeduration", "400000",
		"-probesize", "524288",
		"-fflags", "+genpts+nobuffer",
		"-r", "25",
		"-f", "h264",
		"-i", "pipe:0",
		"-c:v", "copy",
		"-f", "mp4",
		"-frag_duration", "200000",
		"-movflags", "empty_moov+default_base_moof+omit_tfhd_offset",
		"-flush_packets", "1",
		"pipe:1",
	)
	stdin, err := cmd.StdinPipe()
	if err != nil {
		writeErr(w, http.StatusInternalServerError, err.Error())
		return
	}
	stdout, err := cmd.StdoutPipe()
	if err != nil {
		writeErr(w, http.StatusInternalServerError, err.Error())
		return
	}
	var stderrBuf bytes.Buffer
	cmd.Stderr = &stderrBuf

	if err := cmd.Start(); err != nil {
		writeErr(w, http.StatusInternalServerError, "ffmpeg start failed: "+err.Error())
		return
	}

	feedDone := make(chan error, 1)
	go func() {
		defer stdin.Close()
		feedDone <- s.dvr.StreamPlayback(ctx, protoCh, startTS, stopTS, seekTS, func(fr dvrip.PlaybackFrame) error {
			_, werr := stdin.Write(fr.AnnexB)
			return werr
		})
	}()

	w.Header().Set("Content-Type", "video/mp4")
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("X-Content-Type-Options", "nosniff")

	flusher, canFlush := w.(http.Flusher)
	buf := make([]byte, 32*1024)
	wroteAny := false
	for {
		n, rerr := stdout.Read(buf)
		if n > 0 {
			if !wroteAny {
				w.WriteHeader(http.StatusOK)
				wroteAny = true
			}
			if _, werr := w.Write(buf[:n]); werr != nil {
				cancel()
				break
			}
			if canFlush {
				flusher.Flush()
			}
		}
		if rerr != nil {
			break
		}
	}

	_ = cmd.Wait()
	feedErr := <-feedDone
	stderrStr := strings.TrimSpace(stderrBuf.String())
	if stderrStr != "" || (!wroteAny && ctx.Err() == nil) {
		s.logger.Printf("playback stream end: proto_ch=%d seek=%d wroteAny=%v ctxErr=%v feedErr=%v ffmpegStderr=%s",
			protoCh, seekTS, wroteAny, ctx.Err(), feedErr, stderrStr)
	}
	if !wroteAny && ctx.Err() == nil {
		writeErr(w, http.StatusBadGateway, "no video frames received for requested time range")
	}
}

func (s *Server) handlePlaybackDownload(w http.ResponseWriter, r *http.Request) {
	userCh, protoCh, ok := s.resolveUserChannel(r.URL.Query().Get("channel"))
	if !ok {
		writeErr(w, http.StatusBadRequest, "invalid channel")
		return
	}
	startTS, stopTS, seekTS, err := parsePlaybackRange(r)
	if err != nil {
		writeErr(w, http.StatusBadRequest, err.Error())
		return
	}
	if stopTS-seekTS > 1800 {
		stopTS = seekTS + 1800
	}

	tmpDir, err := os.MkdirTemp("", "dvr-dl-*")
	if err != nil {
		writeErr(w, http.StatusInternalServerError, err.Error())
		return
	}
	defer os.RemoveAll(tmpDir)

	outPath := filepath.Join(tmpDir, "clip.mp4")
	ctx, cancel := context.WithTimeout(r.Context(), 3*time.Minute)
	defer cancel()

	releaseSlot, err := s.dvr.AcquirePlaybackSlot(ctx, protoCh, cancel)
	if err != nil {
		if ctx.Err() == nil {
			writeErr(w, http.StatusBadGateway, err.Error())
		}
		return
	}
	defer releaseSlot()

	cmd := exec.CommandContext(ctx,
		"ffmpeg",
		"-hide_banner", "-loglevel", "error",
		"-fflags", "+genpts",
		"-r", "25",
		"-f", "h264",
		"-i", "pipe:0",
		"-c:v", "copy",
		"-movflags", "+faststart",
		"-y", outPath,
	)
	stdin, err := cmd.StdinPipe()
	if err != nil {
		writeErr(w, http.StatusInternalServerError, err.Error())
		return
	}
	var stderrBuf bytes.Buffer
	cmd.Stderr = &stderrBuf

	if err := cmd.Start(); err != nil {
		writeErr(w, http.StatusInternalServerError, "ffmpeg start failed: "+err.Error())
		return
	}

	feedErr := s.dvr.StreamPlayback(ctx, protoCh, startTS, stopTS, seekTS, func(fr dvrip.PlaybackFrame) error {
		_, werr := stdin.Write(fr.AnnexB)
		return werr
	})
	_ = stdin.Close()
	releaseSlot()
	if waitErr := cmd.Wait(); waitErr != nil {
		writeErr(w, http.StatusBadGateway, fmt.Sprintf("remux failed (%v / %v): %s", feedErr, waitErr, strings.TrimSpace(stderrBuf.String())))
		return
	}

	tsLabel := time.Unix(seekTS, 0).UTC().Format("20060102_150405")
	filename := fmt.Sprintf("cam%d_%s.mp4", userCh, tsLabel)
	w.Header().Set("Content-Type", "video/mp4")
	w.Header().Set("Content-Disposition", fmt.Sprintf(`attachment; filename="%s"`, filename))
	http.ServeFile(w, r, outPath)
}

func (s *Server) requireSettingsUnlock(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		tok := strings.TrimSpace(r.Header.Get(auth.SettingsTokenHeader))
		if tok == "" {
			writeErr(w, http.StatusForbidden, "settings_locked")
			return
		}
		if _, err := s.auth.VerifySettingsToken(tok); err != nil {
			writeErr(w, http.StatusForbidden, "settings_locked")
			return
		}
		next(w, r)
	}
}

func (s *Server) handleUnlockSettings(w http.ResponseWriter, r *http.Request) {
	key := "settings:" + auth.ClientIP(r)
	if !s.auth.AllowAttempt(key) {
		writeErr(w, http.StatusTooManyRequests, "too many attempts; try again in a minute")
		return
	}
	var req struct {
		Password string `json:"password"`
	}
	dec := json.NewDecoder(io.LimitReader(r.Body, 4096))
	dec.DisallowUnknownFields()
	if err := dec.Decode(&req); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid request body")
		return
	}
	if req.Password == "" || !s.auth.VerifyPassword(req.Password) {
		s.auth.RecordResult(key, false)
		writeErr(w, http.StatusForbidden, "invalid_password")
		return
	}
	s.auth.RecordResult(key, true)

	user := ""
	if claims, err := s.auth.VerifyToken(auth.ExtractToken(r)); err == nil && claims != nil {
		user = claims.User
	}
	tok, exp, err := s.auth.IssueSettingsToken(user, 15*time.Minute)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "failed to issue settings token")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"token":     tok,
		"expiresAt": exp.UTC().Format(time.RFC3339),
	})
}

func (s *Server) handleSettings(w http.ResponseWriter, r *http.Request) {
	snap, err := s.dvr.GetSettings(r.Context())
	if err != nil {
		writeErr(w, http.StatusBadGateway, err.Error())
		return
	}
	writeJSON(w, http.StatusOK, snap)
}

func (s *Server) handleUpdateSettings(w http.ResponseWriter, r *http.Request) {
	var req dvrip.SettingsUpdate
	dec := json.NewDecoder(io.LimitReader(r.Body, 32*1024))
	dec.DisallowUnknownFields()
	if err := dec.Decode(&req); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid settings payload: "+err.Error())
		return
	}
	snap, err := s.dvr.UpdateSettings(r.Context(), req)
	if err != nil {
		if errors.Is(err, dvrip.ErrInvalidSettings) {
			writeErr(w, http.StatusBadRequest, err.Error())
			return
		}
		writeErr(w, http.StatusBadGateway, err.Error())
		return
	}
	writeJSON(w, http.StatusOK, snap)
}

func (s *Server) handleSPA(w http.ResponseWriter, r *http.Request) {
	if strings.HasPrefix(r.URL.Path, "/api/") {
		writeErr(w, http.StatusNotFound, "not found")
		return
	}
	if s.cfg.StaticDir == "" {
		writeErr(w, http.StatusNotFound, "static frontend not configured")
		return
	}
	cleanURLPath := path.Clean("/" + r.URL.Path)
	cleanRel := strings.TrimPrefix(cleanURLPath, "/")
	if cleanRel == "" {
		cleanRel = "index.html"
	}
	baseDir := filepath.Clean(s.cfg.StaticDir)
	candidate := filepath.Join(baseDir, filepath.FromSlash(cleanRel))
	if rel, err := filepath.Rel(baseDir, candidate); err == nil && !strings.HasPrefix(rel, "..") {
		if info, err := os.Stat(candidate); err == nil && !info.IsDir() {
			http.ServeFile(w, r, candidate)
			return
		}
	}
	indexPath := filepath.Join(baseDir, "index.html")
	if _, err := os.Stat(indexPath); err != nil {
		writeErr(w, http.StatusNotFound, "frontend build missing")
		return
	}
	http.ServeFile(w, r, indexPath)
}
