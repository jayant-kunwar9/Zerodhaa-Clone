import React, { useState, useEffect, useContext } from "react";
import { api, errorMessage } from "../api";
import { useAuth } from "./AuthContext";
import GeneralContext from "./GeneralContext";
import { VerticalGraph } from "./VerticalGraph";

function formatINR(value) {
  return Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

const Holdings = () => {
  const { revision } = useAuth();
  const generalContext = useContext(GeneralContext);
  const [allHoldings, setAllHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    api
      .get("/allHoldings")
      .then((res) => {
        if (active) {
          setAllHoldings(res.data || []);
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

  const totalInvestment = allHoldings.reduce(
    (sum, stock) => sum + Number(stock.avg) * Number(stock.qty),
    0
  );
  const currentValue = allHoldings.reduce(
    (sum, stock) => sum + Number(stock.price) * Number(stock.qty),
    0
  );
  const totalPnl = currentValue - totalInvestment;
  const totalPnlPct =
    totalInvestment === 0 ? 0 : (totalPnl / totalInvestment) * 100;

  const data = {
    labels: allHoldings.map((stock) => stock.name),
    datasets: [
      {
        label: "Invested Value (₹)",
        data: allHoldings.map((stock) =>
          Number((stock.avg * stock.qty).toFixed(2))
        ),
        backgroundColor: "rgba(65, 132, 243, 0.55)",
      },
      {
        label: "Current Value (₹)",
        data: allHoldings.map((stock) =>
          Number((stock.price * stock.qty).toFixed(2))
        ),
        backgroundColor: "rgba(72, 194, 55, 0.55)",
      },
    ],
  };

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      {error && <div className="alert-box alert-error">{error}</div>}
      {loading && <p className="status-message">Loading your holdings...</p>}

      {!loading && !error && allHoldings.length === 0 && (
        <div className="empty-state-box">
          <p>
            You do not have any holdings yet. Hover over any stock in the
            Watchlist and click <strong>Buy</strong> to place a simulated order.
          </p>
        </div>
      )}

      {!loading && allHoldings.length > 0 && (
        <>
          <div className="order-table table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Qty.</th>
                  <th>Avg. cost</th>
                  <th>LTP</th>
                  <th>Cur. val</th>
                  <th>P&amp;L</th>
                  <th>Net chg.</th>
                  <th>Day chg.</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {allHoldings.map((stock) => {
                  const curValue = stock.price * stock.qty;
                  const pnl = curValue - stock.avg * stock.qty;
                  const profClass = pnl >= 0 ? "profit" : "loss";
                  const dayClass = stock.isLoss ? "loss" : "profit";

                  return (
                    <tr key={stock._id || stock.name}>
                      <td>{stock.name}</td>
                      <td>{stock.qty}</td>
                      <td>₹{Number(stock.avg).toFixed(2)}</td>
                      <td>₹{Number(stock.price).toFixed(2)}</td>
                      <td>₹{curValue.toFixed(2)}</td>
                      <td className={profClass}>
                        {pnl >= 0 ? "+" : ""}₹{pnl.toFixed(2)}
                      </td>
                      <td className={profClass}>{stock.net}</td>
                      <td className={dayClass}>{stock.day}</td>
                      <td className="table-actions-cell">
                        <button
                          type="button"
                          className="mini-btn mini-buy"
                          onClick={() =>
                            generalContext.openBuyWindow(stock.name, "BUY")
                          }
                        >
                          Buy
                        </button>
                        <button
                          type="button"
                          className="mini-btn mini-sell"
                          onClick={() =>
                            generalContext.openBuyWindow(stock.name, "SELL")
                          }
                        >
                          Sell
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="row">
            <div className="col">
              <h5>₹{formatINR(totalInvestment)}</h5>
              <p>Total investment</p>
            </div>
            <div className="col">
              <h5>₹{formatINR(currentValue)}</h5>
              <p>Current value</p>
            </div>
            <div className="col">
              <h5 className={totalPnl >= 0 ? "profit" : "loss"}>
                {totalPnl >= 0 ? "+" : ""}₹{formatINR(totalPnl)} (
                {totalPnl >= 0 ? "+" : ""}
                {totalPnlPct.toFixed(2)}%)
              </h5>
              <p>P&amp;L</p>
            </div>
          </div>

          <div className="chart-block">
            <VerticalGraph data={data} />
          </div>
        </>
      )}
    </>
  );
};

export default Holdings;
