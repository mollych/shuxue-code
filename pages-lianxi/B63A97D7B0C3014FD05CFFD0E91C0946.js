var r = require("../@babel/runtime/helpers/slicedToArray.js");

require("../@babel/runtime/helpers/Arrayincludes.js");

var e = [ "m", "dm", "cm" ], n = 4, i = 3;

function a(r, e, n, i) {
    return {
        title: e,
        examName: r.examName,
        modeName: r.modeName,
        form: n,
        cols: r.cols || 2,
        questions: i
    };
}

function t(r) {
    return (r && r.selections || []).filter(function(r) {
        return r.selected;
    }).map(function(r) {
        return r.type;
    });
}

function u(r) {
    return String(Math.round(1e9 * Number(r)) / 1e9);
}

function s(r, e, n) {
    var i = function(r, e) {
        return n.int(r, e);
    };
    if ("zhengfang" === r) {
        var a = i(3, 15);
        return {
            dims: [ a ],
            answer: "perimeter" === e ? 4 * a : a * a
        };
    }
    if ("sanjiao" === r) {
        if ("area" === e) {
            var t = 2 * i(2, 8), u = i(3, 12);
            return {
                dims: [ t, 0, 0, u ],
                answer: t * u / 2
            };
        }
        var s = i(4, 12), o = i(4, 12), c = i(Math.abs(s - o) + 1, s + o - 1);
        return {
            dims: [ s, o, c, 0 ],
            answer: s + o + c
        };
    }
    if ("pingxing" === r) {
        var m = i(6, 16), f = i(4, 9), l = i(2, f - 1);
        return {
            dims: [ m, f, l ],
            answer: "perimeter" === e ? 2 * (m + f) : m * l
        };
    }
    if ("tixing" === r) {
        var v = i(3, 8), p = n.pick([ [ 3, 4, 5 ], [ 4, 3, 5 ], [ 6, 8, 10 ] ]), d = v + 2 * p[0], w = p[2], h = p[1];
        return {
            dims: [ v, d, w, h ],
            answer: "perimeter" === e ? v + d + 2 * w : (v + d) * h / 2
        };
    }
    if ("yuanxing" === r) {
        var g = i(2, 10);
        return {
            dims: [ g ],
            answer: "perimeter" === e ? 6.28 * g : 3.14 * g * g
        };
    }
    if ([ "lxing", "aoxing", "tuxing" ].includes(r)) {
        var b = i(8, 16), x = i(6, 12), y = i(2, b - 4), k = i(2, x - 3);
        return {
            dims: [ b, x, y, k ],
            answer: "lxing" === r ? "perimeter" === e ? 2 * (b + x) : b * x - y * k : "aoxing" === r ? "perimeter" === e ? 2 * (b + x) + 2 * k : b * x - y * k : "perimeter" === e ? 2 * (b + x) + 2 * k : b * x + y * k
        };
    }
    var C = i(6, 20), M = i(3, 12);
    return C === M && (M = Math.max(3, M - 1)), {
        dims: [ C, M ],
        answer: "perimeter" === e ? 2 * (C + M) : C * M
    };
}

var o = [ [ 3, 4, 5 ], [ 4, 3, 5 ], [ 6, 8, 10 ] ];

function c(r, e, n) {
    var i = function(r, e) {
        return n.int(r, e);
    };
    if ("cylinder_cone" === r) {
        if ("surface" === e) {
            var a = n.pick(o), t = i(3, 10);
            return {
                dims: [ 2 * a[0], t, a[1], a[2] ],
                answer: 3.14 * a[0] * (a[0] + 2 * t + a[2])
            };
        }
        var u = i(2, 6), s = i(3, 10), c = 3 * i(1, 3);
        return {
            dims: [ 2 * u, s, c ],
            answer: 3.14 * u * u * (s + c / 3)
        };
    }
    if ("cone_cone" === r) {
        if ("surface" === e) {
            var m = n.pick(o);
            return {
                dims: [ 2 * m[0], m[1], m[1], m[2] ],
                answer: 6.28 * m[0] * m[2]
            };
        }
        var f = i(2, 6), l = 3 * i(2, 5), v = i(2, l - 2);
        return {
            dims: [ 2 * f, v, l - v ],
            answer: 3.14 * f * f * l / 3
        };
    }
    if ("multi_cylinder" === r) {
        var p = i(2, 4), d = i(p + 1, 7), w = i(2, 8), h = i(2, 8);
        return {
            dims: [ 2 * p, w, 2 * d, h ],
            answer: "surface" === e ? 6.28 * (d * d + d * h + p * w) : 3.14 * (p * p * w + d * d * h)
        };
    }
    if ("hollow_cylinder" === r) {
        var g = i(2, 5), b = i(g + 1, 8), x = i(2, 9);
        return {
            dims: [ 2 * g, 2 * b, x ],
            answer: "surface" === e ? 6.28 * (b * b - g * g + x * (b + g)) : 3.14 * (b * b - g * g) * x
        };
    }
    if ("square_prism" === r) {
        var y = i(3, 12), k = i(2, 9), C = i(2, 8);
        return {
            dims: [ y, k, C ],
            answer: "surface" === e ? 2 * (y * k + k * C + y * C) : y * k * C
        };
    }
    if ("cylinder" === r) {
        var M = i(2, 6), A = i(3, 12);
        return {
            dims: [ M, A ],
            answer: "surface" === e ? 6.28 * M * (M + A) : 3.14 * M * M * A
        };
    }
    if ("cone" === r) {
        if ("surface" === e) {
            var _ = n.pick([ [ 3, 5 ], [ 4, 5 ], [ 6, 10 ], [ 8, 10 ], [ 5, 13 ] ]);
            return {
                dims: [ _[0], 0, _[1] ],
                answer: 3.14 * _[0] * (_[0] + _[1])
            };
        }
        var E = i(2, 6), N = 3 * i(1, 4);
        return {
            dims: [ E, N ],
            answer: 3.14 * E * E * N / 3
        };
    }
    var S = i(2, 12);
    return {
        dims: [ S ],
        answer: "surface" === e ? 6 * S * S : Math.pow(S, 3)
    };
}

