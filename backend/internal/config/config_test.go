package config

import "testing"

func TestNormalizeListenAddr(t *testing.T) {
	cases := []struct {
		in      string
		want    string
		wantErr bool
	}{
		{"", ":8080", false},
		{"   ", ":8080", false},
		{":8080", ":8080", false},
		{"8043", ":8043", false},
		{" 8043 ", ":8043", false},
		{"127.0.0.1:8043", "127.0.0.1:8043", false},
		{"[::1]:8043", "[::1]:8043", false},
		{"0", "", true},
		{"70000", "", true},
		{"abc", "", true},
		{"127.0.0.1:", "", true},
	}

	for _, tc := range cases {
		got, err := NormalizeListenAddr(tc.in)
		if (err != nil) != tc.wantErr {
			t.Fatalf("NormalizeListenAddr(%q) err=%v wantErr=%v", tc.in, err, tc.wantErr)
		}
		if !tc.wantErr && got != tc.want {
			t.Fatalf("NormalizeListenAddr(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}
