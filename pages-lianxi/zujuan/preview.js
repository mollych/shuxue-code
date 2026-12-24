try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var e, t, a = require("../../@babel/runtime/helpers/regeneratorRuntime"), s = require("../../@babel/runtime/helpers/asyncToGenerator"), r = require("../../@babel/runtime/helpers/objectSpread2"), n = require("../7B0C0F64B0C3014F1D6A6763577C0946.js").createStorage, i = require("../61863443B0C3014F07E05C44A7EC0946.js"), o = i.generateDraft, h = i.createSeed, c = require("../B215EE17B0C3014FD473861097E80946.js").paginate, d = require("../E9825135B0C3014F8FE439322C090946.js"), p = d.exportWorksheet, u = d.createAdapters, g = d.call, l = require("../AD907D36B0C3014FCBF615319CD80946.js").createLayout, f = require("../53CA7B40B0C3014F35AC1347894B0946.js").drawPage, w = require("../../3303AC46B0C3014F5565C44101F11946.js").enterSharedPage;

function x(e) {
    e && wx.getFileSystemManager().unlink({
        filePath: e,
        fail: function() {}
    });
}

Page({
    data: {
        title: "",
        loading: !0,
        status: "loading",
        errorText: "",
        isSnapshot: !1,
        unsupported: [],
        canvasW: 350,
        canvasH: 500,
        previewSrc: "",
        pageIndex: 0,
        pageCount: 0,
        showAnswer: !1
    },
    onLoad: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!w(wx, this, e, "worksheet")) {
            this._disposed = !1, this._unloaded = !1, this._loadId = 0;
            var t = wx.getSystemInfoSync();
            if (this.dpr = t.pixelRatio || 2, this.displayW = Math.min(t.windowWidth - 20, 420), 
            this.pageW = 420, this.pageH = Math.round(593.88), t.windowWidth >= 768) {
                var a = t.safeArea ? Math.max(0, (t.screenHeight || t.windowHeight) - t.safeArea.bottom) : 0, s = (t.windowHeight || 1e3) - 164 - a;
                this.displayW = Math.floor(Math.min(t.windowWidth - 48, 640, Math.max(420, s / Math.sqrt(2))));
            }
            this.setData({
                canvasW: this.displayW,
                canvasH: Math.round(this.displayW * Math.sqrt(2))
            });
            try {
                var i = n(wx);
                if (e.snapshotId) this._snapshot = i.loadSnapshot(e.snapshotId), 
                this.cfg = this._snapshot.layout || {}, this.setData({
                    isSnapshot: !0
                }); else if (e.draftId) this._draft = i.loadDraft(e.draftId), this.cfg = this._draft.layout || this._draft; else {
                    var o = wx.getStorageSync("zujuan_preview_cfg");
                    if (!o) throw new Error("找不到试卷草稿");
                    this._draft = r(r({}, o), {}, {
                        schemaVersion: 2,
                        seed: o.seed || h()
                    }), this.cfg = o;
                }
                return this.setData({
                    title: this.cfg.title || "练习卷"
                }), this.loadAndRender();
            } catch (e) {
                e = e;
                this.setData({
                    loading: !1,
                    status: "error",
                    errorText: e.message,
                    pageCount: 0
                });
            }
        }
    },
    onUnload: function() {
        this._disposed = !0, this._unloaded = !0, this._cancelToken && (this._cancelToken.cancelled = !0), 
        x(this.data.previewSrc);
    },
    updatePreview: function(e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, a = this.data.previewSrc;
        this.setData(r(r({}, t), {}, {
            previewSrc: e
        }), function() {
            a !== e && x(a);
        });
    },
    onShareAppMessage: function() {
        return {
            title: "一起制作数学练习卷",
            path: "/pages/zujuan/zujuan"
        };
    },
    onShareTimeline: function() {
        return {
            title: "一起制作数学练习卷",
            query: "shareEntry=worksheet"
        };
    },
    loadAndRender: function() {
        var e = this, t = ++this._loadId;
        this._cancelToken && (this._cancelToken.cancelled = !0);
        var a = this._cancelToken = {
            cancelled: !1
        };
        this._worksheet = null, this.pages = [], this.updatePreview("", {
            loading: !0,
            status: "loading",
            errorText: "",
            pageCount: 0
        });
        var s = function() {
            return !e._disposed && t === e._loadId;
        }, r = function(t) {
            s() && (e._worksheet = null, e.pages = [], e.setData({
                loading: !1,
                status: "error",
                errorText: t.message || "预览资源加载失败",
                pageCount: 0
            }));
        };
        return (this._snapshot ? Promise.resolve(this._snapshot) : o(this._draft, {
            cancelToken: a
        })).then(function(t) {
            if (s()) {
                if (!t.sections || !t.sections.length) throw new Error("试卷没有题目");
                e.ensureCanvas(function() {
                    s() && e.preloadAnimals(t.sections, function() {
                        if (s()) try {
                            e.computeParams(), e.pages = c(t.sections, e.P), e._worksheet = t, 
                            e.setData({
                                loading: !1,
                                status: "ready",
                                pageCount: e.pages.length,
                                pageIndex: 0
                            }), e.renderPage(0);
                        } catch (t) {
                            t = t;
                            e._worksheet = null, e.pages = [], e.setData({
                                loading: !1,
                                status: "error",
                                errorText: t.message,
                                pageCount: 0
                            });
                        }
                    }, r);
                }, r);
            }
        }).catch(function(t) {
            s() && (e._worksheet = null, e.pages = [], e.setData({
                loading: !1,
                status: "error",
                errorText: t.message,
                pageCount: 0
            }));
        });
    },
    computeParams: function() {
        this.P = l(this.cfg, this.pageW).P;
    },
    preloadAnimals: function(e, t, a) {
        var s = this, r = this._canvas, n = [];
        r && !this._qr && n.push({
            qr: !0,
            src: "/pages-lianxi/assets/qrcode.jpg"
        });
        var i = {};
        if (e.forEach(function(e) {
            ("picture" === e.form && "carton" === e.picType || "pexpr" === e.form || "foureq" === e.form) && (e.questions || []).forEach(function(e) {
                i[e.anim || 0] = !0;
            });
        }), this._anim = this._anim || {}, Object.keys(i).forEach(function(e) {
            s._anim[e] || n.push({
                key: e,
                src: "/pages-lianxi/assets/animals/animal" + e + ".png"
            });
        }), r && 0 !== n.length) {
            var o = !1, h = n.length, c = function() {
                --h <= 0 && !o && t();
            };
            n.forEach(function(e) {
                var t = r.createImage();
                t.onload = function() {
                    e.qr ? s._qr = t : s._anim[e.key] = t, c();
                }, t.onerror = function() {
                    e.qr || (o = !0, a && a(new Error("题目图片加载失败，请重试"))), c();
                }, t.src = e.src;
            });
        } else t();
    },
    ensureCanvas: function(e, t) {
        if (this._ctx) e(); else {
            var a = this;
            wx.createSelectorQuery().select("#sheet").fields({
                node: !0,
                size: !0
            }).exec(function(s) {
                if (s && s[0] && s[0].node) {
                    var r = s[0].node, n = r.getContext("2d"), i = a.dpr * Math.max(1, a.displayW / a.pageW);
                    r.width = a.pageW * i, r.height = a.pageH * i, n.scale(i, i), 
                    a._canvas = r, a._ctx = n, e();
                } else t && t(new Error("预览画布加载失败，请重试"));
            });
        }
    },
    renderPage: function(e) {
        var t = this;
        if (!this._disposed && this.pages && this.pages.length && this._ctx) {
            e < 0 && (e = 0), e > this.pages.length - 1 && (e = this.pages.length - 1), 
            this.drawPage(this._ctx, this.pages[e], e), this.setData({
                pageIndex: e
            });
            var a = {};
            this._previewRender = a;
            var s = this._loadId, r = function() {
                return !t._disposed && t._previewRender === a && t._loadId === s;
            };
            wx.canvasToTempFilePath({
                canvas: this._canvas,
                destWidth: this._canvas.width,
                destHeight: this._canvas.height,
                fileType: "png",
                success: function(e) {
                    var a = e.tempFilePath;
                    r() ? t.updatePreview(a) : x(a);
                },
                fail: function() {
                    r() && t.updatePreview("", {
                        status: "error",
                        errorText: "试卷预览生成失败，请重试"
                    });
                }
            });
        }
    },
    drawPage: function(e, t, a) {
        f(e, t, a, {
            P: this.P,
            width: this.pageW,
            height: this.pageH,
            options: r(r({}, this.cfg), {}, {
                showAnswer: this.data.showAnswer
            }),
            anim: this._anim,
            qr: this._qr
        });
    },
    prevPage: function() {
        this.renderPage(this.data.pageIndex - 1);
    },
    nextPage: function() {
        this.renderPage(this.data.pageIndex + 1);
    },
    toggleAnswer: function() {
        var e = this;
        this.setData({
            showAnswer: !this.data.showAnswer
        }, function() {
            e.renderPage(e.data.pageIndex);
        });
    },
    regenerate: function() {
        if (!this._snapshot) return this._draft && (this._draft.seed = h()), this.setData({
            showAnswer: !1
        }), this.loadAndRender();
    },
    ensureExportCanvas: function() {
        var e = this;
        return this._exportCanvas ? Promise.resolve(this._exportCanvas) : new Promise(function(t, a) {
            wx.createSelectorQuery().in(e).select("#exportSheet").fields({
                node: !0,
                size: !0
            }).exec(function(s) {
                s && s[0] && s[0].node ? (e._exportCanvas = s[0].node, t(e._exportCanvas)) : a(new Error("导出画布尚未就绪"));
            });
        });
    },
    saveImage: (t = s(a().mark(function e() {
        var t, s, n, i, o, h;
        return a().wrap(function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (!this._exporting && !this.data.loading && this._worksheet && this.pages && this.pages.length) {
                    e.next = 1;
                    break;
                }
                return e.abrupt("return");

              case 1:
                return this._exporting = !0, e.prev = 2, e.next = 3, g(wx, "showActionSheet", {
                    itemList: [ "题目", "答案" ]
                });

              case 3:
                if (n = e.sent, !this._disposed) {
                    e.next = 4;
                    break;
                }
                return e.abrupt("return");

              case 4:
                return wx.showLoading({
                    title: "生成图片…",
                    mask: !0
                }), e.next = 5, this.ensureExportCanvas();

              case 5:
                return i = e.sent, o = r(r({}, this.cfg), {}, {
                    showAnswer: 1 === n.tapIndex
                }), e.next = 6, u(wx, i, this._worksheet, o);

              case 6:
                return t = e.sent, e.next = 7, t.renderJpeg(this.pages[this.data.pageIndex], r(r(r({}, o), l(o)), {}, {
                    pageIndex: this.data.pageIndex,
                    pixelWidth: 1240,
                    pixelHeight: 1754
                }));

              case 7:
                if (s = e.sent, !this._disposed) {
                    e.next = 8;
                    break;
                }
                return e.abrupt("return");

              case 8:
                return e.next = 9, g(wx, "saveImageToPhotosAlbum", {
                    filePath: s.tempPath
                });

              case 9:
                wx.showToast({
                    title: "已保存到相册"
                }), e.next = 11;
                break;

              case 10:
                e.prev = 10, h = e.catch(2), /cancel/.test(h.errMsg || "") || wx.showToast({
                    title: "图片保存失败，请重试",
                    icon: "none"
                });

              case 11:
                if (e.prev = 11, !t || !s) {
                    e.next = 12;
                    break;
                }
                return e.next = 12, t.cleanup([ s.tempPath ]);

              case 12:
                return this._exportCanvas && (this._exportCanvas.width = 1, this._exportCanvas.height = 1), 
                this._exporting = !1, wx.hideLoading(), e.finish(11);

              case 13:
              case "end":
                return e.stop();
            }
        }, e, this, [ [ 2, 10, 11, 13 ] ]);
    })), function() {
        return t.apply(this, arguments);
    }),
    downloadPdf: (e = s(a().mark(function e() {
        var t, s, n, i;
        return a().wrap(function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (!this._exporting && !this.data.loading && this._worksheet && this.pages && this.pages.length) {
                    e.next = 1;
                    break;
                }
                return e.abrupt("return");

              case 1:
                return this._exporting = !0, e.prev = 2, e.next = 3, g(wx, "showActionSheet", {
                    itemList: [ "题目", "答案" ]
                });

              case 3:
                if (t = e.sent, !this._disposed) {
                    e.next = 4;
                    break;
                }
                return e.abrupt("return");

              case 4:
                return wx.showLoading({
                    title: "生成 PDF…",
                    mask: !0
                }), e.next = 5, this.ensureExportCanvas();

              case 5:
                return s = e.sent, e.next = 6, p(wx, s, this._worksheet, r(r({}, this.cfg), {}, {
                    showAnswer: 1 === t.tapIndex
                }));

              case 6:
                if (n = e.sent, !this._disposed) {
                    e.next = 7;
                    break;
                }
                return e.abrupt("return");

              case 7:
                return this._lastPdf = n.filePath, e.next = 8, g(wx, "openDocument", {
                    filePath: n.filePath,
                    fileType: "pdf",
                    showMenu: !0
                });

              case 8:
                e.next = 10;
                break;

              case 9:
                e.prev = 9, i = e.catch(2), /cancel/.test(i.errMsg || "") || wx.showToast({
                    title: "PDF生成失败，请重试",
                    icon: "none"
                });

              case 10:
                return e.prev = 10, this._exporting = !1, wx.hideLoading(), e.finish(10);

              case 11:
              case "end":
                return e.stop();
            }
        }, e, this, [ [ 2, 9, 10, 11 ] ]);
    })), function() {
        return e.apply(this, arguments);
    })
});