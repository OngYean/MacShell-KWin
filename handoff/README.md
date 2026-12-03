# Agent handoff index

These handoffs let an agent start from the repository without access to the original conversation. Each brief is self-contained: an agent may receive just its assigned file and still have the project goal, constraints, current state and task.

## Start here

1. Read the repository's `AGENTS.md`. It is the project authority for goals, milestones, acceptance criteria and safety rules. It is user-provided and tracked; **do not overwrite, move or delete it**.
2. Read exactly one task brief below. Do not assume another agent's findings or session context.
3. Verify the current repository state and re-check any upstream `master` references against the target release before relying on them.

## Task briefs

- [`00-project-state.md`](00-project-state.md) — self-contained baseline and milestone status.
- [`01-global-menu.md`](01-global-menu.md) — KDE AppMenu/D-BusMenu research and proof-of-concept plan.
- [`02-kwin-backend.md`](02-kwin-backend.md) — window, workspace, output and capture backend research.
- [`03-plasma-poc.md`](03-plasma-poc.md) — safe minimal top-panel/dock test plan and current Plasma session results.
- [`04-nix-and-install.md`](04-nix-and-install.md) — current Nix baseline and future KWin-aware deployment work.
- [`05-kwin-port.md`](05-kwin-port.md) — what the `kwin-port` branch implements (compositor facade, KWin bridge, global menu, Nix), decisions and known gaps.
- [`06-kwin-testing-guide.md`](06-kwin-testing-guide.md) — **start here to test the port**: step-by-step runbook with approval gates and the acceptance-criteria results table.
- [`07-kickoff-prompt.md`](07-kickoff-prompt.md) — ready-to-paste first message for the agent on the Plasma host.
- [`08-plasma-fixes-tests.md`](08-plasma-fixes-tests.md) — what to test for the six fixes on branch `kwin-plasma-fixes` (bar background, force blur, brightness, notifications, wallpaper sync, menu icons).
- [`09-fork-credits-readme.md`](09-fork-credits-readme.md) — branch `fork-credits-readme`: licence and credits, the Plasma-focused README, the update check, the branch layout and open licensing items.
- [`10-replace-wallpaper-splash-tests.md`](10-replace-wallpaper-splash-tests.md) — branch `kwin-replace-wallpaper-splash` (from `fork-credits-readme`): MacShell draws the wallpaper and ends the login splash when `plasmashell` isn't running. The first step towards dropping `plasmashell`.
- [`11-kwin-blur-tests.md`](11-kwin-blur-tests.md) — the "Use KWin's blur" option: every glass surface becomes a see-through tint with KWin's blur behind it. Design decisions and test plan.
- [`12-replace-default-tests.md`](12-replace-default-tests.md) — replacing `plasmashell` is the default launch (`macshell-session start`, Home Manager `mode = "replace"`), running side by side is `coexist`. How login skips `plasmashell`, the fallback, and the test plan.
- [`13-magic-lamp-tests.md`](13-magic-lamp-tests.md) — branch `kwin-magic-lamp`: KWin's Magic Lamp minimizes windows into their Dock icon instead of towards the pointer (bridge anchor surfaces + `set_minimized_geometry`). How it works and the test plan.
- [`14-sharp-bar-icons-tests.md`](14-sharp-bar-icons-tests.md) — on `pending-test`: the menu bar's icons stay sharp at any UI scale, bar height and display scale. Cause, fix and test plan.
- [`15-plasma-test-report.md`](15-plasma-test-report.md) — the six bugs (B1–B6) and eight feature requests (F1–F8) from the user's Plasma 6.8 test without `plasmashell` on 2026-11-10, with each item's status, cause, change and test steps.
- [`16-blur-panels-report.md`](16-blur-panels-report.md) — **the current work list**: the next test's five bugs (B7–B11: Dock size freeze, KWin blur out of place, the Dock's blur re-rendering, a yellow tint, a duplicate setting) and three requests (F9–F11: blur and transparency per panel, a custom title without a window), with cause, change and test steps. Also B13 and F14 (2026-11-13): the Dock's blur re-rendering on right-click, and a blur choice of their own for the Dock's labels and menu.

