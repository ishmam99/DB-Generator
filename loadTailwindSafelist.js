const fs = require('fs')

// Read the text file and split it into an array of classes
const safelist = fs
  .readFileSync('./assets/safelist.txt', 'utf-8')
  .trim()
  .split('\n')

module.exports = safelist
