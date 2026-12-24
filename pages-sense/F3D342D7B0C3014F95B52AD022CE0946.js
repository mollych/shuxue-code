var t = require("./BCBDD2C0B0C3014FDADBBAC755DF0946.js").imageAsset, r = {
    portrait: {
        w: 853,
        h: 1844,
        board: [ .105, .44, .79, .365 ],
        title: [ .3, .087, .46, .05 ],
        prompt: [ .34, .178, .39, .038 ]
    },
    landscape: {
        w: 1448,
        h: 1086,
        board: [ .32, .42, .55, .38 ],
        title: [ .41, .09, .285, .075 ],
        prompt: [ .41, .225, .27, .065 ]
    },
    "pad-portrait": {
        w: 1086,
        h: 1448,
        board: [ .2, .48, .6, .32 ],
        title: [ .32, .088, .36, .065 ],
        prompt: [ .355, .195, .305, .043 ]
    }
};

module.exports = {
    paintedLayout: function(a, i) {
        var h = a / i > 1.18, o = !h && a >= 650, d = h && i < 500, e = h ? "landscape" : o ? "pad-portrait" : "portrait", p = r[e], n = Math.max(a / p.w, i / p.h), w = {
            x: (a - p.w * n) / 2,
            y: (i - p.h * n) / 2,
            width: p.w * n,
            height: p.h * n
        };
        if ("portrait" === e && i < 665 && (w.y = i - 60 - (p.board[1] + p.board[3]) * w.height), 
        d) {
            var b = Math.max(n, 235 / (p.h * p.board[3]));
            w.width = p.w * b, w.height = p.h * b, w.x = a / 2 - (p.board[0] + p.board[2] / 2) * w.width, 
            w.y = i - 58 - (p.board[1] + p.board[3]) * w.height;
        }
        var s = function(t) {
            return {
                x: w.x + t[0] * w.width,
                y: w.y + t[1] * w.height,
                width: t[2] * w.width,
                height: t[3] * w.height
            };
        }, c = t("S02-painted-" + e);
        return {
            width: a,
            height: i,
            art: w,
            landscape: h,
            padPortrait: o,
            shortLandscape: d,
            compact: i < 665,
            board: s(p.board),
            title: d ? {
                x: 0,
                y: -80,
                width: 1,
                height: 1
            } : s(p.title),
            prompt: d ? {
                x: 180,
                y: 4,
                width: a - 190,
                height: 44
            } : s(p.prompt),
            backgroundKey: "S02-painted-" + e,
            background: c ? c.url : ""
        };
    },
    compositions: r
};