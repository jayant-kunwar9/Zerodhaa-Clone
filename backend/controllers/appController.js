const { asyncHandler } = require("../utils/httpError");
const authService = require("../services/authService");
const marketService = require("../services/marketService");
const tradeService = require("../services/tradeService");
const ticketService = require("../services/ticketService");

const signup = asyncHandler(async (req, res) => {
  const result = await authService.signup(req.body);
  res.status(201).json(result);
});

const login = asyncHandler(async (req, res) => {
  res.json(await authService.login(req.body));
});

const me = asyncHandler(async (req, res) => {
  res.json({ user: await authService.me(req.userId) });
});

const stocks = asyncHandler(async (req, res) => {
  res.json(await marketService.listStocks());
});

const stockDetail = asyncHandler(async (req, res) => {
  res.json(await marketService.getStock(req.params.symbol));
});

const market = asyncHandler(async (req, res) => {
  res.json(marketService.marketSummary());
});

const watchlist = asyncHandler(async (req, res) => {
  res.json(await marketService.watchlist(req.userId));
});

const addWatchlist = asyncHandler(async (req, res) => {
  res.status(201).json(await marketService.addToWatchlist(req.userId, req.body));
});

const removeWatchlist = asyncHandler(async (req, res) => {
  res.json(await marketService.removeFromWatchlist(req.userId, req.params.symbol));
});

const allHoldings = asyncHandler(async (req, res) => {
  res.json(await tradeService.listHoldings(req.userId));
});

const allPositions = asyncHandler(async (req, res) => {
  res.json(await tradeService.listPositions(req.userId));
});

const allOrders = asyncHandler(async (req, res) => {
  res.json(await tradeService.listOrders(req.userId));
});

const newOrder = asyncHandler(async (req, res) => {
  const result = await tradeService.placeOrder(req.userId, req.body);
  res.status(201).json(result);
});

const portfolio = asyncHandler(async (req, res) => {
  res.json(await tradeService.portfolio(req.userId));
});

const funds = asyncHandler(async (req, res) => {
  res.json(await tradeService.transferFunds(req.userId, req.body));
});

const createTicket = asyncHandler(async (req, res) => {
  const result = await ticketService.createTicket(req.body);
  res.status(201).json(result);
});

module.exports = {
  signup,
  login,
  me,
  stocks,
  stockDetail,
  market,
  watchlist,
  addWatchlist,
  removeWatchlist,
  allHoldings,
  allPositions,
  allOrders,
  newOrder,
  portfolio,
  funds,
  createTicket,
};
