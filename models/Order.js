const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  customerPhone: String,
  businessId: mongoose.Schema.Types.ObjectId,
  product: String,
  quantity: Number,
  total: Number,
  status: {
    type: String,
    default: "pending"
  }
});

module.exports = mongoose.model("Order", orderSchema);