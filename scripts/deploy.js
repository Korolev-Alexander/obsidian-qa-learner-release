const fs = require('fs');
const path = require('path');

// Целевая папка плагина в тестовом хранилище Obsidian.
// Путь к хранилищу задаётся переменной окружения, чтобы не хранить
// локальные пути в публичном исходном коде.
const vaultPath = process.env.QA_LEARNER_TEST_VAULT;
if (!vaultPath) {
  console.error('Укажите путь к тестовому хранилищу в QA_LEARNER_TEST_VAULT');
  process.exit(1);
}
const targetDir = path.join(vaultPath, '.obsidian', 'plugins', 'qa-learner');

// Создаём папку рекурсивно, если её нет
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// Копируем файлы
const files = ['main.js', 'manifest.json', 'styles.css', 'USER_README.md', 'USER_README_EN.md'];
for (const file of files) {
  fs.copyFileSync(file, path.join(targetDir, file));
  console.log(`✅ ${file} скопирован в ${targetDir}`);
}
