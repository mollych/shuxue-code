var e = require("./C847D631B0C3014FAE21BE3686BF0946.js"), r = require("./87394E80B0C3014FE15F2687D5AF0946.js"), u = require("./FD944A27B0C3014F9BF2222064CF0946.js");

function i(e, r) {
    return e.replace(/\/+$/, "") + "/" + r.replace(/^\/+/, "");
}

module.exports = {
    audioUrl: function(u) {
        return r[u] ? i(e.audioBaseUrl, r[u]) : "";
    },
    imageAsset: function(r) {
        var a = u[r];
        return a ? Object.assign({}, a, {
            url: i(e.imageBaseUrl, a.path)
        }) : null;
    }
};