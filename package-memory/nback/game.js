try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var e = require("../../@babel/runtime/helpers/regeneratorRuntime"), t = require("../../@babel/runtime/helpers/asyncToGenerator"), a = require("../../7A31CE53B0C3014F1C57A654BB811946.js"), s = require("../../DF725460B0C3014FB9143C677E121946.js"), n = require("../../19419172B0C3014F7F27F975E5611946.js"), r = require("../66A8D5A2B0C3014F00CEBDA58A270946.js").NbackGame, i = require("../4EC636E3B0C3014F28A05EE47D370946.js"), c = getApp(), o = "memory_nback";

Page({
    data: {
        canvasOk: !0,
        phase: "ready",
        paused: !1,
        bgmEnabled: !0,
        levelName: "简单",
        nValue: 1,
        showResultModal: !1,
        resultContent: "",
        latestShareTitle: "我刚完成了 N-back 挑战，来试试！",
        latestSharePath: "/package-memory/nback/index",
        latestShareQuery: ""
    },
    onLoad: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this._destroyed = !1, this._visible = !0, this._level = i.levelByKey(e.level), 
        this._n = i.normalizeN(parseInt(e.n, 10) || this._level.suggestN), this.setData({
            levelName: this._level.name,
            nValue: this._n
        }), wx.showShareMenu({
            withShareTicket: !0,
            menus: [ "shareAppMessage", "shareTimeline" ]
        });
    },
    onReady: function() {
        return this.initStage();
    },
    initStage: function() {
        var s = this;
        return t(e().mark(function t() {
            var r;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return e.prev = 0, e.next = 1, a.mountCanvas("#stage");

                  case 1:
                    if (r = e.sent, !s._destroyed) {
                        e.next = 2;
                        break;
                    }
                    return e.abrupt("return");

                  case 2:
                    s.env = r, s._bgmStarted = !1, s.ticker = n.createTicker(r.canvas, function() {
                        "running" === s.data.phase && s.scene && (s.scene.render(), 
                        s.maybeStartBgm());
                    }), s._visible && s.ticker.start(), e.next = 4;
                    break;

                  case 3:
                    e.prev = 3, e.catch(0), s._destroyed || s.setData({
                        canvasOk: !1
                    });

                  case 4:
                  case "end":
                    return e.stop();
                }
            }, t, null, [ [ 0, 3 ] ]);
        }))();
    },
    startGame: function() {
        var a = this;
        return t(e().mark(function t() {
            var s;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    if (a.env && !a._destroyed && "loading" !== a.data.phase) {
                        e.next = 1;
                        break;
                    }
                    return e.abrupt("return");

                  case 1:
                    if ("animal" !== a._level.kind) {
                        e.next = 6;
                        break;
                    }
                    return a.setData({
                        phase: "loading"
                    }), s = i.buildPool(a._level).map(function(e) {
                        return e.src;
                    }), e.prev = 2, e.next = 3, n.loadImages(a.env.canvas, s);

                  case 3:
                    a._images = e.sent, e.next = 5;
                    break;

                  case 4:
                    e.prev = 4, e.catch(2), a._images = {};

                  case 5:
                    e.next = 7;
                    break;

                  case 6:
                    a._images = {};

                  case 7:
                    if (!a._destroyed) {
                        e.next = 8;
                        break;
                    }
                    return e.abrupt("return");

                  case 8:
                    a.makeScene(), a._autoPaused = !a._visible, a._autoPaused && a.scene.pause(), 
                    a._bgmStarted = !1, a.setData({
                        phase: "running",
                        paused: a._autoPaused
                    });

                  case 9:
                  case "end":
                    return e.stop();
                }
            }, t, null, [ [ 2, 4 ] ]);
        }))();
    },
    makeScene: function() {
        var e = this;
        this.scene = new r(this.env, {
            level: this._level,
            n: this._n,
            images: this._images,
            callbacks: {
                onAnswer: function(e) {
                    e ? s.rightPlay() : s.wrongPlay(), wx.vibrateShort && wx.vibrateShort({
                        type: "light"
                    });
                },
                onFinish: function(t) {
                    return e.handleFinish(t);
                }
            }
        });
    },
    maybeStartBgm: function() {
        this._bgmStarted || !this.data.bgmEnabled || this.data.paused || (this._bgmStarted = !0, 
        c.playGameBgm(o));
    },
    onResize: function() {
        var s = this;
        return t(e().mark(function t() {
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    if (s.env) {
                        e.next = 1;
                        break;
                    }
                    return e.abrupt("return");

                  case 1:
                    return e.next = 2, a.resizeCanvas(s.env, "#stage");

                  case 2:
                  case "end":
                    return e.stop();
                }
            }, t);
        }))();
    },
    onTouch: function(e) {
        if (this.scene && "running" === this.data.phase) {
            var t = e.touches && e.touches[0];
            if (t) {
                var s = a.toPoint(this.env, t);
                this.scene.handleTap(s.x, s.y);
            }
        }
    },
    togglePause: function() {
        this.scene && (this.scene.paused ? (this.scene.resume(), this.setData({
            paused: !1
        }), this._bgmStarted = !1) : (this.scene.pause(), this.setData({
            paused: !0
        }), c.stopGameBgm(o), this._bgmStarted = !0));
    },
    toggleBgm: function() {
        var e = !this.data.bgmEnabled;
        this.setData({
            bgmEnabled: e
        }), e ? this._bgmStarted = !1 : (c.stopGameBgm(o), this._bgmStarted = !0);
    },
    handleFinish: function(e) {
        "finished" !== this.data.phase && (this.setData({
            phase: "finished"
        }), this.ticker && this.ticker.stop(), c.stopGameBgm(o), this.saveRecord(e), 
        wx.redirectTo({
            url: "/package-memory/nback/result?acc=".concat(e.accuracy, "&correct=").concat(e.correct, "&total=").concat(e.total, "&dur=").concat(e.durationSec, "&level=").concat(this._level.key, "&n=").concat(this._n)
        }));
    },
    saveRecord: function(e) {
        var t = "memory_nback_records", a = wx.getStorageSync(t) || [];
        a.unshift({
            id: "".concat(Date.now(), "_").concat(Math.floor(1e4 * Math.random())),
            createTime: Date.now(),
            level: this._level.key,
            levelName: this._level.name,
            nValue: this._n,
            rounds: this._level.rounds,
            durationSec: e.durationSec,
            accuracy: e.accuracy,
            correct: e.correct,
            total: e.total,
            hit: e.hit,
            miss: e.miss,
            falseAlarm: e.falseAlarm,
            correctReject: e.correctReject,
            forgot: e.forgot
        }), wx.setStorageSync(t, a.slice(0, 200));
    },
    handleContinueChallenge: function() {
        var e = this;
        this.makeScene(), this._bgmStarted = !1, this.setData({
            showResultModal: !1,
            phase: "running",
            paused: !1
        }, function() {
            e.ticker && e.ticker.stop(), e.ticker = n.createTicker(e.env.canvas, function() {
                "running" === e.data.phase && e.scene && (e.scene.render(), e.maybeStartBgm());
            }), e._visible && e.ticker.start();
        });
    },
    handleGiveUpChallenge: function() {
        this.setData({
            showResultModal: !1
        }), c.stopGameBgm(o), wx.navigateBack({
            delta: 1,
            fail: function() {
                return wx.redirectTo({
                    url: "/package-memory/nback/index"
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
    goRecord: function() {
        wx.navigateTo({
            url: "/package-memory/nback/record"
        });
    },
    onShow: function() {
        this._visible = !0, this.ticker && this.ticker.start(), this._autoPaused && this.scene && "running" === this.data.phase && (this.scene.resume(), 
        this._autoPaused = !1, this.setData({
            paused: !1
        }), this.data.bgmEnabled && (this._bgmStarted = !1));
    },
    onHide: function() {
        this._visible = !1, this.scene && !this.scene.paused && (this.scene.pause(), 
        this._autoPaused = !0, this.setData({
            paused: !0
        })), this.ticker && this.ticker.stop(), c.stopGameBgm(o), this._bgmStarted = !0;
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