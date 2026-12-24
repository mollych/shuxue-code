Component({
    properties: {
        show: {
            type: Boolean,
            value: !1
        },
        isNightMode: {
            type: Boolean,
            value: !1
        }
    },
    data: {
        penColor: "black",
        history: [],
        currentStep: -1,
        isColorSelect: !1,
        isLineSelect: !1,
        obvious: "black",
        lineWidth: 4,
        pixelRatio: 1
    },
    lifetimes: {
        attached: function() {
            var t = wx.getSystemInfoSync();
            this.setData({
                pixelRatio: t.pixelRatio || 1
            });
        },
        ready: function() {
            this.data.show && this.initCanvas();
        },
        detached: function() {}
    },
    observers: {
        show: function(t) {
            t && this.initCanvas();
        }
    },
    methods: {
        initCanvas: function() {
            this.setData({
                history: [],
                currentStep: -1,
                penColor: "black"
            }), this.ctx = wx.createCanvasContext("myCanvas", this);
            var t = this.data.lineWidth;
            this.ctx.setStrokeStyle(this.data.penColor), this.ctx.setLineWidth(t), 
            this.ctx.setLineCap("round"), this.ctx.setLineJoin("round"), this.ctx.draw(), 
            this.lastPoints = [], this.lastDrawTime = 0, this.isDrawing = !1;
        },
        touchStart: function(t) {
            var i = t.touches[0];
            this.currentPath = {
                color: this.data.penColor,
                points: [ {
                    x: i.x,
                    y: i.y
                } ]
            }, this.lastPoints = [ {
                x: i.x,
                y: i.y
            } ], this.isDrawing = !0, this.ctx.setStrokeStyle(this.data.penColor), 
            this.ctx.beginPath(), this.ctx.moveTo(i.x, i.y), this.startX = i.x, 
            this.startY = i.y;
        },
        touchMove: function(t) {
            if (this.isDrawing) {
                var i = t.touches[0], e = Date.now(), s = {
                    x: i.x,
                    y: i.y
                };
                this.currentPath.points.push(s), this.lastPoints.push(s), this.lastPoints.length > 5 && this.lastPoints.shift(), 
                this.lastPoints.length >= 2 && this.drawSmoothLine(this.lastPoints), 
                e - this.lastDrawTime >= 10 && (this.ctx.draw(!0), this.lastDrawTime = e);
            }
        },
        drawSmoothLine: function(t) {
            if (!(t.length < 2)) {
                if (this.ctx.beginPath(), 2 === t.length) return this.ctx.moveTo(t[0].x, t[0].y), 
                this.ctx.lineTo(t[1].x, t[1].y), void this.ctx.stroke();
                this.ctx.moveTo(t[0].x, t[0].y);
                for (var i = 1; i < t.length - 1; i++) {
                    var e = (t[i].x + t[i + 1].x) / 2, s = (t[i].y + t[i + 1].y) / 2;
                    this.ctx.quadraticCurveTo(t[i].x, t[i].y, e, s);
                }
                this.ctx.lineTo(t[t.length - 1].x, t[t.length - 1].y), this.ctx.stroke();
            }
        },
        touchEnd: function() {
            if (this.isDrawing = !1, this.ctx.draw(!0), this.currentPath && this.currentPath.points.length > 0) {
                var t = this.data.history;
                this.data.currentStep < t.length - 1 && (t = t.slice(0, this.data.currentStep + 1)), 
                t.push(this.currentPath), this.setData({
                    history: t,
                    currentStep: t.length - 1
                }), this.currentPath = null, this.lastPoints = [];
            }
        },
        selectPen: function() {
            this.setData({
                isLineSelect: !this.data.isLineSelect,
                isColorSelect: !1
            });
        },
        selectLineWidth: function(t) {
            var i = parseInt(t.currentTarget.dataset.width);
            this.setData({
                lineWidth: i,
                isLineSelect: !1
            }), this.ctx && this.ctx.setLineWidth(i);
        },
        colorMenu: function() {
            this.setData({
                isColorSelect: !this.data.isColorSelect,
                isLineSelect: !1
            });
        },
        hidecolor: function(t) {
            var i = t.currentTarget.dataset.param;
            this.setData({
                penColor: i,
                obvious: i
            }), this.ctx && this.ctx.setStrokeStyle(i);
        },
        clearAll: function() {
            this.ctx || (this.ctx = wx.createCanvasContext("myCanvas", this)), this.ctx.clearRect(0, 0, 2e3, 2e3), 
            this.ctx.draw(), this.setData({
                history: [],
                currentStep: -1
            });
        },
        close: function() {
            this.triggerEvent("close");
        },
        undo: function() {
            this.data.currentStep > 0 ? (this.setData({
                currentStep: this.data.currentStep - 1
            }), this.redraw()) : 0 === this.data.currentStep && (this.ctx || (this.ctx = wx.createCanvasContext("myCanvas", this)), 
            this.ctx.clearRect(0, 0, 2e3, 2e3), this.ctx.draw(), this.setData({
                currentStep: -1
            }));
        },
        redo: function() {
            this.data.currentStep < this.data.history.length - 1 && (this.setData({
                currentStep: this.data.currentStep + 1
            }), this.redraw());
        },
        redraw: function() {
            this.ctx || (this.ctx = wx.createCanvasContext("myCanvas", this)), this.ctx.clearRect(0, 0, 2e3, 2e3);
            for (var t = 0; t <= this.data.currentStep; t++) {
                var i = this.data.history[t];
                this.ctx.setStrokeStyle(i.color), this.ctx.setLineWidth(this.data.lineWidth), 
                this.ctx.setLineCap("round"), this.ctx.setLineJoin("round");
                var e = i.points;
                if (!(e.length < 2)) {
                    this.ctx.beginPath(), this.ctx.moveTo(e[0].x, e[0].y);
                    for (var s = 1; s < e.length - 1; s++) {
                        var a = (e[s].x + e[s + 1].x) / 2, h = (e[s].y + e[s + 1].y) / 2;
                        this.ctx.quadraticCurveTo(e[s].x, e[s].y, a, h);
                    }
                    e.length > 1 && this.ctx.lineTo(e[e.length - 1].x, e[e.length - 1].y), 
                    this.ctx.stroke();
                }
            }
            this.ctx.draw();
        }
    }
});