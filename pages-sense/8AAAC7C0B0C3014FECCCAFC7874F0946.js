var e = require("./88E93B94B0C3014FEE8F5393AB701946.js").SceneAudio, t = require("./F1F714E7B0C3014F97917CE0EE001946.js").Audio, s = require("./84E92046B0C3014FE28F48418E801946.js").createSceneProgress, i = require("./A73256D6B0C3014FC1543ED1628F0946.js").returnToStage, n = require("./A95C39E0B0C3014FCF3A51E7C73F0946.js").paintedLayout;

module.exports = {
    createRhythmPage: function() {
        var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, a = o.api || ("undefined" != typeof wx ? wx : null), r = o.setTimeout || setTimeout, h = o.clearTimeout || clearTimeout;
        return {
            data: {
                metric: {
                    art: {},
                    board: {},
                    title: {},
                    prompt: {}
                },
                view: {},
                sound: !0,
                voice: !0,
                parentOpen: !1,
                artError: !1,
                storageNotice: "",
                phase: "idle",
                pulse: !1,
                audioError: !1
            },
            onLoad: function() {
                var i = this, n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                this._alive = !0, this._visible = !0, this._epoch = 0, this._timers = [], 
                this._progress = s(a, "S10"), this._session = this._progress.open({
                    level: Number(n.level) || 0,
                    seed: Number(n.seed) || Date.now() >>> 0,
                    resume: "1" === n.resume
                }), this._engine = this._session.engine, this._audio = o.audio || new e(a, {
                    voicePrefix: "S10.voice."
                }), this._pulseAudio = o.pulseAudio || new t(a), this._pulseAudio.fx && this._pulseAudio.fx.onError && this._pulseAudio.fx.onError(function() {
                    return i._pulseFailed();
                }), this._preferences(), this._measure(), this._sync();
            },
            onReady: function() {
                this._ready = !0, this._resume();
            },
            onShow: function() {
                this._alive && (this._visible = !0, this._audio.resume(), this._preferences(), 
                this._ready && this._resume());
            },
            onHide: function() {
                this._visible = !1, this._cancel(), this._save(), this._audio.pause();
            },
            onUnload: function() {
                this.onHide(), this._alive = !1, this._audio.destroy(), this._pulseAudio.destroy();
            },
            onResize: function(e) {
                this._measure(e && e.size), this._sync();
            },
            _measure: function(e) {
                var t = {};
                try {
                    t = a.getWindowInfo ? a.getWindowInfo() : a.getSystemInfoSync();
                } catch (e) {}
                this._metric = n(e && e.width || t.windowWidth || 390, e && e.height || t.windowHeight || 844), 
                this._metric.top = t.statusBarHeight || 20;
            },
            _preferences: function() {
                var e = this._progress.settings();
                this._audio.configure(e), this._pulseAudio.configure(e), this.setData({
                    sound: !1 !== e.sound,
                    voice: !1 !== e.voice
                });
            },
            _active: function() {
                return this._alive && this._visible && !this.data.parentOpen && !this._session.finished;
            },
            _valid: function(e) {
                return this._active() && e === this._epoch;
            },
            _cancel: function() {
                this._epoch++, this._timers.forEach(h), this._timers = [], this._audio.stop(), 
                this._pulseAudio.pause(), this.setData({
                    pulse: !1
                });
            },
            _later: function(e, t, s) {
                var i = this;
                this._timers.push(r(function() {
                    i._valid(s) && e();
                }, t));
            },
            _say: function(e, t) {
                var s = this, i = this._epoch;
                this._audio.say(e, {
                    onDone: function() {
                        s._valid(i) && t && t();
                    }
                });
            },
            _save: function() {
                this._session.finished || this._progress.save(this._session) || this.setData({
                    storageNotice: "进度暂未保存，仍可继续玩"
                });
            },
            _sync: function() {
                var e = this._engine.state;
                this.setData({
                    metric: this._metric,
                    view: {
                        round: this._session.index + 1,
                        finished: this._session.finished,
                        done: e.done,
                        count: e.count,
                        wrong: "gentle" === e.tone
                    }
                });
            },
            _resume: function() {
                this._active() && (this._engine.state.done ? (this.setData({
                    phase: "done"
                }), this._say("success")) : this._demonstrate("intro"));
            },
            _demonstrate: function(e) {
                var t = this;
                if (this._active() && !this._engine.state.done) {
                    this._cancel(), this._engine.dispatch({
                        type: "control",
                        name: "replay"
                    }), this.setData({
                        phase: "loading",
                        audioError: !1
                    }), this._sync();
                    var s = this._epoch, i = this.data.sound ? this._pulseAudio.preparePulse() : Promise.resolve();
                    Promise.resolve(i).then(function() {
                        t._valid(s) && (t.setData({
                            phase: "guide"
                        }), t._say(e || "intro", function() {
                            return t._say("guide", function() {
                                return t._runPulses(s);
                            });
                        }));
                    }, function() {
                        t._valid(s) && t.setData({
                            phase: "error",
                            audioError: !0
                        });
                    });
                }
            },
            _pulseFailed: function() {
                this._active() && this.data.sound && (this._cancel(), this._engine.dispatch({
                    type: "control",
                    name: "replay"
                }), this.setData({
                    phase: "error",
                    audioError: !0
                }), this._sync());
            },
            _playPulse: function() {
                if (this.data.sound) if (o.pulseAudio) this._pulseAudio.play("pulse"); else {
                    var e = this._pulseAudio, t = e.cache.peek("common.effect.pulse");
                    if (e.fx && t) try {
                        e.fx.stop(), e.fx.src = t, e.fx.play();
                    } catch (e) {
                        e = e;
                        this._pulseFailed();
                    } else this._pulseFailed();
                }
            },
            _runPulses: function(e) {
                var t = this;
                if (this._valid(e)) {
                    this._audio.stop(), this.setData({
                        phase: "preview"
                    });
                    for (var s = this._engine.q, i = 0; i < s.n; i++) this._later(function() {
                        t.setData({
                            pulse: !0
                        }), t._playPulse(), t._later(function() {
                            return t.setData({
                                pulse: !1
                            });
                        }, 240, e);
                    }, i * s.interval, e);
                    this._later(function() {
                        t._engine.dispatch({
                            type: "control",
                            name: "finishPreview"
                        }), t.setData({
                            phase: "act",
                            pulse: !1
                        }), t._save(), t._sync(), t._say("demo_end");
                    }, s.duration, e);
                }
            },
            onTap: function() {
                this._active() && "act" === this.data.phase && !this._engine.state.done && (this._engine.dispatch({
                    type: "tap",
                    value: "drum"
                }).changed && (this._audio.stop(), this._playPulse(), this._save(), 
                this._sync()));
            },
            onConfirm: function() {
                if (this._active() && "act" === this.data.phase && !this._engine.state.done) {
                    var e = this._engine.dispatch({
                        type: "control",
                        name: "confirm"
                    });
                    this._save(), this._sync(), e.complete ? (this._cancel(), this.setData({
                        phase: "done"
                    }), this._say("success")) : e.wrong && (this._clearCount(), 
                    this._demonstrate("retry"));
                }
            },
            _clearCount: function() {
                for (;this._engine.state.count > 0; ) this._engine.dispatch({
                    type: "control",
                    name: "take"
                });
                this._save(), this._sync();
            },
            onClear: function() {
                this._active() && "act" === this.data.phase && !this._engine.state.done && this._clearCount();
            },
            onRepeat: function() {
                this._demonstrate("intro");
            },
            onSilent: function() {
                this._active() && (this._progress.configure({
                    sound: !1
                }), this._preferences(), this._demonstrate("intro"));
            },
            onSound: function() {
                this._cancel(), this._progress.configure({
                    sound: !this.data.sound
                }), this._preferences(), this._active() && !this._engine.state.done && this._demonstrate("intro");
            },
            onVoice: function() {
                this._cancel(), this._progress.configure({
                    voice: !this.data.voice
                }), this._preferences();
            },
            onParent: function() {
                this._cancel(), this.setData({
                    parentOpen: !this.data.parentOpen
                }), this.data.parentOpen || this._resume();
            },
            onNext: function() {
                if (this._active() && this._engine.state.done) {
                    if (this._cancel(), 3 === this._session.index) return this._session.finished = !0, 
                    this._progress.save(this._session), this._sync(), void this._audio.say("complete");
                    this._progress.next(this._session) && (this._engine = this._session.engine, 
                    this._save(), this._sync(), this._demonstrate("intro"));
                }
            },
            onAgain: function() {
                this._alive && this._visible && this._session.finished && (this._session = this._progress.open({
                    level: this._engine.q.level,
                    seed: Date.now() >>> 0
                }), this._engine = this._session.engine, this._sync(), this._demonstrate("intro"));
            },
            onArtError: function() {
                this.setData({
                    artError: !0
                });
            },
            onArtLoad: function() {
                this.setData({
                    artError: !1
                });
            },
            onArtRetry: function() {
                var e = this, t = this._metric.background;
                this.setData({
                    artError: !1,
                    metric: Object.assign({}, this._metric, {
                        background: ""
                    })
                }, function() {
                    e._alive && e._visible && e.setData({
                        metric: Object.assign({}, e._metric, {
                            background: t
                        })
                    });
                });
            },
            noop: function() {},
            onBack: function() {
                this._save(), (o.getCurrentPages || ("function" == typeof getCurrentPages ? getCurrentPages : function() {
                    return [];
                }))().length > 1 ? a.navigateBack({
                    delta: 1
                }) : this.onHome();
            },
            onHome: function() {
                this._save();
                var e = o.getCurrentPages || ("function" == typeof getCurrentPages ? getCurrentPages : function() {
                    return [];
                });
                i("S10", a, e());
            }
        };
    }
};