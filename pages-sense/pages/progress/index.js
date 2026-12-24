try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var e = require("../../9B300E62B0C3014FFD5666654FFC0946.js"), t = require("../../D1C9B0D4B0C3014FB7AFD8D3C5201946.js").createStorage;

Page({
    data: {
        games: [],
        total: 0,
        explored: 0,
        sessions: 0,
        facts: 0,
        settings: {}
    },
    onLoad: function() {
        this._store = t(), this._refresh();
    },
    onShow: function() {
        this._store && this._refresh();
    },
    _refresh: function() {
        var t = this._store.load(), s = 0, n = 0, r = e.games.filter(function(e) {
            return t.games[e.id];
        }).map(function(e) {
            var r = t.games[e.id];
            return s += r.questions, n += r.sessions, Object.assign({}, e, r, {
                independentPercent: r.questions ? Math.round(r.independent / r.questions * 100) : 0
            });
        });
        this.setData({
            games: r,
            total: s,
            explored: r.length,
            sessions: n,
            facts: Object.keys(t.factVisits).length,
            settings: t.settings
        });
    },
    onSetting: function(e) {
        var t = {};
        t[e.currentTarget.dataset.key] = !!e.detail.value, this._store.saveSettings(t), 
        this._refresh();
    },
    onExport: function() {
        wx.setClipboardData({
            data: this._store.exportData()
        });
    },
    onClear: function() {
        var e = this;
        wx.showModal({
            title: "清空这台设备的探索记录？",
            content: "仅删除本子包的本地记录与设置，不影响原小程序其他数据。清空后无法恢复。",
            confirmText: "清空",
            confirmColor: "#B2775E",
            success: function(t) {
                t.confirm && (e._store.clear(), e._refresh());
            }
        });
    },
    onGame: function(e) {
        var t = require("../../A73256D6B0C3014FC1543ED1628F0946.js").gameUrl(e.currentTarget.dataset.id, {
            level: 0
        });
        t && wx.navigateTo({
            url: t
        });
    }
});