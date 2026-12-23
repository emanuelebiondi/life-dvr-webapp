package dvrip

import (
	"context"
	"errors"
	"io"
	"log"
	"net"
	"testing"
	"time"
)

func TestRunSubscribeCancelsIdleConn(t *testing.T) {
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("listen: %v", err)
	}
	defer ln.Close()

	accepted := make(chan net.Conn, 1)
	go func() {
		conn, err := ln.Accept()
		if err == nil {
			accepted <- conn
		}
	}()

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	done := make(chan error, 1)
	go func() {
		done <- RunSubscribe(ctx, ln.Addr().String(), io.Discard, 50*time.Millisecond, log.New(io.Discard, "", 0), false)
	}()

	var srvConn net.Conn
	select {
	case srvConn = <-accepted:
		defer srvConn.Close()
	case <-time.After(time.Second):
		t.Fatal("subscriber did not connect")
	}

	cancel()
	select {
	case err := <-done:
		if !errors.Is(err, context.Canceled) {
			t.Fatalf("expected context.Canceled, got %v", err)
		}
	case <-time.After(500 * time.Millisecond):
		t.Fatal("RunSubscribe hung on idle socket after ctx cancel")
	}
}

func TestHubPublisherBootFirstAndCleanup(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	mappings := []HubChannel{{User: 1, Proto: 0, Port: 0}}
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("listen: %v", err)
	}
	pub := &HubPublisher{
		ch:    mappings[0],
		ln:    ln,
		conns: make(map[net.Conn]*hubSubscriber),
	}
	defer pub.Close()
	go pub.acceptLoop(ctx, log.New(io.Discard, "", 0), false)

	boot := []byte{0x00, 0x00, 0x00, 0x01, 0x67}
	pub.Publish(boot, true, false)

	c, err := net.DialTimeout("tcp", ln.Addr().String(), time.Second)
	if err != nil {
		t.Fatalf("dial: %v", err)
	}

	buf := make([]byte, len(boot))
	_ = c.SetReadDeadline(time.Now().Add(time.Second))
	if _, err := io.ReadFull(c, buf); err != nil {
		t.Fatalf("read boot: %v", err)
	}
	for i := range boot {
		if buf[i] != boot[i] {
			t.Fatalf("unexpected boot bytes: %x", buf)
		}
	}

	_ = c.Close()
	deadline := time.Now().Add(time.Second)
	for time.Now().Before(deadline) {
		pub.mu.Lock()
		n := len(pub.conns)
		pub.mu.Unlock()
		if n == 0 {
			return
		}
		time.Sleep(10 * time.Millisecond)
	}
	t.Fatal("disconnected subscriber was not cleaned up")
}
