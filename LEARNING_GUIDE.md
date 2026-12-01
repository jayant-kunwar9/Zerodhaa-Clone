# Complete Learning & College Viva Guide — Zerodha Trading Simulation Platform

> **How to use this guide:** Open the referenced files in VS Code side-by-side while reading each section. Every file path, function name, schema, and API route in this guide comes directly from your actual repository (`C:\Users\jayan\Desktop\Zerodha Submit\Zerodha`).

---

## 1. Complete Project Overview

### Simple Hindi / Hinglish Samajh (Concept First)
Socho ki **Zerodha** India ka sabse bada online stock broker hai. Real life mein agar kisi ko shares (jaise Infosys ya TCS) kharidne-bechne hote hain, toh:
1. Woh broker ki **website** par jaata hai, company ke baare mein padhta hai, charges (brokerage) check karta hai, aur **account open (Signup)** karta hai.
2. Account banne ke baad woh **Kite trading dashboard** par login karta hai — jahan usko **Watchlist** (favourite stocks aur unke prices), **Holdings** (jo shares usne long-term ke liye kharide hain), **Positions** (active trades), **Orders** (buy/sell history), aur **Funds** (wallet balance) dikhte hain.

Hamara project isi poore system ka **educational full-stack clone (simulation)** hai! Ismein teen alag apps milkar kaam karti hain:
- **`frontend/` (Port 3000):** Public website jahan user plans dekh sakta hai, sample market check kar sakta hai, support ticket daal sakta hai, aur account bana (Signup) ya Login kar sakta hai.
- **`dashboard/` (Port 3001):** Asli trading terminal jahan login karne ke baad user ko **₹10,00,000 ka virtual (simulated) cash** milta hai aur woh stocks ki watchlist manage kar sakta hai, **BUY / SELL** orders place kar sakta hai, P&L charts dekh sakta hai, aur funds add/withdraw kar sakta hai.
- **`backend/` (Port 3002):** Dimag (brain) aur security guard! Ye Node.js + Express server hai jo user ke passwords hash karta hai, JWT token deta hai, check karta hai ki BUY karte waqt paisa hai ya nahi aur SELL karte waqt shares hain ya nahi, aur saara data **MongoDB** database mein save karta hai.

### Technical Overview (English)
This project is a multi-app **MERN (MongoDB, Express.js, React, Node.js)** web application simulating an online stock brokerage platform modeled after Zerodha. It separates the public-facing marketing/onboarding portal (`frontend`), the authenticated trading terminal (`dashboard`), and a layered REST API (`backend`) backed by MongoDB via Mongoose.

### 2-Minute Spoken Introduction for Your College Teacher
> *"Good morning Sir/Ma'am. My project is a full-stack Zerodha-inspired Stock Trading Simulation Platform built using the MERN stack—MongoDB, Express.js, React, and Node.js. It follows a three-tier decoupled architecture with two React applications—a public landing and onboarding website running on port 3000 and an authenticated Kite-style trading dashboard on port 3001—communicating with a layered Express REST API on port 3002 backed by MongoDB. When a user signs up, their password is hashed using bcryptjs, a JWT token is issued, and they start with ₹10,00,000 of simulated virtual cash. Inside the dashboard, users can search and manage a live database-backed watchlist, inspect stock analytics, place simulated BUY and SELL orders with server-side balance and quantity validation, view dynamically computed Holdings, Positions, P&L charts via Chart.js, Order History, and manage simulated funds. All quotes and orders are clearly labeled as educational simulations and persist across restarts in MongoDB."*

---

## 2. What Zerodha Does vs. What This Clone Demonstrates

### Real Zerodha vs. This Project
- **Real Zerodha:** Connects to NSE/BSE exchanges via SEBI-regulated clearing systems, processes real KYC/PAN/Aadhaar, streams live tick-by-tick WebSocket market prices, and executes real bank UPI/NEFT settlements.
- **This Clone:** Demonstrates the full-stack software engineering behind a brokerage platform—account authentication, protected REST APIs, portfolio accounting, order validation, atomic balance updates, and data visualization—using **simulated** market quotes and virtual currency.

### Clear Distinction: Implemented vs. Simulated vs. Incomplete/Future Scope
| Category | Details in This Repository |
| --- | --- |
| **Actual Implemented Features** | - User Signup & Login (`bcryptjs` hashing + `jsonwebtoken` JWT)<br>- Route protection (`requireAuth` middleware on backend, `RequireAuth` on dashboard)<br>- Token handoff from `frontend` (`:3000`) to `dashboard` (`:3001`) via URL hash `#token=`<br>- Watchlist CRUD (`GET /watchlist`, `POST /watchlist`, `DELETE /watchlist/:symbol`) + live search<br>- Simulated `BUY` and `SELL` orders (`POST /newOrder`) with balance & share validation and rollback safety<br>- Weighted average buy price calculation, Holdings, Positions, Orders history, Portfolio P&L<br>- Simulated Funds Add/Withdraw (`POST /funds`)<br>- Interactive Brokerage Calculator (`frontend/src/landing_page/pricing/Brokerage.js`)<br>- Support Ticket persistence (`POST /support/tickets` → `TicketModel`)<br>- Chart.js Doughnut (Watchlist) & Bar (Holdings Invested vs. Current Value) charts |
| **Simulated Features** | - Fixed sample quotes for 20 NSE-style stocks (`backend/data/stocks.js`)<br>- Fixed sample `NIFTY 50` and `SENSEX` index values (`backend/services/marketService.js`)<br>- ₹10,00,000 starting virtual cash (`STARTING_BALANCE` in `UserSchema.js`)<br>- Instant `FILLED` market order execution without exchange matching or real UPI |
| **Not Implemented (Future Improvements)** | - Live stock prices via WebSocket/Socket.IO or external market API<br>- Limit/Stop-Loss order types & order cancellation<br>- Real email OTP / KYC / payment gateway<br>- Automated Jest/Supertest test suite |

