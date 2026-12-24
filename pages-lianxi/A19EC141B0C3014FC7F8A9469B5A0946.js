module.exports = {
    ES001: {
        recordId: 799,
        id: "ES001",
        name: "24点（初级）",
        desc: "例题：全部为1-9的数字",
        showType: "20",
        rules: {
            range_item: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 799,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ES002: {
        recordId: 800,
        id: "ES002",
        name: "24点（中级）",
        desc: "例题：至少含一个10-13的数",
        showType: "20",
        rules: {
            range_item: [ {
                max: 13,
                min: 1
            }, {
                max: 13,
                min: 1
            }, {
                max: 13,
                min: 1
            }, {
                max: 13,
                min: 10
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 800,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ES003: {
        recordId: 801,
        id: "ES003",
        name: "24点（高级）",
        desc: "例题：随机取1-13的数字",
        showType: "20",
        rules: {
            range_item: [ {
                max: 13,
                min: 1
            }, {
                max: 13,
                min: 1
            }, {
                max: 13,
                min: 1
            }, {
                max: 13,
                min: 1
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 801,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    SD001: {
        recordId: 783,
        id: "SD001",
        name: "4宫格数独（初级）",
        desc: "例题：数独",
        showType: "12",
        rules: {
            result_range: {
                col: 2,
                row: 2,
                difficuty: 1
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 783,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    SD002: {
        recordId: 784,
        id: "SD002",
        name: "4宫格数独（中级）",
        desc: "例题：数独",
        showType: "12",
        rules: {
            result_range: {
                col: 2,
                row: 2,
                difficuty: 2
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 784,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    SD003: {
        recordId: 785,
        id: "SD003",
        name: "4宫格数独（高级）",
        desc: "例题：数独",
        showType: "12",
        rules: {
            result_range: {
                col: 2,
                row: 2,
                difficuty: 3
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 785,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    SD004: {
        recordId: 789,
        id: "SD004",
        name: "9宫格数独（初级）",
        desc: "例题：数独",
        showType: "12.1",
        rules: {
            result_range: {
                col: 3,
                row: 3,
                difficuty: 1
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 789,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    SD005: {
        recordId: 790,
        id: "SD005",
        name: "9宫格数独（中级）",
        desc: "例题：数独",
        showType: "12.1",
        rules: {
            result_range: {
                col: 3,
                row: 3,
                difficuty: 2
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 790,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    SD006: {
        recordId: 791,
        id: "SD006",
        name: "9宫格数独（高级）",
        desc: "例题：数独",
        showType: "12.1",
        rules: {
            result_range: {
                col: 3,
                row: 3,
                difficuty: 3
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 791,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    SD007: {
        recordId: 786,
        id: "SD007",
        name: "6宫格数独（初级）",
        desc: "例题：数独",
        showType: "12.2",
        rules: {
            result_range: {
                col: 3,
                row: 2,
                difficuty: 1
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 786,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    SD008: {
        recordId: 787,
        id: "SD008",
        name: "6宫格数独（中级）",
        desc: "例题：数独",
        showType: "12.2",
        rules: {
            result_range: {
                col: 3,
                row: 2,
                difficuty: 2
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 787,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    SD009: {
        recordId: 788,
        id: "SD009",
        name: "6宫格数独（高级）",
        desc: "例题：数独",
        showType: "12.2",
        rules: {
            result_range: {
                col: 3,
                row: 2,
                difficuty: 3
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 788,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ST003: {
        recordId: 792,
        id: "ST003",
        name: "舒尔特方格（3*3）",
        desc: "例题：舒尔特方格",
        showType: "22",
        rules: {
            result_range: {
                col: 3,
                row: 3
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 792,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ST004: {
        recordId: 793,
        id: "ST004",
        name: "舒尔特方格（4*4）",
        desc: "例题：舒尔特方格",
        showType: "22",
        rules: {
            result_range: {
                col: 4,
                row: 4
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 793,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ST005: {
        recordId: 794,
        id: "ST005",
        name: "舒尔特方格（5*5）",
        desc: "例题：舒尔特方格",
        showType: "22",
        rules: {
            result_range: {
                col: 5,
                row: 5
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 794,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ST006: {
        recordId: 795,
        id: "ST006",
        name: "舒尔特方格（6*6）",
        desc: "例题：舒尔特方格",
        showType: "22.1",
        rules: {
            result_range: {
                col: 6,
                row: 6
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 795,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ST007: {
        recordId: 796,
        id: "ST007",
        name: "舒尔特方格（7*7）",
        desc: "例题：舒尔特方格",
        showType: "22.1",
        rules: {
            result_range: {
                col: 7,
                row: 7
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 796,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ST008: {
        recordId: 797,
        id: "ST008",
        name: "舒尔特方格（8*8）",
        desc: "例题：舒尔特方格",
        showType: "22.1",
        rules: {
            result_range: {
                col: 8,
                row: 8
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 797,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ST009: {
        recordId: 798,
        id: "ST009",
        name: "舒尔特方格（9*9）",
        desc: "例题：舒尔特方格",
        showType: "22.1",
        rules: {
            result_range: {
                col: 9,
                row: 9
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 798,
        status: 1,
        gen: !0,
        ruleVersion: 1
    }
};