const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Папка релиза (отдельный git-репозиторий для GitHub)
const releaseDir = path.join(__dirname, '..', 'release');
const rootDir = path.join(__dirname, '..');

// Remote для публичного релизного репозитория на GitHub
const RELEASE_REMOTE = 'git@github.com:Korolev-Alexander/obsidian-qa-learner-release.git';

/**
 * Выполняет команду в указанной папке, вывод — в консоль.
 * @param {string} cmd - команда shell
 * @param {string} cwd - рабочая папка
 */
function run(cmd, cwd) {
  execSync(cmd, { stdio: 'inherit', cwd });
}

/**
 * Читает текущую версию плагина из manifest.json.
 * @returns {string}
 */
function getVersion() {
  const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'manifest.json'), 'utf-8'));
  return manifest.version;
}

/**
 * Читает минимальную версию Obsidian из manifest.json.
 * @returns {string}
 */
function getMinAppVersion() {
  const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'manifest.json'), 'utf-8'));
  return manifest.minAppVersion || '1.0.0';
}

// 1. Сборка (tsc + esbuild, без деплоя в тестовое хранилище)
console.log('🔨 Сборка плагина...');
run('npm run build', rootDir);

const version = getVersion();
console.log(`📦 Версия релиза: v${version}`);

// 2. Создаём папку release/, если её нет
if (!fs.existsSync(releaseDir)) {
  fs.mkdirSync(releaseDir, { recursive: true });
  console.log(`📁 Создана папка ${releaseDir}`);
}

// 3. Копируем файлы релиза
const files = ['main.js', 'manifest.json', 'styles.css', 'README.md'];
for (const file of files) {
  fs.copyFileSync(path.join(rootDir, file), path.join(releaseDir, file));
  console.log(`✅ ${file} скопирован в release/`);
}

// Скриншоты нужны, чтобы картинки в README работали в релизном репозитории
const screenshotsDir = path.join(rootDir, 'screenshots');
if (fs.existsSync(screenshotsDir)) {
  fs.cpSync(screenshotsDir, path.join(releaseDir, 'screenshots'), { recursive: true });
  console.log('✅ screenshots/ скопированы в release/');
} else {
  console.warn('⚠️ Папка screenshots/ не найдена — README останется без картинок');
}

// LICENSE копируется, только если существует
const licensePath = path.join(rootDir, 'LICENSE');
if (fs.existsSync(licensePath)) {
  fs.copyFileSync(licensePath, path.join(releaseDir, 'LICENSE'));
  console.log('✅ LICENSE скопирован в release/');
} else {
  console.warn('⚠️ LICENSE не найден в корне проекта — пропущен');
}

// 4. Проверяем/создаём versions.json (требование каталога плагинов Obsidian)
const versionsPath = path.join(releaseDir, 'versions.json');
let versions = {};
if (fs.existsSync(versionsPath)) {
  versions = JSON.parse(fs.readFileSync(versionsPath, 'utf-8'));
}
if (!versions[version]) {
  versions[version] = getMinAppVersion();
  fs.writeFileSync(versionsPath, JSON.stringify(versions, null, '\t') + '\n');
  console.log(`✅ versions.json: добавлена версия ${version}`);
} else {
  console.log(`✅ versions.json уже содержит версию ${version}`);
}

// 5. Инициализируем git в release/, если ещё не инициализирован
const gitDir = path.join(releaseDir, '.git');
if (!fs.existsSync(gitDir)) {
  run('git init -b main', releaseDir);
  console.log('🔧 Git инициализирован в release/ (ветка main)');
}

// 6. Настраиваем remote origin на релизный репозиторий GitHub
let remotes = '';
try {
  remotes = execSync('git remote', { cwd: releaseDir }).toString();
} catch (e) {
  // git remote ничего не вернул — пусто
}
if (remotes.split('\n').includes('origin')) {
  run(`git remote set-url origin ${RELEASE_REMOTE}`, releaseDir);
} else {
  run(`git remote add origin ${RELEASE_REMOTE}`, releaseDir);
}
console.log('🔗 Remote origin настроен на релизный репозиторий GitHub');

// 7. Коммит и публикация
run('git add .', releaseDir);
try {
  run(`git commit -m "Release v${version}"`, releaseDir);
} catch (e) {
  console.log('ℹ️ Нет изменений для коммита — выполняется только push');
}
run('git push -u origin main', releaseDir);

console.log(`🚀 Релиз v${version} опубликован в GitHub!`);
