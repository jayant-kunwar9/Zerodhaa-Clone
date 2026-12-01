# Zerodha Trading Simulation Platform (MERN Stack)

> **Educational Simulation Notice:** This project is a Zerodha-inspired educational stock trading simulator built with the MERN stack. Market quotes and index levels are fixed sample data, and all orders and fund transfers are simulated in MongoDB—no real exchange orders or money transfers occur.

---

## Overview & Features

The repository is organized as a three-app full-stack platform:

1. **Frontend (`frontend/`) — Marketing & Onboarding Portal**
   - Multi-page responsive React website (`Home`, `Signup`, `Login`, `About`, `Products`, `Pricing`, `Support`).
   - Live simulated market strip (`GET /market` and `GET /stocks`) on the Home page.
   - Interactive brokerage order-value calculator on the Pricing page.
   - Searchable Support Portal (`POST /support/tickets`) saving support tickets in MongoDB.
   - JWT signup & login with automatic token handoff to the trading dashboard.

2. **Dashboard (`dashboard/`) — Kite-Style Trading Terminal**
   - Protected by JWT authentication (`AuthContext`, `RequireAuth`, `/login`).
   - **Simulated Watchlist:** Live search filter, add/remove symbols (`POST /watchlist`, `DELETE /watchlist/:symbol`), Doughnut price chart, and quick `Buy`, `Sell`, and `Stock Details` actions.
   - **Buy & Sell Order Window:** Supports both `BUY` and `SELL` simulated market orders (`POST /newOrder`) with client & server validation for available simulated cash and held share quantity.
   - **Portfolio Summary, Holdings, Positions & Orders:** Real-time MongoDB-backed portfolio metrics (`GET /portfolio`), holdings bar chart (`GET /allHoldings`), open positions (`GET /allPositions`), and timestamped order history (`GET /allOrders`).
   - **Simulated Funds Manager:** Add or withdraw virtual trading cash (`POST /funds`).

3. **Backend (`backend/`) — Express & MongoDB REST API**
   - Layered architecture (`routes/` → `controllers/` → `services/` → `model/` & `schemas/`).
   - `bcryptjs` password hashing and `jsonwebtoken` authentication middleware (`requireAuth`).
   - Atomic balance & holding updates with rollback safety on order execution.
   - Automatic database seeding (`seed.js`) for 20 sample NSE-style stocks.

---

## Architecture

```text
+---------------------------+        +---------------------------+
|   Frontend (Port 3000)    |        |   Dashboard (Port 3001)   |
|  React + Bootstrap 5 +    |------->|  React + MUI + Chart.js + |
|     React Router v6       | #token |     Axios + AuthContext   |
+-------------+-------------+        +-------------+-------------+
              |                                    |
              |  REST JSON (fetch / axios + JWT)   |
              +-----------------+------------------+
                                |
                                v
               +----------------------------------+
               |    Backend API (Port 3002)       |
               | Express + CORS + JWT + Mongoose  |
               +----------------+-----------------+
                                |
                                v
               +----------------------------------+
               |         MongoDB Database         |
               | users, stocks, holdings,         |
               | positions, orders, tickets       |
               +----------------------------------+
```

---

## Technology Stack

- **Frontend:** React 18, React Router v6, Bootstrap 5.3, FontAwesome 4.7, Fetch API
- **Dashboard:** React 18, React Router v6, Axios, Material UI (`@mui/material`, `@mui/icons-material`), Chart.js (`react-chartjs-2`)
- **Backend:** Node.js, Express 4, Mongoose 8, `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv`, `body-parser`
- **Database:** MongoDB (local MongoDB or MongoDB Atlas)
- **Deployment Configs:** `render.yaml` (backend), `frontend/vercel.json`, `dashboard/vercel.json`

---

## Environment Variables

Do **not** commit `.env` files with real secrets. Use the `.env.example` templates:

- **`backend/.env`** (see `backend/.env.example`):
  - `PORT` (e.g., `3002`)
  - `MONGO_URL` (MongoDB connection string, e.g., `mongodb://127.0.0.1:27017/zerodha`)
  - `JWT_SECRET` (random secret string for signing JWTs)
  - `CORS_ORIGIN` (comma-separated origins, e.g., `http://localhost:3000,http://localhost:3001`)