- [`17-per-screen-tests.md`](17-per-screen-tests.md) — on `pending-test` (2026-11-12): desktop widgets on any screen (B12) and a title and menu per screen (F12); from 2026-11-13 also one popover or menu at a time on all screens (F13). Design, limits and test plan.

- [`18-lock-screen-tests.md`](18-lock-screen-tests.md) — on `pending-test` (2026-11-16): MacLock as the screen KDE's locker shows (F15). KDE keeps the locking and the password check; a Plasma/Shell package and `programs.macshell.lockScreen` switch the look. Routes considered, design, test plan and limits.

- [`19-memory-report.md`](19-memory-report.md) — on `pending-test` (2026-11-16): where the Quickshell process's memory goes (B14, read from the code, not measured) and three changes: one decoded wallpaper per screen, overlay backdrops loaded on demand and a bar window that is short at rest (the last two under KWin only). Measuring commands and test plan.

- [`20-dock-folders-tests.md`](20-dock-folders-tests.md) — on `pending-test` (2026-11-16): folders pinned to the Dock next to the Trash, from Settings or from Dolphin's right-click menu, opening as a grid of their newest items (F16). How it works, limits and test plan.

- [`21-desktop-peek-tests.md`](21-desktop-peek-tests.md) — on `pending-test` (2026-11-16): an option that makes a click on the empty desktop toggle KWin's Peek at Desktop (F17). What KWin does with MacShell's windows, limits and test plan.

- [`26-dock-window-dots-tests.md`](26-dock-window-dots-tests.md) — on `pending-test` (2026-11-18): one dot per open window (up to three) under a Dock icon, on by default (F26). How it counts, limits and test plan.

- [`27-geometry-flood-tests.md`](27-geometry-flood-tests.md) — on `pending-test` (2026-11-25): MacShell stuttered while animated Proton launchers ran (B17). Cause: the bridge sent up to 40 window lists a second for windows whose geometry changes every frame. Geometry-only changes now go out at most 4 times a second. How it was diagnosed, limits and test plan.

- [`28-ipc-toggle-tests.md`](28-ipc-toggle-tests.md) — on `pending-test` (2026-11-26): `controlcenter open` and `notifications open` no longer close an open panel, `controlcenter close` no longer closes other popovers, and `notifications toggle` is new (F27). The IPC audit, change and test plan.

- [`29-unlock-wallpaper-tests.md`](29-unlock-wallpaper-tests.md) — on `pending-test` (2026-11-27): without `plasmashell`, the wallpaper took a few seconds to come back after unlocking (B18). The recreated wallpaper windows decoded the photo again because Qt had dropped its unused copy. Hidden per-screen copies now keep it decoded. B5 (why the windows are made again) stays open. Cause, measurements and test plan.

- [`30-dock-menu-freeze-tests.md`](30-dock-menu-freeze-tests.md) — on `pending-test` (2026-11-27): while a Dock icon's right-click menu or a folder's stack is open, the magnification holds still, so the menu no longer slides with its icon as the pointer moves (F28). The change, limits and test plan.

- [`31-notif-swipe-tests.md`](31-notif-swipe-tests.md) — on `pending-test` (2026-11-27): a notification popup can be swiped off to the right (pointer drag or two-finger touchpad swipe) to dismiss it (F29). The change, limits and test plan.

- [`32-flat-context-menu-tests.md`](32-flat-context-menu-tests.md) — on `pending-test` (2026-12-02): the Dock's and the desktop's right-click menus get one flat tint and an even rim instead of a gradient, as on macOS (F30); the top-bar dropdown menus get even lighting and a flat dark tint (F31, with a rebuilt Liquid Glass shader); so do the top-bar popovers and the Control Center's background (F32). The changes, limits and test plans.

- [`33-reverse-control-scroll-tests.md`](33-reverse-control-scroll-tests.md) — on `pending-test` (2026-12-02): a Settings → Menu Bar switch reverses the scroll direction of every scrollable control (volume, brightness, keyboard layout, workspaces) at once (F33). The change, limits and test plan.

