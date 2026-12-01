const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { UserModel } = require("../model/UserModel");
const { StockModel } = require("../model/StockModel");
const { STARTING_BALANCE } = require("../schemas/UserSchema");
const { httpError } = require("../utils/httpError");

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    mobile: user.mobile,
    balance: user.balance,
    simulated: true,
  };
}

function signToken(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

function validateSignup(body) {
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const mobile = String(body.mobile || "").trim();
  const password = String(body.password || "");

  if (name.length < 2 || name.length > 60) {
    throw httpError(400, "Name must be between 2 and 60 characters.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw httpError(400, "Enter a valid email address.");
  }
  if (!/^\d{10}$/.test(mobile)) {
    throw httpError(400, "Mobile number must be 10 digits.");
  }
  if (password.length < 8) {
    throw httpError(400, "Password must be at least 8 characters.");
  }
  return { name, email, mobile, password };
}

async function signup(body) {
  const { name, email, mobile, password } = validateSignup(body);
  const existing = await UserModel.findOne({ email });
  if (existing) {
    throw httpError(409, "An account with this email already exists.");
  }

  const symbols = await StockModel.find().distinct("symbol");
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await UserModel.create({
    name,
    email,
    mobile,
    passwordHash,
    balance: STARTING_BALANCE,
    watchlist: symbols,
  });

  return { token: signToken(user), user: publicUser(user) };
}

async function login(body) {
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  if (!email || !password) {
    throw httpError(400, "Email and password are required.");
  }

  const user = await UserModel.findOne({ email });
  if (!user) {
    throw httpError(401, "Email or password is incorrect.");
  }

  const matches = await bcrypt.compare(password, user.passwordHash);
  if (!matches) {
    throw httpError(401, "Email or password is incorrect.");
  }

  return { token: signToken(user), user: publicUser(user) };
}

async function me(userId) {
  const user = await UserModel.findById(userId);
  if (!user) {
    throw httpError(401, "Account not found. Please log in again.");
  }
  return publicUser(user);
}

module.exports = { signup, login, me, publicUser };
