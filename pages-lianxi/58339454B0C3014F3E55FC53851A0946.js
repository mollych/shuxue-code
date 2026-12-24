module.exports = {
    Q1015: {
        recordId: 95,
        id: "Q1015",
        name: "分数比大小",
        desc: "例题：5/6>3/5",
        showType: "5.3",
        rules: [ {
            genId: 4,
            itemcount: 1,
            range_item: [ {
                max: 9,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ]
        }, {
            genId: 4,
            itemcount: 1,
            range_item: [ {
                max: 9,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ]
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 95,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1020: {
        recordId: 94,
        id: "Q1020",
        name: "分数比大小（同分母）",
        desc: "例题：5/6>3/6",
        showType: "5.3",
        rules: [ {
            genId: 4,
            itemcount: 1,
            range_item: [ {
                max: 9,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ]
        }, {
            genId: 4,
            samedown: "all",
            itemcount: 1,
            range_item: [ {
                max: 9,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ]
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 94,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1021: {
        recordId: 96,
        id: "Q1021",
        name: "几分之一比大小",
        desc: "例题：1/6>1/5",
        showType: "5.3",
        rules: [ {
            genId: 4,
            itemcount: 1,
            range_item: [ {
                max: 1,
                min: 1,
                down: {
                    max: 19,
                    min: 2
                }
            } ]
        }, {
            genId: 4,
            itemcount: 1,
            range_item: [ {
                max: 1,
                min: 1,
                down: {
                    max: 19,
                    min: 2
                }
            } ]
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 96,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6001: {
        recordId: 811,
        id: "Q6001",
        name: "分数乘以整数",
        desc: "例题：3/5×4=,3/4×5=",
        showType: "15",
        rules: {
            ismul: !0,
            itemcount: 2,
            range_mul: [ {
                max: 19,
                min: 1,
                down: {
                    max: 20,
                    min: 2
                }
            }, {
                max: 9,
                min: 2
            } ],
            requireInteger: !0
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 811,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6002: {
        recordId: 812,
        id: "Q6002",
        name: "分数乘以分数",
        desc: "例题：3/5×4/5=,3/4×5/6=",
        showType: "15",
        rules: {
            ismul: !0,
            itemcount: 2,
            range_mul: [ {
                max: 9,
                min: 1,
                down: {
                    max: 10,
                    min: 2
                }
            }, {
                max: 9,
                min: 1,
                down: {
                    max: 10,
                    min: 2
                }
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 812,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6003: {
        recordId: 814,
        id: "Q6003",
        name: "分数除以整数",
        desc: "例题：3/5÷4=,3/4÷6=",
        showType: "15",
        rules: {
            isdiv: !0,
            itemcount: 2,
            range_div: [ {
                max: 9,
                min: 1,
                down: {
                    max: 10,
                    min: 2
                }
            }, {
                max: 9,
                min: 1
            } ],
            requireInteger: !0
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 814,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6004: {
        recordId: 815,
        id: "Q6004",
        name: "分数除以分数",
        desc: "例题：3/5÷4/5=,3/4÷6/7=",
        showType: "15",
        rules: {
            isdiv: !0,
            itemcount: 2,
            range_div: [ {
                max: 9,
                min: 1,
                down: {
                    max: 10,
                    min: 2
                }
            }, {
                max: 9,
                min: 1,
                down: {
                    max: 10,
                    min: 2
                }
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 815,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6005: {
        recordId: 516,
        id: "Q6005",
        name: "分数加减法（同分母不化简）",
        desc: "例题：1/5+2/5=,1/4+3/4=",
        showType: "15",
        rules: {
            isadd: !0,
            issub: !0,
            samedown: "all",
            itemcount: 2,
            range_add: [ {
                max: 8,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            }, {
                max: 8,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ],
            range_sub: [ {
                max: 8,
                min: 2,
                down: {
                    max: 9,
                    min: 2
                }
            }, {
                max: 8,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 516,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6006: {
        recordId: 520,
        id: "Q6006",
        name: "分数的加减法",
        desc: "例题：1/5+2/7=",
        showType: "15",
        rules: {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 8,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            }, {
                max: 8,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ],
            range_sub: [ {
                max: 8,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            }, {
                max: 8,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 520,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6007: {
        recordId: 521,
        id: "Q6007",
        name: "分数的连加",
        desc: "例题：2/3+3/5+1/6=",
        showType: "15",
        rules: {
            isadd: !0,
            itemcount: 3,
            range_add: [ {
                max: 5,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            }, {
                max: 5,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 521,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6008: {
        recordId: 524,
        id: "Q6008",
        name: "分数的连乘",
        desc: "例题：2/3×3/5×1/6=",
        showType: "15",
        rules: {
            ismul: !0,
            itemcount: 3,
            range_mul: [ {
                max: 9,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            }, {
                max: 9,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 524,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6009: {
        recordId: 810,
        id: "Q6009",
        name: "常用分小互转",
        desc: "例题：1/5=0.2,3/4=0.75",
        showType: "15.1",
        rules: {
            genId: 1,
            itemcount: 1,
            forcePooling: !0
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 810,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6010: {
        recordId: 514,
        id: "Q6010",
        name: "分数约分",
        desc: "例题：5/25=1/5,12/16=3/4",
        showType: "5.4",
        rules: {
            genId: 2,
            itemcount: 1,
            range_item: [ {
                max: 18,
                min: 1,
                down: {
                    max: 19,
                    min: 2
                },
                times: [ 2, 3, 5, 7, 11, 13 ]
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 514,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6011: {
        recordId: 522,
        id: "Q6011",
        name: "分数的连减",
        desc: "例题：2/3-3/5-1/6=",
        showType: "15",
        rules: {
            issub: !0,
            itemcount: 3,
            range_sub: [ {
                max: 5,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            }, {
                max: 5,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 522,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6012: {
        recordId: 518,
        id: "Q6012",
        name: "分数连加（同分母不化简）",
        desc: "例题：1/5+2/5+1/5=",
        showType: "15",
        rules: {
            isadd: !0,
            samedown: "all",
            itemcount: 3,
            range_add: [ {
                max: 8,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            }, {
                max: 8,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 518,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6013: {
        recordId: 817,
        id: "Q6013",
        name: "小数乘以分数（积为小数）",
        desc: "例题：0.4×4/5=0.5",
        showType: "15",
        rules: {
            genId: 3,
            itemcount: 2,
            forcePooling: !0
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 817,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6014: {
        recordId: 519,
        id: "Q6014",
        name: "分数加减混合（同分母不化简）",
        desc: "例题：1/5+2/5=,1/4+3/4=",
        showType: "15",
        rules: {
            isadd: !0,
            issub: !0,
            diffOp: !0,
            samedown: "all",
            itemcount: 3,
            range_add: [ {
                max: 8,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            }, {
                max: 8,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ],
            range_sub: [ {
                max: 8,
                min: 2,
                down: {
                    max: 9,
                    min: 2
                }
            }, {
                max: 8,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 519,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6015: {
        recordId: 818,
        id: "Q6015",
        name: "小数与百分数改写",
        desc: "例题：0.5=50% 50%=0.5",
        showType: "15.2",
        rules: {
            genId: 4,
            itemcount: 1,
            forcePooling: !0
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 818,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6016: {
        recordId: 819,
        id: "Q6016",
        name: "分数与百分数改写",
        desc: "例题：1/2=50% 50%=1/2",
        showType: "15.3",
        rules: {
            genId: 5,
            itemcount: 1,
            forcePooling: !0
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 819,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6018: {
        recordId: 515,
        id: "Q6018",
        name: "分数带分数转换",
        desc: "例题：11/3=1/5,12/16=3/4",
        showType: "5.4",
        rules: {
            genId: 2,
            itemcount: 1,
            range_item: [ {
                max: 18,
                min: 1,
                down: {
                    max: 19,
                    min: 2
                },
                times: [ 2, 3, 5, 7, 11, 13 ]
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 515,
        status: 1,
        gen: !0,
        ruleVersion: 1,
        mixedNumber: !0
    },
    Q6019: {
        recordId: 523,
        id: "Q6019",
        name: "分数的加减混合",
        desc: "例题：2/3-3/5+1/6=",
        showType: "15",
        rules: {
            isadd: !0,
            issub: !0,
            diffOp: !0,
            itemcount: 3,
            range_add: [ {
                max: 5,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            }, {
                max: 5,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 523,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6020: {
        recordId: 813,
        id: "Q6020",
        name: "分数乘加乘减",
        desc: "例题：3/5×4/5+2/3=",
        showType: "15",
        rules: {
            isadd: !0,
            ismul: !0,
            issub: !0,
            diffOp: !0,
            itemcount: 3,
            range_mul: [ {
                max: 9,
                min: 1,
                down: {
                    max: 10,
                    min: 2
                }
            }, {
                max: 9,
                min: 1,
                down: {
                    max: 10,
                    min: 2
                }
            } ],
            similarOp: !0
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 813,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6021: {
        recordId: 816,
        id: "Q6021",
        name: "分数除加除减",
        desc: "例题：3/5÷4/5+1/3=",
        showType: "15",
        rules: {
            isadd: !0,
            isdiv: !0,
            issub: !0,
            diffOp: !0,
            itemcount: 3,
            range_div: [ {
                max: 9,
                min: 1,
                down: {
                    max: 10,
                    min: 2
                }
            }, {
                max: 9,
                min: 1,
                down: {
                    max: 10,
                    min: 2
                }
            } ],
            similarOp: !0
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 816,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q6022: {
        recordId: 517,
        id: "Q6022",
        name: "1减几分之几",
        desc: "例题：1-1/5=",
        showType: "15",
        rules: {
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 1,
                min: 1,
                down: {
                    max: 1,
                    min: 1
                }
            }, {
                max: 8,
                min: 1,
                down: {
                    max: 9,
                    min: 2
                }
            } ],
            requireInteger: !0
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 517,
        status: 1,
        gen: !0,
        ruleVersion: 1
    }
};