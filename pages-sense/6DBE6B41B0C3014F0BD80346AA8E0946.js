var t = require("../@babel/runtime/helpers/createForOfIteratorHelper.js"), e = require("./CDAE4D22B0C3014FABC82525C27E0946.js"), i = e.starGeometry, s = e.hitStar, n = require("./05CEB9F2B0C3014F63A8D1F584AE0946.js").draw, o = require("./DC3CB412B0C3014FBA5ADC15A55E0946.js").StarAudio, a = require("./20A806A0B0C3014F46CE6EA7979E0946.js").createStarProgress, r = require("./0771C1E4B0C3014F6117A9E38C7E0946.js").paintedLayout, h = require("./D4E2EBA0B0C3014FB28483A7CFAE0946.js").phraseFor;

function c(t, e) {
    var i = {};
    try {
        i = t.getWindowInfo ? t.getWindowInfo() : t.getSystemInfoSync();
    } catch (t) {}
    var s = i;
    try {
        s = t.getSystemInfoSync();
    } catch (t) {}
    var n = Math.max(220, Number(e && e.width) || Number(i.windowWidth) || 390), o = Math.max(300, Number(e && e.height) || Number(i.windowHeight) || 800), a = i.safeArea || s.safeArea || {}, h = Math.min(48, Math.max(0, Number(a.left) || 0)), c = Math.min(48, Math.max(0, n - (Number(a.right) || n))), _ = 100;
    try {
        var u = t.getMenuButtonBoundingClientRect();
        u && u.left > 0 && (_ = Math.max(44, n - u.left + 8 - c));
    } catch (t) {}
    var l = n >= 650 && n / o > 1.18;
    return Object.assign({
        width: n,
        height: o,
        safeLeft: h,
        safeRight: c,
        navRight: _,
        top: Math.min(56, Math.max(0, Number(i.statusBarHeight || s.statusBarHeight) || 0)),
        bottom: Math.min(32, Math.max(0, (Number(s.screenHeight) || o) - (Number(a.bottom) || Number(s.screenHeight) || o))),
        tablet: n >= 650,
        landscape: l,
        compact: o < 665,
        dpr: Math.min(2, Math.max(1, Number(i.pixelRatio) || 2))
    }, r(n, o, l));
}

function _(t) {
    var e = t.publicState();
    return Object.assign({}, e, {
        mascot: "CORRECT" === e.phase ? "happy" : e.guide || "CHOOSE" === e.phase ? "talk" : "idle",
        showOptions: "CHOOSE" === e.phase,
        showNext: "CORRECT" === e.phase,
        showSummary: "SUMMARY" === e.phase,
        task: "CORRECT" === e.phase ? "太棒了，数对啦！" : "CHOOSE" === e.phase ? e.wrong ? "我们再数一数" : 0 === e.pool ? "一颗也没有，选一选" : "一共有几颗？" : "LIGHT_TARGET" === e.kind ? "点亮 " + e.target + " 颗星星" : "点亮每颗星星",
        progressCards: e.progressDots.map(function(t, e) {
            return {
                id: e,
                className: t
            };
        }),
        answerCards: e.choices.map(function(t, e) {
            return {
                value: t,
                style: [ "blue", "gold", "pink" ][e]
            };
        }),
        parentTask: e.speech
    });
}

