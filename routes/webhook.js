const express = require("express");
const router = express.Router();

const sendMessage = require("../services/whatsapp");
const getAIReply = require("../services/ai");
const Order = require("../models/Order");

// ✅ VERIFY WEBHOOK
router.get("/", (req, res) => {
  const VERIFY_TOKEN = process.env.VERIFY_TOKEN;

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("Webhook verified");
    return res.status(200).send(challenge);
  } else {
    return res.status(403).send("Forbidden");
  }
});

// ✅ HANDLE MESSAGES
router.post("/", async (req, res) => {
  try {
    const body = req.body;

    if (body.entry) {
      const msg = body.entry[0].changes[0].value.messages?.[0];

      if (msg) {
        const from = msg.from;
        const text = msg.text?.body || "";

        console.log("Message:", text);

        // MENU
        if (text.toLowerCase() === "menu") {
          return await sendMessage(
            from,
            "🛍️ Products:\n1. Gold - GHS 500\n2. Service - GHS 200\nReply with 'order gold'"
          );
        }

        // ORDER
        if (text.toLowerCase().includes("order")) {
          const order = new Order({
            phone: from,
            product: text,
            quantity: 1
          });

          await order.save();

          return await sendMessage(from, "✅ Order received!");
        }

        // AI REPLY
        const aiReply = await getAIReply(text);
        await sendMessage(from, aiReply);
      }
    }

    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

module.exports = router;