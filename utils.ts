import type { Vault } from 'obsidian';

/**
 * Возвращает локальную дату в формате YYYY-MM-DD.
 * В отличие от toISOString() не переводит дату в UTC, поэтому
 * «сегодня» в статистике совпадает с локальным календарём пользователя.
 */
export function formatLocalDate(date: Date = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/**
 * Разбирает дату YYYY-MM-DD как локальную, а не как UTC.
 * new Date('YYYY-MM-DD') в JavaScript создаёт полночь UTC, из-за чего
 * в западных часовых поясах подпись дня сдвигается на сутки назад.
 */
export function parseLocalDate(dateKey: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

/**
 * Возвращает дату YYYY-MM-DD, сдвинутую на указанное число локальных дней.
 */
export function addLocalDays(dateKey: string, days: number): string {
  const date = parseLocalDate(dateKey) ?? new Date();
  date.setDate(date.getDate() + days);
  return formatLocalDate(date);
}

/**
 * Разница в календарных днях между двумя ключами YYYY-MM-DD.
 * Считается по UTC-полуночи, чтобы переход на летнее время не влиял на результат.
 */
export function daysBetweenLocalDates(fromKey: string, toKey: string): number {
  const from = parseLocalDate(fromKey);
  const to = parseLocalDate(toKey);
  if (!from || !to) return NaN;
  const fromUtc = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  const toUtc = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((toUtc - fromUtc) / (24 * 60 * 60 * 1000));
}

/**
 * Делает из произвольной строки безопасное имя файла/папки:
 * убирает запрещённые в именах файлов символы, управляющие символы, хвостовые точки
 * и пробелы, ограничивает длину. Пустая строка означает, что имя невалидно.
 */
export function sanitizeFileName(name: string, maxLength: number = 80): string {
  let safe = name
    .replace(/[\\/:*?"<>|#^\[\]\x00-\x1f]/g, '_')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[. ]+$/g, '');

  if (!safe || safe === '.' || safe === '..') return '';

  // Зарезервированные имена Windows (CON, PRN, AUX, NUL, COM1...).
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i.test(safe)) {
    safe = `_${safe}`;
  }

  return safe.slice(0, maxLength).trim().replace(/[. ]+$/g, '');
}

/**
 * Форматирует дату в строку вида "DD.MM.YYYY HH:mm".
 * Используется для отображения дат в UI (история сессий, статистика).
 * @param date - объект Date для форматирования
 * @returns отформатированная строка даты, например "01.09.2026 14:05"
 */
export function formatDate(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${day}.${month}.${year} ${hours}:${minutes}`;
}

/**
 * Генерирует уникальный идентификатор для сущностей плагина
 * (коллекций, карточек). Обёртка над crypto.randomUUID() для
 * единообразной генерации ID во всём проекте.
 * @returns уникальный идентификатор в формате UUID v4
 */
export function generateId(): string {
  return crypto.randomUUID();
}

/**
 * Проверяет существование файла или папки в Vault.
 * Нужна для валидации путей к заметкам-ответам и папкам коллекций
 * без прямого обращения к файловой системе (плагин мобильный).
 * @param path - путь внутри Vault для проверки
 * @param vault - экземпляр Vault из плагина (this.app.vault)
 * @returns Promise, который разрешается true, если путь существует
 */
export async function validatePath(path: string, vault: Vault): Promise<boolean> {
  return vault.adapter.exists(path);
}

/**
 * Обрезает текст до заданной длины и добавляет многоточие.
 * Используется для превью вопросов/ответов в списках карточек.
 * @param text - исходный текст
 * @param maxLength - максимальная длина результата (по умолчанию 100)
 * @returns текст, обрезанный до maxLength символов с "..." в конце,
 *   либо исходный текст без изменений, если он короче
 */
export function truncateText(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength) + '...';
}

/**
 * Извлекает расширение файла из пути.
 * Используется при обработке медиа-вложений в заметках-ответах.
 * @param path - путь к файлу
 * @returns расширение без точки в нижнем регистре (например "md"),
 *   либо пустая строка, если расширения нет
 */
export function getFileExtension(path: string): string {
  const fileName = path.split('/').pop() ?? '';
  const dotIndex = fileName.lastIndexOf('.');
  if (dotIndex === -1 || dotIndex === 0) {
    return '';
  }
  return fileName.slice(dotIndex + 1).toLowerCase();
}
