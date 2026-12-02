# Right-click menus get a flat, single-colour tint (2026-12-02)

`AGENTS.md` remains the authority. This file covers one feature request for branch `pending-test`.

**State: written as a `wip` commit on `pending-test`. qmllint shows no new findings; not run in Plasma or Hyprland.**

| ID | Request (user's words) | Status |
| --- | --- | --- |
| F30 | change context menu's aesthetics so that it 1:1 matches that of macOS's; in particular, the semialpha background should be of a single color instead of slight gradient | change written, untested |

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