---

## 3. System Architecture

```mermaid
flowchart LR
    User["User Browser"] -->|"Port 3000"| FE["Frontend App (React + Bootstrap 5)"]
    User -->|"Port 3001"| DBApp["Dashboard App (React + MUI + Chart.js)"]
    FE -->|"Redirect with #token=JWT"| DBApp
    FE -->|"fetch() HTTP JSON"| API["Backend REST API (Express on Port 3002)"]
    DBApp -->|"axios + Authorization: Bearer JWT"| API
    API -->|"CORS + requireAuth JWT Middleware"| Ctrl["Controllers & Services"]
    Ctrl -->|"Mongoose ODM"| Mongo[("MongoDB Database (zerodha)")]
```

### Component Communication Explained Simply
1. **Browser → Frontend (`http://localhost:3000`):** Renders public pages (`/`, `/about`, `/product`, `/pricing`, `/support`, `/signup`, `/login`). Calls public APIs (`/market`, `/stocks`, `/support/tickets`, `/auth/signup`, `/auth/login`) using `fetch()` in `frontend/src/api.js`.
2. **Frontend → Dashboard (`http://localhost:3001`):** After signup or login on port 3000, `dashboardHref()` sends the browser to `http://localhost:3001/#token=<JWT>`. Since `localhost:3000` and `localhost:3001` are different origins (browsers isolate `localStorage` per port), passing the token in the URL hash `#token=` lets `dashboard`'s `AuthContext.js` read it once, save it to port 3001's `localStorage`, and immediately clean the URL bar with `window.history.replaceState`.
3. **Dashboard → Backend (`http://localhost:3002`):** Every request uses the Axios instance in `dashboard/src/api.js`. Its request interceptor attaches `Authorization: Bearer <token>`, and its response interceptor redirects to `/login` on `401 Unauthorized`.
4. **Backend → MongoDB (`127.0.0.1:27017` or Atlas):** `backend/index.js` connects via `mongoose.connect(MONGO_URL)` and seeds `StockModel` if empty. Routes call controllers (`appController.js`), which delegate business logic to `services/` (`authService`, `marketService`, `tradeService`, `ticketService`).

---

## 4. Frontend, Backend, and Dashboard Responsibilities

| Layer | Responsibility |
| --- | --- |
| **Frontend (`frontend/`)** | Public marketing pages, responsive Bootstrap UI, sample market preview, brokerage calculator, support ticket form, user signup & login, and handing the JWT to the dashboard. |
| **Dashboard (`dashboard/`)** | Authenticated trading workspace: live watchlist search/add/remove, stock detail modal, BUY/SELL order execution modal, holdings & positions tables, order book, Chart.js visualizations, and simulated fund transfers. |
| **Backend (`backend/`)** | Input validation, password hashing, JWT issuance & verification, CORS policy enforcement, simulated trading rules (balance & quantity checks, weighted average calculation), MongoDB persistence, and centralized HTTP error handling. |

---

## 5. Complete Folder and File Structure

