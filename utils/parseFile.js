const xlsx = require('xlsx');
const fs = require('fs');

module.exports = function parseFile(filePath) {
  const workbook = xlsx.readFile(filePath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = xlsx.utils.sheet_to_json(sheet);
  fs.unlinkSync(filePath);
  return data;
};