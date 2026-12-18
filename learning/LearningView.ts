import { ItemView, WorkspaceLeaf, Notice, MarkdownRenderer, setIcon, Component } from 'obsidian';
import type { Flashcard, LearningUiSettings } from '../types';
import { t } from '../i18n';
import { LANGUAGE_CHANGED, onAppEvent } from '../events';
import { LearningConfigModal, type LearningConfig } from './LearningConfigModal';
import { LearningSession } from './LearningSession';
import { SpacedRepetition, type Quality } from './SpacedRepetition';
import DataManager from '../data/DataManager';

export const LEARNING_VIEW = 'qa-learner-learning-view';

/** Дефолтные настройки UI режима обучения */
const DEFAULT_UI_SETTINGS: LearningUiSettings = {
  acrylicBackground: false,
  panelOpacity: 0,
  colorScheme: 'neon',
  // Цвета неона по умолчанию берутся из темы, а не из жёсткого hex:
  // color picker в настройках показывает тот же акцентный цвет
  timerNeonColor: 'var(--interactive-accent)',
  eyeNeonColor: 'var(--interactive-accent)',
  toggleAnswerHotkey: { key: 'ArrowUp', alt: false, ctrl: false, shift: false, meta: false }
};

/**
 * Режим обучения: вопрос как заголовок заметки (верх по центру, Consolas,
 * жирный, без рамок), HUD слева сверху (прогресс + таймер), кнопка-глаз
 * «Показать ответ» справа сверху (только просмотр, на оценку не влияет),
 * ответ на всю ширину окна (чистый MarkdownRenderer.render), фиксированные
 * неоновые кнопки оценки внизу — всегда видны и активны во время сессии.
 * Статистика обновляется после каждой оценки через SM-2.
 */
export class LearningView extends ItemView {
  private session: LearningSession | null = null;
  private currentCard: Flashcard | null = null;
  private state: 'question' | 'answer' = 'question';

  // Элементы UI (создаются в onOpen)
  private hudProgressEl!: HTMLElement;
  private hudProgressBarTrackEl!: HTMLElement;
  private hudProgressBarFillEl!: HTMLElement;
  private hudProgressPercentEl!: HTMLElement;
  private hudTimerEl!: HTMLElement;
  private toggleAnswerBtn!: HTMLButtonElement;
  private fullscreenBtn!: HTMLButtonElement;
  /** Ответ на всю ширину окна (переключается кнопкой рядом с глазом) */
  private answerFullWidth = false;
  private questionAreaEl!: HTMLElement;
  private answerAreaEl!: HTMLElement;
  private ratingBarEl!: HTMLElement;
  /** Кнопки оценки для визуальной подсветки при нажатии клавиш */
  private ratingButtons: Record<Quality, HTMLButtonElement | null> = { 0: null, 1: null, 2: null };

  // Таймер сессии
  private timerInterval: number | null = null;
  private sessionStartTime = 0;
  /** Защита от двойной обработки оценки при быстром клике/повторе клавиши. */
  private ratingInProgress = false;
  /** Компонент, владеющий Markdown-рендером ответа. */
  private answerRenderComponent: Component | null = null;
  /** Токен отмены устаревшего асинхронного рендера ответа. */
  private answerRenderToken = 0;

  constructor(leaf: WorkspaceLeaf, private plugin: any) {
    super(leaf);
  }

  getViewType(): string {
    return LEARNING_VIEW;
  }

  getDisplayText(): string {
    return t('learning.viewTitle');
  }

  getIcon(): string {
    return 'brain';
  }

