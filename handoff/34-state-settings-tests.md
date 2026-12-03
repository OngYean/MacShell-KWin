# Settings saved to ~/.local/state, declared in ~/.config (2026-12-03)

`AGENTS.md` remains the authority. This file covers one feature request for branch `pending-test`.

**State: written as a `wip` commit on `pending-test`. `node nix/test-layered-json.js`, `sh nix/test-macshell.sh` and `sh nix/test-lock-screen.sh` (offscreen, local PySide6 runner) pass. qmllint shows no new errors (only Quickshell-unknown warnings). `LayeredJson.qml` was also run offscreen against real files with stand-in Quickshell modules. Nothing has run in Plasma or Hyprland.**

| ID | Request (user's words, shortened) | Status |
| --- | --- | --- |
| F34 | MacShell and all its components (MacDock, MacBar, …) should write config imperatively to `~/.local/state` instead of `~/.config`; when reading, `~/.local/state` takes priority over `~/.config`. Rationale: NixOS can declare config in `~/.config`, options not declared there are looked up in the mutable `~/.local/state`; some options (wallpaper, monitor config) are never meant for Nix | change written, untested |

## The rule

- **Declared layer**: `${XDG_CONFIG_HOME:-~/.config}/<app>/<file>`. MacShell never writes it, so a read-only Home Manager link works.
- **Mutable layer**: `${XDG_STATE_HOME:-~/.local/state}/<app>/<file>`, same relative path. Every write goes here.
- **Read**: two JSON objects merge key by key, the state copy winning (shallow: a nested map such as `panelBlur` is one value). A list (`pinned.json`) or text file (notes) is taken whole from state when present, else from `~/.config`.
- **Write**: only keys whose value differs from their base are saved. The base is the declared value, or the component's built-in default when nothing declares the key. Without that, the first whole-object save would copy every default into state, and a key declared in Nix later would never take effect. Saving a key back to its base removes it from the state file.
- Existing `~/.config` files from before this change are read as the declared layer: nothing to migrate.

## The change

- New `MacShell/LayeredJson.qml` (two FileViews, `loaded(value)`, `loadFailed()`, `save(value)`, `defaults`, optional `watch`) and `MacShell/LayeredJson.js` (the merge / diff rules, tested by `nix/test-layered-json.js`, added to CI).
- Switched to it: `MacBar.qml` (macbar and the inherited macdock look), `MacDock.qml` (settings, `pinned.json`, `macshell/displays.json`), `MacWidgets.qml`, `WindowDecor.qml` (`macbar/windecor.json`), `ClockApp.qml` (`macshell/clock.json`, read-only `components.json`), `Desktop.qml` (`desktop.json`, `desktop-colors.json`, `desktop-glyphs.json`, watched). MacBar, MacDock, MacWidgets and WindowDecor take their `defaults` snapshot in `Component.onCompleted`, before the files load.
- To `~/.local/state` only: the compiled `.qsb` shaders (macbar, macdock, macwidgets), Image-widget pictures, `notes.md` / `reminders.md` (a missing one is first filled from the `~/.config` copy), `maclock/settings.json` (written by MacDock, MacLock and the KDE lock screen), `macshell/wallpaper-video*` (`hypr-macshell/scripts/macshell-setwall.sh`, `macshell-dynwall.sh`, MacBar's stop script, MacLock).
- Shell readers merge with `cat <declared> <state> | jq -s 'add // {}'`: `MacLock/shell.qml` (`layers` / `j`), `MacDock.qml` lock pane, `hypr-macshell/scripts/macshell-wallpaper.sh`. `MacLock/kde/lockscreen/LockState.qml` has no jq: it prints both layers split by `@@layer@@` and merges in `layered()`. `nix/macshell.sh` reads `nativeText` from both files (state last), also in Nix's compact `"nativeText":true` form; `nix/test-macshell.sh` covers it.
- `MacInstaller/shell.qml`: theme from both layers, shader from the state dir. Settings → General → "Configuration" shows and opens `~/.local/state/macdock`. The "Pins are saved to …" label and its ru/es translations name the state path.
- Left in `~/.config`, only read: `macshell/env`, `maclock/sp_dc`.

## Limits

- `MacLock/LockScreen.qml` reads `clock.json` at `~/.local/state` relative to `$HOME` (`JsonFile` only takes a path below `$HOME`): with a non-default `XDG_STATE_HOME`, the lock screen shows no alarms. Marked `shortcut:`.
- A setting reset to "undefined = built-in default" (e.g. `appleMenuItems` via Reset) is not written, so a declared value wins over it. Marked `shortcut:` in `LayeredJson.js`.
- "Reset all settings" sets built-in defaults; where Nix declares another value, the reset value now lands in state and overrides it. To return to the declared values, delete the state file.
- A key removed from a map file (a folder colour cleared) comes back if the declared file has it.
- A malformed state file makes the shell readers (jq) fall back to `{}` for that file, declared values included; the QML side ignores just the bad layer.
- A video wallpaper picked before this change is not restored until picked again (its state file moved).

## Test plan (Plasma; Hyprland the same)

1. Start MacShell with no `~/.local/state/mac*`: everything looks as before (old `~/.config` files are read). Change the Dock size → `~/.local/state/macdock/settings.json` holds only `iconSize`. `~/.config/macdock/settings.json` is unchanged (`stat` its mtime).
2. Declare in Home Manager: `xdg.configFile."macdock/settings.json".text = builtins.toJSON { magnification = 2.0; };`, rebuild, restart MacShell → magnification is 2.0 (the link is read-only; no write errors in `macshell log`).
3. Change magnification in Settings → the state file gets `magnification`, the shell keeps it after restart (state wins). Delete that key → after restart, 2.0 again.
4. Pin and unpin apps → `~/.local/state/macdock/pinned.json`. Move desktop icons on two screens → `~/.local/state/macshell/desktop.json`, both screens agree. Set an alarm → `~/.local/state/macshell/clock.json`; lock (`lockScreen = true`) → the alarm shows.
5. Lock screen: change "Now Playing position" in Settings → `~/.local/state/maclock/settings.json`; lock → the slot is used. The lock screen's wallpaper, 24-hour clock and sounds follow MacShell's settings.
6. `nativeText`: turn "KDE's text rendering" on, restart via `macshell` → text uses the system rasterizer; declare it `true` in Nix and set it off in the shell → off wins.
7. Notes widget: with `~/.config/macwidgets/notes.md` present and no state copy, the widget shows it; editing writes `~/.local/state/macwidgets/notes.md`.
8. `find ~/.config/mac* -newer /tmp/marker` after a session of changes (create the marker at login) → nothing.

Rollback: `git revert` the commit; the old code reads `~/.config` again (changes made in the meantime stay in `~/.local/state` and are ignored).
