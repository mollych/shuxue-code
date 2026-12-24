var t = require("./BCBDD2C0B0C3014FDADBBAC755DF0946.js").imageAsset, i = {
    portrait: {
        w: 853,
        h: 1844,
        board: [ .09, .385, .82, .385 ],
        title: [ .3, .088, .48, .05 ],
        prompt: [ .33, .173, .46, .05 ]
    },
    "pad-portrait": {
        w: 1086,
        h: 1448,
        board: [ .1, .455, .8, .345 ],
        title: [ .3, .085, .48, .07 ],
        prompt: [ .32, .22, .48, .065 ]
    },
    landscape: {
        w: 1448,
        h: 1086,
        board: [ .265, .407, .595, .37 ],
        title: [ .34, .09, .42, .1 ],
        prompt: [ .36, .245, .355, .06 ]
    }
};

module.exports = {
    paintedLayout: function(h, r) {
        var a = h / r > 1.18, e = !a && h >= 650, d = a ? "landscape" : e ? "pad-portrait" : "portrait", o = i[d], p = r < 700, n = Math.max(h / o.w, r / o.h), w = {
            x: (h - o.w * n) / 2,
            y: 0,
            width: o.w * n,
            height: o.h * n
        }, g = function(t) {
            return {
                x: w.x + t[0] * w.width,
                y: w.y + t[1] * w.height,
                width: t[2] * w.width,
                height: t[3] * w.height
            };
        }, s = g(o.board), c = g(o.title), u = g(o.prompt);
        p && !a && (s = {
            x: 12,
            y: 146,
            width: h - 24,
            height: r - 208
        }, c = {
            x: 100,
            y: 51,
            width: h - 112,
            height: 38
        }, u = {
            x: 90,
            y: 98,
            width: h - 110,
            height: 44
        }), a && (s.height = Math.max(286, s.height)), a && r < 500 && (s = {
            x: 20,
            y: 92,
            width: h - 40,
            height: r - 156
        }, u = {
            x: 180,
            y: 42,
            width: h - 210,
            height: 44
        });
        var x = t("P36-painted-" + d);
        return {
            width: h,
            height: r,
            art: w,
            board: s,
            title: c,
            prompt: u,
            landscape: a,
            padPortrait: e,
            compact: p,
            shortLandscape: a && r < 500,
            backgroundKey: "P36-painted-" + d,
            background: x ? x.url : ""
        };
    },
    compositions: i
};