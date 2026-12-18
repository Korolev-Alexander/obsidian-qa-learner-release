import type { SessionRecord } from '../types';
import { t } from '../i18n';
import { formatLocalDate, parseLocalDate } from '../utils';

/**
 * Цвета статусов карточек (используются в круговой диаграмме распределения).
 * Неоновая палитра: насыщенные «светящиеся» оттенки.
 */
export const STATUS_COLORS = {
  new: '#ff5c8a',      // неоново-розовый
  learning: '#ffd93d', // неоново-жёлтый
  review: '#39ff88',   // неоново-зелёный
  learned: '#4d96ff'   // неоново-синий
} as const;

/**
 * Человекочитаемые названия статусов (для подписи 100%-сектора и легенды).
 * Функция, а не константа: подписи зависят от текущего языка интерфейса.
 */
export function getStatusLabels(): Record<keyof typeof STATUS_COLORS, string> {
  return {
    new: t('charts.status.new'),
    learning: t('charts.status.learning'),
    review: t('charts.status.review'),
    learned: t('charts.status.learned')
  };
}

/** Длительность анимации появления графика, мс */
const ANIMATION_DURATION = 600;

/**
 * Настройки неонового свечения диаграмм (берутся из LearningUiSettings).
 * @see PluginSettings.learningUi.chartGlowIntensity
 * @see PluginSettings.learningUi.chartGlowRadius
 */
export interface ChartGlowOptions {
  /** Интенсивность свечения 0–100 (нормализуется в 0–1 делением на 100) */
  intensity: number;
  /** Радиус свечения в пикселях 0–20 */
  radius: number;
}

/** Свечение по умолчанию, если настройки не переданы или не заданы */
const DEFAULT_GLOW: ChartGlowOptions = { intensity: 50, radius: 10 };

/**
 * Нормализует настройки свечения: интенсивность 0–100 → прозрачность 0–1,
 * радиус ограничивается диапазоном 0–20 px.
 */
function normalizeGlow(glow?: Partial<ChartGlowOptions>): { alpha: number; radius: number } {
  const intensity = glow?.intensity ?? DEFAULT_GLOW.intensity;
  const radius = glow?.radius ?? DEFAULT_GLOW.radius;
  return {
    alpha: Math.max(0, Math.min(1, intensity / 100)),
    radius: Math.max(0, Math.min(20, radius))
  };
}

/**
 * Конвертирует HEX-цвет (#rrggbb) в rgba() с заданной прозрачностью.
 * Нужен для свечения: canvas shadowColor должен быть полупрозрачным,
 * иначе свечение «заливает» соседние элементы.
 */
function hexToRgba(hex: string, alpha: number): string {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Читает CSS-переменную из вычисленного стиля canvas.
 * Нужна, чтобы текст и оси графиков следовали теме Obsidian
 * (--text-normal / --text-muted) вместо захардкоженных цветов.
 */
function cssVar(canvas: HTMLCanvasElement, name: string, fallback: string): string {
  const value = getComputedStyle(canvas).getPropertyValue(name).trim();
  return value || fallback;
}

/**
 * Активные анимации по canvas: перезапуск отрисовки должен отменять
 * предыдущий кадр анимации, иначе кадры наложатся друг на друга.
 */
const activeAnimations = new WeakMap<HTMLCanvasElement, number>();

/**
 * Настраивает canvas под devicePixelRatio, чтобы график был чётким на HiDPI-экранах.
 * @returns контекст 2D или null, если canvas недоступен
 */
function setupCanvas(canvas: HTMLCanvasElement): CanvasRenderingContext2D | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = rect.width || canvas.width;
  const height = rect.height || canvas.height;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  return ctx;
}

/**
 * Плавная анимация появления графика (ease-out cubic): progress 0 → 1.
 * Каждый кадр вызывает draw с текущим прогрессом; предыдущая анимация
 * этого же canvas отменяется.
 */
function animateChart(canvas: HTMLCanvasElement, draw: (progress: number) => void): void {
  const previous = activeAnimations.get(canvas);
  if (previous !== undefined) {
    cancelAnimationFrame(previous);
  }

  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / ANIMATION_DURATION);
    const progress = 1 - Math.pow(1 - t, 3);
    draw(progress);
    if (t < 1) {
      activeAnimations.set(canvas, requestAnimationFrame(step));
    } else {
      activeAnimations.delete(canvas);
    }
  };
  activeAnimations.set(canvas, requestAnimationFrame(step));
}

