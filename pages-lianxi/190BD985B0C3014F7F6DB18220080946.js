var e = [ {
    id: "static",
    name: "数感启蒙",
    subtitle: "数数、加减与测量",
    kind: "legacy",
    url: "/pages-static/pages/index/index",
    background: "#1CBBB4",
    image: "/static/images/sm.png",
    wide: !1
}, {
    id: "brain-practice",
    name: "启蒙智力练习",
    subtitle: "20项能力训练",
    kind: "game",
    url: "/package-brain/practice/index",
    background: "#62B6F5",
    image: "/static/images/ym.png",
    wide: !1
}, {
    id: "0",
    name: "幼小衔接",
    kind: "practice",
    url: "/pages-lianxi/shuxue/list?id=0",
    groupIds: [ "math:count", "math:exam", "math:four", "math:tenone", "math:read", "math:depart", "math:compare", "math:bi", "math:queue", "math:laws", "math:approx", "math:ops", "math:max", "math:min", "size:coujie", "size:easy", "size:function", "size:newwords" ],
    subtitle: "加减",
    background: "#39b54a",
    image: "/static/images/ym.png",
    wide: !1
}, {
    id: "1",
    name: "一年级",
    kind: "practice",
    url: "/pages-lianxi/shuxue/list?id=1",
    groupIds: [ "size:grade1" ],
    entryIds: [ "6493a2a8819ce829d3095575" ],
    subtitle: "加减",
    background: "#FDB93E",
    image: "/static/images/zt.png",
    wide: !1
}, {
    id: "2",
    name: "二年级",
    kind: "practice",
    url: "/pages-lianxi/shuxue/list?id=2",
    groupIds: [ "size:grade2" ],
    entryIds: [ "6493b6b809e298c7909d759f" ],
    subtitle: "加减乘除",
    background: "#1CBBB4",
    image: "/static/images/sd.png",
    wide: !1
}, {
    id: "3",
    name: "三年级",
    kind: "practice",
    url: "/pages-lianxi/shuxue/list?id=3",
    groupIds: [ "size:grade3" ],
    entryIds: [ "6493b6db28064a40107a6d40" ],
    subtitle: "加减乘除",
    background: "#62B6F5",
    image: "/static/images/zt.png",
    wide: !1
}, {
    id: "4",
    name: "四年级",
    kind: "practice",
    url: "/pages-lianxi/shuxue/list?id=4",
    groupIds: [ "size:grade4" ],
    entryIds: [ "6493b6eae1a35c14d57a79e8" ],
    subtitle: "加减乘除",
    background: "#f78675",
    image: "/static/images/sd.png",
    wide: !1
}, {
    id: "5",
    name: "五年级",
    kind: "practice",
    url: "/pages-lianxi/shuxue/list?id=5",
    groupIds: [ "size:grade5" ],
    entryIds: [ "6493b6f828064a40107a786e" ],
    subtitle: "分数小数",
    background: "#A374FC",
    image: "/static/images/zt.png",
    wide: !1
}, {
    id: "6",
    name: "六年级",
    kind: "practice",
    url: "/pages-lianxi/shuxue/list?id=6",
    groupIds: [ "size:grade6" ],
    entryIds: [],
    subtitle: "百分数方程",
    background: "#69B86B",
    image: "/static/images/sd.png",
    wide: !1
}, {
    id: "7",
    name: "专项",
    kind: "practice",
    url: "/pages-lianxi/shuxue/list?id=7",
    groupIds: [ "clock:clock", "money:moneyCal", "money:moneyTrans", "money:moneyCompare", "exchange:money", "exchange:time", "exchange:weight", "exchange:length", "exchange:area", "exchange:volume" ],
    subtitle: "时钟与人民币",
    background: "#1CBBB4",
    image: "/static/images/sm.png",
    wide: !1
}, {
    id: "8",
    name: "几何图形",
    kind: "practice",
    url: "/pages-lianxi/shuxue/list?id=8",
    groupIds: [ "graph:jiao", "graph:zhouchang", "graph:mianji", "graph:bmianji", "graph:tiji", "graph:cube" ],
    subtitle: "正方形，长方形",
    background: "#62B6F5",
    image: "/static/images/ym.png",
    wide: !1
}, {
    id: "games",
    name: "益智游戏",
    kind: "game",
    url: "/package-game/index/index",
    subtitle: "数字游戏",
    background: "linear-gradient(45deg, #0081ff, #1cbbb4)",
    image: "",
    wide: !0
}, {
    id: "pinyin",
    name: "拼音发音天天练",
    kind: "external",
    appId: "wxc501ae2239fdde30",
    path: "/pages/index/index",
    subtitle: "学拼音，学识字，学古诗",
    background: "linear-gradient(45deg, #39b54a, #8dc63f)",
    image: "",
    wide: !0
}, {
    id: "english",
    name: "单词天天练",
    kind: "external",
    appId: "wx82a847695fb16be6",
    path: "/pages/index/index",
    subtitle: "学英语，背单词（英语启蒙）",
    background: "linear-gradient(45deg, #0081ff, #1cbbb4)",
    image: "",
    wide: !0
}, {
    id: "vertical",
    name: "竖式计算",
    kind: "legacy",
    url: "/pages/shushi-demo/shushi-demo",
    subtitle: "竖式计算，挑战高手",
    background: "linear-gradient(45deg, #0081ff, #1cbbb4)",
    image: "",
    wide: !0
} ];

require("./E2201B55B0C3014F84467352AB190946.js")(e), module.exports = {
    menu: e,
    getHomeMenu: function() {
        return JSON.parse(JSON.stringify(e));
    }
};