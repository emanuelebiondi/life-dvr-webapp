package dvrip

import (
	"bufio"
	"bytes"
	"context"
	"encoding/xml"
	"errors"
	"fmt"
	"html"
	"io"
	"log"
	"net"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/emanuelebiondi/life-dvr-webapp/backend/internal/config"
)

const (
	mediaAckEvery    = 250 * time.Millisecond
	mediaAckTimeout  = 25 * time.Millisecond
	mediaReadTimeout = 5 * time.Second
	mediaStallAfter  = 15 * time.Second
)

// ChannelInfo describes one DVR channel configured on the hub.
type ChannelInfo struct {
	UserChannel  int    `json:"userChannel"`
	ProtoChannel int    `json:"protoChannel"`
	Name         string `json:"name"`
	StreamID     string `json:"streamId"`
	RecordMask   int    `json:"recordMask"`
}

// RecordingFile describes one recording segment returned by find_file.
type RecordingFile struct {
	StartTime int64  `json:"startTime"`
	StopTime  int64  `json:"stopTime"`
	Size      int64  `json:"size"`
	Type      int    `json:"type"`
	FileName  string `json:"fileName"`
}

// RecordingDateRange describes available recording days for a channel.
type RecordingDateRange struct {
	Channel int      `json:"channel"`
	MinDate string   `json:"minDate,omitempty"`
	MaxDate string   `json:"maxDate,omitempty"`
	Dates   []string `json:"dates"`
}

type cachedDates struct {
	expiresAt time.Time
	result    *RecordingDateRange
}

// SystemStatus contains general DVR status & storage info.
type SystemStatus struct {
	Connected    bool          `json:"connected"`
	LastError    string        `json:"lastError,omitempty"`
	BoardName    string        `json:"boardName,omitempty"`
	Firmware     string        `json:"firmware,omitempty"`
	DVRName      string        `json:"dvrName,omitempty"`
	DVRTime      string        `json:"dvrTime,omitempty"`
	AnalogChCnt  int           `json:"analogChannels"`
	DiskTotalMB  int64         `json:"diskTotalMb"`
	DiskFreeMB   int64         `json:"diskFreeMb"`
	DiskModel    string        `json:"diskModel,omitempty"`
	Channels     []ChannelInfo `json:"channels"`
}

// ErrInvalidSettings indicates a client-supplied settings update failed validation.
var ErrInvalidSettings = errors.New("invalid settings")

var ntpHostRe = regexp.MustCompile(`^[A-Za-z0-9]([A-Za-z0-9.-]{0,62}[A-Za-z0-9])?$`)

// SettingsSnapshot holds configuration and diagnostics fetched from the DVR.
type SettingsSnapshot struct {
	Device struct {
		DVRName       string `json:"dvrName"`
		DVRID         string `json:"dvrId"`
		VideoStandard string `json:"videoStandard"`
		DVRTime       string `json:"dvrTime"`
		Overwrite     bool   `json:"diskOverwrite"`
	} `json:"device"`
	DST struct {
		Enable         bool `json:"enable"`
		AdjustMinutes  int  `json:"adjustMinutes"`
		BeginMonth     int  `json:"beginMonth"`
		BeginWeekIndex int  `json:"beginWeekIndex"`
		BeginWeekDay   int  `json:"beginWeekDay"`
		BeginHour      int  `json:"beginHour"`
		BeginMinute    int  `json:"beginMinute"`
		BeginSecond    int  `json:"beginSecond"`
		EndMonth       int  `json:"endMonth"`
		EndWeekIndex   int  `json:"endWeekIndex"`
		EndWeekDay     int  `json:"endWeekDay"`
		EndHour        int  `json:"endHour"`
		EndMinute      int  `json:"endMinute"`
		EndSecond      int  `json:"endSecond"`
	} `json:"dst"`
	NTP struct {
		Enable   bool   `json:"enable"`
		Server   string `json:"server"`
		Interval int    `json:"interval"`
		TzHour   int    `json:"tzHour"`
		TzMinute int    `json:"tzMinute"`
	} `json:"ntp"`
	Network struct {
		DHCPEnable bool   `json:"dhcpEnable"`
		IP         string `json:"ip,omitempty"`
		SubnetMask string `json:"subnetMask,omitempty"`
		Gateway    string `json:"gateway,omitempty"`
		DNS1       string `json:"dns1,omitempty"`
		DNS2       string `json:"dns2,omitempty"`
		HTTPPort   int    `json:"httpPort"`
		CmdPort    int    `json:"cmdPort"`
		DataPort   int    `json:"dataPort"`
		MobilePort int    `json:"mobilePort"`
	} `json:"network"`
	Channels []ChannelSettings `json:"channels"`
}

// SettingsUpdate describes a partial settings update sent to the DVR.
type SettingsUpdate struct {
	Device *DeviceSettingsUpdate `json:"device,omitempty"`
	DST    *DSTSettingsUpdate    `json:"dst,omitempty"`
	NTP    *NTPSettingsUpdate    `json:"ntp,omitempty"`
}

// DeviceSettingsUpdate carries editable fields for seq=1001 (dev_cfg) and seq=1007 (disk_cfg).
type DeviceSettingsUpdate struct {
	DVRName       *string `json:"dvrName,omitempty"`
	DVRID         *string `json:"dvrId,omitempty"`
	VideoStandard *string `json:"videoStandard,omitempty"`
	DVRTime       *string `json:"dvrTime,omitempty"`
	DiskOverwrite *bool   `json:"diskOverwrite,omitempty"`
}

// DSTSettingsUpdate carries editable fields for seq=1003 (dst_cfg).
type DSTSettingsUpdate struct {
	Enable         *bool `json:"enable,omitempty"`
	AdjustMinutes  *int  `json:"adjustMinutes,omitempty"`
	BeginMonth     *int  `json:"beginMonth,omitempty"`
	BeginWeekIndex *int  `json:"beginWeekIndex,omitempty"`
	BeginWeekDay   *int  `json:"beginWeekDay,omitempty"`
	BeginHour      *int  `json:"beginHour,omitempty"`
	BeginMinute    *int  `json:"beginMinute,omitempty"`
	BeginSecond    *int  `json:"beginSecond,omitempty"`
	EndMonth       *int  `json:"endMonth,omitempty"`
	EndWeekIndex   *int  `json:"endWeekIndex,omitempty"`
	EndWeekDay     *int  `json:"endWeekDay,omitempty"`
	EndHour        *int  `json:"endHour,omitempty"`
	EndMinute      *int  `json:"endMinute,omitempty"`
	EndSecond      *int  `json:"endSecond,omitempty"`
}

// NTPSettingsUpdate carries editable fields for seq=1005 (ntp_cfg).
type NTPSettingsUpdate struct {
	Enable   *bool   `json:"enable,omitempty"`
	Server   *string `json:"server,omitempty"`
	Interval *int    `json:"interval,omitempty"`
	TzHour   *int    `json:"tzHour,omitempty"`
	TzMinute *int    `json:"tzMinute,omitempty"`
}

// ChannelSettings describes per-channel basic + recording config.
type ChannelSettings struct {
	UserChannel  int    `json:"userChannel"`
	ProtoChannel int    `json:"protoChannel"`
	Name         string `json:"name"`
	Brightness   int    `json:"brightness"`
	Contrast     int    `json:"contrast"`
	Saturation   int    `json:"saturation"`
	Hue          int    `json:"hue"`
	MotionEnable bool   `json:"motionEnable"`
	FrameRate    int    `json:"frameRate"`
	Resolution   int    `json:"resolution"`
	BitrateKbps  int    `json:"bitrateKbps"`
}

// PlaybackFrame represents one parsed video frame from a playback stream.
type PlaybackFrame struct {
	TimestampSec  uint32
	TimestampUSec uint32
	IsKeyframe    bool
	AnnexB        []byte
}

type cmdKey struct {
	cmd uint32
	seq uint32
}

// Client manages a persistent DVR session (hub live streams + command RPC + on-demand playback).
type Client struct {
	cfg      config.Config
	logger   *log.Logger
	mappings []HubChannel

	cmdMu        sync.Mutex
	cmdConn      net.Conn
	dataMu       sync.Mutex
	dataConn     net.Conn
	dataReader   *bufio.Reader
	ackMu        sync.Mutex
	lastMediaAck map[uint32]time.Time

	pendingMu sync.Mutex
	pending   map[cmdKey]chan *Frame

	reqCounter atomic.Uint32
	sessionID  atomic.Uint32

	pbMu         sync.Mutex
	activePbSlot *playbackSlot
	pbCmdMu      sync.Mutex

	findMu      sync.Mutex
	settingsMu  sync.Mutex
	datesMu     sync.Mutex
	datesScanMu sync.Mutex
	datesCache  map[int]cachedDates

	metaMu           sync.Mutex
	cachedChannels   []ChannelInfo
	cachedChannelsAt time.Time
	cachedStatus     *SystemStatus
	cachedStatusAt   time.Time
	cachedSettings   *SettingsSnapshot
	cachedSettingsAt time.Time

	stateMu   sync.RWMutex
	connected bool
	lastErr   string
	readyCh   chan struct{}
}

// NewClient validates hub mappings and constructs a unified DVR Client.
func NewClient(cfg config.Config, logger *log.Logger) (*Client, error) {
	mappings, err := ParseHubMappings(cfg.HubChannels, cfg.HubProtoOffset, cfg.HubPortBase, cfg.ChannelMap)
	if err != nil {
		return nil, err
	}
	c := &Client{
		cfg:        cfg,
		logger:     logger,
		mappings:   mappings,
		pending:    make(map[cmdKey]chan *Frame),
		datesCache: make(map[int]cachedDates),
		readyCh:    make(chan struct{}),
	}
	c.reqCounter.Store(0x5800)
	return c, nil
}

// Mappings returns configured hub channel mappings.
func (c *Client) Mappings() []HubChannel {
	out := make([]HubChannel, len(c.mappings))
	copy(out, c.mappings)
	return out
}

