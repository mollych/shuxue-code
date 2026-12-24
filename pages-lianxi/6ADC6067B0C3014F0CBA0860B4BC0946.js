require("../@babel/runtime/helpers/Objectvalues.js");

var e = require("./E5D58C77B0C3014F83B3E4709F2A0946.js"), r = require("./95487130B0C3014FF32E193754D80946.js").assembleCatalog, i = {
    categories: require("./83E7A466B0C3014FE581CC61DB8C0946.js"),
    groups: require("./1EBAA736B0C3014F78DCCF318CAC0946.js"),
    entries: require("./C7F20393B0C3014FA1946B944D9C0946.js"),
    showTypes: [ "1", "2", "3", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "1.1", "1.11", "1.2", "1.21", "1.3", "1.4", "1.5", "1.51", "1.52", "1.6", "1.7", "1.8", "10.1", "10.2", "10.3", "10.4", "10.5", "12.1", "12.2", "15.1", "15.2", "15.3", "16.1", "16.2", "16.3", "22.1", "5.1", "5.11", "5.2", "5.21", "5.3", "5.4", "6.1", "6.2", "6.3", "6.4", "6.5", "6.6", "7.1", "8.1", "8.2", "8.3", "8.4", "8.5", "8.6", "8.7", "9.1" ]
};

require("./E2201B55B0C3014F84467352AB190946.js")(i), module.exports = {
    config: i,
    getConfig: function() {
        return JSON.parse(JSON.stringify(i));
    },
    getCatalog: function() {
        var a = r(e, i), s = require("./F33A1565B0C3014F955C7D62446A0946.js").getModeAvailability;
        return Object.values(a.exams).forEach(function(e) {
            return e.modes.forEach(function(r) {
                r.availability = s(e.id, r.modeId, "worksheet"), r.capabilities.localWorksheet = !!e.capabilities.localWorksheet && r.availability.available;
            });
        }), a;
    }
};