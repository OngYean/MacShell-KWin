.pragma library
// The rules behind LayeredJson.qml: a settings file read from two layers.
//   declared  ${XDG_CONFIG_HOME:-~/.config}/<rel>       written by the user or by Nix; MacShell never writes it
//   mutable   ${XDG_STATE_HOME:-~/.local/state}/<rel>   everything MacShell saves
// Shell readers apply the same merge with  cat <declared> <mutable> | jq -s 'add // {}'.

function isObj(x) { return x !== null && typeof x === "object" && !Array.isArray(x); }

// What the shell uses: two objects merge key by key, the mutable layer winning; anything else (a list, a value) is
// taken whole from the mutable layer when it has one.
function merge(declared, mutable) {
    if (isObj(declared) && isObj(mutable)) {
        var o = {}, k;
        for (k in declared) o[k] = declared[k];
        for (k in mutable) o[k] = mutable[k];
        return o;
    }
    return mutable !== undefined ? mutable : declared;
}

// JSON with object keys sorted, so a value compares equal however its file ordered the keys (Nix sorts them)
function canon(x) {
    if (Array.isArray(x)) return "[" + x.map(canon).join(",") + "]";
    if (isObj(x)) return "{" + Object.keys(x).sort().filter(function (k) { return x[k] !== undefined; })
                                  .map(function (k) { return JSON.stringify(k) + ":" + canon(x[k]); }).join(",") + "}";
    return JSON.stringify(x);
}

// What save() writes to the mutable layer: only the keys whose value differs from its base, which is the declared value
// or, for a key the declared file leaves out, the component's built-in default. So the state file holds just what was
// changed in the shell, and a key declared later (in Nix) takes effect unless it was changed here. Not an object: whole.
// shortcut: a key set to undefined (meaning "built-in default") is not written, so a declared value wins over it;
// write null instead if such a reset must beat the declared file.
function diff(declared, value, defaults) {
    if (!isObj(value)) return value;
    var d = isObj(declared) ? declared : {}, f = isObj(defaults) ? defaults : {}, o = {};
    for (var k in value) {
        var base = d[k] !== undefined ? d[k] : f[k];
        if (base === undefined || canon(value[k]) !== canon(base)) o[k] = value[k];
    }
    return o;
}
