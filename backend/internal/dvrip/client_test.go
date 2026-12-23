package dvrip

import (
	"context"
	"encoding/binary"
	"errors"
	"net"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"github.com/emanuelebiondi/life-dvr-webapp/backend/internal/config"
)

func TestParseFileRecordset(t *testing.T) {
	raw := []byte("<?xml version=\"1.0\" ?>\n<Message Version=\"1\">\n<Header>\n<file_recordset count=\"2\">\n" +
		`<id0 size="592420264" start_time="1797897601" stop_time="1797899401" type="1" file_name="/dat/hda0/videoout/20261222/channel0/MAINCH01-20261222-000001.avi" />` +
		`<id1 size="590693682" start_time="1797899401" stop_time="1797901196" type="1" file_name="/dat/hda0/videoout/20261222/channel0/MAINCH01-20261222-003001.avi" />` +
		"</file_recordset>\n</Header>\n</Message>\n\x00")

	files, err := ParseFileRecordset(raw)
	if err != nil {
		t.Fatalf("ParseFileRecordset failed: %v", err)
	}
	if len(files) != 2 {
		t.Fatalf("expected 2 files, got %d", len(files))
	}
	if files[0].StartTime != 1797897601 || files[1].StopTime != 1797901196 {
		t.Fatalf("unexpected timestamps: %+v", files)
	}
}

func TestParseChBasicCfg(t *testing.T) {
	raw := []byte(`<?xml version="1.0" ?><Message Version="1"><Header><ch_basic_cfg ch_cnt="1"><cfg1 name="SALA" channel="0"><color bright="127" contrast="127" saturation="127" hue="128" /><motion motion_en="0" record_mask="1" /></cfg1></ch_basic_cfg></Header></Message>` + "\x00")
	cfg, err := ParseChBasicCfg(raw)
	if err != nil {
		t.Fatalf("ParseChBasicCfg failed: %v", err)
	}
	if cfg.Name != "SALA" || cfg.RecordMask != 1 {
		t.Fatalf("unexpected cfg: %+v", cfg)
	}
}

func TestParseHubMappings(t *testing.T) {
	m, err := ParseHubMappings("1,2,3", -1, 9100, map[int]int{3: 5})
	if err != nil {
		t.Fatalf("ParseHubMappings failed: %v", err)
	}
	if len(m) != 3 || m[0].Proto != 0 || m[1].Proto != 1 || m[2].Proto != 5 {
		t.Fatalf("unexpected mappings: %+v", m)
	}
}

func TestAcquirePlaybackSlotPreemptAndSerialize(t *testing.T) {
	c := &Client{}
	var active atomic.Int32

	ctxA, cancelA := context.WithCancel(context.Background())
	relA, err := c.AcquirePlaybackSlot(ctxA, 0, cancelA)
	if err != nil {
		t.Fatalf("A failed: %v", err)
	}
	active.Add(1)

	ctxB, cancelB := context.WithCancel(context.Background())
	bDone := make(chan error, 1)
	// Cross-channel preemption: channel 1 preempts active channel 0 holder.
	go func() {
		relB, errB := c.AcquirePlaybackSlot(ctxB, 1, cancelB)
		if errB != nil {
			bDone <- errB
			return
		}
		active.Add(1)
		relB()
		active.Add(-1)
		bDone <- nil
	}()

	// Wait until B has queued and canceled A.
	select {
	case <-ctxA.Done():
	case <-time.After(time.Second):
		t.Fatal("A was not canceled by B")
	}

	// Now C preempts B before A has released.
	ctxC, cancelC := context.WithCancel(context.Background())
	cAcquired := make(chan struct{})
	cDone := make(chan error, 1)
	go func() {
		relC, errC := c.AcquirePlaybackSlot(ctxC, 0, cancelC)
		if errC != nil {
			cDone <- errC
			return
		}
		if cur := active.Add(1); cur != 1 {
			t.Errorf("concurrent active owners on same channel: %d", cur)
		}
		close(cAcquired)
		time.Sleep(15 * time.Millisecond)
		active.Add(-1)
		relC()
		cDone <- nil
	}()

	select {
	case <-ctxB.Done():
	case <-time.After(time.Second):
		t.Fatal("B was not canceled by C")
	}

	// Ensure C has not started while A is still tearing down.
	select {
	case <-cAcquired:
		t.Fatal("C acquired slot before A finished teardown")
	case <-time.After(30 * time.Millisecond):
	}

	// Simulate A finishing seq=302 teardown and releasing.
	active.Add(-1)
	relA()

	if errB := <-bDone; !errors.Is(errB, context.Canceled) {
		t.Fatalf("expected B to fail with context.Canceled, got %v", errB)
	}
	if errC := <-cDone; errC != nil {
		t.Fatalf("C failed: %v", errC)
	}
}

