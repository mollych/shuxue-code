var e = require("./BCBDD2C0B0C3014FDADBBAC755DF0946.js").imageAsset, i = require("./88E93B94B0C3014FEE8F5393AB701946.js").SceneAudio, t = require("./A73256D6B0C3014FC1543ED1628F0946.js").returnToStage, s = require("./1C5A7D42B0C3014F7A3C154508EE0946.js").paintedLayout, n = require("./84E5E004B0C3014FE2838803DFDE0946.js"), a = n.seatGeometry, r = n.hitChair, o = require("./C97F1FA6B0C3014FAF1977A16FFE0946.js").createSeatProgress, h = {
    equal: "刚刚好，一人一个座位！",
    more: "有空座，椅子比动物多！",
    less: "不够坐，椅子比动物少！"
};

function c(e, i) {
    var t = {};
    try {
        t = e.getWindowInfo ? e.getWindowInfo() : e.getSystemInfoSync();
    } catch (e) {}
    var n = Number(i && i.width) || t.windowWidth || 390, a = Number(i && i.height) || t.windowHeight || 844;
    return Object.assign(s(n, a), {
        top: Math.min(56, t.statusBarHeight || 0),
        bottom: Math.max(0, Math.min(32, a - (t.safeArea && t.safeArea.bottom || a)))
    });
}

