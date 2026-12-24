function r(r, n) {
    for (var t = r.length - 1; t > 0; t--) {
        var e = n ? n.int(0, t) : Math.floor(Math.random() * (t + 1)), i = r[t];
        r[t] = r[e], r[e] = i;
    }
    return r;
}

function n(r, n, t) {
    for (var e = [], i = 0; i < r.length && e.length < t; i++) {
        var u = r[i];
        u !== n && (e.indexOf(u) >= 0 || e.push(u));
    }
    return e;
}

function t(t, e) {
    var i = parseInt(t, 10);
    if (isNaN(i)) return [ t ];
    var u = r([ i + 1, i - 1, i + 2, i - 2, i + 10, i - 10 ], e).filter(function(r) {
        return r >= 0;
    }).map(String);
    return r([ String(t) ].concat(n(u, String(t), 3)), e);
}

function e(r, n) {
    return 0 === n ? r + "时" : r + "时" + n + "分";
}

function i(t, u) {
    var a = /^(\d+):(\d{1,2})$/.exec(String(t));
    if (a) {
        var c = e(Number(a[1]), Number(a[2]));
        return i(c, u).map(function(r) {
            if (r === c) return String(t);
            var n = /^(\d+)时(?:(\d+)分)?$/.exec(r);
            return n[1] + ":" + String(n[2] || 0).padStart(2, "0");
        });
    }
    var o = /^(.*?)(\d+)时(?:(\d+)分)?$/.exec(String(t));
    if (!o) return [ String(t) ];
    var f = o[1] || "", s = parseInt(o[2], 10), g = null == o[3] ? 0 : parseInt(o[3], 10), p = function(r) {
        return ((r - 1) % 12 + 12) % 12 + 1;
    }, l = function(r) {
        return (r % 60 + 60) % 60;
    }, h = [];
    return g >= 1 && g <= 12 && g !== s && h.push(f + e(g, s > 59 ? 0 : s)), h.push(f + e(p(s + 1), g)), 
    h.push(f + e(p(s - 1), g)), h.push(f + e(s, l(g + 5))), h.push(f + e(s, l(g - 5))), 
    h.push(f + e(s, l(g + 15))), r([ String(t) ].concat(n(r(h, u), String(t), 3)), u);
}

function u(e, i) {
    var u = /^(\d+)°$/.exec(String(e));
    if (!u) return t(e, i);
    var a = parseInt(u[1], 10), c = r([ a + 5, a - 5, a + 10, a - 10, 180 - a ], i).filter(function(r) {
        return r >= 5 && r <= 175;
    }).map(function(r) {
        return r + "°";
    });
    return r([ String(e) ].concat(n(c, String(e), 3)), i);
}

function a(t, e) {
    var i = parseFloat(t);
    if (isNaN(i)) return [ String(t) ];
    var u = (String(t).split(".")[1] || "").length, a = r([ i + 1, i - 1, i + 2, i - 2, 2 * i, i / 2 ], e).filter(function(r) {
        return r > 0;
    }).map(function(r) {
        var n = r.toFixed(u);
        return u > 0 && (n = n.replace(/\.?0+$/, "")), n;
    });
    return r([ String(t) ].concat(n(a, String(t), 3)), e);
}

module.exports = {
    numChoices: t,
    clockChoices: i,
    angleChoices: u,
    geoChoices: a,
    forBlank: function(e, c, o) {
        var f = String(e.expected);
        if (Number.isFinite(e.chineseNumber)) {
            var s = require("./CD9C9240B0C3014FABFAFA47A3990946.js").numberToChinese;
            return t(String(e.chineseNumber), o).map(function(r) {
                return s(Number(r));
            });
        }
        if (/^[+\-−×÷]$/.test(f)) return function(n, t) {
            if ("×" === n || "÷" === n) return r([ n, "×" === n ? "÷" : "×" ], t);
            var e = "-" === n ? "−" : n;
            return r([ e, "+" === e ? "−" : "+" ], t);
        }(f, o);
        var g = c && c.face ? c.face.kind : "";
        if ("clock" === g) return i(f, o);
        if ("angle" === g) return u(f, o);
        if ("shape" === g || "solid" === g) return a(f, o);
        var p = c && c.face && c.face.pool || c && c.pool;
        return p && p.length ? function(t, e, i) {
            var u = r((e || []).slice(), i).filter(function(r) {
                return r !== String(t);
            }), a = parseInt(t, 10);
            return isNaN(a) || (a + 1 >= 0 && u.push(String(a + 1)), a - 1 >= 0 && u.push(String(a - 1)), 
            u.push(String(a + 2))), r([ String(t) ].concat(n(u, String(t), 3)), i);
        }(f, p, o) : f.indexOf(".") >= 0 ? a(f, o) : t(f, o);
    }
};