const express = require("express");
const router = express.Router();

// VERIFY WEBHOOK (GET)
router.get("/", (req, res) => {
  const challenge = req.query["hub.challenge"];
  return res.status(200).send(challenge);
});

// RECEIVE MESSAGES (POST)
router.post("/", (req, res) => {
  console.log("Incoming:", JSON.stringify(req.body, null, 2));
  res.sendStatus(200);
});

module.exports = router;