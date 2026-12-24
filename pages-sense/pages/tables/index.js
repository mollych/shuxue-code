try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var t = require("../../1C55B720B0C3014F7A33DF27CA7D0946.js"), i = require("../../88E93B94B0C3014FEE8F5393AB701946.js").SceneAudio, e = require("../../BCBDD2C0B0C3014FDADBBAC755DF0946.js").audioUrl, o = require("../../D1C9B0D4B0C3014FB7AFD8D3C5201946.js").createStorage, n = require("../../A73256D6B0C3014FC1543ED1628F0946.js").gameUrl;

Page({
    data: {
        column: 2,
        index: 0,
        columns: Array.from({
            length: 9
        }, function(t, i) {
            return i + 1 + " 的口诀";
        }),
        fact: {},
        addition: "",
        rows: [],
        groups: [],
        transposed: !1,
        layout: {
            height: 650,
            width: 375,
            landscape: !1,
            safeBottom: 0
        }
    },
    onLoad: function() {
        this._alive = !0, this._visible = !0, this._reading = 0, this._store = o({
            get: function(t) {
                return wx.getStorageSync(t);
            },
            set: function(t, i) {
                return wx.setStorageSync(t, i);
            },
            remove: function(t) {
                return wx.removeStorageSync(t);
            }
        }), this._audio = new i(wx), this._audio.configure(this._store.load().settings), 
        this._size(), this._choose(2, 0);
    },
    onShow: function() {
        this._visible = !0, this._audio && (this._audio.resume(), this._audio.configure(this._store.load().settings));
    },
    onHide: function() {
        this._visible = !1, this._stop(), this._audio && this._audio.pause();
    },
    onUnload: function() {
        this._alive = !1, this.onHide(), this._audio && this._audio.destroy();
    },
    _stop: function() {
        this._reading++, this._audio && this._audio.stop();
    },
    _size: function() {
        var t = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync(), i = Math.max(240, Number(t.windowWidth) || 375), e = Math.max(220, Number(t.windowHeight) || 650), o = i / e > 1.22 && i >= 560, n = Number(t.screenHeight) || e, s = Math.min(40, Math.max(0, n - (Number(t.safeArea && t.safeArea.bottom) || n)));
        this.setData({
            layout: {
                width: i,
                height: e,
                safeBottom: s,
                landscape: o,
                compact: e < 570 || o && e < 420
            }
        });
    },
    onResize: function() {
        this._size();
    },
    _choose: function(i, e) {
        this._stop();
        var o = t.row(i)[e];
        this._picked = null, this._store.visitFact(o.key), this.setData({
            column: i,
            index: e,
            fact: o,
            transposed: !1,
            addition: Array(o.a).fill(o.b).join(" + ") + " = " + o.product
        }), this._sync();
    },
    _sync: function() {
        var t = this, i = this.data.fact, e = this.data.transposed, o = e ? i.b : i.a, n = e ? i.a : i.b;
        this.setData({
            rows: Array.from({
                length: o
            }, function(i, o) {
                return {
                    id: "row" + o,
                    cells: Array.from({
                        length: n
                    }, function(i, n) {
                        var s = e ? n : o;
                        return {
                            id: s + ":" + (e ? o : n),
                            group: s,
                            selected: s === t._picked
                        };
                    })
                };
            }),
            groups: Array.from({
                length: i.a
            }, function(i, e) {
                return {
                    id: e,
                    selected: e === t._picked
                };
            })
        });
    },
    onGroup: function(t) {
        var i = Number(t.currentTarget.dataset.index);
        !Number.isInteger(i) || i < 0 || i >= this.data.fact.a || (this._picked = this._picked === i ? null : i, 
        this._sync());
    },
    onColumn: function(t) {
        var i = Number(t.detail.value) + 1;
        i >= 1 && i <= 9 && this._choose(i, 0);
    },
    onPrev: function() {
        var t = this.data.column, i = this.data.index - 1;
        i < 0 && (i = (t = 1 === t ? 9 : t - 1) - 1), this._choose(t, i);
    },
    onNext: function() {
        var t = this.data.column, i = this.data.index + 1;
        i >= t && (t = 9 === t ? 1 : t + 1, i = 0), this._choose(t, i);
    },
    onRead: function() {
        var t = this;
        if (this._stop(), this._alive && this._visible) {
            var i = this._reading, o = this.data.fact, n = [ o.a, o.b, o.product ], s = 0, a = function() {
                if (t._alive && t._visible && i === t._reading && s !== n.length) {
                    var o = e("common.number." + n[s++]);
                    o ? t._audio._speak(o, {
                        onDone: a,
                        onError: function() {
                            return t._stop();
                        }
                    }) : a();
                }
            };
            a();
        }
    },
    onTranspose: function() {
        this.setData({
            transposed: !this.data.transposed
        }), this._sync();
    },
    onPractice: function() {
        wx.navigateTo({
            url: n("X43", {
                level: 0
            })
        });
    }
});