const path = require('path');
const fs = require('fs');
const solc = require('solc');

// Path to the contracts directory
const contractsPath = path.resolve(__dirname, 'contracts');

// Path to the build directory for compiled contracts
const buildPath = path.resolve(__dirname, 'build');

// Example: Path to a specific Solidity file
const contractFile = path.resolve(contractsPath, 'Inbox.sol');
const src = fs.readFileSync(contractFile, 'utf8');

// Correct input format for newer solc versions
const input = {
    language: 'Solidity',
    sources: {
        'Inbox.sol': {
            content: src
        }
    },
    settings: {
        outputSelection: {
            '*': {
                '*': ['*']
            }
        }
    }
};

// Use JSON.stringify for the input
const output = JSON.parse(solc.compile(JSON.stringify(input)));

// Check for compilation errors
if (output.errors) {
    output.errors.forEach(error => {
        console.log(error.formattedMessage);
    });
}

console.log(output.contracts['Inbox.sol'].Inbox);

module.exports = {
    contractsPath,
    buildPath,
    contractFile,
    compiledContract: output
};
