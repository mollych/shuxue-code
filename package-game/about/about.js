try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
Page({
    data: {
        windowWidth: 335,
        tip: null
    },
    onLoad: function(t) {
        var a = getApp();
        this.setData({
            windowWidth: .7 * (a.globalData.systeminfo.windowWidth - 20)
        });
    },
    onShow: function() {
        var t = this, a = getApp();
        wx.request({
            url: a.globalData.requestHost + "/tip",
            method: "GET",
            success: function(a) {
                201 === a.data.code && t.setData({
                    tip: {
                        title: a.data.result.title,
                        content: a.data.result.content
                    }
                });
            }
        });
    }
});