var e = require("../../../../C762A445B0C3014FA104CC426EB11946.js");

Component({
    lifetimes: {
        attached: function() {
            e.registerModules({
                worksheet: function() {
                    return require("../../../6ADC6067B0C3014F0CBA0860B4BC0946.js");
                },
                services: function() {
                    return require("../../../61863443B0C3014F07E05C44A7EC0946.js");
                }
            });
        }
    }
});