try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
Page({
    onLoad: function() {
        wx.switchTab({
            url: "/pages/index/index"
        });
    }
});