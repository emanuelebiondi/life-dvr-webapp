package dvrip

import (
	"context"
	"errors"
	"fmt"
	"io"
	"log"
	"net"
	"sort"
	"strconv"
	"strings"
	"sync"
	"syscall"
	"time"
)

// HubChannel describes one published camera channel on the local TCP hub.
type HubChannel struct {
	User  int
	Proto uint32
	Port  int
}

// ParseHubMappings resolves user channels to DVR protocol channels and local TCP ports.
func ParseHubMappings(chSpec string, protoOffset, portBase int, chMap map[int]int) ([]HubChannel, error) {
	raw := strings.Split(chSpec, ",")
	seenUser := make(map[int]struct{})
	seenProto := make(map[int]struct{})
	mappings := make([]HubChannel, 0, len(raw))

	for _, tok := range raw {
		v := strings.TrimSpace(tok)
		if v == "" {
			continue
		}
		userCh, err := strconv.Atoi(v)
		if err != nil {
			return nil, fmt.Errorf("invalid hub channel %q: %w", v, err)
		}
		if userCh <= 0 {
			return nil, fmt.Errorf("hub channel must be >= 1: %d", userCh)
		}
		if _, ok := seenUser[userCh]; ok {
			continue
		}
		protoCh := userCh + protoOffset
		if chMap != nil {
			if mapped, ok := chMap[userCh]; ok {
				protoCh = mapped
			}
		}
		if protoCh < 0 || protoCh > 7 {
			return nil, fmt.Errorf("hub channel %d maps to invalid protocol channel %d", userCh, protoCh)
		}
		if _, ok := seenProto[protoCh]; ok {
			return nil, fmt.Errorf("duplicate protocol channel %d in hub mapping", protoCh)
		}
		seenUser[userCh] = struct{}{}
		seenProto[protoCh] = struct{}{}
		mappings = append(mappings, HubChannel{
			User:  userCh,
			Proto: uint32(protoCh),
			Port:  portBase + userCh,
		})
	}
	if len(mappings) == 0 {
		return nil, fmt.Errorf("empty hub channel set")
	}
	sort.Slice(mappings, func(i, j int) bool { return mappings[i].User < mappings[j].User })
	return mappings, nil
}

// HubPublisher fans out Annex-B H.264 frames for one channel to local TCP subscribers (go2rtc).
type HubPublisher struct {
	ch    HubChannel
	ln    net.Listener
	mu    sync.Mutex
	conns map[net.Conn]*hubSubscriber
	boot  []byte
}

type hubSubscriber struct {
	conn net.Conn
	send chan []byte
	stop chan struct{}
	once sync.Once
}

func (s *hubSubscriber) close() {
	s.once.Do(func() {
		close(s.stop)
		_ = s.conn.Close()
	})
}

// NewHubPublishers creates TCP listeners for all configured channels.
func NewHubPublishers(ctx context.Context, bind string, mappings []HubChannel, logger *log.Logger, verbose bool) (map[uint32]*HubPublisher, error) {
	out := make(map[uint32]*HubPublisher, len(mappings))
	for _, m := range mappings {
		addr := net.JoinHostPort(bind, strconv.Itoa(m.Port))
		ln, err := net.Listen("tcp", addr)
		if err != nil {
			for _, p := range out {
				p.Close()
			}
			return nil, fmt.Errorf("hub listen channel=%d addr=%s: %w", m.User, addr, err)
		}
		p := &HubPublisher{
			ch:    m,
			ln:    ln,
			conns: make(map[net.Conn]*hubSubscriber),
		}
		out[m.protoOrUser()] = p
		go p.acceptLoop(ctx, logger, verbose)
		if verbose {
			logger.Printf("hub publish user_ch=%d proto_ch=%d on tcp://%s", m.User, m.Proto, addr)
		}
	}
	return out, nil
}

func (h HubChannel) protoOrUser() uint32 {
	return h.Proto
}

