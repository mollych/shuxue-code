try { require("../../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var e = require("../../../../DF725460B0C3014FB9143C677E121946.js");

Page({
    data: {
        TabCur: 0,
        caidanList: [ "青铜", "白银", "铂金", "钻石" ],
        topicImage: [],
        inputType: 1,
        answer_yuan: "",
        answer_jiao: "",
        answer_fen: "",
        result_yuan: "",
        result_jiao: "",
        result_fen: "",
        answerIdx: 1
    },
    tabSelect: function(e) {
        this.setData({
            TabCur: e.currentTarget.dataset.id,
            scrollLeft: 60 * (e.currentTarget.dataset.id - 1)
        }), this.createtopic();
    },
    createtopic: function() {
        clearTimeout(this._feedbackTimer), this._answerLocked = !1;
        var e = this.data.TabCur;
        console.log(e);
        var t = [ {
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
        } ], a = [], n = 0, r = 0, o = 0, s = 0;
        if (0 === e) {
            var i = Math.floor(10 * Math.random()) < 6, g = Math.floor(2 * Math.random()) + 4;
            for (console.log(i, g, a); a.length < g; ) {
                var h = t[i ? Math.floor(8 * Math.random()) : Math.floor(8 * Math.random() + 3)];
                console.log(h), console.log(h.je), ("f" === h.ty && n + h.je < 10 || "j" === h.ty && r + h.je < 100 || "y" === h.ty && o + h.je < 2e3) && ("f" === h.ty ? n += h.je : "j" === h.ty ? r += h.je : o += h.je, 
                s += h.je, a.push(h.img));
            }
        } else if (1 === e) {
            for (var l = Math.floor(3 * Math.random()) + 4; a.length < l; ) {
                var f = t[Math.floor(15 * Math.random())];
                ("f" === f.ty || "j" === f.ty || "y" === f.ty && o + f.je < 1e3) && (a.push(f.img), 
                s += f.je);
            }
            console.log(a, s);
        } else if (2 === e) {
            var y = Math.floor(3 * Math.random()) + 4;
            for (Math.floor(10 * Math.random()) < 6 ? (a.push("f5.png"), a.push("f5.png"), 
            s = 10) : (a.push("j5.png"), a.push("j5_2.png"), s = 100); a.length < y; ) {
                var j = t[Math.floor(15 * Math.random())];
                ("f" === j.ty || "j" === j.ty || "y" === j.ty && o + j.je < 1e3) && (a.push(j.img), 
                s += j.je);
            }
        } else if (3 === e) for (var u = Math.floor(3 * Math.random()) + 4; a.length < u; ) {
            var c = Math.floor(15 * Math.random());
            a.push(t[c].img), s += t[c].je;
        }
        console.log(a, s), a.sort(function() {
            return Math.random() - .5;
        });
        var p = Math.floor(s / 100), _ = Math.floor(s % 100 / 10), m = s % 10, d = 0;
        d += p > 0 ? 1 : 0, d += _ > 0 ? 1 : 0, d += m > 0 ? 1 : 0, console.log(d, p, _, m);
        var w = 1;
        0 === p && (w = 2), 0 === p && 0 === _ && (w = 3), this.setData({
            topicImage: a,
            result_yuan: p > 0 ? p.toString() : "",
            result_jiao: _ > 0 ? _.toString() : "",
            result_fen: m > 0 ? m.toString() : "",
            inputType: d,
            answerIdx: w,
            answer_yuan: "",
            answer_jiao: "",
            answer_fen: ""
        });
    },
    getClickNum: function(t) {
        var a = this, n = String(t.detail), r = this.data, o = r.answer_yuan, s = r.answer_jiao, i = r.answer_fen, g = r.result_yuan, h = r.result_jiao, l = r.result_fen, f = r.answerIdx;
        if (11 === parseInt(n)) return clearTimeout(this._feedbackTimer), this._answerLocked = !1, 
        o = "", s = "", i = "", f = "" === g ? 2 : 1, "" === g && "" === h && (f = 3), 
        void this.setData({
            answer_yuan: o,
            answer_jiao: s,
            answer_fen: i,
            answerIdx: f
        });
        this._answerLocked || (1 === f && g.length > o.length ? (o += n).length === g.length && (f = parseInt(h) > 0 ? 2 : 3) : 2 === f && h.length > s.length ? (s = n, 
        f = 3) : 3 === f && (i = n), this.setData({
            answer_yuan: o,
            answer_jiao: s,
            answer_fen: i,
            answerIdx: f
        }), parseInt(o || "0") === parseInt(g || "0") && parseInt(s || "0") === parseInt(h || "0") && parseInt(i || "0") === parseInt(l || "0") ? (this._answerLocked = !0, 
        this._feedbackTimer = setTimeout(function() {
            a.setData({
                answer_yuan: "",
                answer_jiao: "",
                answer_fen: ""
            }), a.createtopic();
        }, 500), e.rightPlay()) : o.length === g.length && s.length === h.length && i.length === l.length && (this._answerLocked = !0, 
        this._feedbackTimer = setTimeout(function() {
            a._answerLocked = !1, a.setData({
                answer_yuan: "",
                answer_jiao: "",
                answer_fen: "",
                answerIdx: "" === g ? 2 : 1
            }), "" === g && "" === h && a.setData({
                answerIdx: 3
            });
        }, 500), e.wrongPlay()));
    },
    onUnload: function() {
        clearTimeout(this._feedbackTimer);
    },
    onLoad: function(e) {
        this.createtopic();
    }
});