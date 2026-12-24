var e = require("../@babel/runtime/helpers/createForOfIteratorHelper.js"), t = require("../@babel/runtime/helpers/typeof.js");

function n(e) {
    return JSON.parse(JSON.stringify(e));
}

function r(e, t, n) {
    return Number.isInteger(e) && e >= t && e <= n;
}

function s(e) {
    return e.reduce(function(e, t) {
        return e + t;
    }, 0);
}

function i(e) {
    var t = {
        done: !1,
        feedback: "",
        tone: "neutral",
        mistakes: 0,
        hints: 0,
        actions: 0,
        elapsed: 0,
        lastPulse: -1,
        phase: "act",
        selected: [],
        locations: [],
        slots: [],
        fingers: Array(e.fingerCapacity || 10).fill(!1),
        count: e.initial || 0,
        split: null,
        transformed: !1,
        covered: !1,
        merged: !1,
        estimate: null,
        verified: !1,
        prediction: null,
        tens: e.initialTens || 0,
        ones: e.initialOnes || 0,
        removed: 0,
        combo: [ 0, 0 ],
        progress: 0,
        filled: [],
        pairs: [],
        picked: null,
        transpose: !1
    };
    if (("flash" === e.kind && e.duration > 0 || "echo" === e.kind || "soundCollect" === e.kind) && (t.phase = "preview"), 
    [ "seats", "distribute", "three", "chart", "exchange" ].indexOf(e.kind) >= 0 && (t.locations = Array(e.items ? e.items.length : e.n).fill(-1)), 
    "remove" === e.kind && (t.locations = Array(e.n).fill(0)), "make10" === e.kind && (t.locations = Array.from({
        length: e.n
    }, function(t, n) {
        return n < e.a ? 0 : 1;
    })), e.values && (t.slots = e.values.map(function(t, n) {
        return "gap" === e.kind && e.missing.indexOf(n) < 0 ? t : null;
    })), "fingers" === e.kind && e.lockFive) for (var n = 0; n < 5; n++) t.fingers[n] = !0;
    return [ "groups", "array", "mulStory" ].indexOf(e.kind) >= 0 && (t.filled = Array(e.groups).fill(!1)), 
    "mulMatch" === e.kind && (t.pairs = Array(e.pairs.length).fill(null)), t;
}

function a(e) {
    this.q = n(e), this.state = i(e), this.history = [];
}

