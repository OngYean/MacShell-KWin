# Layered state writes during startup (2026-12-03)

`AGENTS.md` remains the authority. This handoff records a follow-up bug fix to F34 on branch `pending-test`.

**Status: fixed and exercised in the live Plasma/KWin session via the Nix dev shell on 2026-12-03. The packaged service was temporarily replaced with `nix develop --command qs -p ./MacShell`; the dev service is left running until the next rebuild/session change.**

## Cause and fix

The user supplied a valid 9-entry list. Live logs proved `LayeredJson` read both config and state layers as arrays and merged 9 entries. However, the `loaded(var)` signal delivered the JS array to `MacDock.qml` as a QML `QVariantList`-backed object (`typeof === "object"`, `Array.isArray() === false`, `length === 9`). The Dock handler's strict `Array.isArray(a)` check silently rejected it and retained `defaultPinned`.

`MacDock.qml` now normalizes an array-like signal value through JSON serialization before checking `Array.isArray()` and assigning `root.pinned`. The exact loaded JSON was confirmed in the dev log. On restarting the source-based dev shell after the fix, `Configuration Loaded` appeared with no `ignoring non-array pinned.json value` warning. The explicit `Component.onCompleted: reload()` calls added during the first attempted fix were removed: Quickshell `FileView` preloads by default.

The preceding fix in this same change also addressed a separate startup race: saves before the two initial layer reads finish are queued; after both finish, the save is diffed against the declared layer and written without emitting stale loaded data over the user's edit. This protects pins and other settings when an edit happens during startup.

## Validation

- `node nix/test-layered-json.js` — pass.
- `node nix/test-dock-folders.js` — pass.
- `git diff --check` — pass; QML diagnostics report no issues.
- Live Plasma/KWin: verified declared and mutable pins each load as arrays, merge to 9 entries, and the handler no longer rejects the QVariantList after normalization. The dev service started and reached `Configuration Loaded` without the previous warning. Visual inspection of every app icon is still needed; several supplied IDs may not map to installed desktop entries.

The Nix dev service `macshell-dev.service` is running the source tree and the packaged `macshell.service` is stopped, per the user's instruction to temporarily replace the package until the next Nix rebuild. To restore the packaged service: `systemctl --user stop macshell-dev.service && systemctl --user start macshell.service`.
