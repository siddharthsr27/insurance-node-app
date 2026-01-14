const mongoose = require("mongoose");

const PolicySchema = new mongoose.Schema({
  policyNumber: {
    type: String,
    required: true,
    unique: true
  },
  policyStartDate: {
    type: Date
  },
  policyEndDate: {
    type: Date
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  lobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "LOB",
    required: true
  },
  carrierId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Carrier",
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Policy", PolicySchema);
