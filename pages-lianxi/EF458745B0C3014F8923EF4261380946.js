var e = {
    12: "grid 四宫数独（网格二期）",
    12.1: "grid 九宫数独（网格二期）",
    12.2: "grid 六宫数独（网格二期）",
    13: "grid 百数表（网格二期）",
    20: "game24 需写表达式（仅组卷）",
    22: "schulte 舒尔特（速度游戏，主包已有游戏版）",
    22.1: "schulte 舒尔特大格（同上）",
    21: "乘法口诀：答案为中文口诀字（textmisc.go genMulTableSection cnDigits/prodCn）",
    23: '计时法转换：答案含"时/分/上下午"（textmisc.go fmtHM/clockPeriodWord）',
    27: '比大小排序：答案为 "1＜2＜3" 多字符串（textmisc.go genSortNumSection）',
    25: "三视图：无在线生成器（同上）"
};

function r(r, t) {
    var n = String(null == r ? "" : r);
    return !e[n] && (t = t || {}, "9" === n ? "2" === String(t.placeholdPos || "") : "3" === n ? "2" !== String(t.placeholdPos || "") : "9" !== String(t.placeholdPos || ""));
}

function t(e, t) {
    var n = [];
    if (!e || !1 === e.gen) return n;
    for (var o = (t || {})[e.showType], i = o && o.questMode || [], c = 0; c < i.length; c++) {
        var a = i[c] || {};
        a.name && !a.isHeader && (r(e.showType, a.mapConfig) && n.push(a.name));
    }
    return n;
}

module.exports = {
    practiceable: r,
    practiceModes: t,
    pickPracticeMode: function(e, r) {
        var n = t(e, r);
        return n.length ? n[0] : null;
    },
    BLOCK_SHOWTYPES: e
};