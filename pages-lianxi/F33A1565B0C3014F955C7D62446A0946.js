var e = Object.freeze([ {
    examId: "W1001",
    modeId: "mode-03",
    showType: "18",
    wordKind: "mul_div",
    reason: "一年级模板库没有乘除知识点模板",
    status: "unavailable",
    code: "UNSUPPORTED_MODE",
    source: "server/app/module/zujuan/service/word.go:328-345",
    semanticTest: "unavailable grade knowledge templates fail explicitly without substitution"
}, {
    examId: "W1003",
    modeId: "mode-02",
    showType: "18",
    wordKind: "add_sub",
    reason: "三年级模板库没有一步加减知识点模板",
    status: "unavailable",
    code: "UNSUPPORTED_MODE",
    source: "server/app/module/zujuan/service/word.go:328-345",
    semanticTest: "unavailable grade knowledge templates fail explicitly without substitution"
}, {
    examId: "W1023",
    modeId: "mode-02",
    showType: "18",
    wordKind: "add_sub",
    reason: "三下使用三年级模板库，没有一步加减知识点模板",
    status: "unavailable",
    code: "UNSUPPORTED_MODE",
    source: "server/app/module/zujuan/service/word.go:328-345",
    semanticTest: "unavailable grade knowledge templates fail explicitly without substitution"
} ].map(function(e) {
    return Object.freeze(e);
}));

module.exports = {
    unavailableModes: e,
    getModeAvailability: function(a, o) {
        var t = "worksheet" === (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "worksheet") && e.find(function(e) {
            return e.examId === a && e.modeId === o;
        });
        return t ? {
            available: !1,
            reason: t.reason,
            code: t.code
        } : {
            available: !0,
            reason: ""
        };
    }
};