a.prototype._bad = function(e) {
    return this.state.feedback = e || "再看一看，也可以点提示。", this.state.tone = "gentle", 
    this.state.mistakes++, {
        changed: !0,
        cue: "hint",
        wrong: !0
    };
}, a.prototype._win = function() {
    return this.state.done = !0, this.state.feedback = this.q.fact ? "发现了：" + this.q.fact.phrase : "完成啦！这一次的新发现真棒。", 
    this.state.tone = "success", {
        changed: !0,
        cue: "success",
        complete: !0,
        speak: "number" == typeof this.q.answer ? this.q.answer : null
    };
}, a.prototype.countAt = function(e) {
    return this.state.locations.filter(function(t) {
        return t === e;
    }).length;
}, a.prototype.ready = function() {
    var e = this.state, t = this.q;
    switch (t.kind) {
      case "count":
      case "filter":
        return e.selected.length === t.n;

      case "flash":
      case "echo":
      case "soundCollect":
        return "preview" !== e.phase;

      case "seats":
        return e.locations.filter(function(e) {
            return e >= 0;
        }).length === Math.min(t.n, t.seats);

      case "cover":
        return e.covered;

      case "morph":
        return e.transformed;

      case "frame":
        return e.count === t.target;

      case "merge":
        return e.merged;

      case "remove":
        return this.countAt(1) === t.take;

      case "estimate":
        return e.verified;

      case "chart":
        return e.locations.every(function(e, n) {
            return e === t.items[n];
        });

      case "make10":
        return this.countAt(0) === (t.tenTarget || 10);

      case "break10":
        return e.removed === t.take;

      case "groups":
      case "array":
      case "mulStory":
        return e.filled.every(Boolean);

      default:
        return !0;
    }
}, a.prototype.dispatch = function(e) {
    var t = this.q, r = this.state, s = e || {};
    if ("control" === s.type && "reset" === s.name) {
        var a = r.hints, o = r.mistakes;
        return this.state = i(t), this.state.hints = a, this.state.mistakes = o, 
        this.history = [], {
            changed: !0,
            cue: "tap"
        };
    }
    if ("control" === s.type && "undo" === s.name) {
        if (!this.history.length) return {
            changed: !1
        };
        var c = r.mistakes, l = r.hints;
        return this.state = this.history.pop(), this.state.mistakes = c, this.state.hints = l, 
        this.state.feedback = "已撤销上一步", this.state.done = !1, {
            changed: !0,
            cue: "tap"
        };
    }
    if ("control" === s.type && "hint" === s.name) return r.feedback = t.hints[Math.min(r.hints, t.hints.length - 1)], 
    r.hints++, r.tone = "neutral", {
        changed: !0,
        cue: "hint"
    };
    if ("control" === s.type && "replay" === s.name) return [ "flash", "echo", "soundCollect" ].indexOf(t.kind) >= 0 ? (r.elapsed = 0, 
    r.lastPulse = -1, r.phase = t.duration > 0 ? "preview" : "act", r.feedback = "再看一次，不用着急。", 
    {
        changed: !0,
        cue: "tap"
    }) : "cover" === t.kind ? (r.covered = !1, r.feedback = "再数一遍，准备好再盖上。", {
        changed: !0
    }) : "morph" === t.kind ? (r.transformed = !1, {
        changed: !0
    }) : {
        changed: !1
    };
    if (r.done) return {
        changed: !1
    };
    var u = n(r), d = this._reduce(s);
    return d && d.changed && !d.wrong && "finishPreview" !== s.name && (this.history.length >= 80 && this.history.shift(), 
    this.history.push(u), r.actions++), d || {
        changed: !1
    };
}, a.prototype._reduce = function(e) {
    var t = this, n = this.q, i = this.state, a = e.value, o = function(e) {
        return Object.assign({
            changed: !0,
            cue: "tap"
        }, e || {});
    };
    if ("control" === e.type && "finishPreview" === e.name) return [ "flash", "echo", "soundCollect" ].indexOf(n.kind) < 0 ? {
        changed: !1
    } : (i.phase = "act", i.elapsed = n.duration || 0, o());
    if ("pick" === e.type) return "complement" === n.kind ? n.choices.some(function(e) {
        return e.value === a;
    }) ? (i.prediction = a, i.feedback = "你选了 " + a + "，现在动手补满来验证吧。", o()) : {
        changed: !1
    } : n.choices.some(function(e) {
        return e.value === a;
    }) ? this.ready() ? a === n.answer ? this._win() : this._bad("estimate" === n.kind ? "验证时请按每组五个重新数一遍。" : "再观察一下，也可以用提示帮助你。") : this._bad("先完成画面中的操作，再选择数量。") : {
        changed: !1
    };
    if ("tap" === e.type) switch (n.kind) {
      case "count":
      case "filter":
        return r(a, 0, (n.items ? n.items.length : n.n) - 1) ? "filter" === n.kind && "apple" !== n.items[a] ? this._bad("这一轮只找苹果。") : i.selected.indexOf(a) >= 0 ? {
            changed: !1
        } : (i.selected.push(a), o({
            speak: i.selected.length
        })) : {
            changed: !1
        };

      case "ordinal":
        return r(a, 1, n.n) ? a === n.answer ? this._win() : this._bad("从车头后面的第一节开始，再数数看。") : {
            changed: !1
        };

      case "sequence":
      case "skip":
      case "mulSkip":
        return Number.isInteger(a) ? a !== n.values[i.progress] ? this._bad("接下来要找 " + n.values[i.progress] + "，试试看。") : (i.progress++, 
        i.progress === n.values.length ? this._win() : o({
            speak: a
        })) : {
            changed: !1
        };

      case "line":
        return r(a, 0, n.max) ? a === n.answer ? this._win() : this._bad("起点不算一步，从起点沿箭头数格子。") : {
            changed: !1
        };

      case "echo":
        return "preview" === i.phase || i.count >= 10 ? {
            changed: !1
        } : (i.count++, o({
            speak: null
        }));

      case "fingers":
        return !r(a, 0, n.fingerCapacity ? n.fingerCapacity - 1 : 0 === n.level ? 4 : 9) || n.lockFive && a < 5 ? {
            changed: !1
        } : (i.fingers[a] = !i.fingers[a], o());

      case "remove":
        return r(a, 0, n.n - 1) ? (i.locations[a] = 1 === i.locations[a] ? 0 : 1, 
        o()) : {
            changed: !1
        };

      case "exchange":
        return !r(a, 0, n.n - 1) || i.locations[a] >= 0 ? {
            changed: !1
        } : (i.selected.indexOf(a) >= 0 ? i.selected.splice(i.selected.indexOf(a), 1) : i.selected.push(a), 
        o());

      case "groups":
      case "array":
      case "mulStory":
        return r(a, 0, n.groups - 1) ? n.study ? (i.picked = a, o()) : (i.filled[a] = !i.filled[a], 
        o({
            speak: i.filled.filter(Boolean).length * n.each
        })) : {
            changed: !1
        };
    }
    if ("move" === e.type) {
        var c = e.index, l = e.to;
        if (!r(c, 0, i.locations.length - 1) || !Number.isInteger(l)) return {
            changed: !1
        };
        if (i.locations[c] === l) return {
            changed: !1
        };
        switch (n.kind) {
          case "seats":
            return -1 === l || r(l, 0, n.seats - 1) ? l >= 0 && i.locations.indexOf(l) >= 0 ? this._bad("这个座位已经有人了，换一个空座吧。") : (i.locations[c] = l, 
            o()) : {
                changed: !1
            };

          case "distribute":
          case "three":
            return r(l, -1, "three" === n.kind ? 2 : 1) ? (i.locations[c] = l, o()) : {
                changed: !1
            };

          case "chart":
            return r(l, -1, n.categories - 1) ? l >= 0 && l !== n.items[c] ? this._bad("看看果子的种类，再放到相同图案的列。") : (i.locations[c] = l, 
            o()) : {
                changed: !1
            };

          case "make10":
            return !r(l, 0, 1) || c < n.a ? {
                changed: !1
            } : 0 === l && this.countAt(0) >= (n.tenTarget || 10) ? this._bad("左边已经是一整组十，剩下的留在右边。") : (i.locations[c] = l, 
            o());

          case "remove":
            return r(l, 0, 1) ? (i.locations[c] = l, o()) : {
                changed: !1
            };
        }
    }
    if ("place" === e.type && ("order" === n.kind || "gap" === n.kind)) {
        var u = e.slot;
        if (!r(u, 0, n.values.length - 1) || !Number.isInteger(a)) return {
            changed: !1
        };
        if ("gap" === n.kind && n.missing.indexOf(u) < 0) return {
            changed: !1
        };
        if (n.cards.indexOf(a) < 0) return {
            changed: !1
        };
        var d = i.slots.indexOf(a);
        return d === u ? {
            changed: !1
        } : (d >= 0 && (i.slots[d] = i.slots[u]), i.slots[u] = a, o());
    }
    if ("cut" === e.type && "split" === n.kind) return r(a, n.allowZero ? 0 : 1, n.allowZero ? n.n : n.n - 1) ? (i.split = a, 
    o()) : {
        changed: !1
    };
    if ("estimate" === e.type && "estimate" === n.kind) return r(a, 0, n.limit || 20) ? (i.estimate = a, 
    i.verified = !1, i.feedback = "这是你的估计。点“验证”，把豆豆分组看看。", o()) : {
        changed: !1
    };
    if ("addKind" === e.type && "equal" === n.kind) return !r(a, 0, 1) || s(i.combo) >= (n.limit || 12) ? {
        changed: !1
    } : (i.combo[a]++, o());
    if ("takeKind" === e.type && "equal" === n.kind) return r(a, 0, 1) && 0 !== i.combo[a] ? (i.combo[a]--, 
    o()) : {
        changed: !1
    };
    if ("pair" === e.type && "mulMatch" === n.kind) return !r(e.index, 0, n.pairs.length - 1) || n.products.indexOf(a) < 0 ? {
        changed: !1
    } : n.pairs[e.index].product !== a ? this._bad("可以想对应口诀，或者把相同的组加起来。") : null !== i.pairs[e.index] ? {
        changed: !1
    } : (i.pairs[e.index] = a, i.pairs.every(function(e) {
        return null !== e;
    }) ? this._win() : o());
    if ("control" === e.type) switch (e.name) {
      case "add":
        return [ "feed", "frame", "change", "soundCollect", "complement", "story" ].indexOf(n.kind) < 0 || "soundCollect" === n.kind && "preview" === i.phase ? {
            changed: !1
        } : "complement" === n.kind && null === i.prediction ? this._bad("先选你认为需要补的数量，再动手试。") : i.count >= ("feed" === n.kind ? n.pool : "frame" === n.kind || "complement" === n.kind ? n.capacity : n.limit || ("soundCollect" === n.kind ? 12 : 20)) ? {
            changed: !1
        } : (i.count++, o({
            speak: i.count
        }));

      case "take":
        return [ "feed", "frame", "change", "soundCollect", "complement", "story", "echo" ].indexOf(n.kind) < 0 || i.count <= 0 || ("frame" === n.kind || "complement" === n.kind) && i.count <= n.initial ? {
            changed: !1
        } : (i.count--, o({
            speak: i.count
        }));

      case "cover":
        return "cover" !== n.kind ? {
            changed: !1
        } : (i.covered = !i.covered, o());

      case "transform":
        return "morph" !== n.kind ? {
            changed: !1
        } : (i.transformed = !i.transformed, o());

      case "merge":
        return "merge" !== n.kind || i.merged ? {
            changed: !1
        } : (i.merged = !0, o());

      case "verify":
        return "estimate" !== n.kind || null === i.estimate ? this._bad("先选一个估计值，再来验证。") : (i.verified = !0, 
        i.feedback = "按每组五个数一数，你的估计与实际差 " + Math.abs(i.estimate - n.n) + " 个。", 
        o());

      case "transpose":
        return "array" !== n.kind ? {
            changed: !1
        } : (i.transpose = !i.transpose, o());

      case "addTen":
        return "tens" !== n.kind || 10 * i.tens + i.ones + 10 > (n.limit || 20) ? {
            changed: !1
        } : (i.tens++, o());

      case "takeTen":
        return "tens" !== n.kind || 0 === i.tens ? {
            changed: !1
        } : (i.tens--, o());

      case "addOne":
        return "tens" !== n.kind || 10 * i.tens + i.ones >= (n.limit || 20) ? {
            changed: !1
        } : (i.ones++, o());

      case "takeOne":
        return "tens" !== n.kind || 0 === i.ones ? {
            changed: !1
        } : (i.ones--, o());

      case "unpack":
        return "tens" === n.kind || "break10" === n.kind ? 0 === i.tens ? {
            changed: !1
        } : (i.tens--, i.ones += 10, o()) : "exchange" === n.kind ? 0 === i.tens ? {
            changed: !1
        } : (i.tens--, i.locations = i.locations.map(function(e) {
            return e === i.tens ? -1 : e;
        }), i.selected = [], o()) : {
            changed: !1
        };

      case "removeOne":
        return "break10" !== n.kind ? {
            changed: !1
        } : 0 === i.ones ? this._bad("散棒不够了，先拆开一捆十。") : i.removed >= n.take ? this._bad("已经送够啦，数数仓库剩下多少。") : (i.ones--, 
        i.removed++, o());

      case "pack":
        return "exchange" !== n.kind ? {
            changed: !1
        } : 10 !== i.selected.length ? this._bad("打包需要刚好 10 颗，现在选了 " + i.selected.length + " 颗。") : (i.selected.forEach(function(e) {
            i.locations[e] = i.tens;
        }), i.tens++, i.selected = [], o());

      case "confirm":
        switch (n.kind) {
          case "feed":
          case "change":
          case "story":
            return i.count === n.target ? this._win() : this._bad("数一数现在有多少，再和目标比一比。");

          case "echo":
          case "soundCollect":
            return "preview" === i.phase ? {
                changed: !1
            } : i.count === n.n ? this._win() : this._bad("次数还不一样。可以重看示范，或撤销多出来的。");

          case "order":
          case "gap":
            return i.slots.every(function(e, t) {
                return e === n.values[t];
            }) ? this._win() : this._bad("从左到右，每次多 1，再检查空位。");

          case "distribute":
            return i.locations.some(function(e) {
                return e < 0;
            }) ? this._bad("源盘还有蛋糕，请把所有蛋糕分完。") : this.countAt(0) > 0 && this.countAt(1) > 0 && (null === n.fixedLeft || this.countAt(0) === n.fixedLeft) ? this._win() : this._bad("每人都要有，再看看左盘的数量要求。");

          case "fingers":
            return i.fingers.filter(Boolean).length === n.target ? this._win() : this._bad("一根手指算一个，把亮起的手指合起来数。");

          case "split":
            return null === i.split || null !== n.targetLeft && i.split !== n.targetLeft ? this._bad("选一个切口，让左段的格数符合要求。") : this._win();

          case "equal":
            return s(i.combo) !== n.target || n.requireBoth && !i.combo.every(function(e) {
                return e > 0;
            }) || n.requireDifferent && i.combo[0] === n.a ? this._bad(n.requireDifferent ? "总数相同，两种都要有，而且分法不能与左边一样。" : "两边总个数要一样，不是看水果种类。") : this._win();

          case "three":
            return !i.locations.every(function(e) {
                return e >= 0;
            }) || ![ 0, 1, 2 ].every(function(e) {
                return t.countAt(e) > 0;
            }) || null !== n.fixed && this.countAt(0) !== n.fixed || n.equalFirst && this.countAt(0) !== this.countAt(1) ? this._bad("宝石要分完，每篮都有，再检查指定条件。") : this._win();

          case "tens":
            return 10 * i.tens + i.ones === n.target ? this._win() : this._bad("每捆算十，每根散棒算一，合起来检查。");

          case "complement":
            return i.count === n.target && i.prediction === n.target - n.initial ? this._win() : this._bad("先补满十格，再核对你选的补数。可以重新选择。");

          case "exchange":
            return i.tens === Math.floor(n.n / 10) && 0 === i.selected.length ? this._win() : this._bad("把十颗一组都打包好，最后剩下的散珠少于十颗。");
        }
        return {
            changed: !1
        };
    }
    return {
        changed: !1
    };
}, a.prototype.tick = function(e) {
    var t = this.state, n = this.q;
    if (t.done || "preview" !== t.phase) return {
        changed: !1
    };
    if (t.elapsed += Math.max(0, Math.min(120, e || 0)), n.interval) {
        var r = Math.floor(t.elapsed / n.interval);
        if (r < n.n && r !== t.lastPulse) return t.lastPulse = r, {
            changed: !0,
            cue: "pulse",
            pulse: r
        };
    }
    return t.elapsed >= n.duration ? (t.phase = "act", {
        changed: !0,
        cue: null
    }) : {
        changed: !1
    };
}, a.prototype.invariants = function() {
    var e = this.q, t = this.state, n = [];
    if ((!Number.isInteger(t.count) || t.count < 0 || t.count > (e.limit || 20)) && n.push("count"), 
    t.locations.length && t.locations.length !== (e.items ? e.items.length : e.n) && n.push("locations"), 
    "seats" === e.kind) {
        var r = t.locations.filter(function(e) {
            return e >= 0;
        });
        (new Set(r).size !== r.length || r.some(function(t) {
            return t >= e.seats;
        })) && n.push("one seat one animal");
    }
    return "make10" === e.kind && (this.countAt(0) + this.countAt(1) !== e.n || this.countAt(0) > (e.tenTarget || 10)) && n.push("make-ten conservation"), 
    "break10" === e.kind && (10 * t.tens + t.ones + t.removed !== e.n || t.ones < 0 || t.tens < 0) && n.push("break-ten conservation"), 
    "exchange" !== e.kind || 10 * t.tens + t.locations.filter(function(e) {
        return e < 0;
    }).length === e.n && !t.selected.some(function(e) {
        return t.locations[e] >= 0;
    }) || n.push("exchange conservation"), t.slots.some(function(e) {
        return null !== e && !Number.isInteger(e);
    }) && n.push("slots"), n;
}, a.prototype.snapshot = function() {
    return {
        version: 1,
        q: n(this.q),
        s: n(this.state),
        history: n(this.history)
    };
}, a.restore = function(r) {
    if (!r || 1 !== r.version || !r.q || !r.s) throw new Error("Invalid saved question");
    var s = (0, require("./4871B914B0C3014F2E17D11378BD0946.js").makeQuestion)(r.q.id, r.q.level, r.q.seed, r.q.generatorVersion || 1), o = new a(s), c = i(s), l = Object.keys(c);
    function u(r) {
        if (!r || "object" !== t(r)) throw new Error("Invalid saved state");
        var i, a = e(l);
        try {
            for (a.s(); !(i = a.n()).done; ) {
                var u = i.value, d = r[u], h = c[u];
                if (null === h) {
                    if (null !== d && (!Number.isInteger(d) || d < 0 || d > 100)) throw new Error("Invalid nullable field: " + u);
                } else if (Array.isArray(h)) {
                    if (!Array.isArray(d) || d.length > 100) throw new Error("Invalid array: " + u);
                } else if (t(d) !== t(h) || "number" == typeof d && !Number.isFinite(d)) throw new Error("Invalid saved field: " + u);
            }
        } catch (e) {
            e = e;
            a.e(e);
        } finally {
            a.f();
        }
        for (var f = 0, g = [ "locations", "slots", "fingers", "filled", "pairs", "combo" ]; f < g.length; f++) {
            var p = g[f];
            if (r[p].length !== c[p].length) throw new Error("Invalid saved array length: " + p);
        }
        if (r.fingers.some(function(e) {
            return "boolean" != typeof e;
        }) || r.filled.some(function(e) {
            return "boolean" != typeof e;
        })) throw new Error("Invalid boolean arrays");
        if (r.locations.some(function(e) {
            return !Number.isInteger(e) || e < -1 || e > 20;
        })) throw new Error("Invalid location");
        if (r.selected.some(function(e) {
            return !Number.isInteger(e) || e < 0 || e >= Math.max(s.n || 0, s.items ? s.items.length : 0);
        }) || new Set(r.selected).size !== r.selected.length) throw new Error("Invalid selection");
        if (r.progress < 0 || r.progress > (s.values ? s.values.length : 0) || r.count < 0 || r.count > (s.limit || 20)) throw new Error("Invalid progress");
        if (o.state = n(r), o.invariants().length) throw new Error("Corrupt saved state");
        return n(r);
    }
    var d, h = u(r.s), f = [], g = e(Array.isArray(r.history) ? r.history.slice(-80) : []);
    try {
        for (g.s(); !(d = g.n()).done; ) {
            var p = d.value;
            try {
                f.push(u(p));
            } catch (e) {}
        }
    } catch (e) {
        e = e;
        g.e(e);
    } finally {
        g.f();
    }
    return o.state = h, o.history = f, o;
}, module.exports = {
    Engine: a
};