func TestFindFilesAndHasRecordingsSerialized(t *testing.T) {
	cmdLn, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("listen cmd: %v", err)
	}
	defer cmdLn.Close()

	dataLn, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("listen data: %v", err)
	}
	defer dataLn.Close()

	var activeFind atomic.Int32
	var maxConcurrent atomic.Int32

	go func() {
		conn, err := cmdLn.Accept()
		if err != nil {
			return
		}
		defer conn.Close()
		for {
			f, err := ReadFrame(conn)
			if err != nil {
				return
			}
			switch f.Seq {
			case 700:
				cur := activeFind.Add(1)
				for {
					prev := maxConcurrent.Load()
					if cur <= prev || maxConcurrent.CompareAndSwap(prev, cur) {
						break
					}
				}
			case 702:
				activeFind.Add(-1)
			}
			_, _ = conn.Write(BuildFrame(f.Cmd, f.Seq, 0, 0, f.Extra, nil))
		}
	}()

	go func() {
		for {
			conn, err := dataLn.Accept()
			if err != nil {
				return
			}
			go func(c net.Conn) {
				defer c.Close()
				_, _ = c.Write(BuildFrame(0, 800, 0, 0, 0, []byte{1, 0, 0, 0}))
				f, err := ReadFrame(c)
				if err != nil {
					return
				}
				if f.Seq == 701 {
					time.Sleep(25 * time.Millisecond)
					// Close with EOF (empty day) to verify clean EOF handling too.
				}
			}(conn)
		}
	}()

	dataHost, dataPortStr, _ := net.SplitHostPort(dataLn.Addr().String())
	dataPort, _ := strconv.Atoi(dataPortStr)
	cmdConn, err := net.Dial("tcp", cmdLn.Addr().String())
	if err != nil {
		t.Fatalf("dial cmd: %v", err)
	}
	defer cmdConn.Close()

	ready := make(chan struct{})
	close(ready)
	c := &Client{
		cfg: config.Config{
			DVRHost:     dataHost,
			DVRDataPort: dataPort,
		},
		cmdConn:    cmdConn,
		pending:    make(map[cmdKey]chan *Frame),
		datesCache: make(map[int]cachedDates),
		connected:  true,
		readyCh:    ready,
	}
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	go func() {
		_ = c.cmdReadLoop(ctx)
	}()

	var wg sync.WaitGroup
	wg.Add(2)
	go func() {
		defer wg.Done()
		files, err := c.FindFiles(ctx, 0, 1000, 2000)
		if err != nil {
			t.Errorf("FindFiles failed: %v", err)
		}
		if len(files) != 0 {
			t.Errorf("expected 0 files, got %d", len(files))
		}
	}()
	go func() {
		defer wg.Done()
		has, err := c.HasRecordingsOnDay(ctx, 0, 1000, 2000)
		if err != nil {
			t.Errorf("HasRecordingsOnDay failed: %v", err)
		}
		if has {
			t.Errorf("expected false")
		}
	}()
	wg.Wait()

	if maxConcurrent.Load() != 1 {
		t.Fatalf("expected serialized seq=700/702 sessions (max 1), got %d", maxConcurrent.Load())
	}
}

func TestCheckCmdStatus(t *testing.T) {
	if err := checkCmdStatus(&Frame{Rsv: 0}, "start_find_file"); err != nil {
		t.Fatalf("expected nil on Rsv=0, got %v", err)
	}
	err := checkCmdStatus(&Frame{Rsv: 1000}, "start_find_file")
	if err == nil {
		t.Fatal("expected error on Rsv=1000")
	}
}