```text
Zerodha/
├── .gitignore                        # Ignores node_modules/, .env, build/ (keeps .env.example)
├── README.md                         # Setup, API, and testing instructions
├── LEARNING_GUIDE.md                 # This study & viva preparation guide
├── render.yaml                       # Render deployment blueprint for backend
│
├── backend/
│   ├── .env                          # Local secrets (PORT, MONGO_URL, JWT_SECRET, CORS_ORIGIN) [git-ignored]
│   ├── .env.example                  # Safe template of required backend env variables
│   ├── index.js                      # Express app entry point, CORS, healthcheck, error handler, DB startup
│   ├── seed.js                       # Seeds 20 simulated stocks into MongoDB if empty
│   ├── package.json                  # Backend dependencies & scripts (start, dev, seed)
│   ├── data/
│   │   └── stocks.js                 # Fixed sample quotes for 20 NSE-style stocks
│   ├── middleware/
│   │   └── auth.js                   # requireAuth: verifies JWT Bearer token & sets req.userId
│   ├── routes/
│   │   └── appRoutes.js              # Separates publicRouter vs protectedRouter (guarded by requireAuth)
│   ├── controllers/
│   │   └── appController.js          # Thin HTTP request/response handlers wrapped in asyncHandler
│   ├── services/
│   │   ├── authService.js            # signup, login, me, bcrypt hashing, JWT signing
│   │   ├── marketService.js          # listStocks, getStock, marketSummary, watchlist add/remove
│   │   ├── tradeService.js           # placeOrder (BUY/SELL), holdings, positions, orders, portfolio, funds
│   │   └── ticketService.js          # Validates and saves support tickets
│   ├── schemas/
│   │   ├── UserSchema.js             # User credentials, balance, watchlist array
│   │   ├── StockSchema.js            # Market quote document schema
│   │   ├── HoldingsSchema.js         # Per-user holdings with compound unique index { user, name }
│   │   ├── PositionsSchema.js        # Per-user open positions with compound unique index { user, name }
│   │   ├── OrdersSchema.js           # Timestamped order log linked to User
│   │   └── TicketSchema.js           # Support ticket schema
│   ├── model/                        # Mongoose models compiled from schemas
│   └── utils/
│       └── httpError.js              # httpError(status, msg) and asyncHandler wrapper
│
├── dashboard/
│   ├── .env / .env.example           # PORT=3001, REACT_APP_API_URL, REACT_APP_FRONTEND_URL
│   ├── vercel.json                   # SPA rewrite rule for React Router on Vercel
│   ├── scripts/run-cra.js            # Cross-version CRA launcher (adds --no-webstorage on Node 25+)
│   ├── package.json
│   └── src/
│       ├── api.js                    # Axios instance + Bearer token request/response interceptors
│       ├── index.js                  # Root router with AuthProvider, /login, and RequireAuth
│       ├── index.css                 # Kite-inspired layout, tables, modals, responsive media queries
│       └── components/
│           ├── AuthContext.js        # User session state, readHashToken(), refreshUser(), logout(), bump()
│           ├── Login.js              # Dashboard login form
│           ├── Home.js               # TopBar + Dashboard shell
│           ├── TopBar.js             # Simulated NIFTY 50 & SENSEX ticker + Menu
│           ├── Menu.js               # Route links, SIMULATED badge, user profile dropdown & logout
│           ├── Dashboard.js          # GeneralContextProvider + WatchList + route views
│           ├── GeneralContext.js     # Controls Buy/Sell modal & StockDetailModal state
│           ├── WatchList.js          # Search/filter/add/remove watchlist, Buy/Sell/Details/Remove, DoughnutChart
│           ├── BuyActionWindow.js    # BUY/SELL order form with live estimate & validation
│           ├── StockDetailModal.js   # Stock details + user position modal
│           ├── Summary.js            # Account cash, invested, total value & P&L overview
│           ├── Holdings.js           # Holdings table, computed totals, quick Buy/Sell, Bar chart
│           ├── Positions.js          # Open positions table with quick Exit (SELL)
│           ├── Orders.js             # Timestamped BUY/SELL order history
│           ├── Funds.js              # Simulated cash summary + Add/Withdraw form
│           ├── Apps.js               # Navigation cards across simulation modules
│           ├── DoughnoutChart.js     # Chart.js Doughnut wrapper
│           └── VerticalGraph.js      # Chart.js Bar graph wrapper
│
└── frontend/
    ├── .env / .env.example           # PORT=3000, REACT_APP_API_URL, REACT_APP_DASHBOARD_URL
    ├── vercel.json                   # SPA rewrite rule for Vercel
    ├── scripts/run-cra.js            # Cross-version CRA launcher for Node 25+ & Node 20 LTS
    ├── public/
    │   ├── index.html                # Loads Bootstrap 5.3 + FontAwesome 4.7 CDNs
    │   └── media/images/             # 26 Zerodha product, partner, and marketing images
    └── src/
        ├── api.js                    # fetch() helper, localStorage token helpers, dashboardHref()
        ├── index.js                  # BrowserRouter + Navbar + 7 routes + Footer
        ├── index.css                 # Custom navbar & support hero styles
        └── landing_page/
            ├── Navbar.js / Footer.js / OpenAccount.js / NotFound.js
            ├── home/ (HomePage, Hero, MarketStrip, Awards, Stats, Pricing, Education)
            ├── signup/Signup.js      # Account registration form
            ├── login/Login.js        # Login form with dashboard redirect
            ├── about/ (AboutPage, Hero, Team)
            ├── products/ (ProductsPage, Hero, LeftSection, RightSection, Universe)
            ├── pricing/ (PricingPage, Hero, Brokerage)
            └── support/ (SupportPage, Hero, CreateTicket)
```

---

## 6. Technologies Used and Why

| Technology | What It Is & Responsibility | Why Used / If Removed / Alternative |
| --- | --- | --- |
| **React 18** | Component-based UI library (`frontend` & `dashboard`) | Fast reusable UI & state updates; removing breaks the entire UI; Alternative: Vue / Angular / Next.js |
| **React Router v6** | Client-side SPA routing (`BrowserRouter`, `Routes`, `Route`) | Enables multi-page navigation without full-page reloads; Alternative: Next.js file routing |
| **Bootstrap 5.3 & MUI** | CSS grid (`frontend`) and Material icons/tooltips (`dashboard`) | Rapid responsive layout & crisp trading icons; Alternative: Tailwind CSS |
| **Chart.js + react-chartjs-2** | Canvas charting (`DoughnutChart`, `VerticalGraph`) | Visualizes watchlist prices & holdings value; Alternative: Recharts / ApexCharts |
| **Axios (`dashboard`) & Fetch (`frontend`)** | HTTP clients | Axios provides clean request/response interceptors for JWT; Alternative: Fetch everywhere |
| **Node.js + Express 4** | Backend runtime & REST API framework | Lightweight, fast JSON APIs & middleware; Alternative: Fastify / NestJS / Django |
| **MongoDB + Mongoose 8** | NoSQL document DB & schema ODM | Flexible JSON-like documents for users, watchlists, holdings & orders; Alternative: PostgreSQL + Prisma |
| **bcryptjs + jsonwebtoken** | Password hashing & stateless JWT auth | Protects passwords with salted hashes and secures API endpoints without server session storage; Alternative: Argon2 + Express Sessions |
| **cors + dotenv** | Cross-origin headers & `.env` loading | Allows ports `3000`/`3001` (or Vercel URLs) to call port `3002`, and keeps secrets out of code |
| **scripts/run-cra.js** | Node 25 compatibility wrapper | Injects `--no-webstorage` on Node `>= 25` so `react-scripts 5` doesn't crash on `global.localStorage`, while staying compatible with Node 20 LTS |

---

## 7. Database Schema and Relationships

All collections live in the MongoDB database configured by `MONGO_URL` (e.g., `zerodha`):