// Run starts the persistent hub publisher and DVR session loop until ctx is canceled.
func (c *Client) Run(ctx context.Context) error {
	pubs, err := NewHubPublishers(ctx, c.cfg.HubBind, c.mappings, c.logger, c.cfg.Verbose)
	if err != nil {
		return err
	}
	defer func() {
		for _, p := range pubs {
			p.Close()
		}
	}()

	c.logger.Printf("dvr hub started: host=%s channels=%s bind=%s base_port=%d",
		c.cfg.DVRHost, c.cfg.HubChannels, c.cfg.HubBind, c.cfg.HubPortBase)

	for {
		err := c.runOnce(ctx, pubs)
		c.setDisconnected(err)
		if err == nil || errors.Is(err, context.Canceled) {
			return err
		}
		c.logger.Printf("dvr session ended: %v", err)
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-time.After(c.cfg.Reconnect):
		}
	}
}

func (c *Client) setConnected() {
	c.stateMu.Lock()
	defer c.stateMu.Unlock()
	c.connected = true
	c.lastErr = ""
	select {
	case <-c.readyCh:
	default:
		close(c.readyCh)
	}
}

func (c *Client) setDisconnected(err error) {
	c.stateMu.Lock()
	c.connected = false
	if err != nil {
		c.lastErr = err.Error()
	}
	select {
	case <-c.readyCh:
		c.readyCh = make(chan struct{})
	default:
	}
	c.stateMu.Unlock()

	c.metaMu.Lock()
	c.cachedChannelsAt = time.Time{}
	c.cachedStatusAt = time.Time{}
	c.cachedSettingsAt = time.Time{}
	c.metaMu.Unlock()
}

// WaitReady waits briefly for the DVR command session to be authenticated.
func (c *Client) WaitReady(ctx context.Context, timeout time.Duration) error {
	c.stateMu.RLock()
	if c.connected {
		c.stateMu.RUnlock()
		return nil
	}
	ch := c.readyCh
	c.stateMu.RUnlock()

	timer := time.NewTimer(timeout)
	defer timer.Stop()
	select {
	case <-ch:
		return nil
	case <-timer.C:
		return errors.New("dvr session not connected")
	case <-ctx.Done():
		return ctx.Err()
	}
}

func (c *Client) isConnected() bool {
	c.stateMu.RLock()
	ok := c.connected
	c.stateMu.RUnlock()
	return ok
}

func (c *Client) closeStatefulCmd(seq, extra uint32) {
	if !c.isConnected() {
		return
	}
	stopCtx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	_, _ = c.sendCmdAndWait(stopCtx, seq, extra, "", 0)
	cancel()
}

func (c *Client) runOnce(ctx context.Context, pubs map[uint32]*HubPublisher) error {
	if err := c.connect(); err != nil {
		return err
	}
	defer c.closeConnections()

	if _, err := c.login(); err != nil {
		return err
	}

	readErrCh := make(chan error, 1)
	readCtx, cancelRead := context.WithCancel(ctx)
	defer cancelRead()

	go func() {
		readErrCh <- c.cmdReadLoop(readCtx)
	}()

	if err := c.bootstrap(); err != nil {
		return err
	}

	for _, m := range c.mappings {
		if err := c.sendStreamChRequest(int(m.Proto)); err != nil {
			return err
		}
	}

	socketID, err := c.readSocketID()
	if err != nil {
		return err
	}

	for _, m := range c.mappings {
		if err := c.openChannel(int(m.Proto), socketID); err != nil {
			return err
		}
	}

	c.setConnected()
	c.logger.Printf("dvr session ready (socket_id=%d, channels=%d)", socketID, len(c.mappings))

	keepDone := make(chan error, 1)
	go func() {
		keepDone <- c.keepAliveLoop(readCtx)
	}()

	streamErr := c.streamHubMedia(ctx, pubs)
	cancelRead()
	c.failAllPending()
	<-readErrCh
	<-keepDone
	return streamErr
}

func (c *Client) connect() error {
	dialer := net.Dialer{Timeout: 5 * time.Second, KeepAlive: 30 * time.Second}
	cmdConn, err := dialer.Dial("tcp", net.JoinHostPort(c.cfg.DVRHost, strconv.Itoa(c.cfg.DVRCmdPort)))
	if err != nil {
		return fmt.Errorf("connect cmd: %w", err)
	}
	dataConn, err := dialer.Dial("tcp", net.JoinHostPort(c.cfg.DVRHost, strconv.Itoa(c.cfg.DVRDataPort)))
	if err != nil {
		_ = cmdConn.Close()
		return fmt.Errorf("connect data: %w", err)
	}

	c.cmdMu.Lock()
	c.cmdConn = cmdConn
	c.cmdMu.Unlock()

	c.dataMu.Lock()
	c.dataConn = dataConn
	c.dataReader = bufio.NewReaderSize(dataConn, 64*1024)
	c.dataMu.Unlock()
	return nil
}

func (c *Client) closeConnections() {
	c.cmdMu.Lock()
	if c.cmdConn != nil {
		_ = c.cmdConn.Close()
		c.cmdConn = nil
	}
	c.cmdMu.Unlock()

	c.dataMu.Lock()
	if c.dataConn != nil {
		_ = c.dataConn.Close()
		c.dataConn = nil
	}
	c.dataReader = nil
	c.dataMu.Unlock()

	c.sessionID.Store(0)
	c.failAllPending()
}

func (c *Client) failAllPending() {
	c.pendingMu.Lock()
	defer c.pendingMu.Unlock()
	for k, ch := range c.pending {
		close(ch)
		delete(c.pending, k)
	}
}

func (c *Client) writeCmd(buf []byte) error {
	c.cmdMu.Lock()
	defer c.cmdMu.Unlock()
	if c.cmdConn == nil {
		return net.ErrClosed
	}
	_ = c.cmdConn.SetWriteDeadline(time.Now().Add(3 * time.Second))
	_, err := c.cmdConn.Write(buf)
	return err
}

func (c *Client) writeDataWithDeadline(buf []byte, timeout time.Duration) error {
	c.dataMu.Lock()
	defer c.dataMu.Unlock()
	if c.dataConn == nil {
		return net.ErrClosed
	}
	_ = c.dataConn.SetWriteDeadline(time.Now().Add(timeout))
	_, err := c.dataConn.Write(buf)
	return err
}

func (c *Client) login() (*Frame, error) {
	inner := fmt.Sprintf(`<login_request username="%s" password="%s" />`,
		html.EscapeString(c.cfg.DVRUser), html.EscapeString(c.cfg.DVRPassword))
	if err := c.writeCmd(BuildFrame(0x56F5, 100, 0, LoginSession, 0, WrapXML(inner))); err != nil {
		return nil, err
	}
	c.cmdMu.Lock()
	conn := c.cmdConn
	c.cmdMu.Unlock()
	if conn == nil {
		return nil, net.ErrClosed
	}
	for {
		_ = conn.SetReadDeadline(time.Now().Add(5 * time.Second))
		f, err := ReadFrame(conn)
		if err != nil {
			return nil, fmt.Errorf("login recv: %w", err)
		}
		if f.Cmd == 0x56F5 {
			if rep, err := ParseLoginReply(f.Payload); err == nil {
				c.sessionID.Store(rep.LoginID)
			}
			return f, nil
		}
	}
}

func (c *Client) bootstrap() error {
	seqs := []struct {
		cmd   uint32
		seq   uint32
		extra uint32
	}{
		{0x56F6, 1100, 0x00},
		{0x56F7, 1108, 0x01},
		{0x56F8, 1201, 0x00},
		{0x56F9, 1100, 0x00},
		{0x56FA, 1024, 0xFF},
		{0x56FB, 1010, 0x01},
		{0x56FC, 1010, 0x02},
		{0x56FD, 1010, 0x04},
		{0x56FE, 1010, 0x08},
		{0x56FF, 1010, 0x10},
		{0x5700, 1010, 0x20},
		{0x5701, 1010, 0x40},
		{0x5702, 1010, 0x80},
	}
	for _, item := range seqs {
		if err := c.writeCmd(BuildFrame(item.cmd, item.seq, 0, 0, item.extra, nil)); err != nil {
			return err
		}
		time.Sleep(30 * time.Millisecond)
	}
	for i := 0; i < 4; i++ {
		if err := c.writeCmd(BuildFrame(KeepAliveCmd, KeepAliveSeq, 1, 0, 0, nil)); err != nil {
			return err
		}
		time.Sleep(30 * time.Millisecond)
	}
	return nil
}

func (c *Client) sendStreamChRequest(protoCh int) error {
	base := uint32(0x5703 + protoCh*3)
	if err := c.writeCmd(BuildFrame(base, 1108, 0, 0, 0, nil)); err != nil {
		return err
	}
	time.Sleep(80 * time.Millisecond)
	inner := fmt.Sprintf(`<stream_ch_request channel="%d" stream="%d" />`, protoCh, c.cfg.Stream)
	if err := c.writeCmd(BuildFrame(base, 1201, 0, 0, 0, WrapXML(inner))); err != nil {
		return err
	}
	time.Sleep(80 * time.Millisecond)
	return nil
}

func (c *Client) readSocketID() (uint32, error) {
	for {
		_ = c.dataConn.SetReadDeadline(time.Now().Add(5 * time.Second))
		f, err := ReadFrame(c.dataReader)
		if err != nil {
			return 0, fmt.Errorf("data first frame: %w", err)
		}
		if len(f.Payload) == 4 {
			socketID := LE32(f.Payload)
			ack := BuildFrame(0, 800, 0, 0, 0, f.Payload)
			if err := c.writeDataWithDeadline(ack, 3*time.Second); err != nil {
				return 0, fmt.Errorf("media ack socket_id: %w", err)
			}
			return socketID, nil
		}
	}
}

func (c *Client) openChannel(protoCh int, socketID uint32) error {
	extra := uint32(1 << protoCh)
	base := uint32(0x5703 + protoCh*3)
	openXML := fmt.Sprintf(`<open_channel_request socket="%d" channel="%d" stream="%d" />`, socketID, protoCh, c.cfg.Stream)
	if err := c.writeCmd(BuildFrame(base+1, 200, 0, 0, extra, WrapXML(openXML))); err != nil {
		return err
	}
	audioXML := fmt.Sprintf(`<open_audio_request socket="%d" channel="%d" stream="%d" />`, socketID, protoCh, c.cfg.Stream)
	return c.writeCmd(BuildFrame(base+2, 1303, 0, 0, extra, WrapXML(audioXML)))
}

