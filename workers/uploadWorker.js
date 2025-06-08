const { parentPort, workerData } = require('worker_threads');
const parseFile = require('../utils/parseFile');
const mongoose = require('mongoose');
const Agent = require('../models/Agent');
const User = require('../models/User');
const Account = require('../models/Account');
const LOB = require('../models/LOB');
const Carrier = require('../models/Carrier');
const Policy = require('../models/Policy');

mongoose.connect('mongodb://localhost:27017/insurance', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  const records = await parseFile(workerData.filePath);
  // logic to save to each collection based on your schema
  for (const record of records) {
    const user = await User.create({ username: record.username, email: record.email });
    const agent = await Agent.create({ name: record.agent });
    const acc = await Account.create({ accountName: record.account });
    const lob = await LOB.create({ name: record.lob });
    const carrier = await Carrier.create({ name: record.carrier });
    await Policy.create({
      userId: user._id,
      agentId: agent._id,
      accountId: acc._id,
      lobId: lob._id,
      carrierId: carrier._id,
      policyNumber: record.policyNumber
    });
  }
  parentPort.postMessage({ message: 'File processed successfully' });
}).catch(err => parentPort.postMessage({ error: err.message }));