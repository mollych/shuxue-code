var t = require("./BCBDD2C0B0C3014FDADBBAC755DF0946.js").imageAsset, r = {
    portrait: {
        w: 853,
        h: 1844,
        board: [ .115, .395, .77, .35 ],
        prompt: [ .365, .196, .45, .05 ]
    },
    "pad-portrait": {
        w: 1086,
        h: 1448,
        board: [ .09, .443, .82, .34 ],
        prompt: [ .36, .222, .37, .052 ]
    },
    landscape: {
        w: 1448,
        h: 1086,
        board: [ .27, .435, .625, .34 ],
        prompt: [ .35, .244, .31, .058 ]
    }
};

module.exports = {
    paintedLayout: function(a, o) {
        var d = a / o > 1.18, h = !d && a >= 650, i = d && o < 500, e = d ? "landscape" : h ? "pad-portrait" : "portrait", p = r[e], n = Math.max(a / p.w, o / p.h, i ? 196 / (p.h * p.board[3]) : 0), s = {
            x: (a - p.w * n) / 2,
            y: 0,
            width: p.w * n,
            height: p.h * n
        };
        i && (s.x = a / 2 - (p.board[0] + p.board[2] / 2) * s.width, s.y = o - 62 - (p.board[1] + p.board[3]) * s.height);
        var c = function(t) {
            return {
                x: s.x + t[0] * s.width,
                y: s.y + t[1] * s.height,
                width: t[2] * s.width,
                height: t[3] * s.height
            };
        }, w = "S03-painted-" + e, b = t(w);
        return {
            width: a,
            height: o,
            art: s,
            landscape: d,
            padPortrait: h,
            shortLandscape: i,
            compact: o < 665,
            board: c(p.board),
            prompt: i ? {
                x: 185,
                y: 4,
                width: a - 197,
                height: 44
            } : c(p.prompt),
            backgroundKey: w,
            background: b ? b.url : ""
        };
    },
    compositions: r
};