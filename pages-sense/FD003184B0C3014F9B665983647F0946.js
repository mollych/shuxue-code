var e, t, i = require("../@babel/runtime/helpers/defineProperty.js"), a = require("./9B300E62B0C3014FFD5666654FFC0946.js"), s = require("./3B12E7D5B0C3014F5D748FD2866F0946.js").homeLayout, r = require("./3278CFB0B0C3014F541EA7B7239F0946.js").stageLayout, n = require("./EFB076C6B0C3014F89D61EC10D5F0946.js").nodesFor, o = require("./A73256D6B0C3014FC1543ED1628F0946.js"), h = o.stageUrl, l = o.gameUrl, d = require("./1EDD7634B0C3014F78BB1E33005F0946.js"), u = require("./5DC47EE0B0C3014F3BA216E76C101946.js").createImageCache, c = require("./D1C9B0D4B0C3014FB7AFD8D3C5201946.js").createStorage;

module.exports = {
    createMapPage: function(o, g) {
        var _ = "home" === o, m = _ ? null : a.getStage(o);
        return {
            data: {
                isHome: _,
                stageId: o,
                title: _ ? "数字奇妙岛" : m.label + " · " + m.title,
                nodes: [],
                islandImages: {},
                islandErrors: {},
                hasIslandError: !1,
                layout: {
                    width: 375,
                    height: 667,
                    headerRect: {
                        x: 12,
                        y: 20,
                        width: 250,
                        height: 44
                    },
                    footerRect: {
                        x: 12,
                        y: 610,
                        width: 351,
                        height: 44
                    }
                },
                background: "",
                ripples: [],
                loading: !0,
                imageError: !1,
                active: !0,
                reduceMotion: !1,
                sound: !0,
                resume: null,
                level: 0,
                levels: a.levels,
                rangeLimits: require("./E0115D13B0C3014F86773514298D0946.js").limits[o] || null
            },
            onLoad: function(i) {
                this._api = g && g.api || wx, this._storage = g && g.storage || c(), 
                e && t === this._api || (t = this._api, e = u(this._api, d)), this._cache = g && g.cache || e, 
                this._alive = !0, this._imageRequest = 0, _ && i && a.stages.some(function(e) {
                    return e.id === i.stage;
                }) && this._api.redirectTo({
                    url: h(i.stage)
                }), this._refresh(), this._loadArt();
            },
            onReady: function() {
                this._measureViewport(), this._loadIslands();
            },
            onShow: function() {
                if (this._alive) {
                    this.setData({
                        active: !0
                    });
                    var e = this._artKey;
                    this._refresh(), e !== this._artKey && this._loadArt(), this._measureViewport();
                }
            },
            onHide: function() {
                clearTimeout(this._rippleTimer), this.setData({
                    active: !1,
                    ripples: []
                });
            },
            onUnload: function() {
                this._alive = !1, this._imageRequest++, clearTimeout(this._rippleTimer);
            },
            onResize: function() {
                var e = this;
                this._alive && (this._viewport = null, this._refresh(), this._loadArt(), 
                this._api.nextTick ? this._api.nextTick(function() {
                    return e._measureViewport();
                }) : this._measureViewport());
            },
            _measureViewport: function() {
                var e = this;
                this._api.createSelectorQuery && this._api.createSelectorQuery().selectViewport().boundingClientRect(function(t) {
                    if (e._alive && t && t.width && t.height) {
                        var i = e._artKey;
                        e._viewport = {
                            windowWidth: t.width,
                            windowHeight: t.height
                        }, e._refresh(), i !== e._artKey && e._loadArt();
                    }
                }).exec();
            },
            _refresh: function() {
                var e = this._storage.load(), t = n(o, e), i = {}, h = null;
                try {
                    i = this._api.getWindowInfo();
                } catch (e) {
                    e = e;
                    try {
                        i = this._api.getSystemInfoSync();
                    } catch (e) {}
                }
                this._viewport && (i = Object.assign({}, i, this._viewport));
                try {
                    h = this._api.getMenuButtonBoundingClientRect();
                } catch (e) {}
                this._artKey = _ ? "home-sea" : "map-bg-" + o;
                var l = _ ? s(i, h) : r(i, h, t.length), d = this._storage.loadSession(), u = d && a.getGame(d.game), c = t.map(function(e, t) {
                    return Object.assign({}, e, l.nodes[t], {
                        current: !!u && (_ ? u.stage === e.id : u.id === e.id)
                    });
                });
                this.setData({
                    layout: l,
                    nodes: c,
                    reduceMotion: !!e.settings.reduceMotion,
                    sound: e.settings.sound,
                    resume: u ? {
                        game: u.id,
                        title: u.title
                    } : null
                });
            },
            _loadArt: function() {
                var e = this, t = ++this._imageRequest, i = this._artKey;
                this.setData({
                    background: "",
                    loading: !0,
                    imageError: !1
                }), this._cache.resolveImage(i).then(function(i) {
                    e._alive && t === e._imageRequest && e.setData({
                        background: i,
                        loading: !1
                    });
                }).catch(function() {
                    e._alive && t === e._imageRequest && e.setData({
                        loading: !1,
                        imageError: !0
                    });
                });
            },
            _loadIslands: function() {
                var e = this, t = this._islandRequest = (this._islandRequest || 0) + 1;
                this.data.nodes.forEach(function(a) {
                    var s = a.id;
                    e._cache.resolveImage((_ ? "island-" : "map-") + s).then(function(a) {
                        if (e._alive && t === e._islandRequest) {
                            var r = Object.assign({}, e.data.islandErrors, i({}, s, !1));
                            e.setData({
                                islandImages: Object.assign({}, e.data.islandImages, i({}, s, a)),
                                islandErrors: r,
                                hasIslandError: Object.keys(r).some(function(e) {
                                    return r[e];
                                })
                            });
                        }
                    }).catch(function() {
                        e._alive && t === e._islandRequest && e.setData({
                            islandErrors: Object.assign({}, e.data.islandErrors, i({}, s, !0)),
                            hasIslandError: !0
                        });
                    });
                });
            },
            onIslandError: function(e) {
                if (this._alive) {
                    var t = e.currentTarget.dataset, a = t.id;
                    t.source === this.data.islandImages[a] && (this._cache.invalidateImage && this._cache.invalidateImage((_ ? "island-" : "map-") + a), 
                    this.setData({
                        islandImages: Object.assign({}, this.data.islandImages, i({}, a, "")),
                        islandErrors: Object.assign({}, this.data.islandErrors, i({}, a, !0)),
                        hasIslandError: !0
                    }));
                }
            },
            onRetry: function() {
                this._loadIslands(), this._loadArt();
            },
            onMapTouch: function(e) {
                var t = this;
                if (this._alive) {
                    var i = e.touches && e.touches[0] || e.detail;
                    if (i) {
                        var a = Number(void 0 === i.clientX ? i.x : i.clientX), s = Number(void 0 === i.clientY ? i.y : i.clientY);
                        if (Number.isFinite(a) && Number.isFinite(s)) {
                            var r = this.data.layout;
                            s < r.safeRect.y || s >= r.safeRect.y + r.safeRect.height || (clearTimeout(this._rippleTimer), 
                            this.setData({
                                ripples: [ {
                                    id: this._rippleId = (this._rippleId || 0) + 1,
                                    x: a,
                                    y: s
                                } ]
                            }), this._rippleTimer = setTimeout(function() {
                                t._alive && t.setData({
                                    ripples: []
                                });
                            }, 700));
                        }
                    }
                }
            },
            onImageError: function(e) {
                if (this._alive) {
                    var t = e && e.currentTarget && e.currentTarget.dataset.source;
                    t && t !== this.data.background || (this._cache.invalidateImage && this._cache.invalidateImage(this._artKey), 
                    this.setData({
                        background: "",
                        loading: !1,
                        imageError: !0
                    }));
                }
            },
            onNode: function(e) {
                var t, i, a, s = e.currentTarget.dataset.id;
                if (e.detail && Number.isFinite(e.detail.x) && Number.isFinite(e.detail.y)) {
                    var r = (t = this.data.nodes, i = e.detail.x, a = e.detail.y, 
                    t.find(function(e) {
                        return i >= e.x && i < e.x + e.width && a >= e.y && a < e.y + e.height;
                    }));
                    r && (s = r.id);
                }
                if (this.data.nodes.some(function(e) {
                    return e.id === s;
                })) {
                    var n = _ ? h(s) : "tables" === s ? "/pages-sense/pages/tables/index" : l(s, {
                        level: this.data.level
                    });
                    n && this._api.navigateTo({
                        url: n
                    });
                }
            },
            onMapBack: function() {
                for (var e = "function" == typeof getCurrentPages ? getCurrentPages() : [], t = "/pages-sense/pages/home/index", i = e.length - 2; i >= 0; i--) if (e[i].route === t.slice(1)) return void this._api.navigateBack({
                    delta: e.length - 1 - i
                });
                _ ? e.length > 1 ? this._api.navigateBack({
                    delta: 1
                }) : this._api.switchTab({
                    url: "/pages/index/index"
                }) : this._api.redirectTo({
                    url: t
                });
            },
            onResume: function() {
                this.data.resume && this._api.navigateTo({
                    url: l(this.data.resume.game, {
                        resume: !0
                    })
                });
            },
            onProgress: function() {
                this._api.navigateTo({
                    url: "/pages-sense/pages/progress/index"
                });
            },
            onSound: function() {
                this._storage.saveSettings({
                    sound: !this.data.sound
                }), this._refresh();
            },
            onLevel: function() {
                this.setData({
                    level: (this.data.level + 1) % 3
                });
            }
        };
    }
};