//часть 1
require('dotenv').config();
const {hashPasswords}=require('./bcryptTest');
console.log("Имя:",process.env.NAME);
console.log("Фамилия:",process.env.SURNAME);
console.log("Группа:",process.env.GROUP);
console.log("ИНомер:",process.env.NUMBER);

//часть 2
const fileManager = require('./fileManager');

async function test() {
    console.log("тест");

    // 1. Создание папки
    fileManager.createFolderSync('testFolder');
    console.log("Папка создана");

    // 2. Запись в файл
    fileManager.writeFileSync('testFolder/test.txt', 'Hello 123 WORLD');
    console.log("Файл записан");

    // 3. Чтение файла
    let data = fileManager.readFileSync('testFolder/test.txt');
    console.log("Содержимое файла:", data);

    // 4. Очистка шума
    fileManager.cleanFileSync('testFolder/test.txt');
    console.log("Шум удалён");

    // 5. Чтение после очистки
    data = fileManager.readFileSync('testFolder/test.txt');
    console.log("После очистки:", data);

    // 6. Копирование файла
    fileManager.copyFileSync('testFolder/test.txt', 'testFolder/copy.txt');
    console.log("Файл скопирован");

    // 7. Полная перезапись
    fileManager.updateFileSync('testFolder/test.txt', 'NEW DATA 999');
    console.log("Файл обновлён");

    // 8. Очистка файла
    fileManager.clearFileSync('testFolder/test.txt');
    console.log("Файл очищен");

    // 9. Вывод файлов проекта
    console.log("Файлы проекта:");
    fileManager.listProjectFilesSync();

    // 10. Удаление папки
    fileManager.deleteFolderSync('testFolder');
    console.log("Папка удалена");

    console.log("конец теста");
}

test();

//часть 3

(async ()=>{
	await hashPasswords();
	console.log("Все пароли зашифрованы");
})();