require("../@babel/runtime/helpers/Arrayincludes.js");

var e = require("../@babel/runtime/helpers/createForOfIteratorHelper.js"), r = require("./4871B914B0C3014F2E17D11378BD0946.js").makeQuestion, t = "n a b answer low high target initial take step start direction values missing fixed fixedLeft targetLeft counts seats reverse askLess blank groups each capacity covered".split(" ");

function i(r) {
    var i, a = {
        id: r.id
    }, s = e(t);
    try {
        for (s.s(); !(i = s.n()).done; ) {
            var n = i.value;
            void 0 === r[n] || "X44" === r.id && [ "groups", "each" ].includes(n) || (a[n] = r[n]);
        }
    } catch (e) {
        e = e;
        s.e(e);
    } finally {
        s.f();
    }
    return r.pairs && (a.pairs = r.pairs.map(function(e) {
        return [ e.a, e.b, e.product ];
    }).sort(function(e, r) {
        return e[0] - r[0] || e[1] - r[1];
    })), JSON.stringify(a);
}

module.exports = {
    questionKey: i,
    nextQuestion: function(e, t, a, s) {
        for (var n, u = 1 / 0, o = 0; o < 256; o++) {
            var c = r(e, t, a + Math.imul(o, 2246822519) >>> 0), l = i(c), f = s.lastIndexOf(l);
            if (f < 0) return c;
            f < u && (n = c, u = f);
        }
        return n;
    }
};