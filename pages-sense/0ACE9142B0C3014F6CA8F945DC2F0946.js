var t = require("./88E93B94B0C3014FEE8F5393AB701946.js").SceneAudio, e = require("./A73256D6B0C3014FC1543ED1628F0946.js").returnToStage, i = require("./8D26F0D2B0C3014FEB4098D5032F0946.js").paintedLayout, s = require("./0FC272A1B0C3014F69A41AA6B01F0946.js"), n = s.feedGeometry, o = s.cookieSlots, r = require("./84E92046B0C3014FE28F48418E801946.js").createSceneProgress;

function a(t, e) {
    var s = {};
    try {
        s = t.getWindowInfo ? t.getWindowInfo() : t.getSystemInfoSync();
    } catch (t) {}
    var n = Number(e && e.width) || s.windowWidth || 390, o = Number(e && e.height) || s.windowHeight || 844;
    return Object.assign(i(n, o), {
        top: Math.min(56, s.statusBarHeight || 0),
        bottom: Math.max(0, Math.min(32, o - (s.safeArea && s.safeArea.bottom || o)))
    });
}

module.exports = {
    createFeedPage: function(i) {
        var s = (i = i || {}).api || ("undefined" != typeof wx ? wx : null), h = i.getCurrentPages || ("function" == typeof getCurrentPages ? getCurrentPages : function() {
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
                    cells: [],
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
                this._selected = -1, this._drag = null, this._guide = !0, this._progress = r(s, "S04"), 
                this._session = this._progress.open({
                    level: Number(e.level) || 0,
                    seed: Number(e.seed) || Date.now() >>> 0,
                    resume: "1" === e.resume
                }), this._engine = this._session.engine, this._audio = new t(s, {
                    voicePrefix: "S04.voice."
                }), this._metric = a(s), this._preferences(), this._sync();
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
            onResize: function(t) {
                this._alive && (this._cancelDrag(), this._metric = a(s, t && t.size), 
                this._sync(), this._ready && this._measure());
            },
            _measure: function() {
                var t = this;
                if (s.createSelectorQuery) {
                    var e = (this._measureEpoch || 0) + 1;
                    this._measureEpoch = e, s.createSelectorQuery().in(this).select(".s04-screen").boundingClientRect().exec(function(i) {
                        if (t._alive && t._visible && e === t._measureEpoch) {
                            var n = i && i[0];
                            n && n.width && n.height && (t._screenRect = n, t._metric = a(s, n), 
                            t._sync());
                        }
                    });
                }
            },
            _preferences: function() {
                var t = this._progress.settings();
                this._audio.configure(t), this.setData({
                    sound: !1 !== t.sound,
                    voice: !1 !== t.voice,
                    reduceMotion: !!t.reduceMotion
                });
            },
            _active: function() {
                return this._alive && this._visible && !this.data.parentOpen && !this._session.finished;
            },
            _cancel: function() {
                this._epoch++, this._audio.stop();
            },
            _say: function(t, e, i) {
                var s = this;
                if (this._alive && this._visible && !this.data.parentOpen) {
                    var n = this._epoch, o = {
                        onDone: function() {
                            s._alive && s._visible && n === s._epoch && e && e();
                        }
                    };
                    "target" === t ? this._audio.sayTemplate("S04.target", i, o) : this._audio.say(t, o);
                }
            },
            _prompt: function() {
                var t = this;
                if (this._alive && this._visible) if (this._cancel(), this._session.finished) this._say("complete"); else {
                    var e = this._engine.state.done ? "success" : "target", i = {
                        target: this._engine.q.target
                    }, s = function() {
                        return t._say(e, t._guide && !t._engine.state.done ? function() {
                            return t._say(0 === t._engine.q.target ? "zero" : "guide");
                        } : null, i);
                    };
                    this._introduced || this._engine.state.done ? s() : (this._introduced = !0, 
                    this._say("intro", s));
                }
            },
            _save: function() {
                this._session && !this._session.finished && !this._progress.save(this._session) && this._alive && this.setData({
                    storageNotice: "进度暂未保存，仍可继续玩"
                });
            },
            _slots: function() {
                var t = this._engine.q, e = this._engine.state;
                return e.s04Slots = o(t.pool, e.count, e.s04Slots);
            },
            _sync: function() {
                var t = this;
                if (this._alive) {
                    var e = this._engine.q, i = this._engine.state, s = n(this._metric.board.width, this._metric.board.height, e.pool, e.distractors, this._slots());
                    this._geometry = s, this.setData({
                        metric: this._metric,
                        guide: this._guide,
                        view: {
                            round: this._session.index + 1,
                            finished: this._session.finished,
                            done: i.done,
                            target: e.target,
                            targetDots: Array.from({
                                length: e.target
                            }, function(t, e) {
                                return e;
                            }),
                            count: i.count,
                            eaten: this._slots(),
                            task: i.done ? "刚刚好！" : "gentle" === i.tone ? "再数一数，可以拿回" : 0 === e.target ? "零块：不用喂，点完成" : "点饼干，喂给小怪兽",
                            sceneHeight: s.contentHeight,
                            items: s.items,
                            mouth: s.mouth,
                            hand: s.hand,
                            rounds: Array.from({
                                length: 4
                            }, function(e, s) {
                                return {
                                    id: s,
                                    done: s < t._session.index || s === t._session.index && i.done,
                                    active: s === t._session.index
                                };
                            })
                        }
                    });
                }
            },
            _dispatch: function(t) {
                if (this._active() && !this._engine.state.done) {
                    var e = this._slots().slice(), i = this._engine.dispatch(t);
                    i.changed && (i.wrong || "control" !== t.type || ("add" === t.name ? this._engine.state.s04Slots = e.concat(t.slot) : "take" === t.name && (this._engine.state.s04Slots = e.filter(function(e) {
                        return e !== t.slot;
                    }))), this._cancel(), this._guide = !1, i.wrong ? this._say("retry") : i.complete ? (this._audio.fx("success"), 
                    this._say("success")) : this._audio.fx("tap"), this._save(), 
                    this._sync());
                }
            },
            _feed: function(t) {
                if (!(!this._active() || this._engine.state.done || !Number.isInteger(t) || t < 0 || t >= this._engine.q.pool + this._engine.q.distractors)) return t >= this._engine.q.pool ? (this._cancel(), 
                this._say("distractor"), void this.setData({
                    view: Object.assign({}, this.data.view, {
                        task: "只喂圆圆的饼干哦"
                    })
                })) : void (this._slots().includes(t) || this._dispatch({
                    type: "control",
                    name: "add",
                    slot: t
                }));
            },
            onCookieTap: function(t) {
                if (!(Date.now() < (this._suppressTapUntil || 0))) {
                    var e = Number(t.currentTarget.dataset.id);
                    this._slots().includes(e) ? this._dispatch({
                        type: "control",
                        name: "take",
                        slot: e
                    }) : this._feed(e);
                }
            },
            onTake: function() {
                var t = this._slots();
                t.length && this._dispatch({
                    type: "control",
                    name: "take",
                    slot: t[t.length - 1]
                });
            },
            onConfirm: function() {
                this._dispatch({
                    type: "control",
                    name: "confirm"
                });
            },
            _point: function(t) {
                var e = t.touches && t.touches[0] || t.changedTouches && t.changedTouches[0];
                return e ? {
                    x: e.clientX - (this._screenRect && this._screenRect.left || 0),
                    y: e.clientY - (this._screenRect && this._screenRect.top || 0)
                } : null;
            },
            onSceneScroll: function(t) {
                this._scrollTop = t.detail.scrollTop || 0;
            },
            onTouchStart: function(t) {
                if (this._active() && !this._engine.state.done) {
                    var e = this._point(t), i = Number(t.currentTarget.dataset.id);
                    !e || !Number.isInteger(i) || i < 0 || i >= this._engine.q.pool + this._engine.q.distractors || (this._drag = {
                        id: i,
                        start: e,
                        point: e,
                        moved: !1
                    });
                }
            },
            onTouchMove: function(t) {
                if (this._active() && this._drag) {
                    var e = this._point(t);
                    if (e) {
                        var i = this._drag;
                        i.point = e, Math.hypot(e.x - i.start.x, e.y - i.start.y) > 8 && (i.moved = !0), 
                        i.moved && this.setData({
                            drag: {
                                x: e.x - 24,
                                y: e.y - 24,
                                symbol: i.id < this._engine.q.pool ? "🍪" : i.id === this._engine.q.pool ? "🧦" : "🧸"
                            }
                        });
                    }
                }
            },
            onTouchEnd: function(t) {
                var e = this._drag;
                if (e) {
                    var i = this._point(t) || e.point;
                    if (this._cancelDrag(), e.moved && this._active()) {
                        this._suppressTapUntil = Date.now() + 400;
                        var s = this._metric.board, n = this._geometry.mouth, o = i.y - s.y - 24 + (this._scrollTop || 0);
                        i.x >= s.x + n.x && i.x <= s.x + n.x + n.width && o >= n.y && o <= n.y + n.height ? this._feed(e.id) : this._slots().includes(e.id) && i.x >= s.x && i.x <= s.x + s.width && i.y >= s.y + .5 * s.height && i.y <= s.y + s.height - 48 && this._dispatch({
                            type: "control",
                            name: "take",
                            slot: e.id
                        });
                    }
                }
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
            onHint: function() {
                this._active() && !this._engine.state.done && (this._engine.dispatch({
                    type: "control",
                    name: "hint"
                }), this._guide = !0, this._cancel(), this._say(0 === this._engine.q.target ? "zero" : "guide"), 
                this._save(), this._sync());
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
                var t = this, e = this._metric.background;
                this.setData({
                    artError: !1,
                    spriteError: !1,
                    metric: Object.assign({}, this._metric, {
                        background: ""
                    })
                }, function() {
                    t._alive && t.setData({
                        metric: Object.assign({}, t._metric, {
                            background: e
                        })
                    });
                });
            },
            onBack: function() {
                this._save(), h().length > 1 ? s.navigateBack({
                    delta: 1
                }) : this.onHome();
            },
            onHome: function() {
                this._save(), e("S04", s, h());
            }
        };
    },
    metrics: a
};