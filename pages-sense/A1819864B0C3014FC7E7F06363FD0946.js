module.exports = {
    beadGeometry: function(t, r, a, e) {
        if (a > 10) {
            var n = Math.ceil(a / 5), i = Math.min(36, (t - 40) / 5, (r - 150) / n - 8), h = e ? 8 : 4, o = 5 * i + 4 * h;
            return Array.from({
                length: a
            }, function(r, a) {
                return {
                    id: a,
                    x: (t - o) / 2 + a % 5 * (i + h),
                    y: 32 + Math.floor(a / 5) * (i + 8),
                    size: i
                };
            });
        }
        var m = Math.max(18, Math.min(42, (t - 32) / 7, (r - 155) / 3)), M = Math.ceil(a / 2), u = e ? Math.min((t - m - 28) / Math.max(1, M - 1), 1.8 * m) : 1.08 * m, f = (M - 1) * u;
        return Array.from({
            length: a
        }, function(r, a) {
            return {
                id: a,
                x: (t - f - m) / 2 + a % M * u,
                y: 32 + Math.floor(a / M) * (m + 18) + (e ? a % 2 * Math.min(18, .4 * m) : 0),
                size: m
            };
        });
    }
};