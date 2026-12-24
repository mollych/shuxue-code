var e = require("./9B300E62B0C3014FFD5666654FFC0946.js"), r = {
    star: 5,
    bean: 8,
    seat: 16,
    cookie: 11,
    card: 17,
    apple: 6,
    foot: 18,
    box: 15,
    train: 10,
    drum: 19,
    flower: 7,
    search: 6,
    penguin: 1,
    balance: 20,
    cake: 14,
    hand: 21,
    bridge: 22,
    bead: 8,
    gem: 9,
    ten: 7,
    block: 23,
    boat: 24,
    jar: 25,
    frog: 26,
    door: 27,
    equal: 13,
    basket: 13,
    chart: 31,
    bundle: 28,
    doubleten: 7,
    track: 29,
    gate: 5,
    warehouse: 15,
    fish: 30,
    market: 13,
    link: 17,
    gift: 15
};

module.exports = {
    nodesFor: function(t, n) {
        var a = n.games || {};
        if ("home" === t) return e.stages.map(function(r, t) {
            return {
                id: r.id,
                title: r.label,
                subtitle: r.title,
                spriteIndex: t,
                explored: e.games.some(function(e) {
                    return e.stage === r.id && a[e.id] && a[e.id].questions > 0;
                })
            };
        });
        var i = e.games.filter(function(e) {
            return e.stage === t;
        }).map(function(t, n) {
            var i = a[t.id], o = i && Array.isArray(i.levels) ? i.levels : [], l = o[2] > 0 ? 3 : o[1] > 0 ? 2 : o[0] > 0 ? 1 : 0;
            return {
                id: t.id,
                title: t.title,
                spriteIndex: void 0 === r[t.icon] ? 5 : r[t.icon],
                number: n + 1,
                explored: !!(i && i.questions > 0),
                rank: l,
                rankBars: Array.from({
                    length: l
                }, function(e, r) {
                    return r;
                }),
                rankLabel: l ? "最高已练习等级：" + e.levels[l - 1] + "，" + l + "级" : ""
            };
        });
        return "multiply" === t && i.push({
            id: "tables",
            title: "口诀学习馆",
            spriteIndex: 12,
            number: null,
            explored: !1
        }), i;
    }
};