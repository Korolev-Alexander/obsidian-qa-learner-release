# Q&A Learner — User Guide

**Q&A Learner** is an Obsidian plugin that turns your notes into question–answer cards and helps you learn them with spaced repetition (the SM-2 algorithm).

---

## What the plugin can do

- **Collections** — group cards by topic (each collection is a folder in the vault).
- **Learning mode** — a "question → answer → rating" session powered by SM-2: the plugin decides when to show a card again.
- **Preview mode** — browse cards without changing their statistics.
- **Statistics** — daily progress, streaks, activity charts and card status distribution.
- **Smart import** — create a collection from a single note or from an entire folder.
- **Hotkeys** — study without the mouse.
- **Appearance** — neon colors, an acrylic rating bar and color schemes.

---

## Creating a collection

There are three ways:

1. **In the plugin window** — press the **«+»** button next to the collection search bar and enter a name.
2. **In the plugin settings** — use the "Create a new collection" section.
3. **From the file menu** — right-click a folder inside the collections folder and choose "Create a collection from folder".

> A collection is stored as the folder `Collections/<Name>` in your vault.

---

## Adding cards

1. Open Q&A Learner (the 🧠 ribbon icon or the "Open Q&A Learner" command).
2. Choose the active collection in the search bar.
3. Type a question into the left panel and press **"Add question"**.
4. Attach an answer: drag a note into the answer buffer on the right and link it to a question — manually or with the **"Attach in order"** button.

A card is a question (text) plus an answer (note in the vault). Answers can contain images, video, audio and any Markdown.

---

## Studying

1. Press the **"Learning"** button in the collection window (or use the "Start learning" command).
2. Configure the session: collection, filter (all / new / due) and order (sequential / random).
3. Read the question → reveal the answer → rate yourself:
   - 🔴 **Hard** — show again soon;
   - 🟡 **Good** — medium interval;
   - 🟢 **Easy** — long interval.
4. When the session ends you will see a summary.

A card is considered **learned** after 5 successful repetitions. Statistics are updated after every rating.

---

## Importing from notes and folders

Press the **"Import"** button in the collection window:

- **From a note** — questions are taken from list items (`-`, `*`, `1.`) and `###` headings; answers are everything between consecutive questions. A separate answer note is created for each question.
- **From a folder** — every note becomes a card: the file name becomes the question and the note body becomes the answer. Files are sorted naturally (1, 2, ..., 10, 11).

A collection is created and activated automatically after the import.

---

## Hotkeys

| Action | Default | Where to change |
|---|---|---|
| Show / hide the answer | `↑` | Settings → "Show answer hotkey" |
| Rate "Hard" | `←` | Settings → "Card rating keys" |
| Rate "Good" | `↓` | the same setting |
| Rate "Easy" | `→` | the same setting |

Rating keys can be switched to `A/S/D`, set to custom keys, or disabled.

---

## Settings

Open them from **Settings → Q&A Learner** (or the "Open Q&A settings" command).

### General
- **Default collections folder** — where new collections are stored (`Collections` by default).
- **Daily goal** — how many cards to learn per day (10 by default).
- **Create/delete collections** and **export plugin data to JSON**.

### Learning mode (appearance)
- **Acrylic rating bar background** and its opacity.
- **Rating button color scheme**: neon or monochrome.
- **Neon colors**: timer, eye button, daily-goal card, statistics scope toggle, preview mode, main buttons, ribbon icon. Theme accent color is used by default.
- Answer text in learning and preview matches a regular Obsidian note and follows the global text size setting.
- **Hotkeys** (see the table above).
- **Fullscreen answer** — the ⛶ button toggles the answer width or opens it in fullscreen mode (Fullscreen API).

### Chart glow
- Intensity and blur radius of the neon glow on statistics charts.

---

## Commands (Ctrl+P)

| Command | Description |
|---|---|
| Open Q&A Learner | Opens the collections view |
| Start learning | Starts a learning session |
| Learning statistics | Opens the statistics window |
| Open Q&A settings | Opens the plugin settings |

---

## Good to know

- **Preview mode** (the 👀 button) never changes statistics — use it to review cards freely.
- Deleting a collection from the collections folder moves its folder to the Obsidian trash. Folders outside the collections folder are never deleted — only the collection record is removed.
- Plugin data is stored in the plugin's `data.json`; answers are regular vault files.
- Everything is stored locally. The plugin does not send data to external services.
