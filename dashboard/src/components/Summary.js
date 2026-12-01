import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, errorMessage } from "../api";
import { useAuth } from "./AuthContext";

function formatINR(value) {
  return Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

const Summary = () => {
  const { user, revision } = useAuth();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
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

  const balance = portfolio?.user?.balance ?? user?.balance ?? 0;
  const currentValue = portfolio?.currentValue ?? 0;
  const investment = portfolio?.investment ?? 0;
  const pnl = portfolio?.pnl ?? 0;
  const pnlPercent = portfolio?.pnlPercent ?? 0;
  const holdingsCount = portfolio?.holdingsCount ?? 0;
  const totalValue = balance + currentValue;
  const isProfit = pnl >= 0;

  return (
    <>
      <div className="username">
        <h6>Hi, {portfolio?.user?.name || user?.name || "Trader"}!</h6>
        <p className="sim-note">
          Simulated trading environment — quotes are fixed sample data and no
          real exchange orders or money transfers take place.
        </p>
        <hr className="divider" />
      </div>

      {error && <div className="alert-box alert-error">{error}</div>}
      {loading && <p className="status-message">Loading portfolio summary...</p>}

      {!loading && (
        <>
          <div className="section">
            <span>
              <p>Equity (Simulated)</p>
            </span>

            <div className="data">
              <div className="first">
                <h3>₹{formatINR(balance)}</h3>
                <p>Available simulated cash</p>
              </div>
              <hr />

              <div className="second">
                <p>
                  Invested <span>₹{formatINR(investment)}</span>
                </p>
                <p>
                  Total account value <span>₹{formatINR(totalValue)}</span>
                </p>
              </div>
            </div>
            <div className="summary-links">
              <Link to="/funds" className="btn btn-blue">
                Manage Funds
              </Link>
              <Link to="/orders" className="btn btn-grey">
                View Orders
              </Link>
            </div>
            <hr className="divider" />
          </div>

          <div className="section">
            <span>
              <p>Holdings ({holdingsCount})</p>
            </span>

            <div className="data">
              <div className="first">
                <h3 className={isProfit ? "profit" : "loss"}>
                  {isProfit ? "+" : ""}₹{formatINR(pnl)}{" "}
                  <small className={isProfit ? "profit" : "loss"}>
                    ({isProfit ? "+" : ""}
                    {Number(pnlPercent).toFixed(2)}%)
                  </small>
                </h3>
                <p>Unrealized P&amp;L</p>
              </div>
              <hr />

              <div className="second">
                <p>
                  Current Value <span>₹{formatINR(currentValue)}</span>
                </p>
                <p>
                  Investment <span>₹{formatINR(investment)}</span>
                </p>
              </div>
            </div>
            <div className="summary-links">
              <Link to="/holdings" className="btn btn-blue">
                Open Holdings
              </Link>
            </div>
            <hr className="divider" />
          </div>
        </>
      )}
    </>
  );
};

export default Summary;
