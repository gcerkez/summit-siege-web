# Summit Siege — Web Testing Ground

Public browser testing ground for **Summit Siege** — a real-time 3D elevation-driven tower defense & siege strategy game by **JerryRigged Games** (built with React 19 + PixiJS 8).

## Play Online Now

- **Play on itch.io (Public Ad-Free Browser Release):** https://gcerkez.itch.io/summit-siege
- **Live Web Testing Ground (`main` / `v0.4.2`, Ad-Free Browser Build):** https://gcerkez.github.io/summit-siege-web/
- **Direct Dev Tools URL Toggle (`?dev=1`):** https://gcerkez.github.io/summit-siege-web/?dev=1
- **Game Page (JerryRigged Games):** https://jerryriggedgames.web.app/summit-siege.html
- **Direct Play / Home Screen Shortcut:** https://jerryriggedgames.web.app/play/summit-siege/

> **Latest Highlights (`v0.4.2`):** **12 Floating Realm Overseers** across **5 Realm Packs**, **14 Worlds**, and **47 handcrafted stages**; **19 base towers**, **31 hybrid fusions**, and **Lv5–Lv8 Ascension Relay Overmerge (`★I–★V`)**; patrolling guard drones & auto-send reinforcements; 10 local battle save slots + Easy / God Mode options; smoother isometric camera & directional landmarks; and Google Play Games cloud saves on Android.

## Android Closed Beta (Google Play)

Test **Summit Siege** on Android across the 17 eligible Google Play countries *(Argentina, Australia, Brazil, Canada, India, Indonesia, Japan, Malaysia, Mexico, New Zealand, Philippines, Singapore, South Africa, South Korea, Taiwan, Thailand, and the United States)*:

1. **Join the Google Group (`summitsiegetesters@googlegroups.com`):** https://groups.google.com/g/summitsiegetesters
2. **Enroll as a Tester on Google Play:** https://play.google.com/apps/testing/com.summitsiege.game
3. **Install on Android (Google Play):** https://play.google.com/store/apps/details?id=com.summitsiege.game

*(Use the same Google account in Google Groups and the Play Store. Full beta guide: https://jerryriggedgames.web.app/summit-siege.html#android-beta)*

## Developer Tools & Branch Previews

- **URL toggle (`?dev=1`):** Append `?dev=1` to any demo URL (for example, https://gcerkez.github.io/summit-siege-web/?dev=1) to enable the **Dev** tab inside Settings (stage unlocks, tower overrides, gold/terra/crystal grants, and save reset). Developer builds deployed with `--dev` also enable Dev Tools automatically.
- **Branch previews:** Whenever a feature or dev branch is deployed via `npm run deploy:demo`, it publishes under `branches/<slug>/`, shares `/assets/` with root via `<base href="../../">`, and activates the right-edge version switcher (`version-switcher.js`).

To deploy or update the current branch from the private source repository (`gcerkez/SummitSiege`):

```bash
npm run deploy:demo -- --dev
```

## Support, Privacy & Native Releases

- **Privacy Policy:** https://jerryriggedgames.web.app/summit-siege-privacy.html
- **Report Issues / Feedback:** https://github.com/gcerkez/summit-siege-web/issues
- **Native Releases (Android APK/AAB, iOS IPA/Xcode):** Published in the private source repository (`gcerkez/SummitSiege`).

## More from JerryRigged Games

- **JerryRigged Games Hub:** https://jerryriggedgames.web.app/
- **VoidRunner Squadron:** [Game Page](https://jerryriggedgames.web.app/voidrunner-squadron.html) · [Play on itch.io](https://gcerkez.itch.io/voidrunner-squadron) · [Web Testing Ground](https://gcerkez.github.io/voidrunner-squadron-web/) · [Android Closed Beta Group](https://groups.google.com/g/voidrunnertesters)
- **ComboCrush: Combo Blast:** [Game Page](https://jerryriggedgames.web.app/combocrush.html) · [Play on itch.io](https://gcerkez.itch.io/combo-crush) · [Google Play](https://play.google.com/store/apps/details?id=com.combocrush.game) · [Web Demo](https://gcerkez.github.io/combocrush-web/)
