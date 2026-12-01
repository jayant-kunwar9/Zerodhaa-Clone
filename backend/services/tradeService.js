const { StockModel } = require("../model/StockModel");
const { UserModel } = require("../model/UserModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { OrdersModel } = require("../model/OrdersModel");
const { httpError } = require("../utils/httpError");

function roundMoney(value) {
  return Math.round(Number(value) * 100) / 100;
}

function netChange(avg, price) {
  if (!avg) {
    return "+0.00%";
  }
  const change = ((price - avg) / avg) * 100;
  return `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`;
}

function quoteFields(stock, avg) {
  return {
    price: stock.price,
    day: stock.percent,
    isLoss: stock.isDown,
    net: netChange(avg, stock.price),
  };
}

async function enrichRows(rows) {
  const symbols = rows.map((row) => row.name);
  const quotes = await StockModel.find({ symbol: { $in: symbols } });
  const bySymbol = new Map(quotes.map((stock) => [stock.symbol, stock]));

  return rows.map((row) => {
    const plain = row.toObject ? row.toObject() : { ...row };
    const stock = bySymbol.get(plain.name);
    if (!stock) {
      return plain;
    }
    return { ...plain, ...quoteFields(stock, plain.avg) };
  });
}

async function syncPosition(userId, holding, stock) {
  const fields = quoteFields(stock, holding.avg);
  await PositionsModel.findOneAndUpdate(
    { user: userId, name: holding.name },
    {
      user: userId,
      product: "CNC",
      name: holding.name,
      qty: holding.qty,
      avg: holding.avg,
      ...fields,
    },
    { upsert: true, new: true }
  );
}

async function placeOrder(userId, body) {
  const symbol = String(body.name || body.symbol || "").trim().toUpperCase();
  const quantity = Number(body.qty);
  const side = String(body.mode || "").trim().toUpperCase();

  if (!symbol) {
    throw httpError(400, "Stock symbol is required.");
  }
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw httpError(400, "Quantity must be a positive whole number.");
  }
  if (side !== "BUY" && side !== "SELL") {
    throw httpError(400, "Mode must be BUY or SELL.");
  }

  const stock = await StockModel.findOne({ symbol });
  if (!stock) {
    throw httpError(400, "That symbol is not in the simulated market list.");
  }

  const price = stock.price;
  const value = roundMoney(price * quantity);

  if (side === "BUY") {
    return buy(userId, stock, quantity, value);
  }
  return sell(userId, stock, quantity, value);
}

async function buy(userId, stock, quantity, value) {
  const debited = await UserModel.findOneAndUpdate(
    { _id: userId, balance: { $gte: value } },
    { $inc: { balance: -value } },
    { new: true }
  );

  if (!debited) {
    const user = await UserModel.findById(userId);
    if (!user) {
      throw httpError(401, "Account not found. Please log in again.");
    }
    const available = user.balance;
    throw httpError(
      400,
      `Insufficient simulated balance. This order costs ₹${value.toFixed(2)} and available cash is ₹${available.toFixed(2)}.`
    );
  }

  let createdId = null;
  let snapshot = null;

  try {
    const existing = await HoldingsModel.findOne({ user: userId, name: stock.symbol });
    let holding;
    if (!existing) {
      holding = await HoldingsModel.create({
        user: userId,
        name: stock.symbol,
        qty: quantity,
        avg: stock.price,
        ...quoteFields(stock, stock.price),
      });
      createdId = holding._id;
    } else {
      snapshot = { qty: existing.qty, avg: existing.avg };
      const newQty = existing.qty + quantity;
      existing.avg = roundMoney((existing.avg * existing.qty + value) / newQty);
      existing.qty = newQty;
      Object.assign(existing, quoteFields(stock, existing.avg));
      holding = await existing.save();
    }

    await syncPosition(userId, holding, stock);
    const order = await OrdersModel.create({
      user: userId,
      name: stock.symbol,
      qty: quantity,
      price: stock.price,
      mode: "BUY",
      status: "FILLED",
    });

    return {
      message: "Simulated buy order filled.",
      simulated: true,
      order,
      balance: roundMoney(debited.balance),
    };
  } catch (err) {
    await UserModel.updateOne({ _id: userId }, { $inc: { balance: value } });
    if (createdId) {
      await HoldingsModel.deleteOne({ _id: createdId });
      await PositionsModel.deleteOne({ user: userId, name: stock.symbol });
    } else if (snapshot) {
      await HoldingsModel.updateOne(
        { user: userId, name: stock.symbol },
        { qty: snapshot.qty, avg: snapshot.avg }
      );
    }
    throw err;
  }
}

