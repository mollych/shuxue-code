var e = require("./CC96D423B0C3014FAAF0BC24A4EB0946.js"), r = {
    getExam: function(r) {
        return e.exams[String(r)] || null;
    },
    getMode: function(r, t) {
        return ((e.showOptions[r.showType] || {}).questMode || []).find(function(e) {
            return e.name === t;
        }) || null;
    }
}, t = require("./5432FBD2B0C3014F325493D5B53C0946.js"), n = require("./B596DBB4B0C3014FD3F0B3B39A2C0946.js"), a = require("./556E8125B0C3014F3308E922501C0946.js"), o = require("./3026EA32B0C3014F564082355D4C0946.js"), m = require("./B63A97D7B0C3014FD05CFFD0E91C0946.js"), s = require("./B8EDFB03B0C3014FDE8B9304195C0946.js"), i = require("./FD0814D7B0C3014F9B6E7CD02CDB0946.js");

function u(e, r, t, n) {
    this.name = "LocalGenerateError", this.code = e, this.examId = r || "", this.modeName = t || "", 
    this.cause = n || null, this.message = e + (this.examId ? ":" + this.examId : "") + (this.modeName ? ":" + this.modeName : ""), 
    Error.captureStackTrace && Error.captureStackTrace(this, u);
}

function c(e, r, t) {
    throw new u(e, r && r.examId, r && r.modeName, t);
}

function d(e, r) {
    return n.generateNumberSpecial(e, r) || a.generateFraction(e, r) || o.generateUnitsClock(e, r) || m.generateGeometry(e, r) || s.generateWord(e, r) || i.generateCommon(e, r);
}

function h(e) {
    if (!e || null == e.answer) return !1;
    var r = String(e.answer).split("|");
    return r.length > 0 && r.every(function(e) {
        return "" !== e;
    });
}

u.prototype = Object.create(Error.prototype), u.prototype.constructor = u, module.exports = {
    LocalGenerateError: u,
    generateWorksheet: function(e) {
        var n = function(e) {
            var t = e && e.items;
            return Array.isArray(t) && t.length || c("LOCAL_EMPTY_ITEMS"), t.map(function(e) {
                var t = e || {}, n = r.getExam(t.examId);
                n || c("LOCAL_UNKNOWN_EXAM", t);
                var a = r.getMode(n, t.modeName);
                a || c("LOCAL_UNKNOWN_MODE", t);
                var o = Number(t.count);
                return (!Number.isInteger(o) || o < 1 || o > 50) && c("LOCAL_INVALID_COUNT", t), 
                {
                    item: t,
                    exam: n,
                    mode: a,
                    count: o
                };
            });
        }(e || {}), a = e && null != e.seed && "" !== String(e.seed) ? String(e.seed) : String(Date.now()), o = [], m = [];
        return n.forEach(function(e, r) {
            var n, s = {
                showType: String(e.exam.showType),
                examName: e.exam.name,
                modeName: e.mode.name,
                rules: e.exam.rules,
                mode: e.mode,
                cols: Number(e.exam.colNum) || 2,
                count: e.count,
                examId: e.exam.id
            }, i = a + "|" + r + "|" + e.exam.id + "|" + e.mode.name;
            try {
                n = d(s, t.createRandom(i));
            } catch (r) {
                r = r;
                c("LOCAL_GENERATE_FAILED", e.item, r);
            }
            n ? (Array.isArray(n.questions) && n.questions.length === e.count && n.questions.every(h) || c("LOCAL_INVALID_OUTPUT", e.item), 
            n.examName = e.exam.name, n.modeName = e.mode.name, o.push(n)) : m.push(e.exam.name);
        }), m.length ? {
            sections: [],
            unsupported: m,
            seed: a
        } : {
            sections: o,
            unsupported: [],
            seed: a
        };
    },
    dispatch: d
};