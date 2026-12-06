import { Component, Menu, Notice, setIcon, setTooltip, type TFile, type WorkspaceLeaf } from 'obsidian';
import { adjacentTab, ICONS, keyTarget, planTabs, readViews, type Appearance, type TabInfo } from './model';
import { PRO_LEAD, proNotice } from './pro';
import type BasesViewTabsPlugin from './main';

/** Core DOM attachment is isolated here; switching uses WorkspaceLeaf.setViewState. */
export class TabStrip extends Component {
 readonly el: HTMLElement;
 private readonly statusEl: HTMLSpanElement;
 private signature = '';
 private revision = 0;
 private disposed = false;
 private switching = false;
 private disabled = false;
 private panel: HTMLElement | null = null;
 private restorePanel: (() => void) | null = null;
 private static nextId = 0;
 private tabs: TabInfo[] = [];
 private openMenu: Menu | null = null;

 constructor(readonly owner: BasesViewTabsPlugin, readonly leaf: WorkspaceLeaf, readonly file: TFile, readonly header: HTMLElement) {
  super();
  this.el = header.createDiv({ cls: 'bvt-strip' });
  this.el.setAttribute('role', 'tablist');
  this.el.setAttribute('aria-label', `${file.basename} views`);
  this.el.setAttribute('aria-orientation', 'horizontal');
  this.statusEl = header.createSpan({ cls: 'bvt-sr-only', attr: { role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' } });
  this.mount();
 }

 onload(): void {
  this.registerDomEvent(this.el, 'click', (event) => {
   const target = event.target as Node | null;
   const button = target?.instanceOf(Element) ? target.closest<HTMLButtonElement>('button[data-view]') : null;
   if (button) void this.select(button.dataset.view ?? '');
  });
  this.registerDomEvent(this.el, 'keydown', (event) => {
   const buttons = Array.from(this.el.querySelectorAll<HTMLButtonElement>('button[data-view]'));
   const index = buttons.findIndex((b) => b === event.target);
   if (index < 0) return;
   if (event.key === 'ContextMenu' || (event.key === 'F10' && event.shiftKey)) {
    const button = buttons[index];
    const tab = this.tabs.find((t) => t.name === button?.dataset.view);
    if (!button || !tab) return;
    event.preventDefault();
    const rect = button.getBoundingClientRect();
    this.menu(tab).showAtPosition({ x: Math.round(rect.left), y: Math.round(rect.bottom) });
    return;
   }
   const rtl = this.el.ownerDocument.defaultView?.getComputedStyle(this.el).direction === 'rtl';
   const next = keyTarget(event.key, index, buttons.length, rtl);
   if (next === null) return;
   event.preventDefault();
   const nextButton = buttons[next];
   if (!nextButton) return;
   for (const button of buttons) button.setAttribute('tabindex', button === nextButton ? '0' : '-1');
   nextButton.focus();
   nextButton.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
   // Manual activation: Enter or Space activates the focused native button.
  });
  this.registerDomEvent(this.el, 'contextmenu', (event) => {
   const target = event.target as Node | null;
   const button = target?.instanceOf(Element) ? target.closest<HTMLButtonElement>('button[data-view]') : null;
   const tab = this.tabs.find((t) => t.name === button?.dataset.view);
   if (!tab) return;
   event.preventDefault();
   this.menu(tab).showAtMouseEvent(event);
  });
 }

 /** Shared NoteMods mount: append controls; never compete for the next sibling. */
 private mount(): void {
  const parent = this.header.parentElement;
  if (!parent || !this.header.isConnected) return;
  let slot = Array.from(parent.children).find((el) => el.classList.contains('notemods-bases-controls'));
  if (!slot) {
   slot = this.header.createDiv({ cls: 'notemods-bases-controls' });
   this.header.insertAdjacentElement('afterend', slot);
  }
  if (!this.el.isConnected || this.el.parentElement !== slot) slot.appendChild(this.el);
  if (!this.statusEl.isConnected || this.statusEl.parentElement !== slot) slot.appendChild(this.statusEl);
 }

 private announce(message: string): void {
  this.statusEl.textContent = '';
  this.statusEl.textContent = message;
 }

 private bindPanel(): void {
  const panel = this.header.parentElement?.querySelector<HTMLElement>('.bases-view') ?? null;
  if (panel === this.panel) return;
  this.restorePanel?.();
  this.panel = panel;
  this.signature = '';
  if (!panel) return;
  const attributes = ['id', 'role', 'aria-labelledby'];
  const previous = attributes.map((key) => panel.getAttribute(key));
  if (!panel.id) panel.id = `bvt-panel-${++TabStrip.nextId}`;
  panel.setAttribute('role', 'tabpanel');
  this.restorePanel = () => attributes.forEach((key, i) => {
   const value = previous[i];
   if (value == null) panel.removeAttribute(key); else panel.setAttribute(key, value);
  });
 }

 async refresh(): Promise<void> {
  if (this.disposed || this.disabled) return;
  const revision = ++this.revision;
  try {
   const text = await this.owner.app.vault.cachedRead(this.file);
   if (this.disposed || revision !== this.revision) return;
   const state = this.leaf.getViewState();
   const selected = typeof state.state?.viewName === 'string' ? state.state.viewName : '';
   this.tabs = planTabs(readViews(text), selected, this.owner.settings.appearances, this.file.path, this.owner.pro?.isPro() ?? false);
   const label = `${this.file.basename} views`;
   if (this.el.getAttribute('aria-label') !== label) this.el.setAttribute('aria-label', label);
   const signature = JSON.stringify([this.tabs, this.owner.settings.wrap]);
   this.mount();
   this.bindPanel();
   if (signature === this.signature && this.el.isConnected) return;
   this.signature = signature;
   this.render();
  } catch {
   if (!this.disposed && revision === this.revision) { this.tabs = []; this.signature = ''; this.render(); }
  }
 }

 private render(): void {
  const activeEl = this.el.ownerDocument.activeElement;
  const focused = activeEl && this.el.contains(activeEl) ? (activeEl as HTMLElement).dataset?.view ?? null : null;
  this.el.empty();
  this.el.toggleClass('bvt-wrap', this.owner.settings.wrap);
  this.el.hidden = this.tabs.length === 0;
  const hasActive = this.tabs.some((t) => t.active);
  this.tabs.forEach((tab, index) => {
   const isEntry = tab.active || (!hasActive && index === 0);
   const button = this.el.createEl('button', { cls: 'bvt-tab', attr: { type: 'button', role: 'tab', 'data-view': tab.name, 'aria-selected': String(tab.active), 'aria-label': tab.pinned ? `${tab.name}, pinned` : tab.name, tabindex: isEntry ? '0' : '-1' } });
   if (tab.pinned) setIcon(button.createSpan({ cls: 'bvt-icon', attr: { 'aria-hidden': 'true' } }), 'pin');
   if (tab.icon) setIcon(button.createSpan({ cls: 'bvt-icon', attr: { 'aria-hidden': 'true' } }), tab.icon);
   button.createSpan({ text: tab.name });
   setTooltip(button, `${tab.name} (${tab.type})`);
   if (this.panel) {
    button.id = `${this.panel.id}-tab-${index}`;
    button.setAttribute('aria-controls', this.panel.id);
    if (tab.active) this.panel.setAttribute('aria-labelledby', button.id);
   }
   if (tab.active) button.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
   if (focused === tab.name) button.focus();
  });
 }

 async select(name: string): Promise<void> {
  if (!name || this.disposed || this.disabled || this.switching) return;
  this.switching = true;
  try {
   if (!readViews(await this.owner.app.vault.cachedRead(this.file)).some((v) => v.name === name) || this.disposed) return;
   const state = this.leaf.getViewState();
   if (state.type !== 'bases' || state.state?.file !== this.file.path) return;
   await this.leaf.setViewState({ ...state, state: { ...state.state, viewName: name } });
   if (this.disposed) return;
   if (this.leaf.getViewState().state?.viewName !== name) {
    this.disabled = true;
    this.revision++;
    this.el.hidden = true;
    new Notice('Could not switch this base view. Use the native view menu.');
    return;
   }
   this.announce(`Switched to ${name} view`);
   await this.refresh();
  } catch { new Notice('Could not switch this base view. Use the native view menu.'); }
  finally { this.switching = false; }
 }

 menu(tab: TabInfo): Menu {
  this.openMenu?.hide();
  const menu = new Menu();
  this.openMenu = menu;
  menu.onHide(() => { if (this.openMenu === menu) this.openMenu = null; });
  const pro = this.owner.pro?.isPro() ?? false;
  // A free user can select the Pro items. The select shows the Pro notice and saves nothing.
  const customize = async (change: Partial<Appearance>): Promise<void> => {
   if (!this.owner.pro?.isPro()) { proNotice(this.owner.pro, PRO_LEAD); return; }
   await this.owner.customize(this.file.path, tab.name, change);
  };
  menu.addItem((item) => item.setTitle(tab.pinned ? 'Unpin view' : pro ? 'Pin view' : 'Pin view (Pro)').setIcon('pin').onClick(() => customize({ pinned: !tab.pinned })));
  for (const icon of ICONS) menu.addItem((item) => item.setTitle(icon ? `Icon: ${icon}` : 'No icon').setChecked(tab.icon === icon).onClick(() => customize({ icon })));
  return menu;
 }

 focus(): void {
  const target = this.el.querySelector<HTMLButtonElement>('[aria-selected="true"]') ?? this.el.querySelector<HTMLButtonElement>('button[data-view]');
  target?.focus();
  target?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
 }

 canCycle(): boolean {
  return !this.disposed && !this.disabled && !this.el.hidden && this.tabs.length > 1;
 }

 async step(direction: 1 | -1): Promise<void> {
  const target = adjacentTab(this.tabs, direction);
  if (target) await this.select(target.name);
 }
 onunload(): void { this.disposed = true; this.revision++; this.openMenu?.hide(); this.openMenu = null; this.restorePanel?.(); this.restorePanel = null; const slot = this.el.parentElement; this.el.remove(); this.statusEl.remove(); if (slot?.classList.contains('notemods-bases-controls') && !slot.childElementCount) slot.remove(); }
}
