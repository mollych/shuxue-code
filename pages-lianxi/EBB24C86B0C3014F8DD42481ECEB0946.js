var t = require("./CC96D423B0C3014FAAF0BC24A4EB0946.js");

module.exports = {
    getCatalog: function() {
        return e = t, JSON.parse(JSON.stringify(e));
        var e;
    },
    getExam: function(e) {
        return t.exams[String(e)] || null;
    },
    getMode: function(e, r) {
        for (var n = e && t.showOptions[e.showType], a = n && n.questMode || [], o = 0; o < a.length; o++) if (a[o].name === r) return a[o];
        return null;
    }
};