const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const { seedIfEmpty } = require("./seed");
const { publicRouter, protectedRouter } = require("./routes/appRoutes");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();
app.disable("x-powered-by");

const allowedOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : "*",
  })
);
app.use(bodyParser.json({ limit: "100kb" }));
app.use((req, res, next) => {
  if (!req.body || typeof req.body !== "object") {
    req.body = {};
  }
  next();
});

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "zerodha-backend",
    simulatedTrading: true,
    dbConnected: mongoose.connection.readyState === 1,
  });
});

app.get("/health", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  res.status(dbConnected ? 200 : 503).json({
    status: dbConnected ? "ok" : "degraded",
    dbConnected,
  });
});

app.use(publicRouter);
app.use(protectedRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err.code === 11000) {
    return res.status(409).json({ error: "That record already exists." });
  }
  if (err.name === "ValidationError") {
    return res.status(400).json({ error: "Submitted data is not valid." });
  }
  const status = err.status || 500;
  if (status >= 500) {
    console.error(err);
  }
  res.status(status).json({
    error: status >= 500 ? "Something went wrong" : err.message,
  });
});

async function startServer() {
  if (!uri) {
    console.error("MONGO_URL environment variable is not defined.");
    process.exit(1);
  }
  if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET environment variable is not defined.");
    process.exit(1);
  }
  try {
    await mongoose.connect(uri);
    console.log("DB started!");
    await seedIfEmpty();

    const server = app.listen(PORT, () => {
      console.log(`App started on port ${PORT}!`);
    });

    server.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        console.error(
          `Port ${PORT} is already in use. Stop the other process using port ${PORT} or change PORT in backend/.env.`
        );
        mongoose.disconnect().finally(() => process.exit(1));
        return;
      }
      console.error("HTTP server error:", err);
      mongoose.disconnect().finally(() => process.exit(1));
    });

    const shutdown = () => {
      server.close(() => {
        mongoose.disconnect().finally(() => process.exit(0));
      });
    };
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1);
  }
}

startServer();
