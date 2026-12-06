# Bases View Tabs

See the saved views of a Base in a tab strip under its toolbar. Select a name to change views in one click. Keep the view names in sight while you compare open tasks, finished work or different layouts of the same notes.

## 30-second workflow quickstart

1. Enable Bases and Bases View Tabs in Obsidian Settings, then open any `.base` file that already has two or more saved views.
2. Click any view name in the tab strip below the Base toolbar to switch filters, columns, and sort orders in one click.
3. Run `Focus the view tabs` from the command palette to move across views with Left and Right arrow keys, or turn on Wrap tabs in settings for narrow panes.

## Features

### Select a view in one click

<img src="https://raw.githubusercontent.com/theluckystrike/bases-view-tabs/HEAD/docs/view-tabs.png" alt="A task Base with All tasks, In progress and Done view tabs" width="720">

All view tabs, switching, keyboard navigation and wrapping are free, with no view limit. Pro adds pinned views and per-view icons for [$29 once](https://github.com/sponsors/theluckystrike/sponsorships?tier_id=690565&frequency=one-time&metadata_source=bases-view-tabs) or [$9 a month](https://github.com/sponsors/theluckystrike/sponsorships?tier_id=690564&frequency=recurring&metadata_source=bases-view-tabs). The free version needs no account.

Each saved view gets a tab, in the order written in your Base. Select Done to see that view's rows, filters, sort order and columns. The plugin does not copy the Base.

The selected name uses your theme's accent color. Empty or invalid view lists have no strip. The view menu stays in its usual place.

### Keyboard navigation

<img src="https://raw.githubusercontent.com/theluckystrike/bases-view-tabs/HEAD/docs/keyboard.png" alt="The Done view tab has keyboard focus while All tasks remains selected" width="720">

Run Focus the view tabs from the command palette, or press Tab until the selected view has focus. Left and Right move focus through the names. Home goes to the first tab, and End goes to the last. Press Enter or Space to select the focused view. Moving focus alone does not change the table.

Navigation wraps at either end. Arrow direction follows right-to-left interfaces. The strip exposes a tab list and a selected state to assistive technology. You can also run Switch to next view or Switch to previous view from the command palette to cycle through views in tab order with a single command. No hotkey is assigned by default; you can assign hotkeys to the focus and cycling commands in Obsidian's Hotkeys settings.

### Fit a narrow pane

<img src="https://raw.githubusercontent.com/theluckystrike/bases-view-tabs/HEAD/docs/wrap-tabs.png" alt="Long view names wrap onto another line with Wrap tabs enabled" width="720">

By default, the strip scrolls horizontally when names do not fit. Turn on Wrap tabs to use more than one line instead. This option is free.

Colors come from theme variables, in light and dark mode. If you keep the same Base in two panes, each pane keeps its own selected view. Selecting a tab in one pane does not switch the other pane to match.

### Pinned views and icons with Pro

<img src="https://raw.githubusercontent.com/theluckystrike/bases-view-tabs/HEAD/docs/pro-appearance.png" alt="Pinned Done view with a star icon before the other task views" width="720">

With Pro active, right-click a tab to pin or unpin it and choose an icon. Pins move to the beginning of the strip. Pinned names keep their original relative order, followed by the remaining views. Pinning does not hide a view, and it does not pin an Obsidian workspace tab. Without Pro, these menu items show a Sponsor on GitHub notice and save nothing.

Choose a table, list, calendar, columns, star, checks or briefcase icon, or choose No icon. Preferences belong to the Base path and view name. Two Bases with a view called Done can have different appearances.

## Install

Open Settings, Community plugins, Browse, and search for Bases View Tabs. Install it, then enable it. Enable the Bases core plugin too.

For a manual installation, put the release files `main.js`, `manifest.json` and `styles.css` in `<vault>/.obsidian/plugins/bases-view-tabs/`. Reload the community plugin list and enable the plugin. It needs Obsidian 1.13.4 or newer. This repository contains the source and tests; a source archive alone is not an installed build.

## Usage

For example, give a task Base three views: All tasks, In progress and Done. Set their filters in Bases first. The strip then provides direct access to those same views, with their existing configuration.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-view-tabs/HEAD/docs/bases-view-tabs.gif" alt="Switching from All tasks to In progress and Done changes the task rows" width="720">

## Settings

After a minor or major update, this plugin opens one What's new tab in the background. The tab and settings card suggest other NoteMods plugins and Zovo Chat and link to notemods.com for feedback ([privacy](https://notemods.com/privacy/)). The tab sends no data. Turn the tab off in Settings.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-view-tabs/HEAD/docs/settings.png" alt="Free wrapping and optional GitHub Sponsors settings" width="720">

Wrap tabs is off by default. Turn it on for multiple rows of names. The Pro section provides GitHub sign in, sponsorship refresh and sign out. The price link appears here while Pro is off. There is no startup offer window.

Settings are saved in this plugin's `data.json`. Base file and folder renames made in Obsidian carry appearance choices to the new path. Renaming a view gives it a new identity, so pin it and choose its icon again. This version has no appearance editor on mobile; the free strip still uses normal buttons.

## FAQ

### Does switching change my Base file?

The plugin reads the Base and changes the selected view in the pane's workspace state. It never writes the Base text. Filters, formulas and view definitions remain managed by Bases. Disable the plugin and the original view menu continues to work.

### Does a base open in its last view?

Yes. Each base opens in the view that you selected last. The feature is free. A link to another view, such as `[[Tasks.base#Done]]`, still opens that view. A link to the first view looks like a plain open, so the last view replaces it. Turn off Remember the last view to keep the first view.

### Do embedded Bases get tabs?

This version supports standalone Base panes. It does not add a strip to embeds or inline base code blocks. Open the linked `.base` file to use its tabs.

### What happens if Pro ends?

All views remain available. Pins and icons stop applying, and names return to file order. Saved appearance choices remain in plugin settings for a later valid Pro check. No notes or Base files are locked.

### What if the strip does not appear?

Check that Bases is enabled and that you opened a `.base` file with named views. Invalid YAML or duplicate view names hide the strip to avoid selecting the wrong view. Use the native selector while correcting the Base. A future core layout change can also affect the toolbar attachment. If Obsidian does not confirm a requested view switch, the strip hides and shows one notice. Continue with the native selector.

## NoteMods Pro

One sponsorship activates Pro in this plugin and across every NoteMods plugin. After 150 licenses sold, the founding tier is closed. Pick [$29 lifetime one-time](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) (before the next tier moves to $49 and then $79) or [$9/mo monthly (cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring) on GitHub Sponsors.

| Plan | Price | Included |
| --- | --- | --- |
| Free | $0 | Core features with no account required |
| NoteMods Pro lifetime | $29 once (next tier $49, then $79) | Lifetime Pro features in this plugin and every NoteMods plugin |
| NoteMods Pro monthly | $9/mo (cancel anytime) | All Pro features in this plugin and every NoteMods plugin while active |

Explore the [NoteMods starter vault](https://notemods.com/starter-vault/), browse [free NoteMods tools](https://notemods.com/tools/), or use the [quick install guide](https://notemods.com/install-now/) to get set up in minutes.

## Payment, account and network

The core features are free. Pro features need a GitHub Sponsors sponsorship of theluckystrike: $9 a month or more, or $29 once. A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply. Your notes stay readable and editable with or without Pro.

[One payment turns on Pro in every NoteMods plugin](https://notemods.com/pro/).

GitHub handles the payment. Sponsor at https://notemods.com/pro/go?p=bases-view-tabs&s=readme. You need no account for the free features. Pro needs the GitHub account that sponsors.

Until you select "Sign in with GitHub" in the settings, Bases View Tabs makes no network requests. Sign in uses the GitHub device flow. Bases View Tabs sends its public client ID and the scope `read:user` to `https://github.com/login/device/code` and shows you a code. While you enter the code at https://github.com/login/device, it asks `https://github.com/login/oauth/access_token` every few seconds to check the sign-in status. The scope permits profile reads only. GitHub needs this access to show the sponsorship tier. It grants no repository scope and no write access.

After sign in, Bases View Tabs sends one query to `https://api.github.com/graphql`. It checks if the signed-in account sponsors theluckystrike. It asks for the tier and the total payment to theluckystrike. The plugin reuses a successful check for 7 days. Failed checks can retry after 6 hours. Select Refresh to request an earlier check. It sends no note content, file names or other vault data, and it has no telemetry.

After a successful check, Pro can work offline for up to 14 days. Sign out or a negative sponsorship answer turns Pro off. The plugin stores the GitHub token through the secret storage API of Obsidian. It does not put the token in its saved settings or its local sponsorship data. The local storage of this device keeps your GitHub login, the tier and the time of the last check. Sign out clears the token. You can also revoke the access in your GitHub settings, under Applications.

## Support

Report a reproducible problem in this repository's issue tracker. Include your app version, theme, a small Base example without private content, and whether it opens in one or two panes. Visit [NoteMods](https://notemods.com/) for the product collection.

To build the exported source, run `npm ci`, `npm run build` and `npm test`. Tests cover view parsing, free and Pro behavior, keyboard movement, pane state and unload cleanup.

## License

MIT

## Free and Pro comparison

| Feature | Free | NoteMods Pro ($29 once or $9 monthly) |
| --- | --- | --- |
| Core plugin workflow | Included | Included |
| Saved presets and Pro options | Limited | Included across all 278+ NoteMods plugins |
| Activation method | None needed | Instant GitHub sign-in with no license keys |
| Obsidian Starter Vaults | [35 free Starter Vaults](https://notemods.com/starter-vault/) | [35 free Starter Vaults](https://notemods.com/starter-vault/) |

- [Get lifetime Pro ($29 once)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time)
- [Start monthly Pro ($9/mo, cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring)
- [Try 60 free Obsidian browser tools](https://notemods.com/tools/)
- [Download 35 Obsidian Starter Vaults](https://notemods.com/starter-vault/)

## Need a custom Obsidian plugin for work

If your team needs a workflow beyond off-the-shelf plugins, [NoteMods Custom](https://notemods.com/custom/) builds private Obsidian plugins with fixed scopes ($199 tweak, $999 sprint, or $9,999 same-day dedicated build). If you only want Pro features across every NoteMods plugin, [NoteMods Pro](https://notemods.com/pro/) covers the full catalog for $9/mo monthly or $29 lifetime.
