const express = require("express");

const uploadRoutes = require("./routes/upload.routes");
const policyRoutes = require("./routes/policy.routes");
const scheduleRoutes = require("./routes/schedule.routes");

require("./middleware/cpuMonitor");

const app = express();
app.use(express.json());

app.use("/api", uploadRoutes);
app.use("/api/policies", policyRoutes);
app.use("/api/messages", scheduleRoutes);

module.exports = app;