func (c *Client) cmdReadLoop(ctx context.Context) error {
	for {
		c.cmdMu.Lock()
		conn := c.cmdConn
		c.cmdMu.Unlock()
		if conn == nil {
			return net.ErrClosed
		}
		_ = conn.SetReadDeadline(time.Now().Add(time.Second))
		f, err := ReadFrame(conn)
		if err != nil {
			var ne net.Error
			if errors.As(err, &ne) && ne.Timeout() {
				select {
				case <-ctx.Done():
					return ctx.Err()
				default:
					continue
				}
			}
			return err
		}
		if f.Cmd == KeepAliveCmd && f.Seq == KeepAliveSeq && f.Flag == 0 {
			_ = c.writeCmd(BuildFrame(KeepAliveCmd, KeepAliveSeq, 1, 0, 0, nil))
			continue
		}
		k := cmdKey{cmd: f.Cmd, seq: f.Seq}
		c.pendingMu.Lock()
		ch, ok := c.pending[k]
		if ok {
			delete(c.pending, k)
		}
		c.pendingMu.Unlock()
		if ok {
			ch <- f
			continue
		}
		if c.cfg.Verbose && len(f.Payload) > 0 && bytes.Contains(f.Payload, []byte("<Message")) {
			c.logger.Printf("cmd<- 0x%04x seq=%d %s", f.Cmd, f.Seq, CompactXML(f.Payload))
		}
	}
}

func (c *Client) keepAliveLoop(ctx context.Context) error {
	t := time.NewTicker(c.cfg.KeepAlive)
	defer t.Stop()
	for {
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-t.C:
			if err := c.writeCmd(BuildFrame(KeepAliveCmd, KeepAliveSeq, 1, 0, 0, nil)); err != nil {
				return err
			}
		}
	}
}

func (c *Client) sendCmdAndWait(ctx context.Context, seq, extra uint32, xmlInner string, fixedCmd uint32) (*Frame, error) {
	if err := c.WaitReady(ctx, 4*time.Second); err != nil {
		return nil, err
	}
	cmd := fixedCmd
	if cmd == 0 {
		cmd = c.reqCounter.Add(1)
	}
	var payload []byte
	if xmlInner != "" {
		payload = WrapXML(xmlInner)
	}
	k := cmdKey{cmd: cmd, seq: seq}
	ch := make(chan *Frame, 1)

	c.pendingMu.Lock()
	c.pending[k] = ch
	c.pendingMu.Unlock()

	if err := c.writeCmd(BuildFrame(cmd, seq, 0, c.sessionID.Load(), extra, payload)); err != nil {
		c.pendingMu.Lock()
		delete(c.pending, k)
		c.pendingMu.Unlock()
		return nil, err
	}

	timer := time.NewTimer(6 * time.Second)
	defer timer.Stop()
	select {
	case f, ok := <-ch:
		if !ok || f == nil {
			return nil, errors.New("dvr connection closed during command")
		}
		return f, nil
	case <-timer.C:
		c.pendingMu.Lock()
		delete(c.pending, k)
		c.pendingMu.Unlock()
		return nil, fmt.Errorf("timeout waiting reply cmd=0x%x seq=%d", cmd, seq)
	case <-ctx.Done():
		c.pendingMu.Lock()
		delete(c.pending, k)
		c.pendingMu.Unlock()
		return nil, ctx.Err()
	}
}

func (c *Client) streamHubMedia(ctx context.Context, pubs map[uint32]*HubPublisher) error {
	pending := make([]byte, 0, 256*1024)
	tmp := make([]byte, 64*1024)
	synced := make(map[uint32]bool, len(pubs))
	openFrame := make(map[uint32]bool, len(pubs))
	bootCollect := make(map[uint32]bool, len(pubs))
	lastParsedFrameAt := time.Now()

	for {
		c.dataMu.Lock()
		conn := c.dataConn
		reader := c.dataReader
		c.dataMu.Unlock()
		if conn == nil || reader == nil {
			return net.ErrClosed
		}
		if err := conn.SetReadDeadline(time.Now().Add(mediaReadTimeout)); err != nil {
			return err
		}
		n, err := reader.Read(tmp)
		if n > 0 {
			pending = append(pending, tmp[:n]...)
			consumed, parsed := c.processHubMediaFrames(pending, pubs, synced, openFrame, bootCollect)
			if parsed {
				lastParsedFrameAt = time.Now()
			}
			if consumed > 0 {
				pending = append(pending[:0], pending[consumed:]...)
			}
		}
		if err != nil {
			var ne net.Error
			if errors.As(err, &ne) && ne.Timeout() {
				if time.Since(lastParsedFrameAt) >= mediaStallAfter {
					return fmt.Errorf("hub media stalled for %s", time.Since(lastParsedFrameAt).Round(time.Second))
				}
				select {
				case <-ctx.Done():
					return ctx.Err()
				default:
					continue
				}
			}
			return err
		}
	}
}

func (c *Client) processHubMediaFrames(pending []byte, pubs map[uint32]*HubPublisher, synced, openFrame, bootCollect map[uint32]bool) (int, bool) {
	i := 0
	parsedFrame := false
	for i+MediaHeaderLen <= len(pending) {
		if !bytes.Equal(pending[i:i+4], Magic) {
			j := bytes.Index(pending[i+1:], Magic)
			if j < 0 {
				if len(pending) > 3 {
					return len(pending) - 3, parsedFrame
				}
				return 0, parsedFrame
			}
			i += j + 1
			continue
		}
		payloadLen := int(LE32(pending[i+40 : i+44]))
		if payloadLen < 0 || payloadLen > 8*1024*1024 {
			i++
			continue
		}
		frameLen := MediaHeaderLen + payloadLen
		if len(pending) < i+frameLen {
			break
		}
		frameBytes := pending[i : i+frameLen]
		cmd := LE32(frameBytes[4:8])
		frameType := LE32(frameBytes[8:12])
		payload := frameBytes[MediaHeaderLen:]
		parsedFrame = true

		c.maybeAckMedia(cmd)

		pub, ok := pubs[cmd]
		if !ok || (frameType != 0 && frameType != 1 && frameType != 2) || payloadLen == 0 {
			i += frameLen
			continue
		}

		if frameType == 2 {
			if synced[cmd] && openFrame[cmd] {
				if chunk := ContinuationChunk(payload); len(chunk) > 0 {
					pub.Publish(chunk, false, bootCollect[cmd])
				}
			}
			i += frameLen
			continue
		}

		start := StartcodeOffset(payload)
		if start < 0 || start >= len(payload) {
			i += frameLen
			continue
		}
		chunk := payload[start:]
		if len(chunk) == 0 {
			i += frameLen
			continue
		}

		if !synced[cmd] {
			if frameType != 0 || !IsKeyframeOrConfig(chunk) {
				i += frameLen
				continue
			}
			synced[cmd] = true
			if c.cfg.Verbose {
				c.logger.Printf("hub sync acquired user_ch=%d proto_ch=%d", pub.ch.User, pub.ch.Proto)
			}
		}

		keyStart := frameType == 0 && IsKeyframeOrConfig(chunk)
		if keyStart {
			bootCollect[cmd] = true
			pub.Publish(chunk, true, false)
		} else {
			bootCollect[cmd] = false
			pub.Publish(chunk, false, false)
		}
		openFrame[cmd] = true
		i += frameLen
	}
	return i, parsedFrame
}

func (c *Client) maybeAckMedia(cmd uint32) {
	now := time.Now()
	c.ackMu.Lock()
	if c.lastMediaAck == nil {
		c.lastMediaAck = make(map[uint32]time.Time)
	}
	last := c.lastMediaAck[cmd]
	if !last.IsZero() && now.Sub(last) < mediaAckEvery {
		c.ackMu.Unlock()
		return
	}
	c.lastMediaAck[cmd] = now
	c.ackMu.Unlock()
	_ = c.writeDataWithDeadline(BuildFrame(cmd, 2, MediaAckFlag, MediaAckSession, 0, nil), mediaAckTimeout)
}

func (c *Client) openTempDataSocket(ctx context.Context) (net.Conn, uint32, error) {
	dialer := net.Dialer{Timeout: 5 * time.Second}
	conn, err := dialer.DialContext(ctx, "tcp", net.JoinHostPort(c.cfg.DVRHost, strconv.Itoa(c.cfg.DVRDataPort)))
	if err != nil {
		return nil, 0, fmt.Errorf("open temp data socket: %w", err)
	}
	_ = conn.SetReadDeadline(time.Now().Add(5 * time.Second))
	f, err := ReadFrame(conn)
	if err != nil {
		_ = conn.Close()
		return nil, 0, fmt.Errorf("read temp socket_id: %w", err)
	}
	if f.Seq != 800 || len(f.Payload) != 4 {
		_ = conn.Close()
		return nil, 0, fmt.Errorf("unexpected temp data hello seq=%d len=%d", f.Seq, len(f.Payload))
	}
	return conn, LE32(f.Payload), nil
}

// ChannelProto looks up protocol channel for a 1-based user channel.
func (c *Client) ChannelProto(userCh int) (int, bool) {
	for _, m := range c.mappings {
		if m.User == userCh {
			return int(m.Proto), true
		}
	}
	return 0, false
}

// GetChannels queries ch_basic_cfg (seq=1010) for configured channels with short TTL caching.
func (c *Client) GetChannels(ctx context.Context) ([]ChannelInfo, error) {
	c.metaMu.Lock()
	defer c.metaMu.Unlock()

	if len(c.cachedChannels) > 0 && time.Since(c.cachedChannelsAt) < 20*time.Second {
		out := make([]ChannelInfo, len(c.cachedChannels))
		copy(out, c.cachedChannels)
		return out, nil
	}

	out := make([]ChannelInfo, 0, len(c.mappings))
	gotAnyName := false
	for _, m := range c.mappings {
		ch := ChannelInfo{
			UserChannel:  m.User,
			ProtoChannel: int(m.Proto),
			Name:         fmt.Sprintf("Camera %d", m.User),
			StreamID:     fmt.Sprintf("dvr_cam%d", m.User),
		}
		f, err := c.sendCmdAndWait(ctx, 1010, 1<<m.Proto, "", 0)
		if err == nil && len(f.Payload) > 0 {
			if cfg, perr := ParseChBasicCfg(f.Payload); perr == nil {
				if strings.TrimSpace(cfg.Name) != "" {
					ch.Name = strings.TrimSpace(cfg.Name)
					gotAnyName = true
				}
				ch.RecordMask = cfg.RecordMask
			}
		}
		out = append(out, ch)
	}
	if gotAnyName {
		c.cachedChannels = append([]ChannelInfo(nil), out...)
		c.cachedChannelsAt = time.Now()
	}
	return out, nil
}

