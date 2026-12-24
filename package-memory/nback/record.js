try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var t = require("../../@babel/runtime/helpers/objectSpread2");

Page({
    data: {
        records: [],
        stats: {
            totalGames: 0,
            bestAccuracy: 0
        }
    },
    onShow: function() {
        this.loadRecords();
    },
    loadRecords: function() {
        var c = this, a = (wx.getStorageSync("memory_nback_records") || []).map(function(a) {
            return t(t({}, a), {}, {
                showTime: c.formatTime(a.createTime)
            });
        }), e = a.reduce(function(t, c) {
            return Math.max(t, c.accuracy || 0);
        }, 0);
        this.setData({
            records: a,
            stats: {
                totalGames: a.length,
                bestAccuracy: e
            }
        });
    },
    formatTime: function(t) {
        var c = new Date(t), a = c.getFullYear(), e = "".concat(c.getMonth() + 1).padStart(2, "0"), o = "".concat(c.getDate()).padStart(2, "0"), r = "".concat(c.getHours()).padStart(2, "0"), n = "".concat(c.getMinutes()).padStart(2, "0");
        return "".concat(a, "-").concat(e, "-").concat(o, " ").concat(r, ":").concat(n);
    },
    clearRecords: function() {
        var t = this;
        wx.showModal({
            title: "提示",
            content: "确定清空所有战绩吗？",
            success: function(c) {
                c.confirm && (wx.setStorageSync("memory_nback_records", []), t.loadRecords(), 
                wx.showToast({
                    title: "已清空",
                    icon: "success"
                }));
            }
        });
    }
});