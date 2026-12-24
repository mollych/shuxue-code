var t = require("../@babel/runtime/helpers/createForOfIteratorHelper.js");

function r(t) {
    this.value = Number(t) >>> 0 || 1831565813;
}

r.prototype.next = function() {
    var t = this.value += 1831565813;
    return t = Math.imul(t ^ t >>> 15, 1 | t), (((t ^= t + Math.imul(t ^ t >>> 7, 61 | t)) ^ t >>> 14) >>> 0) / 4294967296;
}, r.prototype.int = function(t, r) {
    if (!Number.isFinite(t) || !Number.isFinite(r) || r < t) throw new Error("Invalid random range " + t + ".." + r);
    return t + Math.floor(this.next() * (r - t + 1));
}, r.prototype.pick = function(t) {
    if (!t.length) throw new Error("Empty choice pool");
    return t[this.int(0, t.length - 1)];
}, r.prototype.shuffle = function(t) {
    for (var r = (t = t.slice()).length - 1; r > 0; r--) {
        var e = this.int(0, r), n = t[r];
        t[r] = t[e], t[e] = n;
    }
    return t;
}, module.exports = {
    Random: r,
    options: function(r, e, n, i, o) {
        for (var u = [ e ], a = [], l = n; l <= i; l++) l !== e && a.push(l);
        var h, f = a.sort(function(t, r) {
            return Math.abs(t - e) - Math.abs(r - e);
        }).slice(0, Math.max(o + 1, 5)), s = t(r.shuffle(f));
        try {
            for (s.s(); !(h = s.n()).done; ) {
                var p = h.value;
                if (u.length >= o) break;
                u.push(p);
            }
        } catch (t) {
            t = t;
            s.e(t);
        } finally {
            s.f();
        }
        return r.shuffle(u).map(function(t) {
            return {
                label: String(t),
                value: t
            };
        });
    }
};