// GetSystemStatus reads dev_info + dev_cfg + channels with short TTL coalescing across clients.
func (c *Client) GetSystemStatus(ctx context.Context) SystemStatus {
	c.stateMu.RLock()
	connected := c.connected
	lastErr := c.lastErr
	c.stateMu.RUnlock()

	if !connected {
		channels, _ := c.GetChannels(ctx)
		return SystemStatus{
			Connected: false,
			LastError: lastErr,
			Channels:  channels,
		}
	}

	c.metaMu.Lock()
	if c.cachedStatus != nil && time.Since(c.cachedStatusAt) < 8*time.Second {
		st := *c.cachedStatus
		st.Channels = append([]ChannelInfo(nil), c.cachedStatus.Channels...)
		c.metaMu.Unlock()
		return st
	}
	c.metaMu.Unlock()

	channels, _ := c.GetChannels(ctx)
	st := SystemStatus{
		Connected: true,
		Channels:  channels,
	}
	if f, err := c.sendCmdAndWait(ctx, 1100, 0, "", 0); err == nil && len(f.Payload) > 0 {
		if info, perr := ParseDevInfo(f.Payload); perr == nil {
			st.BoardName = info.BoardName
			st.Firmware = info.SoftMainVer
			st.AnalogChCnt = info.AnalogChCnt
			st.DiskTotalMB = info.DiskTotalMB
			st.DiskFreeMB = info.DiskFreeMB
			st.DiskModel = info.DiskType
		}
	}
	if f, err := c.sendCmdAndWait(ctx, 1000, 0, "", 0); err == nil && len(f.Payload) > 0 {
		if dcfg, perr := ParseDevCfg(f.Payload); perr == nil {
			st.DVRName = dcfg.DVRName
			st.DVRTime = dcfg.FormattedTime()
		}
	}

	c.metaMu.Lock()
	cp := st
	cp.Channels = append([]ChannelInfo(nil), st.Channels...)
	c.cachedStatus = &cp
	c.cachedStatusAt = time.Now()
	c.metaMu.Unlock()
	return st
}

// GetSettings reads non-secret DVR and per-channel settings with short TTL coalescing.
func (c *Client) GetSettings(ctx context.Context) (*SettingsSnapshot, error) {
	if err := c.WaitReady(ctx, 2*time.Second); err != nil {
		return nil, err
	}

	c.metaMu.Lock()
	if c.cachedSettings != nil && time.Since(c.cachedSettingsAt) < 15*time.Second {
		cp := *c.cachedSettings
		cp.Channels = append([]ChannelSettings(nil), c.cachedSettings.Channels...)
		c.metaMu.Unlock()
		return &cp, nil
	}
	c.metaMu.Unlock()

	snap := &SettingsSnapshot{}
	fDev, err := c.sendCmdAndWait(ctx, 1000, 0, "", 0)
	if err != nil {
		return nil, fmt.Errorf("read dev_cfg: %w", err)
	}
	if len(fDev.Payload) > 0 {
		if d, perr := ParseDevCfg(fDev.Payload); perr == nil {
			snap.Device.DVRName = d.DVRName
			snap.Device.DVRID = d.DVRID
			snap.Device.VideoStandard = d.VideoStandard
			snap.Device.DVRTime = d.FormattedTime()
		}
	}
	if f, err := c.sendCmdAndWait(ctx, 1006, 0, "", 0); err == nil && len(f.Payload) > 0 {
		if disk, perr := ParseDiskCfg(f.Payload); perr == nil {
			snap.Device.Overwrite = disk.Overwrite == 1
		} else {
			snap.Device.Overwrite = bytes.Contains(f.Payload, []byte(`overwrite="1"`))
		}
	}
	if f, err := c.sendCmdAndWait(ctx, 1002, 0, "", 0); err == nil && len(f.Payload) > 0 {
		if dst, perr := ParseDSTCfg(f.Payload); perr == nil {
			snap.DST.Enable = dst.Enable == 1
			snap.DST.AdjustMinutes = dst.AdjustTimeLenS / 60
			if snap.DST.AdjustMinutes <= 0 {
				snap.DST.AdjustMinutes = 60
			}
			snap.DST.BeginMonth = dst.BeginMonth + 1
			snap.DST.BeginWeekIndex = dst.BeginWeekIndex
			snap.DST.BeginWeekDay = dst.BeginWeekDay
			snap.DST.BeginHour = dst.BeginHour
			snap.DST.BeginMinute = dst.BeginMinute
			snap.DST.BeginSecond = dst.BeginSecond
			snap.DST.EndMonth = dst.EndMonth + 1
			snap.DST.EndWeekIndex = dst.EndWeekIndex
			snap.DST.EndWeekDay = dst.EndWeekDay
			snap.DST.EndHour = dst.EndHour
			snap.DST.EndMinute = dst.EndMinute
			snap.DST.EndSecond = dst.EndSecond
		}
	}
	if f, err := c.sendCmdAndWait(ctx, 1004, 0, "", 0); err == nil && len(f.Payload) > 0 {
		if n, perr := ParseNTPCfg(f.Payload); perr == nil {
			snap.NTP.Enable = n.Enable == 1
			snap.NTP.Server = n.Server
			snap.NTP.Interval = n.Interval
			snap.NTP.TzHour = n.TzHour
			snap.NTP.TzMinute = n.TzMinute
		}
	}
	if f, err := c.sendCmdAndWait(ctx, 1020, 0, "", 0); err == nil && len(f.Payload) > 0 {
		if netCfg, perr := ParseNetBasicCfg(f.Payload); perr == nil {
			snap.Network.DHCPEnable = netCfg.DHCPEnable == 1
			snap.Network.IP = formatPackedIPv4(netCfg.IP)
			snap.Network.SubnetMask = formatPackedIPv4(netCfg.Submask)
			snap.Network.Gateway = formatPackedIPv4(netCfg.Gateway)
			snap.Network.DNS1 = formatPackedIPv4(netCfg.DNS1)
			snap.Network.DNS2 = formatPackedIPv4(netCfg.DNS2)
			snap.Network.HTTPPort = netCfg.HTTPPort
			snap.Network.CmdPort = netCfg.CmdPort
			snap.Network.DataPort = netCfg.DataPort
			snap.Network.MobilePort = netCfg.MobilePort
		}
	}
	for _, m := range c.mappings {
		cs := ChannelSettings{
			UserChannel:  m.User,
			ProtoChannel: int(m.Proto),
			Name:         fmt.Sprintf("Camera %d", m.User),
		}
		if f, err := c.sendCmdAndWait(ctx, 1010, 1<<m.Proto, "", 0); err == nil && len(f.Payload) > 0 {
			if basic, perr := ParseChBasicCfg(f.Payload); perr == nil {
				if strings.TrimSpace(basic.Name) != "" {
					cs.Name = strings.TrimSpace(basic.Name)
				}
				cs.Brightness = basic.Brightness
				cs.Contrast = basic.Contrast
				cs.Saturation = basic.Saturation
				cs.Hue = basic.Hue
				cs.MotionEnable = basic.MotionEnable == 1
			}
		}
		if f, err := c.sendCmdAndWait(ctx, 1016, 1<<m.Proto, "", 0); err == nil && len(f.Payload) > 0 {
			if q, perr := ParseRecQltyCfg(f.Payload); perr == nil {
				cs.FrameRate = q.FrameRate
				cs.Resolution = q.Resolution
				cs.BitrateKbps = q.Bitrate
			}
		}
		snap.Channels = append(snap.Channels, cs)
	}

	if snap.Device.DVRName != "" || len(snap.Channels) > 0 {
		c.metaMu.Lock()
		cp := *snap
		cp.Channels = append([]ChannelSettings(nil), snap.Channels...)
		c.cachedSettings = &cp
		c.cachedSettingsAt = time.Now()
		c.metaMu.Unlock()
	}
	return snap, nil
}

func (c *Client) invalidateMetaCache(clearDates bool) {
	c.metaMu.Lock()
	c.cachedStatus = nil
	c.cachedStatusAt = time.Time{}
	c.cachedSettings = nil
	c.cachedSettingsAt = time.Time{}
	c.metaMu.Unlock()
	if clearDates {
		c.datesMu.Lock()
		c.datesCache = make(map[int]cachedDates)
		c.datesMu.Unlock()
	}
}

func parseDVRTimeInput(raw string) (time.Time, error) {
	s := strings.TrimSpace(raw)
	layouts := []string{
		"2006-01-02 15:04:05",
		"2006-01-02T15:04:05",
		"2006-01-02 15:04",
		"2006-01-02T15:04",
	}
	for _, layout := range layouts {
		if t, err := time.Parse(layout, s); err == nil {
			if t.Year() < 2000 || t.Year() > 2099 {
				return time.Time{}, fmt.Errorf("%w: year must be between 2000 and 2099", ErrInvalidSettings)
			}
			return t, nil
		}
	}
	return time.Time{}, fmt.Errorf("%w: invalid dvrTime (expected YYYY-MM-DD HH:MM:SS)", ErrInvalidSettings)
}

