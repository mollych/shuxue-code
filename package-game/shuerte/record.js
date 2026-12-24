try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var t = require("../../@babel/runtime/helpers/objectSpread2");

Page({
    data: {
        records: []
    },
    onShow: function() {
        this.loadRecords();
    },
    loadRecords: function() {
        var e = this, a = wx.getStorageSync("shuerte_records") || [];
        this.setData({
            records: a.map(function(a) {
                return t(t({}, a), {}, {
                    showTime: e.formatTime(a.ts)
                });
            })
        });
    },
    formatTime: function(t) {
        var e = new Date(t), a = e.getFullYear(), c = "".concat(e.getMonth() + 1).padStart(2, "0"), r = "".concat(e.getDate()).padStart(2, "0"), o = "".concat(e.getHours()).padStart(2, "0"), n = "".concat(e.getMinutes()).padStart(2, "0");
        return "".concat(a, "-").concat(c, "-").concat(r, " ").concat(o, ":").concat(n);
    },
    clearAll: function() {
        var t = this;
        wx.showModal({
            title: "提示",
            content: "确认清空舒尔特战绩吗？",
            success: function(e) {
                e.confirm && (wx.setStorageSync("shuerte_records", []), t.setData({
                    records: []
                }));
            }
        });
    }
});