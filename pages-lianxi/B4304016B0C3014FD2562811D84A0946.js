module.exports = {
    A001: {
        recordId: 7,
        id: "A001",
        name: "接近几百",
        desc: "例题：598≈(  )",
        showType: "26",
        rules: {
            type: "hundred"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 7,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    A002: {
        recordId: 8,
        id: "A002",
        name: "接近几千",
        desc: "例题：2789≈(  )",
        showType: "26",
        rules: {
            type: "thousand"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 8,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    A003: {
        recordId: 9,
        id: "A003",
        name: "生活中的近似数",
        desc: "例题：妈妈买了一台价值6788的电脑，约（ ）元",
        showType: "26",
        rules: {
            type: "life"
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 9,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    BS001: {
        recordId: 802,
        id: "BS001",
        name: "百数表填数（1-100）",
        desc: "例题：百数表",
        showType: "13",
        rules: {
            startNum: 1
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 802,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    BS002: {
        recordId: 803,
        id: "BS002",
        name: "百数表填数（0-99）",
        desc: "例题：百数表",
        showType: "13",
        rules: {
            startNum: 0
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 803,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    C0012: {
        recordId: 677,
        id: "C0012",
        name: "单位相同比大小",
        desc: "例题：5米〇6厘米",
        showType: "5",
        rules: {
            type: "length",
            genId: 1,
            subRules: [ {
                isadd: !0,
                issub: !0,
                itemcount: 2,
                range_add: [ {
                    max: 8,
                    min: 1
                }, {
                    max: 8,
                    min: 1
                } ],
                range_sub: [ {
                    max: 9,
                    min: 2
                }, {
                    max: 8,
                    min: 1
                } ],
                result_add: {
                    max: 9,
                    min: 2
                },
                result_sub: {
                    max: 8,
                    min: 1
                }
            }, {
                isadd: !0,
                issub: !0,
                itemcount: 2,
                range_add: [ {
                    max: 99,
                    min: 11
                }, {
                    max: 9,
                    min: 1
                } ],
                range_sub: [ {
                    max: 98,
                    min: 11
                }, {
                    max: 9,
                    min: 1
                } ],
                result_add: {
                    max: 99,
                    min: 20
                },
                result_sub: {
                    max: 89,
                    min: 2
                }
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
        phSize: 0,
        carry: "",
        sort: 677,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    C0013: {
        recordId: 678,
        id: "C0013",
        name: "数量相同比大小",
        desc: "例题：5米〇5厘米",
        showType: "5",
        rules: {
            type: "length",
            genId: 2,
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
        phSize: 0,
        carry: "",
        sort: 678,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    C0014: {
        recordId: 679,
        id: "C0014",
        name: "换算后比大小",
        desc: "例题：3米〇300厘米",
        showType: "5",
        rules: {
            type: "length",
            genId: 3,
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
        phSize: 0,
        carry: "",
        sort: 679,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    D0001: {
        recordId: 762,
        id: "D0001",
        name: "数字的读作写作（百以内）",
        desc: "例题：41读作( ),四十一写作( )",
        showType: "9",
        rules: {
            result_range: {
                max: 100,
                min: 10
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 20,
        carry: "",
        sort: 762,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    D0002: {
        recordId: 763,
        id: "D0002",
        name: "数字的读作写作（千以内）",
        desc: "例题：411读作( ),四百一十一写作( )",
        showType: "9",
        rules: {
            result_range: {
                max: 1e3,
                min: 100
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 20,
        carry: "",
        sort: 763,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    D0003: {
        recordId: 764,
        id: "D0003",
        name: "数字的读作写作（万以内）",
        desc: "例题：4111读作( )",
        showType: "9",
        rules: {
            result_range: {
                max: 1e4,
                min: 1e3
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 20,
        carry: "",
        sort: 764,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    D0004: {
        recordId: 765,
        id: "D0004",
        name: "数字的读作写作（亿以内）",
        desc: "例题：4081132读作( )",
        showType: "9",
        rules: {
            result_range: {
                max: 9e7,
                min: 1e4
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 20,
        carry: "",
        sort: 765,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    D0005: {
        recordId: 759,
        id: "D0005",
        name: "数字的读作写作（10以内）",
        desc: "例题：4读作( ),九写作( )",
        showType: "9",
        rules: {
            result_range: {
                max: 10,
                min: 0
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 20,
        carry: "",
        sort: 759,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    D0006: {
        recordId: 760,
        id: "D0006",
        name: "数字的读作写作（20以内）",
        desc: "例题：14读作( ),十九写作( )",
        showType: "9",
        rules: {
            result_range: {
                max: 20,
                min: 11
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 20,
        carry: "",
        sort: 760,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    D0007: {
        recordId: 761,
        id: "D0007",
        name: "数字的读作写作（50以内）",
        desc: "例题：44读作( ),二十九写作( )",
        showType: "9",
        rules: {
            result_range: {
                max: 50,
                min: 21
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 20,
        carry: "",
        sort: 761,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    D0009: {
        recordId: 754,
        id: "D0009",
        name: "计数器的读作写作（20以内）",
        desc: "例题：计数器题",
        showType: "8.6",
        rules: {
            itemcount: 1,
            result_range: {
                max: 20,
                min: 11
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 20,
        carry: "",
        sort: 754,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    D0010: {
        recordId: 755,
        id: "D0010",
        name: "计数器的读作写作（50以内）",
        desc: "例题：计数器题",
        showType: "8.6",
        rules: {
            itemcount: 1,
            result_range: {
                max: 50,
                min: 21
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 20,
        carry: "",
        sort: 755,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    D0011: {
        recordId: 756,
        id: "D0011",
        name: "计数器的读作写作（百以内）",
        desc: "例题：计数器题",
        showType: "8.6",
        rules: {
            itemcount: 1,
            result_range: {
                max: 100,
                min: 10
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 20,
        carry: "",
        sort: 756,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    D0012: {
        recordId: 757,
        id: "D0012",
        name: "计数器的读作写作（千以内）",
        desc: "例题：计数器题",
        showType: "8.6",
        rules: {
            itemcount: 1,
            result_range: {
                max: 1e3,
                min: 100
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 20,
        carry: "",
        sort: 757,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    D0013: {
        recordId: 758,
        id: "D0013",
        name: "计数器的读作写作（万以内）",
        desc: "例题：计数器题",
        showType: "8.6",
        rules: {
            itemcount: 1,
            result_range: {
                max: 1e4,
                min: 1e3
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 20,
        carry: "",
        sort: 758,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    M0005: {
        recordId: 684,
        id: "M0005",
        name: "单位相同比大小",
        desc: "例题：5平方米〇6平方厘米",
        showType: "5",
        rules: {
            type: "area",
            genId: 1,
            subRules: [ {
                isadd: !0,
                issub: !0,
                itemcount: 2,
                range_add: [ {
                    max: 8,
                    min: 1
                }, {
                    max: 8,
                    min: 1
                } ],
                range_sub: [ {
                    max: 9,
                    min: 2
                }, {
                    max: 8,
                    min: 1
                } ],
                result_add: {
                    max: 9,
                    min: 2
                },
                result_sub: {
                    max: 8,
                    min: 1
                }
            }, {
                isadd: !0,
                issub: !0,
                itemcount: 2,
                range_add: [ {
                    max: 99,
                    min: 11
                }, {
                    max: 9,
                    min: 1
                } ],
                range_sub: [ {
                    max: 98,
                    min: 11
                }, {
                    max: 9,
                    min: 1
                } ],
                result_add: {
                    max: 99,
                    min: 20
                },
                result_sub: {
                    max: 89,
                    min: 2
                }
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
        phSize: 0,
        carry: "",
        sort: 684,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    M0006: {
        recordId: 685,
        id: "M0006",
        name: "数量相同比大小",
        desc: "例题：5平方米〇5平方厘米",
        showType: "5",
        rules: {
            type: "area",
            genId: 2,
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
        phSize: 0,
        carry: "",
        sort: 685,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    M0007: {
        recordId: 686,
        id: "M0007",
        name: "换算后比大小",
        desc: "例题：3平方米〇300平方厘米",
        showType: "5",
        rules: {
            type: "area",
            genId: 3,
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
        phSize: 0,
        carry: "",
        sort: 686,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0001: {
        recordId: 694,
        id: "P0001",
        name: "5以内的看图写数",
        desc: "例题：卡通图、木棒图",
        showType: "8",
        rules: {
            itemcount: 1,
            result_range: {
                max: 5,
                min: 1
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 694,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0002: {
        recordId: 695,
        id: "P0002",
        name: "10以内的看图写数",
        desc: "例题：卡通图、木棒图",
        showType: "8",
        rules: {
            itemcount: 1,
            result_range: {
                max: 10,
                min: 1
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 695,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0003: {
        recordId: 706,
        id: "P0003",
        name: "5以内看图列式（加法）",
        desc: "例题：图片题",
        showType: "8.1",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 4,
                min: 1
            }, {
                max: 4,
                min: 1
            } ],
            result_add: {
                max: 5,
                min: 2
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 706,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0004: {
        recordId: 713,
        id: "P0004",
        name: "5以内看图列式（减法）",
        desc: "例题：图片题",
        showType: "8.7",
        rules: {
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 5,
                min: 2
            }, {
                max: 4,
                min: 1
            } ],
            result_sub: {
                max: 4,
                min: 1
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 713,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0006: {
        recordId: 707,
        id: "P0006",
        name: "6以内看图列式（加法）",
        desc: "例题：图片题",
        showType: "8.1",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 5,
                min: 1
            }, {
                max: 5,
                min: 1
            } ],
            result_add: {
                max: 6,
                min: 2
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 707,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0007: {
        recordId: 708,
        id: "P0007",
        name: "7以内看图列式（加法）",
        desc: "例题：图片题",
        showType: "8.1",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 6,
                min: 1
            }, {
                max: 6,
                min: 1
            } ],
            result_add: {
                max: 7,
                min: 2
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 708,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0008: {
        recordId: 709,
        id: "P0008",
        name: "8以内看图列式（加法）",
        desc: "例题：图片题",
        showType: "8.1",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 7,
                min: 1
            }, {
                max: 7,
                min: 1
            } ],
            result_add: {
                max: 8,
                min: 2
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 709,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0009: {
        recordId: 710,
        id: "P0009",
        name: "9以内看图列式（加法）",
        desc: "例题：图片题",
        showType: "8.1",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 8,
                min: 1
            }, {
                max: 8,
                min: 1
            } ],
            result_add: {
                max: 9,
                min: 2
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 710,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0010: {
        recordId: 711,
        id: "P0010",
        name: "10以内看图列式（加法）",
        desc: "例题：图片题",
        showType: "8.1",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 10,
                min: 1
            }, {
                max: 10,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 6
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 711,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0011: {
        recordId: 712,
        id: "P0011",
        name: "20以内看图列式（加法）",
        desc: "例题：图片题",
        showType: "8.1",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 15,
                min: 1
            }, {
                max: 16,
                min: 1
            } ],
            result_add: {
                max: 16,
                min: 11
            },
            convertcond: !0
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 712,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0012: {
        recordId: 729,
        id: "P0012",
        name: "5以内的一图四式",
        desc: "例题：图片题",
        showType: "8.5",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 4,
                min: 1
            }, {
                max: 4,
                min: 1
            } ],
            result_add: {
                max: 5,
                min: 2
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 729,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0013: {
        recordId: 730,
        id: "P0013",
        name: "6以内的一图四式",
        desc: "例题：图片题",
        showType: "8.5",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 5,
                min: 1
            }, {
                max: 5,
                min: 1
            } ],
            result_add: {
                max: 6,
                min: 2
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 730,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0014: {
        recordId: 731,
        id: "P0014",
        name: "7以内的一图四式",
        desc: "例题：图片题",
        showType: "8.5",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 6,
                min: 1
            }, {
                max: 6,
                min: 1
            } ],
            result_add: {
                max: 7,
                min: 2
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 731,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0015: {
        recordId: 696,
        id: "P0015",
        name: "20以内的看图写数",
        desc: "例题：卡通图、计算器、木棒图",
        showType: "8.4",
        rules: {
            itemcount: 1,
            result_range: {
                max: 20,
                min: 11
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 696,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0016: {
        recordId: 697,
        id: "P0016",
        name: "50以内的看图写数",
        desc: "例题：计数器、木棒图",
        showType: "8.2",
        rules: {
            itemcount: 1,
            result_range: {
                max: 50,
                min: 21
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 697,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0017: {
        recordId: 698,
        id: "P0017",
        name: "100以内的看图写数",
        desc: "例题：计数器",
        showType: "8.3",
        rules: {
            itemcount: 1,
            result_range: {
                max: 99,
                min: 51
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 698,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0018: {
        recordId: 732,
        id: "P0018",
        name: "8以内的一图四式",
        desc: "例题：图片题",
        showType: "8.5",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 7,
                min: 1
            }, {
                max: 7,
                min: 1
            } ],
            result_add: {
                max: 8,
                min: 2
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 732,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0019: {
        recordId: 733,
        id: "P0019",
        name: "9以内的一图四式",
        desc: "例题：图片题",
        showType: "8.5",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 8,
                min: 1
            }, {
                max: 8,
                min: 1
            } ],
            result_add: {
                max: 9,
                min: 2
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 733,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0020: {
        recordId: 734,
        id: "P0020",
        name: "10以内的一图四式",
        desc: "例题：图片题",
        showType: "8.5",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 10,
                min: 1
            }, {
                max: 10,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 6
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 734,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0021: {
        recordId: 735,
        id: "P0021",
        name: "20以内的一图四式",
        desc: "例题：图片题",
        showType: "8.5",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 15,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 11
            },
            convertcond: !0
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 735,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0022: {
        recordId: 721,
        id: "P0022",
        name: "10以内看图列式（连加）",
        desc: "例题：看图列式",
        showType: "8.1",
        rules: {
            isadd: !0,
            itemcount: 3,
            range_add: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 1
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 721,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0023: {
        recordId: 724,
        id: "P0023",
        name: "10以内看图列式（连减）",
        desc: "例题：看图列式",
        showType: "8.1",
        rules: {
            issub: !0,
            itemcount: 3,
            range_sub: [ {
                max: 10,
                min: 1
            }, {
                max: 10,
                min: 1
            } ],
            result_sub: {
                max: 10,
                min: 0
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 6,
        carry: "",
        sort: 724,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0024: {
        recordId: 727,
        id: "P0024",
        name: "10以内看图列式（加减混合）",
        desc: "例题：看图列式",
        showType: "8.1",
        rules: {
            isadd: !0,
            issub: !0,
            diffOp: !0,
            itemcount: 3,
            range_add: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            range_sub: [ {
                max: 10,
                min: 1
            }, {
                max: 10,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 1
            },
            result_sub: {
                max: 9,
                min: 0
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 6,
        carry: "",
        sort: 727,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0025: {
        recordId: 720,
        id: "P0025",
        name: "9以内看图列式（连加）",
        desc: "例题：看图列式",
        showType: "8.1",
        rules: {
            isadd: !0,
            itemcount: 3,
            range_add: [ {
                max: 8,
                min: 1
            }, {
                max: 8,
                min: 1
            } ],
            result_add: {
                max: 9,
                min: 1
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 720,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0026: {
        recordId: 723,
        id: "P0026",
        name: "9以内看图列式（连减）",
        desc: "例题：看图列式",
        showType: "8.1",
        rules: {
            issub: !0,
            itemcount: 3,
            range_sub: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            result_sub: {
                max: 9,
                min: 0
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 6,
        carry: "",
        sort: 723,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0027: {
        recordId: 722,
        id: "P0027",
        name: "20以内看图列式（连加）",
        desc: "例题：看图列式",
        showType: "8.1",
        rules: {
            isadd: !0,
            itemcount: 3,
            range_add: [ {
                max: 17,
                min: 1
            }, {
                max: 17,
                min: 1
            } ],
            result_add: {
                max: 18,
                min: 10
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 722,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0028: {
        recordId: 725,
        id: "P0028",
        name: "20以内看图列式（连减）",
        desc: "例题：看图列式",
        showType: "8.1",
        rules: {
            issub: !0,
            itemcount: 3,
            range_sub: [ {
                max: 18,
                min: 1
            }, {
                max: 18,
                min: 1
            } ],
            result_sub: {
                max: 17,
                min: 0
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 6,
        carry: "",
        sort: 725,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0029: {
        recordId: 728,
        id: "P0029",
        name: "20以内看图列式（加减混合）",
        desc: "例题：看图列式",
        showType: "8.1",
        rules: {
            isadd: !0,
            issub: !0,
            diffOp: !0,
            itemcount: 3,
            range_add: [ {
                max: 19,
                min: 5
            }, {
                max: 19,
                min: 5
            } ],
            range_sub: [ {
                max: 18,
                min: 5
            }, {
                max: 18,
                min: 1
            } ],
            result_add: {
                max: 16,
                min: 1
            },
            result_sub: {
                max: 17,
                min: 5
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 6,
        carry: "",
        sort: 728,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0030: {
        recordId: 715,
        id: "P0030",
        name: "7以内看图列式（减法）",
        desc: "例题：图片题",
        showType: "8.7",
        rules: {
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 7,
                min: 2
            }, {
                max: 6,
                min: 1
            } ],
            result_sub: {
                max: 6,
                min: 1
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 715,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0031: {
        recordId: 716,
        id: "P0031",
        name: "8以内看图列式（减法）",
        desc: "例题：图片题",
        showType: "8.7",
        rules: {
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 7,
                min: 1
            }, {
                max: 7,
                min: 1
            } ],
            result_sub: {
                max: 8,
                min: 2
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 716,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0032: {
        recordId: 717,
        id: "P0032",
        name: "9以内看图列式（减法）",
        desc: "例题：图片题",
        showType: "8.7",
        rules: {
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 9,
                min: 2
            }, {
                max: 8,
                min: 1
            } ],
            result_sub: {
                max: 8,
                min: 1
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 717,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0033: {
        recordId: 718,
        id: "P0033",
        name: "10以内看图列式（减法）",
        desc: "例题：图片题",
        showType: "8.7",
        rules: {
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 10,
                min: 6
            }, {
                max: 10,
                min: 1
            } ],
            result_sub: {
                max: 10,
                min: 1
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 718,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0034: {
        recordId: 719,
        id: "P0034",
        name: "20以内看图列式（减法）",
        desc: "例题：图片题",
        showType: "8.7",
        rules: {
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 18,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_sub: {
                max: 15,
                min: 1
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 719,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0035: {
        recordId: 714,
        id: "P0035",
        name: "6以内看图列式（减法）",
        desc: "例题：图片题",
        showType: "8.7",
        rules: {
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 6,
                min: 2
            }, {
                max: 5,
                min: 1
            } ],
            result_sub: {
                max: 5,
                min: 1
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 714,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    P0036: {
        recordId: 726,
        id: "P0036",
        name: "9以内看图列式（加减混合）",
        desc: "例题：看图列式",
        showType: "8.1",
        rules: {
            isadd: !0,
            issub: !0,
            diffOp: !0,
            itemcount: 3,
            range_add: [ {
                max: 8,
                min: 1
            }, {
                max: 8,
                min: 1
            } ],
            range_sub: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 9,
                min: 1
            },
            result_sub: {
                max: 8,
                min: 0
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 6,
        carry: "",
        sort: 726,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q00004: {
        recordId: 153,
        id: "Q00004",
        name: "数字10的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 10
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 153,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q0000411: {
        recordId: 142,
        id: "Q0000411",
        name: "5以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 4,
                min: 1
            }, {
                max: 4,
                min: 1
            } ],
            result_add: {
                max: 5,
                min: 2
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 142,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q0000412: {
        recordId: 144,
        id: "Q0000412",
        name: "6以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 5,
                min: 1
            }, {
                max: 5,
                min: 1
            } ],
            result_add: {
                max: 6,
                min: 2
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 144,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q0000413: {
        recordId: 146,
        id: "Q0000413",
        name: "7以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 6,
                min: 1
            }, {
                max: 6,
                min: 1
            } ],
            result_add: {
                max: 7,
                min: 2
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 146,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q0000414: {
        recordId: 148,
        id: "Q0000414",
        name: "8以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 7,
                min: 1
            }, {
                max: 7,
                min: 1
            } ],
            result_add: {
                max: 8,
                min: 2
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 148,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q0000415: {
        recordId: 150,
        id: "Q0000415",
        name: "9以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 8,
                min: 1
            }, {
                max: 8,
                min: 1
            } ],
            result_add: {
                max: 9,
                min: 2
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 150,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q0000419: {
        recordId: 152,
        id: "Q0000419",
        name: "10以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 2
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 152,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q000411: {
        recordId: 143,
        id: "Q000411",
        name: "数字5的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 4,
                min: 1
            }, {
                max: 4,
                min: 1
            } ],
            result_add: {
                max: 5,
                min: 5
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 143,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q000412: {
        recordId: 145,
        id: "Q000412",
        name: "数字6的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 5,
                min: 1
            }, {
                max: 5,
                min: 1
            } ],
            result_add: {
                max: 6,
                min: 6
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 145,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q000413: {
        recordId: 147,
        id: "Q000413",
        name: "数字7的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 6,
                min: 1
            }, {
                max: 6,
                min: 1
            } ],
            result_add: {
                max: 7,
                min: 7
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 147,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q000414: {
        recordId: 149,
        id: "Q000414",
        name: "数字8的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 7,
                min: 1
            }, {
                max: 7,
                min: 1
            } ],
            result_add: {
                max: 8,
                min: 8
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 149,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q000415: {
        recordId: 151,
        id: "Q000415",
        name: "数字9的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 8,
                min: 1
            }, {
                max: 8,
                min: 1
            } ],
            result_add: {
                max: 9,
                min: 9
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 151,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10002: {
        recordId: 73,
        id: "Q10002",
        name: "算式比大小（5以内加减法）",
        desc: "例题：3+1>2-1,2+1<5-1",
        showType: "5",
        rules: [ {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 4,
                min: 1
            }, {
                max: 4,
                min: 1
            } ],
            range_sub: [ {
                max: 5,
                min: 2
            }, {
                max: 4,
                min: 1
            } ],
            result_add: {
                max: 5,
                min: 2
            },
            result_sub: {
                max: 4,
                min: 1
            }
        }, {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 4,
                min: 1
            }, {
                max: 4,
                min: 1
            } ],
            range_sub: [ {
                max: 5,
                min: 2
            }, {
                max: 4,
                min: 1
            } ],
            result_add: {
                max: 5,
                min: 2
            },
            result_sub: {
                max: 4,
                min: 1
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 73,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10003: {
        recordId: 59,
        id: "Q10003",
        name: "加减法比大小（5以内）",
        desc: "例题：3+1>2,2+1<5",
        showType: "5",
        rules: [ {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 4,
                min: 1
            }, {
                max: 4,
                min: 1
            } ],
            range_sub: [ {
                max: 5,
                min: 2
            }, {
                max: 4,
                min: 1
            } ],
            result_add: {
                max: 5,
                min: 2
            },
            result_sub: {
                max: 4,
                min: 1
            }
        }, {
            range: {
                max: 5,
                min: 2
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 59,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10004: {
        recordId: 50,
        id: "Q10004",
        name: "数字比大小（5以内）",
        desc: "例题：3>2,2<5",
        showType: "5",
        rules: [ {
            range: {
                max: 5,
                min: 1
            },
            itemcount: 1
        }, {
            range: {
                max: 5,
                min: 1
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 50,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10005: {
        recordId: 51,
        id: "Q10005",
        name: "数字比大小（10以内）",
        desc: "例题：10>8,6<4",
        showType: "5",
        rules: [ {
            range: {
                max: 10,
                min: 1
            },
            itemcount: 1
        }, {
            range: {
                max: 10,
                min: 1
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 51,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10006: {
        recordId: 60,
        id: "Q10006",
        name: "加减法比大小（10以内）",
        desc: "例题：6+3>2,10-6<5",
        showType: "5",
        rules: [ {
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
                max: 10,
                min: 2
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 2
            },
            result_sub: {
                max: 9,
                min: 1
            }
        }, {
            range: {
                max: 10,
                min: 1
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 60,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10007: {
        recordId: 75,
        id: "Q10007",
        name: "算式比大小（10以内加减法）",
        desc: "例题：3+5>6-1,2+1<9-1",
        showType: "5",
        rules: [ {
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
                max: 10,
                min: 2
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 2
            },
            result_sub: {
                max: 9,
                min: 1
            }
        }, {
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
                max: 10,
                min: 2
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 2
            },
            result_sub: {
                max: 9,
                min: 1
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 75,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10008: {
        recordId: 52,
        id: "Q10008",
        name: "数字比大小（20以内）",
        desc: "例题：13>12,12<15",
        showType: "5",
        rules: [ {
            range: {
                max: 20,
                min: 5
            },
            itemcount: 1
        }, {
            range: {
                max: 20,
                min: 5
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 52,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10009: {
        recordId: 66,
        id: "Q10009",
        name: "加减法比大小（20以内）",
        desc: "例题：13-8<12,12+4>15",
        showType: "5",
        rules: [ {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 5
            },
            result_sub: {
                max: 19,
                min: 1
            }
        }, {
            range: {
                max: 20,
                min: 5
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 66,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10010: {
        recordId: 79,
        id: "Q10010",
        name: "算式比大小（20以内加减法）",
        desc: "例题：13+1>12-1",
        showType: "5",
        rules: [ {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 5
            },
            result_sub: {
                max: 19,
                min: 1
            }
        }, {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 5
            },
            result_sub: {
                max: 19,
                min: 1
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 79,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10011: {
        recordId: 53,
        id: "Q10011",
        name: "数字比大小（50以内）",
        desc: "例题：33>21,21<35",
        showType: "5",
        rules: [ {
            range: {
                max: 50,
                min: 10
            },
            itemcount: 1
        }, {
            range: {
                max: 50,
                min: 10
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 53,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10012: {
        recordId: 69,
        id: "Q10012",
        name: "加减法比大小（50以内）",
        desc: "例题：31+11>22,22+11<45",
        showType: "5",
        rules: [ {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 40,
                min: 10
            }, {
                max: 40,
                min: 10
            } ],
            range_sub: [ {
                max: 50,
                min: 20
            }, {
                max: 30,
                min: 10
            } ],
            result_add: {
                max: 50,
                min: 20
            },
            result_sub: {
                max: 40,
                min: 10
            }
        }, {
            range: {
                max: 50,
                min: 10
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 69,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10013: {
        recordId: 82,
        id: "Q10013",
        name: "算式比大小（50以内加减法）",
        desc: "例题：31+11>42-11",
        showType: "5",
        rules: [ {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 40,
                min: 10
            }, {
                max: 40,
                min: 10
            } ],
            range_sub: [ {
                max: 50,
                min: 20
            }, {
                max: 40,
                min: 10
            } ],
            result_add: {
                max: 50,
                min: 20
            },
            result_sub: {
                max: 40,
                min: 10
            }
        }, {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 40,
                min: 10
            }, {
                max: 40,
                min: 10
            } ],
            range_sub: [ {
                max: 50,
                min: 20
            }, {
                max: 40,
                min: 10
            } ],
            result_add: {
                max: 50,
                min: 20
            },
            result_sub: {
                max: 40,
                min: 10
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 82,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10018: {
        recordId: 81,
        id: "Q10018",
        name: "算式比大小（50以内加减法不进退位）",
        desc: "例题：31+11>42-11",
        showType: "5",
        rules: [ {
            carry: "no",
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 2,
            range_add: [ {
                max: 40,
                min: 10
            }, {
                max: 40,
                min: 10
            } ],
            range_sub: [ {
                max: 50,
                min: 20
            }, {
                max: 40,
                min: 10
            } ],
            result_add: {
                max: 50,
                min: 20
            },
            result_sub: {
                max: 40,
                min: 10
            }
        }, {
            carry: "no",
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 2,
            range_add: [ {
                max: 40,
                min: 10
            }, {
                max: 40,
                min: 10
            } ],
            range_sub: [ {
                max: 50,
                min: 20
            }, {
                max: 40,
                min: 10
            } ],
            result_add: {
                max: 50,
                min: 20
            },
            result_sub: {
                max: 40,
                min: 10
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 81,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10021: {
        recordId: 83,
        id: "Q10021",
        name: "算式比大小（50以内加减混合不进退位）",
        desc: "例题：31+11-23>42-11+12",
        showType: "5",
        rules: [ {
            carry: "no",
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 3,
            range_add: [ {
                max: 40,
                min: 10
            }, {
                max: 40,
                min: 10
            } ],
            range_sub: [ {
                max: 50,
                min: 20
            }, {
                max: 40,
                min: 10
            } ],
            result_add: {
                max: 50,
                min: 20
            },
            result_sub: {
                max: 40,
                min: 10
            }
        }, {
            carry: "no",
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 3,
            range_add: [ {
                max: 40,
                min: 10
            }, {
                max: 40,
                min: 10
            } ],
            range_sub: [ {
                max: 50,
                min: 20
            }, {
                max: 40,
                min: 10
            } ],
            result_add: {
                max: 50,
                min: 20
            },
            result_sub: {
                max: 40,
                min: 10
            }
        } ],
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 83,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10022: {
        recordId: 85,
        id: "Q10022",
        name: "算式比大小（100以内加减法不进退位）",
        desc: "例题：61+11>52-11",
        showType: "5",
        rules: [ {
            carry: "no",
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 2,
            range_add: [ {
                max: 90,
                min: 10
            }, {
                max: 90,
                min: 10
            } ],
            range_sub: [ {
                max: 99,
                min: 20
            }, {
                max: 90,
                min: 10
            } ],
            result_add: {
                max: 99,
                min: 20
            },
            result_sub: {
                max: 90,
                min: 10
            }
        }, {
            carry: "no",
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 2,
            range_add: [ {
                max: 90,
                min: 10
            }, {
                max: 90,
                min: 10
            } ],
            range_sub: [ {
                max: 99,
                min: 20
            }, {
                max: 90,
                min: 10
            } ],
            result_add: {
                max: 99,
                min: 20
            },
            result_sub: {
                max: 90,
                min: 10
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 85,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10023: {
        recordId: 87,
        id: "Q10023",
        name: "算式比大小（100以内加减混合不进退位）",
        desc: "例题：61+11-22>52-11+21",
        showType: "5",
        rules: [ {
            carry: "no",
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 3,
            range_add: [ {
                max: 90,
                min: 10
            }, {
                max: 90,
                min: 10
            } ],
            range_sub: [ {
                max: 99,
                min: 20
            }, {
                max: 90,
                min: 10
            } ],
            result_add: {
                max: 99,
                min: 20
            },
            result_sub: {
                max: 90,
                min: 10
            }
        }, {
            carry: "no",
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 3,
            range_add: [ {
                max: 90,
                min: 10
            }, {
                max: 90,
                min: 10
            } ],
            range_sub: [ {
                max: 99,
                min: 20
            }, {
                max: 90,
                min: 10
            } ],
            result_add: {
                max: 99,
                min: 20
            },
            result_sub: {
                max: 90,
                min: 10
            }
        } ],
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 87,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1009: {
        recordId: 64,
        id: "Q1009",
        name: "加减法比大小（20以内加法）",
        desc: "例题：11+8>12,12+4>15",
        showType: "5",
        rules: [ {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 5
            }
        }, {
            range: {
                max: 20,
                min: 5
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 64,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1010: {
        recordId: 65,
        id: "Q1010",
        name: "加减法比大小（20以内减法）",
        desc: "例题：13-8<12,12-4<15",
        showType: "5",
        rules: [ {
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_sub: {
                max: 19,
                min: 1
            }
        }, {
            range: {
                max: 20,
                min: 5
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 65,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1011: {
        recordId: 54,
        id: "Q1011",
        name: "数字比大小（100以内）",
        desc: "例题：65>64,23<73",
        showType: "5",
        rules: [ {
            range: {
                max: 99,
                min: 10
            },
            itemcount: 1
        }, {
            range: {
                max: 99,
                min: 10
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 54,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10110: {
        recordId: 77,
        id: "Q10110",
        name: "算式比大小（20以内加法）",
        desc: "例题：13+1>12+1",
        showType: "5",
        rules: [ {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 5
            }
        }, {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 5
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 77,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q10111: {
        recordId: 78,
        id: "Q10111",
        name: "算式比大小（20以内减法）",
        desc: "例题：13-1>12-1",
        showType: "5",
        rules: [ {
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_sub: {
                max: 19,
                min: 1
            }
        }, {
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_sub: {
                max: 19,
                min: 1
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 78,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1012: {
        recordId: 70,
        id: "Q1012",
        name: "加减法比大小（100以内）",
        desc: "例题：61+11>42,22+11<75",
        showType: "5",
        rules: [ {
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
                max: 99,
                min: 20
            }, {
                max: 80,
                min: 10
            } ],
            result_add: {
                max: 99,
                min: 20
            },
            result_sub: {
                max: 90,
                min: 10
            }
        }, {
            range: {
                max: 99,
                min: 10
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 70,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1013: {
        recordId: 86,
        id: "Q1013",
        name: "算式比大小（100以内加减法）",
        desc: "例题：61+11>52-11",
        showType: "5",
        rules: [ {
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
                max: 99,
                min: 20
            }, {
                max: 90,
                min: 10
            } ],
            result_add: {
                max: 99,
                min: 20
            },
            result_sub: {
                max: 90,
                min: 10
            }
        }, {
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
                max: 99,
                min: 20
            }, {
                max: 90,
                min: 10
            } ],
            result_add: {
                max: 99,
                min: 20
            },
            result_sub: {
                max: 90,
                min: 10
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 86,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1014: {
        recordId: 61,
        id: "Q1014",
        name: "加减法比大小（15以内加法）",
        desc: "例题：11+3>12,12+1>15",
        showType: "5",
        rules: [ {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 14,
                min: 1
            }, {
                max: 14,
                min: 1
            } ],
            result_add: {
                max: 15,
                min: 5
            }
        }, {
            range: {
                max: 15,
                min: 5
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 61,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1016: {
        recordId: 62,
        id: "Q1016",
        name: "加减法比大小（15以内减法）",
        desc: "例题：13-8<12,12-4<15",
        showType: "5",
        rules: [ {
            issub: !0,
            itemcount: 2,
            range_sub: [ {
                max: 15,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_sub: {
                max: 14,
                min: 1
            }
        }, {
            range: {
                max: 15,
                min: 5
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 62,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1017: {
        recordId: 63,
        id: "Q1017",
        name: "加减法比大小（15以内）",
        desc: "例题：13-8<12,12+4>15",
        showType: "5",
        rules: [ {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 14,
                min: 1
            }, {
                max: 14,
                min: 1
            } ],
            range_sub: [ {
                max: 15,
                min: 10
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 15,
                min: 5
            },
            result_sub: {
                max: 14,
                min: 1
            }
        }, {
            range: {
                max: 15,
                min: 5
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 63,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1018: {
        recordId: 57,
        id: "Q1018",
        name: "小数比大小",
        desc: "例题：6.5>6.05,0.78<7.3",
        showType: "5",
        rules: {
            genId: 4
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 57,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1019: {
        recordId: 58,
        id: "Q1019",
        name: "小数运算比大小",
        desc: "例题：6.5×1.2>6.5,7.8÷0.9<7.8",
        showType: "5",
        rules: {
            genId: 4,
            isdiv: !0,
            ismul: !0
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 58,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1022: {
        recordId: 71,
        id: "Q1022",
        name: "乘除法比大小（表内乘法）",
        desc: "例题：3×9>34",
        showType: "5",
        rules: [ {
            ismul: !0,
            itemcount: 2,
            range_mul: [ {
                max: 9,
                min: 2
            }, {
                max: 9,
                min: 2
            } ]
        }, {
            range: {
                max: 100,
                min: 10
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 71,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1023: {
        recordId: 72,
        id: "Q1023",
        name: "乘除法比大小（表内除法）",
        desc: "例题：9÷3>3",
        showType: "5",
        rules: [ {
            isdiv: !0,
            itemcount: 2,
            range_div: [ {
                max: 81,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            result_div: {
                max: 9,
                min: 1
            }
        }, {
            range: {
                max: 10,
                min: 1
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 72,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1024: {
        recordId: 89,
        id: "Q1024",
        name: "算式比大小（表内乘法）",
        desc: "例题：3×9>3×7",
        showType: "5",
        rules: [ {
            ismul: !0,
            itemcount: 2,
            range_mul: [ {
                max: 9,
                min: 2
            }, {
                max: 9,
                min: 2
            } ]
        }, {
            ismul: !0,
            itemcount: 2,
            range_mul: [ {
                max: 9,
                min: 2
            }, {
                max: 9,
                min: 2
            } ]
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 89,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1026: {
        recordId: 90,
        id: "Q1026",
        name: "算式比大小（表内除法）",
        desc: "例题：9÷3>6÷3",
        showType: "5",
        rules: [ {
            isdiv: !0,
            itemcount: 2,
            range_div: [ {
                max: 81,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            result_div: {
                max: 9,
                min: 1
            }
        }, {
            isdiv: !0,
            range_div: [ {
                max: 81,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            result_div: {
                max: 9,
                min: 1
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 90,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1027: {
        recordId: 91,
        id: "Q1027",
        name: "算式比大小（表内乘除）",
        desc: "例题：9×3>6÷3",
        showType: "5",
        rules: [ {
            isdiv: !0,
            ismul: !0,
            itemcount: 2,
            range_div: [ {
                max: 81,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            range_mul: [ {
                max: 9,
                min: 2
            }, {
                max: 9,
                min: 2
            } ],
            result_div: {
                max: 9,
                min: 1
            }
        }, {
            isdiv: !0,
            ismul: !0,
            range_div: [ {
                max: 81,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            range_mul: [ {
                max: 9,
                min: 2
            }, {
                max: 9,
                min: 2
            } ],
            result_div: {
                max: 9,
                min: 1
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 91,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1028: {
        recordId: 92,
        id: "Q1028",
        name: "算式比大小（乘法与加减）",
        desc: "例题：3×9>13+31",
        showType: "5",
        rules: [ {
            ismul: !0,
            itemcount: 2,
            range_mul: [ {
                max: 9,
                min: 2
            }, {
                max: 9,
                min: 2
            } ]
        }, {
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
                max: 100,
                min: 20
            }, {
                max: 90,
                min: 10
            } ],
            result_add: {
                max: 100,
                min: 20
            },
            result_sub: {
                max: 90,
                min: 10
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 92,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1029: {
        recordId: 93,
        id: "Q1029",
        name: "算式比大小（除法与加减）",
        desc: "例题：9÷3>3+6",
        showType: "5",
        rules: [ {
            isdiv: !0,
            itemcount: 2,
            range_div: [ {
                max: 81,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            result_div: {
                max: 9,
                min: 1
            }
        }, {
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
                max: 10,
                min: 2
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 2
            },
            result_sub: {
                max: 9,
                min: 1
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 93,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1036: {
        recordId: 74,
        id: "Q1036",
        name: "算式比大小（5以内加减混合）",
        desc: "例题：3+1-2>2-1+2",
        showType: "5",
        rules: [ {
            isadd: !0,
            issub: !0,
            itemcount: 3,
            range_add: [ {
                max: 4,
                min: 1
            }, {
                max: 4,
                min: 1
            } ],
            range_sub: [ {
                max: 5,
                min: 2
            }, {
                max: 4,
                min: 1
            } ],
            result_add: {
                max: 5,
                min: 2
            },
            result_sub: {
                max: 4,
                min: 1
            }
        }, {
            isadd: !0,
            issub: !0,
            itemcount: 3,
            range_add: [ {
                max: 4,
                min: 1
            }, {
                max: 4,
                min: 1
            } ],
            range_sub: [ {
                max: 5,
                min: 2
            }, {
                max: 4,
                min: 1
            } ],
            result_add: {
                max: 5,
                min: 2
            },
            result_sub: {
                max: 4,
                min: 1
            }
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 74,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1037: {
        recordId: 76,
        id: "Q1037",
        name: "算式比大小（10以内加减混合）",
        desc: "例题：2+1+2<9-1+2",
        showType: "5",
        rules: [ {
            isadd: !0,
            issub: !0,
            itemcount: 3,
            range_add: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            range_sub: [ {
                max: 10,
                min: 2
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 2
            },
            result_sub: {
                max: 9,
                min: 1
            }
        }, {
            isadd: !0,
            issub: !0,
            itemcount: 3,
            range_add: [ {
                max: 9,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            range_sub: [ {
                max: 10,
                min: 2
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 2
            },
            result_sub: {
                max: 9,
                min: 1
            }
        } ],
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 76,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1038: {
        recordId: 80,
        id: "Q1038",
        name: "算式比大小（20以内加减混合）",
        desc: "例题：13+1+3>12-1-2",
        showType: "5",
        rules: [ {
            isadd: !0,
            issub: !0,
            itemcount: 3,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 5
            },
            result_sub: {
                max: 19,
                min: 1
            }
        }, {
            isadd: !0,
            issub: !0,
            itemcount: 3,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 5
            },
            result_sub: {
                max: 19,
                min: 1
            }
        } ],
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 80,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1039: {
        recordId: 84,
        id: "Q1039",
        name: "算式比大小（50以内加减混合）",
        desc: "例题：31+11-23>42-11+12",
        showType: "5",
        rules: [ {
            isadd: !0,
            issub: !0,
            itemcount: 3,
            range_add: [ {
                max: 40,
                min: 10
            }, {
                max: 40,
                min: 10
            } ],
            range_sub: [ {
                max: 50,
                min: 20
            }, {
                max: 40,
                min: 10
            } ],
            result_add: {
                max: 50,
                min: 20
            },
            result_sub: {
                max: 40,
                min: 10
            }
        }, {
            isadd: !0,
            issub: !0,
            itemcount: 3,
            range_add: [ {
                max: 40,
                min: 10
            }, {
                max: 40,
                min: 10
            } ],
            range_sub: [ {
                max: 50,
                min: 20
            }, {
                max: 40,
                min: 10
            } ],
            result_add: {
                max: 50,
                min: 20
            },
            result_sub: {
                max: 40,
                min: 10
            }
        } ],
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 84,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1040: {
        recordId: 88,
        id: "Q1040",
        name: "算式比大小（100以内加减混合）",
        desc: "例题：61+11-22>52-11+21",
        showType: "5",
        rules: [ {
            isadd: !0,
            issub: !0,
            itemcount: 3,
            range_add: [ {
                max: 90,
                min: 10
            }, {
                max: 90,
                min: 10
            } ],
            range_sub: [ {
                max: 99,
                min: 20
            }, {
                max: 90,
                min: 10
            } ],
            result_add: {
                max: 99,
                min: 20
            },
            result_sub: {
                max: 90,
                min: 10
            }
        }, {
            isadd: !0,
            issub: !0,
            itemcount: 3,
            range_add: [ {
                max: 90,
                min: 10
            }, {
                max: 90,
                min: 10
            } ],
            range_sub: [ {
                max: 99,
                min: 20
            }, {
                max: 90,
                min: 10
            } ],
            result_add: {
                max: 99,
                min: 20
            },
            result_sub: {
                max: 90,
                min: 10
            }
        } ],
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 88,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1047: {
        recordId: 55,
        id: "Q1047",
        name: "数字比大小（万以内）",
        desc: "例题：6500>788",
        showType: "5",
        rules: [ {
            range: {
                max: 9900,
                min: 100
            },
            itemcount: 1
        }, {
            range: {
                max: 9900,
                min: 100
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 55,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1048: {
        recordId: 56,
        id: "Q1048",
        name: "数字比大小（亿以内）",
        desc: "例题：65000>788000",
        showType: "5",
        rules: [ {
            range: {
                max: 9e7,
                min: 1e4
            },
            itemcount: 1
        }, {
            range: {
                max: 9e7,
                min: 1e4
            },
            itemcount: 1
        } ],
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 56,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1050: {
        recordId: 67,
        id: "Q1050",
        name: "加减法比大小（20以内连加）",
        desc: "例题：1+8+1<12,12+4+3>15",
        showType: "5",
        rules: [ {
            isadd: !0,
            itemcount: 3,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 5
            },
            result_sub: {
                max: 19,
                min: 1
            }
        }, {
            range: {
                max: 20,
                min: 5
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 67,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1051: {
        recordId: 68,
        id: "Q1051",
        name: "加减法比大小（20以内连减）",
        desc: "例题：13-8-1<12,12-4-2>15",
        showType: "5",
        rules: [ {
            issub: !0,
            itemcount: 3,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 5
            },
            result_sub: {
                max: 19,
                min: 1
            }
        }, {
            range: {
                max: 20,
                min: 5
            },
            itemcount: 1
        } ],
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 68,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1060: {
        recordId: 100,
        id: "Q1060",
        name: "比大小排序（100以内）",
        desc: "例题：45 < 12 < 67 < 23",
        showType: "27",
        rules: {
            range: {
                max: 99,
                min: 1
            },
            numCount: 4
        },
        colNum: 2,
        challenge: !1,
        phSize: 5,
        carry: "",
        sort: 100,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1065: {
        recordId: 102,
        id: "Q1065",
        name: "比大小排序(万以内)",
        desc: "例题：2580<2850<5280<2058",
        showType: "27",
        rules: {
            numCount: 4,
            digitCount: 4
        },
        colNum: 2,
        challenge: !1,
        phSize: 6,
        carry: "",
        sort: 102,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1066: {
        recordId: 97,
        id: "Q1066",
        name: "比大小排序（10以内）",
        desc: "例题：5 < 3 < 8 < 2",
        showType: "27",
        rules: {
            range: {
                max: 10,
                min: 1
            },
            numCount: 4
        },
        colNum: 2,
        challenge: !1,
        phSize: 5,
        carry: "",
        sort: 97,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1067: {
        recordId: 98,
        id: "Q1067",
        name: "比大小排序（20以内）",
        desc: "例题：15 < 13 < 18 < 12",
        showType: "27",
        rules: {
            range: {
                max: 20,
                min: 1
            },
            numCount: 4
        },
        colNum: 2,
        challenge: !1,
        phSize: 5,
        carry: "",
        sort: 98,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1068: {
        recordId: 99,
        id: "Q1068",
        name: "比大小排序（50以内）",
        desc: "例题：45 < 23 < 48 < 12",
        showType: "27",
        rules: {
            range: {
                max: 50,
                min: 1
            },
            numCount: 4
        },
        colNum: 2,
        challenge: !1,
        phSize: 5,
        carry: "",
        sort: 99,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q1077: {
        recordId: 101,
        id: "Q1077",
        name: "比大小排序（千以内）",
        desc: "例题：145 < 112 < 167 < 123",
        showType: "27",
        rules: {
            range: {
                max: 999,
                min: 100
            },
            numCount: 4
        },
        colNum: 2,
        challenge: !1,
        phSize: 5,
        carry: "",
        sort: 101,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q30001: {
        recordId: 163,
        id: "Q30001",
        name: "20以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 11
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 163,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q30002: {
        recordId: 154,
        id: "Q30002",
        name: "11以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 10,
                min: 1
            }, {
                max: 10,
                min: 1
            } ],
            result_add: {
                max: 11,
                min: 5
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 154,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q30003: {
        recordId: 155,
        id: "Q30003",
        name: "12以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 11,
                min: 1
            }, {
                max: 11,
                min: 1
            } ],
            result_add: {
                max: 12,
                min: 5
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 155,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q30004: {
        recordId: 156,
        id: "Q30004",
        name: "13以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 12,
                min: 1
            }, {
                max: 12,
                min: 1
            } ],
            result_add: {
                max: 13,
                min: 5
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 156,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q30005: {
        recordId: 157,
        id: "Q30005",
        name: "14以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 13,
                min: 1
            }, {
                max: 13,
                min: 1
            } ],
            result_add: {
                max: 14,
                min: 5
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 157,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q30006: {
        recordId: 158,
        id: "Q30006",
        name: "15以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 14,
                min: 1
            }, {
                max: 14,
                min: 1
            } ],
            result_add: {
                max: 15,
                min: 6
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 158,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q30007: {
        recordId: 159,
        id: "Q30007",
        name: "16以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 15,
                min: 1
            }, {
                max: 15,
                min: 1
            } ],
            result_add: {
                max: 16,
                min: 7
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 159,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q30008: {
        recordId: 160,
        id: "Q30008",
        name: "17以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 16,
                min: 1
            }, {
                max: 16,
                min: 1
            } ],
            result_add: {
                max: 17,
                min: 8
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 160,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q30009: {
        recordId: 161,
        id: "Q30009",
        name: "18以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 17,
                min: 1
            }, {
                max: 17,
                min: 1
            } ],
            result_add: {
                max: 18,
                min: 9
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 161,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q30010: {
        recordId: 162,
        id: "Q30010",
        name: "19以内的分与合",
        desc: "例题：图形题",
        showType: "2",
        rules: {
            isadd: !0,
            itemcount: 2,
            range_add: [ {
                max: 18,
                min: 1
            }, {
                max: 18,
                min: 1
            } ],
            result_add: {
                max: 19,
                min: 10
            }
        },
        colNum: 5,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 162,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7001: {
        recordId: 104,
        id: "Q7001",
        name: "10以内最大能填几",
        desc: "例题：9-( )>5,5+( )<10",
        showType: "5.1",
        rules: {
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
                max: 10,
                min: 2
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 9,
                min: 2
            },
            result_sub: {
                max: 8,
                min: 2
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 104,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7002: {
        recordId: 105,
        id: "Q7002",
        name: "20以内最大能填几",
        desc: "例题：13-( )>6,12+( )<18",
        showType: "5.1",
        rules: {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 19,
                min: 5
            },
            result_sub: {
                max: 18,
                min: 2
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 105,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7003: {
        recordId: 107,
        id: "Q7003",
        name: "50以内最大能填几",
        desc: "例题：13-( )>6,12+( )<18",
        showType: "5.1",
        rules: {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 40,
                min: 10
            }, {
                max: 40,
                min: 10
            } ],
            range_sub: [ {
                max: 50,
                min: 20
            }, {
                max: 40,
                min: 10
            } ],
            result_add: {
                max: 48,
                min: 20
            },
            result_sub: {
                max: 40,
                min: 10
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 107,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7004: {
        recordId: 120,
        id: "Q7004",
        name: "10以内最小能填几",
        desc: "例题：9-( )<5,( )-3>2",
        showType: "5.2",
        rules: {
            genId: 1,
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
                max: 10,
                min: 2
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 6
            },
            result_sub: {
                max: 8,
                min: 2
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 120,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7005: {
        recordId: 121,
        id: "Q7005",
        name: "20以内最小能填几",
        desc: "例题：13-( )<6,( )-9<4",
        showType: "5.2",
        rules: {
            genId: 1,
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 10
            },
            result_sub: {
                max: 18,
                min: 2
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 121,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7006: {
        recordId: 123,
        id: "Q7006",
        name: "50以内最小能填几",
        desc: "例题：13-( )<6,( )-12>18",
        showType: "5.2",
        rules: {
            genId: 1,
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 49,
                min: 1
            }, {
                max: 49,
                min: 1
            } ],
            range_sub: [ {
                max: 50,
                min: 20
            }, {
                max: 40,
                min: 10
            } ],
            result_add: {
                max: 50,
                min: 30
            },
            result_sub: {
                max: 40,
                min: 10
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 123,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7007: {
        recordId: 111,
        id: "Q7007",
        name: "表内乘法最大能填几",
        desc: "例题：5×( )<27,9×( )=22",
        showType: "5.1",
        rules: {
            ismul: !0,
            itemcount: 2,
            range_mul: [ {
                max: 9,
                min: 2
            }, {
                max: 9,
                min: 2
            } ]
        },
        colNum: 4,
        challenge: !0,
        phSize: 0,
        carry: "",
        sort: 111,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7008: {
        recordId: 109,
        id: "Q7008",
        name: "100以内最大能填几",
        desc: "例题：63-( )>26,42+( )<88",
        showType: "5.1",
        rules: {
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
                max: 99,
                min: 20
            }, {
                max: 90,
                min: 10
            } ],
            result_add: {
                max: 98,
                min: 20
            },
            result_sub: {
                max: 90,
                min: 10
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 109,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7009: {
        recordId: 125,
        id: "Q7009",
        name: "100以内最小能填几",
        desc: "例题：83-( )<66,( )-12>18",
        showType: "5.2",
        rules: {
            genId: 1,
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 99,
                min: 1
            }, {
                max: 99,
                min: 1
            } ],
            range_sub: [ {
                max: 99,
                min: 20
            }, {
                max: 90,
                min: 10
            } ],
            result_add: {
                max: 99,
                min: 60
            },
            result_sub: {
                max: 90,
                min: 10
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 125,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7010: {
        recordId: 137,
        id: "Q7010",
        name: "比字题（5以内）",
        desc: "例题：比2大1的是( ) ( )比5少2",
        showType: "17",
        rules: {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 4,
                min: 1
            }, {
                max: 4,
                min: 1
            } ],
            range_sub: [ {
                max: 5,
                min: 2
            }, {
                max: 4,
                min: 1
            } ],
            result_add: {
                max: 5,
                min: 2
            },
            result_sub: {
                max: 4,
                min: 1
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 4,
        carry: "",
        sort: 137,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7011: {
        recordId: 138,
        id: "Q7011",
        name: "比字题（10以内）",
        desc: "例题：比2大1的是( ) ( )比5少2",
        showType: "17",
        rules: {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 10,
                min: 1
            }, {
                max: 10,
                min: 1
            } ],
            range_sub: [ {
                max: 10,
                min: 6
            }, {
                max: 10,
                min: 1
            } ],
            result_add: {
                max: 10,
                min: 6
            },
            result_sub: {
                max: 10,
                min: 1
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 5,
        carry: "",
        sort: 138,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7012: {
        recordId: 139,
        id: "Q7012",
        name: "比字题（20以内）",
        desc: "例题：比12大4的是( ) ( )比15少12",
        showType: "17",
        rules: {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 9,
                min: 1
            } ],
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 11
            },
            result_sub: {
                max: 19,
                min: 1
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 5,
        carry: "",
        sort: 139,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7013: {
        recordId: 140,
        id: "Q7013",
        name: "比字题（50以内）",
        desc: "例题：比21大11的是( ) ( )比45少22",
        showType: "17",
        rules: {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 49,
                min: 10
            }, {
                max: 49,
                min: 10
            } ],
            range_sub: [ {
                max: 49,
                min: 10
            }, {
                max: 49,
                min: 10
            } ],
            result_add: {
                max: 49,
                min: 10
            },
            result_sub: {
                max: 49,
                min: 10
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 5,
        carry: "",
        sort: 140,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7014: {
        recordId: 141,
        id: "Q7014",
        name: "比字题（100以内）",
        desc: "例题：比36大51的是( ) ( )比50少27",
        showType: "17",
        rules: {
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
            result_add: {
                max: 99,
                min: 10
            },
            result_sub: {
                max: 99,
                min: 10
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 5,
        carry: "",
        sort: 141,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7015: {
        recordId: 103,
        id: "Q7015",
        name: "5以内最大能填几",
        desc: "例题：5-( )>3,2+( )<4",
        showType: "5.1",
        rules: {
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 4,
                min: 0
            }, {
                max: 4,
                min: 0
            } ],
            range_sub: [ {
                max: 5,
                min: 1
            }, {
                max: 5,
                min: 0
            } ],
            result_add: {
                max: 4,
                min: 1
            },
            result_sub: {
                max: 5,
                min: 1
            }
        },
        colNum: 4,
        challenge: !0,
        phSize: 0,
        carry: "",
        sort: 103,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7016: {
        recordId: 119,
        id: "Q7016",
        name: "5以内最小能填几",
        desc: "例题：4-( )<2,( )-3>2",
        showType: "5.2",
        rules: {
            genId: 1,
            isadd: !0,
            issub: !0,
            itemcount: 2,
            range_add: [ {
                max: 4,
                min: 1
            }, {
                max: 4,
                min: 1
            } ],
            range_sub: [ {
                max: 5,
                min: 1
            }, {
                max: 5,
                min: 0
            } ],
            result_add: {
                max: 5,
                min: 2
            },
            result_sub: {
                max: 5,
                min: 1
            }
        },
        colNum: 4,
        challenge: !0,
        phSize: 0,
        carry: "",
        sort: 119,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7017: {
        recordId: 117,
        id: "Q7017",
        name: "表内乘法最小能填几",
        desc: "例题：5×( )>24,9×( )>26",
        showType: "5.2",
        rules: {
            genId: 1,
            ismul: !0,
            itemcount: 2,
            range_mul: [ {
                max: 9,
                min: 2
            }, {
                max: 9,
                min: 2
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 117,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7018: {
        recordId: 106,
        id: "Q7018",
        name: "20以内最大能填几（不进退位）",
        desc: "例题：13-( )>6,12+( )<18",
        showType: "5.1",
        rules: {
            carry: "no",
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 2,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 19,
                min: 5
            },
            result_sub: {
                max: 18,
                min: 2
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 106,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7019: {
        recordId: 108,
        id: "Q7019",
        name: "50以内最大能填几（不进退位）",
        desc: "例题：13-( )>6,12+( )<18",
        showType: "5.1",
        rules: {
            carry: "no",
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 2,
            range_add: [ {
                max: 40,
                min: 10
            }, {
                max: 40,
                min: 10
            } ],
            range_sub: [ {
                max: 50,
                min: 20
            }, {
                max: 40,
                min: 10
            } ],
            result_add: {
                max: 48,
                min: 20
            },
            result_sub: {
                max: 40,
                min: 10
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 108,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7020: {
        recordId: 110,
        id: "Q7020",
        name: "100以内最大能填几（不进退位）",
        desc: "例题：63-( )>26,42+( )<88",
        showType: "5.1",
        rules: {
            carry: "no",
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 2,
            range_add: [ {
                max: 90,
                min: 10
            }, {
                max: 90,
                min: 10
            } ],
            range_sub: [ {
                max: 99,
                min: 20
            }, {
                max: 90,
                min: 10
            } ],
            result_add: {
                max: 98,
                min: 20
            },
            result_sub: {
                max: 90,
                min: 10
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 110,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7021: {
        recordId: 122,
        id: "Q7021",
        name: "20以内最小能填几（不进退位）",
        desc: "例题：13-( )<6,( )-9<4",
        showType: "5.2",
        rules: {
            carry: "no",
            genId: 1,
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 2,
            range_add: [ {
                max: 19,
                min: 1
            }, {
                max: 19,
                min: 1
            } ],
            range_sub: [ {
                max: 20,
                min: 11
            }, {
                max: 9,
                min: 1
            } ],
            result_add: {
                max: 20,
                min: 10
            },
            result_sub: {
                max: 18,
                min: 2
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 122,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7022: {
        recordId: 124,
        id: "Q7022",
        name: "50以内最小能填几（不进退位）",
        desc: "例题：13-( )<6,( )-12>18",
        showType: "5.2",
        rules: {
            carry: "no",
            genId: 1,
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 2,
            range_add: [ {
                max: 49,
                min: 1
            }, {
                max: 49,
                min: 1
            } ],
            range_sub: [ {
                max: 50,
                min: 20
            }, {
                max: 40,
                min: 10
            } ],
            result_add: {
                max: 50,
                min: 30
            },
            result_sub: {
                max: 40,
                min: 10
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 124,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7023: {
        recordId: 126,
        id: "Q7023",
        name: "100以内最小能填几（不进退位）",
        desc: "例题：83-( )<66,( )-12>18",
        showType: "5.2",
        rules: {
            carry: "no",
            genId: 1,
            isadd: !0,
            issub: !0,
            borrow: "no",
            itemcount: 2,
            range_add: [ {
                max: 99,
                min: 1
            }, {
                max: 99,
                min: 1
            } ],
            range_sub: [ {
                max: 99,
                min: 20
            }, {
                max: 90,
                min: 10
            } ],
            result_add: {
                max: 99,
                min: 60
            },
            result_sub: {
                max: 90,
                min: 10
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 126,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7024: {
        recordId: 118,
        id: "Q7024",
        name: "表内除法最小能填几",
        desc: "例题：36÷( )>3",
        showType: "5.2",
        rules: {
            genId: 1,
            isdiv: !0,
            itemcount: 2,
            range_div: [ {
                max: 81,
                min: 2
            }, {
                max: 9,
                min: 2
            } ],
            result_div: {
                max: 9,
                min: 2
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 118,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7025: {
        recordId: 112,
        id: "Q7025",
        name: "表内除法最大能填几",
        desc: "例题：56÷( )>7",
        showType: "5.1",
        rules: {
            isdiv: !0,
            itemcount: 2,
            range_div: [ {
                max: 81,
                min: 2
            }, {
                max: 9,
                min: 2
            } ],
            result_div: {
                max: 9,
                min: 2
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 112,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7026: {
        recordId: 113,
        id: "Q7026",
        name: "三位数最大填几（个位）",
        desc: "例题：12□ < 124",
        showType: "5.11",
        rules: {
            mode: "digit",
            range: {
                max: 999,
                min: 100
            },
            digitCount: 3,
            placeholderPos: "units"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 113,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7027: {
        recordId: 114,
        id: "Q7027",
        name: "三位数最大填几（十位）",
        desc: "例题：1□3 < 133",
        showType: "5.11",
        rules: {
            mode: "digit",
            range: {
                max: 999,
                min: 100
            },
            digitCount: 3,
            placeholderPos: "tens"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 114,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7028: {
        recordId: 115,
        id: "Q7028",
        name: "四位数最大填几（个位）",
        desc: "例题：856□ < 8567",
        showType: "5.11",
        rules: {
            mode: "digit",
            range: {
                max: 9999,
                min: 1e3
            },
            digitCount: 4,
            placeholderPos: "units"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 115,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7029: {
        recordId: 116,
        id: "Q7029",
        name: "四位数最大填几（十位）",
        desc: "例题：85□6 < 8576",
        showType: "5.11",
        rules: {
            mode: "digit",
            range: {
                max: 9999,
                min: 1e3
            },
            digitCount: 4,
            placeholderPos: "tens"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 116,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7030: {
        recordId: 127,
        id: "Q7030",
        name: "三位数最小填几（个位）",
        desc: "例题：12□ > 123",
        showType: "5.21",
        rules: {
            mode: "digit",
            genId: 1,
            range: {
                max: 999,
                min: 100
            },
            digitCount: 3,
            placeholderPos: "units"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 127,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7031: {
        recordId: 128,
        id: "Q7031",
        name: "三位数最小填几（十位）",
        desc: "例题：1□3 > 123",
        showType: "5.21",
        rules: {
            mode: "digit",
            genId: 1,
            range: {
                max: 999,
                min: 100
            },
            digitCount: 3,
            placeholderPos: "tens"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 128,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7032: {
        recordId: 129,
        id: "Q7032",
        name: "四位数最小填几（个位）",
        desc: "例题：856□ > 8565",
        showType: "5.21",
        rules: {
            mode: "digit",
            genId: 1,
            range: {
                max: 9999,
                min: 1e3
            },
            digitCount: 4,
            placeholderPos: "units"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 129,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7033: {
        recordId: 130,
        id: "Q7033",
        name: "四位数最小填几（十位）",
        desc: "例题：85□6 > 8565",
        showType: "5.21",
        rules: {
            mode: "digit",
            genId: 1,
            range: {
                max: 9999,
                min: 1e3
            },
            digitCount: 4,
            placeholderPos: "tens"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 130,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7034: {
        recordId: 131,
        id: "Q7034",
        name: "三位数最大填几（百位）",
        desc: "例题：1□3 < 233",
        showType: "5.11",
        rules: {
            mode: "digit",
            range: {
                max: 999,
                min: 100
            },
            digitCount: 3,
            placeholderPos: "hundreds"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 131,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7035: {
        recordId: 132,
        id: "Q7035",
        name: "四位数最大填几（百位）",
        desc: "例题：8□67 < 8967",
        showType: "5.11",
        rules: {
            mode: "digit",
            range: {
                max: 9999,
                min: 1e3
            },
            digitCount: 4,
            placeholderPos: "hundreds"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 132,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7036: {
        recordId: 133,
        id: "Q7036",
        name: "四位数最大填几（千位）",
        desc: "例题：□567 < 8567",
        showType: "5.11",
        rules: {
            mode: "digit",
            range: {
                max: 9999,
                min: 1e3
            },
            digitCount: 4,
            placeholderPos: "thousands"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 133,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7037: {
        recordId: 134,
        id: "Q7037",
        name: "三位数最小填几（百位）",
        desc: "例题：1□3 > 233",
        showType: "5.21",
        rules: {
            mode: "digit",
            genId: 1,
            range: {
                max: 999,
                min: 100
            },
            digitCount: 3,
            placeholderPos: "hundreds"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 134,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7038: {
        recordId: 135,
        id: "Q7038",
        name: "四位数最小填几（百位）",
        desc: "例题：8□67 > 8667",
        showType: "5.21",
        rules: {
            mode: "digit",
            genId: 1,
            range: {
                max: 9999,
                min: 1e3
            },
            digitCount: 4,
            placeholderPos: "hundreds"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 135,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Q7039: {
        recordId: 136,
        id: "Q7039",
        name: "四位数最小填几（千位）",
        desc: "例题：□567 > 7567",
        showType: "5.21",
        rules: {
            mode: "digit",
            genId: 1,
            range: {
                max: 9999,
                min: 1e3
            },
            digitCount: 4,
            placeholderPos: "thousands"
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 136,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0021: {
        recordId: 645,
        id: "R0021",
        name: "单位相同比大小",
        desc: "例题：5角〇6角 5元6角〇5元2角",
        showType: "5",
        rules: {
            type: "money",
            genId: 1,
            subRules: [ {
                isadd: !0,
                issub: !0,
                itemcount: 2,
                range_add: [ {
                    max: 8,
                    min: 1
                }, {
                    max: 8,
                    min: 1
                } ],
                range_sub: [ {
                    max: 9,
                    min: 2
                }, {
                    max: 8,
                    min: 1
                } ],
                result_add: {
                    max: 9,
                    min: 2
                },
                result_sub: {
                    max: 8,
                    min: 1
                }
            }, {
                isadd: !0,
                issub: !0,
                itemcount: 2,
                range_add: [ {
                    max: 99,
                    min: 11
                }, {
                    max: 9,
                    min: 1
                } ],
                range_sub: [ {
                    max: 98,
                    min: 11
                }, {
                    max: 9,
                    min: 1
                } ],
                result_add: {
                    max: 99,
                    min: 20
                },
                result_sub: {
                    max: 89,
                    min: 2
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
        sort: 645,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0022: {
        recordId: 646,
        id: "R0022",
        name: "数量相同比大小",
        desc: "例题：5元〇5角 3元6角〇3角6分",
        showType: "5",
        rules: {
            type: "money",
            genId: 2,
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
        sort: 646,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    R0023: {
        recordId: 647,
        id: "R0023",
        name: "换算后比大小",
        desc: "例题：5元〇5角 3元6角〇3角6分",
        showType: "5",
        rules: {
            type: "money",
            genId: 3,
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
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 647,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    S0011: {
        recordId: 656,
        id: "S0011",
        name: "单位相同比大小",
        desc: "例题：5小时〇6分钟",
        showType: "5",
        rules: {
            type: "time",
            genId: 1,
            subRules: [ {
                isadd: !0,
                issub: !0,
                itemcount: 2,
                range_add: [ {
                    max: 8,
                    min: 1
                }, {
                    max: 8,
                    min: 1
                } ],
                range_sub: [ {
                    max: 9,
                    min: 2
                }, {
                    max: 8,
                    min: 1
                } ],
                result_add: {
                    max: 9,
                    min: 2
                },
                result_sub: {
                    max: 8,
                    min: 1
                }
            }, {
                isadd: !0,
                issub: !0,
                itemcount: 2,
                range_add: [ {
                    max: 99,
                    min: 11
                }, {
                    max: 9,
                    min: 1
                } ],
                range_sub: [ {
                    max: 98,
                    min: 11
                }, {
                    max: 9,
                    min: 1
                } ],
                result_add: {
                    max: 99,
                    min: 20
                },
                result_sub: {
                    max: 89,
                    min: 2
                }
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
        sort: 656,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    S0012: {
        recordId: 657,
        id: "S0012",
        name: "数量相同比大小",
        desc: "例题：5小时〇5分钟",
        showType: "5",
        rules: {
            type: "time",
            genId: 2,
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
        sort: 657,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    S0013: {
        recordId: 658,
        id: "S0013",
        name: "换算后比大小",
        desc: "例题：3小时〇300分钟",
        showType: "5",
        rules: {
            type: "time",
            genId: 3,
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
        sort: 658,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    TN001: {
        recordId: 699,
        id: "TN001",
        name: "20以内数的组成",
        desc: "例题：14由1个十和4个一组成",
        showType: "19",
        rules: {
            itemcount: 1,
            result_range: {
                max: 20,
                min: 11
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 699,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    TN002: {
        recordId: 700,
        id: "TN002",
        name: "30以内数的组成",
        desc: "例题：个位上是2十位上是2的数是()",
        showType: "19",
        rules: {
            itemcount: 1,
            result_range: {
                max: 30,
                min: 21
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 700,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    TN003: {
        recordId: 701,
        id: "TN003",
        name: "40以内数的组成",
        desc: "例题：34的个位上是( )十位上是( )",
        showType: "19",
        rules: {
            itemcount: 1,
            result_range: {
                max: 40,
                min: 31
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 701,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    TN004: {
        recordId: 702,
        id: "TN004",
        name: "50以内数的组成",
        desc: "例题：个位上是9十位上是4该数是( )",
        showType: "19",
        rules: {
            itemcount: 1,
            result_range: {
                max: 50,
                min: 41
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 702,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    TN005: {
        recordId: 703,
        id: "TN005",
        name: "100以内数的组成",
        desc: "例题：86个位上是( )十位上是( )",
        showType: "19",
        rules: {
            itemcount: 1,
            result_range: {
                max: 99,
                min: 51
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 703,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    TN006: {
        recordId: 704,
        id: "TN006",
        name: "1000以内数的组成",
        desc: "例题：730由7个百、3个十和0个一组成",
        showType: "19",
        rules: {
            itemcount: 1,
            result_range: {
                max: 999,
                min: 100
            }
        },
        colNum: 1,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 704,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    TN007: {
        recordId: 705,
        id: "TN007",
        name: "10000以内数的组成",
        desc: "例题：1234由1个千、2个百、3个十和4个一组成",
        showType: "19",
        rules: {
            itemcount: 1,
            result_range: {
                max: 9999,
                min: 1e3
            }
        },
        colNum: 1,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 705,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    V0005: {
        recordId: 691,
        id: "V0005",
        name: "单位相同比大小",
        desc: "例题：5立方米〇6立方厘米",
        showType: "5",
        rules: {
            type: "volume",
            genId: 1,
            subRules: [ {
                isadd: !0,
                issub: !0,
                itemcount: 2,
                range_add: [ {
                    max: 8,
                    min: 1
                }, {
                    max: 8,
                    min: 1
                } ],
                range_sub: [ {
                    max: 9,
                    min: 2
                }, {
                    max: 8,
                    min: 1
                } ],
                result_add: {
                    max: 9,
                    min: 2
                },
                result_sub: {
                    max: 8,
                    min: 1
                }
            }, {
                isadd: !0,
                issub: !0,
                itemcount: 2,
                range_add: [ {
                    max: 99,
                    min: 11
                }, {
                    max: 9,
                    min: 1
                } ],
                range_sub: [ {
                    max: 98,
                    min: 11
                }, {
                    max: 9,
                    min: 1
                } ],
                result_add: {
                    max: 99,
                    min: 20
                },
                result_sub: {
                    max: 89,
                    min: 2
                }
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
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 691,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    V0006: {
        recordId: 692,
        id: "V0006",
        name: "数量相同比大小",
        desc: "例题：5立方米〇5立方厘米",
        showType: "5",
        rules: {
            type: "volume",
            genId: 2,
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
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 692,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    V0007: {
        recordId: 693,
        id: "V0007",
        name: "换算后比大小",
        desc: "例题：3立方米〇300立方厘米",
        showType: "5",
        rules: {
            type: "volume",
            genId: 3,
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
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 693,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0001: {
        recordId: 736,
        id: "X0001",
        name: "10以内相邻数",
        desc: "例题：1、( )、3",
        showType: "7",
        rules: {
            itemcount: 3,
            resultrange: {
                inc: [ 1 ],
                max: 10,
                min: 1
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 736,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0002: {
        recordId: 738,
        id: "X0002",
        name: "20以内相邻数",
        desc: "例题：17、( )、19",
        showType: "7",
        rules: {
            itemcount: 3,
            resultrange: {
                inc: [ 1 ],
                max: 20,
                min: 5
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 738,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0003: {
        recordId: 741,
        id: "X0003",
        name: "50以内相邻数",
        desc: "例题：35、( )、37",
        showType: "7",
        rules: {
            itemcount: 3,
            resultrange: {
                inc: [ 1 ],
                max: 50,
                min: 30
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 741,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0004: {
        recordId: 746,
        id: "X0004",
        name: "100以内相邻数",
        desc: "例题：67( )69、72( )74",
        showType: "7",
        rules: {
            itemcount: 3,
            resultrange: {
                inc: [ 1 ],
                max: 99,
                min: 20
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 746,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0005: {
        recordId: 749,
        id: "X0005",
        name: "10以内找规律",
        desc: "例题：1、3、( )、7",
        showType: "7.1",
        rules: {
            itemcount: 5,
            resultrange: {
                inc: [ 1, 2 ],
                max: 10,
                min: 1
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 749,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0006: {
        recordId: 751,
        id: "X0006",
        name: "20以内找规律",
        desc: "例题：17、( )、19、12、( )、14",
        showType: "7.1",
        rules: {
            itemcount: 5,
            resultrange: {
                inc: [ 1, 2, 3 ],
                max: 20,
                min: 5
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 751,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0007: {
        recordId: 752,
        id: "X0007",
        name: "50以内找规律",
        desc: "例题：27、( )、29、( )、32",
        showType: "7.1",
        rules: {
            itemcount: 8,
            resultrange: {
                inc: [ 2, 3, 4, 5 ],
                max: 50,
                min: 10
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 752,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0008: {
        recordId: 753,
        id: "X0008",
        name: "100以内找规律",
        desc: "例题：67、( )、69、72、( )、74",
        showType: "7.1",
        rules: {
            itemcount: 8,
            resultrange: {
                inc: [ 2, 3, 4, 5 ],
                max: 99,
                min: 20
            }
        },
        colNum: 2,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 753,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0009: {
        recordId: 739,
        id: "X0009",
        name: "30以内相邻数",
        desc: "例题：17、( )、19",
        showType: "7",
        rules: {
            itemcount: 3,
            resultrange: {
                inc: [ 1 ],
                max: 30,
                min: 15
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 739,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0010: {
        recordId: 737,
        id: "X0010",
        name: "15以内相邻数",
        desc: "例题：10、( )、13",
        showType: "7",
        rules: {
            itemcount: 3,
            resultrange: {
                inc: [ 1 ],
                max: 15,
                min: 5
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 737,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0011: {
        recordId: 750,
        id: "X0011",
        name: "15以内找规律",
        desc: "例题：6、8、( )、12",
        showType: "7.1",
        rules: {
            itemcount: 5,
            resultrange: {
                inc: [ 1, 2 ],
                max: 15,
                min: 3
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 750,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0012: {
        recordId: 743,
        id: "X0012",
        name: "70以内相邻数",
        desc: "例题：65、( )、67",
        showType: "7",
        rules: {
            itemcount: 3,
            resultrange: {
                inc: [ 1 ],
                max: 70,
                min: 50
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 743,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0013: {
        recordId: 744,
        id: "X0013",
        name: "80以内相邻数",
        desc: "例题：76、( )、78",
        showType: "7",
        rules: {
            itemcount: 3,
            resultrange: {
                inc: [ 1 ],
                max: 80,
                min: 60
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 744,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0014: {
        recordId: 745,
        id: "X0014",
        name: "90以内相邻数",
        desc: "例题：78、( )、80",
        showType: "7",
        rules: {
            itemcount: 3,
            resultrange: {
                inc: [ 1 ],
                max: 90,
                min: 70
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 745,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0015: {
        recordId: 742,
        id: "X0015",
        name: "60以内相邻数",
        desc: "例题：55、( )、57",
        showType: "7",
        rules: {
            itemcount: 3,
            resultrange: {
                inc: [ 1 ],
                max: 60,
                min: 40
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 742,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0016: {
        recordId: 747,
        id: "X0016",
        name: "整十数的相邻数(不含100)",
        desc: "例题：69( )71、49( )51",
        showType: "7",
        rules: {
            itemcount: 3,
            resultrange: {
                in: [ 10, 20, 30, 40, 50, 60, 70, 80, 90 ],
                inc: [ 1 ]
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 747,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0017: {
        recordId: 748,
        id: "X0017",
        name: "整十数的相邻数(含100)",
        desc: "例题：69( )71、99( )101",
        showType: "7",
        rules: {
            itemcount: 3,
            resultrange: {
                in: [ 10, 20, 30, 40, 50, 60, 70, 80, 90, 100 ],
                inc: [ 1 ]
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 748,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    X0019: {
        recordId: 740,
        id: "X0019",
        name: "40以内相邻数",
        desc: "例题：34、( )、36",
        showType: "7",
        rules: {
            itemcount: 3,
            resultrange: {
                inc: [ 1 ],
                max: 40,
                min: 20
            }
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 740,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Z0010: {
        recordId: 667,
        id: "Z0010",
        name: "单位相同比大小",
        desc: "例题：5吨〇6千克",
        showType: "5",
        rules: {
            type: "weight",
            genId: 1,
            subRules: [ {
                isadd: !0,
                issub: !0,
                itemcount: 2,
                range_add: [ {
                    max: 8,
                    min: 1
                }, {
                    max: 8,
                    min: 1
                } ],
                range_sub: [ {
                    max: 9,
                    min: 2
                }, {
                    max: 8,
                    min: 1
                } ],
                result_add: {
                    max: 9,
                    min: 2
                },
                result_sub: {
                    max: 8,
                    min: 1
                }
            }, {
                isadd: !0,
                issub: !0,
                itemcount: 2,
                range_add: [ {
                    max: 99,
                    min: 11
                }, {
                    max: 9,
                    min: 1
                } ],
                range_sub: [ {
                    max: 98,
                    min: 11
                }, {
                    max: 9,
                    min: 1
                } ],
                result_add: {
                    max: 99,
                    min: 20
                },
                result_sub: {
                    max: 89,
                    min: 2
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
        sort: 667,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Z0011: {
        recordId: 668,
        id: "Z0011",
        name: "数量相同比大小",
        desc: "例题：5吨〇5千克",
        showType: "5",
        rules: {
            type: "weight",
            genId: 2,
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
        sort: 668,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    Z0012: {
        recordId: 669,
        id: "Z0012",
        name: "换算后比大小",
        desc: "例题：3吨〇300千克",
        showType: "5",
        rules: {
            type: "weight",
            genId: 3,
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
        sort: 669,
        status: 1,
        gen: !0,
        ruleVersion: 1
    }
};