1. **`users` (`UserSchema.js`)**
   - Fields: `name`, `email` (`unique`, `lowercase`), `mobile`, `passwordHash`, `balance` (`default: 1000000`), `watchlist` (`[String]`), `timestamps`.
2. **`stocks` (`StockSchema.js`)**
   - Fields: `symbol` (`unique`), `company`, `price`, `percent`, `isDown`. Seeded with 20 stocks by `seed.js`.
3. **`holdings` (`HoldingsSchema.js`)**
   - Fields: `user` (`ObjectId` ref `User`, indexed), `name` (stock symbol), `qty`, `avg` (weighted average buy price), `price`, `net`, `day`, `isLoss`.
   - **Compound Unique Index:** `{ user: 1, name: 1 }` — ensures one user cannot have two duplicate rows for the same stock symbol.
4. **`positions` (`PositionsSchema.js`)**
   - Fields: `user` (`ObjectId` ref `User`), `product` (`"CNC"`), `name`, `qty`, `avg`, `price`, `net`, `day`, `isLoss`.
   - **Compound Unique Index:** `{ user: 1, name: 1 }`.
5. **`orders` (`OrdersSchema.js`)**
   - Fields: `user` (`ObjectId` ref `User`, indexed), `name`, `qty`, `price`, `mode` (`"BUY"` or `"SELL"`), `status` (`"FILLED"`), `timestamps` (`createdAt`, `updatedAt`).
6. **`tickets` (`TicketSchema.js`)**
   - Fields: `name`, `email`, `topic`, `message`, `timestamps`.

**Relationships:** `User` has a **1-to-Many** relationship with `Holdings`, `Positions`, and `Orders` via the `user: ObjectId` reference field.

---

## 8. Complete API Endpoints Reference

### Public Endpoints
| Method | URL | Purpose | Controller / Service | DB Interaction |
| --- | --- | --- | --- | --- |
| `GET` | `/` | Service info & simulation flag | inline in `index.js` | Checks `mongoose.connection.readyState` |
| `GET` | `/health` | Health check (`200` or `503`) | inline in `index.js` | Checks DB connection state |
| `POST` | `/auth/signup` | Create user with ₹10L virtual cash & JWT | `appController.signup` → `authService.signup` | Checks duplicate email, inserts `User` |
| `POST` | `/auth/login` | Verify password & return JWT | `appController.login` → `authService.login` | Queries `User` by email, compares `bcrypt` |
| `GET` | `/stocks` | Return all 20 sample stocks | `appController.stocks` → `marketService.listStocks` | `StockModel.find().sort({ symbol: 1 })` |
| `GET` | `/stocks/:symbol` | Single simulated stock quote | `appController.stockDetail` → `marketService.getStock` | `StockModel.findOne({ symbol })` |
| `GET` | `/market` | Sample NIFTY 50 & SENSEX data | `appController.market` → `marketService.marketSummary` | In-memory sample summary |
| `POST` | `/support/tickets` | Save support ticket | `appController.createTicket` → `ticketService.createTicket` | `TicketModel.create(...)` |

### Protected Endpoints (`Authorization: Bearer <token>` verified by `requireAuth`)
| Method | URL | Purpose | Controller / Service | DB Interaction |
| --- | --- | --- | --- | --- |
| `GET` | `/auth/me` | Current user profile & balance | `appController.me` → `authService.me` | `UserModel.findById(req.userId)` |
| `GET` | `/watchlist` | User's saved watchlist stocks | `appController.watchlist` → `marketService.watchlist` | Reads `User.watchlist`, queries `StockModel` |
| `POST` | `/watchlist` | Add symbol to watchlist | `appController.addWatchlist` → `marketService.addToWatchlist` | Validates `StockModel`, pushes symbol, saves `User` |
| `DELETE` | `/watchlist/:symbol` | Remove symbol from watchlist | `appController.removeWatchlist` → `marketService.removeFromWatchlist` | Filters `User.watchlist`, saves `User` |
| `GET` | `/allHoldings` | User's holdings + live quotes | `appController.allHoldings` → `tradeService.listHoldings` | Queries `HoldingsModel`, enriches with `StockModel` |
| `GET` | `/allPositions` | Open positions (`qty > 0`) | `appController.allPositions` → `tradeService.listPositions` | Queries `PositionsModel`, enriches with `StockModel` |
| `GET` | `/allOrders` | Order history newest-first | `appController.allOrders` → `tradeService.listOrders` | `OrdersModel.find({ user }).sort({ createdAt: -1 })` |
| `POST` | `/newOrder` | Execute simulated `BUY`/`SELL` | `appController.newOrder` → `tradeService.placeOrder` | Updates `User.balance`, `Holdings`, `Positions`, creates `Order` |
| `GET` | `/portfolio` | Aggregated cash, invested, current & P&L | `appController.portfolio` → `tradeService.portfolio` | Reads `User` & `Holdings` |
| `POST` | `/funds` | Add/withdraw virtual cash | `appController.funds` → `tradeService.transferFunds` | Atomic `$inc` on `User.balance` |

---

## 9. Authentication Workflow (Step by Step)

1. **Signup (`frontend/src/landing_page/signup/Signup.js`):** Validates name, email, 10-digit mobile, and ≥8-char password. Sends `POST /auth/signup`.
2. **Backend (`backend/services/authService.js`):** Hashes password with `bcrypt.hash(password, 10)` (never stores plaintext), populates default watchlist from `StockModel`, creates `User` with `balance: 1000000`, and signs a 7-day JWT `{ id: user._id }` with `process.env.JWT_SECRET`.
3. **Token Handoff (`frontend/src/api.js` → `dashboard/src/components/AuthContext.js`):** `frontend` saves the token in its `localStorage` and navigates to `http://localhost:3001/#token=<JWT>`. `AuthContext` extracts the token from `window.location.hash`, saves it to port 3001's `localStorage`, strips `#token=` from the URL, and calls `GET /auth/me`.
4. **Protected Requests (`dashboard/src/api.js` → `backend/middleware/auth.js`):** Every Axios request attaches `Authorization: Bearer <token>`. `requireAuth` verifies the signature with `jwt.verify()`, attaches `req.userId = payload.id`, or returns `401` if missing/expired.

