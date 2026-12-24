require("../@babel/runtime/helpers/Arrayincludes.js");

var e = require("./BCBDD2C0B0C3014FDADBBAC755DF0946.js").audioUrl, i = require("./88E93B94B0C3014FEE8F5393AB701946.js").SceneAudio, t = require("./A73256D6B0C3014FC1543ED1628F0946.js").returnToStage, s = require("./A3728BF1B0C3014FC514E3F6E53E0946.js").paintedLayout, n = require("./1DCF9993B0C3014F7BA9F194B42E0946.js"), r = n.bridgeGeometry, a = n.hitZone, o = require("./84E92046B0C3014FE28F48418E801946.js").createSceneProgress;

function h(e, i) {
    var t = {};
    try {
        t = e.getWindowInfo ? e.getWindowInfo() : e.getSystemInfoSync();
    } catch (e) {}
    var n = Number(i && i.width) || t.windowWidth || 390, r = Number(i && i.height) || t.windowHeight || 844;
    return Object.assign(s(n, r), {
        top: Math.min(56, t.statusBarHeight || 0),
        bottom: Math.max(0, Math.min(32, r - (t.safeArea && t.safeArea.bottom || r)))
    });
}

module.exports = {
    createBridgePage: function(s) {
        var n = (s = s || {}).api || ("undefined" != typeof wx ? wx : null), c = s.getCurrentPages || ("function" == typeof getCurrentPages ? getCurrentPages : function() {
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
                    animals: [],
                    chairs: [],
                    choices: [],
                    rounds: []
                },
                sound: !0,
                voice: !0,
                reduceMotion: !1,
                parentOpen: !1,
                artError: !1,
                spriteError: !1,
                storageNotice: "",
                selected: -1,
                guide: !0,
                drag: null
            },
            onLoad: function(e) {
                e = e || {}, this._alive = !0, this._visible = !0, this._epoch = 0, 
                this._selected = -1, this._drag = null, this._guide = !0, this._progress = o(n, "P36"), 
                this._session = this._progress.open({
                    level: Number(e.level) || 0,
                    seed: Number(e.seed) || Date.now() >>> 0,
                    resume: "1" === e.resume
                }), this._engine = this._session.engine, this._audio = new i(n, {
                    voicePrefix: "P36.voice."
                }), this._metric = h(n), this._preferences(), this._sync();
            },
            onReady: function() {
                this._ready = !0, this._measure(), this._prompt();
            },
            onShow: function() {
                this._alive && (this._visible = !0, this._audio.resume(), this._preferences(), 
                this._ready && (this._measure(), this._prompt()));
            },
            onHide: function() {
                this._visible = !1, this._cancel(), this._cancelDrag(), this._save(), 
                this._audio.pause();
            },
            onUnload: function() {
                this.onHide(), this._alive = !1, this._audio.destroy();
            },
            onResize: function(e) {
                this._alive && (this._cancelDrag(), this._metric = h(n, e && e.size), 
                this._sync(), this._ready && this._measure());
            },
            _measure: function() {
                var e = this;
                if (n.createSelectorQuery) {
                    var i = (this._measureEpoch || 0) + 1;
                    this._measureEpoch = i, n.createSelectorQuery().in(this).select(".p36-screen").boundingClientRect().exec(function(t) {
                        if (e._alive && e._visible && i === e._measureEpoch) {
                            var s = t && t[0];
                            s && s.width && s.height && (e._screenRect = s, e._metric = h(n, s), 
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
            _say: function(i, t) {
                var s = this;
                if (this._alive && this._visible && !this.data.parentOpen) {
                    var n = this._epoch;
                    ([ "question", "retry" ].includes(i) && this._engine.q.base ? this._audio._speak.bind(this._audio, e("common.scene." + ("retry" === i ? "retry" : "ready"))) : this._audio.say.bind(this._audio, i))({
                        onDone: function() {
                            s._alive && s._visible && n === s._epoch && t && t();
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
                    var i = this._engine.q, t = this._engine.state, s = this._metric, n = r(s.board.width, s.board.height, i, t.locations);
                    this._geometry = n;
                    var a = n.beads.find(function(e) {
                        return 1 === e.zone;
                    }), o = n.cells.find(function(e) {
                        return !e.filled;
                    }), h = a && o ? {
                        x: a.x + 22,
                        y: a.y + 22,
                        dx: o.x - a.x,
                        dy: o.y - a.y
                    } : {
                        x: 0,
                        y: 0,
                        dx: 0,
                        dy: 0
                    }, c = this._engine.ready(), _ = t.done;
                    this.setData({
                        metric: s,
                        selected: this._selected,
                        guide: this._guide,
                        view: {
                            round: this._session.index + 1,
                            finished: this._session.finished,
                            ready: c,
                            done: _,
                            base: i.base || 0,
                            task: _ ? "凑成十，总数没变！" : "gentle" === t.tone ? i.base ? "把收好的整十、当前十格和散珠一起数" : "一个十，加上散珠" : c ? "一共有几颗？" : this._selected >= 0 ? "再点十格或散珠盘" : "把散珠移进十格",
                            rounds: Array.from({
                                length: 6
                            }, function(i, t) {
                                return {
                                    id: t,
                                    done: t < e._session.index || t === e._session.index && _,
                                    active: t === e._session.index
                                };
                            }),
                            choices: i.choices,
                            cells: n.cells,
                            beads: n.beads,
                            zones: n.zones,
                            hand: h,
                            ten: this._engine.countAt(0),
                            ones: this._engine.countAt(1),
                            sum: _ ? i.n : "?",
                            equation: i.a + " + " + i.b,
                            answerY: n.answerY
                        }
                    });
                }
            },
            _dispatch: function(e) {
                var i = this;
                if (this._active() && !this._engine.state.done) {
                    var t = this._engine.ready(), s = this._engine.dispatch(e);
                    s.changed && (this._cancel(), this._guide = !1, s.wrong ? this._say("retry") : s.complete ? (this._audio.fx("success"), 
                    this._say("success", this._session.index < 5 ? function() {
                        return i._say("next");
                    } : null)) : (this._audio.fx("tap"), !t && this._engine.ready() && this._say("question")), 
                    this._save(), this._sync());
                }
            },
            onBeadTap: function(e) {
                if (this._active() && !this._engine.state.done) {
                    var i = Number(e.currentTarget.dataset.id);
                    !Number.isInteger(i) || i < this._engine.q.a || i >= this._engine.q.n || (this._selected = i, 
                    this._guide = !1, this._sync());
                }
            },
            onZoneTap: function(e) {
                if (this._active() && !(this._selected < 0)) {
                    var i = this._selected;
                    this._dispatch({
                        type: "move",
                        index: i,
                        to: Number(e.currentTarget.dataset.zone)
                    }), this._selected = -1, this._sync();
                }
            },
            _point: function(e, i) {
                var t = (i ? e.changedTouches : e.touches || [])[0];
                if (!t) return null;
                var s = this._screenRect || {}, n = Number.isFinite(t.clientX) ? t.clientX - (s.left || 0) : t.pageX, r = Number.isFinite(t.clientY) ? t.clientY - (s.top || 0) : t.pageY;
                return Number.isFinite(n) && Number.isFinite(r) ? {
                    x: n - this._metric.board.x,
                    y: r - this._metric.board.y,
                    id: t.identifier || 0
                } : null;
            },
            onBeadStart: function(e) {
                if (this._active() && !this._engine.state.done) {
                    var i = this._point(e, !1), t = Number(e.currentTarget.dataset.id);
                    !i || !this._geometry.beads.find(function(e) {
                        return e.id === t;
                    }) || t < this._engine.q.a || (this._drag = {
                        id: t,
                        point: i,
                        moved: !1
                    });
                }
            },
            onBeadMove: function(e) {
                var i = this._point(e, !1), t = this._drag;
                if (t && i && i.id === t.point.id && this._active() && (Math.hypot(i.x - t.point.x, i.y - t.point.y) > 8 && (t.moved = !0), 
                t.moved)) {
                    var s = this._geometry.size;
                    this.setData({
                        drag: {
                            id: t.id,
                            x: i.x - s / 2,
                            y: i.y - s / 2,
                            size: s
                        }
                    });
                }
            },
            onBeadEnd: function(e) {
                var i = this._point(e, !0), t = this._drag;
                if (this._cancelDrag(), t && i && i.id === t.point.id && this._active()) if (t.moved) {
                    var s = a(this._geometry, i.x, i.y);
                    null !== s && (this._dispatch({
                        type: "move",
                        index: t.id,
                        to: s
                    }), this._selected = -1, this._sync());
                } else this.onBeadTap({
                    currentTarget: {
                        dataset: {
                            id: t.id
                        }
                    }
                });
            },
            _cancelDrag: function() {
                this._drag = null, this._alive && this.setData({
                    drag: null
                });
            },
            onTouchCancel: function() {
                this._cancelDrag();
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
                this._active() && !this._engine.state.done && (this._cancelDrag(), 
                this._selected = -1, this._engine.dispatch({
                    type: "control",
                    name: "reset"
                }), this._guide = !0, this._save(), this._sync(), this._prompt());
            },
            onRepeat: function() {
                this._prompt();
            },
            onNext: function() {
                if (this._active() && this._engine.state.done) {
                    if (this._cancel(), this._cancelDrag(), this._selected = -1, 
                    5 === this._session.index) return this._session.finished = !0, 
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
                }), this._engine = this._session.engine, this._selected = -1, this._guide = !1, 
                this._sync(), this._prompt());
            },
            onParent: function() {
                this._cancelDrag(), this._cancel(), this.setData({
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
            onSpriteError: function() {
                this._alive && this.setData({
                    spriteError: !0
                });
            },
            onArtRetry: function() {
                var e = this, i = this._metric.background;
                this.setData({
                    artError: !1,
                    spriteError: !1,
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
                this._save(), c().length > 1 ? n.navigateBack({
                    delta: 1
                }) : this.onHome();
            },
            onHome: function() {
                this._save(), t("P36", n, c());
            }
        };
    },
    metrics: h
};