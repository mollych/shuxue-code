var t = require("./BCBDD2C0B0C3014FDADBBAC755DF0946.js").imageAsset, r = {
    portrait: {
        w: 853,
        h: 1844,
        board: [ .075, .33, .85, .36 ],
        prompt: [ .22, .745, .56, .052 ]
    },
    "pad-portrait": {
        w: 1086,
        h: 1448,
        board: [ .1, .405, .8, .335 ],
        prompt: [ .25, .815, .51, .06 ]
    },
    landscape: {
        w: 1447,
        h: 1087,
        board: [ .3, .36, .52, .38 ],
        prompt: [ .31, .833, .43, .055 ]
    }
};

module.exports = {
    paintedLayout: function(a, i) {
        var h = a / i > 1.18, e = !h && a >= 650, o = h ? "landscape" : e ? "pad-portrait" : "portrait", d = r[o], p = Math.max(a / d.w, i / d.h), n = {
            x: (a - d.w * p) / 2,
            y: (i - d.h * p) / 2,
            width: d.w * p,
            height: d.h * p
        }, w = function(t) {
            return {
                x: n.x + t[0] * n.width,
                y: n.y + t[1] * n.height,
                width: t[2] * n.width,
                height: t[3] * n.height
            };
        }, s = w(d.board), u = w(d.prompt);
        (s.width < 260 || s.height < 205 || i < 500) && (s = {
            x: Math.max(12, (a - 660) / 2),
            y: i < 500 ? 64 : .3 * i,
            width: Math.min(a - 24, 660),
            height: i < 500 ? i - 126 : .56 * i
        }, u = {
            x: a < 500 ? 90 : 200,
            y: i < 500 ? 6 : .19 * i,
            width: a - (a < 500 ? 102 : 212),
            height: 44
        });
        var c = "L21-painted-" + o, g = t(c), m = w("portrait" === o ? [ .34, .082, .44, .04 ] : "landscape" === o ? [ .37, .1, .32, .06 ] : [ .31, .09, .44, .06 ]);
        return {
            width: a,
            height: i,
            art: n,
            board: s,
            prompt: u,
            title: m,
            landscape: h,
            padPortrait: e,
            backgroundKey: c,
            background: g ? g.url : ""
        };
    },
    compositions: r
};