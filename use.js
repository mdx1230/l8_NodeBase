const { loadData } = require('./dataLoader');
const { sortStrings } = require('./stringSorter');
const { createFolderSync, writeFileSync } = require('./fsModule');

async function main() {
    // 1. Загрузим всех пользователей
    const url = 'https://jsonplaceholder.typicode.com/users';
    const result = await loadData(url);

    if (result.error) {
        console.log("Ошибка загрузки данных:", result.error);
        return;
    }

    const users = result.data; // массив объектов user
    console.log(`Загружено ${users.length} пользователей`);

    // 2. Получим имена и email
    const names = users.map(u => u.name);
    const emails = users.map(u => u.email);

    // 3. Сортировка имен
    const sortedNames = sortStrings(names);

    // 4. Создание структуры папок
    createFolderSync('users');

    // 5. Запись в файлы
    writeFileSync('users/names.txt', sortedNames.join('\n'));
    writeFileSync('users/emails.txt', emails.join('\n'));

    console.log("Файлы names.txt и emails.txt созданы в папке users");
}

main();