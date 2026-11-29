# Summit Siege — Web Demo

Official public browser demo of **Summit Siege** (tactical 3D elevation-driven tower defense & siege game built with React 19 + PixiJS 8).

## Play Online Now

- **Live Build (`main` / `v0.3.5-dev.1`, Developer Tools Enabled):** https://gcerkez.github.io/summit-siege-web/
- **Direct Dev Tools URL Toggle (`?dev=1`):** https://gcerkez.github.io/summit-siege-web/?dev=1

> **Latest Highlights (`v0.3.5-dev.1`)**: 81 grounded walk & attack sprite stills (no more bounce-walk), pack-specific aircraft drones (Sky-Blade jet & Tengu glider), new **Primordial Jungle** biome & **Worlds 13–14** (**14 Worlds / 42 Stages**), **11 Floating Realm Overseers** (including 4 male commanders), elevated tower placement preview hovering above the target tile, paused Stage 1 interactive tutorial, paced `F` Forces Auto-Send, and universal tappable `ⓘ` InfoTips across every menu and Codex tab.

## Developer Tools & Branch Previews

- **URL toggle (`?dev=1`):** Append `?dev=1` to any demo URL (for example, `https://gcerkez.github.io/summit-siege-web/?dev=1`) to enable the **Dev** tab inside Settings (stage unlocks, tower overrides, gold/terra/crystal grants, and save reset). Developer builds deployed with `--dev` also enable Dev Tools automatically.
- **Branch previews:** Whenever a feature or dev branch is deployed via `npm run deploy:demo`, it publishes under `branches/<slug>/` with `VITE_DEV_RELEASE=true`, shares `/assets/` with root via `<base href="../../">`, and activates the draggable right-edge version switcher (`version-switcher.js`).

To deploy or update the current branch from the game repo:

```bash
npm run deploy:demo -- --dev
```

## Native Releases

- Signed Android Dev-Debug APK, Release APK/AAB, and iOS Xcode builds live in the private source repo releases (`gcerkez/SummitSeige`).
