import { App, Modal, TFile, TFolder, Notice } from 'obsidian';
import type QAndALearnerPlugin from '../main';
import { t, getLanguage } from '../i18n';
import { normalizePath } from 'obsidian';
import type { Collection } from '../types';
import { sanitizeFileName } from '../utils';

/**
 * Результат импорта: созданная коллекция и количество добавленных карточек
 */
export interface ImportResult {
    collectionId: string;
    collectionName: string;
    cardsCount: number;
}

/**
 * Модалка «Умного создания коллекции»: импорт карточек из заметки или папки.
 *
 * - «Из заметки»: вопросы — строки-маркеры списка (-, *, 1. ...),
 *   ответы — всё содержимое между вопросами (в сыром Markdown).
 * - «Из папки»: каждая заметка = карточка (название → вопрос, тело → ответ).
 *
 * Создаётся новая коллекция с именем заметки/папки.
 */
export class ImportModal extends Modal {
    private onImported?: (result: ImportResult) => void | Promise<void>;
    private progressEl: HTMLElement | null = null;
    private progressFillEl: HTMLElement | null = null;
    private progressLabelEl: HTMLElement | null = null;

    constructor(
        app: App,
        private plugin: QAndALearnerPlugin
    ) {
        super(app);
    }

    /**
     * Устанавливает колбэк, вызываемый после успешного импорта
     */
    set onImportedCallback(callback: (result: ImportResult) => void | Promise<void>) {
        this.onImported = callback;
    }

    onOpen(): void {
        const { contentEl } = this;
        contentEl.empty();
        // Класс на корневом элементе модалки — для стилей скролла контента
        this.modalEl.addClass('qa-import-modal');
        contentEl.createEl('h2', { text: t('import.title') });
        contentEl.createEl('p', {
            text: t('import.desc'),
            cls: 'qa-import-desc'
        });

        const buttonsEl = contentEl.createDiv({ cls: 'qa-import-buttons' });

        // ── Из заметки ──
        const noteBtn = buttonsEl.createEl('button', { cls: 'qa-import-btn' });
        noteBtn.createDiv({ cls: 'qa-import-btn-title', text: t('import.fromNote') });
        noteBtn.createDiv({
            cls: 'qa-import-btn-desc',
            text: t('import.fromNoteDesc')
        });
        noteBtn.onclick = () => this.pickNote();

        // ── Из папки ──
        const folderBtn = buttonsEl.createEl('button', { cls: 'qa-import-btn' });
        folderBtn.createDiv({ cls: 'qa-import-btn-title', text: t('import.fromFolder') });
        folderBtn.createDiv({
            cls: 'qa-import-btn-desc',
            text: t('import.fromFolderDesc')
        });
        folderBtn.onclick = () => this.pickFolder();
    }

    /**
     * Открывает встроенный выбор файла Obsidian и обрабатывает выбранную заметку
     */
    private pickNote(): void {
        const modal = new Modal(this.app);
        modal.contentEl.createEl('h3', { text: t('import.chooseNote') });

        const input = modal.contentEl.createEl('input', {
            cls: 'qa-modal-input',
            attr: { type: 'text', placeholder: t('import.notePlaceholder') }
        });
        input.style.width = '100%';
        input.style.marginBottom = '12px';

        // Подсказки: список markdown-файлов, фильтруется по вводу
        const suggestionsEl = modal.contentEl.createDiv({ cls: 'qa-import-suggestions' });

        const renderSuggestions = (query: string) => {
            suggestionsEl.empty();
            const q = query.trim().toLowerCase();
            const files = this.app.vault.getMarkdownFiles()
                .filter(f => !q || f.path.toLowerCase().includes(q))
                .slice(0, 20);

            for (const file of files) {
                const item = suggestionsEl.createDiv({ cls: 'qa-import-suggestion', text: file.path });
                item.onclick = () => {
                    modal.close();
                    void this.importFromNote(file);
                };
            }
        };

        input.addEventListener('input', () => renderSuggestions(input.value));
        renderSuggestions('');

        const cancelBtn = modal.contentEl.createEl('button', { text: t('import.cancel') });
        cancelBtn.onclick = () => modal.close();

        modal.open();
        input.focus();
    }

