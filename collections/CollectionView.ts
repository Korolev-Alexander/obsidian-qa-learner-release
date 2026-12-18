import { ItemView, WorkspaceLeaf, Notice, ViewStateResult, Modal, setIcon } from 'obsidian';
import type QAndALearnerPlugin from '../main';
import type { Flashcard } from '../types';
import { t } from '../i18n';
import { LANGUAGE_CHANGED, onAppEvent } from '../events';
import { GlobalStatisticsModal } from '../statistics/GlobalStatisticsModal';
import { LearningConfigModal } from '../learning/LearningConfigModal';
import { LearningView, LEARNING_VIEW } from '../learning/LearningView';
import { PreviewView, PREVIEW_VIEW } from '../learning/PreviewView';
import { CardEditModal } from '../modals/CardEditModal';
import { CardDeleteModal } from '../modals/CardDeleteModal';
import { ImportModal } from '../modals/ImportModal';

export const COLLECTION_VIEW = 'qa-learner-collection-view';

export class CollectionView extends ItemView {
    private questionsListEl!: HTMLElement;  // левая панель
    private bufferListEl!: HTMLElement;     // правая панель (буфер)
    private questionInputEl!: HTMLTextAreaElement;
    private cards: Flashcard[] = [];
    private pendingAnswers: Array<{ path: string; name: string }> = [];
    /** Флаг debounce для switchToCollection: true, пока идёт переключение */
    private switching = false;
    /** Обработчик закрытия выпадающего списка коллекций. */
    private suggestionsCloseHandler: ((e: MouseEvent) => void) | null = null;
    /** Обработчик закрытия меню управления коллекциями. */
    private menuCloseHandler: ((e: MouseEvent) => void) | null = null;
    private languageListenerAttached = false;

    constructor(leaf: WorkspaceLeaf, private plugin: QAndALearnerPlugin) {
        super(leaf);
    }

    getViewType(): string {
        return COLLECTION_VIEW;
    }

    getDisplayText(): string {
        return t('collection.viewTitle');
    }

    getIcon(): string {
        return 'layers';
    }

    /**
     * Сохраняет состояние view (активную коллекцию) при закрытии/переключении,
     * чтобы Obsidian мог восстановить её при возврате к вкладке
     */
    getState(): { collectionId: string | null } {
        return {
            collectionId: this.plugin.dataManager.getActiveCollection()?.id ?? null
        };
    }

    /**
     * Восстанавливает состояние view: активирует коллекцию из состояния.
     * Вызывается Obsidian до onOpen, поэтому onOpen отрисует уже нужную коллекцию
     */
    async setState(state: { collectionId?: string }, result: ViewStateResult): Promise<void> {
        if (state.collectionId) {
            await this.plugin.dataManager.setActiveCollection(state.collectionId);
        }
        await super.setState(state, result);
    }

