const path = require('path');
const fs = require('fs');

// Path to the contracts directory
const contractsPath = path.resolve(__dirname, 'contracts');

// Path to the build directory for compiled contracts
const buildPath = path.resolve(__dirname, 'build');

// Example: Path to a specific Solidity file
const contractFile = path.resolve(contractsPath, 'Inbox.sol');
const src = fs.readFileSync(contractFile, 'utf8');

console.log('Contract Source:', src);

module.exports = {
  contractsPath,
  buildPath,
  contractFile
};
