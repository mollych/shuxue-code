try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var e = require("../../@babel/runtime/helpers/regeneratorRuntime"), t = require("../../@babel/runtime/helpers/asyncToGenerator");

require("../../@babel/runtime/helpers/Arrayincludes");

var a = require("../../7A31CE53B0C3014F1C57A654BB811946.js"), n = require("../../DF725460B0C3014FB9143C677E121946.js"), s = require("../../19419172B0C3014F7F27F975E5611946.js"), r = require("../F0EFE126B0C3014F96898921E4070946.js"), i = r.GameScene, c = r.PHASE, o = getApp(), h = "game_shuerte";

Page({
    data: {
        canvasOk: !0,
        gridSize: 5,
        bgmEnabled: !0,
        showResultModal: !1,
        resultContent: "",
        latestShareTitle: "我在舒尔特挑战中完成训练，快来试试！",
        latestSharePath: "/package-game/shuerte/index",
        latestShareQuery: "",
        maxScores: {
            3: wx.getStorageSync("maxScore3") || 999,
            4: wx.getStorageSync("maxScore4") || 999,
            5: wx.getStorageSync("maxScore5") || 999,
            6: wx.getStorageSync("maxScore6") || 999
        }
    },
    onLoad: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this._destroyed = !1, this._visible = !0;
        var t = parseInt(e.size, 10), a = [ 3, 4, 5, 6 ].includes(t) ? t : 5;
        this.setData({
            gridSize: a
        }), wx.showShareMenu({
            withShareTicket: !0,
            menus: [ "shareAppMessage", "shareTimeline" ]
        });
    },
    onReady: function() {
        return this.initStage(this.data.gridSize);
    },
    initStage: function(r) {
        var c = this;
        return t(e().mark(function t() {
            var o;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return e.prev = 0, e.next = 1, a.mountCanvas("#stage");

                  case 1:
                    if (o = e.sent, !c._destroyed) {
                        e.next = 2;
                        break;
                    }
                    return e.abrupt("return");

                  case 2:
                    c.env = o, c._bgmStarted = !1, c.scene = new i(o, {
                        onCorrect: function() {
                            return n.rightPlay();
                        },
                        onWrong: function() {
                            n.wrongPlay(), wx.vibrateShort && wx.vibrateShort({
                                type: "light"
                            });
                        },
                        onFinish: function(e) {
                            return c.handleFinish(e);
                        }
                    }), c.scene.reset(r), c.ticker = s.createTicker(o.canvas, function() {
                        c.scene.started || c.scene.start(), c.scene.render(), c.maybeStartBgm();
                    }), c._visible && c.ticker.start(), e.next = 4;
                    break;

                  case 3:
                    e.prev = 3, e.catch(0), c._destroyed || c.setData({
                        canvasOk: !1
                    });

                  case 4:
                  case "end":
                    return e.stop();
                }
            }, t, null, [ [ 0, 3 ] ]);
        }))();
    },
    maybeStartBgm: function() {
        this._bgmStarted || this.scene && this.scene.phase === c.PLAYING && this.data.bgmEnabled && (this._bgmStarted = !0, 
        o.playGameBgm(h));
    },
    onResize: function() {
        var n = this;
        return t(e().mark(function t() {
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    if (n.env) {
                        e.next = 1;
                        break;
                    }
                    return e.abrupt("return");

                  case 1:
                    return e.next = 2, a.resizeCanvas(n.env, "#stage");

                  case 2:
                    n.scene && n.scene.relayout();

                  case 3:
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
                var n = a.toPoint(this.env, t);
                this.scene.handleTap(n.x, n.y);
            }
        }
    },
    toggleBgm: function() {
        var e = !this.data.bgmEnabled;
        this.setData({
            bgmEnabled: e
        }), e ? this._bgmStarted = !1 : (o.stopGameBgm(h), this._bgmStarted = !0);
    },
    handleFinish: function(e) {
        o.stopGameBgm(h);
        var t = (e / 1e3).toFixed(3), a = parseFloat(t), n = this.data.gridSize, s = this.data.maxScores, r = parseFloat(s[n]), i = a < r;
        s[n] = Math.min(a, r), wx.setStorageSync("maxScore".concat(n), s[n]), this.setData({
            maxScores: s
        }), this.saveRecord(a);
        var c = "我在舒尔特".concat(n, "x").concat(n, "用时").concat(t, "秒，你能超越我吗？"), u = "from=share&size=".concat(n, "&cost=").concat(t);
        this.setData({
            latestShareTitle: c,
            latestSharePath: "/package-game/shuerte/index?".concat(u),
            latestShareQuery: u,
            resultContent: i ? "新记录！！你的时间：".concat(t, "秒") : "你的时间：".concat(t, "秒\r\n").concat(n, "x").concat(n, "最高记录：").concat(s[n], "秒"),
            showResultModal: !0
        });
    },
    saveRecord: function(e) {
        var t = "shuerte_records", a = wx.getStorageSync(t) || [];
        a.unshift({
            id: "".concat(Date.now(), "_").concat(Math.floor(1e3 * Math.random())),
            ts: Date.now(),
            size: this.data.gridSize,
            cost: e
        }), wx.setStorageSync(t, a.slice(0, 200));
    },
    handleContinueChallenge: function() {
        this.setData({
            showResultModal: !1
        }), this._bgmStarted = !1, this.scene && this.scene.reset(this.data.gridSize);
    },
    handleGiveUpChallenge: function() {
        this.setData({
            showResultModal: !1
        }), o.stopGameBgm(h), wx.navigateBack({
            delta: 1,
            fail: function() {
                return wx.redirectTo({
                    url: "/package-game/shuerte/index"
                });
            }
        });
    },
    handleShareTap: function() {
        wx.showToast({
            title: "已打开分享面板",
            icon: "none"
        });
    },
    onShow: function() {
        this._visible = !0, this.scene && this.scene.onShow(), this.ticker && this.ticker.start(), 
        this.scene && this.scene.phase === c.PLAYING && this.data.bgmEnabled && (this._bgmStarted = !1);
    },
    onHide: function() {
        this._visible = !1, this.scene && this.scene.onHide(), this.ticker && this.ticker.stop(), 
        o.stopGameBgm(h);
    },
    onUnload: function() {
        this._destroyed = !0, this._visible = !1, this.ticker && this.ticker.stop(), 
        o.stopGameBgm(h);
    },
    onShareAppMessage: function() {
        return {
            title: this.data.latestShareTitle,
            path: this.data.latestSharePath
        };
    },
    onShareTimeline: function() {
        return {
            title: this.data.latestShareTitle,
            query: this.data.latestShareQuery || ""
        };
    }
});