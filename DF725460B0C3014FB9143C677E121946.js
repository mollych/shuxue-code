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
                var n = void 0;
                var j = b;
                var o = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 3:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = i[++j];
                                break;

                              case 9:
                                return k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 16:
                                o.push(j + i[++j]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = "";
                                break;

                              case 19:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 21:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], l, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 26:
                                j += i[++j];
                                break;

                              case 27:
                                k[i[++j]] = "";
                                break;

                              case 28:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 29:
                                k[i[++j]] = {};
                                break;

                              case 30:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 33:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 34:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 41:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 43:
                                o.pop();
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], l, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 46:
                                throw k[i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = q;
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

__TENCENT_CHAOS_VM("Tj4CDD4APhwCZAwWPhwcIgJmNlxEXPzTBFzKjgNEXODcAlyA3QJEXMCXA1yQlQMGHCJcXAJoIkQi3AEi3gFEItwBIsoBKBxcIiwwFj4cVlYqACbkEQJSEAAmKgAmzh8EUh4AJioAJswKAlISACZOJgIeJgAmGAIgOhZMGgIkKAIiRigAKDYiRCJgImJEImwihgFEIooBImBEInAiYEQihAEiYEQihgEiZkQiYCJiRCJoIowBRCJsIm5EImAiggFEInAicEQicCJuRCJkImBEIooBImJEImIickQiaCJsRCJcItQBOCLmAQogKCIuFAIkIiAaFhoiWCICNgIQGrYCAhYiGkwaAjgiEAAoFhoiWCICOgQSHhq+CgAWIhpYGgI8BBIeIvYWABYaIkwiAj4aHgAoFiIaTBoCQCISACgWGiJYIgJ+ABqUEgIWIhpYGgKCAQAinh0AFhoiKCYYFh4WFk4+Agw+AD4WAnZGHD4WOhZMIgJ4XEYALlICeDZcIhYiNlg2AlIAIsIFAhY2IlgiAlYANpgaAhYiNiweHD4WVlZMEggAGgQAMCQKSgImRi4SSkhKLhIwHkpKAihGLhJKSEouEiIuSgIwPC4uAipGShIuSC5KEjA0Li4CLEZKEi5ILkoSMBguLgIuRkoSLkguShIwQC4uAjAaShIuLkoSHC42LhZKAgJWLkpaQgY8QgAeQgI8UkIENE5IAjIUQkg4GgBUKBRCOCQ4AjQUKDhCOEJeVCoUKEI2QjhCQBQUVi4qQhYsAgJCFEpaSgY8SgAYSgJAUkoEHE5OAjIqSkhIGgBUVipKSCQwAjRIVjg4ODh0VCpIVjhUOEIUKhI4KBBKUFgcAlIAPu4UAhAcPlg+AlYAHOoeAhA+HCwyGFgQVlY2PkQ+vAE+0AFEPugBPugBRD7gAT7mAUQ+fj50RD64AT5eRD64AT5eNhw4HNIBFkACXkAAQARAQD4cThwCYBpAHCoCYkYqACpMHEYAPgJICEgcPkjiFtYGDhgIADIUCk4aAk4aABocAlBGEhocNhxEHKaJAxyA/AJEHIynBByi4gREHO7PAhz2uAJEHOrhBBygiAM4HL7KAiwQEhocHBwOHggAWkQAWjwAMhAKTjYCDDYANjgCDkYaNjhIOBo2UkQAOBA4AgAaOFI8ABoqBDxEGt4JADI+GkwaRAA2AhJGMBo2VCQwGj5MMEQAGgIURjYwGlQkNjA+TDZEADACFkYaNjBUJBo2PkwaRAA2AhgQMAAAQDAyJEAoGjZATEBEADYCGjIkOChANjggrBhMNkQAQAIcKDZAHlYOQEQAEkBMEgQAHAQCMBQKFhIANhpEGl4a5gFEGugBGsIBRBroARrSAUQaxgEaXkQa2gEa4AFEGmYaXkQa5AEa0gFEGs4BGtABOBroAU4gAgIeGiAgHAAQJAAQJgYEKCAkJjYmRCZcJtoBRCbgASZmFCQeGigmChAWJB4kJDYcRBzoARzCAUQcxAEcxAFEHMIBHOQBShZaHEIWkAWUCE5YAgxYAFg+AkRGGFg+OhBMPgJGHEYALkwCRhYcPhA+FkwWAkg+RgAuLAJIHD4WEBYcTBwCShZGAC4gAko+FhwQHD5MSgJMPkYAFhwCTFA+HEJQpQj+FDZICjQqSFQUGkA0QhTeEvMRHhwcDhoIADIYCk4QAk4QABAWAlBGEhAWNhZEFqaJAxaA/AJEFoynBBai4gREFu7PAhbQygJEFoKAAxagiAM4Fr7KAiwUEhAWFhZQIggAHAoeAgAaKCIeHigiIh4QKAIIEB4oEI4BtAEOHggAMhwKThoCThoAGhYCUEYSGhY2FkQW5rcEFti9BEQW4MgCFkBEFqgBFsIBRBbEARaEAUQWwgEW5AFEFkAW6uEERBbE3QQWoIgDOBa+ygIsFBIaFhYWMhIiEhJaEABaHgBaEgAglAVWNM0TNhA4EGAWHgICKBAeVBIoECISEjYWRBbsARbSAUQWyAEWygFEFt4BFpIBRBbcARbIAUQWygEW8AFKPloWQj65EKgIThYCDBYAFhwCXEY+Fhw6HExcAlpORgAuNgJIIk42HFwiWCICUgBc5wICHCJcWFwCVgAilAECHFwiLC4+FhxWVkwUBAAiBAIwIAoSFABCEtkEoAJeQFxADj4IAFpGAFJGAD4yEgpMPkYAHAJCRlo+HDYcRBzCARzgAT4c4AE+Whw++wb0BQ4cCAAyEgpOFAJOFAAUGgJURhAUGjYaRBrmtwQa2L0ERBrgyAIaQEQaqAEawgFEGsQBGoQBRBrCARrkAUQaQBrq4QREGsTdBBri5AI4Gsq0BBQYEBQaHB4aGjYcRBzuARzKAUQcxAEc7AFEHNIBHMoBPhzuAT5aHD77DvcDEBAAACQQMhAkUhQAJEwkIgAWAhAaJiQWECYkEhAeHBxMIggAEAQAMBYKLAJwCBwiLBz8ApgOXiZcJk4cAgwcABwWAnpGPhwWOhZMNgJ4IkYALigCeFwiNhY2XExcAnw2RgAuPAJ8IjZcFlwiWCICUgBc0wgCFiJcWFwCVgAilgwCFlwiLEI+HBZWVkwgBAAmBAIwEgocIAA2IkQiXiLmAUQi6AEiwgFEIugBItIBRCLGASJeRCLaASLgAUQiZiJeRCLuASLkAUQi3gEi3AE4Is4BThYCAiQiFhYmABAeABAUBgQoFh4UNhREFFwU2gFEFOABFGYUHiQiKBQKEBweHh4eTiwCDCwALCgCckYqLCg6KEwYAnQUEAAuGgJIJhQaKBgmLBwqLCgeHjYcRBzcARzCAUQc7AEc0gFEHM4BHMIBRBzoARzKAUo+WhxCPpwK1w02FkQW7AEW0gFEFsgBFsoBPhbeARxaFhydBJQBwAGoAQKMAaYCesgD/AIstAHQA9gD6AGwA+QDhAJkFLQDhAGmAg4cCAAyGgpOGAJOGAAYHgJQRhQYHjYeRB7mtwQe2L0ERB7gyAIenvACRB6W6AMenvoCRB6giAMevsoCLBIUGB4eHk4WAk4WABY+AlBGHBY+Nj5EPtScAz7K3wNEPvbxAz6W3gI4PnRMIkYAXAJCRjYiXBREHBY+Nh5WVg4cCAAyEgpOHgJOHgAeFAJURhYeFDYURBSmiQMUgPwCRBSMpwQUouIERBTuzwIU9rgCRBTq4QQU4uQCOBTKtAQUGBYeFBweFBRMHggAKggCMiAKThwCBhwAHBICCEYaHBJOEgIGEgASFgIKRiwSFkgWLBJALCoeIhIsAhgsFhJUEhocLBwsEh4SLAo0KkhUFBpANEIU1gL7ITIQCloeCloYBCYUFIqYARgAFCYUFIyYARgCFFIeABhaGAQmFBTklgEYABQmFBTmlgEYAhRSHgIYWhgEJhQUwJYBGAAUJhQUwpYBGAIUUh4EGFoYBCYUFJ6XARgAFCYUFJaXARgCFFIeBhhaGAQmFBSMlwEYABQmFBSOlwEYAhRSHggYMhweTh4CBh4AHhgCCEYUHhhOGAIGGAAYGgIKRiIYGkgaIhgWIgKAARgcIhgiGhhUGBQeIkYiHBgSIk4cAgwcABwWAmoMPhwWFiICZjZcRFymiQNcgPwCRFyi/QNc6uEEBhYiXFwCbCJEIu6vBCKa5AJEIuzIAiL80wREIsqOAyKY/AdEItDcAiKetQNEIpCnBCLQ2QJEItq4AiKmiQNEIoD8AiKEwAEGFlwiIgJuXERcmuQCXOzIAkRc/NMEXMqOAygWIlxYXAJSAkYi6QwCFlwiLDo+HBZWVl5AMixAIOcPAkA+MkAsXEA2UERQ5AFQygFEUNgBUMoBRFDCAVDmAThQygE0zR0OIAgAMhYKTh4CTh4AHhICVEYcHhI2EkQSpokDEoD8AkQSjKcEEqLiBEQS7s8CEtDKAkQSgoADEuLkAjgSyrQEFBAcHhIgHhISHh4eTj4CDD4APhwCWEYWPhw6HExOAloiRgAuNgJIXCI2HE5cLFQWPhxWVg4UCAAyHgpOFgJOFgAWHAJURhgWHDYcRBzmtwQc2L0ERBzgyAIcnvACRByW6AMcnvoCRBzi5AIcyrQEFBoYFhwUHhwc", false)(1305, [], {
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    },
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get console() {
        return "undefined" == typeof console ? void 0 : console;
    },
    set console(_console) {
        console = _console;
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    }
}, [ "toString", "concat", void 0, "Math", "floor", "random", "wx", "createInnerAudioContext", "destroy", "onEnded", "onError", "onStop", "autoplay", "volume", "src", "module", "exports", "require", "loadVideoAd", "getFullYear", "getMonth", "getDate", "getHours", "getMinutes", "getSeconds", "map", "join", "formatTime", "formatNumber", "rightPlay", "wrongPlay", "randomNum", "mp3play", "type", "navigateToMiniProgram", "appId", "path", "extraData", "envVersion", "console", "log", "success", "error", "fail", "navigateTo", "url", "switchTab", "RegExp", "test", "String", "showToast", "title", "icon", "showModal", "content", "confirmText", "confirm", "setClipboardData", "data", "openChannelsUserProfile", "finderUserName", "openChannelsActivity", "feedId", "MyNavigate", "length", "set_fuhao" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/util.js:";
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