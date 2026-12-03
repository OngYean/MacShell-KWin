# Layered state writes during startup (2026-12-03)

`AGENTS.md` remains the authority. This handoff records a follow-up bug fix to F34 on branch `pending-test`.

**Status: fix written; validation pending. No Plasma or Hyprland runtime test has been run.**

## Cause and fix

The reported symptom was specifically that `pinned.json` was ignored on every start, both from `~/.config` and `~/.local/state`. Inspection found that `LayeredJson.qml` never explicitly called `reload()` on either `FileView`. Its first load was therefore not reliably initiated, leaving `MacDock.qml` on the built-in `defaultPinned` list. Both layered file views now explicitly reload on component completion. The four notes/reminders file views now do the same, so their declared text and missing-state fallback are actually read.

The preceding fix in this same change also addressed a separate startup race: saves before the two initial layer reads finish are queued; after both finish, the save is diffed against the declared layer and written without emitting stale loaded data over the user's edit. This protects pins and other settings when an edit happens during startup.

## Validation to run

- `node nix/test-layered-json.js`
- `sh nix/test-macshell.sh`
- Run the QML lint/test setup available in this checkout.
- In Plasma, verify a valid custom `pinned.json` is loaded from each layer independently (`~/.config` and `~/.local/state`), then change/reorder pins, restart and confirm persistence. Also exercise an early-startup setting edit and notes/reminders with declared files.

Syntax and local tests are not a substitute for the Plasma runtime checks. No session files or services were changed.
