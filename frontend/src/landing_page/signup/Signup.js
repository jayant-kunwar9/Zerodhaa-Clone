import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, saveToken, dashboardHref } from "../../api";

const STARTING_CASH = "10,00,000";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });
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

    if (form.name.trim().length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }
    if (!/^\d{10}$/.test(form.mobile.trim())) {
      setError("Enter a 10-digit mobile number.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setPending(true);
    try {
      const result = await api("/auth/signup", { method: "POST", body: form });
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
        <h1 className="mt-3">Open a simulated trading account</h1>
        <p className="text-muted fs-5 mt-2">
          This is an educational clone. Signup creates an account with ₹
          {STARTING_CASH} of simulated cash. No real order is sent to an
          exchange.
        </p>
      </div>
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <form onSubmit={handleSubmit}>
            <label className="form-label" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              name="name"
              className="form-control mb-3"
              value={form.name}
              onChange={update}
              required
            />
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
            <label className="form-label" htmlFor="mobile">
              Mobile
            </label>
            <div className="input-group mb-3">
              <span className="input-group-text">+91</span>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                className="form-control"
                placeholder="10-digit number"
                value={form.mobile}
                onChange={update}
                required
              />
            </div>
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
              minLength={8}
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
              {pending ? "Creating account..." : "Create account"}
            </button>
          </form>
          <p className="mt-3 mb-0">
            Already registered? <Link to="/login">Log in</Link>
          </p>
          <button
            type="button"
            className="btn btn-link px-0"
            onClick={() => navigate("/")}
          >
            Back to home
          </button>
        </div>
      </div>
    </div>
  );
}

export default Signup;
