var t = 0;

function n(t) {
    throw Object.assign(new Error(t), {
        code: t
    });
}

module.exports = {
    createStorage: function(e) {
        function r(t, n) {
            return "lianxi." + t + ".v2." + n;
        }
        function a(a, o) {
            var s;
            o && 2 === o.schemaVersion || n("STORAGE_SCHEMA_UNAVAILABLE");
            do {
                s = Date.now().toString(36) + "-" + (++t).toString(36) + "-" + Math.random().toString(36).slice(2, 10);
            } while (e.getStorageSync(r(a, s)));
            var i = e.env.USER_DATA_PATH + "/lianxi-" + a + "-" + s + ".json";
            try {
                e.getFileSystemManager().writeFileSync(i, JSON.stringify(function(t) {
                    return JSON.parse(JSON.stringify(t));
                }(o)), "utf8"), e.setStorageSync(r(a, s), {
                    schemaVersion: 2
                });
            } catch (t) {
                t = t;
                n("STORAGE_WRITE_FAILED");
            }
            return s;
        }
        function o(t, a) {
            !function(t) {
                "string" == typeof t && /^[a-z0-9-]{1,100}$/.test(t) || n("INVALID_STORAGE_ID");
            }(a);
            var o, s = e.getStorageSync(r(t, a));
            s || n("snapshot" === t ? "SNAPSHOT_NOT_FOUND" : "DRAFT_NOT_FOUND"), 
            2 !== s.schemaVersion && n("STORAGE_SCHEMA_UNAVAILABLE");
            try {
                o = JSON.parse(e.getFileSystemManager().readFileSync(e.env.USER_DATA_PATH + "/lianxi-" + t + "-" + a + ".json", "utf8"));
            } catch (e) {
                e = e;
                n("snapshot" === t ? "SNAPSHOT_NOT_FOUND" : "DRAFT_NOT_FOUND");
            }
            return o && 2 === o.schemaVersion || n("STORAGE_SCHEMA_UNAVAILABLE"), 
            o;
        }
        return {
            saveResult: function(t) {
                return a("result", t);
            },
            loadResult: function(t) {
                return o("result", t);
            },
            saveSnapshot: function(t) {
                return a("snapshot", t);
            },
            loadSnapshot: function(t) {
                return o("snapshot", t);
            },
            saveDraft: function(t) {
                return a("worksheet.draft", t);
            },
            loadDraft: function(t) {
                return o("worksheet.draft", t);
            }
        };
    }
};