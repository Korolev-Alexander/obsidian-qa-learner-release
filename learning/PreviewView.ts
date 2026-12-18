import { ItemView, WorkspaceLeaf, MarkdownRenderer, setIcon, ViewStateResult, Component } from 'obsidian';
import type QAndALearnerPlugin from '../main';
import type { Flashcard } from '../types';
import { t } from '../i18n';
import { LANGUAGE_CHANGED, onAppEvent } from '../events';

export const PREVIEW_VIEW = 'qa-learner-preview-view';

/**
 * Режим просмотра карточек (вопрос → ответ) с навигацией.
 * В отличие от LearningView НЕ обновляет статистику карточек
 * и НЕ сохраняет данные — предназначен только для чтения.
 *
 * Структура: фиксированная (sticky) верхняя панель с неоновыми кнопками
 * [←] [👁] [→] [⛶], под ней — скроллящиеся вопрос и ответ.
 * Ответ рендерится как обычная заметка; кнопка ⛶ переключает
 * ширину ответа (обычная / на всю ширину).
 */
export class PreviewView extends ItemView {
  private cards: Flashcard[] = [];
  private currentIndex = 0;
  private showingAnswer = false;
  private fullscreen = false;
  private answerRenderComponent: Component | null = null;
  private answerRenderToken = 0;

  constructor(leaf: WorkspaceLeaf, private plugin: QAndALearnerPlugin, cards?: Flashcard[]) {
    super(leaf);
    if (cards) {
      this.cards = cards;
    }
  }

  getViewType(): string {
    return PREVIEW_VIEW;
  }

  getDisplayText(): string {
    return t('preview.viewTitle');
  }

  getIcon(): string {
    return 'eye';
  }

  /**
   * Возвращает цвет неона из настроек (fallback — акцентный цвет темы).
   */
  private getNeonColor(): string {
    return this.plugin.settings.learningUi?.previewNeonColor ?? 'var(--interactive-accent)';
  }

  /**
   * Поведение кнопки «Показать ответ» при перелистывании карточек:
   * 'toggle' (по умолчанию) — ответ скрывается при смене карточки,
   * 'persistent' — состояние кнопки сохраняется для всех карточек.
   */
  private getAnswerBehavior(): 'toggle' | 'persistent' {
    return this.plugin.settings.learningUi?.previewAnswerBehavior ?? 'toggle';
  }

  /**
   * Сохраняет карточки и позицию в состоянии view,
   * чтобы Obsidian мог восстановить просмотр при переключении вкладок
   */
  getState(): { cards: Flashcard[]; currentIndex: number } {
    return {
      cards: this.cards,
      currentIndex: this.currentIndex
    };
  }

  /**
   * Восстанавливает карточки из состояния (передаются через setViewState).
   * setState вызывается Obsidian ДО onOpen, поэтому здесь только сохраняем
   * данные — отрисовку выполняет onOpen через render().
   * При повторном открытии уже существующего leaf onOpen может не вызваться,
   * поэтому после сохранения карточек перерисовываемся явно (render сам
   * проверяет готовность DOM через containerEl.children[1]).
   */
  async setState(state: { cards?: Flashcard[]; currentIndex?: number }, result: ViewStateResult): Promise<void> {
    if (state.cards) {
      this.cards = state.cards;
    }
    if (typeof state.currentIndex === 'number') {
      this.currentIndex = state.currentIndex;
    }
    await super.setState(state, result);

    // DOM контейнера существует сразу после создания view, поэтому
    // безопасно перерисовываться здесь; при первом открытии onOpen
    // вызовется позже и отрисует всё повторно (render идемпотентен)
    this.render();
  }

  async onOpen(): Promise<void> {
    const container = this.containerEl.children[1] as HTMLElement;
    container.empty();
    container.addClass('qa-preview-view');

    // Горячие клавиши режима просмотра: ←/→ — листание, ↑ — показать/скрыть ответ
    const hotkeyHandler = (e: KeyboardEvent) => this.handleHotkey(e);
    document.addEventListener('keydown', hotkeyHandler);
    this.register(() => document.removeEventListener('keydown', hotkeyHandler));
    this.register(onAppEvent(this.app, LANGUAGE_CHANGED, () => this.render()));

    if (this.cards.length === 0) {
      container.createEl('h2', { text: t('preview.title') });
      container.createEl('p', { text: t('preview.noCards') });
      return;
    }

    this.render();
  }

  /**
   * Обрабатывает клавиши режима просмотра: стрелка влево — предыдущая
   * карточка, вправо — следующая, вверх — показать/скрыть ответ.
   * Ввод в полях редактирования не перехватывается.
   */
  private handleHotkey(e: KeyboardEvent): void {
    if (this.cards.length === 0) return;
    if (e.repeat) return;
    if (this.app.workspace.activeLeaf !== this.leaf) return;
    if (document.querySelector('.modal-container')) return;

    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
      return;
    }

