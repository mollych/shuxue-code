module.exports = {
    seatGeometry: function(t, i, n, a, r) {
        if (n > 5 || a > 5) {
            var e = Math.min(5, Math.max(1, Math.floor((t - 12) / 48))), h = Math.max(44, Math.min(64, (t - 12) / e - 4)), u = h + 4, o = function(i, n) {
                return Array.from({
                    length: i
                }, function(i, a) {
                    return {
                        id: a,
                        x: (t - e * u + 4) / 2 + a % e * u,
                        y: n + Math.floor(a / e) * u,
                        width: h,
                        height: h
                    };
                });
            }, c = o(n, 30), s = 40 + Math.ceil(n / e) * u + .34 * h, m = o(a, s);
            return {
                animals: c.map(function(t, i) {
                    var n = m[r[i]];
                    return Object.assign({}, t, n ? {
                        x: n.x,
                        y: n.y - .34 * h
                    } : null, {
                        id: i,
                        seated: !!n
                    });
                }),
                chairs: m,
                waiting: c,
                size: h,
                contentHeight: s + Math.ceil(a / e) * u + 8
            };
        }
        var f = Math.max(44, Math.min(92, (t - 12) / 5 - 3, (i - 106) / 2.65)), l = function(i, n) {
            return Array.from({
                length: i
            }, function(a, r) {
                return {
                    id: r,
                    x: (t - i * (f + 3) + 3) / 2 + r * (f + 3),
                    y: n,
                    width: f,
                    height: f
                };
            });
        }, x = i < 230, d = l(a, x ? Math.max(94, i - 64 - f) : Math.max(86, i - 90 - f)), M = l(n, x ? 26 : 30);
        return {
            animals: M.map(function(t, i) {
                var n = d[r[i]];
                return Object.assign({}, t, n ? {
                    x: n.x,
                    y: n.y - .34 * f
                } : null, {
                    id: i,
                    seated: !!n
                });
            }),
            chairs: d,
            waiting: M,
            size: f
        };
    },
    hitChair: function(t, i, n) {
        var a = t.chairs.find(function(a) {
            return i >= a.x && i <= a.x + a.width && n >= a.y - .35 * t.size && n <= a.y + a.height;
        });
        return a ? a.id : null;
    }
};