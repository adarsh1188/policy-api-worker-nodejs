const os = require('os');

function getCPUUsage() {
  const cpus = os.cpus();
  let idle = 0;
  let total = 0;

  cpus.forEach(cpu => {
    for (type in cpu.times) {
      total += cpu.times[type];
    }
    idle += cpu.times.idle;
  });

  return 100 - ~~((idle / total) * 100);
}

setInterval(() => {
  const usage = getCPUUsage();
  console.log(`CPU Usage: ${usage}%`);
  if (usage > 70) {
    console.log('CPU usage above 70%! Restarting server...');
    process.exit(1);
  }
}, 5000);