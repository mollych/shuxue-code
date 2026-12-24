var e = require("@babel/runtime/helpers/createForOfIteratorHelper.js"), t = new Map(), r = 0;

module.exports = {
    createServerClock: function(n, a, i) {
        var l = n.split(/[?#]/)[0];
        t.has(l) || t.set(l, {
            samples: [],
            lastWallTime: null
        });
        var o = t.get(l), u = o.samples, s = !1, f = null, c = null, v = 0, p = 1e3;
        function m() {
            if ("undefined" != typeof performance && "function" == typeof performance.now) return performance.now();
            var e = Date.now();
            return null !== o.lastWallTime && (e < o.lastWallTime || e - o.lastWallTime > 3e3) && (u.length = 0), 
            o.lastWallTime = e, e;
        }
        function d(t) {
            var r, n = null, a = e(u);
            try {
                for (a.s(); !(r = a.n()).done; ) {
                    var i = r.value, l = t - i.receivedAt;
                    l >= 0 && l < 6e4 && (!n || i.rtt <= n.rtt) && (n = i);
                }
            } catch (e) {
                e = e;
                a.e(e);
            } finally {
                a.f();
            }
            return n;
        }
        function h() {
            var e = m(), t = d(e);
            return t ? Math.round(t.offset + e) : Date.now();
        }
        function g() {
            clearTimeout(c), c = null, f = null;
        }
        function y() {
            if (s) {
                g();
                var e = String(++r);
                f = {
                    id: e,
                    sentAt: m()
                }, c = setTimeout(function() {
                    p = Math.min(2 * p, 5e3), y();
                }, p);
                try {
                    a(e);
                } catch (e) {}
            }
        }
        function T() {
            s = !1, g();
        }
        return {
            start: function() {
                s = !0, v = 3, p = 1e3, y();
            },
            stop: T,
            suspend: function() {
                T(), u.length = 0;
            },
            receive: function(e) {
                if (f && e && "string" == typeof e.data) {
                    var t;
                    try {
                        t = JSON.parse(e.data);
                    } catch (e) {
                        e = e;
                        return;
                    }
                    if (t && "heartbeat.pong" === t.event) {
                        var r = t.data;
                        if (r && r.id === f.id && Number.isSafeInteger(r.ts) && !(r.ts <= 0)) {
                            var n = m(), a = n - f.sentAt;
                            if (!(a < 0 || a > p)) {
                                g();
                                for (var l = u.length - 1; l >= 0; l--) {
                                    var o = n - u[l].receivedAt;
                                    (o < 0 || o >= 6e4) && u.splice(l, 1);
                                }
                                u.push({
                                    receivedAt: n,
                                    rtt: a,
                                    offset: r.ts + a / 2 - n
                                }), v--, c = setTimeout(y, v > 0 ? 150 : 15e3), 
                                i(h());
                            }
                        }
                    }
                }
            },
            serverNow: h,
            ready: function() {
                var e = m();
                return !!d(e) || (s && (!f || e < f.sentAt || e - f.sentAt > p) && y(), 
                !1);
            }
        };
    }
};