func TestOpenFindSessionRecoversStaleAndCanceledSlot(t *testing.T) {
	cmdLn, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("listen cmd: %v", err)
	}
	defer cmdLn.Close()

	dataLn, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("listen data: %v", err)
	}
	defer dataLn.Close()

	// Start with a leaked DVR find handle to verify seq=702 recovery on 0xffffffff.
	var slotOpen atomic.Bool
	slotOpen.Store(true)
	var seq700Calls atomic.Int32
	var seq702Calls atomic.Int32
	delayThird700 := make(chan struct{})

	go func() {
		conn, err := cmdLn.Accept()
		if err != nil {
			return
		}
		defer conn.Close()
		var writeMu sync.Mutex
		writeReply := func(buf []byte) {
			writeMu.Lock()
			_, _ = conn.Write(buf)
			writeMu.Unlock()
		}
		for {
			f, err := ReadFrame(conn)
			if err != nil {
				return
			}
			reply := BuildFrame(f.Cmd, f.Seq, 1, 0, f.Extra, nil)
			switch f.Seq {
			case 700:
				n := seq700Calls.Add(1)
				if !slotOpen.CompareAndSwap(false, true) {
					binary.LittleEndian.PutUint32(reply[24:28], 0xffffffff)
				}
				if n == 3 {
					// Simulate HTTP client canceling before seq=700 reply returns,
					// while keeping cmd socket responsive for the subsequent seq=702 cleanup.
					go func(b []byte) {
						<-delayThird700
						writeReply(b)
					}(reply)
					continue
				}
			case 702:
				seq702Calls.Add(1)
				slotOpen.Store(false)
			}
			writeReply(reply)
		}
	}()

	go func() {
		for {
			conn, err := dataLn.Accept()
			if err != nil {
				return
			}
			go func(c net.Conn) {
				defer c.Close()
				_, _ = c.Write(BuildFrame(0, 800, 0, 0, 0, []byte{1, 0, 0, 0}))
				time.Sleep(200 * time.Millisecond)
			}(conn)
		}
	}()

	dataHost, dataPortStr, _ := net.SplitHostPort(dataLn.Addr().String())
	dataPort, _ := strconv.Atoi(dataPortStr)
	cmdConn, err := net.Dial("tcp", cmdLn.Addr().String())
	if err != nil {
		t.Fatalf("dial cmd: %v", err)
	}
	defer cmdConn.Close()

	ready := make(chan struct{})
	close(ready)
	c := &Client{
		cfg: config.Config{
			DVRHost:     dataHost,
			DVRDataPort: dataPort,
		},
		cmdConn:    cmdConn,
		pending:    make(map[cmdKey]chan *Frame),
		datesCache: make(map[int]cachedDates),
		connected:  true,
		readyCh:    ready,
	}
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	go func() {
		_ = c.cmdReadLoop(ctx)
	}()

	// 1) First call hits stale 0xffffffff, recovers via seq=702, retries seq=700, and succeeds.
	ds, cleanup, err := c.openFindSession(ctx, 0, 1000, 2000)
	if err != nil {
		t.Fatalf("expected recovery from stale 0xffffffff, got: %v", err)
	}
	_ = ds.Close()
	cleanup()
	if seq700Calls.Load() != 2 || seq702Calls.Load() != 2 {
		t.Fatalf("expected 2x seq=700 and 2x seq=702 after stale recovery + cleanup, got 700=%d 702=%d",
			seq700Calls.Load(), seq702Calls.Load())
	}

	// 2) Cancel ctx mid-700: must send seq=702 cleanup so next seq=700 succeeds immediately.
	reqCtx, cancelReq := context.WithTimeout(ctx, 30*time.Millisecond)
	_, _, err = c.openFindSession(reqCtx, 0, 1000, 2000)
	cancelReq()
	close(delayThird700)
	if !errors.Is(err, context.DeadlineExceeded) {
		t.Fatalf("expected DeadlineExceeded, got %v", err)
	}
	if slotOpen.Load() {
		t.Fatalf("expected seq=702 to close slot after canceled seq=700")
	}

	ds2, cleanup2, err := c.openFindSession(ctx, 0, 1000, 2000)
	if err != nil {
		t.Fatalf("expected clean find after canceled call, got: %v", err)
	}
	_ = ds2.Close()
	cleanup2()
}

