import { Plugin, TFolder, normalizePath } from 'obsidian';
import type { PluginSettings, Collection, Flashcard, CardStatistics, SessionRecord } from '../types';
import { t } from '../i18n';
import { addLocalDays, formatLocalDate, sanitizeFileName } from '../utils';
import StorageService from './StorageService';

/**
 * Менеджер данных плагина Q&A Learner
 * Управляет коллекциями, карточками и статистикой
 */
export default class DataManager {
  private settings: PluginSettings;

  constructor(
    private plugin: Plugin,
    private storage: StorageService
  ) {
    this.settings = {
      collections: [],
      sessionHistory: [],
      defaultCollectionFolder: 'Collections',
      activeCollectionId: null
    };
  }

  // ==========================================================================
  // Инициализация
  // ==========================================================================

  /**
   * Загружает данные из хранилища плагина и восстанавливает целостность состояния.
   * При первом запуске инициализирует настройки значениями по умолчанию,
   * чтобы плагин работал без предварительно сохранённого data.json.
   * @returns Promise, который разрешается после загрузки и валидации данных
   */
  async load(): Promise<void> {
    const savedData = await this.plugin.loadData();

    const defaults: PluginSettings = {
      collections: [],
      sessionHistory: [],
      defaultCollectionFolder: 'Collections',
      activeCollectionId: null
    };

    if (!savedData || typeof savedData !== 'object') {
      this.settings = defaults;
      await this.save();
      return;
    }

    // Мягкая миграция: недостающие поля получают значения по умолчанию,
    // а несуществующие папки коллекций больше не удаляют записи о коллекциях.
    const saved = savedData as Partial<PluginSettings>;
    this.settings = {
      ...defaults,
      ...saved,
      collections: Array.isArray(saved.collections) ? saved.collections : [],
      sessionHistory: Array.isArray(saved.sessionHistory) ? saved.sessionHistory : []
    };
    this.settings.collections = this.settings.collections
      .filter((collection): collection is Collection => !!collection && typeof collection === 'object')
      .map(collection => ({
        ...collection,
        cards: Array.isArray(collection.cards) ? collection.cards : [],
        pendingAnswerFiles: Array.isArray(collection.pendingAnswerFiles)
          ? collection.pendingAnswerFiles
          : []
      }));

    if (
      this.settings.activeCollectionId &&
      !this.settings.collections.some(c => c.id === this.settings.activeCollectionId)
    ) {
      this.settings.activeCollectionId = null;
    }
  }

  /** Возвращает общий объект настроек (тот же, что использует вкладка настроек). */
  getSettings(): PluginSettings {
    return this.settings;
  }

  /**
   * Сохраняет текущее состояние настроек в data.json.
   * Вызывается после каждого мутационного действия, чтобы данные
   * не терялись при перезагрузке Obsidian.
   * @returns Promise, который разрешается после записи данных на диск
   */
  async save(): Promise<void> {
    await this.plugin.saveData(this.settings);
  }

  /**
   * Подменяет внутренний объект настроек внешней ссылкой.
   * Нужен, чтобы DataManager и вкладка настроек работали с ОДНИМ объектом:
   * иначе save() из DataManager затирает изменения настроек (например,
   * learningUi с горячими клавишами), сделанные через plugin.saveSettings().
   * @param settings - общий объект настроек плагина
   */
  syncSettings(settings: PluginSettings): void {
    this.settings = settings;
  }

  // ==========================================================================
  // Коллекции
  // ==========================================================================

