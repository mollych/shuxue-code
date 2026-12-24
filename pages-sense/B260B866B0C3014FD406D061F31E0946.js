var e = require("./88E93B94B0C3014FEE8F5393AB701946.js").SceneAudio, i = require("./A73256D6B0C3014FC1543ED1628F0946.js").returnToStage, t = require("./11B8DAE2B0C3014F77DEB2E5E30E0946.js").paintedLayout, s = require("./A1819864B0C3014FC7E7F06363FD0946.js").beadGeometry, n = require("./84E92046B0C3014FE28F48418E801946.js").createSceneProgress;

function o(e, i) {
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
    createBeadPage: function(t) {
        var r = (t = t || {}).api || ("undefined" != typeof wx ? wx : null), a = t.getCurrentPages || ("function" == typeof getCurrentPages ? getCurrentPages : function() {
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
                this._guide = !0, this._progress = n(r, "M19"), this._session = this._progress.open({
                    level: Number(i.level) || 0,
                    seed: Number(i.seed) || Date.now() >>> 0,
                    resume: "1" === i.resume
                }), this._engine = this._session.engine, this._audio = new e(r, {
                    voicePrefix: "M19.voice."
                }), this._metric = o(r), this._preferences(), this._sync();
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
                this._alive && (this._metric = o(r, e && e.size), this._sync(), 
                this._ready && this._measure());
            },
            _measure: function() {
                var e = this;
                if (r.createSelectorQuery) {
                    var i = (this._measureEpoch || 0) + 1;
                    this._measureEpoch = i, r.createSelectorQuery().in(this).select(".m19-screen").boundingClientRect().exec(function(t) {
                        if (e._alive && e._visible && i === e._measureEpoch) {
                            var s = t && t[0];
                            s && s.width && s.height && (e._screenRect = s, e._metric = o(r, s), 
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
            _cancel: function() {
                this._epoch++, this._audio.stop();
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
                if (this._alive && this._visible) if (this._cancel(), this._session.finished) this._say("complete"); else {
                    var i = this._engine.state.done ? "success" : this._engine.ready() ? "question" : "intro";
                    this._say(i, "intro" === i && this._guide ? function() {
                        return e._say("guide");
                    } : null);
                }
            },
            _save: function() {
                this._session && !this._session.finished && !this._progress.save(this._session) && this._alive && this.setData({
                    storageNotice: "进度暂未保存，仍可继续玩"
                });
            },
            _sync: function() {
                var e = this;
                if (this._alive) {
                    var i = this._engine.q, t = this._engine.state, n = this._metric;
                    this.setData({
                        metric: n,
                        guide: this._guide,
                        view: {
                            round: this._session.index + 1,
                            finished: this._session.finished,
                            ready: this._engine.ready(),
                            done: t.done,
                            transformed: t.transformed,
                            task: t.done ? "只是换位置，还是一样多" : "gentle" === t.tone ? "看看有没有加入或拿走" : t.transformed ? "珠子的数量变了吗？" : "先观察，再点变队形",
                            rounds: [ 0, 1, 2, 3, 4 ].map(function(i) {
                                return {
                                    id: i,
                                    done: i < e._session.index || i === e._session.index && t.done,
                                    active: i === e._session.index
                                };
                            }),
                            choices: i.choices,
                            beads: s(n.board.width, n.board.height, i.n, t.transformed)
                        }
                    });
                }
            },
            _dispatch: function(e) {
                var i = this;
                if (this._active() && !this._engine.state.done) {
                    var t = this._engine.ready(), s = this._engine.dispatch(e);
                    s.changed && (this._cancel(), this._guide = !1, s.wrong ? this._say("retry") : s.complete ? (this._audio.fx("success"), 
                    this._say("success", this._session.index < 4 ? function() {
                        return i._say("next");
                    } : null)) : (this._audio.fx("tap"), !t && this._engine.ready() && this._say("question")), 
                    this._save(), this._sync());
                }
            },
            onTransform: function() {
                this._dispatch({
                    type: "control",
                    name: "transform"
                });
            },
            noop: function() {},
            onAnswer: function(e) {
                this._engine.ready() && this._dispatch({
                    type: "pick",
                    value: e.currentTarget.dataset.value
                });
            },
            onHint: function() {
                this._active() && !this._engine.state.done && (this._engine.dispatch({
                    type: "control",
                    name: "hint"
                }), this._guide = !0, this._cancel(), this._say("guide"), this._save(), 
                this._sync());
            },
            onReset: function() {
                this._active() && !this._engine.state.done && (this._engine.dispatch({
                    type: "control",
                    name: "reset"
                }), this._guide = !0, this._save(), this._sync(), this._prompt());
            },
            onRepeat: function() {
                this._prompt();
            },
            onNext: function() {
                if (this._active() && this._engine.state.done) {
                    if (this._cancel(), 4 === this._session.index) return this._session.finished = !0, 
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
                this._cancel(), this.setData({
                    parentOpen: !this.data.parentOpen
                }), this.data.parentOpen || this._prompt();
            },
            onSound: function() {
                this._cancel(), this._progress.configure({
                    sound: !this.data.sound
                }), this._preferences(), this.data.sound && this._prompt();
            },
            onVoice: function() {
                this._cancel(), this._progress.configure({
                    voice: !this.data.voice
                }), this._preferences();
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
                this._save(), a().length > 1 ? r.navigateBack({
                    delta: 1
                }) : this.onHome();
            },
            onHome: function() {
                this._save(), i("M19", r, a());
            }
        };
    },
    metrics: o
};