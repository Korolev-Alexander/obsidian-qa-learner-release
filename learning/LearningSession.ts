import DataManager from '../data/DataManager';
import type { Flashcard, Collection } from '../types';
import type { LearningConfig } from './LearningConfigModal';
import { t } from '../i18n';

export class LearningSession {
  private cards: Flashcard[] = [];
  private currentIndex = 0;
  private sessionStartTime = Date.now();
  private results: Array<{
    cardId: string;
    quality: 0 | 1 | 2;
    timestamp: number;
    /** Карточка впервые перешла в статус learned в этой сессии. */
    newlyLearned: boolean;
  }> = [];

  constructor(private dataManager: DataManager, private config: LearningConfig) {
  }

  /**
   * Инициализирует сессию обучения (аналог запрошенного startSession).
   * Формирует очередь карточек: фильтрует по конфигурации (new/due/all)
   * и сортирует (random/sequential), затем сбрасывает прогресс и результаты.
   * @returns Promise, который разрешается массивом карточек, отобранных для сессии
   * @throws Error, если коллекция из конфигурации не найдена
   */
  async initialize(): Promise<Flashcard[]> {
    // Получаем коллекцию
    const collection = this.dataManager.getCollection(this.config.collectionId);
    if (!collection) {
      console.error('Коллекция не найдена:', this.config.collectionId);
      throw new Error(t('learning.error.collectionNotFound', { id: this.config.collectionId }));
    }

    // Фильтрация карточек
    let filtered = [...collection.cards];
    if (this.config.filter === 'new') {
      filtered = filtered.filter(card => card.stats.repetitions === 0);
    } else if (this.config.filter === 'due') {
      const now = Date.now();
      filtered = filtered.filter(card => card.stats.dueDate <= now);
    }
    // 'all' - все карточки

    // Сортировка
    if (this.config.order === 'random') {
      this.shuffleArray(filtered);
    } else {
      // sequential - оставляем как есть (по порядку в массиве)
    }

    this.cards = filtered;
    this.currentIndex = 0;
    this.results = [];

    return this.cards;
  }

  /**
   * Возвращает текущую карточку очереди без перехода к следующей.
   * Поток сессии: initialize → nextCard → показ вопроса → показ ответа →
   * recordResult + moveToNext → nextCard → ... → complete.
   * @returns текущий объект Flashcard или null, если очередь исчерпана
   */
  nextCard(): Flashcard | null {
    if (this.currentIndex >= this.cards.length) {
      return null;
    }
    const card = this.cards[this.currentIndex];
    return card;
  }

  hasNext(): boolean {
    return this.currentIndex < this.cards.length;
  }

  /**
   * Записывает оценку ответа пользователя (часть потока rateCard).
   * Результаты накапливаются в памяти и применяются к статистике
   * карточек при завершении сессии (complete).
   * @param cardId - идентификатор оценённой карточки
   * @param quality - оценка качества ответа: 0 (Сложно), 1 (Нормально), 2 (Легко)
   * @returns ничего (void)
   */
  recordResult(cardId: string, quality: 0 | 1 | 2, newlyLearned: boolean = false): void {
    this.results.push({
      cardId,
      quality,
      timestamp: Date.now(),
      newlyLearned
    });
  }

  /**
   * Переводит указатель очереди на следующую карточку (вторая часть rateCard).
   * Вызывается после recordResult, чтобы nextCard вернул следующую карточку.
   * @returns ничего (void)
   */
  moveToNext(): void {
    this.currentIndex++;
  }

  /**
   * Завершает сессию обучения и фиксирует её результаты.
   * Подсчитывает число просмотренных и выученных карточек и логирует
   * сессию в историю через DataManager (обновление статистики карточек
   * выполняется в LearningView — см. известный долг в KODA.md).
   * @returns Promise, который разрешается после записи записи сессии в историю
   */
  async complete(): Promise<void> {
    // Статистика карточек уже обновлена и сохранена в LearningView
    // после каждой оценки. Здесь фиксируем только уникальные ID за день.
    const reviewedCardIds = Array.from(new Set(this.results.map(r => r.cardId)));
    const learnedCardIds = Array.from(
      new Set(this.results.filter(r => r.newlyLearned).map(r => r.cardId))
    );

    await this.dataManager.logSession(
      this.config.collectionId,
      reviewedCardIds,
      learnedCardIds
    );
  }

  getProgress(): { current: number; total: number } {
    return {
      current: this.currentIndex + 1,
      total: this.cards.length
    };
  }

  /**
   * Возвращает карточки, отобранные для сессии.
   * Используется для расчёта оставшихся повторений на экране итогов.
   */
  getCards(): Flashcard[] {
    return this.cards;
  }

  getStats(): {
    totalCards: number;
    studiedCount: number;
    hardCount: number;
    goodCount: number;
    easyCount: number;
  } {
    const hardCount = this.results.filter(r => r.quality === 0).length;
    const goodCount = this.results.filter(r => r.quality === 1).length;
    const easyCount = this.results.filter(r => r.quality === 2).length;
    return {
      totalCards: this.cards.length,
      studiedCount: this.results.length,
      hardCount,
      goodCount,
      easyCount
    };
  }

  private shuffleArray<T>(array: T[]): void {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }
}
