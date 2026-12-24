require("../@babel/runtime/helpers/Arrayincludes.js");

var e = require("./9B300E62B0C3014FFD5666654FFC0946.js"), r = require("./F5F93972B0C3014F939F5175E3CD0946.js").Random, t = require("./F5F93972B0C3014F939F5175E3CD0946.js").options, n = require("./84C863F4B0C3014FE2AE0BF30B6D0946.js"), i = require("./DFC8DCD5B0C3014FB9AEB4D2185D0946.js"), o = require("./8FE00650B0C3014FE9866E57854D0946.js"), a = require("./B459FE21B0C3014FD23F9626CA0D0946.js"), u = require("./D8D8B120B0C3014FBEBED927926D0946.js");

module.exports = {
    makeQuestion: function(l, s, c, m) {
        var g = e.getGame(l);
        if (!g) throw new Error("Unknown game id: " + l);
        s = Math.max(0, Math.min(2, Math.floor(Number(s) || 0)));
        var d = new r(c), p = {
            id: l,
            level: s,
            seed: Number(c) >>> 0,
            stage: g.stage,
            template: g.template,
            title: g.title,
            icon: g.icon,
            choices: [],
            solution: [],
            hints: [ "观察画面，点一下或拖动试试。", "可以撤销，再慢慢数一遍。" ],
            range: g.range
        }, f = {
            r: d,
            range: function(e, r) {
                return d.int(e, r);
            },
            choose: function(e, r, n) {
                p.answer = e, p.choices = t(d, e, r, n, "small" === g.stage ? 3 : 4);
            },
            tap: function(e) {
                return {
                    type: "tap",
                    value: e
                };
            },
            pick: function(e) {
                return {
                    type: "pick",
                    value: e
                };
            },
            control: function(e) {
                return {
                    type: "control",
                    name: e
                };
            },
            repeat: function(e, r) {
                return Array.from({
                    length: e
                }, function() {
                    return Object.assign({}, r);
                });
            }
        };
        if (p.generatorVersion = [ 1, 2, 3, 4 ].includes(m) ? m : [ "middle", "large", "bridge" ].includes(g.stage) ? 4 : 3, 
        {
            small: n,
            middle: i,
            large: o,
            bridge: a,
            multiply: u
        }[g.stage](p, f), !p.instruction || !p.kind || !p.solution.length) throw new Error("Incomplete question " + l);
        return p;
    }
};