- [`34-state-settings-tests.md`](34-state-settings-tests.md) — on `pending-test` (2026-12-03): MacShell writes every setting to `~/.local/state` and reads `~/.config` underneath as a declared (Nix) layer, the state copy winning key by key; only keys changed from their declared value or default are saved (F34). **Supersedes the `~/.config/mac*` paths in older briefs**: read them as `~/.local/state/mac*` for writes. The rule, change, limits and test plan.
- [`35-layered-state-save-race.md`](35-layered-state-save-race.md) — on `pending-test` (2026-12-03): fixes Dock pins being ignored from both config and state. `LayeredJson.loaded(var)` delivers arrays as QVariantList-backed objects, so `Array.isArray()` rejected them; MacDock now normalizes the list at the signal boundary. Verified in the live Plasma dev shell; dev service remains active in place of the packaged service until the next rebuild/session change.

- [`22-install-pkgbuild-tests.md`](22-install-pkgbuild-tests.md) — on `pending-test` (2026-11-16): installing without Nix (F18): top-level CMake install rules, `install.sh`'s KDE Plasma mode and `--uninstall`, `packaging/arch/PKGBUILD`, `macshell-session autostart`. What was and was not verified, decisions and test plan.

- [`23-apple-menu-tests.md`](23-apple-menu-tests.md) — on `pending-test` (2026-11-16): the top-left menu's items can be arranged, removed, given a command of their own and added to (F19); Recent Items and Force Quit are new. How it works, limits and test plan.

- [`24-plasma-report-3.md`](24-plasma-report-3.md) — on `pending-test` (2026-11-17): six items from the user's next Plasma test: the lock screen on MacShell's main display (F20), KDE's lock wallpaper kept the same as MacShell's (B15), Magic Lamp no longer switching to the app's icon during a restore (B16), the folder stack as macOS's fan with a faster listing (F21), Recent Items and Force Quit following "Submenus open to the side" (F22), a white battery icon (F23), and the Dock menu's pointer near its left end (F24). Causes, decisions and test plan.

- [`25-optional-features-tests.md`](25-optional-features-tests.md) — on `pending-test` (2026-11-17): optional programs (kdialog, cliphist, …) as a choice in every way of installing (F25): `programs.macshell.features.*` in the Home Manager module, described `optdepends` in the PKGBUILD, questions in `install.sh`. The feature list, decisions and test plan.

## Update (2026-12-03, branch `pending-test`)

The user reported that Dock pins reset on reload after F34. In the live Plasma session, the dev run confirmed both layers loaded and merged to the supplied 9-entry array, but QML signal delivery made the handler receive a QVariantList-backed object for which `Array.isArray()` was false; this caused fallback to `defaultPinned`. MacDock normalizes the value before assignment. Node tests pass and the source-based dev shell reached `Configuration Loaded` without the rejection warning. See [`35`](35-layered-state-save-race.md). The packaged service is stopped while the transient dev service runs, as authorized by the user.

## Update (2026-11-17, second, branch `pending-test`)

The user asked for the optional dependencies to be a choice in every packaging route. It is F25 in [`25-optional-features-tests.md`](25-optional-features-tests.md). Written, pushed as `wip` commits, untested; the Nix module has not been evaluated anywhere.

What changed for anyone reading older briefs:

- A new optional program goes into three lists: `features` in `nix/home-manager.nix`, `optdepends` in the PKGBUILD and `kde_features` in `install.sh`. `sh nix/test-install.sh` fails when they disagree.
- `install.sh`'s KDE part now installs distribution packages, but only those of the optional features the user says yes to. Older briefs that say it installs none predate this.
- `file` is no longer on the Nix wrapper's `PATH` ([`20`](20-dock-folders-tests.md) said it was): it is the switch `features.fileIcons`, on by default.

## Update (2026-11-17, branch `pending-test`)

The user tested the branch in Plasma and sent seven items. They are F20 to F24, B15 and B16 in [`24-plasma-report-3.md`](24-plasma-report-3.md). Written, pushed as `wip` commits, untested.

What changed for anyone reading older briefs:

