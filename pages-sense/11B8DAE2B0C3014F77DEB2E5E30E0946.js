var t = require("./BCBDD2C0B0C3014FDADBBAC755DF0946.js").imageAsset, h = {
    portrait: {
        w: 831,
        h: 1893,
        board: [ .105, .435, .79, .35 ],
        title: [ .32, .101, .47, .05 ],
        prompt: [ .32, .192, .46, .035 ]
    },
    landscape: {
        w: 1448,
        h: 1086,
        board: [ .285, .405, .59, .39 ],
        title: [ .37, .09, .27, .07 ],
        prompt: [ .36, .236, .36, .058 ]
    },
    "pad-portrait": {
        w: 1086,
        h: 1448,
        board: [ .12, .485, .76, .31 ],
        title: [ .39, .095, .36, .065 ],
        prompt: [ .39, .212, .38, .047 ]
    }
};

module.exports = {
    paintedLayout: function(i, r) {
        var a = i / r > 1.18, e = !a && i >= 650, d = a && r < 500, o = a ? "landscape" : e ? "pad-portrait" : "portrait", p = h[o], w = Math.max(i / p.w, r / p.h), n = {
            x: (i - p.w * w) / 2,
            y: (r - p.h * w) / 2,
            width: p.w * w,
            height: p.h * w
        };
        if (d) {
            var g = Math.max(w, 235 / (p.h * p.board[3]));
            n.width = p.w * g, n.height = p.h * g, n.x = i / 2 - (p.board[0] + p.board[2] / 2) * n.width, 
            n.y = r - 58 - (p.board[1] + p.board[3]) * n.height;
        }
        var s = function(t) {
            return {
                x: n.x + t[0] * n.width,
                y: n.y + t[1] * n.height,
                width: t[2] * n.width,
                height: t[3] * n.height
            };
        }, c = t("M19-painted-" + o), b = r < 665;
        return {
            width: i,
            height: r,
            art: n,
            landscape: a,
            padPortrait: e,
            shortLandscape: d,
            compact: b,
            board: s(p.board),
            title: d ? {
                x: 0,
                y: -80,
                width: 1,
                height: 1
            } : b ? {
                x: .32 * i,
                y: 68,
                width: .6 * i,
                height: 36
            } : s(p.title),
            prompt: d ? {
                x: 180,
                y: 4,
                width: i - 190,
                height: 44
            } : b ? {
                x: .29 * i,
                y: 114,
                width: .67 * i,
                height: 44
            } : s(p.prompt),
            backgroundKey: "M19-painted-" + o,
            background: c ? c.url : ""
        };
    },
    compositions: h
};