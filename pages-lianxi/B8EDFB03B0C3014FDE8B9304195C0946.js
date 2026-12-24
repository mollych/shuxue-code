var n = [ "小明", "小红", "小华", "小丽", "小刚", "芳芳", "军军", "小云" ];

function r(n, r, t) {
    return n.int(r, t);
}

function t(n, r, t) {
    var u = n.int(r, t);
    return u % 10 == 0 && u++, u / 10;
}

function u(n, r, t, u, a) {
    return {
        text: n,
        kind: r,
        ops: t,
        generate: u,
        things: a || []
    };
}

var a = {
    1: [ u("{n}有{a}个{th}，又买来{b}个，一共有多少个？", "g1_add", [ "+" ], function(n) {
        return [ r(n, 3, 12), r(n, 2, 8) ];
    }, [ "苹果", "橘子", "桃子" ]), u("{n}有{a}个{th}，吃了{b}个，还剩多少个？", "g1_sub", [ "-" ], function(n) {
        var t = r(n, 8, 20);
        return [ t, r(n, 2, t - 2) ];
    }, [ "草莓", "饼干", "糖果" ]), u("{n}有{a}张贴纸，{n2}有{b}张，{n}比{n2}多多少张？", "g1_cmp", [ "-" ], function(n) {
        var t = r(n, 3, 11);
        return [ t + r(n, 2, 8), t ];
    }), u("车上原来有{a}人，到站后又上来{b}人，现在车上有多少人？", "g1_add", [ "+" ], function(n) {
        return [ r(n, 5, 14), r(n, 2, 6) ];
    }), u("{n}折了{a}只纸船，{n2}折了{b}只，{n3}折了{c}只，三人一共折了多少只？", "g1_chain", [ "+", "+" ], function(n) {
        return [ r(n, 2, 7), r(n, 2, 7), r(n, 2, 6) ];
    }), u("篮子里有{a}个鸡蛋，早上用去{b}个，中午又用去{c}个，还剩多少个？", "g1_chain", [ "-", "-" ], function(n) {
        var t = r(n, 12, 20), u = r(n, 2, 6);
        return [ t, u, r(n, 2, t - u - 1) ];
    }), u("盘子里一共有{a}个{th}，其中{b}个是红色的，其余是黄色的。黄色的有多少个？", "g1_cmp", [ "-" ], function(n) {
        var t = r(n, 8, 19);
        return [ t, r(n, 2, t - 2) ];
    }, [ "苹果", "气球", "积木" ]), u("树上有{a}只小鸟，飞走了{b}只，树上还剩多少只？", "g1_sub", [ "-" ], function(n) {
        var t = r(n, 7, 19);
        return [ t, r(n, 2, t - 2) ];
    }), u("图书角有{a}本图书，借出去{b}本，还剩多少本？", "g1_sub", [ "-" ], function(n) {
        var t = r(n, 10, 19);
        return [ t, r(n, 3, t - 2) ];
    }), u("{n}玩套圈，第一次套中{a}个，第二次套中{b}个，两次一共套中多少个？", "g1_add", [ "+" ], function(n) {
        return [ r(n, 3, 10), r(n, 2, 8) ];
    }), u("{n}要写{a}个大字，已经写好了{b}个，还要写多少个？", "g1_sub", [ "-" ], function(n) {
        var t = r(n, 10, 19);
        return [ t, r(n, 3, t - 2) ];
    }), u("排队做操，{n}的前面有{a}人，后面有{b}人，这一队一共有多少人？", "g1_chain", [ "+", "+" ], function(n) {
        return [ r(n, 2, 9), r(n, 2, 9), 1 ];
    }) ],
    2: [ u("每盒有{a}块巧克力，{b}盒一共有多少块？", "g2_mul", [ "×" ], function(n) {
        return [ r(n, 2, 9), r(n, 2, 9) ];
    }), u("把{a}个{th}平均分给{b}个小朋友，每人分到多少个？", "g2_div", [ "÷" ], function(n) {
        var t = r(n, 2, 9);
        return [ t * r(n, 2, 9), t ];
    }, [ "橘子", "糖果", "乒乓球" ]), u("{n}有{a}元零花钱，买本子用去{b}元，买铅笔用去{c}元，还剩多少元？", "g2_two", [ "-", "-" ], function(n) {
        var t = r(n, 3, 15), u = r(n, 2, 15);
        return [ t + u + r(n, 5, 30), t, u ];
    }), u("同学们做操，每排站{a}人，站满{b}排后还多出{c}人，一共有多少名同学？", "g2_two", [ "×", "+" ], function(n) {
        return [ r(n, 4, 8), r(n, 3, 7), r(n, 1, 4) ];
    }), u("{n}买了{b}袋{th}，每袋{a}个，送给同学{c}个，还剩多少个？", "g2_two", [ "×", "-" ], function(n) {
        var t = r(n, 3, 8), u = r(n, 2, 6);
        return [ t, u, r(n, 1, t * u - 1) ];
    }, [ "山楂", "话梅", "橡皮" ]), u("操场上有{a}名男生，女生比男生多{b}人，女生有多少人？", "g2_addsub", [ "+" ], function(n) {
        return [ r(n, 15, 39), r(n, 3, 12) ];
    }), u("{a}名同学去春游，每{b}人分成一组，可以分成几组？", "g2_div", [ "÷" ], function(n) {
        var t = r(n, 2, 6);
        return [ t * r(n, 3, 8), t ];
    }), u("哥哥今年{a}岁，比弟弟大{b}岁，弟弟今年多少岁？", "g2_addsub", [ "-" ], function(n) {
        var t = r(n, 2, 6);
        return [ t + r(n, 6, 13), t ];
    }), u("有{a}个{th}，每{b}个装一袋，可以装多少袋？", "g2_div", [ "÷" ], function(n) {
        var t = r(n, 2, 8);
        return [ t * r(n, 2, 9), t ];
    }, [ "面包", "苹果", "鸡蛋" ]), u("{n}有{a}支画笔，{n2}的画笔数量是{n}的{b}倍，{n2}有多少支画笔？", "g2_mul", [ "×" ], function(n) {
        return [ r(n, 2, 8), r(n, 2, 6) ];
    }), u("一张方桌有{a}条腿，{b}张方桌一共有多少条腿？", "g2_mul", [ "×" ], function(n) {
        return [ 4, r(n, 2, 9) ];
    }), u("一支铅笔{a}元，买{b}支要用多少元？", "g2_mul", [ "×" ], function(n) {
        return [ r(n, 2, 5), r(n, 3, 8) ];
    }) ],
    3: [ u("每箱装{a}瓶饮料，{b}箱一共装多少瓶？", "g3_mul", [ "×" ], function(n) {
        return [ r(n, 12, 41), r(n, 3, 8) ];
    }), u("把{a}本图书平均放到{b}个书架上，每个书架放多少本？", "g3_div", [ "÷" ], function(n) {
        var t = r(n, 3, 8);
        return [ t * r(n, 12, 41), t ];
    }), u("学校买来{b}盒粉笔，每盒{a}支，用去{c}支，还剩多少支？", "g3_two", [ "×", "-" ], function(n) {
        var t = r(n, 10, 49), u = r(n, 3, 8);
        return [ t, u, r(n, 5, t * u - 5) ];
    }), u("果园里有{b}行苹果树，每行{a}棵，另外还有{c}棵梨树，果园里一共有多少棵树？", "g3_two", [ "×", "+" ], function(n) {
        return [ r(n, 12, 31), r(n, 3, 7), r(n, 8, 27) ];
    }), u("一支钢笔{b}元，{n}买了{c}支，付给营业员{a}元，应找回多少元？", "g3_two", [ "-", "×" ], function(n) {
        var t = r(n, 5, 14), u = r(n, 2, 5);
        return [ t * u + r(n, 5, 24), t, u ];
    }), u("汽车每小时行驶{a}千米，行驶了{b}小时，一共行驶了多少千米？", "g3_mul", [ "×" ], function(n) {
        return [ r(n, 40, 89), r(n, 3, 8) ];
    }), u("教学楼每层有{a}间教室，共有{b}层，每间教室能坐{c}人，整栋楼一共能坐多少人？", "g3_two", [ "×", "×" ], function(n) {
        return [ r(n, 4, 8), r(n, 3, 5), r(n, 30, 49) ];
    }), u("合唱队原有{a}人，又新加入{b}排同学，每排{c}人，合唱队现在有多少人？", "g3_two", [ "+", "×" ], function(n) {
        return [ r(n, 20, 39), r(n, 2, 5), r(n, 4, 9) ];
    }), u("一只小狗重{a}千克，一头牛的体重是小狗的{b}倍，这头牛重多少千克？", "g3_mul", [ "×" ], function(n) {
        return [ r(n, 8, 27), r(n, 4, 12) ];
    }), u("{a}名学生平均分成{b}队进行比赛，每队有多少人？", "g3_div", [ "÷" ], function(n) {
        var t = r(n, 2, 6);
        return [ t * r(n, 8, 27), t ];
    }), u("{b}千克香蕉一共{a}元，每千克香蕉多少元？", "g3_div", [ "÷" ], function(n) {
        var t = r(n, 2, 6);
        return [ t * r(n, 3, 9), t ];
    }), u("妈妈今年{a}岁，正好是小明年龄的{b}倍，小明今年多少岁？", "g3_div", [ "÷" ], function(n) {
        var t = r(n, 3, 5);
        return [ t * r(n, 7, 12), t ];
    }) ],
    4: [ u("果园{b}天一共摘苹果{a}千克，平均每天摘多少千克？", "g4_muldiv", [ "÷" ], function(n) {
        var t = r(n, 3, 8);
        return [ t * r(n, 50, 249), t ];
    }), u("高铁每小时行驶{a}千米，{b}小时能行驶多少千米？", "g4_muldiv", [ "×" ], function(n) {
        return [ r(n, 200, 349), r(n, 2, 6) ];
    }), u("仓库里有{a}袋大米，上午运走{b}袋，下午运走{c}袋，还剩多少袋？", "g4_addsub", [ "-", "-" ], function(n) {
        var t = r(n, 50, 199), u = r(n, 50, 199);
        return [ t + u + r(n, 100, 499), t, u ];
    }), u("一台机器每小时生产{a}个零件，已经工作了{b}小时，还需生产{c}个才能完成任务，这项任务一共要生产多少个零件？", "g4_two", [ "×", "+" ], function(n) {
        return [ r(n, 60, 159), r(n, 3, 8), r(n, 50, 249) ];
    }), u("{n}买了一件{b}元的外套和一条{c}元的裤子，付给收银员{a}元，应找回多少元？", "g4_addsub", [ "-", "-" ], function(n) {
        var t = r(n, 100, 299), u = r(n, 60, 179);
        return [ t + u + r(n, 100, 300), t, u ];
    }), u("一台电视机原价{a}元，促销时降价{b}元，现价多少元？", "g4_addsub", [ "-" ], function(n) {
        return [ r(n, 2e3, 4999), r(n, 200, 999) ];
    }), u("第一个数是{a}，第二个数是它的{c}倍，两个数的和是多少？", "g4_two", [ "+", "×" ], function(n) {
        var t = r(n, 20, 99);
        return [ t, t, r(n, 2, 8) ];
    }), u("每辆卡车可以运货{a}箱，{b}辆卡车一次共运多少箱？", "g4_muldiv", [ "×" ], function(n) {
        return [ r(n, 120, 319), r(n, 3, 8) ];
    }), u("学校买{b}套课桌椅共用了{a}元，每套课桌椅多少元？", "g4_muldiv", [ "÷" ], function(n) {
        var t = r(n, 20, 49);
        return [ t * r(n, 100, 299), t ];
    }), u("自行车队{b}小时骑行了{a}千米，平均每小时骑行多少千米？", "g4_muldiv", [ "÷" ], function(n) {
        var t = r(n, 3, 7);
        return [ t * r(n, 15, 34), t ];
    }) ],
    5: [ u("每千克苹果{a}元，买{b}千克应付多少元？", "g5_muldiv", [ "×" ], function(n) {
        return [ t(n, 35, 95), r(n, 2, 8) ];
    }), u("{b}千克香蕉共{a}元，每千克香蕉多少元？", "g5_muldiv", [ "÷" ], function(n) {
        var u = r(n, 2, 8), a = t(n, 25, 95);
        return [ Number((a * u).toFixed(1)), u ];
    }), u("{n}买了{b}元的酸奶和{c}元的面包，付给收银员{a}元，应找回多少元？", "g5_addsub", [ "-", "-" ], function(n) {
        var u = t(n, 45, 125), a = t(n, 32, 92);
        return [ Math.ceil(u + a) + r(n, 10, 30), u, a ];
    }), u("一根绳子剪成两段，一段长{a}米，另一段长{b}米，这根绳子原来长多少米？", "g5_addsub", [ "+" ], function(n) {
        return [ t(n, 11, 91), t(n, 11, 91) ];
    }), u("一桶油重{a}千克，用去{b}千克，还剩多少千克？", "g5_addsub", [ "-" ], function(n) {
        var r = t(n, 60, 140);
        return [ r, t(n, 15, Math.max(16, Math.round(10 * r) - 30)) ];
    }), u("汽车{b}小时行驶了{a}千米，平均每小时行驶多少千米？", "g5_muldiv", [ "÷" ], function(n) {
        var u = r(n, 2, 5), a = t(n, 455, 855);
        return [ Number((a * u).toFixed(1)), u ];
    }), u("正方形花坛的边长是{a}米，绕它一周的围栏共长多少米？", "g5_muldiv", [ "×" ], function(n) {
        return [ t(n, 25, 85), 4 ];
    }), u("一袋面粉{a}元，一袋大米的价钱是面粉的{b}倍，一袋大米多少元？", "g5_muldiv", [ "×" ], function(n) {
        return [ t(n, 155, 355), r(n, 2, 3) ];
    }), u("每箱橙子重{a}千克，{b}箱一共重多少千克？", "g5_muldiv", [ "×" ], function(n) {
        return [ t(n, 85, 185), r(n, 3, 8) ];
    }), u("小区上个月用电{a}度，这个月用电{b}度，两个月一共用电多少度？", "g5_addsub", [ "+" ], function(n) {
        return [ t(n, 1205, 3205), t(n, 1105, 3105) ];
    }) ]
};

