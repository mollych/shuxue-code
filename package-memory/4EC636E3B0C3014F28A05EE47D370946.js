var e = [ "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K" ], n = [ "♠", "♥", "♦", "♣" ], r = [ {
    key: "easy",
    name: "简单",
    kind: "number",
    max: 6,
    rounds: 16,
    suggestN: 1,
    brief: "数字 1-6，节奏慢，适合入门"
}, {
    key: "medium",
    name: "中等",
    kind: "number",
    max: 12,
    rounds: 20,
    suggestN: 2,
    brief: "数字 1-12，节奏适中，提升专注"
}, {
    key: "hard",
    name: "困难",
    kind: "number",
    max: 20,
    rounds: 24,
    suggestN: 3,
    brief: "数字 1-20，节奏快，挑战记忆"
}, {
    key: "fun",
    name: "趣味",
    kind: "animal",
    max: 24,
    rounds: 18,
    suggestN: 1,
    brief: "动物图片，边玩边记，更有趣"
}, {
    key: "poker",
    name: "扑克",
    kind: "card",
    max: 52,
    rounds: 20,
    suggestN: 2,
    brief: "扑克牌，记牌训练，更挑战"
} ];

function a(r) {
    var a = n[Math.floor(r / 13)];
    return {
        rank: e[r % 13],
        suit: a,
        red: "♥" === a || "♦" === a
    };
}

function i(e) {
    var n = [];
    if ("number" === e.kind) for (var r = 1; r <= e.max; r++) n.push({
        id: r,
        kind: "number",
        value: r
    }); else if ("animal" === e.kind) for (var i = 0; i < e.max; i++) n.push({
        id: i,
        kind: "animal",
        src: "/package-memory/assets/animal/animal".concat(i, ".png")
    }); else for (var u = 0; u < 52; u++) n.push(Object.assign({
        id: u,
        kind: "card"
    }, a(u)));
    return n;
}

function u(e, n) {
    return e[Math.floor(n() * e.length)];
}

module.exports = {
    RANKS: e,
    SUITS: n,
    LEVELS: r,
    levelByKey: function(e) {
        return r.find(function(n) {
            return n.key === e;
        }) || r[0];
    },
    normalizeN: function(e) {
        var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 6, a = parseInt(e, 10);
        return Number.isFinite(a) ? Math.max(n, Math.min(r, a)) : n;
    },
    cardAt: a,
    buildPool: i,
    generateSequence: function(e, n) {
        for (var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random, a = i(e), t = [], s = [], o = 0; o < e.rounds; o++) if (o < n) t.push(u(a, r)), 
        s.push(null); else {
            var d = t[o - n], m = void 0;
            if (r() < .35) m = d; else for (m = u(a, r); m.id === d.id; ) m = u(a, r);
            t.push(m), s.push(m.id === d.id);
        }
        return {
            sequence: t,
            expected: s
        };
    },
    scoreAnswers: function(e, n) {
        for (var r = 0, a = 0, i = 0, u = 0, t = 0, s = 0, o = 0, d = 0; d < e.length; d++) if (null !== e[d]) {
            r++;
            var m = n[d];
            m && "unknown" !== m ? e[d] ? "yes" === m ? (a++, i++) : u++ : "no" === m ? (a++, 
            s++) : t++ : o++;
        }
        return {
            accuracy: r ? Math.round(a / r * 100) : 0,
            correct: a,
            total: r,
            hit: i,
            miss: u,
            falseAlarm: t,
            correctReject: s,
            forgot: o
        };
    }
};