try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var e = require("../../@babel/runtime/helpers/regeneratorRuntime"), t = require("../../@babel/runtime/helpers/asyncToGenerator"), n = require("../../7A31CE53B0C3014F1C57A654BB811946.js"), r = require("../../19419172B0C3014F7F27F975E5611946.js"), a = require("../1A00A270B0C3014F7C66CA7774370946.js").NbackHome, i = require("../4EC636E3B0C3014F28A05EE47D370946.js");

Page({
    data: {
        canvasOk: !0
    },
    onLoad: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this._destroyed = !1, this._visible = !0;
        var t = wx.getStorageSync("memory_nback_config") || {}, n = i.levelByKey(t.level).key, r = i.normalizeN(parseInt(t.n, 10) || i.levelByKey(n).suggestN), a = null;
        if ("share" === e.from) {
            n = i.levelByKey(e.level).key, r = i.normalizeN(parseInt(e.n, 10) || r);
            var s = e.acc ? "".concat(e.acc, "%") : "未知";
            a = "好友完成了 ".concat(r, "-back（").concat(s, "），来挑战TA！");
        }
        this._initState = {
            levelKey: n,
            n: r,
            invite: a
        };
    },
    onReady: function() {
        var i = this;
        return t(e().mark(function t() {
            var s;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return e.prev = 0, e.next = 1, n.mountCanvas("#home");

                  case 1:
                    if (s = e.sent, !i._destroyed) {
                        e.next = 2;
                        break;
                    }
                    return e.abrupt("return");

                  case 2:
                    i.env = s, i.scene = new a(s, i._initState), i.ticker = r.createTicker(s.canvas, function() {
                        return i.scene.render(Date.now());
                    }), i._visible && i.ticker.start(), e.next = 4;
                    break;

                  case 3:
                    e.prev = 3, e.catch(0), i._destroyed || i.setData({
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
                    return e.next = 2, n.resizeCanvas(r.env, "#home");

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
                var r = n.toPoint(this.env, t), a = this.scene.onTap(r.x, r.y);
                if (a) if ("start" === a || "sharedChallenge" === a) {
                    var i = this.scene.state;
                    wx.setStorageSync("memory_nback_config", {
                        level: i.levelKey,
                        n: i.n
                    }), wx.navigateTo({
                        url: "/package-memory/nback/game?level=".concat(i.levelKey, "&n=").concat(i.n)
                    });
                } else "record" === a && wx.navigateTo({
                    url: "/package-memory/nback/record"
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