function e(n) {
    var r = Number(n && n.grade);
    if (r >= 1 && r <= 5) return r;
    var t = /[1-5]/.exec(String(n && n.wordId || ""));
    return t ? Number(t[0]) : 0;
}

function i(n) {
    return String(Math.round(1e9 * Number(n)) / 1e9);
}

function o(n, r) {
    for (var t = n.slice(), u = r.slice(), a = 0; a < u.length; ) if ("×" === u[a] || "÷" === u[a]) {
        var e = "×" === u[a] ? t[a] * t[a + 1] : t[a] / t[a + 1];
        if (!Number.isFinite(e)) return null;
        t.splice(a, 2, e), u.splice(a, 1);
    } else a++;
    for (var o = t[0], c = 0; c < u.length; c++) o += "+" === u[c] ? t[c + 1] : -t[c + 1];
    return o < 0 ? null : Number(i(o));
}

function c(r, t, u) {
    var a = r.text, e = [ "{a}", "{b}", "{c}" ];
    t.forEach(function(n, r) {
        e[r] && (a = a.split(e[r]).join(i(n)));
    });
    var o = u.int(0, n.length - 1);
    return [ "{n}", "{n2}", "{n3}" ].forEach(function(r, t) {
        a = a.split(r).join(n[(o + t) % n.length]);
    }), r.things.length && (a = a.split("{th}").join(u.pick(r.things))), a;
}

