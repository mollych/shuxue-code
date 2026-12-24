module.exports = {
    bridgeGeometry: function(i, t, e, h) {
        var n = i / t > 1.6, r = Math.max(44, Math.min(60, n ? (i - 30) / 10 : (i - 20) / 5, n ? (t - 110) / 2 : (t - 112) / 4)), o = n ? (i - 10 * r - 16) / 2 : (i - 5 * r) / 2, a = n ? 34 : 34 + 2 * r + 24, d = n ? o + 5 * r + 16 : o, s = [], u = [], f = 0, l = 0;
        h.forEach(function(i, t) {
            if (!(t < (e.base || 0))) {
                var h = 0 === i ? f++ : l++;
                u.push({
                    id: t,
                    zone: i,
                    movable: t >= e.a,
                    x: (0 === i ? o : d) + h % 5 * r,
                    y: (0 === i ? 34 : a) + Math.floor(h / 5) * r,
                    width: r,
                    height: r
                });
            }
        });
        for (var x = 0; x < 10; x++) s.push({
            id: x,
            x: o + x % 5 * r,
            y: 34 + Math.floor(x / 5) * r,
            width: r,
            height: r,
            filled: x < f
        });
        return {
            size: r,
            cells: s,
            beads: u,
            answerY: a + 2 * r + 8,
            zones: [ {
                id: 0,
                x: o,
                y: 34,
                width: 5 * r,
                height: 2 * r
            }, {
                id: 1,
                x: d,
                y: a,
                width: 5 * r,
                height: 2 * r
            } ]
        };
    },
    hitZone: function(i, t, e) {
        var h = i.zones.find(function(i) {
            return t >= i.x && t <= i.x + i.width && e >= i.y && e <= i.y + i.height;
        });
        return h ? h.id : null;
    }
};