// test-layered-json.js — checks MacShell/LayeredJson.js (declared settings in ~/.config, the shell's own in ~/.local/state).
//   node nix/test-layered-json.js            (no Qt, Plasma or Nix needed)
const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const src = fs.readFileSync(path.join(__dirname, "../MacShell/LayeredJson.js"), "utf8").replace(/^\.pragma .*$/m, "");
const lib = {};
vm.runInNewContext(src + "\nout.merge = merge; out.diff = diff;", { out: lib });
const eq = (a, b, m) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), b, m);

eq(lib.merge({ a: 1, b: 2 }, { b: 3, c: 4 }), { a: 1, b: 3, c: 4 }, "state wins key by key, declared keys stay");
eq(lib.merge({ a: 1 }, undefined), { a: 1 }, "no state file: the declared one");
eq(lib.merge(undefined, { a: 1 }), { a: 1 }, "no declared file: the state one");
eq(lib.merge({ m: { x: 1, y: 2 } }, { m: { x: 5 } }), { m: { x: 5 } }, "a nested map is one value: taken whole");
eq(lib.merge(["firefox"], ["kate", "dolphin"]), ["kate", "dolphin"], "a list (pinned.json) is taken whole from state");
eq(lib.merge(["firefox"], undefined), ["firefox"], "no state list: the declared one");
assert.strictEqual(lib.merge(undefined, undefined), undefined, "neither");

eq(lib.diff({ a: 1, b: 2 }, { a: 1, b: 3, c: 4 }), { b: 3, c: 4 }, "only what differs from the declared file is saved");
eq(lib.diff({ a: 1 }, { a: 1 }), {}, "nothing changed: an empty state file, the declared value stays in force");
eq(lib.diff({ m: { y: 2, x: 1 } }, { m: { x: 1, y: 2 } }), {}, "key order (Nix sorts keys) is not a change");
eq(lib.diff({ l: [1, 2] }, { l: [2, 1] }), { l: [2, 1] }, "list order is a change");
eq(lib.diff(undefined, { a: 1 }), { a: 1 }, "no declared file: everything is saved");
eq(lib.diff({ a: 1 }, ["x"]), ["x"], "a list is saved whole");
eq(lib.diff(undefined, { a: 1, b: 2 }, { a: 1, b: 0 }), { b: 2 }, "a built-in default is not saved: a key declared later can win");
eq(lib.diff({ a: 5 }, { a: 1 }, { a: 1 }), { a: 1 }, "the default beats a declared value only when picked in the shell");
eq(lib.diff({ a: 5 }, { a: 5 }, { a: 1 }), {}, "the declared value, not the default, is the base");
eq(lib.diff({ a: 1 }, { a: undefined }), {}, "undefined is not written (see the shortcut in LayeredJson.js)");
eq(lib.diff({ a: 1 }, { a: null }), { a: null }, "null is");

// round trip: what the shell saves, merged over the declared file again, is what it had
const declared = { accent: "#ff0000", iconSize: 52, panelBlur: { dock: true } };
const value = { accent: "#ff0000", iconSize: 64, panelBlur: { dock: true }, magnification: 1.7 };
eq(lib.merge(declared, lib.diff(declared, value)), value, "merge(declared, diff(declared, v)) == v");
const defaults = { accent: "#0a84ff", iconSize: 52, panelBlur: {}, magnification: 1.7 };
const saved = lib.diff(declared, value, defaults);
eq(saved, { iconSize: 64 }, "only the one change is saved");
eq(Object.assign({}, defaults, lib.merge(declared, saved)), value, "defaults + declared + saved == v");

console.log("test-layered-json: ok");
