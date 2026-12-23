import { FormEvent, useState } from "react";
import { Shield } from "lucide-react";
import { api } from "../api/client";

interface Props {
  onSuccess: (user: string) => void;
}

export function LoginPage({ onSuccess }: Props) {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.login(username.trim(), password);
      onSuccess(res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Errore di autenticazione");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrap">
      <form className="card login-card" onSubmit={handleSubmit}>
        <div className="brand-area" style={{ marginBottom: 4 }}>
          <div className="logo-mark">
            <Shield size={18} />
          </div>
          <div>
            <div className="brand-title">Life DVR</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Console NVR &amp; Playback</div>
          </div>
        </div>

        <div className="field">
          <label htmlFor="username">Utente</label>
          <input
            id="username"
            className="input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </div>

        {error && (
          <div className="alert-err" style={{ padding: "8px 10px", fontSize: 12.5 }}>
            {error === "UNAUTHORIZED" ? "Credenziali non valide" : error}
          </div>
        )}

        <button className="btn solid" type="submit" disabled={loading} style={{ padding: "10px 14px", fontWeight: 600 }}>
          {loading ? "Accesso..." : "Accedi"}
        </button>
      </form>
    </div>
  );
}
