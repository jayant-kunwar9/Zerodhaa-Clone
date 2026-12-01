import React, { useState, useContext, useEffect } from "react";
import { api, errorMessage } from "../api";
import { useAuth } from "./AuthContext";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid, initialMode = "BUY" }) => {
  const generalContext = useContext(GeneralContext);
  const { user, refreshUser, bump } = useAuth();

  const [mode, setMode] = useState(initialMode);
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stock, setStock] = useState(null);
  const [heldQty, setHeldQty] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, uid]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    Promise.all([api.get(`/stocks/${uid}`), api.get("/allHoldings")])
      .then(([stockRes, holdingsRes]) => {
        if (!active) return;
        setStock(stockRes.data.stock);
        const match = (holdingsRes.data || []).find(
          (row) => row.name === uid
        );
        setHeldQty(match ? Number(match.qty) : 0);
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
  }, [uid]);

  const parsedQty = Number(stockQuantity);
  const unitPrice = Number(stock?.price || 0);
  const orderValue =
    Number.isFinite(parsedQty) && parsedQty > 0 ? parsedQty * unitPrice : 0;
  const availableCash = Number(user?.balance || 0);

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!Number.isInteger(parsedQty) || parsedQty <= 0) {
      setError("Quantity must be a positive whole number.");
      return;
    }
    if (mode === "BUY" && orderValue > availableCash) {
      setError(
        `Insufficient simulated balance. Required ₹${orderValue.toFixed(
          2
        )}, available ₹${availableCash.toFixed(2)}.`
      );
      return;
    }
    if (mode === "SELL" && parsedQty > heldQty) {
      setError(
        `Not enough shares to sell. You currently hold ${heldQty} share(s) of ${uid}.`
      );
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/newOrder", {
        name: uid,
        qty: parsedQty,
        mode,
      });
      await refreshUser();
      bump();
      generalContext.closeBuyWindow();
    } catch (err) {
      setError(errorMessage(err));
      setSubmitting(false);
    }
  };

  const isSell = mode === "SELL";

  return (
    <div className="container order-modal" id="buy-window">
      <div className={`header ${isSell ? "header-sell" : ""}`}>
        <h3>
          {mode} {uid} <span>NSE · SIMULATED</span>
        </h3>
        <div className="market-options">
          <button
            type="button"
            className={`mode-switch ${!isSell ? "active" : ""}`}
            onClick={() => {
              setMode("BUY");
              setError("");
            }}
          >
            BUY
          </button>
          <button
            type="button"
            className={`mode-switch ${isSell ? "active" : ""}`}
            onClick={() => {
              setMode("SELL");
              setError("");
            }}
          >
            SELL
          </button>
        </div>
      </div>

      <form onSubmit={handleOrderSubmit}>
        <div className="regular-order">
          {loading ? (
            <p className="status-message">Loading simulated quote...</p>
          ) : (
            <>
              <div className="quote-meta">
                <span>{stock?.company || uid}</span>
                <span>
                  LTP: ₹{unitPrice.toFixed(2)} ({stock?.percent || "0.00%"})
                </span>
              </div>

              <div className="inputs">
                <fieldset>
                  <legend>Qty.</legend>
                  <input
                    type="number"
                    name="qty"
                    id="qty"
                    min="1"
                    step="1"
                    onChange={(e) => setStockQuantity(e.target.value)}
                    value={stockQuantity}
                    required
                  />
                </fieldset>
                <fieldset>
                  <legend>Sim. Price</legend>
                  <input
                    type="number"
                    name="price"
                    id="price"
                    value={unitPrice.toFixed(2)}
                    disabled
                  />
                </fieldset>
              </div>

              <div className="order-meta-info">
                <p>
                  {isSell ? "Shares held:" : "Available cash:"}{" "}
                  <strong>
                    {isSell
                      ? `${heldQty} share(s)`
                      : `₹${availableCash.toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}`}
                  </strong>
                </p>
                <p>
                  Order type: <strong>Market (Simulated)</strong>
                </p>
              </div>

              {error && <div className="alert-box alert-error">{error}</div>}
            </>
          )}
        </div>

        <div className="buttons">
          <span>
            Est. value ₹
            {orderValue.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
          <div>
            <button
              type="submit"
              className={`btn ${isSell ? "btn-orange" : "btn-blue"}`}
              disabled={loading || submitting}
            >
              {submitting ? "Placing..." : isSell ? "Sell" : "Buy"}
            </button>
            <button
              type="button"
              className="btn btn-grey"
              onClick={() => generalContext.closeBuyWindow()}
              disabled={submitting}
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default BuyActionWindow;
