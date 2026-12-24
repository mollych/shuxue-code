var e = require("./E5D58C77B0C3014F83B3E4709F2A0946.js"), r = require("./95487130B0C3014FF32E193754D80946.js").assembleCatalog, t = {
    categories: require("./F59AFE22B0C3014F93FC9625CEA70946.js"),
    groups: require("./12BC7112B0C3014F74DA1915DEC70946.js"),
    entries: require("./D9F9D7B6B0C3014FBF9FBFB1B1C70946.js")
};

require("./E2201B55B0C3014F84467352AB190946.js")(t), module.exports = {
    config: t,
    getConfig: function() {
        return JSON.parse(JSON.stringify(t));
    },
    getCatalog: function() {
        return r(e, t);
    },
    getHomeMenu: require("./190BD985B0C3014F7F6DB18220080946.js").getHomeMenu
};