func validateSettingsUpdate(upd SettingsUpdate) (*time.Time, error) {
	if upd.Device == nil && upd.DST == nil && upd.NTP == nil {
		return nil, fmt.Errorf("%w: no settings fields provided", ErrInvalidSettings)
	}
	var parsedTime *time.Time
	if upd.Device != nil {
		if upd.Device.DVRName != nil {
			name := strings.TrimSpace(*upd.Device.DVRName)
			if name == "" || len(name) > 32 || strings.ContainsAny(name, "<>&\"\r\n\x00") {
				return nil, fmt.Errorf("%w: invalid dvrName", ErrInvalidSettings)
			}
		}
		if upd.Device.DVRID != nil {
			idStr := strings.TrimSpace(*upd.Device.DVRID)
			idNum, err := strconv.Atoi(idStr)
			if err != nil || idNum < 0 || idNum > 999999 {
				return nil, fmt.Errorf("%w: invalid dvrId", ErrInvalidSettings)
			}
		}
		if upd.Device.VideoStandard != nil {
			std := strings.TrimSpace(*upd.Device.VideoStandard)
			if std != "1" && std != "2" {
				return nil, fmt.Errorf("%w: videoStandard must be 1 (NTSC) or 2 (PAL)", ErrInvalidSettings)
			}
		}
		if upd.Device.DVRTime != nil {
			t, err := parseDVRTimeInput(*upd.Device.DVRTime)
			if err != nil {
				return nil, err
			}
			parsedTime = &t
		}
	}
	if upd.NTP != nil {
		if upd.NTP.Server != nil {
			srv := strings.TrimSpace(*upd.NTP.Server)
			if srv == "" || !ntpHostRe.MatchString(srv) {
				return nil, fmt.Errorf("%w: invalid NTP server hostname", ErrInvalidSettings)
			}
		}
		if upd.NTP.Interval != nil {
			if *upd.NTP.Interval < 60 || *upd.NTP.Interval > 604800 {
				return nil, fmt.Errorf("%w: NTP interval must be between 60 and 604800 seconds", ErrInvalidSettings)
			}
		}
		if upd.NTP.TzHour != nil {
			if *upd.NTP.TzHour < -12 || *upd.NTP.TzHour > 14 {
				return nil, fmt.Errorf("%w: tzHour must be between -12 and 14", ErrInvalidSettings)
			}
		}
		if upd.NTP.TzMinute != nil {
			if *upd.NTP.TzMinute < 0 || *upd.NTP.TzMinute > 59 {
				return nil, fmt.Errorf("%w: tzMinute must be between 0 and 59", ErrInvalidSettings)
			}
		}
	}
	if upd.DST != nil {
		if upd.DST.AdjustMinutes != nil && (*upd.DST.AdjustMinutes < 1 || *upd.DST.AdjustMinutes > 180) {
			return nil, fmt.Errorf("%w: dst adjustMinutes must be between 1 and 180", ErrInvalidSettings)
		}
		checkInt := func(p *int, minV, maxV int, name string) error {
			if p != nil && (*p < minV || *p > maxV) {
				return fmt.Errorf("%w: invalid %s (%d..%d)", ErrInvalidSettings, name, minV, maxV)
			}
			return nil
		}
		for _, chk := range []error{
			checkInt(upd.DST.BeginMonth, 1, 12, "dst beginMonth"),
			checkInt(upd.DST.BeginWeekIndex, 1, 5, "dst beginWeekIndex"),
			checkInt(upd.DST.BeginWeekDay, 0, 6, "dst beginWeekDay"),
			checkInt(upd.DST.BeginHour, 0, 23, "dst beginHour"),
			checkInt(upd.DST.BeginMinute, 0, 59, "dst beginMinute"),
			checkInt(upd.DST.BeginSecond, 0, 59, "dst beginSecond"),
			checkInt(upd.DST.EndMonth, 1, 12, "dst endMonth"),
			checkInt(upd.DST.EndWeekIndex, 1, 5, "dst endWeekIndex"),
			checkInt(upd.DST.EndWeekDay, 0, 6, "dst endWeekDay"),
			checkInt(upd.DST.EndHour, 0, 23, "dst endHour"),
			checkInt(upd.DST.EndMinute, 0, 59, "dst endMinute"),
			checkInt(upd.DST.EndSecond, 0, 59, "dst endSecond"),
		} {
			if chk != nil {
				return nil, chk
			}
		}
	}
	return parsedTime, nil
}

// UpdateSettings validates and applies device, clock, DST, NTP, and disk settings via DVRIP.
func (c *Client) UpdateSettings(ctx context.Context, upd SettingsUpdate) (*SettingsSnapshot, error) {
	parsedTime, err := validateSettingsUpdate(upd)
	if err != nil {
		return nil, err
	}
	if err := c.WaitReady(ctx, 4*time.Second); err != nil {
		return nil, err
	}

	c.settingsMu.Lock()
	defer c.settingsMu.Unlock()

	if upd.Device != nil {
		needDevCfg := upd.Device.DVRName != nil ||
			upd.Device.DVRID != nil ||
			upd.Device.VideoStandard != nil ||
			parsedTime != nil
		if needDevCfg {
			f, err := c.sendCmdAndWait(ctx, 1000, 0, "", 0)
			if err != nil {
				return nil, fmt.Errorf("read current dev_cfg: %w", err)
			}
			cur, err := ParseDevCfg(f.Payload)
			if err != nil {
				return nil, fmt.Errorf("parse current dev_cfg: %w", err)
			}
			if upd.Device.DVRName != nil {
				cur.DVRName = strings.TrimSpace(*upd.Device.DVRName)
			}
			if upd.Device.DVRID != nil {
				cur.DVRID = strings.TrimSpace(*upd.Device.DVRID)
			}
			if upd.Device.VideoStandard != nil {
				cur.VideoStandard = strings.TrimSpace(*upd.Device.VideoStandard)
			}
			if parsedTime != nil {
				cur.Year = parsedTime.Year()
				cur.Month = int(parsedTime.Month()) - 1
				cur.Day = parsedTime.Day()
				cur.Hour = parsedTime.Hour()
				cur.Minute = parsedTime.Minute()
				cur.Second = parsedTime.Second()
			}
			rep, err := c.sendCmdAndWait(ctx, 1001, 0, FormatDevCfgXML(*cur), 0)
			if err != nil {
				return nil, fmt.Errorf("write dev_cfg: %w", err)
			}
			if serr := checkCmdStatus(rep, "set_dev_cfg"); serr != nil {
				return nil, serr
			}
		}

		if upd.Device.DiskOverwrite != nil {
			ow := 0
			if *upd.Device.DiskOverwrite {
				ow = 1
			}
			rep, err := c.sendCmdAndWait(ctx, 1007, 0, FormatDiskCfgXML(ow), 0)
			if err != nil {
				return nil, fmt.Errorf("write disk_cfg: %w", err)
			}
			if serr := checkCmdStatus(rep, "set_disk_cfg"); serr != nil {
				return nil, serr
			}
		}
	}

	if upd.DST != nil {
		f, err := c.sendCmdAndWait(ctx, 1002, 0, "", 0)
		if err != nil {
			return nil, fmt.Errorf("read current dst_cfg: %w", err)
		}
		cur, err := ParseDSTCfg(f.Payload)
		if err != nil {
			return nil, fmt.Errorf("parse current dst_cfg: %w", err)
		}
		if upd.DST.Enable != nil {
			if *upd.DST.Enable {
				cur.Enable = 1
			} else {
				cur.Enable = 0
			}
		}
		if upd.DST.AdjustMinutes != nil {
			cur.AdjustTimeLenS = *upd.DST.AdjustMinutes * 60
		}
		if upd.DST.BeginMonth != nil {
			cur.BeginMonth = *upd.DST.BeginMonth - 1
		}
		if upd.DST.BeginWeekIndex != nil {
			cur.BeginWeekIndex = *upd.DST.BeginWeekIndex
		}
		if upd.DST.BeginWeekDay != nil {
			cur.BeginWeekDay = *upd.DST.BeginWeekDay
		}
		if upd.DST.BeginHour != nil {
			cur.BeginHour = *upd.DST.BeginHour
		}
		if upd.DST.BeginMinute != nil {
			cur.BeginMinute = *upd.DST.BeginMinute
		}
		if upd.DST.BeginSecond != nil {
			cur.BeginSecond = *upd.DST.BeginSecond
		}
		if upd.DST.EndMonth != nil {
			cur.EndMonth = *upd.DST.EndMonth - 1
		}
		if upd.DST.EndWeekIndex != nil {
			cur.EndWeekIndex = *upd.DST.EndWeekIndex
		}
		if upd.DST.EndWeekDay != nil {
			cur.EndWeekDay = *upd.DST.EndWeekDay
		}
		if upd.DST.EndHour != nil {
			cur.EndHour = *upd.DST.EndHour
		}
		if upd.DST.EndMinute != nil {
			cur.EndMinute = *upd.DST.EndMinute
		}
		if upd.DST.EndSecond != nil {
			cur.EndSecond = *upd.DST.EndSecond
		}
		rep, err := c.sendCmdAndWait(ctx, 1003, 0, FormatDSTCfgXML(*cur), 0)
		if err != nil {
			return nil, fmt.Errorf("write dst_cfg: %w", err)
		}
		if serr := checkCmdStatus(rep, "set_dst_cfg"); serr != nil {
			return nil, serr
		}
	}

	if upd.NTP != nil {
		f, err := c.sendCmdAndWait(ctx, 1004, 0, "", 0)
		if err != nil {
			return nil, fmt.Errorf("read current ntp_cfg: %w", err)
		}
		cur, err := ParseNTPCfg(f.Payload)
		if err != nil {
			return nil, fmt.Errorf("parse current ntp_cfg: %w", err)
		}
		if upd.NTP.Enable != nil {
			if *upd.NTP.Enable {
				cur.Enable = 1
			} else {
				cur.Enable = 0
			}
		}
		if upd.NTP.Server != nil {
			cur.Server = strings.TrimSpace(*upd.NTP.Server)
		}
		if upd.NTP.Interval != nil {
			cur.Interval = *upd.NTP.Interval
		}
		if upd.NTP.TzHour != nil {
			cur.TzHour = *upd.NTP.TzHour
		}
		if upd.NTP.TzMinute != nil {
			cur.TzMinute = *upd.NTP.TzMinute
		}
		rep, err := c.sendCmdAndWait(ctx, 1005, 0, FormatNTPCfgXML(*cur), 0)
		if err != nil {
			return nil, fmt.Errorf("write ntp_cfg: %w", err)
		}
		if serr := checkCmdStatus(rep, "set_ntp_cfg"); serr != nil {
			return nil, serr
		}
	}

	clearDates := parsedTime != nil || upd.DST != nil || upd.NTP != nil
	c.invalidateMetaCache(clearDates)
	return c.GetSettings(ctx)
}

