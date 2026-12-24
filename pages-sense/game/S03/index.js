try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
Page(require("../../B18886E1B0C3014FD7EEEEE6A2FE0946.js").createSeatPage({
    api: wx,
    getCurrentPages: function(t) {
        function e() {
            return t.apply(this, arguments);
        }
        return e.toString = function() {
            return t.toString();
        }, e;
    }(function() {
        return getCurrentPages();
    })
}));