    /**
     * Открывает выбор папки и обрабатывает выбранную папку
     */
    private pickFolder(): void {
        const modal = new Modal(this.app);
        modal.contentEl.createEl('h3', { text: t('import.chooseFolder') });

        const input = modal.contentEl.createEl('input', {
            cls: 'qa-modal-input',
            attr: { type: 'text', placeholder: t('import.folderPlaceholder') }
        });
        input.style.width = '100%';
        input.style.marginBottom = '12px';

        const suggestionsEl = modal.contentEl.createDiv({ cls: 'qa-import-suggestions' });

        // Собираем все папки Vault (из путей файлов + корневые папки)
        const folders = new Map<string, TFolder>();
        for (const file of this.app.vault.getMarkdownFiles()) {
            const parent = file.parent;
            if (parent) folders.set(parent.path, parent);
        }
        for (const folder of this.app.vault.getAllLoadedFiles()) {
            if (folder instanceof TFolder) folders.set(folder.path, folder);
        }

        const renderSuggestions = (query: string) => {
            suggestionsEl.empty();
            const q = query.trim().toLowerCase();
            const list = Array.from(folders.values())
                .filter(f => !q || f.path.toLowerCase().includes(q))
                .slice(0, 20);

            for (const folder of list) {
                const item = suggestionsEl.createDiv({ cls: 'qa-import-suggestion', text: folder.path });
                item.onclick = () => {
                    modal.close();
                    void this.importFromFolder(folder);
                };
            }
        };

        input.addEventListener('input', () => renderSuggestions(input.value));
        renderSuggestions('');

        const cancelBtn = modal.contentEl.createEl('button', { text: t('import.cancel') });
        cancelBtn.onclick = () => modal.close();

        modal.open();
        input.focus();
    }

    /**
     * Показывает неоновый прогресс-бар импорта (вместо кнопок выбора).
     * Прогресс обновляется по мере добавления карточек.
     * @param total - общее количество карточек к импорту
     */
    private showProgress(total: number): void {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h3', { text: t('import.importing') });

        this.progressLabelEl = contentEl.createDiv({
            cls: 'qa-import-progress-label',
            text: `0 / ${total}`
        });

        const barEl = contentEl.createDiv({ cls: 'qa-import-progress-bar' });
        this.progressFillEl = barEl.createDiv({ cls: 'qa-import-progress-fill' });
        this.progressFillEl.style.width = '0%';

        this.progressEl = barEl;
    }

    /**
     * Обновляет прогресс-бар импорта
     * @param done - количество обработанных карточек
     * @param total - общее количество карточек
     */
    private updateProgress(done: number, total: number): void {
        if (!this.progressFillEl || !this.progressLabelEl) return;
        const percent = total > 0 ? Math.round((done / total) * 100) : 100;
        this.progressFillEl.style.width = `${percent}%`;
        this.progressLabelEl.setText(`${done} / ${total}`);
    }

    /**
     * Импорт из заметки: парсит markdown на пары вопрос/ответ.
     * Вопрос — нумерованный пункт списка (1., 2., ...) или заголовок ###.
     * Для каждого вопроса создаётся отдельная заметка-ответ в технической
     * папке коллекции (Collections/<имя>/): ответы — обычные заметки
     * Obsidian с полным Markdown (картинки, медиа, форматирование),
     * их можно редактировать прямо в хранилище.
     * Название коллекции — первый заголовок # в заметке, иначе имя файла.
     */
    private async importFromNote(file: TFile): Promise<void> {
        let collection: Collection | null = null;
        const createdPaths: string[] = [];
        try {
            const content = await this.app.vault.read(file);
            const pairs = this.parseNote(content);

            if (pairs.length === 0) {
                new Notice(t('import.notice.noQuestions'));
                return;
            }

            // Прогресс-бар для массового импорта
            this.showProgress(pairs.length);

            // Название коллекции: первый заголовок # или имя файла (без расширения)
            const rawName = this.extractTitle(content) ?? file.basename;
            const collectionName = sanitizeFileName(rawName, 80) || file.basename;
            collection = await this.plugin.dataManager.createCollection(collectionName);

            // Техническая папка для заметок-ответов (создаётся вместе с коллекцией)
            const answersFolder = collection.folderPath;

            for (let i = 0; i < pairs.length; i++) {
                // Имя заметки из текста вопроса: недопустимые символы → "_",
                // повторы получают суффикс _2, _3, ...
                const noteName = this.uniqueNoteName(answersFolder, pairs[i].question);
                const notePath = `${answersFolder}/${noteName}.md`;

                // Ответ — полный Markdown-текст до следующего вопроса.
                // Относительные ссылки пересчитываются под новое расположение.
                const answer = this.rewriteRelativeLinks(
                    pairs[i].answer,
                    file.path,
                    notePath
                );
                await this.app.vault.create(notePath, answer);
                createdPaths.push(notePath);

                await this.plugin.dataManager.addCardToCollection(
                    collection.id,
                    pairs[i].question,
                    notePath
                );
                this.updateProgress(i + 1, pairs.length);
                // Даём UI отрисоваться между карточками
                await new Promise(resolve => setTimeout(resolve, 0));
            }

            await this.finishImport(collection.id, collection.name, pairs.length);
        } catch (error) {
            console.error('Ошибка импорта из заметки:', error);
            await this.cleanupFailedImport(collection, createdPaths);
            this.showError(error);
        }
    }

