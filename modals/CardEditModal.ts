import { App, Modal, Setting, Notice, normalizePath } from 'obsidian';
import type { Flashcard } from '../types';
import { t } from '../i18n';

/**
 * Модальное окно редактирования карточки.
 * Позволяет изменить текст вопроса и путь к заметке-ответу,
 * не пересоздавая карточку (сохраняет её статистику обучения).
 */
export class CardEditModal extends Modal {
  private onSave?: (card: Flashcard) => void | Promise<void>;

  constructor(
    app: App,
    private card: Flashcard
  ) {
    super(app);
  }

  /**
   * Устанавливает колбэк, вызываемый при сохранении изменений.
   * @param callback - функция, принимающая обновлённую карточку
   */
  set onSubmit(callback: (card: Flashcard) => void | Promise<void>) {
    this.onSave = callback;
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl('h2', { text: t('cardEdit.title') });

    // Текст вопроса
    let question = this.card.question;
    new Setting(contentEl)
      .setName(t('cardEdit.question'))
      .setDesc(t('cardEdit.questionDesc'))
      .addTextArea(textArea => {
        textArea
          .setValue(this.card.question)
          .onChange(value => {
            question = value;
          });
        textArea.inputEl.rows = 4;
        textArea.inputEl.addClass('qa-card-edit-input');
      });

    // Путь к заметке-ответу
    let answerNotePath = this.card.answerNotePath;
    new Setting(contentEl)
      .setName(t('cardEdit.answerNote'))
      .setDesc(t('cardEdit.answerNoteDesc'))
      .addText(text => {
        text
          .setValue(this.card.answerNotePath)
          .onChange(value => {
            answerNotePath = value;
          });
        text.inputEl.addClass('qa-card-edit-input');
      });

    // Кнопки действий
    const buttonsEl = contentEl.createDiv({ cls: 'qa-modal-buttons' });

    const saveBtn = buttonsEl.createEl('button', {
      text: t('cardEdit.save'),
      cls: 'mod-cta'
    });
    saveBtn.onclick = async () => {
      const trimmedQuestion = question.trim();
      if (!trimmedQuestion) {
        new Notice(t('cardEdit.error.emptyQuestion'));
        return;
      }

      const normalizedPath = normalizePath(answerNotePath.trim().replace(/\\/g, '/'));
      if (normalizedPath && !this.app.vault.getAbstractFileByPath(normalizedPath)) {
        new Notice(t('cardEdit.error.answerNotFound', { path: normalizedPath }));
        return;
      }

      const updated: Flashcard = {
        ...this.card,
        question: trimmedQuestion,
        answerNotePath: normalizedPath
      };

      saveBtn.disabled = true;
      try {
        await this.onSave?.(updated);
        this.close();
      } catch (error) {
        saveBtn.disabled = false;
        new Notice(t('cardEdit.error.save', {
          error: error instanceof Error ? error.message : String(error)
        }));
      }
    };

    const cancelBtn = buttonsEl.createEl('button', { text: t('cardEdit.cancel') });
    cancelBtn.onclick = () => this.close();
  }

  onClose(): void {
    this.contentEl.empty();
  }
}
