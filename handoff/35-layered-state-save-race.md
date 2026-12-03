# Layered state writes during startup (2026-12-03)

`AGENTS.md` remains the authority. This handoff records a follow-up bug fix to F34 on branch `pending-test`.

**Status: fix written; validation pending. No Plasma or Hyprland runtime test has been run.**

## Cause and fix

`LayeredJson.save()` previously saved immediately even when the declared and mutable `FileView`s had not both finished their first read. A subsequent `settle()` could deliver the stale loaded value to the owner, overwriting a change made during startup; the save could also calculate its diff before the declared layer was known. This affected pinned apps (`MacDock.qml`) and every setting backed by `LayeredJson.qml`, not only the Dock.

`LayeredJson.qml` now holds the latest save until both first reads finish, diffs it against the resolved declared layer, writes it to state, and does not emit a stale `loaded` value over the pending user edit.

A related async fallback race existed for notes and reminders: on missing state files, `ExtraWidgets.qml` could seed state from the declared file before that separate read had finished, losing declared text. Seeding now waits until the declared file has either loaded or failed, then uses its contents or the existing sample.

## Validation to run

- `node nix/test-layered-json.js`
- `sh nix/test-macshell.sh`
- Run the QML lint/test setup available in this checkout.
- In Plasma, reload immediately after changing/reordering pinned apps and confirm `~/.local/state/macdock/pinned.json` persists; also exercise an early-startup setting edit and notes/reminders with declared files.

Syntax and local tests are not a substitute for the Plasma runtime checks. No session files or services were changed.