/**
 * Рисует столбчатую диаграмму изученных карточек по дням за последние N дней
 * в неоновом стиле: градиентная заливка столбцов, неоновое свечение по контуру,
 * плавная анимация появления (рост + проявление).
 * Дни без сессий отображаются нулевыми столбиками, чтобы видеть пропуски.
 * @param canvas - элемент canvas для отрисовки
 * @param history - история сессий из DataManager.getSessionHistory()
 * @param days - количество дней для отображения (по умолчанию 30)
 * @param glow - настройки неонового свечения из LearningUiSettings
 */
export function renderDailyProgress(
  canvas: HTMLCanvasElement,
  history: SessionRecord[],
  days: number = 30,
  glow?: Partial<ChartGlowOptions>
): void {
  const ctx = setupCanvas(canvas);
  if (!ctx) {
    return;
  }

  const rect = canvas.getBoundingClientRect();
  const width = rect.width || canvas.width;
  const height = rect.height || canvas.height;

  // Если canvas ещё не участвует в layout (0px — модалка только открылась,
  // контейнер скрыт), отрисовка уйдёт «в пустоту». Повторяем в следующем кадре,
  // когда размеры станут известны; флаг защищает от бесконечного цикла.
  if (rect.width === 0 || rect.height === 0) {
    if (!canvas.dataset.qaChartRetry) {
      canvas.dataset.qaChartRetry = '1';
      requestAnimationFrame(() => renderDailyProgress(canvas, history, days, glow));
      return;
    }
    return;
  }
  delete canvas.dataset.qaChartRetry;

  // Формируем полный ряд дней (включая дни без активности)
  const today = new Date();
  const dayData: Array<{ date: string; learned: number }> = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = formatLocalDate(date);
    const record = history.find(h => h.date === dateStr);
    dayData.push({ date: dateStr, learned: record?.cardsLearned || 0 });
  }

  // Если активности нет совсем — рисуем сообщение вместо пустой сетки
  const activeDays = dayData.filter(d => d.learned > 0);
  if (activeDays.length === 0) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = cssVar(canvas, '--text-muted', '#999');
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t('charts.noData'), width / 2, height / 2);
    return;
  }

  // Отступы под оси и подписи
  const margin = { top: 18, right: 10, bottom: 24, left: 30 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;

  const maxValue = Math.max(1, ...dayData.map(d => d.learned));

  // Компактный режим: если дней с активностью мало, показываем только их —
  // столбцы получаются крупнее и читаемее, чем растянутые «редкие» столбики
  const plotData = activeDays.length <= 7 ? activeDays : dayData;
  const plotDays = plotData.length;

  // Цвета из темы Obsidian: подписи — второстепенный текст, оси — приглушённый
  const barColor = '#7c6ff0';
  const barTopColor = '#a78bfa';
  const barBorderColor = '#b9aefc';
  const axisColor = cssVar(canvas, '--text-faint', '#888');
  const textColor = cssVar(canvas, '--text-muted', '#999');

  // Свечение из настроек плагина: прозрачность = интенсивность / 100
  const { alpha: glowAlpha, radius: glowRadius } = normalizeGlow(glow);
  // Свечение заливки: цвет столбца с прозрачностью glowAlpha
  const barGlowColor = hexToRgba(barColor, glowAlpha);
  // Свечение обводки: чуть ярче заливки, но не больше 1
  const strokeGlowColor = hexToRgba(barBorderColor, Math.min(1, glowAlpha * 1.2));
  // Радиус свечения обводки пропорционально уменьшен
  const strokeGlowRadius = Math.round(glowRadius * 0.8);

  const draw = (progress: number) => {
    ctx.clearRect(0, 0, width, height);

    // Ось Y
    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(margin.left, margin.top);
    ctx.lineTo(margin.left, margin.top + chartHeight);
    ctx.lineTo(margin.left + chartWidth, margin.top + chartHeight);
    ctx.stroke();

    // Подписи оси Y (0, максимум/2, максимум)
    ctx.fillStyle = textColor;
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    [0, maxValue / 2, maxValue].forEach(value => {
      const y = margin.top + chartHeight - (value / maxValue) * chartHeight;
      ctx.fillText(Math.round(value).toString(), margin.left - 4, y);
    });

    // Столбики
    const barSlot = chartWidth / plotDays;
    const barWidth = Math.max(1, barSlot * 0.7);

    plotData.forEach((day, index) => {
      const barHeight = (day.learned / maxValue) * chartHeight * progress;
      const x = margin.left + index * barSlot + (barSlot - barWidth) / 2;
      const y = margin.top + chartHeight - barHeight;

      if (day.learned > 0 && barHeight > 0) {
        // Градиентная заливка столбца с неоновым эффектом
        const gradient = ctx.createLinearGradient(0, y, 0, margin.top + chartHeight);
        gradient.addColorStop(0, barTopColor);
        gradient.addColorStop(1, barColor);

        // Слой 1: неоновый ореол (halo) — отдельный проход до заливки.
        // Без него свечение почти незаметно: shadow от одного прохода
        // скрыт самой заливкой, а анимационная прозрачность его гасит.
        ctx.save();
        ctx.globalAlpha = (0.25 + 0.75 * progress) * glowAlpha;
        ctx.shadowColor = barGlowColor;
        ctx.shadowBlur = glowRadius * 2;
        ctx.fillStyle = barTopColor;
        ctx.fillRect(x, y, barWidth, barHeight);
        ctx.restore();

        // Слой 2: градиентная заливка со свечением из настроек
        ctx.save();
        ctx.globalAlpha = 0.25 + 0.75 * progress;
        ctx.shadowColor = barGlowColor;
        ctx.shadowBlur = glowRadius;
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);
        ctx.restore();

        // Слой 3: неоновая обводка столбца (отдельный проход, чтобы
        // свечение обводки не наслаивалось на заливку)
        ctx.save();
        ctx.globalAlpha = 0.25 + 0.75 * progress;
        ctx.shadowColor = strokeGlowColor;
        ctx.shadowBlur = strokeGlowRadius;
        ctx.strokeStyle = barBorderColor;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 0.5, y + 0.5, Math.max(1, barWidth - 1), barHeight - 1);
        ctx.restore();

        // Значение над столбцом: на 8px выше верхнего края, цвет основного текста темы
        ctx.save();
        ctx.globalAlpha = 0.25 + 0.75 * progress;
        ctx.fillStyle = cssVar(canvas, '--text-normal', '#ddd');
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(day.learned.toString(), x + barWidth / 2, y - 8);
        ctx.restore();
      }

      // Подписи дат: в компактном режиме — под каждым столбцом,
      // иначе каждые ~5 дней, чтобы не наслаивались
      const labelEvery = Math.ceil(plotDays / 6);
      if (plotDays <= 7 || index % labelEvery === 0) {
        ctx.globalAlpha = 0.25 + 0.75 * progress;
        ctx.fillStyle = textColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        const date = parseLocalDate(day.date) ?? new Date(day.date);
        ctx.fillText(`${date.getDate()}.${date.getMonth() + 1}`, x + barWidth / 2, margin.top + chartHeight + 4);
        ctx.globalAlpha = 1;
      }
    });
  };

  animateChart(canvas, draw);
}

