const mongoose = require('mongoose');
module.exports = mongoose.model('User', new mongoose.Schema({
  username: String,
  email: String,
  gender: String,
  city: String,
  state: String,
  zip: String,
  dob: String,
  phone: String,
  address: String
}));