func checkCmdStatus(f *Frame, op string) error {
	if f != nil && f.Rsv != 0 {
		if f.Rsv == 1000 {
			return fmt.Errorf("%s rejected by DVR (code=1000: check DVR_USER permissions)", op)
		}
		return fmt.Errorf("%s rejected by DVR (code=%d)", op, f.Rsv)
	}
	return nil
}

// openFindSession serializes seq=700/701/702 file queries on the DVR.
func (c *Client) openFindSession(ctx context.Context, protoCh int, startTS, stopTS int64) (net.Conn, func(), error) {
	c.findMu.Lock()

	var ds net.Conn
	for attempt := 0; attempt < 2; attempt++ {
		var sockID uint32
		var err error
		ds, sockID, err = c.openTempDataSocket(ctx)
		if err != nil {
			c.findMu.Unlock()
			return nil, nil, err
		}

		inner := fmt.Sprintf(`<start_find_file_request file_type="-1" socket="%d" start_time="%d" stop_time="%d" />`,
			sockID, startTS, stopTS)
		f, err := c.sendCmdAndWait(ctx, 700, 1<<protoCh, inner, 0)
		if err != nil {
			_ = ds.Close()
			c.closeStatefulCmd(702, 0)
			c.findMu.Unlock()
			return nil, nil, err
		}
		if f != nil && f.Rsv == 0xffffffff && attempt == 0 && ctx.Err() == nil {
			_ = ds.Close()
			c.closeStatefulCmd(702, 0)
			continue
		}
		if serr := checkCmdStatus(f, "start_find_file"); serr != nil {
			_ = ds.Close()
			c.findMu.Unlock()
			return nil, nil, serr
		}
		break
	}

	var once sync.Once
	cleanup := func() {
		once.Do(func() {
			c.closeStatefulCmd(702, 0)
			_ = ds.Close()
			c.findMu.Unlock()
		})
	}
	return ds, cleanup, nil
}

// FindFiles queries recordings on protoCh in [startTS, stopTS] using seq=700/701/702.
func (c *Client) FindFiles(ctx context.Context, protoCh int, startTS, stopTS int64) ([]RecordingFile, error) {
	ds, cleanup, err := c.openFindSession(ctx, protoCh, startTS, stopTS)
	if err != nil {
		return nil, err
	}
	defer cleanup()

	reqPayload := make([]byte, 8)
	copy(reqPayload[0:4], []byte{50, 0, 0, 0})
	copy(reqPayload[4:8], []byte{0x40, 0x38, 0, 0}) // 14400

	var results []RecordingFile
	for {
		if err := ctx.Err(); err != nil {
			return nil, err
		}
		_ = ds.SetWriteDeadline(time.Now().Add(3 * time.Second))
		if _, err := ds.Write(BuildFrame(0, 701, 0, 0, 0, reqPayload)); err != nil {
			return nil, fmt.Errorf("find_file req write: %w", err)
		}
		_ = ds.SetReadDeadline(time.Now().Add(12 * time.Second))
		f, err := ReadFrame(ds)
		if err != nil {
			if errors.Is(err, io.EOF) {
				break
			}
			return nil, fmt.Errorf("find_file reply read: %w", err)
		}
		if f.Seq != 701 {
			continue
		}
		if len(f.Payload) == 0 {
			break
		}
		batch, err := ParseFileRecordset(f.Payload)
		if err != nil {
			return nil, err
		}
		results = append(results, batch...)
		if f.Rsv == 0xffffffff {
			break
		}
	}
	return results, nil
}

// HasRecordingsOnDay probes whether protoCh has at least one recording in [startTS, stopTS].
func (c *Client) HasRecordingsOnDay(ctx context.Context, protoCh int, startTS, stopTS int64) (bool, error) {
	ds, cleanup, err := c.openFindSession(ctx, protoCh, startTS, stopTS)
	if err != nil {
		return false, err
	}
	defer cleanup()

	reqPayload := []byte{1, 0, 0, 0, 0x00, 0x04, 0x00, 0x00} // entry_cnt=1, buf_len=1024
	_ = ds.SetWriteDeadline(time.Now().Add(3 * time.Second))
	if _, err := ds.Write(BuildFrame(0, 701, 0, 0, 0, reqPayload)); err != nil {
		return false, fmt.Errorf("has_rec write: %w", err)
	}
	_ = ds.SetReadDeadline(time.Now().Add(6 * time.Second))
	f, err := ReadFrame(ds)
	if err != nil {
		if errors.Is(err, io.EOF) {
			return false, nil
		}
		return false, fmt.Errorf("has_rec read: %w", err)
	}
	if len(f.Payload) == 0 {
		return false, nil
	}
	items, perr := ParseFileRecordset(f.Payload)
	if perr != nil {
		return bytes.Contains(f.Payload, []byte("<id0 ")), nil
	}
	return len(items) > 0, nil
}

// FindAvailableDates scans recent days backwards to discover available recording dates and bounds.
func (c *Client) FindAvailableDates(ctx context.Context, userCh, protoCh int, forceRefresh bool) (*RecordingDateRange, error) {
	c.datesScanMu.Lock()
	defer c.datesScanMu.Unlock()

	c.datesMu.Lock()
	if !forceRefresh {
		if entry, ok := c.datesCache[protoCh]; ok && time.Now().Before(entry.expiresAt) {
			res := *entry.result
			res.Dates = append([]string(nil), entry.result.Dates...)
			c.datesMu.Unlock()
			return &res, nil
		}
	}
	c.datesMu.Unlock()

	anchor := time.Now().UTC()
	if f, err := c.sendCmdAndWait(ctx, 1000, 0, "", 0); err == nil && len(f.Payload) > 0 {
		if dcfg, perr := ParseDevCfg(f.Payload); perr == nil {
			dvrDay := time.Date(dcfg.Year, time.Month(dcfg.Month+1), dcfg.Day, 0, 0, 0, 0, time.UTC)
			if dvrDay.After(anchor) {
				anchor = dvrDay
			}
		}
	}
	anchor = time.Date(anchor.Year(), anchor.Month(), anchor.Day(), 0, 0, 0, 0, time.UTC).AddDate(0, 0, 1)

	const maxLookback = 35
	const stopAfterEmptyStreak = 7
	var found []string
	emptyStreak := 0

	for i := 0; i < maxLookback; i++ {
		if err := ctx.Err(); err != nil {
			return nil, err
		}
		day := anchor.AddDate(0, 0, -i)
		startTS := day.Unix()
		stopTS := startTS + 86399
		has, err := c.HasRecordingsOnDay(ctx, protoCh, startTS, stopTS)
		if err != nil {
			return nil, err
		}
		if has {
			found = append(found, day.Format("2006-01-02"))
			emptyStreak = 0
		} else if len(found) > 0 {
			emptyStreak++
			if emptyStreak >= stopAfterEmptyStreak {
				break
			}
		}
	}

	sort.Strings(found)
	out := &RecordingDateRange{
		Channel: userCh,
		Dates:   found,
	}
	if len(found) > 0 {
		out.MinDate = found[0]
		out.MaxDate = found[len(found)-1]
	}

	c.datesMu.Lock()
	c.datesCache[protoCh] = cachedDates{
		expiresAt: time.Now().Add(5 * time.Minute),
		result:    out,
	}
	c.datesMu.Unlock()

	copyOut := *out
	copyOut.Dates = append([]string(nil), out.Dates...)
	return &copyOut, nil
}

type playbackSlot struct {
	cancel context.CancelFunc
	done   chan struct{}
}

// AcquirePlaybackSlot claims the DVR's global exclusive playback slot (preempting
// any active stream on any channel) and waits for its seq=302 teardown before returning.
func (c *Client) AcquirePlaybackSlot(ctx context.Context, protoCh int, abortFn context.CancelFunc) (func(), error) {
	if abortFn == nil {
		abortFn = func() {}
	}
	cur := &playbackSlot{
		cancel: abortFn,
		done:   make(chan struct{}),
	}

	c.pbMu.Lock()
	prev := c.activePbSlot
	c.activePbSlot = cur
	if prev != nil {
		if c.logger != nil {
			c.logger.Printf("playback slot preempted for proto_ch=%d", protoCh)
		}
		prev.cancel()
	}
	c.pbMu.Unlock()

	if prev != nil {
		<-prev.done
	}

	if err := ctx.Err(); err != nil {
		c.pbMu.Lock()
		if c.activePbSlot == cur {
			c.activePbSlot = nil
		}
		c.pbMu.Unlock()
		close(cur.done)
		return nil, err
	}

	var once sync.Once
	release := func() {
		once.Do(func() {
			c.pbMu.Lock()
			if c.activePbSlot == cur {
				c.activePbSlot = nil
			}
			c.pbMu.Unlock()
			close(cur.done)
		})
	}
	return release, nil
}

