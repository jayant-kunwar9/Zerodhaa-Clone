const express = require("express");
const { requireAuth } = require("../middleware/auth");
const controller = require("../controllers/appController");

const publicRouter = express.Router();
publicRouter.post("/auth/signup", controller.signup);
publicRouter.post("/auth/login", controller.login);
publicRouter.get("/stocks", controller.stocks);
publicRouter.get("/stocks/:symbol", controller.stockDetail);
publicRouter.get("/market", controller.market);
publicRouter.post("/support/tickets", controller.createTicket);

const protectedRouter = express.Router();
protectedRouter.use(requireAuth);
protectedRouter.get("/auth/me", controller.me);
protectedRouter.get("/watchlist", controller.watchlist);
protectedRouter.post("/watchlist", controller.addWatchlist);
protectedRouter.delete("/watchlist/:symbol", controller.removeWatchlist);
protectedRouter.get("/allHoldings", controller.allHoldings);
protectedRouter.get("/allPositions", controller.allPositions);
protectedRouter.get("/allOrders", controller.allOrders);
protectedRouter.post("/newOrder", controller.newOrder);
protectedRouter.get("/portfolio", controller.portfolio);
protectedRouter.post("/funds", controller.funds);

module.exports = { publicRouter, protectedRouter };
