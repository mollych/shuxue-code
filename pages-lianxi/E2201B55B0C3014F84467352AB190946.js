var e = require("../@babel/runtime/helpers/typeof.js");

module.exports = function r(t) {
    return !t || "object" !== e(t) || Object.isFrozen(t) ? t : (Object.keys(t).forEach(function(e) {
        return r(t[e]);
    }), Object.freeze(t));
};