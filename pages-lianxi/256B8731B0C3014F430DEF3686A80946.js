var e = require("../@babel/runtime/helpers/regeneratorRuntime.js"), r = require("../@babel/runtime/helpers/toConsumableArray.js"), t = require("../@babel/runtime/helpers/objectSpread2.js"), n = require("../@babel/runtime/helpers/asyncToGenerator.js"), s = require("./39C35C26B0C3014F5FA534217C290946.js"), i = require("./7AA001F5B0C3014F1CC669F22B080946.js"), a = function(e) {
    return JSON.parse(JSON.stringify(e));
};

function u() {
    return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
}

function o() {
    var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : s;
    function c(e, r) {
        return l.apply(this, arguments);
    }
    function l() {
        return (l = n(e().mark(function t(n, s) {
            var u, c;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    if (!(!n || !Array.isArray(n.items) || 1 !== n.items.length || !Number.isInteger(n.items[0].count) || n.items[0].count < 1 || n.items[0].count > Math.max.apply(Math, r(i.counts)))) {
                        e.next = 1;
                        break;
                    }
                    throw Object.assign(new Error("在线练习题量超出范围"), {
                        code: "PRACTICE_LIMIT"
                    });

                  case 1:
                    return u = a(n), e.next = 2, o.generate(u, s);

                  case 2:
                    return c = e.sent, e.abrupt("return", {
                        schemaVersion: 2,
                        request: u,
                        sections: a(c.sections),
                        seed: c.seed || u.seed
                    });

                  case 3:
                  case "end":
                    return e.stop();
                }
            }, t);
        }))).apply(this, arguments);
    }
    return {
        start: c,
        again: function(e) {
            var r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : u();
            return c(t(t({}, a(e)), {}, {
                seed: r
            }));
        },
        getPrintableSnapshot: function(e) {
            return a({
                schemaVersion: 2,
                request: e.request,
                sections: e.sections
            });
        }
    };
}

module.exports = t({
    createSessionService: o,
    createSeed: u
}, o());