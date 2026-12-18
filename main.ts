import { Plugin, Notice, WorkspaceLeaf, TFolder } from 'obsidian';
import type { PluginSettings } from './types';
import { setLanguage, t } from './i18n';
import { LANGUAGE_CHANGED, onAppEvent } from './events';
import DataManager from './data/DataManager';
import StorageService from './data/StorageService';
import QAndALearnerSettingsTab from './settings/settings';
import { CollectionView, COLLECTION_VIEW } from './collections/CollectionView';
import { LearningView, LEARNING_VIEW } from './learning/LearningView';
import { PreviewView, PREVIEW_VIEW } from './learning/PreviewView';
import { LearningConfigModal } from './learning/LearningConfigModal';
import { GlobalStatisticsModal } from './statistics/GlobalStatisticsModal';

export default class QAndALearnerPlugin extends Plugin {
  settings!: PluginSettings;
  dataManager!: DataManager;

  async onload() {
    // Инициализация сервисов
    const storage = new StorageService(this.app);
    this.dataManager = new DataManager(this, storage);
    await this.dataManager.load();

    // DataManager — единственный владелец загруженных данных.
    this.settings = this.dataManager.getSettings();

    // Дефолты для настроек UI режима обучения (для существующих установок)
    if (!this.settings.learningUi) {
      this.settings.learningUi = {
        acrylicBackground: false,
        panelOpacity: 0,
        colorScheme: 'neon'
      };
      await this.saveSettings();
    }

    // Язык интерфейса: применяем сохранённый (по умолчанию — русский)
    setLanguage(this.settings.language ?? 'ru');

    // DataManager и вкладка настроек должны работать с одним объектом настроек:
    // иначе save() из DataManager затирает изменения настроек UI (горячие клавиши)
    this.dataManager.syncSettings(this.settings);

    // Создание папки коллекций (если не существует)
    await this.ensureCollectionsFolder();

    // Регистрация view для коллекций
    this.registerView(COLLECTION_VIEW, (leaf) => {
      return new CollectionView(leaf, this);
    });

    // Регистрация view для обучения
    this.registerView(LEARNING_VIEW, (leaf) => {
      return new LearningView(leaf, this);
    });

    // Регистрация view для просмотра карточек (без изменения статистики)
    this.registerView(PREVIEW_VIEW, (leaf) => {
      return new PreviewView(leaf, this);
    });

    // Ribbon Icon - открывает CollectionView в центральном рабочем пространстве
    const ribbonEl = this.addRibbonIcon('brain', 'Q&A Learner', async () => {
      await this.activateViewInCenter();
    });
    // Неоновое свечение иконки (fallback — акцентный цвет темы)
    const ribbonNeonColor = this.settings.learningUi?.ribbonNeonColor ?? 'var(--interactive-accent)';
    ribbonEl.addClass('qa-ribbon-neon');
    ribbonEl.style.setProperty('--qa-ribbon-neon-color', ribbonNeonColor);

    // Команда "Open Q&A Settings"
    this.addCommand({
      id: 'open-qa-settings',
      name: t('main.cmd.openSettings'),
      callback: () => {
        const setting = (this.app as unknown as {
          setting?: {
            open?: () => void;
            openTabById?: (id: string) => void;
          };
        }).setting;
        setting?.open?.();
        setting?.openTabById?.(this.manifest.id);
      }
    });

    // Команда "Open Q&A Learner"
    this.addCommand({
      id: 'open-qa-learner-window',
      name: t('main.cmd.openLearner'),
      callback: () => {
        this.openCollectionView();
      }
    });

    // Команда "Начать обучение"
    this.addCommand({
        id: 'start-learning',
        name: t('main.cmd.startLearning'),
        callback: async () => {
            const collections = this.dataManager.getAllCollections();
            if (collections.length === 0) {
                new Notice(t('main.notice.createCollectionFirst'));
                return;
            }

            const modal = new LearningConfigModal(this.app, collections);
            modal.on_submit = async (config) => {
                const leaf = this.app.workspace.getLeaf(false);
                if (leaf) {
                    await leaf.setViewState({
                        type: LEARNING_VIEW,
                        active: true
                    });
                    const view = leaf.view as LearningView;
                    await view.startSession(config);
                    new Notice(t('main.notice.sessionStarted'));
                }
            };
            modal.open();
        }
    });

    // Команда "Глобальная статистика"
    this.addCommand({
      id: 'show-global-stats',
      name: t('main.cmd.globalStats'),
      callback: () => {
        const modal = new GlobalStatisticsModal(this.app, this);
        modal.open();
      }
    });

    // Инициализация вкладки настроек
    this.addSettingTab(new QAndALearnerSettingsTab(this.app, this));

    // ПКМ по папке внутри папки коллекций — создание коллекции из существующей папки
    this.registerEvent(this.app.workspace.on('file-menu', (menu, file) => {
      const root = this.dataManager.getCollectionFolderRoot();
      const alreadyACollection = file instanceof TFolder &&
        this.dataManager.getAllCollections().some(
          collection => collection.folderPath === file.path
        );
      if (
        file instanceof TFolder &&
        file.path !== root &&
        file.path.startsWith(root + '/') &&
        !alreadyACollection
      ) {
        menu.addItem((item) => {
          item
            .setTitle(t('main.menu.createFromFolder'))
            .setIcon('folder-plus')
            .onClick(async () => {
              try {
                const collection = await this.dataManager.createCollection(
                  file.name,
                  file.path
                );
                await this.dataManager.setActiveCollection(collection.id);
                new Notice(t('main.notice.collectionCreated'));
              } catch (error) {
                new Notice((error as Error).message);
              }
            });
        });
      }
    }));

    // Обновляем названия команд при смене языка (палитра команд читает name).
    this.register(onAppEvent(this.app, LANGUAGE_CHANGED, () => this.updateCommandNames()));
  }

