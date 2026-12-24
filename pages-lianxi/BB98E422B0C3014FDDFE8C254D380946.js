var e = require("./EF458745B0C3014F8923EF4261380946.js"), a = require("./190BD985B0C3014F7F6DB18220080946.js").getHomeMenu, r = require("./03922D34B0C3014F65F4453317980946.js").buildPracticeUrl, i = {
    1: "一年级",
    2: "二年级",
    3: "三年级",
    4: "四年级",
    5: "五年级",
    6: "六年级"
};

function t(a, i) {
    return (a || []).reduce(function(a, t) {
        var n = i.exams[t];
        if (!n || n.capabilities && !n.capabilities.practice) return a;
        var c = n.capabilities ? Object.assign({}, n, {
            gen: n.capabilities.practice
        }) : n;
        return e.pickPracticeMode(c, i.showOptions) ? (a.push({
            local: !0,
            implementation: "standard",
            code: n.id,
            desc: n.name,
            example: n.desc || "",
            url: r("/pages-lianxi/shuxue/shuxue", {
                source: "local",
                examId: n.id,
                engineVersion: "local-v2",
                title: n.name
            })
        }), a) : a;
    }, []);
}

module.exports = {
    GRADE_NAME: i,
    TOPIC_CATS: {
        0: [ "math", "size" ],
        7: [ "clock", "money", "exchange" ],
        8: [ "graph" ]
    },
    buildHomeGroups: function(e, r) {
        var n = a().find(function(e) {
            return e.id === String(r);
        });
        if (!n || "practice" !== n.kind) return [];
        var c = {};
        (e.categories || []).forEach(function(e) {
            c[e.key] = e.name;
        });
        var u = {};
        (e.grades || []).forEach(function(e) {
            u[e.id || e.catKey + ":" + e.key] = e;
        });
        var o = [];
        (n.groupIds || []).forEach(function(a) {
            var r = u[a];
            if (r && (!r.extra || !r.extra.nextPage && !r.extra.panelIds)) {
                var s = t(r.ids, e);
                if (s.length) {
                    var l = c[r.catKey] || "";
                    o.push({
                        color: "#69B86B",
                        title: i[n.id] ? "练习题型 · " + (l || r.name) : l && l !== r.name ? l + " · " + r.name : r.name,
                        grades: s
                    });
                }
            }
        });
        var s = t(n.entryIds, e);
        return s.length && o.push({
            color: "#69B86B",
            title: "练习题型 · 应用题",
            grades: s
        }), o;
    }
};