var t = require("../../AA4AFC82B0C3014FCC2C948580150946.js"), a = t.avatarFor, r = t.defaultAvatar, s = t.onCatalogChange;

Component({
    properties: {
        preset: {
            type: String,
            value: r.id,
            observer: "showAvatar"
        }
    },
    data: {
        src: r.src
    },
    lifetimes: {
        attached: function() {
            var t = this;
            this.unsubscribe = s(function() {
                return t.showAvatar();
            }), this.showAvatar(), getApp().loadAvatarPresets();
        },
        detached: function() {
            this.unsubscribe();
        }
    },
    methods: {
        showAvatar: function() {
            var t = a(this.data.preset).src;
            t !== this.data.src && this.setData({
                src: t
            });
        },
        onImageError: function(t) {
            t.currentTarget.dataset.src === this.data.src && this.data.src !== r.src && this.setData({
                src: r.src
            });
        }
    }
});