module.exports = {
    phraseFor: function(t) {
        var e = {
            zero: "这里一个也没有，数量是零。",
            intro: "点亮每颗星星",
            question: "一共有几颗？",
            recount: "我们再数一数",
            guide: "跟着小手，点一点",
            next: "太棒了，数对啦！"
        }, r = e[t] || "";
        return "target" === t && (r = "点亮" + (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).target + "颗星星"), 
        /^target_(?:[0-9]|10)$/.test(t) && (r = "点亮" + t.slice(7) + "颗星星"), /^correct_(?:[0-9]|10)$/.test(t) && (r = e.next), 
        {
            text: r
        };
    }
};