const { model } = require("mongoose");

const { StockSchema } = require("../schemas/StockSchema");

const StockModel = new model("Stock", StockSchema);

module.exports = { StockModel };
