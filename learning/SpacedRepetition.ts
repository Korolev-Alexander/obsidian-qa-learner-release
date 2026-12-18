import type { CardStatistics } from '../types';

export type Quality = 0 | 1 | 2; // 0=Сложно, 1=Нормально, 2=Легко

export interface CardStatsUpdate {
  interval: number;
  easeFactor: number;
  repetitions: number;
  dueDate: number;
  status: 'new' | 'learning' | 'review' | 'learned';
}

export class SpacedRepetition {
  /**
   * Вычисляет новую статистику карточки по адаптации алгоритма SM-2.
   *
   * Логика адаптации: вместо оригинальной шкалы качества 0–5 используется
   * трёхбалльная шкала (0=Сложно, 1=Нормально, 2=Легко), а формула easeFactor
   * пересчитана под диапазон 0–2:
   *   EF = max(1.3, EF + (0.1 - (2 - q) * (0.08 + (2 - q) * 0.02)))
   * Интервал растёт по классической схеме SM-2: 1 → 6 → interval * EF дней.
   * Оценка «Сложно» сбрасывает прогресс (repetitions = 0, интервал = 1 день).
   * Статус 'learned' присваивается при repetitions >= 5.
   *
   * @param current - текущая статистика карточки до оценки
   * @param quality - оценка качества ответа: 0 (Сложно), 1 (Нормально), 2 (Легко)
   * @returns новый объект CardStatistics с обновлёнными интервалом,
   *   easeFactor, повторениями, датой следующего повторения и статусом
   */
  static calculate(current: CardStatistics, quality: Quality): CardStatistics {
    let { interval, easeFactor, repetitions } = current;
    
    if (quality === 0) {
      // Сложно - сброс
      repetitions = 0;
      interval = 1;
    } else {
      if (repetitions === 0) interval = 1;
      else if (repetitions === 1) interval = 6;
      else interval = Math.round(interval * easeFactor);
      repetitions += 1;
    }
    
    // Обновление easeFactor по формуле SM-2 (адаптированная для 0-2)
    // Исходная формула: EF = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    // Мы используем quality 0-2, преобразуем в 0-5? В промпте используется 0-2, но формула предполагает 0-5.
    // В промпте формула: easeFactor = Math.max(1.3, easeFactor + (0.1 - (2 - quality) * (0.08 + (2 - quality) * 0.02)))
    // Это адаптация для 0-2. Используем её.
    easeFactor = Math.max(1.3, easeFactor + (0.1 - (2 - quality) * (0.08 + (2 - quality) * 0.02)));
    
    const dueDate = Date.now() + interval * 24 * 60 * 60 * 1000;
    const status = repetitions >= 5 ? 'learned' : (repetitions > 0 ? 'review' : 'learning');
    
    const updated: CardStatistics = {
      ...current,
      interval,
      easeFactor,
      repetitions,
      dueDate,
      lastReviewed: Date.now(),
      status
    };
    
    return updated;
  }
}