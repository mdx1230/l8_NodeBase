const fs = require('fs');
const path = require('path');

function createFolderSync(folderPath) {
    fs.mkdirSync(folderPath, { recursive: true });
}

function writeFileSync(filePath, data) {
    fs.writeFileSync(filePath, data, 'utf8');
}

// Экспорт функций отдельно
module.exports = { createFolderSync, writeFileSync };