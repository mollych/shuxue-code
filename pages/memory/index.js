Page({
    goNBack: function() {
        wx.navigateTo({
            url: "/package-memory/nback/index"
        });
    },
    goNumberMemory: function() {
        wx.navigateTo({
            url: "/package-memory/number/index"
        });
    },
    goShuerte: function() {
        wx.navigateTo({
            url: "/package-game/shuerte/index"
        });
    },
    goShudu: function() {
        wx.navigateTo({
            url: "/package-game/shudu/shudu"
        });
    },
    onShareAppMessage: function() {
        return {
            title: "记忆力训练"
        };
    },
    onShareTimeline: function() {
        return {
            title: "记忆力训练"
        };
    }
});