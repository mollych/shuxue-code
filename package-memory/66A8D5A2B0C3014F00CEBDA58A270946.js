var e = require("../@babel/runtime/helpers/classCallCheck.js"), t = require("../@babel/runtime/helpers/createClass.js"), i = require("../19419172B0C3014F7F27F975E5611946.js"), s = require("./4EC636E3B0C3014F28A05EE47D370946.js"), a = {
    MEMORIZE: "memorize",
    ANSWER: "answer",
    FEEDBACK: "feedback"
}, n = function() {
    return t(function t(n, r) {
        e(this, t), this.env = n, this.level = r.level, this.n = r.n, this.images = r.images || {}, 
        this.cb = r.callbacks || {}, this.hit = new i.HitRegistry();
        var l = s.generateSequence(this.level, this.n);
        this.sequence = l.sequence, this.expected = l.expected, this.answers = new Array(this.level.rounds).fill(null), 
        this.index = 0, this.startTs = Date.now(), this.pausedAccum = 0, this.pauseStart = 0, 
        this.paused = !1, this.finished = !1, this.feedback = null, this.enterAt = Date.now(), 
        this.stage = this.index < this.n ? a.MEMORIZE : a.ANSWER;
    }, [ {
        key: "hudHeight",
        value: function() {
            return 96;
        }
    }, {
        key: "setStageForIndex",
        value: function() {
            this.stage = this.index < this.n ? a.MEMORIZE : a.ANSWER, this.enterAt = Date.now();
        }
    }, {
        key: "pause",
        value: function() {
            this.paused || (this.paused = !0, this.pauseStart = Date.now());
        }
    }, {
        key: "resume",
        value: function() {
            if (this.paused) {
                var e = Date.now() - this.pauseStart;
                this.pausedAccum += e, this.feedback && (this.feedback.endsAt += e), 
                this.enterAt += e, this.paused = !1;
            }
        }
    }, {
        key: "elapsedMs",
        value: function() {
            var e = this.paused ? this.pauseStart : Date.now();
            return Math.max(0, e - this.startTs - this.pausedAccum);
        }
    }, {
        key: "liveAccuracy",
        value: function() {
            return s.scoreAnswers(this.expected.slice(0, this.index), this.answers).accuracy;
        }
    }, {
        key: "advance",
        value: function() {
            if (!this.finished) {
                var e = this.index + 1;
                if (e >= this.sequence.length) {
                    this.finished = !0, this.feedback = null;
                    var t = s.scoreAnswers(this.expected, this.answers);
                    return t.durationSec = Math.round(this.elapsedMs() / 1e3), void (this.cb.onFinish && this.cb.onFinish(t));
                }
                this.index = e, this.feedback = null, this.setStageForIndex();
            }
        }
    }, {
        key: "handleTap",
        value: function(e, t) {
            if (!this.finished && !this.paused && this.stage !== a.FEEDBACK) {
                var i = this.hit.hitTest(e, t);
                if (i) if (this.stage !== a.MEMORIZE) {
                    if ("ans:yes" === i || "ans:no" === i || "ans:unknown" === i) {
                        var s = i.slice(4);
                        this.answers[this.index] = s;
                        var n = this.expected[this.index], r = "unknown" !== s && (n && "yes" === s || !n && "no" === s);
                        this.cb.onAnswer && this.cb.onAnswer(r), this.feedback = {
                            btn: i,
                            correct: r,
                            endsAt: Date.now() + 320
                        }, this.stage = a.FEEDBACK;
                    }
                } else "next" === i && this.advance();
            }
        }
    }, {
        key: "render",
        value: function() {
            var e = Date.now(), t = this.env, s = t.ctx, n = t.width, r = t.height;
            this.hit.clear(), s.clearRect(0, 0, n, r), s.fillStyle = i.THEME.bg, 
            s.fillRect(0, 0, n, r), this.stage === a.FEEDBACK && this.feedback && !this.paused && e >= this.feedback.endsAt && this.advance(), 
            this.renderHud(), this.renderStimulus(e), this.renderControls(), this.paused && this.renderPauseOverlay();
        }
    }, {
        key: "renderHud",
        value: function() {
            var e = this.env, t = e.ctx, s = e.width;
            i.roundRect(t, 12, 12, s - 24, this.hudHeight() - 12, 16), t.fillStyle = i.THEME.card, 
            t.fill(), i.drawText(t, "".concat(this.level.name, " · ").concat(this.n, "-back"), 28, 40, {
                size: 16,
                weight: 700,
                color: "#3f5f6a"
            });
            var a = this.elapsedMs(), n = String(Math.floor(a / 6e4)).padStart(2, "0"), r = String(Math.floor(a / 1e3) % 60).padStart(2, "0");
            i.drawText(t, "用时 ".concat(n, ":").concat(r), s - 28, 40, {
                size: 13,
                color: "#607d8b",
                align: "right"
            });
            var l = s - 56;
            i.roundRect(t, 28, 58, l, 8, 4), t.fillStyle = "#ffe1c2", t.fill();
            var h = this.index / this.sequence.length;
            i.roundRect(t, 28, 58, Math.max(4, l * h), 8, 4), t.fillStyle = i.THEME.primary, 
            t.fill(), i.drawText(t, "".concat(this.index + 1, " / ").concat(this.sequence.length, " · 正确率 ").concat(this.liveAccuracy(), "%"), s - 28, 82, {
                size: 12,
                color: "#90a4ae",
                align: "right"
            });
        }
    }, {
        key: "renderStimulus",
        value: function(e) {
            var t = this.env, s = t.ctx, a = t.width, n = this.sequence[this.index], r = .6 + .4 * i.easeOutBack(i.clamp01((e - this.enterAt) / 220));
            if ("card" === n.kind) {
                var l = 120, h = a / 2 - 60, c = this.hudHeight() + 46;
                s.save(), s.translate(h + 60, c + 84), s.scale(r, r), s.translate(-(h + 60), -(c + 84)), 
                this.drawCard(s, {
                    x: h,
                    y: c,
                    w: l,
                    h: 168
                }, n), s.restore();
            } else {
                var o = 132, d = a / 2 - 66, u = this.hudHeight() + 52;
                if (s.save(), s.translate(d + 66, u + 66), s.scale(r, r), s.translate(-(d + 66), -(u + 66)), 
                "number" === n.kind) i.drawTile(s, {
                    x: d,
                    y: u,
                    w: o,
                    h: o
                }, {
                    color: i.colorForCellSafe(n.value),
                    number: String(n.value),
                    ink: "#ffffff"
                }); else {
                    i.roundRect(s, d, u, o, o, 22), s.fillStyle = "#ffffff", s.fill();
                    var f = this.images[n.src];
                    f ? s.drawImage(f, d + 14, u + 14, 104, 104) : i.drawText(s, "动物", d + 66, u + 66 + 6, {
                        size: 22,
                        color: "#c9a7ff",
                        align: "center"
                    });
                }
                s.restore();
            }
        }
    }, {
        key: "drawCard",
        value: function(e, t, s) {
            e.save();
            var a = t.x, n = t.y, r = t.w, l = t.h, h = Math.round(.1 * r);
            i.roundRect(e, a, n, r, l, h), e.fillStyle = "#ffffff", e.fill(), e.lineWidth = 1, 
            e.strokeStyle = "rgba(0,0,0,0.18)", i.roundRect(e, a, n, r, l, h), e.stroke();
            var c = s.red ? "#d83b4a" : "#2b2b2b";
            e.fillStyle = c, e.textAlign = "center", e.textBaseline = "top", e.font = "700 ".concat(Math.round(.14 * l), "px sans-serif"), 
            e.fillText(s.rank, a + .18 * r, n + .05 * l), e.font = "".concat(Math.round(.11 * l), "px sans-serif"), 
            e.fillText(s.suit, a + .18 * r, n + .2 * l), e.textBaseline = "middle", 
            e.font = "".concat(Math.round(.4 * l), "px sans-serif"), e.fillText(s.suit, a + r / 2, n + l / 2), 
            e.save(), e.translate(a + .82 * r, n + .95 * l), e.rotate(Math.PI), 
            e.textBaseline = "top", e.textAlign = "center", e.font = "700 ".concat(Math.round(.14 * l), "px sans-serif"), 
            e.fillText(s.rank, 0, 0), e.font = "".concat(Math.round(.11 * l), "px sans-serif"), 
            e.fillText(s.suit, 0, .15 * l), e.restore(), e.restore();
        }
    }, {
        key: "renderControls",
        value: function() {
            var e = this, t = this.env, s = t.ctx, n = t.width, r = t.height, l = this.hudHeight() + 26;
            if (this.stage === a.MEMORIZE) {
                i.drawText(s, "先记住前 ".concat(this.n, " 个，无需作答"), n / 2, l, {
                    size: 13,
                    color: i.THEME.inkSoft,
                    align: "center"
                });
                var h = n / 2 - 100, c = r - 56 - 44;
                i.drawPill(s, {
                    x: h,
                    y: c,
                    w: 200,
                    h: 56
                }, {
                    label: "下一个 →",
                    color: i.THEME.primary,
                    fontSize: 20
                }), this.hit.add("next", h, c, 200, 56);
            } else {
                i.drawText(s, "和 ".concat(this.n, " 步前一样吗？"), n / 2, l, {
                    size: 13,
                    color: i.THEME.inkSoft,
                    align: "center"
                });
                var o = r - 56 - 44, d = (n - 40 - 20) / 3;
                [ {
                    id: "ans:yes",
                    label: "一样",
                    color: "#7be0a0",
                    ink: "#1f5b3a"
                }, {
                    id: "ans:unknown",
                    label: "忘记了",
                    color: "#ffd9a8",
                    ink: "#9a5b1e"
                }, {
                    id: "ans:no",
                    label: "不一样",
                    color: "#ff9ec4",
                    ink: "#7a2348"
                } ].forEach(function(t, a) {
                    var n = 20 + a * (d + 10), r = t.color, l = t.ink;
                    e.feedback && e.feedback.btn === t.id && (r = e.feedback.correct ? "#34c759" : i.THEME.wrong, 
                    l = "#ffffff"), i.drawPill(s, {
                        x: n,
                        y: o,
                        w: d,
                        h: 56
                    }, {
                        label: t.label,
                        color: r,
                        ink: l,
                        fontSize: 17
                    }), e.hit.add(t.id, n, o, d, 56);
                });
            }
        }
    }, {
        key: "renderPauseOverlay",
        value: function() {
            var e = this.env, t = e.ctx, s = e.width, a = e.height;
            t.fillStyle = "rgba(255,243,224,0.92)", t.fillRect(0, 0, s, a), i.drawText(t, "已暂停", s / 2, .45 * a, {
                size: 32,
                weight: 700,
                color: i.THEME.primary,
                align: "center"
            }), i.drawText(t, "点右上「继续」恢复", s / 2, .45 * a + 36, {
                size: 14,
                color: i.THEME.inkSoft,
                align: "center"
            });
        }
    } ]);
}();

module.exports = {
    NbackGame: n,
    STAGE: a
};