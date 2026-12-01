# Zerodha Trading Simulation Platform — Complete Project Explanation, Presentation & Viva Guide

> **Document Purpose:** Yeh guide specifically tumhare actual repository (`C:\Users\jayan\Desktop\Zerodha Submit\Zerodha`) par based hai. Ismein koi line-by-line code ratta nahi hai—har important file, module, API, MongoDB schema, aur workflow ko simple **Hinglish** aur technical accuracy ke saath samjhaya gaya hai taaki tum college teacher ke saamne bina kisi confusion ke project present aur defend kar sako.
>
> **Important Simulation Disclaimer:** Yeh ek educational MERN stack trading simulator hai. Ismein dikhne wale 20 stock quotes, 2 market indices (`NIFTY 50`, `SENSEX`), ₹10,00,000 virtual cash, aur BUY/SELL orders **simulated** hain. Koi real NSE/BSE exchange order ya real UPI/bank money transfer nahi hota.

---

## Table of Contents
1. [PART 1: Project Introduction and Overview](#part-1-project-introduction-and-overview)
2. [PART 2: Complete Technology Stack](#part-2-complete-technology-stack)
3. [PART 3: Complete Project Architecture](#part-3-complete-project-architecture)
4. [PART 4: Complete Folder Structure and File-by-File Responsibilities](#part-4-complete-folder-structure-and-file-by-file-responsibilities)
5. [PART 5: Frontend Working](#part-5-frontend-working)
6. [PART 6: Dashboard Working](#part-6-dashboard-working)
7. [PART 7: Backend Working](#part-7-backend-working)
8. [PART 8: MongoDB Database – Complete Explanation](#part-8-mongodb-database--complete-explanation)
9. [PART 9: Authentication and JWT](#part-9-authentication-and-jwt)
10. [PART 10: Complete Buy and Sell Trading Logic](#part-10-complete-buy-and-sell-trading-logic)
11. [PART 11: Complete API Documentation](#part-11-complete-api-documentation)
12. [PART 12: How to Run the Complete Project](#part-12-how-to-run-the-complete-project)
13. [PART 13: Project Development Journey](#part-13-project-development-journey)
14. [PART 14: Testing and Quality Assurance](#part-14-testing-and-quality-assurance)
15. [PART 15: Limitations and Future Scope](#part-15-limitations-and-future-scope)
16. [PART 16: Ready-to-Speak College Presentation](#part-16-ready-to-speak-college-presentation)
17. [PART 17: 60+ College Viva Questions and Answers](#part-17-60-college-viva-questions-and-answers)
18. [PART 18: Final Quick Revision Sheet](#part-18-final-quick-revision-sheet)

---

## PART 1: Project Introduction and Overview

### 1.1 Zerodha Kya Hai aur Online Stock Trading Kya Hoti Hai?
- **Zerodha:** India ka sabse popular discount stock broker hai, jo retail investors ko web aur mobile apps (**Kite**) ke through stocks, mutual funds, aur derivatives online kharidne-bechne ki facility deta hai.
- **Online Stock Trading:** Pehle shares kharidne ke liye physical broker ko call karna padta tha aur paper certificates hote the. Online trading platforms ne is process ko digital bana diya—user ghar baithe live prices dekh sakta hai, order place kar sakta hai, aur apna portfolio track kar sakta hai.
- **Problem Solved:** Traditional brokers high commission lete the aur beginners ke liye transparent charges ya clean interface nahi tha. Online discount broking platform low/zero delivery brokerage, transparent pricing calculator, aur ek unified portfolio dashboard provide karta hai.

### 1.2 Humara Zerodha Clone Kya Hai aur Kyun Banaya Gaya?
- **Kya Hai:** Yeh ek **Full-Stack MERN Stock Trading Simulation Platform** hai jo real Zerodha ecosystem ki tarah **3 independent applications** mein divide hai:
  1. **Public Landing & Onboarding Website (`frontend/` — Port 3000)**
  2. **Kite-Inspired Trading Dashboard (`dashboard/` — Port 3001)**
  3. **Backend REST API & Database Engine (`backend/` — Port 3002)**
- **Kyun Banaya Gaya:** Ek 3rd-year B.Tech CSE student ke liye real-world multi-app full-stack engineering seekhne aur demonstrate karne ke liye—jahan user registration, JWT security, atomic database transactions, financial calculations (weighted average cost, P&L), data visualization, aur frontend-backend separation sab ek saath kaam karein, **bina kisi real financial risk ke**.
- **Intended Users:** Engineering students, beginner stock-market learners, aur faculty evaluators jo risk-free virtual money (₹10,00,000) ke saath trading lifecycle samajhna chahte hain.
- **Yeh Full-Stack Project Kyun Hai?** Kyunki ismein **Presentation Layer** (two React SPAs with routing, forms, charts), **Application/API Layer** (Node.js + Express REST APIs, JWT auth, business validation), aur **Persistence Layer** (MongoDB + Mongoose schemas/indexes) teeno end-to-end connected hain.

### 1.3 Academic Summary (Report / Synopsis Format)
- **Professional Project Title:** *Full-Stack Stock Trading Simulation & Portfolio Management Platform (Zerodha Clone)*
- **Project Abstract:** A decoupled MERN-stack web application replicating the core customer onboarding portal and Kite trading dashboard of Zerodha. It provides JWT-authenticated virtual trading accounts initialized with ₹10,00,000 simulated cash, real-time MongoDB-backed watchlist management, validated BUY/SELL market order execution, automated holdings and positions synchronization, interactive Chart.js portfolio analytics, simulated fund transfers, and persistent support ticket tracking.
- **Problem Statement:** Students and first-time investors lack a safe, transparent, end-to-end simulation environment to understand both stock portfolio mechanics and the underlying full-stack software engineering (secure auth, atomic balance updates, and multi-app integration) without risking real capital.
- **Project Objectives:**
  1. Public brokerage website aur authenticated trading terminal ko real Zerodha architecture ke pattern par separate aur integrate karna.
  2. Secure signup/login implement karna (`bcryptjs` + JWT) aur cross-origin token handoff enable karna.
  3. Simulated BUY/SELL trading engine banana jisme server-side price lookup, cash sufficiency, aur holding quantity checks hon.
  4. Portfolio P&L, charts, order history, watchlist, funds, aur support tickets ko MongoDB mein persist karna.
- **Project Scope:** Educational stock trading simulation supporting 20 seeded NSE-style equity symbols, single-user portfolio tracking, simulated cash transfers, and local/cloud deployment readiness (`render.yaml`, `vercel.json`).
- **Main Features:** Public multi-page site, sample market strip, interactive brokerage calculator, support ticket portal, JWT auth, cross-app dashboard handoff, customizable watchlist (search/add/remove), stock detail analytics modal, BUY/SELL order modal, dynamic Holdings/Positions/Orders/Summary views, Chart.js visualizations, and simulated Funds manager.
- **Advantages:** Zero financial risk, real backend validation (cannot oversell or overdraft), atomic balance updates with rollback protection, responsive desktop/mobile UI, clean layered backend code.
- **Limitations:** Fixed sample quotes (live NSE/BSE feed nahi hai), instant simulated market fills (limit/stop-loss matching engine nahi hai), no real UPI/KYC, aur Chrome remote debugging unavailable hone ki wajah se automated browser click QA blocked raha.
- **Future Scope:** Live market data via WebSockets/Socket.IO, Limit & Stop-Loss orders, Redis caching, rate limiting (`express-rate-limit`), HttpOnly cookie auth, aur Jest/Playwright automated test suite.

### 1.4 Actual Zerodha vs. Humara Educational Clone
| Feature / Aspect | Real Zerodha (`zerodha.com` + Kite) | Humara Educational Clone |
| --- | --- | --- |
| **Market Prices** | Live NSE/BSE tick-by-tick data via WebSockets | Fixed sample quotes for 20 stocks (`backend/data/stocks.js`) |
| **Money & Payments** | Real INR via UPI / NetBanking / IMPS | Virtual ₹10,00,000 starting cash (`STARTING_BALANCE`) |
| **Order Execution** | Sent to NSE/BSE exchange order-matching engine | Simulated instant `FILLED` execution inside MongoDB (`tradeService.js`) |
| **KYC / Auth** | PAN, Aadhaar eSign, 2FA TOTP | Name, email, 10-digit mobile, `bcryptjs` password + 7-day JWT |
| **Brokerage Charges** | Statutory STT, GST, SEBI charges, ₹20 intraday/F&O | Educational calculator + ₹0 simulated delivery charge |

### 1.5 Implemented vs. Simulated vs. Not Implemented Table
| Feature | Implementation Status | Explanation |
| --- | --- | --- |
| User Signup & Login + JWT Auth | **Actually implemented** | `bcryptjs` hash + `jsonwebtoken` (`authService.js`, `middleware/auth.js`) |
| Cross-app Token Handoff (`#token=`) | **Actually implemented** | `frontend` (`:3000`) → `dashboard` (`:3001`) via `dashboardHref()` & `AuthContext.js` |
| Protected Routes & 401 Redirects | **Actually implemented** | `protectedRouter` on backend + `RequireAuth` & Axios interceptor on dashboard |
| Watchlist Search, Add & Remove | **Actually implemented** | MongoDB `User.watchlist` array updated via `/watchlist` APIs |
| BUY / SELL Validation & Order Persistence | **Actually implemented** | Atomic cash/share checks, weighted avg cost, rollback, `OrdersModel` |
| Holdings, Positions, Portfolio P&L & Charts | **Actually implemented** | Computed dynamically from MongoDB (`tradeService.js`) + Chart.js |
| Brokerage Order-Value Calculator | **Actually implemented** | Interactive client-side calculator in `pricing/Brokerage.js` |
| Support Ticket Submission | **Actually implemented** | Validated and stored in MongoDB `tickets` collection (`TicketModel`) |
| Stock Prices & NIFTY/SENSEX Indices | **Simulated** | Fixed sample data (`backend/data/stocks.js`, `marketService.js`) |
| ₹10,00,000 Cash & Funds Add/Withdraw | **Simulated** | Virtual `User.balance` updated in MongoDB (`POST /funds`); no real bank transfer |
| Live NSE/BSE Feed / WebSockets | **Not implemented** | Future scope; quotes do not tick in real time |
| Limit / Stop-Loss / Intraday Square-off | **Not implemented** | Only instant simulated CNC market `BUY`/`SELL` orders exist |
| Real UPI / KYC / Email OTP / Rate Limiting | **Not implemented** | Not required for local educational demo |

---

## PART 2: Complete Technology Stack

Neeche diye gaye saare technologies aur packages **actual `package.json` files aur source code inspect karke verify kiye gaye hain** (`passport*` packages unused the aur Phase 4 mein remove kiye ja chuke hain, isliye wo ab backend `package.json` mein nahi hain):

| Technology / Library | Category | Exact File / Where Used | Responsibility & Why Used | If Removed? | Alternative |
| --- | --- | --- | --- | --- | --- |
| **HTML5** | Markup | `frontend/public/index.html`, `dashboard/public/index.html` | Root `<div id="root">` mount point aur CDN stylesheets load karna | React app browser mein mount nahi hogi | Pug / EJS (SSR) |
| **CSS3** | Styling | `frontend/src/index.css`, `dashboard/src/index.css`, `BuyActionWindow.css` | Custom colors, tables, modals, responsive media queries | Layout aur modals unstyled ho jayenge | SCSS / CSS Modules |
| **JavaScript (ES6+)** | Language | Entire `frontend/`, `dashboard/`, `backend/` | Unified language across client, server, and DB logic | Poora MERN stack nahi chalega | TypeScript |
| **React (`18.2.0`)** | Frontend & Dashboard UI | `frontend/src/*`, `dashboard/src/*` | Reusable component-based UI, hooks (`useState`, `useEffect`, `useContext`) | UI render nahi hoga | Vue / Angular / Svelte |
| **React Router (`react-router-dom` `^6.22.2` / `^6.30.6`)** | SPA Routing | `frontend/src/index.js`, `dashboard/src/index.js`, `Dashboard.js` | Client-side navigation (`/signup`, `/holdings`, `/orders`, etc.) without page reload | Multi-page navigation aur route guards (`RequireAuth`) toot jayenge | TanStack Router / Next.js |
| **Bootstrap (`5.3.3` CDN) & FontAwesome (`4.7.0` CDN)** | Frontend Styling & Icons | `frontend/public/index.html`, `frontend/src/landing_page/*` | Responsive grid (`container`, `row`, `col-md-*`), navbar, forms, arrow icons | Landing website ka grid aur mobile collapse toot jayega | Tailwind CSS / Bulma |
| **Material UI (`@mui/material` & `@mui/icons-material` `^5.15.11`)** | Dashboard UI Icons/Tooltips | `dashboard/src/components/WatchList.js` | Crisp `Tooltip`, `Grow`, `AddOutlined`, `DeleteOutline`, `BarChartOutlined`, arrows | Watchlist hover tooltips aur action icons break ho jayenge | Lucide React / React Icons |
| **Chart.js (`^4.4.2`) + `react-chartjs-2` (`^5.2.0`)** | Data Visualization | `DoughnoutChart.js`, `VerticalGraph.js`, `WatchList.js`, `Holdings.js` | Watchlist Doughnut chart aur Holdings Invested vs. Current Bar chart | Dashboard charts render nahi honge | Recharts / ApexCharts |
| **Axios (`^1.6.7`)** | Dashboard HTTP Client | `dashboard/src/api.js`, `dashboard/src/components/*` | Request interceptor (auto `Bearer` token) & response interceptor (401 redirect) | Har component mein manually `fetch` + headers + 401 logic likhna padega | Native `fetch` wrapper |
| **Fetch API** | Frontend HTTP Client | `frontend/src/api.js` | Lightweight built-in browser HTTP requests for landing, auth, and tickets | Frontend backend se API calls nahi kar payega | Axios |
| **Node.js (`v25.2.0` local / `20` Render)** | Backend Runtime | `backend/`, `frontend/scripts/run-cra.js`, `dashboard/scripts/run-cra.js` | Server-side JS execution + CRA launcher scripts | Backend aur npm build/start scripts nahi chalenge | Deno / Bun |
| **Express.js (`^4.18.3`)** | Backend Web Framework | `backend/index.js`, `backend/routes/appRoutes.js`, `controllers/` | REST routing, JSON parsing, middleware pipeline, error handling | Raw Node `http` module mein manually routing likhni padegi | Fastify / NestJS |
| **MongoDB + Mongoose (`^8.2.1`)** | Database & ODM | `backend/index.js`, `backend/schemas/*`, `backend/model/*`, `services/*` | Document persistence, schema validation, unique compound indexes, atomic `$inc`/`$gte` | Data restart ke baad persist nahi hoga; queries raw driver se likhni padengi | PostgreSQL + Prisma |
| **JSON Web Token (`jsonwebtoken` `^9.0.3`)** | Auth Tokens | `backend/services/authService.js`, `backend/middleware/auth.js` | Stateless 7-day signed tokens issue aur verify karna | Protected routes user ko identify nahi kar payenge | Express Session + Redis |
| **bcryptjs (`^2.4.3`)** | Password Security | `backend/services/authService.js` | Passwords ko 10 salt rounds ke saath hash aur compare karna | Plaintext passwords store honge (major security flaw) | Argon2 / bcrypt |
| **cors (`^2.8.5`), dotenv (`^16.4.5`), body-parser (`^1.20.2`)** | Express Utilities | `backend/index.js`, `backend/seed.js` | Cross-origin requests allow karna (`3000`/`3001` → `3002`), `.env` load, JSON body parse | Browser CORS error dega; `.env` variables undefined rahenge | Built-in `express.json()` |
| **Create React App (`react-scripts 5.0.1`) + `run-cra.js` + `nodemon` (`^3.1.0`)** | Dev & Build Tooling | `package.json`, `scripts/run-cra.js` | Webpack bundling, dev hot-reload, Node 25 `--no-webstorage` compatibility | `npm start` aur `npm run build` Node 25 par crash ho jayenge | Vite |

### Yeh Sab Milkar Full-Stack Application Kaise Banate Hain?
Browser mein user **React + Bootstrap/MUI** UI se interact karta hai → **Fetch/Axios** JSON HTTP request bhejta hai → **Express.js** CORS aur **JWT middleware** se request verify karta hai → **Services** business logic execute karke **Mongoose** ke through **MongoDB** ko update karti hain → Result JSON response bankar React state (`useState`/`AuthContext`) update karta hai, jisse UI aur **Chart.js** graphs turant refresh ho jaate hain.

---

## PART 3: Complete Project Architecture

### 3.1 Teen Separate Applications Kyun Hain?
1. **Frontend (`http://localhost:3000`):** Public marketing, educational info, sample market strip, support desk, aur Signup/Login pages serve karta hai. Isse unauthenticated visitors ko lightweight website milti hai.
2. **Dashboard (`http://localhost:3001`):** Heavy trading UI (MUI, Chart.js, Watchlist, Order Modal, Holdings/Positions) serve karta hai, jo sirf authenticated users (`RequireAuth`) ke liye hai. Real Zerodha bhi `zerodha.com` aur `kite.zerodha.com` alag rakhta hai!
3. **Backend (`http://localhost:3002`):** Single source of truth! Security (JWT verification, `bcrypt` hashing), data validation (balance/quantity check), aur MongoDB connection sirf server par rehte hain—kyunki browser code koi bhi user DevTools mein inspect/modify kar sakta hai.

### 3.2 Complete Architecture Diagram (Mermaid)

```mermaid
flowchart TB
    subgraph Client["User Browser"]
        FE["Frontend App (React SPA)\nhttp://localhost:3000"]
        DBUI["Dashboard App (React SPA)\nhttp://localhost:3001"]
    end

    FE -->|"Redirect on Signup/Login\n/#token=JWT"| DBUI
    FE -->|"fetch() HTTP + JSON\nPublic & Auth APIs"| API
    DBUI -->|"axios + Bearer JWT\nProtected Trading APIs"| API

    subgraph Server["Backend Server (Node.js + Express) — http://localhost:3002"]
        API["index.js\nCORS + bodyParser + Error Handler"]
        Routes["routes/appRoutes.js\npublicRouter | protectedRouter"]
        AuthMW["middleware/auth.js\nrequireAuth (jwt.verify)"]
        Ctrl["controllers/appController.js\nasyncHandler"]
        Services["services/\nauthService | marketService | tradeService | ticketService"]
        Models["model/ & schemas/\nUser | Stock | Holding | Position | Order | Ticket"]

        API --> Routes
        Routes -->|"Public"| Ctrl
        Routes -->|"Protected"| AuthMW --> Ctrl
        Ctrl --> Services --> Models
    end

    Models <-->|"Mongoose ODM\nMONGO_URL"| Mongo[("MongoDB\nDatabase: zerodha")]
```

### 3.3 Practical End-to-End Request-Response Flow (`BUY` Order Example)

```mermaid
sequenceDiagram
    actor U as User
    participant WL as WatchList.js
    participant BW as BuyActionWindow.js
    participant AX as dashboard/src/api.js
    participant RT as appRoutes.js + auth.js
    participant CT as appController.js
    participant TS as tradeService.js
    participant DB as MongoDB

    U->>WL: Hover/Tap INFY -> Click "Buy"
    WL->>BW: GeneralContext.openBuyWindow("INFY", "BUY")
    BW->>AX: GET /stocks/INFY & GET /allHoldings
    U->>BW: Enter Qty = 2 -> Submit
    BW->>AX: api.post("/newOrder", { name: "INFY", qty: 2, mode: "BUY" })
    AX->>RT: POST /newOrder + Header Authorization: Bearer <JWT>
    RT->>RT: requireAuth verifies JWT -> sets req.userId
    RT->>CT: controller.newOrder(req, res)
    CT->>TS: tradeService.placeOrder(req.userId, req.body)
    TS->>DB: Find INFY price (1555.45) -> Atomic debit ₹3110.90 if balance >= value
    TS->>DB: Upsert Holding + Position, Create Order (FILLED)
    DB-->>TS: Updated records
    TS-->>CT: { message, simulated: true, order, balance }
    CT-->>AX: HTTP 201 JSON
    AX-->>BW: Promise resolves
    BW->>BW: refreshUser() + bump() -> closeBuyWindow()
    BW-->>U: Summary, Holdings, Positions, Orders & Balance update live!
```

**Har Stage Ki Responsibility:**
1. **React Component (`WatchList.js` / `BuyActionWindow.js`):** User click aur qty capture karta hai, client-side quick check karta hai, aur `api.post` call karta hai.
2. **Axios Interceptor (`dashboard/src/api.js`):** Automatically `localStorage` se JWT uthakar `Authorization: Bearer ...` header lagata hai.
3. **Express Routing + Middleware (`appRoutes.js`, `auth.js`):** Route match karta hai aur `requireAuth` check karta hai ki token valid hai ya nahi.
4. **Controller (`appController.js`):** HTTP request (`req.userId`, `req.body`) service ko deta hai aur `201` JSON return karta hai.
5. **Service (`tradeService.js`):** Asli brain—server price nikalta hai, balance check + atomic update karta hai, holdings/positions/orders update karta hai (with rollback on error).
6. **Model & MongoDB:** Permanent disk storage ensure karta hai.
7. **Dashboard Re-render:** `bump()` `revision` state badhata hai jisse sabhi tabs naya data fetch kar lete hain.

---

## PART 4: Complete Folder Structure and File-by-File Responsibilities

### Root Directory (`Zerodha/`)
- `.gitignore` — `node_modules/`, `.env`, `*/.env`, `build/` ko Git se exclude karta hai (`.env.example` ko allow rakhta hai) taaki credentials GitHub par leak na hon.
- `render.yaml` — Render cloud par `backend` deploy karne ka Blueprint config (`rootDir: backend`, `healthCheckPath: /health`).
- `README.md` — Project overview, API summary, aur quick setup commands.
- `LEARNING_GUIDE.md` — Technical notes aur QA checklist.
- `ZERODHA_COMPLETE_PROJECT_EXPLANATION.md` — Yeh master presentation aur viva guide.

---

### A. Frontend Files (`Zerodha/frontend/`)

```text
frontend/
├── .env / .env.example        # PORT=3000, REACT_APP_API_URL, REACT_APP_DASHBOARD_URL
├── package.json               # Dependencies (React 18, react-router-dom) & run-cra scripts
├── vercel.json                # SPA rewrite rule for Vercel deployment
├── scripts/run-cra.js         # Node 25+ --no-webstorage compatibility launcher
├── public/
│   ├── index.html             # Loads Bootstrap 5.3 CSS/JS & FontAwesome 4.7 CDNs
│   └── media/images/          # 25 static SVG/PNG/JPG assets
└── src/
    ├── api.js                 # fetch() wrapper, token localStorage helpers, dashboardHref()
    ├── index.js               # BrowserRouter + Navbar + 7 routes + Footer
    ├── index.css              # Global & support-hero responsive styles
    └── landing_page/
        ├── Navbar.js / Footer.js / OpenAccount.js / NotFound.js
        ├── home/ (HomePage.js, Hero.js, MarketStrip.js, Awards.js, Stats.js, Pricing.js, Education.js)
        ├── signup/Signup.js
        ├── login/Login.js
        ├── about/ (AboutPage.js, Hero.js, Team.js)
        ├── products/ (ProductsPage.js, Hero.js, LeftSection.js, RightSection.js, Universe.js)
        ├── pricing/ (PricingPage.js, Hero.js, Brokerage.js)
        └── support/ (SupportPage.js, Hero.js, CreateTicket.js)
```

- **`frontend/src/index.js`** — *Entry Point & Routing:* React app ko `root` div mein mount karta hai aur `BrowserRouter` ke andar `<Navbar />`, 7 routes (`/`, `/signup`, `/login`, `/about`, `/product`, `/pricing`, `/support`, `*`), aur `<Footer />` render karta hai.
- **`frontend/src/api.js`** — *API & Cross-App Handoff:* `fetch()` wrapper (`api(path, { method, body })`) jo JSON headers aur `Authorization` token bhejta hai, plus `saveToken`, `getToken`, `clearToken`, aur `dashboardHref()` jo port `3001/#token=<JWT>` URL banata hai. Used by `Navbar`, `Footer`, `Signup`, `Login`, `MarketStrip`, `CreateTicket`, `Stats`, `ProductsPage`.
- **`frontend/src/landing_page/Navbar.js`** — *Navigation & Auth State:* Top responsive Bootstrap navbar jo route change par token check karke `Login` ya `Dashboard` + `Log out` dikhata hai.
- **`frontend/src/landing_page/Footer.js`** — *Footer & Disclaimers:* Company/Support/Account links, simulation notice, aur educational regulatory text render karta hai.
- **`frontend/src/landing_page/home/HomePage.js` & `Hero.js` & `MarketStrip.js`** — *Landing Home:* `HomePage` 7 sections compose karta hai; `Hero` primary headline + `Signup Now` CTA dikhata hai; `MarketStrip` backend se live `/market` aur `/stocks` fetch karke 20 sample stocks table render karta hai.
- **`frontend/src/landing_page/home/Awards.js`, `Stats.js`, `Pricing.js`, `Education.js`, `OpenAccount.js`** — *Marketing Sections:* Zerodha ke awards, ecosystem trust pillars, `₹0 / ₹20` pricing preview, Varsity/TradingQ&A links, aur account opening CTA render karte hain.
- **`frontend/src/landing_page/signup/Signup.js` & `login/Login.js`** — *Onboarding & Auth:* Client validation ke saath `/auth/signup` ya `/auth/login` call karte hain, JWT save karke user ko dashboard (`:3001/#token=...`) par bhej dete hain.
- **`frontend/src/landing_page/pricing/PricingPage.js`, `Hero.js`, `Brokerage.js`** — *Pricing & Calculator:* Flat-fee slabs aur interactive **Brokerage Calculator** (`price * qty` order value & ₹0 simulated delivery charge).
- **`frontend/src/landing_page/about/AboutPage.js`, `Hero.js`, `Team.js`** — *About Us:* Zerodha story aur founder section (`Nithin Kamath`).
- **`frontend/src/landing_page/products/ProductsPage.js`, `Hero.js`, `LeftSection.js`, `RightSection.js`, `Universe.js`** — *Reusable Showcase:* `LeftSection` aur `RightSection` props (`imageURL`, `productName`, `productDesription`, `tryDemo`, `learnMore`) ke zariye Kite, Console, Coin, Kite Connect, Varsity dikhate hain; `Universe` 6 partner logos render karta hai.
- **`frontend/src/landing_page/support/SupportPage.js`, `Hero.js`, `CreateTicket.js`** — *Helpdesk:* Help topic search filter + real ticket submission form (`POST /support/tickets`).
- **`frontend/src/landing_page/NotFound.js`** — Unknown URLs ke liye 404 fallback page.
- **`frontend/public/index.html` & `frontend/src/index.css` & `frontend/scripts/run-cra.js`** — Bootstrap/FontAwesome CDNs, custom CSS (`#supportHero`, `#supportWrapper`), aur Node 25 launcher.

---

### B. Dashboard Files (`Zerodha/dashboard/`)

```text
dashboard/
├── .env / .env.example        # PORT=3001, REACT_APP_API_URL, REACT_APP_FRONTEND_URL
├── package.json               # React 18, MUI, Chart.js, Axios, react-router-dom
├── vercel.json                # SPA rewrite rule for Vercel
├── scripts/run-cra.js         # Node 25+ --no-webstorage launcher
├── public/                    # index.html, logo.png, robots.txt
└── src/
    ├── api.js                 # Axios client + JWT request/401 response interceptors
    ├── index.js               # AuthProvider + /login + RequireAuth guard around <Home />
    ├── index.css              # Kite layout, tables, profile dropdown, modals, responsive CSS
    ├── data/data.js           # [LEGACY / UNUSED] Original starter static arrays (ab API use hota hai)
    └── components/
        ├── AuthContext.js     # User state, readHashToken(), refreshUser(), logout(), bump()
        ├── Login.js           # Dashboard login form (/login)
        ├── Home.js / TopBar.js / Menu.js / Dashboard.js
        ├── GeneralContext.js  # Shared modal controller (Buy/Sell + StockDetailModal)
        ├── WatchList.js       # Live watchlist + search/add/remove + DoughnutChart
        ├── BuyActionWindow.js (+ .css) # BUY & SELL simulated market order modal
        ├── StockDetailModal.js # Stock analytics & position modal
        ├── Summary.js / Holdings.js / Positions.js / Orders.js / Funds.js / Apps.js
        └── DoughnoutChart.js / VerticalGraph.js
```

- **`dashboard/src/index.js`** — *Protected App Entry:* `<AuthProvider>` wrap karta hai; `/login` public hai aur `/*` `<RequireAuth>` se guarded hai.
- **`dashboard/src/api.js`** — *Authenticated HTTP Layer:* Axios instance (`REACT_APP_API_URL || http://localhost:3002`), request mein `Bearer` token inject karta hai aur `401` par localStorage clear karke `/login` par redirect karta hai.
- **`dashboard/src/components/AuthContext.js`** — *Session & Sync Hub:* Mount par `#token=` URL hash read karta hai, `/auth/me` se user load karta hai, aur `revision` + `bump()` provide karta hai taaki trade ya fund transfer ke baad poora dashboard auto-refresh ho.
- **`dashboard/src/components/Login.js`** — *Dashboard Login:* Agar user direct `:3001` khole aur logged in na ho toh login form dikhata hai (`POST /auth/login`).
- **`dashboard/src/components/Home.js`, `TopBar.js`, `Menu.js`, `Dashboard.js`** — *Shell & Layout:* `TopBar` `/market` se simulated `NIFTY 50` & `SENSEX` dikhata hai; `Menu` route tabs, `SIMULATED` badge, user initials dropdown (balance + Logout) manage karta hai; `Dashboard` left mein `WatchList` aur right mein route content (`Summary`, `Orders`, `Holdings`, `Positions`, `Funds`, `Apps`) render karta hai.
- **`dashboard/src/components/GeneralContext.js`** — *Modal Coordinator:* `openBuyWindow(uid, mode)` aur `openStockDetail(uid)` expose karta hai taaki `WatchList`, `Holdings`, `Positions`, aur `StockDetailModal` sab ek hi modal trigger kar sakein.
- **`dashboard/src/components/WatchList.js` & `DoughnoutChart.js`** — *Watchlist Panel:* `/watchlist` aur `/stocks` fetch karta hai; search filter se existing stocks filter aur naye symbols `+ Add` karta hai; hover/mobile-tap par `Buy`, `Sell`, `Stock Details`, `Remove` buttons dikhata hai aur top 8 prices ka Doughnut chart render karta hai.
- **`dashboard/src/components/BuyActionWindow.js`** — *Order Execution Modal:* `BUY`/`SELL` mode switch, live `/stocks/:uid` quote aur `/allHoldings` se held shares load karta hai, order value calculate karta hai, validation errors dikhata hai, aur `POST /newOrder` ke baad `refreshUser()` + `bump()` call karta hai.
- **`dashboard/src/components/StockDetailModal.js`** — *Stock Analytics Modal:* Company name, simulated LTP, user ka current holding qty/avg/unrealized P&L, aur quick Buy/Sell buttons dikhata hai.
- **`dashboard/src/components/Summary.js`** — *Portfolio Overview:* `/portfolio` se user's simulated cash, invested amount, current value, total account value, aur P&L summary cards dikhata hai.
- **`dashboard/src/components/Holdings.js` & `VerticalGraph.js`** — *Holdings View:* `/allHoldings` se table, dynamic totals, quick `Buy`/`Sell` buttons, aur `Invested vs Current Value` Bar graph render karta hai.
- **`dashboard/src/components/Positions.js`** — *Positions View:* `/allPositions` se active CNC positions (`qty > 0`) aur quick `Exit` (`SELL`) button dikhata hai.
- **`dashboard/src/components/Orders.js`** — *Order Book:* `/allOrders` se timestamped `BUY`/`SELL` order history (`FILLED` status) dikhata hai.
- **`dashboard/src/components/Funds.js`** — *Simulated Wallet:* `/portfolio` aur `POST /funds` (`ADD`/`WITHDRAW`, max ₹10,00,000 per transfer) connect karta hai.
- **`dashboard/src/components/Apps.js`** — *Quick Module Links:* Simulation modules aur Support portal ke navigation cards.
- **`dashboard/src/data/data.js`** — *Unused / Legacy File:* Original starter static dummy data (`watchlist`, `holdings`, `positions`); ab koi component isse import nahi karta kyunki sab MongoDB APIs se chalta hai.

---

### C. Backend Files (`Zerodha/backend/`)

```text
backend/
├── .env / .env.example        # PORT, MONGO_URL, JWT_SECRET, CORS_ORIGIN
├── package.json               # Express, Mongoose, bcryptjs, jsonwebtoken, cors, dotenv
├── index.js                   # Express setup, CORS, /health, error handler, MongoDB connect
├── seed.js                    # Seeds 20 stocks into MongoDB if stocks collection is empty
├── data/stocks.js             # 20 sample NSE-style stocks array
├── middleware/auth.js         # requireAuth JWT verification middleware
├── routes/appRoutes.js        # publicRouter & protectedRouter definitions
├── controllers/appController.js # HTTP handlers wrapped with asyncHandler
├── services/                  # authService.js, marketService.js, tradeService.js, ticketService.js
├── schemas/                   # User, Stock, Holdings, Positions, Orders, Ticket schemas
├── model/                     # Mongoose compiled models
└── utils/httpError.js         # httpError() & asyncHandler()
```

- **`backend/index.js`** — *Server & DB Entry:* `.env` load karta hai, CORS configure karta hai, `/` aur `/health` expose karta hai, `publicRouter` + `protectedRouter` mount karta hai, 404 aur global error handler chalata hai, `MONGO_URL` + `JWT_SECRET` verify karke MongoDB connect + `seedIfEmpty()` run karta hai, aur `EADDRINUSE` / `SIGINT` handle karta hai.
- **`backend/routes/appRoutes.js`** — *Traffic Router:* Public endpoints (`/auth/*`, `/stocks*`, `/market`, `/support/tickets`) ko `publicRouter` par aur private trading/portfolio endpoints ko `requireAuth`-protected `protectedRouter` par bind karta hai.
- **`backend/middleware/auth.js`** — *JWT Gatekeeper:* `Authorization: Bearer <token>` header verify karta hai (`jwt.verify`), valid hone par `req.userId` set karta hai, warna `401` return karta hai.
- **`backend/controllers/appController.js`** — *Thin Controller Layer:* Har route ke liye `asyncHandler` use karke services ko call karta hai aur clean status codes (`200`/`201`) return karta hai.
- **`backend/services/authService.js`** — Signup validation, duplicate email check, `bcrypt` password hashing, default 20-symbol watchlist assignment, ₹10L starting cash, login verification, JWT signing, aur `me()` profile lookup.
- **`backend/services/marketService.js`** — Stock list, single stock lookup (`getStock`), sample NIFTY/SENSEX summary, aur user watchlist add/remove (max 50 symbols).
- **`backend/services/tradeService.js`** — Core simulated trading engine: `placeOrder`, atomic `buy` (balance `$gte` + weighted average + position sync + rollback), atomic `sell` (holding qty `$gte` + full exit cleanup + rollback), `listHoldings`/`listPositions` (quote enrichment), `listOrders`, `portfolio`, aur `transferFunds`.
- **`backend/services/ticketService.js`** — Support ticket validation aur MongoDB persistence.
- **`backend/schemas/*` & `backend/model/*`** — Mongoose data definitions aur unique indexes (`User`, `Stock`, `holding`, `position`, `order`, `Ticket`).
- **`backend/seed.js` & `backend/data/stocks.js`** — Startup aur `npm run seed` ke liye 20 simulated stocks seed karta hai.
- **`backend/utils/httpError.js`** — Custom HTTP status errors aur async exception catcher.

---

### Quick-Reference Table (Top 26 Important Files for Viva)

| File Path | Responsibility | Connected Files | What to Remember for Viva |
| --- | --- | --- | --- |
| `backend/index.js` | Server startup, CORS, DB connect, error handler | `appRoutes.js`, `seed.js`, `.env` | Fails fast if `MONGO_URL`/`JWT_SECRET` missing; handles `EADDRINUSE` |
| `backend/routes/appRoutes.js` | Maps public & JWT-protected routes | `auth.js`, `appController.js` | Splits `publicRouter` vs `protectedRouter` |
| `backend/middleware/auth.js` | Verifies JWT Bearer token | `appRoutes.js`, `.env` (`JWT_SECRET`) | Sets `req.userId` or returns `401` |
| `backend/controllers/appController.js` | HTTP layer delegating to services | `services/*`, `httpError.js` | Thin controller wrapped in `asyncHandler` |
| `backend/services/authService.js` | Signup, login, bcrypt hash, JWT sign | `UserModel`, `StockModel` | 10 bcrypt rounds, 7-day JWT, ₹10L starting cash |
| `backend/services/tradeService.js` | BUY/SELL, portfolio, funds, rollback | `User`, `Stock`, `Holdings`, `Positions`, `Orders` | Atomic `$gte` checks + compensating rollback + batch `$in` enrichment |
| `backend/services/marketService.js` | Sample stocks, indices, watchlist CRUD | `StockModel`, `UserModel` | Fixed sample market notice; max 50 watchlist symbols |
| `backend/services/ticketService.js` | Support ticket validation & save | `TicketModel` | Stores support tickets in MongoDB `tickets` collection |
| `backend/schemas/UserSchema.js` | User account schema | `UserModel.js` | `email` unique lowercase, `balance` default `1000000` |
| `backend/schemas/HoldingsSchema.js` | Holdings schema + index | `HoldingsModel.js` | Unique compound index `{ user: 1, name: 1 }` |
| `backend/schemas/OrdersSchema.js` | Order history schema | `OrdersModel.js` | Stores `BUY`/`SELL`, `qty`, `price`, `status`, `timestamps` |
| `backend/seed.js` & `data/stocks.js` | Seeds 20 simulated stocks | `StockModel`, `index.js` | Idempotent: only inserts when `countDocuments() === 0` |
| `backend/utils/httpError.js` | Error factory & async wrapper | `appController.js`, `services/*` | Prevents unhandled async promise rejections in Express 4 |
| `dashboard/src/index.js` | Dashboard root & route protection | `AuthContext.js`, `Login.js`, `Home.js` | Wraps app in `AuthProvider` & `RequireAuth` |
| `dashboard/src/api.js` | Axios instance & JWT interceptors | `AuthContext.js`, all components | Auto-attaches `Bearer` token; redirects to `/login` on `401` |
| `dashboard/src/components/AuthContext.js` | Session state & `#token=` handoff | `api.js`, `Menu.js`, `Summary.js`, etc. | `readHashToken()` + `revision` / `bump()` refresh trigger |
| `dashboard/src/components/GeneralContext.js` | Modal open/close controller | `Dashboard.js`, `BuyActionWindow.js`, `StockDetailModal.js` | Passes `uid` and `BUY`/`SELL` mode across components |
| `dashboard/src/components/WatchList.js` | Search, add/remove watchlist, actions, chart | `GeneralContext.js`, `DoughnoutChart.js` | Live `/watchlist` + `/stocks`; hover & mobile tap actions |
| `dashboard/src/components/BuyActionWindow.js` | BUY/SELL order execution modal | `api.js`, `AuthContext.js`, `GeneralContext.js` | Client+server validation, calls `refreshUser()` & `bump()` |
| `dashboard/src/components/StockDetailModal.js` | Stock quote + user's position details | `api.js`, `GeneralContext.js` | Calls `/stocks/:symbol` and `/allHoldings` |
| `dashboard/src/components/Summary.js` & `Holdings.js` | Portfolio cash, P&L totals, Bar chart | `api.js`, `AuthContext.js`, `VerticalGraph.js` | Computes real totals from `/portfolio` & `/allHoldings` |
| `dashboard/src/components/Orders.js` & `Positions.js` | Order history & open positions | `api.js`, `GeneralContext.js` | Newest-first orders + quick `Exit` on positions |
| `dashboard/src/components/Funds.js` | Simulated ADD/WITHDRAW cash UI | `api.js`, `AuthContext.js` | Calls `POST /funds` with ₹10L limit & overdraft check |
| `frontend/src/index.js` & `api.js` | Landing routes + `fetch` + `dashboardHref()` | `Navbar`, `Signup`, `Login`, `MarketStrip` | Redirects to `:3001/#token=...` after auth |
| `frontend/src/landing_page/signup/Signup.js` & `login/Login.js` | User registration & login forms | `frontend/src/api.js` | Validates 10-digit mobile & ≥8-char password |
| `frontend/src/landing_page/home/MarketStrip.js` & `CreateTicket.js` | Public market preview & support tickets | `frontend/src/api.js` | Displays `/market` + `/stocks` and posts `/support/tickets` |

---

## PART 5: Frontend Working (`http://localhost:3000`)

1. **React Architecture & Component Composition:**
   - Poori website reusable React components mein todi gayi hai. `frontend/src/index.js` mein `<BrowserRouter>` ke andar permanent `<Navbar />` aur `<Footer />` hain, aur beech mein `<Routes>` current URL ke hisaab se page component switch karta hai—isse page reload nahi hota (**Single Page Application**).
2. **JSX, Props & Component Reusability:**
   - `ProductsPage.js` iska best example hai: `LeftSection.js` aur `RightSection.js` ek hi layout template ko **props** (`imageURL`, `productName`, `productDesription`, `tryDemo`, `learnMore`) ke zariye 5 alag products (Kite, Console, Coin, Kite Connect API, Varsity) ke liye reuse karte hain.
3. **State (`useState`), Effects (`useEffect`) & Event Handling:**
   - `MarketStrip.js` mein `useEffect` page load par `Promise.all([api("/market"), api("/stocks")])` call karta hai aur `useState` mein indices + 20 stocks store karta hai (cleanup flag `active` ke saath taaki unmount ke baad stale state update na ho).
   - `Brokerage.js` mein `price` aur `qty` state par live multiplication hoti hai (`onChange` event).
   - `CreateTicket.js` mein `useMemo` search query se help topics filter karta hai, aur `onSubmit` `POST /support/tickets` bhejta hai.
   - `Signup.js` aur `Login.js` form state, loading (`pending`), aur error banners manage karte hain.
4. **Jab User `http://localhost:3000` Open Karta Hai:**
   - `index.html` Bootstrap 5.3 + FontAwesome load karta hai → `index.js` `HomePage` mount karta hai → `Navbar` `localStorage` check karke `Login` ya `Dashboard` button dikhata hai → `MarketStrip` backend port `3002` se simulated market table fetch karke display karta hai.
5. **Responsive Design:** Bootstrap responsive grid (`col-md-* col-12`), flexible `#supportWrapper` (`flex-wrap: wrap`), aur `img { max-width: 100%; height: auto; }` desktop, tablet, aur mobile par layout clean rakhte hain.

---

## PART 6: Dashboard Working (`http://localhost:3001`)

1. **Auth Protection & Layout (`index.js`, `AuthContext.js`, `Home.js`, `Dashboard.js`):**
   - Dashboard khulte hi `AuthProvider` URL hash (`#token=`) check karta hai ya `localStorage` se token uthakar `GET /auth/me` se verify karta hai. Agar user logged in nahi hai toh `RequireAuth` usse `/login` (`Login.js`) par bhej deta hai.
   - Login hone ke baad `Home` upar `TopBar` aur neeche `Dashboard` render karta hai. `Dashboard` mein left sidebar fixed `WatchList` aur right main `.content` area route ke hisaab se change hota hai.
2. **Watchlist, Search & Stock Details (`WatchList.js`, `StockDetailModal.js`):**
   - `WatchList` `/watchlist` aur `/stocks` dono fetch karta hai. Search box mein type karne par current watchlist filter hoti hai aur jo market stocks watchlist mein nahi hain unke liye `+ Add` button dikhta hai (`POST /watchlist`).
   - Har row par hover (desktop) ya tap (mobile) karne par `Buy`, `Sell`, `Stock Details` (Analytics icon), aur `Remove` (`DELETE /watchlist/:symbol`) buttons aate hain.
   - `StockDetailModal` `/stocks/:symbol` aur `/allHoldings` fetch karke stock price aur user ki current holding P&L dikhata hai.
3. **Buy & Sell Action Window (`GeneralContext.js`, `BuyActionWindow.js`):**
   - `GeneralContext` central switch hai jo Buy/Sell modal open karta hai. Modal ke andar `BUY` / `SELL` toggle switch, live simulated quote (`₹`), estimated order value (`qty * price`), available cash ya shares held, aur validation errors dikhte hain.
4. **Portfolio Views (`Summary.js`, `Holdings.js`, `Positions.js`, `Orders.js`, `Funds.js`, `Apps.js`):**
   - `Summary` `/portfolio` se cash balance, invested value, current value, aur P&L card dikhata hai.
   - `Holdings` `/allHoldings` se table, calculated totals, quick Buy/Sell buttons, aur `VerticalGraph` Bar chart dikhata hai.
   - `Positions` `/allPositions` se active CNC positions aur quick `Exit` button dikhata hai.
   - `Orders` `/allOrders` se chronological order book (`BUY`/`SELL` pill, `FILLED`) dikhata hai.
   - `Funds` `/portfolio` + `POST /funds` form ke zariye simulated cash add/withdraw karta hai.
   - `Menu` active tab highlight karta hai aur profile dropdown mein user name, email, cash balance, Landing link, aur `Log out` button deta hai.
5. **Buy/Sell Ke Baad Dashboard Kaise Update Hota Hai?**
   - `BuyActionWindow` mein order success hone par `await refreshUser()` (Menu/Funds balance update) aur `bump()` (`revision` counter +1) call hota hai. Kyunki `WatchList`, `Summary`, `Holdings`, `Positions`, `Orders`, aur `Funds` ke `useEffect` `[revision]` par depend karte hain, saare views automatically fresh data fetch karke re-render ho jaate hain.

---

## PART 7: Backend Working (`Zerodha/backend/`)

### 7.1 Basic Backend Concepts in Simple Hinglish
- **HTTP Request:** Jab browser (React) backend ko kuch maangta hai ya bhejta hai—jaise *"INFY ke 2 shares kharido"*—us message ko HTTP Request kehte hain (isme URL, Method `GET`/`POST`, Headers, aur Body hoti hai).
- **HTTP Response:** Backend kaam karke browser ko jo reply bhejta hai (Status code + JSON data), use HTTP Response kehte hain.
- **REST API:** API ek waiter ki tarah hai jo frontend aur database ke beech kaam karta hai. REST rules ke mutabik har resource ka clean URL hota hai (jaise `/stocks`, `/watchlist`, `/newOrder`) aur standard HTTP methods (`GET` read ke liye, `POST` create/action ke liye, `DELETE` remove ke liye) use hote hain.
- **Middleware:** Request aur controller ke beech ka security check ya helper gate! Hamare project mein `cors()`, `bodyParser.json()`, aur `requireAuth` middlewares hain.
- **Routing (`routes/appRoutes.js`):** Traffic police ki tarah decide karta hai ki kis URL par kaunsa controller chalega, aur kis route par login zaroori hai (`protectedRouter`) vs public (`publicRouter`).
- **Controller (`controllers/appController.js`):** Request receive karta hai, service ko data pass karta hai, aur response client ko bhejta hai. Ismein heavy business logic nahi hota.
- **Service (`services/*.js`):** Asli business logic yahan likha hota hai—jaise balance check karna, average price calculate karna, password hash karna.
- **Model (`model/*.js`):** Database table/collection se baat karne ka tool (`find`, `create`, `findOneAndUpdate`, `deleteOne`).
- **JSON (JavaScript Object Notation):** Lightweight text format (`{"symbol": "INFY", "price": 1555.45}`) jisme frontend aur backend data exchange karte hain.
- **HTTP Status Codes:**
  - `200 OK` (Success), `201 Created` (Naya user/order/ticket bana)
  - `400 Bad Request` (Invalid qty, insufficient funds, validation fail)
  - `401 Unauthorized` (Token missing/expired ya galat password)
  - `404 Not Found` (Unknown route ya unknown stock symbol)
  - `409 Conflict` (Duplicate email signup)
  - `500 / 503` (Unexpected server error / DB disconnected)
- **CORS (Cross-Origin Resource Sharing):** Browser security rule by default port `3000` ya `3001` ko port `3002` se data lene se rokta hai. Backend `cors({ origin: allowedOrigins })` bhejkar browser ko batata hai ki `localhost:3000` aur `localhost:3001` trusted hain.

### 7.2 Backend Layered Architecture & Lifecycle (`backend/index.js`)
1. **Initialization:** `dotenv` `backend/.env` se config load karta hai. `app.disable("x-powered-by")` server header hide karta hai.
2. **Global Middlewares:**
   - `cors` (`CORS_ORIGIN` comma-separated origins, trailing slashes stripped; agar unset ho toh `*`).
   - `bodyParser.json({ limit: "100kb" })` JSON parse karta hai (100kb limit DoS se bachati hai).
   - Non-JSON fallback middleware ensure karta hai ki `req.body` kabhi `undefined` na rahe (taaki malformed POST par `500` crash ke bajaye clean `400` aaye).
3. **Database & Startup (`startServer()`):** Pehle check karta hai ki `MONGO_URL` aur `JWT_SECRET` set hain ya nahi (fail-fast). Phir `mongoose.connect(uri)` karta hai, `seedIfEmpty()` se 20 stocks seed karta hai, aur `app.listen(PORT)` start karta hai.
4. **Port Conflict & Graceful Shutdown:** `server.on("error")` `EADDRINUSE` pakadkar clear message deta hai; `SIGINT`/`SIGTERM` server aur Mongoose ko cleanly band karta hai.
5. **Centralized Error Handling:** Sabhi controllers `asyncHandler` (`utils/httpError.js`) mein wrapped hain. Jab koi service `throw httpError(400, "...")` karti hai, toh woh seedha `index.js` ke 4-argument error middleware `(err, req, res, next)` mein jaata hai jo duplicate key (`11000` → `409`), validation errors (`400`), aur safe error JSON return karta hai.

---

## PART 8: MongoDB Database – Complete Explanation

### 8.1 Database Fundamentals (Hinglish)
- **Database:** Permanent digital almari jahan data server band hone ke baad bhi save rehta hai.
- **MongoDB & NoSQL:** MongoDB ek document-oriented NoSQL database hai jo SQL tables (rows/columns) ke bajaye JSON-like **BSON Documents** store karta hai. Humne MongoDB isliye chuna kyunki JavaScript/React JSON use karte hain—toh Mongoose ke saath user ka watchlist array, orders, aur holdings naturally map ho jaate hain (MERN stack).
- **SQL vs NoSQL:** SQL (MySQL/PostgreSQL) fixed rigid tables aur joins use karta hai; NoSQL (MongoDB) flexible collections use karta hai aur horizontal scaling easy hoti hai.
- **Collection vs Document:** SQL ki **Table** = MongoDB ki **Collection** (`users`, `stocks`, `orders`); SQL ki **Row** = MongoDB ka **Document** (`{ _id, name, email, ... }`).
- **Schema vs Model vs Mongoose:** **Schema** blueprint hai jo batata hai document mein kaunse fields aur types honge (`UserSchema.js`); **Model** us blueprint se bana working tool hai jo CRUD operations chalata hai (`UserModel.js`); **Mongoose** Node.js ki ODM (Object Data Modeling) library hai jo validation aur queries easy banati hai.
- **ObjectId:** Har MongoDB document ka unique 12-byte ID (`_id`) jo primary key aur foreign-key reference (`user: Schema.Types.ObjectId`) ka kaam karta hai.
- **CRUD & Indexing:** **C**reate (`create`/`insertMany`), **R**ead (`find`/`findOne`/`findById`), **U**pdate (`findOneAndUpdate`/`save`), **D**elete (`deleteOne`). **Indexing** ek book ke index page ki tarah queries ko fast karta hai aur duplicate pairs ko database level par rokta hai.

### 8.2 Actual Models & Collections in This Project

```mermaid
erDiagram
    USERS ||--o{ HOLDINGS : "owns (user ObjectId)"
    USERS ||--o{ POSITIONS : "holds active (user ObjectId)"
    USERS ||--o{ ORDERS : "places (user ObjectId)"
    STOCKS }o--o{ USERS : "referenced by symbol in watchlist"

    USERS {
        ObjectId _id PK
        string name
        string email UK
        string mobile
        string passwordHash
        number balance
        string[] watchlist
    }
    STOCKS {
        ObjectId _id PK
        string symbol UK
        string company
        number price
        string percent
        boolean isDown
    }
    HOLDINGS {
        ObjectId _id PK
        ObjectId user FK
        string name
        number qty
        number avg
        number price
        string net
        string day
        boolean isLoss
    }
    POSITIONS {
        ObjectId _id PK
        ObjectId user FK
        string product
        string name
        number qty
        number avg
        number price
    }
    ORDERS {
        ObjectId _id PK
        ObjectId user FK
        string name
        number qty
        number price
        string mode
        string status
        date createdAt
    }
    TICKETS {
        ObjectId _id PK
        string name
        string email
        string topic
        string message
    }
```

| Model (`model/`) & Schema (`schemas/`) | MongoDB Collection | Key Fields & Types | Indexes & Purpose | APIs Reading / Writing It |
| --- | --- | --- | --- | --- |
| `UserModel` (`UserSchema.js`) | `users` | `name` (String), `email` (String), `mobile` (String), `passwordHash` (String), `balance` (Number, default `1000000`), `watchlist` (`[String]`), `timestamps` | `email` unique index. Stores account, virtual cash, watchlist symbols | Read/Write: `/auth/signup`, `/auth/login`, `/auth/me`, `/watchlist`, `/newOrder`, `/portfolio`, `/funds` |
| `StockModel` (`StockSchema.js`) | `stocks` | `symbol` (String), `company` (String), `price` (Number), `percent` (String), `isDown` (Boolean) | `symbol` unique index. Stores 20 seeded simulated stocks | Seeded by `seed.js`; Read by `/stocks`, `/stocks/:symbol`, `/watchlist`, `/newOrder`, `/allHoldings` |
| `HoldingsModel` (`HoldingsSchema.js`) | `holdings` | `user` (ObjectId ref `User`), `name` (String), `qty` (Number), `avg` (Number), `price` (Number), `net`, `day`, `isLoss` | Compound unique index `{ user: 1, name: 1 }`. One row per stock per user | Read: `/allHoldings`, `/portfolio`; Write: `/newOrder` |
| `PositionsModel` (`PositionsSchema.js`) | `positions` | `user` (ObjectId ref `User`), `product` (`"CNC"`), `name`, `qty`, `avg`, `price`, `net`, `day`, `isLoss` | Compound unique index `{ user: 1, name: 1 }`. Synced active exposure | Read: `/allPositions`; Write: `/newOrder` |
| `OrdersModel` (`OrdersSchema.js`) | `orders` | `user` (ObjectId ref `User`), `name`, `qty`, `price`, `mode` (`BUY`/`SELL`), `status` (`"FILLED"`), `timestamps` | `user` index. Immutable audit log of executed simulated orders | Read: `/allOrders`; Write: `/newOrder` |
| `TicketModel` (`TicketSchema.js`) | `tickets` | `name`, `email`, `topic`, `message`, `timestamps` | Stores support portal tickets from landing page | Write: `POST /support/tickets` |

### 8.3 Database Connection Details
- **Where Initialized:** `backend/index.js` (`startServer()`) aur standalone seed ke liye `backend/seed.js`.
- **Package & URI:** `mongoose` package `process.env.MONGO_URL` (loaded by `dotenv` from `backend/.env`, e.g., local `mongodb://127.0.0.1:27017/<db>` or Atlas URI) par `await mongoose.connect(uri)` chalata hai.
- **Connection Success & Failure:** Connect hone par `"DB started!"` print hota hai aur `seedIfEmpty()` stocks seed karta hai. Agar MongoDB band ho ya `MONGO_URL` missing ho, toh `catch` block `"Failed to connect to MongoDB:"` log karke `process.exit(1)` se server rok deta hai (fail-fast). `/health` endpoint live `mongoose.connection.readyState === 1` check karke `200` ya `503` deta hai.

### 8.4 Practical Database Operations (Illustrative Documents)
> *Note: Neeche diye gaye JSON documents educational illustration hain jo hamare schemas ke actual structure ko darshate hain (real DB credentials nahi).*

1. **User Signs Up (`Create` — `UserModel.create`):**
   - `authService.signup` password ko bcrypt hash karta hai, 20 stock symbols `StockModel` se nikalta hai, aur naya user document create karta hai:
   ```json
   // Illustrative User document after Signup
   {
     "_id": "ObjectId('67a1...u1')",
     "name": "Aarav Sharma",
     "email": "aarav@example.com",
     "mobile": "9876543210",
     "passwordHash": "$2a$10$hashedvalue...",
     "balance": 1000000,
     "watchlist": ["BHARTIARTL", "EVEREADY", "HCLTECH", "HDFCBANK", "INFY", "...20 total"]
   }
   ```
2. **User Logs In (`Read` — `UserModel.findOne`):**
   - `UserModel.findOne({ email: "aarav@example.com" })` document laata hai aur `bcrypt.compare(password, user.passwordHash)` match check karta hai.
3. **Watchlist Remove / Add INFY (`Update` — `user.save()`):**
   - `DELETE /watchlist/INFY` `user.watchlist` array se `"INFY"` filter out karta hai; `POST /watchlist` `{ symbol: "INFY" }` verify karta hai ki `"INFY"` `StockModel` mein exist karta hai aur duplicate na ho toh push karke save karta hai.
4. **User Buys 2 INFY Shares at ₹1555.45 (`Update` + `Create`):**
   - Total cost = `2 × 1555.45 = 3110.90`.
   - **Before:** User `balance: 1000000`, `holdings: []`, `positions: []`, `orders: []`.
   - **After:**
     - `users`: `balance` atomically `$inc: -3110.90` → **`996889.10`**
     - `holdings`: Created `{ user: "67a1...u1", name: "INFY", qty: 2, avg: 1555.45, price: 1555.45, net: "+0.00%", day: "-1.60%", isLoss: true }`
     - `positions`: Upserted `{ user: "67a1...u1", product: "CNC", name: "INFY", qty: 2, avg: 1555.45, ... }`
     - `orders`: Created `{ user: "67a1...u1", name: "INFY", qty: 2, price: 1555.45, mode: "BUY", status: "FILLED" }`
5. **User Sells 1 INFY Share (`Update` + `Create`):**
   - Credit = `1 × 1555.45 = 1555.45`.
   - **After:** `holdings` mein `INFY` `qty` `2 → 1` ho jaata hai (agar `0` hota toh `HoldingsModel.deleteOne` aur `PositionsModel.deleteOne` chal jaate), `orders` mein ek naya `mode: "SELL"` document add hota hai, aur `users.balance` **`998444.55`** ho jaata hai.
6. **User Checks Order History (`Read` — `OrdersModel.find`):**
   - `OrdersModel.find({ user: userId }).sort({ createdAt: -1 })` newest-first array return karta hai (pehle `SELL`, phir `BUY`).

---

## PART 9: Authentication and JWT

```mermaid
sequenceDiagram
    participant F as Frontend (:3000)
    participant B as Backend (:3002)
    participant D as Dashboard (:3001)

    F->>B: POST /auth/signup or /auth/login
    B->>B: bcryptjs hash/compare -> jwt.sign({ id }, JWT_SECRET, 7d)
    B-->>F: { token, user }
    F->>F: localStorage.setItem("zerodha_sim_token", token)
    F->>D: Redirect to http://localhost:3001/#token=<JWT>
    D->>D: AuthContext.readHashToken() -> saves token in :3001 localStorage & cleans URL
    D->>B: GET /auth/me (Authorization: Bearer <JWT>)
    B->>B: requireAuth -> jwt.verify(token, JWT_SECRET) -> req.userId
    B-->>D: 200 { user } -> Dashboard unlocked!
```

- **Signup & Validation (`authService.js`):** Name `2–60` chars, valid email regex, exact `10`-digit mobile, password `>= 8` chars. Duplicate email check (`409 Conflict`).
- **Password Hashing (`bcryptjs`):** `bcrypt.hash(password, 10)` (10 salt rounds) use hota hai. Salt har user ke liye unique random string add karta hai taaki same password ka hash bhi alag bane. Plaintext password kabhi database mein store nahi hota.
- **JWT Generation & Verification (`jsonwebtoken`):** Login/signup par server `jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" })` banata hai. Har protected API call mein `dashboard/src/api.js` `Authorization: Bearer <token>` bhejta hai, aur `middleware/auth.js` (`requireAuth`) `jwt.verify` se check karta hai ki token asli hai aur expire nahi hua. Invalid/expired token par `401` aata hai aur Axios interceptor user ko `/login` par bhej deta hai.
- **Cross-Origin `#token=` Handoff:** Kyunki `localhost:3000` (`frontend`) aur `localhost:3001` (`dashboard`) ke `localStorage` browsers alag rakhte hain, login ke baad `frontend/src/api.js` `dashboardHref()` se `#token=<JWT>` URL fragment mein bhejta hai. Fragment (`#`) server logs mein nahi jaata aur `AuthContext.js` turant `window.history.replaceState` se URL saaf kar deta hai.
- **Logout & Security Limitations:** Logout (`Menu.js` / `Navbar.js`) browser ke `localStorage` se `zerodha_sim_token` delete karke user state reset karta hai. **Limitations (honestly explain in viva):** `localStorage` XSS attacks ke liye vulnerable ho sakta hai aur JWT stateless hone ki wajah se logout ke baad purana token expiry (`7d`) tak valid rehta hai; production systems mein `HttpOnly` Secure cookies aur token blocklist/refresh rotation use hote hain.

---

## PART 10: Complete Buy and Sell Trading Logic

### 10.1 BUY Workflow (Example: ₹10,00,000 Balance, User Buys 2 INFY @ ₹1555.45)
1. User `WatchList.js` mein `INFY` par hover/tap karke **Buy** click karta hai (`GeneralContext.openBuyWindow("INFY", "BUY")`).
2. `BuyActionWindow.js` `/stocks/INFY` aur `/allHoldings` fetch karke live simulated price (`₹1555.45`), estimated value (`₹3,110.90`), aur available cash (`₹10,00,000.00`) dikhata hai.
3. User Qty = `2` enter karke **Buy** submit karta hai; client validation check karti hai ki Qty positive integer ho aur `orderValue <= availableCash`.
4. `api.post("/newOrder", { name: "INFY", qty: 2, mode: "BUY" })` JWT header ke saath backend jaata hai.
5. `requireAuth` JWT verify karke `req.userId` set karta hai.
6. `tradeService.placeOrder()` validate karta hai: positive integer `qty`, `mode` (`BUY`/`SELL`), aur `StockModel.findOne({ symbol: "INFY" })` se **server-side price** (`1555.45`) nikalta hai (client price trust nahi karta).
7. Total `value = roundMoney(1555.45 * 2) = 3110.90`.
8. **Atomic Balance Debit (`buy()`):** `UserModel.findOneAndUpdate({ _id: userId, balance: { $gte: 3110.90 } }, { $inc: { balance: -3110.90 } }, { new: true })`. Agar balance kam hua toh query match nahi hoti aur `400 Insufficient simulated balance` return hota hai.
9. **Holdings & Weighted Average:** Pehle se holding na ho toh naya record banta hai; agar pehle se ho toh `newAvg = roundMoney((existing.avg * existing.qty + value) / (existing.qty + quantity))`.
10. **Positions & Order Book:** `syncPosition()` `PositionsModel` upsert karta hai, aur `OrdersModel.create(...)` `BUY`, `FILLED` status ke saath save karta hai.
11. **Rollback Safety:** Agar balance katne ke baad holding/order save fail ho jaaye, toh `catch` block balance aur holding snapshot restore kar deta hai.
12. **UI Refresh:** Response (`{ message, simulated: true, order, balance }`) milne par `BuyActionWindow` `refreshUser()` aur `bump()` chalata hai jisse `Summary`, `Holdings`, `Positions`, `Orders`, aur `Menu` cash update ho jaate hain.

### 10.2 SELL Workflow & Edge-Case Protection
1. **Partial vs. Full Sell:** `sell()` pehle `HoldingsModel.findOneAndUpdate({ user: userId, name: symbol, qty: { $gte: quantity } }, { $inc: { qty: -quantity } }, { new: true })` chalata hai.
   - Agar `qty === 0` bache (**Full Sell**), toh `HoldingsModel.deleteOne` aur `PositionsModel.deleteOne` rows hata dete hain.
   - Agar `qty > 0` bache (**Partial Sell**), toh updated holding aur position sync hoti hai.
   - Phir `OrdersModel` (`SELL`) create hota hai aur `UserModel.balance` mein `$inc: +value` credit hota hai (with rollback on error).
2. **Edge Cases Handled:** Insufficient cash (`400`), selling unowned or extra shares (`400`), `qty <= 0` ya decimal `1.5` (`400`), invalid stock symbol (`400`), invalid mode (`400`).

---

## PART 11: Complete API Documentation

| HTTP Method | Endpoint | Purpose | Auth Required | Controller → Service → DB Model |
| --- | --- | --- | --- | --- |
| `GET` | `/` | Service status & `simulatedTrading: true` | No | `index.js` → checks `mongoose.connection.readyState` |
| `GET` | `/health` | Health check (`200 ok` / `503 degraded`) | No | `index.js` → checks MongoDB connection |
| `POST` | `/auth/signup` | Register user (`₹10L` virtual cash) + JWT | No | `signup` → `authService.signup` → `UserModel`, `StockModel` |
| `POST` | `/auth/login` | Verify credentials + return JWT | No | `login` → `authService.login` → `UserModel` |
| `GET` | `/stocks` | List all 20 simulated stocks | No | `stocks` → `marketService.listStocks` → `StockModel` |
| `GET` | `/stocks/:symbol` | Single simulated stock quote (`404` if missing) | No | `stockDetail` → `marketService.getStock` → `StockModel` |
| `GET` | `/market` | Simulated `NIFTY 50` & `SENSEX` indices | No | `market` → `marketService.marketSummary` → In-memory |
| `POST` | `/support/tickets` | Create support ticket | No | `createTicket` → `ticketService.createTicket` → `TicketModel` |
| `GET` | `/auth/me` | Get logged-in user profile & balance | **Yes (JWT)** | `me` → `authService.me` → `UserModel` |
| `GET` | `/watchlist` | Get user's saved watchlist stocks | **Yes (JWT)** | `watchlist` → `marketService.watchlist` → `UserModel`, `StockModel` |
| `POST` | `/watchlist` | Add symbol to watchlist (`{ symbol }`) | **Yes (JWT)** | `addWatchlist` → `marketService.addToWatchlist` → `UserModel`, `StockModel` |
| `DELETE` | `/watchlist/:symbol` | Remove symbol from watchlist | **Yes (JWT)** | `removeWatchlist` → `marketService.removeFromWatchlist` → `UserModel` |
| `GET` | `/allHoldings` | User's holdings enriched with current quotes | **Yes (JWT)** | `allHoldings` → `tradeService.listHoldings` → `HoldingsModel`, `StockModel` |
| `GET` | `/allPositions` | Open CNC positions (`qty > 0`) | **Yes (JWT)** | `allPositions` → `tradeService.listPositions` → `PositionsModel`, `StockModel` |
| `GET` | `/allOrders` | User's order history (`createdAt` desc) | **Yes (JWT)** | `allOrders` → `tradeService.listOrders` → `OrdersModel` |
| `POST` | `/newOrder` | Execute simulated `BUY`/`SELL` (`{ name, qty, mode }`) | **Yes (JWT)** | `newOrder` → `tradeService.placeOrder` → `User`, `Stock`, `Holdings`, `Positions`, `Orders` |
| `GET` | `/portfolio` | Aggregated cash, invested, current & P&L | **Yes (JWT)** | `portfolio` → `tradeService.portfolio` → `UserModel`, `HoldingsModel` |
| `POST` | `/funds` | Add/Withdraw virtual cash (`{ action, amount }`) | **Yes (JWT)** | `funds` → `tradeService.transferFunds` → `UserModel` |

*(Response formats: `POST /auth/*` → `{ token, user }`; `POST /newOrder` → `{ message, simulated: true, order, balance }`; `POST /funds` → `{ simulated: true, message, balance }`; Errors → `{ error: "human-readable message" }`.)*

---

## PART 12: How to Run the Complete Project (Windows)

**Project Location:** `C:\Users\jayan\Desktop\Zerodha Submit\Zerodha`

### Prerequisites & Environment Variables
- **Node.js:** Works on **Node.js `v25.2.0`** (via `scripts/run-cra.js`) and **Node.js 20 LTS**, plus **npm** (`11.x` / `10.x`).
- **MongoDB:** Local MongoDB Server running on `127.0.0.1:27017` (or MongoDB Atlas URI).
- **Required `.env` files** (copy from `.env.example`, never expose secrets):
  - `backend/.env`: `PORT=3002`, `MONGO_URL`, `JWT_SECRET`, `CORS_ORIGIN=http://localhost:3000,http://localhost:3001`
  - `dashboard/.env`: `PORT=3001`, `REACT_APP_API_URL=http://localhost:3002`, `REACT_APP_FRONTEND_URL=http://localhost:3000`
  - `frontend/.env`: `PORT=3000`, `REACT_APP_API_URL=http://localhost:3002`, `REACT_APP_DASHBOARD_URL=http://localhost:3001`

### First-Time Installation & DB Seed
```powershell
cd "C:\Users\jayan\Desktop\Zerodha Submit\Zerodha"
npm --prefix backend install
npm --prefix dashboard install
npm --prefix frontend install
npm --prefix backend run seed
```

### Running in 3 Separate VS Code Terminals
Har application ka apna port hai kyunki ek hi TCP port par ek hi web server bind ho sakta hai aur browser mein `frontend` (`:3000`), `dashboard` (`:3001`), aur `backend` (`:3002`) simultaneously run hote hain:

- **Terminal 1 – Backend (`http://localhost:3002`, runs `node index.js`):**
  ```powershell
  cd "C:\Users\jayan\Desktop\Zerodha Submit\Zerodha\backend"
  npm start
  ```
- **Terminal 2 – Dashboard (`http://localhost:3001`, runs `node scripts/run-cra.js start`):**
  ```powershell
  cd "C:\Users\jayan\Desktop\Zerodha Submit\Zerodha\dashboard"
  npm start
  ```
- **Terminal 3 – Frontend (`http://localhost:3000`, runs `node scripts/run-cra.js start`):**
  ```powershell
  cd "C:\Users\jayan\Desktop\Zerodha Submit\Zerodha\frontend"
  npm start
  ```

### Verification & Production Builds
- **Chrome URLs:** Frontend `http://localhost:3000`, Dashboard `http://localhost:3001`.
- **Backend Health & MongoDB Check:** Open `http://localhost:3002/health` → expect `{"status":"ok","dbConnected":true}`.
- **Production Builds:**
  ```powershell
  npm --prefix frontend run build
  npm --prefix dashboard run build
  ```

### Common Problems & Safe Solutions (Never Kill All Node Processes Blindly!)
1. **Port `3000`, `3001`, or `3002` Occupied (`EADDRINUSE`):**
   - Pehle check karo kaunsa PID port use kar raha hai: `netstat -ano | findstr :3002`
   - Phir us PID ka process/command line dekho: `Get-CimInstance Win32_Process -Filter "ProcessId = <PID>" | Select-Object ProcessId, CommandLine`
   - Sirf agar woh purani Zerodha server instance ho toh hi `Stop-Process -Id <PID>` karo (ya `Ctrl+C` in that VS Code terminal).
2. **MongoDB Connection Fails:** `mongosh --eval "db.runCommand({ ping: 1 })"` check karo; agar service band ho toh MongoDB service start karo aur `backend/.env` ka `MONGO_URL` verify karo.
3. **Missing Dependencies:** Us folder mein `npm install` chalao.
4. **React Compilation Fails on Node 25 (`localStorage` SecurityError):** Confirm karo `package.json` `node scripts/run-cra.js start/build` use kar raha hai.
5. **Login Works on Frontend but Dashboard Fails / API Unreachable:** Check karo backend `:3002` chal raha hai, `backend/.env` mein `CORS_ORIGIN` mein `http://localhost:3000,http://localhost:3001` hai, aur `frontend/.env` + `dashboard/.env` ke URLs sahi ports par point kar rahe hain.


---

## PART 13: Project Development Journey

Git commit history (`a4ccc1d Initial commit`, `162db2e Final Project Code` from upstream `apna-college/Zerodha`), `LEARNING_GUIDE.md`, aur workspace ke actual changes ke base par is project ka development journey in verified phases mein hua:

1. **Initial Setup & Starter Foundation:**
   - Base MERN repository clone hua jisme `frontend/` (marketing layout), `dashboard/` (Kite UI skeleton with static `src/data/data.js`), aur `backend/` (basic Express server with `/allHoldings`, `/allPositions`, `/newOrder`) maujood the.
2. **Backend Layered Refactor & Database Integration:**
   - `backend/` ko clean modular layers mein upgrade kiya gaya: `routes/appRoutes.js`, `controllers/appController.js`, `services/` (`authService`, `marketService`, `tradeService`, `ticketService`), aur `utils/httpError.js`.
   - MongoDB schemas (`UserSchema`, `StockSchema`, `HoldingsSchema`, `PositionsSchema`, `OrdersSchema`, `TicketSchema`) aur compound unique indexes add kiye gaye; `seed.js` + `data/stocks.js` se 20 simulated stocks auto-seed kiye gaye.
3. **Authentication & Security Integration:**
   - `bcryptjs` password hashing, `jsonwebtoken` (7-day JWT), `middleware/auth.js` (`requireAuth`), aur frontend `Signup.js`/`Login.js` + `api.js` (`dashboardHref()` `#token=` handoff) implement hue.
4. **Frontend Completion & Accessibility Polish:**
   - `MarketStrip.js` (live `/market` + `/stocks`), `Brokerage.js` calculator, `CreateTicket.js` (MongoDB persistence), root-relative image paths, responsive Bootstrap columns, aur saare `jsx-a11y/alt-text` warnings fix kiye gaye.
5. **Dashboard Full Integration (Auth, Watchlist, Trading, Portfolio, Funds):**
   - `dashboard/src/index.js` mein `AuthProvider` + `RequireAuth` + `/login` wire hua; `Login.js` aur `StockDetailModal.js` add hue.
   - Static `data.js` ki jagah real JWT-authenticated APIs connect ki gayi (`WatchList.js`, `BuyActionWindow.js`, `Summary.js`, `Holdings.js`, `Positions.js`, `Orders.js`, `Funds.js`, `TopBar.js`, `Menu.js`, `Apps.js`).
6. **Node.js v25 Compatibility, Deployment Configs & Final QA:**
   - Node.js `v25.2.0` par `react-scripts` ke `SecurityError` (`localStorage`) ko solve karne ke liye cross-version `scripts/run-cra.js` add hua; `backend/index.js` mein `EADDRINUSE`, graceful shutdown, aur non-JSON body guard add hua.
   - Deployment configs (`render.yaml`, `frontend/vercel.json`, `dashboard/vercel.json`, `.gitignore`, `.env.example`) aur `README.md` / `LEARNING_GUIDE.md` complete kiye gaye.

---

## PART 14: Testing and Quality Assurance

Final QA verification (`full_qa_test.js` against running servers on `3000`, `3001`, `3002`, plus production builds) se yeh results directly verify hue:

### 14.1 Tests That Actually PASSED
- **Backend & MongoDB Health (`PASSED`):** `GET /health` returned `200` with `dbConnected: true`; `mongosh` `ping` returned `{ ok: 1 }`; non-JSON `POST /auth/login` safely returned `400`.
- **CORS & Assets (`PASSED`):** `Access-Control-Allow-Origin` verified for both `http://localhost:3000` and `http://localhost:3001`. Frontend aur Dashboard HTTP `200` return karte hain, aur sabhi **26 image assets** (`25` frontend media images + dashboard `logo.png`) HTTP `200` serve karte hain.
- **Authentication & JWT (`PASSED`):** Invalid signup (`400`), valid signup (`201`, `₹10,00,000` balance), duplicate email (`409`), wrong password (`401`), valid login (`200`), missing/tampered JWT rejection (`401` on all protected routes), aur `GET /auth/me` (`200`) sab pass hue.
- **Watchlist (`PASSED`):** 20 initial stocks loaded, `DELETE /watchlist/INFY` (`19`), `POST /watchlist` (`20`), duplicate add idempotency (`20`), invalid symbol rejection (`400`), aur MongoDB persistence re-fetch verify hue.
- **Trading BUY/SELL & Edge Cases (`PASSED`):** Repeated `BUY` (`INFY` ×2, phir ×2 → balance `993778.2`), insufficient balance `BUY` (`400`), unowned `SELL` (`400`), partial `SELL` (`qty: 3` remaining), full `SELL` (holdings & positions cleared, balance restored to `1000000`), `GET /allOrders` (`4` orders), aur invalid `qty` (`0`, `-2`, `1.5`), `FAKECO`, `HOLD` mode (`400`) sab pass hue.
- **Funds & Support (`PASSED`):** `ADD 5000`, `WITHDRAW 2000`, invalid amounts (`0`, `-100`, `1000001`, `"abc"` → `400`), overdraft withdrawal (`400`), `/portfolio`, `/stocks/:symbol`, `/market`, aur `POST /support/tickets` (`400` validation + `201` persistence) sab pass hue. Temporary QA records test ke baad MongoDB se clean kar diye gaye.
- **Production Builds (`PASSED`):** `npm --prefix frontend run build` (`62.51 kB` gzip JS) aur `npm --prefix dashboard run build` (`175.89 kB` gzip JS) dono **0 errors aur 0 warnings** ke saath compile hue.

### 14.2 Tests NOT Performed / BLOCKED (Honest Reporting)
- **Browser-Level Automated UI Testing (`BLOCKED`):** Chrome DevTools MCP browser se connect nahi ho paya kyunki host Chrome profile mein remote debugging (`DevToolsActivePort`) enabled nahi tha. Isliye live DOM clicks, browser console warnings, aur desktop/tablet/mobile viewport visual overflow **automatically test nahi ho sake** (aap demo se pehle Chrome mein khud `http://localhost:3000` aur `http://localhost:3001` click karke verify kar sakte hain).
- **Automated Unit/Component Test Suite (`NOT TESTED`):** Repository mein `.test.js` Jest/Supertest unit test files maujood nahi hain; verification live HTTP E2E script aur production builds ke zariye hui.

---

## PART 15: Limitations and Future Scope

### Verified Current Limitations
1. **No Live NSE/BSE Feed:** `backend/data/stocks.js` aur `marketService.js` fixed sample quotes (`20` stocks, `2` indices) use karte hain; **real-time WebSocket updates nahi hain**.
2. **No Real Payments or Brokerage Integration:** Virtual ₹10,00,000 balance aur `POST /funds` database updates hain; **koi real UPI/Razorpay/bank transfer ya SEBI exchange order matching nahi hai**.
3. **Market Orders Only:** Sirf instant `FILLED` `BUY`/`SELL` orders supported hain; **Limit, Stop-Loss (SL), GTT, ya Intraday MIS auto-square-off nahi hain**.
4. **Demo-Level Security Trade-offs:** JWT `localStorage` mein store hota hai aur `#token=` hash se `:3000 → :3001` transfer hota hai; **rate limiting (`express-rate-limit`), `helmet` headers, aur token revocation/logout blocklist implemented nahi hain**.
5. **Not Yet Deployed to Cloud:** `render.yaml` aur `vercel.json` ready hain, par abhi app locally run hoti hai (**cloud deployment user ke GitHub/Render/Vercel/Atlas accounts par manual step hai**).

### Future Scope (Improvements for Next Version)
- **Real-Time Market Streaming:** `Socket.IO` ya WebSockets se live simulated price ticks ya authorized market data API integrate karna.
- **Advanced Order Management Engine:** Limit orders, Stop-Loss, order cancellation (`PENDING` → `FILLED`/`CANCELLED`), aur intraday margin accounting.
- **Enterprise Security Hardening:** Same-domain `HttpOnly` Secure cookies, `express-rate-limit` on `/auth/*`, `helmet`, aur refresh token rotation.
- **Caching & Scalability:** Redis se `/stocks` aur `/market` cache karna, aur MongoDB Replica Set `ClientSession` multi-document transactions use karna.
- **Cloud Deployment & CI/CD:** Render (Backend) + MongoDB Atlas + Vercel (Frontend & Dashboard) + GitHub Actions CI + Playwright E2E tests.

---

## PART 16: Ready-to-Speak College Presentation (Hinglish Scripts)

### 1. 30-Second Introduction
> *"Good morning Sir/Ma'am. Mera project **Zerodha Trading Simulation Platform** hai, jo MERN stack—MongoDB, Express.js, React aur Node.js—par bana hai. Ismein teen separate applications hain: ek public landing website (`frontend`), ek authenticated Kite trading dashboard (`dashboard`), aur ek secure REST API (`backend`). User account banakar ₹10,00,000 virtual cash ke saath watchlist manage kar sakta hai, simulated BUY/SELL orders place kar sakta hai, aur apne Holdings, Positions, Order History, aur P&L charts MongoDB persistence ke saath track kar sakta hai."*

### 2. 2-Minute Overview
> *"Good morning Sir/Ma'am. Aaj main apna B.Tech project **Zerodha Trading Simulation Platform** present kar raha hoon. Real-world mein Zerodha ek leading online discount broker hai, par beginners bina real paisa risk kiye trading workflow aur brokerage software architecture nahi samajh paate. Is problem ko solve karne ke liye humne MERN stack mein ek full-stack simulation platform banaya hai.*
> *Hamare project mein teen decoupled apps hain: Frontend port 3000 par Bootstrap aur React Router ke saath public info, brokerage calculator, sample market strip, aur support portal deta hai; Dashboard port 3001 par React, Material UI, Axios, aur Chart.js ke saath protected trading terminal deta hai; aur Backend port 3002 par Express, Mongoose, bcryptjs, aur JWT ke saath saari business logic aur MongoDB database handle karta hai.*
> *Main features mein JWT authentication, live MongoDB-backed watchlist (search, add, remove), server-validated BUY aur SELL orders, weighted average holdings calculation, positions sync, order history, aur simulated funds management shamil hain. Saare prices aur cash clearly educational simulation hain—koi real exchange trade nahi hota."*

### 3. 5-Minute Presentation
> *(Start with 2-minute intro, then continue:)*
> *"Ab main aapko iska architecture, database, auth aur trading flow explain karta hoon:*
> *1. **Architecture:** Humne `frontend` aur `dashboard` ko real Zerodha (`zerodha.com` vs `kite.zerodha.com`) ki tarah separate rakha hai. Backend Express server layered architecture follow karta hai: `routes` → `middleware` → `controllers` → `services` → `models`.*
> *2. **Database:** MongoDB mein 6 collections hain—`users`, `stocks` (20 seeded symbols), `holdings`, `positions`, `orders`, aur `tickets`. `Holdings` aur `Positions` par `{ user, name }` compound unique index hai taaki ek user ke paas ek stock ki duplicate rows na banein.*
> *3. **Authentication:** Signup par `authService.js` password ko `bcryptjs` (10 salt rounds) se hash karta hai aur 7-day JWT issue karta hai. Frontend se dashboard par redirect karte waqt token URL fragment `#token=` se safely pass hota hai, jise `AuthContext.js` port 3001 ke `localStorage` mein save karke URL clean kar deta hai. Backend par `requireAuth` middleware har protected request par JWT verify karta hai.*
> *4. **Trading Flow:** Jab user BUY click karta hai, `BuyActionWindow.js` `POST /newOrder` bhejta hai. `tradeService.js` server par `StockModel` se quote uthata hai, MongoDB mein `$gte` condition ke saath atomically balance debit karta hai, weighted average cost calculate karke `Holdings` aur `Positions` update karta hai, aur `Orders` mein `FILLED` entry save karta hai—error aane par automatic rollback bhi karta hai."*

### 4. 10-Minute Detailed Presentation + Live Demo Guide

**Screen Demo Order (Exactly Kab Kya Dikhana Hai):**
1. **Show `http://localhost:3000` (Landing Page):** Navbar, Hero section, aur neeche scroll karke **Sample Market** strip dikhao (explain karo ki yeh `/market` aur `/stocks` API se aa raha hai). Phir **Pricing** tab par jakar interactive **Brokerage Calculator** dikhao, aur **Support** par ek sample ticket submit karke MongoDB persistence dikhao.
2. **Show Signup / Login (`/signup` or `/login`):** Ek demo account register karo (₹10,00,000 starting virtual cash dikhao) aur automatic redirect to `http://localhost:3001` dikhao.
3. **Show Dashboard (`http://localhost:3001`):** TopBar mein simulated `NIFTY 50` & `SENSEX`, Menu mein user initials & `SIMULATED` badge, aur Summary mein `₹10,00,000.00` balance dikhao.
4. **Show Watchlist (`WatchList.js`):** Search box mein `"INFY"` search karo, ek stock remove aur wapas `+ Add` karke dikhao, aur **Analytics** button par click karke `StockDetailModal` dikhao.
5. **Buy a Stock:** `INFY` par **Buy** click karo → `Qty = 2` enter karo → submit karo. Dikhao ki balance turant kam hua.
6. **Show Holdings, Positions & Orders:** **Holdings** tab par table, dynamically calculated total investment/P&L aur Chart.js **Bar graph** dikhao; **Positions** aur **Orders** tab par timestamped `BUY` `FILLED` order dikhao.
7. **Sell a Stock & Edge Cases:** `Holdings` ya `Watchlist` se `INFY` par **Sell** click karo → pehle zyada qty (e.g., `10`) daalkar error message dikhao, phir `Qty = 1` sell karke balance badhta hua aur holding qty `1` hota hua dikhao. **Funds** tab par ₹5,000 add/withdraw karke dikhao.
8. **Show Architecture & Database (`mongosh` / VS Code):** VS Code mein `backend/routes/appRoutes.js`, `backend/services/tradeService.js`, aur `backend/schemas/` dikhakar architecture & limitations wrap up karo.

**Full 10-Minute Speech Script (Hinglish):**
> *"Good morning respected Sir/Ma'am. Main aapke saamne apna 3rd-year B.Tech project **Zerodha Trading Simulation Platform** present kar raha hoon.*
>
> *Sabse pehle **Problem Statement & Objective**: Stock market seekhne wale students ko real paisa lagane se pehle trading terminal, portfolio P&L, aur order execution samajhne ke liye ek safe simulation chahiye hota hai. Saath hi software engineering perspective se yeh dikhana ki ek multi-app fintech platform mein authentication, atomic balance accounting, aur decoupled APIs kaise kaam karti hain—yeh hamara main objective tha.*
>
> *Ab **Tech Stack**: Frontend par React 18, React Router v6, Bootstrap 5, aur Fetch API hai. Dashboard par React 18, Material UI icons/tooltips, Chart.js (`react-chartjs-2`), aur Axios interceptors hain. Backend par Node.js, Express 4, Mongoose 8, `bcryptjs`, `jsonwebtoken`, aur `cors` hain, aur database ke liye MongoDB use hua hai.*
>
> *Ab **Architecture**: *(Mermaid diagram ya whiteboard par 3 boxes dikhao)* Port 3000 par Frontend public onboarding handle karta hai; Port 3001 par Dashboard authenticated trading handle karta hai; aur Port 3002 par Express Backend REST APIs serve karta hai. Backend ko humne Routes → Middleware → Controllers → Services → Models mein modular rakha hai taaki code clean aur maintainable rahe.*
>
> *Ab **Authentication & Database**: MongoDB mein 6 collections hain—`users`, `stocks`, `holdings`, `positions`, `orders`, aur `tickets`. Signup par password bcrypt se hash hota hai aur 7-day JWT banta hai. Cross-origin redirect mein `#token=` fragment se token Dashboard tak jaata hai aur har API call mein Axios interceptor `Authorization: Bearer <token>` header attach karta hai.*
>
> *Ab **Core Trading Logic (`tradeService.js`)**: Jab user BUY karta hai, backend stock ka quote server-side `StockModel` se fetch karta hai—client ki price par bharosa nahi karta. MongoDB ke atomic `$gte` filter se check hota hai ki balance kaafi hai ya nahi; balance debit hone ke baad weighted average cost calculate karke `Holdings` aur `Positions` update hote hain, aur `Orders` mein history save hoti hai. Agar beech mein koi error aaye toh rollback mechanism balance restore kar deta hai. SELL mein bhi isi tarah held quantity check hoti hai aur 0 shares hone par holding aur position cleanly remove ho jaati hain.*
>
> *Ab **Testing, Limitations & Future Scope**: Humne backend APIs, JWT security, watchlist, BUY/SELL edge cases, funds transfer, all 26 static assets, aur dono React production builds ko test karke verify kiya hai. Chrome DevTools automation host par enabled na hone ki wajah se automated browser click QA blocked raha, aur current version mein quotes/cash fixed educational simulations hain. Future mein hum ismein Socket.IO live price ticks, Limit/Stop-Loss orders, Redis caching, aur cloud deployment (Render + Vercel + Atlas) add kar sakte hain.*
>
> *Thank you Sir/Ma'am, ab main live demo dikhana chahunga aur aapke questions lene ke liye ready hoon."*


---

## PART 17: 60+ College Viva Questions and Answers (Hinglish + Project Connection + Follow-up)

### Category 1: Basic Questions (Q1–Q9)

**Q1. Full-stack development kya hoti hai aur tumhara project full-stack kaise hai?**
- **Hinglish Answer:** Full-stack matlab frontend (UI jo user dekhta hai), backend (server logic/APIs), aur database (permanent storage) teeno khud banana aur connect karna.
- **Project Connection:** Hamare project mein React (`frontend/` & `dashboard/`), Express/Node (`backend/`), aur MongoDB teeno connected hain.
- **Teacher Follow-up:** *Kya bina backend ke React app chal sakti thi?* → Sir, static website chal sakti thi, par login, password security, aur MongoDB mein order save karna bina backend ke secure nahi hota.

**Q2. React.js kya hai aur humne plain HTML/JS ke bajaye React kyun use kiya?**
- **Hinglish Answer:** React ek component-based JavaScript library hai jo Virtual DOM ke through fast UI updates deti hai.
- **Project Connection:** `LeftSection.js`, `RightSection.js`, `WatchList.js` jaise reusable components baar-baar use hote hain aur `revision` badalne par sirf zaroori data re-render hota hai.
- **Teacher Follow-up:** *Virtual DOM kya hota hai?* → Browser ke real DOM ki ek lightweight memory copy hoti hai; React sirf badle hue parts update karta hai.

**Q3. Node.js kya hai?**
- **Hinglish Answer:** Node.js ek JavaScript runtime environment hai (Chrome ke V8 engine par based) jo JavaScript ko browser ke bahar server par chalata hai.
- **Project Connection:** Hamara poora `backend/index.js` aur `scripts/run-cra.js` Node.js par chalta hai.
- **Teacher Follow-up:** *Node.js single-threaded hone par bhi fast kaise hai?* → Non-blocking asynchronous event loop ki wajah se jab MongoDB query wait karti hai toh server dusri requests handle karta rehta hai.

**Q4. Express.js kya hai?**
- **Hinglish Answer:** Express Node.js ka minimal web framework hai jo routing, middleware, aur JSON responses easy banata hai.
- **Project Connection:** `backend/index.js` aur `backend/routes/appRoutes.js` Express routers (`publicRouter`, `protectedRouter`) use karte hain.
- **Teacher Follow-up:** *Express ke bina HTTP server ban sakta hai?* → Haan Node ke `http` module se, par routing, CORS, aur JSON parsing manually likhne padte.

**Q5. MongoDB kya hai?**
- **Hinglish Answer:** MongoDB ek NoSQL document database hai jo data ko JSON-like BSON documents mein store karta hai.
- **Project Connection:** Hamare `users`, `stocks`, `holdings`, `positions`, `orders`, aur `tickets` collections MongoDB mein save hain.
- **Teacher Follow-up:** *MongoDB ka default port kya hota hai?* → `27017` (`mongodb://127.0.0.1:27017/zerodha`).

**Q6. API kya hoti hai?**
- **Hinglish Answer:** Application Programming Interface ek bridge/waiter hai jo do apps (jaise React aur Express) ko data exchange karne deta hai.
- **Project Connection:** `dashboard` `/allHoldings` aur `/newOrder` APIs ke zariye backend se baat karta hai.
- **Teacher Follow-up:** *Internal API aur external API mein kya farak hai?* → Hamari `/stocks` internal REST API hai jo hamare apne backend par hai; live NSE data fetch karna external third-party API hota.

**Q7. CRUD operations kya hote hain?**
- **Hinglish Answer:** Create, Read, Update, Delete—data ke chaar basic operations.
- **Project Connection:** `POST /newOrder` (Create order), `GET /allHoldings` (Read), `POST /funds` (Update balance), `DELETE /watchlist/:symbol` (Delete/remove symbol).
- **Teacher Follow-up:** *MongoDB mein full SELL par Delete kahan hota hai?* → `tradeService.sell()` mein jab `qty === 0` ho jaaye toh `HoldingsModel.deleteOne` aur `PositionsModel.deleteOne` chalte hain.

**Q8. `package.json` file kyun hoti hai?**
- **Hinglish Answer:** Yeh project ka ID card aur dependency manifest hai jisme scripts (`start`, `build`, `seed`) aur installed libraries listed hoti hain.
- **Project Connection:** `backend/package.json`, `dashboard/package.json`, aur `frontend/package.json` teeno apps ki apni dependencies rakhti hain.
- **Teacher Follow-up:** *`package-lock.json` kyun zaroori hai?* → Exact dependency versions lock karta hai taaki dusre machine par bhi same versions install hon.

**Q9. `.env` aur `.env.example` mein kya difference hai?**
- **Hinglish Answer:** `.env` mein real secrets (`MONGO_URL`, `JWT_SECRET`) hote hain aur woh `.gitignore` mein rehta hai; `.env.example` mein sirf variable names hote hain jo GitHub par push hote hain.
- **Project Connection:** `backend/.env` git-ignored hai aur `backend/.env.example` template hai.
- **Teacher Follow-up:** *Agar `.env` GitHub par push ho jaaye toh kya hoga?* → Database password aur `JWT_SECRET` leak ho jayenge aur koi bhi token forge kar sakta hai.

---

### Category 2: Frontend & Dashboard Questions (Q10–Q19)

**Q10. React Components kya hote hain?**
- **Hinglish Answer:** UI ke independent, reusable building blocks (JavaScript functions jo JSX return karte hain).
- **Project Connection:** `Navbar.js`, `Footer.js`, `WatchList.js`, `Holdings.js`, `StockDetailModal.js` sab functional components hain.
- **Teacher Follow-up:** *Functional vs Class components mein kya difference hai?* → Functional components Hooks (`useState`, `useEffect`) use karte hain aur zyada concise hote hain.

**Q11. Props kya hote hain?**
- **Hinglish Answer:** Parent component se child component ko pass kiya gaya read-only data (arguments ki tarah).
- **Project Connection:** `ProductsPage.js` `LeftSection` ko `productName="Kite"` aur `imageURL` props bhejta hai; `GeneralContext.js` `BuyActionWindow` ko `uid` aur `initialMode` props bhejta hai.
- **Teacher Follow-up:** *Kya child component props ko directly modify kar sakta hai?* → Nahi, props immutable (read-only) hote hain.

**Q12. State kya hoti hai aur `useState` kya karta hai?**
- **Hinglish Answer:** State component ki apni memory hoti hai; jab state change hoti hai toh React UI ko automatically re-render karta hai.
- **Project Connection:** `BuyActionWindow.js` mein `stockQuantity`, `mode`, `error`, `submitting` sab `useState` se manage hote hain.
- **Teacher Follow-up:** *Normal JS variable kyun nahi use karte?* → Normal variable change hone par React re-render trigger nahi karta.

**Q13. `useEffect` hook kyun use karte hain?**
- **Hinglish Answer:** Component mount hone par ya dependency change hone par API calls jaise side effects chalane ke liye.
- **Project Connection:** `Holdings.js` mein `useEffect(() => { api.get("/allHoldings")... }, [revision])` har order ke baad naya data laata hai.
- **Teacher Follow-up:** *Empty `[]` vs `[revision]` dependency array mein kya farak hai?* → `[]` sirf mount par 1 baar chalta hai; `[revision]` tab bhi chalta hai jab `revision` increment hota hai.

**Q14. React Router kya karta hai?**
- **Hinglish Answer:** Browser URL ke hisaab se bina page reload kiye alag components render karta hai (SPA routing).
- **Project Connection:** `frontend/src/index.js` (`/`, `/signup`, `/pricing`) aur `dashboard/src/components/Dashboard.js` (`/orders`, `/holdings`, `/funds`) mein use hua hai.
- **Teacher Follow-up:** *Production Vercel par deep route refresh karne par 404 na aaye iske liye kya kiya?* → `frontend/vercel.json` aur `dashboard/vercel.json` mein `"/(.*)" -> "/index.html"` SPA rewrite add kiya.

**Q15. `useContext` hook is project mein kahan use hua hai?**
- **Hinglish Answer:** Prop drilling (har level par props pass karna) se bachne ke liye global data share karne ko.
- **Project Connection:** `AuthContext.js` (`useAuth()`) user session aur `bump()` har jagah deta hai; `GeneralContext.js` Buy/Sell aur Stock Detail modals control karta hai.
- **Teacher Follow-up:** *Agar `AuthContext` na hota toh kya dikkat hoti?* → `TopBar`, `Menu`, `WatchList`, `Summary`, `Funds` sabko parent se props pass karne padte aur sync mushkil hota.

**Q16. `frontend` mein `fetch` aur `dashboard` mein `axios` kyun use hua?**
- **Hinglish Answer:** `frontend` mein simple public requests ke liye lightweight built-in `fetch` (`frontend/src/api.js`) kaafi hai, jabki `dashboard` mein har request par JWT attach karne aur `401` handle karne ke liye `axios` interceptors (`dashboard/src/api.js`) bahut clean padte hain.
- **Teacher Follow-up:** *Axios interceptor ka fayda kya hai?* → Har component mein manually `Authorization` header aur `401` redirect code repeat nahi karna padta.

**Q17. `useMemo` kahan use hua hai aur kyun?**
- **Hinglish Answer:** Expensive calculation/filtering ko memoize karne ke liye taaki unnecessary re-computation na ho.
- **Project Connection:** `WatchList.js` mein `visibleWatchlist` / `addableStocks` aur `CreateTicket.js` mein `visibleTopics` search filter ke liye use hua hai.
- **Teacher Follow-up:** *Kya har variable par `useMemo` lagana chahiye?* → Nahi, sirf filtering/sorting lists ya costly computations par.

**Q18. Node.js v25 par `SecurityError: Cannot initialize local storage` kyun aaya aur kaise fix kiya?**
- **Hinglish Answer:** Node 25 mein experimental `global.localStorage` getter bina `--localstorage-file` ke error deta hai jab `react-scripts 5` / Webpack build run hota hai.
- **Project Connection:** `frontend/scripts/run-cra.js` aur `dashboard/scripts/run-cra.js` Node version check karke `>= 25` par `--no-webstorage` add karte hain aur Node 20 LTS ko untouched chhodte hain.
- **Teacher Follow-up:** *Direct `package.json` mein `--no-webstorage` kyun nahi likha?* → Kyunki Node 20 LTS (jaise Vercel cloud build) unknown flag par fail ho jaata.

**Q19. Chart.js dashboard mein kaise data dikhata hai?**
- **Hinglish Answer:** `react-chartjs-2` Canvas par interactive charts render karta hai.
- **Project Connection:** `DoughnoutChart.js` `WatchList.js` ki prices dikhata hai aur `VerticalGraph.js` `Holdings.js` mein Invested vs. Current Value bar chart dikhata hai.
- **Teacher Follow-up:** *Chart data update kaise hota hai?* → Jab `allHoldings` state change hoti hai, naya `data` object `VerticalGraph` ko pass hokar chart redraw karta hai.

---

### Category 3: Backend Questions (Q20–Q29)

**Q20. Middleware kya hota hai?**
- **Hinglish Answer:** Request aur route handler ke beech chalne wala function jo `req`/`res` inspect, modify, ya block kar sakta hai.
- **Project Connection:** `cors()`, `bodyParser.json()`, `requireAuth` (`backend/middleware/auth.js`), aur global error handler (`backend/index.js`).
- **Teacher Follow-up:** *Middleware mein `next()` call karna kyun zaroori hai?* → Agar `next()` ya `res.send()` call nahi hoga toh request hang ho jayegi.

**Q21. Routes, Controllers aur Services ko alag rakhne ka fayda kya hai?**
- **Hinglish Answer:** **Separation of Concerns**—Routes URL match karte hain (`appRoutes.js`), Controllers HTTP input/output dekhte hain (`appController.js`), aur Services core logic chalati hain (`tradeService.js`, `authService.js`).
- **Project Connection:** Kal agar REST ki jagah WebSocket ya CLI se `placeOrder` chalana ho toh `tradeService` bina HTTP code ke reuse ho sakti hai.
- **Teacher Follow-up:** *Sab kuch `index.js` mein likhte toh kya hota?* → Code messy hota, debug aur test karna mushkil ho jaata.

**Q22. REST API kya hai?**
- **Hinglish Answer:** Representational State Transfer—stateless HTTP architecture jahan har resource URL se identify hota hai aur JSON exchange hota hai.
- **Project Connection:** `GET /stocks`, `POST /newOrder`, `DELETE /watchlist/:symbol` REST conventions follow karte hain.
- **Teacher Follow-up:** *REST stateless kyun hota hai?* → Server client ki session memory nahi rakhta; har request mein poori auth info (JWT) aati hai.

**Q23. CORS kya hai aur hamare project mein kaise configured hai?**
- **Hinglish Answer:** Cross-Origin Resource Sharing browser ko allow karta hai ki port `3000` aur `3001` backend port `3002` ko call kar sakein.
- **Project Connection:** `backend/index.js` `process.env.CORS_ORIGIN` ko comma-split karke allowed origins list banata hai.
- **Teacher Follow-up:** *Production mein `origin: "*"` kyun avoid karte hain?* → Taaki koi random third-party website tumhare API ko browser se hit na kar sake.

**Q24. HTTP Status Codes kaunse use hue hain hamare project mein?**
- **Hinglish Answer:** `200` (OK), `201` (Created: signup, order, ticket), `400` (Bad input / insufficient cash / oversell), `401` (Missing/invalid JWT or bad login), `404` (Missing route or stock), `409` (Duplicate email), `500` (Server error), `503` (DB disconnected).
- **Project Connection:** `httpError(status, message)` + `index.js` error middleware in codes ko return karte hain.
- **Teacher Follow-up:** *`401` aur `403` mein kya antar hai?* → `401` matlab unauthenticated (login/token galat); `403` matlab authenticated par permission nahi.

**Q25. `asyncHandler` (`backend/utils/httpError.js`) ka kya kaam hai?**
- **Hinglish Answer:** Express 4 mein `async` function ka error automatically error middleware tak nahi pahunchta; `asyncHandler` `Promise.resolve(...).catch(next)` lagakar har error Express error handler ko bhej deta hai.
- **Project Connection:** `appController.js` ke saare 15 controller functions `asyncHandler` mein wrapped hain.
- **Teacher Follow-up:** *Iske bina har controller mein kya likhna padta?* → Har function mein `try { ... } catch (err) { next(err); }` repeat karna padta.

**Q26. `bodyParser.json({ limit: "100kb" })` aur fallback middleware kyun lagaya gaya?**
- **Hinglish Answer:** JSON request body parse karne ke liye, 100kb size cap se huge-payload attack rokne ke liye, aur fallback middleware se non-JSON POST par `req.body` ko `{}` rakhne ke liye taaki `500` TypeError na aaye.
- **Project Connection:** `backend/index.js` lines 28–34; QA test mein non-JSON POST par `400` verify hua.
- **Teacher Follow-up:** *Express ke new versions mein built-in alternative kya hai?* → `express.json({ limit: "100kb" })`.

**Q27. `EADDRINUSE` error kya hota hai aur `backend/index.js` ise kaise handle karta hai?**
- **Hinglish Answer:** Jab ek port (jaise `3002`) par pehle se koi server chal raha ho aur dusra server wahi port lena chahe.
- **Project Connection:** `server.on("error")` clear message print karke `mongoose.disconnect()` ke saath exit karta hai, aur `SIGINT`/`SIGTERM` Ctrl+C par port cleanly release karte hain.
- **Teacher Follow-up:** *Pehle se chal rahe process ko kaise check karoge?* → `netstat -ano | findstr :3002` se PID nikal kar `Win32_Process` se verify karke.

**Q28. `GET /health` endpoint kyun banaya gaya?**
- **Hinglish Answer:** Quick check karne ke liye ki server zinda hai aur MongoDB connected hai (`readyState === 1`).
- **Project Connection:** `render.yaml` mein `healthCheckPath: /health` set hai taaki Render deploy ke waqt app health verify kare.
- **Teacher Follow-up:** *Agar MongoDB down ho toh `/health` kya status code dega?* → `503 Service Unavailable` aur `dbConnected: false`.

**Q29. `backend` mein startup fail-fast validation kya hai?**
- **Hinglish Answer:** `startServer()` server start karne se pehle check karta hai ki `MONGO_URL` aur `JWT_SECRET` set hain; missing hone par turant exit hota hai.
- **Project Connection:** `backend/index.js` lines 76–83.
- **Teacher Follow-up:** *Agar `JWT_SECRET` ko default fallback `"secret123"` dete toh kya problem hoti?* → Production mein secret bhoolne par insecure default key use ho jaati.

---

### Category 4: Database Questions (Q30–Q38)

**Q30. MongoDB kyun use kiya SQL (MySQL/PostgreSQL) ke bajaye?**
- **Hinglish Answer:** MERN stack mein end-to-end JSON format rehta hai, `UserSchema` mein `watchlist: [String]` array directly store hota hai, aur schema evolve karna easy hai.
- **Project Connection:** `UserSchema.js` watchlist array aur flexible simulated stock/order documents.
- **Teacher Follow-up:** *Agar real banking/exchange ledger banana ho toh kya better hoga?* → ACID transactions ke liye PostgreSQL ya MongoDB Replica Set multi-document transactions.

**Q31. Mongoose kya hai aur raw MongoDB driver se better kyun hai?**
- **Hinglish Answer:** Mongoose schema definition, field validation (`required`, `unique`, `trim`), type casting, aur clean helper methods (`findOneAndUpdate`) deta hai.
- **Project Connection:** `backend/schemas/` aur `backend/model/` saare Mongoose par hain.
- **Teacher Follow-up:** *Schema aur Model mein difference?* → Schema structure rulebook hai; Model usse database queries run karne wala class/object hai.

**Q32. Collection aur Document kya hote hain?**
- **Hinglish Answer:** Collection records ka group hai (SQL Table jaisa), aur Document ek single JSON-like record hai (SQL Row jaisa).
- **Project Connection:** `users`, `stocks`, `holdings`, `positions`, `orders`, `tickets` collections hain.
- **Teacher Follow-up:** *Mongoose model name `"holding"` se collection name kya banta hai?* → Mongoose automatically pluralize karke `holdings` banata hai.

**Q33. User records aur Trading records (`holdings`, `positions`, `orders`) kaise linked hain?**
- **Hinglish Answer:** Har `Holding`, `Position`, aur `Order` document mein `user: { type: Schema.Types.ObjectId, ref: "User", index: true }` field hai jo `users._id` ko refer karta hai (1-to-Many relationship).
- **Project Connection:** `HoldingsSchema.js`, `PositionsSchema.js`, `OrdersSchema.js`.
- **Teacher Follow-up:** *Har query mein `user: userId` filter lagana kyun zaroori hai?* → Taaki User A kabhi User B ke holdings ya orders na dekh sake (authorization isolation).

**Q34. Compound Unique Index `{ user: 1, name: 1 }` kya karta hai?**
- **Hinglish Answer:** Ek hi user ke liye same stock symbol (`name`) ki do alag rows banne se DB level par rokta hai aur fast lookup deta hai.
- **Project Connection:** `HoldingsSchema.js` line 14 aur `PositionsSchema.js` line 15.
- **Teacher Follow-up:** *Kya do alag users ke paas `INFY` holding ho sakti hai?* → Haan, kyunki pair `(user, name)` unique hai, sirf `name` nahi.

**Q35. `seed.js` kaise kaam karta hai aur baar-baar chalane par duplicate data kyun nahi banta?**
- **Hinglish Answer:** `seedIfEmpty()` pehle `StockModel.countDocuments()` check karta hai aur sirf tab `insertMany(stocks)` karta hai jab count `0` ho (**idempotent**).
- **Project Connection:** `backend/seed.js` startup par bhi chalta hai aur `npm run seed` se bhi.
- **Teacher Follow-up:** *Agar count > 0 ho toh kya hoga?* → Seed skip ho jaata hai aur existing data safe rehta hai.

**Q36. `enrichRows()` mein N+1 query problem kaise avoid ki gayi?**
- **Hinglish Answer:** Loop mein har holding ke liye alag `StockModel.findOne` chalane ke bajaye, ek hi baar `StockModel.find({ symbol: { $in: symbols } })` chala kar `Map` mein store kiya gaya.
- **Project Connection:** `backend/services/tradeService.js` lines 29–42.
- **Teacher Follow-up:** *Isse performance par kya asar padta hai?* → 50 holdings par 50 DB round-trips ke bajaye sirf 1 query lagti hai.

**Q37. `OrdersSchema` mein `{ timestamps: true }` kyun diya hai?**
- **Hinglish Answer:** Mongoose automatically `createdAt` aur `updatedAt` fields add aur maintain karta hai.
- **Project Connection:** `listOrders()` `sort({ createdAt: -1 })` se newest orders upar dikhata hai aur `Orders.js` UI mein time render hota hai.
- **Teacher Follow-up:** *`Orders` mein `status` default `"FILLED"` kyun hai?* → Simulated market orders immediately fill ho jaate hain.

**Q38. `UserSchema` mein `email` par `lowercase: true` aur `trim: true` kyun hai?**
- **Hinglish Answer:** Taaki `"User@Gmail.com "` aur `"user@gmail.com"` same account maane jayein aur duplicate signup bug na ho.
- **Project Connection:** `UserSchema.js` aur `authService.js`.
- **Teacher Follow-up:** *Duplicate email par MongoDB kaunsa error code deta hai?* → `11000`, jise `index.js` `409 Conflict` mein convert karta hai.

---

### Category 5: Authentication Questions (Q39–Q45)

**Q39. JWT (JSON Web Token) kya hota hai aur iske 3 parts kaunse hain?**
- **Hinglish Answer:** JWT ek digitally signed compact token hai jisme `Header.Payload.Signature` hote hain.
- **Project Connection:** Hamare JWT payload mein `{ id: user._id }` hota hai (`7d` expiry) jo `JWT_SECRET` se signed hai.
- **Teacher Follow-up:** *Kya JWT encrypted hota hai?* → Nahi, Header aur Payload Base64URL encoded hote hain (padhe ja sakte hain), par Signature bina secret ke tamper nahi ho sakta—isliye payload mein password nahi rakhte.

**Q40. Passwords database mein hash karke kyun rakhte hain?**
- **Hinglish Answer:** Agar kabhi database leak ho jaaye toh attacker asli passwords na padh sake. Hashing one-way hoti hai (decrypt nahi hoti).
- **Project Connection:** `authService.js` mein `bcrypt.hash(password, 10)` aur `bcrypt.compare`.
- **Teacher Follow-up:** *Encryption aur Hashing mein kya difference hai?* → Encryption two-way hai (key se decrypt ho sakta hai); Hashing one-way hai.

**Q41. `bcryptjs` mein Salt Rounds (`10`) kya hote hain?**
- **Hinglish Answer:** Salt ek random string hai jo hash karne se pehle password mein jodi jaati hai, aur `10` cost factor (`2^10` iterations) batata hai ki hashing kitni slow/secure hogi.
- **Project Connection:** `bcrypt.hash(password, 10)` in `authService.js`.
- **Teacher Follow-up:** *Agar do users ka password `"Password123"` ho toh kya dono ka hash same hoga?* → Nahi, random salt ki wajah se dono hashes alag honge.

**Q42. Protected routes kaise kaam karte hain?**
- **Hinglish Answer:** `appRoutes.js` mein `protectedRouter.use(requireAuth)` lagane se pehle `auth.js` middleware token verify karta hai, tabhi request controller tak jaati hai.
- **Project Connection:** `/watchlist`, `/allHoldings`, `/newOrder`, `/portfolio`, `/funds` sab protected hain.
- **Teacher Follow-up:** *Frontend par `RequireAuth` ke baad bhi backend par `requireAuth` kyun zaroori hai?* → Kyunki koi bhi Postman/curl se frontend bypass karke seedha API hit kar sakta hai.

**Q43. `#token=` hash handoff kyun use kiya gaya aur yeh kaise kaam karta hai?**
- **Hinglish Answer:** `frontend` (`:3000`) aur `dashboard` (`:3001`) alag origins hain isliye `localStorage` share nahi karte. Login par frontend URL hash `#token=<JWT>` bhejta hai, `AuthContext.js` use `:3001` mein save karke URL clean kar deta hai.
- **Project Connection:** `frontend/src/api.js` (`dashboardHref`) aur `dashboard/src/components/AuthContext.js` (`readHashToken`).
- **Teacher Follow-up:** *`?token=` query param ki jagah `#token=` fragment kyun use kiya?* → Fragment server access logs mein send nahi hota.

**Q44. Logout kaise kaam karta hai?**
- **Hinglish Answer:** `localStorage` se `zerodha_sim_token` remove karke React state `user` ko `null` kar diya jaata hai aur user `/login` par redirect hota hai.
- **Project Connection:** `Menu.js` (`logout()`) aur `Navbar.js` (`clearToken()`).
- **Teacher Follow-up:** *Stateless JWT logout ki limitation kya hai?* → Agar kisi ne token copy kar liya ho toh server-side blacklist ke bina woh expiry (`7d`) tak valid rehta hai.

**Q45. Login mein wrong email aur wrong password dono par same message `"Email or password is incorrect."` kyun dikhate hain?**
- **Hinglish Answer:** **Account Enumeration** attack rokne ke liye—taaki attacker ko yeh pata na chale ki kaunsa email registered hai aur kaunsa nahi.
- **Project Connection:** `authService.js` lines 75 & 80.
- **Teacher Follow-up:** *Status code kaunsa return hota hai?* → `401 Unauthorized`.

---

### Category 6: Trading Logic Questions (Q46–Q53)

**Q46. BUY workflow internally kaise kaam karta hai?**
- **Hinglish Answer:** Server `StockModel` se quote laata hai, `qty * price` nikalta hai, atomically `balance >= value` check karke debit karta hai, weighted average ke saath holding & position update karta hai, aur order save karta hai.
- **Project Connection:** `BuyActionWindow.js` → `POST /newOrder` → `tradeService.buy()`.
- **Teacher Follow-up:** *Stock price client se kyun nahi lete?* → Client DevTools se price ₹1 kar sakta hai; server-authoritative pricing fraud rokti hai.

**Q47. SELL workflow internally kaise kaam karta hai?**
- **Hinglish Answer:** Server atomically check karta hai ki user ke paas `qty >= sellQty` shares hain, holdings decrement karta hai (`0` hone par delete), order log karta hai, aur `value` balance mein credit karta hai.
- **Project Connection:** `tradeService.sell()`.
- **Teacher Follow-up:** *Short-selling allowed hai kya?* → Nahi, user sirf wahi shares bech sakta hai jo uski Holdings mein hain.

**Q48. Balance aur P&L kaise calculate hote hain?**
- **Hinglish Answer:** `investment = sum(avg * qty)`, `currentValue = sum(price * qty)`, `pnl = currentValue - investment`, aur `totalAccountValue = balance + currentValue`.
- **Project Connection:** `tradeService.portfolio()` aur `Holdings.js`.
- **Teacher Follow-up:** *Paisa round karne ke liye `roundMoney()` kyun banaya?* → JavaScript floating-point quirks (`0.1 + 0.2 = 0.30000000000000004`) ko 2 decimals par clean rakhne ke liye.

**Q49. Multiple BUY orders par Holding ka `avg` price kaise change hota hai?**
- **Hinglish Answer:** Weighted average formula: `((oldAvg * oldQty) + (newPrice * newQty)) / (oldQty + newQty)`.
- **Project Connection:** `tradeService.js` line 123.
- **Teacher Follow-up:** *Kya partial SELL karne par `avg` buy price badalta hai?* → Nahi, accounting mein buy average cost same rehta hai, sirf `qty` kam hoti hai.

**Q50. Atomic update kya hota hai aur do simultaneous BUY requests aayein toh kya hoga?**
- **Hinglish Answer:** Atomic update ek single indivisible DB operation hai. `findOneAndUpdate({ _id, balance: { $gte: value } }, { $inc: { balance: -value } })` MongoDB document lock par chalta hai—toh agar balance ₹5,000 hai aur do ₹4,000 BUY requests ek saath aayein, toh sirf pehli pass hogi aur dusri fail hokar `400 Insufficient balance` degi!
- **Project Connection:** `tradeService.buy()` aur `tradeService.sell()` dono `$gte` atomic filter use karte hain.
- **Teacher Follow-up:** *Agar pehle `findById` aur phir `save()` karte toh kya bug hota?* → Time-of-check to time-of-use (**TOCTOU**) race condition se negative balance ho sakta tha!

**Q51. Compensating Rollback mechanism kaise kaam karta hai?**
- **Hinglish Answer:** Agar balance debit hone ke baad `OrdersModel.create` fail ho jaaye, toh `catch` block `UserModel` ka balance wapas credit aur holding snapshot restore kar deta hai taaki data corrupt na ho.
- **Project Connection:** `tradeService.js` lines 145–157 aur 211–227.
- **Teacher Follow-up:** *Isse bhi strong DB-native tarika kaunsa hai?* → MongoDB Replica Set multi-document ACID transactions (`session.withTransaction`).

**Q52. Funds (`ADD` / `WITHDRAW`) mein kya validation hai?**
- **Hinglish Answer:** Action `ADD`/`WITHDRAW` hona chahiye, amount `> 0` aur `<= 10,00,000` per transfer, aur withdraw karte waqt `balance >= amount` atomic check hota hai.
- **Project Connection:** `Funds.js` → `POST /funds` → `tradeService.transferFunds()`.
- **Teacher Follow-up:** *Kya yahan koi real UPI gateway call hota hai?* → Nahi, yeh simulated virtual cash ledger hai.

**Q53. Watchlist mein duplicate symbol ya 50+ symbols add karne ki koshish ho toh kya hota hai?**
- **Hinglish Answer:** `marketService.addToWatchlist` duplicate hone par bina add kiye current watchlist return karta hai (idempotent), aur 50 limit par `400 Watchlist is limited to 50 symbols` error deta hai.
- **Project Connection:** `backend/services/marketService.js` lines 58–63.
- **Teacher Follow-up:** *Agar koi invalid symbol bheje toh?* → `StockModel.findOne` fail hokar `400` return karta hai.

---

### Category 7: Architecture & Advanced Questions (Q54–Q62)

**Q54. `frontend` aur `dashboard` ko alag React apps kyun rakha gaya?**
- **Hinglish Answer:** Public marketing pages SEO/lightweight honi chahiye jabki trading terminal heavy (`MUI`, `Chart.js`) aur auth-protected hota hai. Alag deploy karne se ek ko update karne par dusre par impact nahi padta.
- **Project Connection:** `frontend` (`:3000`) aur `dashboard` (`:3001`) with separate `vercel.json`.
- **Teacher Follow-up:** *Is separation ka ek disadvantage batao?* → Cross-origin token handoff (`#token=`) aur CORS config manage karna padta hai.

**Q55. Is architecture ko production mein high traffic ke liye kaise scale karoge?**
- **Hinglish Answer:** Backend stateless JWT use karta hai toh multiple Express instances load balancer ke peeche chal sakte hain; `/stocks` ke liye Redis cache, live ticks ke liye Socket.IO + Redis Pub/Sub, aur MongoDB sharding/read replicas add kar sakte hain.
- **Project Connection:** Stateless `middleware/auth.js` horizontal scaling ready hai.
- **Teacher Follow-up:** *Abhi sticky sessions kyun nahi chahiye?* → Kyunki session state server RAM mein nahi, JWT aur MongoDB mein hai.

**Q56. Is project ki main security limitations kya hain?**
- **Hinglish Answer:** `localStorage` XSS risk, no rate-limiting (`express-rate-limit`) on login/signup, no `helmet` headers, aur stateless logout (no token revocation list).
- **Project Connection:** Educational demo ke liye clean hai, par production fintech mein `HttpOnly` cookies + rate limiter + 2FA zaroori honge.
- **Teacher Follow-up:** *NoSQL injection se kaise bachav hai?* → Inputs `String(...)` aur `Number(...)` se explicitly sanitize/cast hote hain (`authService.js`, `tradeService.js`) taaki `$ne`/`$gt` objects query mein na jayein.

**Q57. Orders, Holdings, aur Positions ke beech consistency kaise maintain hoti hai?**
- **Hinglish Answer:** Teeno ek hi service function (`buy` / `sell`) ke andar sequential atomic steps + `syncPosition` + compensating rollback se update hote hain, aur UI `revision` bump se sab ek saath refresh hote hain.
- **Project Connection:** `tradeService.js` + `AuthContext.js` (`bump()`).
- **Teacher Follow-up:** *Agar `Holdings` update ho aur `Orders` save na ho toh?* → `catch` block holding aur balance dono revert kar deta hai.

**Q58. Agar real-time live stock prices laani hon toh architecture mein kya change karoge?**
- **Hinglish Answer:** Backend mein `Socket.IO` server add karke tick updates emit karenge (ya external market feed subscribe karenge), aur `WatchList.js` / `Holdings.js` mein socket listener lagakar state update karenge.
- **Project Connection:** Abhi `Stocks` MongoDB se one-time `GET` se aate hain.
- **Teacher Follow-up:** *Polling (`setInterval`) vs WebSocket mein kaunsa better hai?* → WebSocket bidirectional low-latency hai aur baar-baar HTTP headers nahi bhejta.

**Q59. Input validation dono jagah (Frontend aur Backend) kyun lagayi gayi?**
- **Hinglish Answer:** Frontend validation instant UX feedback deti hai bina network round-trip ke; Backend validation asli security hai kyunki koi bhi curl/Postman se frontend skip kar sakta hai.
- **Project Connection:** `BuyActionWindow.js` aur `tradeService.js` dono qty aur balance validate karte hain.
- **Teacher Follow-up:** *Agar sirf frontend par validation ho toh kya hoga?* → Koi bhi API call karke negative quantity ya infinite balance exploit kar sakta hai.

**Q60. `backend/package.json` se `passport` packages kyun hataye gaye?**
- **Hinglish Answer:** Audit mein check kiya gaya ki auth `bcryptjs` + `jsonwebtoken` se implemented hai aur `passport` kahin import hi nahi tha—unused dependencies hatane se security vulnerabilities (`0`) aur bundle bloat kam hua.
- **Project Connection:** `backend/package.json` audit in Phase 4.
- **Teacher Follow-up:** *Passport vs JWT mein kya difference hai?* → Passport ek authentication middleware framework hai (sessions/OAuth ke liye), jabki `jsonwebtoken` lightweight stateless tokens sign/verify karta hai.

**Q61. `dashboard/src/data/data.js` file project mein kya kar rahi hai?**
- **Hinglish Answer:** Yeh starter template ki legacy static file hai; ab koi component isse import nahi karta kyunki watchlist, holdings, aur positions sab MongoDB APIs se aate hain.
- **Project Connection:** `WatchList.js`, `Holdings.js`, `Positions.js` ab `api.get(...)` use karte hain.
- **Teacher Follow-up:** *Tumhe kaise confirm hua ki yeh unused hai?* → `git grep "data/data"` run karke verify kiya ki zero imports bache hain.

**Q62. Next version mein tum sabse pehle kaunse 3 improvements karoge?**
- **Hinglish Answer:** (1) Limit & Stop-Loss orders with pending order matching, (2) Socket.IO live simulated price ticks, aur (3) `express-rate-limit` + `HttpOnly` cookie auth + Jest/Playwright automated tests.
- **Project Connection:** Directly `tradeService.js`, `marketService.js`, aur `auth.js` ko extend karke bina architecture tode add ho sakte hain.
- **Teacher Follow-up:** *Kya in changes ke liye database badalna padega?* → Nahi, MongoDB mein `OrdersSchema` mein `limitPrice` aur `PENDING` status add karke extend ho jayega.

---

## PART 18: Final Quick Revision Sheet (15-Minute Pre-Viva Cheat Sheet)

1. **Project Intro (5 Lines):** Full-stack Zerodha-inspired Stock Trading Simulation Platform (MERN stack). Users public site (`:3000`) par info dekhkar signup/login karte hain, ₹10,00,000 simulated virtual cash paate hain, aur authenticated Kite dashboard (`:3001`) par watchlist, stock analytics, BUY/SELL orders, Holdings/Positions, Chart.js graphs, Order History, aur Funds manage karte hain—sab Express REST API (`:3002`) aur MongoDB mein persist hota hai.
2. **Tech Stack:** React 18, React Router v6, Bootstrap 5.3, MUI v5, Chart.js, Axios, Fetch API, Node.js, Express 4, Mongoose 8, MongoDB, `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv`.
3. **3 Ports:** Frontend `http://localhost:3000` | Dashboard `http://localhost:3001` | Backend `http://localhost:3002`.
4. **Main Folders:** `frontend/` (Landing + Auth), `dashboard/` (Trading Terminal), `backend/` (`routes`, `controllers`, `services`, `middleware`, `schemas`, `model`, `seed.js`).
5. **Key Files:** `backend/index.js`, `routes/appRoutes.js`, `middleware/auth.js`, `services/authService.js`, `services/tradeService.js`, `services/marketService.js`, `dashboard/src/api.js`, `AuthContext.js`, `WatchList.js`, `BuyActionWindow.js`, `frontend/src/api.js`.
6. **6 MongoDB Collections (`zerodha`):** `users`, `stocks` (20 seeded), `holdings` (`{user,name}` unique), `positions` (`{user,name}` unique), `orders`, `tickets`.
7. **Key APIs:** Public: `/health`, `/auth/signup`, `/auth/login`, `/stocks`, `/stocks/:symbol`, `/market`, `/support/tickets`. Protected (JWT): `/auth/me`, `/watchlist`, `/allHoldings`, `/allPositions`, `/allOrders`, `/newOrder`, `/portfolio`, `/funds`.
8. **JWT Flow:** Signup/Login → `bcrypt` hash/check → 7d JWT → `:3001/#token=` handoff → `localStorage` → Axios `Bearer` header → `requireAuth` `jwt.verify` → `req.userId`.
9. **Buy/Sell Flow:** `BuyActionWindow` → `POST /newOrder` → Server price (`StockModel`) → Atomic `$gte` balance/qty check → Weighted avg / Holding + Position sync → `OrdersModel` (`FILLED`) → Rollback on error → `refreshUser()` + `bump()` refreshes UI.
10. **Start Commands (`C:\Users\jayan\Desktop\Zerodha Submit\Zerodha`):** `npm --prefix backend run seed`, then 3 terminals: `cd backend && npm start`, `cd dashboard && npm start`, `cd frontend && npm start`.
11. **Implemented vs Simulated:** Auth, JWT, Watchlist CRUD, BUY/SELL validation & accounting, Charts, Funds API, Support Tickets = **Implemented**; 20 stock quotes, NIFTY/SENSEX, ₹10L virtual cash, instant fills = **Simulated**; Live NSE WebSockets, Limit orders, Real UPI = **Not Implemented**.
12. **Top 20 Most Likely Teacher Questions:**
    1. Zerodha aur tumhare clone mein kya difference hai?
    2. Teen alag apps (`3000`, `3001`, `3002`) kyun banayi hain?
    3. `frontend` se `dashboard` par login token kaise jaata hai (`#token=`)?
    4. Agar bina token ke `/allHoldings` hit karein toh kya hoga (`401`)?
    5. `bcrypt` kyun use kiya aur salt rounds kya hain?
    6. JWT kya hota hai aur expire hone par kya hota hai?
    7. BUY karte waqt price frontend se kyun nahi lete?
    8. Do BUY requests ek saath aayein toh balance negative kyun nahi hota (atomic `$gte`)?
    9. Weighted average buy price kaise calculate hota hai?
    10. Partial SELL vs Full SELL mein Holdings/Positions mein kya hota hai?
    11. Rollback mechanism kaise kaam karta hai?
    12. MongoDB collections aur unique compound index `{ user: 1, name: 1 }` samjhao.
    13. N+1 query problem `enrichRows()` mein kaise solve ki?
    14. Routes, Controllers, Services, aur Models ka separation samjhao.
    15. `asyncHandler` aur error middleware kaise kaam karte hain?
    16. CORS kya hai aur kahan configured hai?
    17. `revision` / `bump()` se poora dashboard auto-refresh kaise hota hai?
    18. Node 25 par `localStorage` error kaise solve hua (`scripts/run-cra.js`)?
    19. Live NSE feed aur real payments kahan hain? (Honestly bolo: simulated hain!)
    20. Next version mein kya improvements karoge?
