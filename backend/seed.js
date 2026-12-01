const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });
const mongoose = require("mongoose");
const { StockModel } = require("./model/StockModel");
const { stocks } = require("./data/stocks");

async function seedIfEmpty() {
  const stockCount = await StockModel.countDocuments();
  if (stockCount === 0) {
    await StockModel.insertMany(stocks);
    console.log(`Seeded ${stocks.length} simulated stocks.`);
  }
}

if (require.main === module) {
  const uri = process.env.MONGO_URL;
  if (!uri) {
    console.error("MONGO_URL is not set.");
    process.exit(1);
  }
  mongoose
    .connect(uri)
    .then(async () => {
      await seedIfEmpty();
      await mongoose.disconnect();
      console.log("Database seed check complete.");
    })
    .catch((err) => {
      console.error("Failed to seed database:", err);
      process.exit(1);
    });
}

module.exports = { seedIfEmpty };