  /**
   * Создаёт новую коллекцию вместе с папкой в Vault.
   * Папка создаётся заранее, чтобы создание карточки сразу получило
   * существующую папку для заметок-ответов.
   * @param name - имя коллекции (используется также как имя папки в Vault)
   * @param folderPath - опциональный путь к существующей папке в Vault;
   *   если не задан, используется `${defaultCollectionFolder}/${name}`
   * @returns Promise, который разрешается созданным объектом Collection
   */
  async createCollection(name: string, folderPath?: string): Promise<Collection> {
    const displayName = name.trim();
    if (!displayName) {
      throw new Error(t('data.error.emptyName'));
    }

    const safeFolderName = sanitizeFileName(displayName);
    if (!safeFolderName) {
      throw new Error(t('data.error.invalidName'));
    }

    const root = normalizePath(this.settings.defaultCollectionFolder || 'Collections');
    const path = folderPath
      ? normalizePath(folderPath)
      : normalizePath(`${root}/${safeFolderName}`);

    if (path === root) {
      throw new Error(t('data.error.rootFolder'));
    }
    if (this.settings.collections.some(c => normalizePath(c.folderPath) === path)) {
      throw new Error(t('data.error.duplicateCollection', { name: displayName }));
    }

    const id = this.generateId();

    // Создаём папку в Vault (ensureFolderExists не трогает уже существующую)
    await this.storage.ensureFolderExists(path);

    const collection: Collection = {
      id,
      name: displayName,
      folderPath: path,
      cards: [],
      pendingAnswerFiles: [],
      created: Date.now()
    };
    
    this.settings.collections.push(collection);
    await this.save();
    
    return collection;
  }

  /**
   * Возвращает коллекцию по ID
   */
  getCollection(id: string): Collection | undefined {
    return this.settings.collections.find(c => c.id === id);
  }

  /**
   * Возвращает все коллекции
   */
  getAllCollections(): Collection[] {
    return this.settings.collections;
  }

  /**
   * Устанавливает активную коллекцию.
   * @param collectionId - ID коллекции или null для сброса активной коллекции
   */
  async setActiveCollection(collectionId: string | null): Promise<void> {
    if (this.settings.activeCollectionId === collectionId) return;
    this.settings.activeCollectionId = collectionId;
    await this.save();
  }

  /**
   * Возвращает активную коллекцию
   */
  getActiveCollection(): Collection | undefined {
    if (!this.settings.activeCollectionId) {
      // Если не выбрана — возвращаем первую
      return this.settings.collections[0] || undefined;
    }
    return this.settings.collections.find(c => c.id === this.settings.activeCollectionId);
  }

  /**
   * Удаляет коллекцию из списка по её ID.
   * Папка в Vault не затрагивается — удаляется только запись в данных плагина.
   * @param id - идентификатор удаляемой коллекции
   * @returns Promise, который разрешается после сохранения изменений
   */
  async deleteCollection(id: string): Promise<void> {
    const index = this.settings.collections.findIndex(c => c.id === id);

    if (index !== -1) {
      this.settings.collections.splice(index, 1);
      if (this.settings.activeCollectionId === id) {
        this.settings.activeCollectionId = null;
      }
      this.settings.sessionHistory = this.settings.sessionHistory.filter(record => {
        if (record.collectionId === id) return false;
        if (record.collectionIds?.includes(id)) {
          record.collectionIds = record.collectionIds.filter(collectionId => collectionId !== id);
          return record.collectionIds.length > 0;
        }
        return true;
      });
      await this.save();
    }
  }

  /**
   * Обновляет коллекцию
   */
  async updateCollection(updated: Collection): Promise<void> {
    const index = this.settings.collections.findIndex(c => c.id === updated.id);
    
    if (index !== -1) {
      this.settings.collections[index] = updated;
      await this.save();
    }
  }

  /**
   * Внутренний корень папки коллекций.
   */
  getCollectionFolderRoot(): string {
    return normalizePath(this.settings.defaultCollectionFolder || 'Collections');
  }

  /**
   * Можно ли безопасно отправить папку коллекции в корзину Obsidian:
   * папка должна лежать внутри корня коллекций, не совпадать с ним
   * и не использоваться другой коллекцией.
   */
  canTrashCollectionFolder(collection: Collection): boolean {
    const root = this.getCollectionFolderRoot();
    const folder = normalizePath(collection.folderPath);
    if (!folder || folder === root || !folder.startsWith(root + '/')) return false;
    return !this.settings.collections.some(
      c => c.id !== collection.id && normalizePath(c.folderPath) === folder
    );
  }

