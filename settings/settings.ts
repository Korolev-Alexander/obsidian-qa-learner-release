import { App, PluginSettingTab, Setting, Modal, TextComponent, Notice, WorkspaceLeaf, ToggleComponent, SliderComponent, DropdownComponent, ColorComponent, setIcon } from 'obsidian';
import QAndALearner from '../main';
import { t, setLanguage, type Language } from '../i18n';
import {
  CHARTS_REDRAW,
  DAILY_GOAL_CHANGED,
  LANGUAGE_CHANGED,
  emitAppEvent
} from '../events';
import { COLLECTION_VIEW } from '../collections/CollectionView';
import { UserReadmeModal } from '../modals/UserReadmeModal';

export default class QAndALearnerSettingsTab extends PluginSettingTab {
  constructor(app: App, private plugin: QAndALearner) {
    super(app, plugin);
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();

    // Заголовок с иконкой «?» справа — открывает пользовательскую справку (USER_README.md)
    const headerEl = containerEl.createDiv({ cls: 'qa-settings-header' });
    new Setting(headerEl).setName(t('settings.title')).setHeading();
    const helpIcon = headerEl.createDiv({
      cls: 'qa-settings-help-icon',
      attr: { 'aria-label': t('settings.help'), role: 'button', tabindex: '0' }
    });
    setIcon(helpIcon, 'help-circle');
    helpIcon.title = t('settings.help');
    helpIcon.onclick = () => {
      new UserReadmeModal(this.app, this.plugin).open();
    };

    // ========================================================================
    // Язык интерфейса — САМАЯ ВЕРХНЯЯ настройка
    // ========================================================================
    new Setting(containerEl)
      .setName(t('settings.language.name'))
      .setDesc(t('settings.language.desc'))
      .addDropdown((dropdown: DropdownComponent) => {
        dropdown
          .addOption('ru', t('settings.language.ru'))
          .addOption('en', t('settings.language.en'))
          .setValue(this.plugin.settings.language ?? 'ru')
          .onChange(async (value) => {
            const lang = value as Language;
            this.plugin.settings.language = lang;
            setLanguage(lang);
            await this.plugin.saveSettings();
            emitAppEvent(this.app, LANGUAGE_CHANGED);
            // Перерисовываем вкладку настроек уже на новом языке
            this.display();
          });
      });

    // ========================================================================
    // Default Collections Folder
    // ========================================================================
    new Setting(containerEl)
      .setName(t('settings.folder.name'))
      .setDesc(t('settings.folder.desc'))
      .addText((text: TextComponent) => {
        text.setValue(this.plugin.settings.defaultCollectionFolder)
          .onChange(async (value) => {
            this.plugin.settings.defaultCollectionFolder = value;
            await this.plugin.saveSettings();
          });
      });

    // ========================================================================
    // Daily Goal
    // ========================================================================
    new Setting(containerEl)
      .setName(t('settings.dailyGoal.name'))
      .setDesc(t('settings.dailyGoal.desc'))
      .addText((text: TextComponent) => {
        const currentGoal = this.plugin.settings.dailyGoal || 10;
        text.setValue(String(currentGoal));

        const commit = async () => {
          const raw = text.inputEl.value.trim();
          const num = Number(raw);
          if (!Number.isInteger(num) || num < 1 || num > 999) {
            new Notice(t('stats.notice.goalRange'));
            text.setValue(String(this.plugin.settings.dailyGoal || 10));
            return;
          }
          // DataManager и настройки используют общий объект.
          await this.plugin.dataManager.setDailyGoal(num);
          this.notifyDailyGoalChanged();
        };

        // Сохраняем только по завершении ввода, а не на каждый символ.
        text.inputEl.addEventListener('blur', () => { void commit(); });
        text.inputEl.addEventListener('keydown', (event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            text.inputEl.blur();
          }
        });
      });

    // ========================================================================
    // Learning UI (внешний вид режима обучения)
    // ========================================================================
    new Setting(containerEl).setName(t('settings.learningMode')).setHeading();

    const ui = this.plugin.settings.learningUi ?? {
      acrylicBackground: false,
      panelOpacity: 0,
      colorScheme: 'neon' as const
    };

    new Setting(containerEl)
      .setName(t('settings.acrylic.name'))
      .setDesc(t('settings.acrylic.desc'))
      .addToggle((toggle: ToggleComponent) => {
        toggle.setValue(ui.acrylicBackground).onChange(async (value) => {
          if (!this.plugin.settings.learningUi) {
            this.plugin.settings.learningUi = { ...ui };
          }
          this.plugin.settings.learningUi.acrylicBackground = value;
          await this.plugin.saveSettings();
        });
      });

