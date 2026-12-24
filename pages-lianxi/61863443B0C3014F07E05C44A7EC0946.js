var e = require("../@babel/runtime/helpers/regeneratorRuntime.js"), r = require("../@babel/runtime/helpers/asyncToGenerator.js"), t = require("./B8480627B0C3014FDE2E6E204ADC0946.js").buildRequest, n = require("./39C35C26B0C3014F5FA534217C290946.js"), s = require("./7B0C0F64B0C3014F1D6A6763577C0946.js").createStorage, a = require("./7D5A94E5B0C3014F1B3CFCE2D5FC0946.js").sectionId;

function u() {
    return (u = r(e().mark(function r(s, a) {
        var u, i;
        return e().wrap(function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return u = t(s), e.next = 1, n.generate(u, a);

              case 1:
                return i = e.sent, e.abrupt("return", {
                    schemaVersion: 2,
                    request: u,
                    sections: i.sections
                });

              case 2:
              case "end":
                return e.stop();
            }
        }, r);
    }))).apply(this, arguments);
}

module.exports = {
    generateDraft: function(e, r) {
        return u.apply(this, arguments);
    },
    buildRequest: t,
    createStorage: s,
    sectionId: a,
    createSeed: function() {
        return Date.now().toString(36) + "-" + a();
    }
};