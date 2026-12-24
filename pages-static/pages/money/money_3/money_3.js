try { require("../../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var a = require("../../../../DF725460B0C3014FB9143C677E121946.js");

Page({
    data: {
        TabCur: 0,
        caidanList: [ "青铜", "白银", "铂金", "钻石" ],
        inputType: 1,
        answer_yuan: "",
        answer_jiao: "",
        answer_fen: "",
        topic: "",
        result_yuan: "",
        result_jiao: "",
        result_fen: "",
        answerIdx: 1
    },
    tabSelect: function(a) {
        this.setData({
            TabCur: a.currentTarget.dataset.id,
            scrollLeft: 60 * (a.currentTarget.dataset.id - 1)
        }), this.createtopic();
    },
    createtopic: function() {
        clearTimeout(this._feedbackTimer), this._answerLocked = !1;
        var a = this.data.TabCur, t = 0, e = "";
        if (0 == a) {
            var r = Math.floor(15 * Math.random());
            if (r > 10) {
                var n = 10 * Math.floor(9 * Math.random() + 1) + Math.floor(9 * Math.random() + 1);
                e = Math.floor(10 * Math.random()) > 5 ? n + "分 =" : n / 100 + "元 =", 
                t = n;
            } else if (r > 5) {
                var o = 100 * Math.floor(9 * Math.random() + 1) + 10 * Math.floor(9 * Math.random() + 1);
                e = r > 10 ? o + "分" : r > 5 ? o / 10 + "角" : o / 100 + "元 =", t = o;
            } else {
                var s = 100 * Math.floor(9 * Math.random() + 1) + Math.floor(9 * Math.random() + 1);
                e = Math.floor(10 * Math.random()) > 5 ? s + "分 =" : s / 100 + "元 =", 
                t = s;
            }
        } else if (1 == a) {
            var h, i, l, f = Math.floor(15 * Math.random());
            if (Math.floor(10 * Math.random()) > 5) {
                h = Math.floor(7 * Math.random() + 1), i = Math.floor(7 * Math.random() + 1);
                var d = Math.floor(Math.random() * (9 - h - 1 + 1) + 1), M = Math.floor(Math.random() * (9 - i - 1 + 1) + 1);
                l = "+", f > 10 ? (e = 10 * h + "分 " + l + " " + (10 * d + M) + "分 =", 
                t = 10 * h + 10 * d + M) : f > 5 ? (e = 100 * h + "分 " + l + " " + (100 * d + 10 * M) + "分 =", 
                t = 100 * h + 100 * d + 10 * M) : (e = 100 * h + "分 " + l + " " + (100 * d + M) + "分 =", 
                t = 100 * h + 100 * d + M);
            } else {
                h = Math.floor(7 * Math.random() + 3), i = Math.floor(7 * Math.random() + 3);
                var u = Math.floor(Math.random() * (h - 1 - 1 + 1) + 1), c = Math.floor(Math.random() * (i - 1 - 1 + 1) + 1);
                l = "-", f > 10 ? (e = 10 * h + i + "分 " + l + " " + 10 * u + "分 =", 
                t = 10 * h + i - 10 * u) : f > 5 ? (e = 100 * h + 10 * i + "分 " + l + " " + 100 * u + "分 =", 
                t = 100 * h + 10 * i - 100 * u) : (e = 100 * h + i + "分 " + l + " " + c + "分 =", 
                t = 100 * h + i - c);
            }
        } else if (2 == a) {
            var _, m, w, g, p;
            if (_ = Math.floor(7 * Math.random() + 3), m = Math.floor(7 * Math.random() + 1), 
            w = Math.floor(Math.random() * (_ - 2) + 1), g = Math.floor(Math.random() * (9 - m) + 1), 
            Math.random() > .5 ? (e = 10 * _ + m + "分 " + (p = "+") + " " + (10 * w + g) + "分 =", 
            t = 10 * _ + m + 10 * w + g) : (e = 10 * _ + m + "分 " + (p = "-") + " " + (10 * w + g) + "分 =", 
            t = 10 * _ + m - (10 * w + g)), t <= 0) {
                var T = [ w, _ ], v = [ g, m ];
                e = 10 * (_ = T[0]) + (m = v[0]) + "分 " + p + " " + (10 * (w = T[1]) + (g = v[1])) + "分 =", 
                t = 10 * _ + m - (10 * w + g);
            }
        } else if (3 == a) {
            var y = Math.floor(4 * Math.random() + 5), k = Math.floor(9 * Math.random() + 1), I = Math.floor(9 * Math.random() + 1);
            e = y + "元 - " + k + "角" + I + "分 =", t = 100 * y - 10 * k - I;
        }
        var j = Math.floor(t / 100), L = Math.floor(t % 100 / 10), b = t % 10, D = (j > 0 ? 1 : 0) + (L > 0 ? 1 : 0) + (b > 0 ? 1 : 0), S = j > 0 ? 1 : L > 0 ? 2 : 3;
        this.setData({
            topic: e,
            result_yuan: j > 0 ? j.toString() : "",
            result_jiao: L > 0 ? L.toString() : "",
            result_fen: b > 0 ? b.toString() : "",
            inputType: D,
            answerIdx: S,
            answer_yuan: "",
            answer_jiao: "",
            answer_fen: ""
        });
    },
    getClickNum: function(t) {
        var e = this, r = String(t.detail), n = this.data, o = n.answer_yuan, s = n.answer_jiao, h = n.answer_fen, i = n.result_yuan, l = n.result_jiao, f = n.result_fen, d = n.answerIdx;
        if (11 == parseInt(r)) return clearTimeout(this._feedbackTimer), this._answerLocked = !1, 
        void this.setData({
            answer_yuan: "",
            answer_jiao: "",
            answer_fen: "",
            answerIdx: i ? 1 : l ? 2 : 3
        });
        this._answerLocked || (1 == d && i.length > o.length ? (o += r).length == i.length && (d = l ? 2 : 3) : 2 == d && l.length > s.length ? (s = r, 
        d = 3) : 3 == d && (h = r), this.setData({
            answer_yuan: o,
            answer_jiao: s,
            answer_fen: h,
            answerIdx: d
        }), parseInt(o || "0") == parseInt(i || "0") && parseInt(s || "0") == parseInt(l || "0") && parseInt(h || "0") == parseInt(f || "0") ? (this._answerLocked = !0, 
        this._feedbackTimer = setTimeout(function() {
            e._answerLocked = !1, e.setData({
                answer_yuan: "",
                answer_jiao: "",
                answer_fen: ""
            }), e.createtopic();
        }, 500), a.rightPlay()) : o.length == i.length && s.length == l.length && h.length == f.length && (this._answerLocked = !0, 
        this._feedbackTimer = setTimeout(function() {
            e._answerLocked = !1, e.setData({
                answer_yuan: "",
                answer_jiao: "",
                answer_fen: "",
                answerIdx: i ? 1 : l ? 2 : 3
            });
        }, 500), a.wrongPlay()));
    },
    onLoad: function(a) {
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