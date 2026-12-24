$gwx_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
function gz$gwx_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'tuya'])
Z([[7],[3,'isLineSelect']])
Z([[7],[3,'isColorSelect']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_0=true;
var x=['./components/caogao-canvas/caogao-canvas.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_0_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',1,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,3,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(xC,oD)
}
xC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_0";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/caogao-canvas/caogao-canvas.wxml'] = [$gwx_XC_0, './components/caogao-canvas/caogao-canvas.wxml'];else __wxAppCode__['components/caogao-canvas/caogao-canvas.wxml'] = $gwx_XC_0( './components/caogao-canvas/caogao-canvas.wxml' );
	;__wxRoute = "components/caogao-canvas/caogao-canvas";__wxRouteBegin = true;__wxAppCurrentFile__="components/caogao-canvas/caogao-canvas.js";define("components/caogao-canvas/caogao-canvas.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!1},isNightMode:{type:Boolean,value:!1}},data:{penColor:"black",history:[],currentStep:-1,isColorSelect:!1,isLineSelect:!1,obvious:"black",lineWidth:4,pixelRatio:1},lifetimes:{attached:function(){var t=wx.getSystemInfoSync();this.setData({pixelRatio:t.pixelRatio||1})},ready:function(){this.data.show&&this.initCanvas()},detached:function(){}},observers:{show:function(t){t&&this.initCanvas()}},methods:{initCanvas:function(){this.setData({history:[],currentStep:-1,penColor:"black"}),this.ctx=wx.createCanvasContext("myCanvas",this);var t=this.data.lineWidth;this.ctx.setStrokeStyle(this.data.penColor),this.ctx.setLineWidth(t),this.ctx.setLineCap("round"),this.ctx.setLineJoin("round"),this.ctx.draw(),this.lastPoints=[],this.lastDrawTime=0,this.isDrawing=!1},touchStart:function(t){var i=t.touches[0];this.currentPath={color:this.data.penColor,points:[{x:i.x,y:i.y}]},this.lastPoints=[{x:i.x,y:i.y}],this.isDrawing=!0,this.ctx.setStrokeStyle(this.data.penColor),this.ctx.beginPath(),this.ctx.moveTo(i.x,i.y),this.startX=i.x,this.startY=i.y},touchMove:function(t){if(this.isDrawing){var i=t.touches[0],e=Date.now(),s={x:i.x,y:i.y};this.currentPath.points.push(s),this.lastPoints.push(s),this.lastPoints.length>5&&this.lastPoints.shift(),this.lastPoints.length>=2&&this.drawSmoothLine(this.lastPoints),e-this.lastDrawTime>=10&&(this.ctx.draw(!0),this.lastDrawTime=e)}},drawSmoothLine:function(t){if(!(t.length<2)){if(this.ctx.beginPath(),2===t.length)return this.ctx.moveTo(t[0].x,t[0].y),this.ctx.lineTo(t[1].x,t[1].y),void this.ctx.stroke();this.ctx.moveTo(t[0].x,t[0].y);for(var i=1;i<t.length-1;i++){var e=(t[i].x+t[i+1].x)/2,s=(t[i].y+t[i+1].y)/2;this.ctx.quadraticCurveTo(t[i].x,t[i].y,e,s)}this.ctx.lineTo(t[t.length-1].x,t[t.length-1].y),this.ctx.stroke()}},touchEnd:function(){if(this.isDrawing=!1,this.ctx.draw(!0),this.currentPath&&this.currentPath.points.length>0){var t=this.data.history;this.data.currentStep<t.length-1&&(t=t.slice(0,this.data.currentStep+1)),t.push(this.currentPath),this.setData({history:t,currentStep:t.length-1}),this.currentPath=null,this.lastPoints=[]}},selectPen:function(){this.setData({isLineSelect:!this.data.isLineSelect,isColorSelect:!1})},selectLineWidth:function(t){var i=parseInt(t.currentTarget.dataset.width);this.setData({lineWidth:i,isLineSelect:!1}),this.ctx&&this.ctx.setLineWidth(i)},colorMenu:function(){this.setData({isColorSelect:!this.data.isColorSelect,isLineSelect:!1})},hidecolor:function(t){var i=t.currentTarget.dataset.param;this.setData({penColor:i,obvious:i}),this.ctx&&this.ctx.setStrokeStyle(i)},clearAll:function(){this.ctx||(this.ctx=wx.createCanvasContext("myCanvas",this)),this.ctx.clearRect(0,0,2e3,2e3),this.ctx.draw(),this.setData({history:[],currentStep:-1})},close:function(){this.triggerEvent("close")},undo:function(){this.data.currentStep>0?(this.setData({currentStep:this.data.currentStep-1}),this.redraw()):0===this.data.currentStep&&(this.ctx||(this.ctx=wx.createCanvasContext("myCanvas",this)),this.ctx.clearRect(0,0,2e3,2e3),this.ctx.draw(),this.setData({currentStep:-1}))},redo:function(){this.data.currentStep<this.data.history.length-1&&(this.setData({currentStep:this.data.currentStep+1}),this.redraw())},redraw:function(){this.ctx||(this.ctx=wx.createCanvasContext("myCanvas",this)),this.ctx.clearRect(0,0,2e3,2e3);for(var t=0;t<=this.data.currentStep;t++){var i=this.data.history[t];this.ctx.setStrokeStyle(i.color),this.ctx.setLineWidth(this.data.lineWidth),this.ctx.setLineCap("round"),this.ctx.setLineJoin("round");var e=i.points;if(!(e.length<2)){this.ctx.beginPath(),this.ctx.moveTo(e[0].x,e[0].y);for(var s=1;s<e.length-1;s++){var a=(e[s].x+e[s+1].x)/2,h=(e[s].y+e[s+1].y)/2;this.ctx.quadraticCurveTo(e[s].x,e[s].y,a,h)}e.length>1&&this.ctx.lineTo(e[e.length-1].x,e[e.length-1].y),this.ctx.stroke()}}this.ctx.draw()}}});
},{isPage:false,isComponent:true,currentFile:'components/caogao-canvas/caogao-canvas.js'});require("components/caogao-canvas/caogao-canvas.js");