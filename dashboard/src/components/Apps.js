import React from "react";
import { Link } from "react-router-dom";

const FRONTEND_URL =
  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000";

const Apps = () => {
  const apps = [
    {
      name: "Kite Simulated Terminal",
      desc: "Manage your watchlist, place simulated BUY/SELL orders, and monitor holdings.",
      to: "/",
      cta: "Open Dashboard",
      internal: true,
    },
    {
      name: "Holdings & Portfolio Analytics",
      desc: "Inspect invested cost, current value, and unrealized P&L charts.",
      to: "/holdings",
      cta: "View Holdings",
      internal: true,
    },
    {
      name: "Order Book",
      desc: "Review every simulated market buy and sell order stored in MongoDB.",
      to: "/orders",
      cta: "View Orders",
      internal: true,
    },
    {
      name: "Support & Helpdesk",
      desc: "Submit a simulated support ticket on the main Zerodha landing site.",
      to: `${FRONTEND_URL}/support`,
      cta: "Open Support",
      internal: false,
    },
  ];

  return (
    <>
      <h3 className="title">Trading Apps &amp; Tools</h3>
      <p className="sim-note">
        Quick navigation across modules in this educational trading simulation.
      </p>
      <div className="apps-grid">
        {apps.map((app) => (
          <div key={app.name} className="app-card">
            <h4>{app.name}</h4>
            <p>{app.desc}</p>
            {app.internal ? (
              <Link to={app.to} className="btn btn-blue">
                {app.cta}
              </Link>
            ) : (
              <a href={app.to} className="btn btn-blue">
                {app.cta}
              </a>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default Apps;