module.exports = {
    createSeatPage: function(s) {
        var n = (s = s || {}).api || ("undefined" != typeof wx ? wx : null), _ = s.getCurrentPages || ("function" == typeof getCurrentPages ? getCurrentPages : function() {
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
                this._selected = -1, this._drag = null, this._guide = !0, this._progress = o(n), 
                this._session = this._progress.open({
                    level: Number(e.level) || 0,
                    seed: Number(e.seed) || Date.now() >>> 0,
                    resume: "1" === e.resume
                }), this._engine = this._session.engine, this._audio = new i(n, {
                    voicePrefix: "S03.voice."
                }), this._metric = c(n), this._preferences(), this._sync();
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
                this._alive && (this._cancelDrag(), this._metric = c(n, e && e.size), 
                this._sync(), this._ready && this._measure());
            },
            _measure: function() {
                var e = this;
                if (n.createSelectorQuery) {
                    var i = (this._measureEpoch || 0) + 1;
                    this._measureEpoch = i, n.createSelectorQuery().in(this).select(".s03-screen").boundingClientRect().exec(function(t) {
                        if (e._alive && e._visible && i === e._measureEpoch) {
                            var s = t && t[0];
                            s && s.width && s.height && (e._screenRect = s, e._metric = c(n, s), 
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
                    var i = this._engine.state.done ? this._engine.q.answer : this._engine.ready() ? "question" : "intro";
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
                var i = this;
                if (this._alive) {
                    var t = this._engine.q, s = this._engine.state, n = this._metric, r = a(n.board.width, n.board.height, t.n, t.seats, s.locations);
                    this._geometry = r;
                    var o = r.animals.find(function(e) {
                        return !e.seated;
                    }) || r.animals[0] || {
                        x: 0,
                        y: 0
                    }, c = r.chairs.find(function(e) {
                        return s.locations.indexOf(e.id) < 0;
                    }) || r.chairs[0] || {
                        x: 0,
                        y: 0
                    }, _ = {
                        x: o.x + .5 * r.size,
                        y: o.y + .5 * r.size,
                        dx: c.x - o.x,
                        dy: c.y - o.y
                    }, d = e("S03-animal"), u = e("S03-chair"), l = this._engine.ready(), g = s.done;
                    this.setData({
                        metric: n,
                        selected: this._selected,
                        guide: this._guide,
                        view: {
                            round: this._session.index + 1,
                            finished: this._session.finished,
                            ready: l,
                            done: g,
                            paired: s.locations.filter(function(e) {
                                return e >= 0;
                            }).length,
                            task: g ? h[t.answer] : "gentle" === s.tone ? l ? "再看看，座位够不够？" : "请换一个空座位" : l ? "座位够不够？" : this._selected >= 0 ? "再点一个空座位" : "请小动物入座",
                            feedback: "gentle" === s.tone ? s.feedback : "",
                            rounds: [ 0, 1, 2, 3 ].map(function(e) {
                                return {
                                    id: e,
                                    done: e < i._session.index || e === i._session.index && g,
                                    active: e === i._session.index
                                };
                            }),
                            sceneHeight: r.contentHeight || n.board.height - 78,
                            emptyAnimals: 0 === t.n,
                            emptyChairs: 0 === t.seats,
                            choices: t.choices,
                            animals: r.animals,
                            chairs: r.chairs.map(function(e) {
                                return Object.assign({}, e, {
                                    occupied: s.locations.indexOf(e.id) >= 0
                                });
                            }),
                            animal: d ? d.url : "",
                            chair: u ? u.url : "",
                            answer: t.answer,
                            hand: _
                        }
                    });
                }
            },
            _dispatch: function(e) {
                var i = this;
                if (this._active() && !this._engine.state.done) {
                    var t = this._engine.ready(), s = this._engine.dispatch(e);
                    s.changed && (this._cancel(), this._guide = !1, s.wrong ? this._say("retry") : s.complete ? (this._audio.fx("success"), 
                    this._say(this._engine.q.answer, this._session.index < 3 ? function() {
                        return i._say("next");
                    } : null)) : (this._audio.fx("tap"), !t && this._engine.ready() && this._say("question")), 
                    this._save(), this._sync());
                }
            },
            onSceneScroll: function(e) {
                this._scrollTop = e.detail.scrollTop || 0;
            },
            onAnimalTap: function(e) {
                if (this._active() && !this._engine.state.done) {
                    var i = Number(e.currentTarget.dataset.id);
                    !Number.isInteger(i) || i < 0 || i >= this._engine.q.n || (this._selected = i, 
                    this._guide = !1, this._sync());
                }
            },
            onChairTap: function(e) {
                if (this._active() && !(this._selected < 0)) {
                    var i = Number(e.currentTarget.dataset.id);
                    this._dispatch({
                        type: "move",
                        index: this._selected,
                        to: i
                    }), this._engine.state.locations[this._selected] === i && (this._selected = -1), 
                    this._sync();
                }
            },
            _point: function(e, i) {
                var t = (i ? e.changedTouches : e.touches || [])[0];
                if (!t) return null;
                var s = this._screenRect || {}, n = Number.isFinite(t.clientX) ? t.clientX - (s.left || 0) : t.pageX, a = Number.isFinite(t.clientY) ? t.clientY - (s.top || 0) : t.pageY;
                return Number.isFinite(n) && Number.isFinite(a) ? {
                    x: n - this._metric.board.x,
                    y: a - this._metric.board.y + (this._scrollTop || 0),
                    id: t.identifier || 0
                } : null;
            },
            onAnimalStart: function(e) {
                if (this._active() && !this._engine.state.done) {
                    var i = this._point(e, !1), t = Number(e.currentTarget.dataset.id);
                    i && this._geometry.animals[t] && (this._drag = {
                        id: t,
                        point: i,
                        moved: !1
                    });
                }
            },
            onAnimalMove: function(e) {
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
            onAnimalEnd: function(e) {
                var i = this._point(e, !0), t = this._drag;
                if (this._cancelDrag(), t && i && i.id === t.point.id && this._active()) if (t.moved) {
                    var s = r(this._geometry, i.x, i.y);
                    null !== s && (this._dispatch({
                        type: "move",
                        index: t.id,
                        to: s
                    }), this._selected = -1, this._sync());
                } else this.onAnimalTap({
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
                    3 === this._session.index) return this._session.finished = !0, 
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
                this._save(), _().length > 1 ? n.navigateBack({
                    delta: 1
                }) : this.onHome();
            },
            onHome: function() {
                this._save(), t("S03", n, _());
            }
        };
    },
    metrics: c
};