    new Setting(containerEl)
      .setName(t('settings.opacity.name'))
      .setDesc(t('settings.opacity.desc'))
      .addSlider((slider: SliderComponent) => {
        slider
          .setLimits(0, 100, 5)
          .setValue(ui.panelOpacity)
          .setDynamicTooltip()
          .onChange(async (value) => {
            if (!this.plugin.settings.learningUi) {
              this.plugin.settings.learningUi = { ...ui };
            }
            this.plugin.settings.learningUi.panelOpacity = value;
            await this.plugin.saveSettings();
          });
      });

    new Setting(containerEl)
      .setName(t('settings.colorScheme.name'))
      .setDesc(t('settings.colorScheme.desc'))
      .addDropdown((dropdown: DropdownComponent) => {
        dropdown
          .addOption('neon', t('settings.colorScheme.neon'))
          .addOption('monochrome', t('settings.colorScheme.mono'))
          .setValue(ui.colorScheme)
          .onChange(async (value) => {
            if (!this.plugin.settings.learningUi) {
              this.plugin.settings.learningUi = { ...ui };
            }
            this.plugin.settings.learningUi.colorScheme = value as 'neon' | 'monochrome';
            await this.plugin.saveSettings();
          });
      });

    new Setting(containerEl)
      .setName(t('settings.timerNeon.name'))
      .setDesc(t('settings.timerNeon.desc'))
      .addColorPicker((color: ColorComponent) => {
        color.setValue(this.getColorPickerValue(ui.timerNeonColor)).onChange(async (value) => {
          if (!this.plugin.settings.learningUi) {
            this.plugin.settings.learningUi = { ...ui };
          }
          this.plugin.settings.learningUi.timerNeonColor = value;
          await this.plugin.saveSettings();
        });
      });

    new Setting(containerEl)
      .setName(t('settings.eyeNeon.name'))
      .setDesc(t('settings.eyeNeon.desc'))
      .addColorPicker((color: ColorComponent) => {
        color.setValue(this.getColorPickerValue(ui.eyeNeonColor)).onChange(async (value) => {
          if (!this.plugin.settings.learningUi) {
            this.plugin.settings.learningUi = { ...ui };
          }
          this.plugin.settings.learningUi.eyeNeonColor = value;
          await this.plugin.saveSettings();
        });
      });

    new Setting(containerEl)
      .setName(t('settings.goalNeon.name'))
      .setDesc(t('settings.goalNeon.desc'))
      .addColorPicker((color: ColorComponent) => {
        color.setValue(this.getColorPickerValue(ui.goalNeonColor)).onChange(async (value) => {
          if (!this.plugin.settings.learningUi) {
            this.plugin.settings.learningUi = { ...ui };
          }
          this.plugin.settings.learningUi.goalNeonColor = value;
          await this.plugin.saveSettings();
          // Обновляем открытую модалку статистики с новым цветом
          this.notifyChartsRedraw();
        });
      });

    new Setting(containerEl)
      .setName(t('settings.scopeNeon.name'))
      .setDesc(t('settings.scopeNeon.desc'))
      .addColorPicker((color: ColorComponent) => {
        color.setValue(this.getColorPickerValue(ui.scopeToggleNeonColor)).onChange(async (value) => {
          if (!this.plugin.settings.learningUi) {
            this.plugin.settings.learningUi = { ...ui };
          }
          this.plugin.settings.learningUi.scopeToggleNeonColor = value;
          await this.plugin.saveSettings();
          // Обновляем открытую модалку статистики с новым цветом
          this.notifyChartsRedraw();
        });
      });

    new Setting(containerEl)
      .setName(t('settings.previewNeon.name'))
      .setDesc(t('settings.previewNeon.desc'))
      .addColorPicker((color: ColorComponent) => {
        color.setValue(this.getColorPickerValue(ui.previewNeonColor)).onChange(async (value) => {
          if (!this.plugin.settings.learningUi) {
            this.plugin.settings.learningUi = { ...ui };
          }
          this.plugin.settings.learningUi.previewNeonColor = value;
          await this.plugin.saveSettings();
        });
      });

