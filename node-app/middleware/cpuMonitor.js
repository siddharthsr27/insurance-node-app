const os = require("os");

setInterval(() => {
  const usage = (os.loadavg()[0] / os.cpus().length) * 100;
  console.log(`CPU Usage: ${usage.toFixed(2)}%`);
}, 10000);