- The report shows that MacLock as KDE's lock screen, Magic Lamp into the Dock (window cells included), the folder stack and Recent Items run in Plasma. The briefs that say "nothing has run in Plasma" for those ([`13`](13-magic-lamp-tests.md), [`18`](18-lock-screen-tests.md), [`20`](20-dock-folders-tests.md), [`23`](23-apple-menu-tests.md)) predate it; their numbered tests have still not been reported one by one.
- The folder stack is a fan drawn by its own item in `MacDock.qml` (`fan`, `ui.menuFan`), not tiles in the menu's bubble.
- MacShell now writes to a file KDE owns, `kscreenlockerrc` (the lock wallpaper), through `MacShell/assets/lock-wallpaper.sh`, and only while MacLock is KDE's lock screen.
- KDE draws its lock wallpaper under MacLock; the view is not black behind it, as [`18`](18-lock-screen-tests.md) said.

## Update (2026-11-16, sixth, branch `pending-test`)

The user asked for a customizable top-left menu with Recent Items and Force Quit. It is F19 in [`23-apple-menu-tests.md`](23-apple-menu-tests.md). Written, pushed as `wip` commits, untested.

What changed for anyone reading older briefs:

- The Apple menu is no longer a fixed list in `menuModelFor`: it is built from `appleMenuItems` (`MacShell/AppleMenu.js`). A new built-in item needs an id in `AppleMenu.builtin`, a name in `AppleMenu.names` and a case in `appleItem()` in `MacBar.qml`.
- `setAppleMenu()` asks for the save itself: the bar's settings signature is `String(value)` per key, which cannot see a change inside a list of objects.
- `runEntry()` in `MacBar.qml` now records the application in `recentApps`.

## Update (2026-11-16, fifth, branch `pending-test`)

The user asked for the install script to fit the port, and for a PKGBUILD. It is F18 in [`22-install-pkgbuild-tests.md`](22-install-pkgbuild-tests.md). Written, pushed as `wip` commits, untested on Linux.

What changed for anyone reading older briefs:

