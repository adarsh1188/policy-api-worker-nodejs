const os = require('os');
const { exec } = require('child_process');

setInterval(() => {
  const cpus = os.cpus();
  const usage = cpus.reduce((acc, cpu) => {
    const total = Object.values(cpu.times).reduce((t, n) => t + n, 0);
    const idle = cpu.times.idle;
    return acc + (1 - idle / total);
  }, 0) / cpus.length;

  const percent = Math.round(usage * 100);
  console.log(`CPU Usage: ${percent}%`);

  if (percent > 70) {
    console.log('⚠️ High CPU usage. Restarting app...');
    exec('pm2 restart app', (err) => {
      if (err) console.error('Failed to restart server:', err);
    });
  }
}, 5000);