import React, { useState, useContext, useEffect, useMemo } from "react";
import { Tooltip, Grow } from "@mui/material";
import {
  AddOutlined,
  BarChartOutlined,
  DeleteOutline,
  KeyboardArrowDown,
  KeyboardArrowUp,
} from "@mui/icons-material";

import { api, errorMessage } from "../api";
import { useAuth } from "./AuthContext";
import GeneralContext from "./GeneralContext";
import { DoughnutChart } from "./DoughnoutChart";

const WatchList = () => {
  const { revision } = useAuth();
  const [watchlistStocks, setWatchlistStocks] = useState([]);
  const [allStocks, setAllStocks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [busySymbol, setBusySymbol] = useState("");
  const [error, setError] = useState("");

  const loadWatchlist = () => {
    setLoading(true);
    setError("");
    Promise.all([api.get("/watchlist"), api.get("/stocks")])
      .then(([watchlistRes, stocksRes]) => {
        setWatchlistStocks(watchlistRes.data?.stocks || []);
        setAllStocks(stocksRes.data?.stocks || []);
      })
      .catch((err) => {
        setError(errorMessage(err));
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadWatchlist();
  }, [revision]);

  const query = search.trim().toLowerCase();

  const visibleWatchlist = useMemo(() => {
    if (!query) return watchlistStocks;
    return watchlistStocks.filter(
      (stock) =>
        stock.symbol.toLowerCase().includes(query) ||
        stock.company.toLowerCase().includes(query)
    );
  }, [watchlistStocks, query]);

  const addableStocks = useMemo(() => {
    const currentSymbols = new Set(watchlistStocks.map((s) => s.symbol));
    const available = allStocks.filter((s) => !currentSymbols.has(s.symbol));
    if (!query) return [];
    return available.filter(
      (stock) =>
        stock.symbol.toLowerCase().includes(query) ||
        stock.company.toLowerCase().includes(query)
    );
  }, [allStocks, watchlistStocks, query]);

  const handleAddSymbol = async (symbol) => {
    setBusySymbol(symbol);
    setError("");
    try {
      const res = await api.post("/watchlist", { symbol });
      setWatchlistStocks(res.data?.stocks || []);
      setSearch("");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusySymbol("");
    }
  };

  const handleRemoveSymbol = async (symbol) => {
    setBusySymbol(symbol);
    setError("");
    try {
      const res = await api.delete(`/watchlist/${encodeURIComponent(symbol)}`);
      setWatchlistStocks(res.data?.stocks || []);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusySymbol("");
    }
  };

  const chartData = {
    labels: watchlistStocks.slice(0, 8).map((stock) => stock.symbol),
    datasets: [
      {
        label: "Simulated Price (₹)",
        data: watchlistStocks.slice(0, 8).map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
          "rgba(99, 255, 180, 0.5)",
          "rgba(120, 144, 156, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
          "rgba(99, 255, 180, 1)",
          "rgba(120, 144, 156, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search or add eg: infy, tcs, reliance"
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="counts">{watchlistStocks.length} / 50</span>
      </div>

      {error && <div className="alert-box alert-error">{error}</div>}
      {loading && <p className="status-message">Loading watchlist...</p>}

      {addableStocks.length > 0 && (
        <div className="add-suggestions">
          <p className="add-suggestions-title">Add to watchlist</p>
          {addableStocks.map((stock) => (
            <div key={stock.symbol} className="add-suggestion-item">
              <div>
                <strong>{stock.symbol}</strong>{" "}
                <span className="muted-text">{stock.company}</span>
              </div>
              <button
                type="button"
                className="btn-add-symbol"
                disabled={busySymbol === stock.symbol}
                onClick={() => handleAddSymbol(stock.symbol)}
              >
                <AddOutlined fontSize="small" />
                {busySymbol === stock.symbol ? "Adding..." : "Add"}
              </button>
            </div>
          ))}
        </div>
      )}

      {!loading && visibleWatchlist.length === 0 && (
        <p className="status-message">
          {query
            ? "No watchlist stock matches your search."
            : "Your watchlist is empty. Search a symbol above to add stocks."}
        </p>
      )}

      <ul className="list">
        {visibleWatchlist.map((stock) => (
          <WatchListItem
            stock={stock}
            key={stock.symbol}
            onRemove={handleRemoveSymbol}
            removing={busySymbol === stock.symbol}
          />
        ))}
      </ul>

      {watchlistStocks.length > 0 && (
        <div className="watchlist-chart">
          <DoughnutChart data={chartData} />
        </div>
      )}
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock, onRemove, removing }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  return (
    <li
      onMouseEnter={() => setShowWatchlistActions(true)}
      onMouseLeave={() => setShowWatchlistActions(false)}
      onClick={() => setShowWatchlistActions((open) => !open)}
    >
      <div className="item">
        <div>
          <p className={stock.isDown ? "down" : "up"}>{stock.symbol}</p>
          <span className="stock-company-sub">{stock.company}</span>
        </div>
        <div className="item-info">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className={`price ${stock.isDown ? "down" : "up"}`}>
            ₹{Number(stock.price).toFixed(2)}
          </span>
        </div>
      </div>
      {showWatchlistActions && (
        <WatchListActions
          uid={stock.symbol}
          onRemove={onRemove}
          removing={removing}
        />
      )}
    </li>
  );
};

const WatchListActions = ({ uid, onRemove, removing }) => {
  const generalContext = useContext(GeneralContext);

  return (
    <span className="actions" onClick={(e) => e.stopPropagation()}>
      <span>
        <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow}>
          <button
            type="button"
            className="buy"
            onClick={() => generalContext.openBuyWindow(uid, "BUY")}
          >
            Buy
          </button>
        </Tooltip>
        <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
          <button
            type="button"
            className="sell"
            onClick={() => generalContext.openBuyWindow(uid, "SELL")}
          >
            Sell
          </button>
        </Tooltip>
        <Tooltip
          title="Stock Details"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button
            type="button"
            className="action"
            onClick={() => generalContext.openStockDetail(uid)}
          >
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
        <Tooltip
          title="Remove from watchlist"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button
            type="button"
            className="action"
            disabled={removing}
            onClick={() => onRemove(uid)}
          >
            <DeleteOutline className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};
