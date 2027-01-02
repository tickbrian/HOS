# HOS 1.4.1

HOS is an offline-capable training journal. It keeps your data in the current browser or installed web app. It does not sync your history between devices.

## Update an existing installation

Before updating, finish any active session. Use **Settings → Export full backup** and keep that file private. Keep the same GitHub Pages address and app icon. Open the installed HOS while online, choose **Settings → Check for updates → Update Now**, and check for version 1.4.1.

Your active plan stays selected. To switch, choose **Train → My programs → Strength V4.0 → Activate / schedule**. Choose an effective date. Existing workouts and overrides stay in place. Strength V4.0 has five lifting days and 66 working sets. Its two barbell bench sessions fall on Monday and Thursday. Machine abs are on Wednesday and Friday.

## Appearance

Choose **Settings → Appearance → Stealth → Apply theme** to use the new gunmetal finish. Weekly gains are mint green, and completion checks stay silver. Tap **All themes** to preview any of the 19 presets. Your existing colors stay active until you choose a theme. **Customize colors** lets you set weekly gains and completion checks separately. Enter a name to keep a copy under **Saved themes**.

**Light** and **Dark** recall your latest choices. **Auto** switches between them with your device. **Restore default** returns to Glacier Pro. Theme changes stay on this device and full backups include your preferences.

## Start on another phone

Open [HOS](https://tickbrian.github.io/HOS/) in Safari on iPhone or Chrome on Android. Use the browser's Home Screen or Install option, then open the installed icon before entering your information. Choose your units, coach, training days and starting program. Enter your own loads as you train.

**Settings → Invite a friend** displays the install link and QR code. **Train → My programs → Share program** creates a portable JSON template. It omits working weights, history, private notes and profile data. Review public exercise labels before sharing. Import the file using **Import a program**. It creates a separate copy. Activate it when ready. Never send anyone your full backup.

## Training tools

- Home displays weekly training, the workout with date controls, cardio, muscle balance and coach reports.
- Trends includes Log weight. Body shows the trend and measurements. Display and logging support kg or lb. Storage and CSV exports keep canonical pounds.
- A completed workout can carry routine changes forward to its next matching day. Mark exceptions temporary. History fills the prior sets. An explicit pre-workout weight takes priority.
- Log each side separately where shown. Both sides count toward volume. Smith exercises labeled plates per side use twice the entered load and include the configured starting resistance when known.
- Rest timers run for 120–180 seconds. When the OS suspends audio, the signal may be delayed until HOS is visible again. Use Settings to test the tone.
- The coach tab prepares reports that you can review and share manually. HOS never sends reports automatically.

## Hosting

Publish the app files together at the existing GitHub Pages root. No build step or dependencies are needed. Keep all backup files and private exports out of the repository. Use HTTPS or localhost to enable offline caching. A fresh browser origin has separate storage.
