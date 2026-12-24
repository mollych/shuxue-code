for (var e = require("../@babel/runtime/helpers/createForOfIteratorHelper.js"), a = require("./BCBDD2C0B0C3014FDADBBAC755DF0946.js").imageAsset, r = {}, l = 0, t = [ "home-sea", "island-small", "island-middle", "island-large", "island-bridge", "island-multiply" ]; l < t.length; l++) {
    var i = t[l];
    r[i] = a(i);
}

var s, n = require("./9B300E62B0C3014FFD5666654FFC0946.js"), d = e(n.stages);

try {
    for (d.s(); !(s = d.n()).done; ) {
        var o = s.value;
        r["map-bg-" + o.id] = a("map-bg-" + o.id);
    }
} catch (e) {
    e = e;
    d.e(e);
} finally {
    d.f();
}

var m, u = e(n.games.map(function(e) {
    return e.id;
}).concat("tables"));

try {
    for (u.s(); !(m = u.n()).done; ) {
        var c = m.value;
        r["map-" + c] = a("map-" + c);
    }
} catch (e) {
    e = e;
    u.e(e);
} finally {
    u.f();
}

module.exports = r;