---

## 10. How Buy / Sell & Order Workflows Work

Look at `backend/services/tradeService.js`:
1. **Request:** User clicks **Buy** or **Sell** in `WatchList.js` (or `Holdings.js` / `StockDetailModal.js`), enters integer `qty`, and `BuyActionWindow.js` sends `POST /newOrder` with `{ name, qty, mode }`.
2. **Server Price Lookup:** `placeOrder` never trusts a client-supplied price—it looks up `StockModel.findOne({ symbol })` and computes `value = roundMoney(stock.price * quantity)`.
3. **Atomic BUY (`buy()`):**
   - Runs `UserModel.findOneAndUpdate({ _id: userId, balance: { $gte: value } }, { $inc: { balance: -value } })`. Using `$gte` inside MongoDB prevents race-condition overdrafts!
   - If the user already holds the stock, recalculates **weighted average cost**:
     `newAvg = (existing.avg * existing.qty + value) / (existing.qty + quantity)`
   - Syncs `PositionsModel` (`upsert: true`) and creates an `OrdersModel` document with `status: "FILLED"`.
   - If any step after debit throws an error, the `catch` block **rolls back** the balance and holdings/positions!
4. **Atomic SELL (`sell()`):**
   - Runs `HoldingsModel.findOneAndUpdate({ user: userId, name: symbol, qty: { $gte: quantity } }, { $inc: { qty: -quantity } })`.
   - If remaining `qty === 0`, deletes the holding and position rows; otherwise updates `PositionsModel`.
   - Creates `OrdersModel` (`mode: "SELL"`) and credits `UserModel.balance` (`$inc: { balance: value }`).
5. **UI Refresh:** `BuyActionWindow.js` calls `await refreshUser()` and `bump()` (from `AuthContext`), incrementing `revision`, which triggers `Summary`, `Holdings`, `Positions`, `Orders`, and `Funds` to re-fetch fresh data automatically.

---

## 11. Complete Execution Flow (Startup to User Action)

1. **`npm start` in `backend/`:** `dotenv` loads `backend/.env`, validates `MONGO_URL` & `JWT_SECRET`, connects Mongoose, seeds 20 stocks if `stocks` collection is empty, and binds Express to `PORT` (3002) with an `EADDRINUSE` error handler.
2. **`npm start` in `dashboard/` & `frontend/`:** `scripts/run-cra.js` checks Node major version (`>= 25` adds `--no-webstorage`), spawns `react-scripts/scripts/start.js`, and serves React bundles on ports `3001` and `3000`.
3. **User Journey:** Browse `http://localhost:3000` → Sign up → Redirected to `http://localhost:3001` → Search/add stocks in Watchlist → Click `Analytics` or `Buy` → Submit order → Verify cash balance, Holdings P&L, Bar chart, Positions, and Orders update → Persist across browser refresh and server restart in MongoDB.

---

