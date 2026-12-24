require("../@babel/runtime/helpers/Arrayincludes.js");

var e = require("../@babel/runtime/helpers/classCallCheck.js"), t = require("../@babel/runtime/helpers/createClass.js");

function i(e, t) {
    for (var i = e.slice(), n = i.length - 1; n > 0; n--) {
        var s = Math.floor(t() * (n + 1)), h = i[n];
        i[n] = i[s], i[s] = h;
    }
    return i;
}

function n(e, t) {
    for (var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 5, h = [ e ], r = 1; h.length < 3 && r <= s + 1; r++) for (var o = 0, a = [ e - r, e + r ]; o < a.length; o++) {
        var u = a[o];
        if (u >= n && u <= s && !h.includes(u) && h.push(u), 3 === h.length) break;
    }
    return i(h, t);
}

function s(e, t) {
    var s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3;
    e = Math.max(0, Math.min(2, Math.floor(Number(e) || 0)));
    var h = function(e) {
        var t = (Number(e) || 1) >>> 0;
        return function() {
            return (t = Math.imul(t, 1664525) + 1013904223 >>> 0) / 4294967296;
        };
    }(t);
    if (s >= 3) {
        var r = [ 5, 8, 10 ][e], o = i(Array.from({
            length: r + 1
        }, function(e, t) {
            return t;
        }), h).slice(0, 3), a = i(Array.from({
            length: r
        }, function(e, t) {
            return t + 1;
        }).filter(function(e) {
            return e !== o[1] && e !== o[2];
        }), h)[0];
        return [ 0, 1, 2, 3 ].map(function(e) {
            return 2 === e ? {
                id: "S01-R" + e,
                kind: "LIGHT_TARGET",
                target: a,
                pool: Math.min(r, a + 2),
                choices: []
            } : {
                id: "S01-R" + e,
                kind: "COUNT_ALL",
                count: o[3 === e ? 2 : e],
                pool: o[3 === e ? 2 : e],
                choices: n(o[3 === e ? 2 : e], h, 0, r)
            };
        });
    }
    if (1 !== s) {
        var u = i(0 === e ? [ 2, 3, 4 ] : [ 2, 3, 4, 5 ], h).slice(0, 3), d = 0 === e ? 2 : i([ 2, 3, 4 ], h)[0];
        return [ 0, 1, 2, 3 ].map(function(e) {
            return 2 === e ? {
                id: "S01-R" + e,
                kind: "LIGHT_TARGET",
                target: d,
                pool: d + 1,
                choices: []
            } : {
                id: "S01-R" + e,
                kind: "COUNT_ALL",
                count: u[3 === e ? 2 : e],
                pool: u[3 === e ? 2 : e],
                choices: n(u[3 === e ? 2 : e], h)
            };
        });
    }
    var l = 0 === e ? 2 : 1 === e ? 4 : 3;
    return (0 === e ? [ 3, 2, 4, 3 ] : 1 === e ? [ 4, 5, 5, 4 ] : [ 5, 4, 5, 5 ]).map(function(t, i) {
        if (2 === i) return {
            id: "S01-R" + i,
            kind: "LIGHT_TARGET",
            target: l,
            pool: t,
            choices: []
        };
        var s = 3 === i && 0 === e ? h() < .5 ? 2 : 3 : t;
        return {
            id: "S01-R" + i,
            kind: "COUNT_ALL",
            count: s,
            pool: s,
            choices: n(s, h)
        };
    });
}

