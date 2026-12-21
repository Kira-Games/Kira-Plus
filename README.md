<p align="center">
  <img src="Theme/assets/Kira.svg" alt="KIRAPLUS logo" width="120">
</p>

<h1 align="center">KIRAPLUS</h1>

<p align="center">A dark CSS theme with orange accents for Jellyfin’s web client.</p>

## Features

- Black and grey layout with `#FF9500` accents
- Title-art heroes and rows of cards
- Matching menus, dialogs and player controls
- Custom K logo in the top bar and menu
- Custom artwork for library cards
- Styling for desktop and phone

## Requirements

- Jellyfin **12.x**
- **User Settings > Display > Display Mode** set to **Auto**

## Installation

Use **one** of these methods, not both, or the theme loads twice.

### Option 1: JavaScript Injector (themes the dashboard too)

1. In **Dashboard > Plugins**, add this plugin repository:

   ```
   https://raw.githubusercontent.com/n00bcodr/jellyfin-plugins/main/manifest.json
   ```

2. Install **JavaScript Injector** from the Catalog and restart Jellyfin.
3. Open **JavaScript Injector** in the dashboard and add a new script.
4. Paste the contents of [`javascript-injector.js`](javascript-injector.js), enable the script and save.
5. Reload with **Ctrl+Shift+R**.

### Option 2: Custom CSS (no plugin, dashboard stays unthemed)

Paste this into **Dashboard > General** (or **Branding**) **> Custom CSS** and save:

```css
@import url("https://cdn.jsdelivr.net/gh/Kira-Games/Kira-Plus@main/Theme/KIRAPLUS.min.css");
@import url("https://cdn.jsdelivr.net/gh/Kira-Games/Kira-Plus@main/Theme/add-ons/kiraplus-logo.min.css");
@import url("https://cdn.jsdelivr.net/gh/Kira-Games/Kira-Plus@main/Theme/add-ons/media-covers.min.css");
```

## Add-ons

Both are optional and load after the main theme. To drop one, delete its line.

| File | What it does |
| --- | --- |
| `kiraplus-logo.min.css` | Shows the K logo with “KIRA+” beside it |
| `media-covers.min.css` | Replaces library card images with custom artwork |

Covers are available for movies, shows, collections, Live TV, books, music and music videos. Anime libraries (type: shows), and manga and comics libraries (type: books), are matched by name or path.

## Logo variants

The theme uses `Kira.svg`. The others are in [`Theme/assets`](Theme/assets):

- `Kira_White.svg`
- `Kira_Full.svg`
- `Kira_Full_White.svg`

To switch, change the file name in both `kiraplus-logo.css` and `kiraplus-logo.min.css`.

## Editing and updating

Jellyfin loads the `.min.css` files, so regenerate them after editing a `.css` file.

jsDelivr caches files, so changes can take a while to show. To clear a file’s cache, open its link with `cdn.jsdelivr.net` replaced by `purge.jsdelivr.net`, then hard-refresh Jellyfin.

## Optional plugins

The theme also styles [Media Bar](https://github.com/IAmParadox27/jellyfin-plugin-media-bar) and [KefinTweaks](https://github.com/ranaldsgift/KefinTweaks).

## Credits and license

KIRAPLUS is based on [Netflin](https://github.com/ahza-code/Netflin) by [ahza-code](https://github.com/ahza-code). It was modified on 2026-12-21: renamed, recoloured and given a new logo.

Licensed under [GPL-2.0](LICENSE).
