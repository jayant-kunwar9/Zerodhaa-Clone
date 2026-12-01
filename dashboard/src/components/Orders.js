import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api, errorMessage } from "../api";
import { useAuth } from "./AuthContext";

const Orders = () => {
  const { revision } = useAuth();
  const [allOrders, setAllOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    api
      .get("/allOrders")
      .then((res) => {
        if (active) {
          setAllOrders(res.data || []);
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

  if (loading) {
    return <p className="status-message">Loading order history...</p>;
  }

  if (error) {
    return <div className="alert-box alert-error">{error}</div>;
  }

  if (allOrders.length === 0) {
    return (
      <div className="orders">
        <div className="no-orders">
          <p>You haven't placed any simulated orders yet</p>

          <Link to="/" className="btn">
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <h3 className="title">Orders ({allOrders.length})</h3>
      <div className="order-table table-scroll">
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Instrument</th>
              <th>Type</th>
              <th>Qty.</th>
              <th>Price</th>
              <th>Value</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {allOrders.map((order, index) => {
              const total = Number(order.qty) * Number(order.price);
              const isSell = order.mode === "SELL";
              return (
                <tr key={order._id || index}>
                  <td>
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleString("en-IN")
                      : "—"}
                  </td>
                  <td>{order.name}</td>
                  <td>
                    <span className={`mode-pill ${isSell ? "pill-sell" : "pill-buy"}`}>
                      {order.mode}
                    </span>
                  </td>
                  <td>{order.qty}</td>
                  <td>₹{Number(order.price).toFixed(2)}</td>
                  <td>₹{total.toFixed(2)}</td>
                  <td>{order.status || "FILLED"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Orders;
