require("../@babel/runtime/helpers/Objectentries.js");

var e = require("../@babel/runtime/helpers/slicedToArray.js"), r = require("../@babel/runtime/helpers/typeof.js");

module.exports = {
    validateCatalog: function(a, o) {
        var t = [], n = function(e, r, a) {
            return t.push({
                code: e,
                path: r,
                message: a
            });
        };
        if (!a || !a.exams || !a.modes) return n("INVALID_DEFINITIONS", "definitions", "Expected exams and modes maps"), 
        t;
        if (!o || "object" !== r(o)) return n("INVALID_CONFIG", "config", "Expected a scene config"), 
        t;
        for (var d = {}, s = function() {
            var e = i[c];
            if (d[e] = new Set(), !Array.isArray(o[e])) return n("INVALID_ARRAY", e, "Expected an array"), 
            1;
            o[e].forEach(function(a, o) {
                var t = "".concat(e, "[").concat(o, "]");
                a && "object" === r(a) ? ("string" == typeof a.id && a.id ? d[e].has(a.id) && n("DUPLICATE_ID", t + ".id", "Duplicate ID " + a.id) : n("INVALID_ID", t + ".id", "Expected a nonempty stable string ID"), 
                d[e].add(a.id)) : n("INVALID_ITEM", t, "Expected an object");
            });
        }, c = 0, i = [ "categories", "entries", "groups" ]; c < i.length; c++) s();
        for (var I = function() {
            var r = e(A[m], 2), a = r[0], o = r[1], t = "definitions.modes[".concat(JSON.stringify(a), "].questMode");
            if (!o || !Array.isArray(o.questMode)) return n("INVALID_ARRAY", t, "Expected mode array"), 
            1;
            var d = new Set();
            o.questMode.forEach(function(e, r) {
                e && "string" == typeof e.modeId && e.modeId ? d.has(e.modeId) && n("DUPLICATE_ID", "".concat(t, "[").concat(r, "].modeId"), "Duplicate mode ID") : n("INVALID_ID", "".concat(t, "[").concat(r, "].modeId"), "Expected stable mode ID"), 
                e && d.add(e.modeId);
            });
        }, m = 0, A = Object.entries(a.modes); m < A.length; m++) I();
        var y = new Set();
        return (Array.isArray(o.entries) ? o.entries : []).forEach(function(o, t) {
            if (o && "object" === r(o)) {
                var d = "entries[".concat(t, "]"), s = a.exams[o.examId];
                if (s) {
                    y.has(o.examId) && n("DUPLICATE_EXAM", d + ".examId", "An exam can occur only once per scene"), 
                    y.add(o.examId);
                    var c = a.modes[s.showType];
                    if (c) {
                        var i = new Set((Array.isArray(c.questMode) ? c.questMode : []).filter(Boolean).map(function(e) {
                            return e.modeId;
                        }));
                        if (Array.isArray(o.modeIds)) {
                            var I = new Set();
                            o.modeIds.forEach(function(e, r) {
                                i.has(e) || n("UNKNOWN_MODE", "".concat(d, ".modeIds[").concat(r, "]"), "Unknown mode " + e), 
                                I.has(e) && n("DUPLICATE_ID", "".concat(d, ".modeIds[").concat(r, "]"), "Duplicate selected mode"), 
                                I.add(e);
                            }), o.modeIds.length && o.modeIds.includes(o.defaultModeId) || n("INVALID_DEFAULT", d + ".defaultModeId", "Default must be a selected mode");
                        } else n("INVALID_ARRAY", d + ".modeIds", "Expected mode IDs array");
                        for (var m = 0, A = Object.keys(o.modeOverrides || {}); m < A.length; m++) {
                            var f = A[m];
                            i.has(f) || n("UNKNOWN_MODE", d + ".modeOverrides." + f, "Unknown override mode");
                        }
                        if (o.capabilities) for (var u = 0, p = Object.entries(o.capabilities); u < p.length; u++) {
                            var N = e(p[u], 2), l = N[0];
                            "boolean" != typeof N[1] && n("INVALID_CAPABILITY", d + ".capabilities." + l, "Expected boolean");
                        }
                    } else n("UNKNOWN_SHOW_TYPE", d + ".examId", "Missing modes for " + s.showType);
                } else n("UNKNOWN_EXAM", d + ".examId", "Unknown exam " + o.examId);
            }
        }), (Array.isArray(o.groups) ? o.groups : []).forEach(function(e, a) {
            if (e && "object" === r(e)) {
                var o = "groups[".concat(a, "]");
                d.categories.has(e.categoryId) || n("UNKNOWN_CATEGORY", o + ".categoryId", "Unknown category"), 
                Array.isArray(e.entryIds) ? e.entryIds.forEach(function(e, r) {
                    d.entries.has(e) || n("UNKNOWN_ENTRY", "".concat(o, ".entryIds[").concat(r, "]"), "Unknown entry " + e);
                }) : n("INVALID_ARRAY", o + ".entryIds", "Expected entry IDs array");
            }
        }), void 0 !== o.showTypes && (Array.isArray(o.showTypes) ? o.showTypes.forEach(function(e, r) {
            a.modes[e] || n("UNKNOWN_SHOW_TYPE", "showTypes[".concat(r, "]"), "Unknown show type");
        }) : n("INVALID_ARRAY", "showTypes", "Expected show types array")), t;
    }
};