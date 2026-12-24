function r(r) {
    for (var t = 2166136261, e = String(r), n = 0; n < e.length; n++) t ^= e.charCodeAt(n), 
    t = Math.imul(t, 16777619);
    return t >>> 0 || 2654435769;
}

module.exports = {
    hashSeed: r,
    createRandom: function(t) {
        var e = r(t);
        function n() {
            return e ^= e << 13, e ^= e >>> 17, ((e ^= e << 5) >>> 0) / 4294967296;
        }
        function i(r, t) {
            var e = Math.ceil(Number(r)), i = Math.floor(Number(t));
            if (!Number.isFinite(e) || !Number.isFinite(i) || e > i) throw new Error("LOCAL_INVALID_RANDOM_RANGE");
            return Math.floor(n() * (i - e + 1)) + e;
        }
        return {
            seed: String(t),
            float: n,
            int: i,
            pick: function(r) {
                if (!r || !r.length) throw new Error("LOCAL_EMPTY_RANDOM_PICK");
                return r[i(0, r.length - 1)];
            },
            shuffle: function(r) {
                for (var t = (r || []).slice(), e = t.length - 1; e > 0; e--) {
                    var n = i(0, e), o = t[e];
                    t[e] = t[n], t[n] = o;
                }
                return t;
            }
        };
    }
};