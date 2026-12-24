var e = require("../D5E7A225B0C3014FB381CA2271D11946.js"), n = require("./17D0C243B0C3014F71B6AA44C76E0946.js").StarSession, r = "ns_s01_game_v3", s = 0;

function t() {
    return Date.now().toString(36) + "-" + (++s).toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}

module.exports = {
    createStarProgress: function(s) {
        var o = (s = s || ("undefined" != typeof wx ? wx : null)) && "function" == typeof s.get ? s : {
            get: function(e) {
                return s.getStorageSync(e);
            },
            set: function(e, n) {
                return s.setStorageSync(e, n);
            },
            remove: function(e) {
                return s.removeStorageSync(e);
            }
        }, i = e.createStorage(o), u = null, a = null;
        function d(n) {
            try {
                return o.get(n) || null;
            } catch (r) {
                r = r;
                return n === e.SESSION ? i.loadSession() : null;
            }
        }
        function S(e, n) {
            return {
                version: 1,
                game: "S01",
                renderer: "star-v3",
                index: e.roundIndex,
                seed: e.seed,
                sessionId: n,
                ownerToken: u,
                star: e.snapshot(),
                savedAt: Date.now()
            };
        }
        function l(n) {
            var r = d(e.SESSION);
            return n === a && r && "S01" === r.game && "star-v3" === r.renderer && r.sessionId === n && r.ownerToken === u;
        }
        return {
            open: function(s) {
                s = s || {};
                var l = d(e.SESSION), c = !0 === s.resume || "1" === s.resume, v = null, g = null, f = !1;
                if (c && l && "S01" === l.game) try {
                    if (1 !== l.version || l.renderer && "star-v3" !== l.renderer) throw new Error("Unsupported S01 session");
                    v = "star-v3" === l.renderer ? n.restore(l.star) : function(e, r) {
                        var s = e.engine;
                        if (1 !== e.version || !Number.isInteger(e.index) || e.index < 0 || e.index > 3 || !s || 1 !== s.version || !s.q || "S01" !== s.q.id || !s.s || "boolean" != typeof s.s.done) throw new Error("Invalid legacy S01 session");
                        var t = e.index + (s.s.done ? 1 : 0);
                        return n.restore({
                            version: 3,
                            seed: e.seed,
                            level: s.q.level,
                            roundIndex: t,
                            lit: [],
                            phase: "TAPPING",
                            mistakes: 0,
                            hints: 0,
                            guideSeen: !!r || t > 0
                        });
                    }(l, s.guideSeen), "string" == typeof l.sessionId && l.sessionId && (g = l.sessionId);
                } catch (e) {
                    e = e;
                    v = null;
                }
                if (c && !l) {
                    var m = d(r);
                    if (m) try {
                        v = n.restore(m), f = !0;
                    } catch (e) {}
                }
                if (v || (v = new n({
                    level: s.level,
                    seed: s.seed,
                    guideSeen: s.guideSeen
                })), a = g || t(), u = t(), i.saveSession(S(v, a)) && f) try {
                    o.remove(r);
                } catch (e) {}
                return {
                    session: v,
                    sessionId: a
                };
            },
            save: function(e, n) {
                return !(!e || !l(n)) && ("CORRECT" === e.phase && i.recordQuestion("S01", e.level, n + ":" + e.roundIndex, {
                    mistakes: e.mistakes,
                    hints: e.hints
                }), "SUMMARY" === e.phase ? (i.completeSession("S01", n), l(n) && i.clearSession(), 
                !0) : i.saveSession(S(e, n)));
            },
            settings: function() {
                return i.load().settings;
            },
            configure: function(e) {
                return i.saveSettings(e || {}), i.load().settings;
            }
        };
    }
};