async function sell(userId, stock, quantity, value) {
  const updated = await HoldingsModel.findOneAndUpdate(
    { user: userId, name: stock.symbol, qty: { $gte: quantity } },
    { $inc: { qty: -quantity } },
    { new: true }
  );

  if (!updated) {
    const holding = await HoldingsModel.findOne({ user: userId, name: stock.symbol });
    const owned = holding ? holding.qty : 0;
    throw httpError(
      400,
      `Not enough quantity to sell. You hold ${owned} share(s) of ${stock.symbol}.`
    );
  }

  const closed = updated.qty === 0;
  let orderId = null;

  try {
    if (closed) {
      await HoldingsModel.deleteOne({ _id: updated._id });
      await PositionsModel.deleteOne({ user: userId, name: stock.symbol });
    } else {
      Object.assign(updated, quoteFields(stock, updated.avg));
      await updated.save();
      await syncPosition(userId, updated, stock);
    }

    const order = await OrdersModel.create({
      user: userId,
      name: stock.symbol,
      qty: quantity,
      price: stock.price,
      mode: "SELL",
      status: "FILLED",
    });
    orderId = order._id;

    const credited = await UserModel.findByIdAndUpdate(
      userId,
      { $inc: { balance: value } },
      { new: true }
    );

    return {
      message: "Simulated sell order filled.",
      simulated: true,
      order,
      balance: roundMoney(credited.balance),
    };
  } catch (err) {
    if (orderId) {
      await OrdersModel.deleteOne({ _id: orderId });
    }
    if (closed) {
      const restored = await HoldingsModel.create({
        user: userId,
        name: stock.symbol,
        qty: quantity,
        avg: updated.avg,
        ...quoteFields(stock, updated.avg),
      });
      await syncPosition(userId, restored, stock);
    } else {
      await HoldingsModel.updateOne({ _id: updated._id }, { $inc: { qty: quantity } });
    }
    throw err;
  }
}

async function listHoldings(userId) {
  const rows = await HoldingsModel.find({ user: userId }).sort({ name: 1 });
  return enrichRows(rows);
}

async function listPositions(userId) {
  const rows = await PositionsModel.find({ user: userId, qty: { $gt: 0 } }).sort({ name: 1 });
  return enrichRows(rows);
}

async function listOrders(userId) {
  return OrdersModel.find({ user: userId }).sort({ createdAt: -1 });
}

async function portfolio(userId) {
  const user = await UserModel.findById(userId);
  if (!user) {
    throw httpError(401, "Account not found. Please log in again.");
  }

  const holdings = await listHoldings(userId);
  const investment = roundMoney(
    holdings.reduce((sum, row) => sum + row.avg * row.qty, 0)
  );
  const currentValue = roundMoney(
    holdings.reduce((sum, row) => sum + row.price * row.qty, 0)
  );
  const pnl = roundMoney(currentValue - investment);
  const pnlPercent = investment === 0 ? 0 : roundMoney((pnl / investment) * 100);

  return {
    simulated: true,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      balance: roundMoney(user.balance),
    },
    holdingsCount: holdings.length,
    investment,
    currentValue,
    pnl,
    pnlPercent,
  };
}

const MAX_FUND_TRANSFER = 1000000;

async function transferFunds(userId, body) {
  const action = String(body.action || "").trim().toUpperCase();
  const amount = roundMoney(body.amount);

  if (action !== "ADD" && action !== "WITHDRAW") {
    throw httpError(400, "Action must be ADD or WITHDRAW.");
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    throw httpError(400, "Amount must be greater than 0.");
  }
  if (amount > MAX_FUND_TRANSFER) {
    throw httpError(400, "Amount cannot be more than ₹10,00,000 in one simulated transfer.");
  }

  if (action === "ADD") {
    const user = await UserModel.findByIdAndUpdate(
      userId,
      { $inc: { balance: amount } },
      { new: true }
    );
    return {
      simulated: true,
      message: "Simulated funds added. No bank or UPI transfer was made.",
      balance: roundMoney(user.balance),
    };
  }

  const user = await UserModel.findOneAndUpdate(
    { _id: userId, balance: { $gte: amount } },
    { $inc: { balance: -amount } },
    { new: true }
  );
  if (!user) {
    throw httpError(400, "Withdrawal is larger than the available simulated cash.");
  }
  return {
    simulated: true,
    message: "Simulated withdrawal recorded. No money was sent to a bank.",
    balance: roundMoney(user.balance),
  };
}

module.exports = {
  placeOrder,
  listHoldings,
  listPositions,
  listOrders,
  portfolio,
  transferFunds,
};
