import React, { useEffect, useState } from "react";
import { api, errorMessage } from "../api";
import { useAuth } from "./AuthContext";

function formatINR(value) {
  return Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

const Funds = () => {
  const { user, revision, refreshUser, bump } = useAuth();
  const [portfolio, setPortfolio] = useState(null);
  const [action, setAction] = useState("ADD");
  const [amount, setAmount] = useState("10000");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .get("/portfolio")
      .then((res) => {
        if (active) {
          setPortfolio(res.data);
        }
      })
      .catch((err) => {
        if (active) {
          setError(errorMessage(err));
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [revision]);

  const handleTransfer = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter a positive amount.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post("/funds", {
        action,
        amount: numericAmount,
      });
      setSuccess(res.data.message);
      await refreshUser();
      bump();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const balance = portfolio?.user?.balance ?? user?.balance ?? 0;
  const investment = portfolio?.investment ?? 0;
  const currentValue = portfolio?.currentValue ?? 0;

  return (
    <>
      <div className="funds">
        <p>Simulated cash balance — no real UPI or bank transfers are made.</p>
        <button
          type="button"
          className="btn btn-green"
          onClick={() => {
            setAction("ADD");
            setError("");
            setSuccess("");
          }}
        >
          Add funds
        </button>
        <button
          type="button"
          className="btn btn-blue"
          onClick={() => {
            setAction("WITHDRAW");
            setError("");
            setSuccess("");
          }}
        >
          Withdraw
        </button>
      </div>

      {loading && <p className="status-message">Loading fund balances...</p>}

      <div className="row funds-row">
        <div className="col">
          <span>
            <p>Equity (Simulated)</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available cash</p>
              <p className="imp colored">₹{formatINR(balance)}</p>
            </div>
            <div className="data">
              <p>Invested in holdings</p>
              <p className="imp">₹{formatINR(investment)}</p>
            </div>
            <div className="data">
              <p>Current holdings value</p>
              <p className="imp">₹{formatINR(currentValue)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Total simulated value</p>
              <p>₹{formatINR(balance + currentValue)}</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="funds-form-card">
            <h4>
              {action === "ADD"
                ? "Add simulated funds"
                : "Withdraw simulated funds"}
            </h4>
            <p className="sim-note">
              Adjust your virtual trading cash (max ₹10,00,000 per transfer).
            </p>
            <form onSubmit={handleTransfer} className="funds-form">
              <label htmlFor="funds-action">Action</label>
              <select
                id="funds-action"
                value={action}
                onChange={(e) => setAction(e.target.value)}
              >
                <option value="ADD">Add simulated cash</option>
                <option value="WITHDRAW">Withdraw simulated cash</option>
              </select>

              <label htmlFor="funds-amount">Amount (₹)</label>
              <input
                id="funds-amount"
                type="number"
                min="1"
                max="1000000"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />

              {error && <div className="alert-box alert-error">{error}</div>}
              {success && (
                <div className="alert-box alert-success">{success}</div>
              )}

              <button
                type="submit"
                className={`btn ${action === "ADD" ? "btn-green" : "btn-blue"}`}
                disabled={submitting}
              >
                {submitting
                  ? "Updating..."
                  : action === "ADD"
                  ? "Confirm Add Funds"
                  : "Confirm Withdraw"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;
