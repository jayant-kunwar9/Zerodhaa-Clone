import React, { useState } from "react";

function Signup() {
  const [mobile, setMobile] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mobile.trim().length >= 10) {
      setSubmitted(true);
    }
  };

  return (
    <div className="container p-5 mb-5">
      <div className="row text-center mb-5">
        <h1 className="mt-3">Open a free demat and trading account online</h1>
        <p className="text-muted fs-5 mt-2">
          Start investing brokerage free and join a community of 1.5+ crore
          investors and traders
        </p>
      </div>
      <div className="row align-items-center justify-content-center">
        <div className="col-md-5">
          <h3 className="mb-3">Signup now</h3>
          <p className="text-muted">Or track your existing application</p>
          <form onSubmit={handleSubmit}>
            <div className="input-group mb-3">
              <span className="input-group-text">+91</span>
              <input
                type="tel"
                className="form-control"
                placeholder="Enter your mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary px-4 py-2">
              Get OTP
            </button>
          </form>
          {submitted && (
            <div className="alert alert-success mt-3" role="alert">
              Demo signup request received for +91 {mobile}.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Signup;
