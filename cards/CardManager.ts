import type { Flashcard } from '../types';
import DataManager from '../data/DataManager';

/**
 * Менеджер карточек: централизованный доступ к операциям
 * над карточками внутри коллекций.
 * Делегирует хранение и сохранение данных в DataManager,
 * чтобы UI-код не работал с коллекциями напрямую.
 */
export default class CardManager {
  constructor(private dataManager: DataManager) {}

  /**
   * Возвращает карточку по её уникальному идентификатору.
   * Поиск выполняется по всем коллекциям, так как ID карточки
   * глобально уникален.
   * @param id - идентификатор искомой карточки
   * @returns объект Flashcard или null, если карточка не найдена
   */
  getCard(id: string): Flashcard | null {
    for (const collection of this.dataManager.getAllCollections()) {
      const card = collection.cards.find(c => c.id === id);
      if (card) {
        return card;
      }
    }
    return null;
  }

  /**
   * Обновляет карточку новыми данными (замена по ID).
   * Сохранение выполняется через DataManager, чтобы данные
   * не держались в памяти без записи.
   * @param card - объект Flashcard с обновлёнными полями
   * @returns ничего (void)
   */
  updateCard(card: Flashcard): void {
    for (const collection of this.dataManager.getAllCollections()) {
      const index = collection.cards.findIndex(c => c.id === card.id);
      if (index !== -1) {
        collection.cards[index] = card;
        this.dataManager.updateCollection(collection);
        return;
      }
    }
  }

  /**
   * Удаляет карточку по её идентификатору.
   * Если карточка не найдена ни в одной коллекции, ничего не делает.
   * @param id - идентификатор удаляемой карточки
   * @returns ничего (void)
   */
  deleteCard(id: string): void {
    for (const collection of this.dataManager.getAllCollections()) {
      const index = collection.cards.findIndex(c => c.id === id);
      if (index !== -1) {
        collection.cards.splice(index, 1);
        this.dataManager.updateCollection(collection);
        return;
      }
    }
  }

  /**
   * Возвращает все карточки указанной коллекции.
   * @param collectionId - идентификатор коллекции
   * @returns массив объектов Flashcard (пустой, если коллекция не найдена)
   */
  getCardsByCollection(collectionId: string): Flashcard[] {
    return this.dataManager.getCollection(collectionId)?.cards ?? [];
  }
}
