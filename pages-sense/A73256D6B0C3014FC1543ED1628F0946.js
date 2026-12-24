var e = require("./9B300E62B0C3014FFD5666654FFC0946.js");

function t(t) {
    return e.stages.some(function(e) {
        return e.id === t;
    }) ? "/pages-sense/pages/maps/" + t + "/index" : "/pages-sense/pages/home/index";
}

module.exports = {
    stageUrl: t,
    gameUrl: function(t, n) {
        return e.getGame(t) ? "/pages-sense/game/" + t + "/index" + ((n = n || {}).resume ? "?resume=1" : "?level=" + Math.max(0, Math.min(2, Number(n.level) || 0))) : null;
    },
    returnToStage: function(n, r, a) {
        for (var s = e.getGame(n), u = t(s && s.stage), g = a.length - 2; g >= 0; g--) if (a[g].route === u.slice(1)) return void r.navigateBack({
            delta: a.length - 1 - g
        });
        r.redirectTo({
            url: u
        });
    }
};