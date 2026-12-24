module.exports = {
    1: {
        recordId: 1,
        name: "四则运算",
        online: !0,
        questMode: [ {
            id: 0,
            mapConfig: {
                direction: "1",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "口算",
            titleCode: 1,
            modeId: "0",
            aliases: [ "口算" ],
            modeVersion: 1
        }, {
            group: "填空",
            id: 1,
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "2",
                verticalMode: "1",
                whichcond: ""
            },
            maxLines: 30,
            name: "填空",
            titleCode: 2,
            modeId: "mode-02",
            aliases: [ "填空" ],
            modeVersion: 1
        }, {
            group: "填空",
            id: 1,
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "2",
                verticalMode: "1",
                whichcond: 1
            },
            maxLines: 30,
            name: "填空一",
            titleCode: 2,
            modeId: "mode-03",
            aliases: [ "填空一" ],
            modeVersion: 1
        }, {
            group: "填空",
            id: 1,
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "2",
                verticalMode: "1",
                whichcond: 2
            },
            maxLines: 30,
            name: "填空二",
            titleCode: 2,
            modeId: "mode-04",
            aliases: [ "填空二" ],
            modeVersion: 1
        }, {
            id: 2,
            mapConfig: {
                inputType: "1",
                placeholdPos: "random"
            },
            maxLines: 30,
            name: "混合",
            titleCode: 2,
            modeId: "2",
            aliases: [ "混合" ],
            modeVersion: 1
        }, {
            id: 3,
            mapConfig: {
                inputType: "4",
                placeholdPos: "5"
            },
            maxLines: 7,
            name: "方程",
            titleCode: 35,
            modeId: "3",
            aliases: [ "方程" ],
            modeVersion: 1
        }, {
            group: "竖式",
            id: 4,
            mapConfig: {
                direction: "3",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "2"
            },
            maxLines: 5,
            name: "竖式一",
            titleCode: 3,
            modeId: "4",
            aliases: [ "竖式一" ],
            modeVersion: 1
        }, {
            group: "竖式",
            id: 5,
            mapConfig: {
                direction: "3",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "4"
            },
            maxLines: 5,
            name: "竖式二",
            titleCode: 3.1,
            modeId: "5",
            aliases: [ "竖式二" ],
            modeVersion: 1
        }, {
            group: "竖式",
            id: 6,
            mapConfig: {
                direction: "3",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "3"
            },
            maxLines: 5,
            name: "竖式三",
            titleCode: 3.2,
            modeId: "6",
            aliases: [ "竖式三" ],
            modeVersion: 1
        }, {
            group: "竖式",
            id: 7,
            mapConfig: {
                direction: "3",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 5,
            name: "竖式四",
            titleCode: 3.3,
            modeId: "7",
            aliases: [ "竖式四" ],
            modeVersion: 1
        }, {
            group: "竖式",
            id: 8,
            mapConfig: {
                direction: "3",
                inputType: "8",
                placeholdPos: "99",
                verticalMode: "5"
            },
            maxLines: 5,
            name: "竖式五",
            titleCode: 3.4,
            modeId: "8",
            aliases: [ "竖式五" ],
            modeVersion: 1
        } ],
        sort: 1,
        status: 1
    },
    2: {
        recordId: 14,
        name: "分与合",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "3",
                inputType: "3",
                placeholdPos: "random",
                verticalMode: "1"
            },
            maxLines: 9,
            name: "混合",
            titleCode: 7,
            modeId: "mode-01",
            aliases: [ "混合" ],
            modeVersion: 1
        }, {
            mapConfig: {
                direction: "1",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 8,
            name: "组合",
            titleCode: 7,
            modeId: "mode-02",
            aliases: [ "组合" ],
            modeVersion: 1
        }, {
            mapConfig: {
                direction: "1",
                inputType: "3",
                placeholdPos: "2",
                verticalMode: "1"
            },
            maxLines: 8,
            name: "分解",
            titleCode: 7,
            modeId: "mode-03",
            aliases: [ "分解" ],
            modeVersion: 1
        } ],
        sort: 14,
        status: 1
    },
    3: {
        recordId: 15,
        name: "认识钟表",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                timeDirection: 1
            },
            maxLines: 5,
            name: "求现在",
            titleCode: 8,
            modeId: "mode-01",
            aliases: [ "求现在" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                timeDirection: 2
            },
            maxLines: 5,
            name: "求过去",
            titleCode: 8,
            modeId: "mode-02",
            aliases: [ "求过去" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                timeDirection: 3
            },
            maxLines: 5,
            name: "求未来",
            titleCode: 8,
            modeId: "mode-03",
            aliases: [ "求未来" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "2",
                timeDirection: 1
            },
            maxLines: 5,
            name: "画指针",
            titleCode: 9,
            modeId: "mode-04",
            aliases: [ "画指针" ],
            modeVersion: 1
        } ],
        sort: 15,
        status: 1
    },
    5: {
        recordId: 16,
        name: "比大小",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "7",
                placeholdPos: "1"
            },
            maxLines: 30,
            name: "比大小",
            titleCode: 10,
            modeId: "mode-01",
            aliases: [ "比大小" ],
            modeVersion: 1
        } ],
        sort: 16,
        status: 1
    },
    6: {
        recordId: 23,
        name: "单位换算",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "1",
                placeholdPos: "random"
            },
            maxLines: 30,
            name: "混合",
            titleCode: 13,
            modeId: "mode-01",
            aliases: [ "混合" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "1",
                placeholdPos: "1"
            },
            maxLines: 30,
            name: "大换小",
            titleCode: 13,
            modeId: "mode-02",
            aliases: [ "大换小" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "1",
                placeholdPos: "2"
            },
            maxLines: 30,
            name: "小换大",
            titleCode: 13,
            modeId: "mode-03",
            aliases: [ "小换大" ],
            modeVersion: 1
        } ],
        sort: 23,
        status: 1
    },
    7: {
        recordId: 30,
        name: "相邻数",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "random"
            },
            maxLines: 20,
            name: "混合",
            titleCode: 15,
            modeId: "mode-01",
            aliases: [ "混合" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "2"
            },
            maxLines: 20,
            name: "填两边",
            titleCode: 15,
            modeId: "mode-02",
            aliases: [ "填两边" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "3"
            },
            maxLines: 20,
            name: "填中间",
            titleCode: 15,
            modeId: "mode-03",
            aliases: [ "填中间" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 20,
            name: "填一边",
            titleCode: 15,
            modeId: "mode-04",
            aliases: [ "填一边" ],
            modeVersion: 1
        } ],
        sort: 30,
        status: 1
    },
    8: {
        recordId: 32,
        name: "看图写数字",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                picType: "carton",
                placeholdPos: "1"
            },
            maxLines: 6,
            name: "卡通图",
            titleCode: 17,
            modeId: "mode-01",
            aliases: [ "卡通图" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                picType: "stick",
                placeholdPos: "2"
            },
            maxLines: 6,
            name: "木棒图",
            titleCode: 29,
            modeId: "mode-02",
            aliases: [ "木棒图" ],
            modeVersion: 1
        } ],
        sort: 32,
        status: 1
    },
    9: {
        recordId: 40,
        name: "读作写作",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 30,
            name: "读作",
            titleCode: 20,
            modeId: "mode-01",
            aliases: [ "读作" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "2"
            },
            maxLines: 30,
            name: "写作",
            titleCode: 21,
            modeId: "mode-02",
            aliases: [ "写作" ],
            modeVersion: 1
        } ],
        sort: 40,
        status: 1
    },
    10: {
        recordId: 42,
        name: "应用题",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 8,
            name: "应用题",
            titleCode: 60,
            modeId: "mode-01",
            aliases: [ "应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "add_sub"
            },
            maxLines: 8,
            name: "加减应用题",
            titleCode: 60,
            modeId: "mode-02",
            aliases: [ "加减应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "mul_div"
            },
            maxLines: 8,
            name: "乘除应用题",
            titleCode: 60,
            modeId: "mode-03",
            aliases: [ "乘除应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "multi"
            },
            maxLines: 8,
            name: "两步应用题",
            titleCode: 60,
            modeId: "mode-04",
            aliases: [ "两步应用题" ],
            modeVersion: 1
        } ],
        sort: 42,
        status: 1
    },
    11: {
        recordId: 43,
        name: "巧填符号",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "7",
                placeholdPos: "3"
            },
            maxLines: 30,
            name: "填符号",
            titleCode: 22,
            modeId: "mode-01",
            aliases: [ "填符号" ],
            modeVersion: 1
        } ],
        sort: 43,
        status: 1
    },
    12: {
        recordId: 44,
        name: "四宫数独",
        online: !1,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "3"
            },
            maxLines: 4,
            name: "填数字",
            titleCode: 23,
            modeId: "mode-01",
            aliases: [ "填数字" ],
            modeVersion: 1
        } ],
        sort: 44,
        status: 1
    },
    13: {
        recordId: 47,
        name: "百数表",
        online: !1,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "3"
            },
            maxLines: 5,
            name: "填数字",
            titleCode: 25,
            modeId: "mode-01",
            aliases: [ "填数字" ],
            modeVersion: 1
        } ],
        sort: 47,
        status: 1
    },
    14: {
        recordId: 48,
        name: "角的度量",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 6,
            name: "填度数",
            titleCode: 26,
            modeId: "mode-01",
            aliases: [ "填度数" ],
            modeVersion: 1
        } ],
        sort: 48,
        status: 1
    },
    15: {
        recordId: 49,
        name: "分数运算",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "1",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 15,
            name: "口算",
            titleCode: 1.1,
            modeId: "mode-01",
            aliases: [ "口算" ],
            modeVersion: 1
        }, {
            mapConfig: {
                direction: "2",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 7,
            name: "脱式",
            titleCode: 4,
            modeId: "mode-02",
            aliases: [ "脱式" ],
            modeVersion: 1
        } ],
        sort: 49,
        status: 1
    },
    16: {
        recordId: 53,
        name: "面积",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "2"
            },
            maxLines: 4,
            name: "求面积",
            titleCode: 32.1,
            modeId: "mode-01",
            aliases: [ "求面积" ],
            modeVersion: 1
        } ],
        sort: 53,
        status: 1
    },
    17: {
        recordId: 57,
        name: "比字题",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "1",
                placeholdPos: "1"
            },
            maxLines: 30,
            name: "填空",
            titleCode: 28,
            modeId: "mode-01",
            aliases: [ "填空" ],
            modeVersion: 1
        } ],
        sort: 57,
        status: 1
    },
    18: {
        recordId: 58,
        name: "动态应用题",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 8,
            name: "应用题",
            titleCode: 60,
            modeId: "mode-01",
            aliases: [ "应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "add_sub"
            },
            maxLines: 8,
            name: "加减应用题",
            titleCode: 60,
            modeId: "mode-02",
            aliases: [ "加减应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "mul_div"
            },
            maxLines: 8,
            name: "乘除应用题",
            titleCode: 60,
            modeId: "mode-03",
            aliases: [ "乘除应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "multi"
            },
            maxLines: 8,
            name: "两步应用题",
            titleCode: 60,
            modeId: "mode-04",
            aliases: [ "两步应用题" ],
            modeVersion: 1
        } ],
        sort: 58,
        status: 1
    },
    19: {
        recordId: 59,
        name: "十位个位的认识",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "1",
                placeholdPos: "1"
            },
            maxLines: 30,
            name: "填空",
            titleCode: 31,
            modeId: "mode-01",
            aliases: [ "填空" ],
            modeVersion: 1
        } ],
        sort: 59,
        status: 1
    },
    20: {
        recordId: 60,
        name: "24点",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "1",
                placeholdPos: "1"
            },
            maxLines: 15,
            name: "24点",
            titleCode: 36,
            modeId: "mode-01",
            aliases: [ "24点" ],
            modeVersion: 1
        } ],
        sort: 60,
        status: 1
    },
    21: {
        recordId: 61,
        name: "乘法口诀",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "2",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "口算",
            titleCode: 38,
            modeId: "mode-01",
            aliases: [ "口算" ],
            modeVersion: 1
        }, {
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "填空",
            titleCode: 38,
            modeId: "mode-02",
            aliases: [ "填空" ],
            modeVersion: 1
        } ],
        sort: 61,
        status: 1
    },
    22: {
        recordId: 62,
        name: "舒尔特方格",
        online: !1,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 3,
            name: "舒尔特",
            titleCode: 39,
            modeId: "mode-01",
            aliases: [ "舒尔特" ],
            modeVersion: 1
        } ],
        sort: 62,
        status: 1
    },
    23: {
        recordId: 64,
        name: "计时法转换",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "2",
                placeholdPos: "2"
            },
            maxLines: 30,
            name: "转24时",
            titleCode: 40,
            modeId: "mode-01",
            aliases: [ "转24时" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "2",
                placeholdPos: "1"
            },
            maxLines: 30,
            name: "转12时",
            titleCode: 41,
            modeId: "mode-02",
            aliases: [ "转12时" ],
            modeVersion: 1
        } ],
        sort: 64,
        status: 1
    },
    24: {
        recordId: 65,
        name: "立方体计数",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "1",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 5,
            name: "填空",
            titleCode: 43,
            modeId: "mode-01",
            aliases: [ "填空" ],
            modeVersion: 1
        } ],
        sort: 65,
        status: 1
    },
    25: {
        recordId: 66,
        name: "三视图",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "1",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 4,
            name: "填空",
            titleCode: 44,
            modeId: "mode-01",
            aliases: [ "填空" ],
            modeVersion: 1
        } ],
        sort: 66,
        status: 1
    },
    26: {
        recordId: 67,
        name: "近似数",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "2",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "填空",
            titleCode: 45,
            modeId: "mode-01",
            aliases: [ "填空" ],
            modeVersion: 1
        } ],
        sort: 67,
        status: 1
    },
    27: {
        recordId: 68,
        name: "比大小排序",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "2",
                verticalMode: "1"
            },
            maxLines: 15,
            name: "排序",
            titleCode: 46,
            modeId: "mode-01",
            aliases: [ "排序" ],
            modeVersion: 1
        } ],
        sort: 68,
        status: 1
    },
    1.1: {
        recordId: 2,
        name: "凑十法",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "4",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 5,
            name: "辅助格",
            titleCode: 5,
            modeId: "mode-01",
            aliases: [ "辅助格" ],
            modeVersion: 1
        }, {
            mapConfig: {
                direction: "1",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "口算",
            titleCode: 1,
            modeId: "mode-02",
            aliases: [ "口算" ],
            modeVersion: 1
        } ],
        sort: 2,
        status: 1
    },
    1.11: {
        recordId: 3,
        name: "借十法",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "4",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 5,
            name: "辅助格",
            titleCode: 5.1,
            modeId: "mode-01",
            aliases: [ "辅助格" ],
            modeVersion: 1
        }, {
            mapConfig: {
                direction: "1",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "口算",
            titleCode: 1,
            modeId: "mode-02",
            aliases: [ "口算" ],
            modeVersion: 1
        } ],
        sort: 3,
        status: 1
    },
    1.2: {
        recordId: 4,
        name: "两边算式填空",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "random",
                verticalMode: "1",
                whichcond: ""
            },
            maxLines: 30,
            name: "填空",
            titleCode: 2,
            modeId: "mode-01",
            aliases: [ "填空" ],
            modeVersion: 1
        } ],
        sort: 4,
        status: 1
    },
    1.21: {
        recordId: 5,
        name: "两边算式巧填符号",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "1",
                inputType: "7",
                placeholdPos: "3",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "填符号",
            titleCode: 22,
            modeId: "mode-01",
            aliases: [ "填符号" ],
            modeVersion: 1
        } ],
        sort: 5,
        status: 1
    },
    1.3: {
        recordId: 6,
        name: "平十法",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "4",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 5,
            name: "辅助格",
            titleCode: 6,
            modeId: "mode-01",
            aliases: [ "辅助格" ],
            modeVersion: 1
        }, {
            mapConfig: {
                direction: "1",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "口算",
            titleCode: 1,
            modeId: "mode-02",
            aliases: [ "口算" ],
            modeVersion: 1
        } ],
        sort: 6,
        status: 1
    },
    1.4: {
        recordId: 7,
        name: "加法交换律",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "1",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "填空",
            titleCode: 2,
            modeId: "mode-01",
            aliases: [ "填空" ],
            modeVersion: 1
        } ],
        sort: 7,
        status: 1
    },
    1.5: {
        recordId: 8,
        name: "三个数运算",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "1",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "口算",
            titleCode: 1,
            modeId: "mode-01",
            aliases: [ "口算" ],
            modeVersion: 1
        }, {
            group: "填空",
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "2",
                verticalMode: "1",
                whichcond: ""
            },
            maxLines: 30,
            name: "填空",
            titleCode: 2,
            modeId: "mode-02",
            aliases: [ "填空" ],
            modeVersion: 1
        }, {
            group: "填空",
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "2",
                verticalMode: "1",
                whichcond: 1
            },
            maxLines: 30,
            name: "填空一",
            titleCode: 2,
            modeId: "mode-03",
            aliases: [ "填空一" ],
            modeVersion: 1
        }, {
            group: "填空",
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "2",
                verticalMode: "1",
                whichcond: 2
            },
            maxLines: 30,
            name: "填空二",
            titleCode: 2,
            modeId: "mode-04",
            aliases: [ "填空二" ],
            modeVersion: 1
        }, {
            group: "填空",
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "2",
                verticalMode: "1",
                whichcond: 3
            },
            maxLines: 30,
            name: "填空三",
            titleCode: 2,
            modeId: "mode-05",
            aliases: [ "填空三" ],
            modeVersion: 1
        }, {
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "random",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "混合",
            titleCode: 2,
            modeId: "mode-06",
            aliases: [ "混合" ],
            modeVersion: 1
        }, {
            mapConfig: {
                direction: "1",
                inputType: "4",
                placeholdPos: "5",
                verticalMode: "1"
            },
            maxLines: 7,
            name: "方程",
            titleCode: 35,
            modeId: "mode-07",
            aliases: [ "方程" ],
            modeVersion: 1
        }, {
            mapConfig: {
                direction: "2",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 7,
            name: "脱式",
            titleCode: 4,
            modeId: "mode-08",
            aliases: [ "脱式" ],
            modeVersion: 1
        }, {
            group: "竖式",
            mapConfig: {
                direction: "3",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "4"
            },
            maxLines: 5,
            name: "竖式二",
            titleCode: 3.1,
            modeId: "mode-09",
            aliases: [ "竖式二" ],
            modeVersion: 1
        }, {
            group: "竖式",
            mapConfig: {
                direction: "3",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "3"
            },
            maxLines: 5,
            name: "竖式三",
            titleCode: 3.2,
            modeId: "mode-10",
            aliases: [ "竖式三" ],
            modeVersion: 1
        } ],
        sort: 8,
        status: 1
    },
    1.51: {
        recordId: 9,
        name: "简便运算",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "2",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 7,
            name: "脱式",
            titleCode: 4,
            modeId: "mode-01",
            aliases: [ "脱式" ],
            modeVersion: 1
        }, {
            group: "竖式",
            mapConfig: {
                direction: "3",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "4"
            },
            maxLines: 5,
            name: "竖式二",
            titleCode: 3.1,
            modeId: "mode-02",
            aliases: [ "竖式二" ],
            modeVersion: 1
        }, {
            group: "竖式",
            mapConfig: {
                direction: "3",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "3"
            },
            maxLines: 5,
            name: "竖式三",
            titleCode: 3.2,
            modeId: "mode-03",
            aliases: [ "竖式三" ],
            modeVersion: 1
        } ],
        sort: 9,
        status: 1
    },
    1.52: {
        recordId: 10,
        name: "新简便运算",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "2",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 7,
            name: "脱式",
            titleCode: 4,
            modeId: "mode-01",
            aliases: [ "脱式" ],
            modeVersion: 1
        }, {
            mapConfig: {
                direction: "1",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "口算",
            titleCode: 1,
            modeId: "mode-02",
            aliases: [ "口算" ],
            modeVersion: 1
        } ],
        sort: 10,
        status: 1
    },
    1.6: {
        recordId: 11,
        name: "填相同的数",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "1",
                inputType: "1",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "填空",
            titleCode: 2.1,
            modeId: "mode-01",
            aliases: [ "填空" ],
            modeVersion: 1
        } ],
        sort: 11,
        status: 1
    },
    1.7: {
        recordId: 12,
        name: "小数除法",
        online: !0,
        questMode: [ {
            mapConfig: {
                direction: "1",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 30,
            name: "口算",
            titleCode: 1,
            modeId: "mode-01",
            aliases: [ "口算" ],
            modeVersion: 1
        }, {
            group: "竖式",
            mapConfig: {
                direction: "3",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "2"
            },
            maxLines: 5,
            name: "竖式一",
            titleCode: 3,
            modeId: "mode-02",
            aliases: [ "竖式一" ],
            modeVersion: 1
        }, {
            group: "竖式",
            mapConfig: {
                direction: "3",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "4"
            },
            maxLines: 5,
            name: "竖式二",
            titleCode: 3.1,
            modeId: "mode-03",
            aliases: [ "竖式二" ],
            modeVersion: 1
        }, {
            group: "竖式",
            mapConfig: {
                direction: "3",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "3"
            },
            maxLines: 5,
            name: "竖式三",
            titleCode: 3.2,
            modeId: "mode-04",
            aliases: [ "竖式三" ],
            modeVersion: 1
        }, {
            group: "竖式",
            mapConfig: {
                direction: "3",
                inputType: "3",
                placeholdPos: "1",
                verticalMode: "1"
            },
            maxLines: 5,
            name: "竖式四",
            titleCode: 3.3,
            modeId: "mode-05",
            aliases: [ "竖式四" ],
            modeVersion: 1
        } ],
        sort: 12,
        status: 1
    },
    1.8: {
        recordId: 13,
        name: "方程题",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "4",
                placeholdPos: "5"
            },
            maxLines: 7,
            name: "解方程",
            titleCode: 35,
            modeId: "mode-01",
            aliases: [ "解方程" ],
            modeVersion: 1
        } ],
        sort: 13,
        status: 1
    },
    10.1: {
        recordId: 69,
        name: "一年级应用题",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 8,
            name: "应用题",
            titleCode: 60,
            modeId: "mode-01",
            aliases: [ "应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g1_add"
            },
            maxLines: 8,
            name: "求一共",
            titleCode: 60,
            modeId: "mode-02",
            aliases: [ "求一共" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g1_sub"
            },
            maxLines: 8,
            name: "求剩余",
            titleCode: 60,
            modeId: "mode-03",
            aliases: [ "求剩余" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g1_cmp"
            },
            maxLines: 8,
            name: "比多少与求部分",
            titleCode: 60,
            modeId: "mode-04",
            aliases: [ "比多少与求部分" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g1_chain"
            },
            maxLines: 8,
            name: "连加连减",
            titleCode: 60,
            modeId: "mode-05",
            aliases: [ "连加连减" ],
            modeVersion: 1
        } ],
        sort: 60,
        status: 1
    },
    10.2: {
        recordId: 70,
        name: "二年级应用题",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 8,
            name: "应用题",
            titleCode: 60,
            modeId: "mode-01",
            aliases: [ "应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g2_mul"
            },
            maxLines: 8,
            name: "乘法应用题",
            titleCode: 60,
            modeId: "mode-02",
            aliases: [ "乘法应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g2_div"
            },
            maxLines: 8,
            name: "除法应用题",
            titleCode: 60,
            modeId: "mode-03",
            aliases: [ "除法应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g2_addsub"
            },
            maxLines: 8,
            name: "加减应用题",
            titleCode: 60,
            modeId: "mode-04",
            aliases: [ "加减应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g2_two"
            },
            maxLines: 8,
            name: "两步应用题",
            titleCode: 60,
            modeId: "mode-05",
            aliases: [ "两步应用题" ],
            modeVersion: 1
        } ],
        sort: 60,
        status: 1
    },
    10.3: {
        recordId: 71,
        name: "三年级应用题",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 8,
            name: "应用题",
            titleCode: 60,
            modeId: "mode-01",
            aliases: [ "应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g3_mul"
            },
            maxLines: 8,
            name: "乘法应用题",
            titleCode: 60,
            modeId: "mode-02",
            aliases: [ "乘法应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g3_div"
            },
            maxLines: 8,
            name: "除法应用题",
            titleCode: 60,
            modeId: "mode-03",
            aliases: [ "除法应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g3_two"
            },
            maxLines: 8,
            name: "两步应用题",
            titleCode: 60,
            modeId: "mode-04",
            aliases: [ "两步应用题" ],
            modeVersion: 1
        } ],
        sort: 60,
        status: 1
    },
    10.4: {
        recordId: 72,
        name: "四年级应用题",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 8,
            name: "应用题",
            titleCode: 60,
            modeId: "mode-01",
            aliases: [ "应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g4_muldiv"
            },
            maxLines: 8,
            name: "乘除应用题",
            titleCode: 60,
            modeId: "mode-02",
            aliases: [ "乘除应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g4_addsub"
            },
            maxLines: 8,
            name: "加减应用题",
            titleCode: 60,
            modeId: "mode-03",
            aliases: [ "加减应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g4_two"
            },
            maxLines: 8,
            name: "两步应用题",
            titleCode: 60,
            modeId: "mode-04",
            aliases: [ "两步应用题" ],
            modeVersion: 1
        } ],
        sort: 60,
        status: 1
    },
    10.5: {
        recordId: 73,
        name: "五年级应用题",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 8,
            name: "应用题",
            titleCode: 60,
            modeId: "mode-01",
            aliases: [ "应用题" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g5_addsub"
            },
            maxLines: 8,
            name: "小数加减",
            titleCode: 60,
            modeId: "mode-02",
            aliases: [ "小数加减" ],
            modeVersion: 1
        }, {
            group: "知识点",
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                wordKind: "g5_muldiv"
            },
            maxLines: 8,
            name: "小数乘除",
            titleCode: 60,
            modeId: "mode-03",
            aliases: [ "小数乘除" ],
            modeVersion: 1
        } ],
        sort: 60,
        status: 1
    },
    12.1: {
        recordId: 45,
        name: "九宫数独",
        online: !1,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "3"
            },
            maxLines: 2.5,
            name: "填数字",
            titleCode: 24.1,
            modeId: "mode-01",
            aliases: [ "填数字" ],
            modeVersion: 1
        } ],
        sort: 45,
        status: 1
    },
    12.2: {
        recordId: 46,
        name: "六宫数独",
        online: !1,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "3"
            },
            maxLines: 3,
            name: "填数字",
            titleCode: 24,
            modeId: "mode-01",
            aliases: [ "填数字" ],
            modeVersion: 1
        } ],
        sort: 46,
        status: 1
    },
    15.1: {
        recordId: 50,
        name: "分数小数互转",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 15,
            name: "转小数",
            titleCode: 33,
            modeId: "mode-01",
            aliases: [ "转小数" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "2"
            },
            maxLines: 15,
            name: "转分数",
            titleCode: 33,
            modeId: "mode-02",
            aliases: [ "转分数" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "random"
            },
            maxLines: 15,
            name: "混合",
            titleCode: 33,
            modeId: "mode-03",
            aliases: [ "混合" ],
            modeVersion: 1
        } ],
        sort: 50,
        status: 1
    },
    15.2: {
        recordId: 51,
        name: "小数百分数改写",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 30,
            name: "小改百",
            titleCode: 33.1,
            modeId: "mode-01",
            aliases: [ "小改百" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "2"
            },
            maxLines: 30,
            name: "百改小",
            titleCode: 33.1,
            modeId: "mode-02",
            aliases: [ "百改小" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "random"
            },
            maxLines: 30,
            name: "混合",
            titleCode: 33.1,
            modeId: "mode-03",
            aliases: [ "混合" ],
            modeVersion: 1
        } ],
        sort: 51,
        status: 1
    },
    15.3: {
        recordId: 52,
        name: "分数百分数改写",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 15,
            name: "分改百",
            titleCode: 33.2,
            modeId: "mode-01",
            aliases: [ "分改百" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "2"
            },
            maxLines: 15,
            name: "百改分",
            titleCode: 33.2,
            modeId: "mode-02",
            aliases: [ "百改分" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "random"
            },
            maxLines: 15,
            name: "混合",
            titleCode: 33.2,
            modeId: "mode-03",
            aliases: [ "混合" ],
            modeVersion: 1
        } ],
        sort: 52,
        status: 1
    },
    16.1: {
        recordId: 54,
        name: "周长",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 4,
            name: "求周长",
            titleCode: 32,
            modeId: "mode-01",
            aliases: [ "求周长" ],
            modeVersion: 1
        } ],
        sort: 54,
        status: 1
    },
    16.2: {
        recordId: 55,
        name: "表面积",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "3"
            },
            maxLines: 4,
            name: "表面积",
            titleCode: 32.2,
            modeId: "mode-01",
            aliases: [ "表面积" ],
            modeVersion: 1
        } ],
        sort: 55,
        status: 1
    },
    16.3: {
        recordId: 56,
        name: "体积",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "4"
            },
            maxLines: 4,
            name: "求体积",
            titleCode: 32.3,
            modeId: "mode-01",
            aliases: [ "求体积" ],
            modeVersion: 1
        } ],
        sort: 56,
        status: 1
    },
    22.1: {
        recordId: 63,
        name: "舒尔特方格",
        online: !1,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 2.5,
            name: "舒尔特",
            titleCode: 39,
            modeId: "mode-01",
            aliases: [ "舒尔特" ],
            modeVersion: 1
        } ],
        sort: 63,
        status: 1
    },
    5.1: {
        recordId: 17,
        name: "最大能填几",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "1",
                placeholdPos: "2"
            },
            maxLines: 30,
            name: "填空",
            titleCode: 11,
            modeId: "fill",
            aliases: [ "填空" ],
            modeVersion: 1
        } ],
        sort: 17,
        status: 1
    },
    5.11: {
        recordId: 18,
        name: "最大能填几",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "8",
                placeholdPos: "2"
            },
            maxLines: 30,
            name: "填空",
            titleCode: 11,
            modeId: "fill",
            aliases: [ "填空" ],
            modeVersion: 1
        } ],
        sort: 18,
        status: 1
    },
    5.2: {
        recordId: 19,
        name: "最小能填几",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "1",
                placeholdPos: "2"
            },
            maxLines: 30,
            name: "填空",
            titleCode: 12,
            modeId: "fill",
            aliases: [ "填空" ],
            modeVersion: 1
        } ],
        sort: 19,
        status: 1
    },
    5.21: {
        recordId: 20,
        name: "最小能填几",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "8",
                placeholdPos: "2"
            },
            maxLines: 30,
            name: "填空",
            titleCode: 12,
            modeId: "fill",
            aliases: [ "填空" ],
            modeVersion: 1
        } ],
        sort: 20,
        status: 1
    },
    5.3: {
        recordId: 21,
        name: "分数比大小",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "7",
                placeholdPos: "1"
            },
            maxLines: 15,
            name: "比大小",
            titleCode: 10,
            modeId: "mode-01",
            aliases: [ "比大小" ],
            modeVersion: 1
        } ],
        sort: 21,
        status: 1
    },
    5.4: {
        recordId: 22,
        name: "分数约分",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 15,
            name: "约分",
            titleCode: 34,
            modeId: "mode-01",
            aliases: [ "约分" ],
            modeVersion: 1
        } ],
        sort: 22,
        status: 1
    },
    6.1: {
        recordId: 24,
        name: "人民币运算",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 30,
            name: "口算",
            titleCode: 14,
            modeId: "mode-01",
            aliases: [ "口算" ],
            modeVersion: 1
        } ],
        sort: 24,
        status: 1
    },
    6.2: {
        recordId: 25,
        name: "时间运算",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                unitKey: "cn"
            },
            maxLines: 30,
            name: "计算题",
            titleCode: 14,
            modeId: "mode-01",
            aliases: [ "计算题" ],
            modeVersion: 1
        } ],
        sort: 25,
        status: 1
    },
    6.3: {
        recordId: 26,
        name: "重量运算",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1",
                unitKey: "cn"
            },
            maxLines: 30,
            name: "计算题",
            titleCode: 14,
            modeId: "mode-01",
            aliases: [ "计算题" ],
            modeVersion: 1
        } ],
        sort: 26,
        status: 1
    },
    6.4: {
        recordId: 27,
        name: "长度运算",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 30,
            name: "口算",
            titleCode: 14,
            modeId: "mode-01",
            aliases: [ "口算" ],
            modeVersion: 1
        } ],
        sort: 27,
        status: 1
    },
    6.5: {
        recordId: 28,
        name: "面积运算",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 30,
            name: "口算",
            titleCode: 14,
            modeId: "mode-01",
            aliases: [ "口算" ],
            modeVersion: 1
        } ],
        sort: 28,
        status: 1
    },
    6.6: {
        recordId: 29,
        name: "体积运算",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 30,
            name: "口算",
            titleCode: 14,
            modeId: "mode-01",
            aliases: [ "口算" ],
            modeVersion: 1
        } ],
        sort: 29,
        status: 1
    },
    7.1: {
        recordId: 31,
        name: "找规律",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 20,
            name: "填数字",
            titleCode: 16,
            modeId: "mode-01",
            aliases: [ "填数字" ],
            modeVersion: 1
        } ],
        sort: 31,
        status: 1
    },
    8.1: {
        recordId: 33,
        name: "看图列式（加法）",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "5",
                layout: "qm",
                placeholdPos: "4"
            },
            maxLines: 6,
            name: "问号题",
            titleCode: 19,
            modeId: "mode-01",
            aliases: [ "问号题" ],
            modeVersion: 1
        } ],
        sort: 33,
        status: 1
    },
    8.2: {
        recordId: 34,
        name: "50",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                picType: "stick",
                placeholdPos: "2"
            },
            maxLines: 6,
            name: "木棒图",
            titleCode: 29,
            modeId: "mode-01",
            aliases: [ "木棒图" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                picType: "abacus",
                placeholdPos: "1"
            },
            maxLines: 6,
            name: "计数器",
            titleCode: 18,
            modeId: "mode-02",
            aliases: [ "计数器" ],
            modeVersion: 1
        } ],
        sort: 34,
        status: 1
    },
    8.3: {
        recordId: 35,
        name: "100以上",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                picType: "abacus",
                placeholdPos: "1"
            },
            maxLines: 6,
            name: "计数器",
            titleCode: 18,
            modeId: "mode-01",
            aliases: [ "计数器" ],
            modeVersion: 1
        } ],
        sort: 35,
        status: 1
    },
    8.4: {
        recordId: 36,
        name: "20",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                picType: "carton",
                placeholdPos: "1"
            },
            maxLines: 6,
            name: "卡通图",
            titleCode: 17,
            modeId: "mode-01",
            aliases: [ "卡通图" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                picType: "stick",
                placeholdPos: "2"
            },
            maxLines: 6,
            name: "木棒图",
            titleCode: 29,
            modeId: "mode-02",
            aliases: [ "木棒图" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                picType: "abacus",
                placeholdPos: "3"
            },
            maxLines: 6,
            name: "计数器",
            titleCode: 18,
            modeId: "mode-03",
            aliases: [ "计数器" ],
            modeVersion: 1
        } ],
        sort: 36,
        status: 1
    },
    8.5: {
        recordId: 37,
        name: "一图四式",
        online: !1,
        questMode: [ {
            mapConfig: {
                inputType: "6",
                placeholdPos: "4"
            },
            maxLines: 3,
            name: "列式",
            titleCode: 37,
            modeId: "mode-01",
            aliases: [ "列式" ],
            modeVersion: 1
        } ],
        sort: 37,
        status: 1
    },
    8.6: {
        recordId: 38,
        name: "计数器读作写作",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "2",
                picType: "abacus",
                placeholdPos: "9"
            },
            maxLines: 5,
            name: "计数器",
            titleCode: 18.1,
            modeId: "mode-01",
            aliases: [ "计数器" ],
            modeVersion: 1
        } ],
        sort: 38,
        status: 1
    },
    8.7: {
        recordId: 39,
        name: "看图列式（减法）",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "5",
                layout: "qm",
                placeholdPos: "4"
            },
            maxLines: 6,
            name: "问号题",
            titleCode: 19,
            modeId: "mode-01",
            aliases: [ "问号题" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "5",
                layout: "dash",
                placeholdPos: "4"
            },
            maxLines: 6,
            name: "虚线题",
            titleCode: 19,
            modeId: "mode-02",
            aliases: [ "虚线题" ],
            modeVersion: 1
        } ],
        sort: 39,
        status: 1
    },
    9.1: {
        recordId: 41,
        name: "计数器读作写作",
        online: !0,
        questMode: [ {
            mapConfig: {
                inputType: "3",
                placeholdPos: "1"
            },
            maxLines: 30,
            name: "读作",
            titleCode: 20,
            modeId: "mode-01",
            aliases: [ "读作" ],
            modeVersion: 1
        }, {
            mapConfig: {
                inputType: "3",
                placeholdPos: "2"
            },
            maxLines: 30,
            name: "写作",
            titleCode: 21,
            modeId: "mode-02",
            aliases: [ "写作" ],
            modeVersion: 1
        } ],
        sort: 41,
        status: 1
    }
};