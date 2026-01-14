const express = require("express");
const ScheduledMessage = require("../models/ScheduledMessage");

const router = express.Router();

router.post("/schedule", async (req, res) => {
  const { message, day, time } = req.body;
  const scheduledAt = new Date(`${day} ${time}`);

  setTimeout(async () => {
    await ScheduledMessage.create({ message, scheduledAt });
  }, scheduledAt - new Date());

  res.json({ success: true });
});

module.exports = router;
