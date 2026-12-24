var e = require("../@babel/runtime/helpers/objectSpread2.js"), t = 0;

function n() {
    return "s-" + Date.now().toString(36) + "-" + (++t).toString(36);
}

module.exports = {
    toggleMode: function(t, r, o) {
        var u = r.examId || r.id;
        return t.some(function(e) {
            return e.examId === u && e.modeId === o;
        }) ? t.filter(function(e) {
            return e.examId !== u || e.modeId !== o;
        }).map(function(t) {
            return e({}, t);
        }) : t.map(function(t) {
            return e({}, t);
        }).concat({
            sectionId: n(),
            examId: u,
            modeId: o,
            count: 10
        });
    },
    sectionId: n
};