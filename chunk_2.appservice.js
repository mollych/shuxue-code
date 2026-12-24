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
$gwx_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];
function gz$gwx_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
}
function gz$gwx_XC_2_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_2_2)return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_2
__WXML_GLOBAL__.ops_cached.$gwx_XC_2_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'openSettings'])
Z([3,'user-card'])
Z([3,'avatar'])
Z([[6],[[7],[3,'userInfo']],[3,'avatarPreset']])
Z([3,'section'])
Z([[6],[[7],[3,'currentTypes']],[3,'length']])
Z([[7],[3,'currentTypes']])
Z([3,'id'])
Z([3,'enterRoom'])
Z([3,'type-card'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'currentStreak']],[1,3]])
Z([[7],[3,'showSettingsPopup']])
Z([3,'handleSettingsMaskTap'])
Z([3,'settings-popup-mask'])
Z([3,'noop'])
Z([3,'settings-popup'])
Z([3,'settings-section'])
Z([3,'toggleAvatarPicker'])
Z([3,'avatar-choice-entry'])
Z([[7],[3,'savingAvatar']])
Z([3,'selected-avatar'])
Z(z[4])
Z([[7],[3,'avatarPickerOpen']])
Z([[7],[3,'avatarPresets']])
Z(z[8])
Z([a,[[6],[[7],[3,'item']],[3,'name']],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[6],[[7],[3,'userInfo']],[3,'avatarPreset']]],[1,'，已选中'],[1,'']]])
Z([3,'selectPresetAvatar'])
Z([a,[3,'avatar-choice '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[6],[[7],[3,'userInfo']],[3,'avatarPreset']]],[1,'avatar-choice-selected'],[1,'']]])
Z(z[11])
Z(z[21])
Z([3,'choice-avatar'])
Z(z[11])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[6],[[7],[3,'userInfo']],[3,'avatarPreset']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_2);return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_2
}
__WXML_GLOBAL__.ops_set.$gwx_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_2=true;
var x=['./components/preset-avatar/index.wxml','./pages/pk-home/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_XC_2_2()
var b3=_n('view')
_rz(z,b3,'class',0,e,s,gg)
var x5=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var o6=_mz(z,'preset-avatar',['class',3,'preset',1],[],e,s,gg)
_(x5,o6)
_(b3,x5)
var f7=_n('view')
_rz(z,f7,'class',5,e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,6,e,s,gg)){c8.wxVkey=1
var h9=_v()
_(c8,h9)
var o0=function(oBB,cAB,lCB,gg){
var tEB=_mz(z,'view',['bindtap',9,'class',1,'data-type-id',2],[],oBB,cAB,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,12,oBB,cAB,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
_(lCB,tEB)
return lCB
}
h9.wxXCkey=2
_2z(z,7,o0,e,s,gg,h9,'item','index','id')
}
else{c8.wxVkey=2
}
c8.wxXCkey=1
_(b3,f7)
var o4=_v()
_(b3,o4)
if(_oz(z,13,e,s,gg)){o4.wxVkey=1
var bGB=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var oHB=_mz(z,'view',['catchtap',16,'class',1],[],e,s,gg)
var xIB=_n('view')
_rz(z,xIB,'class',18,e,s,gg)
var fKB=_mz(z,'button',['bindtap',19,'class',1,'disabled',2],[],e,s,gg)
var cLB=_mz(z,'preset-avatar',['class',22,'preset',1],[],e,s,gg)
_(fKB,cLB)
_(xIB,fKB)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,24,e,s,gg)){oJB.wxVkey=1
var hMB=_v()
_(oJB,hMB)
var oNB=function(oPB,cOB,lQB,gg){
var tSB=_mz(z,'button',['ariaLabel',27,'bindtap',1,'class',2,'data-id',3,'disabled',4],[],oPB,cOB,gg)
var bUB=_mz(z,'preset-avatar',['class',32,'preset',1],[],oPB,cOB,gg)
_(tSB,bUB)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,34,oPB,cOB,gg)){eTB.wxVkey=1
}
eTB.wxXCkey=1
_(lQB,tSB)
return lQB
}
hMB.wxXCkey=4
_2z(z,25,oNB,e,s,gg,hMB,'item','index','id')
}
oJB.wxXCkey=1
oJB.wxXCkey=3
_(oHB,xIB)
_(bGB,oHB)
_(o4,bGB)
}
o4.wxXCkey=1
o4.wxXCkey=3
_(r,b3)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/preset-avatar/index.wxml'] = [$gwx_XC_2, './components/preset-avatar/index.wxml'];else __wxAppCode__['components/preset-avatar/index.wxml'] = $gwx_XC_2( './components/preset-avatar/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pk-home/index.wxml'] = [$gwx_XC_2, './pages/pk-home/index.wxml'];else __wxAppCode__['pages/pk-home/index.wxml'] = $gwx_XC_2( './pages/pk-home/index.wxml' );
	;__wxRoute = "components/preset-avatar/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/preset-avatar/index.js";define("components/preset-avatar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../AA4AFC82B0C3014FCC2C948580150946.js"),a=t.avatarFor,r=t.defaultAvatar,s=t.onCatalogChange;Component({properties:{preset:{type:String,value:r.id,observer:"showAvatar"}},data:{src:r.src},lifetimes:{attached:function(){var t=this;this.unsubscribe=s((function(){return t.showAvatar()})),this.showAvatar(),getApp().loadAvatarPresets()},detached:function(){this.unsubscribe()}},methods:{showAvatar:function(){var t=a(this.data.preset).src;t!==this.data.src&&this.setData({src:t})},onImageError:function(t){t.currentTarget.dataset.src===this.data.src&&this.data.src!==r.src&&this.setData({src:r.src})}}});
},{isPage:false,isComponent:true,currentFile:'components/preset-avatar/index.js'});require("components/preset-avatar/index.js");;__wxRoute = "pages/pk-home/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pk-home/index.js";define("pages/pk-home/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var a=function(a){return a&&"undefined"!=typeof Symbol&&a.constructor===Symbol?"symbol":typeof a};var __TENCENT_CHAOS_VM=function(){var b=function b(c,d,e){var a=[],f=0;while((f++)<d){a.push(c+=e)}return a};var d=function d(i){var k="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");var f=String(i).replace(/[=]+$/,""),j=f.length,b,a,c=0,e=0,g=[];for(;e<j;e++){a=h[f.charCodeAt(e)];~a&&(b=c%4?64*b+a:a,(c++)%4)?g.push(255&b>>(-2*c&6)):0}return g};var e=function e(a){return a>>1^ -(1&a)};var c=function c(i){var f=[];var g=new Int8Array(d(i));var j=g.length;var h=0;while(j>h){var a=g[h++];var b=127&a;if(a>=0){f.push(e(b));continue}a=g[h++];b|=(127&a)<<7;if(a>=0){f.push(e(b));continue}a=g[h++];b|=(127&a)<<14;if(a>=0){f.push(e(b));continue}a=g[h++];b|=(127&a)<<21;if(a>=0){f.push(e(b));continue}a=g[h++];b|=a<<28;f.push(e(b))}return f};var f=[];var g;var h=b(0,43,0).concat([62,0,62,0,63]).concat(b(51,10,1)).concat(b(0,8,0)).concat(b(0,25,1)).concat([0,0,0,0,63,0]).concat(b(25,26,1));var i=c;return function h(c,d){var j=i(c);var e,b;var b=function(c,d,e,h,i){return function s(){var l=[e,h,d,this,arguments,s,j,0];var m=void 0;var k=c;var n=[];var r,o,p,t;while(true){try{while(true){switch(j[++k]){case 0:l[j[++k]]=l[j[++k]]==l[j[++k]];break;case 1:l[j[++k]][l[j[++k]]]=l[j[++k]];l[j[++k]]=l[j[++k]].call(l[j[++k]],l[j[++k]]);l[j[++k]]=l[j[++k]][j[++k]];break;case 2:l[j[++k]]=a(l[j[++k]]);break;case 3:l[j[++k]]=!l[j[++k]];l[j[++k]][l[j[++k]]]=l[j[++k]];l[j[++k]]=l[j[++k]].call(l[j[++k]],l[j[++k]]);break;case 4:l[j[++k]]=j[++k];break;case 5:l[j[++k]]=l[j[++k]].call(l[j[++k]]);break;case 6:n.push(k+j[++k]);break;case 7:l[j[++k]]=l[j[++k]][j[++k]];l[j[++k]]=l[j[++k]];break;case 8:l[j[++k]]=null;break;case 9:l[j[++k]]=l[j[++k]].call(l[j[++k]],l[j[++k]]);l[j[++k]]=m;return l[j[++k]];break;case 10:l[j[++k]]=!l[j[++k]];break;case 11:l[j[++k]]=r;break;case 12:l[j[++k]]=l[j[++k]][j[++k]];l[j[++k]]=l[j[++k]][l[j[++k]]];break;case 13:l[j[++k]]=l[j[++k]]>l[j[++k]];break;case 14:l[j[++k]]=l[j[++k]].call(m,l[j[++k]],l[j[++k]]);break;case 15:l[j[++k]]=m;break;case 16:k+=l[j[++k]]?j[++k]:j[++k,++k];break;case 17:l[j[++k]]="";l[j[++k]]+=String.fromCharCode(j[++k]);l[j[++k]]+=String.fromCharCode(j[++k]);break;case 18:l[j[++k]]={};break;case 19:k+=j[++k];break;case 20:l[j[++k]]=l[j[++k]][j[++k]];break;case 21:l[j[++k]]=new l[j[++k]](l[j[++k]]);break;case 22:throw l[j[++k]];break;case 23:l[j[++k]]=l[j[++k]]+j[++k];break;case 24:l[j[++k]]=l[j[++k]].call(l[j[++k]],l[j[++k]],l[j[++k]]);break;case 25:l[j[++k]]="";break;case 26:return l[j[++k]];break;case 27:l[j[++k]]=l[j[++k]].call(m,l[j[++k]]);break;case 28:l[j[++k]]=l[j[++k]][l[j[++k]]];break;case 29:l[j[++k]][l[j[++k]]]=l[j[++k]];l[j[++k]]=l[j[++k]][j[++k]];break;case 30:l[j[++k]]=l[j[++k]].call(m);break;case 31:l[j[++k]]=delete l[j[++k]][l[j[++k]]];break;case 32:o=[];for(p=j[++k];p>0;p--)o.push(l[j[++k]]);l[j[++k]]=b(k+j[++k],o,e,h,i);try{Object.defineProperty(l[j[k-1]],"length",{value:j[++k],configurable:true,writable:false,enumerable:false})}catch(u){}break;case 33:l[j[++k]]={};l[j[++k]]=l[j[++k]][j[++k]];break;case 34:l[j[++k]]=l[j[++k]]===l[j[++k]];break;case 35:l[j[++k]]+=String.fromCharCode(j[++k]);break;case 36:l[j[++k]][j[++k]]=l[j[++k]];break;case 37:l[j[++k]]+=String.fromCharCode(j[++k]);l[j[++k]]+=String.fromCharCode(j[++k]);break;case 38:l[j[++k]]=l[j[++k]]>j[++k];break;case 39:n.pop();break;case 40:l[j[++k]]=Array(j[++k]);break;case 41:l[j[++k]]=l[j[++k]]+l[j[++k]];break;case 42:l[j[++k]][l[j[++k]]]=l[j[++k]];break;case 43:l[j[++k]]=l[j[++k]].call(l[j[++k]],l[j[++k]],l[j[++k]],l[j[++k]]);break;case 44:l[j[++k]]=l[j[++k]]===l[j[++k]];l[j[++k]]=!l[j[++k]];k+=l[j[++k]]?j[++k]:j[++k,++k];break;case 45:l[j[++k]]=l[j[++k]];l[j[++k]]=l[j[++k]][j[++k]];break;case 46:l[j[++k]]=l[j[++k]][j[++k]];l[j[++k]]=l[j[++k]][j[++k]];break;case 47:l[j[++k]]=l[j[++k]].call(l[j[++k]],l[j[++k]]);break;case 48:l[j[++k]]=l[j[++k]];break;case 49:l[j[++k]]+=String.fromCharCode(j[++k]);l[j[++k]]+=String.fromCharCode(j[++k]);l[j[++k]]+=String.fromCharCode(j[++k]);break;case 50:l[j[++k]]=l[j[++k]]===j[++k];break;case 51:l[j[++k]]=l[j[++k]].call(m,l[j[++k]],l[j[++k]],l[j[++k]]);break;case 52:l[j[++k]]=l[j[++k]][l[j[++k]]];k+=l[j[++k]]?j[++k]:j[++k,++k];break}}}catch(q){if(n.length>0){g=k;f=[]}r=q;f.push(k);if(0===n.length){throw i?i(q,l,f):q}k=n.pop();f.pop()}}}};return d?e:b}}();function a(b,a){if(null!=a&&"undefined"!=typeof Symbol&&a[Symbol.hasInstance]){return!!a[Symbol.hasInstance](b)}return b instanceof a}__TENCENT_CHAOS_VM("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",false)(3934,[],{get require(){return"undefined"==typeof require?void 0:require},set require(_require){require=_require},get getApp(){return"undefined"==typeof getApp?void 0:getApp},set getApp(_getApp){getApp=_getApp},get Page(){return"undefined"==typeof Page?void 0:Page},set Page(_Page){Page=_Page},get Number(){return"undefined"==typeof Number?void 0:Number},set Number(_Number){Number=_Number},get Array(){return"undefined"==typeof Array?void 0:Array},set Array(_Array){Array=_Array},get wx(){return"undefined"==typeof wx?void 0:wx},set wx(_wx){wx=_wx},get Promise(){return"undefined"==typeof Promise?void 0:Promise},set Promise(_Promise){Promise=_Promise},get Object(){return"undefined"==typeof Object?void 0:Object},set Object(_Object){Object=_Object},get Date(){return"undefined"==typeof Date?void 0:Date},set Date(_Date){Date=_Date},get String(){return"undefined"==typeof String?void 0:String},set String(_String){String=_String},get encodeURIComponent(){return"undefined"==typeof encodeURIComponent?void 0:encodeURIComponent},set encodeURIComponent(_encodeURIComponent){encodeURIComponent=_encodeURIComponent}},["length",void 0,"ratingScore",null,"Number","currentStreak","id","code","name","gradeCode","gradeName","description","desc","ruleJson","isFinite","rankLevel","rankStar","questionCount","timeLimitSec","Array","isArray","types","map","require","getApp","getPresets","withPresetAvatar","loadAudioSettings","normalizeAudioSettings","saveAudioSettings","Page","hasLogin","userInfo","userCardTip","avatarPresets","avatarPickerOpen","savingAvatar","gradeTabs","selectedGradeCode","currentTypes","loading","loadError","enteringTypeId","showSettingsPopup","savingNickname","draftNickName","audioSettings","data","ensureSessionReady","then","syncViewState","loadPageData","setData","onShow","pageDestroyed","homeCache","homeViewVersion","onUnload","globalData","token","wx","getStorageSync","Promise","resolve","onTokenGot","push","showToast","title","icon","login","getLocalUserInfo","getUserCardTip","getAudioSettings","nickName","userId","concat","getHomeCacheOwner","owner","Object","create","grades","pending","defaultGradeCode","getHomeCache","expiresAt","Date","now","applyGradeData","requestApi","scope","cacheHomeData","finally","catch","find","resolveTypeGroups","typeGroups","some","forEach","filter","retryLoad","loadAvatarPresets","openSettings","closeSettings","handleSettingsMaskTap","noop","toggleAvatarPicker","currentTarget","dataset","avatarPreset","updateUserProfile","success","fail","selectPresetAvatar","String","detail","value","trim","onNicknameInput","onNicknameChange","submitNicknameIfNeeded","onNicknameBlur","key","persistAudioSettings","handleAudioSwitchChange","updateAudioSettings","applyLocalUserInfo","setStorageSync","switchGrade","getTypeFromEvent","encodeURIComponent","navigateTo","url","complete","enterRoom","typeId","request","method","needToken","message","path","onShareAppMessage","onShareTimeline"],function h(c,e,d){if(!a(c,Error)||!d||0==d.length)return c;var f=" [DEBUG pages/pk-home/index.js:";var g=f+d[0]+"]";var e=c.stack.split("\n");if(c.message.indexOf(g)<0&&c.message.indexOf(f)>=0){for(var b=0;b<d.length;b++)e.splice(b+1,0,"    throw again (guess)"+f+d[b]+"]")}else{if(c.message.indexOf(g)<0){c.message+=g;e[0]+=g}for(var b=0;b<d.length;b++)if(e[b+1].indexOf(f)<0)e[b+1]+=f+d[b]+"]"}c.stack=e.join("\n");return c})();
},{isPage:true,isComponent:true,currentFile:'pages/pk-home/index.js'});require("pages/pk-home/index.js");