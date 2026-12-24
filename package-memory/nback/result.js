try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var e = require("../4EC636E3B0C3014F28A05EE47D370946.js");

Page({
    data: {
        accuracy: 0,
        correct: 0,
        total: 0,
        durationSec: 0,
        levelName: "",
        nValue: 1,
        shareTitle: "",
        sharePath: "",
        shareQuery: ""
    },
    onLoad: function(a) {
        var t = e.levelByKey(a.level), c = e.normalizeN(parseInt(a.n, 10) || t.suggestN), r = parseInt(a.acc, 10) || 0, n = parseInt(a.correct, 10) || 0, o = parseInt(a.total, 10) || 0, i = parseInt(a.dur, 10) || 0;
        this._levelKey = t.key, this._n = c;
        var s = "from=share&level=".concat(t.key, "&n=").concat(c, "&acc=").concat(r);
        this.setData({
            accuracy: r,
            correct: n,
            total: o,
            durationSec: i,
            levelName: t.name,
            nValue: c,
            shareTitle: "我完成了 ".concat(c, "-back（").concat(r, "%），敢来挑战吗？"),
            sharePath: "/package-memory/nback/index?".concat(s),
            shareQuery: "".concat(s, "&correct=").concat(n, "&total=").concat(o, "&dur=").concat(i)
        }), wx.showShareMenu({
            withShareTicket: !0,
            menus: [ "shareAppMessage", "shareTimeline" ]
        });
    },
    continueChallenge: function() {
        wx.redirectTo({
            url: "/package-memory/nback/game?level=".concat(this._levelKey, "&n=").concat(this._n)
        });
    },
    giveUp: function() {
        wx.redirectTo({
            url: "/package-memory/nback/index"
        });
    },
    goRecord: function() {
        wx.navigateTo({
            url: "/package-memory/nback/record"
        });
    },
    onShareTap: function() {
        wx.showToast({
            title: "已打开分享面板",
            icon: "none"
        });
    },
    onShareAppMessage: function() {
        return {
            title: this.data.shareTitle,
            path: this.data.sharePath
        };
    },
    onShareTimeline: function() {
        return {
            title: this.data.shareTitle,
            query: this.data.shareQuery
        };
    }
});