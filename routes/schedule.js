const router = require('express').Router();
const Message = require('../models/Message');

router.post('/', async (req, res) => {
  try {
    const { message, day, time } = req.body;
    await Message.create({ message, day, time });
    res.send({ message: 'Scheduled message saved successfully' });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

module.exports = router;