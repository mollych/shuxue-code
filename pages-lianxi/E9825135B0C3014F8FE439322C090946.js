require("../@babel/runtime/helpers/Arrayincludes.js");

var e = require("../@babel/runtime/helpers/regeneratorRuntime.js"), r = require("../@babel/runtime/helpers/asyncToGenerator.js"), t = require("../@babel/runtime/helpers/objectSpread2.js"), n = require("./53CA7B40B0C3014F35AC1347894B0946.js").drawPage, a = require("./002C4C00B0C3014F664A2407B9F80946.js").exportPdf;

function i(e, r, n) {
    return new Promise(function(a, i) {
        return e[r](t(t({}, n), {}, {
            success: a,
            fail: i
        }));
    });
}

function u(e, r) {
    return s.apply(this, arguments);
}

function s() {
    return (s = r(e().mark(function r(t, n) {
        var a, i, u, s;
        return e().wrap(function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return a = {}, i = [ {
                    src: "/pages-lianxi/assets/qrcode.jpg",
                    qr: !0
                } ], u = new Set(), n.forEach(function(e) {
                    ("picture" === e.form && "carton" === e.picType || [ "pexpr", "foureq" ].includes(e.form)) && e.questions.forEach(function(e) {
                        return u.add(e.anim || 0);
                    });
                }), u.forEach(function(e) {
                    return i.push({
                        id: e,
                        src: "/pages-lianxi/assets/animals/animal" + e + ".png"
                    });
                }), e.next = 1, Promise.all(i.map(function(e) {
                    return new Promise(function(r, n) {
                        var i = t.createImage();
                        i.onload = function() {
                            e.qr ? s = i : a[e.id] = i, r();
                        }, i.onerror = function() {
                            return n(Object.assign(new Error("图片加载失败：" + e.src), {
                                code: "ASSET_LOAD_FAILED"
                            }));
                        }, i.src = e.src;
                    });
                }));

              case 1:
                return e.abrupt("return", {
                    anim: a,
                    qr: s
                });

              case 2:
              case "end":
                return e.stop();
            }
        }, r);
    }))).apply(this, arguments);
}

function c(e, r, t, n) {
    return o.apply(this, arguments);
}

function o() {
    return o = r(e().mark(function a(s, c, o, p) {
        var l, f, h, d;
        return e().wrap(function(a) {
            for (;;) switch (a.prev = a.next) {
              case 0:
                return d = function() {
                    return (d = r(e().mark(function r(t) {
                        return e().wrap(function(e) {
                            for (;;) switch (e.prev = e.next) {
                              case 0:
                                return e.next = 1, Promise.all(t.map(function(e) {
                                    return i(l, "unlink", {
                                        filePath: e
                                    }).catch(function() {});
                                }));

                              case 1:
                              case "end":
                                return e.stop();
                            }
                        }, r);
                    }))).apply(this, arguments);
                }, h = function(e) {
                    return d.apply(this, arguments);
                }, l = s.getFileSystemManager(), a.next = 1, u(c, o.sections);

              case 1:
                return f = a.sent, a.abrupt("return", {
                    renderJpeg: function(a, u) {
                        return r(e().mark(function r() {
                            var o, p, d, m;
                            return e().wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return c.width = u.pixelWidth, c.height = u.pixelHeight, 
                                    (o = c.getContext("2d")).scale(c.width / u.width, c.height / u.height), 
                                    n(o, a, u.pageIndex, t(t({}, u), {}, {
                                        options: u
                                    }, f)), e.next = 1, i(s, "canvasToTempFilePath", {
                                        canvas: c,
                                        fileType: "jpg",
                                        quality: .92
                                    });

                                  case 1:
                                    return p = e.sent, e.prev = 2, e.next = 3, i(l, "readFile", {
                                        filePath: p.tempFilePath
                                    });

                                  case 3:
                                    return d = e.sent, e.abrupt("return", {
                                        data: new Uint8Array(d.data),
                                        w: c.width,
                                        h: c.height,
                                        tempPath: p.tempFilePath
                                    });

                                  case 4:
                                    return e.prev = 4, m = e.catch(2), e.next = 5, 
                                    h([ p.tempFilePath ]);

                                  case 5:
                                    throw m;

                                  case 6:
                                  case "end":
                                    return e.stop();
                                }
                            }, r, null, [ [ 2, 4 ] ]);
                        }))();
                    },
                    writePdf: function(t) {
                        return r(e().mark(function r() {
                            var n, a;
                            return e().wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return n = String(p.title || "练习卷").replace(/[\\/:*?"<>|\s]/g, "") || "练习卷", 
                                    a = s.env.USER_DATA_PATH + "/" + n + "-" + (p.showAnswer ? "答案" : "题目") + "-" + Date.now().toString(36) + ".pdf", 
                                    e.next = 1, i(l, "writeFile", {
                                        filePath: a,
                                        data: t
                                    });

                                  case 1:
                                    return e.abrupt("return", {
                                        filePath: a
                                    });

                                  case 2:
                                  case "end":
                                    return e.stop();
                                }
                            }, r);
                        }))();
                    },
                    cleanup: h
                });

              case 2:
              case "end":
                return a.stop();
            }
        }, a);
    })), o.apply(this, arguments);
}

function p() {
    return (p = r(e().mark(function r(t, n, i, u) {
        var s;
        return e().wrap(function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.next = 1, c(t, n, i, u);

              case 1:
                return s = e.sent, e.prev = 2, e.next = 3, a(i, u, s);

              case 3:
                return e.abrupt("return", e.sent);

              case 4:
                return e.prev = 4, n.width = 1, n.height = 1, e.finish(4);

              case 5:
              case "end":
                return e.stop();
            }
        }, r, null, [ [ 2, , 4, 5 ] ]);
    }))).apply(this, arguments);
}

module.exports = {
    exportWorksheet: function(e, r, t, n) {
        return p.apply(this, arguments);
    },
    createAdapters: c,
    loadAssets: u,
    call: i
};