const { Schema } = require("mongoose");

const StockSchema = new Schema({
  symbol: { type: String, required: true, unique: true },
  company: { type: String, required: true },
  price: { type: Number, required: true },
  percent: { type: String, required: true },
  isDown: { type: Boolean, default: false },
});

module.exports = { StockSchema };
