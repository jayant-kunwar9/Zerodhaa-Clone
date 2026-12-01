import React, { useState, useEffect, useContext } from "react";
import { api, errorMessage } from "../api";
import { useAuth } from "./AuthContext";
import GeneralContext from "./GeneralContext";

const Positions = () => {
  const { revision } = useAuth();
  const generalContext = useContext(GeneralContext);
  const [allPositions, setAllPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    api
      .get("/allPositions")
      .then((res) => {
        if (active) {
          setAllPositions(res.data || []);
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

  return (
    <>
      <h3 className="title">Positions ({allPositions.length})</h3>

      {error && <div className="alert-box alert-error">{error}</div>}
      {loading && <p className="status-message">Loading open positions...</p>}

      {!loading && !error && allPositions.length === 0 && (
        <div className="empty-state-box">
          <p>
            No open positions yet. Buy a stock from the Watchlist to open a
            simulated CNC position.
          </p>
        </div>
      )}

      {!loading && allPositions.length > 0 && (
        <div className="order-table table-scroll">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Instrument</th>
                <th>Qty.</th>
                <th>Avg.</th>
                <th>LTP</th>
                <th>P&amp;L</th>
                <th>Chg.</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {allPositions.map((stock) => {
                const curValue = stock.price * stock.qty;
                const pnl = curValue - stock.avg * stock.qty;
                const profClass = pnl >= 0 ? "profit" : "loss";
                const dayClass = stock.isLoss ? "loss" : "profit";

                return (
                  <tr key={stock._id || stock.name}>
                    <td>{stock.product}</td>
                    <td>{stock.name}</td>
                    <td>{stock.qty}</td>
                    <td>₹{Number(stock.avg).toFixed(2)}</td>
                    <td>₹{Number(stock.price).toFixed(2)}</td>
                    <td className={profClass}>
                      {pnl >= 0 ? "+" : ""}₹{pnl.toFixed(2)}
                    </td>
                    <td className={dayClass}>{stock.day}</td>
                    <td className="table-actions-cell">
                      <button
                        type="button"
                        className="mini-btn mini-sell"
                        onClick={() =>
                          generalContext.openBuyWindow(stock.name, "SELL")
                        }
                      >
                        Exit
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default Positions;
