require("dotenv").config();
const express = require("express");
const app = express();

const connectDB = require("./config/db");
const webhookRoute = require("./routes/webhook");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

// Routes
app.use("/webhook", webhookRoute);

app.get("/", (req, res) => {
  res.send("Bot is running...");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port", PORT));