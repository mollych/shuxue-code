var t = require("./BCBDD2C0B0C3014FDADBBAC755DF0946.js").imageAsset;

module.exports = {
    paintedLayout: function(r, e, a) {
        var i = !a && r >= 650, h = a ? {
            w: 1448,
            h: 1086
        } : i ? {
            w: 1086,
            h: 1448
        } : {
            w: 853,
            h: 1844
        }, d = Math.max(r / h.w, e / h.h), o = {
            x: (r - h.w * d) / 2,
            y: 0,
            width: h.w * d,
            height: h.h * d
        }, n = function(t, r, e, a) {
            return {
                x: o.x + t * o.width,
                y: o.y + r * o.height,
                width: e * o.width,
                height: a * o.height
            };
        }, u = a ? n(.29, .435, .57, .345) : i ? n(.13, .45, .74, .31) : n(.11, .38, .78, .36), p = a ? n(.325, .249, .395, .082) : i ? n(.35, .23, .445, .063) : n(.355, .178, .48, .061), w = "S01-painted-" + (a ? "landscape" : i ? "pad-portrait" : "portrait");
        return {
            art: o,
            board: u,
            prompt: p,
            padPortrait: i,
            backgroundKey: w,
            background: t(w).url
        };
    }
};