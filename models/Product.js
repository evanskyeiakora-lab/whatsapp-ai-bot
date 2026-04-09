const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  businessId: mongoose.Schema.Types.ObjectId,
  name: String,
  price: Number,
  description: String
});

module.exports = mongoose.model("Product", productSchema);