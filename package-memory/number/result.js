try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var e = require("../840CD226B0C3014FE26ABA215C570946.js");

Page({
    data: {
        scoreDigits: 0,
        failDigits: 0,
        successRounds: 0,
        durationSec: 0,
        difficultyName: "",
        shareTitle: "",
        sharePath: "",
        shareQuery: ""
    },
    onLoad: function(a) {
        var t = e.difficultyByKey(a.diff), i = parseInt(a.score, 10) || 0, r = parseInt(a.fail, 10) || 0, n = parseInt(a.rounds, 10) || 0, s = parseInt(a.dur, 10) || 0;
        this._diff = t.key, this._continueDigits = e.clampDigits(i || 3);
        var c = "from=share&diff=".concat(t.key, "&digits=").concat(i, "&score=").concat(i);
        this.setData({
            scoreDigits: i,
            failDigits: r,
            successRounds: n,
            durationSec: s,
            difficultyName: t.name,
            shareTitle: "我在记数训练达到了 ".concat(i, " 位，你能超过我吗？"),
            sharePath: "/package-memory/number/index?".concat(c),
            shareQuery: "".concat(c, "&fail=").concat(r, "&rounds=").concat(n, "&dur=").concat(s)
        }), wx.showShareMenu({
            withShareTicket: !0,
            menus: [ "shareAppMessage", "shareTimeline" ]
        });
    },
    continueChallenge: function() {
        wx.redirectTo({
            url: "/package-memory/number/game?difficulty=".concat(this._diff, "&digits=").concat(this._continueDigits)
        });
    },
    giveUp: function() {
        wx.redirectTo({
            url: "/package-memory/number/index"
        });
    },
    goRecord: function() {
        wx.navigateTo({
            url: "/package-memory/number/record"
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