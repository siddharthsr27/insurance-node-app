const express = require("express");
const User = require("../models/User");
const Policy = require("../models/Policy");

const router = express.Router();

router.get("/search", async (req, res) => {
  const user = await User.findOne({ firstName: req.query.username });
  if (!user) return res.status(404).json({ message: "User not found" });

  const policies = await Policy.find({ userId: user._id });
  res.json(policies);
});

router.get("/aggregate", async (req, res) => {
  const result = await Policy.aggregate([
    { $group: { _id: "$userId", totalPolicies: { $sum: 1 } } }
  ]);
  res.json(result);
});

module.exports = router;
