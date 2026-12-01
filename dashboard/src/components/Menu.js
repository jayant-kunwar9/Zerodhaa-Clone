import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const FRONTEND_URL =
  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000";

function getInitials(name) {
  const parts = String(name || "User")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
}

const Menu = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const navItems = [
    { label: "Dashboard", to: "/" },
    { label: "Orders", to: "/orders" },
    { label: "Holdings", to: "/holdings" },
    { label: "Positions", to: "/positions" },
    { label: "Funds", to: "/funds" },
    { label: "Apps", to: "/apps" },
  ];

  const handleLogout = () => {
    setIsProfileDropdownOpen(false);
    logout();
    navigate("/login");
  };

  return (
    <div className="menu-container">
      <div className="menu-brand">
        <Link to="/" title="Kite Simulated Dashboard">
          <img src="/logo.png" alt="Kite Logo" style={{ width: "36px" }} />
        </Link>
        <span className="sim-badge">SIMULATED</span>
      </div>

      <div className="menus">
        <ul>
          {navItems.map((item) => {
            const isSelected = location.pathname === item.to;
            return (
              <li key={item.to}>
                <Link
                  style={{ textDecoration: "none" }}
                  to={item.to}
                  onClick={() => setIsProfileDropdownOpen(false)}
                >
                  <p className={isSelected ? "menu selected" : "menu"}>
                    {item.label}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
        <hr />
        <div className="profile-wrapper">
          <div
            className="profile"
            onClick={() => setIsProfileDropdownOpen((open) => !open)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                setIsProfileDropdownOpen((open) => !open);
              }
            }}
          >
            <div className="avatar">{getInitials(user?.name)}</div>
            <p className="username">{user?.name || "Trader"}</p>
          </div>

          {isProfileDropdownOpen && (
            <div className="profile-dropdown">
              <p className="profile-name">{user?.name}</p>
              <p className="profile-email">{user?.email}</p>
              <p className="profile-cash">
                Cash: ₹
                {Number(user?.balance || 0).toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
              <a
                href={FRONTEND_URL}
                className="profile-action-link"
                onClick={() => setIsProfileDropdownOpen(false)}
              >
                Landing Website
              </a>
              <button
                type="button"
                className="profile-logout-btn"
                onClick={handleLogout}
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
