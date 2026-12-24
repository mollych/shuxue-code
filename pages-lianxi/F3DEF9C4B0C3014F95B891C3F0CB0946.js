var e = require("./80D6DDB6B0C3014FE6B0B5B1B0DB0946.js").replayLegacy;

module.exports = {
    replay: function(r) {
        return r && "local-v2" === r.engineVersion ? require("./39C35C26B0C3014F5FA534217C290946.js").generateSync(r.request || r) : e(r || {});
    }
};