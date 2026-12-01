import React, { useContext, useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { api, TOKEN_KEY } from "../api";

const AuthContext = React.createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

function readHashToken() {
  const hash = window.location.hash.startsWith("#")
    ? window.location.hash.slice(1)
    : "";
  const token = new URLSearchParams(hash).get("token");
  if (!token) {
    return;
  }
  localStorage.setItem(TOKEN_KEY, token);
  const cleanUrl = `${window.location.pathname}${window.location.search}`;
  window.history.replaceState(null, "", cleanUrl);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [revision, setRevision] = useState(0);

  const refreshUser = async () => {
    const response = await api.get("/auth/me");
    setUser(response.data.user);
    return response.data.user;
  };

  useEffect(() => {
    readHashToken();
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setReady(true);
      return;
    }
    refreshUser()
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        setUser(null);
      })
      .finally(() => setReady(true));
  }, []);

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  const bump = () => setRevision((value) => value + 1);

  return (
    <AuthContext.Provider
      value={{ user, ready, revision, refreshUser, logout, bump, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function RequireAuth({ children }) {
  const { user, ready } = useAuth();
  const location = useLocation();

  if (!ready) {
    return <p className="status-message">Checking your session...</p>;
  }
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return children;
}