func (p *HubPublisher) acceptLoop(ctx context.Context, logger *log.Logger, verbose bool) {
	tcpLn, _ := p.ln.(*net.TCPListener)
	for {
		if tcpLn != nil {
			_ = tcpLn.SetDeadline(time.Now().Add(time.Second))
		}
		conn, err := p.ln.Accept()
		if err != nil {
			var ne net.Error
			if errors.As(err, &ne) && ne.Timeout() {
				select {
				case <-ctx.Done():
					return
				default:
				}
				continue
			}
			select {
			case <-ctx.Done():
				return
			default:
			}
			if verbose {
				logger.Printf("hub ch=%d accept error: %v", p.ch.User, err)
			}
			continue
		}

		p.mu.Lock()
		boot := append([]byte(nil), p.boot...)
		sub := &hubSubscriber{
			conn: conn,
			send: make(chan []byte, 256),
			stop: make(chan struct{}),
		}
		if len(boot) > 0 {
			// Enqueue bootstrap keyframe while holding p.mu so live frames cannot overtake it.
			sub.send <- boot
		}
		p.conns[conn] = sub
		p.mu.Unlock()

		go p.writerLoop(sub)
		go p.watchDisconnect(sub)

		if verbose {
			logger.Printf("hub ch=%d subscriber connected from %s", p.ch.User, conn.RemoteAddr())
		}
	}
}

func (p *HubPublisher) writerLoop(sub *hubSubscriber) {
	for {
		select {
		case <-sub.stop:
			return
		case payload := <-sub.send:
			_ = sub.conn.SetWriteDeadline(time.Now().Add(500 * time.Millisecond))
			if _, err := sub.conn.Write(payload); err != nil {
				p.removeConn(sub.conn)
				return
			}
		}
	}
}

func (p *HubPublisher) watchDisconnect(sub *hubSubscriber) {
	_, _ = io.Copy(io.Discard, sub.conn)
	p.removeConn(sub.conn)
}

func (p *HubPublisher) enqueue(sub *hubSubscriber, payload []byte) bool {
	select {
	case <-sub.stop:
		return false
	default:
	}
	select {
	case sub.send <- payload:
		return true
	default:
		return false
	}
}

func (p *HubPublisher) removeConn(conn net.Conn) {
	p.mu.Lock()
	sub, ok := p.conns[conn]
	if !ok {
		p.mu.Unlock()
		return
	}
	delete(p.conns, conn)
	p.mu.Unlock()
	sub.close()
}

// Publish broadcasts an H.264 chunk to all subscribers and updates the keyframe bootstrap buffer.
func (p *HubPublisher) Publish(payload []byte, keyframeStart, appendBoot bool) {
	p.mu.Lock()
	if keyframeStart {
		p.boot = append(p.boot[:0], payload...)
	} else if appendBoot && len(p.boot) > 0 {
		p.boot = append(p.boot, payload...)
	}
	subs := make([]*hubSubscriber, 0, len(p.conns))
	for _, sub := range p.conns {
		subs = append(subs, sub)
	}
	p.mu.Unlock()

	frameCopy := append([]byte(nil), payload...)
	var dead []net.Conn
	for _, sub := range subs {
		if !p.enqueue(sub, frameCopy) {
			dead = append(dead, sub.conn)
		}
	}
	for _, conn := range dead {
		p.removeConn(conn)
	}
}

// Close shuts down the listener and disconnects all subscribers.
func (p *HubPublisher) Close() {
	_ = p.ln.Close()
	p.mu.Lock()
	conns := make([]net.Conn, 0, len(p.conns))
	for conn := range p.conns {
		conns = append(conns, conn)
	}
	p.mu.Unlock()
	for _, conn := range conns {
		_ = conn.Close()
		p.removeConn(conn)
	}
}

// RunSubscribe connects to a local HubPublisher port and pipes Annex-B H.264 to out (used by go2rtc exec).
func RunSubscribe(ctx context.Context, addr string, out io.Writer, reconnect time.Duration, logger *log.Logger, verbose bool) error {
	dialer := net.Dialer{Timeout: 3 * time.Second, KeepAlive: 30 * time.Second}
	for {
		conn, err := dialer.DialContext(ctx, "tcp", addr)
		if err != nil {
			select {
			case <-ctx.Done():
				return ctx.Err()
			case <-time.After(reconnect):
				continue
			}
		}
		if verbose {
			logger.Printf("subscribe connected to %s", addr)
		}
		stopRead := make(chan struct{})
		go func() {
			select {
			case <-ctx.Done():
				_ = conn.Close()
			case <-stopRead:
			}
		}()
		_, copyErr := io.Copy(out, conn)
		close(stopRead)
		_ = conn.Close()
		if ctx.Err() != nil {
			return ctx.Err()
		}
		if copyErr == nil {
			continue
		}
		if isBrokenPipe(copyErr) {
			return nil
		}
		if verbose {
			logger.Printf("subscribe stream ended: %v", copyErr)
		}
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-time.After(reconnect):
		}
	}
}

func isBrokenPipe(err error) bool {
	return errors.Is(err, syscall.EPIPE) || strings.Contains(strings.ToLower(err.Error()), "broken pipe")
}
