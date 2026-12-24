var e = require("./BCBDD2C0B0C3014FDADBBAC755DF0946.js").audioUrl, i = require("./88E93B94B0C3014FEE8F5393AB701946.js").SceneAudio, t = require("./A73256D6B0C3014FC1543ED1628F0946.js").returnToStage, s = require("./CDE36C12B0C3014FAB850415DCDD0946.js").paintedLayout, n = require("./9FE0AEF6B0C3014FF986C6F182DD0946.js"), o = n.frameGeometry, a = n.flowerSlots, r = require("./84E92046B0C3014FE28F48418E801946.js").createSceneProgress;

function h(e, i) {
    var t = {};
    try {
        t = e.getWindowInfo ? e.getWindowInfo() : e.getSystemInfoSync();
    } catch (e) {}
    var n = Number(i && i.width) || t.windowWidth || 390, o = Number(i && i.height) || t.windowHeight || 844;
    return Object.assign(s(n, o), {
        top: Math.min(56, t.statusBarHeight || 0),
        bottom: Math.max(0, Math.min(32, o - (t.safeArea && t.safeArea.bottom || o)))
    });
}

module.exports = {
    createFramePage: function(s) {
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
                this._selected = -1, this._drag = null, this._guide = !0, this._progress = r(n, "L21"), 
                this._session = this._progress.open({
                    level: Number(e.level) || 0,
                    seed: Number(e.seed) || Date.now() >>> 0,
                    resume: "1" === e.resume
                }), this._engine = this._session.engine, this._audio = new i(n, {
                    voicePrefix: "L21.voice."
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
                    this._measureEpoch = i, n.createSelectorQuery().in(this).select(".l21-screen").boundingClientRect().exec(function(t) {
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
                    ("success" === i && this._engine.q.generatorVersion >= 4 ? this._audio._speak.bind(this._audio, e("common.scene.success")) : this._audio.say.bind(this._audio, i))({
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
            _slots: function() {
                var e = this._engine.q, i = this._engine.state;
                return i.l21Slots = a(e.initial, i.count, i.l21Slots, e.base || 0);
            },
            _sync: function() {
                var e = this;
                if (this._alive) {
                    var i = this._engine.q, t = this._engine.state, s = o(this._metric.board.width, this._metric.board.height, i.initial, t.count, this._slots(), i.base || 0);
                    this._geometry = s, this.setData({
                        metric: this._metric,
                        guide: this._guide,
                        view: {
                            round: this._session.index + 1,
                            finished: this._session.finished,
                            ready: this._engine.ready(),
                            done: t.done,
                            base: i.base || 0,
                            target: i.target,
                            task: t.done ? "合起来刚好 " + i.target + " 朵！" : "gentle" === t.tone ? "只数粉色的新花" : this._engine.ready() ? "新放了几朵花？" : "补到 " + i.target + " 朵，当前十格还差几朵？",
                            cells: s.cells,
                            hand: s.hand,
                            choices: i.choices,
                            initial: i.initial,
                            added: t.count - i.initial,
                            rounds: Array.from({
                                length: 6
                            }, function(i, s) {
                                return {
                                    id: s,
                                    done: s < e._session.index || s === e._session.index && t.done,
                                    active: s === e._session.index
                                };
                            })
                        }
                    });
                }
            },
            _dispatch: function(e) {
                var i = this;
                if (this._active() && !this._engine.state.done) {
                    var t = this._slots(), s = this._engine.ready(), n = this._engine.dispatch(e);
                    n.changed && (n.wrong || "control" !== e.type || ("add" === e.name ? this._engine.state.l21Slots = t.concat(e.slot) : "take" === e.name && (this._engine.state.l21Slots = t.slice(0, -1))), 
                    this._cancel(), this._guide = !1, n.wrong ? this._say("retry") : n.complete ? (this._audio.fx("success"), 
                    this._say("success", this._session.index < 5 ? function() {
                        return i._say("next");
                    } : null)) : (this._audio.fx("tap"), !s && this._engine.ready() && this._say("question")), 
                    this._save(), this._sync());
                }
            },
            onCellTap: function(e) {
                var i = Number(e.currentTarget.dataset.id);
                !Number.isInteger(i) || i < 0 || i >= this._engine.q.target || i < this._engine.q.initial || this._slots().includes(i) || this._dispatch({
                    type: "control",
                    name: "add",
                    slot: i
                });
            },
            onTake: function() {
                this._dispatch({
                    type: "control",
                    name: "take"
                });
            },
            _cancelDrag: function() {},
            noop: function() {},
            onAnswer: function(e) {
                this._engine.ready() && this._dispatch({
                    type: "pick",
                    value: Number(e.currentTarget.dataset.value)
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
                this._save(), t("L21", n, c());
            }
        };
    },
    metrics: h
};