- **`dashboard/.env`** (see `dashboard/.env.example`):
  - `PORT` (`3001`)
  - `REACT_APP_API_URL` (`http://localhost:3002`)
  - `REACT_APP_FRONTEND_URL` (`http://localhost:3000`)

- **`frontend/.env`** (see `frontend/.env.example`):
  - `PORT` (`3000`)
  - `REACT_APP_API_URL` (`http://localhost:3002`)
  - `REACT_APP_DASHBOARD_URL` (`http://localhost:3001`)

---

## API Endpoints

### Public Endpoints
| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/` | Service status & simulation notice |
| `GET` | `/health` | Health check & MongoDB connection state |
| `POST` | `/auth/signup` | Register user (₹10,00,000 simulated cash) & return JWT |
| `POST` | `/auth/login` | Authenticate user & return JWT |
| `GET` | `/stocks` | List all 20 simulated stocks |
| `GET` | `/stocks/:symbol` | Get details for a single simulated stock |
| `GET` | `/market` | Get simulated NIFTY 50 & SENSEX index summary |
| `POST` | `/support/tickets` | Save a support ticket in MongoDB |

### Protected Endpoints (`Authorization: Bearer <token>`)
| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/auth/me` | Get authenticated user profile & balance |
| `GET` | `/watchlist` | Get user's watchlist stocks |
| `POST` | `/watchlist` | Add symbol to watchlist (`{ symbol }`) |
| `DELETE` | `/watchlist/:symbol` | Remove symbol from watchlist |
| `GET` | `/allHoldings` | Get user's holdings enriched with current quotes |
| `GET` | `/allPositions` | Get user's open positions |
| `GET` | `/allOrders` | Get user's order history |
| `POST` | `/newOrder` | Place simulated `BUY` or `SELL` order (`{ name, qty, mode }`) |
| `GET` | `/portfolio` | Get aggregated investment, current value, P&L & balance |
| `POST` | `/funds` | Simulated fund transfer (`{ action: "ADD" \| "WITHDRAW", amount }`) |

---

## Local Setup & Running Instructions

### 1. Install Dependencies
```bash
npm --prefix backend install
npm --prefix dashboard install
npm --prefix frontend install
```

### 2. Configure Environment & Seed Database
1. Ensure MongoDB is running locally (or configure MongoDB Atlas in `backend/.env`).
2. Copy `.env.example` to `.env` in `backend/`, `dashboard/`, and `frontend/` and fill in your values.
3. Seed the simulated stock market data:
```bash
npm --prefix backend run seed
```

### 3. Run All Three Applications
Open three terminals from the repository root:

**Terminal 1 — Backend (Port 3002):**
```bash
npm --prefix backend start
```

**Terminal 2 — Dashboard (Port 3001):**
```bash
# On Node.js 25+, include NODE_OPTIONS=--no-webstorage for react-scripts
npm --prefix dashboard start
```
*(PowerShell on Node 25+: `$env:NODE_OPTIONS='--no-webstorage'; npm --prefix dashboard start`)*

**Terminal 3 — Frontend (Port 3000):**
```bash
npm --prefix frontend start
```
*(PowerShell on Node 25+: `$env:NODE_OPTIONS='--no-webstorage'; npm --prefix frontend start`)*

### 4. Testing Checklist
1. Open `http://localhost:3000`, inspect the Sample Market strip, and open `/signup` to create a simulated account.
2. You are redirected automatically to `http://localhost:3001` with ₹10,00,000.00 simulated cash.
3. Search and add/remove a stock in the Watchlist, click **Analytics** to inspect stock details, place a **BUY** order, and verify Holdings, Positions, Orders, and Summary P&L update.
4. Place a **SELL** order, verify cash & quantity update, and test invalid orders (insufficient cash / shares).
5. Visit **Funds** (`/funds`) to add/withdraw simulated cash and **Support** (`http://localhost:3000/support`) to submit a ticket.
