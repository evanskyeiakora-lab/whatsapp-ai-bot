router.get("/", (req, res) => {
  const VERIFY_TOKEN = "abc123"; // hardcode for now

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  } else {
    return res.status(403).send("Forbidden");
  }
});