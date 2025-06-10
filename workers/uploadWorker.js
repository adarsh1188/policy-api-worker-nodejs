const { parentPort, workerData } = require('worker_threads');
const parseFile = require('../utils/parseFile');
const mongoose = require('mongoose');
const Agent = require('../models/Agent');
const User = require('../models/User');
const Account = require('../models/Account');
const Carrier = require('../models/Carrier');
const Policy = require('../models/Policy');

mongoose.connect('mongodb://localhost:27017/insurance', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  const records = await parseFile(workerData.filePath);
  for (const record of records) {
    const agent = await Agent.create({ name: record.agent });
    const user = await User.create({
      username: record.firstname,
      email: record.email,
      gender: record.gender,
      city: record.city,
      state: record.state,
      zip: record.zip,
      phone: record.phone,
      address: record.address,
      dob: record.dob
    });
    const acc = await Account.create({ accountName: record.account_name });
    const carrier = await Carrier.create({ name: record.company_name });
    await Policy.create({
      userId: user._id,
      agentId: agent._id,
      accountId: acc._id,
      carrierId: carrier._id,
      policyNumber: record.policy_number,
      policyType: record.policy_type,
      policyStartDate: record.policy_start_date,
      policyEndDate: record.policy_end_date,
      premiumAmount: record.premium_amount,
      premiumWritten: record.premium_amount_written,
      categoryName: record.category_name,
      applicantId: record['Applicant ID'],
      hasActiveClient: record['hasActive ClientPolicy']
    });
  }
  parentPort.postMessage({ message: 'File processed successfully' });
}).catch(err => parentPort.postMessage({ error: err.message }));