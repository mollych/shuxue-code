var e = require("./88E93B94B0C3014FEE8F5393AB701946.js").SceneAudio, i = require("./A73256D6B0C3014FC1543ED1628F0946.js").returnToStage, t = require("./F3D342D7B0C3014F95B52AD022CE0946.js").paintedLayout, s = require("./84E92046B0C3014FE28F48418E801946.js").createSceneProgress;

function n(e, i) {
    var s = {};
    try {
        s = e.getWindowInfo ? e.getWindowInfo() : e.getSystemInfoSync();
    } catch (e) {}
    var n = Number(i && i.width) || s.windowWidth || 390, o = Number(i && i.height) || s.windowHeight || 844;
    return Object.assign(t(n, o), {
        top: Math.min(56, s.statusBarHeight || 0),
        bottom: Math.max(0, Math.min(32, o - (s.safeArea && s.safeArea.bottom || o)))
    });
}

module.exports = {
    createFlashPage: function(t) {
        var o = (t = t || {}).api || ("undefined" != typeof wx ? wx : null), h = t.getCurrentPages || ("function" == typeof getCurrentPages ? getCurrentPages : function() {
            return [];
        });
        return {
            data: {
                metric: {
                    art: {},
                    board: {},
                    prompt: {},
                    title: {}
                },
                view: {
                    beads: [],
                    choices: [],
                    rounds: []
                },
                sound: !0,
                voice: !0,
                reduceMotion: !1,
                parentOpen: !1,
                artError: !1,
                storageNotice: "",
                guide: !0
            },
            onLoad: function(i) {
                i = i || {}, this._alive = !0, this._visible = !0, this._epoch = 0, 
                this._guide = !0, this._showing = !1, this._progress = s(o, "S02"), 
                this._session = this._progress.open({
                    level: Number(i.level) || 0,
                    seed: Number(i.seed) || Date.now() >>> 0,
                    resume: "1" === i.resume
                }), this._engine = this._session.engine, this._audio = new e(o, {
                    voicePrefix: "S02.voice."
                }), this._metric = n(o), this._preferences(), this._sync();
            },
            onReady: function() {
                this._ready = !0, this._measure(), this._prompt();
            },
            onShow: function() {
                this._alive && (this._visible = !0, this._audio.resume(), this._preferences(), 
                this._ready && (this._measure(), this._prompt()));
            },
            onHide: function() {
                this._visible = !1, this._cancel(), this._save(), this._audio.pause();
            },
            onUnload: function() {
                this.onHide(), this._alive = !1, this._audio.destroy();
            },
            onResize: function(e) {
                this._alive && (this._metric = n(o, e && e.size), this._sync(), 
                this._ready && this._measure());
            },
            _measure: function() {
                var e = this;
                if (o.createSelectorQuery) {
                    var i = (this._measureEpoch || 0) + 1;
                    this._measureEpoch = i, o.createSelectorQuery().in(this).select(".s02-screen").boundingClientRect().exec(function(t) {
                        if (e._alive && e._visible && i === e._measureEpoch) {
                            var s = t && t[0];
                            s && s.width && s.height && (e._screenRect = s, e._metric = n(o, s), 
                            e._sync());
                        }
                    });
                }
            },
            _preferences: function() {
                var e = this._progress.settings();
                this._audio.configure(e), this.setData({
                    sound: !1 !== e.sound,
                    voice: !1 !== e.voice,
                    reduceMotion: !!e.reduceMotion
                });
            },
            _active: function() {
                return this._alive && this._visible && !this.data.parentOpen && !this._session.finished;
            },
            _pauseClock: function() {
                this._timer && ((t.clearTimeout || clearTimeout)(this._timer), this._timer = null, 
                null !== this._shownAt && (this._engine.state.elapsed = Math.min(this._engine.q.duration, (this._engine.state.elapsed || 0) + Math.max(0, this._now() - this._shownAt)))), 
                this._shownAt = null, this._showing = !1;
            },
            _now: function() {
                return t.now ? t.now() : Date.now();
            },
            _cancel: function() {
                this._pauseClock(), this._epoch++, this._audio.stop();
            },
            _startFlash: function() {
                var e = this;
                if (this._active() && !this._engine.state.done && !this._engine.ready()) {
                    this._showing = !0, this._shownAt = this._now();
                    var i = this._epoch;
                    this._sync(), this._timer = (t.setTimeout || setTimeout)(function() {
                        e._timer = null, e._shownAt = null, i === e._epoch && e._active() && (e._showing = !1, 
                        e._engine.dispatch({
                            type: "control",
                            name: "finishPreview"
                        }), e._save(), e._sync(), e._say("question"));
                    }, Math.max(0, this._engine.q.duration - (this._engine.state.elapsed || 0)));
                }
            },
            _say: function(e, i) {
                var t = this;
                if (this._alive && this._visible && !this.data.parentOpen) {
                    var s = this._epoch;
                    this._audio.say(e, {
                        onDone: function() {
                            t._alive && t._visible && s === t._epoch && i && i();
                        }
                    });
                }
            },
            _prompt: function() {
                var e = this;
                this._alive && this._visible && (this._cancel(), this._sync(), this._session.finished ? this._say("complete") : this._engine.state.done ? this._say("success") : this._engine.ready() ? this._say("question") : this._say("intro", function() {
                    return e._startFlash();
                }));
            },
            _save: function() {
                this._session && !this._session.finished && !this._progress.save(this._session) && this._alive && this.setData({
                    storageNotice: "进度暂未保存，仍可继续玩"
                });
            },
            _sync: function() {
                var e = this;
                if (this._alive) {
                    var i = this._engine.q, t = this._engine.state, s = this._metric, n = Math.min(62, s.board.width / 5), o = [ [ .3, .36 ], [ .7, .36 ], [ .3, .61 ], [ .7, .61 ], [ .5, .485 ] ];
                    this.setData({
                        metric: s,
                        guide: this._guide,
                        view: {
                            round: this._session.index + 1,
                            finished: this._session.finished,
                            ready: this._engine.ready(),
                            done: t.done,
                            showing: this._showing,
                            task: t.done ? "答对啦！" : this._showing ? "看一看，记住豆豆" : this._engine.ready() ? "gentle" === t.tone ? "再想想，也可以重看" : "刚才有几颗？" : "准备好，仔细看",
                            rounds: [ 0, 1, 2, 3 ].map(function(i) {
                                return {
                                    id: i,
                                    done: i < e._session.index || i === e._session.index && t.done,
                                    active: i === e._session.index
                                };
                            }),
                            choices: i.choices,
                            beans: i.n <= 5 ? ({
                                1: [ 4 ],
                                2: [ 0, 3 ],
                                3: [ 0, 4, 3 ],
                                4: [ 0, 1, 2, 3 ],
                                5: [ 0, 1, 2, 3, 4 ]
                            }[i.n] || []).map(function(e, i) {
                                return {
                                    id: i,
                                    x: s.board.width * o[e][0] - n / 2,
                                    y: 24 + (s.board.height - 110) * o[e][1] - n / 2,
                                    size: n
                                };
                            }) : Array.from({
                                length: i.n
                            }, function(e, i) {
                                var t = Math.min(52, (s.board.width - 20) / 5);
                                return {
                                    id: i,
                                    x: (s.board.width - 5 * t) / 2 + i % 5 * t,
                                    y: .32 * s.board.height + Math.floor(i / 5) * t,
                                    size: t
                                };
                            }),
                            empty: 0 === i.n
                        }
                    });
                }
            },
            _dispatch: function(e) {
                var i = this;
                if (this._active() && !this._engine.state.done) {
                    var t = this._engine.ready(), s = this._engine.dispatch(e);
                    s.changed && (this._cancel(), this._guide = !1, s.wrong ? this._say("retry") : s.complete ? (this._audio.fx("success"), 
                    this._say("success", this._session.index < 3 ? function() {
                        return i._say("next");
                    } : null)) : (this._audio.fx("tap"), !t && this._engine.ready() && this._say("question")), 
                    this._save(), this._sync());
                }
            },
            noop: function() {},
            onAnswer: function(e) {
                this._engine.ready() && this._dispatch({
                    type: "pick",
                    value: Number(e.currentTarget.dataset.value)
                });
            },
            onHint: function() {
                var e = this;
                this._active() && !this._engine.state.done && (this._guide = !0, 
                this._cancel(), this._sync(), this._say("guide", function() {
                    e._engine.ready() || e._startFlash();
                }));
            },
            onReset: function() {
                this._active() && !this._engine.state.done && (this._cancel(), this._engine.dispatch({
                    type: "control",
                    name: "replay"
                }), this._guide = !0, this._save(), this._sync(), this._prompt());
            },
            onRepeat: function() {
                this._prompt();
            },
            onNext: function() {
                if (this._active() && this._engine.state.done) {
                    if (this._cancel(), 3 === this._session.index) return this._session.finished = !0, 
                    this._progress.save(this._session), this._sync(), void this._say("complete");
                    this._progress.next(this._session) && (this._engine = this._session.engine, 
                    this._save(), this._sync(), this._prompt());
                }
            },
            onAgain: function() {
                this._alive && this._visible && this._session.finished && (this._cancel(), 
                this._session = this._progress.open({
                    level: this._engine.q.level,
                    seed: Date.now() >>> 0
                }), this._engine = this._session.engine, this._guide = !1, this._sync(), 
                this._prompt());
            },
            onParent: function() {
                this._cancel(), this._sync(), this.setData({
                    parentOpen: !this.data.parentOpen
                }), this.data.parentOpen || this._prompt();
            },
            onSound: function() {
                this._cancel(), this._progress.configure({
                    sound: !this.data.sound
                }), this._preferences(), this._prompt();
            },
            onVoice: function() {
                this._cancel(), this._progress.configure({
                    voice: !this.data.voice
                }), this._preferences(), this.data.parentOpen || this._prompt();
            },
            onReduceMotion: function() {
                this._progress.configure({
                    reduceMotion: !this.data.reduceMotion
                }), this._preferences();
            },
            onArtError: function() {
                this._alive && this.setData({
                    artError: !0
                });
            },
            onArtLoad: function() {
                this._alive && this.setData({
                    artError: !1
                });
            },
            onArtRetry: function() {
                var e = this, i = this._metric.background;
                this.setData({
                    artError: !1,
                    metric: Object.assign({}, this._metric, {
                        background: ""
                    })
                }, function() {
                    e._alive && e.setData({
                        metric: Object.assign({}, e._metric, {
                            background: i
                        })
                    });
                });
            },
            onBack: function() {
                this._save(), h().length > 1 ? o.navigateBack({
                    delta: 1
                }) : this.onHome();
            },
            onHome: function() {
                this._save(), i("S02", o, h());
            }
        };
    },
    metrics: n
};