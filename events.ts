import type { App } from 'obsidian';

/** Событие смены языка интерфейса. */
export const LANGUAGE_CHANGED = 'qa-learner:language-changed';
/** Событие изменения настроек неонового свечения графиков. */
export const CHARTS_REDRAW = 'qa-learner:charts-redraw';
/** Событие изменения дневной цели. */
export const DAILY_GOAL_CHANGED = 'qa-learner:daily-goal-changed';

/**
 * Отправляет событие и через window, и через workspace.
 * В новых версиях Obsidian настройки открываются в отдельном окне,
 * поэтому обычный window.dispatchEvent может не дойти до других вкладок.
 */
export function emitAppEvent(app: App, name: string): void {
  window.dispatchEvent(new CustomEvent(name));
  (app.workspace as unknown as { trigger?: (event: string) => void })?.trigger?.(name);
}

/**
 * Подписывается на событие обоими способами. Повторные срабатывания
 * в одном тике схлопываются, чтобы не перерисовывать view дважды.
 * Возвращает функцию отписки.
 */
export function onAppEvent(app: App, name: string, callback: () => void): () => void {
  let scheduled = false;
  const handler = () => {
    if (scheduled) return;
    scheduled = true;
    window.setTimeout(() => {
      scheduled = false;
      callback();
    }, 0);
  };

  window.addEventListener(name, handler);
  (app.workspace as unknown as {
    on?: (event: string, cb: () => void) => void;
  })?.on?.(name, handler);

  return () => {
    window.removeEventListener(name, handler);
    (app.workspace as unknown as {
      off?: (event: string, cb: () => void) => void;
    })?.off?.(name, handler);
  };
}
