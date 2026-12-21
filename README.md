# KIRAPLUS

An orange (`#FF9500`) CSS theme for Jellyfin 12.x. Set Display Mode to **Auto**.

## Install

Use **one** of these, not both.

**Custom CSS** (`Dashboard > General`; does not theme the dashboard). Keep the `@import` lines in this order:

```css
@import url("https://cdn.jsdelivr.net/gh/YOUR-USERNAME/KIRAPLUS@main/Theme/KIRAPLUS.min.css");
@import url("https://cdn.jsdelivr.net/gh/YOUR-USERNAME/KIRAPLUS@main/Theme/add-ons/kiraplus-logo.min.css");
@import url("https://cdn.jsdelivr.net/gh/YOUR-USERNAME/KIRAPLUS@main/Theme/add-ons/media-covers.min.css");
```

**JavaScript Injector** (themes the dashboard too): paste in [`javascript-injector.js`](javascript-injector.js).

## Logo

The theme shows `Theme/assets/Kira.svg`. To use another variant (`Kira_White.svg`, `Kira_Full.svg` or `Kira_Full_White.svg`), change the file name in both `kiraplus-logo` CSS files.

## Credits and license

Based on [Netflin](https://github.com/ahza-code/Netflin) by [ahza-code](https://github.com/ahza-code). Modified on 2026-12-21: renamed to KIRAPLUS, recoloured, new logo. Licensed under [GPL-2.0](LICENSE).
