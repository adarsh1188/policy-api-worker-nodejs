const mongoose = require('mongoose');
module.exports = mongoose.model('Policy', new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  agentId: mongoose.Schema.Types.ObjectId,
  accountId: mongoose.Schema.Types.ObjectId,
  carrierId: mongoose.Schema.Types.ObjectId,
  policyNumber: String,
  policyType: String,
  policyStartDate: String,
  policyEndDate: String,
  premiumAmount: Number,
  premiumWritten: Number,
  categoryName: String,
  applicantId: String,
  hasActiveClient: String
}));