    /**
     * Формирует безопасное имя заметки из текста вопроса:
     * недопустимые в именах файлов символы заменяются на "_".
     * Если заметка с таким именем уже есть в папке — добавляется
     * суффикс _2, _3, ... до уникального имени.
     */
    private uniqueNoteName(folderPath: string, question: string): string {
        const safeName =
            sanitizeFileName(question, 60) || t('import.defaultQuestionName');
        let candidate = safeName;
        let suffix = 2;

        while (this.app.vault.getAbstractFileByPath(`${folderPath}/${candidate}.md`)) {
            candidate = `${safeName}_${suffix}`;
            suffix++;
        }

        return candidate;
    }

    /**
     * Импорт из папки: каждая заметка в папке (без подпапок) = карточка.
     * Заметки копируются в техническую папку коллекции
     * (Collections/<имя>/) — единый подход с импортом из заметки:
     * все ответы хранятся в технической папке.
     * Название заметки → вопрос, тело заметки → ответ,
     * answerNotePath = путь к скопированной заметке.
     */
    private async importFromFolder(folder: TFolder): Promise<void> {
        let collection: Collection | null = null;
        const createdPaths: string[] = [];
        try {
            const notes = folder.children.filter(
                (f): f is TFile => f instanceof TFile && f.extension === 'md'
            );

            if (notes.length === 0) {
                new Notice(t('import.notice.noNotes'));
                return;
            }

            // Естественная сортировка по имени: 1, 2, ..., 10, 11 (а не 1, 10, 11, 2).
            // Числовые фрагменты сравниваются как числа, остальное — по алфавиту.
            // Локаль сортировки зависит от языка интерфейса.
            const collator = new Intl.Collator(getLanguage(), { numeric: true, sensitivity: 'base' });
            notes.sort((a, b) => collator.compare(a.basename, b.basename));

            // Прогресс-бар для массового импорта
            this.showProgress(notes.length);

            const collectionName = sanitizeFileName(folder.name, 80) || folder.name;
            collection = await this.plugin.dataManager.createCollection(collectionName);

            // Техническая папка для копий заметок-ответов
            const answersFolder = collection.folderPath;

            for (let i = 0; i < notes.length; i++) {
                // Копируем заметку в техническую папку (имя может совпадать
                // с уже существующей копией — добавляем суффикс _2, _3, ...)
                const copyName = this.uniqueNoteName(answersFolder, notes[i].basename);
                const copyPath = `${answersFolder}/${copyName}.md`;
                const sourceContent = await this.app.vault.read(notes[i]);
                const copyContent = this.rewriteRelativeLinks(
                    sourceContent,
                    notes[i].path,
                    copyPath
                );
                await this.app.vault.create(copyPath, copyContent);
                createdPaths.push(copyPath);

                await this.plugin.dataManager.addCardToCollection(
                    collection.id,
                    notes[i].basename,
                    copyPath
                );
                this.updateProgress(i + 1, notes.length);
                // Даём UI отрисоваться между карточками
                await new Promise(resolve => setTimeout(resolve, 0));
            }

            await this.finishImport(collection.id, collection.name, notes.length);
        } catch (error) {
            console.error('Ошибка импорта из папки:', error);
            await this.cleanupFailedImport(collection, createdPaths);
            this.showError(error);
        }
    }

    /**
     * Извлекает название коллекции из содержимого заметки:
     * первый заголовок первого уровня (# Заголовок) без решётки.
     * @returns текст заголовка или null, если заголовка # нет
     */
    private extractTitle(content: string): string | null {
        let inFence = false;
        for (const line of content.split('\n')) {
            if (/^\s*(```|~~~)/.test(line)) {
                inFence = !inFence;
                continue;
            }
            if (inFence) continue;
            const match = line.match(/^ {0,3}#\s+(.+)$/);
            if (match?.[1]?.trim()) {
                return match[1].trim();
            }
        }
        return null;
    }

    /**
     * Парсит содержимое заметки на пары вопрос/ответ.
     * Вопрос — пункт списка (-, *, +, 1., 2., ...) или заголовок
     * третьего уровня (###). Строки внутри блоков кода игнорируются,
     * а вложенные списки (с отступом 4+ пробела) остаются частью ответа.
     * Ответ — все строки до следующего вопроса в сыром Markdown
     * (подзаголовки ####, списки, цитаты, медиа ![[...]], жирный текст, код).
     * Заголовки ## и прочие строки до первого вопроса — игнорируются.
     */
    private parseNote(content: string): Array<{ question: string; answer: string }> {
        const pairs: Array<{ question: string; answer: string }> = [];
        const questionRegex = /^ {0,3}(?:(\d+)[.)]|[-*+]|(###))\s+(.*)$/;
        let current: { question: string; answerLines: string[] } | null = null;
        let inFence = false;

        for (const line of content.split('\n')) {
            if (/^\s*(```|~~~)/.test(line)) {
                inFence = !inFence;
                if (current) current.answerLines.push(line);
                continue;
            }

            const match = inFence ? null : line.match(questionRegex);
            if (match) {
                // Сохраняем предыдущую пару
                if (current) {
                    pairs.push({ question: current.question, answer: current.answerLines.join('\n').trim() });
                }
                // Отрезаем маркер вопроса.
                const questionText = match[3].trim();
                current = {
                    question: questionText,
                    answerLines: []
                };
            } else if (current) {
                current.answerLines.push(line);
            }
        }

        if (current) {
            pairs.push({ question: current.question, answer: current.answerLines.join('\n').trim() });
        }

        // Отфильтровываем пустые вопросы
        return pairs.filter(p => p.question.length > 0);
    }