  /**
   * Удаляет коллекцию, а её папку (если это безопасно) отправляет
   * в корзину Obsidian. Возвращает признак того, что папка была перемещена
   * в корзину. Папки вне папки коллекций и общие папки не трогаются.
   */
  async deleteCollectionWithFolder(id: string): Promise<'trashed' | 'removed'> {
    const collection = this.getCollection(id);
    if (!collection) return 'removed';

    let trashed = false;
    if (this.canTrashCollectionFolder(collection)) {
      const folder = this.plugin.app.vault.getAbstractFileByPath(
        normalizePath(collection.folderPath)
      );
      if (folder instanceof TFolder) {
        await this.plugin.app.vault.trash(folder, true);
        trashed = true;
      }
    }

    await this.deleteCollection(id);
    return trashed ? 'trashed' : 'removed';
  }

  /**
   * Переименовывает коллекцию и её папку, а также обновляет пути
   * к заметкам-ответам у всех карточек и в буферах.
   * При ошибке откатывает переименование папки и состояние данных.
   */
  async renameCollection(id: string, newName: string): Promise<void> {
    const collection = this.getCollection(id);
    if (!collection) {
      throw new Error(t('data.error.collectionNotFound'));
    }

    const displayName = newName.trim();
    if (!displayName) {
      throw new Error(t('data.error.emptyName'));
    }
    const safeName = sanitizeFileName(displayName);
    if (!safeName) {
      throw new Error(t('data.error.invalidName'));
    }

    const oldPath = normalizePath(collection.folderPath);
    const parent = oldPath.includes('/') ? oldPath.slice(0, oldPath.lastIndexOf('/')) : '';
    const newPath = normalizePath(parent ? `${parent}/${safeName}` : safeName);

    if (this.settings.collections.some(
      c => c.id !== id && normalizePath(c.folderPath) === newPath
    )) {
      throw new Error(t('data.error.duplicateCollection', { name: displayName }));
    }

    // Снимок для отката, если запись данных не удастся.
    const snapshot = JSON.parse(JSON.stringify(this.settings.collections)) as Collection[];
    const oldPrefix = `${oldPath}/`;
    const newPrefix = `${newPath}/`;

    try {
      if (oldPath !== newPath) {
        const target = this.plugin.app.vault.getAbstractFileByPath(newPath);
        if (target) {
          throw new Error(t('data.error.pathExists', { path: newPath }));
        }
        const folder = this.plugin.app.vault.getAbstractFileByPath(oldPath);
        if (folder instanceof TFolder) {
          await this.plugin.app.fileManager.renameFile(folder, newPath);
        }

        // Обновляем все карточки и буферы, чьи ответы лежали внутри папки.
        for (const col of this.settings.collections) {
          for (const card of col.cards) {
            if (card.answerNotePath?.startsWith(oldPrefix)) {
              card.answerNotePath = newPrefix + card.answerNotePath.slice(oldPrefix.length);
            }
          }
          for (const pending of col.pendingAnswerFiles ?? []) {
            if (pending.path.startsWith(oldPrefix)) {
              pending.path = newPrefix + pending.path.slice(oldPrefix.length);
            }
          }
        }
      }

      collection.name = displayName;
      collection.folderPath = newPath;
      await this.save();
    } catch (error) {
      this.settings.collections = snapshot;
      if (oldPath !== newPath) {
        const movedFolder = this.plugin.app.vault.getAbstractFileByPath(newPath);
        const oldFolder = this.plugin.app.vault.getAbstractFileByPath(oldPath);
        if (movedFolder instanceof TFolder && !oldFolder) {
          try {
            await this.plugin.app.fileManager.renameFile(movedFolder, oldPath);
          } catch (rollbackError) {
            console.error('Не удалось откатить переименование папки:', rollbackError);
          }
        }
      }
      throw error;
    }
  }

  // ==========================================================================
  // Карточки
  // ==========================================================================

  /**
   * Добавляет новую карточку в коллекцию с начальной статистикой.
   * Карточка сразу получает статус 'new' и нулевой интервал,
   * чтобы попасть в ближайшую сессию обучения.
   * @param collectionId - идентификатор коллекции, в которую добавляется карточка
   * @param question - текст вопроса карточки
   * @param answerNotePath - путь к заметке-ответу внутри Vault
   * @returns Promise, который разрешается созданным объектом Flashcard
   * @throws Error, если коллекция с указанным ID не найдена
   */
  async addCardToCollection(
    collectionId: string,
    question: string,
    answerNotePath: string
  ): Promise<Flashcard> {
    const collection = this.getCollection(collectionId);
    
    if (!collection) {
      throw new Error(`Collection ${collectionId} not found`);
    }
    
    const card: Flashcard = {
      id: this.generateId(),
      question,
      answerNotePath,
      created: Date.now(),
      stats: this.getDefaultStats()
    };
    
    collection.cards.push(card);
    await this.save();
    
    return card;
  }

