try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var e = require("../../@babel/runtime/helpers/regeneratorRuntime"), t = require("../../@babel/runtime/helpers/asyncToGenerator"), i = require("../../7A31CE53B0C3014F1C57A654BB811946.js"), r = require("../../19419172B0C3014F7F27F975E5611946.js"), n = require("../E4C82005B0C3014F82AE480210570946.js").NumberHome, a = require("../840CD226B0C3014FE26ABA215C570946.js");

Page({
    data: {
        canvasOk: !0
    },
    onLoad: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this._destroyed = !1, this._visible = !0;
        var t = wx.getStorageSync("memory_number_config") || {}, i = parseInt(wx.getStorageSync("memory_number_last_score_digits"), 10), r = Number.isFinite(i) ? i : 3, n = a.difficultyByKey(t.difficulty).key, s = a.clampDigits(parseInt(t.initialDigits, 10) || r), c = null;
        if ("share" === e.from) {
            n = a.difficultyByKey(e.diff).key, s = a.clampDigits(parseInt(e.digits, 10) || s);
            var o = parseInt(e.score, 10) || s;
            c = "好友达成 ".concat(o, " 位挑战，来按同难度试试！");
        }
        this._initState = {
            difficultyKey: n,
            initialDigits: s,
            invite: c,
            baseSeconds: 3
        };
    },
    onReady: function() {
        var a = this;
        return t(e().mark(function t() {
            var s;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return e.prev = 0, e.next = 1, i.mountCanvas("#home");

                  case 1:
                    if (s = e.sent, !a._destroyed) {
                        e.next = 2;
                        break;
                    }
                    return e.abrupt("return");

                  case 2:
                    a.env = s, a.scene = new n(s, a._initState), a.ticker = r.createTicker(s.canvas, function() {
                        return a.scene.render(Date.now());
                    }), a._visible && a.ticker.start(), e.next = 4;
                    break;

                  case 3:
                    e.prev = 3, e.catch(0), a._destroyed || a.setData({
                        canvasOk: !1
                    });

                  case 4:
                  case "end":
                    return e.stop();
                }
            }, t, null, [ [ 0, 3 ] ]);
        }))();
    },
    onResize: function() {
        var r = this;
        return t(e().mark(function t() {
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    if (r.env) {
                        e.next = 1;
                        break;
                    }
                    return e.abrupt("return");

                  case 1:
                    return e.next = 2, i.resizeCanvas(r.env, "#home");

                  case 2:
                  case "end":
                    return e.stop();
                }
            }, t);
        }))();
    },
    onTouch: function(e) {
        if (this.scene) {
            var t = e.touches && e.touches[0];
            if (t) {
                var r = i.toPoint(this.env, t), n = this.scene.onTap(r.x, r.y);
                if (n) if ("start" === n || "sharedChallenge" === n) {
                    var a = this.scene.state;
                    wx.setStorageSync("memory_number_config", {
                        difficulty: a.difficultyKey,
                        initialDigits: a.initialDigits
                    }), wx.navigateTo({
                        url: "/package-memory/number/game?difficulty=".concat(a.difficultyKey, "&digits=").concat(a.initialDigits)
                    });
                } else "record" === n && wx.navigateTo({
                    url: "/package-memory/number/record"
                });
            }
        }
    },
    onHide: function() {
        this._visible = !1, this.ticker && this.ticker.stop();
    },
    onShow: function() {
        this._visible = !0, this.ticker && this.ticker.start();
    },
    onUnload: function() {
        this._destroyed = !0, this._visible = !1, this.ticker && this.ticker.stop();
    }
});