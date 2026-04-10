const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  phone: String,
  product: String,
  quantity: Number,
  status: { type: String, default: "pending" }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);