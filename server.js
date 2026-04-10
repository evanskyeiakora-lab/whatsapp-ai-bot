const express = require("express");
const app = express();

app.use(express.json());

// IMPORT ROUTE
const webhookRoute = require("./routes/webhook");

// USE ROUTE
app.use("/webhook", webhookRoute);

app.get("/", (req, res) => {
  res.send("Bot is running...");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port", PORT));