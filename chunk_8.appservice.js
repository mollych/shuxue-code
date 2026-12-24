// __DECOMP_FIX__: VM 裸名 require 转相对路径
(function () {
    try {
        if (typeof require === "function" && !require.__decompShim) {
            var __cr = require;
            var __shim = function (__path) {
                if (typeof __path === "string") {
                    if (__path === "crypto-js" || __path === "crypto-js.js") {
                        return __cr("./crypto-js.js");
                    }
                    if (__path.indexOf("/") < 0 && /\.js$/.test(__path)) {
                        return __cr("./" + __path);
                    }
                }
                return __cr.apply(this, arguments);
            };
            __shim.__decompShim = true;
            require = __shim;
        }
    } catch (__e) {}
})();
$gwx_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_8 || [];
function gz$gwx_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'resource-page'])
Z([[2,'==='],[[7],[3,'listState']],[1,'ready']])
Z([[7],[3,'resources']])
Z([3,'id'])
Z([a,[3,'打开'],[[6],[[7],[3,'item']],[3,'title']],[3,'，'],[[2,'||'],[[6],[[7],[3,'item']],[3,'desc']],[1,'']]])
Z([3,'button'])
Z([3,'navigate'])
Z([3,'resource-card'])
Z([[7],[3,'index']])
Z([3,'card-pressed'])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z([[2,'==='],[[7],[3,'listState']],[1,'loading']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showHomeAd']],[[2,'!'],[[7],[3,'guide']]]],[[2,'==='],[[7],[3,'listState']],[1,'ready']]])
Z([[7],[3,'guide']])
Z([3,'dialog'])
Z([a,[3,'guide-panel '],[[2,'?:'],[[2,'==='],[[7],[3,'guide']],[1,'account']],[1,'account-panel'],[1,'']]])
Z([[2,'==='],[[7],[3,'guide']],[1,'account']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'guide']],[1,'favorite']],[[7],[3,'added']]])
Z([[2,'==='],[[7],[3,'guide']],[1,'desktop']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_8=true;
var x=['./pages/ziyuan/ziyuan.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_8_1()
var a6B=_n('view')
_rz(z,a6B,'class',0,e,s,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,1,e,s,gg)){t7B.wxVkey=1
var b9B=_v()
_(t7B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_mz(z,'view',['ariaLabel',4,'ariaRole',1,'bindtap',2,'class',3,'data-index',4,'hoverClass',5],[],oBC,xAC,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,10,oBC,xAC,gg)){oFC.wxVkey=1
}
oFC.wxXCkey=1
_(fCC,hEC)
return fCC
}
b9B.wxXCkey=2
_2z(z,2,o0B,e,s,gg,b9B,'item','index','id')
}
else if(_oz(z,11,e,s,gg)){t7B.wxVkey=2
}
else{t7B.wxVkey=3
}
var e8B=_v()
_(a6B,e8B)
if(_oz(z,12,e,s,gg)){e8B.wxVkey=1
}
t7B.wxXCkey=1
e8B.wxXCkey=1
_(r,a6B)
var l5B=_v()
_(r,l5B)
if(_oz(z,13,e,s,gg)){l5B.wxVkey=1
var cGC=_mz(z,'view',['ariaRole',14,'class',1],[],e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,16,e,s,gg)){oHC.wxVkey=1
}
else if(_oz(z,17,e,s,gg)){oHC.wxVkey=2
}
else{oHC.wxVkey=3
var lIC=_v()
_(oHC,lIC)
if(_oz(z,18,e,s,gg)){lIC.wxVkey=1
}
lIC.wxXCkey=1
}
oHC.wxXCkey=1
_(l5B,cGC)
}
l5B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ziyuan/ziyuan.wxml'] = [$gwx_XC_8, './pages/ziyuan/ziyuan.wxml'];else __wxAppCode__['pages/ziyuan/ziyuan.wxml'] = $gwx_XC_8( './pages/ziyuan/ziyuan.wxml' );
	;__wxRoute = "pages/ziyuan/ziyuan";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ziyuan/ziyuan.js";define("pages/ziyuan/ziyuan.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var a=function(a){return a&&"undefined"!=typeof Symbol&&a.constructor===Symbol?"symbol":typeof a};var __TENCENT_CHAOS_VM=function(){var b=function b(c,d,e){var a=[],f=0;while((f++)<d){a.push(c+=e)}return a};var d=function d(i){var k="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");var f=String(i).replace(/[=]+$/,""),j=f.length,b,a,c=0,e=0,g=[];for(;e<j;e++){a=h[f.charCodeAt(e)];~a&&(b=c%4?64*b+a:a,(c++)%4)?g.push(255&b>>(-2*c&6)):0}return g};var e=function e(a){return a>>1^ -(1&a)};var c=function c(i){var f=[];var g=new Int8Array(d(i));var j=g.length;var h=0;while(j>h){var a=g[h++];var b=127&a;if(a>=0){f.push(e(b));continue}a=g[h++];b|=(127&a)<<7;if(a>=0){f.push(e(b));continue}a=g[h++];b|=(127&a)<<14;if(a>=0){f.push(e(b));continue}a=g[h++];b|=(127&a)<<21;if(a>=0){f.push(e(b));continue}a=g[h++];b|=a<<28;f.push(e(b))}return f};var f=[];var g;var h=b(0,43,0).concat([62,0,62,0,63]).concat(b(51,10,1)).concat(b(0,8,0)).concat(b(0,25,1)).concat([0,0,0,0,63,0]).concat(b(25,26,1));var i=c;return function h(c,d){var j=i(c);var e,b;var b=function(c,d,e,h,i){return function s(){var l=[e,h,d,this,arguments,s,j,0];var o=void 0;var k=c;var p=[];var r,m,n,t;while(true){try{while(true){switch(j[++k]){case 0:l[j[++k]]=l[j[++k]]===l[j[++k]];break;case 1:throw l[j[++k]];break;case 2:k+=j[++k];break;case 3:l[j[++k]]+=String.fromCharCode(j[++k]);l[j[++k]][l[j[++k]]]=l[j[++k]];l[j[++k]]=l[j[++k]][j[++k]];break;case 4:l[j[++k]][j[++k]]=l[j[++k]];l[j[++k]]=l[j[++k]][j[++k]];break;case 5:l[j[++k]]=l[j[++k]][j[++k]];l[j[++k]]=l[j[++k]][j[++k]];l[j[++k]]=l[j[++k]][j[++k]];break;case 6:l[j[++k]][l[j[++k]]]=l[j[++k]];break;case 7:l[j[++k]]+=String.fromCharCode(j[++k]);l[j[++k]][l[j[++k]]]=l[j[++k]];l[j[++k]]=l[j[++k]].call(l[j[++k]],l[j[++k]]);break;case 8:l[j[++k]]=!l[j[++k]];break;case 9:l[j[++k]]=Array(j[++k]);l[j[++k]]=Array(j[++k]);break;case 10:l[j[++k]]=r;break;case 11:l[j[++k]]=l[j[++k]].call(o);break;case 12:l[j[++k]]=a(l[j[++k]]);break;case 13:l[j[++k]]=l[j[++k]][j[++k]];l[j[++k]]=j[++k];l[j[++k]]=!l[j[++k]];break;case 14:p.push(k+j[++k]);break;case 15:l[j[++k]]=l[j[++k]].call(o,l[j[++k]]);break;case 16:l[j[++k]]=l[j[++k]][j[++k]];m=[];for(n=j[++k];n>0;n--)m.push(l[j[++k]]);l[j[++k]]=b(k+j[++k],m,e,h,i);try{Object.defineProperty(l[j[k-1]],"length",{value:j[++k],configurable:true,writable:false,enumerable:false})}catch(u){}l[j[++k]][l[j[++k]]]=l[j[++k]];break;case 17:l[j[++k]]={};l[j[++k]]=l[j[++k]][j[++k]];break;case 18:l[j[++k]]=!l[j[++k]];l[j[++k]][l[j[++k]]]=l[j[++k]];break;case 19:l[j[++k]]+=String.fromCharCode(j[++k]);l[j[++k]]+=String.fromCharCode(j[++k]);l[j[++k]]+=String.fromCharCode(j[++k]);break;case 20:l[j[++k]]=l[j[++k]][j[++k]];l[j[++k]]=l[j[++k]][j[++k]];l[j[++k]]=l[j[++k]];break;case 21:return l[j[++k]];break;case 22:l[j[++k]]="";break;case 23:l[j[++k]]=j[++k];break;case 24:l[j[++k]]+=String.fromCharCode(j[++k]);l[j[++k]]+=String.fromCharCode(j[++k]);break;case 25:l[j[++k]]=l[j[++k]];break;case 26:l[j[++k]]=l[j[++k]][j[++k]];break;case 27:l[j[++k]]=Array(j[++k]);break;case 28:l[j[++k]][l[j[++k]]]=l[j[++k]];l[j[++k]]=l[j[++k]].call(l[j[++k]],l[j[++k]]);return l[j[++k]];break;case 29:l[j[++k]]=l[j[++k]].call(l[j[++k]],l[j[++k]]);l[j[++k]]=o;return l[j[++k]];break;case 30:l[j[++k]]=l[j[++k]][l[j[++k]]];break;case 31:l[j[++k]][j[++k]]=l[j[++k]];break;case 32:l[j[++k]][l[j[++k]]]=l[j[++k]];l[j[++k]]=l[j[++k]][j[++k]];l[j[++k]]="";break;case 33:l[j[++k]]=l[j[++k]].call(o,l[j[++k]],l[j[++k]]);break;case 34:l[j[++k]]=l[j[++k]].call(l[j[++k]],l[j[++k]]);break;case 35:k+=l[j[++k]]?j[++k]:j[++k,++k];break;case 36:l[j[++k]]={};break;case 37:l[j[++k]][l[j[++k]]]=l[j[++k]];l[j[++k]][l[j[++k]]]=l[j[++k]];l[j[++k]]=l[j[++k]][j[++k]];break;case 38:l[j[++k]]+=String.fromCharCode(j[++k]);l[j[++k]][l[j[++k]]]=l[j[++k]];l[j[++k]][l[j[++k]]]=l[j[++k]];break;case 39:p.pop();break;case 40:l[j[++k]]=o;return l[j[++k]];break;case 41:l[j[++k]]=l[j[++k]][j[++k]];l[j[++k]]=l[j[++k]];break;case 42:l[j[++k]]=l[j[++k]].call(l[j[++k]]);break;case 43:l[j[++k]]=l[j[++k]][j[++k]];l[j[++k]]=l[j[++k]][l[j[++k]]];break;case 44:m=[];for(n=j[++k];n>0;n--)m.push(l[j[++k]]);l[j[++k]]=b(k+j[++k],m,e,h,i);try{Object.defineProperty(l[j[k-1]],"length",{value:j[++k],configurable:true,writable:false,enumerable:false})}catch(v){}break;case 45:l[j[++k]]=l[j[++k]]==l[j[++k]];break;case 46:l[j[++k]]+=String.fromCharCode(j[++k]);break}}}catch(q){if(p.length>0){g=k;f=[]}r=q;f.push(k);if(0===p.length){throw i?i(q,l,f):q}k=p.pop();f.pop()}}}};return d?e:b}}();function a(b,a){if(null!=a&&"undefined"!=typeof Symbol&&a[Symbol.hasInstance]){return!!a[Symbol.hasInstance](b)}return b instanceof a}__TENCENT_CHAOS_VM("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",false)(982,[],{get require(){return"undefined"==typeof require?void 0:require},set require(_require){require=_require},get getApp(){return"undefined"==typeof getApp?void 0:getApp},set getApp(_getApp){getApp=_getApp},get Page(){return"undefined"==typeof Page?void 0:Page},set Page(_Page){Page=_Page},get Array(){return"undefined"==typeof Array?void 0:Array},set Array(_Array){Array=_Array},get wx(){return"undefined"==typeof wx?void 0:wx},set wx(_wx){wx=_wx}},["require","getApp","url","desc","wxc501ae2239fdde30","wxf7ee41b04a07cc7b","wx29d265dd9cafba8f","wx37ca5e618869f926","wxc497a6b1fba1ddd2","wxaa0d8648c3c853de","wx82a847695fb16be6","Page","resources","listState","showHomeAd","guide","added","data","loadResources",void 0,"onLoad","setData","checkFavorite","onShow","onHide","request","method","showNetworkError","Array","isArray","filter","title","map","appId","length","success","fail","currentTarget","dataset","index","MyNavigate","navigate","wx","checkIsAddedToMyMiniProgram","showFavoriteGuide","showDesktopGuide","showAccount","previewImage","urls","showToast","icon","previewAccount","closeGuide"],function h(c,e,d){if(!a(c,Error)||!d||0==d.length)return c;var f=" [DEBUG pages/ziyuan/ziyuan.js:";var g=f+d[0]+"]";var e=c.stack.split("\n");if(c.message.indexOf(g)<0&&c.message.indexOf(f)>=0){for(var b=0;b<d.length;b++)e.splice(b+1,0,"    throw again (guess)"+f+d[b]+"]")}else{if(c.message.indexOf(g)<0){c.message+=g;e[0]+=g}for(var b=0;b<d.length;b++)if(e[b+1].indexOf(f)<0)e[b+1]+=f+d[b]+"]"}c.stack=e.join("\n");return c})();
},{isPage:true,isComponent:true,currentFile:'pages/ziyuan/ziyuan.js'});require("pages/ziyuan/ziyuan.js");