  async onOpen() {
    const container = this.containerEl.children[1] as HTMLElement;
    container.empty();
    container.addClass('qa-learning-view');

    const ui = this.getUiSettings();

    // ── HUD: три части — [прогресс, выход, таймер] | [бар] | [кнопка-глаз] ──
    const hudEl = container.createDiv('qa-learning-hud');

    // Левая часть: прогресс, выход, таймер (не сжимается)
    const hudLeftEl = hudEl.createDiv('qa-learning-hud-left');
    this.hudProgressEl = hudLeftEl.createDiv({ cls: 'qa-learning-hud-progress', text: '0/0' });

    const closeBtn = hudLeftEl.createEl('button', {
      text: '✕',
      cls: 'qa-learning-close-btn',
      attr: { 'aria-label': t('learning.exit') }
    });
    closeBtn.onclick = () => this.exitLearning();

    this.hudTimerEl = hudLeftEl.createDiv({ cls: 'qa-learning-hud-timer', text: '⏱ 00:00' });

    // Центральная часть: неоновая полоска прогресса (растягивается)
    this.hudProgressBarTrackEl = hudEl.createDiv('qa-learning-hud-progressbar');
    this.hudProgressBarFillEl = this.hudProgressBarTrackEl.createDiv('qa-learning-hud-progressbar-fill');
    this.hudProgressBarFillEl.style.width = '0%';

    // Проценты справа от полоски
    this.hudProgressPercentEl = hudEl.createDiv({ cls: 'qa-learning-hud-progress-percent', text: '0%' });

    // Правая часть: кнопка-глаз «Показать ответ» (не сжимается)
    this.toggleAnswerBtn = hudEl.createEl('button', {
      cls: 'qa-learning-toggle-answer-btn',
      attr: { 'aria-label': t('learning.showAnswer') }
    });
    this.setToggleAnswerButton(false);
    this.toggleAnswerBtn.hide();
    this.toggleAnswerBtn.onclick = () => this.toggleAnswer();

    // Кнопка полноэкранного режима ответа рядом с кнопкой-глазом:
    // по умолчанию переключает ширину ответа, при включённой настройке
    // answerFullscreenApi — Fullscreen API (весь экран)
    this.fullscreenBtn = hudEl.createEl('button', {
      cls: 'qa-learning-fullscreen-btn',
      attr: { 'aria-label': t('learning.fullscreen') }
    });
    this.setFullscreenButton(false);
    this.fullscreenBtn.onclick = () => this.toggleFullscreen();

    // Горячая клавиша показа/скрытия ответа (настраивается в настройках)
    const hotkeyHandler = (e: KeyboardEvent) => this.handleHotkey(e);
    document.addEventListener('keydown', hotkeyHandler);
    this.register(() => document.removeEventListener('keydown', hotkeyHandler));

    // Клавиши оценки карточки (пресет из настроек: стрелочки/ASD/свои/выкл)
    const ratingKeyHandler = (e: KeyboardEvent) => this.handleRatingKey(e);
    document.addEventListener('keydown', ratingKeyHandler);
    this.register(() => document.removeEventListener('keydown', ratingKeyHandler));

    // ── Вопрос: как заголовок заметки, верх по центру, без рамок ──
    this.questionAreaEl = container.createDiv('qa-learning-question-area');

    // ── Ответ: на всю ширину окна, скроллится как обычная заметка ──
    this.answerAreaEl = container.createDiv('qa-learning-answer-area');

    // ── Фиксированные кнопки оценки: рендерятся один раз, всегда активны ──
    this.ratingBarEl = container.createDiv('qa-learning-rating-bar');
    this.applyRatingBarStyle(ui);
    this.renderRatingButtons();
    this.ratingBarEl.hide();

    this.renderIdle();

    // Смена языка/внешнего вида может прийти из отдельного окна настроек.
    this.register(onAppEvent(this.app, LANGUAGE_CHANGED, () => this.refreshLanguage()));
  }

  async onClose() {
    this.stopTimer();
    this.unloadAnswerRender();
  }

  /**
   * Возвращает настройки UI режима обучения с подстановкой дефолтов.
   */
  private getUiSettings(): LearningUiSettings {
    const ui = (this.plugin as any).settings?.learningUi as LearningUiSettings | undefined;
    return { ...DEFAULT_UI_SETTINGS, ...ui };
  }

  /**
   * Применяет к панели оценки настройки: акриловый фон, прозрачность,
   * цветовую схему (неон/монохром) — через CSS-классы и inline-переменную.
   * Также задаёт цвет неона таймера из настроек.
   */
  private applyRatingBarStyle(ui: LearningUiSettings): void {
    this.ratingBarEl.toggleClass('qa-rating-acrylic', ui.acrylicBackground);
    this.ratingBarEl.toggleClass('qa-rating-monochrome', ui.colorScheme === 'monochrome');
    // Прозрачность фона панели (0–100%): применяется только при акриловом фоне
    this.ratingBarEl.style.setProperty('--qa-rating-bg-opacity', String(ui.panelOpacity / 100));

    // Цвет неона таймера HUD
    const container = this.containerEl.children[1] as HTMLElement;
    container.style.setProperty('--qa-timer-neon-color', ui.timerNeonColor ?? DEFAULT_UI_SETTINGS.timerNeonColor!);
  }

