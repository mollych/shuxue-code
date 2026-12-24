var e = require("./03922D34B0C3014F65F4453317980946.js").buildPracticeUrl;

module.exports = {
    legacyUrl: function(a, n) {
        var r = a.data || a, u = r.pageType || a.pageType || "kousuan";
        return e("/pages-lianxi/shuxue/" + u, {
            engineVersion: "legacy-v1",
            headerTitle: a.headerTitle || r.headerTitle,
            grade: void 0 === a.grade ? r.grade : a.grade,
            num: r.totalNum || r.num || a.totalNum,
            easy: void 0 === a.easy ? r.easy : a.easy,
            faSheng: void 0 === r.faSheng ? a.faSheng : Number(r.faSheng),
            queRen: void 0 === a.queRen ? r.queRen : a.queRen,
            seed: void 0 === n ? null === r.questionSeed || void 0 === r.questionSeed ? a.seed : r.questionSeed : n
        });
    },
    freshLegacySeed: function() {
        return Math.floor(1e9 * Math.random()) + 1;
    }
};