function m(r, e, a) {
    return e < 0 || e >= n || a < 0 || a >= i ? 0 : r[a * n + e];
}

function f(r, e, n) {
    var i = m(r, e, n);
    return !i || !(m(r, e - 1, n - 1) > i) && !(m(r, e - 1, n) > i && m(r, e, n - 1) > i);
}

function l(r, e, n) {
    return f(r, e, n) && f(r, e + 1, n) && f(r, e, n + 1) && f(r, e + 1, n + 1);
}

function v(e, a, t) {
    var u = Array(n * i).fill(0);
    u[Math.floor(i / 2) * n + Math.floor(n / 2)] = 1;
    for (var s = 1, o = 0, c = function() {
        o++;
        var e = [];
        if (u.forEach(function(i, t) {
            var s = t % n, o = Math.floor(t / n);
            (i > 0 && i < a || 0 === i && function(e, n, i) {
                return [ [ 1, 0 ], [ -1, 0 ], [ 0, 1 ], [ 0, -1 ] ].some(function(a) {
                    var t = r(a, 2), u = t[0], s = t[1];
                    return m(e, n + u, i + s) > 0;
                });
            }(u, s, o)) && (u[t]++, l(u, s, o) && (e.push(t), 0 === i && e.push(t)), 
            u[t]--);
        }), !e.length) return 1;
        u[t.pick(e)]++, s++;
    }; s < e && o < 500 && !c(); );
    if (s !== e) throw new Error("LOCAL_GENERATE_EXHAUSTED:cubes");
    return u;
}

module.exports = {
    generateGeometry: function(r, o) {
        var m = String(r.showType);
        return "14" === m ? function(r, e) {
            var n = r.rules || {}, i = n.result_range;
            if ("angle" !== n.type || !i) return null;
            for (var t = [], u = 0; u < r.count; u++) {
                var s = Array.isArray(i.in) && i.in.length ? e.pick(i.in) : e.int(i.min, i.max);
                t.push({
                    deg: s,
                    rot: e.int(0, 359),
                    answer: s + "°"
                });
            }
            return a(r, "量出角的度数", "angle", t);
        }(r, o) : "16" === m || "16.1" === m ? function(r, n) {
            var i = t(r.rules);
            if (!i.length) return null;
            for (var o = "16.1" === String(r.showType) ? "perimeter" : "area", c = [], m = 0; m < r.count; m++) {
                var f = n.pick(i), l = s(f, o, n);
                c.push({
                    shape: f,
                    dims: l.dims,
                    unit: n.pick(e),
                    answer: u(l.answer)
                });
            }
            var v = a(r, "perimeter" === o ? "求以下图形的周长" : "求以下图形的面积", "shape", c);
            return v.metric = o, v;
        }(r, o) : "16.2" === m || "16.3" === m ? function(r, n) {
            var i = t(r.rules);
            if (!i.length) return null;
            for (var s = "16.2" === String(r.showType) ? "surface" : "volume", o = [], m = 0; m < r.count; m++) {
                var f = n.pick(i), l = c(f, s, n);
                o.push({
                    shape: f,
                    dims: l.dims,
                    unit: n.pick(e),
                    answer: u(l.answer)
                });
            }
            var v = a(r, "surface" === s ? "求以下图形的表面积" : "求以下图形的体积", "solid", o);
            return v.metric = s, v;
        }(r, o) : "24" === m ? function(r, e) {
            var t = r.rules || {};
            if (!t.maxCubes || t.minCubes > t.maxCubes) return null;
            for (var u = [], s = 0; s < r.count; s++) {
                var o = e.int(t.minCubes, t.maxCubes), c = v(o, Math.max(1, Number(t.layerCount) || 2), e);
                u.push({
                    cells: c,
                    count: o,
                    answer: String(o)
                });
            }
            var m = a(r, "数出图中小方块的个数", "cubes", u);
            return m.gridRows = i, m.gridCols = n, m;
        }(r, o) : null;
    },
    growCubeMap: v,
    columnReadable: f,
    placementReadable: l
};