module.exports = {
    CB001: {
        recordId: 1,
        id: "CB001",
        name: "立方体计数（简单）",
        desc: "例题：数出图中小方块的个数",
        showType: "24",
        rules: {
            maxCubes: 7,
            minCubes: 4,
            layerCount: 2
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 1,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    CB002: {
        recordId: 2,
        id: "CB002",
        name: "立方体计数（中等）",
        desc: "例题：数出图中小方块的个数",
        showType: "24",
        rules: {
            maxCubes: 11,
            minCubes: 6,
            layerCount: 3
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 2,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    CB003: {
        recordId: 3,
        id: "CB003",
        name: "立方体计数（困难）",
        desc: "例题：数出图中小方块的个数",
        showType: "24",
        rules: {
            maxCubes: 15,
            minCubes: 9,
            layerCount: 4
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 3,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    J0001: {
        recordId: 821,
        id: "J0001",
        name: "量角的度数",
        desc: "图形题",
        showType: "14",
        rules: {
            type: "angle",
            itemcount: 1,
            result_range: {
                max: 146,
                min: 25
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 821,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    J0002: {
        recordId: 822,
        id: "J0002",
        name: "量角的度数（5度）",
        desc: "图形题",
        showType: "14",
        rules: {
            type: "angle",
            itemcount: 1,
            result_range: {
                in: [ 35, 45, 55, 65, 75, 85, 95, 105, 115, 125, 135, 145, 155 ],
                max: 146,
                min: 25
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 822,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    J0003: {
        recordId: 823,
        id: "J0003",
        name: "量角的度数（10度)",
        desc: "图形题",
        showType: "14",
        rules: {
            type: "angle",
            itemcount: 1,
            result_range: {
                in: [ 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150 ],
                max: 146,
                min: 25
            }
        },
        colNum: 3,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 823,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    V001: {
        recordId: 4,
        id: "V001",
        name: "三视图观察（简单）",
        desc: "例题：从哪个面看到的是这个图形",
        showType: "25",
        rules: {
            maxCubes: 7,
            minCubes: 4,
            layerCount: 2
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 4,
        status: 1,
        gen: !1,
        ruleVersion: 1
    },
    V002: {
        recordId: 5,
        id: "V002",
        name: "三视图观察（中等）",
        desc: "例题：从哪个面看到的是这个图形",
        showType: "25",
        rules: {
            maxCubes: 9,
            minCubes: 5,
            layerCount: 3
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 5,
        status: 1,
        gen: !1,
        ruleVersion: 1
    },
    V003: {
        recordId: 6,
        id: "V003",
        name: "三视图观察（困难）",
        desc: "例题：从哪个面看到的是这个图形",
        showType: "25",
        rules: {
            maxCubes: 12,
            minCubes: 7,
            layerCount: 3
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 6,
        status: 1,
        gen: !1,
        ruleVersion: 1
    },
    ZC004: {
        recordId: 824,
        id: "ZC004",
        name: "求平面图形的周长",
        desc: "点击选择图形",
        showType: "16.1",
        rules: {
            selections: [ {
                cn: "长方形",
                type: "changfang",
                selected: !0
            }, {
                cn: "正方形",
                type: "zhengfang",
                selected: !1
            }, {
                cn: "L形",
                type: "lxing",
                selected: !1
            }, {
                cn: "凹形",
                type: "aoxing",
                selected: !1
            }, {
                cn: "凸形",
                type: "tuxing",
                selected: !1
            }, {
                cn: "平行四边形",
                type: "pingxing",
                selected: !1
            }, {
                cn: "梯形",
                type: "tixing",
                selected: !1
            }, {
                cn: "三角形",
                type: "sanjiao",
                selected: !1
            }, {
                cn: "圆形",
                type: "yuanxing",
                selected: !1
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 824,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC005: {
        recordId: 825,
        id: "ZC005",
        name: "求平面图形的面积",
        desc: "点击选择图形",
        showType: "16",
        rules: {
            selections: [ {
                cn: "长方形",
                type: "changfang",
                selected: !0
            }, {
                cn: "正方形",
                type: "zhengfang",
                selected: !1
            }, {
                cn: "L型",
                type: "lxing",
                selected: !1
            }, {
                cn: "凹形",
                type: "aoxing",
                selected: !1
            }, {
                cn: "凸形",
                type: "tuxing",
                selected: !1
            }, {
                cn: "平行四边形",
                type: "pingxing",
                selected: !1
            }, {
                cn: "梯形",
                type: "tixing",
                selected: !1
            }, {
                cn: "三角形",
                type: "sanjiao",
                selected: !1
            }, {
                cn: "圆形",
                type: "yuanxing",
                selected: !1
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 825,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC006: {
        recordId: 835,
        id: "ZC006",
        name: "求立体图形的表面积",
        desc: "点击选择图形",
        showType: "16.2",
        rules: {
            selections: [ {
                cn: "正方体",
                type: "cube",
                selected: !0
            }, {
                cn: "长方体",
                type: "square_prism",
                selected: !1
            }, {
                cn: "圆柱体",
                type: "cylinder",
                selected: !1
            }, {
                cn: "圆锥体",
                type: "cone",
                selected: !1
            }, {
                cn: "锥柱组合",
                type: "cylinder_cone",
                selected: !1
            }, {
                cn: "锥锥组合",
                type: "cone_cone",
                selected: !1
            }, {
                cn: "两段圆柱组合",
                type: "multi_cylinder",
                selected: !1
            }, {
                cn: "空心圆柱",
                type: "hollow_cylinder",
                selected: !1
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 835,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC007: {
        recordId: 844,
        id: "ZC007",
        name: "求立体图形的体积",
        desc: "点击选择图形",
        showType: "16.3",
        rules: {
            selections: [ {
                cn: "正方体",
                type: "cube",
                selected: !0
            }, {
                cn: "长方体",
                type: "square_prism",
                selected: !1
            }, {
                cn: "圆柱体",
                type: "cylinder",
                selected: !1
            }, {
                cn: "圆锥体",
                type: "cone",
                selected: !1
            }, {
                cn: "锥柱组合",
                type: "cylinder_cone",
                selected: !1
            }, {
                cn: "锥锥组合",
                type: "cone_cone",
                selected: !1
            }, {
                cn: "两段圆柱组合",
                type: "multi_cylinder",
                selected: !1
            }, {
                cn: "空心圆柱",
                type: "hollow_cylinder",
                selected: !1
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 844,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC008: {
        recordId: 853,
        id: "ZC008",
        name: "求长方形周长",
        desc: "点击选择图形",
        showType: "16.1",
        rules: {
            selections: [ {
                cn: "长方形",
                type: "changfang",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 853,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC009: {
        recordId: 854,
        id: "ZC009",
        name: "求正方形周长",
        desc: "点击选择图形",
        showType: "16.1",
        rules: {
            selections: [ {
                cn: "正方形",
                type: "zhengfang",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 854,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC010: {
        recordId: 855,
        id: "ZC010",
        name: "求三角形周长",
        desc: "点击选择图形",
        showType: "16.1",
        rules: {
            selections: [ {
                cn: "三角形",
                type: "sanjiao",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 855,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC011: {
        recordId: 856,
        id: "ZC011",
        name: "求平行四边形周长",
        desc: "点击选择图形",
        showType: "16.1",
        rules: {
            selections: [ {
                cn: "平行四边形",
                type: "pingxing",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 856,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC012: {
        recordId: 857,
        id: "ZC012",
        name: "求梯形周长",
        desc: "点击选择图形",
        showType: "16.1",
        rules: {
            selections: [ {
                cn: "梯形",
                type: "tixing",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 857,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC013: {
        recordId: 858,
        id: "ZC013",
        name: "求圆形周长",
        desc: "点击选择图形",
        showType: "16.1",
        rules: {
            selections: [ {
                cn: "圆形",
                type: "yuanxing",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 858,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC014: {
        recordId: 859,
        id: "ZC014",
        name: "求L形周长",
        desc: "点击选择图形",
        showType: "16.1",
        rules: {
            selections: [ {
                cn: "L形",
                type: "lxing",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 859,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC015: {
        recordId: 860,
        id: "ZC015",
        name: "求凹形周长",
        desc: "点击选择图形",
        showType: "16.1",
        rules: {
            selections: [ {
                cn: "凹形",
                type: "aoxing",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 860,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC016: {
        recordId: 861,
        id: "ZC016",
        name: "求凸形周长",
        desc: "点击选择图形",
        showType: "16.1",
        rules: {
            selections: [ {
                cn: "凸形",
                type: "tuxing",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 861,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC017: {
        recordId: 826,
        id: "ZC017",
        name: "求长方形面积",
        desc: "点击选择图形",
        showType: "16",
        rules: {
            selections: [ {
                cn: "长方形",
                type: "changfang",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 826,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC018: {
        recordId: 827,
        id: "ZC018",
        name: "求正方形面积",
        desc: "点击选择图形",
        showType: "16",
        rules: {
            selections: [ {
                cn: "正方形",
                type: "zhengfang",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 827,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC019: {
        recordId: 828,
        id: "ZC019",
        name: "求三角形面积",
        desc: "点击选择图形",
        showType: "16",
        rules: {
            selections: [ {
                cn: "三角形",
                type: "sanjiao",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 828,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC020: {
        recordId: 829,
        id: "ZC020",
        name: "求平行四边形面积",
        desc: "点击选择图形",
        showType: "16",
        rules: {
            selections: [ {
                cn: "平行四边形",
                type: "pingxing",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 829,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC021: {
        recordId: 830,
        id: "ZC021",
        name: "求梯形面积",
        desc: "点击选择图形",
        showType: "16",
        rules: {
            selections: [ {
                cn: "梯形",
                type: "tixing",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 830,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC022: {
        recordId: 831,
        id: "ZC022",
        name: "求圆形面积",
        desc: "点击选择图形",
        showType: "16",
        rules: {
            selections: [ {
                cn: "圆形",
                type: "yuanxing",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 831,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC023: {
        recordId: 832,
        id: "ZC023",
        name: "求L形面积",
        desc: "点击选择图形",
        showType: "16",
        rules: {
            selections: [ {
                cn: "L型",
                type: "lxing",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 832,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC024: {
        recordId: 833,
        id: "ZC024",
        name: "求凹形面积",
        desc: "点击选择图形",
        showType: "16",
        rules: {
            selections: [ {
                cn: "凹形",
                type: "aoxing",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 833,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC025: {
        recordId: 834,
        id: "ZC025",
        name: "求凸形面积",
        desc: "点击选择图形",
        showType: "16",
        rules: {
            selections: [ {
                cn: "凸形",
                type: "tuxing",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 834,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC026: {
        recordId: 836,
        id: "ZC026",
        name: "求正方体表面积",
        desc: "点击选择图形",
        showType: "16.2",
        rules: {
            selections: [ {
                cn: "正方体",
                type: "cube",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 836,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC027: {
        recordId: 837,
        id: "ZC027",
        name: "求长方体表面积",
        desc: "点击选择图形",
        showType: "16.2",
        rules: {
            selections: [ {
                cn: "长方体",
                type: "square_prism",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 837,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC028: {
        recordId: 838,
        id: "ZC028",
        name: "求圆柱体表面积",
        desc: "点击选择图形",
        showType: "16.2",
        rules: {
            selections: [ {
                cn: "圆柱体",
                type: "cylinder",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 838,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC029: {
        recordId: 839,
        id: "ZC029",
        name: "求圆锥体表面积",
        desc: "点击选择图形",
        showType: "16.2",
        rules: {
            selections: [ {
                cn: "圆锥体",
                type: "cone",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 839,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC030: {
        recordId: 840,
        id: "ZC030",
        name: "求锥柱组合表面积",
        desc: "点击选择图形",
        showType: "16.2",
        rules: {
            selections: [ {
                cn: "锥柱组合",
                type: "cylinder_cone",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 840,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC031: {
        recordId: 841,
        id: "ZC031",
        name: "求锥锥组合表面积",
        desc: "点击选择图形",
        showType: "16.2",
        rules: {
            selections: [ {
                cn: "锥锥组合",
                type: "cone_cone",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 841,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC032: {
        recordId: 842,
        id: "ZC032",
        name: "求两段圆柱组合表面积",
        desc: "点击选择图形",
        showType: "16.2",
        rules: {
            selections: [ {
                cn: "两段圆柱组合",
                type: "multi_cylinder",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 842,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC033: {
        recordId: 843,
        id: "ZC033",
        name: "求空心圆柱表面积",
        desc: "点击选择图形",
        showType: "16.2",
        rules: {
            selections: [ {
                cn: "空心圆柱",
                type: "hollow_cylinder",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 843,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC034: {
        recordId: 845,
        id: "ZC034",
        name: "求正方体体积",
        desc: "点击选择图形",
        showType: "16.3",
        rules: {
            selections: [ {
                cn: "正方体",
                type: "cube",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 845,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC035: {
        recordId: 846,
        id: "ZC035",
        name: "求长方体体积",
        desc: "点击选择图形",
        showType: "16.3",
        rules: {
            selections: [ {
                cn: "长方体",
                type: "square_prism",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 846,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC036: {
        recordId: 847,
        id: "ZC036",
        name: "求圆柱体体积",
        desc: "点击选择图形",
        showType: "16.3",
        rules: {
            selections: [ {
                cn: "圆柱体",
                type: "cylinder",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 847,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC037: {
        recordId: 848,
        id: "ZC037",
        name: "求圆锥体体积",
        desc: "点击选择图形",
        showType: "16.3",
        rules: {
            selections: [ {
                cn: "圆锥体",
                type: "cone",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 848,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC038: {
        recordId: 849,
        id: "ZC038",
        name: "求锥柱组合体积",
        desc: "点击选择图形",
        showType: "16.3",
        rules: {
            selections: [ {
                cn: "锥柱组合",
                type: "cylinder_cone",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 849,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC039: {
        recordId: 850,
        id: "ZC039",
        name: "求锥锥组合体积",
        desc: "点击选择图形",
        showType: "16.3",
        rules: {
            selections: [ {
                cn: "锥锥组合",
                type: "cone_cone",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 850,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC040: {
        recordId: 851,
        id: "ZC040",
        name: "求两段圆柱组合体积",
        desc: "点击选择图形",
        showType: "16.3",
        rules: {
            selections: [ {
                cn: "两段圆柱组合",
                type: "multi_cylinder",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 851,
        status: 1,
        gen: !0,
        ruleVersion: 1
    },
    ZC041: {
        recordId: 852,
        id: "ZC041",
        name: "求空心圆柱体积",
        desc: "点击选择图形",
        showType: "16.3",
        rules: {
            selections: [ {
                cn: "空心圆柱",
                type: "hollow_cylinder",
                selected: !0
            } ]
        },
        colNum: 4,
        challenge: !1,
        phSize: 0,
        carry: "",
        sort: 852,
        status: 1,
        gen: !0,
        ruleVersion: 1
    }
};