module.exports = {
    C0003: {
        recordId: 673,
        id: "C0003",
        name: "长度单位换算",
        desc: "例题：1千米=( )米",
        showType: "6",
        rules: {
            type: "length",
            itemcount: 2,
            unitcount: 1,
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            selections: [ {
                cn: "千米",
                selected: !0
            }, {
                cn: "米",
                selected: !0
            }, {
                cn: "分米",
                selected: !1
            }, {
                cn: "厘米",
                selected: !1
            }, {
                cn: "毫米",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 10,
        carry: "",
        sort: 673,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    C0006: {
        recordId: 674,
        id: "C0006",
        name: "长度单位换算(复名数)",
        desc: "例题：1千米5米=( )米",
        showType: "6",
        rules: {
            type: "length",
            itemcount: 2,
            unitcount: 2,
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            selections: [ {
                cn: "千米",
                selected: !0
            }, {
                cn: "米",
                selected: !0
            }, {
                cn: "分米",
                selected: !1
            }, {
                cn: "厘米",
                selected: !1
            }, {
                cn: "毫米",
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 10,
        carry: "",
        sort: 674,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    C0007: {
        recordId: 676,
        id: "C0007",
        name: "长度单位计算(复名数)",
        desc: "例题：1米5分米+5米=( )米",
        showType: "6.4",
        rules: {
            type: "length",
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 90,
                min: 10
            }, {
                max: 90,
                min: 10
            } ],
            range_sub: [ {
                max: 90,
                min: 40
            }, {
                max: 90,
                min: 10
            } ],
            unitcount: 2,
            result_add: {
                max: 90,
                min: 40
            },
            result_sub: {
                max: 90,
                min: 10
            },
            selections: [ {
                cn: "千米",
                show: !1,
                selected: !1
            }, {
                cn: "米",
                selected: !0
            }, {
                cn: "分米",
                selected: !0
            }, {
                cn: "厘米",
                selected: !1
            }, {
                cn: "毫米",
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 10,
        carry: "",
        sort: 676,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    C0008: {
        recordId: 670,
        id: "C0008",
        name: "相邻长度单位换算",
        desc: "例题：1千米=( )米",
        showType: "6",
        rules: {
            type: "length",
            itemcount: 2,
            unitcount: 1,
            forceclose: "all",
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            selections: [ {
                cn: "千米",
                selected: !0
            }, {
                cn: "米",
                selected: !0
            }, {
                cn: "分米",
                selected: !1
            }, {
                cn: "厘米",
                selected: !1
            }, {
                cn: "毫米",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 10,
        carry: "",
        sort: 670,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    C0009: {
        recordId: 671,
        id: "C0009",
        name: "相邻长度单位换算(复名数)",
        desc: "例题：1千米5米=( )米",
        showType: "6",
        rules: {
            type: "length",
            itemcount: 2,
            unitcount: 2,
            forceclose: "all",
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            selections: [ {
                cn: "千米",
                selected: !0
            }, {
                cn: "米",
                selected: !0
            }, {
                cn: "分米",
                selected: !1
            }, {
                cn: "厘米",
                selected: !1
            }, {
                cn: "毫米",
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 10,
        carry: "",
        sort: 671,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    C0010: {
        recordId: 672,
        id: "C0010",
        name: "相邻长度单位换算(小数)",
        desc: "例题：1.5千米=( )米",
        showType: "6",
        rules: {
            type: "length",
            itemcount: 2,
            unitcount: 1,
            forceclose: "all",
            range_item: [ {
                max: 9,
                min: 0,
                point: {
                    max: 1,
                    min: 1
                }
            }, {
                max: 9,
                min: 1
            } ],
            selections: [ {
                cn: "千米",
                selected: !0
            }, {
                cn: "米",
                selected: !0
            }, {
                cn: "分米",
                selected: !1
            }, {
                cn: "厘米",
                selected: !1
            }, {
                cn: "毫米",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 10,
        carry: "",
        sort: 672,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    C0011: {
        recordId: 675,
        id: "C0011",
        name: "长度单位换算(小数)",
        desc: "例题：1.2千米=( )米",
        showType: "6",
        rules: {
            type: "length",
            itemcount: 2,
            unitcount: 1,
            range_item: [ {
                max: 9,
                min: 0,
                point: {
                    max: 1,
                    min: 1
                }
            }, {
                max: 9,
                min: 1
            } ],
            selections: [ {
                cn: "千米",
                selected: !0
            }, {
                cn: "米",
                selected: !0
            }, {
                cn: "分米",
                selected: !1
            }, {
                cn: "厘米",
                selected: !1
            }, {
                cn: "毫米",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 10,
        carry: "",
        sort: 675,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    M0001: {
        recordId: 682,
        id: "M0001",
        name: "面积的简单换算",
        desc: "例题：平方千米=( )平方米",
        showType: "6",
        rules: {
            type: "area",
            itemcount: 2,
            unitcount: 1,
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 999,
                min: 1
            } ],
            selections: [ {
                cn: "平方千米",
                selected: !0
            }, {
                cn: "公顷",
                selected: !0
            }, {
                cn: "平方米",
                selected: !1
            }, {
                cn: "平方分米",
                selected: !1
            }, {
                cn: "平方厘米",
                selected: !1
            }, {
                cn: "平方毫米",
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 15,
        carry: "",
        sort: 682,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    M0002: {
        recordId: 680,
        id: "M0002",
        name: "相邻面积单位的换算",
        desc: "例题：平方千米=( )平方米",
        showType: "6",
        rules: {
            type: "area",
            itemcount: 2,
            unitcount: 1,
            forceclose: "all",
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 999,
                min: 1
            } ],
            selections: [ {
                cn: "平方千米",
                selected: !0
            }, {
                cn: "公顷",
                selected: !0
            }, {
                cn: "平方米",
                selected: !1
            }, {
                cn: "平方分米",
                selected: !1
            }, {
                cn: "平方厘米",
                selected: !1
            }, {
                cn: "平方毫米",
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 15,
        carry: "",
        sort: 680,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    M0003: {
        recordId: 681,
        id: "M0003",
        name: "相邻面积单位的换算(小数)",
        desc: "例题：平方千米=( )平方米",
        showType: "6",
        rules: {
            type: "area",
            itemcount: 2,
            unitcount: 1,
            forceclose: "all",
            range_item: [ {
                max: 9,
                min: 0,
                point: {
                    max: 1,
                    min: 1
                }
            }, {
                max: 999,
                min: 1
            } ],
            selections: [ {
                cn: "平方千米",
                selected: !0
            }, {
                cn: "公顷",
                selected: !0
            }, {
                cn: "平方米",
                selected: !1
            }, {
                cn: "平方分米",
                selected: !1
            }, {
                cn: "平方厘米",
                selected: !1
            }, {
                cn: "平方毫米",
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 15,
        carry: "",
        sort: 681,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    M0004: {
        recordId: 683,
        id: "M0004",
        name: "面积的简单换算(小数)",
        desc: "例题：平方千米=( )平方米",
        showType: "6",
        rules: {
            type: "area",
            itemcount: 2,
            unitcount: 1,
            range_item: [ {
                max: 9,
                min: 0,
                point: {
                    max: 1,
                    min: 1
                }
            }, {
                max: 999,
                min: 1
            } ],
            selections: [ {
                cn: "平方千米",
                selected: !0
            }, {
                cn: "公顷",
                selected: !0
            }, {
                cn: "平方米",
                selected: !1
            }, {
                cn: "平方分米",
                selected: !1
            }, {
                cn: "平方厘米",
                selected: !1
            }, {
                cn: "平方毫米",
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 15,
        carry: "",
        sort: 683,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0001: {
        recordId: 642,
        id: "R0001",
        name: "人民币换算(单名数)",
        desc: "例题：5元=( )角,2角=( )分",
        showType: "6",
        rules: {
            type: "money",
            itemcount: 2,
            unitcount: 1,
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 59,
                min: 1
            } ],
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 642,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0002: {
        recordId: 631,
        id: "R0002",
        name: "不进退位运算(单币种)",
        desc: "例题：3角+1角=( )角",
        showType: "6.1",
        rules: {
            type: "money",
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            range_sub: [ {
                max: 9,
                min: 4
            }, {
                max: 9,
                min: 1
            } ],
            unitcount: 1,
            result_add: {
                max: 9,
                min: 4
            },
            result_sub: {
                max: 9,
                min: 1
            },
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 631,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0003: {
        recordId: 632,
        id: "R0003",
        name: "进退位运算(单币种)",
        desc: "例题：3角+8角=( )元( )角",
        showType: "6.1",
        rules: {
            type: "money",
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            range_sub: [ {
                max: 19,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            unitcount: 1,
            result_add: {
                max: 20,
                min: 10
            },
            result_sub: {
                max: 9,
                min: 1
            },
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 632,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0004: {
        recordId: 633,
        id: "R0004",
        name: "相加不进位运算(双币种)",
        desc: "例题：1元3角+2元3角=( )元( )角",
        showType: "6.1",
        rules: {
            type: "money",
            carry: "no",
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 89,
                min: 10
            }, {
                max: 89,
                min: 10
            } ],
            unitcount: 2,
            result_add: {
                max: 99,
                min: 20
            },
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 633,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0005: {
        recordId: 634,
        id: "R0005",
        name: "相加进位运算(双币种)",
        desc: "例题：1元3角+2元8角=( )元( )角",
        showType: "6.1",
        rules: {
            type: "money",
            carry: "yes",
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 89,
                min: 10
            }, {
                max: 89,
                min: 10
            } ],
            unitcount: 2,
            result_add: {
                max: 99,
                min: 20
            },
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 634,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0006: {
        recordId: 635,
        id: "R0006",
        name: "相减不退位运算(双币种)",
        desc: "例题：3元3角-2元1角=( )元( )角",
        showType: "6.1",
        rules: {
            type: "money",
            issub: !0,
            borrow: "no",
            itemcount: 2,
            range_sub: [ {
                max: 99,
                min: 10
            }, {
                max: 99,
                min: 10
            } ],
            unitcount: 2,
            result_sub: {
                max: 89,
                min: 10
            },
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 635,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0007: {
        recordId: 636,
        id: "R0007",
        name: "相减退位运算(双币种)",
        desc: "例题：5元3角-2元6角=( )元( )角",
        showType: "6.1",
        rules: {
            type: "money",
            issub: !0,
            borrow: "yes",
            itemcount: 2,
            range_sub: [ {
                max: 99,
                min: 10
            }, {
                max: 99,
                min: 10
            } ],
            unitcount: 2,
            result_sub: {
                max: 89,
                min: 10
            },
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 636,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0008: {
        recordId: 637,
        id: "R0008",
        name: "加减运算(双币种)",
        desc: "例题：1元3角+2元3角=( )元( )角",
        showType: "6.1",
        rules: {
            type: "money",
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 99,
                min: 10
            }, {
                max: 99,
                min: 10
            } ],
            range_sub: [ {
                max: 99,
                min: 10
            }, {
                max: 99,
                min: 10
            } ],
            unitcount: 2,
            result_add: {
                max: 99,
                min: 10
            },
            result_sub: {
                max: 99,
                min: 10
            },
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 637,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0009: {
        recordId: 638,
        id: "R0009",
        name: "几元加几角",
        desc: "例题：1元+3角=( )元( )角",
        showType: "6.1",
        rules: {
            type: "money",
            isadd: !0,
            strategy: "lft",
            itemcount: 2,
            range_add: [ {
                max: 90,
                min: 10,
                ten: "all"
            }, {
                max: 9,
                min: 1
            } ],
            unitcount: 2,
            result_add: {
                max: 99,
                min: 10,
                ten: "no"
            },
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ],
            convertcond: !0
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 638,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0010: {
        recordId: 639,
        id: "R0010",
        name: "几元减几角",
        desc: "例题：1元-3角=( )角",
        showType: "6.1",
        rules: {
            type: "money",
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 99,
                min: 10,
                ten: "all"
            }, {
                max: 9,
                min: 1
            } ],
            unitcount: 2,
            result_sub: {
                max: 90,
                min: 10,
                ten: "no"
            },
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 639,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0011: {
        recordId: 640,
        id: "R0011",
        name: "几元几角加几角",
        desc: "例题：1元2角+3角=( )元( )角",
        showType: "6.1",
        rules: {
            type: "money",
            isadd: !0,
            strategy: "lft",
            itemcount: 2,
            range_add: [ {
                max: 90,
                min: 10
            }, {
                max: 9,
                min: 1
            } ],
            unitcount: 2,
            result_add: {
                max: 99,
                min: 10
            },
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ],
            convertcond: !0
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 640,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0012: {
        recordId: 641,
        id: "R0012",
        name: "几元几角减几角",
        desc: "例题：2元1角-3角=( )角",
        showType: "6.1",
        rules: {
            type: "money",
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 99,
                min: 10
            }, {
                max: 9,
                min: 1
            } ],
            unitcount: 2,
            result_sub: {
                max: 90,
                min: 10
            },
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 641,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0013: {
        recordId: 644,
        id: "R0013",
        name: "人民币换算(小数)",
        desc: "例题：5.2元=( )角,2.1角=( )分",
        showType: "6",
        rules: {
            type: "money",
            itemcount: 2,
            unitcount: 1,
            range_item: [ {
                max: 9,
                min: 0,
                point: {
                    max: 1,
                    min: 1
                }
            } ],
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 644,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0020: {
        recordId: 643,
        id: "R0020",
        name: "人民币换算(复名数)",
        desc: "例题：5元6角=( )角",
        showType: "6",
        rules: {
            type: "money",
            itemcount: 2,
            unitcount: 2,
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 59,
                min: 1
            } ],
            selections: [ {
                cn: "元",
                selected: !0
            }, {
                cn: "角",
                selected: !0
            }, {
                cn: "分",
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 643,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    S0001: {
        recordId: 651,
        id: "S0001",
        name: "时间单位换算",
        desc: "例题：9分=( )毫秒",
        showType: "6",
        rules: {
            type: "time",
            itemcount: 2,
            unitcount: 1,
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 59,
                min: 1
            } ],
            selections: [ {
                cn: "时",
                selected: !0
            }, {
                cn: "分",
                selected: !0
            }, {
                cn: "秒",
                selected: !1
            }, {
                cn: "毫秒",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 651,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    S0002: {
        recordId: 648,
        id: "S0002",
        name: "相邻时间单位换算",
        desc: "例题：9分=( )秒",
        showType: "6",
        rules: {
            type: "time",
            itemcount: 2,
            unitcount: 1,
            forceclose: "all",
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 59,
                min: 1
            } ],
            selections: [ {
                cn: "时",
                selected: !0
            }, {
                cn: "分",
                selected: !0
            }, {
                cn: "秒",
                selected: !1
            }, {
                cn: "毫秒",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 648,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    S0005: {
        recordId: 649,
        id: "S0005",
        name: "相邻时间单位换算(复名数)",
        desc: "例题：9分50秒=( )秒",
        showType: "6",
        rules: {
            type: "time",
            itemcount: 2,
            unitcount: 2,
            forceclose: "all",
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 59,
                min: 1
            } ],
            selections: [ {
                cn: "时",
                selected: !0
            }, {
                cn: "分",
                selected: !0
            }, {
                cn: "秒",
                selected: !1
            }, {
                cn: "毫秒",
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 649,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    S0006: {
        recordId: 652,
        id: "S0006",
        name: "时间单位换算(复名数)",
        desc: "例题：9分50秒=( )毫秒",
        showType: "6",
        rules: {
            type: "time",
            itemcount: 2,
            unitcount: 2,
            forceclose: "no",
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 59,
                min: 1
            } ],
            selections: [ {
                cn: "时",
                selected: !0
            }, {
                cn: "分",
                selected: !0
            }, {
                cn: "秒",
                selected: !1
            }, {
                cn: "毫秒",
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 652,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    S0007: {
        recordId: 654,
        id: "S0007",
        name: "时间单位计算",
        desc: "例题：9分+4分=( )",
        showType: "6.2",
        rules: {
            type: "time",
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 60,
                min: 5
            }, {
                max: 60,
                min: 5
            } ],
            range_sub: [ {
                max: 60,
                min: 5
            }, {
                max: 60,
                min: 5
            } ],
            unitcount: 1,
            forceclose: "no",
            result_add: {
                max: 60,
                min: 10
            },
            result_sub: {
                max: 60,
                min: 10
            },
            selections: [ {
                cn: "时",
                selected: !0
            }, {
                cn: "分",
                selected: !0
            }, {
                cn: "秒",
                selected: !1
            }, {
                cn: "毫秒",
                show: !1,
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 654,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    S0008: {
        recordId: 655,
        id: "S0008",
        name: "时间单位计算(复名数)",
        desc: "例题：9分50秒+4分20秒=( )",
        showType: "6.2",
        rules: {
            type: "time",
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 600,
                min: 60
            }, {
                max: 600,
                min: 60
            } ],
            range_sub: [ {
                max: 600,
                min: 60
            }, {
                max: 600,
                min: 60
            } ],
            unitcount: 2,
            result_add: {
                max: 600,
                min: 120
            },
            result_sub: {
                max: 600,
                min: 120
            },
            selections: [ {
                cn: "时",
                selected: !0
            }, {
                cn: "分",
                selected: !0
            }, {
                cn: "秒",
                selected: !1
            }, {
                cn: "毫秒",
                show: !1,
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 655,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    S0009: {
        recordId: 650,
        id: "S0009",
        name: "相邻时间单位换算(小数)",
        desc: "例题：9.2分=( )秒",
        showType: "6",
        rules: {
            type: "time",
            itemcount: 2,
            unitcount: 1,
            forceclose: "all",
            range_item: [ {
                max: 9,
                min: 0,
                point: {
                    max: 1,
                    min: 1
                }
            }, {
                max: 59,
                min: 1
            } ],
            selections: [ {
                cn: "时",
                selected: !0
            }, {
                cn: "分",
                selected: !0
            }, {
                cn: "秒",
                selected: !1
            }, {
                cn: "毫秒",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 650,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    S0010: {
        recordId: 653,
        id: "S0010",
        name: "时间单位换算(小数)",
        desc: "例题：9分=( )毫秒",
        showType: "6",
        rules: {
            type: "time",
            itemcount: 2,
            unitcount: 1,
            range_item: [ {
                max: 9,
                min: 0,
                point: {
                    max: 1,
                    min: 1
                }
            }, {
                max: 59,
                min: 1
            } ],
            selections: [ {
                cn: "时",
                selected: !0
            }, {
                cn: "分",
                selected: !0
            }, {
                cn: "秒",
                selected: !1
            }, {
                cn: "毫秒",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 653,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    T0001: {
        recordId: 165,
        id: "T0001",
        name: "认识钟表（整点）",
        desc: "例题：钟表题",
        showType: "3",
        rules: {
            hours: {
                max: 12,
                min: 1
            },
            minutes: {
                max: 0,
                min: 0
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 165,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    T0002: {
        recordId: 166,
        id: "T0002",
        name: "认识钟表（半点）",
        desc: "例题：钟表题",
        showType: "3",
        rules: {
            hours: {
                max: 12,
                min: 1
            },
            minutes: {
                max: 30,
                min: 30
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 166,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    T0003: {
        recordId: 173,
        id: "T0003",
        name: "认识钟表",
        desc: "例题：钟表题",
        showType: "3",
        rules: {
            hours: {
                max: 12,
                min: 1
            },
            minutes: {
                max: 59,
                min: 0
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 173,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    T0004: {
        recordId: 167,
        id: "T0004",
        name: "认识钟表（15分）",
        desc: "例题：钟表题",
        showType: "3",
        rules: {
            hours: {
                max: 12,
                min: 1
            },
            minutes: {
                in: [ 0, 15, 30, 45 ],
                max: 59,
                min: 0
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 167,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    T0005: {
        recordId: 168,
        id: "T0005",
        name: "认识钟表（10分）",
        desc: "例题：钟表题",
        showType: "3",
        rules: {
            hours: {
                max: 12,
                min: 1
            },
            minutes: {
                in: [ 0, 10, 20, 30, 40, 50 ],
                max: 59,
                min: 0
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 168,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    T0006: {
        recordId: 169,
        id: "T0006",
        name: "认识钟表（5分）",
        desc: "例题：钟表题",
        showType: "3",
        rules: {
            hours: {
                max: 12,
                min: 1
            },
            minutes: {
                in: [ 0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55 ],
                max: 59,
                min: 0
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 169,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    T0007: {
        recordId: 171,
        id: "T0007",
        name: "认识钟表（几时50几分）",
        desc: "例题：钟表题",
        showType: "3",
        rules: {
            hours: {
                max: 12,
                min: 1
            },
            minutes: {
                max: 59,
                min: 50
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 171,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    T0008: {
        recordId: 172,
        id: "T0008",
        name: "认识钟表（几时几分）",
        desc: "例题：钟表题",
        showType: "3",
        rules: {
            hours: {
                max: 12,
                min: 1
            },
            minutes: {
                max: 10,
                min: 0
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 172,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    T0009: {
        recordId: 170,
        id: "T0009",
        name: "认识钟表（几时55分）",
        desc: "例题：钟表题",
        showType: "3",
        rules: {
            hours: {
                max: 12,
                min: 1
            },
            minutes: {
                max: 55,
                min: 55
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 170,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    T1001: {
        recordId: 164,
        id: "T1001",
        name: "计时法转换",
        desc: "例题：09:08=上午 9:08",
        showType: "23",
        rules: {
            itemcount: 2,
            range_item: [ 1 ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 4,
        carry: "",
        sort: 164,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    V0001: {
        recordId: 689,
        id: "V0001",
        name: "体积容积的单位换算",
        desc: "例题：m³=( )dm³",
        showType: "6",
        rules: {
            type: "volume",
            itemcount: 2,
            unitcount: 1,
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 999,
                min: 1
            } ],
            selections: [ {
                cn: "m³",
                selected: !0
            }, {
                cn: "dm³",
                selected: !0
            }, {
                cn: "L",
                selected: !1
            }, {
                cn: "cm³",
                selected: !1
            }, {
                cn: "mL",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 10,
        carry: "",
        sort: 689,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    V0002: {
        recordId: 687,
        id: "V0002",
        name: "相邻体积容积单位的换算",
        desc: "例题：m³=( )dm³",
        showType: "6",
        rules: {
            type: "volume",
            itemcount: 2,
            unitcount: 1,
            forceclose: "all",
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 999,
                min: 1
            } ],
            selections: [ {
                cn: "m³",
                selected: !0
            }, {
                cn: "dm³",
                selected: !0
            }, {
                cn: "L",
                selected: !1
            }, {
                cn: "cm³",
                selected: !1
            }, {
                cn: "mL",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 10,
        carry: "",
        sort: 687,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    V0003: {
        recordId: 688,
        id: "V0003",
        name: "相邻体积容积单位的换算(小数)",
        desc: "例题：m³=( )dm³",
        showType: "6",
        rules: {
            type: "volume",
            itemcount: 2,
            unitcount: 1,
            forceclose: "all",
            range_item: [ {
                max: 9,
                min: 0,
                point: {
                    max: 1,
                    min: 1
                }
            }, {
                max: 999,
                min: 1
            } ],
            selections: [ {
                cn: "m³",
                selected: !0
            }, {
                cn: "dm³",
                selected: !0
            }, {
                cn: "L",
                selected: !1
            }, {
                cn: "cm³",
                selected: !1
            }, {
                cn: "mL",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 10,
        carry: "",
        sort: 688,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    V0004: {
        recordId: 690,
        id: "V0004",
        name: "体积容积的单位换算(小数)",
        desc: "例题：5.2m³=( )dm³",
        showType: "6",
        rules: {
            type: "volume",
            itemcount: 2,
            unitcount: 1,
            range_item: [ {
                max: 9,
                min: 0,
                point: {
                    max: 1,
                    min: 1
                }
            }, {
                max: 999,
                min: 1
            } ],
            selections: [ {
                cn: "m³",
                selected: !0
            }, {
                cn: "dm³",
                selected: !0
            }, {
                cn: "L",
                selected: !1
            }, {
                cn: "cm³",
                selected: !1
            }, {
                cn: "mL",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 10,
        carry: "",
        sort: 690,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Z0001: {
        recordId: 662,
        id: "Z0001",
        name: "重量单位换算",
        desc: "例题：1t=( )kg,5千克=( )克",
        showType: "6",
        rules: {
            type: "weight",
            itemcount: 2,
            unitcount: 1,
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 999,
                min: 1
            } ],
            selections: [ {
                cn: "吨",
                selected: !0
            }, {
                cn: "千克",
                selected: !0
            }, {
                cn: "克",
                selected: !1
            }, {
                cn: "毫克",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 662,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Z0002: {
        recordId: 664,
        id: "Z0002",
        name: "重量单位换算(复名数)",
        desc: "例题：1吨5千克=( )千克",
        showType: "6",
        rules: {
            type: "weight",
            itemcount: 2,
            unitcount: 2,
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 999,
                min: 1
            } ],
            selections: [ {
                cn: "吨",
                selected: !0
            }, {
                cn: "千克",
                selected: !0
            }, {
                cn: "克",
                selected: !1
            }, {
                cn: "毫克",
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 664,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Z0003: {
        recordId: 665,
        id: "Z0003",
        name: "重量单位计算",
        desc: "例题：1t=( )kg,5千克=( )克",
        showType: "6.3",
        rules: {
            type: "weight",
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            range_sub: [ {
                max: 9,
                min: 4
            }, {
                max: 9,
                min: 1
            } ],
            unitcount: 1,
            result_add: {
                max: 9,
                min: 4
            },
            result_sub: {
                max: 9,
                min: 1
            },
            selections: [ {
                cn: "吨",
                selected: !0
            }, {
                cn: "千克",
                selected: !0
            }, {
                cn: "克",
                selected: !1
            }, {
                cn: "毫克",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 665,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Z0004: {
        recordId: 666,
        id: "Z0004",
        name: "重量单位计算(复名数)",
        desc: "例题：1t=( )kg,5千克=( )克",
        showType: "6.3",
        rules: {
            type: "weight",
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 9e3,
                min: 1e3,
                pow: 2
            }, {
                max: 9e3,
                min: 1e3
            } ],
            range_sub: [ {
                max: 9e3,
                min: 4e3,
                pow: 2
            }, {
                max: 9e3,
                min: 1e3
            } ],
            unitcount: 2,
            result_add: {
                max: 9e3,
                min: 4e3,
                pow: 2
            },
            result_sub: {
                max: 9e3,
                min: 1e3,
                pow: 2
            },
            selections: [ {
                cn: "吨",
                selected: !0
            }, {
                cn: "千克",
                selected: !0
            }, {
                cn: "克",
                selected: !1
            }, {
                cn: "毫克",
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 666,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Z0005: {
        recordId: 659,
        id: "Z0005",
        name: "相邻重量单位换算(单名数)",
        desc: "例题：1t=( )kg,5千克=( )克",
        showType: "6",
        rules: {
            type: "weight",
            itemcount: 2,
            unitcount: 1,
            forceclose: "all",
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 999,
                min: 1
            } ],
            selections: [ {
                cn: "吨",
                selected: !0
            }, {
                cn: "千克",
                selected: !0
            }, {
                cn: "克",
                selected: !1
            }, {
                cn: "毫克",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 659,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Z0006: {
        recordId: 660,
        id: "Z0006",
        name: "相邻重量单位换算(复名数)",
        desc: "例题：1吨5千克=( )千克",
        showType: "6",
        rules: {
            type: "weight",
            itemcount: 2,
            unitcount: 2,
            forceclose: "all",
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 999,
                min: 1
            } ],
            selections: [ {
                cn: "吨",
                selected: !0
            }, {
                cn: "千克",
                selected: !0
            }, {
                cn: "克",
                selected: !1
            }, {
                cn: "毫克",
                selected: !1
            } ]
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 660,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Z0007: {
        recordId: 661,
        id: "Z0007",
        name: "相邻重量单位换算(小数)",
        desc: "例题：1.5t=( )kg,5千克=( )克",
        showType: "6",
        rules: {
            type: "weight",
            itemcount: 2,
            unitcount: 1,
            forceclose: "all",
            range_item: [ {
                max: 9,
                min: 0,
                point: {
                    max: 1,
                    min: 1
                }
            } ],
            selections: [ {
                cn: "吨",
                selected: !0
            }, {
                cn: "千克",
                selected: !0
            }, {
                cn: "克",
                selected: !1
            }, {
                cn: "毫克",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 661,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Z0009: {
        recordId: 663,
        id: "Z0009",
        name: "重量单位换算(小数)",
        desc: "例题：1.5t=( )kg,5.2千克=( )克",
        showType: "6",
        rules: {
            type: "weight",
            itemcount: 2,
            unitcount: 1,
            range_item: [ {
                max: 9,
                min: 0,
                point: {
                    max: 1,
                    min: 1
                }
            } ],
            selections: [ {
                cn: "吨",
                selected: !0
            }, {
                cn: "千克",
                selected: !0
            }, {
                cn: "克",
                selected: !1
            }, {
                cn: "毫克",
                selected: !1
            } ]
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 663,
        status: 1,
        gen: !0,
        ruleVersion: 1
    }
};