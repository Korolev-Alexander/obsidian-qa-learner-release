import { App, Modal, Setting, DropdownComponent } from 'obsidian';
import type { Collection } from '../types';
import { t } from '../i18n';

export interface LearningConfig {
  collectionId: string;
  filter: 'all' | 'new' | 'due';
  order: 'sequential' | 'random';
}

export class LearningConfigModal extends Modal {
  private config: LearningConfig = {
    collectionId: '',
    filter: 'all',
    order: 'sequential'
  };
  private collections: Collection[] = [];
  private onSubmit?: (config: LearningConfig) => void;

  constructor(app: App, collections: Collection[]) {
    super(app);
    this.collections = collections;
    if (collections.length > 0) {
      this.config.collectionId = collections[0].id;
    }
  }

  set on_submit(callback: (config: LearningConfig) => void) {
    this.onSubmit = callback;
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl('h2', { text: t('config.title') });

    // Выбор коллекции
    new Setting(contentEl)
      .setName(t('config.collection'))
      .setDesc(t('config.collectionDesc'))
      .addDropdown(dropdown => {
        this.collections.forEach(col => {
          dropdown.addOption(col.id, col.name);
        });
        if (this.collections.length > 0) {
          // Убедимся, что collectionId установлен в первую коллекцию, если он пустой
          if (!this.config.collectionId) {
            this.config.collectionId = this.collections[0].id;
          }
          dropdown.setValue(this.config.collectionId);
        }
        dropdown.onChange(value => {
          this.config.collectionId = value;
        });
      });

    // Фильтр карточек
    new Setting(contentEl)
      .setName(t('config.filter'))
      .setDesc(t('config.filterDesc'))
      .addDropdown(dropdown => {
        dropdown
          .addOption('all', t('config.filter.all'))
          .addOption('new', t('config.filter.new'))
          .addOption('due', t('config.filter.due'));
        dropdown.setValue(this.config.filter);
        dropdown.onChange(value => {
          this.config.filter = value as 'all' | 'new' | 'due';
        });
      });

    // Порядок карточек
    new Setting(contentEl)
      .setName(t('config.order'))
      .setDesc(t('config.orderDesc'))
      .addDropdown(dropdown => {
        dropdown
          .addOption('sequential', t('config.order.sequential'))
          .addOption('random', t('config.order.random'));
        dropdown.setValue(this.config.order);
        dropdown.onChange(value => {
          this.config.order = value as 'sequential' | 'random';
        });
      });

    // Кнопки
    new Setting(contentEl)
      .addButton(btn => btn
        .setButtonText(t('config.cancel'))
        .setCta()
        .onClick(() => this.close()))
      .addButton(btn => btn
        .setButtonText(t('config.start'))
        .setCta()
        .onClick(() => {
          if (this.onSubmit) {
            this.onSubmit(this.config);
          }
          this.close();
        }));
  }

  onClose() {
    const { contentEl } = this;
    contentEl.empty();
  }
}