  /**
   * Обновляет карточку
   */
  async updateCard(
    collectionId: string,
    cardId: string,
    updates: Partial<Flashcard>
  ): Promise<void> {
    const collection = this.getCollection(collectionId);
    
    if (!collection) return;
    
    const cardIndex = collection.cards.findIndex(c => c.id === cardId);
    
    if (cardIndex !== -1) {
      collection.cards[cardIndex] = { ...collection.cards[cardIndex], ...updates };
      await this.save();
    }
  }

  /**
   * Удаляет карточку из коллекции по её ID.
   * Метод-аналог запрошенного deleteCard: в кодовой базе он называется removeCard.
   * @param collectionId - идентификатор коллекции, содержащей карточку
   * @param cardId - идентификатор удаляемой карточки
   * @returns Promise, который разрешается после сохранения изменений
   */
  async removeCard(collectionId: string, cardId: string): Promise<void> {
    const collection = this.getCollection(collectionId);
    
    if (!collection) return;
    
    const cardIndex = collection.cards.findIndex(c => c.id === cardId);
    
    if (cardIndex !== -1) {
      collection.cards.splice(cardIndex, 1);
      await this.save();
    }
  }

  /**
   * Возвращает статистику карточки
   */
  getCardStatistics(cardId: string): CardStatistics | undefined {
    for (const collection of this.settings.collections) {
      const card = collection.cards.find(c => c.id === cardId);
      if (card) {
        return card.stats;
      }
    }
    return undefined;
  }

  // ==========================================================================
  // Статистика обучения
  // ==========================================================================

  /**
   * Заменяет статистику карточки новой (результат оценки в сессии обучения).
   * Ищет карточку по всем коллекциям, так как ID карточки глобально уникален.
   * @param cardId - идентификатор карточки, чья статистика обновляется
   * @param newStats - новый объект CardStatistics (интервал, easeFactor, dueDate и т.д.)
   * @returns Promise, который разрешается после сохранения изменений
   */
  async updateCardStats(cardId: string, newStats: CardStatistics): Promise<void> {
    for (const collection of this.settings.collections) {
      const card = collection.cards.find(c => c.id === cardId);
      if (card) {
        card.stats = newStats;
        await this.save();
        return;
      }
    }
  }

  /**
   * Логирует сессию обучения как запись «день + коллекция».
   * Храним ID карточек, чтобы повторные сессии в тот же день
   * не задваивали счётчики, а разные коллекции не смешивались.
   */
  async logSession(
    collectionId: string,
    reviewedCardIds: string[],
    learnedCardIds: string[]
  ): Promise<void> {
    const today = formatLocalDate();
    let record = this.settings.sessionHistory.find(
      r => r.date === today && r.collectionId === collectionId
    );

    if (!record) {
      record = {
        date: today,
        collectionId,
        cardsReviewed: 0,
        cardsLearned: 0,
        reviewedCardIds: [],
        learnedCardIds: [],
        collectionIds: [collectionId]
      };
      this.settings.sessionHistory.push(record);
    }

    const reviewed = new Set(record.reviewedCardIds ?? []);
    reviewedCardIds.forEach(id => reviewed.add(id));
    const learned = new Set(record.learnedCardIds ?? []);
    learnedCardIds.forEach(id => learned.add(id));

    record.reviewedCardIds = [...reviewed];
    record.learnedCardIds = [...learned];
    record.cardsReviewed = reviewed.size;
    record.cardsLearned = learned.size;
    record.collectionIds = [collectionId];

    // Ограничиваем историю последними 365 календарными днями.
    const cutoff = addLocalDays(today, -365);
    this.settings.sessionHistory = this.settings.sessionHistory.filter(r => r.date >= cutoff);
    this.settings.sessionHistory.sort((a, b) => a.date.localeCompare(b.date));

    await this.save();
  }

