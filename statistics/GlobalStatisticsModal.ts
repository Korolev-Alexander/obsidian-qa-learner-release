import { Modal, Notice, setIcon } from 'obsidian';
import type QAndALearnerPlugin from '../main';
import type { Collection, SessionRecord, DayData, MonthData } from '../types';
import { t, plural, getLocale } from '../i18n';
import { renderStatusDistribution, STATUS_COLORS, getStatusLabels } from './Charts';
import type { ChartGlowOptions } from './Charts';
import {
    CHARTS_REDRAW,
    DAILY_GOAL_CHANGED,
    LANGUAGE_CHANGED,
    onAppEvent
} from '../events';
import { addLocalDays, formatLocalDate, parseLocalDate, daysBetweenLocalDates } from '../utils';

/**
 * Область статистики: все коллекции или только активная
 */
type StatsScope = 'all' | 'current';

/**
 * Модальное окно глобальной статистики в стиле Reword (дашборд-меню).
 * Поддерживает переключение области статистики (все коллекции / текущая)
 * и очистку статистики в выбранной области.
 */
export class GlobalStatisticsModal extends Modal {
    private plugin: QAndALearnerPlugin;
    private currentChartDays: number = 7;
    /** Текущая область статистики (по умолчанию — все коллекции) */
    private statsScope: StatsScope = 'all';
    /** Таймер отложенной перерисовки при изменении настроек свечения */
    private redrawTimeout: number | null = null;
    private eventCleanups: Array<() => void> = [];

    constructor(app: any, plugin: QAndALearnerPlugin) {
        super(app);
        this.plugin = plugin;
    }

    onOpen() {
        // Подписка на изменение настроек: перерисовка диаграмм (свечение),
        // цели и языка. События идут и через workspace, чтобы доходить
        // из отдельного окна настроек Obsidian.
        this.eventCleanups.push(
            onAppEvent(this.app, CHARTS_REDRAW, this.handleChartsRedraw),
            onAppEvent(this.app, DAILY_GOAL_CHANGED, this.handleDailyGoalChanged),
            onAppEvent(this.app, LANGUAGE_CHANGED, () => this.render())
        );
        this.render();
    }

    onClose() {
        this.eventCleanups.forEach(cleanup => cleanup());
        this.eventCleanups = [];
        if (this.redrawTimeout !== null) {
            window.clearTimeout(this.redrawTimeout);
            this.redrawTimeout = null;
        }
        const { contentEl } = this;
        contentEl.empty();
    }

    /**
     * Отложенная перерисовка модалки при изменении настроек свечения.
     * Дебаунс нужен, чтобы слайдер не перезапускал анимацию графиков
     * на каждый тик перетаскивания.
     */
    private handleChartsRedraw = () => {
        if (this.redrawTimeout !== null) {
            window.clearTimeout(this.redrawTimeout);
        }
        this.redrawTimeout = window.setTimeout(() => {
            this.redrawTimeout = null;
            this.render();
        }, 200);
    };

    /**
     * Мгновенная перерисовка при изменении дневной цели в настройках:
     * карточка «Цель на сегодня» всегда должна показывать актуальное
     * значение из plugin.settings.dailyGoal
     */
    private handleDailyGoalChanged = () => {
        this.render();
    };

    /**
     * Возвращает актуальную дневную цель напрямую из настроек плагина.
     * Читается при каждом рендере, поэтому модалка всегда показывает
     * текущее значение (в т.ч. изменённое в настройках при открытой модалке).
     */
    private getDailyGoal(): number {
        const goal = this.plugin.settings.dailyGoal;
        return (typeof goal === 'number' && goal > 0) ? goal : 10;
    }

    /**
     * Возвращает цвет неона карточки цели из настроек.
     * Пустая строка означает «не задан» — CSS использует fallback
     * var(--interactive-accent).
     */
    private getGoalNeonColor(): string {
        return this.plugin.settings.learningUi?.goalNeonColor ?? '';
    }

    /**
     * Возвращает цвет неона переключателя области статистики из настроек.
     * Пустая строка означает «не задан» — CSS использует fallback
     * var(--interactive-accent).
     */
    private getScopeToggleNeonColor(): string {
        return this.plugin.settings.learningUi?.scopeToggleNeonColor ?? '';
    }

    /**
     * Возвращает настройки неонового свечения диаграмм из LearningUiSettings
     */
    private getChartGlow(): ChartGlowOptions {
        const ui = this.plugin.settings.learningUi;
        return {
            intensity: ui?.chartGlowIntensity ?? 50,
            radius: ui?.chartGlowRadius ?? 10
        };
    }

    /**
     * Полностью перерисовывает содержимое модалки.
     * Вызывается при открытии и при переключении области статистики,
     * чтобы все графики и цифры обновились согласованно.
     */
    private render() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.addClass('qa-stats-modal');

        // Заголовок
        contentEl.createEl('h2', { text: t('stats.title') });

        // 0. Переключатель области статистики
        this.renderScopeToggle(contentEl);

        // 1. Верхняя панель: Серии и Цель
        this.renderTopPanel(contentEl);