    new Setting(containerEl)
      .setName(t('settings.mainNeon.name'))
      .setDesc(t('settings.mainNeon.desc'))
      .addColorPicker((color: ColorComponent) => {
        color.setValue(this.getColorPickerValue(ui.mainButtonsNeonColor)).onChange(async (value) => {
          if (!this.plugin.settings.learningUi) {
            this.plugin.settings.learningUi = { ...ui };
          }
          this.plugin.settings.learningUi.mainButtonsNeonColor = value;
          await this.plugin.saveSettings();
        });
      });

    new Setting(containerEl)
      .setName(t('settings.ribbonNeon.name'))
      .setDesc(t('settings.ribbonNeon.desc'))
      .addColorPicker((color: ColorComponent) => {
        color.setValue(this.getColorPickerValue(ui.ribbonNeonColor)).onChange(async (value) => {
          if (!this.plugin.settings.learningUi) {
            this.plugin.settings.learningUi = { ...ui };
          }
          this.plugin.settings.learningUi.ribbonNeonColor = value;
          await this.plugin.saveSettings();
        });
      });

    new Setting(containerEl)
      .setName(t('settings.previewBehavior.name'))
      .setDesc(t('settings.previewBehavior.desc'))
      .addDropdown((dropdown: DropdownComponent) => {
        dropdown
          .addOption('toggle', t('settings.previewBehavior.toggle'))
          .addOption('persistent', t('settings.previewBehavior.persistent'))
          .setValue(ui.previewAnswerBehavior ?? 'toggle')
          .onChange(async (value) => {
            if (!this.plugin.settings.learningUi) {
              this.plugin.settings.learningUi = { ...ui };
            }
            this.plugin.settings.learningUi.previewAnswerBehavior = value as 'toggle' | 'persistent';
            await this.plugin.saveSettings();
          });
      });

    // ── Горячая клавиша показа/скрытия ответа в режиме обучения ──
    const hotkeySetting = new Setting(containerEl)
      .setName(t('settings.hotkey.name'))
      .setDesc(t('settings.hotkey.desc'));

    const hotkey = ui.toggleAnswerHotkey ?? { key: 'ArrowUp', alt: false, ctrl: false, shift: false, meta: false };
    const formatHotkey = (hk: typeof hotkey) => {
      const parts: string[] = [];
      if (hk.ctrl) parts.push('Ctrl');
      if (hk.alt) parts.push('Alt');
      if (hk.shift) parts.push('Shift');
      if (hk.meta) parts.push('Meta');
      parts.push(this.formatKeyLabel(hk.key));
      return parts.join(' + ');
    };

    hotkeySetting.addText((text: TextComponent) => {
      text.setValue(formatHotkey(hotkey));
      text.inputEl.readOnly = true;
      text.inputEl.placeholder = t('settings.hotkey.placeholder');

      const capture = async (e: KeyboardEvent) => {
        // Игнорируем нажатия только модификаторов (без основной клавиши)
        if (['AltLeft', 'AltRight', 'ControlLeft', 'ControlRight', 'ShiftLeft', 'ShiftRight', 'MetaLeft', 'MetaRight'].includes(e.code)) {
          return;
        }
        // Escape/Tab не должны «залипать» в поле и блокировать навигацию.
        if (e.code === 'Escape' || e.code === 'Tab') return;
        e.preventDefault();
        e.stopPropagation();
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.toggleAnswerHotkey = {
          key: e.code,
          alt: e.altKey,
          ctrl: e.ctrlKey,
          shift: e.shiftKey,
          meta: e.metaKey
        };
        await this.plugin.saveSettings();
        text.setValue(formatHotkey(this.plugin.settings.learningUi.toggleAnswerHotkey!));
      };

      text.inputEl.addEventListener('keydown', capture);
    }).addExtraButton(button => {
      button.setIcon('rotate-ccw').setTooltip(t('settings.hotkey.reset'));
      button.onClick(async () => {
        if (!this.plugin.settings.learningUi) {
          this.plugin.settings.learningUi = { ...ui };
        }
        this.plugin.settings.learningUi.toggleAnswerHotkey = { key: 'ArrowUp', alt: false, ctrl: false, shift: false, meta: false };
        await this.plugin.saveSettings();
        this.display();
      });
    });

