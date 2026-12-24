function e(e, t, r, n, o, i) {
    e.beginPath(), e.moveTo(t + i, r), e.arcTo(t + n, r, t + n, r + o, i), e.arcTo(t + n, r + o, t, r + o, i), 
    e.arcTo(t, r + o, t, r, i), e.arcTo(t, r, t + n, r, i), e.closePath();
}

module.exports = {
    cols: 4,
    rowHeight: function(e, t) {
        return Math.round(2.6 * t.qpx + 1.8 * t.qpx + 14) + t.ls;
    },
    drawCell: function(t, r, n, o, i, a) {
        var l = a.P.qpx, s = i.operands || [], f = s.length || 4, h = Math.min((o - 8 - 3 * (f - 1)) / f, 2.2 * l), c = 2.2 * l, x = r + (o - (h * f + 3 * (f - 1))) / 2, d = n + 6;
        t.textAlign = "center", t.textBaseline = "middle";
        for (var T = 0; T < f; T++) e(t, x, d, h, c, 4), t.strokeStyle = "#f2b64b", 
        t.lineWidth = 1.5, t.stroke(), t.fillStyle = "#333333", t.font = "bold " + l + "px sans-serif", 
        t.fillText(String(s[T] || ""), x + h / 2, d + c / 2), x += h + 3;
        var u = d + c + Math.round(1.1 * l), m = r + o / 2;
        if (a.showAnswer) {
            var p = Math.max(6, l - 1);
            t.font = p + "px sans-serif";
            for (var v = String(i.answer || ""); p > 6 && t.measureText(v).width > o - 8; ) p--, 
            t.font = p + "px sans-serif";
            t.fillStyle = "#e25c5c", t.fillText(v, m, u);
        } else {
            var g = Math.min(.8 * o, 7 * l);
            t.strokeStyle = "#999999", t.lineWidth = 1, t.beginPath(), t.moveTo(m - g / 2, u + .5 * l), 
            t.lineTo(m + g / 2, u + .5 * l), t.stroke();
        }
    }
};