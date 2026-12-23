package dvrip

import (
	"context"
	"encoding/binary"
	"errors"
	"net"
	"strconv"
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
