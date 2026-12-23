package dvrip

import (
	"bufio"
	"bytes"
	"fmt"
	"io"
	"strings"
)

const (
	HeaderLen        = 32
	MediaHeaderLen   = 44
	MediaPrefixLen   = 12
	LoginSession     = 0xffffffff
	KeepAliveCmd     = 0x0000
	KeepAliveSeq     = 801
	MediaAckSession  = 0x64
	MediaAckFlag     = 0x02
)

var Magic = []byte{0x5a, 0x5a, 0xaa, 0x55}

// Frame represents a 32-byte header DVRIP packet.
type Frame struct {
	Cmd     uint32
	Seq     uint32
	Flag    uint32
	Session uint32
	Extra   uint32
	Rsv     uint32
	Payload []byte
}

// BuildFrame serializes a 32-byte DVRIP command/control packet.
func BuildFrame(cmd, seq, flag, session, extra uint32, payload []byte) []byte {
	out := make([]byte, 0, HeaderLen+len(payload))
	out = append(out, Magic...)
	out = appendLE32(out, cmd)
	out = appendLE32(out, seq)
	out = appendLE32(out, flag)
	out = appendLE32(out, session)
	out = appendLE32(out, extra)
	out = appendLE32(out, 0)
	out = appendLE32(out, uint32(len(payload)))
	out = append(out, payload...)
	return out
}

// ReadFrame reads one 32-byte-header DVRIP frame from r.
func ReadFrame(r io.Reader) (*Frame, error) {
	hdr := make([]byte, HeaderLen)
	if _, err := io.ReadFull(r, hdr); err != nil {
		return nil, err
	}
	if !bytes.Equal(hdr[:4], Magic) {
		return nil, fmt.Errorf("bad magic: %x", hdr[:4])
	}
	payloadLen := LE32(hdr[28:32])
	if payloadLen > 16*1024*1024 {
		return nil, fmt.Errorf("frame payload too large: %d", payloadLen)
	}
	payload := make([]byte, payloadLen)
	if payloadLen > 0 {
		if _, err := io.ReadFull(r, payload); err != nil {
			return nil, err
		}
	}
	return &Frame{
		Cmd:     LE32(hdr[4:8]),
		Seq:     LE32(hdr[8:12]),
		Flag:    LE32(hdr[12:16]),
		Session: LE32(hdr[16:20]),
		Extra:   LE32(hdr[20:24]),
		Rsv:     LE32(hdr[24:28]),
		Payload: payload,
	}, nil
}

// ReadFrameResync skips junk bytes until the next Magic header.
func ReadFrameResync(r *bufio.Reader) (*Frame, error) {
	for {
		b, err := r.ReadByte()
		if err != nil {
			return nil, err
		}
		if b != Magic[0] {
			continue
		}
		peek, err := r.Peek(3)
		if err != nil {
			return nil, err
		}
		if !bytes.Equal(peek, Magic[1:]) {
			continue
		}
		hdr := make([]byte, HeaderLen)
		hdr[0] = b
		copy(hdr[1:4], peek)
		if _, err := io.ReadFull(r, hdr[4:]); err != nil {
			return nil, err
		}
		payloadLen := LE32(hdr[28:32])
		if payloadLen > 16*1024*1024 {
			continue
		}
		payload := make([]byte, payloadLen)
		if payloadLen > 0 {
			if _, err := io.ReadFull(r, payload); err != nil {
				return nil, err
			}
		}
		return &Frame{
			Cmd:     LE32(hdr[4:8]),
			Seq:     LE32(hdr[8:12]),
			Flag:    LE32(hdr[12:16]),
			Session: LE32(hdr[16:20]),
			Extra:   LE32(hdr[20:24]),
			Rsv:     LE32(hdr[24:28]),
			Payload: payload,
		}, nil
	}
}

// WrapXML wraps an XML inner body into the DVR's Message envelope with trailing NUL.
func WrapXML(inner string) []byte {
	xml := fmt.Sprintf("<?xml version=\"1.0\" ?>\n<Message Version=\"1\">\n    <Header>\n        %s\n    </Header>\n</Message>\n\x00", inner)
	return []byte(xml)
}

// CompactXML normalizes XML bytes for logging.
func CompactXML(b []byte) string {
	s := strings.TrimSpace(strings.ReplaceAll(string(bytes.TrimRight(b, "\x00")), "\n", " "))
	return strings.Join(strings.Fields(s), " ")
}

func appendLE32(dst []byte, v uint32) []byte {
	return append(dst, byte(v), byte(v>>8), byte(v>>16), byte(v>>24))
}

// LE32 decodes a little-endian uint32.
func LE32(b []byte) uint32 {
	return uint32(b[0]) | uint32(b[1])<<8 | uint32(b[2])<<16 | uint32(b[3])<<24
}
