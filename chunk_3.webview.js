$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'shushi-canvas-container'])
Z([3,'shushi-canvas'])
Z([3,'shushiCanvas'])
Z([a,[3,'width:'],[[7],[3,'width']],[3,'rpx;height:'],[[2,'||'],[[7],[3,'canvasHeight']],[[7],[3,'height']]],[3,'rpx;']])
Z([3,'2d'])
Z([[7],[3,'showActions']])
Z([3,'canvas-actions'])
Z([3,'clearCanvas'])
Z([3,'action-btn'])
Z([3,'mini'])
Z([3,'清除'])
Z([3,'previewImage'])
Z(z[8])
Z(z[9])
Z([3,'预览'])
Z([3,'saveImage'])
Z(z[8])
Z(z[9])
Z([3,'保存'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
function gz$gwx_XC_3_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_2)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_2
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'banner'])
Z([3,'title'])
Z([3,'竖式计算演示'])
Z([3,'subtitle'])
Z([3,'支持加减乘除与混合算式，输入后可直接生成标准竖式'])
Z([3,'input-group expression-group'])
Z([3,'section-title'])
Z([3,'算式输入'])
Z([3,'input-item'])
Z([3,'label'])
Z([3,'算式:'])
Z([3,'onInputChange'])
Z([3,'input'])
Z([3,'expression'])
Z([3,'如：12+34 或 56-78 或 12*45 或 90/5'])
Z([3,'text'])
Z([[7],[3,'expression']])
Z([3,'button-group'])
Z([3,'addEqualSign'])
Z([3,'btn'])
Z([a,[[2,'?:'],[[7],[3,'hasEqualSign']],[1,'移除等号'],[1,'添加等号']]])
Z([3,'parseAndGenerateShushi'])
Z([3,'btn btn-primary'])
Z([3,'计算算式'])
Z([3,'clearExpression'])
Z(z[20])
Z([3,'清空算式'])
Z([3,'random-buttons'])
Z([3,'random-title'])
Z([3,'随机算式生成：'])
Z([3,'random-btn-group'])
Z([3,'generateRandomExpression'])
Z([3,'random-btn addition'])
Z([3,'addition'])
Z([3,'加法'])
Z(z[32])
Z([3,'random-btn subtraction'])
Z([3,'subtraction'])
Z([3,'减法'])
Z(z[32])
Z([3,'random-btn multiplication'])
Z([3,'multiplication'])
Z([3,'乘法'])
Z(z[32])
Z([3,'random-btn division'])
Z([3,'division'])
Z([3,'除法'])
Z(z[32])
Z([3,'random-btn mixed'])
Z([3,'mixed'])
Z([3,'混合'])
Z([3,'canvas-panel'])
Z(z[7])
Z([3,'竖式预览'])
Z([3,'onCanvasReady'])
Z([3,'onPreviewError'])
Z([3,'onPreviewSuccess'])
Z([3,'onSaveError'])
Z([3,'onSaveSuccess'])
Z([3,'onShushiError'])
Z([3,'onShushiGenerated'])
Z([[7],[3,'currentExpression']])
Z([3,'36'])
Z([[7],[3,'gapSize']])
Z([[7],[3,'canvasHeight']])
Z([1,true])
Z([[7],[3,'canvasWidth']])
Z([3,'footer'])
Z([3,'竖式计算库演示 - 支持加减乘除四则运算'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_2);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_2
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./components/shushi-canvas/shushi-canvas.wxml','./pages/shushi-demo/shushi-demo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var oZG=_n('view')
_rz(z,oZG,'class',0,e,s,gg)
var c2G=_mz(z,'canvas',['class',1,'id',1,'style',2,'type',3],[],e,s,gg)
_(oZG,c2G)
var f1G=_v()
_(oZG,f1G)
if(_oz(z,5,e,s,gg)){f1G.wxVkey=1
var h3G=_n('view')
_rz(z,h3G,'class',6,e,s,gg)
var o4G=_mz(z,'button',['bindtap',7,'class',1,'size',2],[],e,s,gg)
var c5G=_oz(z,10,e,s,gg)
_(o4G,c5G)
_(h3G,o4G)
var o6G=_mz(z,'button',['bindtap',11,'class',1,'size',2],[],e,s,gg)
var l7G=_oz(z,14,e,s,gg)
_(o6G,l7G)
_(h3G,o6G)
var a8G=_mz(z,'button',['bindtap',15,'class',1,'size',2],[],e,s,gg)
var t9G=_oz(z,18,e,s,gg)
_(a8G,t9G)
_(h3G,a8G)
_(f1G,h3G)
}
f1G.wxXCkey=1
_(r,oZG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_XC_3_2()
var bAH=_n('view')
_rz(z,bAH,'class',0,e,s,gg)
var oBH=_n('view')
_rz(z,oBH,'class',1,e,s,gg)
var xCH=_n('view')
_rz(z,xCH,'class',2,e,s,gg)
var oDH=_oz(z,3,e,s,gg)
_(xCH,oDH)
_(oBH,xCH)
var fEH=_n('view')
_rz(z,fEH,'class',4,e,s,gg)
var cFH=_oz(z,5,e,s,gg)
_(fEH,cFH)
_(oBH,fEH)
_(bAH,oBH)
var hGH=_n('view')
_rz(z,hGH,'class',6,e,s,gg)
var oHH=_n('view')
_rz(z,oHH,'class',7,e,s,gg)
var cIH=_oz(z,8,e,s,gg)
_(oHH,cIH)
_(hGH,oHH)
var oJH=_n('view')
_rz(z,oJH,'class',9,e,s,gg)
var lKH=_n('text')
_rz(z,lKH,'class',10,e,s,gg)
var aLH=_oz(z,11,e,s,gg)
_(lKH,aLH)
_(oJH,lKH)
var tMH=_mz(z,'input',['bindinput',12,'class',1,'data-field',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(oJH,tMH)
_(hGH,oJH)
var eNH=_n('view')
_rz(z,eNH,'class',18,e,s,gg)
var bOH=_mz(z,'button',['bindtap',19,'class',1],[],e,s,gg)
var oPH=_oz(z,21,e,s,gg)
_(bOH,oPH)
_(eNH,bOH)
var xQH=_mz(z,'button',['bindtap',22,'class',1],[],e,s,gg)
var oRH=_oz(z,24,e,s,gg)
_(xQH,oRH)
_(eNH,xQH)
var fSH=_mz(z,'button',['bindtap',25,'class',1],[],e,s,gg)
var cTH=_oz(z,27,e,s,gg)
_(fSH,cTH)
_(eNH,fSH)
_(hGH,eNH)
var hUH=_n('view')
_rz(z,hUH,'class',28,e,s,gg)
var oVH=_n('text')
_rz(z,oVH,'class',29,e,s,gg)
var cWH=_oz(z,30,e,s,gg)
_(oVH,cWH)
_(hUH,oVH)
var oXH=_n('view')
_rz(z,oXH,'class',31,e,s,gg)
var lYH=_mz(z,'button',['bindtap',32,'class',1,'data-type',2],[],e,s,gg)
var aZH=_oz(z,35,e,s,gg)
_(lYH,aZH)
_(oXH,lYH)
var t1H=_mz(z,'button',['bindtap',36,'class',1,'data-type',2],[],e,s,gg)
var e2H=_oz(z,39,e,s,gg)
_(t1H,e2H)
_(oXH,t1H)
var b3H=_mz(z,'button',['bindtap',40,'class',1,'data-type',2],[],e,s,gg)
var o4H=_oz(z,43,e,s,gg)
_(b3H,o4H)
_(oXH,b3H)
var x5H=_mz(z,'button',['bindtap',44,'class',1,'data-type',2],[],e,s,gg)
var o6H=_oz(z,47,e,s,gg)
_(x5H,o6H)
_(oXH,x5H)
var f7H=_mz(z,'button',['bindtap',48,'class',1,'data-type',2],[],e,s,gg)
var c8H=_oz(z,51,e,s,gg)
_(f7H,c8H)
_(oXH,f7H)
_(hUH,oXH)
_(hGH,hUH)
_(bAH,hGH)
var h9H=_n('view')
_rz(z,h9H,'class',52,e,s,gg)
var o0H=_n('view')
_rz(z,o0H,'class',53,e,s,gg)
var cAI=_oz(z,54,e,s,gg)
_(o0H,cAI)
_(h9H,o0H)
var oBI=_mz(z,'shushi-canvas',['bind:canvasReady',55,'bind:previewError',1,'bind:previewSuccess',2,'bind:saveError',3,'bind:saveSuccess',4,'bind:shushiError',5,'bind:shushiGenerated',6,'expression',7,'fontSize',8,'gapSize',9,'height',10,'showActions',11,'width',12],[],e,s,gg)
_(h9H,oBI)
_(bAH,h9H)
var lCI=_n('view')
_rz(z,lCI,'class',68,e,s,gg)
var aDI=_n('text')
var tEI=_oz(z,69,e,s,gg)
_(aDI,tEI)
_(lCI,aDI)
_(bAH,lCI)
_(r,bAH)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/shushi-canvas/shushi-canvas.wxml'] = [$gwx_XC_3, './components/shushi-canvas/shushi-canvas.wxml'];else __wxAppCode__['components/shushi-canvas/shushi-canvas.wxml'] = $gwx_XC_3( './components/shushi-canvas/shushi-canvas.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/shushi-demo/shushi-demo.wxml'] = [$gwx_XC_3, './pages/shushi-demo/shushi-demo.wxml'];else __wxAppCode__['pages/shushi-demo/shushi-demo.wxml'] = $gwx_XC_3( './pages/shushi-demo/shushi-demo.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/shushi-canvas/shushi-canvas.wxss']=setCssToHead([".",[1],"shushi-canvas-container{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:",[0,10],";box-shadow:0 ",[0,2]," ",[0,10]," rgba(0,0,0,.1);display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;padding:",[0,20],"}\n.",[1],"shushi-canvas{background-color:#fafafa;border:",[0,2]," solid #e0e0e0;border-radius:",[0,8],";margin-bottom:",[0,20],"}\n.",[1],"canvas-actions{display:-webkit-flex;display:flex;gap:",[0,20],";margin-top:",[0,20],"}\n.",[1],"action-btn{background-color:#007aff;border:none;border-radius:",[0,30],";color:#fff;font-size:",[0,24],";height:",[0,60],";line-height:",[0,60],";min-width:",[0,120],"}\n.",[1],"action-btn:active{background-color:#0056cc;-webkit-transform:scale(.95);transform:scale(.95)}\n.",[1],"action-btn[disabled]{background-color:#ccc;color:#999}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/shushi-canvas/shushi-canvas.wxss:1:685)",{path:"./components/shushi-canvas/shushi-canvas.wxss"});__wxAppCode__['pages/shushi-demo/shushi-demo.wxss']=setCssToHead([".",[1],"container{-webkit-align-items:center;align-items:center;background:linear-gradient(180deg,#69b86b,#f3faf3 42%,#f8fbff);box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;min-height:100vh;padding:",[0,24],"}\n.",[1],"banner{color:#fff;margin-bottom:",[0,20],";width:100%}\n.",[1],"title{font-size:",[0,52],";font-weight:700}\n.",[1],"subtitle{font-size:",[0,26],";line-height:1.6;margin-top:",[0,8],"}\n.",[1],"input-group{background-color:#fff;border-radius:",[0,24],";box-shadow:0 ",[0,12]," ",[0,24]," rgba(0,0,0,.08);display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-bottom:",[0,20],";padding:",[0,20]," ",[0,22],";width:100%}\n.",[1],"expression-group{border-left:",[0,6]," solid #4caf50;margin-top:0}\n.",[1],"section-title{border-left:",[0,6]," solid #69b86b;color:#4f6f7a;font-size:",[0,32],";font-weight:700;margin-bottom:",[0,12],";padding-left:",[0,14],"}\n.",[1],"input-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-bottom:",[0,20],"}\n.",[1],"label{font-size:",[0,32],";margin-right:",[0,20],";width:",[0,120],"}\n.",[1],"input{background:#f8fbf8;border:",[0,1]," solid #ddd;border-radius:",[0,12],";-webkit-flex:1;flex:1;font-size:",[0,36],";font-weight:500;height:",[0,90],";padding:0 ",[0,20],"}\n.",[1],"operation-group{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,20],";width:100%}\n.",[1],"btn{background-color:#eceff1;border-radius:",[0,12],";color:#4f6f7a;font-size:",[0,28],";height:",[0,80],";line-height:",[0,80],";margin:",[0,10],";min-width:",[0,160],"}\n.",[1],"btn-active{background-color:#4caf50;color:#fff}\n.",[1],"btn-primary{background-color:#69b86b;color:#fff}\n.",[1],"gap-control{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:",[0,10],";box-shadow:0 ",[0,2]," ",[0,10]," rgba(0,0,0,.1);display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-bottom:",[0,20],";padding:",[0,15]," ",[0,20],";width:100%}\n.",[1],"gap-title{color:#333;font-size:",[0,30],";margin-bottom:",[0,10],"}\n.",[1],"gap-buttons{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"gap-btn{font-size:",[0,26],";height:",[0,70],";line-height:",[0,70],";margin:0 ",[0,20],";min-width:",[0,120],"}\n.",[1],"canvas-container{border-radius:",[0,10],";box-shadow:0 ",[0,2]," ",[0,10]," rgba(0,0,0,.1);margin:",[0,20]," 0;overflow:hidden}\n.",[1],"canvas,.",[1],"canvas-container{background-color:#fff;width:100%}\n.",[1],"canvas{height:100%}\n.",[1],"action-group{display:-webkit-flex;display:flex;-webkit-justify-content:space-around;justify-content:space-around;margin:",[0,20]," 0;width:100%}\n.",[1],"footer{color:#607d8b;font-size:",[0,24],";margin-top:",[0,30],";text-align:center}\n.",[1],"button-group{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"button-group .",[1],"btn{-webkit-flex:1;flex:1;margin:",[0,5],";min-width:",[0,200],"}\n.",[1],"operation-shortcuts{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,20]," 0}\n.",[1],"shortcut-btn{background-color:#f5f5f5;border-radius:50%;box-shadow:0 ",[0,2]," ",[0,5]," rgba(0,0,0,.1);color:#333;font-size:",[0,36],";height:",[0,80],";line-height:",[0,80],";text-align:center;width:",[0,80],"}\n.",[1],"shortcut-btn:active{background-color:#e0e0e0}\n.",[1],"random-buttons{border-top:1px dashed #d9e5dc;margin-top:",[0,30],";padding-top:",[0,20],"}\n.",[1],"random-title{color:#607d8b;display:block;font-size:",[0,28],";margin-bottom:",[0,15],"}\n.",[1],"random-btn-group{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"random-btn{border-radius:",[0,12],";color:#fff;font-size:",[0,26],";height:",[0,80],";line-height:",[0,80],";margin:",[0,5]," 0;padding:0;width:19%}\n.",[1],"random-btn.",[1],"addition{background-color:#69b86b}\n.",[1],"random-btn.",[1],"subtraction{background-color:#4db6ac}\n.",[1],"random-btn.",[1],"multiplication{background-color:#ffb74d;color:#5d4037}\n.",[1],"random-btn.",[1],"division{background-color:#7e57c2}\n.",[1],"random-btn.",[1],"mixed{background-color:#607d8b;margin-top:",[0,10],";width:100%}\n.",[1],"canvas-panel{background-color:#fff;border-radius:",[0,24],";box-shadow:0 ",[0,12]," ",[0,24]," rgba(0,0,0,.08);padding:",[0,20]," ",[0,22],";width:100%}\n",],undefined,{path:"./pages/shushi-demo/shushi-demo.wxss"});
}