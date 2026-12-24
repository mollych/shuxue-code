require("../../@babel/runtime/helpers/Arrayincludes");

var e = require("../../41BD70E5B0C3014F27DB18E2DFF11946.js");

Component({
    properties: {
        expression: {
            type: String,
            value: "12+34="
        },
        width: {
            type: Number,
            value: 600
        },
        height: {
            type: Number,
            value: 600
        },
        gapSize: {
            type: Number,
            value: 30
        },
        fontSize: {
            type: Number,
            value: 36
        },
        autoInit: {
            type: Boolean,
            value: !0
        },
        showActions: {
            type: Boolean,
            value: !1
        }
    },
    data: {
        canvasContext: null,
        canvasHeight: 0,
        canvasId: "shushiCanvas"
    },
    lifetimes: {
        attached: function() {
            this.properties.autoInit && this.initCanvas();
        },
        ready: function() {
            var e = this;
            this.properties.autoInit && this.properties.expression && setTimeout(function() {
                e.generateShushi();
            }, 300);
        }
    },
    observers: {
        expression: function(e) {
            e && this.data.canvasContext && this.generateShushi();
        },
        gapSize: function(e) {
            var t = this;
            this.data.canvasContext && (this.initCanvas(), setTimeout(function() {
                t.generateShushi();
            }, 100));
        }
    },
    methods: {
        initCanvas: function() {
            var t = this, a = this.properties, i = a.width, s = a.gapSize, n = a.fontSize;
            this.createSelectorQuery().select("#" + this.data.canvasId).fields({
                node: !0,
                size: !0
            }).exec(function(a) {
                if (a && a[0]) {
                    var r = a[0].node, o = r.getContext("2d"), c = wx.getSystemInfoSync().pixelRatio || 1;
                    r.width = a[0].width * c, r.height = a[0].height * c, o.scale(c, c), 
                    t._canvas = r, t._dpr = c, t._canvasWidth = a[0].width, t._canvasHeight = a[0].height, 
                    t._rpxToPx = a[0].width / i, t.setData({
                        canvasContext: o
                    });
                    var h = {
                        fontSize: n,
                        fontFamily: "'Microsoft YaHei', 'PingFang SC', 'Helvetica Neue', Arial, sans-serif",
                        gap: s,
                        lineHeight: n + 14,
                        padding: 40,
                        lineWidth: 2,
                        canvasWidth: a[0].width
                    };
                    t._fontConfig = h, e.initCanvas(r, o, h), t.triggerEvent("canvasReady", {
                        canvas: r,
                        context: o
                    }), console.log("竖式Canvas组件初始化完成");
                }
            });
        },
        generateShushi: function() {
            var e = this, t = this.properties.expression, a = this.data.canvasContext;
            if (t && a) try {
                var i = this._generation = (this._generation || 0) + 1, s = this.drawExpression(t, a), n = Math.max(this.properties.height * this._rpxToPx, Math.ceil(s.height)), r = function() {
                    i === e._generation && (n !== e._canvasHeight && (e._canvasHeight = n, 
                    e._canvas.height = Math.ceil(n * e._dpr), a.scale(e._dpr, e._dpr), 
                    e.drawExpression(t, a)), e.triggerEvent("shushiGenerated", {
                        expression: t,
                        area: s
                    }));
                }, o = n / this._rpxToPx;
                n !== this._canvasHeight || o !== (this.data.canvasHeight || this.properties.height) ? this.setData({
                    canvasHeight: o
                }, r) : r();
            } catch (e) {
                e = e;
                console.error("竖式组件生成失败:", e), this.triggerEvent("shushiError", {
                    error: e.message,
                    expression: t
                });
            } else console.warn("表达式或Canvas上下文未准备好");
        },
        drawExpression: function(t, a) {
            e.initCanvas(this._canvas, a, this._fontConfig), a.clearRect(0, 0, this._canvasWidth, this._canvasHeight);
            var i, s = t.includes("="), n = t.replace(/=/g, "");
            if (console.log("竖式组件正在解析算式:", n, "显示结果:", s), /^\d+\.?\d*([\+\-]\d+\.?\d*){2,}$/.test(n)) console.log("识别为多数混合运算"), 
            i = e.drawMixedOperation(n, a, s); else {
                var r = n.match(/^(\d+\.?\d*)([\+\-\*\/x×÷])(\d+\.?\d*)$/);
                if (r) {
                    console.log("识别为单一运算");
                    var o = r[1], c = r[2], h = r[3];
                    switch (c) {
                      case "+":
                        i = e.drawAddition(o, h, a, s);
                        break;

                      case "-":
                        i = e.drawSubtraction(o, h, a, s);
                        break;

                      case "*":
                      case "x":
                      case "×":
                        i = e.drawMultiplication(o, h, a, s);
                        break;

                      case "/":
                      case "÷":
                        i = e.drawDivision(o, h, a, s);
                        break;

                      default:
                        throw new Error("不支持的运算符: " + c);
                    }
                } else console.log("使用通用解析"), i = e.parseExpression(t, a);
            }
            return i;
        },
        saveImage: function() {
            var e = this;
            this.data.canvasContext ? this.createSelectorQuery().select("#" + this.data.canvasId).fields({
                node: !0,
                size: !0
            }).exec(function(t) {
                if (t && t[0]) {
                    var a = t[0].node;
                    wx.canvasToTempFilePath({
                        canvas: a,
                        success: function(t) {
                            wx.saveImageToPhotosAlbum({
                                filePath: t.tempFilePath,
                                success: function() {
                                    e.triggerEvent("saveSuccess", {
                                        filePath: t.tempFilePath
                                    });
                                },
                                fail: function(t) {
                                    e.triggerEvent("saveError", {
                                        error: t
                                    });
                                }
                            });
                        },
                        fail: function(t) {
                            e.triggerEvent("saveError", {
                                error: t
                            });
                        }
                    });
                }
            }) : this.triggerEvent("saveError", {
                message: "Canvas未准备好"
            });
        },
        previewImage: function() {
            var e = this;
            this.data.canvasContext ? this.createSelectorQuery().select("#" + this.data.canvasId).fields({
                node: !0,
                size: !0
            }).exec(function(t) {
                if (t && t[0]) {
                    var a = t[0].node;
                    wx.canvasToTempFilePath({
                        canvas: a,
                        success: function(t) {
                            wx.previewImage({
                                urls: [ t.tempFilePath ],
                                current: t.tempFilePath
                            }), e.triggerEvent("previewSuccess", {
                                filePath: t.tempFilePath
                            });
                        },
                        fail: function(t) {
                            e.triggerEvent("previewError", {
                                error: t
                            });
                        }
                    });
                }
            }) : this.triggerEvent("previewError", {
                message: "Canvas未准备好"
            });
        },
        generateShushiImage: function() {
            var e = this;
            return new Promise(function(t, a) {
                e.data.canvasContext ? e.createSelectorQuery().select("#" + e.data.canvasId).fields({
                    node: !0,
                    size: !0
                }).exec(function(e) {
                    if (e && e[0]) {
                        var i = e[0].node;
                        wx.canvasToTempFilePath({
                            canvas: i,
                            success: function(e) {
                                t(e.tempFilePath);
                            },
                            fail: function(e) {
                                a(e);
                            }
                        });
                    } else a(new Error("无法获取Canvas节点"));
                }) : a(new Error("Canvas未准备好"));
            });
        },
        clearCanvas: function() {
            this._generation = (this._generation || 0) + 1;
            var e = this.data.canvasContext;
            e && (e.clearRect(0, 0, this._canvasWidth, this._canvasHeight), this.triggerEvent("canvasCleared"));
        },
        reinit: function() {
            var e = this;
            this.initCanvas(), setTimeout(function() {
                e.generateShushi();
            }, 300);
        }
    }
});