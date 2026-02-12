const bcrypt = require('bcrypt');

const passwords = [
    "pass1", "pass2", "pass3", "pass4", "pass5",
    "pass6", "pass7", "pass8", "pass9", "pass10",
    "pass11", "pass12", "pass13"
];

async function hashPasswords() {
    console.log("Хеширование началось\n");

    const promises = passwords.map(async (password, index) => {
        const start = Date.now();

        await bcrypt.hash(password, 10);

        const end = Date.now();
        const time = end - start;

        console.log(`Пароль ${index + 1} зашифрован за ${time} мс`);
        return time;
    });

    const times = await Promise.all(promises);

    console.log("\n");
    console.log("Время отличается, потому что bcrypt использует CPU и работает параллельно.");
    console.log("Часть потоков ждёт освобождения ресурсов процессора.");
}

module.exports={hashPasswords};