    if (e.code === 'ArrowLeft') {
      e.preventDefault();
      if (this.currentIndex > 0) {
        this.currentIndex--;
        if (this.getAnswerBehavior() === 'toggle') {
          this.showingAnswer = false;
        }
        this.render();
      }
    } else if (e.code === 'ArrowRight') {
      e.preventDefault();
      if (this.currentIndex < this.cards.length - 1) {
        this.currentIndex++;
        if (this.getAnswerBehavior() === 'toggle') {
          this.showingAnswer = false;
        }
        this.render();
      }
    } else if (e.code === 'ArrowUp') {
      e.preventDefault();
      this.showingAnswer = !this.showingAnswer;
      this.render();
    }
  }

  async onClose(): Promise<void> {
    this.unloadAnswerRender();
  }

  private unloadAnswerRender(): void {
    this.answerRenderToken++;
    this.answerRenderComponent?.unload();
    this.answerRenderComponent = null;
  }

  /**
   * Отрисовывает текущую карточку: sticky-панель с неоновыми кнопками,
   * вопрос и ответ (по флагу). Перерисовка целиком — карточек немного,
   * так проще управлять состоянием.
   * Безопасно вызывать в любом состоянии: при пустом списке покажет заглушку.
   */
  private render(): void {
    const container = this.containerEl.children[1] as HTMLElement;
    this.unloadAnswerRender();
    container.empty();

    if (this.cards.length === 0) {
      container.createEl('h2', { text: t('preview.title') });
      container.createEl('p', { text: t('preview.noCards') });
      return;
    }

    // Защита от выхода индекса за границы (например, после смены набора карточек)
    if (this.currentIndex >= this.cards.length) {
      this.currentIndex = this.cards.length - 1;
    }
    if (this.currentIndex < 0) {
      this.currentIndex = 0;
    }

    const card = this.cards[this.currentIndex];
    container.style.setProperty('--qa-preview-neon-color', this.getNeonColor());

    // Скроллящееся тело: sticky-панель + вопрос + ответ
    const bodyEl = container.createDiv({ cls: 'qa-preview-body' });

    // ── Фиксированная верхняя панель: [←] [👁] [→] [⛶] ──
    const toolbarEl = bodyEl.createDiv({ cls: 'qa-preview-toolbar' });

    const prevBtn = toolbarEl.createEl('button', {
      cls: 'qa-preview-neon-btn',
      attr: { 'aria-label': t('preview.prev') }
    });
    setIcon(prevBtn, 'chevron-left');
    prevBtn.disabled = this.currentIndex === 0;
    prevBtn.onclick = () => {
      this.currentIndex--;
      // 'toggle' — скрывать ответ при смене карточки, 'persistent' — сохранять состояние
      if (this.getAnswerBehavior() === 'toggle') {
        this.showingAnswer = false;
      }
      this.render();
    };

    const showAnswerBtn = toolbarEl.createEl('button', {
      cls: 'qa-preview-neon-btn qa-preview-eye-btn',
      attr: { 'aria-label': this.showingAnswer ? t('preview.hideAnswer') : t('preview.showAnswer') }
    });
    setIcon(showAnswerBtn, this.showingAnswer ? 'eye-off' : 'eye');
    showAnswerBtn.onclick = () => {
      this.showingAnswer = !this.showingAnswer;
      this.render();
    };

    const nextBtn = toolbarEl.createEl('button', {
      cls: 'qa-preview-neon-btn',
      attr: { 'aria-label': t('preview.next') }
    });
    setIcon(nextBtn, 'chevron-right');
    nextBtn.disabled = this.currentIndex >= this.cards.length - 1;
    nextBtn.onclick = () => {
      this.currentIndex++;
      // 'toggle' — скрывать ответ при смене карточки, 'persistent' — сохранять состояние
      if (this.getAnswerBehavior() === 'toggle') {
        this.showingAnswer = false;
      }
      this.render();
    };

    // Прогресс в центре панели
    toolbarEl.createSpan({
      cls: 'qa-preview-progress',
      text: `${this.currentIndex + 1} / ${this.cards.length}`
    });

    // Кнопка полноэкранного режима ответа (переключает ширину)
    const fullscreenBtn = toolbarEl.createEl('button', {
      cls: 'qa-preview-neon-btn',
      attr: { 'aria-label': this.fullscreen ? t('preview.normalWidth') : t('preview.fullscreen') }
    });
    setIcon(fullscreenBtn, this.fullscreen ? 'minimize' : 'maximize');
    fullscreenBtn.onclick = () => {
      this.fullscreen = !this.fullscreen;
      this.render();
    };

    // ── Вопрос ──
    const questionEl = bodyEl.createDiv({ cls: 'qa-preview-question' });
    questionEl.createEl('strong', { text: t('preview.question') });
    questionEl.createSpan({ text: card.question });

    // ── Ответ (рендерим markdown из заметки-ответа) ──
    const answerEl = bodyEl.createDiv({
      cls: this.fullscreen ? 'qa-preview-answer-area qa-preview-fullwidth' : 'qa-preview-answer-area'
    });
    if (this.showingAnswer) {
      answerEl.createEl('strong', { text: t('preview.answer') });
      const answerBody = answerEl.createDiv({ cls: 'qa-preview-answer-content' });
      const file = this.app.vault.getFileByPath(card.answerNotePath);
      if (file) {
        const token = this.answerRenderToken;
        void this.app.vault.read(file).then(async content => {
          if (token !== this.answerRenderToken) return;
          const component = new Component();
          component.load();
          this.answerRenderComponent = component;
          await MarkdownRenderer.render(
            this.app,
            content,
            answerBody,
            card.answerNotePath,
            component
          );
        }).catch(error => {
          if (token !== this.answerRenderToken) return;
          console.error('Ошибка загрузки ответа:', error);
          answerBody.setText(t('learning.error.answerLoad', {
            error: error instanceof Error ? error.message : String(error)
          }));
        });
      } else {
        answerBody.setText(t('preview.answerFileNotFound', { path: card.answerNotePath || '—' }));
      }
    }
  }
}
