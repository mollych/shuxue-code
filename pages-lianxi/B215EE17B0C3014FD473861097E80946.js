var e = require("./82E23241B0C3014FE4845A46904B0946.js");

function t(t, o) {
    var r = [];
    return t.forEach(function(t, s) {
        r.push({
            type: "header",
            si: s,
            title: t.title
        });
        for (var u = e.get(t.form), n = t.cols && t.cols > 0 ? t.cols : u.cols, c = u.rowHeight(t, o), i = t.questions || [], l = 0; l < i.length; l += n) r.push({
            type: "row",
            form: t.form,
            vmode: t.vmode,
            bond: t.bond,
            picType: t.picType,
            layout: t.layout,
            abacusMode: t.abacusMode,
            sec: t,
            cols: n,
            h: c,
            questions: i.slice(l, l + n)
        });
    }), r;
}

function o(e, t) {
    return "header" === e.type ? t.secHeadH : e.h;
}

module.exports = {
    buildBlocks: t,
    blockHeight: o,
    paginate: function(e, r) {
        for (var s = t(e, r), u = [], n = [], c = 0, i = r.budget0, l = 0; l < s.length; l++) {
            var a = s[l], h = o(a, r), d = h;
            "header" === a.type && l + 1 < s.length && (d += o(s[l + 1], r)), c + d > i && n.length > 0 && (u.push(n), 
            n = [], c = 0, i = r.budget), n.push(a), c += h;
        }
        return n.length && u.push(n), u;
    }
};