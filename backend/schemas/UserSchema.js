const { Schema } = require("mongoose");

const STARTING_BALANCE = 1000000;

const UserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    mobile: { type: String, required: true },
    passwordHash: { type: String, required: true },
    balance: { type: Number, required: true, default: STARTING_BALANCE },
    watchlist: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = { UserSchema, STARTING_BALANCE };