    // ── Клавиши оценки карточки (пресет + пользовательские клавиши) ──
    new Setting(containerEl)
      .setName(t('settings.ratingKeys.name'))
      .setDesc(t('settings.ratingKeys.desc'))
      .addDropdown((dropdown: DropdownComponent) => {
        dropdown
          .addOption('arrows', t('settings.ratingKeys.arrows'))
          .addOption('asd', t('settings.ratingKeys.asd'))
          .addOption('custom', t('settings.ratingKeys.custom'))
          .addOption('disabled', t('settings.ratingKeys.disabled'))
          .setValue(ui.ratingKeyPreset ?? 'arrows')
          .onChange(async (value) => {
            if (!this.plugin.settings.learningUi) {
              this.plugin.settings.learningUi = { ...ui };
            }
            this.plugin.settings.learningUi.ratingKeyPreset = value as 'arrows' | 'asd' | 'custom' | 'disabled';
            await this.plugin.saveSettings();
            // Перерисовываем секцию, чтобы показать/скрыть поля пользовательских клавиш
            this.display();
          });
      });

    // Поля пользовательских клавиш — только для пресета 'custom'
    if ((ui.ratingKeyPreset ?? 'arrows') === 'custom') {
      const customKeys = ui.customRatingKeys ?? { hard: '', good: '', easy: '' };
      const keyLabels: Array<{ field: 'hard' | 'good' | 'easy'; name: string }> = [
        { field: 'hard', name: t('learning.rating.hard') },
        { field: 'good', name: t('learning.rating.good') },
        { field: 'easy', name: t('learning.rating.easy') }
      ];

      for (const { field, name } of keyLabels) {
        new Setting(containerEl)
          .setName(t('settings.customKey.name', { name }))
          .setDesc(t('settings.customKey.desc'))
          .addText((text: TextComponent) => {
            const current = customKeys[field];
            text.setValue(current ? this.formatKeyLabel(current) : '');
            text.inputEl.readOnly = true;
            text.inputEl.placeholder = t('settings.customKey.placeholder');

            text.inputEl.addEventListener('keydown', async (e: KeyboardEvent) => {
              // Модификаторы в одиночку не записываем — нужна основная клавиша
              if (['AltLeft', 'AltRight', 'ControlLeft', 'ControlRight', 'ShiftLeft', 'ShiftRight', 'MetaLeft', 'MetaRight'].includes(e.code)) {
                return;
              }
              if (e.code === 'Escape' || e.code === 'Tab') return;
              e.preventDefault();
              e.stopPropagation();
              if (!this.plugin.settings.learningUi) {
                this.plugin.settings.learningUi = { ...ui };
              }
              if (!this.plugin.settings.learningUi.customRatingKeys) {
                this.plugin.settings.learningUi.customRatingKeys = { hard: '', good: '', easy: '' };
              }
              this.plugin.settings.learningUi.customRatingKeys[field] = e.code;
              await this.plugin.saveSettings();
              text.setValue(this.formatKeyLabel(e.code));
            });
          });
      }
    }

    new Setting(containerEl)
      .setName(t('settings.fullscreenApi.name'))
      .setDesc(t('settings.fullscreenApi.desc'))
      .addToggle((toggle: ToggleComponent) => {
        toggle.setValue(ui.answerFullscreenApi ?? false).onChange(async (value) => {
          if (!this.plugin.settings.learningUi) {
            this.plugin.settings.learningUi = { ...ui };
          }
          this.plugin.settings.learningUi.answerFullscreenApi = value;
          await this.plugin.saveSettings();
        });
      });

    // ========================================================================
    // Неоновое свечение диаграмм статистики
    // ========================================================================
    new Setting(containerEl).setName(t('settings.chartGlow')).setHeading();

    new Setting(containerEl)
      .setName(t('settings.glowIntensity.name'))
      .setDesc(t('settings.glowIntensity.desc'))
      .addSlider((slider: SliderComponent) => {
        slider
          .setLimits(0, 100, 5)
          .setValue(ui.chartGlowIntensity ?? 50)
          .setDynamicTooltip()
          .onChange(async (value) => {
            if (!this.plugin.settings.learningUi) {
              this.plugin.settings.learningUi = { ...ui };
            }
            this.plugin.settings.learningUi.chartGlowIntensity = value;
            await this.plugin.saveSettings();
            this.notifyChartsRedraw();
          });
      });

    new Setting(containerEl)
      .setName(t('settings.glowRadius.name'))
      .setDesc(t('settings.glowRadius.desc'))
      .addSlider((slider: SliderComponent) => {
        slider
          .setLimits(0, 20, 1)
          .setValue(ui.chartGlowRadius ?? 10)
          .setDynamicTooltip()
          .onChange(async (value) => {
            if (!this.plugin.settings.learningUi) {
              this.plugin.settings.learningUi = { ...ui };
            }
            this.plugin.settings.learningUi.chartGlowRadius = value;
            await this.plugin.saveSettings();
            this.notifyChartsRedraw();
          });
      });

