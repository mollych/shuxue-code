try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
require("../../@babel/runtime/helpers/Arrayincludes"), Page({
    onLoad: function(e) {
        var i = require("../03922D34B0C3014F65F4453317980946.js");
        !(e = i.normalizeRouteOptions(e)).engineVersion || [ "legacy-v1", "clock-v1" ].includes(e.engineVersion) ? wx.redirectTo({
            url: i.buildPracticeUrl("/pages-lianxi/shuxue/practice", {
                engineVersion: "clock-v1",
                grade: e.grade,
                num: e.num || 10,
                name: e.headerTitle || "认识钟表",
                seed: void 0 === e.seed ? require("../256B8731B0C3014F430DEF3686A80946.js").createSeed() : e.seed,
                faSheng: e.faSheng,
                queRen: e.queRen
            })
        }) : wx.showToast({
            title: "暂不支持这个练习版本",
            icon: "none"
        });
    }
});