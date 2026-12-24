function e(e) {
    for (var r = 2166136261, n = String(e), t = 0; t < n.length; t++) r ^= n.charCodeAt(t), 
    r = Math.imul(r, 16777619);
    return r >>> 0 || 2654435769;
}

function r(r) {
    var n = e(r);
    function t() {
        return n ^= n << 13, n ^= n >>> 17, ((n ^= n << 5) >>> 0) / 4294967296;
    }
    function i(e, r) {
        var n = Math.ceil(Number(e)), i = Math.floor(Number(r));
        if (!Number.isFinite(n) || !Number.isFinite(i) || n > i) throw new Error("LOCAL_INVALID_RANDOM_RANGE");
        return Math.floor(t() * (i - n + 1)) + n;
    }
    return {
        seed: String(r),
        float: t,
        int: i,
        pick: function(e) {
            if (!e || !e.length) throw new Error("LOCAL_EMPTY_RANDOM_PICK");
            return e[i(0, e.length - 1)];
        },
        shuffle: function(e) {
            for (var r = (e || []).slice(), n = r.length - 1; n > 0; n--) {
                var t = i(0, n), o = r[n];
                r[n] = r[t], r[t] = o;
            }
            return r;
        }
    };
}

require("../@babel/runtime/helpers/Arrayincludes.js"), module.exports = {
    hashSeed: e,
    createRandom: r
}, module.exports.deriveRandom = function(e, n, t, i) {
    if (![ "content", "presentation", "choices" ].includes(i)) throw new Error("INVALID_RANDOM_CHANNEL");
    return r(JSON.stringify([ e.engineVersion, String(e.seed), n.sectionId, n.examId, n.ruleVersion, n.modeId, n.modeVersion, t, i ]));
};