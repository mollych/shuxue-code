module.exports = {
    createLayout: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 420, o = Math.round(e * Math.sqrt(2)), r = Number(t.fontSize) || 16, a = Number(t.lineSpace) || 30, i = Math.max(7, Math.round(.5 * r)), n = Math.max(5, Math.round(.45 * a)), d = 2 * i + 8, c = i + 12, h = d + c + 6, u = e - 32, s = o - 32 - 22, H = i + 10;
        return {
            width: e,
            height: o,
            P: {
                margin: 16,
                qpx: i,
                ls: n,
                contentW: u,
                titleH: d,
                subH: c,
                dividerH: 6,
                headerH: h,
                footerH: 22,
                secHeadH: i + 12,
                rowH: i + n,
                vRowH: 4 * i + n,
                cols: 4,
                vCols: 4,
                picCols: 4,
                picBoxPad: 3,
                picInnerPad: 4,
                picItemsPerRow: 5,
                picItemH: Math.max(9, Math.floor((u / 4 - 6 - 8) / 5)),
                picAnswerH: H,
                picRowH: 120,
                budget0: s - h,
                budget: s
            }
        };
    }
};