    async onOpen(): Promise<void> {
        if (this.suggestionsCloseHandler) {
            document.removeEventListener('click', this.suggestionsCloseHandler);
            this.suggestionsCloseHandler = null;
        }
        if (!this.languageListenerAttached) {
            this.languageListenerAttached = true;
            this.register(onAppEvent(this.app, LANGUAGE_CHANGED, () => {
                void this.onOpen();
            }));
        }

        const container = this.containerEl.children[1] as HTMLElement;
        container.empty();

        // Блок выбора коллекции: поиск с автодополнением + кнопка "+"
        const selectContainer = container.createDiv({ cls: 'qa-collection-select-container' });
        selectContainer.createEl('label', { text: t('collection.activeCollection'), cls: 'qa-select-label' });

        // Строка поиска: [ Поиск коллекции... ] [ + ]
        const searchRow = selectContainer.createDiv({ cls: 'qa-collection-search-row' });

        const searchInput = searchRow.createEl('input', {
            cls: 'qa-collection-search-input',
            attr: { type: 'text', placeholder: t('collection.searchPlaceholder'), autocomplete: 'off' }
        });

        // Выпадающий список подсказок (позиционируется относительно searchRow)
        const suggestions = searchRow.createDiv({ cls: 'qa-collection-suggestions' });

        // Кнопка "+" — быстрое создание коллекции рядом с поиском
        const createBtn = searchRow.createEl('button', {
            cls: 'qa-create-collection-btn',
            attr: { 'aria-label': t('collection.createCollection') }
        });
        setIcon(createBtn, 'plus');
        createBtn.title = t('collection.createCollection');
        createBtn.onclick = () => this.openCreateCollectionModal();

        /**
         * Переключает активную коллекцию и обновляет весь UI.
         * Делегирует общему методу switchToCollection (debounce + синхронизация).
         */
        const switchCollection = (colId: string) => this.switchToCollection(colId);

        /**
         * Рендерит список подсказок, отфильтрованный по запросу
         */
        const renderSuggestions = (query: string) => {
            suggestions.empty();
            const collections = this.plugin.dataManager.getAllCollections();
            const q = query.trim().toLowerCase();
            const filtered = q
                ? collections.filter(col => col.name.toLowerCase().includes(q))
                : collections;

            if (collections.length === 0) {
                suggestions.createDiv({
                    cls: 'qa-collection-suggestion qa-collection-suggestion-empty',
                    text: t('collection.noCollections')
                });
                suggestions.addClass('visible');
                return;
            }

            if (filtered.length === 0) {
                suggestions.createDiv({
                    cls: 'qa-collection-suggestion qa-collection-suggestion-empty',
                    text: t('collection.nothingFound')
                });
                suggestions.addClass('visible');
                return;
            }

            const activeId = this.plugin.dataManager.getActiveCollection()?.id;
            filtered.forEach(col => {
                const item = suggestions.createDiv({
                    cls: `qa-collection-suggestion ${col.id === activeId ? 'qa-collection-suggestion-active' : ''}`,
                    text: col.name
                });
                item.onclick = async () => {
                    searchInput.value = col.name;
                    suggestions.removeClass('visible');
                    await switchCollection(col.id);
                };
            });
            suggestions.addClass('visible');
        };

        // Фильтрация при вводе
        searchInput.addEventListener('input', () => renderSuggestions(searchInput.value));

        // Показ полного списка при фокусе
        searchInput.addEventListener('focus', () => renderSuggestions(searchInput.value));

        // Повторный клик по уже сфокусированному input снова показывает список
        // (focus при этом не срабатывает)
        searchInput.addEventListener('click', () => renderSuggestions(searchInput.value));

        // Скрытие подсказок при клике вне строки поиска
        const closeSuggestions = (e: MouseEvent) => {
            if (!searchRow.contains(e.target as Node)) {
                suggestions.removeClass('visible');
            }
        };
        this.suggestionsCloseHandler = closeSuggestions;
        document.addEventListener('click', closeSuggestions);

        // Выбор по Enter (первая подсказка), закрытие по Escape
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const first = suggestions.querySelector('.qa-collection-suggestion:not(.qa-collection-suggestion-empty)') as HTMLElement | null;
                if (first) first.click();
            } else if (e.key === 'Escape') {
                suggestions.removeClass('visible');
                searchInput.blur();
            }
        });

        // Отображение активной коллекции
        this.refreshCollectionDisplay(container);

        // Панель действий рядом с названием коллекции
        const actionsContainer = container.createDiv({ cls: 'qa-collection-actions' });

        // Цвет неона кнопок панели действий (fallback — акцентный цвет темы)
        const mainNeonColor = this.plugin.settings.learningUi?.mainButtonsNeonColor ?? 'var(--interactive-accent)';
        actionsContainer.style.setProperty('--qa-main-neon-color', mainNeonColor);

        // Кнопка "Статистика" — глобальная статистика обучения
        const statsBtn = actionsContainer.createEl('button', {
            text: t('collection.btnStats'),
            cls: 'qa-action-btn qa-neon-btn'
        });
        setIcon(statsBtn, 'bar-chart');
        statsBtn.prepend(statsBtn.createSpan({ cls: 'qa-btn-icon' }));
        statsBtn.onclick = () => {
            new GlobalStatisticsModal(this.app, this.plugin).open();
        };

        // Кнопка "Обучение" — настройка и запуск сессии обучения
        const learnBtn = actionsContainer.createEl('button', {
            text: t('collection.btnLearning'),
            cls: 'qa-action-btn qa-neon-btn'
        });
        setIcon(learnBtn, 'brain');
        learnBtn.onclick = () => {
            const collections = this.plugin.dataManager.getAllCollections();
            if (collections.length === 0) {
                new Notice(t('collection.notice.createCollectionFirst'));
                return;
            }
            const modal = new LearningConfigModal(this.app, collections);
            modal.on_submit = async (config) => {
                const leaf = this.app.workspace.getLeaf(false);
                if (leaf) {
                    await leaf.setViewState({ type: LEARNING_VIEW, active: true });
                    const view = leaf.view as LearningView;
                    await view.startSession(config);
                    new Notice(t('collection.notice.sessionStarted'));
                }
            };
            modal.open();
        };

        // Кнопка "Просмотр" — открывает PreviewView с карточками активной коллекции
        const browseBtn = actionsContainer.createEl('button', {
            text: t('collection.btnPreview'),
            cls: 'qa-action-btn qa-neon-btn'
        });
        setIcon(browseBtn, 'eye');
        browseBtn.onclick = async () => {
            const collection = this.plugin.dataManager.getActiveCollection();
            if (!collection || collection.cards.length === 0) {
                new Notice(t('collection.notice.noCardsToPreview'));
                return;
            }
            const leaf = this.app.workspace.getLeaf(false);
            if (!leaf) {
                new Notice(t('collection.error.openPreviewPanel'));
                return;
            }
            await leaf.setViewState({
                type: PREVIEW_VIEW,
                active: true,
                state: { cards: [...collection.cards], currentIndex: 0 }
            });
            this.app.workspace.revealLeaf(leaf);
        };

        // Кнопка "Импорт" — умное создание коллекции из заметки или папки
        const importBtn = actionsContainer.createEl('button', {
            cls: 'qa-action-btn qa-menu-btn qa-neon-btn',
            attr: { 'aria-label': t('collection.smartCreate') }
        });
        setIcon(importBtn, 'import');
        importBtn.title = t('collection.smartCreate');
        importBtn.onclick = () => {
            const modal = new ImportModal(this.app, this.plugin);
            modal.onImportedCallback = async () => {
                await this.forceRefresh();
            };
            modal.open();
        };

        // Кнопка "≡" — выпадающее меню управления коллекциями
        const menuBtn = actionsContainer.createEl('button', {
            cls: 'qa-action-btn qa-menu-btn qa-neon-btn',
            attr: { 'aria-label': t('collection.manageCollections') }
        });
        setIcon(menuBtn, 'three-horizontal-bars');
        menuBtn.onclick = (e) => {
            e.stopPropagation();
            this.toggleCollectionsMenu(menuBtn);
        };

        // Кнопка сохранения коллекции
        const saveBtn = container.createEl('button', { text: t('collection.saveCollection'), cls: 'mod-cta qa-save-btn qa-script-btn' });
        saveBtn.style.marginBottom = '15px';
        saveBtn.style.width = '100%';
        saveBtn.style.padding = '10px';
        saveBtn.onclick = async () => {
            const col = this.plugin.dataManager.getActiveCollection();
            if (!col) return new Notice(t('collection.noActiveCollection'));
            await this.plugin.dataManager.updateCollection(col);
            new Notice(t('collection.notice.savedCards', { count: col.cards.length }));
        };

        // Основной контейнер с двумя колонками
        const splitView = container.createDiv({ cls: 'qa-split-view' });

        // ЛЕВАЯ ПАНЕЛЬ: Список вопросов
        const leftPane = splitView.createDiv({ cls: 'qa-pane' });
        leftPane.createEl('h3', { text: t('collection.questionsList') });
        
        // Поле ввода вопроса
        this.questionInputEl = leftPane.createEl('textarea', {
            attr: {
                id: 'qa-question-input',
                placeholder: t('collection.questionPlaceholder'),
                rows: '4'
            }
        });
        this.questionInputEl.style.width = '100%';
        this.questionInputEl.style.marginBottom = '10px';

        // Кнопка добавления вопроса
        const addQuestionBtn = leftPane.createEl('button', {
            text: t('collection.addQuestion'),
            cls: 'mod-cta qa-handwrite-btn qa-script-btn'
        });
        addQuestionBtn.style.marginBottom = '15px';
        addQuestionBtn.addEventListener('click', () => this.addQuestionFromInput());

        // Список вопросов
        leftPane.createEl('h4', { text: t('collection.questions') });
        this.questionsListEl = leftPane.createDiv({
            attr: { id: 'qa-questions-list' },
            cls: 'qa-list'
        });
        this.questionsListEl.style.minHeight = '300px';

        // Drag-and-drop для сортировки вопросов
        this.questionsListEl.addEventListener('dragover', (e) => {
            e.preventDefault();
            const afterElement = this.getDragAfterElement(this.questionsListEl, e.clientY);
            const dragging = this.questionsListEl.querySelector('.dragging');
            if (!dragging) return;
            
            if (afterElement == null) {
                this.questionsListEl.appendChild(dragging);
            } else {
                this.questionsListEl.insertBefore(dragging, afterElement);
            }
        });

        this.questionsListEl.addEventListener('drop', async (e) => {
            e.preventDefault();
            
            const collection = this.plugin.dataManager.getActiveCollection();
            if (!collection) return;
            
            const newCards: Flashcard[] = [];
            const items = this.questionsListEl.querySelectorAll('.qa-question-item');
            
            items.forEach(itemEl => {
                const cardId = (itemEl as HTMLElement).dataset.cardId;
                const card = collection.cards.find(c => c.id === cardId);
                if (card) newCards.push(card);
            });
            
            collection.cards = newCards;
            // Локальный кэш тоже должен обновиться, иначе привязка ответов
            // «по порядку» будет использовать старый порядок вопросов.
            this.cards = [...newCards];
            await this.plugin.dataManager.updateCollection(collection);
            new Notice(t('collection.notice.orderSaved'));
        });

        // ПРАВАЯ ПАНЕЛЬ: Буфер ответов
        const rightPane = splitView.createDiv({ cls: 'qa-pane' });
        const headerContainer = rightPane.createDiv({ cls: 'qa-buffer-header' });
        headerContainer.createEl('h3', { text: t('collection.answerBuffer') });
        
        // Кнопка помощи с инструкциями
        const helpBtn = headerContainer.createEl('button', {
            cls: 'qa-help-btn',
            text: '[?]'
        });
        helpBtn.title = t('collection.howToUse');
        helpBtn.onclick = () => {
            new Notice(t('collection.helpNotice'));
        };

        // Зона перетаскивания для буфера
        const bufferDropZone = rightPane.createDiv({
            cls: 'qa-buffer-drop-zone',
            text: t('collection.dropFilesHere')
        });
        bufferDropZone.style.minHeight = '80px';
        bufferDropZone.style.marginBottom = '15px';

        // Список файлов в буфере
        rightPane.createEl('h4', { text: t('collection.filesInBuffer') });
        this.bufferListEl = rightPane.createDiv({ 
            attr: { id: 'qa-buffer-list' },
            cls: 'qa-list'
        });
        this.bufferListEl.style.minHeight = '200px';

        // Кнопка привязки
        const attachBtn = rightPane.createEl('button', {
            text: t('collection.attachInOrder'),
            cls: 'qa-attach-btn'
        });
        attachBtn.addEventListener('click', () => this.attachAnswers());

        // Настройка drag-and-drop для буфера
        this.setupBufferDrop(bufferDropZone);
        this.setupBufferSorting();

        // Загружаем карточки активной коллекции
        await this.loadCardsForActiveCollection();
        this.renderQuestionsList();
        this.renderBufferList();
        this.refreshCollectionsList();

    }

    async onClose(): Promise<void> {
        if (this.suggestionsCloseHandler) {
            document.removeEventListener('click', this.suggestionsCloseHandler);
            this.suggestionsCloseHandler = null;
        }
        if (this.menuCloseHandler) {
            document.removeEventListener('click', this.menuCloseHandler);
            this.menuCloseHandler = null;
        }
    }

    /**
     * Загружает карточки из активной коллекции
     */
    private async loadCardsForActiveCollection(): Promise<void> {
        const collection = this.plugin.dataManager.getActiveCollection();
        if (!collection) {
            this.cards = [];
            this.questionsListEl?.empty();
            this.questionsListEl?.setText(t('collection.noActiveCollection'));
            return;
        }

        this.cards = [...collection.cards];
        
        // Загружаем pendingAnswers из коллекции (если есть)
        this.pendingAnswers = [...(collection.pendingAnswerFiles || [])];
    }

    /**
     * Рендерит список вопросов в левой панели
     */
    private renderQuestionsList(): void {
        if (!this.questionsListEl) return;

        this.questionsListEl.empty();

        if (this.cards.length === 0) {
            this.questionsListEl.createDiv({
                cls: 'qa-empty-message',
                text: t('collection.noCardsYet')
            });
            return;
        }

        this.cards.forEach((card, index) => {
            const hasAnswer = card.answerNotePath && card.answerNotePath.trim() !== '';
            const item = this.questionsListEl.createDiv({
                cls: `qa-question-item ${hasAnswer ? 'has-answer' : 'no-answer'}`,
                attr: {
                    draggable: 'true',
                    'data-card-id': card.id,
                    'data-index': index.toString()
                }
            });
            item.dataset.cardId = card.id;

            // Drag handlers
            item.addEventListener('dragstart', (e) => {
                item.classList.add('dragging');
                e.dataTransfer!.effectAllowed = 'move';
                e.dataTransfer!.setData('text/plain', card.id);
                setTimeout(() => item.style.opacity = '0.4', 0);
            });
            
            item.addEventListener('dragend', () => {
                item.classList.remove('dragging');
                item.style.opacity = '1';
            });

            // Иконка перетаскивания для сортировки вопросов
            const dragHandle = item.createSpan({ cls: 'qa-drag-handle', text: '[≡]' });
            dragHandle.title = t('collection.dragToSort');

            // Текст вопроса
            const questionText = item.createSpan({ cls: 'qa-question-text' });
            questionText.textContent = card.question;

            // Информация об ответе
            const answerInfo = item.createSpan({ cls: 'qa-answer-info' });
            if (hasAnswer) {
                answerInfo.textContent = card.answerNotePath.split('/').pop() ?? '';
                answerInfo.title = t('collection.answerPrefix') + card.answerNotePath;
                answerInfo.style.color = 'var(--text-accent)';
            } else {
                answerInfo.textContent = '[...]';
                answerInfo.title = t('collection.awaitingAnswer');
                answerInfo.style.color = 'var(--text-muted)';
            }

            // Кнопка редактирования
            const editBtn = item.createEl('button', {
                cls: 'qa-edit-btn'
            });
            setIcon(editBtn, 'pencil');
            editBtn.title = t('collection.editCard');
            editBtn.onclick = (e) => {
                e.stopPropagation();
                this.openCardEditModal(card);
            };

            // Кнопка удаления
            const deleteBtn = item.createEl('button', {
                cls: 'qa-delete-btn'
            });
            setIcon(deleteBtn, 'trash');
            deleteBtn.title = t('collection.deleteQuestion');
            deleteBtn.onclick = (e) => {
                e.stopPropagation();
                const modal = new CardDeleteModal(this.app, card);
                modal.onConfirmCallback = async () => {
                    await this.deleteCard(card.id);
                };
                modal.open();
            };
        });
    }

    /**
     * Вспомогательный метод для определения элемента, после которого нужно вставить перетаскиваемый элемент
     */
    private getDragAfterElement(
        container: HTMLElement,
        y: number,
        selector: string = '.qa-question-item:not(.dragging)'
    ): HTMLElement | null {
        const draggableElements = Array.from(container.querySelectorAll(selector));
        
        return draggableElements.reduce((closest: { offset: number, element: HTMLElement | null }, child: Element) => {
            const box = (child as HTMLElement).getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child as HTMLElement };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY, element: null }).element;
    }

    /**
     * Обновляет список вопросов с принудительной очисткой и перерисовкой
     */
    private async refreshQuestionsList(): Promise<void> {
        const collection = this.plugin.dataManager.getActiveCollection();

        if (!this.questionsListEl) return;

        if (!collection) {
            this.cards = [];
            this.questionsListEl.setText(t('collection.noActiveCollection'));
            return;
        }

        this.cards = [...collection.cards];
        this.renderQuestionsList();
    }

    /**
     * Рендерит список файлов в буфере
     */
    private renderBufferList(): void {
        if (!this.bufferListEl) return;

        this.bufferListEl.empty();

        if (this.pendingAnswers.length === 0) {
            this.bufferListEl.setText(t('collection.bufferEmpty'));
            return;
        }


        this.pendingAnswers.forEach((file, index) => {
            const item = this.bufferListEl.createDiv({ 
                cls: 'qa-buffer-item',
                attr: {
                    'data-index': index.toString(),
                    'data-path': file.path,
                    draggable: 'true'
                }
            });

            // Иконка перетаскивания для сортировки в буфере
            const dragHandle = item.createSpan({ cls: 'qa-buffer-drag-handle', text: '[≡]' });
            dragHandle.title = t('collection.dragToReorder');

            // Имя файла
            const fileName = item.createSpan({ cls: 'qa-buffer-file-name' });
            fileName.textContent = file.name;

            // Кнопка удаления из буфера
            const deleteBtn = item.createEl('button', { 
                cls: 'qa-buffer-delete-btn'
            });
            setIcon(deleteBtn, 'trash');
            deleteBtn.title = t('collection.removeFromBuffer');
            deleteBtn.onclick = (e) => {
                e.stopPropagation();
                this.removeFromBuffer(index);
            };
        });
    }

    /**
     * Настраивает Drag-and-Drop для зоны буфера
     */
    private setupBufferDrop(dropZone: HTMLElement): void {
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('dragover');
        });

        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('dragover');
        });

        dropZone.addEventListener('drop', async (e) => {
            e.preventDefault();
            dropZone.classList.remove('dragover');

            const dropData = e.dataTransfer?.getData('text/plain');
            if (!dropData) {
                new Notice(t('collection.notice.noData'));
                return;
            }


            let filePath = '';
            // Проверяем, является ли это obsidian:// URL
            if (dropData.startsWith('obsidian://')) {
                try {
                    const url = new URL(dropData);
                    const fileParam = url.searchParams.get('file');
                    if (fileParam) {
                        // URLSearchParams уже декодирует значение; повторный
                        // decodeURIComponent ломал имена с символом "%".
                        filePath = fileParam;
                    } else {
                        new Notice(t('collection.notice.noFileParam'));
                        return;
                    }
                } catch (error) {
                    console.error('Ошибка парсинга obsidian URL:', error);
                    new Notice(t('collection.notice.badObsidianUrl'));
                    return;
                }
            } else {
                // Пытаемся разобрать как JSON (старый формат)
                try {
                    const parsed = JSON.parse(dropData);
                    filePath = parsed.path || parsed.file || dropData;
                } catch {
                    // Если не JSON, берем как plain text
                    filePath = dropData.trim();
                }
            }

            if (!filePath) {
                new Notice(t('collection.notice.noFilePath'));
                return;
            }


            let file = this.app.vault.getFileByPath(filePath);
            if (!file) {
                // Пробуем найти файл по имени во всём vault
                let fileName = filePath;
                try {
                    fileName = decodeURIComponent(filePath);
                } catch {
                    // оставляем как есть
                }
                const allFiles = this.app.vault.getMarkdownFiles();
                const foundFile = allFiles.find(f => f.name === fileName || f.basename === fileName.replace('.md', ''));

                if (foundFile) {
                    file = foundFile;
                } else {
                    // Fallback: поиск по частичному совпадению
                    const fuzzyMatch = allFiles.find(f => f.name.includes(fileName) || fileName.includes(f.name));
                    if (fuzzyMatch) {
                        file = fuzzyMatch;
                    } else {
                        new Notice(t('collection.notice.fileNotFound', { name: fileName }));
                        return;
                    }
                }
            }

            // Добавляем файл в буфер
            this.addToBuffer(file.path, file.name);
        });
    }

    /**
     * Настраивает сортировку перетаскиванием в буфере
     */
    private setupBufferSorting(): void {
        if (!this.bufferListEl) return;
        const list = this.bufferListEl;
        let draggedItem: HTMLElement | null = null;

        // Делегирование: элементы буфера пересоздаются при каждом рендере,
        // поэтому обработчики вешаются один раз на контейнер.
        list.addEventListener('dragstart', (e) => {
            const item = (e.target as HTMLElement | null)?.closest('.qa-buffer-item') as HTMLElement | null;
            if (!item) return;
            draggedItem = item;
            item.classList.add('dragging');
            e.dataTransfer?.setData('text/plain', item.dataset.path ?? '');
            if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
        });

        list.addEventListener('dragover', (e) => {
            if (!draggedItem) return;
            e.preventDefault();
            if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';

            const afterElement = this.getDragAfterElement(
                list,
                e.clientY,
                '.qa-buffer-item:not(.dragging)'
            );
            if (afterElement) {
                list.insertBefore(draggedItem, afterElement);
            } else {
                list.appendChild(draggedItem);
            }
        });

        list.addEventListener('drop', (e) => {
            if (!draggedItem) return;
            e.preventDefault();
            draggedItem.classList.remove('dragging');
            draggedItem = null;
            void this.persistBufferOrder();
        });

        list.addEventListener('dragend', () => {
            if (!draggedItem) return;
            draggedItem.classList.remove('dragging');
            draggedItem = null;
            void this.persistBufferOrder();
        });
    }

    /**
     * Сохраняет порядок буфера, прочитанный из DOM после перетаскивания.
     */
    private async persistBufferOrder(): Promise<void> {
        if (!this.bufferListEl) return;
        const paths = Array.from(this.bufferListEl.querySelectorAll('.qa-buffer-item'))
            .map(el => (el as HTMLElement).dataset.path)
            .filter((path): path is string => !!path);
        const byPath = new Map(this.pendingAnswers.map(file => [file.path, file]));
        const ordered = paths
            .map(path => byPath.get(path))
            .filter((file): file is { path: string; name: string } => !!file);

        if (ordered.length !== this.pendingAnswers.length) return;
        this.pendingAnswers = ordered;
        try {
            await this.savePendingAnswers();
        } catch (error) {
            console.error('Не удалось сохранить порядок буфера:', error);
        }
    }

    /**
     * Добавляет файл в буфер
     */
    private addToBuffer(path: string, name: string): void {
        // Проверяем, нет ли уже такого файла в буфере
        if (this.pendingAnswers.some(f => f.path === path)) {
            new Notice(t('collection.notice.alreadyInBuffer'));
            return;
        }

        this.pendingAnswers.push({ path, name });
        this.savePendingAnswers();
        this.renderBufferList();
        new Notice(t('collection.notice.fileAdded', { name }));
    }

    /**
     * Удаляет файл из буфера по индексу
     */
    private removeFromBuffer(index: number): void {
        if (index < 0 || index >= this.pendingAnswers.length) return;
        
        const removed = this.pendingAnswers.splice(index, 1)[0];
        this.savePendingAnswers();
        this.renderBufferList();
        new Notice(t('collection.notice.fileRemoved', { name: removed.name }));
    }

    /**
     * Сохраняет pendingAnswers в коллекцию
     */
    private async savePendingAnswers(): Promise<void> {
        const collection = this.plugin.dataManager.getActiveCollection();
        if (!collection) return;

        collection.pendingAnswerFiles = this.pendingAnswers;
        await this.plugin.dataManager.updateCollection(collection);
    }

    /**
     * Привязывает ответы из буфера к вопросам по порядку
     */
    private async attachAnswers(): Promise<void> {
        const collection = this.plugin.dataManager.getActiveCollection();
        if (!collection) {
            new Notice(t('collection.noActiveCollection'));
            return;
        }

        // Вопросы без ответов. Фильтруем по актуальному массиву коллекции,
        // а не по кэшу view, чтобы порядок после сортировки был верным.
        const emptyCards = collection.cards.filter(
            c => !c.answerNotePath || c.answerNotePath.trim() === ''
        );
        if (emptyCards.length === 0) {
            new Notice(t('collection.notice.noEmptyQuestions'));
            return;
        }

        if (this.pendingAnswers.length === 0) {
            new Notice(t('collection.notice.bufferEmptyShort'));
            return;
        }


        // Привязываем по порядку
        const minLength = Math.min(emptyCards.length, this.pendingAnswers.length);
        let attachedCount = 0;

        for (let i = 0; i < minLength; i++) {
            const card = emptyCards[i];
            const file = this.pendingAnswers[i];


            await this.plugin.dataManager.updateCard(
                collection.id,
                card.id,
                { answerNotePath: file.path }
            );
            attachedCount++;
        }

        // Удаляем привязанные файлы из буфера
        this.pendingAnswers.splice(0, minLength);
        await this.savePendingAnswers();

        // Обновляем локальные данные
        await this.loadCardsForActiveCollection();
        this.renderQuestionsList();
        this.renderBufferList();

        new Notice(t('collection.notice.attached', { count: attachedCount }));
    }

    /**
     * Открывает модалку редактирования карточки (вопрос + путь к заметке-ответу).
     * При сохранении обновляет оба поля через DataManager.
     */
    private openCardEditModal(card: Flashcard): void {
        const modal = new CardEditModal(this.app, card);
        modal.onSubmit = async (updated: Flashcard) => {
            const collection = this.plugin.dataManager.getActiveCollection();
            if (!collection) return;

            await this.plugin.dataManager.updateCard(
                collection.id,
                card.id,
                { question: updated.question, answerNotePath: updated.answerNotePath }
            );

            // Обновляем локальные данные
            await this.loadCardsForActiveCollection();
            this.renderQuestionsList();
            new Notice(t('collection.notice.cardUpdated'));
        };
        modal.open();
    }

    /**
     * Добавляет вопрос из поля ввода
     */
    private async addQuestionFromInput(): Promise<void> {
        const question = this.questionInputEl.value.trim();
        if (!question) {
            new Notice(t('collection.notice.enterQuestion'));
            return;
        }

        
        const collection = this.plugin.dataManager.getActiveCollection();
        if (!collection) {
            new Notice(t('collection.notice.selectOrCreate'));
            return;
        }

        // Создаем новую карточку БЕЗ ответа
        await this.plugin.dataManager.addCardToCollection(collection.id, question, '');
        
        // Обновляем локальный список карточек и счётчик в шапке
        await this.loadCardsForActiveCollection();
        this.renderQuestionsList();
        this.refreshCollectionDisplay();
        
        this.questionInputEl.value = '';
        this.questionInputEl.focus();
        new Notice(t('collection.notice.questionAdded'));
    }

    /**
     * Удаляет карточку по ID
     */
    private async deleteCard(cardId: string): Promise<void> {
        const collection = this.plugin.dataManager.getActiveCollection();
        if (!collection) return;

        const cardIndex = collection.cards.findIndex(c => c.id === cardId);
        if (cardIndex === -1) return;

        collection.cards.splice(cardIndex, 1);
        await this.plugin.dataManager.updateCollection(collection);
        
        // Обновляем локальный список и счётчик в шапке
        this.cards = this.cards.filter(c => c.id !== cardId);
        this.renderQuestionsList();
        this.refreshCollectionDisplay();
        
        new Notice(t('collection.notice.cardDeleted'));
    }

    /**
     * Обновляет отображение активной коллекции в верхней части view
     */
    private refreshCollectionDisplay(container?: HTMLElement): void {
        const targetContainer = container || (this.containerEl.children[1] as HTMLElement);
        const collection = this.plugin.dataManager.getActiveCollection();

        // Не пересоздаём шапку каждый раз: иначе она уезжает в конец
        // контейнера (после split-view) и пропадает с экрана.
        let header = targetContainer.querySelector('.qa-collection-header') as HTMLElement | null;
        const actions = targetContainer.querySelector('.qa-collection-actions');
        if (!header) {
            header = targetContainer.createDiv({ cls: 'qa-collection-header' });
            if (actions?.parentElement) {
                actions.parentElement.insertBefore(header, actions);
            }
        }
        header.empty();

        if (collection) {
            header.createEl('h2', {
                cls: 'qa-active-collection',
                text: `${collection.name}`
            });

            let countEl = targetContainer.querySelector('.qa-card-count') as HTMLElement | null;
            if (!countEl) {
                countEl = targetContainer.createDiv({ cls: 'qa-card-count' });
                if (actions?.parentElement) {
                    actions.parentElement.insertBefore(countEl, actions);
                }
            }
            countEl.setText(t('collection.cardCount', { count: collection.cards.length }));
        } else {
            header.createEl('div', {
                cls: 'qa-no-collection',
                text: t('collection.noActiveCollection')
            });
            targetContainer.querySelector('.qa-card-count')?.remove();
        }

        // Обновляем выпадающий список коллекций
        this.refreshCollectionSelect();
    }

    /**
     * Обновляет поле поиска коллекций (подставляет имя активной коллекции).
     * Список подсказок рендерится динамически при вводе/фокусе.
     */
    private refreshCollectionSelect(): void {
        const input = this.containerEl.querySelector('.qa-collection-search-input') as HTMLInputElement | null;
        if (!input) return;

        const active = this.plugin.dataManager.getActiveCollection();
        input.value = active ? active.name : '';
    }

    /**
     * Публичный метод для обновления списка коллекций (можно вызывать извне)
     */
    public refreshCollectionsList(): void {
        this.refreshCollectionSelect();
    }

    /**
     * Показывает/скрывает выпадающее меню управления коллекциями.
     * Меню позиционируется под кнопкой; закрытие — клик вне меню или повторный клик.
     */
    private toggleCollectionsMenu(anchor: HTMLElement): void {
        // Повторный клик по кнопке закрывает существующее меню
        const existing = this.containerEl.querySelector('.qa-collections-menu');
        if (existing) {
            existing.remove();
            if (this.menuCloseHandler) {
                document.removeEventListener('click', this.menuCloseHandler);
                this.menuCloseHandler = null;
            }
            return;
        }

        const menu = this.containerEl.createDiv({ cls: 'qa-collections-menu' });
        const activeId = this.plugin.dataManager.getActiveCollection()?.id;

        const addItem = (title: string, onClick: () => void, disabled = false, active = false) => {
            const item = menu.createDiv({
                cls: `qa-menu-item ${active ? 'qa-menu-item-active' : ''}`
            });
            item.setText(title);
            if (disabled) {
                item.addClass('qa-menu-item-disabled');
            } else {
                item.onclick = () => {
                    menu.remove();
                    if (this.menuCloseHandler) {
                        document.removeEventListener('click', this.menuCloseHandler);
                        this.menuCloseHandler = null;
                    }
                    onClick();
                };
            }
        };

        // Создать коллекцию
        addItem(t('collection.menu.create'), () => this.openCreateCollectionModal());

        // Переименовать (нужна активная коллекция)
        addItem(
            t('collection.menu.rename'),
            () => this.openRenameCollectionModal(),
            !activeId
        );

        // Удалить (нужна активная коллекция)
        addItem(
            t('collection.menu.delete'),
            () => this.openDeleteCollectionConfirm(),
            !activeId
        );

        // Сделать активной — список коллекций, текущая подсвечена
        const collections = this.plugin.dataManager.getAllCollections();
        if (collections.length > 0) {
            menu.createDiv({ cls: 'qa-menu-separator' });
            collections.forEach(col => {
                addItem(`[◉] ${col.name}`, async () => {
                    // Полное переключение с debounce и синхронизацией UI
                    await this.switchToCollection(col.id);
                }, false, col.id === activeId);
            });
        }

        // Позиционирование под кнопкой
        const rect = anchor.getBoundingClientRect();
        const containerRect = this.containerEl.getBoundingClientRect();
        menu.style.position = 'absolute';
        menu.style.top = `${rect.bottom - containerRect.top + 4}px`;
        menu.style.left = `${rect.left - containerRect.left}px`;
        menu.style.zIndex = '1000';

        // Закрытие при клике вне меню
        const closeOnOutsideClick = (e: MouseEvent) => {
            if (!menu.contains(e.target as Node) && e.target !== anchor) {
                menu.remove();
                if (this.menuCloseHandler) {
                    document.removeEventListener('click', this.menuCloseHandler);
                    this.menuCloseHandler = null;
                }
            }
        };
        this.menuCloseHandler = closeOnOutsideClick;
        setTimeout(() => document.addEventListener('click', closeOnOutsideClick), 10);
    }

    /**
     * Модалка создания коллекции: ввод имени, папка создаётся
     * в папке коллекций по умолчанию (как в настройках плагина).
     */
    private openCreateCollectionModal(): void {
        const modal = new Modal(this.app);
        modal.contentEl.addClass('qa-modal-content');
        modal.contentEl.createEl('h2', { text: t('collection.createModal.title'), cls: 'qa-modal-title' });

        const input = modal.contentEl.createEl('input', {
            cls: 'qa-modal-input',
            attr: { type: 'text', placeholder: t('collection.createModal.placeholder') }
        });
        input.style.width = '100%';
        input.style.marginBottom = '12px';

        const buttonsEl = modal.contentEl.createDiv({ cls: 'qa-modal-buttons' });

        const cancelBtn = buttonsEl.createEl('button', {
            text: t('collection.cancel'),
            cls: 'qa-modal-btn-cancel'
        });
        cancelBtn.onclick = () => modal.close();

        const createBtn = buttonsEl.createEl('button', {
            text: t('collection.create'),
            cls: 'qa-script-btn qa-modal-btn-create'
        });

        const submit = async () => {
            const name = input.value.trim();
            if (!name) {
                new Notice(t('collection.notice.enterCollectionName'));
                return;
            }
            try {
                const created = await this.plugin.dataManager.createCollection(name);
                await this.plugin.dataManager.setActiveCollection(created.id);
                modal.close();
                await this.forceRefresh();
                new Notice(t('collection.notice.collectionCreated', { name }));
            } catch (error) {
                new Notice((error as Error).message);
            }
        };

        createBtn.onclick = submit;
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') submit();
        });

        modal.open();
        input.focus();
    }

    /**
     * Модалка переименования коллекции: меняет имя коллекции и
     * переименовывает её папку в Vault (если папка существует).
     */
    private openRenameCollectionModal(): void {
        const collection = this.plugin.dataManager.getActiveCollection();
        if (!collection) return;

        const modal = new Modal(this.app);
        modal.contentEl.createEl('h2', { text: t('collection.renameModal.title') });

        const input = modal.contentEl.createEl('input', {
            cls: 'qa-modal-input',
            attr: { type: 'text', value: collection.name }
        });
        input.style.width = '100%';
        input.style.marginBottom = '12px';

        const buttonsEl = modal.contentEl.createDiv({ cls: 'qa-modal-buttons' });

        const cancelBtn = buttonsEl.createEl('button', { text: t('collection.cancel') });
        cancelBtn.onclick = () => modal.close();

        const renameBtn = buttonsEl.createEl('button', {
            text: t('collection.rename'),
            cls: 'mod-cta'
        });

        const submit = async () => {
            const newName = input.value.trim();
            if (!newName) {
                new Notice(t('collection.notice.enterNewName'));
                return;
            }
            if (newName === collection.name) {
                modal.close();
                return;
            }

            try {
                await this.plugin.dataManager.renameCollection(collection.id, newName);

                modal.close();
                await this.forceRefresh();
                new Notice(t('collection.notice.renamed', { name: newName }));
            } catch (error) {
                console.error('Ошибка переименования коллекции:', error);
                new Notice(t('collection.notice.renameError', { error: (error as Error).message }));
            }
        };

        renameBtn.onclick = submit;
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') submit();
        });

        modal.open();
        input.focus();
        input.select();
    }

    /**
     * Подтверждение удаления коллекции: удаляет файлы папки коллекции
     * в Vault и запись коллекции из данных плагина (как в настройках).
     */
    private openDeleteCollectionConfirm(): void {
        const collection = this.plugin.dataManager.getActiveCollection();
        if (!collection) return;

        const modal = new Modal(this.app);
        modal.contentEl.createEl('h2', { text: t('collection.deleteModal.title') });
        modal.contentEl.createEl('p', {
            text: t('collection.deleteModal.confirm', { name: collection.name })
        });
        const canTrash = this.plugin.dataManager.canTrashCollectionFolder(collection);
        modal.contentEl.createEl('p', {
            text: canTrash
                ? t('collection.deleteModal.folderWarning', { path: collection.folderPath })
                : t('collection.deleteModal.folderKept', { path: collection.folderPath }),
            cls: 'qa-warning-text'
        });

        const buttonsEl = modal.contentEl.createDiv({ cls: 'qa-modal-buttons' });

        const cancelBtn = buttonsEl.createEl('button', {
            text: t('collection.cancel'),
            cls: 'mod-cta'
        });
        cancelBtn.onclick = () => modal.close();

        const deleteBtn = buttonsEl.createEl('button', {
            text: t('collection.delete'),
            cls: 'mod-warning'
        });
        deleteBtn.onclick = async () => {
            try {
                // Папка отправляется в корзину только если она внутри
                // папки коллекций и не используется другой коллекцией.
                await this.plugin.dataManager.deleteCollectionWithFolder(collection.id);

                modal.close();
                await this.forceRefresh();
                new Notice(t('collection.notice.collectionDeleted', { name: collection.name }));
            } catch (error) {
                console.error('Ошибка при удалении коллекции:', error);
                new Notice(t('collection.notice.deleteError', { error: (error as Error).message }));
            }
        };

        modal.open();
    }

    /**
     * Переключает активную коллекцию и полностью обновляет UI.
     * Защищён от двойного клика (debounce): повторный вызов во время
     * выполнения переключения игнорируется.
     * Состояние синхронизируется с dataManager: сначала переключение
     * в данных, затем полная перерисовка из актуальных данных.
     * @param colId - ID коллекции для активации
     */
    private async switchToCollection(colId: string): Promise<void> {
        // Debounce: игнорируем повторные клики во время переключения
        if (this.switching) return;
        this.switching = true;

        try {
            // Сохраняем pending answers перед переключением
            await this.savePendingAnswers();

            // Переключаем коллекцию в dataManager (единый источник состояния)
            await this.plugin.dataManager.setActiveCollection(colId);

            // Полная очистка UI перед отрисовкой новой коллекции
            this.bufferListEl?.empty();
            this.questionsListEl?.empty();
            this.pendingAnswers = [];
            this.cards = [];

            // Даём UI отрисоваться после очистки
            await new Promise(resolve => setTimeout(resolve, 50));

            // Обновляем всё из актуальных данных dataManager
            this.refreshCollectionDisplay();
            await this.loadCardsForActiveCollection();
            await this.refreshQuestionsList();
            this.renderBufferList();

            const colName = this.plugin.dataManager.getActiveCollection()?.name;
            new Notice(t('collection.notice.switched', { name: colName ?? '' }));
        } finally {
            this.switching = false;
        }
    }

    /**
     * Принудительное обновление всего UI.
     * Всегда перечитывает данные из dataManager (не полагается на кэш),
     * полностью очищает список вопросов, буфер и счётчик перед отрисовкой.
     */
    public async forceRefresh(): Promise<void> {
        // Полная очистка UI перед перерисовкой
        this.questionsListEl?.empty();
        this.bufferListEl?.empty();

        // Актуальные данные из dataManager (кэш this.cards перечитывается)
        await this.loadCardsForActiveCollection();

        this.refreshCollectionDisplay();
        await this.refreshQuestionsList();
        this.renderBufferList();
    }

}
