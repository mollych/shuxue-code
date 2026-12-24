try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
Page({
    data: {},
    onLoad: function(n) {
        wx.setNavigationBarColor({
            frontColor: "#ffffff",
            backgroundColor: "#58C7F7"
        });
    },
    onReady: function() {},
    onShow: function() {},
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {
        return {
            title: "24点数学口算游戏",
            path: "/pages/index/index",
            imageUrl: "http://mmbiz.qpic.cn/mmbiz_jpg/pYlKxHMxWnSQNwTI29MSiacynSMGLdaRB0CFfsYPWxWFEzXRuiaK0rrV8e3EF4NYr6WzNWG82T9iaEiaCibwRYF1OIQ/0"
        };
    },
    onButtonTap: function(n) {
        if ("btnBack" === n.currentTarget.id) getCurrentPages().length > 1 ? wx.navigateBack() : wx.switchTab({
            url: "/pages/index/index"
        });
    }
});