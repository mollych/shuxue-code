var e = require("./6ADC6067B0C3014F0CBA0860B4BC0946.js"), i = require("./9BFE7824B0C3014FFD98102380CC0946.js"), o = require("./7D5A94E5B0C3014F1B3CFCE2D5FC0946.js").sectionId;

function n(e, i, o) {
    throw Object.assign(new Error(i || e), {
        code: e,
        examId: o && o.examId,
        modeId: o && o.modeId
    });
}

module.exports = {
    buildRequest: function(s) {
        var r = "singlePrint" === s.scene, a = r ? 60 : i.maxItemCount;
        (!Array.isArray(s.items) || !s.items.length || s.items.length > (r ? 1 : i.maxItems)) && n("WORKSHEET_ITEMS_LIMIT", "所选题型数量超出范围");
        var t = e.getCatalog(), d = 0, m = s.items.map(function(e) {
            var i = e.count;
            (!Number.isInteger(i) || i < 1 || i > a) && n("WORKSHEET_ITEM_LIMIT", "每种题型最多" + a + "题", e), 
            d += i;
            var s = t.exams[e.examId];
            s || n("UNKNOWN_EXAM", "找不到该题型", e);
            var r = s.modes.find(function(i) {
                return e.modeId ? i.modeId === e.modeId : i.name === e.modeName || (i.aliases || []).includes(e.modeName);
            });
            return r || n("UNKNOWN_MODE", "找不到该出题形式", e), r.availability && !r.availability.available && n("UNSUPPORTED_MODE", r.availability.reason, e), 
            {
                sectionId: e.sectionId || o(),
                examId: s.id,
                ruleVersion: void 0 === e.ruleVersion ? s.ruleVersion : e.ruleVersion,
                modeId: r.modeId,
                modeVersion: void 0 === e.modeVersion ? r.modeVersion : e.modeVersion,
                count: i,
                options: e.options || {
                    blankPosition: "mode"
                }
            };
        });
        return d > i.maxTotalCount && n("WORKSHEET_TOTAL_LIMIT", "单次最多" + i.maxTotalCount + "题"), 
        void 0 !== s.seed && null !== s.seed && "" !== String(s.seed) || n("INVALID_SEED", "缺少试卷种子"), 
        {
            schemaVersion: 2,
            engineVersion: "local-v2",
            seed: String(s.seed),
            items: m
        };
    }
};