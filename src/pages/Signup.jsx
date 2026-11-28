import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { IconUser } from "../components/Icons";

export default function Signup() {
  const { user, signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    try {
      signup(form);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-wrap">
      <form className="auth-form" onSubmit={handleSubmit}>
        <span className="section-kicker">Member Registration</span>
        <h2>Create Account</h2>
        <p className="muted auth-sub">Join ShopEase for faster checkout and saved bags.</p>

        <label>
          Full Name
          <input
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
            required
          />
        </label>

        <label>
          Email Address
          <input
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="you@example.com"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={form.password}
            onChange={update("password")}
            placeholder="Minimum 6 characters"
            required
          />
        </label>

        {error && <p className="error">{error}</p>}

        <button className="btn btn-full">
          <IconUser size={15} />
          <span>Sign up</span>
        </button>

        <p className="muted auth-foot">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}