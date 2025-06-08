const router = require('express').Router();
const Policy = require('../models/Policy');
const User = require('../models/User');

router.get('/:username', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username });
    if (!user) return res.status(404).send({ message: 'User not found' });

    const policies = await Policy.find({ userId: user._id });
    res.send({ user, policies });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

module.exports = router;