- `install.sh` is no longer only the Hyprland installer: in a Plasma session (or with `--kde`) it installs this port through the new top-level `CMakeLists.txt`. Older briefs that say "do not run install.sh on Plasma" mean the Hyprland part, which is still below the new block.
- A file added to what gets installed outside Nix goes into `CMakeLists.txt` and into `kde_files` in `install.sh`; `sh nix/test-install.sh` fails when they disagree. `flake.nix` has its own install phase.
- `nix/macshell.sh` no longer fails without `MACSHELL_CONFIG`: it looks in `../share/macshell/shell` beside itself.
- `macshell-session` has one persistent command now, `autostart`. It is for installs outside Nix and refuses a Home Manager unit.
- The default branch does not have the port yet, so the `PKGBUILD` (and the README's `nix run github:...` lines) only work once `pending-test` is merged.

## Update (2026-11-16, fourth, branch `pending-test`)

The user asked for an option that toggles KWin's Peek at Desktop when the desktop is clicked. It is F17 in [`21-desktop-peek-tests.md`](21-desktop-peek-tests.md). Written, pushed as a `wip` commit and untested. The bridge did not change: the compositor facade now exposes the `showingDesktop` state the bridge already sent, and the capability `showDesktop`.

## Update (2026-11-16, third, branch `pending-test`)

The user asked for folders in the Dock that open like a macOS stack. It is F16 in [`20-dock-folders-tests.md`](20-dock-folders-tests.md). Written, pushed as `wip` commits and untested.

What changed for anyone reading older briefs:

- `~/.config/macdock/pinned.json` now holds folders too: an entry that starts with `/` (`MacShell/DockFolders.js`). Code that walks `pinned` must leave entries it does not know in place.
- The Dock's right-click bubble is a `Flow`, and its model has a third kind of entry, `tile` (an icon over a name), beside `item` and `sep`. `ui.openMenu(cell, model)` opens the bubble with any model.
- New IPC target `dock` (`pinFolder <path>`), and a KIO service menu installed by the `macshell` package (`nix/macshell-pin-folder.desktop`). The package's wrapper adds `file` to `PATH`.

## Update (2026-11-16, later, branch `pending-test`)

The user reported the Quickshell process at 700 MB+ and asked for the cheap fixes. It is B14 in [`19-memory-report.md`](19-memory-report.md), which lists the causes found in the code and what was and was not changed. Nothing was measured. The brief also corrects one thing the user was first told: closed overlay windows do not keep their textures (Quickshell destroys a hidden layer-shell window).

What changed for anyone reading older briefs:

- Every wallpaper Image decodes at `hub.wallpaperSize(screenName)` (`shell.qml`). A new Image that shows the wallpaper must use it too, or it costs another screen-sized copy; `node nix/test-wallpaper-size.js` checks the existing ones.
- Under KWin the bar's window is short while nothing is below the bar. Anything new that draws below the bar inside that window has to be added to `ui.below` in `MacBar.qml`, and must size itself from `ui.tallH`, not `ui.height`.
- Under KWin the app switcher, wallpaper picker, OSD and Spotlight load their glass backdrop when they open (`warmBackdrops`).

CI still does not run. Next: measure before and after and run the checks in [`19`](19-memory-report.md), then the lock screen plan in [`18`](18-lock-screen-tests.md).

## Update (2026-11-16, branch `pending-test`)

The user asked to theme Plasma's lock screen with MacLock, replacing Plasma's lock screen only if needed. It is F15 in [`18-lock-screen-tests.md`](18-lock-screen-tests.md). KDE's locker is not replaced: KWin has no `ext-session-lock`, so MacLock cannot lock a Plasma session itself, and swapping KDE's greeter binary was rejected as unsafe. Instead MacLock's UI is packaged as the lock screen of a Plasma/Shell package (`com.macshell.lock`, `packages.macshell-lock`), which KDE's locker loads when `programs.macshell.lockScreen = true` sets `PLASMA_DEFAULT_SHELL`. The option is off by default.

What changed for anyone reading older briefs:

- `MacLock/LockScreen.qml` no longer imports Quickshell. Its session-specific parts are in `Host.qml`, `Run.qml` and `JsonFile.qml`, with a KDE copy of each in `MacLock/kde/ui/`. This also changed the Hyprland path, which has no test machine.
- "KDE's lock screen is used" (briefs [`00`](00-project-state.md), [`05`](05-kwin-port.md)) still holds for the locker; only the screen it draws can now be MacLock's.
- New test: `sh nix/test-lock-screen.sh` (Qt's `qml` tool, offscreen), run by CI as an informational step.

Nothing has run in Plasma, and CI did not run for this push either (the account is still locked over billing): the user's rebuild will be the first build of `macshell-lock` and of the module change. Next: the test plan in [`18`](18-lock-screen-tests.md), starting with the windowed test, which locks nothing.

## Update (2026-11-13, branch `pending-test`)

The user reported that with KWin's blur chosen for the Dock, right-clicking a Dock icon still makes the Dock's blur re-render. It is B13 in [`16-blur-panels-report.md`](16-blur-panels-report.md): the limit B9 had left open (the right-click menu changed the blur's bounding box). The Dock now holds the box at its whole window (`holdRect` in `MacDock.qml`, one line). Checked with `qmllint` (syntax) only; not run in Plasma, and the extra GPU work it may cost is described there, not measured. Committed and pushed (`dc52473`, `2eac97a`, `83eddc5`).

The same day the user asked for extended screens to act as one working area: opening the Control Center on one screen closes the one open on another. It is F13 in [`17-per-screen-tests.md`](17-per-screen-tests.md): one popover or menu at a time across every screen's bar, Dock and desktop (`popWho` on the hub in `shell.qml`), and a click on another screen closes what is open. Committed as `wip(shell)` and pushed; checked with `qmllint` only, never seen on two screens.

Also that day: the Dock's hover labels and right-click menu got their own row under Appearance → Panels (zone `dockmenus`), apart from the Dock's. It is F14 in [`16-blur-panels-report.md`](16-blur-panels-report.md). Committed as `wip(dock)` plus a test commit and pushed; checked with `node nix/test-panel-look.js` and `qmllint` only.

## Update (2026-11-11, branch `pending-test`)

The user tested again and reported five bugs and three requests; [`16-blur-panels-report.md`](16-blur-panels-report.md) has them. Seven have code and one (the yellow tint with KWin's blur, B10) has a source-based diagnosis and three checks to run, with no code change. It is committed on `pending-test` (`0ed468c` to `329d6df`, then two docs commits) and pushed. Checked locally with `qmllint` (syntax) and `node nix/test-panel-look.js`; nothing has run in Plasma.

What changed for anyone reading older briefs:

- "Use KWin's blur" is no longer one switch. Each panel has its own blur choice and its own transparency under Settings → Appearance → Panels (`panelBlur`, `panelTint` in `~/.config/macdock/settings.json`; `hub.kwinBlurFor(zone)`, `hub.panelTint(zone)`). [`11`](11-kwin-blur-tests.md) describes the mechanism, which is otherwise unchanged; its "Following moves" paragraph is superseded by B8 in [`16`](16-blur-panels-report.md).
- `minimizedSnapshots` is gone: "Show window previews" (`showThumbs`) covers minimized-window pictures on KDE.

CI did not run for that push, nor for the one on 2026-11-10: GitHub refused to start the jobs because the account is locked over a billing issue. Nothing since `3a1e8a9` (2026-11-05) has been built by CI.

Next: get CI running again and re-run it, then run the tests in [`16`](16-blur-panels-report.md) on the Plasma host. B5 from [`15`](15-plasma-test-report.md) is still open.

## Update (2026-11-10, branch `pending-test`)

The user tested `pending-test` on a real Plasma 6.8 session without `plasmashell` and reported six bugs and eight feature requests. [`15-plasma-test-report.md`](15-plasma-test-report.md) is the work list and the test plan for them. Every item except B5 (slow return after unlocking, cause not found) now has a `wip` commit on `pending-test`. **The commits are local: not pushed, not run by CI, not run in Plasma.** The bridge is 0.3.0 (window pictures for the Dock), and that C++ change has not been compiled yet.

Next: push `pending-test`, read the CI result, then test on the Plasma host in the order given in [`15`](15-plasma-test-report.md).

## Update (2026-11-05, branches `kwin-magic-lamp` and `pending-test`)

Branches: `main` (`d53665e`) ← `kwin-plasma-fixes` ← `fork-credits-readme` ← `kwin-replace-wallpaper-splash` ← `kwin-magic-lamp`. All are in a straight line. `pending-test` is the staging branch for what still needs testing in Plasma before it goes into `main`. It holds every branch above, merged.

`kwin-magic-lamp` adds minimizing into the Dock (test plan: [`13`](13-magic-lamp-tests.md)). Bridge 0.2.0 builds layer-shell client code with `wayland-scanner` (new build inputs: `wayland-scanner`, `wlr-protocols`, `wayland-protocols`). The smoke test checks that KWin reports the registered rectangle as KWrite's `iconGeometry`. None of it has run in Plasma.

Committed straight to `pending-test`, on top of `kwin-magic-lamp`, so it is in no feature branch: the menu bar's icons stay sharp at any UI scale (test plan: [`14`](14-sharp-bar-icons-tests.md)). They were Canvas bitmaps stretched by the bar's `scale:` transforms, and Qt's Canvas didn't repaint on display-scale changes. Not run in Plasma or CI.

CI on `pending-test` passes at `3abdc32` (run `41991523455`). The Home Manager check had failed since `904342a`, on every branch, because Home Manager's `master` now stores `ExecStart` as a list. The check now takes both forms (`3abdc32`), and reports nix's own error in an annotation (`6917f87`). `kwin-magic-lamp` lacks both fixes, so its CI stays red. What the run shows:

- the bridge builds and links with the generated layer-shell code;
- against headless KWin 6.8.2, `--check` reports `icon_anchors=1`, and **KWin reports the rectangle the bridge registered as KWrite's `iconGeometry`**;
- the real bridge's messages, `iconAnchors` included, match the protocol;
- MacShell loads with the real and the fake bridge, and its only QML diagnostic is the old `Cannot open: file:///home/runner/.face`, so neither the Dock targets nor the new `Glyph` produce warnings;
- the Home Manager module evaluates with `mode=replace`, the drop-in and the fallback.

The animation and the icons' sharpness can only be judged in Plasma.

On the Plasma host, test from `pending-test`, in this order: [`08`](08-plasma-fixes-tests.md), [`09`](09-fork-credits-readme.md), [`10`](10-replace-wallpaper-splash-tests.md), [`12`](12-replace-default-tests.md), [`11`](11-kwin-blur-tests.md), [`13`](13-magic-lamp-tests.md), [`14`](14-sharp-bar-icons-tests.md). Start the agent there with [`07-kickoff-prompt.md`](07-kickoff-prompt.md), and commit fixes found in Plasma to `pending-test`.

## Update (2026-11-05, branch `kwin-replace-wallpaper-splash`)

Branches: `main` (`d53665e`) ← `kwin-plasma-fixes` (`701c526`) ← `fork-credits-readme` (`2644f5c`) ← `kwin-replace-wallpaper-splash`. The new branch is the newest and contains everything. Nothing has been merged into `main` since.

On 2026-11-05 the user decided that MacShell should run **without `plasmashell` by default**, for two reasons:

- MacShell's desktop layer takes the clicks meant for Plasma's desktop icons, so the two desktops can't share the screen.
- MacShell already covers most of the Plasma tray.

The branch adds three features towards that, all written on macOS without Nix, Quickshell or Plasma. **None has run in Plasma.**

1. **Wallpaper and login splash without `plasmashell`.** `MacShell/Wallpaper.qml` draws the wallpaper and sends KSplash's last stage. Test plan: [`10`](10-replace-wallpaper-splash-tests.md).
2. **Settings → Appearance → "Use KWin's blur".** Every glass surface becomes a see-through tint, and KWin blurs behind it (`GlassBlur.qml`, `BlurCollector.qml`). Test plan: [`11`](11-kwin-blur-tests.md).
3. **Replace is the default launch.**
   - `macshell-session start` replaces `plasmashell`, `coexist` runs MacShell side by side, and `stop` brings `plasmashell` back.
   - The Home Manager option `mode` defaults to `"replace"`. With `autostart` it skips `plasmashell` at login through a drop-in condition (never a mask), and `macshell-fallback.service` starts it again if MacShell keeps failing.
   - Test plan: [`12`](12-replace-default-tests.md).

Validation so far:

- `sh nix/test-macshell-session.sh` passes on macOS `sh` and `dash`.
- `git diff --check` is clean, and brace balance is unchanged in every edited QML file.
- qmllint, ShellCheck, Nix evaluation and the build were **not** run locally. The branch was added to the CI triggers so CI runs them on push. Its result: `https://api.github.com/repos/OngYean/MacShell-KWin/actions/runs?branch=kwin-replace-wallpaper-splash`.

On the Plasma host, test in this order: [`08`](08-plasma-fixes-tests.md) (still pending), [`10`](10-replace-wallpaper-splash-tests.md), [`12`](12-replace-default-tests.md), [`11`](11-kwin-blur-tests.md). What is still missing without `plasmashell` is listed in [`00-project-state.md`](00-project-state.md#current-state-2026-11-05).

## Update (2026-11-04, branch `fork-credits-readme`)

Branches: `main` (`d53665e`, with `kwin-port` merged) ← `kwin-plasma-fixes` (`701c526`) ← `fork-credits-readme` (`e4ac899`). All are pushed, and nothing has been merged into `main` since. `fork-credits-readme` is the newest branch and contains everything:

- the six untested Plasma fixes ([`08`](08-plasma-fixes-tests.md));
- the fork's licence and credits;
- the Plasma-focused `README.md`, whose list of changes from the original is now required by `AGENTS.md` §11 rule 15;
- the Software Update check pointing at `OngYean/MacShell-KWin`;
- the Apple logo trademark notice;
- the removal of leftover upstream files.

CI passes on `e4ac899`. None of it has run in Plasma. On the Plasma host, test from `fork-credits-readme` using [`08`](08-plasma-fixes-tests.md), then [`09`](09-fork-credits-readme.md).

## Update (2026-11-04, branch `kwin-plasma-fixes`)

The user reports the AppMenu export problem is fixed in their Plasma session and listed six remaining bugs. Branch `kwin-plasma-fixes` (from `main`, pushed to `origin`) has a `wip` fix for each one, written without Plasma. Test them with [`08-plasma-fixes-tests.md`](08-plasma-fixes-tests.md).

## Current state (2026-11-03, branch `kwin-port`)

The `kwin-port` branch (pushed to `origin`) implements Milestones 3–6 as `wip` commits. CI builds it and smoke-tests it against a headless KWin; it has not run in a real Plasma session. It adds the compositor facade (`MacShell/backends/compositor/`), the event-driven `macshell-kwin-bridge`, the real global-menu renderer in `MacBar.qml`, KDE session/service integration, and the Nix packaging (`macshell`, `macshell-kwin-bridge`, `macshell-session`, `homeManagerModules.macshell`). The next agent tests it in the Plasma session with [`06-kwin-testing-guide.md`](06-kwin-testing-guide.md), starting from [`07-kickoff-prompt.md`](07-kickoff-prompt.md). The section below is the state before that branch.

## Coordination state before `kwin-port` (2026-11-02)

- Repository: `MacShell-KWin`; current committed HEAD is `f9037d5` (`docs(handoff): refresh repository state references`). The source-audit baseline was `51db0bab6997da310d2aacfaa7084740ec44ad4a` (`Update MacShell files`); it is historical. Current POC and session-status edits are uncommitted.
- Workspace source is an upstream-derived MacShell checkout, not yet a KWin port. README identifies `0-ss/MacShell` as upstream. No separate, verified KWin fork or external Nix/Home Manager repository is present here.
- The user is now in a verified Plasma 6 Wayland session: KWin and plasmashell `6.8.2`, Qt `6.12.0`; `XDG_SESSION_TYPE=wayland`, `XDG_CURRENT_DESKTOP=KDE`. Do not change host config, switch sessions, install packages or run installers.
- The lock pins unstable Nixpkgs at `0bb2eedc20e4739f29e8045034f2828ad7054f8f` (2026-11-01), evaluating Quickshell `0.3.2` and KWayland `6.8.2`. The existing Hyprland shell was not built. On 2026-11-02, the diagnostic `kwin-backend-probe` built and ran in-session: KWin advertised Plasma Window Management v21 and AppMenu. With native-Wayland KWrite active (`org.kde.kwrite`), its AppMenu address appeared and the read-only `GetLayout` check retrieved 8 root items. A sanitized tree check counted 8 root / 132 total / 96 labeled items without printing menu text. The user confirms Plasma's native Global Menu widget displays KWrite's actual items. The isolated Quickshell renderer at `poc/global-menu/` loaded in bounded runs; its user visual verification and D-BusMenu Event/leaf activation tests remain pending. The active KWrite process maps Qt's `libqwayland.so`, not `libqxcb.so`; Xwayland remains untested. The user visually confirmed the separate basic panel/dock fixture on `eDP-1`, including disappearance on exit and no work-area shift.
- `install.sh` remains unchanged and Hyprland-specific. Do not treat it as a KWin installer.
- No production KWin backend or Global Menu renderer exists; no files under `MacShell/` or `MacLock/` have been ported. An isolated real-data Global Menu rendering POC exists at `poc/global-menu/`, but remains unverified visually and for Event/activation behavior. The basic layer-shell POC has user visual acceptance. Klassy remains unverified because KWin currently reports Breeze (`org.kde.breeze`). The C++ helper's Plasma Window Management access remains privileged, private/KWin-specific and version-coupled.

## Independent-work rules

- Each task brief states its permitted scope and expected output. Keep work within that scope; do not modify another lane's implementation or duplicate its investigation.
- Use the active Plasma session for reversible, manual tests. Do not change host configuration or persistent session settings. Separate verified facts, inferences, version-dependent behavior and open questions.
- Do not mark mock menus as Global Menu support. Plasma Window Management remains a privileged, desktop-only protocol despite the read-only diagnostic; do not wire it into ordinary Quickshell until the trust/access decision, version guards, and fallback are explicitly reviewed.
- Preserve KWin, Klassy/KDecoration3, plasmashell, native locking, notifications, tray ownership, KDE services and rollback paths. Never replace application decorations or run privileged configuration commands without explicit approval.
- For source edits, inspect existing code first, make minimal scoped changes, validate them, and state exactly what was and was not tested.
