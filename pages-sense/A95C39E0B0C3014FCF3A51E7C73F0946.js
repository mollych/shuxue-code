var t = require("./BCBDD2C0B0C3014FDADBBAC755DF0946.js").imageAsset, r = {
    portrait: {
        w: 830,
        h: 1896,
        board: [ .11, .405, .78, .345 ],
        title: [ .32, .12, .47, .05 ],
        prompt: [ .34, .187, .49, .045 ]
    },
    "pad-portrait": {
        w: 1086,
        h: 1448,
        board: [ .105, .48, .79, .305 ],
        title: [ .36, .095, .39, .075 ],
        prompt: [ .38, .216, .43, .052 ]
    },
    landscape: {
        w: 1448,
        h: 1086,
        board: [ .315, .395, .545, .38 ],
        title: [ .35, .08, .41, .085 ],
        prompt: [ .35, .2, .44, .07 ]
    }
};

module.exports = {
    paintedLayout: function(a, i) {
        var e = a > 1.18 * i ? "landscape" : a >= 650 ? "pad-portrait" : "portrait", o = r[e], p = Math.max(a / o.w, i / o.h), d = {
            x: (a - o.w * p) / 2,
            y: (i - o.h * p) / 2,
            width: o.w * p,
            height: o.h * p
        };
        "portrait" === e && i < 665 && (d.y = i - 60 - (o.board[1] + o.board[3]) * d.height);
        var h = function(t) {
            return {
                x: d.x + t[0] * d.width,
                y: d.y + t[1] * d.height,
                width: t[2] * d.width,
                height: t[3] * d.height
            };
        }, n = t("S10-painted-" + e);
        return {
            width: a,
            height: i,
            art: d,
            board: h(o.board),
            title: h(o.title),
            prompt: h(o.prompt),
            compact: i < 665,
            landscape: "landscape" === e,
            backgroundKey: "S10-painted-" + e,
            background: n ? n.url : ""
        };
    },
    compositions: r
};