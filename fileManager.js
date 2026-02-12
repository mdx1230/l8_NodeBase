const fs = require('fs');
const path = require('path');

/* =====================================================
   1. запись
===================================================== */

// Синхронная
function writeFileSync(filePath, data) {
    fs.writeFileSync(filePath, data, 'utf8');
}

// Асинхронная
async function writeFileAsync(filePath, data) {
    await fs.promises.writeFile(filePath, data, 'utf8');
}


/* =====================================================
   2. чтение
===================================================== */

function readFileSync(filePath) {
    return fs.readFileSync(filePath, 'utf8');
}

async function readFileAsync(filePath) {
    return await fs.promises.readFile(filePath, 'utf8');
}


/* =====================================================
   3. изменение
===================================================== */

function updateFileSync(filePath, newData) {
    fs.writeFileSync(filePath, newData, 'utf8');
}

async function updateFileAsync(filePath, newData) {
    await fs.promises.writeFile(filePath, newData, 'utf8');
}


/* =====================================================
   4. удаление
===================================================== */

function clearFileSync(filePath) {
    fs.writeFileSync(filePath, '', 'utf8');
}

async function clearFileAsync(filePath) {
    await fs.promises.writeFile(filePath, '', 'utf8');
}


/* =====================================================
   5. удаление шума
===================================================== */

function cleanFileSync(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/[0-9]/g, '');
    content = content.toLowerCase();
    fs.writeFileSync(filePath, content, 'utf8');
}

async function cleanFileAsync(filePath) {
    let content = await fs.promises.readFile(filePath, 'utf8');
    content = content.replace(/[0-9]/g, '');
    content = content.toLowerCase();
    await fs.promises.writeFile(filePath, content, 'utf8');
}


/* =====================================================
   6. копирование
===================================================== */

function copyFileSync(source, destination) {
    fs.copyFileSync(source, destination);
}

async function copyFileAsync(source, destination) {
    await fs.promises.copyFile(source, destination);
}


/* =====================================================
   7. создание папки
===================================================== */

function createFolderSync(folderPath) {
    fs.mkdirSync(folderPath, { recursive: true });
}

async function createFolderAsync(folderPath) {
    await fs.promises.mkdir(folderPath, { recursive: true });
}


/* =====================================================
   8. удаление папкм
===================================================== */

function deleteFolderSync(folderPath) {
    fs.rmSync(folderPath, { recursive: true, force: true });
}

async function deleteFolderAsync(folderPath) {
    await fs.promises.rm(folderPath, { recursive: true, force: true });
}


/* =====================================================
   9. вывод файлов
===================================================== */

function listProjectFilesSync(dir = __dirname) {
    const exclude = ['node_modules', '.git', 'package.json', 'package-lock.json', '.env'];
    const items = fs.readdirSync(dir);

    items.forEach(item => {
        if (!exclude.includes(item)) {
            console.log(path.join(dir, item));
        }
    });
}

async function listProjectFilesAsync(dir = __dirname) {
    const exclude = ['node_modules', '.git', 'package.json', 'package-lock.json', '.env'];
    const items = await fs.promises.readdir(dir);

    items.forEach(item => {
        if (!exclude.includes(item)) {
            console.log(path.join(dir, item));
        }
    });
}
/* =====================================================
   10. удаление файлов
===================================================== */

function cleanProjectSync(dir = __dirname) {
    const exclude = ['node_modules', '.git', 'package.json', 'package-lock.json', '.env'];
    const items = fs.readdirSync(dir);

    items.forEach(item => {
        if (!exclude.includes(item)) {
            const fullPath = path.join(dir, item);
            fs.rmSync(fullPath, { recursive: true, force: true });
        }
    });
}

async function cleanProjectAsync(dir = __dirname) {
    const exclude = ['node_modules', '.git', 'package.json', 'package-lock.json', '.env'];
    const items = await fs.promises.readdir(dir);

    for (const item of items) {
        if (!exclude.includes(item)) {
            const fullPath = path.join(dir, item);
            await fs.promises.rm(fullPath, { recursive: true, force: true });
        }
    }
}


/* =====================================================
   экспорт функций
===================================================== */

module.exports = {
    writeFileSync,
    writeFileAsync,
    readFileSync,
    readFileAsync,
    updateFileSync,
    updateFileAsync,
    clearFileSync,
    clearFileAsync,
    cleanFileSync,
    cleanFileAsync,
    copyFileSync,
    copyFileAsync,
    createFolderSync,
    createFolderAsync,
    deleteFolderSync,
    deleteFolderAsync,
    listProjectFilesSync,
    listProjectFilesAsync,
    cleanProjectSync,
    cleanProjectAsync
};