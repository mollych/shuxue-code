var e = require("../@babel/runtime/helpers/regeneratorRuntime.js"), r = require("../@babel/runtime/helpers/objectSpread2.js"), t = require("../@babel/runtime/helpers/asyncToGenerator.js"), n = require("./B215EE17B0C3014FD473861097E80946.js").paginate, s = require("./7B031FA2B0C3014F1D6577A581F80946.js").imagesToPdf, a = require("./AD907D36B0C3014FCBF615319CD80946.js").createLayout, i = require("./82E23241B0C3014FE4845A46904B0946.js").registry;

function u() {
    return (u = t(e().mark(function t(u, p, c) {
        var o, l, h, f, x, b, d;
        return e().wrap(function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (u && Array.isArray(u.sections) && u.sections.length && !u.sections.some(function(e) {
                    return !i[e.form] || !Array.isArray(e.questions) || !e.questions.length;
                })) {
                    e.next = 1;
                    break;
                }
                throw Object.assign(new Error("没有可导出的完整试卷"), {
                    code: "INVALID_SNAPSHOT"
                });

              case 1:
                o = JSON.parse(JSON.stringify(u)), l = a(p), h = n(o.sections, l.P), 
                f = [], x = [], e.prev = 2, b = 0;

              case 3:
                if (!(b < h.length)) {
                    e.next = 6;
                    break;
                }
                return e.next = 4, c.renderJpeg(h[b], r(r(r({}, p), l), {}, {
                    pageIndex: b,
                    pixelWidth: 1240,
                    pixelHeight: 1754
                }));

              case 4:
                (d = e.sent).tempPath && x.push(d.tempPath), f.push(d);

              case 5:
                b++, e.next = 3;
                break;

              case 6:
                return e.next = 7, c.writePdf(s(f));

              case 7:
                return e.abrupt("return", e.sent);

              case 8:
                if (e.prev = 8, !c.cleanup) {
                    e.next = 9;
                    break;
                }
                return e.next = 9, c.cleanup(x);

              case 9:
                return e.finish(8);

              case 10:
              case "end":
                return e.stop();
            }
        }, t, null, [ [ 2, , 8, 10 ] ]);
    }))).apply(this, arguments);
}

module.exports = {
    exportPdf: function(e, r, t) {
        return u.apply(this, arguments);
    }
};