var e = [ {
    key: "easy",
    name: "简单",
    perDigitSec: 2
}, {
    key: "medium",
    name: "中等",
    perDigitSec: 1.5
}, {
    key: "hard",
    name: "困难",
    perDigitSec: 1
}, {
    key: "hell",
    name: "地狱",
    perDigitSec: .5
} ];

module.exports = {
    DIFFICULTIES: e,
    generateDigits: function(e) {
        for (var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random, n = "", i = 0; i < e; i++) n += String(Math.floor(9 * t()) + 1);
        return n;
    },
    memorySeconds: function(e, t) {
        var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3;
        return Math.round(10 * (n + e * t)) / 10;
    },
    difficultyByKey: function(t) {
        return e.find(function(e) {
            return e.key === t;
        }) || e[0];
    },
    clampDigits: function(e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, i = parseInt(e, 10);
        return Number.isFinite(i) ? Math.max(t, Math.min(n, i)) : t;
    }
};