var e = require("./44A5DDB7B0C3014F22C3B5B02A6C0946.js"), r = require("../7CCAB146B0C3014F1AACD9410FA11946.js");

module.exports = {
    replayLegacy: function(s) {
        if ("local-v1" === s.engineVersion) return e.generateWorksheet(s.request || s);
        if ("legacy-v1" === s.engineVersion && Array.isArray(s.args)) return r.generateKousuan.apply(null, s.args);
        throw Object.assign(new Error("REPLAY_VERSION_UNAVAILABLE"), {
            code: "REPLAY_VERSION_UNAVAILABLE"
        });
    }
};