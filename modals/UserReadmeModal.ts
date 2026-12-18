import { App, Modal, MarkdownRenderer, Notice, Component } from 'obsidian';
import type QAndALearnerPlugin from '../main';
import { t, getLanguage } from '../i18n';
import userReadmeRu from '../USER_README.md';
import userReadmeEn from '../USER_README_EN.md';

/**
 * Модалка пользовательской справки: показывает содержимое USER_README.md
 * (лежит рядом с main.js в папке плагина) как отрендеренный Markdown.
 * Открывается кнопкой «?» в заголовке настроек плагина.
 *
 * Для английского интерфейса используется USER_README_EN.md, а если его нет —
 * русская версия как fallback.
 *
 * Файл читается через adapter, а не через индекс Vault: папка плагина
 * находится внутри конфигурационной папки Obsidian и в индекс не попадает.
 */
export class UserReadmeModal extends Modal {
    private renderComponent: Component | null = null;

    constructor(app: App, private plugin: QAndALearnerPlugin) {
        super(app);
    }

    async onOpen(): Promise<void> {
        const { contentEl } = this;
        contentEl.empty();
        this.modalEl.addClass('qa-user-readme-modal');

        contentEl.createEl('h2', { text: t('readme.title') });

        const bodyEl = contentEl.createDiv({ cls: 'qa-user-readme-body' });
        bodyEl.setText(t('readme.loading'));

        try {
            // Текст справки встраивается в main.js при сборке — так он
            // доступен и при установке из магазина, где рядом с main.js
            // лежат только main.js, manifest.json и styles.css.
            const content = getLanguage() === 'en' ? userReadmeEn : userReadmeRu;
            bodyEl.empty();
            const component = new Component();
            component.load();
            this.renderComponent = component;
            await MarkdownRenderer.render(
                this.app,
                content,
                bodyEl,
                'USER_README.md',
                component
            );
        } catch (error) {
            console.error('Ошибка загрузки справки:', error);
            bodyEl.setText(t('readme.error'));
            new Notice(t('readme.error'));
        }
    }

    onClose(): void {
        this.renderComponent?.unload();
        this.renderComponent = null;
        this.contentEl.empty();
    }
}