        // 2. График активности с табами
        this.renderChartSection(contentEl);

        // 3. Детальная статистика
        this.renderDetailedStats(contentEl);

        // 4. Список коллекций (компактный)
        this.renderCollectionsList(contentEl);

        // 5. Кнопки очистки статистики и экспорта
        this.renderActionButtons(contentEl);
    }

    /**
     * Возвращает ID коллекции для текущей области статистики
     * (null — все коллекции)
     */
    private getScopeCollectionId(): string | null {
        if (this.statsScope !== 'current') return null;
        return this.plugin.dataManager.getActiveCollection()?.id ?? null;
    }

    /**
     * Рендерит переключатель области статистики:
     * «Текущая коллекция» / «Все коллекции».
     * Цвет неона активной кнопки берётся из настроек и передаётся
     * в CSS через переменную (fallback — var(--interactive-accent)).
     */
    private renderScopeToggle(container: HTMLElement) {
        const activeCollection = this.plugin.dataManager.getActiveCollection();
        const scopeLabel = activeCollection ? activeCollection.name : null;

        const toggle = container.createDiv({ cls: 'qa-scope-toggle' });

        const neonColor = this.getScopeToggleNeonColor();
        if (neonColor) {
            toggle.style.setProperty('--qa-scope-neon-color', neonColor);
        } else {
            toggle.style.removeProperty('--qa-scope-neon-color');
        }

        const options: Array<{ id: StatsScope; label: string; disabled: boolean }> = [
            { id: 'current', label: t('stats.scope.current'), disabled: !activeCollection },
            { id: 'all', label: t('stats.scope.all'), disabled: false }
        ];

        options.forEach(opt => {
            const btn = toggle.createEl('button', {
                text: opt.label,
                cls: this.statsScope === opt.id ? 'active' : ''
            });
            if (opt.disabled) {
                btn.disabled = true;
                btn.title = t('stats.scope.noActive');
            }
            btn.onclick = () => {
                if (this.statsScope === opt.id) return;
                this.statsScope = opt.id;
                this.render();
            };
        });

        // Подпись с именем активной коллекции (неоновый акцент)
        if (this.statsScope === 'current' && scopeLabel) {
            const caption = container.createDiv({ cls: 'qa-scope-caption' });
            caption.setText(t('stats.scope.caption', { name: scopeLabel }));
            if (neonColor) {
                caption.style.setProperty('--qa-scope-neon-color', neonColor);
            }
        }
    }

    /**
     * Рендерит кнопки очистки статистики и экспорта.
     * Текст кнопки очистки зависит от выбранной области.
     */
    private renderActionButtons(container: HTMLElement) {
        const isAll = this.statsScope === 'all';

        const clearBtn = container.createEl('button', {
            text: isAll ? t('stats.clear') : t('stats.clearCurrent'),
            cls: 'qa-clear-stats-btn'
        });
        clearBtn.onclick = () => this.openClearConfirm();

        const exportBtn = container.createEl('button', {
            text: t('stats.export'),
            cls: 'mod-cta qa-export-btn'
        });
        exportBtn.addEventListener('click', async () => {
            const stats = this.plugin.dataManager.getGlobalStats(this.getScopeCollectionId());
            const collections = this.getScopedCollections();
            const report = this.generateMarkdownReport(stats, collections, isAll);
            try {
                await navigator.clipboard.writeText(report);
                new Notice(t('stats.notice.copied'));
            } catch (err) {
                console.error('Ошибка копирования:', err);
                new Notice(t('stats.notice.copyError'));
            }
        });
    }

    /**
     * Возвращает коллекции в текущей области статистики
     */
    private getScopedCollections(): Collection[] {
        const collectionId = this.getScopeCollectionId();
        const all = this.plugin.dataManager.getAllCollections();
        if (!collectionId) return all;
        return all.filter(c => c.id === collectionId);
    }

    /**
     * Открывает модальное окно подтверждения очистки статистики
     * с текстом, зависящим от выбранной области
     */
    private openClearConfirm() {
        const isAll = this.statsScope === 'all';
        const activeCollection = this.plugin.dataManager.getActiveCollection();

        const message = isAll
            ? t('stats.clearConfirm.all')
            : activeCollection
                ? t('stats.clearConfirm.current', { name: activeCollection.name })
                : t('stats.clearConfirm.noActive');

        if (!isAll && !activeCollection) {
            new Notice(t('stats.notice.selectActive'));
            return;
        }

        new ClearStatsConfirmModal(this.app, message, async () => {
            await this.plugin.dataManager.clearStatistics(this.getScopeCollectionId());
            new Notice(isAll ? t('stats.notice.cleared') : t('stats.notice.clearedCurrent'));
            this.render();
        }).open();
    }

    /**
     * Рендерит верхнюю панель с серией и целью на день
     */
    private renderTopPanel(container: HTMLElement) {
        const streakData = this.calculateStreak();

        const row = container.createDiv({ cls: 'qa-stats-row' });
        
        // Карточка серии
        const streakCard = row.createDiv({ cls: 'qa-streak-card' });
        streakCard.createDiv({
            cls: 'qa-streak-label',
            text: streakData.days > 0 ? t('stats.streak.labelAlready') : t('stats.streak.label')
        });
        streakCard.createDiv({
            cls: 'qa-streak-value',
            text: `${streakData.days} ${plural('stats.day', streakData.days)}`
        });
        streakCard.createDiv({
            cls: 'qa-streak-record',
            text: t('stats.streak.record', { count: streakData.record })
        });

        // Карточка цели (с кнопкой редактирования)
        const goalCard = row.createDiv({ cls: 'qa-goal-card' });
        this.renderGoalCard(goalCard, streakData);
    }

    /**
     * Рендерит карточку цели на сегодня с кнопкой редактирования.
     * Отдельный метод нужен, чтобы после сохранения новой цели
     * перерисовать только карточку, а не всю модалку.
     */
    private renderGoalCard(goalCard: HTMLElement, streakData: { goal: number; done: number; percent: number }) {
        goalCard.empty();

        // Цвет неона из настроек передаётся в CSS через переменную:
        // если не задан, стили используют fallback var(--interactive-accent)
        const neonColor = this.getGoalNeonColor();
        if (neonColor) {
            goalCard.style.setProperty('--qa-goal-neon-color', neonColor);
        } else {
            goalCard.style.removeProperty('--qa-goal-neon-color');
        }

        goalCard.createDiv({ cls: 'qa-goal-label', text: t('stats.goal.label') });
        const circleContainer = goalCard.createDiv({ cls: 'qa-goal-circle-container' });
        const svg = circleContainer.createSvg('svg', {
            attr: { width: '60', height: '60', viewBox: '0 0 36 36' }
        });
        const arc = 'M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831';
        svg.createSvg('path', { cls: 'bg', attr: { d: arc } });
        svg.createSvg('path', {
            cls: 'fill',
            attr: { d: arc, 'stroke-dasharray': `${streakData.percent}, 100` }
        });
        circleContainer.createDiv({
            cls: 'qa-goal-text',
            text: `${streakData.done}/${streakData.goal}`
        });

        // Кнопка редактирования цели (иконка карандаша)
        const editBtn = goalCard.createEl('button', { cls: 'qa-goal-edit-btn' });
        editBtn.setAttribute('aria-label', t('stats.goal.edit'));
        setIcon(editBtn, 'pencil');
        editBtn.onclick = () => this.openGoalEditor(goalCard);
    }

    /**
     * Открывает встроенный редактор цели: заменяет круговой индикатор
     * на числовой input. Сохранение — по кнопке или Enter.
     */
    private openGoalEditor(goalCard: HTMLElement) {
        const currentGoal = this.plugin.settings.dailyGoal || 10;

        goalCard.empty();
        goalCard.createDiv({ cls: 'qa-goal-label', text: t('stats.goal.label') });

        const editor = goalCard.createDiv({ cls: 'qa-goal-editor' });
        const input = editor.createEl('input', {
            type: 'number',
            cls: 'qa-goal-input'
        });
        input.value = String(currentGoal);
        input.min = '1';
        input.max = '999';

        const saveBtn = editor.createEl('button', {
            text: t('stats.goal.save'),
            cls: 'qa-goal-save-btn'
        });

        const commit = async () => {
            const num = parseInt(input.value, 10);
            if (isNaN(num) || num < 1 || num > 999) {
                new Notice(t('stats.notice.goalRange'));
                return;
            }
            if (num === currentGoal) {
                // Значение не изменилось — возвращаем обычное отображение,
                // не добавляя вторую панель в конец модалки.
                this.render();
                return;
            }

            // DataManager и настройки используют общий объект настроек.
            await this.plugin.dataManager.setDailyGoal(num);

            new Notice(t('stats.notice.goalSet', { count: num }));
            // Перерисовываем всю модалку: обновятся цель, проценты и график
            this.render();
        };

        saveBtn.onclick = () => void commit();
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                void commit();
            }
        });

        // Фокус и выделение значения сразу после открытия редактора
        input.focus();
        input.select();
    }

    /**
     * Рендерит секцию с графиком и табами
     */
    private renderChartSection(container: HTMLElement) {
        // Табы
        const tabsContainer = container.createDiv({ cls: 'qa-graph-tabs' });
        const tabs = [
            { label: t('stats.tab.7'), days: 7 },
            { label: t('stats.tab.30'), days: 30 },
            { label: t('stats.tab.all'), days: 365 }
        ];

        tabs.forEach(tab => {
            const btn = tabsContainer.createEl('button', {
                text: tab.label,
                cls: this.currentChartDays === tab.days ? 'active' : ''
            });
            btn.setAttribute('data-days', tab.days.toString());
            btn.onclick = () => {
                this.currentChartDays = tab.days;
                this.updateChart();
            };
        });

        // Заголовок периода
        const periodTitle = container.createDiv({ cls: 'qa-period-title' });
        periodTitle.id = 'qa-period-title';
        periodTitle.textContent = this.getPeriodTitle(this.currentChartDays);

        // Контейнер графика
        const chartContainer = container.createDiv({ cls: 'qa-graph-container' });
        chartContainer.id = 'qa-chart-container';
        this.renderChart(chartContainer, this.currentChartDays);

        // Пояснение к графику
        const chartNote = container.createDiv('qa-chart-note');
        chartNote.setText(t('stats.chartNote'));
        chartNote.style.cssText = 'font-size: 11px; color: var(--text-muted); margin-top: 4px; text-align: center;';
    }

    /**
     * Рендерит детальную статистику в стиле Reword
     */
    private renderDetailedStats(container: HTMLElement) {
        const collectionId = this.getScopeCollectionId();
        // Единый источник данных о статусах: и детальный список, и круговая
        // диаграмма, и легенда используют один и тот же объект distribution,
        // поэтому цифры всегда совпадают
        const distribution = this.plugin.dataManager.getStatusDistribution(collectionId);
        const distributionTotal = distribution.new + distribution.learning + distribution.review + distribution.learned;
        
        container.createEl('h3', { text: t('stats.detailed') });
        
        // Пояснение к детальной статистике
        const statsNote = container.createDiv('qa-stats-note');
        statsNote.setText(t('stats.detailedNote'));
        statsNote.style.cssText = 'font-size: 11px; color: var(--text-muted); margin-bottom: 12px;';
        
        const listContainer = container.createDiv({ cls: 'qa-detail-list' });
        
        // Итоговый список детальной статистики — только статусы из
        // getStatusDistribution(): единый источник с круговой диаграммой
        // и легендой, поэтому цифры всегда совпадают
        const statsItems = [
            { label: t('stats.item.total'), value: distributionTotal },
            { label: t('stats.item.new'), value: distribution.new },
            { label: t('stats.item.learning'), value: distribution.learning },
            { label: t('stats.item.review'), value: distribution.review },
            { label: t('stats.item.learned'), value: distribution.learned }
        ];

        statsItems.forEach(item => {
            const row = listContainer.createDiv({ cls: 'qa-stat-row' });
            row.createSpan({ cls: 'qa-stat-value', text: String(item.value) });
            row.createSpan({ cls: 'qa-stat-label', text: item.label });
        });

        // График распределения статусов (данные — тот же объект distribution,
        // что и в детальном списке выше: источники унифицированы)
        container.createEl('h4', { text: t('stats.distribution') });
        const statusCanvas = container.createEl('canvas', { cls: 'qa-stats-chart' });
        statusCanvas.width = 300;
        statusCanvas.height = 200;
        renderStatusDistribution(statusCanvas, distribution, this.getChartGlow());
        this.fadeInChart(statusCanvas);

        // Легенда с цветами статусов под диаграммой
        const legend = container.createDiv({ cls: 'qa-status-legend' });
        const statusLabels = getStatusLabels();
        const legendItems: Array<{ key: keyof typeof STATUS_COLORS; count: number }> = [
            { key: 'new', count: distribution.new },
            { key: 'learning', count: distribution.learning },
            { key: 'review', count: distribution.review },
            { key: 'learned', count: distribution.learned }
        ];
        legendItems.forEach(item => {
            const entry = legend.createDiv({ cls: 'qa-status-legend-item' });
            const colorDot = entry.createDiv({ cls: 'qa-status-legend-color' });
            colorDot.style.backgroundColor = STATUS_COLORS[item.key];
            entry.createSpan({ text: `${statusLabels[item.key]}: ${item.count}` });
        });
    }

    /**
     * Плавно проявляет canvas-график: класс добавляется в следующем кадре,
     * чтобы сработал CSS-transition по opacity
     */
    private fadeInChart(canvas: HTMLCanvasElement) {
        requestAnimationFrame(() => canvas.addClass('qa-chart-visible'));
    }

    /**
     * Рендерит компактный список коллекций
     */
    private renderCollectionsList(container: HTMLElement) {
        const collections = this.getScopedCollections();
        if (collections.length === 0) return;

        container.createEl('h3', { text: t('stats.collections') });
        
        const list = container.createDiv({ cls: 'qa-collection-list-compact' });
        
        collections.forEach(col => {
            const due = col.cards.filter(c => c.stats.dueDate <= Date.now()).length;
            const isActive = col.id === this.plugin.dataManager.getActiveCollection()?.id;
            const item = list.createDiv({
                cls: isActive ? 'qa-collection-item active' : 'qa-collection-item'
            });
            item.createDiv({ cls: 'qa-collection-name', text: col.name });
            const statsEl = item.createDiv({ cls: 'qa-collection-stats' });
            statsEl.createSpan({
                cls: 'qa-collection-total',
                text: String(col.cards.length)
            });
            statsEl.createSpan({
                cls: 'qa-collection-due',
                text: String(due)
            });
        });
    }

    /**
     * Расчет серии (streak) и цели на день для текущей области статистики
     */
    private calculateStreak() {
        const history = this.plugin.dataManager.getSessionHistory(this.getScopeCollectionId());
        const today = formatLocalDate();
        const dates = Array.from(new Set(history.map(h => h.date))).sort();
        const dateSet = new Set(dates);

        let recordStreak = 0;
        let tempStreak = 0;
        for (let i = 0; i < dates.length; i++) {
            if (i === 0 || daysBetweenLocalDates(dates[i - 1], dates[i]) === 1) {
                tempStreak++;
            } else {
                tempStreak = 1;
            }
            recordStreak = Math.max(recordStreak, tempStreak);
        }

        // Серия не обрывается, пока сегодняшний день ещё не закончился:
        // если сегодня активности не было, но вчера была, серия продолжается.
        let currentStreak = 0;
        let cursor = dateSet.has(today)
            ? today
            : addLocalDays(today, -1);
        while (dateSet.has(cursor)) {
            currentStreak++;
            cursor = addLocalDays(cursor, -1);
        }

        // Прогресс цели: «выучено сегодня» — из DataManager (история сессий),
        // а цель — всегда напрямую из plugin.settings.dailyGoal, чтобы
        // отображение мгновенно отражало изменение в настройках
        // (копия dailyGoal внутри DataManager может отставать)
        const done = this.plugin.dataManager.getTodayProgress(this.getScopeCollectionId()).done;
        const goal = this.getDailyGoal();
        const percent = Math.min(100, Math.round((done / goal) * 100));

        return {
            days: currentStreak,
            record: recordStreak,
            goal,
            done,
            percent
        };
    }

    /**
     * Проверяет, являются ли даты последовательными днями
     */
    private isConsecutiveDay(date1: string, date2: string): boolean {
        return daysBetweenLocalDates(date1, date2) === 1;
    }

    /**
     * Форматирует метку даты в зависимости от периода
     */
    private formatDateLabel(dateStr: string, period: '7d' | '30d' | 'all'): string {
        const date = parseLocalDate(dateStr) ?? new Date(dateStr);
        
        if (period === '7d') {
            // Просто число дня
            return date.getDate().toString();
        }
        
        if (period === '30d') {
            // ДД.ММ
            return `${date.getDate().toString().padStart(2, '0')}.${(date.getMonth() + 1).toString().padStart(2, '0')}`;
        }
        
        // Для "Всё время" — показываем только по одному столбику на месяц
        // Этот метод используется для MonthData.label
        return date.toLocaleDateString(getLocale(), { month: 'short' });
    }

    /**
     * Форматирует число для отображения (сокращение K для чисел >= 1000)
     */
    private formatNumber(value: number): string {
        if (value < 1000) {
            return value.toString();
        }
        // Округляем до одного знака после запятой
        const formatted = (value / 1000).toFixed(1);
        // Убираем лишний .0
        return formatted.replace(/\.0$/, '') + 'K';
    }

    /**
     * Возвращает заголовок периода для графика
     */
    private getPeriodTitle(days: number): string {
        const today = new Date();
        const locale = getLocale();
        if (days === 7) {
            // Текущий месяц и год
            return today.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
        } else if (days === 30) {
            // Проверяем, захватывает ли период два месяца
            const startDate = new Date(today);
            startDate.setDate(startDate.getDate() - 29); // 30 дней включая сегодня
            const startMonth = startDate.getMonth();
            const endMonth = today.getMonth();
            const startYear = startDate.getFullYear();
            const endYear = today.getFullYear();
            
            if (startMonth === endMonth && startYear === endYear) {
                // В пределах одного месяца
                return today.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
            } else {
                // Два разных месяца
                const startMonthName = startDate.toLocaleDateString(locale, { month: 'long' });
                const endMonthName = today.toLocaleDateString(locale, { month: 'long' });
                if (startYear === endYear) {
                    return `${startMonthName} – ${endMonthName} ${endYear}`;
                } else {
                    return `${startMonthName} ${startYear} – ${endMonthName} ${endYear}`;
                }
            }
        } else if (days === 365) {
            // Всё время: нужно определить диапазон из данных
            const history = this.plugin.dataManager.getSessionHistory(this.getScopeCollectionId());
            if (history.length === 0) {
                return t('stats.period.allTime');
            }
            const dates = history
                .map(h => parseLocalDate(h.date))
                .filter((d): d is Date => !!d);
            if (dates.length === 0) return t('stats.period.allTime');
            const minDate = new Date(Math.min(...dates.map(d => d.getTime())));
            const maxDate = new Date(Math.max(...dates.map(d => d.getTime())));
            const minMonth = minDate.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
            const maxMonth = maxDate.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
            return t('stats.period.fromTo', { from: minMonth, to: maxMonth });
        }
        return '';
    }

    /**
     * Получает данные за период для графика
     */
    private getChartData(days: number): DayData[] | MonthData[] {
        const collectionId = this.getScopeCollectionId();
        const history = this.plugin.dataManager.getSessionHistory(collectionId);
        const newCardsByDay = this.getNewCardsByDay();
        
        if (days === 365) { // "Всё время"
            const monthData = this.aggregateByMonth(history);
            // TODO: добавить новые карточки по месяцам (можно расширить aggregateByMonth)
            return monthData;
        }
        
        // Для 7 и 30 дней создаем DayData
        const today = new Date();
        const result: DayData[] = [];
        
        for (let i = days - 1; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = formatLocalDate(date);
            
            // Находим сессии за эту дату
            const session = history.find(h => h.date === dateStr);
            
            result.push({
                date: dateStr,
                newCards: newCardsByDay.get(dateStr) || 0,
                reviewed: session?.cardsReviewed || 0,
                learned: session?.cardsLearned || 0
            });
        }
        
        return result;
    }

    /**
     * Рендерит график активности (стековая диаграмма)
     */
    private renderChart(container: HTMLElement, days: number) {
        container.empty();
        
        // Определяем период для форматирования дат
        const period: '7d' | '30d' | 'all' = days === 7 ? '7d' : days === 30 ? '30d' : 'all';
        
        // Получаем данные
        const data = this.getChartData(days);
        
        if (data.length === 0) {
            container.createEl('p', {
                text: t('stats.noActivity'),
                cls: 'qa-empty-message'
            });
            return;
        }

        // Создаем контейнер с горизонтальным скроллом
        const graphContainer = container.createDiv({ cls: 'qa-graph-container' });
        
        // Создаем внутренний контейнер для столбиков
        const graphInner = graphContainer.createDiv({ cls: 'qa-graph-inner' });
        
        // Находим максимальное общее значение для масштабирования
        let maxTotal = 1;
        data.forEach(item => {
            const total = ('newCards' in item ? item.newCards : 0) +
                         ('reviewed' in item ? item.reviewed : 0) +
                         ('learned' in item ? item.learned : 0);
            maxTotal = Math.max(maxTotal, total);
        });
        
        const maxHeight = 120; // Максимальная высота столбика в пикселях

        // ── Адаптивность (только бокс и цифры, ширина столбцов — как была) ──

        // 1. Отступ сверху под цифры: рассчитывается по максимуму цифр
        //    над одним столбцом. Цифра якорится нижним краем (translate -100%),
        //    поэтому резерв = шаг_стопки * (N-1) + зазор 12px + высота строки;
        //    минимум 40px, чтобы бокс не «схлопывался»
        const maxLabelsCount = data.reduce((max, item) => {
            const count = [
                ('newCards' in item ? item.newCards : 0),
                ('reviewed' in item ? item.reviewed : 0),
                ('learned' in item ? item.learned : 0)
            ].filter(v => v > 0).length;
            return Math.max(max, count);
        }, 0);
        const topGap = 12; // зазор между верхом столбца и низом цифры
        const topPadding = Math.max(40, (maxLabelsCount - 1) * 14 + topGap + 24);

        // 2. Адаптивный шрифт цифр: 12px на широких контейнерах, 10px на узких
        const availableWidth = container.clientWidth || 600;
        const labelFontSize = availableWidth >= 500 ? 12 : 10;

        // Режим «Всё время»: данные агрегированы по месяцам, столбцов мало —
        // ограничиваем ширину, чтобы график не превращался в «толстые башни»
        const isAllTime = days === 365;
        const maxBarWidth = isAllTime ? 48 : Infinity;

        // Применяем отступ сверху к контейнеру графика (место под цифры над столбцами)
        graphContainer.style.paddingTop = `${topPadding}px`;

        // Сетка убрана по требованию

        // Создаем столбцы
        data.forEach(item => {
            const isMonthData = 'label' in item;
            const dateStr = isMonthData ? (item as MonthData).label : (item as DayData).date;
            const newCards = isMonthData ? (item as MonthData).newCards : (item as DayData).newCards;
            const reviewed = isMonthData ? (item as MonthData).reviewed : (item as DayData).reviewed;
            const learned = isMonthData ? (item as MonthData).learned : (item as DayData).learned;
            
            const total = newCards + reviewed + learned;

            const barWrapper = graphInner.createDiv({ cls: 'qa-bar-wrapper' });
            if (isAllTime) {
                // Компактные столбцы в режиме «Всё время» (агрегация по месяцам)
                barWrapper.style.maxWidth = `${maxBarWidth}px`;
            }
            
            // Массив сегментов снизу вверх (learned, reviewed, new)
            const segments = [
                { value: learned, cls: 'qa-bar-segment qa-bar-learned', type: 'learned' },
                { value: reviewed, cls: 'qa-bar-segment qa-bar-reviewed', type: 'reviewed' },
                { value: newCards, cls: 'qa-bar-segment qa-bar-new', type: 'new' }
            ];
            
            // Высота столбика в пикселях (суммарная)
            const totalHeight = (total / maxTotal) * maxHeight;

            // Стек сегментов фиксированной высоты (= maxHeight): координаты
            // цифр отсчитываются от него, поэтому не зависят от высоты
            // подписи даты под столбцом
            const barStack = barWrapper.createDiv({ cls: 'qa-bar-stack' });

            // Отрисовка сегментов (без внутренних цифр) + позиция центра
            // сегмента от низа стека — нужна для боковых цифр в режиме «Всё время»
            const segmentPositions: Array<{ seg: (typeof segments)[number]; bottomPx: number }> = [];
            let bottomAccum = 0;
            segments.forEach(seg => {
                if (seg.value > 0) {
                    const h = Math.max(2, (seg.value / maxTotal) * maxHeight);
                    barStack.createDiv({
                        cls: seg.cls,
                        attr: { style: `height: ${h}px;` }
                    });
                    // Центр сегмента относительно низа стека
                    segmentPositions.push({ seg, bottomPx: bottomAccum + h / 2 });
                    bottomAccum += h;
                }
            });

            if (isAllTime) {
                // Режим «Всё время»: цифра каждого сегмента — СБОКУ от столбца,
                // по центру своего сегмента. Нулевые сегменты не подписываются.
                // top отсчитывается от верха стека: центр сегмента на высоте
                // (maxHeight - bottomPx) от верха; translateY(-50%) в CSS
                // поднимает цифру на пол-высоты — её центр совпадает с центром сегмента.
                segmentPositions.forEach(({ seg, bottomPx }) => {
                    const sideLabel = barStack.createDiv({ cls: 'qa-bar-side-label' });
                    sideLabel.textContent = this.formatNumber(seg.value);
                    sideLabel.style.top = `${maxHeight - bottomPx}px`;
                    sideLabel.style.fontSize = `${labelFontSize}px`;
                    sideLabel.style.left = '100%';
                    sideLabel.style.marginLeft = '6px';
                });
            } else {
                // Режимы 7 и 30 дней: цифры НАД столбцом. Якорь — НИЖНИЙ край
                // цифры (CSS: translate(-50%, -100%)), поэтому зазор между
                // верхом столбца и цифрой гарантированно равен topGap (12px),
                // а не «8px до верхнего края текста», при котором глиф
                // визуально прилипал к столбцу.
                // top = (высота стека − высота столбца) − зазор − шаг стопки 14px.
                const visibleSegments = segments.filter(seg => seg.value > 0);
                const columnTopOffset = maxHeight - totalHeight; // от верха стека до верха столбца
                visibleSegments.forEach((seg, index) => {
                    const topLabel = barStack.createDiv({ cls: 'qa-bar-top-label' });
                    topLabel.textContent = this.formatNumber(seg.value);
                    topLabel.style.top = `${columnTopOffset - (topGap + index * 14)}px`;
                    topLabel.style.fontSize = `${labelFontSize}px`;
                });
            }
            
            // Подпись с датой
            const labelText = isMonthData ?
                (item as MonthData).label :
                this.formatDateLabel(dateStr, period);
            
            const label = barWrapper.createDiv({
                cls: 'qa-bar-label',
                text: labelText
            });
        });
        
        // Пояснение для режима «Всё время»: простая сводка за весь период
        if (isAllTime) {
            const totalNew = data.reduce((s, d) => s + (('newCards' in d ? d.newCards : 0)), 0);
            const totalReviewed = data.reduce((s, d) => s + (('reviewed' in d ? d.reviewed : 0)), 0);
            const totalLearned = data.reduce((s, d) => s + (('learned' in d ? d.learned : 0)), 0);
            const note = container.createDiv({ cls: 'qa-chart-note' });
            note.setText(
                t('stats.allTimeSummary', {
                    reviewed: totalReviewed,
                    reviewWord: plural('stats.plural.review', totalReviewed),
                    learned: totalLearned,
                    learnedWord: plural('stats.plural.learned', totalLearned),
                    new: totalNew,
                    newWord: plural('stats.plural.newcard', totalNew)
                })
            );
        }

        // Добавляем легенду
        this.renderLegend(container);
    }

    /**
     * Рендерит легенду графика
     */
    private renderLegend(container: HTMLElement) {
        const legend = container.createDiv('qa-graph-legend');
        
        const newItem = legend.createDiv('qa-legend-item');
        newItem.createDiv('qa-legend-color qa-legend-new');
        // «Впервые изучено за день»: сегмент newCards на стек-графике — это
        // карточки, созданные в этот день (не статус 'new' из распределения),
        // поэтому название отличается от статуса в детальной статистике
        newItem.createSpan().setText(t('stats.legend.new'));
        
        const reviewedItem = legend.createDiv('qa-legend-item');
        reviewedItem.createDiv('qa-legend-color qa-legend-reviewed');
        reviewedItem.createSpan().setText(t('stats.legend.reviewed'));
        
        const learnedItem = legend.createDiv('qa-legend-item');
        learnedItem.createDiv('qa-legend-color qa-legend-learned');
        learnedItem.createSpan().setText(t('stats.legend.learned'));
    }

    /**
     * Обновляет график при переключении табов
     */
    private updateChart() {
        const container = this.contentEl.querySelector('#qa-chart-container');
        if (container) {
            this.renderChart(container as HTMLElement, this.currentChartDays);
        }
        // Обновляем заголовок периода
        const periodTitle = this.contentEl.querySelector('#qa-period-title');
        if (periodTitle) {
            periodTitle.textContent = this.getPeriodTitle(this.currentChartDays);
        }
        // Обновляем активное состояние кнопок табов
        const tabButtons = this.contentEl.querySelectorAll('.qa-graph-tabs button');
        tabButtons.forEach(btn => {
            const days = parseInt(btn.getAttribute('data-days') || '0');
            if (days === this.currentChartDays) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    /**
     * Получает распределение новых карточек по дням (дата создания -> количество)
     */
    private getNewCardsByDay(): Map<string, number> {
        const newCardsByDay = new Map<string, number>();
        const allCards = this.getAllCardsFromCollections();
        
        for (const card of allCards) {
            const createdDate = formatLocalDate(new Date(card.created));
            const count = newCardsByDay.get(createdDate) || 0;
            newCardsByDay.set(createdDate, count + 1);
        }
        
        return newCardsByDay;
    }

    /**
     * Вспомогательный метод: получает карточки в текущей области статистики
     */
    private getAllCardsFromCollections(): any[] {
        const collections = this.getScopedCollections();
        const allCards: any[] = [];
        collections.forEach(col => {
            allCards.push(...col.cards);
        });
        return allCards;
    }

    /**
     * Агрегирует данные по месяцам для графика "Всё время".
     * Новые карточки берутся из дат создания карточек (getNewCardsByDay),
     * повторения и изучение — из истории сессий.
     */
    private aggregateByMonth(history: SessionRecord[]): MonthData[] {
        const months: Record<string, MonthData> = {};
        const newCardsByDay = this.getNewCardsByDay();

        // Новые карточки: группируем по месяцам по дате создания
        newCardsByDay.forEach((count, dateStr) => {
            const date = parseLocalDate(dateStr);
            if (!date) return;
            const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            if (!months[key]) {
                const label = date.toLocaleDateString(getLocale(), { month: 'short', year: '2-digit' });
                months[key] = { label, newCards: 0, reviewed: 0, learned: 0 };
            }
            months[key].newCards += count;
        });

        // Повторения и изучение: из истории сессий
        history.forEach(record => {
            const date = parseLocalDate(record.date);
            if (!date) return;
            const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            const label = date.toLocaleDateString(getLocale(), { month: 'short', year: '2-digit' });
            
            if (!months[key]) {
                months[key] = { label, newCards: 0, reviewed: 0, learned: 0 };
            }
            
            months[key].reviewed += record.cardsReviewed || 0;
            months[key].learned += record.cardsLearned || 0;
        });
        
        // Ключ «год-месяц» с ведущим нулём сортируется лексикографически по хронологии
        return Object.keys(months)
            .sort()
            .map(key => months[key]);
    }

    /**
     * Генерирует Markdown-отчет
     * @param stats - агрегированная статистика текущей области
     * @param collections - коллекции текущей области
     * @param isAllScope - признак области «Все коллекции» (для заголовка)
     */
    private generateMarkdownReport(
        stats: any,
        collections: Collection[],
        isAllScope: boolean
    ): string {
        let report = `${t('stats.report.title')}${isAllScope ? '' : t('stats.report.titleCurrent')}\n\n`;
        report += `${t('stats.report.date', { date: new Date().toLocaleDateString(getLocale()) })}\n`;
        report += `${t('stats.report.total', { count: stats.totalCards })}\n`;
        report += `${t('stats.report.due', { count: stats.dueCards })}\n`;
        report += `${t('stats.report.learned', { count: stats.learnedCards })}\n`;
        report += `${t('stats.report.reviews', { count: stats.reviewsCount })}\n\n`;

        report += `${t('stats.report.byCollections')}\n`;
        collections.forEach(col => {
            const due = col.cards.filter(c => c.stats.dueDate <= Date.now()).length;
            report += `${t('stats.report.collectionLine', { name: col.name, count: col.cards.length, due })}\n`;
        });

        report += `\n---\n${t('stats.report.footer')}`;
        return report;
    }
}

/**
 * Модальное окно подтверждения очистки статистики.
 * Показывает переданный текст предупреждения и выполняет
 * колбэк после подтверждения.
 */
class ClearStatsConfirmModal extends Modal {
    constructor(
        app: any,
        private message: string,
        private onConfirm: () => Promise<void>
    ) {
        super(app);
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.addClass('qa-clear-confirm-modal');
        contentEl.createEl('p', { text: this.message, cls: 'qa-clear-confirm-text' });

        const buttons = contentEl.createDiv({ cls: 'qa-clear-confirm-buttons' });

        const cancelBtn = buttons.createEl('button', { text: t('stats.clearConfirm.cancel') });
        cancelBtn.onclick = () => this.close();

        const confirmBtn = buttons.createEl('button', {
            text: t('stats.clearConfirm.confirm'),
            cls: 'mod-warning qa-clear-confirm-btn'
        });
        confirmBtn.onclick = async () => {
            confirmBtn.disabled = true;
            try {
                await this.onConfirm();
                this.close();
            } catch (error) {
                confirmBtn.disabled = false;
                console.error('Ошибка очистки статистики:', error);
                new Notice(t('stats.notice.clearError', {
                    error: error instanceof Error ? error.message : String(error)
                }));
            }
        };
    }

    onClose() {
        this.contentEl.empty();
    }
}
