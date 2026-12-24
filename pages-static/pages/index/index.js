try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
var e = require("../../../@babel/runtime/helpers/objectSpread2");

Page({
    data: {
        tabletColumns: 4,
        lists: [ {
            title: "第一阶段，数字基础",
            heading: "和数字交朋友",
            step: "01",
            theme: "mint",
            ts: "3—4岁参考 · 数一数、比一比，认识数与量",
            con: [ {
                tip: "数字和数量",
                icon: "objects",
                urlcon: "/pages-static/pages/num_obj/num_obj"
            }, {
                tip: "数数有几个",
                icon: "count",
                urlcon: "/pages-static/pages/count/count"
            }, {
                tip: "比比谁更多",
                icon: "compare",
                urlcon: "/pages-static/pages/big_or_small/big_or_small"
            }, {
                tip: "找缺少的数",
                icon: "fill",
                urlcon: "/pages-static/pages/shuzitiankong/shuzitiankong"
            } ]
        }, {
            title: "比一比，量一量",
            step: "✦",
            theme: "measure",
            ts: "动手探索 · 比长短、量长度、称轻重",
            con: [ {
                tip: "比比谁更长",
                art: "/pages-static/pages/measure/art/compare.svg",
                urlcon: "/pages-static/pages/measure/index?mode=compare"
            }, {
                tip: "积木量一量",
                art: "/pages-static/pages/measure/art/blocks.svg",
                urlcon: "/pages-static/pages/measure/index?mode=blocks"
            }, {
                tip: "尺子量一量",
                art: "/pages-static/pages/measure/art/ruler.svg",
                urlcon: "/pages-static/pages/measure/index?mode=ruler"
            }, {
                tip: "天平称一称",
                art: "/pages-static/pages/measure/art/scale.svg",
                urlcon: "/pages-static/pages/measure/index?mode=scale"
            } ]
        }, {
            title: "身边的数学",
            step: "☀",
            theme: "life",
            ts: "动手探索 · 倒水、拼图、拨钟、买东西",
            con: [ {
                tip: "小小倒水员",
                art: "/assets/learning-icons/pour.svg",
                urlcon: "/package-life/play/index?mode=capacity"
            }, {
                tip: "图形拼一拼",
                art: "/assets/learning-icons/quilt.svg",
                urlcon: "/package-life/play/index?mode=shape"
            }, {
                tip: "我的一天",
                icon: "clock",
                urlcon: "/package-life/play/index?mode=clock"
            }, {
                tip: "小小商店",
                icon: "money",
                urlcon: "/package-life/play/index?mode=shop"
            } ]
        }, {
            title: "第二阶段，10以内加减法",
            heading: "发现加减的乐趣",
            step: "02",
            theme: "apricot",
            ts: "4—5岁参考 · 分一分、合一合，探索10以内加减",
            con: [ {
                tip: "看图学加法",
                icon: "add",
                urlcon: "/pages-static/pages/addition/addition"
            }, {
                tip: "看图学减法",
                icon: "subtract",
                urlcon: "/pages-static/pages/subtraction/subtraction"
            }, {
                tip: "数的分解",
                icon: "split",
                urlcon: "/pages-static/pages/shufenjie/shufenjie"
            }, {
                tip: "数的合成",
                icon: "merge",
                urlcon: "/pages-static/pages/shuhecheng/shuhecheng"
            }, {
                tip: "五以内的加法",
                icon: "add-five",
                urlcon: "/pages-static/pages/addInFive/addInFive"
            }, {
                tip: "五以内的减法",
                icon: "subtract-five",
                urlcon: "/pages-static/pages/subtractionInFive/subtractionInFive"
            }, {
                tip: "十以内的加法",
                icon: "add-ten",
                urlcon: "/pages-static/pages/addInTen/addInTen"
            }, {
                tip: "十以内的减法",
                icon: "subtract-ten",
                urlcon: "/pages-static/pages/subtractionInTen/subtractionInTen"
            } ]
        }, {
            title: "第三阶段，20以内加减法",
            heading: "解锁加减小妙招",
            step: "03",
            theme: "sky",
            ts: "5—8岁参考 · 凑十、破十，练习20以内加减",
            con: [ {
                tip: "十的分解",
                icon: "split-ten",
                urlcon: "/pages-static/pages/tenFenjie/tenFenjie"
            }, {
                tip: "十加减个位数",
                icon: "ten-arithmetic",
                urlcon: "/pages-static/pages/tenJiajian/tenJiajian"
            }, {
                tip: "凑十法",
                icon: "make-ten",
                urlcon: "/pages-static/pages/tenCou/tenCou"
            }, {
                tip: "平十法",
                icon: "bridge-ten",
                urlcon: "/pages-static/pages/tenPing/tenPing"
            }, {
                tip: "破十法",
                icon: "break-ten",
                urlcon: "/pages-static/pages/tenPo/tenPo"
            }, {
                tip: "二十以内加减",
                icon: "twenty-arithmetic",
                urlcon: "/pages-static/pages/ershijiajian/ershijiajian"
            } ]
        }, {
            title: "认识时间",
            hidden: !0,
            step: "04",
            theme: "sky",
            ts: "（适合5-6岁小朋友）",
            con: [ {
                tip: "整点",
                icon: "clock",
                urlcon: "/pages-static/pages/clock/clock?type=1"
            }, {
                tip: "半点",
                icon: "clock",
                urlcon: "/pages-static/pages/clock/clock?type=2"
            }, {
                tip: "刻钟",
                icon: "clock",
                urlcon: "/pages-static/pages/clock/clock?type=3"
            }, {
                tip: "随机时间",
                icon: "clock",
                urlcon: "/pages-static/pages/clock/clock?type=4"
            } ]
        }, {
            title: "认识人民币",
            hidden: !0,
            step: "05",
            theme: "mint",
            ts: "（适合5-6岁小朋友）",
            con: [ {
                tip: "票样金额",
                icon: "money",
                urlcon: "/pages-static/pages/money/money_1/money_1"
            }, {
                tip: "金额票样",
                icon: "money",
                urlcon: "/pages-static/pages/money/money_2/money_2"
            }, {
                tip: "单位换算",
                icon: "convert",
                urlcon: "/pages-static/pages/money/money_3/money_3"
            }, {
                tip: "小小营业员",
                icon: "money",
                urlcon: "/pages-static/pages/money/money_4/money_4"
            } ]
        } ].map(function(t) {
            return e(e({}, t), {}, {
                tabletRows: Math.ceil(t.con.length / 4)
            });
        })
    },
    toTeach: function(e) {
        wx.navigateTo({
            url: e.currentTarget.dataset.url
        });
    },
    onShareAppMessage: function() {
        return {
            title: "一起数一数、量一量，发现生活中的数学",
            path: "pages-static/pages/index/index"
        };
    },
    onShareTimeline: function() {
        return {
            title: "一起数一数、量一量，发现生活中的数学",
            path: "pages-static/pages/index/index"
        };
    }
});