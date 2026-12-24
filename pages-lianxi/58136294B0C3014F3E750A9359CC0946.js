var r = require("./9BFE7824B0C3014FFD98102380CC0946.js"), e = r.maxItems, t = r.maxItemCount, n = r.maxTotalCount;

function u(r) {
    if ("" === r || null == r) return null;
    var e = Number(r);
    return Number.isFinite(e) && Number.isInteger(e) ? e : null;
}

module.exports = {
    MAX_ITEMS: e,
    MAX_ITEM_COUNT: t,
    clampCount: function(r) {
        var e = u(r);
        return null === e ? null : Math.min(t, Math.max(1, e));
    },
    buildGenerateItems: function(r) {
        var m = (r || []).filter(function(r) {
            return r.examId;
        });
        if (0 === m.length) return {
            items: [],
            error: "请先选择题型"
        };
        if (m.length > e) return {
            items: [],
            error: "单次最多选择" + e + "个题型"
        };
        for (var i = 0, l = [], a = 0; a < m.length; a++) {
            var o = m[a], s = u(o.allcount);
            if (null === s || s < 1) return {
                items: [],
                error: "题量必须为正整数"
            };
            if (s > t) return {
                items: [],
                error: "每个题型最多" + t + "题"
            };
            if ((i += s) > n) return {
                items: [],
                error: "单次生成最多" + n + "题"
            };
            l.push({
                examId: o.examId,
                modeName: o.modeName || "",
                count: s
            });
        }
        return {
            items: l,
            error: ""
        };
    }
};