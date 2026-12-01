import React, { useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { api, errorMessage, TOKEN_KEY } from "../api";
import { useAuth } from "./AuthContext";

const FRONTEND_URL =
  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000";

const Login = () => {
  const { user, ready, refreshUser } = useAuth();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  if (ready && user) {
    const target = location.state?.from?.pathname || "/";
    return <Navigate to={target} replace />;
  }

  const update = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const response = await api.post("/auth/login", form);
      localStorage.setItem(TOKEN_KEY, response.data.token);
      await refreshUser();
    } catch (err) {
      setError(errorMessage(err));
      setPending(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <img src="/logo.png" alt="Kite Logo" className="auth-logo" />
          <h1>Log in to Kite Simulation</h1>
          <p className="auth-subtitle">
            Educational trading simulator. Prices and balances are simulated—no
            real orders are placed.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="dash-email">Email</label>
          <input
            id="dash-email"
            name="email"
            type="email"
            value={form.email}
            onChange={update}
            placeholder="you@example.com"
            required
          />

          <label htmlFor="dash-password">Password</label>
          <input
            id="dash-password"
            name="password"
            type="password"
            value={form.password}
            onChange={update}
            placeholder="Minimum 8 characters"
            required
          />

          {error && <div className="alert-box alert-error">{error}</div>}

          <button type="submit" className="btn btn-blue auth-submit" disabled={pending}>
            {pending ? "Signing in..." : "Log in"}
          </button>
        </form>

        <div className="auth-footer">
          <span>New to the simulation? </span>
          <a href={`${FRONTEND_URL}/signup`}>Create an account</a>
          <span> · </span>
          <a href={FRONTEND_URL}>Back to home</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
