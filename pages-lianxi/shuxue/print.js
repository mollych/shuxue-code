try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
// __DECOMP_FIX__: VM 裸名 require 转相对路径
(function () {
    try {
        if (typeof require === "function" && !require.__decompShim) {
            var __cr = require;
            var __shim = function (__path) {
                if (typeof __path === "string") {
                    if (__path === "crypto-js" || __path === "crypto-js.js") {
                        return __cr("./crypto-js.js");
                    }
                    if (__path.indexOf("/") < 0 && /\.js$/.test(__path)) {
                        return __cr("./" + __path);
                    }
                }
                return __cr.apply(this, arguments);
            };
            __shim.__decompShim = true;
            require = __shim;
        }
    } catch (__e) {}
})();
var __TENCENT_CHAOS_VM = function() {
    var a = function a(c, d, e) {
        var b = [], f = 0;
        while (f++ < d) {
            b.push(c += e);
        }
        return b;
    };
    var c = function c(i) {
        var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");
        var f = String(i).replace(/[=]+$/, ""), j = f.length, b, a, d = 0, e = 0, h = [];
        for (;e < j; e++) {
            a = g[f.charCodeAt(e)];
            ~a && (b = d % 4 ? 64 * b + a : a, d++ % 4) ? h.push(255 & b >> (-2 * d & 6)) : 0;
        }
        return h;
    };
    var d = function d(a) {
        return a >> 1 ^ -(1 & a);
    };
    var b = function b(i) {
        var f = [];
        var g = new Int8Array(c(i));
        var j = g.length;
        var h = 0;
        while (j > h) {
            var a = g[h++];
            var e = 127 & a;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= (127 & a) << 7;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= (127 & a) << 14;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= (127 & a) << 21;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= a << 28;
            f.push(d(e));
        }
        return f;
    };
    var e = [];
    var f;
    var g = a(0, 43, 0).concat([ 62, 0, 62, 0, 63 ]).concat(a(51, 10, 1)).concat(a(0, 8, 0)).concat(a(0, 25, 1)).concat([ 0, 0, 0, 0, 63, 0 ]).concat(a(25, 26, 1));
    var h = b;
    return function g(b, c) {
        var i = h(b);
        var d, a;
        var a = function(b, c, d, g, h) {
            return function r() {
                var k = [ d, g, c, this, arguments, r, i, 0 ];
                var l = void 0;
                var j = b;
                var o = [];
                var q, m, n, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                m = [];
                                for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], m);
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 7:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = i[++j] + k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = q;
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                break;

                              case 15:
                                o.pop();
                                break;

                              case 16:
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 22:
                                throw k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 29:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]] == i[++j];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 33:
                                k[i[++j]] = "";
                                break;

                              case 34:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 35:
                                m = [];
                                for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], m, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                break;

                              case 36:
                                j += i[++j];
                                break;

                              case 37:
                                k[i[++j]] = l;
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 44:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 47:
                                k[i[++j]] = {};
                                break;

                              case 48:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 50:
                                return k[i[++j]];
                                break;

                              case 51:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 52:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 53:
                                k[i[++j]] = i[++j];
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 55:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 56:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 57:
                                o.push(j + i[++j]);
                                break;

                              case 58:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 59:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 60:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 61:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 62:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (o.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === o.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = o.pop();
                        e.pop();
                    }
                }
            };
        };
        return c ? d : a;
    };
}();

function a(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b);
    }
    return b instanceof a;
}

__TENCENT_CHAOS_VM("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", false)(5008, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page;
    },
    set Page(_Page) {
        Page = _Page;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get Boolean() {
        return "undefined" == typeof Boolean ? void 0 : Boolean;
    },
    set Boolean(_Boolean) {
        Boolean = _Boolean;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get console() {
        return "undefined" == typeof console ? void 0 : console;
    },
    set console(_console) {
        console = _console;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    },
    get Uint8Array() {
        return "undefined" == typeof Uint8Array ? void 0 : Uint8Array;
    },
    set Uint8Array(_Uint8Array) {
        Uint8Array = _Uint8Array;
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    }
}, [ "require", "pageVideo", "shouldShowPrintReward", "imagesToPdf", "buildPracticeUrl", "Page", "cover", "zwidth", "zheight", "color", "type", "totalNum", "easy", "rowNumCount", "headerTitle", "showAnswer", "data", "_unloaded", "normalizeRouteOptions", "num", "grade", "Number", "setData", "Boolean", "againCount", "videoAd", "loadVideoAd", "click", void 0, "onLoad", "onReady", "title", "path", "onShareAppMessage", "split", "query", "onShareTimeline", "loadQuestions", "destroy", "_exporting", "wx", "hideLoading", "questionList", "answerList", "onUnload", "show", "again", "previewImage", "currentTarget", "dataset", "src", "current", "urls", "generateKousuan", "processQuestions", "saveImage", "console", "error", "showToast", "icon", "Array", "isArray", "map", "items", "join", "text", "forEach", "push", "answer", "measureText", "width", "charCodeAt", .55, "length", "measureWidth", "createCanvasContext", "fillStyle", "fillRect", "drawImage", "setFillStyle", "setTextAlign", "setFontSize", "fillText", "drawSheet", "draw", "canvasToTempFilePath", "x", "y", "height", "destWidth", "destHeight", "canvasId", "fileType", .92, "quality", "tempFilePath", "success", "fail", "renderToImage", "downloadPdf", "downloadQuestionPdf", "downloadAnswerPdf", "showLoading", "mask", "getFileSystemManager", "readFile", "filePath", "savePdf", "Uint8Array", "w", "h", "replace", "RegExp", "env", "USER_DATA_PATH", "writeFile", "openDocument", "showMenu" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shuxue/print.js:";
    var g = f + d[0] + "]";
    var e = c.stack.split("\n");
    if (c.message.indexOf(g) < 0 && c.message.indexOf(f) >= 0) {
        for (var b = 0; b < d.length; b++) e.splice(b + 1, 0, "    throw again (guess)" + f + d[b] + "]");
    } else {
        if (c.message.indexOf(g) < 0) {
            c.message += g;
            e[0] += g;
        }
        for (var b = 0; b < d.length; b++) if (e[b + 1].indexOf(f) < 0) e[b + 1] += f + d[b] + "]";
    }
    c.stack = e.join("\n");
    return c;
})();