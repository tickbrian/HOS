# HOS — Health Operating System

Release: 1.3.0

Local-first, mobile-first progressive web app. No framework, build step, external API, analytics, account, or subscription. Default program: Strength V3. This folder contains **only app code and generic program defaults**; your private history is supplied separately.

## Install on iPhone (GitHub Pages)

1. On a computer, unzip the HOS app package. Create a new GitHub repository (for example `hos-app`). A public repository is the simplest GitHub Pages option. The app code and generic workout plan will be public; **never upload the private history JSON or any backup/export**.
2. Upload the contents of the `hos-app` folder to the repository root (`index.html`, `style.css`, `data.js`, `app.js`, `manifest.webmanifest`, `sw.js`, and both PNG icons). `README.md` is optional. Do not upload a nested folder unless you configure Pages accordingly. Commit the files.
3. In the repository's Settings → Pages, choose Deploy from a branch, then `main` and `/ (root)`, and save. Once Pages publishes the site, use the HTTPS URL shown in Settings → Pages (usually `https://YOUR-USERNAME.github.io/hos-app/`). No GitHub account or repository has been created by this package.
4. On your iPhone, open that URL in Safari. Tap Share (or the Share command in the browser menu) → Add to Home Screen. If offered, keep Open as Web App enabled. Tap Add. Launch the home-screen icon while online so the offline cache can initialize.
5. In the installed HOS app, open the top-right Settings gear → Import historical data / restore backup. Select the separate `HOS-private-history.json` file from Files. Review the import confirmation. Import **inside the installed app** rather than assuming Safari's browser-tab storage will carry over.
6. Go to Trends → All to see imported history. Inspect History → Imported context to see the starting-weight discrepancy and uncertain entries. Keep the original private JSON and export a full backup after import.

## Run on a computer first

From inside the unzipped `hos-app` folder, run `python -m http.server 8000` (or `python3 -m http.server 8000`) and open `http://localhost:8000` in a normal desktop browser. A supported localhost origin enables the service worker. A phone opening a computer's non-HTTPS LAN IP will not have all PWA features. You can also open `index.html` directly for a limited desktop preview, but file-origin storage and offline caching are not reliable. This package does not deploy the app or create a public URL.

## Daily use

- Home: today's strength/cardio, morning weigh-in, quick links.
- Train: Strength or Cardio. Tap Start workout, expand the exercise, enter actual reps and weight, optional reps in reserve (RIR), and tap the checkmark. The rest timer starts automatically. You may change order, add or remove sets, substitute or skip remaining sets, or finish early. Workout changes don't alter the permanent template. Edit templates in My programs. Exercise library includes 59 exercises, custom entries, muscle classifications, form cues and alternatives.
- Trends: select range and exercise; compare logged max weight, reps, load volume, estimated 1RM (up to 12 reps), direct and secondary muscle sets, exposure days, training intervals, current plan comparison, body weight/7-day rolling average, cardio and records. No estimates are substituted for missing historical reps. Direct and secondary set counts are not equivalent measures of muscle stimulus.
- History: calendar, individual workout details, editing/deleting historical entries, and imported context notes. Some migrated sessions have no detailed sets, and are counted as sessions but not set volume.
- Spruce: generate a daily, weekly, monthly, progression, muscle balance, body recomposition, complete history, or custom date-range report; copy it and paste it into your existing HOS ChatGPT chat. No automatic ChatGPT integration or external data transmission. A share sheet may be available on supported devices.
- Settings: choose light/dark, presets, custom colors, cardio target, sound and wake-lock preference. Export complete JSON backups, restore backups, merge historical import, export CSV, erase local records.

## Data and limitations

Storage is local to the browser origin and device, not cloud-synchronized or encrypted by HOS. Export backups often, especially before switching hosting URLs, clearing website data or uninstalling. Historical imports merge by stable ID; a full backup restore replaces the existing dataset after confirmation. Never publish private exports or backups. The app does not collect or transmit health data. The static host may receive ordinary page request metadata. Clipboard, share sheets, vibration, sound and screen wake lock depend on browser permissions/platform. Rest timers use timestamps to survive suspension; no guarantee of alerts when the app is closed. The app does not provide medication or peptide tracking, push notifications, Apple Health, integrated AI or nutrition/sleep/hydration modules in this release. Progression prompts are optional and based on recorded sets and RIR, not a medical assessment. Suggested increments are generic defaults; adjust to your equipment and recovery.

## Validation status

JavaScript syntax checks and a Node VM test harness passed for all six screens (five tabs plus Settings), all Trends views, set logging/finish and rest timestamp, persistence writes, import validation and sample analytics, program/library rendering, report generation and backup validation. Full browser navigation was blocked by environment policy, so actual browser interaction, service worker offline behavior, iPhone safe areas, clipboard/share, wake lock and sound still require device testing. First launch is a beta-quality build; keep your existing records until you confirm reliable logging and backup restoration on your iPhone.

## Release 1.3.0

- Weekly training totals and muscle overview appear above daily training/cardio.
- Strength V4.0 is available as an optional program, with 33 exercise slots and 66 working sets; schedule it in My programs. January 4, 2027 is the suggested effective date. Existing programs, history and per-date overrides remain intact.
- Completed workouts can carry exercise selection, order, set count and rep/rest targets forward to the matching weekday in the same activation period. Mark atypical sessions temporary. Historical sessions are not rewritten or automatically inferred as templates. Incomplete or skipped sessions do not become templates.
- Independent left/right rep entry for unilateral exercises and hammer curls. Previous logs keep their original conventions; the weaker side governs progression while both sides contribute to volume. Smith plate-per-side variants store the optional starting resistance on each set. Unknown bar resistance means plate-only volume, explicitly labeled. Legacy Smith entries are retained.
- Rest intervals in current plans clamp to 120–180 seconds. Two-tone completion signal retries when foreground audio resumes; iOS background audio depends on the operating system. Explicit edits to future sets are not overwritten by earlier set logging.
- Failed workout completion and program activation writes do not show a success or discard the active data. Retry or export a full backup if storage is unavailable. Before updating on a device, finish the current workout and export a private backup; do not upload backups to the public repository.
