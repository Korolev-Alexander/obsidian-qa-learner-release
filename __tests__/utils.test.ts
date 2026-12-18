import {
  addLocalDays,
  daysBetweenLocalDates,
  formatLocalDate,
  parseLocalDate,
  sanitizeFileName
} from '../utils';

describe('date helpers', () => {
  test('formatLocalDate uses local calendar date, not UTC', () => {
    const lateEvening = new Date(2026, 11, 18, 23, 59, 59);
    expect(formatLocalDate(lateEvening)).toBe('2026-12-18');
  });

  test('parseLocalDate returns local midnight', () => {
    const date = parseLocalDate('2026-12-18');
    expect(date).not.toBeNull();
    expect(date!.getFullYear()).toBe(2026);
    expect(date!.getMonth()).toBe(11);
    expect(date!.getDate()).toBe(18);
    expect(date!.getHours()).toBe(0);
  });

  test('addLocalDays crosses month and year boundaries', () => {
    expect(addLocalDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addLocalDays('2026-03-01', -1)).toBe('2026-02-28');
  });

  test('daysBetweenLocalDates ignores DST time shifts', () => {
    expect(daysBetweenLocalDates('2026-03-28', '2026-03-30')).toBe(2);
    expect(daysBetweenLocalDates('2026-12-18', '2026-12-18')).toBe(0);
  });
});

describe('sanitizeFileName', () => {
  test('replaces forbidden characters and trims trailing dots', () => {
    expect(sanitizeFileName('Вопрос: что? ...')).toBe('Вопрос_ что_');
  });

  test('returns an empty string for unusable names', () => {
    expect(sanitizeFileName('   ')).toBe('');
    expect(sanitizeFileName('..')).toBe('');
  });

  test('escapes reserved Windows names', () => {
    expect(sanitizeFileName('CON')).toBe('_CON');
  });

  test('limits length', () => {
    expect(sanitizeFileName('a'.repeat(100), 80)).toHaveLength(80);
  });
});
