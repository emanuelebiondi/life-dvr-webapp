package dvrip

// StartcodeOffset searches for the first Annex-B start code followed by a valid NAL type (0..23).
func StartcodeOffset(payload []byte) int {
	for i := 0; i < len(payload); i++ {
		if i+5 <= len(payload) && payload[i] == 0 && payload[i+1] == 0 && payload[i+2] == 0 && payload[i+3] == 1 {
			if payload[i+4]&0x1F <= 23 {
				return i
			}
		}
		if i+4 <= len(payload) && payload[i] == 0 && payload[i+1] == 0 && payload[i+2] == 1 {
			if payload[i+3]&0x1F <= 23 {
				return i
			}
		}
	}
	return -1
}

// IsKeyframeOrConfig returns true when Annex-B data contains SPS (7), PPS (8), or IDR (5).
func IsKeyframeOrConfig(annexB []byte) bool {
	for i := 0; i < len(annexB)-4; i++ {
		if i+5 <= len(annexB) && annexB[i] == 0 && annexB[i+1] == 0 && annexB[i+2] == 0 && annexB[i+3] == 1 {
			t := annexB[i+4] & 0x1F
			if t == 5 || t == 7 || t == 8 {
				return true
			}
			continue
		}
		if i+4 <= len(annexB) && annexB[i] == 0 && annexB[i+1] == 0 && annexB[i+2] == 1 {
			t := annexB[i+3] & 0x1F
			if t == 5 || t == 7 || t == 8 {
				return true
			}
		}
	}
	return false
}

// ContinuationChunk strips the 12-byte media prefix and filters all-zero heartbeat payloads.
func ContinuationChunk(payload []byte) []byte {
	if len(payload) <= MediaPrefixLen {
		return nil
	}
	chunk := payload[MediaPrefixLen:]
	for _, b := range chunk {
		if b != 0 {
			return chunk
		}
	}
	return nil
}
