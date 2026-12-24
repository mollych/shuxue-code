try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var e = require("../../@babel/runtime/helpers/regeneratorRuntime"), t = require("../../@babel/runtime/helpers/asyncToGenerator");

require("../../@babel/runtime/helpers/Arrayincludes");

var a, r, n = require("../../@babel/runtime/helpers/objectSpread2"), i = require("../7B0C0F64B0C3014F1D6A6763577C0946.js").createStorage, s = require("../6ADC6067B0C3014F0CBA0860B4BC0946.js"), o = require("../4C3BF552B0C3014F2A5D9D5515E90946.js").supportsBlankPosition, u = require("../61863443B0C3014F07E05C44A7EC0946.js"), c = u.buildRequest, d = u.createSeed, h = u.generateDraft, l = require("../E9825135B0C3014F8FE439322C090946.js"), p = l.exportWorksheet, g = l.call, x = require("../../3303AC46B0C3014F5565C44101F11946.js").enterSharedPage, f = require("../58136294B0C3014F3E750A9359CC0946.js"), m = require("../9BFE7824B0C3014FFD98102380CC0946.js");

Page({
    data: {
        maxItemCount: f.MAX_ITEM_COUNT,
        countMaxLength: String(f.MAX_ITEM_COUNT).length,
        myArray: [],
        biaoti: m.title,
        tagbiaotis: m.subtitleFields.map(function(e) {
            return {
                text: e,
                inverted: !0
            };
        }),
        selectedTags: m.subtitleFields.slice(),
        easys: [ {
            text: "固定在右边",
            inverted: !1
        }, {
            text: "左右都有",
            inverted: !0
        } ],
        selectedeasyTags: [ "固定在右边" ],
        tagzihaos: m.fontSizes.map(function(e) {
            return {
                text: e,
                inverted: e !== m.fontSize,
                type: "success"
            };
        }),
        selectedzihaoText: m.fontSize,
        taghangjianjus: m.lineSpaces.map(function(e) {
            return {
                text: e,
                inverted: e !== m.lineSpace,
                type: "success"
            };
        }),
        selectedhangjianjuText: m.lineSpace
    },
    toggleSelection: function(e) {
        var t = e.currentTarget.dataset.text, a = this.data.selectedTags, r = a.indexOf(t);
        r > -1 ? a.splice(r, 1) : a.push(t);
        var i = this.data.tagbiaotis.map(function(e) {
            return n(n({}, e), {}, {
                inverted: !a.includes(e.text)
            });
        });
        this.setData({
            selectedTags: a,
            tagbiaotis: i
        });
    },
    handleeasyTagClick: function(e) {
        var t = Number(e.currentTarget.dataset.index);
        this.setData({
            easys: this.data.easys.map(function(e, a) {
                return n(n({}, e), {}, {
                    inverted: a !== t
                });
            }),
            selectedeasyTags: 0 === t ? "固定在右边" : "左右都有"
        });
    },
    handlezihaoTagClick: function(e) {
        var t = e.currentTarget.dataset.index, a = this.data.tagzihaos.map(function(e) {
            return n(n({}, e), {}, {
                inverted: !0
            });
        });
        a[t].inverted = !1, this.setData({
            tagzihaos: a,
            selectedzihaoText: a[t].text
        });
    },
    handlehangjianjuTagClick: function(e) {
        var t = e.currentTarget.dataset.index, a = this.data.taghangjianjus.map(function(e) {
            return n(n({}, e), {}, {
                inverted: !0
            });
        });
        a[t].inverted = !1, this.setData({
            taghangjianjus: a,
            selectedhangjianjuText: a[t].text
        });
    },
    inputBiaoti: function(e) {
        this.setData({
            biaoti: e.detail.value
        });
    },
    inputNumberValue: function(e) {
        var t = e.currentTarget.dataset.index, a = f.clampCount(e.detail.value), r = this.data.myArray;
        r[t].allcount = null === a ? "" : a, this.setData({
            myArray: r
        });
    },
    decrease: function(e) {
        var t = e.currentTarget.dataset.index, a = this.data.myArray;
        a[t].allcount > 1 && (a[t].allcount--, this.setData({
            myArray: a
        }));
    },
    increase: function(e) {
        var t = e.currentTarget.dataset.index, a = this.data.myArray;
        a[t].allcount < f.MAX_ITEM_COUNT && (a[t].allcount++, this.setData({
            myArray: a
        }));
    },
    generate: (r = t(e().mark(function t(a) {
        var r, s, o, u, h, l = this;
        return e().wrap(function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (!this._exporting) {
                    e.next = 1;
                    break;
                }
                return e.abrupt("return");

              case 1:
                if (!(this.data.biaoti.length < 1)) {
                    e.next = 2;
                    break;
                }
                return wx.showToast({
                    title: "标题必填",
                    icon: "none"
                }), e.abrupt("return", !1);

              case 2:
                if (!(r = f.buildGenerateItems(this.data.myArray || [])).error) {
                    e.next = 3;
                    break;
                }
                return wx.showToast({
                    title: r.error,
                    icon: "none"
                }), e.abrupt("return", !1);

              case 3:
                if (e.prev = 3, s = this.data.myArray.map(function(e, t) {
                    return n(n({}, e), {}, {
                        count: r.items[t].count,
                        options: {
                            blankPosition: e.supportsBlankPosition ? "左右都有" === String(l.data.selectedeasyTags) ? "random" : "right" : "mode"
                        }
                    });
                }), (o = {
                    schemaVersion: 2,
                    seed: this._draft && this._draft.seed || d(),
                    items: s,
                    layout: {
                        title: this.data.biaoti,
                        subtitleFields: this.data.selectedTags,
                        fontSize: this.data.selectedzihaoText,
                        lineSpace: this.data.selectedhangjianjuText
                    }
                }).items = c(o).items, !a || !a.currentTarget || 2 !== Number(a.currentTarget.dataset.type)) {
                    e.next = 4;
                    break;
                }
                return e.abrupt("return", this.shareWorksheet(o));

              case 4:
                u = i(wx).saveDraft(o), wx.navigateTo({
                    url: "/pages-lianxi/zujuan/preview?draftId=" + encodeURIComponent(u)
                }), e.next = 6;
                break;

              case 5:
                return e.prev = 5, h = e.catch(3), wx.showToast({
                    title: h.message,
                    icon: "none"
                }), e.abrupt("return", !1);

              case 6:
              case "end":
                return e.stop();
            }
        }, t, this, [ [ 3, 5 ] ]);
    })), function(e) {
        return r.apply(this, arguments);
    }),
    ensureExportCanvas: function() {
        var e = this;
        return new Promise(function(t, a) {
            wx.createSelectorQuery().in(e).select("#exportSheet").fields({
                node: !0,
                size: !0
            }).exec(function(r) {
                r && r[0] && r[0].node ? (e._exportCanvas = r[0].node, t(e._exportCanvas)) : a(new Error("导出画布尚未就绪，请重试"));
            });
        });
    },
    shareWorksheet: (a = t(e().mark(function t(a) {
        var r, i, s, o, u;
        return e().wrap(function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return this._exporting = !0, r = this._cancelToken = {
                    cancelled: !1
                }, wx.showLoading({
                    title: "生成 PDF…",
                    mask: !0
                }), e.prev = 1, e.next = 2, h(a, {
                    cancelToken: r
                });

              case 2:
                if (i = e.sent, !this._disposed) {
                    e.next = 3;
                    break;
                }
                return e.abrupt("return");

              case 3:
                return e.next = 4, this.ensureExportCanvas();

              case 4:
                return s = e.sent, e.next = 5, p(wx, s, i, n(n({}, a.layout), {}, {
                    showAnswer: !1
                }));

              case 5:
                if (o = e.sent, !this._disposed) {
                    e.next = 6;
                    break;
                }
                return e.abrupt("return");

              case 6:
                if (wx.hideLoading(), "function" != typeof wx.shareFileMessage) {
                    e.next = 8;
                    break;
                }
                return e.next = 7, g(wx, "shareFileMessage", {
                    filePath: o.filePath
                });

              case 7:
                e.next = 9;
                break;

              case 8:
                return e.next = 9, g(wx, "openDocument", {
                    filePath: o.filePath,
                    fileType: "pdf",
                    showMenu: !0
                });

              case 9:
                e.next = 11;
                break;

              case 10:
                e.prev = 10, u = e.catch(1), this._disposed || /cancel/i.test(u.errMsg || "") || wx.showToast({
                    title: "试卷分享失败，请重试",
                    icon: "none"
                });

              case 11:
                return e.prev = 11, this._exportCanvas && (this._exportCanvas.width = 1, 
                this._exportCanvas.height = 1), this._exporting = !1, wx.hideLoading(), 
                e.finish(11);

              case 12:
              case "end":
                return e.stop();
            }
        }, t, this, [ [ 1, 10, 11, 12 ] ]);
    })), function(e) {
        return a.apply(this, arguments);
    }),
    onUnload: function() {
        this._disposed = !0, this._cancelToken && (this._cancelToken.cancelled = !0);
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
    onLoad: function() {
        var e = this, t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!x(wx, this, t, "worksheet")) {
            var a;
            this._disposed = !1;
            try {
                if (t.draftId) this._draft = i(wx).loadDraft(t.draftId), a = this._draft.items.map(function(e) {
                    return n(n({}, e), {}, {
                        allcount: e.count || 10
                    });
                }); else {
                    var r = t.array;
                    try {
                        a = JSON.parse(r);
                    } catch (e) {
                        e = e;
                        a = JSON.parse(decodeURIComponent(r));
                    }
                    if (!Array.isArray(a)) throw new Error("无效的选题参数");
                    a = a.map(function(e) {
                        return n(n({}, e), {}, {
                            allcount: f.clampCount(2 * e.num) || 1
                        });
                    });
                }
            } catch (e) {
                e = e;
                return this.setData({
                    myArray: []
                }), void wx.showToast({
                    title: e.message || "草稿读取失败",
                    icon: "none"
                });
            }
            var u = this._draft && this._draft.layout;
            u && this.setData({
                biaoti: u.title || this.data.biaoti,
                selectedTags: u.subtitleFields || this.data.selectedTags,
                selectedzihaoText: u.fontSize || this.data.selectedzihaoText,
                selectedhangjianjuText: u.lineSpace || this.data.selectedhangjianjuText
            });
            var c = s.getCatalog();
            a = a.map(function(t) {
                var a = c.exams[t.examId], r = a && a.modes.find(function(e) {
                    return t.modeId ? e.modeId === t.modeId : e.name === t.modeName;
                });
                return n(n({}, t), {}, {
                    name: e._draft && a && r ? a.name + "·" + r.name : t.name,
                    supportsBlankPosition: !!(a && r && o(a, r))
                });
            }), this.setData({
                blankApplicableCount: a.filter(function(e) {
                    return e.supportsBlankPosition;
                }).length
            });
            var d = this.data.tagbiaotis.map(function(t) {
                return n(n({}, t), {}, {
                    inverted: !e.data.selectedTags.includes(t.text)
                });
            });
            this.setData({
                myArray: a,
                tagbiaotis: d
            });
        }
    }
});