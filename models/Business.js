const mongoose = require("mongoose");

const businessSchema = new mongoose.Schema({
  name: String,
  phoneNumber: String,
  welcomeMessage: String
});

module.exports = mongoose.model("Business", businessSchema);