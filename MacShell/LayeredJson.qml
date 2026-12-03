// One JSON settings file read from two layers, so it can be declared (by hand or with Nix) and still changed in the shell:
//   declared  ${XDG_CONFIG_HOME:-~/.config}/<rel>       never written here; may be read-only (a Home Manager link)
//   mutable   ${XDG_STATE_HOME:-~/.local/state}/<rel>   where save() writes
// loaded(value) gives both merged, the mutable layer winning (LayeredJson.js has the rules); save(value) writes only what
// differs from the declared file, or from `defaults` for a key it leaves out.
import QtQuick
import Quickshell
import Quickshell.Io
import "LayeredJson.js" as Layers

QtObject {
    id: lj
    property string rel: ""                 // e.g. "macdock/settings.json"; "" = not yet
    property bool watch: false              // re-read (and emit loaded again) when either file changes
    readonly property string configPath: rel === "" ? "" : (Quickshell.env("XDG_CONFIG_HOME") || Quickshell.env("HOME") + "/.config") + "/" + rel
    readonly property string statePath: rel === "" ? "" : (Quickshell.env("XDG_STATE_HOME") || Quickshell.env("HOME") + "/.local/state") + "/" + rel
    property var defaults: ({})             // the owner's built-in values: a key still at its default is not saved
    property var declared: undefined        // the declared file, parsed (undefined: none or unreadable)
    property var mutable: undefined
    signal loaded(var value)
    signal loadFailed()                     // neither layer has a readable file

    property bool cfgDone: false
    property bool stDone: false
    property bool savePending: false
    property var pendingValue: undefined
    function parse(fv) { try { return JSON.parse(fv.text()); } catch (e) { return undefined; } }
    function settle() {
        if (!cfgDone || !stDone) return;
        if (savePending) {
            mutable = Layers.diff(declared, pendingValue, defaults);
            stateFile.setText(JSON.stringify(mutable, null, 2));
            savePending = false;
            pendingValue = undefined;
            return;
        }
        if (declared === undefined && mutable === undefined) loadFailed();
        else loaded(Layers.merge(declared, mutable));
    }
    function save(value) {
        if (!cfgDone || !stDone) {
            pendingValue = value;
            savePending = true;
            return;
        }
        mutable = Layers.diff(declared, value, defaults);
        stateFile.setText(JSON.stringify(mutable, null, 2));     // FileView creates the folder and writes atomically
    }

    property FileView declaredView: FileView {
        id: configFile
        path: lj.configPath; printErrors: false; watchChanges: lj.watch
        Component.onCompleted: reload()
        onFileChanged: reload()
        onLoaded: { lj.declared = lj.parse(configFile); lj.cfgDone = true; lj.settle(); }
        onLoadFailed: { lj.declared = undefined; lj.cfgDone = true; lj.settle(); }
    }
    property FileView stateView: FileView {
        id: stateFile
        path: lj.statePath; printErrors: false; watchChanges: lj.watch
        Component.onCompleted: reload()
        onFileChanged: reload()
        onLoaded: { lj.mutable = lj.parse(stateFile); lj.stDone = true; lj.settle(); }
        onLoadFailed: { lj.mutable = undefined; lj.stDone = true; lj.settle(); }
    }
}
