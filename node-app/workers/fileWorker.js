const { workerData, parentPort } = require("worker_threads");
const mongoose = require("mongoose");
const csv = require("csv-parser");
const fs = require("fs");

require("dotenv").config();

mongoose.connect(process.env.MONGO_URI);

const User = require("../models/User");
const Policy = require("../models/Policy");

fs.createReadStream(workerData.filePath)
  .pipe(csv())
  .on("data", async row => {
    const user = await User.findOneAndUpdate(
      { email: row.email },
      row,
      { upsert: true, new: true }
    );

    await Policy.create({
      policyNumber: row.policy_number,
      userId: user._id
    });
  })
  .on("end", () => parentPort.postMessage("File processed"));
