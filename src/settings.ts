import { PluginSettingTab, type App, type Setting, type SettingDefinitionItem } from 'obsidian';
import { proNoticeKind, renderProValueCard, sponsorsSettingItems } from './license/github-obsidian';
import { PRO_ONCE_URL, PRO_UI } from './pro';
import type BasesViewTabsPlugin from './main';
import { helloSettingItems } from './hello/settings';
export { DEFAULT_SETTINGS, normalizeSettings } from './model';

export class BasesViewTabsSettingTab extends PluginSettingTab {
 constructor(app: App, private readonly owner: BasesViewTabsPlugin) { super(app, owner); }
 getSettingDefinitions(): SettingDefinitionItem[] {
 	// The product rows, then the "More from NoteMods" card (packages/hello).
 	return [...this.productSettingDefinitions(), ...helloSettingItems()];
 }

 productSettingDefinitions(): SettingDefinitionItem[] {
  return [
   { name: 'Wrap tabs', desc: 'Use more than one line when the views do not fit. Off keeps a horizontally scrolling strip.', control: { type: 'toggle', key: 'wrap', defaultValue: false } },
   { name: 'Remember the last view', desc: 'Open each base in the view that you selected last. A link to a different view still opens that view.', control: { type: 'toggle', key: 'rememberView', defaultValue: true } },
   ...(this.owner.pro?.isPro() ? [] : [{ name: 'Pinned views and icons', render: (setting) => {
    setting.descEl.createEl('a', { text: '$29 once or $9 a month', href: PRO_ONCE_URL });
   } } satisfies SettingDefinitionItem]),
   { name: 'Pro catalog value', visible: () => !this.owner.pro || proNoticeKind(this.owner.pro) === 'pitch', render: (setting: Setting) => {
    setting.settingEl.empty();
    renderProValueCard(setting.settingEl, {
     pluginId: 'bases-view-tabs',
     surface: 'settings',
     detail: PRO_UI.proSummary,
     proFeatures: [
      'Pin priority views to the start of the tab strip from any tab menu',
      'Assign per-view icons (table, list, calendar, columns, star, checks, briefcase)',
      'Keep separate pin and icon styles per Base file, preserved across file renames',
     ],
    });
   } },
   ...(this.owner.pro ? sponsorsSettingItems(this.owner.pro, PRO_UI) : []),
  ];
 }
 async setControlValue(key: string, value: unknown): Promise<void> {
  await super.setControlValue(key, value);
  this.owner.refresh();
 }
}
