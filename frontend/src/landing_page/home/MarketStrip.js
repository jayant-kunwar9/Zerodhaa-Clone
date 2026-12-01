import React, { useEffect, useState } from "react";
import { api } from "../../api";

function MarketStrip() {
  const [market, setMarket] = useState(null);
  const [stocks, setStocks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([api("/market"), api("/stocks")])
      .then(([marketData, stockData]) => {
        if (!active) {
          return;
        }
        setMarket(marketData);
        setStocks(stockData.stocks || []);
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="container mb-5">
      <div className="row">
        <div className="col-12">
          <h2 className="fs-3">Sample market</h2>
          <p className="text-muted">
            {market?.notice ||
              "Index levels and stock quotes on this site are fixed sample data for the simulation."}
          </p>
          {error && (
            <div className="alert alert-warning" role="alert">
              {error}
            </div>
          )}
        </div>
        {(market?.indices || []).map((index) => (
          <div className="col-md-6 mb-3" key={index.name}>
            <div className="border rounded p-3">
              <h3 className="fs-5 mb-1">{index.name}</h3>
              <p className="mb-0">
                {index.value.toLocaleString("en-IN")}{" "}
                <span className={index.isDown ? "text-danger" : "text-success"}>
                  {index.percent}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
      {stocks.length > 0 && (
        <div className="table-responsive mt-3">
          <table className="table table-sm">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Company</th>
                <th>Sample price</th>
                <th>Day change</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((stock) => (
                <tr key={stock.symbol}>
                  <td>{stock.symbol}</td>
                  <td>{stock.company}</td>
                  <td>{Number(stock.price).toFixed(2)}</td>
                  <td className={stock.isDown ? "text-danger" : "text-success"}>
                    {stock.percent}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MarketStrip;