## 12. Important Code Files to Study First (Before Viva)
1. [backend/index.js](file:///c:/Users/jayan/Desktop/Zerodha%20Submit/Zerodha/backend/index.js) — Express middleware, CORS, error handling, startup sequence
2. [backend/routes/appRoutes.js](file:///c:/Users/jayan/Desktop/Zerodha%20Submit/Zerodha/backend/routes/appRoutes.js) & [backend/middleware/auth.js](file:///c:/Users/jayan/Desktop/Zerodha%20Submit/Zerodha/backend/middleware/auth.js) — Public vs. JWT-protected routes
3. [backend/services/tradeService.js](file:///c:/Users/jayan/Desktop/Zerodha%20Submit/Zerodha/backend/services/tradeService.js) — Core BUY/SELL, weighted average, rollback, and funds logic
4. [dashboard/src/api.js](file:///c:/Users/jayan/Desktop/Zerodha%20Submit/Zerodha/dashboard/src/api.js) & [dashboard/src/components/AuthContext.js](file:///c:/Users/jayan/Desktop/Zerodha%20Submit/Zerodha/dashboard/src/components/AuthContext.js) — Axios interceptors, `#token=` handoff, `RequireAuth`, `revision` refresh
5. [dashboard/src/components/BuyActionWindow.js](file:///c:/Users/jayan/Desktop/Zerodha%20Submit/Zerodha/dashboard/src/components/BuyActionWindow.js) & [dashboard/src/components/WatchList.js](file:///c:/Users/jayan/Desktop/Zerodha%20Submit/Zerodha/dashboard/src/components/WatchList.js) — Interactive trading UI
6. [frontend/src/landing_page/signup/Signup.js](file:///c:/Users/jayan/Desktop/Zerodha%20Submit/Zerodha/frontend/src/landing_page/signup/Signup.js) & [frontend/src/api.js](file:///c:/Users/jayan/Desktop/Zerodha%20Submit/Zerodha/frontend/src/api.js) — Signup & cross-app token redirect

---

## 13. 45 College Viva & Technical Interview Questions with Answers

### A. Basic Project Questions (1–15)
1. **What is your project about?**
   It is a full-stack Zerodha-inspired educational stock trading simulation built with MongoDB, Express, React, and Node.js. Users can register, get ₹10,00,000 of virtual cash, manage a watchlist, buy/sell simulated stocks, view P&L charts, and manage simulated funds.
2. **Why did you build three separate folders (`frontend`, `dashboard`, `backend`)?**
   Just like real Zerodha separates `zerodha.com` (public site) from `kite.zerodha.com` (trading terminal) and their backend APIs, separating them keeps concerns clean and allows independent deployment on Vercel and Render.
3. **Which ports do the three apps run on locally?**
   `frontend` runs on `3000`, `dashboard` on `3001`, and `backend` on `3002`.
4. **Does this project use real stock market prices or real money?**
   No. Prices for the 20 stocks and 2 indices are fixed sample data stored in MongoDB/backend, and all balances and trades are simulated for learning.
5. **What database did you use and why?**
   MongoDB with Mongoose ODM, because user watchlists (arrays of symbols), orders, holdings, and JSON API payloads map naturally to MongoDB documents.
6. **What happens when a new user signs up?**
   `authService.signup` hashes their password, seeds their watchlist with all 20 stock symbols, sets their virtual balance to ₹10,00,000, saves them in MongoDB, and returns a JWT token.
7. **How does the frontend transfer login state to the dashboard?**
   Because `localhost:3000` and `localhost:3001` have separate `localStorage`, `frontend` redirects to `http://localhost:3001/#token=<JWT>`. `AuthContext.js` reads the token from the URL hash, stores it on port 3001, and cleans the URL.
8. **What happens if someone opens `http://localhost:3001` without logging in?**
   `RequireAuth` in `AuthContext.js` sees `user === null` and redirects them to `/login`.
9. **What charts are used in the dashboard?**
   Chart.js via `react-chartjs-2`: a Doughnut chart in `WatchList.js` showing watchlist prices and a Bar chart in `Holdings.js` comparing Invested Value vs. Current Value.
10. **What is the difference between Holdings and Positions here?**
    Holdings track long-term CNC shares owned across sessions with average buy cost and P&L; Positions show active CNC exposure synced per symbol (`qty > 0`).
11. **What is the Brokerage Calculator on the Pricing page?**
    An interactive React state calculator (`Brokerage.js`) that multiplies price × quantity to show order turnover and clarifies ₹0 simulated delivery brokerage.
12. **How does the Support Portal work?**
    Users can filter help topics by keyword, click a topic to auto-fill it, and submit a ticket (`POST /support/tickets`), which is validated and stored in MongoDB's `tickets` collection.
13. **What happens if a user tries to buy stocks worth more than their cash balance?**
    Both client validation (`BuyActionWindow.js`) and server validation (`tradeService.buy` atomic `$gte` query) block the trade and return a `400 Insufficient simulated balance` error.
14. **What happens if a user tries to sell shares they do not own?**
    Both client and server (`tradeService.sell` checking `qty >= quantity`) reject the order with `400 Not enough quantity to sell`.
15. **What happens when you sell ALL shares of a stock?**
    `tradeService.sell` detects `updated.qty === 0`, deletes the stock from `HoldingsModel` and `PositionsModel`, logs the `SELL` order in `OrdersModel`, and credits the cash to `UserModel`.

### B. Intermediate Technical Questions (16–30)
16. **How is the average buy price calculated when buying more shares of an existing holding?**
    Weighted average: `newAvg = (existing.avg * existing.qty + newOrderValue) / (existing.qty + newQty)`.
17. **Why does the backend ignore any price sent from the frontend during `POST /newOrder`?**
    For security and data integrity—a client could tamper with the price in DevTools (`₹0.01`). `tradeService.placeOrder` always fetches the authoritative quote from `StockModel` on the server.
18. **How does `dashboard/src/api.js` automatically send the JWT on every request?**
    Using an Axios request interceptor (`api.interceptors.request.use`) that reads `localStorage.getItem("zerodha_sim_token")` and sets `config.headers.Authorization = "Bearer " + token`.
19. **What does the Axios response interceptor do on a `401` error?**
    If a protected endpoint returns `401` (expired/invalid token), it clears `localStorage` and redirects the user to `/login`.
20. **How do Summary, Holdings, Positions, and Orders stay synchronized after a trade?**
    `AuthContext` maintains a `revision` counter and `bump()` function. After a successful order or fund transfer, `bump()` increments `revision`, which is in the `useEffect` dependency array of those components, triggering fresh API fetches.
21. **Why did you use `asyncHandler` in `backend/utils/httpError.js`?**
    In Express 4, rejected promises inside `async` route handlers aren't caught automatically. `asyncHandler` wraps controller functions with `.catch(next)` so errors automatically reach Express's global error-handling middleware in `index.js`.
22. **Why is `cors` needed in `backend/index.js`?**
    Browsers enforce the Same-Origin Policy. Because `frontend` (`:3000`), `dashboard` (`:3001`), and `backend` (`:3002`) run on different ports/domains, the backend must send `Access-Control-Allow-Origin` headers for allowed origins (`CORS_ORIGIN`).
23. **Why did `frontend` and `dashboard` crash with `SecurityError: Cannot initialize local storage without a --localstorage-file path` on Node.js 25?**
    Node.js 25 added an experimental `global.localStorage` getter that throws if accessed without `--localstorage-file`. Older `react-scripts 5.0.1` / `html-webpack-plugin` triggers this during compilation. Our `scripts/run-cra.js` detects Node `>= 25` and passes `--no-webstorage` automatically while leaving Node 20 LTS untouched.
24. **Why did `backend` throw `EADDRINUSE: address already in use :::3002` when a second instance started?**
    Only one process can bind a TCP port on the same interface at a time. We added a `server.on("error")` handler in `index.js` to print a friendly error and exit cleanly, plus `SIGINT`/`SIGTERM` handlers to release the port on shutdown.
25. **Why is `bcrypt` used instead of SHA-256 for passwords?**
    `bcrypt` is intentionally slow (configurable cost factor `10`) and includes an automatic random salt per password, protecting against rainbow tables and brute-force GPU cracking.
26. **What is the structure of a JWT and why is `JWT_SECRET` kept in `.env`?**
    A JWT has `Header.Payload.Signature` (Base64URL-encoded JSON + HMAC signature). `JWT_SECRET` signs and verifies tokens; if leaked, anyone could forge valid tokens for any user.
27. **Why do `HoldingsSchema` and `PositionsSchema` have `index({ user: 1, name: 1 }, { unique: true })`?**
    Two reasons: fast per-user symbol lookup (`O(log n)` B-tree index instead of collection scan) and database-level enforcement that a user cannot have duplicate holding rows for the same stock.
28. **Why is `bodyParser.json({ limit: "100kb" })` set in `index.js`?**
    To prevent denial-of-service / memory exhaustion from oversized JSON payloads, and `app.disable("x-powered-by")` hides the Express framework header.
29. **How does `frontend` vs `dashboard` handle SPA routing in production on Vercel?**
    Both include `vercel.json` rewriting `"/(.*)"` to `"/index.html"` so refreshing a deep route like `/holdings` or `/pricing` serves React instead of a 404 from Vercel's static server.
30. **Why are `.env` files listed in `.gitignore` while `.env.example` is committed?**
    `.env` holds sensitive credentials (`MONGO_URL`, `JWT_SECRET`) that must never be pushed to GitHub. `.env.example` documents the required variable names without secret values for teammates/evaluators.

### C. Advanced Architecture, Security & Improvements (31–45)
31. **Explain the layered backend architecture (`routes → controllers → services → models`).**
    Routes map URLs and attach middleware; controllers parse HTTP inputs and send JSON responses; services contain pure business logic and DB operations; models define MongoDB structure. This makes business logic testable and reusable without HTTP coupling.
32. **How does `tradeService.js` prevent race conditions if a user double-clicks Buy or Sell rapidly?**
    `buy` uses an atomic conditional update `findOneAndUpdate({ _id, balance: { $gte: value } }, { $inc: { balance: -value } })`, and `sell` uses `findOneAndUpdate({ user, name, qty: { $gte: quantity } }, { $inc: { qty: -quantity } })`. MongoDB executes single-document updates atomically, so two concurrent requests cannot both pass the check.
33. **How does `tradeService.js` handle partial failures without MongoDB multi-document transactions?**
    It uses compensating rollback blocks (`try/catch`): if creating/updating a holding or order fails after debiting cash (or after decrementing shares), the `catch` block restores the user's balance and prior holding snapshot. In production replica sets, MongoDB `ClientSession` transactions would make this even stronger.
34. **Why is passing the JWT in the URL hash (`#token=`) safer than a query string (`?token=`)?**
    URL fragments (`#...`) are never sent to servers in HTTP requests or logged in server access logs, and `AuthContext.js` immediately removes it from browser history via `window.history.replaceState`. Even safer in production would be sharing an `HttpOnly`, `Secure`, `SameSite` cookie on a single parent domain.
35. **What is a security trade-off of storing JWTs in `localStorage`?**
    `localStorage` is readable by JavaScript, so if an XSS vulnerability existed, a script could read the token. React escapes JSX by default, which mitigates XSS, and moving to `HttpOnly` cookies would protect against token theft completely.
36. **How would you upgrade this app to show live fluctuating stock prices?**
    Add a WebSocket / Socket.IO server in `backend` (or subscribe to an external market data provider API) pushing price ticks every few seconds, and update `WatchList` and `Holdings` state on incoming socket events instead of a one-time `GET /stocks`.
37. **How would you implement Limit Orders (instead of instant Market Orders)?**
    Save `OrdersModel` with `status: "PENDING"` and `limitPrice` without immediately filling; run a background matching worker (or price-tick listener) that fills the order once the market price crosses `limitPrice`, reserving cash/shares until filled or cancelled.
38. **Why does `GET /allHoldings` call `enrichRows()` on `HoldingsModel`?**
    Even though holdings store `price` at order time, `enrichRows()` joins current prices from `StockModel` in a single `$in` batch query (avoiding the N+1 query problem) and computes fresh `net` change percentages.
39. **How is the N+1 query problem avoided in `enrichRows()`?**
    Instead of calling `StockModel.findOne` inside a loop for each holding (`N` queries), it collects all symbols (`rows.map(r => r.name)`), performs **one** `StockModel.find({ symbol: { $in: symbols } })`, and stores results in a `Map` for `O(1)` lookup.
40. **What happens if `JWT_SECRET` or `MONGO_URL` is missing at startup?**
    `startServer()` in `backend/index.js` checks both immediately and exits with code `1` (fail-fast) rather than running in a broken/insecure state.
41. **Why is `express.json` / `bodyParser.json` called before route mounting in `index.js`?**
    Express middleware executes in registration order. Body parsing must run before `appController` accesses `req.body`, while the 404 handler and 4-argument error middleware (`(err, req, res, next)`) must be mounted **last**.
42. **Why does `requireAuth` return `401` instead of `403`?**
    `401 Unauthorized` means authentication is missing or invalid (unauthenticated); `403 Forbidden` means the user is authenticated but lacks permission for a resource.
43. **How can this backend scale horizontally behind a load balancer?**
    Because authentication uses stateless JWTs (no server-side in-memory session store) and all state lives in MongoDB, multiple Node instances can sit behind Nginx/Render load balancers without sticky sessions.
44. **What bottlenecks exist currently for high traffic?**
    Fixed in-memory market quotes are fast, but high-frequency `Stocks` reads could be cached in Redis, `cors` could be paired with `helmet` security headers and `express-rate-limit` on `/auth/*`, and `passport*` unused packages were removed to reduce attack surface.
45. **How would you deploy this full-stack system to production?**
    Host MongoDB on **MongoDB Atlas**, deploy `backend` on **Render** (`render.yaml`, setting `MONGO_URL`, `JWT_SECRET`, and `CORS_ORIGIN`), and deploy `frontend` and `dashboard` as two **Vercel** projects (`vercel.json` for SPA routing, setting `REACT_APP_API_URL` to the Render URL).

---

## 14. Final QA Status, Verified Fixes & Limitations

### Current Project Status
**Demo-Ready (Local Full-Stack Simulation).** Backend (`:3002`), Dashboard (`:3001`), and Frontend (`:3000`) all compile cleanly with 0 errors and 0 warnings, connect to MongoDB (`zerodha`), and pass end-to-end API, authentication, watchlist, trading, funds, and support ticket verification.

### Bugs Discovered & Fixes Applied
1. **Node.js `v25.2.0` + CRA `SecurityError` (`localStorage`):** Added cross-version `scripts/run-cra.js` in `frontend/` and `dashboard/` so `npm start` and `npm run build` automatically inject `--no-webstorage` on Node 25+ while remaining compatible with Node 20 LTS.
2. **Backend `EADDRINUSE` Crash & Shutdown:** Added `server.on("error")` handling for `EADDRINUSE` plus `SIGINT`/`SIGTERM` graceful shutdown in `backend/index.js`.
3. **Dashboard ↔ Backend Auth & Trading Mismatch:** Wired `AuthProvider`, `RequireAuth`, `/login`, JWT `api` interceptors, `BUY`/`SELL` in `BuyActionWindow.js`, `StockDetailModal.js`, live `WatchList.js` search/add/remove + mobile tap support, live `Summary.js`, `Holdings.js`, `Positions.js`, `Orders.js`, `Funds.js`, `TopBar.js`, and `Menu.js` profile/logout.
4. **Malformed Non-JSON Request Guard:** Added default empty-object body guard in `backend/index.js` so non-JSON POST payloads return `400` instead of `500`.
5. **Root-Relative Logo Paths & Accessibility:** Updated `/logo.png` and `/media/images/logo.svg` root-relative paths (`Navbar.js`, `Footer.js`, `Menu.js`, `Login.js`) and added `alt` attributes + responsive Bootstrap columns across `frontend` components.
6. **Unused Dependencies Removed:** Uninstalled unused `passport`, `passport-local`, and `passport-local-mongoose` from `backend/package.json`.

### Features Actually Tested (Verified)
- `GET /health` (`dbConnected: true`), CORS headers for ports `3000` and `3001`, HTTP `200` on `frontend` (`:3000`) and `dashboard` (`:3001`), and all 26 image assets (`25` frontend images + dashboard `logo.png`).
- Signup validation (`400`), duplicate email rejection (`409`), login (`200`), bad password rejection (`401`), unauthenticated/invalid JWT rejection (`401`), and `GET /auth/me`.
- Watchlist `GET`, `DELETE`, `POST`, duplicate add idempotency, invalid symbol rejection (`400`), and persistence.
- Trading `BUY`, weighted average accumulation, `SELL` partial & full exit (removing holding & position), insufficient-cash rejection (`400`), oversell rejection (`400`), invalid qty/symbol/mode (`400`), and `Orders` history.
- Funds `ADD` / `WITHDRAW`, invalid amount rejection (`400`), overdraft rejection (`400`), `/portfolio`, `/market`, `/stocks`, `/stocks/:symbol`, and `/support/tickets`.
- Production builds for `frontend` and `dashboard` (`0` errors, `0` warnings).

### Features Remaining Simulated or Not Implemented
- **Simulated:** 20 sample stock quotes (`backend/data/stocks.js`), 2 sample indices (`NIFTY 50`, `SENSEX`), ₹10,00,000 starting virtual cash, instant `FILLED` market execution, and simulated funds add/withdraw.
- **Not Implemented:** Live NSE/BSE WebSocket feeds, limit/stop-loss orders, real payment/UPI, email OTP verification, and automated Jest/Supertest UI tests.

### Required Environment Variables (Names Only)
- `backend/.env`: `PORT`, `MONGO_URL`, `JWT_SECRET`, `CORS_ORIGIN`
- `dashboard/.env`: `PORT`, `REACT_APP_API_URL`, `REACT_APP_FRONTEND_URL`
- `frontend/.env`: `PORT`, `REACT_APP_API_URL`, `REACT_APP_DASHBOARD_URL`

### How to Start All Three Applications
```bash
# Seed stocks (first run)
npm --prefix backend run seed

# Terminal 1 - Backend (Port 3002)
npm --prefix backend start

# Terminal 2 - Dashboard (Port 3001)
npm --prefix dashboard start

# Terminal 3 - Frontend (Port 3000)
npm --prefix frontend start
```

### Remaining Limitations
- Live browser DOM/click automation via Chrome DevTools MCP was **blocked** in this environment because Chrome remote debugging (`DevToolsActivePort`) was not enabled on the host browser profile; interactive browser clicks should be verified manually in Chrome at `http://localhost:3000` and `http://localhost:3001`.
- Tokens are stored in `localStorage` per port (`3000` and `3001`) and handed off via URL hash (`#token=`), which is appropriate for a student demo; production deployments on a single domain should consider `HttpOnly` cookies and rate limiting on `/auth/*`.

