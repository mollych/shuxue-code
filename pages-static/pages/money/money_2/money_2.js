try { require("../../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var t = require("../../../../DF725460B0C3014FB9143C677E121946.js");

Page({
    data: {
        TabCur: 0,
        caidanList: [ "青铜", "白银", "铂金", "钻石" ],
        ansImageList: [],
        answerShow: [],
        result: 0,
        input_je: 0,
        res_need_PicNum: 0,
        result_yuan: 0,
        result_jiao: 0,
        result_fen: 0,
        totalNum: 0,
        inptutLen: 0,
        answerTime: 0
    },
    tabSelect: function(t) {
        this.setData({
            TabCur: t.currentTarget.dataset.id,
            scrollLeft: 60 * (t.currentTarget.dataset.id - 1)
        }), this.createtopic();
    },
    deletePic: function(t) {
        if (!this._answerLocked) {
            var e = parseInt(t.currentTarget.dataset.id, 10);
            if (this.data.answerShow[e]) {
                var a = this.data, i = a.answerShow, n = a.inptutLen, r = a.input_je;
                r -= i[e].je, i = i.filter(function(t, a) {
                    return a !== e;
                }), this.setData({
                    answerShow: i,
                    inptutLen: n - 1,
                    input_je: r
                });
            }
        }
    },
    createtopic: function() {
        clearTimeout(this._feedbackTimer), this._answerLocked = !1;
        var t, e, a = this.data.TabCur, i = 0, n = [ {
            ty: "f",
            img: "f1.png",
            je: 1
        }, {
            ty: "f",
            img: "f2.png",
            je: 2
        }, {
            ty: "f",
            img: "f5.png",
            je: 5
        }, {
            ty: "j",
            img: "j1.png",
            je: 10
        }, {
            ty: "j",
            img: "j1_1.png",
            je: 10
        }, {
            ty: "j",
            img: "j2.png",
            je: 20
        }, {
            ty: "j",
            img: "j5.png",
            je: 50
        }, {
            ty: "j",
            img: "j5_2.png",
            je: 50
        }, {
            ty: "y",
            img: "y1.png",
            je: 100
        }, {
            ty: "y",
            img: "y1_1.png",
            je: 100
        }, {
            ty: "y",
            img: "y5.png",
            je: 500
        }, {
            ty: "y",
            img: "y10.png",
            je: 1e3
        }, {
            ty: "y",
            img: "y20.png",
            je: 2e3
        }, {
            ty: "y",
            img: "y50.png",
            je: 5e3
        }, {
            ty: "y",
            img: "y100.png",
            je: 1e4
        } ];
        if (0 == a) {
            t = n.slice(0, 6);
            for (var r = 0; r < 3; r++) i += t[Math.floor(6 * Math.random())].je;
            e = 3;
        } else if (1 == a) {
            var s = Math.floor(7 * Math.random());
            t = n.slice(s, s + 6);
            for (var o = 0; o < 3; o++) i += t[Math.floor(6 * Math.random())].je;
            e = 3;
        } else if (2 == a) {
            var u = Math.floor(7 * Math.random());
            t = n.slice(u, u + 6);
            for (var c = 0; c < 4; c++) i += t[Math.floor(6 * Math.random())].je;
            e = 4;
        } else if (3 == a) {
            t = n.slice(0, 6);
            for (var h = 0; h < 4; h++) i += t[Math.floor(6 * Math.random())].je;
            e = 4;
        }
        t.sort(function() {
            return Math.random() - .5;
        });
        var f = Math.floor(i / 100), g = Math.floor(i % 100 / 10), j = i % 10;
        this.setData({
            answerShow: [],
            inptutLen: 0,
            input_je: 0,
            ansImageList: t,
            result: i,
            result_yuan: f,
            result_jiao: g,
            result_fen: j,
            res_need_PicNum: e
        });
    },
    getClickPic: function(e) {
        var a = this;
        if (!this._answerLocked) {
            var i = e.currentTarget.dataset.id, n = this.data, r = n.answerShow, s = n.ansImageList, o = n.res_need_PicNum, u = n.input_je, c = n.result, h = n.inptutLen;
            u += s[i].je, h += 1, r.push(s[i]), this.setData({
                answerShow: r,
                inptutLen: h,
                input_je: u
            }), o == h && (this._answerLocked = !0, u == c ? (t.rightPlay(), this._feedbackTimer = setTimeout(function() {
                a.createtopic(), a.setData({
                    answerShow: [],
                    inptutLen: 0,
                    input_je: 0
                });
            }, 500)) : (t.wrongPlay(), this._feedbackTimer = setTimeout(function() {
                a._answerLocked = !1, a.setData({
                    answerShow: [],
                    inptutLen: 0,
                    input_je: 0
                });
            }, 500)));
        }
    },
    onUnload: function() {
        clearTimeout(this._feedbackTimer);
    },
    onLoad: function(t) {
        this.createtopic();
    }
});