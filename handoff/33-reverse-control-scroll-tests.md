# Reverse scrolling on controls (2026-12-02)

`AGENTS.md` remains the authority. This file covers one feature request for branch `pending-test`.

**State: written as a `wip` commit on `pending-test`. qmllint shows no new findings in `MacBar.qml` or `MacDock.qml`; not run in Plasma or Hyprland.**

| ID | Request (user's words) | Status |
| --- | --- | --- |
| F33 | add a toggle option in macshell settings to invert scroll direction for widget control i.e. scrolling down when the cursor hovers on the sound widget in control center should turn up the volume; the inverted direction should apply to all such widget controls at once | change written, untested |

## The change

- `MacBar.qml`: new saved setting `invertWidgetScroll` (default `false`, in `settingKeys`, reset by "Reset all settings"). New `wheelY(wheel)` returns `angleDelta.y`, negated when the setting is on. `wheelStep()` and every other vertical wheel handler on a control now read it:
  - `wheelStep()` users: the Control Center's Sound and Display tiles, the Control Center style sliders (`CCSlider`, also in the sound popover) and the bar's brightness icon;
  - the bar's volume icon, keyboard-layout item and workspace strip.
- `MacDock.qml`: Settings → Menu Bar → "Reverse scrolling on controls" switch, under "Submenus open to the side".

Not changed: the time/number picker (`Wheel.qml`), scrollable lists and the notification popup's sideways swipe. These scroll content, so they keep following the system's (natural) scrolling setting.

Qt already reverses `angleDelta` when the system's natural scrolling is on (`wheel.inverted`). This switch is applied on top of that, so with natural scrolling on, the switch turns the controls back to the traditional direction.

## Test plan (Plasma; Hyprland the same)

1. Switch off (default): scroll down over the Control Center's Sound tile → volume goes down, as before.
2. Switch it on in Settings → Menu Bar → scroll down over the Sound tile → volume goes up. Repeat on the Display tile, the sound popover's slider, the bar's volume and brightness icons, the keyboard-layout item (cycles the other way) and the workspace strip (moves the other way).
3. Restart MacShell → the switch is still on (`"invertWidgetScroll": true` in `~/.config/macbar/settings.json`).
4. Settings → Reset → the switch is off.
