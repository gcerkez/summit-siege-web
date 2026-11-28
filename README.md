# Summit Siege — Web Demo

Official public browser demo of **Summit Siege** (tactical 3D elevation-driven tower defense & siege game built with React 19 + PixiJS 8).

## Play Online Now

- **Live Build (`master` / `v0.3.1`):** https://gcerkez.github.io/summit-siege-web/
- **Live Build + Developer Tools (`?dev=1`):** https://gcerkez.github.io/summit-siege-web/?dev=1

> All `dev/0.3.1` changes (360° Wave Tower, Warlord conversion/slow/knockback tech, interactive 4-step tutorial, active-base puzzle sieges, graphics/animation/performance overhaul, and bug fixes) have been consolidated onto `master` and are served directly at the root URL above.

## Developer Tools & Branch Previews

- **URL toggle (`?dev=1`):** Append `?dev=1` to any demo URL (for example, `https://gcerkez.github.io/summit-siege-web/?dev=1`) to enable the **Dev** tab inside Settings (stage unlocks, tower overrides, gold/terra/crystal grants, and save reset).
- **Branch previews:** Whenever a feature or dev branch is deployed via `npm run deploy:demo`, it publishes under `branches/<slug>/` with `VITE_DEV_RELEASE=true` (Developer Tools enabled automatically), shares `/assets/` with root via `<base href="../../">`, and activates the draggable right-edge version switcher (`version-switcher.js`).

To deploy or update the current branch from the game repo:

```bash
npm run deploy:demo
```

## Native Releases

- Signed Android Release APK/AAB, Dev-Debug APK, and iOS Xcode builds live in the private source repo releases (`gcerkez/SummitSeige`).
