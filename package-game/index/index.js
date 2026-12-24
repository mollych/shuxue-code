try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
Page({
    data: {},
    onLoad: function(o) {
        wx.setNavigationBarColor({
            frontColor: "#ffffff",
            backgroundColor: "#1CCCFE",
            animation: {
                duration: 400,
                timingFunc: "easeIn"
            }
        });
    }
});