  /**
   * Возвращает коллекции, ограниченные областью статистики.
   * @param collectionId - ID коллекции; null/undefined означает все коллекции
   */
  private getScopedCollections(collectionId?: string | null): Collection[] {
    if (!collectionId) return this.settings.collections;
    const collection = this.getCollection(collectionId);
    return collection ? [collection] : [];
  }

  /**
   * Возвращает агрегированную статистику по области статистики.
   * Централизует подсчёт, который раньше дублировался в GlobalStatisticsModal.
   * Карточка считается изученной при статусе 'learned' или repetitions >= 5.
   * @param collectionId - опциональный ID коллекции; без него — по всем коллекциям
   * @returns объект с общими счётчиками
   */
  getGlobalStats(collectionId?: string | null): {
    totalCards: number;
    newCards: number;
    dueCards: number;
    learnedCards: number;
    reviewsCount: number;
  } {
    const now = Date.now();
    let totalCards = 0;
    let newCards = 0;
    let dueCards = 0;
    let learnedCards = 0;

    for (const collection of this.getScopedCollections(collectionId)) {
      for (const card of collection.cards) {
        totalCards++;
        if (card.stats.status === 'new') {
          newCards++;
        }
        if (card.stats.dueDate <= now) {
          dueCards++;
        }
        if (card.stats.status === 'learned' || card.stats.repetitions >= 5) {
          learnedCards++;
        }
      }
    }

    const reviewsCount = this.getSessionHistory(collectionId)
      .reduce((sum, record) => sum + record.cardsReviewed, 0);

    return { totalCards, newCards, dueCards, learnedCards, reviewsCount };
  }

  /**
   * Возвращает прогресс за сегодня относительно дневной цели.
   * Использует дневную запись истории сессий (берутся максимальные значения).
   * @param collectionId - опциональный ID коллекции для фильтрации истории
   * @returns выучено сегодня, цель из настроек (по умолчанию 10) и процент выполнения
   */
  getTodayProgress(collectionId?: string | null): { done: number; goal: number; percent: number } {
    const today = formatLocalDate();
    const record = this.getSessionHistory(collectionId).find(r => r.date === today);
    const dailyGoal = Math.max(1, Number(this.settings.dailyGoal) || 10);
    const done = record?.cardsLearned || 0;
    return {
      done,
      goal: dailyGoal,
      percent: Math.min(100, Math.round((done / dailyGoal) * 100))
    };
  }

  /**
   * Возвращает распределение карточек по статусам обучения.
   * @param collectionId - опциональный ID коллекции; без него — по всем карточкам
   * @returns объект со счётчиками для каждого статуса CardStatistics
   */
  getStatusDistribution(collectionId?: string | null): {
    new: number;
    learning: number;
    review: number;
    learned: number;
  } {
    const distribution = { new: 0, learning: 0, review: 0, learned: 0 };

    for (const collection of this.getScopedCollections(collectionId)) {
      for (const card of collection.cards) {
        distribution[card.stats.status]++;
      }
    }

    return distribution;
  }

  /**
   * Устанавливает дневную цель по карточкам и сохраняет данные.
   * Отдельный метод нужен, чтобы цель можно было менять прямо
   * из модалки статистики (plugin.settings и данные DataManager —
   * два независимых объекта, обновлять нужно оба).
   * @param goal - новая цель (карточек в день)
   * @returns Promise, который разрешается после сохранения изменений
   */
  async setDailyGoal(goal: number): Promise<void> {
    this.settings.dailyGoal = goal;
    await this.save();
  }