  /**
   * Активно ли именно это окно обучения. Глобальные обработчики клавиш
   * не должны срабатывать, когда фокус в редакторе другой вкладки или
   * открыто модальное окно.
   */
  private isViewActive(): boolean {
    return this.app.workspace.activeLeaf === this.leaf &&
      !document.querySelector('.modal-container');
  }

  /**
   * Обновляет тексты после смены языка интерфейса.
   */
  private refreshLanguage(): void {
    const closeBtn = this.containerEl.querySelector('.qa-learning-close-btn');
    closeBtn?.setAttribute('aria-label', t('learning.exit'));
    this.toggleAnswerBtn.setAttribute(
      'aria-label',
      this.state === 'answer' ? t('learning.hideAnswer') : t('learning.showAnswer')
    );
    this.fullscreenBtn.setAttribute('aria-label', t('learning.fullscreen'));
    this.ratingButtons[0]?.setText(t('learning.rating.hard'));
    this.ratingButtons[1]?.setText(t('learning.rating.good'));
    this.ratingButtons[2]?.setText(t('learning.rating.easy'));
    if (!this.currentCard) {
      this.renderIdle();
    }
  }

  /**
   * Выгружает компонент Markdown-рендера ответа и отменяет
   * незавершённый асинхронный рендер.
   */
  private unloadAnswerRender(): void {
    this.answerRenderToken++;
    this.answerRenderComponent?.unload();
    this.answerRenderComponent = null;
  }

  /**
   * Устанавливает состояние кнопки-глаза: только иконка eye/eye-off.
   */
  private setToggleAnswerButton(answerShown: boolean): void {
    this.toggleAnswerBtn.empty();
    setIcon(this.toggleAnswerBtn, answerShown ? 'eye-off' : 'eye');
    this.toggleAnswerBtn.setAttribute(
      'aria-label',
      answerShown ? t('learning.hideAnswer') : t('learning.showAnswer')
    );
  }

  /**
   * Устанавливает иконку кнопки полноэкранного режима:
   * maximize — развернуть, minimize — свернуть.
   */
  private setFullscreenButton(isFullscreen: boolean): void {
    this.fullscreenBtn.empty();
    setIcon(this.fullscreenBtn, isFullscreen ? 'minimize' : 'maximize');
  }

  /**
   * Переключает полноэкранный режим ответа:
   * - по умолчанию — ширину ответа (обычная 800px ↔ 100% ширины окна);
   * - при включённой настройке answerFullscreenApi — Fullscreen API
   *   (разворачивается контейнер view на весь экран).
   */
  private async toggleFullscreen(): Promise<void> {
    const useFullscreenApi = this.getUiSettings().answerFullscreenApi ?? false;

    if (useFullscreenApi) {
      try {
        const container = this.containerEl.children[1] as HTMLElement;
        if (document.fullscreenElement) {
          await document.exitFullscreen();
          this.setFullscreenButton(false);
        } else {
          await container.requestFullscreen();
          this.setFullscreenButton(true);
        }
      } catch (error) {
        console.error('Ошибка переключения полноэкранного режима:', error);
        new Notice(t('learning.notice.fullscreenError', { error: (error as Error).message }));
      }
      return;
    }

    // Режим ширины: обычная (800px) ↔ полная (100%)
    this.answerFullWidth = !this.answerFullWidth;
    this.answerAreaEl.toggleClass('qa-learning-fullwidth', this.answerFullWidth);
    this.setFullscreenButton(this.answerFullWidth);
  }

  /**
   * Проверяет нажатие горячей клавиши показа/скрытия ответа
   * (настраивается в настройках, по умолчанию стрелка вверх).
   */
  private handleHotkey(e: KeyboardEvent): void {
    if (!this.currentCard || !this.isViewActive()) return;
    if (e.repeat) return;
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
      return;
    }