// StreamPlayback opens a DVR playback session and delivers Annex-B H.264 frames via onFrame.
func (c *Client) StreamPlayback(ctx context.Context, protoCh int, startTS, stopTS, seekTS int64, onFrame func(PlaybackFrame) error) error {
	if seekTS < startTS {
		seekTS = startTS
	}
	extraMask := uint32(1 << protoCh)

	c.pbCmdMu.Lock()
	var ds net.Conn
	for attempt := 0; attempt < 2; attempt++ {
		var sockID uint32
		var err error
		ds, sockID, err = c.openTempDataSocket(ctx)
		if err != nil {
			c.pbCmdMu.Unlock()
			return err
		}
		startXML := fmt.Sprintf(`<start_playback_request socket="%d" start_time="%d" stop_time="%d" />`, sockID, startTS, stopTS)
		f, err := c.sendCmdAndWait(ctx, 300, extraMask, startXML, 0)
		if err != nil {
			_ = ds.Close()
			c.closeStatefulCmd(302, extraMask)
			c.pbCmdMu.Unlock()
			return err
		}
		if f != nil && f.Rsv == 0xffffffff && attempt == 0 && ctx.Err() == nil {
			_ = ds.Close()
			c.closeStatefulCmd(302, 0)
			continue
		}
		if serr := checkCmdStatus(f, "start_playback"); serr != nil {
			_ = ds.Close()
			c.pbCmdMu.Unlock()
			return serr
		}
		seekXML := fmt.Sprintf(`<playback_seek_request time="%d" />`, seekTS)
		if f, err := c.sendCmdAndWait(ctx, 301, extraMask, seekXML, 2); err != nil {
			_ = ds.Close()
			c.closeStatefulCmd(302, extraMask)
			c.pbCmdMu.Unlock()
			return err
		} else if serr := checkCmdStatus(f, "playback_seek"); serr != nil {
			_ = ds.Close()
			c.closeStatefulCmd(302, extraMask)
			c.pbCmdMu.Unlock()
			return serr
		}
		break
	}
	c.pbCmdMu.Unlock()

	doneReading := make(chan struct{})
	defer close(doneReading)
	go func() {
		select {
		case <-ctx.Done():
			_ = ds.Close()
		case <-doneReading:
		}
	}()
	defer ds.Close()
	defer c.closeStatefulCmd(302, extraMask)

	pullFrame := BuildFrame(0, 303, 0, 0, extraMask, []byte{3, 0, 0, 0})
	_ = ds.SetWriteDeadline(time.Now().Add(2 * time.Second))
	if _, err := ds.Write(pullFrame); err != nil {
		return fmt.Errorf("playback pull init: %w", err)
	}

	const rawPullEvery = 8
	const readTimeout = 700 * time.Millisecond
	const maxIdleTimeouts = 20

	pending := make([]byte, 0, 256*1024)
	tmp := make([]byte, 64*1024)
	rawSincePull := 0
	rawFrames := 0
	sentFrames := 0
	var lastTSSec uint32
	synced := false
	idleTimeouts := 0
	exitReason := "unknown"

	defer func() {
		if ctx.Err() == nil && (sentFrames < 50 || exitReason != "past_stop_ts") {
			c.logger.Printf("playback finished: proto_ch=%d seek=%d stop=%d raw=%d sent=%d last_ts=%d reason=%s",
				protoCh, seekTS, stopTS, rawFrames, sentFrames, lastTSSec, exitReason)
		}
	}()

	for {
		if err := ctx.Err(); err != nil {
			exitReason = "ctx_canceled"
			return err
		}
		_ = ds.SetReadDeadline(time.Now().Add(readTimeout))
		n, err := ds.Read(tmp)
		if n > 0 {
			idleTimeouts = 0
			pending = append(pending, tmp[:n]...)
			i := 0
			for i+HeaderLen <= len(pending) {
				if !bytes.Equal(pending[i:i+4], Magic) {
					j := bytes.Index(pending[i+1:], Magic)
					if j < 0 {
						if len(pending) > 3 {
							i = len(pending) - 3
						}
						break
					}
					i += j + 1
					continue
				}
				seq := LE32(pending[i+8 : i+12])
				if seq != 0 && seq != 1 {
					hdr32Len := int(LE32(pending[i+28 : i+32]))
					if hdr32Len < 0 || hdr32Len > 1024*1024 {
						i++
						continue
					}
					if i+HeaderLen+hdr32Len > len(pending) {
						break
					}
					i += HeaderLen + hdr32Len
					continue
				}
				if i+MediaHeaderLen > len(pending) {
					break
				}
				tsSec := LE32(pending[i+32 : i+36])
				tsUSec := LE32(pending[i+36 : i+40])
				plen := int(LE32(pending[i+40 : i+44]))
				if plen < 0 || plen > 8*1024*1024 {
					i++
					continue
				}
				frameLen := MediaHeaderLen + plen
				if i+frameLen > len(pending) {
					break
				}
				payload := pending[i+MediaHeaderLen : i+frameLen]
				i += frameLen

				rawFrames++
				rawSincePull++
				lastTSSec = tsSec
				if rawSincePull >= rawPullEvery {
					_ = ds.SetWriteDeadline(time.Now().Add(2 * time.Second))
					if _, werr := ds.Write(pullFrame); werr != nil {
						if ctx.Err() != nil {
							return ctx.Err()
						}
						exitReason = "pull_write_err"
						return werr
					}
					rawSincePull = 0
				}

				if plen == 0 {
					continue
				}
				startOff := StartcodeOffset(payload)
				if startOff < 0 || startOff >= len(payload) {
					continue
				}
				annexB := payload[startOff:]
				isKey := seq == 0 && IsKeyframeOrConfig(annexB)
				if !synced {
					if !isKey {
						continue
					}
					synced = true
				}
				if stopTS > 0 && int64(tsSec) > stopTS+2 {
					exitReason = "past_stop_ts"
					return nil
				}
				if cbErr := onFrame(PlaybackFrame{
					TimestampSec:  tsSec,
					TimestampUSec: tsUSec,
					IsKeyframe:    isKey,
					AnnexB:        annexB,
				}); cbErr != nil {
					exitReason = "callback_err"
					return cbErr
				}
				sentFrames++
			}
			if i > 0 {
				pending = append(pending[:0], pending[i:]...)
			}
		}
		if err != nil {
			if ctx.Err() != nil {
				exitReason = "ctx_canceled"
				return ctx.Err()
			}
			if errors.Is(err, io.EOF) {
				exitReason = "dvr_eof"
				return nil
			}
			var ne net.Error
			if errors.As(err, &ne) && ne.Timeout() {
				idleTimeouts++
				if idleTimeouts >= maxIdleTimeouts {
					exitReason = "idle_timeout"
					return nil
				}
				_ = ds.SetWriteDeadline(time.Now().Add(2 * time.Second))
				if _, werr := ds.Write(pullFrame); werr != nil {
					if ctx.Err() != nil {
						return ctx.Err()
					}
					exitReason = "pull_retry_err"
					return werr
				}
				rawSincePull = 0
				continue
			}
			exitReason = err.Error()
			return err
		}
	}
}

// --- XML Response Parsers ---

type xmlEnvelope struct {
	Header struct {
		LoginReply    *xmlLoginReply    `xml:"login_reply"`
		DevInfo       *xmlDevInfo       `xml:"dev_info"`
		DevCfg        *xmlDevCfg        `xml:"dev_cfg"`
		DiskCfg       *xmlDiskCfg       `xml:"disk_cfg"`
		DSTCfg        *xmlDSTCfg        `xml:"dst_cfg"`
		NTPCfg        *xmlNTPCfg        `xml:"ntp_cfg"`
		NetBasicCfg   *xmlNetBasicCfg   `xml:"net_basic_cfg"`
		ChBasicCfg    *xmlChBasicCfg    `xml:"ch_basic_cfg"`
		RecQltyCfg    *xmlRecQltyCfg    `xml:"rec_qlty_cfg"`
		FileRecordset *xmlFileRecordset `xml:"file_recordset"`
	} `xml:"Header"`
}

type xmlLoginReply struct {
	DataPort int    `xml:"data_port,attr"`
	LoginID  uint32 `xml:"login_id,attr"`
}

type xmlDevInfo struct {
	BoardName   string `xml:"board_name,attr"`
	SoftMainVer string `xml:"soft_main_ver,attr"`
	AnalogChCnt int    `xml:"analog_ch_cnt,attr"`
	Disk        struct {
		Disk1 struct {
			TotalSize int64  `xml:"total_size,attr"`
			FreeSize  int64  `xml:"free_size,attr"`
			DiskType  string `xml:"disk_type,attr"`
		} `xml:"disk1"`
	} `xml:"disk"`
}

type devInfoParsed struct {
	BoardName   string
	SoftMainVer string
	AnalogChCnt int
	DiskTotalMB int64
	DiskFreeMB  int64
	DiskType    string
}

type xmlDevCfg struct {
	DVRName       string `xml:"dvr_name,attr"`
	DVRID         string `xml:"dvr_id,attr"`
	VideoStandard string `xml:"video_standard,attr"`
	Lat           string `xml:"lat,attr"`
	Lng           string `xml:"lng,attr"`
	Year          int    `xml:"year,attr"`
	Month         int    `xml:"month,attr"`
	Day           int    `xml:"day,attr"`
	Hour          int    `xml:"hour,attr"`
	Minute        int    `xml:"minute,attr"`
	Second        int    `xml:"second,attr"`
}

func (d xmlDevCfg) FormattedTime() string {
	// DVR firmware returns 0-indexed month (11 = December)
	return fmt.Sprintf("%04d-%02d-%02d %02d:%02d:%02d", d.Year, d.Month+1, d.Day, d.Hour, d.Minute, d.Second)
}

type xmlDiskCfg struct {
	Overwrite int `xml:"overwrite,attr"`
}

type xmlDSTCfg struct {
	Enable         int `xml:"dst_enable,attr"`
	AdjustTimeLenS int `xml:"adjust_time_len_s,attr"`
	BeginMonth     int `xml:"begin_month,attr"`
	BeginWeekIndex int `xml:"begin_week_index,attr"`
	BeginWeekDay   int `xml:"begin_week_day,attr"`
	BeginHour      int `xml:"begin_hour,attr"`
	BeginMinute    int `xml:"begin_minute,attr"`
	BeginSecond    int `xml:"begin_second,attr"`
	EndMonth       int `xml:"end_month,attr"`
	EndWeekIndex   int `xml:"end_week_index,attr"`
	EndWeekDay     int `xml:"end_week_day,attr"`
	EndHour        int `xml:"end_hour,attr"`
	EndMinute      int `xml:"end_minute,attr"`
	EndSecond      int `xml:"end_second,attr"`
}

type xmlNTPCfg struct {
	Server   string `xml:"ntp_srv,attr"`
	Enable   int    `xml:"ntp_enable,attr"`
	Interval int    `xml:"interval,attr"`
	TzHour   int    `xml:"tz_hour,attr"`
	TzMinute int    `xml:"tz_minute,attr"`
}

type xmlNetBasicCfg struct {
	DHCPEnable int   `xml:"dhcp_enable,attr"`
	IP         int64 `xml:"ip,attr"`
	Submask    int64 `xml:"submask,attr"`
	Gateway    int64 `xml:"gateway,attr"`
	DNS1       int64 `xml:"dns1,attr"`
	DNS2       int64 `xml:"dns2,attr"`
	HTTPPort   int   `xml:"http_port,attr"`
	CmdPort    int   `xml:"cmd_port,attr"`
	DataPort   int   `xml:"data_port,attr"`
	MobilePort int   `xml:"mobile_port,attr"`
}