var h = {
    StarSession: function() {
        function i(t) {
            e(this, i), t = t || {}, this.level = Math.max(0, Math.min(2, Math.floor(Number(t.level) || 0))), 
            this.seed = Number(t.seed) >>> 0 || 1234, this.generatorVersion = [ 1, 2 ].includes(t.generatorVersion) ? t.generatorVersion : 3, 
            this.questions = s(this.level, this.seed, this.generatorVersion), this.roundIndex = 0, 
            this.completedCount = 0, this.guideSeen = !!t.guideSeen, this._newRound();
        }
        return t(i, [ {
            key: "question",
            get: function() {
                return this.questions[this.roundIndex] || null;
            }
        }, {
            key: "_newRound",
            value: function() {
                this.phase = "COUNT_ALL" === this.question.kind && 0 === this.question.count ? "CHOOSE" : "TAPPING", 
                this.lit = [], this.mistakes = 0, this.hints = 0, this.feedback = "", 
                this.lastLit = -1, this.lastChoice = null, this.guide = "TAPPING" === this.phase && !this.guideSeen && 0 === this.roundIndex;
            }
        }, {
            key: "tapStar",
            value: function(e) {
                if ("TAPPING" !== this.phase || !Number.isInteger(e) || e < 0 || e >= this.question.pool || this.lit.includes(e)) return {
                    changed: !1
                };
                this.guide && (this.guide = !1, this.guideSeen = !0), this.lit.push(e), 
                this.lastLit = e;
                var t = this.lit.length;
                return "COUNT_ALL" === this.question.kind && t === this.question.count ? (this.phase = "CHOOSE", 
                this.feedback = "") : "LIGHT_TARGET" === this.question.kind && t === this.question.target ? (this.phase = "CORRECT", 
                this.feedback = "对啦，刚刚好！", this.completedCount++) : this.feedback = "", 
                {
                    changed: !0,
                    kind: "tap",
                    count: t,
                    correct: "CORRECT" === this.phase,
                    revealChoices: "CHOOSE" === this.phase
                };
            }
        }, {
            key: "choose",
            value: function(e) {
                if ("CHOOSE" !== this.phase) return {
                    changed: !1
                };
                var t = Number(e);
                return this.lastChoice = t, t === this.question.count ? (this.phase = "CORRECT", 
                this.completedCount++, this.feedback = "对啦，是" + t + "颗！", {
                    changed: !0,
                    correct: !0,
                    count: t
                }) : (this.mistakes++, this.feedback = "我们再数一数吧", this.hints = Math.max(this.hints, Math.min(3, this.mistakes)), 
                {
                    changed: !0,
                    correct: !1,
                    mistakes: this.mistakes
                });
            }
        }, {
            key: "hint",
            value: function() {
                return "CORRECT" === this.phase || "SUMMARY" === this.phase ? {
                    changed: !1
                } : (this.hints++, this.feedback = "TAPPING" === this.phase ? "找一颗还没亮的星星点一下" : "从第一颗开始，慢慢数一遍", 
                {
                    changed: !0,
                    hint: !0
                });
            }
        }, {
            key: "replay",
            value: function() {
                return "SUMMARY" === this.phase ? {
                    changed: !1
                } : {
                    changed: !0,
                    replay: !0
                };
            }
        }, {
            key: "resetQuestion",
            value: function() {
                if ("SUMMARY" === this.phase || "CORRECT" === this.phase) return {
                    changed: !1
                };
                var e = this.mistakes, t = this.hints;
                return this._newRound(), this.mistakes = e, this.hints = t, this.guide = !1, 
                {
                    changed: !0
                };
            }
        }, {
            key: "next",
            value: function() {
                return "CORRECT" !== this.phase ? {
                    changed: !1
                } : this.roundIndex === this.questions.length - 1 ? (this.roundIndex = this.questions.length, 
                this.phase = "SUMMARY", this.feedback = "", this.lit = [], {
                    changed: !0,
                    finished: !0
                }) : (this.roundIndex++, this._newRound(), {
                    changed: !0,
                    finished: !1
                });
            }
        }, {
            key: "publicState",
            value: function() {
                var e = this, t = this.question;
                return {
                    level: this.level,
                    phase: this.phase,
                    roundIndex: this.roundIndex,
                    round: this.roundIndex + 1,
                    totalRounds: 4,
                    kind: t ? t.kind : null,
                    pool: t ? t.pool : 0,
                    target: t && "LIGHT_TARGET" === t.kind ? t.target : null,
                    lit: this.lit.slice(),
                    litCount: this.lit.length,
                    choices: t && "CHOOSE" === this.phase ? t.choices.slice() : [],
                    mistakes: this.mistakes,
                    hints: this.hints,
                    hintLevel: Math.min(3, this.hints),
                    feedback: this.feedback,
                    guide: this.guide,
                    completedCount: this.completedCount,
                    lastLit: this.lastLit,
                    speech: "TAPPING" === this.phase ? "LIGHT_TARGET" === t.kind ? "点亮 " + t.target + " 颗星星吧！" : this.lit.length ? "再点亮一颗吧！" : "帮小星星亮起来吧！" : "CHOOSE" === this.phase ? "一共有几颗星星呀？" : "CORRECT" === this.phase ? this.feedback : "今天的星星都亮啦！",
                    footer: "TAPPING" === this.phase ? "★ " + this.lit.length + ("LIGHT_TARGET" === t.kind ? " / " + t.target : "") : "CHOOSE" === this.phase ? "选一选：点亮了几颗星星？" : "CORRECT" === this.phase ? "太棒了，星星亮起来啦！" : "小星星给你一份礼物",
                    wrong: this.mistakes > 0 && "CHOOSE" === this.phase,
                    progressDots: Array.from({
                        length: 4
                    }, function(t, i) {
                        return i < e.roundIndex ? "done" : i === e.roundIndex ? "active" : "todo";
                    })
                };
            }
        }, {
            key: "snapshot",
            value: function() {
                return {
                    version: 3,
                    generatorVersion: this.generatorVersion,
                    seed: this.seed,
                    level: this.level,
                    roundIndex: this.roundIndex,
                    lit: this.lit.slice(),
                    phase: this.phase,
                    mistakes: this.mistakes,
                    hints: this.hints,
                    completedCount: this.completedCount,
                    guideSeen: this.guideSeen,
                    savedAt: Date.now()
                };
            }
        } ], [ {
            key: "restore",
            value: function(e) {
                if (!e || 3 !== e.version || !Number.isInteger(e.roundIndex) || e.roundIndex < 0 || e.roundIndex > 4) throw new Error("Invalid saved session");
                var t = new i({
                    level: e.level,
                    seed: e.seed,
                    guideSeen: !!e.guideSeen,
                    generatorVersion: e.generatorVersion || 1
                });
                if (t.roundIndex = e.roundIndex, 4 === t.roundIndex) return t.phase = "SUMMARY", 
                t.lit = [], t.completedCount = 4, t;
                t._newRound();
                var n = t.question;
                if (t.lit = Array.from(new Set((Array.isArray(e.lit) ? e.lit : []).filter(function(e) {
                    return Number.isInteger(e) && e >= 0 && e < n.pool;
                }))), "LIGHT_TARGET" === n.kind && t.lit.length > n.target) throw new Error("Invalid target count");
                t.mistakes = Math.min(20, Math.max(0, Math.floor(Number(e.mistakes) || 0))), 
                t.hints = Math.min(20, Math.max(0, Math.floor(Number(e.hints) || 0)));
                var s = "COUNT_ALL" === n.kind ? t.lit.length === n.count : t.lit.length === n.target;
                return t.phase = s ? "COUNT_ALL" === n.kind ? "CORRECT" === e.phase ? "CORRECT" : "CHOOSE" : "CORRECT" : "TAPPING", 
                t.completedCount = "CORRECT" === t.phase ? t.roundIndex + 1 : t.roundIndex, 
                t.lastLit = t.lit.length ? t.lit[t.lit.length - 1] : -1, t.guide = "TAPPING" === t.phase && !t.guideSeen && 0 === t.roundIndex && 0 === t.lit.length, 
                t;
            }
        } ]);
    }(),
    makeRounds: s
};

"undefined" != typeof module && module.exports && (module.exports = h), "undefined" != typeof window && (window.StarCore = h);