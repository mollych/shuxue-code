var r = require("@babel/runtime/helpers/objectSpread2.js"), t = require("@babel/runtime/helpers/createForOfIteratorHelper.js"), e = {
    id: "rabbit",
    name: "小白兔",
    src: "/image/avatars/rabbit.jpg"
}, a = [ e ], n = new Set();

function i(r) {
    return "string" == typeof r && /^[a-z][a-z0-9_-]{0,63}$/.test(r);
}

function u(r) {
    return a.find(function(t) {
        return t.id === r;
    }) || a.find(function(r) {
        return r.id === e.id;
    });
}

module.exports = {
    getPresets: function() {
        return a;
    },
    useCatalog: function(r) {
        if (!Array.isArray(r) || !r.some(function(r) {
            return r && r.id === e.id;
        })) return !1;
        var u, s = new Set(), o = t(r);
        try {
            for (o.s(); !(u = o.n()).done; ) {
                var c = u.value;
                if (!c || !i(c.id) || s.has(c.id) || "string" != typeof c.name || !c.name.trim() || "string" != typeof c.src || !/^https:\/\/mmbiz\.qpic\.cn\/[^\s\\]+$/.test(c.src)) return !1;
                s.add(c.id);
            }
        } catch (r) {
            r = r;
            o.e(r);
        } finally {
            o.f();
        }
        return a = r.map(function(r) {
            return {
                id: r.id,
                name: r.name,
                src: r.src
            };
        }), n.forEach(function(r) {
            return r();
        }), !0;
    },
    onCatalogChange: function(r) {
        return n.add(r), function() {
            return n.delete(r);
        };
    },
    defaultAvatar: e,
    avatarFor: u,
    withPresetAvatar: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, e = u(t.avatarPreset);
        return r(r({}, t), {}, {
            avatarPreset: i(t.avatarPreset) ? t.avatarPreset : e.id,
            avatarUrl: e.src
        });
    }
};