type xmlChBasicCfg struct {
	Cfg1 struct {
		Name  string `xml:"name,attr"`
		Color struct {
			Bright     int `xml:"bright,attr"`
			Contrast   int `xml:"contrast,attr"`
			Saturation int `xml:"saturation,attr"`
			Hue        int `xml:"hue,attr"`
		} `xml:"color"`
		Motion struct {
			Enable     int `xml:"motion_en,attr"`
			RecordMask int `xml:"record_mask,attr"`
		} `xml:"motion"`
	} `xml:"cfg1"`
}

type chBasicParsed struct {
	Name         string
	Brightness   int
	Contrast     int
	Saturation   int
	Hue          int
	MotionEnable int
	RecordMask   int
}

type xmlRecQltyCfg struct {
	Cfg1 struct {
		FrameRate  int `xml:"framerate,attr"`
		Resolution int `xml:"resolution,attr"`
		Bitrate    int `xml:"bitrate,attr"`
	} `xml:"cfg1"`
}

type xmlFileRecordset struct {
	Count int            `xml:"count,attr"`
	Items []xmlFileEntry `xml:",any"`
}

type xmlFileEntry struct {
	XMLName   xml.Name
	Size      int64  `xml:"size,attr"`
	StartTime int64  `xml:"start_time,attr"`
	StopTime  int64  `xml:"stop_time,attr"`
	Type      int    `xml:"type,attr"`
	FileName  string `xml:"file_name,attr"`
}

func cleanXML(raw []byte) []byte {
	return bytes.TrimRight(raw, "\x00 \r\n\t")
}

// ParseDevInfo decodes <dev_info> XML.
func ParseDevInfo(raw []byte) (*devInfoParsed, error) {
	var env xmlEnvelope
	if err := xml.Unmarshal(cleanXML(raw), &env); err != nil {
		return nil, err
	}
	if env.Header.DevInfo == nil {
		return nil, errors.New("missing dev_info")
	}
	d := env.Header.DevInfo
	return &devInfoParsed{
		BoardName:   d.BoardName,
		SoftMainVer: d.SoftMainVer,
		AnalogChCnt: d.AnalogChCnt,
		DiskTotalMB: d.Disk.Disk1.TotalSize,
		DiskFreeMB:  d.Disk.Disk1.FreeSize,
		DiskType:    d.Disk.Disk1.DiskType,
	}, nil
}

var xmlAttrEscaper = strings.NewReplacer(
	"&", "&amp;",
	`"`, "&quot;",
	"<", "&lt;",
	">", "&gt;",
	"'", "&apos;",
)

func escapeXMLAttr(s string) string {
	return xmlAttrEscaper.Replace(s)
}

func formatPackedIPv4(v int64) string {
	if v == 0 {
		return ""
	}
	u := uint32(v)
	return net.IPv4(byte(u), byte(u>>8), byte(u>>16), byte(u>>24)).String()
}

// ParseLoginReply decodes <login_reply> XML.
func ParseLoginReply(raw []byte) (*xmlLoginReply, error) {
	var env xmlEnvelope
	if err := xml.Unmarshal(cleanXML(raw), &env); err != nil {
		return nil, err
	}
	if env.Header.LoginReply == nil {
		return nil, errors.New("missing login_reply")
	}
	return env.Header.LoginReply, nil
}

// ParseDevCfg decodes <dev_cfg> XML.
func ParseDevCfg(raw []byte) (*xmlDevCfg, error) {
	var env xmlEnvelope
	if err := xml.Unmarshal(cleanXML(raw), &env); err != nil {
		return nil, err
	}
	if env.Header.DevCfg == nil {
		return nil, errors.New("missing dev_cfg")
	}
	return env.Header.DevCfg, nil
}

// ParseDiskCfg decodes <disk_cfg> XML.
func ParseDiskCfg(raw []byte) (*xmlDiskCfg, error) {
	var env xmlEnvelope
	if err := xml.Unmarshal(cleanXML(raw), &env); err != nil {
		return nil, err
	}
	if env.Header.DiskCfg == nil {
		return nil, errors.New("missing disk_cfg")
	}
	return env.Header.DiskCfg, nil
}

// ParseDSTCfg decodes <dst_cfg> XML.
func ParseDSTCfg(raw []byte) (*xmlDSTCfg, error) {
	var env xmlEnvelope
	if err := xml.Unmarshal(cleanXML(raw), &env); err != nil {
		return nil, err
	}
	if env.Header.DSTCfg == nil {
		return nil, errors.New("missing dst_cfg")
	}
	return env.Header.DSTCfg, nil
}

// ParseNTPCfg decodes <ntp_cfg> XML.
func ParseNTPCfg(raw []byte) (*xmlNTPCfg, error) {
	var env xmlEnvelope
	if err := xml.Unmarshal(cleanXML(raw), &env); err != nil {
		return nil, err
	}
	if env.Header.NTPCfg == nil {
		return nil, errors.New("missing ntp_cfg")
	}
	return env.Header.NTPCfg, nil
}

// FormatDevCfgXML builds the <dev_cfg ... /> inner XML payload for seq=1001.
func FormatDevCfgXML(d xmlDevCfg) string {
	lat := strings.TrimSpace(d.Lat)
	if lat == "" {
		lat = "0.000000"
	}
	lng := strings.TrimSpace(d.Lng)
	if lng == "" {
		lng = "0.000000"
	}
	return fmt.Sprintf(
		`<dev_cfg dvr_name="%s" dvr_id="%s" video_standard="%s" lat="%s" lng="%s" year="%d" month="%d" day="%d" hour="%d" minute="%d" second="%d" />`,
		escapeXMLAttr(d.DVRName),
		escapeXMLAttr(d.DVRID),
		escapeXMLAttr(d.VideoStandard),
		escapeXMLAttr(lat),
		escapeXMLAttr(lng),
		d.Year,
		d.Month,
		d.Day,
		d.Hour,
		d.Minute,
		d.Second,
	)
}

// FormatDiskCfgXML builds the <disk_cfg ... /> inner XML payload for seq=1007.
func FormatDiskCfgXML(overwrite int) string {
	return fmt.Sprintf(`<disk_cfg overwrite="%d" />`, overwrite)
}

// FormatDSTCfgXML builds the <dst_cfg ... /> inner XML payload for seq=1003.
func FormatDSTCfgXML(d xmlDSTCfg) string {
	return fmt.Sprintf(
		`<dst_cfg dst_enable="%d" adjust_time_len_s="%d" begin_month="%d" begin_week_index="%d" begin_week_day="%d" begin_hour="%d" begin_minute="%d" begin_second="%d" end_month="%d" end_week_index="%d" end_week_day="%d" end_hour="%d" end_minute="%d" end_second="%d" />`,
		d.Enable,
		d.AdjustTimeLenS,
		d.BeginMonth,
		d.BeginWeekIndex,
		d.BeginWeekDay,
		d.BeginHour,
		d.BeginMinute,
		d.BeginSecond,
		d.EndMonth,
		d.EndWeekIndex,
		d.EndWeekDay,
		d.EndHour,
		d.EndMinute,
		d.EndSecond,
	)
}

// FormatNTPCfgXML builds the <ntp_cfg ... /> inner XML payload for seq=1005.
func FormatNTPCfgXML(n xmlNTPCfg) string {
	return fmt.Sprintf(
		`<ntp_cfg ntp_srv="%s" ntp_enable="%d" interval="%d" tz_hour="%d" tz_minute="%d" />`,
		escapeXMLAttr(n.Server),
		n.Enable,
		n.Interval,
		n.TzHour,
		n.TzMinute,
	)
}

// ParseNetBasicCfg decodes <net_basic_cfg> XML.
func ParseNetBasicCfg(raw []byte) (*xmlNetBasicCfg, error) {
	var env xmlEnvelope
	if err := xml.Unmarshal(cleanXML(raw), &env); err != nil {
		return nil, err
	}
	if env.Header.NetBasicCfg == nil {
		return nil, errors.New("missing net_basic_cfg")
	}
	return env.Header.NetBasicCfg, nil
}

// ParseChBasicCfg decodes <ch_basic_cfg> XML.
func ParseChBasicCfg(raw []byte) (*chBasicParsed, error) {
	var env xmlEnvelope
	if err := xml.Unmarshal(cleanXML(raw), &env); err != nil {
		return nil, err
	}
	if env.Header.ChBasicCfg == nil {
		return nil, errors.New("missing ch_basic_cfg")
	}
	c := env.Header.ChBasicCfg.Cfg1
	return &chBasicParsed{
		Name:         c.Name,
		Brightness:   c.Color.Bright,
		Contrast:     c.Color.Contrast,
		Saturation:   c.Color.Saturation,
		Hue:          c.Color.Hue,
		MotionEnable: c.Motion.Enable,
		RecordMask:   c.Motion.RecordMask,
	}, nil
}

// ParseRecQltyCfg decodes <rec_qlty_cfg> XML.
func ParseRecQltyCfg(raw []byte) (*struct{ FrameRate, Resolution, Bitrate int }, error) {
	var env xmlEnvelope
	if err := xml.Unmarshal(cleanXML(raw), &env); err != nil {
		return nil, err
	}
	if env.Header.RecQltyCfg == nil {
		return nil, errors.New("missing rec_qlty_cfg")
	}
	c := env.Header.RecQltyCfg.Cfg1
	return &struct{ FrameRate, Resolution, Bitrate int }{
		FrameRate:  c.FrameRate,
		Resolution: c.Resolution,
		Bitrate:    c.Bitrate,
	}, nil
}

// ParseFileRecordset decodes <file_recordset> XML returned by seq=701.
func ParseFileRecordset(raw []byte) ([]RecordingFile, error) {
	var env xmlEnvelope
	if err := xml.Unmarshal(cleanXML(raw), &env); err != nil {
		return nil, err
	}
	if env.Header.FileRecordset == nil {
		return nil, nil
	}
	out := make([]RecordingFile, 0, len(env.Header.FileRecordset.Items))
	for _, it := range env.Header.FileRecordset.Items {
		out = append(out, RecordingFile{
			StartTime: it.StartTime,
			StopTime:  it.StopTime,
			Size:      it.Size,
			Type:      it.Type,
			FileName:  it.FileName,
		})
	}
	return out, nil
}
