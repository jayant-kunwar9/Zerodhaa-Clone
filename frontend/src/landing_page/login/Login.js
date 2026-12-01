import React, { useState } from "react";
import { Link } from "react-router-dom";
import { api, saveToken, dashboardHref } from "../../api";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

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
      const result = await api("/auth/login", { method: "POST", body: form });
      saveToken(result.token);
      window.location.href = dashboardHref();
    } catch (err) {
      setError(err.message);
      setPending(false);
    }
  };

  return (
    <div className="container p-5 mb-5">
      <div className="row text-center mb-4">
        <h1 className="mt-3">Log in to the simulated dashboard</h1>
        <p className="text-muted fs-5 mt-2">
          Use the email and password from signup. Prices and balances in the
          dashboard are simulated.
        </p>
      </div>
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <form onSubmit={handleSubmit}>
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-control mb-3"
              value={form.email}
              onChange={update}
              required
            />
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-control mb-3"
              value={form.password}
              onChange={update}
              required
            />
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}
            <button
              type="submit"
              className="btn btn-primary px-4 py-2"
              disabled={pending}
            >
              {pending ? "Checking..." : "Log in"}
            </button>
          </form>
          <p className="mt-3">
            New here? <Link to="/signup">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
