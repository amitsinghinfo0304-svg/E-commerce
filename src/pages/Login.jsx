import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { IconLock } from "../components/Icons";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) navigate(from, { replace: true });
  }, [user, from, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login({ identifier, password });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="auth-wrap">
      <form className="auth-form" onSubmit={handleSubmit}>
        <span className="section-kicker">Welcome Back</span>
        <h2>Sign in to ShopEase</h2>
        <p className="muted auth-sub">Access your saved bag and curated catalogue.</p>

        <label>
          Email or username
          <input
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="emilys"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </label>

        {error && <p className="error">{error}</p>}

        <button className="btn btn-full" disabled={busy}>
          {busy ? (
            <>
              <span className="spinner" />
              <span>Signing in...</span>
            </>
          ) : (
            <>
              <IconLock size={15} />
              <span>Log in</span>
            </>
          )}
        </button>

        <p className="muted auth-foot">
          New here? <Link to="/signup">Create an account</Link>
        </p>

        <div className="hint">
          Demo login: username <b>emilys</b> &nbsp;|&nbsp; password <b>emilyspass</b>
        </div>
      </form>
    </div>
  );
}