  /**
   * Возвращает историю сессий обучения за последние 365 дней.
   * Используется для построения дневной статистики (за день берутся
   * максимальные значения, а не сумма).
   * @param collectionId - опциональный ID коллекции; возвращаются только
   *   сессии, зафиксированные в этой коллекции (легаси-записи без привязки
   *   учитываются только в режиме всех коллекций)
   * @returns массив записей SessionRecord (пустой, если истории ещё нет)
   */
  getSessionHistory(collectionId?: string | null): SessionRecord[] {
    const history = this.settings.sessionHistory || [];
    const filtered = collectionId
      ? history.filter(r =>
          r.collectionId
            ? r.collectionId === collectionId
            : r.collectionIds?.includes(collectionId)
        )
      : history;

    // Схлопываем записи в одну строку на дату: это сохраняет прежний
    // интерфейс getSessionHistory (запись на день), но корректно
    // объединяет несколько коллекций и несколько сессий.
    const byDate = new Map<string, {
      reviewedIds: Set<string>;
      learnedIds: Set<string>;
      legacyReviewed: number;
      legacyLearned: number;
      collectionIds: Set<string>;
    }>();

    for (const record of filtered) {
      let aggregate = byDate.get(record.date);
      if (!aggregate) {
        aggregate = {
          reviewedIds: new Set(),
          learnedIds: new Set(),
          legacyReviewed: 0,
          legacyLearned: 0,
          collectionIds: new Set()
        };
        byDate.set(record.date, aggregate);
      }

      if (Array.isArray(record.reviewedCardIds)) {
        record.reviewedCardIds.forEach(id => aggregate!.reviewedIds.add(id));
      } else {
        aggregate.legacyReviewed += record.cardsReviewed || 0;
      }
      if (Array.isArray(record.learnedCardIds)) {
        record.learnedCardIds.forEach(id => aggregate!.learnedIds.add(id));
      } else {
        aggregate.legacyLearned += record.cardsLearned || 0;
      }
      if (record.collectionId) {
        aggregate.collectionIds.add(record.collectionId);
      } else {
        record.collectionIds?.forEach(id => aggregate!.collectionIds.add(id));
      }
    }

    return Array.from(byDate.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, aggregate]) => ({
        date,
        cardsReviewed: aggregate.reviewedIds.size + aggregate.legacyReviewed,
        cardsLearned: aggregate.learnedIds.size + aggregate.legacyLearned,
        collectionIds: [...aggregate.collectionIds]
      }));
  }

  /**
   * Очищает статистику обучения в заданной области.
   * Сбрасывает CardStatistics карточек (repetitions = 0, dueDate = now,
   * status = 'new') и удаляет историю сессий.
   * @param collectionId - ID коллекции для точечной очистки;
   *   null/undefined — полная очистка (все карточки и вся история сессий)
   * @returns Promise, который разрешается после сохранения изменений
   */
  async clearStatistics(collectionId?: string | null): Promise<void> {
    // Сбрасываем статистику карточек в области очистки
    for (const collection of this.getScopedCollections(collectionId)) {
      for (const card of collection.cards) {
        card.stats = this.getDefaultStats();
      }
    }

    if (collectionId) {
      // Точечная очистка: новые записи принадлежат одной коллекции,
      // у легаси-записей убираем только её ID.
      this.settings.sessionHistory = this.settings.sessionHistory.filter(r => {
        if (r.collectionId === collectionId) return false;
        if (!r.collectionIds) return true;
        const rest = r.collectionIds.filter(id => id !== collectionId);
        if (rest.length === 0) return false;
        r.collectionIds = rest;
        return true;
      });
    } else {
      // Полная очистка: удаляем всю историю сессий
      this.settings.sessionHistory = [];
    }

    await this.save();
  }

  /**
   * Возвращает карточки, срок повторения которых уже наступил.
   * Новые карточки попадают в выборку автоматически, так как их dueDate
   * равен моменту создания.
   * @param collectionIds - список ID коллекций для фильтрации;
   *   пустой массив означает поиск по всем коллекциям
   * @returns массив объектов Flashcard, готовых к повторению
   */
  getDueCards(collectionIds: string[]): Flashcard[] {
    const now = Date.now();
    const dueCards: Flashcard[] = [];
    
    for (const collection of this.settings.collections) {
      if (collectionIds.length > 0 && !collectionIds.includes(collection.id)) {
        continue;
      }
      
      for (const card of collection.cards) {
        if (card.stats.dueDate <= now) {
          dueCards.push(card);
        }
      }
    }
    
    return dueCards;
  }

  // ==========================================================================
  // Утилиты
  // ==========================================================================

  /**
   * Генерирует уникальный ID
   */
  generateId(): string {
    return crypto.randomUUID();
  }

  /**
   * Возвращает статистику по умолчанию для новой карточки
   */
  getDefaultStats(): CardStatistics {
    return {
      status: 'new',
      interval: 0,
      easeFactor: 2.5,
      repetitions: 0,
      dueDate: Date.now(),
      lastReviewed: null
    };
  }
}
