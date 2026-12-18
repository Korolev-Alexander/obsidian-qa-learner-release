import { SpacedRepetition, Quality } from '../learning/SpacedRepetition';
import type { CardStatistics } from '../types';

/**
 * Создаёт статистику новой карточки с заданными параметрами
 */
function makeStats(overrides: Partial<CardStatistics> = {}): CardStatistics {
  return {
    status: 'new',
    interval: 0,
    easeFactor: 2.5,
    repetitions: 0,
    dueDate: Date.now(),
    lastReviewed: null,
    ...overrides
  };
}

describe('SpacedRepetition.calculate', () => {
  test('новая карточка с оценкой «Сложно» (quality: 0) получает интервал 1 день', () => {
    const current = makeStats({ repetitions: 0 });
    const updated = SpacedRepetition.calculate(current, 0);

    expect(updated.interval).toBe(1);
    expect(updated.repetitions).toBe(0);
    expect(updated.status).toBe('learning');
  });

  test('карточка после первого повторения с оценкой «Легко» (quality: 2) получает интервал 6 дней', () => {
    const current = makeStats({ repetitions: 1, interval: 1 });
    const updated = SpacedRepetition.calculate(current, 2);

    expect(updated.interval).toBe(6);
    expect(updated.repetitions).toBe(2);
  });

  test('карточка с repetitions >= 5 получает статус learned', () => {
    const current = makeStats({ repetitions: 4, interval: 10, easeFactor: 2.5 });
    const updated = SpacedRepetition.calculate(current, 1);

    expect(updated.repetitions).toBe(5);
    expect(updated.status).toBe('learned');
  });

  test('easeFactor не опускается ниже 1.3 даже при повторных оценках «Сложно»', () => {
    let stats = makeStats({ easeFactor: 1.35 });

    // Несколько подряд оценок «Сложно» не должны уронить EF ниже минимума
    for (let i = 0; i < 5; i++) {
      stats = SpacedRepetition.calculate(stats, 0);
      expect(stats.easeFactor).toBeGreaterThanOrEqual(1.3);
    }

    expect(stats.easeFactor).toBe(1.3);
  });
});
