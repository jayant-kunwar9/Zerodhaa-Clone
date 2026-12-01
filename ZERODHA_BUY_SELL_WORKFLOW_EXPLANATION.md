# Zerodha Clone — Internal Working of BUY & SELL Workflows (Code-Traced Guide)

> **Document Purpose:** Yeh guide tumhare actual repository (`C:\Users\jayan\Desktop\Zerodha Submit\Zerodha`) ke real files, function names, API routes, aur MongoDB schemas ko trace karke batati hai ki jab user **BUY** ya **SELL** click karta hai toh React se lekar Express, JWT, aur MongoDB tak kya-kya hota hai.
>
> **Simulation Note:** Is project mein market prices (`20` sample stocks in `backend/data/stocks.js`), ₹10,00,000 starting cash (`STARTING_BALANCE` in `backend/schemas/UserSchema.js`), aur order execution (`status: "FILLED"`) **educational simulation** hain—koi real NSE/BSE order ya real money transfer nahi hota.

---

## Table of Contents
1. [PART 1: Complete BUY Workflow (Step-by-Step Code Trace)](#part-1-complete-buy-workflow-step-by-step-code-trace)
2. [PART 2: Database Changes During BUY](#part-2-database-changes-during-buy)
3. [PART 3: Complete SELL Workflow (Step-by-Step Code Trace)](#part-3-complete-sell-workflow-step-by-step-code-trace)
4. [PART 4: BUY vs SELL Comparison](#part-4-buy-vs-sell-comparison)
5. [PART 5: All Database Operations Explained](#part-5-all-database-operations-explained)
6. [PART 6: Important Technical Concepts Used](#part-6-important-technical-concepts-used)
7. [PART 7: All Error Cases & Layer-by-Layer Handling](#part-7-all-error-cases--layer-by-layer-handling)
8. [PART 8: Complete Mermaid Flow Diagrams](#part-8-complete-mermaid-flow-diagrams)
9. [PART 9: File-by-File Responsibility Table](#part-9-file-by-file-responsibility-table)
10. [PART 10: Teacher Presentation Script & 26 BUY/SELL Viva Q&A](#part-10-teacher-presentation-script--26-buysell-viva-qa)

---

## PART 1: Complete BUY Workflow (Step-by-Step Code Trace)

**Practical Example:** User ke account mein **₹10,00,000** simulated cash hai, aur woh **INFY** ke **2 shares** (sample price **₹1,555.45**) buy karna chahta hai.

### Step 1–2: User Dashboard par INFY Kahan Dekhta Hai aur Kaunsa Component Render Karta Hai?
- **Location in UI:** Dashboard (`http://localhost:3001`) ke left sidebar **Watchlist** mein.
- **File & Component:** `dashboard/src/components/WatchList.js` (`WatchList` → `WatchListItem`).
- **Kaise kaam karta hai:** Mount par aur jab bhi `revision` badhta hai, `WatchList` ka `loadWatchlist()` backend ke `GET /watchlist` aur `GET /stocks` call karta hai aur `watchlistStocks` state mein `INFY` (`Infosys Ltd`, `₹1555.45`, `-1.60%`, `isDown: true`) dikhata hai. *(Note: `Holdings.js` aur `StockDetailModal.js` se bhi Buy open ho sakta hai, par primary entry Watchlist hai.)*

### Step 3: BUY Click Karne Par Kaunsa Component Open Hota Hai?
- Jab user `WatchListItem` par hover karta hai (ya mobile/touch par tap karta hai), `showWatchlistActions` `true` hota hai aur `WatchListActions` render hota hai.
- **Buy button click:** `WatchListActions` ke Buy button ka `onClick` `generalContext.openBuyWindow("INFY", "BUY")` call karta hai.
- **File & Function:** `dashboard/src/components/GeneralContext.js` mein `handleOpenBuyWindow(uid, mode = "BUY")` state set karta hai `{ open: true, uid: "INFY", mode: "BUY" }`, jisse **`BuyActionWindow`** (`dashboard/src/components/BuyActionWindow.js`) modal screen par open ho jaata hai.

### Step 4–6: Quantity Kahan Enter Hoti Hai, Kaunsa Function Click Handle Karta Hai, aur Kya Data Collect Hota Hai?
- **Quantity Input:** `BuyActionWindow.js` ke `<input id="qty" type="number" min="1" step="1" ... />` mein user `2` enter karta hai, jo `stockQuantity` state ko update karta hai.
- **Simulated Price Display:** Price input `disabled` rehta hai aur `/stocks/INFY` se aaya live sample quote (`₹1555.45`) dikhata hai—user price tamper nahi kar sakta! Estimated order value `₹3,110.90` aur `availableCash` (`₹10,00,000.00`) screen par dikhte hain.
- **Submit Handler:** User **Buy** button (form submit) click karta hai → **`handleOrderSubmit(e)`** (`dashboard/src/components/BuyActionWindow.js`) trigger hota hai.
- **Client-Side Checks & Collected Data:** `handleOrderSubmit` check karta hai ki `parsedQty` (`2`) positive integer ho aur `orderValue <= availableCash`. Phir payload prepare hota hai:
  ```json
  { "name": "INFY", "qty": 2, "mode": "BUY" }
  ```

### Step 7–10: API Endpoint, HTTP Method, File & Request Sending
- **Endpoint & Method:** `POST /newOrder` (`http://localhost:3002/newOrder`).
- **Calling File:** `BuyActionWindow.js` calls `api.post("/newOrder", { name: uid, qty: parsedQty, mode })`.
- **HTTP Client (`dashboard/src/api.js`):** Axios instance `api` (`baseURL: API_URL`) ka request interceptor automatically browser ke `localStorage` (`TOKEN_KEY = "zerodha_sim_token"`) se JWT nikal kar HTTP header add karta hai:
  `Authorization: Bearer <JWT_TOKEN>`

### Step 11–14: Backend Request Receiving, Route, Controller & Service
1. **Server Entry (`backend/index.js`):** Request Express server par aati hai → `cors(...)` port `3001` ko allow karta hai → `bodyParser.json({ limit: "100kb" })` JSON payload ko `req.body` mein parse karta hai.
2. **Router (`backend/routes/appRoutes.js`):** `protectedRouter` par `protectedRouter.use(requireAuth)` pehle chalta hai, aur phir `protectedRouter.post("/newOrder", controller.newOrder)` match hota hai.
3. **Controller (`backend/controllers/appController.js`):** `newOrder` (wrapped in `asyncHandler`) request ko `tradeService.placeOrder(req.userId, req.body)` par forward karta hai.
4. **Service (`backend/services/tradeService.js`):** `placeOrder()` inputs validate karke `buy(userId, stock, quantity, value)` function ko call karta hai.

### Step 15–16: JWT Verification aur Logged-in User ki Identification
- **File & Middleware:** `backend/middleware/auth.js` → `requireAuth(req, res, next)`.
- **Kaise verify hota hai:** Middleware `req.headers.authorization` se `"Bearer "` ke baad ka token nikalta hai aur `jwt.verify(token, process.env.JWT_SECRET)` chalata hai.
- **User Identification:** Valid token ke payload mein `{ id: user._id }` hota hai (jo login/signup par `authService.signToken` ne dala tha). `requireAuth` **`req.userId = payload.id`** set karta hai. Isliye backend ko kabhi client se `userId` maangne ki zaroorat nahi padti—token khud user ki identity prove karta hai!

### Step 17–21: Stock Price Lookup, Total Amount, Balance Check & Deduction (`tradeService.js`)
1. **Stock Price & Model:** `placeOrder()` frontend se koi price nahi leta. Woh **`StockModel.findOne({ symbol: "INFY" })`** (`backend/model/StockModel.js`) se MongoDB ke `stocks` collection mein `INFY` search karta hai aur server-side sample price **`stock.price = 1555.45`** uthata hai.
2. **Total Purchase Amount:** `value = roundMoney(price * quantity)` → `roundMoney(1555.45 * 2) = 3110.90`.
3. **Sufficient Balance Check + Atomic Deduction (`buy()`):**
   `UserModel.findOneAndUpdate` (`backend/model/UserModel.js`) ek hi atomic query mein dono kaam karta hai:
   - Filter: `{ _id: userId, balance: { $gte: 3110.90 } }` (sirf tab match kare jab balance >= ₹3110.90 ho)
   - Update: `{ $inc: { balance: -3110.90 } }` (`₹10,00,000` se `₹3,110.90` ghata kar **`₹9,96,889.10`** kar deta hai).
   - Agar match `null` mile toh `UserModel.findById(userId)` check karke `400 Insufficient simulated balance...` (ya `401` if user missing) throw hota hai.

### Step 22–24: Holdings, Positions aur Order Save (`tradeService.js`)
1. **Holdings Update (`HoldingsModel`):** `HoldingsModel.findOne({ user: userId, name: "INFY" })` check karta hai:
   - **Pehli baar buy karne par:** `HoldingsModel.create({ user: userId, name: "INFY", qty: 2, avg: 1555.45, price: 1555.45, day: "-1.60%", isLoss: true, net: "+0.00%" })`.
   - **Agar pehle se holding ho:** `newQty = existing.qty + 2`, weighted average `existing.avg = roundMoney((existing.avg * existing.qty + value) / newQty)`, phir `existing.save()`.
2. **Positions Sync (`PositionsModel`):** `syncPosition(userId, holding, stock)` `PositionsModel.findOneAndUpdate({ user: userId, name: "INFY" }, { ...product: "CNC", qty: holding.qty, avg: holding.avg, ... }, { upsert: true, new: true })` se active position create/update karta hai.
3. **Order Saved (`OrdersModel`):** `OrdersModel.create({ user: userId, name: "INFY", qty: 2, price: 1555.45, mode: "BUY", status: "FILLED" })` ek permanent order log banata hai (`timestamps: true` ke saath).
4. **Safety Rollback:** Agar balance katne ke baad holding, position, ya order create fail ho jaaye, toh `catch` block user ka balance wapas `$inc: +3110.90` karke holding/position restore kar deta hai!

### Step 25–27: Backend Response & Dashboard UI Refresh
- **Backend Response (`201 Created`):** `appController.newOrder` JSON return karta hai:
  ```json
  {
    "message": "Simulated buy order filled.",
    "simulated": true,
    "order": { "_id": "...", "name": "INFY", "qty": 2, "price": 1555.45, "mode": "BUY", "status": "FILLED", "createdAt": "..." },
    "balance": 996889.1
  }
  ```
- **Dashboard Receive & Refresh (`BuyActionWindow.js` + `AuthContext.js`):**
  1. `await refreshUser()` calls `GET /auth/me` → `Menu.js` aur `user.balance` update hote hain.
  2. `bump()` increments `revision` state (`revision + 1`) in `AuthContext.js`.
  3. `generalContext.closeBuyWindow()` modal band karta hai.
  4. Kyunki `Summary.js` (`/portfolio`), `Holdings.js` (`/allHoldings`), `Positions.js` (`/allPositions`), `Orders.js` (`/allOrders`), `Funds.js` (`/portfolio`), aur `WatchList.js` ke `useEffect` hooks `[revision]` par depend karte hain, sabhi tabs automatically fresh data fetch karke UI update kar dete hain!

---

## PART 2: Database Changes During BUY

BUY operation mein **5 collections** involved hoti hain: `stocks` (Read only), `users` (Update balance), `holdings` (Create/Update), `positions` (Upsert), aur `orders` (Create). Sabhi user-owned records `user: ObjectId` field se logged-in user ke `users._id` se linked hote hain.

*(Neeche diye gaye documents representative illustrative examples hain jo actual schemas `UserSchema.js`, `HoldingsSchema.js`, `PositionsSchema.js`, aur `OrdersSchema.js` par based hain.)*

### 1. `users` Collection (`UserModel` / `UserSchema.js`)
- **Action:** **Updated** (`balance` field decreases by `3110.90`).
- **Before BUY:**
  ```json
  {
    "_id": "67a100000000000000000001",
    "name": "Aarav Sharma",
    "email": "aarav@example.com",
    "mobile": "9876543210",
    "balance": 1000000,
    "watchlist": ["BHARTIARTL", "INFY", "TCS", "..."]
  }
  ```
- **After BUY (2 INFY @ ₹1555.45):**
  ```json
  {
    "_id": "67a100000000000000000001",
    "name": "Aarav Sharma",
    "email": "aarav@example.com",
    "mobile": "9876543210",
    "balance": 996889.1,
    "watchlist": ["BHARTIARTL", "INFY", "TCS", "..."]
  }
  ```

### 2. `holdings` Collection (`HoldingsModel` / `HoldingsSchema.js`)
- **Action:** **Created** (agar INFY pehle se nahi tha; agar pehle se hota toh `qty` aur weighted `avg` **Updated** hote).
- **Before BUY:** *(No document for `{ user: "67a1...01", name: "INFY" }`)*
- **After BUY:**
  ```json
  {
    "_id": "67a1000000000000000000h1",
    "user": "67a100000000000000000001",
    "name": "INFY",
    "qty": 2,
    "avg": 1555.45,
    "price": 1555.45,
    "net": "+0.00%",
    "day": "-1.60%",
    "isLoss": true
  }
  ```

### 3. `positions` Collection (`PositionsModel` / `PositionsSchema.js`)
- **Action:** **Upserted** (Created or Updated via `findOneAndUpdate` with `{ upsert: true }`).
- **Before BUY:** *(No document for `{ user: "67a1...01", name: "INFY" }`)*
- **After BUY:**
  ```json
  {
    "_id": "67a1000000000000000000p1",
    "user": "67a100000000000000000001",
    "product": "CNC",
    "name": "INFY",
    "qty": 2,
    "avg": 1555.45,
    "price": 1555.45,
    "net": "+0.00%",
    "day": "-1.60%",
    "isLoss": true
  }
  ```

### 4. `orders` Collection (`OrdersModel` / `OrdersSchema.js`)
- **Action:** **Created** (nayi order entry append hoti hai—existing orders kabhi overwrite nahi hote).
- **Before BUY:** *(No order document)*
- **After BUY:**
  ```json
  {
    "_id": "67a1000000000000000000o1",
    "user": "67a100000000000000000001",
    "name": "INFY",
    "qty": 2,
    "price": 1555.45,
    "mode": "BUY",
    "status": "FILLED",
    "createdAt": "2026-12-01T09:20:00.000Z",
    "updatedAt": "2026-12-01T09:20:00.000Z"
  }
  ```

### Updated Info Application Mein Kaise Retrieve Hoti Hai?
- `Holdings.js` → `GET /allHoldings` (`tradeService.listHoldings(req.userId)`) → `HoldingsModel.find({ user: userId })` + `enrichRows()` (latest quote from `StockModel`).
- `Positions.js` → `GET /allPositions` (`tradeService.listPositions(req.userId)`) → `PositionsModel.find({ user: userId, qty: { $gt: 0 } })`.
- `Orders.js` → `GET /allOrders` (`tradeService.listOrders(req.userId)`) → `OrdersModel.find({ user: userId }).sort({ createdAt: -1 })`.
- `Summary.js` & `Funds.js` → `GET /portfolio` (`tradeService.portfolio(req.userId)`).

---

## PART 3: Complete SELL Workflow (Step-by-Step Code Trace)

**Practical Example:** User ke paas ab **2 shares of INFY** hain aur balance **₹9,96,889.10** hai. Woh **1 share of INFY** (@ ₹1,555.45) sell karta hai.

1. **User Clicks SELL:** User `WatchList.js` (`WatchListActions`), `Holdings.js` (`mini-sell` button), `Positions.js` (`Exit` button), ya `StockDetailModal.js` (`Sell INFY` button) par click karta hai → `generalContext.openBuyWindow("INFY", "SELL")` call hota hai.
2. **React Component Handling:** `GeneralContext.js` `BuyActionWindow` open karta hai `uid="INFY"`, `initialMode="SELL"` ke saath (orange `#ff5722` SELL header).
3. **Quantity Entered:** `BuyActionWindow.js` `/allHoldings` se `heldQty = 2` aur `/stocks/INFY` se `price = 1555.45` load karke `"Shares held: 2 share(s)"` dikhata hai. User `Qty = 1` enter karta hai.
4. **Submit Click Function:** `handleOrderSubmit(e)` check karta hai `parsedQty <= heldQty` (`1 <= 2`, valid!), phir `api.post("/newOrder", { name: "INFY", qty: 1, mode: "SELL" })` bhejta hai.
5. **API Endpoint & Backend Route:** Axios `Authorization: Bearer <JWT>` ke saath `POST /newOrder` bhejta hai → `protectedRouter` (`backend/routes/appRoutes.js`) par `requireAuth` verify hokar `controller.newOrder` chalta hai.
6. **Controller & Service:** `appController.newOrder` `tradeService.placeOrder(req.userId, req.body)` call karta hai; `side === "SELL"` dekhkar **`sell(userId, stock, quantity, value)`** run hota hai.
7. **Authentication:** `requireAuth` (`backend/middleware/auth.js`) JWT verify karke `req.userId` set karta hai taaki user sirf apni holdings sell kar sake.
8. **Check Existing Holdings & Verify Quantity:**
   `HoldingsModel.findOneAndUpdate` atomic condition chalata hai:
   - Filter: `{ user: userId, name: "INFY", qty: { $gte: 1 } }`
   - Update: `{ $inc: { qty: -1 } }` (`2 → 1`).
   - Agar user ke paas share na ho ya `qty < quantity` ho, toh query `null` return karti hai aur `sell()` `400 Not enough quantity to sell. You hold ... share(s) of INFY.` throw karta hai.
9. **Selling Price & Amount Calculation:** `placeOrder()` ne `StockModel` se `stock.price = 1555.45` liya aur `value = roundMoney(1555.45 * 1) = 1555.45` calculate kiya.
10. **Holdings & Positions Update (Partial vs. Full):**
    - **Partial Sell (`updated.qty = 1 > 0`):** `updated.save()` aur `syncPosition(userId, updated, stock)` dono mein `qty: 1` update kar dete hain (`avg` buy cost `1555.45` unchanged rehta hai).
    - **Full Sell (`updated.qty === 0`):** Agar user saare 2 shares bech deta toh `HoldingsModel.deleteOne` aur `PositionsModel.deleteOne` rows delete kar dete.
11. **Store SELL Order:** `OrdersModel.create({ user: userId, name: "INFY", qty: 1, price: 1555.45, mode: "SELL", status: "FILLED" })`.
12. **Increase User Balance:** `UserModel.findByIdAndUpdate(userId, { $inc: { balance: 1555.45 } }, { new: true })` balance ko `996889.10 + 1555.45 =` **`₹9,98,444.55`** kar deta hai (agar error aaye toh rollback order delete aur qty restore kar deta hai).
13. **Dashboard Updates:** `BuyActionWindow.js` `await refreshUser()`, `bump()`, aur `closeBuyWindow()` call karta hai → `Holdings` mein `qty: 1`, `Positions` mein `qty: 1`, `Orders` mein naya `SELL` row, aur `Summary`/`Funds`/`Menu` mein cash `₹9,98,444.55` dikh jaata hai!

---

## PART 4: BUY vs SELL Comparison

| Operation | BUY | SELL |
| --- | --- | --- |
| **User action** | Watchlist / Holdings / Stock Detail se **Buy** click karke qty submit | Watchlist / Holdings / Positions (`Exit`) / Stock Detail se **Sell** click karke qty submit |
| **Frontend component** | `WatchList.js` / `Holdings.js` / `StockDetailModal.js` → `GeneralContext.js` → `BuyActionWindow.js` (`mode="BUY"`) | Same flow with `BuyActionWindow.js` (`mode="SELL"`) |
| **API endpoint** | `POST /newOrder` (`{ name, qty, mode: "BUY" }`) | `POST /newOrder` (`{ name, qty, mode: "SELL" }`) |
| **Backend route** | `protectedRouter.post("/newOrder", ...)` (`requireAuth`) | `protectedRouter.post("/newOrder", ...)` (`requireAuth`) |
| **Controller** | `appController.newOrder` (`backend/controllers/appController.js`) | `appController.newOrder` (`backend/controllers/appController.js`) |
| **Service function** | `tradeService.placeOrder` → `tradeService.buy` | `tradeService.placeOrder` → `tradeService.sell` |
| **Validation gate** | `User.balance >= value` (atomic `$gte` check) | `Holding.qty >= quantity` (atomic `$gte` check) |
| **Balance operation** | **Debit:** `$inc: { balance: -value }` (`balance` ghat-ta hai) | **Credit:** `$inc: { balance: +value }` (`balance` badhta hai) |
| **Holdings & Positions** | Create new row or increment `qty` & recalculate weighted `avg`; upsert Position | Decrement `qty` (keeps `avg`); if `qty === 0`, **delete** Holding & Position |
| **Orders operation** | `OrdersModel.create({ ..., mode: "BUY", status: "FILLED" })` | `OrdersModel.create({ ..., mode: "SELL", status: "FILLED" })` |

**Simple Hinglish Summary:** Dono ek hi endpoint `POST /newOrder` use karte hain taaki duplicate APIs na banein. BUY pehle cash check + debit karke holdings badhata hai, jabki SELL pehle owned shares check + decrement karke cash credit karta hai.

---

## PART 5: All Database Operations Explained

`backend/services/tradeService.js` aur `marketService.js` mein Mongoose Models MongoDB ke saath yeh actual operations perform karte hain:

1. **Create a Document:**
   - `HoldingsModel.create({ user, name, qty, avg, ... })` (first BUY of a stock)
   - `OrdersModel.create({ user, name, qty, price, mode, status })` (every BUY and SELL)
   - `UserModel.create(...)` (signup) & `TicketModel.create(...)` (support ticket)
2. **Search / Retrieve Documents (Read):**
   - `StockModel.findOne({ symbol })` — ek specific stock ka quote nikalne ke liye (`placeOrder`, `getStock`).
   - `StockModel.find({ symbol: { $in: symbols } })` — batch query (`enrichRows` aur `watchlist`) taaki N+1 loop queries na lagani padein.
   - `HoldingsModel.find({ user: userId }).sort({ name: 1 })` — sirf logged-in user ke holdings alphabetically laane ke liye.
   - `PositionsModel.find({ user: userId, qty: { $gt: 0 } }).sort({ name: 1 })` — open positions laane ke liye.
   - `OrdersModel.find({ user: userId }).sort({ createdAt: -1 })` — newest orders pehle laane ke liye.
   - `UserModel.findById(userId)` — balance aur watchlist padhne ke liye.
3. **Update a Document:**
   - `UserModel.findOneAndUpdate({ _id: userId, balance: { $gte: value } }, { $inc: { balance: -value } }, { new: true })` — atomic balance check + debit.
   - `UserModel.findByIdAndUpdate(userId, { $inc: { balance: value } }, { new: true })` — SELL credit & Funds add.
   - `HoldingsModel.findOneAndUpdate({ user: userId, name: stock.symbol, qty: { $gte: quantity } }, { $inc: { qty: -quantity } }, { new: true })` — atomic share decrement.
   - `PositionsModel.findOneAndUpdate({ user: userId, name: holding.name }, { ... }, { upsert: true, new: true })` — agar position hai toh update, nahi toh insert (`upsert: true`).
   - `existing.save()` / `updated.save()` — existing Mongoose document par modified fields save karna.
4. **Delete a Document:**
   - `HoldingsModel.deleteOne({ _id: updated._id })` aur `PositionsModel.deleteOne({ user: userId, name: stock.symbol })` — jab user apne saare shares sell kar de (`updated.qty === 0`), ya rollback ke waqt.
5. **User-Specific Isolation & Consistency:**
   - Har query mein `{ user: userId }` filter hota hai jahan `userId` verified JWT (`req.userId`) se aata hai.
   - `HoldingsSchema` aur `PositionsSchema` par unique compound index `{ user: 1, name: 1 }` hai, aur `buy()`/`sell()` dono `Holdings`, `Positions` (`syncPosition`), `Orders`, aur `User.balance` ko ek hi transaction flow + `try/catch` rollback mein sync rakhte hain.


---

## PART 6: Important Technical Concepts Used (Project-Specific)

1. **Frontend & Backend Communication:** Dashboard (`:3001`) aur Backend (`:3002`) HTTP + JSON ke zariye baat karte hain (`dashboard/src/api.js` Axios instance). Backend `cors` se `:3001` allow karta hai.
2. **API Request & Response:** Request mein method (`POST`), URL (`/newOrder`), headers (`Authorization: Bearer ...`, `Content-Type: application/json`), aur body (`{ name, qty, mode }`) hoti hai. Response mein status (`201`/`400`/`401`) aur JSON aata hai.
3. **Express Routes (`backend/routes/appRoutes.js`):** URLs ko handlers se map karte hain (`protectedRouter.post("/newOrder", controller.newOrder)`).
4. **Controllers (`backend/controllers/appController.js`):** Thin adapter layer—HTTP `req`/`res` handle karta hai, `req.userId` aur `req.body` ko service mein bhejta hai.
5. **Services (`backend/services/tradeService.js`):** Asli trading logic (`placeOrder`, `buy`, `sell`, `portfolio`, `transferFunds`). HTTP se independent hone ki wajah se clean aur modular hai.
6. **Middleware (`backend/middleware/auth.js`):** Route controller chalne se pehle JWT check karta hai; invalid token par request ko wahin `401` se rok deta hai.
7. **JWT Authentication:** Stateless digital token (`jwt.sign` / `jwt.verify` with `JWT_SECRET`) jo user ko har request mein identify karta hai (`req.userId`).
8. **MongoDB Models & Mongoose Queries:** `UserModel`, `StockModel`, `HoldingsModel`, `PositionsModel`, `OrdersModel` — schema validation aur queries (`findOne`, `findOneAndUpdate`, `create`, `deleteOne`, `$inc`, `$gte`, `$in`) chalate hain.
9. **Atomic Updates:** `findOneAndUpdate` mein filter (`balance: { $gte: value }` ya `qty: { $gte: quantity }`) aur update (`$inc`) ek saath DB lock par chalte hain—isse concurrent double-click race condition (overdraft/oversell) impossible ho jaati hai.
10. **Rollback (`try/catch` compensating logic):** Agar balance debit karne ke baad order creation fail ho jaaye toh `catch` block balance aur holding snapshot wapas pehle jaisa kar deta hai taaki database half-updated na rahe.
11. **HTTP Status Codes:** `200` (Read/Success), `201` (Order Created), `400` (Validation/Balance/Share error), `401` (Unauthenticated), `404` (Missing stock/route), `500`/`503` (Server/DB failure).
12. **Error Handling:** Services `httpError(status, message)` throw karti hain → `asyncHandler` (`backend/utils/httpError.js`) error ko `next(err)` karta hai → `backend/index.js` ka 4-argument error middleware clean JSON `{ error: "..." }` bhejta hai → Dashboard `errorMessage(err)` red alert banner (`alert-error`) mein user ko dikhata hai.

---

## PART 7: All Error Cases & Layer-by-Layer Handling

| Error Scenario | Where Validated / Caught | Exact Behaviour & Response |
| --- | --- | --- |
| **Insufficient funds (BUY > balance)** | 1. Client (`BuyActionWindow.js`)<br>2. Server (`tradeService.buy()` atomic `$gte`) | Client turant red error dikhata hai. Server API par `UserModel.findOneAndUpdate` `null` deta hai → `400 Bad Request`: `"Insufficient simulated balance. This order costs ₹... and available cash is ₹..."` |
| **Sell shares not owned / extra qty** | 1. Client (`BuyActionWindow.js` `parsedQty > heldQty`)<br>2. Server (`tradeService.sell()` `$gte`) | Client modal mein error dikhata hai. Server par `HoldingsModel.findOneAndUpdate` `null` deta hai → `400 Bad Request`: `"Not enough quantity to sell. You hold ... share(s) of ..."` |
| **Quantity = `0`** | 1. HTML `min="1"` + JS `!Number.isInteger(parsedQty) \|\| parsedQty <= 0`<br>2. Server `tradeService.placeOrder()` | Client block karta hai; API par `400 Bad Request`: `"Quantity must be a positive whole number."` |
| **Negative quantity (`-2`)** | Client (`BuyActionWindow.js`) + Server (`tradeService.placeOrder()`) | `parsedQty <= 0` check → `400 Bad Request`: `"Quantity must be a positive whole number."` |
| **Decimal quantity (`1.5`)** | Client (`step="1"` + `Number.isInteger`) + Server (`Number.isInteger`) | `Number.isInteger(1.5)` is `false` → `400 Bad Request`: `"Quantity must be a positive whole number."` |
| **Invalid stock symbol (`FAKECO`)** | Server (`tradeService.placeOrder()` → `StockModel.findOne`) | `stock` is `null` → `400 Bad Request`: `"That symbol is not in the simulated market list."` |
| **User is not logged in** | 1. Dashboard (`RequireAuth` in `AuthContext.js`)<br>2. Backend (`requireAuth` in `middleware/auth.js`) | UI `/login` par redirect karta hai. Direct API call par `401 Unauthorized`: `"Login required"` |
| **Invalid or expired JWT** | Backend (`requireAuth` `jwt.verify`) + Axios response interceptor (`dashboard/src/api.js`) | Backend `401 Unauthorized`: `"Session expired. Please log in again."` deta hai; Dashboard `localStorage` clear karke `/login` par bhej deta hai. |
| **MongoDB is unavailable** | Startup (`backend/index.js`) ya runtime `MongooseError` | Startup par `process.exit(1)`. Runtime mein DB girne par `/health` `503 degraded` deta hai aur `index.js` error handler safe `500`: `"Something went wrong"` return karta hai. |
| **Trading request fails mid-way** | Server (`tradeService.buy` / `sell` `catch` block) + Frontend (`BuyActionWindow.js` `catch`) | Backend compensating rollback (`UserModel` balance / `Holdings` restore) chalakar `err` throw karta hai; UI `submitting` false karke error alert dikhata hai. |

---

## PART 8: Complete Mermaid Flow Diagrams

### Diagram 1: BUY Workflow
```mermaid
flowchart TD
    A["User clicks Buy on WatchList / Holdings / Modal"] --> B["GeneralContext.openBuyWindow(uid, 'BUY')"]
    B --> C["BuyActionWindow fetches GET /stocks/:uid & GET /allHoldings"]
    C --> D["User enters Qty -> clicks Buy -> handleOrderSubmit()"]
    D --> E{"Client check: int > 0 & value <= cash?"}
    E -- No --> F["Show red alert-error in BuyActionWindow"]
    E -- Yes --> G["Axios api.post('/newOrder', { name, qty, mode: 'BUY' })"]
    G --> H["requireAuth verifies JWT -> sets req.userId"]
    H --> I["tradeService.placeOrder fetches StockModel price"]
    I --> J["UserModel.findOneAndUpdate balance >= value -> $inc -value"]
    J -- Null --> K["Return 400 Insufficient simulated balance"]
    J -- Success --> L["Create/Update HoldingsModel + Upsert PositionsModel + Create OrdersModel"]
    L -- Error --> M["Rollback balance & holding snapshot"]
    L -- Success --> N["Return 201 { message, simulated: true, order, balance }"]
    N --> O["refreshUser() + bump() -> closeBuyWindow() -> Dashboard refreshes"]
```

### Diagram 2: SELL Workflow
```mermaid
flowchart TD
    S1["User clicks Sell / Exit"] --> S2["GeneralContext.openBuyWindow(uid, 'SELL')"]
    S2 --> S3["BuyActionWindow shows heldQty & LTP -> User enters Qty"]
    S3 --> S4{"Client check: int > 0 & qty <= heldQty?"}
    S4 -- No --> S5["Show error banner in modal"]
    S4 -- Yes --> S6["POST /newOrder { name, qty, mode: 'SELL' } + Bearer JWT"]
    S6 --> S7["tradeService.sell(): HoldingsModel.findOneAndUpdate qty >= quantity -> $inc -qty"]
    S7 -- Null --> S8["Return 400 Not enough quantity to sell"]
    S7 -- Updated --> S9{"Is updated.qty === 0?"}
    S9 -- Yes Full Sell --> S10["Delete Holding & Position rows"]
    S9 -- No Partial Sell --> S11["Save Holding & syncPosition()"]
    S10 --> S12["Create OrdersModel (SELL, FILLED) + Credit User balance ($inc +value)"]
    S11 --> S12
    S12 -- Error --> S13["Rollback Order & restore Holding/Position"]
    S12 -- Success --> S14["Return 201 -> refreshUser() + bump() -> UI updates"]
```

### Diagram 3: Frontend/Dashboard → Backend → MongoDB Communication
```mermaid
flowchart LR
    UI["Dashboard React UI\n(WatchList / BuyActionWindow / Holdings)"] -->|"api.post / api.get"| AX["dashboard/src/api.js\n(Axios + Bearer JWT)"]
    AX -->|"HTTP JSON\nPort 3001 -> 3002"| EX["backend/index.js\n(CORS + bodyParser)"]
    EX --> RT["routes/appRoutes.js\n(requireAuth)"]
    RT --> CT["controllers/appController.js\n(asyncHandler)"]
    CT --> SV["services/tradeService.js\n(placeOrder / buy / sell)"]
    SV <-->|"Mongoose ODM"| MG[("MongoDB (zerodha)\nusers | stocks | holdings | positions | orders")]
```

### Diagram 4: Authentication During Trading
```mermaid
sequenceDiagram
    participant LS as Browser localStorage (Port 3001)
    participant AX as dashboard/src/api.js
    participant MW as middleware/auth.js
    participant TS as tradeService.js

    AX->>LS: Read "zerodha_sim_token"
    AX->>MW: POST /newOrder + Authorization: Bearer <JWT>
    alt Missing or Invalid JWT
        MW-->>AX: 401 Login required / Session expired
        AX->>LS: removeItem("zerodha_sim_token") -> Redirect /login
    else Valid JWT
        MW->>MW: jwt.verify(token, JWT_SECRET) -> req.userId = payload.id
        MW->>TS: placeOrder(req.userId, req.body)
        TS-->>AX: 201 Order filled (isolated to req.userId)
    end
```

---

## PART 9: File-by-File Responsibility Table (BUY & SELL Flow)

| File Path | Responsibility | Function / Component | How It Connects to the Workflow |
| --- | --- | --- | --- |
| `dashboard/src/components/WatchList.js` | Shows user's stocks + Buy/Sell buttons | `WatchList`, `WatchListItem`, `WatchListActions` | Triggers `openBuyWindow(uid, mode)` on Buy/Sell click and refreshes on `revision` |
| `dashboard/src/components/GeneralContext.js` | Shared modal state manager | `GeneralContextProvider`, `handleOpenBuyWindow`, `handleCloseBuyWindow` | Opens/closes `BuyActionWindow` with `uid` and `BUY`/`SELL` mode |
| `dashboard/src/components/BuyActionWindow.js` | Order input, validation, API submit | `BuyActionWindow`, `handleOrderSubmit` | Fetches `/stocks/:uid` + `/allHoldings`, posts `/newOrder`, triggers `refreshUser()` & `bump()` |
| `dashboard/src/components/StockDetailModal.js` | Stock detail popup with quick Buy/Sell | `StockDetailModal` | Shows position P&L and delegates to `openBuyWindow` |
| `dashboard/src/api.js` | Axios HTTP client with JWT interceptors | `api`, `errorMessage` | Attaches `Bearer` token and handles `401` auto-logout |
| `dashboard/src/components/AuthContext.js` | User session & global refresh trigger | `AuthProvider`, `useAuth`, `refreshUser`, `bump` | Updates `user.balance` and increments `revision` after trades |
| `dashboard/src/components/Holdings.js` | Displays holdings table, P&L & Bar chart | `Holdings` | Re-fetches `/allHoldings` on `revision`; offers quick Buy/Sell buttons |
| `dashboard/src/components/Positions.js` | Displays active CNC positions | `Positions` | Re-fetches `/allPositions` on `revision`; offers `Exit` (`SELL`) button |
| `dashboard/src/components/Orders.js` | Displays chronological order history | `Orders` | Re-fetches `/allOrders` on `revision` to show `BUY`/`SELL` `FILLED` orders |
| `dashboard/src/components/Summary.js` | Displays cash, invested, P&L overview | `Summary` | Re-fetches `/portfolio` on `revision` |
| `backend/index.js` | Express server, CORS, JSON parser, errors | `startServer`, error middleware | Receives `POST /newOrder`, passes to `protectedRouter`, formats `httpError` |
| `backend/routes/appRoutes.js` | Route definitions & auth guard | `protectedRouter` | Runs `requireAuth` before `controller.newOrder` & `/allHoldings` etc. |
| `backend/middleware/auth.js` | JWT verification gatekeeper | `requireAuth` | Verifies Bearer token and attaches `req.userId` |
| `backend/controllers/appController.js` | HTTP controller adapters | `newOrder`, `allHoldings`, `allPositions`, `allOrders`, `portfolio` | Calls `tradeService` functions inside `asyncHandler` |
| `backend/services/tradeService.js` | Core simulated trading & accounting engine | `placeOrder`, `buy`, `sell`, `syncPosition`, `enrichRows`, `portfolio` | Server price lookup, atomic `$gte` updates, weighted avg, rollback |
| `backend/model/*.js` & `schemas/*.js` | MongoDB models & unique indexes | `UserModel`, `StockModel`, `HoldingsModel`, `PositionsModel`, `OrdersModel` | Executes CRUD queries against MongoDB `zerodha` database |

---

## PART 10: Teacher Presentation Script & 26 BUY/SELL Viva Q&A

### 10.1 Spoken Hinglish Explanation for Your Teacher (2–3 Minutes)
> *"Sir/Ma'am, ab main aapko dikhata hoon ki hamare Zerodha Clone mein **BUY aur SELL** internally kaise kaam karte hain:*
> *Dashboard ke left side mein `WatchList.js` component MongoDB se user ki watchlist aur simulated prices dikhata hai. Jab main `INFY` par **Buy** click karta hoon, toh `GeneralContext` `BuyActionWindow` modal open karta hai. Yeh modal backend se `INFY` ka latest quote (`/stocks/INFY`) aur meri current holding (`/allHoldings`) laata hai.*
> *Jab main Qty `2` daalkar Buy submit karta hoon, toh `dashboard/src/api.js` ka Axios interceptor `localStorage` se mera JWT token uthakar `Authorization: Bearer` header ke saath `POST /newOrder` request backend port `3002` par bhejta hai.*
> *Backend par sabse pehle `requireAuth` middleware JWT verify karke `req.userId` nikalta hai. Phir `appController.newOrder` `tradeService.placeOrder` ko call karta hai. Security ke liye hum price frontend se nahi lete—server khud `StockModel` se `INFY` ka quote (`1555.45`) nikalta hai aur total `3110.90` calculate karta hai.*
> *Phir `buy()` function MongoDB mein ek atomic `findOneAndUpdate` query chalata hai (`balance >= 3110.90` ho tabhi `$inc: -3110.90`). Balance debit hone ke baad `HoldingsModel` mein weighted average cost ke saath shares save hote hain, `PositionsModel` sync hota hai, aur `OrdersModel` mein `BUY` `FILLED` order record hota hai—saath mein error aane par automatic rollback logic bhi hai.*
> *Response `201` aate hi `BuyActionWindow` `refreshUser()` aur `bump()` call karta hai, jisse `Summary`, `Holdings`, `Positions`, `Orders`, aur `Menu` cash balance bina page reload kiye automatically refresh ho jaate hain.*
> *SELL mein exact reverse hota hai: `sell()` atomically check karta hai ki user ke paas utne shares hain (`qty >= sellQty`), holding kam karta hai—aur agar saare shares bech diye (`qty === 0`) toh holding aur position delete kar deta hai—aur phir cash credit karke `SELL` order save karta hai."*

---

### 10.2 26 BUY & SELL Viva Questions with Answers & Follow-ups

**1. Jab user BUY click karta hai toh sabse pehle kaunsa component aur context chalta hai?**
- `WatchListActions` (`WatchList.js`) `GeneralContext.openBuyWindow(uid, "BUY")` call karta hai, jisse `BuyActionWindow.js` modal open hota hai.
- *Follow-up:* Kya sirf Watchlist se Buy khul sakta hai? → Nahi, `Holdings.js` aur `StockDetailModal.js` se bhi khul sakta hai kyunki `Dashboard.js` poori screen ko `GeneralContextProvider` mein wrap karta hai.

**2. `BuyActionWindow.js` mein price input disabled kyun hai?**
- Kyunki market quotes backend ke `StockModel` par simulated hain aur real/authoritative quote server hi decide karta hai; user ko galat/tampered price bhejne se rokne ke liye price display-only hai.
- *Follow-up:* Agar koi Postman se `price: 1` bhej de toh? → `tradeService.placeOrder` request body se `price` read hi nahi karta—hamesha `StockModel.findOne({ symbol })` use karta hai.

**3. `POST /newOrder` mein client se backend ko kaunsa JSON payload jaata hai?**
- `{ name: "INFY", qty: 2, mode: "BUY" }` (plus HTTP header `Authorization: Bearer <JWT>`).
- *Follow-up:* `userId` body mein kyun nahi bhejte? → Security risk hota; `requireAuth` middleware verified JWT se `req.userId` nikalta hai.

**4. BUY aur SELL dono ke liye ek hi `/newOrder` endpoint kyun banaya gaya?**
- Dono order placement operations hain aur `mode` (`"BUY"` ya `"SELL"`) se differentiate hote hain; isse duplicate routes avoid hote hain aur validation centralized rehti hai.
- *Follow-up:* Backend par routing kaise alag hoti hai? → `placeOrder()` `side === "BUY"` par `buy()` aur `"SELL"` par `sell()` call karta hai.

**5. `requireAuth` middleware trading mein kya role play karta hai?**
- Yeh `jwt.verify(token, JWT_SECRET)` se token validate karta hai aur `req.userId = payload.id` set karta hai, taaki sirf logged-in user hi apne account se trade kar sake.
- *Follow-up:* Token expire ya tampered ho toh? → `401` return hota hai aur Axios interceptor user ko `/login` par bhej deta hai.

**6. `tradeService.buy()` mein atomic balance check kaise likha gaya hai?**
- `UserModel.findOneAndUpdate({ _id: userId, balance: { $gte: value } }, { $inc: { balance: -value } }, { new: true })`.
- *Follow-up:* `$gte` filter query mein lagane ka kya fayda hai? → MongoDB ek hi atomic step mein balance check aur deduct karta hai, isliye concurrent clicks se balance negative nahi ho sakta.

**7. Agar do BUY requests ek hi millisecond mein aayein aur balance sirf ek order ke liye ho toh kya hoga?**
- MongoDB document-level write lock ki wajah se pehli request balance `$inc` se kam kar degi; dusri request ko `$gte: value` false milega aur woh `400 Insufficient simulated balance` return karegi.
- *Follow-up:* Ise kis bug se bachav kehte hain? → Race condition / TOCTOU (Time-of-Check to Time-of-Use) double-spending bug.

**8. Agar user pehli baar `INFY` buy kare vs dobara `INFY` buy kare toh `HoldingsModel` mein kya farak hota hai?**
- Pehli baar `HoldingsModel.create` naya document banata hai; dobara buy karne par existing document milta hai aur uski `qty` badhti hai plus `avg` weighted average se update hota hai.
- *Follow-up:* Weighted average ka formula kya hai? → `((existing.avg * existing.qty) + value) / (existing.qty + quantity)`.

**9. Holdings mein `{ user: 1, name: 1 }` unique index kyun lagaya gaya?**
- Taaki ek hi user ke paas `INFY` ki do alag holding documents kabhi na ban sakein aur per-user lookup fast ho.
- *Follow-up:* Dusre users `INFY` kharid sakte hain? → Haan, kyunki pair `(user, name)` unique hai.

**10. `syncPosition()` function kya karta hai?**
- Har BUY ya partial SELL ke baad `PositionsModel.findOneAndUpdate(..., { upsert: true })` se active `CNC` position ko holding ke saath sync rakhta hai.
- *Follow-up:* `upsert: true` ka matlab? → Document exist kare toh update, warna naya insert.

**11. Rollback mechanism `tradeService.js` mein kaise kaam karta hai?**
- Balance debit hone ke baad ka code `try { ... } catch (err) { ... }` mein hai; agar `Holdings` ya `Orders` save fail ho jaaye toh `catch` balance wapas credit aur prior holding snapshot restore kar deta hai.
- *Follow-up:* SELL rollback kya karta hai? → Agar order/credit fail ho toh created order delete karke holding quantity restore karta hai.

**12. Partial SELL vs Full SELL mein kya difference hai?**
- Partial SELL mein `updated.qty > 0` bachti hai toh holding & position update hote hain (`avg` unchanged); Full SELL mein `updated.qty === 0` hone par dono documents delete ho jaate hain.
- *Follow-up:* Full SELL ke baad `Orders` collection se bhi entry delete hoti hai kya? → Nahi! `OrdersModel` permanent order history hai—woh kabhi delete nahi hoti.

**13. SELL karte waqt `avg` buy price kyun nahi badalta?**
- Accounting rule: Selling se tumhare remaining shares ki original kharid-keemat (`avg` cost) change nahi hoti; sirf quantity aur cash balance badalte hain.
- *Follow-up:* Profit/Loss kahan dikhta hai? → Remaining holdings par unrealized P&L `(price - avg) * qty` se compute hota hai.

**14. `roundMoney()` helper kyun banaya gaya?**
- JavaScript mein decimal math (`1555.45 * 2`) floating-point precision drift de sakta hai; `Math.round(Number(value) * 100) / 100` paise ko 2 decimals par exact rakhta hai.
- *Follow-up:* Real banking apps mein iske liye kya use hota hai? → Integers in paise (e.g., `155545`) ya `Decimal128`.

**15. Trade complete hone ke baad `Summary`, `Holdings`, `Orders`, aur `Menu` bina refresh ke kaise update hote hain?**
- `BuyActionWindow` `await refreshUser()` (updates `user.balance`) aur `bump()` (`AuthContext` ka `revision` +1) call karta hai; sabhi dashboard views ke `useEffect` `[revision]` par re-fetch karte hain.
- *Follow-up:* Agar `bump()` na call karein toh kya hoga? → User ko naya order/holding dekhne ke liye page manually F5 reload karna padega.

**16. Agar user `0`, `-5`, ya `1.5` quantity daale toh kya hota hai?**
- Client-side aur backend `tradeService.placeOrder` dono `!Number.isInteger(quantity) || quantity <= 0` par `400 Quantity must be a positive whole number.` return karte hain.
- *Follow-up:* `Number("2")` vs `Number("1.5")`? → `Number.isInteger(2)` true hai, `Number.isInteger(1.5)` false hai.

**17. Agar user aisa stock sell kare jo uske paas hai hi nahi (e.g., `WIPRO`)?**
- `BuyActionWindow` `heldQty = 0` dekhkar client par error dikhata hai, aur backend `HoldingsModel.findOneAndUpdate({ qty: { $gte: 1 } })` `null` aane par `400 Not enough quantity to sell` deta hai.
- *Follow-up:* Kya is simulation mein short-selling possible hai? → Nahi, sirf delivery (`CNC`) holdings sell ki ja sakti hain.

**18. Agar user invalid stock symbol (`FAKECO`) ke saath API hit kare toh?**
- `StockModel.findOne({ symbol: "FAKECO" })` `null` aata hai aur server `400 That symbol is not in the simulated market list.` return karta hai.
- *Follow-up:* `GET /stocks/FAKECO` kya return karta hai? → `404 Stock symbol not found in simulated market.`

**19. `listHoldings()` aur `listPositions()` mein `enrichRows()` kya karta hai?**
- Woh user ke sabhi symbols ek hi `$in` query mein `StockModel` se fetch karke current simulated `price`, `day`, `isLoss`, aur `net` change compute karta hai.
- *Follow-up:* Isse kya performance benefit milta hai? → N+1 queries avoid hoti hain (sirf 1 extra query for all holdings).

**20. `Orders.js` mein orders kis order mein dikhte hain?**
- `listOrders` `OrdersModel.find({ user: userId }).sort({ createdAt: -1 })` chalata hai, toh sabse latest order sabse upar dikhta hai.
- *Follow-up:* Agar user ne koi order nahi kiya ho toh? → Empty state `"You haven't placed any simulated orders yet"` dikhti hai.

**21. `Holdings.js` mein bottom totals (`Total investment`, `Current value`, `P&L`) kaise aate hain?**
- `allHoldings` array par `.reduce()` chalakar dynamically calculate hote hain—pehle wale starter code ki tarah hardcoded nahi hain.
- *Follow-up:* `portfolio()` API aur `Holdings.js` calculation mein consistency kaise rehti hai? → Dono same formula (`avg * qty` aur `price * qty`) use karte hain.

**22. Mobile screen par Watchlist ke Buy/Sell buttons kaise kaam karte hain?**
- Desktop par hover (`onMouseEnter`/`onMouseLeave`) se actions aate hain, aur mobile/touch ke liye `WatchListItem` par `onClick` toggle aur responsive CSS `.actions { position: static; display: flex; }` lagaya gaya hai.
- *Follow-up:* Button click par row click dubara toggle na ho iske liye kya kiya? → `.actions` par `e.stopPropagation()` lagaya hai.

**23. `BuyActionWindow.js` mein `loading` aur `submitting` states alag kyun rakhi gayi hain?**
- `loading` initial quote/holdings fetch karte waqt form hide/load dikhata hai; `submitting` order POST karte waqt button ko disable (`"Placing..."`) rakhta hai taaki double-submit na ho.
- *Follow-up:* Agar network fail ho jaaye toh `submitting` kya hota hai? → `catch` block mein `setSubmitting(false)` chal kar error banner dikhta hai aur user retry kar sakta hai.

**24. Server restart karne ke baad bhi holdings aur orders kaise rehte hain?**
- Kyunki sab kuch in-memory JS arrays mein nahi, balki MongoDB (`holdings`, `positions`, `orders`, `users` collections) ke disk storage mein saved hai.
- *Follow-up:* Demo se pehle verify kaise karoge? → `Orders` tab dikhakar server restart karo, page refresh karo—wahi orders aur balance dikhenge!

**25. Agar `StockModel` mein quotes dynamically change honge (future feature), toh `Holdings` par kya asar padega?**
- Kyunki `HoldingsModel` mein user ki purchase `avg` fixed saved rehti hai aur `enrichRows()` `StockModel` se current `price` read karta hai, `P&L` aur `net` percentage automatically update ho jayenge!
- *Follow-up:* Kya `Orders` history ka price change hoga? → Nahi, executed order jis price par fill hua tha wahi historical record mein fix rehta hai.

**26. Real Zerodha aur is BUY/SELL engine mein sabse bada architectural farak kya hai?**
- Real Zerodha mein order **Order Management System (OMS)** → **NSE/BSE Exchange Order Book** mein price-time priority matching ke liye jaata hai aur settlement T+1 clearing se hota hai; hamare simulator mein `tradeService.js` fixed sample price par instant `FILLED` execution aur MongoDB accounting karta hai.
- *Follow-up:* Kya yeh educational simulator viva aur portfolio demo ke liye sufficient hai? → Haan, kyunki yeh real full-stack state management, JWT security, atomic accounting, aur error handling clearly demonstrate karta hai.