/**
 * Рисует круговую диаграмму распределения карточек по статусам
 * в неоновом стиле: свечение по контуру секторов, плавное «раскручивание»
 * и проявление при появлении.
 * @param canvas - элемент canvas для отрисовки
 * @param distribution - счётчики статусов из DataManager.getStatusDistribution()
 * @param glow - настройки неонового свечения из LearningUiSettings
 */
export function renderStatusDistribution(
  canvas: HTMLCanvasElement,
  distribution: { new: number; learning: number; review: number; learned: number },
  glow?: Partial<ChartGlowOptions>
): void {
  const ctx = setupCanvas(canvas);
  if (!ctx) return;

  const rect = canvas.getBoundingClientRect();
  const width = rect.width || canvas.width;
  const height = rect.height || canvas.height;

  const total = distribution.new + distribution.learning + distribution.review + distribution.learned;

  if (total === 0) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = cssVar(canvas, '--text-muted', '#999');
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t('charts.noCards'), width / 2, height / 2);
    return;
  }

  const centerX = width / 2;
  const centerY = height / 2;
  // Резерв снизу под легенду (одна строка ~20px)
  const legendSpace = 22;
  const radius = Math.min(width, height - legendSpace) / 2 - 14;
  // Центр круга смещён вверх, чтобы легенда поместилась под диаграммой
  const circleCenterY = (height - legendSpace) / 2;

  const statusLabels = getStatusLabels();
  const segments: Array<{ value: number; color: string; label: string }> = [
    { value: distribution.new, color: STATUS_COLORS.new, label: statusLabels.new },
    { value: distribution.learning, color: STATUS_COLORS.learning, label: statusLabels.learning },
    { value: distribution.review, color: STATUS_COLORS.review, label: statusLabels.review },
    { value: distribution.learned, color: STATUS_COLORS.learned, label: statusLabels.learned }
  ];

  // Статус, занимающий 100% (если есть) — для особой подписи
  const fullSegment = segments.find(seg => seg.value === total);
  const isFullPie = fullSegment !== undefined;

  const draw = (progress: number) => {
    ctx.clearRect(0, 0, width, height);

    // Свечение из настроек плагина: прозрачность = интенсивность / 100
    const { alpha: glowAlpha, radius: glowRadius } = normalizeGlow(glow);
    // Радиус свечения обводки пропорционально уменьшен
    const strokeGlowRadius = Math.round(glowRadius * 0.8);

    // Хелпер: строит контур сектора (используется всеми проходами отрисовки)
    const traceSlice = (from: number, to: number) => {
      ctx.beginPath();
      ctx.moveTo(centerX, circleCenterY);
      ctx.arc(centerX, circleCenterY, radius, from, to);
      ctx.closePath();
    };

    // Сектора, начиная с 12 часов (-90°); при анимации диаграмма «раскручивается»
    let startAngle = -Math.PI / 2;
    const sweep = Math.PI * 2 * progress;

    segments.forEach(segment => {
      if (segment.value === 0) return;

      const fullSliceAngle = (segment.value / total) * Math.PI * 2;
      // 100%-сектор не «раскручивается» анимацией — рисуется сразу целым,
      // иначе при progress < 1 остаётся щель
      const sliceAngle = isFullPie
        ? fullSliceAngle
        : Math.min(fullSliceAngle, Math.max(0, sweep - (startAngle + Math.PI / 2)));
      if (sliceAngle <= 0) {
        startAngle += fullSliceAngle;
        return;
      }
      const endAngle = startAngle + sliceAngle;

      // Слой 1: неоновый ореол (halo) — отдельный проход до заливки,
      // иначе свечение по ободу круга почти незаметно
      ctx.save();
      ctx.globalAlpha = (0.25 + 0.75 * progress) * glowAlpha;
      ctx.shadowColor = hexToRgba(segment.color, glowAlpha);
      ctx.shadowBlur = glowRadius * 2;
      traceSlice(startAngle, endAngle);
      ctx.fillStyle = segment.color;
      ctx.fill();
      ctx.restore();

      // Слой 2: заливка сектора со свечением из настроек
      ctx.save();
      ctx.globalAlpha = 0.25 + 0.75 * progress;
      ctx.shadowColor = hexToRgba(segment.color, glowAlpha);
      ctx.shadowBlur = glowRadius;
      traceSlice(startAngle, endAngle);
      ctx.fillStyle = segment.color;
      ctx.fill();
      ctx.restore();

      // Слой 3: контур сектора со свечением (отдельный проход, чтобы
      // свечение обводки не смешивалось со свечением заливки)
      ctx.save();
      ctx.globalAlpha = 0.25 + 0.75 * progress;
      ctx.shadowColor = hexToRgba(segment.color, glowAlpha * 0.8);
      ctx.shadowBlur = strokeGlowRadius;
      traceSlice(startAngle, endAngle);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      startAngle += fullSliceAngle;
    });

    // Подписи с процентами (только для секторов >= 8%)
    startAngle = -Math.PI / 2;
    segments.forEach(segment => {
      if (segment.value === 0) return;

      const sliceAngle = (segment.value / total) * Math.PI * 2;
      const percent = Math.round((segment.value / total) * 100);

      if (percent >= 8 && progress > 0.5) {
        const midAngle = startAngle + sliceAngle / 2;
        const labelRadius = radius * 0.65;
        const x = centerX + Math.cos(midAngle) * labelRadius;
        const y = circleCenterY + Math.sin(midAngle) * labelRadius;

        ctx.save();
        ctx.globalAlpha = (progress - 0.5) * 2;
        // На тёмном неоновом фоне белый текст читается лучше всего
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${percent}%`, x, y);
        ctx.restore();
      }

      startAngle += sliceAngle;
    });

    // Подпись 100%-сектора: «100% — На повторении» цветом статуса под кругом
    if (isFullPie && fullSegment && progress > 0.5) {
      ctx.save();
      ctx.globalAlpha = (progress - 0.5) * 2;
      ctx.fillStyle = fullSegment.color;
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(`100% — ${fullSegment.label}`, width / 2, circleCenterY + radius + 6);
      ctx.restore();
    }
  };

  animateChart(canvas, draw);
}
