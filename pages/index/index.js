// __DECOMP_FIX__: VM 裸名 require 转相对路径
(function () {
    try {
        if (typeof require === "function" && !require.__decompShim) {
            var __cr = require;
            var __shim = function (__path) {
                if (typeof __path === "string") {
                    if (__path === "crypto-js" || __path === "crypto-js.js") {
                        return __cr("./crypto-js.js");
                    }
                    if (__path.indexOf("/") < 0 && /\.js$/.test(__path)) {
                        return __cr("./" + __path);
                    }
                }
                return __cr.apply(this, arguments);
            };
            __shim.__decompShim = true;
            require = __shim;
        }
    } catch (__e) {}
})();

var MyNavigate = require("../../DF725460B0C3014FB9143C677E121946.js").MyNavigate;

// 首页入口卡片，按行分组（menuRows 二维数组，一行 2 张；wide:true 独占一行）
// 调整卡片顺序：直接调整下面 menuRows 中各行/各元素的位置即可
var MENU_ROWS = [
    [
        {
            id: "1",
            name: "一年级",
            kind: "practice",
            url: "/pages-lianxi/shuxue/list?id=1",
            subtitle: "加减",
            background: "#f5c544",
            image: "/static/images/zt.png",
            wide: false
        },
        {
            id: "2",
            name: "二年级",
            kind: "practice",
            url: "/pages-lianxi/shuxue/list?id=2",
            subtitle: "加减乘除",
            background: "#f07c5e",
            image: "/static/images/sd.png",
            wide: false
        }
    ],
    [
        {
            id: "3",
            name: "三年级",
            kind: "practice",
            url: "/pages-lianxi/shuxue/list?id=3",
            subtitle: "加减乘除",
            background: "#f2749b",
            image: "/static/images/zt.png",
            wide: false
        },
        {
            id: "4",
            name: "四年级",
            kind: "practice",
            url: "/pages-lianxi/shuxue/list?id=4",
            subtitle: "加减乘除",
            background: "#4bb8e8",
            image: "/static/images/sd.png",
            wide: false
        }
    ],
    [
        {
            id: "5",
            name: "五年级",
            kind: "practice",
            url: "/pages-lianxi/shuxue/list?id=5",
            subtitle: "分数小数",
            background: "#A374FC",
            image: "/static/images/zt.png",
            wide: false
        },
        {
            id: "6",
            name: "六年级",
            kind: "practice",
            url: "/pages-lianxi/shuxue/list?id=6",
            subtitle: "百分数方程",
            background: "#69B86B",
            image: "/static/images/sd.png",
            wide: false
        }
    ],
    [
        {
            id: "7",
            name: "专项",
            kind: "practice",
            url: "/pages-lianxi/shuxue/list?id=7",
            subtitle: "时钟与人民币",
            background: "#1CBBB4",
            image: "/static/images/sm.png",
            wide: false
        },
        {
            id: "8",
            name: "几何图形",
            kind: "practice",
            url: "/pages-lianxi/shuxue/list?id=8",
            subtitle: "正方形，长方形",
            background: "#62B6F5",
            image: "/static/images/ym.png",
            wide: false
        }
    ],
    [
        {
            id: "games",
            name: "益智游戏",
            kind: "game",
            url: "/package-game/index/index",
            subtitle: "数字游戏",
            background: "linear-gradient(45deg, #0081ff, #1cbbb4)",
            image: "",
            wide: true
        }
    ],
    [
        {
            id: "static",
            name: "数感启蒙",
            subtitle: "数数、加减与测量",
            kind: "legacy",
            url: "/pages-static/pages/index/index",
            background: "#1CBBB4",
            image: "/static/images/sm.png",
            wide: false,
            enabled: true
        },
        {
            id: "brain-practice",
            name: "启蒙智力练习",
            subtitle: "20项能力训练",
            kind: "game",
            url: "/package-brain/practice/index",
            background: "#62B6F5",
            image: "/static/images/ym.png",
            wide: false
        }
    ],
    [
        {
            id: "math-island",
            name: "数学奇妙岛",
            subtitle: "闯关探索，快乐学数学",
            kind: "game",
            url: "/pages-sense/pages/home/index",
            background: "#1CBBB4",
            image: "/static/images/sm.png",
            wide: false
        },
        {
            id: "0",
            name: "幼小衔接",
            kind: "practice",
            url: "/pages-lianxi/shuxue/list?id=0",
            subtitle: "加减",
            background: "#39b54a",
            image: "/static/images/ym.png",
            wide: false
        }
    ],
    [
        {
            id: "vertical",
            name: "竖式计算",
            kind: "legacy",
            url: "/pages/shushi-demo/shushi-demo",
            subtitle: "竖式计算，挑战高手",
            background: "linear-gradient(45deg, #0081ff, #1cbbb4)",
            image: "",
            wide: true
        }
    ]
];

Page({
    data: {
        subjects: [
            {
                id: "chinese",
                title: "语文",
                type: "app",
                appId: "wxc501ae2239fdde30",
                path: "pages/index/index"
            },
            {
                id: "math",
                title: "数学",
                current: true
            },
            {
                id: "english",
                title: "英语",
                type: "app",
                appId: "wxf7ee41b04a07cc7b",
                path: "pages/index/index"
            }
        ],
        menuRows: MENU_ROWS,
        showHomeAd: false
    },

    onShow: function () {
        this.setData({ showHomeAd: true });
        wx.setNavigationBarColor({
            frontColor: "#ffffff",
            backgroundColor: "#69B86B"
        });
    },

    onHide: function () {
        this.setData({ showHomeAd: false });
    },

    // 点击顶部学科入口：外部小程序跳转
    openSubject: function (e) {
        var subject = this.data.subjects[e.currentTarget.dataset.index];
        if (subject && subject.type === "app") {
            MyNavigate(subject);
        }
    },

    onShareAppMessage: function () {
        return { title: "口算数感天天练" };
    },

    onShareTimeline: function () {
        return { title: "口算数感天天练" };
    }
});
