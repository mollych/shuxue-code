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
        jiage: 0,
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
            console.log(t.currentTarget.dataset.id);
            var e = parseInt(t.currentTarget.dataset.id, 10);
            if (this.data.answerShow[e]) {
                var a = this.data.answerShow, n = this.data.inptutLen - 1, i = this.data.input_je - a[e].je;
                a = a.filter(function(t, a) {
                    return a !== e;
                }), this.setData({
                    answerShow: a,
                    inptutLen: n,
                    input_je: i
                });
            }
        }
    },
    createtopic: function() {
        clearTimeout(this._feedbackTimer), this._answerLocked = !1;
        var t, e, a, n = this.data.TabCur, i = 0, r = [ {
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
        } ];
        if (0 == n) {
            t = r.slice(0, 6);
            for (var o = 0; o < 3; o++) i += t[Math.floor(6 * Math.random())].je;
            e = 3;
        } else if (1 == n) {
            var s = Math.floor(7 * Math.random());
            t = r.slice(s, s + 6);
            for (var u = 0; u < 3; u++) i += t[Math.floor(6 * Math.random())].je;
            e = 3;
        } else if (2 == n) {
            var c = Math.floor(7 * Math.random());
            t = r.slice(c, c + 6);
            for (var h = 0; h < 4; h++) i += t[Math.floor(6 * Math.random())].je;
            e = 4;
        } else if (3 == n) {
            t = r.slice(0, 6).sort(function() {
                return Math.random() - .5;
            });
            for (var f = 0; f < 4; f++) i += t[Math.floor(6 * Math.random())].je;
            e = 4;
        }
        t.sort(function() {
            return Math.random() - .5;
        });
        var d = Math.ceil(i / 100);
        a = d > 50 ? 100 : d > 20 ? 50 : d > 10 ? 20 : 10, this.setData({
            answerShow: [],
            inptutLen: 0,
            input_je: 0,
            ansImageList: t,
            result: i,
            money: a,
            jiage: (100 * a - i) / 100,
            res_need_PicNum: e
        });
    },
    getClickPic: function(e) {
        var a = this;
        if (!this._answerLocked) {
            var n = e.currentTarget.dataset.id, i = this.data, r = i.answerShow, o = i.ansImageList, s = i.res_need_PicNum, u = i.input_je, c = i.result, h = i.inptutLen;
            u += o[n].je, h += 1, r.push(o[n]), this.setData({
                answerShow: r,
                inptutLen: h,
                input_je: u
            }), s == h && (this._answerLocked = !0, u == c ? (t.rightPlay(), this._feedbackTimer = setTimeout(function() {
                a.createtopic();
            }, 200)) : (t.wrongPlay(), this._feedbackTimer = setTimeout(function() {
                a._answerLocked = !1, a.setData({
                    answerShow: [],
                    inptutLen: 0,
                    input_je: 0
                });
            }, 500)));
        }
    },
    onLoad: function(t) {
        this.createtopic();
    },
    onReady: function() {},
    onShow: function() {},
    onHide: function() {},
    onUnload: function() {
        clearTimeout(this._feedbackTimer);
    },
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {}
});