func TestGetAndUpdateSettingsRoundTrip(t *testing.T) {
	cmdLn, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("listen cmd: %v", err)
	}
	defer cmdLn.Close()

	var mu sync.Mutex
	devCfgXML := WrapXML(`<dev_cfg dvr_name="DVR" dvr_id="1" video_standard="2" lat="41.900000" lng="12.500000" year="2026" month="11" day="23" hour="19" minute="29" second="33" />`)
	diskCfgXML := WrapXML(`<disk_cfg overwrite="1" />`)
	dstCfgXML := WrapXML(`<dst_cfg dst_enable="0" adjust_time_len_s="900" begin_month="0" begin_week_index="1" begin_week_day="0" begin_hour="0" begin_minute="0" begin_second="0" end_month="0" end_week_index="1" end_week_day="0" end_hour="0" end_minute="0" end_second="0" />`)
	ntpCfgXML := WrapXML(`<ntp_cfg ntp_srv="ntp1.inrim.it" ntp_enable="0" interval="86400" tz_hour="1" tz_minute="0" />`)
	netCfgXML := WrapXML(`<net_basic_cfg dhcp_enable="0" ip="505325760" submask="16777215" gateway="18786496" dns1="18786496" dns2="16843009" http_port="30" cmd_port="6001" data_port="6002" mobile_port="6003" />`)
	chBasicXML := WrapXML(`<ch_basic_cfg ch_cnt="1"><cfg1 name="SALA" channel="0"><color bright="127" contrast="127" saturation="127" hue="128" /><motion motion_en="0" record_mask="1" /></cfg1></ch_basic_cfg>`)
	recQltyXML := WrapXML(`<rec_qlty_cfg ch_cnt="1"><cfg1 channel="0" framerate="25" resolution="16" bitrate="2560" /></rec_qlty_cfg>`)
	var seenSessions []uint32
	var sawDiskWrite atomic.Bool

	go func() {
		conn, err := cmdLn.Accept()
		if err != nil {
			return
		}
		defer conn.Close()
		for {
			f, err := ReadFrame(conn)
			if err != nil {
				return
			}
			mu.Lock()
			seenSessions = append(seenSessions, f.Session)
			var payload []byte
			switch f.Seq {
			case 1000:
				payload = devCfgXML
			case 1001:
				devCfgXML = append([]byte(nil), f.Payload...)
			case 1002:
				payload = dstCfgXML
			case 1003:
				dstCfgXML = append([]byte(nil), f.Payload...)
			case 1004:
				payload = ntpCfgXML
			case 1005:
				ntpCfgXML = append([]byte(nil), f.Payload...)
			case 1006:
				payload = diskCfgXML
			case 1007:
				sawDiskWrite.Store(true)
			case 1020:
				payload = netCfgXML
			case 1010:
				payload = chBasicXML
			case 1016:
				payload = recQltyXML
			}
			mu.Unlock()
			_, _ = conn.Write(BuildFrame(f.Cmd, f.Seq, 1, 0, f.Extra, payload))
		}
	}()

	cmdConn, err := net.Dial("tcp", cmdLn.Addr().String())
	if err != nil {
		t.Fatalf("dial cmd: %v", err)
	}
	defer cmdConn.Close()

	ready := make(chan struct{})
	close(ready)
	c := &Client{
		mappings:   []HubChannel{{User: 1, Proto: 0, Port: 9101}},
		cmdConn:    cmdConn,
		pending:    make(map[cmdKey]chan *Frame),
		datesCache: map[int]cachedDates{0: {expiresAt: time.Now().Add(time.Minute)}},
		connected:  true,
		readyCh:    ready,
	}
	c.sessionID.Store(1)

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	go func() {
		_ = c.cmdReadLoop(ctx)
	}()

	snap, err := c.GetSettings(ctx)
	if err != nil {
		t.Fatalf("GetSettings failed: %v", err)
	}
	if snap.Device.DVRTime != "2026-12-23 19:29:33" || !snap.Device.Overwrite {
		t.Fatalf("unexpected initial device settings: %+v", snap.Device)
	}
	if snap.Network.IP != "192.168.30.30" || snap.Network.Gateway != "192.168.30.1" {
		t.Fatalf("unexpected decoded IPv4 network info: %+v", snap.Network)
	}
	if snap.DST.BeginMonth != 1 || snap.DST.AdjustMinutes != 15 {
		t.Fatalf("unexpected initial DST settings: %+v", snap.DST)
	}

	newTime := "2026-12-23 18:17:40"
	dstEnable := true
	dstAdj := 60
	dstBeginMonth := 3
	dstBeginWeek := 5
	dstBeginDay := 0
	dstBeginHour := 2
	dstEndMonth := 10
	dstEndWeek := 5
	dstEndDay := 0
	dstEndHour := 3
	ntpEnable := true
	ntpSrv := "pool.ntp.org"

	updated, err := c.UpdateSettings(ctx, SettingsUpdate{
		Device: &DeviceSettingsUpdate{
			DVRTime: &newTime,
		},
		DST: &DSTSettingsUpdate{
			Enable:         &dstEnable,
			AdjustMinutes:  &dstAdj,
			BeginMonth:     &dstBeginMonth,
			BeginWeekIndex: &dstBeginWeek,
			BeginWeekDay:   &dstBeginDay,
			BeginHour:      &dstBeginHour,
			EndMonth:       &dstEndMonth,
			EndWeekIndex:   &dstEndWeek,
			EndWeekDay:     &dstEndDay,
			EndHour:        &dstEndHour,
		},
		NTP: &NTPSettingsUpdate{
			Enable: &ntpEnable,
			Server: &ntpSrv,
		},
	})
	if err != nil {
		t.Fatalf("UpdateSettings failed: %v", err)
	}
	if updated.Device.DVRTime != "2026-12-23 18:17:40" || !updated.Device.Overwrite || updated.Device.DVRName != "DVR" || updated.Device.DVRID != "1" {
		t.Fatalf("unexpected updated device settings: %+v", updated.Device)
	}
	if sawDiskWrite.Load() {
		t.Fatalf("disk_cfg seq=1007 write should not be triggered")
	}
	if !updated.DST.Enable || updated.DST.BeginMonth != 3 || updated.DST.EndMonth != 10 || updated.DST.AdjustMinutes != 60 {
		t.Fatalf("unexpected updated DST settings: %+v", updated.DST)
	}
	if !updated.NTP.Enable || updated.NTP.Server != "pool.ntp.org" {
		t.Fatalf("unexpected updated NTP settings: %+v", updated.NTP)
	}

	mu.Lock()
	rawDev := string(devCfgXML)
	rawDST := string(dstCfgXML)
	sessionsCopy := append([]uint32(nil), seenSessions...)
	mu.Unlock()

	if !strings.Contains(rawDev, `lat="41.900000"`) || !strings.Contains(rawDev, `month="11"`) {
		t.Fatalf("expected lat/lng preservation and 0-indexed month=11 in dev_cfg, got: %s", rawDev)
	}
	if !strings.Contains(rawDST, `begin_month="2"`) || !strings.Contains(rawDST, `end_month="9"`) || !strings.Contains(rawDST, `adjust_time_len_s="3600"`) {
		t.Fatalf("expected 0-indexed DST months and 3600s offset in dst_cfg, got: %s", rawDST)
	}
	for _, sid := range sessionsCopy {
		if sid != 1 {
			t.Fatalf("expected login session ID 1 on commands, got %d", sid)
		}
	}
	c.datesMu.Lock()
	cacheLen := len(c.datesCache)
	c.datesMu.Unlock()
	if cacheLen != 0 {
		t.Fatalf("expected datesCache cleared after time/DST/NTP update, got len=%d", cacheLen)
	}
}

func TestUpdateSettingsValidation(t *testing.T) {
	c := &Client{}
	badSrv := "pool.ntp.org; reboot"
	if _, err := c.UpdateSettings(context.Background(), SettingsUpdate{
		NTP: &NTPSettingsUpdate{Server: &badSrv},
	}); !errors.Is(err, ErrInvalidSettings) {
		t.Fatalf("expected ErrInvalidSettings for injected NTP server, got %v", err)
	}

	badTime := "23-12-2026 18:00:00"
	if _, err := c.UpdateSettings(context.Background(), SettingsUpdate{
		Device: &DeviceSettingsUpdate{DVRTime: &badTime},
	}); !errors.Is(err, ErrInvalidSettings) {
		t.Fatalf("expected ErrInvalidSettings for bad dvrTime format, got %v", err)
	}

	badMonth := 13
	if _, err := c.UpdateSettings(context.Background(), SettingsUpdate{
		DST: &DSTSettingsUpdate{BeginMonth: &badMonth},
	}); !errors.Is(err, ErrInvalidSettings) {
		t.Fatalf("expected ErrInvalidSettings for bad DST month, got %v", err)
	}
}
