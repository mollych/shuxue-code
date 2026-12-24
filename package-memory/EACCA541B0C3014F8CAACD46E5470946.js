var t = require("../@babel/runtime/helpers/classCallCheck.js"), i = require("../@babel/runtime/helpers/createClass.js"), e = require("../19419172B0C3014F7F27F975E5611946.js"), s = require("./840CD226B0C3014FE26ABA215C570946.js"), h = {
    MEMORIZING: "memorizing",
    INPUT: "input",
    FEEDBACK: "feedback",
    FINISHED: "finished"
}, n = [ "1", "2", "3", "4", "5", "6", "7", "8", "9", "del", "0", "submit" ], a = function() {
    return i(function i(s, h) {
        t(this, i), this.env = s, this.cb = h.callbacks || {}, this.perDigitSec = h.perDigitSec, 
        this.baseSeconds = null == h.baseSeconds ? 3 : h.baseSeconds, this.difficultyName = h.difficultyName || "", 
        this.startDigits = h.startDigits || 3, this.hit = new e.HitRegistry(), this.reset(this.startDigits);
    }, [ {
        key: "reset",
        value: function(t) {
            this.startDigits = t, this.lastSuccessDigits = 0, this.successRounds = 0, 
            this.startTs = Date.now(), this.pausedAccum = 0, this.hiddenAt = 0, 
            this.beginRound(t);
        }
    }, {
        key: "beginRound",
        value: function(t) {
            this.currentDigits = t, this.target = s.generateDigits(t), this.input = "", 
            this.memorySecondsVal = s.memorySeconds(t, this.perDigitSec, this.baseSeconds), 
            this.roundStart = Date.now(), this.memoryEndsAt = this.roundStart + Math.max(500, 1e3 * this.memorySecondsVal), 
            this.phase = h.MEMORIZING, this.feedback = null;
        }
    }, {
        key: "hudHeight",
        value: function() {
            return 92;
        }
    }, {
        key: "onHide",
        value: function() {
            this.phase === h.FINISHED || this.hiddenAt || (this.hiddenAt = Date.now());
        }
    }, {
        key: "onShow",
        value: function() {
            if (this.hiddenAt) {
                var t = Date.now() - this.hiddenAt;
                this.pausedAccum += t, this.memoryEndsAt += t, this.feedback && (this.feedback.endsAt += t), 
                this.hiddenAt = 0;
            }
        }
    }, {
        key: "elapsedMs",
        value: function() {
            return Math.max(0, Date.now() - this.startTs - this.pausedAccum);
        }
    }, {
        key: "handleTap",
        value: function(t, i) {
            var e = this.hit.hitTest(t, i);
            if ("giveup" !== e) {
                if (this.phase === h.INPUT && e && 0 === e.indexOf("key:")) {
                    var s = e.slice(4);
                    if ("del" === s) return this.input = this.input.slice(0, -1), 
                    void (this.cb.onKey && this.cb.onKey());
                    "submit" !== s ? this.input.length < this.currentDigits && (this.input += s, 
                    this.cb.onKey && this.cb.onKey()) : this.submit();
                }
            } else this.giveUp();
        }
    }, {
        key: "submit",
        value: function() {
            !this.input || this.input.length < this.currentDigits || (this.input === this.target ? (this.lastSuccessDigits = this.currentDigits, 
            this.successRounds += 1, this.cb.onCorrect && this.cb.onCorrect(), this.feedback = {
                type: "correct",
                endsAt: Date.now() + 450,
                next: this.currentDigits + 1
            }, this.phase = h.FEEDBACK) : (this.cb.onWrong && this.cb.onWrong(), 
            this.feedback = {
                type: "wrong",
                endsAt: Date.now() + 1300
            }, this.phase = h.FEEDBACK));
        }
    }, {
        key: "advanceFeedback",
        value: function() {
            var t = this.feedback;
            if (this.feedback = null, "correct" === t.type) this.beginRound(t.next); else {
                this.phase = h.FINISHED;
                var i = Math.max(this.lastSuccessDigits, this.startDigits);
                this.cb.onFinish && this.cb.onFinish({
                    scoreDigits: i,
                    failDigits: this.currentDigits,
                    successRounds: this.successRounds,
                    durationSec: Math.round(this.elapsedMs() / 1e3)
                });
            }
        }
    }, {
        key: "giveUp",
        value: function() {
            if (this.phase !== h.FINISHED) {
                this.phase = h.FINISHED;
                var t = Math.max(this.lastSuccessDigits, this.startDigits);
                this.cb.onFinish && this.cb.onFinish({
                    scoreDigits: t,
                    failDigits: this.currentDigits,
                    successRounds: this.successRounds,
                    durationSec: Math.round(this.elapsedMs() / 1e3)
                });
            }
        }
    }, {
        key: "digitLayout",
        value: function(t) {
            var i = Math.min(t, 8), e = Math.ceil(t / i), s = Math.min(46, Math.floor((this.env.width - 48 - 8 * (i - 1)) / i));
            return {
                perRow: i,
                rows: e,
                cellW: s,
                cellH: Math.round(1.25 * s),
                gap: 8,
                top: this.hudHeight() + 30
            };
        }
    }, {
        key: "render",
        value: function() {
            var t = Date.now(), i = this.env, s = i.ctx, n = i.width, a = i.height;
            this.hit.clear(), s.clearRect(0, 0, n, a), s.fillStyle = e.THEME.bg, 
            s.fillRect(0, 0, n, a), this.phase === h.MEMORIZING && t >= this.memoryEndsAt && (this.phase = h.INPUT), 
            this.phase === h.FEEDBACK && this.feedback && t >= this.feedback.endsAt && this.advanceFeedback(), 
            this.renderHud(), this.renderDigits(t), this.phase === h.MEMORIZING && this.renderMemoryBar(t), 
            this.phase === h.INPUT && (this.renderKeypad(), this.renderTip("输入刚才的数字，点提交"));
        }
    }, {
        key: "renderHud",
        value: function() {
            var t = this.env, i = t.ctx, s = t.width;
            e.roundRect(i, 12, 12, s - 24, this.hudHeight() - 12, 16), i.fillStyle = e.THEME.card, 
            i.fill(), e.drawText(i, "记数 · ".concat(this.difficultyName), 28, 44, {
                size: 17,
                weight: 700,
                color: "#3f5f6a"
            });
            var h = this.elapsedMs(), n = String(Math.floor(h / 6e4)).padStart(2, "0"), a = String(Math.floor(h / 1e3) % 60).padStart(2, "0");
            e.drawText(i, "用时 ".concat(n, ":").concat(a), 28, 74, {
                size: 14,
                color: "#607d8b"
            }), e.drawText(i, "当前 ".concat(this.currentDigits, " 位"), s - 28, 74, {
                size: 14,
                color: "#607d8b",
                align: "right"
            });
            var r = s - 18 - 70;
            e.drawPill(i, {
                x: r,
                y: 16,
                w: 70,
                h: 30
            }, {
                label: "放弃",
                color: "#ffd6cf",
                ink: "#b5392a",
                fontSize: 15
            }), this.hit.add("giveup", r, 16, 70, 30);
        }
    }, {
        key: "renderDigits",
        value: function(t) {
            for (var i = this.env, s = i.ctx, n = i.width, a = this.digitLayout(this.currentDigits), r = this.feedback, c = 0; c < this.currentDigits; c++) {
                var o = Math.floor(c / a.perRow), l = c % a.perRow, u = Math.min(a.perRow, this.currentDigits - o * a.perRow), d = u * a.cellW + (u - 1) * a.gap, f = Math.round((n - d) / 2) + l * (a.cellW + a.gap), g = a.top + o * (a.cellH + a.gap), p = "", b = e.THEME.doneTile, y = "#ffffff";
                this.phase === h.MEMORIZING ? (p = this.target[c], b = e.colorForCellSafe(c)) : this.phase === h.INPUT ? (p = c < this.input.length ? this.input[c] : "", 
                b = c < this.input.length ? e.colorForCellSafe(c) : "#ffe9d4", y = c < this.input.length ? "#ffffff" : "#caa") : this.phase === h.FEEDBACK && r && (p = this.target[c], 
                b = "correct" === r.type ? "#7be0a0" : this.input[c] === this.target[c] ? e.colorForCellSafe(c) : e.THEME.wrong), 
                e.drawTile(s, {
                    x: f,
                    y: g,
                    w: a.cellW,
                    h: a.cellH
                }, {
                    color: b,
                    number: "" === p ? null : p,
                    ink: y
                });
            }
        }
    }, {
        key: "renderMemoryBar",
        value: function(t) {
            var i = this.env, s = i.ctx, h = i.width, n = this.digitLayout(this.currentDigits), a = this.memoryEndsAt - this.roundStart, r = Math.max(0, (this.memoryEndsAt - t) / a), c = h - 56, o = n.top + n.rows * (n.cellH + n.gap) + 8;
            e.roundRect(s, 28, o, c, 10, 5), s.fillStyle = "#ffe1c2", s.fill(), 
            e.roundRect(s, 28, o, Math.max(6, c * r), 10, 5), s.fillStyle = e.THEME.primary, 
            s.fill(), e.drawText(s, "记忆时长 ".concat((Math.max(0, this.memoryEndsAt - t) / 1e3).toFixed(1), "s"), h / 2, o + 34, {
                size: 13,
                color: e.THEME.inkSoft,
                align: "center"
            });
        }
    }, {
        key: "renderKeypad",
        value: function() {
            for (var t = this.env, i = t.ctx, s = t.width, h = t.height, a = Math.floor((s - 56 - 24) / 3), r = h - 260 - 28, c = 0; c < n.length; c++) {
                var o = 28 + c % 3 * (a + 12), l = r + 68 * Math.floor(c / 3), u = n[c], d = this.input.length === this.currentDigits, f = "del" === u ? "删" : "submit" === u ? "提交" : u, g = "del" === u ? "#ffd9a8" : "submit" === u ? d ? e.THEME.primary : "#f3b9c9" : "#ffffff", p = "submit" === u ? "#ffffff" : "del" === u ? "#9a5b1e" : "#3f5f6a";
                e.drawPill(i, {
                    x: o,
                    y: l,
                    w: a,
                    h: 56
                }, {
                    label: f,
                    color: g,
                    ink: p,
                    fontSize: 22
                }), this.hit.add("key:" + u, o, l, a, 56);
            }
        }
    }, {
        key: "renderTip",
        value: function(t) {
            var i = this.env, s = i.ctx, h = i.width;
            e.drawText(s, t, h / 2, this.hudHeight() + 14, {
                size: 13,
                color: e.THEME.inkSoft,
                align: "center"
            });
        }
    } ]);
}();

module.exports = {
    NumberGame: a,
    PHASE: h
};