module.exports = {
    generateWord: function(n, r) {
        var t = String(n.showType);
        if ("10" !== t && "18" !== t && !/^10\.[1-5]$/.test(t)) return null;
        var u = e(n.rules || {}) || (t.startsWith("10.") ? Number(t.slice(3)) : 0), f = (a[u] || []).slice(), g = function(n) {
            return String(((n.mode || {}).mapConfig || {}).wordKind || "");
        }(n);
        if (g && (f = f.filter(function(n) {
            return n.kind === g || function(n) {
                return n.ops.length >= 2 ? "multi" : "×" === n.ops[0] || "÷" === n.ops[0] ? "mul_div" : "add_sub";
            }(n) === g;
        })), !f.length) return null;
        for (var b = [], d = -1, v = function() {
            var n = r.int(0, f.length - 1);
            f.length > 1 && n === d && (n = (n + 1) % f.length);
            var t = f[n], u = t.generate(r), a = o(u, t.ops);
            if (null == a) throw new Error("LOCAL_GENERATE_EXHAUSTED:word");
            var e = u.map(i), g = e[0];
            t.ops.forEach(function(n, r) {
                g += n + e[r + 1];
            }), g += "=" + i(a), b.push({
                text: c(t, u, r),
                answer: g,
                operands: e,
                ops: t.ops.slice()
            }), d = n;
        }, _ = 0; _ < n.count; _++) v();
        return {
            title: "解决问题",
            examName: n.examName,
            modeName: n.modeName,
            form: "word",
            cols: 1,
            questions: b
        };
    },
    gradeOf: e,
    evaluate: o
};