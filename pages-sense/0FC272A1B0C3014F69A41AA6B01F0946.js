require("../@babel/runtime/helpers/Arrayincludes.js"), module.exports = {
    feedGeometry: function(e, t, r, n, i) {
        var h = r + n > 8 ? 5 : 4, o = Math.ceil((r + n) / h), u = Math.max(44, Math.min(58, (e - 24) / h - 6, (t - 190 - 6 * (o - 1)) / o)), a = {
            x: (e - Math.min(180, .56 * e)) / 2,
            y: 30,
            width: Math.min(180, .56 * e),
            height: 64
        }, s = Math.max(108, t - 82 - u * o - 6 * (o - 1)), c = Array.from({
            length: r + n
        }, function(t, n) {
            return {
                id: n,
                fed: i.includes(n),
                distractor: n >= r,
                symbol: n < r ? "🍪" : n === r ? "🧦" : "🧸",
                x: (e - h * u - 6 * (h - 1)) / 2 + n % h * (u + 6),
                y: s + Math.floor(n / h) * (u + 6),
                width: u,
                height: u
            };
        });
        return {
            items: c,
            mouth: a,
            contentHeight: s + o * u + 6 * (o - 1),
            hand: {
                x: (c.find(function(e) {
                    return !e.fed;
                }) || c[0]).x + .5 * u,
                y: s + .55 * u
            },
            size: u
        };
    },
    cookieSlots: function(e, t, r) {
        return Array.isArray(r) && r.length === t && new Set(r).size === t && r.every(function(t) {
            return Number.isInteger(t) && t >= 0 && t < e;
        }) ? r.slice() : Array.from({
            length: t
        }, function(e, t) {
            return t;
        });
    }
};