    /**
     * Переписывает относительные Markdown-ссылки и картинки так, чтобы
     * после переноса заметки в папку коллекции они продолжали работать.
     * Ссылки внутри блоков кода не трогаются.
     */
    private rewriteRelativeLinks(content: string, sourcePath: string, targetPath: string): string {
        const sourceDir = sourcePath.includes('/')
            ? sourcePath.slice(0, sourcePath.lastIndexOf('/'))
            : '';
        const linkRegex = /(!?)\[([^\]]*)\]\(([^)\n]+)\)/g;
        let inFence = false;

        return content.split('\n').map(line => {
            if (/^\s*(```|~~~)/.test(line)) {
                inFence = !inFence;
                return line;
            }
            if (inFence) return line;

            return line.replace(linkRegex, (full, bang: string, label: string, rawTarget: string) => {
                let target = rawTarget.trim();
                if (target.startsWith('<')) {
                    const end = target.indexOf('>');
                    if (end !== -1) target = target.slice(1, end);
                } else {
                    target = target.split(/\s+/)[0];
                }
                if (!target || /^(?:[a-z][a-z0-9+.-]*:|#)/i.test(target)) {
                    return full;
                }

                let subpath = '';
                const hashIndex = target.indexOf('#');
                if (hashIndex !== -1) {
                    subpath = target.slice(hashIndex);
                    target = target.slice(0, hashIndex);
                }

                let decoded = target;
                try {
                    decoded = decodeURIComponent(target);
                } catch {
                    // оставляем исходный путь
                }

                const candidates = [
                    normalizePath(
                        decoded.startsWith('/')
                            ? decoded.slice(1)
                            : sourceDir
                                ? `${sourceDir}/${decoded}`
                                : decoded
                    ),
                    normalizePath(decoded)
                ];

                for (const candidate of candidates) {
                    const file = this.app.vault.getAbstractFileByPath(candidate);
                    if (file instanceof TFile) {
                        const generated = this.app.fileManager.generateMarkdownLink(
                            file,
                            targetPath,
                            subpath,
                            label || undefined
                        );
                        return `${bang}${generated}`;
                    }
                }

                return full;
            });
        }).join('\n');
    }

    /**
     * Откатывает уже созданные файлы и запись коллекции, если импорт
     * упал посередине. Файлы отправляются в корзину Obsidian.
     */
    private async cleanupFailedImport(
        collection: Collection | null,
        createdPaths: string[]
    ): Promise<void> {
        for (const path of createdPaths) {
            const file = this.app.vault.getAbstractFileByPath(path);
            if (file instanceof TFile) {
                try {
                    await this.app.vault.trash(file, false);
                } catch (error) {
                    console.error('Не удалось откатить созданный файл:', path, error);
                }
            }
        }
        if (collection) {
            try {
                await this.plugin.dataManager.deleteCollection(collection.id);
            } catch (error) {
                console.error('Не удалось откатить запись коллекции:', error);
            }
        }
    }

    /**
     * Показывает ошибку импорта вместо зависшего прогресс-бара.
     */
    private showError(error: unknown): void {
        const message = error instanceof Error ? error.message : String(error);
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h3', { text: t('import.errorTitle') });
        contentEl.createEl('p', { text: message, cls: 'qa-warning-text' });
        const closeBtn = contentEl.createEl('button', { text: t('import.cancel') });
        closeBtn.onclick = () => this.close();
    }

    /**
     * Завершает импорт: уведомление, колбэк обновления UI
     */
    private async finishImport(collectionId: string, name: string, cardsCount: number): Promise<void> {
        await this.plugin.dataManager.setActiveCollection(collectionId);
        new Notice(t('import.notice.created', { name, count: cardsCount }));
        try {
            await this.onImported?.({ collectionId, collectionName: name, cardsCount });
        } catch (error) {
            console.error('Ошибка обновления UI после импорта:', error);
        }
        this.close();
    }

    onClose(): void {
        this.contentEl.empty();
    }
}
