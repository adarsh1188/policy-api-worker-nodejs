const express = require('express');
const mongoose = require('mongoose');
const app = express();
const uploadRoute = require('./routes/upload');
const searchRoute = require('./routes/search');
const aggregateRoute = require('./routes/aggregate');
const scheduleRoute = require('./routes/schedule');
require("dotenv").config();


app.use(express.json());
app.use('/upload', uploadRoute);
app.use('/search', searchRoute);
app.use('/aggregate', aggregateRoute);
app.use('/schedule', scheduleRoute);

const PORT = process.env.PORT || 3001

mongoose.connect(process.env.mongo || 'mongodb://localhost:27017/insurance', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB Error:', err));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

require('./monitor/cpuMonitor');