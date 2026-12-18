# Q&A Learner

**A spaced-repetition flashcard plugin for [Obsidian](https://obsidian.md) using the SM-2 algorithm.**

[English](#english) · [Русский](#русский)

- **Author:** Alexander Korolev
- **Platform:** desktop and mobile Obsidian
- **Interface languages:** English and Russian
- **License:** [MIT](LICENSE)
- **Version:** 1.0.0

## Screenshots

| Collections | Learning mode |
|---|---|
| ![Collections](screenshots/collections.png) | ![Learning question](screenshots/learning-question.png) |

| Learning answer | Preview mode |
|---|---|
| ![Learning answer](screenshots/learning-answer.png) | ![Preview mode](screenshots/preview.png) |

| Statistics | Settings |
|---|---|
| ![Statistics](screenshots/statistics.png) | ![Settings](screenshots/settings.png) |

---

## English

### Features

#### 📚 Collections
- A collection is a folder in your vault (`Collections/<Name>`) containing answer notes.
- Create collections manually, from an existing folder (right-click a folder → "Create a collection from folder"), or through smart import.
- Two-panel workspace: questions on the left, answer-note buffer on the right.
- Attach answer notes by drag-and-drop or with the "Attach in order" button.
- Edit, delete and reorder questions; search and switch between collections.

#### 🧠 Learning mode
- Question → answer → rating sessions powered by **SM-2**.
- Three ratings: **Hard / Good / Easy**.
- Intervals: `1 → 6 → interval × easeFactor` days; easeFactor never drops below `1.3`.
- Card statuses: `new → learning → review → learned` (a card is learned after 5 successful reviews).
- Choose a collection, filter cards (all / new / due) and pick the order (sequential / random).
- Session progress, timer and a summary screen.
- Answers are rendered as regular notes: images, video, audio and any Markdown are supported.
- Neon appearance, acrylic rating bar, configurable colors and hotkeys.

#### 👀 Preview mode
- Browse cards without rating them or changing statistics.
- Navigate with arrow keys, the eye button and a full-width/fullscreen answer mode.

#### 📊 Statistics
- Statistics for the current collection or for all collections.
- Learning streak, daily goal, activity charts for 7 days, 30 days and all time.
- Card status distribution, per-collection summary, goal editing, statistics reset and Markdown report export.

#### 📥 Smart import
- **From a note:** questions are taken from list items (`-`, `*`, `1.`) and `###` headings; answers are the text between questions. Code blocks and nested lists are handled correctly.
- **From a folder:** every note becomes a card (file name → question, body → answer), sorted naturally (`1, 2, …, 10, 11`).
- A collection is created and activated automatically. Relative Markdown links and images are rewritten for the new location.

#### ⚙️ Settings
- Interface language: English / Russian.
- Default collections folder, daily goal.
- Learning appearance: acrylic background, opacity, color scheme, neon colors.
- Show-answer hotkey and rating keys (arrows, A/S/D, custom keys or disabled).
- Fullscreen answer (Fullscreen API) and preview answer behavior.
- Statistics chart glow.
- Create/delete collections and export plugin data as JSON.

### Installation

#### From the Obsidian community plugin catalog
After the plugin is accepted into the catalog: **Settings → Community plugins → Browse → Q&A Learner**.

#### Manual installation
1. Download `main.js`, `manifest.json` and `styles.css` from [Releases](https://github.com/Korolev-Alexander/obsidian-qa-learner-release/releases).
2. Copy them into:
   ```
   <Vault>/.obsidian/plugins/qa-learner/
   ```
3. Restart Obsidian and enable **Q&A Learner** in **Settings → Community plugins**.

> Community plugins require Restricted Mode to be turned off.

### Usage

1. Open Q&A Learner from the 🧠 ribbon icon or the **Open Q&A Learner** command.
2. Create a collection with the **+** button or choose an existing one.
3. Add a question on the left and attach an answer note from the buffer on the right.
4. Press **Learning**, configure the session and rate your answers: **Hard / Good / Easy**.
5. Track your progress in Statistics.

#### Commands (Ctrl/Cmd+P)

| Command | Description |
|---|---|
| Open Q&A Learner | Opens the collections view |
| Start learning | Starts a learning session |
| Learning statistics | Opens the statistics window |
| Open Q&A settings | Opens the plugin settings |

#### Default hotkeys

| Action | Key |
|---|---|
| Show / hide the answer | `↑` |
| Rate "Hard" | `←` |
| Rate "Good" | `↓` |
| Rate "Easy" | `→` |

Hotkeys can be changed in settings: A/S/D preset, custom keys or disabled.

#### Data
- Settings, collections, cards and statistics are stored locally in the plugin's `data.json`.
- Answers are regular vault notes. The plugin sends no data to external services.
- Deleting a collection moves its folder to the Obsidian trash if it is inside the collections folder and is not shared; otherwise only the collection record is removed.

### Development

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev      # watch build
npm run build    # type-check + production build
npm test         # Jest tests
npm run deploy   # copy to the test vault configured in scripts/deploy.js
npm run publish  # build release files and push them to the release repository
```

### License

[MIT](LICENSE)

---

## Русский

### Возможности

#### 📚 Коллекции
- Коллекция — это папка в хранилище (`Collections/<Имя>`), в которой лежат заметки-ответы.
- Создание коллекций вручную, из существующей папки (ПКМ по папке → «Создать коллекцию из папки») и через умный импорт.
- Двухпанельный режим: слева вопросы, справа буфер файлов-ответов.
- Привязка заметок-ответов перетаскиванием (drag-and-drop) или кнопкой «Привязать по порядку».
- Редактирование, удаление и сортировка вопросов, поиск и переключение коллекций.

#### 🧠 Режим обучения
- Сессия «вопрос → ответ → оценка» с алгоритмом **SM-2**.
- Три оценки: **Сложно / Нормально / Легко**.
- Интервалы: `1 → 6 → interval × easeFactor` дней; easeFactor не опускается ниже `1.3`.
- Статусы карточек: `new → learning → review → learned` (карточка считается изученной после 5 успешных повторений).
- Выбор коллекции, фильтр карточек (все / новые / к повторению) и порядок показа (по порядку / случайно).
- Прогресс сессии, таймер и итоги после завершения.
- Ответ отображается как обычная заметка: поддерживаются картинки, видео, аудио и любой Markdown.
- Неоновое оформление, акриловый фон панели оценки, настраиваемые цвета и горячие клавиши.

#### 👀 Режим просмотра
- Карточки можно листать без оценки и без изменения статистики.
- Навигация стрелками, кнопкой-глазом и полноэкранным режимом ответа.

#### 📊 Статистика
- Статистика по текущей коллекции или по всем коллекциям сразу.
- Серия дней, дневная цель, графики активности за 7 дней, 30 дней и всё время.
- Распределение карточек по статусам, сводка по коллекциям, редактирование цели, очистка статистики и экспорт отчёта в Markdown.

#### 📥 Умный импорт
- **Из заметки:** вопросы берутся из пунктов списка (`-`, `*`, `1.`) и заголовков `###`, ответы — текст между вопросами. Блоки кода и вложенные списки обрабатываются корректно.
- **Из папки:** каждая заметка становится карточкой (имя файла → вопрос, содержимое → ответ), файлы сортируются в естественном порядке (`1, 2, …, 10, 11`).
- Коллекция создаётся и активируется автоматически. Относительные Markdown-ссылки и картинки пересчитываются под новое расположение.

#### ⚙️ Настройки
- Язык интерфейса: русский / английский.
- Папка коллекций по умолчанию и дневная цель.
- Внешний вид обучения: акриловый фон, прозрачность, цветовая схема, цвета неона.
- Горячая клавиша показа ответа и клавиши оценки (стрелки, A/S/D, свои клавиши или отключение).
- Полноэкранный режим ответа (Fullscreen API) и поведение ответа в режиме просмотра.
- Свечение диаграмм статистики.
- Создание и удаление коллекций, экспорт данных плагина в JSON.

### Установка

#### Из магазина плагинов Obsidian
После публикации плагин можно установить из сообщества: **Настройки → Сторонние плагины → Обзор → Q&A Learner**.

#### Вручную
1. Скачайте `main.js`, `manifest.json` и `styles.css` из раздела [Releases](https://github.com/Korolev-Alexander/obsidian-qa-learner-release/releases).
2. Скопируйте их в папку:
   ```
   <Vault>/.obsidian/plugins/qa-learner/
   ```
3. Перезагрузите Obsidian и включите **Q&A Learner** в настройках: **Настройки → Сторонние плагины → Q&A Learner**.

> Для работы сторонних плагинов должен быть отключён ограниченный режим (Restricted Mode).

### Использование

1. Откройте Q&A Learner: иконка 🧠 на левой панели или команда **«Открыть Q&A Learner»**.
2. Создайте коллекцию кнопкой **«+»** или выберите существующую.
3. Добавьте вопрос в левую панель и привяжите к нему заметку-ответ из буфера справа.
4. Нажмите **«Обучение»**, выберите параметры сессии и оценивайте ответы: **Сложно / Нормально / Легко**.
5. Следите за прогрессом в статистике.

#### Команды (Ctrl/Cmd+P)

| Команда | Описание |
|---|---|
| Открыть Q&A Learner | Открывает окно коллекций |
| Начать обучение | Запускает сессию обучения |
| Общая статистика по обучению | Открывает окно статистики |
| Открыть настройки Q&A | Открывает настройки плагина |

#### Горячие клавиши по умолчанию

| Действие | Клавиша |
|---|---|
| Показать / скрыть ответ | `↑` |
| Оценка «Сложно» | `←` |
| Оценка «Нормально» | `↓` |
| Оценка «Легко» | `→` |

Клавиши можно переназначить в настройках: пресет `A/S/D`, свои клавиши или полное отключение.

#### Данные
- Настройки, коллекции, карточки и статистика хранятся локально в `data.json` плагина.
- Ответы — обычные заметки хранилища. Плагин не отправляет данные во внешние сервисы.
- Удаление коллекции перемещает её папку в корзину Obsidian, если папка находится внутри папки коллекций и не используется другой коллекцией; иначе удаляется только запись коллекции.

### Разработка

Требования: Node.js 18+ и npm.

```bash
npm install
npm run dev      # watch-сборка
npm run build    # проверка типов + production-сборка
npm test         # тесты Jest
npm run deploy   # копирование в тестовое хранилище из scripts/deploy.js
npm run publish  # сборка релизных файлов и push в релизный репозиторий
```

### Лицензия

[MIT](LICENSE)
