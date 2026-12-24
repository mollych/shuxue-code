function n(n) {
    return ("0000000000" + n).slice(-10);
}

module.exports = {
    imagesToPdf: function(e) {
        var t = [], r = 0, o = [];
        function a(n) {
            t.push(n), r += n.length;
        }
        function i(n) {
            a(function(n) {
                for (var e = new Uint8Array(n.length), t = 0; t < n.length; t++) e[t] = 255 & n.charCodeAt(t);
                return e;
            }(n));
        }
        function s(n) {
            o[n] = r;
        }
        var f = e.length;
        i("%PDF-1.3\n"), s(1), i("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
        for (var u = [], c = 0; c < f; c++) u.push(3 + 3 * c + " 0 R");
        s(2), i("2 0 obj\n<< /Type /Pages /Kids [" + u.join(" ") + "] /Count " + f + " >>\nendobj\n");
        for (var d = 0; d < f; d++) {
            var g = 3 + 3 * d, h = e[d];
            s(g), i(g + " 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 " + (g + 2) + " 0 R >> >> /Contents " + (g + 1) + " 0 R >>\nendobj\n");
            var b = "q 595 0 0 842 0 0 cm /Im0 Do Q\n";
            s(g + 1), i(g + 1 + " 0 obj\n<< /Length 31 >>\nstream\n" + b + "endstream\nendobj\n"), 
            s(g + 2), i(g + 2 + " 0 obj\n<< /Type /XObject /Subtype /Image /Width " + h.w + " /Height " + h.h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + h.data.length + " >>\nstream\n"), 
            a(h.data), i("\nendstream\nendobj\n");
        }
        for (var j = r, l = 2 + 3 * f, m = "xref\n0 " + (l + 1) + "\n0000000000 65535 f \n", p = 1; p <= l; p++) m += n(o[p] || 0) + " 00000 n \n";
        i(m), i("trailer\n<< /Size " + (l + 1) + " /Root 1 0 R >>\nstartxref\n" + j + "\n%%EOF\n");
        for (var v = new Uint8Array(r), R = 0, y = 0; y < t.length; y++) v.set(t[y], R), 
        R += t[y].length;
        return v.buffer;
    }
};