    // ========================================================================
    // Create New Collection
    // ========================================================================
    let collectionNameInput: TextComponent;
    
    new Setting(containerEl)
      .setName(t('settings.createCollection.name'))
      .setDesc(t('settings.createCollection.desc'))
      .addText((text: TextComponent) => {
        collectionNameInput = text;
        text.setPlaceholder(t('settings.createCollection.placeholder'));
      })
      .addButton(button => {
        button.setButtonText(t('settings.create'))
          .setCta()
          .onClick(async () => {
            const name = collectionNameInput.inputEl.value.trim();
            if (name) {
              try {
                await this.plugin.dataManager.createCollection(name);
                collectionNameInput.setValue('');
                this.display();
                this.refreshOpenCollectionViews();
              } catch (error) {
                new Notice((error as Error).message);
              }
            }
          });
      });

    // ========================================================================
    // Existing Collections
    // ========================================================================
    new Setting(containerEl).setName(t('settings.existingCollections')).setHeading();

    this.renderCollectionsList(containerEl);

    // ========================================================================
    // Export All Data
    // ========================================================================
    new Setting(containerEl)
      .setName(t('settings.export.name'))
      .setDesc(t('settings.export.desc'))
      .addButton(button => {
        button.setButtonText(t('settings.export.button'))
          .onClick(() => {
            const dataStr = JSON.stringify(this.plugin.settings, null, 2);
            const blob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'qa-learner-data.json';
            a.click();
            URL.revokeObjectURL(url);
          });
      });
  }

  /**
   * Возвращает фактический цвет акцента темы (var(--interactive-accent))
   * в hex-формате для color picker'а. ColorComponent не умеет отображать
   * CSS-переменные, поэтому значение вычисляется через getComputedStyle.
   * Поддерживает форматы: '#8A5CF5', 'rgb(138, 92, 245)', '138, 92, 245'.
   * @returns hex-цвет либо fallback '#8A5CF5', если вычислить не удалось
   */
  private getAccentColorHex(): string {
    const FALLBACK = '#8A5CF5';
    const raw = getComputedStyle(document.body).getPropertyValue('--interactive-accent').trim();
    if (!raw) return FALLBACK;
    // Значение уже в hex — возвращаем как есть
    if (/^#[0-9a-fA-F]{3,8}$/.test(raw)) return raw;
    const toHex = (r: string, g: string, b: string) =>
      `#${[r, g, b].map((v) => Number(v).toString(16).padStart(2, '0')).join('')}`;
    // Формат rgb(r, g, b) — конвертируем в hex
    const rgbFn = raw.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*[\d.]+\s*)?\)$/i);
    if (rgbFn) return toHex(rgbFn[1], rgbFn[2], rgbFn[3]);
    // Obsidian хранит акцент в формате 'r, g, b' — собираем hex
    const rgbList = raw.match(/^\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*$/);
    if (rgbList) return toHex(rgbList[1], rgbList[2], rgbList[3]);
    return FALLBACK;
  }

  /**
   * Возвращает значение настройки цвета для color picker'а:
   * выбор пользователя, а если не задан — актуальный акцент темы
   * (вместо жёсткого дефолта #4d96ff).
   */
  private getColorPickerValue(value: string | undefined): string {
    return value ?? this.getAccentColorHex();
  }

  /**
   * Уведомляет открытые диаграммы статистики об изменении настроек свечения.
   * GlobalStatisticsModal слушает это событие и перерисовывает графики
   * с новыми параметрами (без переоткрытия модалки).
   */
  private notifyChartsRedraw(): void {
    emitAppEvent(this.app, CHARTS_REDRAW);
  }

  /**
   * Человекочитаемая метка кода клавиши (KeyboardEvent.code):
   * 'ArrowLeft' → '←', 'KeyA' → 'A', 'Space' → 'Пробел'.
   */
  private formatKeyLabel(code: string): string {
    const arrowLabels: Record<string, string> = {
      ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓'
    };
    if (arrowLabels[code]) return arrowLabels[code];
    if (code === 'Space') return t('settings.hotkey.space');
    if (code.startsWith('Key')) return code.slice(3);
    if (code.startsWith('Digit')) return code.slice(5);
    return code;
  }

  /**
   * Уведомляет открытую модалку статистики об изменении дневной цели,
   * чтобы карточка «Цель на сегодня» обновилась без переоткрытия
   */
  private notifyDailyGoalChanged(): void {
    emitAppEvent(this.app, DAILY_GOAL_CHANGED);
  }

  renderCollectionsList(container: HTMLElement) {
    const collections = this.plugin.dataManager.getAllCollections();
    
    if (collections.length === 0) {
      container.createEl('p', {
        text: t('settings.noCollections'),
        cls: 'qa-empty-message'
      });
      return;
    }

    const listEl = container.createDiv({ cls: 'qa-collections-list' });

    for (const collection of collections) {
      const itemEl = listEl.createDiv({ cls: 'setting-item' });
      
      itemEl.createDiv({ 
        cls: 'setting-item-info',
        text: collection.name
      });

      const controlEl = itemEl.createDiv({ cls: 'setting-item-control' });

      // Кнопка «Обзор»: открывает CollectionView с фильтром по этой коллекции
      const browseBtn = controlEl.createEl('button', {
        cls: 'mod-icon',
        attr: { 'aria-label': t('settings.openCollection') }
      });
      setIcon(browseBtn, 'eye');
      browseBtn.title = t('settings.openCollection');
      browseBtn.onclick = () => {
        this.openCollectionViewForCollection(collection.id);
      };

      const deleteBtn = controlEl.createEl('button', {
        cls: 'mod-icon',
        attr: { 'aria-label': t('settings.deleteCollection') }
      });
      setIcon(deleteBtn, 'trash');
      deleteBtn.title = t('settings.deleteCollection');
      deleteBtn.onclick = () => {
        this.onCollectionDelete(collection.id, collection.name, collection.folderPath);
      };
    }
  }

  /**
   * Открывает CollectionView и активирует указанную коллекцию.
   * Использует существующий leaf, если view уже открыт, — тогда
   * состояние обновляется через setState без пересоздания вкладки.
   * @param collectionId - идентификатор коллекции для отображения
   */
  private async openCollectionViewForCollection(collectionId: string): Promise<void> {
    const existingLeaves = this.app.workspace.getLeavesOfType(COLLECTION_VIEW);

    let leaf: WorkspaceLeaf;
    if (existingLeaves.length > 0) {
      leaf = existingLeaves[0];
    } else {
      leaf = this.app.workspace.getLeaf();
    }

    // setState активирует коллекцию до отрисовки onOpen
    await leaf.setViewState({
      type: COLLECTION_VIEW,
      state: { collectionId }
    });
    await this.app.workspace.revealLeaf(leaf);
  }

  /**
   * Обновляет уже открытые панели коллекций после создания/удаления
   * коллекции в настройках.
   */
  private refreshOpenCollectionViews(): void {
    for (const leaf of this.app.workspace.getLeavesOfType(COLLECTION_VIEW)) {
      const view = leaf.view as unknown as { forceRefresh?: () => Promise<void> };
      if (view.forceRefresh) {
        void view.forceRefresh();
      }
    }
  }

  onCollectionDelete(collectionId: string, collectionName: string, folderPath: string) {
    const modal = new Modal(this.app);
    
    new Setting(modal.contentEl).setName(t('settings.deleteModal.title')).setHeading();
    modal.contentEl.createEl('p', {
      text: t('settings.deleteModal.confirm', { name: collectionName })
    });
    const collection = this.plugin.dataManager.getCollection(collectionId);
    const canTrash = collection
      ? this.plugin.dataManager.canTrashCollectionFolder(collection)
      : false;
    modal.contentEl.createEl('p', {
      text: canTrash
        ? t('settings.deleteModal.folderWarning', { path: folderPath })
        : t('settings.deleteModal.folderKept', { path: folderPath }),
      cls: 'qa-warning-text'
    });

    const buttonContainer = modal.contentEl.createDiv({ cls: 'modal-button-container' });

    const cancelBtn = buttonContainer.createEl('button', {
      text: t('settings.cancel'),
      cls: 'mod-cta'
    });
    cancelBtn.onclick = () => modal.close();

    const deleteBtn = buttonContainer.createEl('button', {
      text: t('settings.delete'),
      cls: 'mod-warning'
    });
    deleteBtn.onclick = async () => {
      try {
        await this.plugin.dataManager.deleteCollectionWithFolder(collectionId);
        
        modal.close();
        this.display();
        this.refreshOpenCollectionViews();
        
        new Notice(t('settings.notice.deleted', { name: collectionName }));
      } catch (error) {
        console.error('Ошибка при удалении коллекции:', error);
        new Notice(t('settings.notice.deleteError', { error: error instanceof Error ? error.message : String(error) }));
      }
    };

    modal.open();
  }
}