  private async ensureCollectionsFolder(): Promise<void> {
    const folderPath = this.settings.defaultCollectionFolder || 'Collections';

    try {
      await new StorageService(this.app).ensureFolderExists(folderPath);
    } catch (err) {
      console.error('Не удалось создать папку коллекций:', err);
    }
  }

  /**
   * Обновляет названия команд после смены языка.
   */
  private updateCommandNames(): void {
    const commands = (this.app as unknown as {
      commands?: { commands?: Record<string, { name: string }> };
    }).commands?.commands;
    if (!commands) return;

    const names: Record<string, string> = {
      'open-qa-settings': t('main.cmd.openSettings'),
      'open-qa-learner-window': t('main.cmd.openLearner'),
      'start-learning': t('main.cmd.startLearning'),
      'show-global-stats': t('main.cmd.globalStats')
    };
    const prefix = `${this.manifest.id}:`;
    for (const [id, command] of Object.entries(commands)) {
      if (!id.startsWith(prefix)) continue;
      const key = id.slice(prefix.length);
      if (names[key]) command.name = names[key];
    }
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  private async openCollectionView() {
    const existingLeaves = this.app.workspace.getLeavesOfType(COLLECTION_VIEW);
    
    let leaf: WorkspaceLeaf | null;
    if (existingLeaves.length > 0) {
      leaf = existingLeaves[0];
    } else {
      leaf = this.app.workspace.getRightLeaf(false);
      if (!leaf) {
        console.error('Не удалось создать панель');
        new Notice(t('main.error.openPanel'));
        return;
      }
    }
    
    await leaf.setViewState({ type: COLLECTION_VIEW });
    await this.app.workspace.revealLeaf(leaf);
    new Notice(t('main.notice.opened'));
  }

  /**
   * Активирует представление CollectionView в центральном рабочем пространстве
   * (вкладка рядом с обычными заметками)
   */
  private async activateViewInCenter() {
    // getLeaf(false) создаёт или находит лист в центральной области
    const leaf = this.app.workspace.getLeaf(false);
    if (!leaf) {
      console.error('Не удалось создать лист в центральном рабочем пространстве');
      new Notice(t('main.error.openTab'));
      return;
    }
    
    await leaf.setViewState({ type: COLLECTION_VIEW, active: true });
    await this.app.workspace.revealLeaf(leaf);
    new Notice(t('main.notice.openedCenter'));
  }

}
