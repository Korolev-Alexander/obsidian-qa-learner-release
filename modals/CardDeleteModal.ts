import { App, Modal, Notice } from 'obsidian';
import type { Flashcard } from '../types';
import { t } from '../i18n';

/**
 * Модальное окно подтверждения удаления карточки.
 * Показывает текст вопроса, чтобы пользователь случайно не удалил
 * не ту карточку — удаление необратимо (статистика SM-2 теряется).
 */
export class CardDeleteModal extends Modal {
  private onConfirm?: () => void | Promise<void>;

  constructor(
    app: App,
    private card: Flashcard
  ) {
    super(app);
  }

  /**
   * Устанавливает колбэк, вызываемый при подтверждении удаления.
   * @param callback - функция без аргументов, выполняющая удаление карточки
   */
  set onConfirmCallback(callback: () => void | Promise<void>) {
    this.onConfirm = callback;
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl('h2', { text: t('cardDelete.title') });

    // Показываем вопрос, чтобы пользователь видел, что именно удаляет
    const questionEl = contentEl.createDiv({ cls: 'qa-delete-question' });
    questionEl.createEl('p', { text: t('cardDelete.confirm') });
    questionEl.createEl('blockquote', { text: this.card.question });

    // Кнопки действий
    const buttonsEl = contentEl.createDiv({ cls: 'qa-modal-buttons' });

    const deleteBtn = buttonsEl.createEl('button', {
      text: t('cardDelete.delete'),
      cls: 'mod-warning'
    });
    deleteBtn.onclick = async () => {
      deleteBtn.disabled = true;
      try {
        await this.onConfirm?.();
        this.close();
      } catch (error) {
        deleteBtn.disabled = false;
        console.error('Ошибка удаления карточки:', error);
        new Notice(t('collection.notice.deleteError', {
          error: error instanceof Error ? error.message : String(error)
        }));
      }
    };

    const cancelBtn = buttonsEl.createEl('button', { text: t('cardDelete.cancel') });
    cancelBtn.onclick = () => this.close();
  }

  onClose(): void {
    this.contentEl.empty();
  }
}
