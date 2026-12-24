try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var t = require("../../@babel/runtime/helpers/objectSpread2");

Page({
    data: {
        records: [],
        stats: {
            totalGames: 0,
            bestDigits: 0
        }
    },
    onShow: function() {
        this.loadRecords();
    },
    loadRecords: function() {
        var e = this, a = (wx.getStorageSync("memory_number_records") || []).map(function(a) {
            return t(t({}, a), {}, {
                showTime: e.formatTime(a.createTime)
            });
        }), o = a.reduce(function(t, e) {
            return Math.max(t, e.scoreDigits || 0);
        }, 0);
        this.setData({
            records: a,
            stats: {
                totalGames: a.length,
                bestDigits: o
            }
        });
    },
    formatTime: function(t) {
        var e = new Date(t), a = e.getFullYear(), o = "".concat(e.getMonth() + 1).padStart(2, "0"), c = "".concat(e.getDate()).padStart(2, "0"), r = "".concat(e.getHours()).padStart(2, "0"), s = "".concat(e.getMinutes()).padStart(2, "0");
        return "".concat(a, "-").concat(o, "-").concat(c, " ").concat(r, ":").concat(s);
    },
    clearRecords: function() {
        var t = this;
        wx.showModal({
            title: "提示",
            content: "确定清空所有战绩吗？",
            success: function(e) {
                e.confirm && (wx.setStorageSync("memory_number_records", []), t.loadRecords(), 
                wx.showToast({
                    title: "已清空",
                    icon: "success"
                }));
            }
        });
    }
});