    const hotkey = this.getUiSettings().toggleAnswerHotkey ?? DEFAULT_UI_SETTINGS.toggleAnswerHotkey!;
    if (
      e.code === hotkey.key &&
      e.altKey === hotkey.alt &&
      e.ctrlKey === hotkey.ctrl &&
      e.shiftKey === hotkey.shift &&
      e.metaKey === hotkey.meta
    ) {
      e.preventDefault();
      void this.toggleAnswer();
    }
  }

  /**
   * Обрабатывает клавиши оценки карточки по выбранному пресету:
   * 'arrows' — ←/↓/→, 'asd' — A/S/D, 'custom' — клавиши из настроек,
   * 'disabled' — оценка с клавиатуры выключена.
   */
  private handleRatingKey(e: KeyboardEvent): void {
    if (!this.currentCard || !this.session || !this.isViewActive()) return;
    if (e.repeat || this.ratingInProgress) return;

    // Не перехватываем ввод в полях редактирования
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
      return;
    }

    const ui = this.getUiSettings();
    const preset = ui.ratingKeyPreset ?? 'arrows';
    if (preset === 'disabled') return;

    let quality: Quality | null = null;
    if (preset === 'arrows') {
      if (e.code === 'ArrowLeft') quality = 0;
      else if (e.code === 'ArrowDown') quality = 1;
      else if (e.code === 'ArrowRight') quality = 2;
    } else if (preset === 'asd') {
      if (e.code === 'KeyA') quality = 0;
      else if (e.code === 'KeyS') quality = 1;
      else if (e.code === 'KeyD') quality = 2;
    } else if (preset === 'custom') {
      const keys = ui.customRatingKeys;
      if (keys) {
        if (e.code === keys.hard) quality = 0;
        else if (e.code === keys.good) quality = 1;
        else if (e.code === keys.easy) quality = 2;
      }
    }

    if (quality !== null) {
      e.preventDefault();
      this.flashRatingButton(quality);
      void this.handleRating(quality);
    }
  }

  /**
   * Экран ожидания: сессия не начата.
   */
  private renderIdle(): void {
    this.unloadAnswerRender();
    this.currentCard = null;
    this.hudProgressEl.setText('0/0');
    this.setProgress(0);
    this.hudTimerEl.setText('⏱ 00:00');
    this.ratingBarEl.hide();
    this.toggleAnswerBtn.hide();

    this.questionAreaEl.empty();
    this.questionAreaEl.createEl('p', {
      text: t('learning.idle'),
      cls: 'qa-learning-idle-text'
    });
    const startBtn = this.questionAreaEl.createEl('button', {
      text: t('learning.start'),
      cls: 'mod-cta qa-learning-start-btn'
    });
    startBtn.onclick = () => this.openConfigModal();

    this.answerAreaEl.empty();
  }

  /**
   * Открывает модалку конфигурации сессии (выбор коллекции, фильтр, порядок).
   */
  private openConfigModal(): void {
    const dataManager = (this.plugin as any).dataManager as DataManager;
    const collections = dataManager.getAllCollections();
    if (collections.length === 0) {
      new Notice(t('learning.notice.noCollections'));
      return;
    }

    const modal = new LearningConfigModal(this.app, collections);
    modal.on_submit = async (config) => {
      await this.startSession(config);
    };
    modal.open();
  }

  /**
   * Запускает сессию обучения по конфигурации.
   * Вызывается извне (команда, CollectionView) или из экрана ожидания.
   */
  async startSession(config: LearningConfig): Promise<void> {
    try {
      const dataManager = (this.plugin as any).dataManager as DataManager;
      this.session = new LearningSession(dataManager, config);
      const cards = await this.session.initialize();

      if (cards.length === 0) {
        this.session = null;
        this.stopTimer();
        this.renderIdle();
        new Notice(t('learning.notice.noCards'));
        return;
      }

      this.startTimer();
      // Кнопки оценки видны и активны на протяжении всей сессии
      this.ratingBarEl.show();
      this.renderCard(cards[0]);
    } catch (error) {
      console.error('Ошибка запуска сессии:', error);
      new Notice(t('learning.notice.sessionError', { error: (error as Error).message }));
    }
  }

  /**
   * Отрисовывает текущую карточку: вопрос как заголовок, кнопка-глаз
   * в правом верхнем углу. Кнопки оценки не трогаем — они всегда видны.
   */
  private renderCard(card: Flashcard): void {
    this.unloadAnswerRender();
    this.currentCard = card;
    this.state = 'question';

    this.answerAreaEl.empty();

    this.questionAreaEl.empty();
    // Вопрос — как заголовок заметки: крупный, по центру, без оформления
    const questionEl = this.questionAreaEl.createDiv('qa-learning-question');
    questionEl.setText(card.question);

    this.setToggleAnswerButton(false);
    this.toggleAnswerBtn.show();

    this.updateProgress();

    // Новая карточка — сбрасываем прокрутку к началу
    this.answerAreaEl.scrollTop = 0;
  }

  /**
   * Переключает показ/скрытие ответа (кнопка-глаз в правом верхнем углу).
   * Только просмотр: на статистику и оценку не влияет.
   */
  private async toggleAnswer(): Promise<void> {
    if (!this.currentCard) return;

    if (this.state === 'question') {
      await this.showAnswer();
    } else {
      this.hideAnswer();
    }
  }

  /**
   * Показывает ответ: чистый рендер markdown из заметки-ответа на всю ширину
   * окна (поддерживает картинки, видео, аудио) без дополнительных обёрток.
   */
  private async showAnswer(): Promise<void> {
    if (!this.currentCard) return;

    this.unloadAnswerRender();
    const token = this.answerRenderToken;
    this.setToggleAnswerButton(true);
    this.answerAreaEl.empty();

    try {
      const file = this.app.vault.getFileByPath(this.currentCard.answerNotePath);
      if (!file) {
        throw new Error(t('learning.error.answerFileNotFound', { path: this.currentCard.answerNotePath }));
      }

      const content = await this.app.vault.read(file);
      if (token !== this.answerRenderToken) return;

      const component = new Component();
      component.load();
      this.answerRenderComponent = component;
      await MarkdownRenderer.render(
        this.app,
        content,
        this.answerAreaEl,
        this.currentCard.answerNotePath,
        component
      );
      if (token !== this.answerRenderToken) {
        component.unload();
        if (this.answerRenderComponent === component) {
          this.answerRenderComponent = null;
        }
        return;
      }
      this.state = 'answer';
    } catch (error) {
      if (token !== this.answerRenderToken) return;
      console.error('Ошибка загрузки ответа:', error);
      this.answerAreaEl.setText(t('learning.error.answerLoad', { error: (error as Error).message }));
      this.state = 'answer';
    }
  }

  /**
   * Скрывает ответ и возвращает карточку в состояние вопроса.
   */
  private hideAnswer(): void {
    if (!this.currentCard) return;
    this.state = 'question';
    this.renderCard(this.currentCard);
  }

  /**
   * Кнопки оценки: фиксированные внизу экрана, без общего фрейма,
   * только неоновое свечение самих кнопок. Создаются один раз в onOpen
   * и остаются активными в любой момент сессии.
   */
  private renderRatingButtons(): void {
    this.ratingBarEl.empty();

    const hardBtn = this.ratingBarEl.createEl('button', {
      text: t('learning.rating.hard'),
      cls: 'qa-neon-btn qa-neon-hard'
    });
    hardBtn.onclick = () => this.handleRating(0);

    const goodBtn = this.ratingBarEl.createEl('button', {
      text: t('learning.rating.good'),
      cls: 'qa-neon-btn qa-neon-good'
    });
    goodBtn.onclick = () => this.handleRating(1);

    const easyBtn = this.ratingBarEl.createEl('button', {
      text: t('learning.rating.easy'),
      cls: 'qa-neon-btn qa-neon-easy'
    });
    easyBtn.onclick = () => this.handleRating(2);

    this.ratingButtons = { 0: hardBtn, 1: goodBtn, 2: easyBtn };
  }

  /**
   * Визуальная обратная связь при оценке с клавиатуры:
   * соответствующая кнопка загорается на 180 мс (класс qa-neon-flash).
   */
  private flashRatingButton(quality: Quality): void {
    const btn = this.ratingButtons[quality];
    if (!btn) return;
    btn.addClass('qa-neon-flash');
    window.setTimeout(() => btn.removeClass('qa-neon-flash'), 180);
  }

  /**
   * Обрабатывает оценку: применяет SM-2, сохраняет статистику,
   * переходит к следующей карточке или завершает сессию.
   */
  private async handleRating(quality: Quality): Promise<void> {
    if (!this.currentCard || !this.session || this.ratingInProgress) return;

    this.ratingInProgress = true;
    try {
      const card = this.currentCard;
      const wasLearned =
        card.stats.status === 'learned' || card.stats.repetitions >= 5;

      // Применяем алгоритм SM-2
      const updatedStats = SpacedRepetition.calculate(card.stats, quality);
      card.stats = updatedStats;
      const newlyLearned = !wasLearned && updatedStats.status === 'learned';

      // Сохраняем результат в сессии
      this.session.recordResult(card.id, quality, newlyLearned);
      this.session.moveToNext();

      // Сохраняем обновлённую статистику в DataManager
      try {
        const dataManager = (this.plugin as any).dataManager as DataManager;
        await dataManager.updateCardStats(card.id, updatedStats);
      } catch (error) {
        console.error('Ошибка сохранения статистики:', error);
      }

      // Переход к следующей карточке
      const nextCard = this.session.nextCard();
      if (nextCard) {
        this.renderCard(nextCard);
      } else {
        // Сессия завершена
        await this.session.complete();
        this.showSessionSummary();
      }
    } finally {
      this.ratingInProgress = false;
    }
  }

  /**
   * Итоги сессии: статистика + кнопки действий.
   */
  private showSessionSummary(): void {
    this.stopTimer();
    this.ratingBarEl.hide();
    this.toggleAnswerBtn.hide();
    // Сессия завершена — полоска заполняется полностью
    this.setProgress(100);

    this.questionAreaEl.empty();
    this.questionAreaEl.createEl('h2', { text: t('learning.summary.title') });

    this.answerAreaEl.empty();
    const summaryEl = this.answerAreaEl.createDiv('qa-session-summary');

    if (this.session) {
      const stats = this.session.getStats();
      const statsContainer = summaryEl.createDiv({ cls: 'qa-session-stats' });
      statsContainer.createEl('p', { text: t('learning.summary.total', { count: stats.totalCards }) });
      statsContainer.createEl('p', { text: t('learning.summary.studied', { count: stats.studiedCount }) });
      statsContainer.createEl('p', { text: t('learning.summary.hard', { count: stats.hardCount }) });
      statsContainer.createEl('p', { text: t('learning.summary.good', { count: stats.goodCount }) });
      statsContainer.createEl('p', { text: t('learning.summary.easy', { count: stats.easyCount }) });
      statsContainer.createEl('p', { text: t('learning.summary.time', { time: this.formatElapsed() }) });

      // ── Прогресс до полного изучения: сумма недостающих повторений ──
      // Карточка считается изученной при repetitions >= 5 (см. SpacedRepetition)
      const remainingReps = this.session.getCards().reduce((sum, card) => {
        const reps = card.stats.repetitions;
        return reps < 5 ? sum + (5 - reps) : sum;
      }, 0);
      summaryEl.createDiv({
        cls: 'qa-session-progress-msg',
        text: t('learning.summary.remaining', { count: remainingReps })
      });
    }

    const btnContainer = summaryEl.createDiv({ cls: 'qa-session-actions' });

    const newSessionBtn = btnContainer.createEl('button', {
      text: t('learning.summary.newSession'),
      cls: 'mod-cta'
    });
    newSessionBtn.onclick = () => {
      this.session = null;
      this.openConfigModal();
    };

    // ── Салют поверх итогов (не перекрывает текст: pointer-events: none) ──
    this.spawnFireworks(summaryEl);
  }

  /**
   * Запускает CSS-анимацию салюта: 2–5 взрывов в случайных точках вокруг
   * заголовка, из каждой точки разлетаются 16–30 звёздочек случайной формы
   * и цвета. Слой удаляется из DOM после завершения анимации всех взрывов.
   */
  private spawnFireworks(container: HTMLElement): void {
    const PALETTE = [
      '#ffd700', '#ff4d4d', '#4d96ff', '#44ff88', '#b44dff', '#ff6b9d',
      '#ff8800', '#ffffff', '#00d4ff', '#ff00ff'
    ];
    const fireworksEl = container.createDiv('qa-fireworks');

    const BURST_COUNT = 2 + Math.floor(Math.random() * 4); // 2–5 взрывов
    let maxEndTime = 0; // самое позднее окончание анимации (мс)

    for (let b = 0; b < BURST_COUNT; b++) {
      // Случайная точка взрыва вокруг заголовка (±150px от центра)
      const burstX = Math.round((Math.random() * 300) - 150);
      const burstY = Math.round((Math.random() * 300) - 150);
      const burstDelay = Math.random() * 0.8; // задержка взрыва 0–0.8s

      // Случайный набор из 2–3 цветов палитры для этого взрыва
      const burstColors = [...PALETTE].sort(() => Math.random() - 0.5)
        .slice(0, 2 + Math.floor(Math.random() * 2));

      const burstEl = fireworksEl.createDiv('qa-firework-burst');
      burstEl.style.setProperty('--bx', `${burstX}px`);
      burstEl.style.setProperty('--by', `${burstY}px`);

      const STAR_COUNT = 16 + Math.floor(Math.random() * 15); // 16–30 звёздочек
      for (let i = 0; i < STAR_COUNT; i++) {
        const star = burstEl.createDiv('qa-firework-star');
        // Разлёт из точки взрыва в случайную сторону
        const angle = Math.random() * Math.PI * 2;
        const distance = 60 + Math.random() * 140;
        star.style.setProperty('--fx', `${Math.round(Math.cos(angle) * distance)}px`);
        star.style.setProperty('--fy', `${Math.round(Math.sin(angle) * distance)}px`);
        star.style.setProperty('--star-color', burstColors[i % burstColors.length]);
        // Случайная форма: круглая или звёздчатая (clip-path)
        star.classList.add(Math.random() < 0.5 ? 'qa-firework-star--circle' : 'qa-firework-star--spark');
        // Общая задержка = задержка взрыва + разброс внутри взрыва
        const delay = burstDelay + Math.random() * 0.2;
        const duration = 1.6 + Math.random() * 1.2; // 1.6–2.8s разлёта
        star.style.animationDelay = `${delay.toFixed(2)}s`;
        star.style.animationDuration = `${duration.toFixed(2)}s`;
        maxEndTime = Math.max(maxEndTime, (delay + duration) * 1000);
      }
    }

    // Удаляем слой после завершения анимации всех взрывов (+ запас 200мс)
    window.setTimeout(() => fireworksEl.remove(), maxEndTime + 200);
  }

  /**
   * Обновляет прогресс в HUD: "3/10" + неоновая полоска.
   */
  private updateProgress(): void {
    if (!this.session) return;

    const progress = this.session.getProgress();
    // getProgress возвращает 1-based индекс текущей карточки;
    // изучено карточек на одну меньше, пока текущая не оценена
    const done = Math.min(progress.current - 1, progress.total);
    const percent = progress.total > 0 ? Math.round((done / progress.total) * 100) : 0;
    this.hudProgressEl.setText(`${done}/${progress.total}`);
    this.setProgress(percent);
  }

  /**
   * Устанавливает заполнение неоновой полоски прогресса и проценты (0–100%).
   */
  private setProgress(percent: number): void {
    this.hudProgressBarFillEl.style.width = `${percent}%`;
    this.hudProgressPercentEl.setText(`${percent}%`);
  }

  /**
   * Запускает таймер сессии (обновление раз в секунду).
   */
  private startTimer(): void {
    this.stopTimer();
    this.sessionStartTime = Date.now();
    this.hudTimerEl.setText('⏱ 00:00');
    this.timerInterval = window.setInterval(() => {
      this.hudTimerEl.setText(`⏱ ${this.formatElapsed()}`);
    }, 1000);
  }

  /**
   * Останавливает таймер сессии.
   */
  private stopTimer(): void {
    if (this.timerInterval !== null) {
      window.clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  /**
   * Форматирует прошедшее время сессии как ММ:СС.
   */
  private formatElapsed(): string {
    const sec = Math.floor((Date.now() - this.sessionStartTime) / 1000);
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  /**
   * Выход из режима обучения: закрывает все вкладки LearningView.
   */
  private exitLearning(): void {
    this.stopTimer();
    this.app.workspace.detachLeavesOfType(LEARNING_VIEW);
  }
}
