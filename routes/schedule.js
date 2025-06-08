const router = require('express').Router();
const Message = require('../models/Message');
const schedule = require('node-cron');

router.post('/', async (req, res) => {
  try {
    const { message, day, time } = req.body; // time format: 'HH:mm'
    const [hour, minute] = time.split(':');
    const now = new Date();
    const targetDate = new Date(now);
    targetDate.setDate(
      now.getDate() + ((7 + day - now.getDay()) % 7)
    );
    targetDate.setHours(parseInt(hour), parseInt(minute), 0);

    const saved = await Message.create({ message, postAt: targetDate });

    const cronExpr = `${minute} ${hour} * * ${day}`;
    schedule.schedule(cronExpr, () => {
      console.log(`⏰ Scheduled Message: ${message}`);
    });

    res.send({ message: 'Message scheduled successfully', saved });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

module.exports = router;