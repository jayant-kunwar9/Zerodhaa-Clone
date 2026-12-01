import React, { useContext, useEffect, useState } from "react";
import { api, errorMessage } from "../api";
import GeneralContext from "./GeneralContext";

const StockDetailModal = ({ symbol }) => {
  const generalContext = useContext(GeneralContext);
  const [stock, setStock] = useState(null);
  const [holding, setHolding] = useState(null);
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    Promise.all([api.get(`/stocks/${symbol}`), api.get("/allHoldings")])
      .then(([stockRes, holdingsRes]) => {
        if (!active) return;
        setStock(stockRes.data.stock);
        setNotice(stockRes.data.notice || "");
        const match = (holdingsRes.data || []).find(
          (row) => row.name === symbol
        );
        setHolding(match || null);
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
  }, [symbol]);

  const holdingPnl = holding
    ? (holding.price - holding.avg) * holding.qty
    : 0;

  return (
    <div className="detail-backdrop" onClick={() => generalContext.closeStockDetail()}>
      <div
        className="detail-card"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-label={`${symbol} simulated stock details`}
      >
        <div className="detail-header">
          <div>
            <h3>{symbol}</h3>
            <p>{stock?.company || "Simulated Equity"}</p>
          </div>
          <button
            type="button"
            className="btn-close-x"
            onClick={() => generalContext.closeStockDetail()}
            aria-label="Close stock details"
          >
            ×
          </button>
        </div>

        {loading && <p className="status-message">Loading stock details...</p>}
        {error && <div className="alert-box alert-error">{error}</div>}

        {!loading && stock && (
          <div className="detail-body">
            <div className="detail-price-row">
              <span className="detail-price">
                ₹{Number(stock.price).toFixed(2)}
              </span>
              <span className={stock.isDown ? "down" : "up"}>
                {stock.percent}
              </span>
            </div>

            <div className="detail-holding-box">
              <h4>Your Position in {symbol}</h4>
              {holding ? (
                <div className="detail-stats">
                  <div>
                    <span>Qty. Held</span>
                    <strong>{holding.qty}</strong>
                  </div>
                  <div>
                    <span>Avg. Cost</span>
                    <strong>₹{Number(holding.avg).toFixed(2)}</strong>
                  </div>
                  <div>
                    <span>Unrealized P&amp;L</span>
                    <strong className={holdingPnl >= 0 ? "up" : "down"}>
                      ₹{holdingPnl.toFixed(2)}
                    </strong>
                  </div>
                </div>
              ) : (
                <p className="muted-text">
                  You do not currently hold shares of {symbol}.
                </p>
              )}
            </div>

            {notice && <p className="sim-note">{notice}</p>}

            <div className="detail-actions">
              <button
                type="button"
                className="btn btn-blue"
                onClick={() => generalContext.openBuyWindow(symbol, "BUY")}
              >
                Buy {symbol}
              </button>
              <button
                type="button"
                className="btn btn-orange"
                onClick={() => generalContext.openBuyWindow(symbol, "SELL")}
              >
                Sell {symbol}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StockDetailModal;
