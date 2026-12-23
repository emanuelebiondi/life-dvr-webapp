package main

import (
	"context"
	"errors"
	"flag"
	"fmt"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/emanuelebiondi/life-dvr-webapp/backend/internal/api"
	"github.com/emanuelebiondi/life-dvr-webapp/backend/internal/auth"
	"github.com/emanuelebiondi/life-dvr-webapp/backend/internal/config"
	"github.com/emanuelebiondi/life-dvr-webapp/backend/internal/dvrip"
)

func main() {
	subscribeAddr := flag.String("subscribe", "", "Subscribe mode: local hub tcp address (e.g. 127.0.0.1:9101)")
	reconnectDelay := flag.Duration("reconnect", 500*time.Millisecond, "Subscriber reconnect delay")
	verbose := flag.Bool("verbose", false, "Enable verbose subscriber logs on stderr")
	flag.Parse()

	logger := log.New(os.Stderr, "dvrapp: ", log.LstdFlags)

	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()

	if *subscribeAddr != "" {
		if err := dvrip.RunSubscribe(ctx, *subscribeAddr, os.Stdout, *reconnectDelay, logger, *verbose); err != nil && !errors.Is(err, context.Canceled) {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(1)
		}
		return
	}

	cfg, err := config.LoadFromEnv()
	if err != nil {
		logger.Fatalf("config error: %v", err)
	}

	dvrClient, err := dvrip.NewClient(cfg, logger)
	if err != nil {
		logger.Fatalf("dvrip init error: %v", err)
	}

	authMgr := auth.NewManager(cfg.AppUser, cfg.AppPassword, cfg.AuthSecret, cfg.CookieSecure, 24*time.Hour)
	srv := api.NewServer(cfg, authMgr, dvrClient, logger)

	httpServer := &http.Server{
		Addr:              cfg.AppListen,
		Handler:           srv.Handler(),
		ReadHeaderTimeout: 10 * time.Second,
	}

	errCh := make(chan error, 2)
	go func() {
		errCh <- dvrClient.Run(ctx)
	}()
	go func() {
		logger.Printf("http server listening on %s", cfg.AppListen)
		if err := httpServer.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			errCh <- err
		}
	}()

	select {
	case <-ctx.Done():
	case err := <-errCh:
		if err != nil && !errors.Is(err, context.Canceled) {
			logger.Printf("fatal error: %v", err)
		}
		stop()
	}

	shutCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	_ = httpServer.Shutdown(shutCtx)
}
