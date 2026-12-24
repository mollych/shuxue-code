try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var t = require("../../@babel/runtime/helpers/regeneratorRuntime"), e = require("../../@babel/runtime/helpers/asyncToGenerator"), a = require("../../7A31CE53B0C3014F1C57A654BB811946.js"), i = require("../../DF725460B0C3014FB9143C677E121946.js"), s = require("../../19419172B0C3014F7F27F975E5611946.js"), n = require("../EACCA541B0C3014F8CAACD46E5470946.js").NumberGame, r = require("../840CD226B0C3014FE26ABA215C570946.js"), c = getApp(), o = "memory_number";

Page({
    data: {
        canvasOk: !0,
        phase: "ready",
        bgmEnabled: !0,
        difficulty: "easy",
        difficultyName: "简单",
        startDigits: 3,
        showResultModal: !1,
        resultContent: "",
        latestShareTitle: "我完成了记数挑战，来试试！",
        latestSharePath: "/package-memory/number/index",
        latestShareQuery: ""
    },
    onLoad: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this._destroyed = !1, this._visible = !0;
        var e = r.difficultyByKey(t.difficulty), a = r.clampDigits(parseInt(t.digits, 10) || 3);
        this.setData({
            difficulty: e.key,
            difficultyName: e.name,
            startDigits: a
        }), this._perDigitSec = e.perDigitSec, wx.showShareMenu({
            withShareTicket: !0,
            menus: [ "shareAppMessage", "shareTimeline" ]
        });
    },
    onReady: function() {
        return this.initStage();
    },
    initStage: function() {
        var r = this;
        return e(t().mark(function e() {
            var c;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return t.prev = 0, t.next = 1, a.mountCanvas("#stage");

                  case 1:
                    if (c = t.sent, !r._destroyed) {
                        t.next = 2;
                        break;
                    }
                    return t.abrupt("return");

                  case 2:
                    r.env = c, r._bgmStarted = !1, r.scene = new n(c, {
                        perDigitSec: r._perDigitSec,
                        baseSeconds: 3,
                        difficultyName: r.data.difficultyName,
                        startDigits: r.data.startDigits,
                        callbacks: {
                            onKey: function() {
                                wx.vibrateShort && wx.vibrateShort({
                                    type: "light"
                                });
                            },
                            onCorrect: function() {
                                return i.rightPlay();
                            },
                            onWrong: function() {
                                i.wrongPlay(), wx.vibrateShort && wx.vibrateShort({
                                    type: "heavy"
                                });
                            },
                            onFinish: function(t) {
                                return r.handleFinish(t);
                            }
                        }
                    }), r.ticker = s.createTicker(c.canvas, function() {
                        "running" === r.data.phase && (r.scene.render(), r.maybeStartBgm());
                    }), r._visible && r.ticker.start(), t.next = 4;
                    break;

                  case 3:
                    t.prev = 3, t.catch(0), r._destroyed || r.setData({
                        canvasOk: !1
                    });

                  case 4:
                  case "end":
                    return t.stop();
                }
            }, e, null, [ [ 0, 3 ] ]);
        }))();
    },
    startGame: function() {
        this.scene && (this.scene.reset(this.data.startDigits), this._bgmStarted = !1, 
        this.setData({
            phase: "running"
        }));
    },
    maybeStartBgm: function() {
        !this._bgmStarted && this.data.bgmEnabled && (this._bgmStarted = !0, c.playGameBgm(o));
    },
    onResize: function() {
        var i = this;
        return e(t().mark(function e() {
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    if (i.env) {
                        t.next = 1;
                        break;
                    }
                    return t.abrupt("return");

                  case 1:
                    return t.next = 2, a.resizeCanvas(i.env, "#stage");

                  case 2:
                  case "end":
                    return t.stop();
                }
            }, e);
        }))();
    },
    onTouch: function(t) {
        if (this.scene && "running" === this.data.phase) {
            var e = t.touches && t.touches[0];
            if (e) {
                var i = a.toPoint(this.env, e);
                this.scene.handleTap(i.x, i.y);
            }
        }
    },
    toggleBgm: function() {
        var t = !this.data.bgmEnabled;
        this.setData({
            bgmEnabled: t
        }), t ? this._bgmStarted = !1 : (c.stopGameBgm(o), this._bgmStarted = !0);
    },
    handleFinish: function(t) {
        c.stopGameBgm(o), this.setData({
            phase: "finished"
        }), wx.setStorageSync("memory_number_last_score_digits", t.scoreDigits), 
        this.saveRecord(t), wx.redirectTo({
            url: "/package-memory/number/result?score=".concat(t.scoreDigits, "&fail=").concat(t.failDigits, "&dur=").concat(t.durationSec, "&rounds=").concat(t.successRounds, "&diff=").concat(this.data.difficulty)
        });
    },
    saveRecord: function(t) {
        var e = "memory_number_records", a = wx.getStorageSync(e) || [];
        a.unshift({
            id: "".concat(Date.now(), "_").concat(Math.floor(1e4 * Math.random())),
            createTime: Date.now(),
            difficulty: this.data.difficulty,
            difficultyName: this.data.difficultyName,
            startDigits: this.data.startDigits,
            scoreDigits: t.scoreDigits,
            failDigits: t.failDigits,
            durationSec: t.durationSec,
            successRounds: t.successRounds
        }), wx.setStorageSync(e, a.slice(0, 200));
    },
    handleContinueChallenge: function() {
        this.setData({
            showResultModal: !1
        });
        var t = r.clampDigits(Math.max(this.scene.lastSuccessDigits, this.data.startDigits));
        this.setData({
            startDigits: t
        }), this.scene.reset(t), this._bgmStarted = !1, this.setData({
            phase: "running"
        });
    },
    handleGiveUpChallenge: function() {
        this.setData({
            showResultModal: !1
        }), c.stopGameBgm(o), wx.navigateBack({
            delta: 1,
            fail: function() {
                return wx.redirectTo({
                    url: "/package-memory/number/index"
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
        "running" === this.data.phase && this.data.bgmEnabled && (this._bgmStarted = !1);
    },
    onHide: function() {
        this._visible = !1, this.scene && this.scene.onHide(), this.ticker && this.ticker.stop(), 
        c.stopGameBgm(o);
    },
    onUnload: function() {
        this._destroyed = !0, this._visible = !1, this.ticker && this.ticker.stop(), 
        c.stopGameBgm(o);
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