module.exports = {
    createStarPage: function(e) {
        var r = (e = e || {}).api || ("undefined" != typeof wx ? wx : null), u = e.getCurrentPages || ("function" == typeof getCurrentPages ? getCurrentPages : function() {
            return [];
        });
        return {
            data: {
                artError: !1,
                loaded: !1,
                error: "",
                metric: {
                    width: 390,
                    height: 800,
                    top: 0,
                    bottom: 0
                },
                view: {
                    progressCards: [],
                    answerCards: []
                },
                speechChars: [],
                speechIndex: -1,
                sound: !0,
                voice: !0,
                reduceMotion: !1,
                parentOpen: !1
            },
            onLoad: function(t) {
                t = t || {}, this._alive = !0, this._visible = !0, this._epoch = 0, 
                this._layoutVersion = 0, this._timers = [], this._fx = {}, this._progress = a(r);
                var e = this._progress.open({
                    level: t.level || 0,
                    seed: Number(t.seed) || Date.now() >>> 0,
                    resume: "1" === t.resume,
                    guideSeen: !1
                });
                this._session = e.session, this._sessionId = e.sessionId, this._audio = new o(r), 
                this._metric = c(r), this._preferences(), this.setData({
                    metric: this._metric,
                    view: _(this._session)
                });
            },
            onReady: function() {
                var t = this;
                this._ready = !0, this._fitViewport(function() {
                    "SUMMARY" !== t._session.phase && t._initCanvas(), t._promptVoice();
                });
            },
            onShow: function() {
                var t = this;
                this._alive && (this._visible = !0, this._preferences(), this._audio.resume(), 
                this._metric = c(r), this.setData({
                    metric: this._metric
                }, function() {
                    t._alive && t._ready && t._fitViewport(function() {
                        t._canvas ? t._remeasure() : "SUMMARY" !== t._session.phase && t._initCanvas(), 
                        t._promptVoice();
                    });
                }));
            },
            onHide: function() {
                this._visible = !1, this._cancelVoice(), this._pauseLoop(), this._touchDown = null, 
                this._save(), this._audio && this._audio.pause();
            },
            onUnload: function() {
                this.onHide(), this._alive = !1, this._layoutVersion++, this._audio && this._audio.destroy(), 
                this._canvas = null, this._context = null;
            },
            onResize: function(t) {
                var e = this;
                this._alive && (this._layoutVersion++, this._pauseLoop(), this._touchDown = null, 
                this._stageRect = null, this._metric = c(r, t && t.size), this.setData({
                    metric: this._metric
                }, function() {
                    e._alive && e._ready && e._fitViewport(function() {
                        e._canvas ? e._remeasure() : "SUMMARY" !== e._session.phase && e._initCanvas();
                    });
                }));
            },
            _fitViewport: function(t) {
                var e = this, i = this._viewportVersion = (this._viewportVersion || 0) + 1, s = r.createSelectorQuery().in(this), n = s.select(".s01-screen");
                "function" == typeof n.boundingClientRect ? (n.boundingClientRect(), 
                s.exec(function(s) {
                    if (e._alive && e._visible && i === e._viewportVersion) {
                        var n = s && s[0];
                        n && n.width > 0 && n.height > 0 ? (e._metric = c(r, n), 
                        e.setData({
                            metric: e._metric
                        }, t)) : t();
                    }
                })) : t();
            },
            _preferences: function() {
                var t = this._progress.settings();
                this._reduceMotion = !!t.reduceMotion, this._audio.configure(t), 
                this.setData({
                    sound: !1 !== t.sound,
                    voice: !1 !== t.voice,
                    reduceMotion: this._reduceMotion
                });
            },
            _active: function() {
                return this._alive && this._visible && this._session && "SUMMARY" !== this._session.phase && !this.data.error && !this.data.parentOpen;
            },
            _cancelVoice: function() {
                this._epoch++;
                var e, i = t(this._timers || []);
                try {
                    for (i.s(); !(e = i.n()).done; ) {
                        var s = e.value;
                        clearTimeout(s);
                    }
                } catch (t) {
                    t = t;
                    i.e(t);
                } finally {
                    i.f();
                }
                this._timers = [], this._audio && this._audio.stop(), this._alive && this.setData({
                    speechChars: [],
                    speechIndex: -1
                });
            },
            _later: function(t, e) {
                var i = this, s = this._epoch, n = this._session, o = n.roundIndex, a = n.phase, r = setTimeout(function() {
                    i._timers = i._timers.filter(function(t) {
                        return t !== r;
                    }), i._active() && i._epoch === s && i._session === n && n.roundIndex === o && n.phase === a && t();
                }, e);
                this._timers.push(r);
            },
            _speak: function(t, e, i) {
                var s = this;
                if (this._active()) {
                    var n = this._epoch, o = h(t, i);
                    this.setData({
                        speechChars: Array.from(o.text),
                        speechIndex: -1
                    });
                    var a = {
                        onWord: function(t) {
                            s._alive && s._epoch === n && s.setData({
                                speechIndex: t
                            });
                        },
                        onDone: function() {
                            s._active() && s._epoch === n && (s.setData({
                                speechChars: [],
                                speechIndex: -1
                            }), e && e());
                        },
                        onError: function() {
                            s._alive && s._epoch === n && s.setData({
                                speechChars: [],
                                speechIndex: -1
                            });
                        }
                    };
                    "target" === t ? this._audio.sayTemplate("S01.target", i, a) : (delete a.onError, 
                    this._audio.say(t, a));
                }
            },
            _promptVoice: function() {
                if (this._active()) {
                    var t = this._session.publicState();
                    this._speak("TAPPING" === t.phase ? "LIGHT_TARGET" === t.kind ? "target" : "intro" : "CHOOSE" === t.phase ? 0 === this._session.question.count ? "zero" : "question" : (t.kind, 
                    "next"), null, {
                        target: t.target
                    });
                }
            },
            _initCanvas: function() {
                var t = this;
                if (this._alive && "SUMMARY" !== this._session.phase) {
                    var e = ++this._layoutVersion;
                    r.createSelectorQuery().in(this).select("#starCanvas").fields({
                        node: !0,
                        size: !0,
                        rect: !0
                    }).exec(function(i) {
                        if (t._alive && e === t._layoutVersion && "SUMMARY" !== t._session.phase) {
                            var s = i && i[0];
                            if (s && s.node && s.width && s.height) try {
                                if (t._canvas = s.node, t._context = s.node.getContext("2d"), 
                                !t._context) throw new Error("Context unavailable");
                                t._resizeStage(s) && (t.setData({
                                    loaded: !0,
                                    error: ""
                                }), t._startLoop());
                            } catch (e) {
                                e = e;
                                t._fail(e.message);
                            } else t._fail("Canvas unavailable");
                        }
                    });
                }
            },
            _resizeStage: function(t) {
                return this._touchDown = null, this._stageRect = t, this._width = t.width, 
                this._height = t.height, this._canvas.width = Math.round(t.width * this._metric.dpr), 
                this._canvas.height = Math.round(t.height * this._metric.dpr), this._context.setTransform(this._metric.dpr, 0, 0, this._metric.dpr, 0, 0), 
                !this._active() && !this.data.error || this._render(Date.now());
            },
            _remeasure: function() {
                var t = this;
                if (this._alive && this._canvas && "SUMMARY" !== this._session.phase) {
                    var e = ++this._layoutVersion;
                    this._pauseLoop(), this._stageRect = null, (r.nextTick || function(t) {
                        t();
                    })(function() {
                        t._alive && e === t._layoutVersion && r.createSelectorQuery().in(t).select("#starCanvas").fields({
                            size: !0,
                            rect: !0
                        }).exec(function(i) {
                            if (t._alive && e === t._layoutVersion && "SUMMARY" !== t._session.phase) {
                                var s = i && i[0];
                                if (s && s.width && s.height) try {
                                    t._resizeStage(s) && t._startLoop();
                                } catch (e) {
                                    e = e;
                                    t._fail(e.message);
                                } else t._fail("Canvas measurement unavailable");
                            }
                        });
                    });
                }
            },
            _startLoop: function() {
                var t = this;
                if (!this._running && this._canvas && this._active()) {
                    this._running = !0;
                    var e = (this._loopToken || 0) + 1;
                    this._loopToken = e;
                    var i = this._canvas.requestAnimationFrame ? this._canvas.requestAnimationFrame.bind(this._canvas) : function(t) {
                        return setTimeout(t, 33);
                    }, s = function() {
                        t._running && t._active() && e === t._loopToken && (t._frame = null, 
                        t._render(Date.now()), t._running && t._active() && e === t._loopToken && (t._frame = i(s)));
                    };
                    this._frame = i(s);
                }
            },
            _pauseLoop: function() {
                this._running = !1, this._loopToken = (this._loopToken || 0) + 1, 
                null != this._frame && (this._canvas && this._canvas.cancelAnimationFrame ? this._canvas.cancelAnimationFrame(this._frame) : clearTimeout(this._frame)), 
                this._frame = null;
            },
            _render: function(t) {
                if (!(this._context && this._width && this._height && this._active())) return !1;
                try {
                    return n(this._context, {
                        width: this._width,
                        height: this._height,
                        model: this._session.publicState(),
                        now: t,
                        reduceMotion: this._reduceMotion,
                        fx: this._fx
                    }), !0;
                } catch (t) {
                    t = t;
                    return this._fail(t.message), !1;
                }
            },
            _fail: function(t) {
                this._pauseLoop(), this._cancelVoice(), this._touchDown = null, 
                this.setData({
                    loaded: !1,
                    error: "⚠",
                    errorDetail: t
                });
            },
            onArtLoad: function() {
                this._alive && this.setData({
                    artError: !1
                });
            },
            onArtError: function() {
                this._alive && this.setData({
                    artError: !0
                });
            },
            onArtRetry: function() {
                var t = this, e = this._metric.background;
                this.setData({
                    "metric.background": "",
                    artError: !1
                }, function() {
                    t._alive && t.setData({
                        "metric.background": e
                    });
                });
            },
            onRetry: function() {
                this._alive && this._visible && (this._pauseLoop(), this._context = null, 
                this._canvas = null, this.setData({
                    error: "",
                    loaded: !1
                }), this._initCanvas(), this._promptVoice());
            },
            _save: function() {
                this._session && this._progress.save(this._session, this._sessionId);
            },
            _sync: function() {
                this._alive && (this._save(), "SUMMARY" === this._session.phase && (this._cancelVoice(), 
                this._pauseLoop(), this._layoutVersion++, this._touchDown = null, 
                this._stageRect = null, this._context = null, this._canvas = null), 
                this.setData({
                    view: _(this._session)
                }), this._render(Date.now()));
            },
            _touchPos: function(t, e) {
                var i = e ? t.changedTouches : t.touches, s = i && i[0], n = this._stageRect;
                if (!s || !n) return null;
                var o = Number.isFinite(s.clientX) ? s.clientX - (n.left || 0) : Number(s.x), a = Number.isFinite(s.clientY) ? s.clientY - (n.top || 0) : Number(s.y);
                return Number.isFinite(o) && Number.isFinite(a) ? {
                    x: o,
                    y: a,
                    id: s.identifier
                } : null;
            },
            onTouchStart: function(t) {
                this._touchDown = this._active() && "TAPPING" === this._session.phase ? this._touchPos(t, !1) : null;
            },
            onTouchMove: function() {},
            onTouchCancel: function() {
                this._touchDown = null;
            },
            onTouchEnd: function(t) {
                var e = this, n = this._touchPos(t, !0), o = this._touchDown;
                if (this._touchDown = null, this._active() && n && o && n.id === o.id && !(Math.hypot(n.x - o.x, n.y - o.y) > 24) && "TAPPING" === this._session.phase) {
                    var a = s(i(this._width, this._height, this._session.question.pool), n.x, n.y);
                    if (null !== a) {
                        var r = this._session.tapStar(a);
                        if (r.changed) if (this._cancelVoice(), this._fx = {
                            tapAt: Date.now(),
                            count: r.count
                        }, this._audio.fx(r.correct ? "success" : "tap"), this._sync(), 
                        r.correct) this._later(function() {
                            return e._speak("next");
                        }, 270); else {
                            var h = this._epoch;
                            this._audio.number(r.count, {
                                onDone: function() {
                                    r.revealChoices && e._active() && h === e._epoch && e._speak("question");
                                }
                            });
                        }
                    }
                }
            },
            _recount: function() {
                var t = this, e = this._epoch;
                this._fx = {
                    recountIndex: -1
                }, this._audio.fx("hint");
                var i = function(s) {
                    if (t._active() && e === t._epoch) if (s >= t._session.lit.length) t._fx = {}; else {
                        t.data.sound && t.data.voice ? t._audio.number(s + 1, {
                            onWord: function() {
                                t._active() && e === t._epoch && (t._fx = {
                                    recountIndex: s
                                });
                            },
                            onDone: function() {
                                return t._later(function() {
                                    return i(s + 1);
                                }, 200);
                            }
                        }) : (t._fx = {
                            recountIndex: s
                        }, t._later(function() {
                            return i(s + 1);
                        }, 1e3));
                    }
                };
                this._speak(0 === this._session.question.count ? "zero" : this._session.lit.length ? "recount" : "guide", function() {
                    return i(0);
                });
            },
            onAnswer: function(t) {
                if (this._active()) {
                    var e = this._session.choose(Number(t.currentTarget.dataset.value));
                    e.changed && (this._cancelVoice(), e.correct ? (this._fx = {}, 
                    this._audio.fx("success"), this._speak("next")) : this._recount(), 
                    this._sync());
                }
            },
            onHint: function() {
                this._active() && this._session.hint().changed && (this._cancelVoice(), 
                this._recount(), this._sync());
            },
            onRepeat: function() {
                this._cancelVoice(), this._promptVoice();
            },
            onReset: function() {
                this._active() && this._session.resetQuestion().changed && (this._cancelVoice(), 
                this._fx = {}, this._sync(), this._promptVoice());
            },
            onNext: function() {
                if (this._active()) {
                    var t = this._session.next();
                    t.changed && (this._cancelVoice(), this._fx = {}, this._sync(), 
                    t.finished || this._promptVoice());
                }
            },
            onAgain: function() {
                var t = this;
                if (this._alive && this._visible) {
                    this._cancelVoice();
                    var e = this._progress.open({
                        level: this._session.level,
                        seed: Date.now() >>> 0,
                        resume: !1,
                        guideSeen: !0
                    });
                    this._session = e.session, this._sessionId = e.sessionId, this._fx = {}, 
                    this.setData({
                        error: "",
                        loaded: !1,
                        view: _(this._session)
                    }, function() {
                        (r.nextTick || function(t) {
                            t();
                        })(function() {
                            return t._initCanvas();
                        });
                    }), this._promptVoice();
                }
            },
            onSound: function() {
                this._cancelVoice(), this._progress.configure({
                    sound: !this.data.sound
                }), this._preferences(), this.data.sound && this._promptVoice();
            },
            onVoice: function() {
                this._cancelVoice(), this._progress.configure({
                    voice: !this.data.voice
                }), this._preferences(), this.data.voice && this._promptVoice();
            },
            onReduceMotion: function() {
                this._progress.configure({
                    reduceMotion: !this.data.reduceMotion
                }), this._preferences(), this._render(Date.now());
            },
            onParent: function() {
                this.setData({
                    parentOpen: !this.data.parentOpen
                }), this.data.parentOpen ? (this._cancelVoice(), this._pauseLoop()) : this._startLoop();
            },
            onBack: function() {
                this._save(), u().length > 1 ? r.navigateBack({
                    delta: 1
                }) : this.onHome();
            },
            onHome: function() {
                this._save();
                for (var t = u(), e = "pages-sense/pages/maps/small/index", i = t.length - 2; i >= 0; i--) if (t[i].route === e) return void r.navigateBack({
                    delta: t.length - 1 - i
                });
                r.redirectTo({
                    url: "/" + e
                });
            }
        };
    },
    metrics: c,
    viewFor: _
};