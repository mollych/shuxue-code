function e(e, r, n) {
    var t = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0, i = r - e;
    return Array.isArray(n) && n.length === i && new Set(n).size === i && n.every(function(r) {
        return Number.isInteger(r) && r >= e && r < t + 10;
    }) ? n.slice() : Array.from({
        length: Math.max(0, i)
    }, function(r, n) {
        return e + n;
    });
}

require("../@babel/runtime/helpers/Arrayincludes.js"), module.exports = {
    frameGeometry: function(r, n, t, i, l) {
        var u = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0, o = e(t, i, l, u), a = Math.max(44, Math.min(86, (r - 20 - 20) / 5, (n - 150) / 2)), f = (r - 5 * a - 20) / 2, h = Array.from({
            length: 10
        }, function(e, r) {
            return {
                id: r + u,
                x: f + r % 5 * (a + 5),
                y: 44 + Math.floor(r / 5) * (a + 5),
                width: a,
                height: a,
                filled: r + u < t || o.includes(r + u),
                original: r + u < t
            };
        }), s = h.find(function(e) {
            return !e.filled;
        }) || h[9];
        return {
            size: a,
            cells: h,
            hand: {
                x: s.x + a / 2,
                y: s.y + a / 2
            }
        };
    },
    flowerSlots: e
};