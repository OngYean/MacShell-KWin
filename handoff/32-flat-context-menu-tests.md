# Right-click menus get a flat, single-colour tint (2026-12-02)

`AGENTS.md` remains the authority. This file covers one feature request for branch `pending-test`.

**State: written as a `wip` commit on `pending-test`. qmllint shows no new findings; not run in Plasma or Hyprland.**

| ID | Request (user's words) | Status |
| --- | --- | --- |
| F30 | change context menu's aesthetics so that it 1:1 matches that of macOS's; in particular, the semialpha background should be of a single color instead of slight gradient | change written, untested |
| F31 | make the top-bar dropdown menus flat too | change written, untested (see [below](#f31-top-bar-dropdown-menus)) |
| F32 | make the popovers flat too, just make sure the design matches apple's latest macOS | change written, untested (see [below](#f32-top-bar-popovers)) |

## The change

`MacShell/DockGlassPanel.qml` draws the Dock's hover label, the Dock icon's right-click menu, the desktop's right-click menu and the desktop sheets. A new `flat` property (default `false`) changes the `skin` canvas:

- **Tint:** one colour instead of the vertical gradient. The colour is the midpoint of the two gradient stops (dark `rgba(43,43,48, 0.54 × tintK)`, light `rgba(255,255,255, 0.40 × tintK)`; opaque fallback `rgb(44,44,48)` / `rgb(241,241,245)`), so the menu stays as light or dark overall as before.
- **Rim:** an even 1 px light hairline (dark 0.15, light 0.25 alpha) instead of a stroke that is brighter along the top and bottom.

`flat: true` is set on the Dock menu (`MacDock.qml`, `id: menu`) and the desktop menu (`Desktop.qml`, `id: dctx`). The hover label and the sheets are unchanged. The code is shared, so Hyprland gets this too.

## Decisions and limits

- **Only the fill and the rim changed.** Apple doesn't publish menu metrics. Row height (22 pt), padding (5 pt), text size (13 pt), the selection highlight and the corner radius stay as they were, because I could not measure a real Tahoe menu to check them. If something else looks wrong next to a real Mac, say which part, preferably with a screenshot.
- **The blurred backdrop is unchanged.** With "Liquid Glass" tips, the blurred backdrop still shows through, so the menu takes the colour of whatever is behind it, as it does on macOS. Only our tint is flat.
- The top-bar dropdown menus are drawn by other code (`MacBar.qml`, `GlassSlab` + `MenuBorder`) and are not affected.

## Test plan (Plasma; Hyprland the same)

1. Right-click a Dock icon, in light and in dark appearance → the menu's tint is even from top to bottom: no lighter top or darker bottom. The edge is an even thin line, no brighter top edge.
2. Right-click the empty desktop and a desktop icon → same as 1.
3. Repeat 1 with each Dock style (Appearance → Panels: Liquid Glass, KWin blur, Normal Blur) → flat in each; with Normal Blur the menu is opaque.
4. Hover a Dock icon → the hover label still has its gradient (unchanged on purpose).
5. Compare with a macOS menu side by side, if possible, and note any difference in colour, edge, highlight, spacing or corner radius.

## F31: top-bar dropdown menus

**State: written as a `wip` commit on `pending-test`. The shader compiles with `qsb --qt6` 6.12.1 (all six targets); qmllint shows no new findings in `MacBar.qml`; not run in Plasma or Hyprland.**

These menus are Liquid Glass drawn by `MacShell/liquidglass.frag`, not `DockGlassPanel`. They had three things that were not flat:

1. a "soft top sheen" in the shader that made the top of every glass panel lighter (light and dark mode)
2. a specular rim and border line lit from the top left (brighter at the top)
3. in dark mode, a dark overlay `Rectangle` that ran from `rgb(56,56,62)` at the top to `rgb(30,30,34)` at the bottom

The change:

- **Shader:** a new uniform `flatLight`, appended last after `flatInner` (unset = 0, so every other glass panel is unchanged). At 1 it drops the top sheen and uses the average of the directional terms all round: `spec` → 0.4 (the edge average of the old term), the border line's lit-side factor → 0.5.
- **`MacShell/liquidglass.frag.qsb` rebuilt** with `qsb --qt6` from PySide6-Addons 6.12.1, because the Nix setup does not install `qtshadertools` and the shell then copies this file. Before the edit, a rebuild of the old source had the same uniforms and code as the committed file; only the compiler version differed.
- **`MacBar.qml`:** `LGlass` gets `flatLight` (default 0) and passes it to the shader; `flatLight: 1` on `menuPop` (Apple menu, app and global menus), its submenus (`sub`) and `trayPop` (tray icon menus). Both dark overlays are now one colour, `rgba(43,43,48,0.36)`, the gradient's midpoint.
- Not changed: the popovers (Wi-Fi, Bluetooth, audio, calendar, Control Center, notifications, Spotlight, OSD), MacLock's own shader copy, `MenuBorder`.

**If the glass looks wrong everywhere after this** (black or missing panels): the shell probably loaded a stale or mismatched `.qsb`. Check that `~/.config/macbar/liquidglass.frag.qsb` (and the Dock's copy) matches the shipped one (the shell copies it at every start when no `qsb` is in `PATH`) and look for `[macbar-glass]` lines in the log.

### Test plan (Plasma; Hyprland the same)

1. Open the Apple menu, then File/Edit of an app with a global menu, in light and in dark appearance → the menu is evenly tinted top to bottom; the edge line is the same brightness all round (no brighter top-left).
2. Hover an entry with a submenu → the submenu looks the same as its parent menu.
3. Right-click a tray icon → its menu is flat in the same way.
4. Open Wi-Fi, the Control Center and Spotlight → they still have their lighter top and top-left rim (unchanged on purpose).
5. Glass everywhere (bar, Dock, widgets) still renders: no black or missing panels.

## F32: top-bar popovers

**State: written as a `wip` commit on `pending-test`. qmllint shows no new findings in `MacBar.qml`; not run in Plasma or Hyprland. The shader is the F31 one, so no new `.qsb`.**

`MacBar.qml`: `GGlass` gets the same `flatLight` property as `LGlass` (default 0) and passes it to the shader. `flatLight: 1` is set on:

- `GGlass`: sound (`volPop`), Wi-Fi (`wifiPop`), Bluetooth (`btPop`), the notification centre (`notifPop`), the Control Center's macOS-style background slab and its Wi-Fi / Bluetooth pages (non-macOS style)
- `LGlass`: keyboard layout (`kbPop`) and calendar (`cal`)

None of these had a dark gradient overlay, and their non-Liquid fallbacks (KWin blur, plain) were already one flat colour, so the shader's top sheen and directional rim were all that needed changing.

Not changed: the Control Center's tiles, pills and buttons (each is its own small glass slab), Spotlight (its dark `veil` overlay is still a gradient), the OSD, the window switcher, the wallpaper picker, the notification popups and the menu bar strip.

**"Matches Apple's latest macOS":** I could not check this against a real Tahoe screen. My attempt to screenshot Control Center on the macOS dev box was stopped on a permission prompt, and Apple publishes no measurements for these panels. What was changed is the even lighting asked for. Corner radius (26), padding, blur strength and tile looks were left as they were. A side-by-side screenshot with macOS 26 is the way to find the rest.

### Test plan (Plasma; Hyprland the same)

1. Open each popover from the bar (sound, Wi-Fi, Bluetooth, keyboard layout, calendar/clock, notification bell), in light and dark appearance → evenly lit top to bottom; the edge is the same brightness all round.
2. Open the Control Center with `"ccStyle": "tiles"` (the default) and with `"ccStyle": "macos"` in `~/.config/macbar/settings.json` (no Settings switch exists; restart MacShell after editing); open its Wi-Fi and Bluetooth pages → the background and pages are evenly lit; the tiles look as before.
3. Spotlight and the volume / brightness OSD → unchanged.
4. Repeat 1 with the panels set to KWin blur (Appearance → Panels) → no change from before (those panes were already flat).
