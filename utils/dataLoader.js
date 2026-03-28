const fs = require('fs');
const path = require('path');

function loadJson(relativePath) {
  const absolutePath = path.resolve(__dirname, '..', relativePath);
  return JSON.parse(fs.readFileSync(absolutePath, 'utf-8'));
}

module.exports = { loadJson };
