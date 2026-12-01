const { StockModel } = require("../model/StockModel");
const { UserModel } = require("../model/UserModel");
const { httpError } = require("../utils/httpError");

const MARKET_NOTICE =
  "Quotes and index levels are fixed sample data for this educational simulation. They are not live NSE or BSE prices, and orders are not sent to an exchange.";

const SAMPLE_INDICES = [
  { name: "NIFTY 50", value: 22150.35, percent: "+0.35%", isDown: false },
  { name: "SENSEX", value: 73120.1, percent: "+0.28%", isDown: false },
];

function publicStock(stock) {
  return {
    symbol: stock.symbol,
    company: stock.company,
    price: stock.price,
    percent: stock.percent,
    isDown: stock.isDown,
    simulated: true,
  };
}

async function listStocks() {
  const stocks = await StockModel.find().sort({ symbol: 1 });
  return { simulated: true, notice: MARKET_NOTICE, stocks: stocks.map(publicStock) };
}

async function getStock(symbol) {
  const normalized = String(symbol || "").trim().toUpperCase();
  const stock = await StockModel.findOne({ symbol: normalized });
  if (!stock) {
    throw httpError(404, "Stock symbol not found in simulated market.");
  }
  return { simulated: true, notice: MARKET_NOTICE, stock: publicStock(stock) };
}

function marketSummary() {
  return { simulated: true, notice: MARKET_NOTICE, indices: SAMPLE_INDICES };
}

async function watchlist(userId) {
  const user = await UserModel.findById(userId);
  if (!user) {
    throw httpError(401, "Account not found. Please log in again.");
  }
  const stocks = await StockModel.find({ symbol: { $in: user.watchlist } }).sort({ symbol: 1 });
  return {
    simulated: true,
    notice: MARKET_NOTICE,
    symbols: user.watchlist,
    stocks: stocks.map(publicStock),
  };
}

async function addToWatchlist(userId, body) {
  const symbol = String(body.symbol || "").trim().toUpperCase();
  const stock = await StockModel.findOne({ symbol });
  if (!stock) {
    throw httpError(400, "That symbol is not in the simulated market list.");
  }

  const user = await UserModel.findById(userId);
  if (!user) {
    throw httpError(401, "Account not found. Please log in again.");
  }
  if (user.watchlist.includes(symbol)) {
    return watchlist(userId);
  }
  if (user.watchlist.length >= 50) {
    throw httpError(400, "Watchlist is limited to 50 symbols.");
  }

  user.watchlist.push(symbol);
  await user.save();
  return watchlist(userId);
}

async function removeFromWatchlist(userId, symbol) {
  const normalized = String(symbol || "").trim().toUpperCase();
  const user = await UserModel.findById(userId);
  if (!user) {
    throw httpError(401, "Account not found. Please log in again.");
  }
  user.watchlist = user.watchlist.filter((item) => item !== normalized);
  await user.save();
  return watchlist(userId);
}

module.exports = {
  listStocks,
  getStock,
  marketSummary,
  watchlist,
  addToWatchlist,
  removeFromWatchlist,
  MARKET_NOTICE,
};
