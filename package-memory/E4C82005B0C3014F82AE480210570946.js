var e = require("../@babel/runtime/helpers/createForOfIteratorHelper.js"), t = require("../@babel/runtime/helpers/classCallCheck.js"), i = require("../@babel/runtime/helpers/createClass.js"), r = require("../19419172B0C3014F7F27F975E5611946.js"), l = require("./840CD226B0C3014FE26ABA215C570946.js"), a = function() {
    return i(function e(i, l) {
        t(this, e), this.env = i, this.state = Object.assign({
            difficultyKey: "easy",
            initialDigits: 3,
            invite: null,
            baseSeconds: 3
        }, l), this.hit = new r.HitRegistry(), this.showInfo = !1;
    }, [ {
        key: "computedSeconds",
        value: function() {
            var e = l.difficultyByKey(this.state.difficultyKey);
            return l.memorySeconds(this.state.initialDigits, e.perDigitSec, this.state.baseSeconds);
        }
    }, {
        key: "onTap",
        value: function(e, t) {
            var i = this.hit.hitTest(e, t);
            return i ? "closeInfo" === i ? (this.showInfo = !1, null) : "info" === i ? (this.showInfo = !0, 
            null) : 0 === i.indexOf("diff:") ? (this.state.difficultyKey = i.slice(5), 
            null) : "minus" === i ? (this.state.initialDigits = l.clampDigits(this.state.initialDigits - 1), 
            null) : "plus" === i ? (this.state.initialDigits = l.clampDigits(this.state.initialDigits + 1), 
            null) : i : null;
        }
    }, {
        key: "render",
        value: function(e) {
            var t = this.env, i = t.ctx, l = t.width, a = t.height;
            this.hit.clear(), i.clearRect(0, 0, l, a), i.fillStyle = r.THEME.bg, 
            i.fillRect(0, 0, l, a), this.renderHero(e);
            var n = 210;
            this.state.invite && (n = this.renderInvite(n)), n = this.renderDifficulty(n), 
            n = this.renderStepper(n), this.renderButtons(n), this.showInfo && (this.hit.clear(), 
            this.renderInfoOverlay());
        }
    }, {
        key: "renderHero",
        value: function(e) {
            var t = this.env, i = t.ctx, l = t.width;
            r.drawText(i, "记数训练", 28, 92, {
                size: 34,
                weight: 700,
                color: r.THEME.primary
            }), r.drawText(i, "看数字 · 记数字 · 输入", 28, 128, {
                size: 16,
                color: r.THEME.inkSoft
            });
            var a = l - 70, n = 96 + 6 * Math.sin(e / 500);
            i.beginPath(), i.arc(a, n, 34, 0, 2 * Math.PI), i.fillStyle = "#8ec5ff", 
            i.fill(), i.fillStyle = "#1f4e6b", i.beginPath(), i.arc(a - 11, n - 6, 4, 0, 2 * Math.PI), 
            i.fill(), i.beginPath(), i.arc(a + 11, n - 6, 4, 0, 2 * Math.PI), i.fill(), 
            i.beginPath(), i.arc(a, n + 4, 12, 0, Math.PI), i.lineWidth = 3, i.strokeStyle = "#1f4e6b", 
            i.stroke();
        }
    }, {
        key: "renderInvite",
        value: function(e) {
            var t = this.env, i = t.ctx, l = t.width;
            r.roundRect(i, 20, e, l - 40, 70, 16), i.fillStyle = "#fff", i.fill(), 
            r.drawText(i, this.state.invite, 36, e + 30, {
                size: 14,
                color: r.THEME.ink
            });
            var a = l - 20 - 130, n = e + 36;
            return r.drawPill(i, {
                x: a,
                y: n,
                w: 130,
                h: 26
            }, {
                label: "按同难度挑战",
                color: r.THEME.secondary,
                fontSize: 13
            }), this.hit.add("sharedChallenge", a, n, 130, 26), e + 86;
        }
    }, {
        key: "renderDifficulty",
        value: function(e) {
            var t = this, i = this.env, a = i.ctx, n = i.width;
            r.drawText(a, "选择难度", 28, e + 10, {
                size: 18,
                weight: 700,
                color: r.THEME.ink
            });
            var s = e + 28, h = l.DIFFICULTIES.length, o = Math.floor((n - 40 - 12 * (h - 1)) / h);
            return l.DIFFICULTIES.forEach(function(e, i) {
                var l = 20 + i * (o + 12), n = e.key === t.state.difficultyKey;
                r.drawTile(a, {
                    x: l,
                    y: s,
                    w: o,
                    h: 60
                }, {
                    color: n ? r.THEME.primary : "#ffe1c2",
                    number: null
                }), r.drawText(a, e.name, l + o / 2, s + 38, {
                    size: 18,
                    weight: 700,
                    align: "center",
                    color: n ? "#fff" : "#9a5b1e"
                }), t.hit.add("diff:" + e.key, l, s, o, 60);
            }), r.drawText(a, "记忆时长 ≈ ".concat(this.computedSeconds(), "s"), 28, s + 84, {
                size: 13,
                color: r.THEME.inkSoft
            }), s + 60 + 36;
        }
    }, {
        key: "renderStepper",
        value: function(e) {
            var t = this.env, i = t.ctx, l = t.width;
            r.drawText(i, "初始位数", 28, e + 6, {
                size: 16,
                weight: 700,
                color: r.THEME.ink
            });
            var a = e + 30, n = 52;
            return r.drawPill(i, {
                x: 20,
                y: a,
                w: 64,
                h: n
            }, {
                label: "−",
                color: "#ffd9a8",
                ink: "#9a5b1e",
                fontSize: 30
            }), this.hit.add("minus", 20, a, 64, n), r.roundRect(i, 96, a, l - 192, n, 14), 
            i.fillStyle = "#fff", i.fill(), r.drawText(i, String(this.state.initialDigits), l / 2, a + 35, {
                size: 26,
                weight: 700,
                align: "center",
                color: "#3f5f6a"
            }), r.drawPill(i, {
                x: l - 84,
                y: a,
                w: 64,
                h: n
            }, {
                label: "+",
                color: "#ffd9a8",
                ink: "#9a5b1e",
                fontSize: 30
            }), this.hit.add("plus", l - 84, a, 64, n), a + n + 22;
        }
    }, {
        key: "renderButtons",
        value: function(e) {
            var t = this.env, i = t.ctx, l = t.width;
            r.drawPill(i, {
                x: 20,
                y: e,
                w: l - 40,
                h: 56
            }, {
                label: "开始挑战",
                color: r.THEME.primary,
                fontSize: 20
            }), this.hit.add("start", 20, e, l - 40, 56);
            var a = e + 68, n = (l - 48) / 2;
            r.drawPill(i, {
                x: 20,
                y: a,
                w: n,
                h: 48
            }, {
                label: "查看战绩",
                color: r.THEME.secondary,
                fontSize: 16
            }), this.hit.add("record", 20, a, n, 48), r.drawPill(i, {
                x: l / 2 + 4,
                y: a,
                w: n,
                h: 48
            }, {
                label: "玩法说明",
                color: r.THEME.info,
                ink: "#1f4e6b",
                fontSize: 16
            }), this.hit.add("info", l / 2 + 4, a, n, 48);
        }
    }, {
        key: "renderInfoOverlay",
        value: function() {
            var e = this.env, t = e.ctx, i = e.width, l = e.height;
            t.fillStyle = "rgba(0,0,0,0.4)", t.fillRect(0, 0, i, l);
            var a = 20, n = i - 40, s = l - 300;
            r.roundRect(t, a, 120, n, s, 20), t.fillStyle = "#fff", t.fill();
            var h = 164;
            r.drawText(t, "介绍", 42, h, {
                size: 17,
                weight: 700,
                color: r.THEME.primary
            }), h += 26, h = this.wrap("用短时记忆记住随机数字串，训练注意力与工作记忆容量。", 42, h, n - 44, 22), 
            h += 12, r.drawText(t, "玩法", 42, h, {
                size: 17,
                weight: 700,
                color: r.THEME.primary
            }), h += 26, this.wrap("随机展示 n 位数字，按时隐藏后输入；全对进下一轮，错 1 位即结算。", 42, h, n - 44, 22);
            var o = a + (n - 130) / 2, f = 120 + s - 58;
            r.drawPill(t, {
                x: o,
                y: f,
                w: 130,
                h: 44
            }, {
                label: "知道了",
                color: r.THEME.primary
            }), this.hit.add("closeInfo", o, f, 130, 44);
        }
    }, {
        key: "wrap",
        value: function(t, i, l, a, n) {
            var s = this.env.ctx;
            s.font = "400 14px sans-serif", s.fillStyle = r.THEME.inkSoft, s.textAlign = "left", 
            s.textBaseline = "alphabetic";
            var h, o = "", f = e(t);
            try {
                for (f.s(); !(h = f.n()).done; ) {
                    var c = h.value;
                    s.measureText(o + c).width > a ? (s.fillText(o, i, l), l += n, 
                    o = c) : o += c;
                }
            } catch (e) {
                e = e;
                f.e(e);
            } finally {
                f.f();
            }
            return o && (s.fillText(o, i, l), l += n), l;
        }
    } ]);
}();

module.exports = {
    NumberHome: a
};