Component({
    options: {
        addGlobalClass: !0
    },
    data: {
        showTips: !0
    },
    lifetimes: {
        ready: function() {
            var s = this;
            wx.checkIsAddedToMyMiniProgram({
                success: function(t) {
                    t.added ? s.setData({
                        showTips: !1
                    }) : s.setData({
                        showTips: !0
                    });
                }
            });
        }
    },
    methods: {
        closeTips: function() {
            this.setData({
                showTips: !1
            });
        }
    }
});