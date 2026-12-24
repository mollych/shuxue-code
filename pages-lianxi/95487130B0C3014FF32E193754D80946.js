var e = require("./C147ECD3B0C3014FA72184D4628C0946.js").validateCatalog, t = function(e) {
    return JSON.parse(JSON.stringify(e));
};

module.exports = {
    assembleCatalog: function(r, o) {
        var a = e(r, o);
        if (a.length) {
            var s = new Error(a.map(function(e) {
                return e.code + " " + e.path;
            }).join("\n"));
            throw s.errors = a, s;
        }
        var i = t(o), n = {}, d = {}, c = {};
        return i.entries.forEach(function(e) {
            c[e.id] = e;
            var o = t(r.exams[e.examId]);
            o.entryId = e.id, o.modeIds = e.modeIds.slice(), o.defaultModeId = e.defaultModeId, 
            o.capabilities = e.capabilities || {};
            var a = r.modes[o.showType];
            o.modes = e.modeIds.map(function(r) {
                return Object.assign({}, t(a.questMode.find(function(e) {
                    return e.modeId === r;
                })), e.modeOverrides && e.modeOverrides[r], {
                    capabilities: t(o.capabilities)
                });
            }), n[o.id] = o, d[o.showType] || (d[o.showType] = Object.assign({}, t(a), {
                questMode: []
            }));
            var s = d[o.showType].questMode;
            o.modes.forEach(function(e) {
                s.some(function(t) {
                    return t.modeId === e.modeId;
                }) || s.push(t(e));
            });
        }), (i.showTypes || []).forEach(function(e) {
            d[e] || (d[e] = t(r.modes[e]));
        }), {
            categories: i.categories.map(function(e) {
                return Object.assign({}, e, {
                    key: e.key || e.id
                });
            }),
            grades: i.groups.map(function(e) {
                return Object.assign({}, e, {
                    catKey: e.categoryId,
                    key: e.key || e.id,
                    ids: e.entryIds.map(function(e) {
                        return c[e].examId;
                    }),
                    extra: e.extra || {}
                });
            }),
            exams: n,
            showOptions: d
        };
    }
};