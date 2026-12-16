(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var Dd={exports:{}},xl={};var Bv;function LE(){if(Bv)return xl;Bv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:f}}return xl.Fragment=e,xl.jsx=i,xl.jsxs=i,xl}var Hv;function OE(){return Hv||(Hv=1,Dd.exports=LE()),Dd.exports}var xe=OE(),Nd={exports:{}},re={};var Gv;function PE(){if(Gv)return re;Gv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),E=Symbol.iterator;function b(C){return C===null||typeof C!="object"?null:(C=E&&C[E]||C["@@iterator"],typeof C=="function"?C:null)}var N={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,M={};function U(C,Z,mt){this.props=C,this.context=Z,this.refs=M,this.updater=mt||N}U.prototype.isReactComponent={},U.prototype.setState=function(C,Z){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,Z,"setState")},U.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function L(){}L.prototype=U.prototype;function D(C,Z,mt){this.props=C,this.context=Z,this.refs=M,this.updater=mt||N}var I=D.prototype=new L;I.constructor=D,x(I,U.prototype),I.isPureReactComponent=!0;var P=Array.isArray;function y(){}var w={H:null,A:null,T:null,S:null},J=Object.prototype.hasOwnProperty;function B(C,Z,mt){var yt=mt.ref;return{$$typeof:o,type:C,key:Z,ref:yt!==void 0?yt:null,props:mt}}function k(C,Z){return B(C.type,Z,C.props)}function nt(C){return typeof C=="object"&&C!==null&&C.$$typeof===o}function st(C){var Z={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(mt){return Z[mt]})}var H=/\/+/g;function $(C,Z){return typeof C=="object"&&C!==null&&C.key!=null?st(""+C.key):Z.toString(36)}function q(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(y,y):(C.status="pending",C.then(function(Z){C.status==="pending"&&(C.status="fulfilled",C.value=Z)},function(Z){C.status==="pending"&&(C.status="rejected",C.reason=Z)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function X(C,Z,mt,yt,Et){var Bt=typeof C;(Bt==="undefined"||Bt==="boolean")&&(C=null);var Qt=!1;if(C===null)Qt=!0;else switch(Bt){case"bigint":case"string":case"number":Qt=!0;break;case"object":switch(C.$$typeof){case o:case e:Qt=!0;break;case v:return Qt=C._init,X(Qt(C._payload),Z,mt,yt,Et)}}if(Qt)return Et=Et(C),Qt=yt===""?"."+$(C,0):yt,P(Et)?(mt="",Qt!=null&&(mt=Qt.replace(H,"$&/")+"/"),X(Et,Z,mt,"",function(ge){return ge})):Et!=null&&(nt(Et)&&(Et=k(Et,mt+(Et.key==null||C&&C.key===Et.key?"":(""+Et.key).replace(H,"$&/")+"/")+Qt)),Z.push(Et)),1;Qt=0;var Mt=yt===""?".":yt+":";if(P(C))for(var Lt=0;Lt<C.length;Lt++)yt=C[Lt],Bt=Mt+$(yt,Lt),Qt+=X(yt,Z,mt,Bt,Et);else if(Lt=b(C),typeof Lt=="function")for(C=Lt.call(C),Lt=0;!(yt=C.next()).done;)yt=yt.value,Bt=Mt+$(yt,Lt++),Qt+=X(yt,Z,mt,Bt,Et);else if(Bt==="object"){if(typeof C.then=="function")return X(q(C),Z,mt,yt,Et);throw Z=String(C),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return Qt}function ut(C,Z,mt){if(C==null)return C;var yt=[],Et=0;return X(C,yt,"","",function(Bt){return Z.call(mt,Bt,Et++)}),yt}function tt(C){if(C._status===-1){var Z=C._result,mt=Z();mt.then(function(yt){(C._status===0||C._status===-1)&&(C._status=1,C._result=yt,mt.status===void 0&&(mt.status="fulfilled",mt.value=yt))},function(yt){(C._status===0||C._status===-1)&&(C._status=2,C._result=yt,mt.status===void 0&&(mt.status="rejected",mt.reason=yt))}),C._status===-1&&(C._status=0,C._result=mt)}if(C._status===1)return C._result.default;throw C._result}var ft=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)};function xt(C){var Z=w.T,mt={};mt.types=Z!==null?Z.types:null,w.T=mt;try{var yt=C(),Et=w.S;Et!==null&&Et(mt,yt),typeof yt=="object"&&yt!==null&&typeof yt.then=="function"&&yt.then(y,ft)}catch(Bt){ft(Bt)}finally{Z!==null&&mt.types!==null&&(Z.types=mt.types),w.T=Z}}function zt(C){var Z=w.T;if(Z!==null){var mt=Z.types;mt===null?Z.types=[C]:mt.indexOf(C)===-1&&mt.push(C)}else xt(zt.bind(null,C))}var Jt={map:ut,forEach:function(C,Z,mt){ut(C,function(){Z.apply(this,arguments)},mt)},count:function(C){var Z=0;return ut(C,function(){Z++}),Z},toArray:function(C){return ut(C,function(Z){return Z})||[]},only:function(C){if(!nt(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return re.Activity=_,re.Children=Jt,re.Component=U,re.Fragment=i,re.Profiler=l,re.PureComponent=D,re.StrictMode=s,re.Suspense=g,re.ViewTransition=S,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,re.__COMPILER_RUNTIME={__proto__:null,c:function(C){return w.H.useMemoCache(C)}},re.addTransitionType=zt,re.cache=function(C){return function(){return C.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(C,Z,mt){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var yt=x({},C.props),Et=C.key;if(Z!=null)for(Bt in Z.key!==void 0&&(Et=""+Z.key),Z)!J.call(Z,Bt)||Bt==="key"||Bt==="__self"||Bt==="__source"||Bt==="ref"&&Z.ref===void 0||(yt[Bt]=Z[Bt]);var Bt=arguments.length-2;if(Bt===1)yt.children=mt;else if(1<Bt){for(var Qt=Array(Bt),Mt=0;Mt<Bt;Mt++)Qt[Mt]=arguments[Mt+2];yt.children=Qt}return B(C.type,Et,yt)},re.createContext=function(C){return C={$$typeof:h,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:f,_context:C},C},re.createElement=function(C,Z,mt){var yt,Et={},Bt=null;if(Z!=null)for(yt in Z.key!==void 0&&(Bt=""+Z.key),Z)J.call(Z,yt)&&yt!=="key"&&yt!=="__self"&&yt!=="__source"&&(Et[yt]=Z[yt]);var Qt=arguments.length-2;if(Qt===1)Et.children=mt;else if(1<Qt){for(var Mt=Array(Qt),Lt=0;Lt<Qt;Lt++)Mt[Lt]=arguments[Lt+2];Et.children=Mt}if(C&&C.defaultProps)for(yt in Qt=C.defaultProps,Qt)Et[yt]===void 0&&(Et[yt]=Qt[yt]);return B(C,Bt,Et)},re.createRef=function(){return{current:null}},re.forwardRef=function(C){return{$$typeof:d,render:C}},re.isValidElement=nt,re.lazy=function(C){return{$$typeof:v,_payload:{_status:-1,_result:C},_init:tt}},re.memo=function(C,Z){return{$$typeof:p,type:C,compare:Z===void 0?null:Z}},re.startTransition=xt,re.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},re.use=function(C){return w.H.use(C)},re.useActionState=function(C,Z,mt){return w.H.useActionState(C,Z,mt)},re.useCallback=function(C,Z){return w.H.useCallback(C,Z)},re.useContext=function(C){return w.H.useContext(C)},re.useDebugValue=function(){},re.useDeferredValue=function(C,Z){return w.H.useDeferredValue(C,Z)},re.useEffect=function(C,Z){return w.H.useEffect(C,Z)},re.useEffectEvent=function(C){return w.H.useEffectEvent(C)},re.useId=function(){return w.H.useId()},re.useImperativeHandle=function(C,Z,mt){return w.H.useImperativeHandle(C,Z,mt)},re.useInsertionEffect=function(C,Z){return w.H.useInsertionEffect(C,Z)},re.useLayoutEffect=function(C,Z){return w.H.useLayoutEffect(C,Z)},re.useMemo=function(C,Z){return w.H.useMemo(C,Z)},re.useOptimistic=function(C,Z){return w.H.useOptimistic(C,Z)},re.useReducer=function(C,Z,mt){return w.H.useReducer(C,Z,mt)},re.useRef=function(C){return w.H.useRef(C)},re.useState=function(C){return w.H.useState(C)},re.useSyncExternalStore=function(C,Z,mt){return w.H.useSyncExternalStore(C,Z,mt)},re.useTransition=function(){return w.H.useTransition()},re.version="19.3.1",re}var Vv;function vm(){return Vv||(Vv=1,Nd.exports=PE()),Nd.exports}var hn=vm(),Ud={exports:{}},Ml={},Ld={exports:{}},Od={};var Xv;function IE(){return Xv||(Xv=1,(function(o){function e(q,X){var ut=q.length;q.push(X);t:for(;0<ut;){var tt=ut-1>>>1,ft=q[tt];if(0<l(ft,X))q[tt]=X,q[ut]=ft,ut=tt;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var X=q[0],ut=q.pop();if(ut!==X){q[0]=ut;t:for(var tt=0,ft=q.length,xt=ft>>>1;tt<xt;){var zt=2*(tt+1)-1,Jt=q[zt],C=zt+1,Z=q[C];if(0>l(Jt,ut))C<ft&&0>l(Z,Jt)?(q[tt]=Z,q[C]=ut,tt=C):(q[tt]=Jt,q[zt]=ut,tt=zt);else if(C<ft&&0>l(Z,ut))q[tt]=Z,q[C]=ut,tt=C;else break t}}return X}function l(q,X){var ut=q.sortIndex-X.sortIndex;return ut!==0?ut:q.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],p=[],v=1,_=null,S=3,E=!1,b=!1,N=!1,x=!1,M=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function D(q){for(var X=i(p);X!==null;){if(X.callback===null)s(p);else if(X.startTime<=q)s(p),X.sortIndex=X.expirationTime,e(g,X);else break;X=i(p)}}function I(q){if(N=!1,D(q),!b)if(i(g)!==null)b=!0,P||(P=!0,nt());else{var X=i(p);X!==null&&$(I,X.startTime-q)}}var P=!1,y=-1,w=5,J=-1;function B(){return x?!0:!(o.unstable_now()-J<w)}function k(){if(x=!1,P){var q=o.unstable_now();J=q;var X=!0;try{t:{b=!1,N&&(N=!1,U(y),y=-1),E=!0;var ut=S;try{e:{for(D(q),_=i(g);_!==null&&!(_.expirationTime>q&&B());){var tt=_.callback;if(typeof tt=="function"){_.callback=null,S=_.priorityLevel;var ft=tt(_.expirationTime<=q);if(q=o.unstable_now(),typeof ft=="function"){_.callback=ft,D(q),X=!0;break e}_===i(g)&&s(g),D(q)}else s(g);_=i(g)}if(_!==null)X=!0;else{var xt=i(p);xt!==null&&$(I,xt.startTime-q),X=!1}}break t}finally{_=null,S=ut,E=!1}X=void 0}}finally{X?nt():P=!1}}}var nt;if(typeof L=="function")nt=function(){L(k)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,H=st.port2;st.port1.onmessage=k,nt=function(){H.postMessage(null)}}else nt=function(){M(k,0)};function $(q,X){y=M(function(){q(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(q){switch(S){case 1:case 2:case 3:var X=3;break;default:X=S}var ut=S;S=X;try{return q()}finally{S=ut}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(q,X){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var ut=S;S=q;try{return X()}finally{S=ut}},o.unstable_scheduleCallback=function(q,X,ut){var tt=o.unstable_now();switch(typeof ut=="object"&&ut!==null?(ut=ut.delay,ut=typeof ut=="number"&&0<ut?tt+ut:tt):ut=tt,q){case 1:var ft=-1;break;case 2:ft=250;break;case 5:ft=1073741823;break;case 4:ft=1e4;break;default:ft=5e3}return ft=ut+ft,q={id:v++,callback:X,priorityLevel:q,startTime:ut,expirationTime:ft,sortIndex:-1},ut>tt?(q.sortIndex=ut,e(p,q),i(g)===null&&q===i(p)&&(N?(U(y),y=-1):N=!0,$(I,ut-tt))):(q.sortIndex=ft,e(g,q),b||E||(b=!0,P||(P=!0,nt()))),q},o.unstable_shouldYield=B,o.unstable_wrapCallback=function(q){var X=S;return function(){var ut=S;S=X;try{return q.apply(this,arguments)}finally{S=ut}}}})(Od)),Od}var kv;function FE(){return kv||(kv=1,Ld.exports=IE()),Ld.exports}var Pd={exports:{}},zn={};var qv;function zE(){if(qv)return zn;qv=1;var o=vm();function e(v){var _="https://react.dev/errors/"+v;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)_+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,_,S){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:E==null?null:E===h?h:""+E,children:v,containerInfo:_,implementation:S}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,_){if(v==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,zn.browser=function(v){return{$$typeof:f,_reason:v}},zn.createPortal=function(v,_){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return d(v,_,null,S)},zn.flushSync=function(v){var _=g.T,S=s.p;try{if(g.T=null,s.p=2,v)return v()}finally{g.T=_,s.p=S,s.d.f()}},zn.preconnect=function(v,_){typeof v=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,s.d.C(v,_))},zn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},zn.preinit=function(v,_){if(typeof v=="string"&&_&&typeof _.as=="string"){var S=_.as,E=p(S,_.crossOrigin),b=typeof _.integrity=="string"?_.integrity:void 0,N=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;S==="style"?s.d.S(v,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:E,integrity:b,fetchPriority:N}):S==="script"&&s.d.X(v,{crossOrigin:E,integrity:b,fetchPriority:N,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},zn.preinitModule=function(v,_){if(typeof v=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var S=p(_.as,_.crossOrigin);s.d.M(v,{crossOrigin:S,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&s.d.M(v)},zn.preload=function(v,_){if(typeof v=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var S=_.as,E=p(S,_.crossOrigin);s.d.L(v,S,{crossOrigin:E,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},zn.preloadModule=function(v,_){if(typeof v=="string")if(_){var S=p(_.as,_.crossOrigin);s.d.m(v,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:S,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else s.d.m(v)},zn.requestFormReset=function(v){s.d.r(v)},zn.unstable_batchedUpdates=function(v,_){return v(_)},zn.useFormState=function(v,_,S){return g.H.useFormState(v,_,S)},zn.useFormStatus=function(){return g.H.useHostTransitionStatus()},zn.version="19.3.1",zn}var Wv;function BE(){if(Wv)return Pd.exports;Wv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Pd.exports=zE(),Pd.exports}var Yv;function HE(){if(Yv)return Ml;Yv=1;var o=FE(),e=vm(),i=BE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return g(u),t;if(c===r)return g(u),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=c;else{for(var m=!1,A=u.child;A;){if(A===a){m=!0,a=u,r=c;break}if(A===r){m=!0,r=u,a=c;break}A=A.sibling}if(!m){for(A=c.child;A;){if(A===a){m=!0,a=c,r=u;break}if(A===r){m=!0,r=c,a=u;break}A=A.sibling}if(!m)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,r,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,r,u,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=S(t);return a===null||N(n,t,a.child,{foundSelf:!1}),n}function N(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&N(t,n,a.child,r))return!0;a=a.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,U=null;function L(t,n,a){return t===a?!0:t===n?(M=t,!0):!1}function D(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(M=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var c=n;c;c=a(c))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var y=Object.assign,w=Symbol.for("react.element"),J=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),nt=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),H=Symbol.for("react.consumer"),$=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),ut=Symbol.for("react.suspense_list"),tt=Symbol.for("react.memo"),ft=Symbol.for("react.lazy"),xt=Symbol.for("react.activity"),zt=Symbol.for("react.legacy_hidden"),Jt=Symbol.for("react.memo_cache_sentinel"),C=Symbol.for("react.view_transition"),Z=Symbol.for("react.recoverable"),mt=Symbol.iterator;function yt(t){return t===null||typeof t!="object"?null:(t=mt&&t[mt]||t["@@iterator"],typeof t=="function"?t:null)}var Et=Symbol.for("react.client.reference");function Bt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case k:return"Fragment";case st:return"Profiler";case nt:return"StrictMode";case X:return"Suspense";case ut:return"SuspenseList";case xt:return"Activity";case C:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case B:return"Portal";case $:return t.displayName||"Context";case H:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case tt:return n=t.displayName||null,n!==null?n:Bt(t.type)||"Memo";case ft:n=t._payload,t=t._init;try{return Bt(t(n))}catch{}}return null}var Qt=Array.isArray,Mt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Lt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ge={pending:!1,data:null,method:null,action:null},le=[],ze=-1;function Ne(t){return{current:t}}function Ce(t){0>ze||(t.current=le[ze],le[ze]=null,ze--)}function ee(t,n){ze++,le[ze]=t.current,t.current=n}var nn=Ne(null),Qe=Ne(null),dn=Ne(null),Dn=Ne(null);function Nn(t,n){switch(ee(dn,n),ee(Qe,t),ee(nn,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Z_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Z_(n),t=K_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ce(nn),ee(nn,t)}function W(){Ce(nn),Ce(Qe),Ce(dn)}function Hn(t){var n=t.memoizedState;n!==null&&(Jr._currentValue=n.memoizedState,ee(Dn,t)),n=nn.current;var a=K_(n,t.type);n!==a&&(ee(Qe,t),ee(nn,a))}function He(t){Qe.current===t&&(Ce(nn),Ce(Qe)),Dn.current===t&&(Ce(Dn),Jr._currentValue=ge)}var We,It;function Ye(t){if(We===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);We=n&&n[1]||"",It=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+We+t+It}var $t=!1;function ae(t,n){if(!t||$t)return"";$t=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Ht){var Y=Ht}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(Ht){Y=Ht}vt=!1;try{var ot=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(ot!==void 0?Object.defineProperty(t.prototype,"props",ot):delete t.prototype.props)}}}else{try{throw Error()}catch(Ht){Y=Ht}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Ht){if(Ht&&Y&&typeof Ht.stack=="string")return[Ht.stack,Y.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),m=c[0],A=c[1];if(m&&A){var F=m.split(`
`),Q=A.split(`
`);for(u=r=0;r<F.length&&!F[r].includes("DetermineComponentFrameRoot");)r++;for(;u<Q.length&&!Q[u].includes("DetermineComponentFrameRoot");)u++;if(r===F.length||u===Q.length)for(r=F.length-1,u=Q.length-1;1<=r&&0<=u&&F[r]!==Q[u];)u--;for(;1<=r&&0<=u;r--,u--)if(F[r]!==Q[u]){if(r!==1||u!==1)do if(r--,u--,0>u||F[r]!==Q[u]){var lt=`
`+F[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=u);break}}}finally{$t=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ye(a):""}function O(t,n){switch(t.tag){case 26:case 27:case 5:return Ye(t.type);case 16:return Ye("Lazy");case 13:return t.child!==n&&n!==null?Ye("Suspense Fallback"):Ye("Suspense");case 19:return Ye("SuspenseList");case 0:case 15:return ae(t.type,!1);case 11:return ae(t.type.render,!1);case 1:return ae(t.type,!0);case 31:return Ye("Activity");case 30:return Ye("ViewTransition");default:return""}}function T(t){try{var n="",a=null;do n+=O(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var it=Object.prototype.hasOwnProperty,bt=o.unstable_scheduleCallback,St=o.unstable_cancelCallback,wt=o.unstable_shouldYield,Ot=o.unstable_requestPaint,ht=o.unstable_now,gt=o.unstable_getCurrentPriorityLevel,Dt=o.unstable_ImmediatePriority,z=o.unstable_UserBlockingPriority,pt=o.unstable_NormalPriority,dt=o.unstable_LowPriority,Nt=o.unstable_IdlePriority,At=o.log,Ut=o.unstable_setDisableYieldValue,Kt=null,te=null;function Tt(t){if(typeof At=="function"&&Ut(t),te&&typeof te.setStrictMode=="function")try{te.setStrictMode(Kt,t)}catch{}}var kt=Math.clz32?Math.clz32:Le,ce=Math.log,Gt=Math.LN2;function Le(t){return t>>>=0,t===0?32:31-(ce(t)/Gt|0)|0}var an=256,li=262144,Ns=4194304;function Pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function cr(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,c=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var A=r&134217727;return A!==0?(r=A&~c,r!==0?u=Pi(r):(m&=A,m!==0?u=Pi(m):a||(a=A&~t,a!==0&&(u=Pi(a))))):(A=r&~c,A!==0?u=Pi(A):m!==0?u=Pi(m):a||(a=r&~t,a!==0&&(u=Pi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Wa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ro(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-kt(a),u=1<<r;n|=t[r],a&=~u}return n}function _a(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fr(){var t=Ns;return Ns<<=1,(Ns&62914560)===0&&(Ns=4194304),t}function hr(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ya(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function dr(t,n,a,r,u,c){var m=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,F=t.expirationTimes,Q=t.hiddenUpdates;for(a=m&~a;0<a;){var lt=31-kt(a),vt=1<<lt;A[lt]=0,F[lt]=-1;var Y=Q[lt];if(Y!==null)for(Q[lt]=null,lt=0;lt<Y.length;lt++){var ot=Y[lt];ot!==null&&(ot.lane&=-536870913)}a&=~vt}r!==0&&Co(t,r,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(m&~n))}function Co(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-kt(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function wo(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-kt(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function Za(t,n){var a=n&-n;return a=(a&42)!==0?1:Do(a),(a&(t.suspendedLanes|n))!==0?0:a}function Do(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function pr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function No(){var t=Lt.p;return t!==0?t:(t=window.event,t===void 0?32:Uv(t.type))}function Vl(t,n){var a=Lt.p;try{return Lt.p=t,n()}finally{Lt.p=a}}var Ii=Math.random().toString(36).slice(2),xn="__reactFiber$"+Ii,Un="__reactProps$"+Ii,R="__reactContainer$"+Ii,G="__reactEvents$"+Ii,ct="__reactListeners$"+Ii,at="__reactHandles$"+Ii,rt="__reactResources$"+Ii,Rt="__reactMarker$"+Ii,Xt="__reactLoad$"+Ii;function Ct(t){delete t[xn],delete t[Un],delete t[ct],delete t[at]}function Ft(t){var n;if(n=t[xn])return n;for(var a=t.parentNode;a;){if(n=a[R]||a[xn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=hv(t);t!==null;){if(a=t[xn])return a;t=hv(t)}return n}t=a,a=t.parentNode}return null}function Wt(t){if(t=t[xn]||t[R]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ne(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function fe(t){var n=t[rt];return n||(n=t[rt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Pt(t){t[Rt]=!0}function ve(t){t[Xt]=void 0}var sn=new Set,Ge={};function Ae(t,n){rn(t,n),rn(t+"Capture",n)}function rn(t,n){for(Ge[t]=n,t=0;t<n.length;t++)sn.add(n[t])}var Yt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bn={},we={};function va(t){return it.call(we,t)?!0:it.call(bn,t)?!1:Yt.test(t)?we[t]=!0:(bn[t]=!0,!1)}var se=!1;function Us(){var t=se;return se=!1,t}function ui(t,n,a){if(va(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function xi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function he(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Oe(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Jn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function tn(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(m){a=""+m,c.call(this,m)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(m){a=""+m},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function un(t){if(!t._valueTracker){var n=Jn(t)?"checked":"value";t._valueTracker=tn(t,n,""+t[n])}}function Mi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Jn(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Xl=/[\n"\\]/g;function yi(t){return t.replace(Xl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function of(t,n,a,r,u,c,m,A){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),n!=null?m==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Oe(n)):t.value!==""+Oe(n)&&(t.value=""+Oe(n)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),n!=null?m==="number"&&t.value==n?lf(t,Oe(t.value)):lf(t,Oe(n)):a!=null?lf(t,Oe(a)):r!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+Oe(A):t.removeAttribute("name")}function Fm(t,n,a,r,u,c,m,A){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){un(t);return}a=a!=null?""+Oe(a):"",n=n!=null?""+Oe(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=A?t.checked:!!r,t.defaultChecked=!!r,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),un(t)}function lf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function mr(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Oe(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function zm(t,n,a){if(n!=null&&(n=""+Oe(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Oe(a):""}function Bm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Qt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Oe(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),un(t)}function gr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var eM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Hm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||eM.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Gm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",se=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(Hm(t,u,r),se=!0)}else for(var c in n)n.hasOwnProperty(c)&&Hm(t,c,n[c])}function uf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),iM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kl(t){return iM.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ji(){}var cf=null;function ff(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var _r=null,vr=null;function Vm(t){var n=Wt(t);if(n&&(t=n.stateNode)){var a=t[Un]||null;t:switch(t=n.stateNode,n.type){case"input":if(of(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+yi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Un]||null;if(!u)throw Error(s(90));of(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Mi(r)}break t;case"textarea":zm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&mr(t,!!a.multiple,n,!1)}}}var hf=!1;function Xm(t,n,a){if(hf)return t(n,a);hf=!0;try{var r=t(n);return r}finally{if(hf=!1,(_r!==null||vr!==null)&&(ku(),_r&&(n=_r,t=vr,vr=_r=null,Vm(n),t)))for(n=0;n<t.length;n++)Vm(t[n])}}function Uo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Un]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Sa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),df=!1;if(Sa)try{var Lo={};Object.defineProperty(Lo,"passive",{get:function(){df=!0}}),window.addEventListener("test",Lo,Lo),window.removeEventListener("test",Lo,Lo)}catch{df=!1}var Ka=null,pf=null,ql=null;function km(){if(ql)return ql;var t,n=pf,a=n.length,r,u="value"in Ka?Ka.value:Ka.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var m=a-t;for(r=1;r<=m&&n[a-r]===u[c-r];r++);return ql=u.slice(t,1<r?1-r:void 0)}function Wl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Yl(){return!0}function qm(){return!1}function qn(t){function n(a,r,u,c,m){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(c):c[A]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Yl:qm,this.isPropagationStopped=qm,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Yl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Yl)},persist:function(){},isPersistent:Yl}),n}var Qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zl=qn(Qa),Oo=y({},Qa,{view:0,detail:0}),aM=qn(Oo),mf,gf,Po,Kl=y({},Oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Po&&(Po&&t.type==="mousemove"?(mf=t.screenX-Po.screenX,gf=t.screenY-Po.screenY):gf=mf=0,Po=t),mf)},movementY:function(t){return"movementY"in t?t.movementY:gf}}),Wm=qn(Kl),sM=y({},Kl,{dataTransfer:0}),rM=qn(sM),oM=y({},Oo,{relatedTarget:0}),_f=qn(oM),lM=y({},Qa,{animationName:0,elapsedTime:0,pseudoElement:0}),uM=qn(lM),cM=y({},Qa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),fM=qn(cM),hM=y({},Qa,{data:0}),Ym=qn(hM),dM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gM(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=mM[t])?!!n[t]:!1}function vf(){return gM}var _M=y({},Oo,{key:function(t){if(t.key){var n=dM[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Wl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?pM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vf,charCode:function(t){return t.type==="keypress"?Wl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Wl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),vM=qn(_M),SM=y({},Kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zm=qn(SM),xM=y({},Qa,{submitter:0}),MM=qn(xM),yM=y({},Oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vf}),EM=qn(yM),TM=y({},Qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),bM=qn(TM),AM=y({},Kl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),RM=qn(AM),CM=y({},Qa,{newState:0,oldState:0,source:0}),wM=qn(CM),DM=[9,13,27,32],Sf=Sa&&"CompositionEvent"in window,Io=null;Sa&&"documentMode"in document&&(Io=document.documentMode);var NM=Sa&&"TextEvent"in window&&!Io,Km=Sa&&(!Sf||Io&&8<Io&&11>=Io),Qm=" ",Jm=!1;function jm(t,n){switch(t){case"keyup":return DM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $m(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Sr=!1;function UM(t,n){switch(t){case"compositionend":return $m(n);case"keypress":return n.which!==32?null:(Jm=!0,Qm);case"textInput":return t=n.data,t===Qm&&Jm?null:t;default:return null}}function LM(t,n){if(Sr)return t==="compositionend"||!Sf&&jm(t,n)?(t=km(),ql=pf=Ka=null,Sr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Km&&n.locale!=="ko"?null:n.data;default:return null}}var OM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function tg(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!OM[t.type]:n==="textarea"}function eg(t,n,a,r){_r?vr?vr.push(r):vr=[r]:_r=r,n=Qu(n,"onChange"),0<n.length&&(a=new Zl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Fo=null,zo=null;function PM(t){V_(t,0)}function Ql(t){var n=ne(t);if(Mi(n))return t}function ng(t,n){if(t==="change")return n}var ig=!1;if(Sa){var xf;if(Sa){var Mf="oninput"in document;if(!Mf){var ag=document.createElement("div");ag.setAttribute("oninput","return;"),Mf=typeof ag.oninput=="function"}xf=Mf}else xf=!1;ig=xf&&(!document.documentMode||9<document.documentMode)}function sg(){Fo&&(Fo.detachEvent("onpropertychange",rg),zo=Fo=null)}function rg(t){if(t.propertyName==="value"&&Ql(zo)){var n=[];eg(n,zo,t,ff(t)),Xm(PM,n)}}function IM(t,n,a){t==="focusin"?(sg(),Fo=n,zo=a,Fo.attachEvent("onpropertychange",rg)):t==="focusout"&&sg()}function FM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ql(zo)}function zM(t,n){if(t==="click")return Ql(n)}function BM(t,n){if(t==="input"||t==="change")return Ql(n)}function HM(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ci=typeof Object.is=="function"?Object.is:HM;function Bo(t,n){if(ci(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!it.call(n,u)||!ci(t[u],n[u]))return!1}return!0}function yf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function og(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function lg(t,n){var a=og(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=og(a)}}function ug(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?ug(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function cg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=yf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=yf(t.document)}return n}function Ef(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var GM=Sa&&"documentMode"in document&&11>=document.documentMode,xr=null,Tf=null,Ho=null,bf=!1;function fg(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;bf||xr==null||xr!==yf(r)||(r=xr,"selectionStart"in r&&Ef(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ho&&Bo(Ho,r)||(Ho=r,r=Qu(Tf,"onSelect"),0<r.length&&(n=new Zl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=xr)))}function Ls(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Mr={animationend:Ls("Animation","AnimationEnd"),animationiteration:Ls("Animation","AnimationIteration"),animationstart:Ls("Animation","AnimationStart"),transitionrun:Ls("Transition","TransitionRun"),transitionstart:Ls("Transition","TransitionStart"),transitioncancel:Ls("Transition","TransitionCancel"),transitionend:Ls("Transition","TransitionEnd")},Af={},hg={};Sa&&(hg=document.createElement("div").style,"AnimationEvent"in window||(delete Mr.animationend.animation,delete Mr.animationiteration.animation,delete Mr.animationstart.animation),"TransitionEvent"in window||delete Mr.transitionend.transition);function Os(t){if(Af[t])return Af[t];if(!Mr[t])return t;var n=Mr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in hg)return Af[t]=n[a];return t}var dg=Os("animationend"),pg=Os("animationiteration"),mg=Os("animationstart"),VM=Os("transitionrun"),XM=Os("transitionstart"),kM=Os("transitioncancel"),gg=Os("transitionend"),_g=new Map,Rf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Rf.push("scrollEnd");function Fi(t,n){_g.set(t,n),Ae(n,[t])}var qM=0;function xa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Gi.identifierPrefix;var a=qM++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function vg(t){if(t==null||typeof t=="string")return t;var n=null,a=Gr;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function Ma(t,n){return t=vg(t),n=vg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Jl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ei=[],yr=0,Cf=0;function jl(){for(var t=yr,n=Cf=yr=0;n<t;){var a=Ei[n];Ei[n++]=null;var r=Ei[n];Ei[n++]=null;var u=Ei[n];Ei[n++]=null;var c=Ei[n];if(Ei[n++]=null,r!==null&&u!==null){var m=r.pending;m===null?u.next=u:(u.next=m.next,m.next=u),r.pending=u}c!==0&&Sg(a,u,c)}}function $l(t,n,a,r){Ei[yr++]=t,Ei[yr++]=n,Ei[yr++]=a,Ei[yr++]=r,Cf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function wf(t,n,a,r){return $l(t,n,a,r),tu(t)}function Ps(t,n){return $l(t,null,null,n),tu(t)}function Sg(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-kt(a),t=c.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),c):null}function tu(t){if(50<ll)throw ll=0,Xu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Er={};function WM(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,n,a,r){return new WM(t,n,a,r)}function Df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ya(t,n){var a=t.alternate;return a===null?(a=jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function xg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function eu(t,n,a,r,u,c){var m=0;if(r=t,typeof r=="function")Df(r)&&(m=1);else if(typeof r=="string")m=xE(t,a,nn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case xt:return t=jn(31,a,n,u),t.elementType=xt,t.lanes=c,t;case k:return Is(a.children,u,c,n);case nt:m=8,u|=24;break;case st:return t=jn(12,a,n,u|2),t.elementType=st,t.lanes=c,t;case X:return t=jn(13,a,n,u),t.elementType=X,t.lanes=c,t;case ut:return t=jn(19,a,n,u),t.elementType=ut,t.lanes=c,t;case zt:case C:return t=u|32,t=jn(30,a,n,t),t.elementType=C,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case $:m=10;break t;case H:m=9;break t;case q:m=11;break t;case tt:m=14;break t;case ft:m=16,r=null;break t}m=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=jn(m,a,n,u),n.elementType=t,n.type=r,n.lanes=c,n}function Is(t,n,a,r){return t=jn(7,t,r,n),t.lanes=a,t}function Nf(t,n,a){return t=jn(6,t,null,n),t.lanes=a,t}function Mg(t){var n=jn(18,null,null,0);return n.stateNode=t,n}function Uf(t,n,a){return n=jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var yg=new WeakMap;function Ti(t,n){if(typeof t=="object"&&t!==null){var a=yg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:T(n)},yg.set(t,n),n)}return{value:t,source:n,stack:T(n)}}var Tr=[],br=0,nu=null,Go=0,bi=[],Ai=0,Ja=null,$i=1,ta="";function Ea(t,n){Tr[br++]=Go,Tr[br++]=nu,nu=t,Go=n}function Eg(t,n,a){bi[Ai++]=$i,bi[Ai++]=ta,bi[Ai++]=Ja,Ja=t;var r=$i;t=ta;var u=32-kt(r)-1;r&=~(1<<u),a+=1;var c=32-kt(n)+u;if(30<c){var m=u-u%5;c=(r&(1<<m)-1).toString(32),r>>=m,u-=m,$i=1<<32-kt(n)+u|a<<u|r,ta=c+t}else $i=1<<c|a<<u|r,ta=t}function iu(t){t.return!==null&&(Ea(t,1),Eg(t,1,0))}function Lf(t){for(;t===nu;)nu=Tr[--br],Tr[br]=null,Go=Tr[--br],Tr[br]=null;for(;t===Ja;)Ja=bi[--Ai],bi[Ai]=null,ta=bi[--Ai],bi[Ai]=null,$i=bi[--Ai],bi[Ai]=null}function Tg(t,n){bi[Ai++]=$i,bi[Ai++]=ta,bi[Ai++]=Ja,$i=n.id,ta=n.overflow,Ja=t}var An=null,Je=null,Se=!1,ja=null,Ri=!1,Of=Error(s(519));function $a(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vo(Ti(n,t)),Of}function bg(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[xn]=t,n[Un]=r,a){case"dialog":ye("cancel",n),ye("close",n);break;case"iframe":case"object":case"embed":ye("load",n);break;case"video":case"audio":for(a=0;a<cl.length;a++)ye(cl[a],n);break;case"source":ye("error",n);break;case"img":case"image":case"link":ye("error",n),ye("load",n);break;case"details":ye("toggle",n);break;case"input":ye("invalid",n),Fm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ye("invalid",n);break;case"textarea":ye("invalid",n),Bm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||W_(n.textContent,a)?(r.popover!=null&&(ye("beforetoggle",n),ye("toggle",n)),r.onScroll!=null&&ye("scroll",n),r.onScrollEnd!=null&&ye("scrollend",n),r.onClick!=null&&(n.onclick=ji),n=!0):n=!1,n||$a(t,!0)}function au(t){for(An=t.return;An;)switch(An.tag){case 5:case 31:case 13:Ri=!1;return;case 27:case 3:Ri=!0;return;default:An=An.return}}function Ar(t){if(t!==An)return!1;if(!Se)return au(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||cd(t.type,t.memoizedProps)),a=!a),a&&Je&&$a(t),au(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Je=fv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Je=fv(t)}else n===27?(n=Je,ms(t.type)?(t=Sd,Sd=null,Je=t):Je=n):Je=An?wi(t.stateNode.nextSibling):null;return!0}function Fs(){Je=An=null,Se=!1}function Pf(){var t=ja;return t!==null&&(ei===null?ei=t:ei.push.apply(ei,t),ja=null),t}function Vo(t){ja===null?ja=[t]:ja.push(t)}var If=Ne(null),zs=null,Ta=null;function ts(t,n,a){ee(If,n._currentValue),n._currentValue=a}function ba(t){t._currentValue=If.current,Ce(If)}function su(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Ff(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var m=u.child;c=c.firstContext;t:for(;c!==null;){var A=c;c=u;for(var F=0;F<n.length;F++)if(A.context===n[F]){c.lanes|=a,A=c.alternate,A!==null&&(A.lanes|=a),su(c.return,a,t),r||(m=null);break t}c=A.next}}else if(u.tag===18){if(m=u.return,m===null)throw Error(s(341));m.lanes|=a,c=m.alternate,c!==null&&(c.lanes|=a),su(m,a,t),m=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,m=u.alternate,m!==null&&(m.lanes|=a),su(u.return,a,t),m=u.child,m=m!==null?m.sibling:null):m=u.child;if(m!==null)m.return=u;else for(m=u;m!==null;){if(m===t){m=null;break}if(u=m.sibling,u!==null){u.return=m.return,m=u;break}m=m.return}u=m}}function Bs(t,n,a,r){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var m=u.alternate;if(m===null)throw Error(s(387));if(m=m.memoizedProps,m!==null){var A=u.type;ci(u.pendingProps.value,m.value)||(t!==null?t.push(A):t=[A])}}else if(u===Dn.current){if(m=u.alternate,m===null)throw Error(s(387));m.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Jr):t=[Jr])}u=u.return}return t!==null&&Ff(n,t,a,r),n.flags|=262144,t!==null}function ru(t){for(t=t.firstContext;t!==null;){if(!ci(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Hs(t){zs=t,Ta=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ln(t){return Ag(zs,t)}function ou(t,n){return zs===null&&Hs(t),Ag(t,n)}function Ag(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ta===null){if(t===null)throw Error(s(308));Ta=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ta=Ta.next=n;return a}var YM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},ZM=o.unstable_scheduleCallback,KM=o.unstable_NormalPriority,mn={$$typeof:$,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function zf(){return{controller:new YM,data:new Map,refCount:0}}function Xo(t){t.refCount--,t.refCount===0&&ZM(KM,function(){t.controller.abort()})}function Rg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var ko=null;function QM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var qo=null,Bf=0,Gs=0,Rr=null;function JM(t,n){if(qo===null){var a=qo=[];Bf=0,Gs=ed(),Rr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Bf++,n.then(Cg,Cg),n}function Cg(){if(--Bf===0&&(ko=null,qo!==null)){Rr!==null&&(Rr.status="fulfilled");var t=qo;qo=null,Gs=0,Rr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function jM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var wg=Mt.S;Mt.S=function(t,n){if(M_=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&JM(t,n),ko!==null)for(var a=qr;a!==null;)Rg(a,ko),a=a.next;if(a=t.types,a!==null){for(var r=qr;r!==null;)Rg(r,a),r=r.next;if(Gs!==0){r=ko,r===null&&(r=ko=[]);for(var u=0;u<a.length;u++){var c=a[u];r.indexOf(c)===-1&&r.push(c)}}}wg!==null&&wg(t,n)};var Vs=Ne(null);function Hf(){var t=Vs.current;return t!==null?t:Ke.pooledCache}function lu(t,n){n===null?ee(Vs,Vs.current):ee(Vs,n.pool)}function Dg(){var t=Hf();return t===null?null:{parent:mn._currentValue,pool:t}}var Cr=Error(s(460)),Gf=Error(s(474)),uu=Error(s(542)),cu={then:function(){}};function Ng(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Ug(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ji,ji),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Og(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(ji,ji);else{if(t=Ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Og(t),t}throw ks=n,Cr}}function Xs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ks=a,Cr):a}}var ks=null;function Lg(){if(ks===null)throw Error(s(459));var t=ks;return ks=null,t}function Og(t){if(t===Cr||t===uu)throw Error(s(483))}var wr=null,Wo=0;function fu(t){var n=Wo;return Wo+=1,wr===null&&(wr=[]),Ug(wr,t,n)}function es(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function hu(t,n){throw n.$$typeof===w?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Pg(t){function n(K,V){if(t){var et=K.deletions;et===null?(K.deletions=[V],K.flags|=16):et.push(V)}}function a(K,V){if(!t)return null;for(;V!==null;)n(K,V),V=V.sibling;return null}function r(K){for(var V=new Map;K!==null;)K.key===null?V.set(K.index,K):V.set(K.key,K),K=K.sibling;return V}function u(K,V){return K=ya(K,V),K.index=0,K.sibling=null,K}function c(K,V,et){return K.index=et,t?(et=K.alternate,et!==null?(et=et.index,et<V?(K.flags|=2,V):et):(K.flags|=134217730,V)):(K.flags|=1048576,V)}function m(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function A(K,V,et,_t){return V===null||V.tag!==6?(V=Nf(et,K.mode,_t),V.return=K,V):(V=u(V,et),V.return=K,V)}function F(K,V,et,_t){var qt=et.type;return qt===k?(K=lt(K,V,et.props.children,_t,et.key),es(K,et),K):V!==null&&(V.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===ft&&Xs(qt)===V.type)?(V=u(V,et.props),es(V,et),V.return=K,V):(V=eu(et.type,et.key,et.props,null,K.mode,_t),es(V,et),V.return=K,V)}function Q(K,V,et,_t){return V===null||V.tag!==4||V.stateNode.containerInfo!==et.containerInfo||V.stateNode.implementation!==et.implementation?(V=Uf(et,K.mode,_t),V.return=K,V):(V=u(V,et.children||[]),V.return=K,V)}function lt(K,V,et,_t,qt){return V===null||V.tag!==7?(V=Is(et,K.mode,_t,qt),V.return=K,V):(V=u(V,et),V.return=K,V)}function vt(K,V,et){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Nf(""+V,K.mode,et),V.return=K,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case J:return et=eu(V.type,V.key,V.props,null,K.mode,et),es(et,V),et.return=K,et;case B:return V=Uf(V,K.mode,et),V.return=K,V;case ft:return V=Xs(V),vt(K,V,et)}if(Qt(V)||yt(V))return V=Is(V,K.mode,et,null),V.return=K,V;if(typeof V.then=="function")return vt(K,fu(V),et);if(V.$$typeof===$)return vt(K,ou(K,V),et);hu(K,V)}return null}function Y(K,V,et,_t){var qt=V!==null?V.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return qt!==null?null:A(K,V,""+et,_t);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case J:return et.key===qt?F(K,V,et,_t):null;case B:return et.key===qt?Q(K,V,et,_t):null;case ft:return et=Xs(et),Y(K,V,et,_t)}if(Qt(et)||yt(et))return qt!==null?null:lt(K,V,et,_t,null);if(typeof et.then=="function")return Y(K,V,fu(et),_t);if(et.$$typeof===$)return Y(K,V,ou(K,et),_t);hu(K,et)}return null}function ot(K,V,et,_t,qt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return K=K.get(et)||null,A(V,K,""+_t,qt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case J:return K=K.get(_t.key===null?et:_t.key)||null,F(V,K,_t,qt);case B:return K=K.get(_t.key===null?et:_t.key)||null,Q(V,K,_t,qt);case ft:return _t=Xs(_t),ot(K,V,et,_t,qt)}if(Qt(_t)||yt(_t))return K=K.get(et)||null,lt(V,K,_t,qt,null);if(typeof _t.then=="function")return ot(K,V,et,fu(_t),qt);if(_t.$$typeof===$)return ot(K,V,et,ou(V,_t),qt);hu(V,_t)}return null}function Ht(K,V,et,_t){for(var qt=null,be=null,jt=V,ie=V=0,vn=null;jt!==null&&ie<et.length;ie++){jt.index>ie?(vn=jt,jt=null):vn=jt.sibling;var De=Y(K,jt,et[ie],_t);if(De===null){jt===null&&(jt=vn);break}t&&jt&&De.alternate===null&&n(K,jt),V=c(De,V,ie),be===null?qt=De:be.sibling=De,be=De,jt=vn}if(ie===et.length)return a(K,jt),Se&&Ea(K,ie),qt;if(jt===null){for(;ie<et.length;ie++)jt=vt(K,et[ie],_t),jt!==null&&(V=c(jt,V,ie),be===null?qt=jt:be.sibling=jt,be=jt);return Se&&Ea(K,ie),qt}for(jt=r(jt);ie<et.length;ie++)vn=ot(jt,K,ie,et[ie],_t),vn!==null&&(t&&(De=vn.alternate,De!==null&&jt.delete(De.key===null?ie:De.key)),V=c(vn,V,ie),be===null?qt=vn:be.sibling=vn,be=vn);return t&&jt.forEach(function(xs){return n(K,xs)}),Se&&Ea(K,ie),qt}function Zt(K,V,et,_t){if(et==null)throw Error(s(151));for(var qt=null,be=null,jt=V,ie=V=0,vn=null,De=et.next();jt!==null&&!De.done;ie++,De=et.next()){jt.index>ie?(vn=jt,jt=null):vn=jt.sibling;var xs=Y(K,jt,De.value,_t);if(xs===null){jt===null&&(jt=vn);break}t&&jt&&xs.alternate===null&&n(K,jt),V=c(xs,V,ie),be===null?qt=xs:be.sibling=xs,be=xs,jt=vn}if(De.done)return a(K,jt),Se&&Ea(K,ie),qt;if(jt===null){for(;!De.done;ie++,De=et.next())De=vt(K,De.value,_t),De!==null&&(V=c(De,V,ie),be===null?qt=De:be.sibling=De,be=De);return Se&&Ea(K,ie),qt}for(jt=r(jt);!De.done;ie++,De=et.next())De=ot(jt,K,ie,De.value,_t),De!==null&&(t&&(vn=De.alternate,vn!==null&&jt.delete(vn.key===null?ie:vn.key)),V=c(De,V,ie),be===null?qt=De:be.sibling=De,be=De);return t&&jt.forEach(function(UE){return n(K,UE)}),Se&&Ea(K,ie),qt}function pe(K,V,et,_t){if(typeof et=="object"&&et!==null&&et.type===k&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case J:t:{for(var qt=et.key;V!==null;){if(V.key===qt){if(qt=et.type,qt===k){if(V.tag===7){a(K,V.sibling),_t=u(V,et.props.children),es(_t,et),_t.return=K,K=_t;break t}}else if(V.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===ft&&Xs(qt)===V.type){a(K,V.sibling),_t=u(V,et.props),es(_t,et),_t.return=K,K=_t;break t}a(K,V);break}else n(K,V);V=V.sibling}et.type===k?(_t=Is(et.props.children,K.mode,_t,et.key),es(_t,et),_t.return=K,K=_t):(_t=eu(et.type,et.key,et.props,null,K.mode,_t),es(_t,et),_t.return=K,K=_t)}return m(K);case B:t:{for(qt=et.key;V!==null;){if(V.key===qt)if(V.tag===4&&V.stateNode.containerInfo===et.containerInfo&&V.stateNode.implementation===et.implementation){a(K,V.sibling),_t=u(V,et.children||[]),_t.return=K,K=_t;break t}else{a(K,V);break}else n(K,V);V=V.sibling}_t=Uf(et,K.mode,_t),_t.return=K,K=_t}return m(K);case ft:return et=Xs(et),pe(K,V,et,_t)}if(Qt(et))return Ht(K,V,et,_t);if(yt(et)){if(qt=yt(et),typeof qt!="function")throw Error(s(150));return et=qt.call(et),Zt(K,V,et,_t)}if(typeof et.then=="function")return pe(K,V,fu(et),_t);if(et.$$typeof===$)return pe(K,V,ou(K,et),_t);hu(K,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,V!==null&&V.tag===6?(a(K,V.sibling),_t=u(V,et),_t.return=K,K=_t):(a(K,V),_t=Nf(et,K.mode,_t),_t.return=K,K=_t),m(K)):a(K,V)}return function(K,V,et,_t){try{Wo=0;var qt=pe(K,V,et,_t);return wr=null,qt}catch(jt){if(jt===Cr||jt===uu)throw jt;var be=jn(29,jt,null,K.mode);return be.lanes=_t,be.return=K,be}}}var qs=Pg(!0),Ig=Pg(!1),ns=!1;function Vf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Xf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function is(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function as(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=tu(t),Sg(t,null,a),n}return $l(t,r,n,a),tu(t)}function Yo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,wo(t,a)}}function kf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var m={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=m:c=c.next=m,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var qf=!1;function Zo(){if(qf){var t=Rr;if(t!==null)throw t}}function Ko(t,n,a,r){qf=!1;var u=t.updateQueue;ns=!1;var c=u.firstBaseUpdate,m=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var F=A,Q=F.next;F.next=null,m===null?c=Q:m.next=Q,m=F;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,A=lt.lastBaseUpdate,A!==m&&(A===null?lt.firstBaseUpdate=Q:A.next=Q,lt.lastBaseUpdate=F))}if(c!==null){var vt=u.baseState;m=0,lt=Q=F=null,A=c;do{var Y=A.lane&-536870913,ot=Y!==A.lane;if(ot?(Te&Y)===Y:(r&Y)===Y){Y!==0&&Y===Gs&&(qf=!0),lt!==null&&(lt=lt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Ht=t,Zt=A;Y=n;var pe=a;switch(Zt.tag){case 1:if(Ht=Zt.payload,typeof Ht=="function"){vt=Ht.call(pe,vt,Y);break t}vt=Ht;break t;case 3:Ht.flags=Ht.flags&-65537|128;case 0:if(Ht=Zt.payload,Y=typeof Ht=="function"?Ht.call(pe,vt,Y):Ht,Y==null)break t;vt=y({},vt,Y);break t;case 2:ns=!0}}Y=A.callback,Y!==null&&(t.flags|=64,ot&&(t.flags|=8192),ot=u.callbacks,ot===null?u.callbacks=[Y]:ot.push(Y))}else ot={lane:Y,tag:A.tag,payload:A.payload,callback:A.callback,next:null},lt===null?(Q=lt=ot,F=vt):lt=lt.next=ot,m|=Y;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;ot=A,A=ot.next,ot.next=null,u.lastBaseUpdate=ot,u.shared.pending=null}}while(!0);lt===null&&(F=vt),u.baseState=F,u.firstBaseUpdate=Q,u.lastBaseUpdate=lt,c===null&&(u.shared.lanes=0),fs|=m,t.lanes=m,t.memoizedState=vt}}function Fg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function zg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Fg(a[t],n)}var ss=Ne(null),du=Ne(0);function Bg(t,n){t=Da,ee(du,t),ee(ss,n),Da=t|n.baseLanes}function Wf(){ee(du,Da),ee(ss,ss.current)}function Yf(){Da=du.current,Ce(ss),Ce(du)}var On=Ne(null),Gn=null;function rs(t){var n=t.alternate;ee(Pn,Pn.current&1),ee(On,t),Gn===null&&(n===null||ss.current!==null||n.memoizedState!==null)&&(Gn=t)}function Zf(t){ee(Pn,Pn.current),ee(On,t),Gn===null&&(Gn=t)}function Hg(t){t.tag===22?(ee(Pn,Pn.current),ee(On,t),Gn===null&&(Gn=t)):os()}function os(){ee(Pn,Pn.current),ee(On,On.current)}function fi(t){Ce(On),Gn===t&&(Gn=null),Ce(Pn)}var Pn=Ne(0);function Qo(t,n){ee(On,On.current),ee(Pn,n)}function Kf(t){Ce(Pn),Ce(On),Gn===t&&(Gn=null)}function pu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||_d(a)||vd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Aa=0,de=null,Ze=null,gn=null,mu=!1,Dr=!1,Ws=!1,gu=0,Jo=0,Nr=null,$M=0;function cn(){throw Error(s(321))}function Qf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ci(t[a],n[a]))return!1;return!0}function Jf(t,n,a,r,u,c){return Aa=c,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Mt.H=t===null||t.memoizedState===null?E0:T0,Ws=!1,c=a(r,u),Ws=!1,Dr&&(c=Vg(n,a,r,u)),Gg(t),c}function Gg(t){Mt.H=Eu;var n=Ze!==null&&Ze.next!==null;if(Aa=0,gn=Ze=de=null,mu=!1,Jo=0,Nr=null,n)throw Error(s(300));t===null||_n||(t=t.dependencies,t!==null&&ru(t)&&(_n=!0))}function Vg(t,n,a,r){de=t;var u=0;do{if(Dr&&(Nr=null),Jo=0,Dr=!1,25<=u)throw Error(s(301));if(u+=1,gn=Ze=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Mt.H=oy,c=n(a,r)}while(Dr);return c}function ty(){var t=Mt.H,n=t.useState()[0];return n=typeof n.then=="function"?jo(n):n,t=t.useState()[0],(Ze!==null?Ze.memoizedState:null)!==t&&(de.flags|=1024),n}function jf(){var t=gu!==0;return gu=0,t}function $f(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function th(t){if(mu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}mu=!1}Aa=0,gn=Ze=de=null,Dr=!1,Jo=gu=0,Nr=null}function Wn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?de.memoizedState=gn=t:gn=gn.next=t,gn}function pn(){if(Ze===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=Ze.next;var n=gn===null?de.memoizedState:gn.next;if(n!==null)gn=n,Ze=t;else{if(t===null)throw de.alternate===null?Error(s(467)):Error(s(310));Ze=t,t={memoizedState:Ze.memoizedState,baseState:Ze.baseState,baseQueue:Ze.baseQueue,queue:Ze.queue,next:null},gn===null?de.memoizedState=gn=t:gn=gn.next=t}return gn}function _u(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(t){var n=Jo;return Jo+=1,Nr===null&&(Nr=[]),t=Ug(Nr,t,n),n=de,(gn===null?n.memoizedState:gn.next)===null&&(n=n.alternate,Mt.H=n===null||n.memoizedState===null?E0:T0),t}function vu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return jo(t);if(t.$$typeof===Z)return;if(t.$$typeof===$)return Ln(t)}throw Error(s(438,String(t)))}function eh(t){var n=null,a=de.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=de.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=_u(),de.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Jt;return n.index++,a}function Ra(t,n){return typeof n=="function"?n(t):n}function Su(t){var n=pn();return nh(n,Ze,t)}function nh(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,c=r.pending;if(c!==null){if(u!==null){var m=u.next;u.next=c.next,c.next=m}n.baseQueue=u=c,r.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var A=m=null,F=null,Q=n,lt=!1;do{var vt=Q.lane&-536870913;if(vt!==Q.lane?(Te&vt)===vt:(Aa&vt)===vt){var Y=Q.revertLane;if(Y===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),vt===Gs&&(lt=!0);else if((Aa&Y)===Y){Q=Q.next,Y===Gs&&(lt=!0);continue}else vt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},F===null?(A=F=vt,m=c):F=F.next=vt,de.lanes|=Y,fs|=Y;vt=Q.action,Ws&&a(c,vt),c=Q.hasEagerState?Q.eagerState:a(c,vt)}else Y={lane:vt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},F===null?(A=F=Y,m=c):F=F.next=Y,de.lanes|=vt,fs|=vt;Q=Q.next}while(Q!==null&&Q!==n);if(F===null?m=c:F.next=A,!ci(c,t.memoizedState)&&(_n=!0,lt&&(a=Rr,a!==null)))throw a;t.memoizedState=c,t.baseState=m,t.baseQueue=F,r.lastRenderedState=c}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function ih(t){var n=pn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var m=u=u.next;do c=t(c,m.action),m=m.next;while(m!==u);ci(c,n.memoizedState)||(_n=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function Xg(t,n,a){var r=de,u=pn(),c=Se;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var m=!ci((Ze||u).memoizedState,a);if(m&&(u.memoizedState=a,_n=!0),u=u.queue,rh(Wg.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||m||gn!==null&&(gn.memoizedState.tag&1)!==0,Ur(t?9:8,{destroy:void 0},qg.bind(null,r,u,a,n),null),t){if(r.flags|=2048,Ke===null)throw Error(s(349));c||(Aa&127)!==0||kg(r,n,a)}return a}function kg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=de.updateQueue,n===null?(n=_u(),de.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function qg(t,n,a,r){n.value=a,n.getSnapshot=r,Yg(n)&&Zg(t)}function Wg(t,n,a){return a(function(){Yg(n)&&Zg(t)})}function Yg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ci(t,a)}catch{return!0}}function Zg(t){var n=Ps(t,2);n!==null&&ni(n,t,2)}function ah(t){var n=Wn();if(typeof t=="function"){var a=t;if(t=a(),Ws){Tt(!0);try{a()}finally{Tt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:t},n}function Kg(t,n,a,r){return t.baseState=a,nh(t,Ze,typeof r=="function"?r:Ra)}function ey(t,n,a,r,u){if(yu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};Mt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,Qg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Qg(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var c=Mt.T,m={};m.types=c!==null?c.types:null,Mt.T=m;try{var A=a(u,r),F=Mt.S;F!==null&&F(m,A),Jg(t,n,A)}catch(Q){sh(t,n,Q)}finally{c!==null&&m.types!==null&&(c.types=m.types),Mt.T=c}}else try{c=a(u,r),Jg(t,n,c)}catch(Q){sh(t,n,Q)}}function Jg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){jg(t,n,r)},function(r){return sh(t,n,r)}):jg(t,n,a)}function jg(t,n,a){n.status="fulfilled",n.value=a,$g(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Qg(t,a)))}function sh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,$g(n),n=n.next;while(n!==r)}t.action=null}function $g(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function t0(t,n){return n}function e0(t,n){if(Se){var a=Ke.formState;if(a!==null){t:{var r=de;if(Se){if(Je){e:{for(var u=Je,c=Ri;u.nodeType!==8;){if(!c){u=null;break e}if(u=wi(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){Je=wi(u.nextSibling),r=u.data==="F!";break t}}$a(r)}r=!1}r&&(n=a[0])}}return a=Wn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t0,lastRenderedState:n},a.queue=r,a=x0.bind(null,de,r),r.dispatch=a,r=ah(!1),c=fh.bind(null,de,!1,r.queue),r=Wn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=ey.bind(null,de,u,c,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function n0(t){var n=pn();return i0(n,Ze,t)}function i0(t,n,a){if(n=nh(t,n,t0)[0],t=Su(Ra)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=jo(n)}catch(m){throw m===Cr?uu:m}else r=n;n=pn();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(de.flags|=2048,Ur(9,{destroy:void 0},ny.bind(null,u,a),null)),[r,c,t]}function ny(t,n){t.action=n}function a0(t){var n=pn(),a=Ze;if(a!==null)return i0(n,a,t);pn(),n=n.memoizedState,a=pn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Ur(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=de.updateQueue,n===null&&(n=_u(),de.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function s0(){return pn().memoizedState}function xu(t,n,a,r){var u=Wn();de.flags|=t,u.memoizedState=Ur(1|n,{destroy:void 0},a,r===void 0?null:r)}function Mu(t,n,a,r){var u=pn();r=r===void 0?null:r;var c=u.memoizedState.inst;Ze!==null&&r!==null&&Qf(r,Ze.memoizedState.deps)?u.memoizedState=Ur(n,c,a,r):(de.flags|=t,u.memoizedState=Ur(1|n,c,a,r))}function r0(t,n){xu(8390656,8,t,n)}function rh(t,n){Mu(2048,8,t,n)}function iy(t){de.flags|=4;var n=de.updateQueue;if(n===null)n=_u(),de.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function o0(t){var n=pn().memoizedState;return iy({ref:n,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function l0(t,n){return Mu(4,2,t,n)}function u0(t,n){return Mu(4,4,t,n)}function c0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function f0(t,n,a){a=a!=null?a.concat([t]):null,Mu(4,4,c0.bind(null,n,t),a)}function oh(){}function h0(t,n){var a=pn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Qf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function d0(t,n){var a=pn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Qf(n,r[1]))return r[0];if(r=t(),Ws){Tt(!0);try{t()}finally{Tt(!1)}}return a.memoizedState=[r,n],r}function lh(t,n,a){return a===void 0||(Aa&1073741824)!==0&&(Te&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=E_(),de.lanes|=t,fs|=t,a)}function p0(t,n,a,r){return ci(a,n)?a:ss.current!==null?(t=lh(t,a,r),ci(t,n)||(_n=!0),t):(Aa&106)===0||(Aa&1073741824)!==0&&(Te&261930)===0?(_n=!0,t.memoizedState=a):(t=E_(),de.lanes|=t,fs|=t,n)}function m0(t,n,a,r,u){var c=Lt.p;Lt.p=c!==0&&8>c?c:8;var m=Mt.T,A={};A.types=m!==null?m.types:null,Mt.T=A,fh(t,!1,n,a);try{var F=u(),Q=Mt.S;if(Q!==null&&Q(A,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var lt=jM(F,r);$o(t,n,lt,mi(t))}else $o(t,n,r,mi(t))}catch(vt){$o(t,n,{then:function(){},status:"rejected",reason:vt},mi())}finally{Lt.p=c,m!==null&&A.types!==null&&(m.types=A.types),Mt.T=m}}function ay(){}function uh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=g0(t).queue;m0(t,u,n,ge,a===null?ay:function(){return _0(t),a(r)})}function g0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ge,baseState:ge,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:ge},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function _0(t){var n=g0(t);n.next===null&&(n=t.alternate.memoizedState),$o(t,n.next.queue,{},mi())}function ch(){return Ln(Jr)}function v0(){return pn().memoizedState}function S0(){return pn().memoizedState}function sy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=mi();t=is(a);var r=as(n,t,a);r!==null&&(ni(r,n,a),Yo(r,n,a)),n={cache:zf()},t.payload=n;return}n=n.return}}function ry(t,n,a){var r=mi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},yu(t)?M0(n,a):(a=wf(t,n,a,r),a!==null&&(ni(a,t,r),y0(a,n,r)))}function x0(t,n,a){var r=mi();$o(t,n,a,r)}function $o(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(yu(t))M0(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var m=n.lastRenderedState,A=c(m,a);if(u.hasEagerState=!0,u.eagerState=A,ci(A,m))return $l(t,n,u,0),Ke===null&&jl(),!1}catch{}if(a=wf(t,n,u,r),a!==null)return ni(a,t,r),y0(a,n,r),!0}return!1}function fh(t,n,a,r){if(r={lane:2,revertLane:ed(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},yu(t)){if(n)throw Error(s(479))}else n=wf(t,a,r,2),n!==null&&ni(n,t,2)}function yu(t){var n=t.alternate;return t===de||n!==null&&n===de}function M0(t,n){Dr=mu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function y0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,wo(t,a)}}var Eu={readContext:Ln,use:vu,useCallback:cn,useContext:cn,useEffect:cn,useImperativeHandle:cn,useLayoutEffect:cn,useInsertionEffect:cn,useMemo:cn,useReducer:cn,useRef:cn,useState:cn,useDebugValue:cn,useDeferredValue:cn,useTransition:cn,useSyncExternalStore:cn,useId:cn,useHostTransitionStatus:cn,useFormState:cn,useActionState:cn,useOptimistic:cn,useMemoCache:cn,useCacheRefresh:cn,useEffectEvent:cn},E0={readContext:Ln,use:vu,useCallback:function(t,n){return Wn().memoizedState=[t,n===void 0?null:n],t},useContext:Ln,useEffect:r0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,xu(4194308,4,c0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return xu(4194308,4,t,n)},useInsertionEffect:function(t,n){xu(4,2,t,n)},useMemo:function(t,n){var a=Wn();n=n===void 0?null:n;var r=t();if(Ws){Tt(!0);try{t()}finally{Tt(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Wn();if(a!==void 0){var u=a(n);if(Ws){Tt(!0);try{a(n)}finally{Tt(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=ry.bind(null,de,t),[r.memoizedState,t]},useRef:function(t){var n=Wn();return t={current:t},n.memoizedState=t},useState:function(t){t=ah(t);var n=t.queue,a=x0.bind(null,de,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:oh,useDeferredValue:function(t,n){var a=Wn();return lh(a,t,n)},useTransition:function(){var t=ah(!1);return t=m0.bind(null,de,t.queue,!0,!1),Wn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=de,u=Wn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ke===null)throw Error(s(349));(Te&127)!==0||kg(r,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,r0(Wg.bind(null,r,c,t),[t]),r.flags|=2048,Ur(9,{destroy:void 0},qg.bind(null,r,c,a,n),null),a},useId:function(){var t=Wn(),n=Ke.identifierPrefix;if(Se){var a=ta,r=$i;a=(r&~(1<<32-kt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=gu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=$M++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:ch,useFormState:e0,useActionState:e0,useOptimistic:function(t){var n=Wn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=fh.bind(null,de,!0,a),a.dispatch=n,[t,n]},useMemoCache:eh,useCacheRefresh:function(){return Wn().memoizedState=sy.bind(null,de)},useEffectEvent:function(t){var n=Wn(),a={impl:t};return n.memoizedState=a,function(){if((Pe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},T0={readContext:Ln,use:vu,useCallback:h0,useContext:Ln,useEffect:rh,useImperativeHandle:f0,useInsertionEffect:l0,useLayoutEffect:u0,useMemo:d0,useReducer:Su,useRef:s0,useState:function(){return Su(Ra)},useDebugValue:oh,useDeferredValue:function(t,n){var a=pn();return p0(a,Ze.memoizedState,t,n)},useTransition:function(){var t=Su(Ra)[0],n=pn().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:Xg,useId:v0,useHostTransitionStatus:ch,useFormState:n0,useActionState:n0,useOptimistic:function(t,n){var a=pn();return Kg(a,Ze,t,n)},useMemoCache:eh,useCacheRefresh:S0,useEffectEvent:o0},oy={readContext:Ln,use:vu,useCallback:h0,useContext:Ln,useEffect:rh,useImperativeHandle:f0,useInsertionEffect:l0,useLayoutEffect:u0,useMemo:d0,useReducer:ih,useRef:s0,useState:function(){return ih(Ra)},useDebugValue:oh,useDeferredValue:function(t,n){var a=pn();return Ze===null?lh(a,t,n):p0(a,Ze.memoizedState,t,n)},useTransition:function(){var t=ih(Ra)[0],n=pn().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:Xg,useId:v0,useHostTransitionStatus:ch,useFormState:a0,useActionState:a0,useOptimistic:function(t,n){var a=pn();return Ze!==null?Kg(a,Ze,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:eh,useCacheRefresh:S0,useEffectEvent:o0};function hh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:y({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var dh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=mi(),u=is(r);u.payload=n,a!=null&&(u.callback=a),n=as(t,u,r),n!==null&&(ni(n,t,r),Yo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=mi(),u=is(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=as(t,u,r),n!==null&&(ni(n,t,r),Yo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=mi(),r=is(a);r.tag=2,n!=null&&(r.callback=n),n=as(t,r,a),n!==null&&(ni(n,t,a),Yo(n,t,a))}};function b0(t,n,a,r,u,c,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,m):n.prototype&&n.prototype.isPureReactComponent?!Bo(a,r)||!Bo(u,c):!0}function A0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&dh.enqueueReplaceState(n,n.state,null)}function Ys(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=y({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function R0(t){Jl(t)}function C0(t){console.error(t)}function w0(t){Jl(t)}function Tu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function D0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function ph(t,n,a){return a=is(a),a.tag=3,a.payload={element:null},a.callback=function(){Tu(t,n)},a}function N0(t){return t=is(t),t.tag=3,t}function U0(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=r.value;t.payload=function(){return u(c)},t.callback=function(){D0(n,a,r)}}var m=a.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){D0(n,a,r),typeof u!="function"&&(hs===null?hs=new Set([this]):hs.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function ly(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Bs(n,a,u,!0),a=On.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?qu():a.alternate===null&&fn===0&&(fn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===cu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),jh(t,r,u)),!1;case 22:return a.flags|=65536,r===cu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),jh(t,r,u)),!1}throw Error(s(435,a.tag))}return jh(t,r,u),qu(),!1}if(Se)return n=On.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Of&&(t=Error(s(422),{cause:r}),Vo(Ti(t,a)))):(r!==Of&&(n=Error(s(423),{cause:r}),Vo(Ti(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=Ti(r,a),u=ph(t.stateNode,r,u),kf(t,u),fn!==4&&(fn=2)),!1;var c=Error(s(520),{cause:r});if(c=Ti(c,a),ol===null?ol=[c]:ol.push(c),fn!==4&&(fn=2),n===null)return!0;r=Ti(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=ph(a.stateNode,r,t),kf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(hs===null||!hs.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=N0(u),U0(u,t,a,r),kf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var mh=Error(s(461)),_n=!1;function Mn(t,n,a,r){n.child=t===null?Ig(n,null,a,r):qs(n,t.child,a,r)}function L0(t,n,a,r,u){a=a.render;var c=n.ref;if("ref"in r){var m={};for(var A in r)A!=="ref"&&(m[A]=r[A])}else m=r;return Hs(n),r=Jf(t,n,a,m,c,u),A=jf(),t!==null&&!_n?($f(t,n,u),Ca(t,n,u)):(Se&&A&&iu(n),n.flags|=1,Mn(t,n,r,u),n.child)}function O0(t,n,a,r,u){if(t===null){var c=a.type;return typeof c=="function"&&!Df(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,P0(t,n,c,r,u)):(t=eu(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!Eh(t,u)){var m=c.memoizedProps;if(a=a.compare,a=a!==null?a:Bo,a(m,r)&&t.ref===n.ref)return Ca(t,n,u)}return n.flags|=1,t=ya(c,r),t.ref=n.ref,t.return=n,n.child=t}function P0(t,n,a,r,u){if(t!==null){var c=t.memoizedProps;if(Bo(c,r)&&t.ref===n.ref)if(_n=!1,n.pendingProps=r=c,Eh(t,u))(t.flags&131072)!==0&&(_n=!0);else return n.lanes=t.lanes,Ca(t,n,u)}return gh(t,n,a,r,u)}function I0(t,n,a,r){var u=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~c}else r=0,n.child=null;return F0(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&lu(n,c!==null?c.cachePool:null),c!==null?Bg(n,c):Wf(),Hg(n);else return r=n.lanes=536870912,F0(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(lu(n,c.cachePool),Bg(n,c),os(),n.memoizedState=null):(t!==null&&lu(n,null),Wf(),os());return Mn(t,n,u,a),n.child}function tl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function F0(t,n,a,r,u){var c=Hf();return c=c===null?null:{parent:mn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&lu(n,null),Wf(),Hg(n),t!==null&&Bs(t,n,r,!0),n.childLanes=u,null}function bu(t,n){return n=Au({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function z0(t,n,a){return qs(n,t.child,null,a),t=bu(n,n.pendingProps),t.flags|=2,fi(n),n.memoizedState=null,t}function uy(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=bu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},tl(null,t);if(Zf(n),(t=Je)?(t=cv(t,Ri),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ja!==null?{id:$i,overflow:ta}:null,retryLane:536870912,hydrationErrors:null},a=Mg(t),a.return=n,n.child=a,An=n,Je=null)):t=null,t===null)throw $a(n);return n.lanes=536870912,null}return bu(n,r)}var c=t.memoizedState;if(c!==null){var m=c.dehydrated;if(Zf(n),u)if(n.flags&256)n.flags&=-257,n=z0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(_n||Bs(t,n,a,!1),u=(a&t.childLanes)!==0,_n||u){if(ss.current===null){if(r=Ke,r!==null&&(m=Za(r,a),m!==0&&m!==c.retryLane))throw c.retryLane=m,Ps(t,m),ni(r,t,m),mh;qu()}n=z0(t,n,a)}else t=c.treeContext,Je=wi(m.nextSibling),An=n,Se=!0,ja=null,Ri=!1,t!==null&&Tg(n,t),n=bu(n,r),n.flags|=134221824;return n}return t=ya(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Lr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function gh(t,n,a,r,u){return Hs(n),a=Jf(t,n,a,r,void 0,u),r=jf(),t!==null&&!_n?($f(t,n,u),Ca(t,n,u)):(Se&&r&&iu(n),n.flags|=1,Mn(t,n,a,u),n.child)}function B0(t,n,a,r,u,c){return Hs(n),n.updateQueue=null,a=Vg(n,r,a,u),Gg(t),r=jf(),t!==null&&!_n?($f(t,n,c),Ca(t,n,c)):(Se&&r&&iu(n),n.flags|=1,Mn(t,n,a,c),n.child)}function H0(t,n,a,r,u){if(Hs(n),n.stateNode===null){var c=Er,m=a.contextType;typeof m=="object"&&m!==null&&(c=Ln(m)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=dh,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Vf(n),m=a.contextType,c.context=typeof m=="object"&&m!==null?Ln(m):Er,c.state=n.memoizedState,m=a.getDerivedStateFromProps,typeof m=="function"&&(hh(n,a,m,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&dh.enqueueReplaceState(c,c.state,null),Ko(n,r,c,u),Zo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var A=n.memoizedProps,F=Ys(a,A);c.props=F;var Q=c.context,lt=a.contextType;m=Er,typeof lt=="object"&&lt!==null&&(m=Ln(lt));var vt=a.getDerivedStateFromProps;lt=typeof vt=="function"||typeof c.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,lt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(A||Q!==m)&&A0(n,c,r,m),ns=!1;var Y=n.memoizedState;c.state=Y,Ko(n,r,c,u),Zo(),Q=n.memoizedState,A||Y!==Q||ns?(typeof vt=="function"&&(hh(n,a,vt,r),Q=n.memoizedState),(F=ns||b0(n,a,F,r,Y,Q,m))?(lt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),c.props=r,c.state=Q,c.context=m,r=F):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Xf(t,n),m=n.memoizedProps,lt=Ys(a,m),c.props=lt,vt=n.pendingProps,Y=c.context,Q=a.contextType,F=Er,typeof Q=="object"&&Q!==null&&(F=Ln(Q)),A=a.getDerivedStateFromProps,(Q=typeof A=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==vt||Y!==F)&&A0(n,c,r,F),ns=!1,Y=n.memoizedState,c.state=Y,Ko(n,r,c,u),Zo();var ot=n.memoizedState;m!==vt||Y!==ot||ns||t!==null&&t.dependencies!==null&&ru(t.dependencies)?(typeof A=="function"&&(hh(n,a,A,r),ot=n.memoizedState),(lt=ns||b0(n,a,lt,r,Y,ot,F)||t!==null&&t.dependencies!==null&&ru(t.dependencies))?(Q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,ot,F),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,ot,F)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ot),c.props=r,c.state=ot,c.context=F,r=lt):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,Lr(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=qs(n,t.child,null,u),n.child=qs(n,null,a,u)):Mn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=Ca(t,n,u),t}function G0(t,n,a,r){return Fs(),n.flags|=256,Mn(t,n,a,r),n.child}var _h={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function vh(t){return{baseLanes:t,cachePool:Dg()}}function Sh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=pi),t}function V0(t,n,a){var r=n.pendingProps,u=!1,c=(n.flags&128)!==0,m;if((m=c)||(m=t!==null&&t.memoizedState===null?!1:(Pn.current&2)!==0),m&&(u=!0,n.flags&=-129),m=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(u?rs(n):os(),(t=Je)?(t=cv(t,Ri),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ja!==null?{id:$i,overflow:ta}:null,retryLane:536870912,hydrationErrors:null},a=Mg(t),a.return=n,n.child=a,An=n,Je=null)):t=null,t===null)throw $a(n);return vd(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,u?(os(),u=n.mode,c=Au({mode:"hidden",children:c},u),r=Is(r,u,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=vh(a),r.childLanes=Sh(t,m,a),n.memoizedState=_h,tl(null,r)):(rs(n),xh(n,c))}var A=t.memoizedState;if(A!==null){var F=A.dehydrated;if(F!==null)return cy(t,n,c,m,r,F,A,a)}return u?(os(),u=r.fallback,c=n.mode,A=t.child,F=A.sibling,r=ya(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,F!==null?u=ya(F,u):(u=Is(u,c,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,tl(null,r),r=n.child,u=t.child.memoizedState,u===null?u=vh(a):(c=u.cachePool,c!==null?(A=mn._currentValue,c=c.parent!==A?{parent:A,pool:A}:c):c=Dg(),u={baseLanes:u.baseLanes|a,cachePool:c}),r.memoizedState=u,r.childLanes=Sh(t,m,a),n.memoizedState=_h,tl(t.child,r)):(rs(n),a=t.child,t=a.sibling,a=ya(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(m=n.deletions,m===null?(n.deletions=[t],n.flags|=16):m.push(t)),n.child=a,n.memoizedState=null,a)}function xh(t,n){return n=Au({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Au(t,n){return t=jn(22,t,null,n),t.lanes=0,t}function Ru(t,n,a){return qs(n,t.child,null,a),t=xh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function cy(t,n,a,r,u,c,m,A){if(a)return n.flags&256?(rs(n),n.flags&=-257,Ru(t,n,A)):n.memoizedState!==null?(os(),n.child=t.child,n.flags|=128,null):(os(),c=u.fallback,m=n.mode,u=Au({mode:"visible",children:u.children},m),c=Is(c,m,A,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,qs(n,t.child,null,A),u=n.child,u.memoizedState=vh(A),u.childLanes=Sh(t,r,A),n.memoizedState=_h,tl(null,u));if(rs(n),vd(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var F=r.dgst;return r=F,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Vo({value:u,source:null,stack:null})),Ru(t,n,A)}if(_n||Bs(t,n,A,!1),r=(A&t.childLanes)!==0,_n||r){if(ss.current!==null)return Ru(t,n,A);if(r=Ke,r!==null&&(u=Za(r,A),u!==0&&u!==m.retryLane))throw m.retryLane=u,Ps(t,u),ni(r,t,u),mh;return _d(c)||qu(),Ru(t,n,A)}return _d(c)?(n.flags|=192,n.child=t.child,null):(t=m.treeContext,Je=wi(c.nextSibling),An=n,Se=!0,ja=null,Ri=!1,t!==null&&Tg(n,t),n=xh(n,u.children),n.flags|=134221824,n)}function X0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),su(t.return,n,a)}function k0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&pu(a)===null&&(n=t),t=t.sibling}return n}function Cu(t,n,a,r,u,c){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:c}:(m.isBackwards=n,m.rendering=null,m.renderingStartTime=0,m.last=r,m.tail=a,m.tailMode=u,m.treeForkCount=c)}function Mh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function yh(t,n,a){var r=n.pendingProps,u=r.revealOrder,c=r.tail;r=r.children;var m=Pn.current;if(n.flags&128)return Qo(n,m),null;var A=(m&2)!==0;if(A?(m=m&1|2,n.flags|=128):m&=1,Qo(n,m),u==="backwards"&&t!==null?(Mh(t),Mn(t,n,r,a),Mh(t)):Mn(t,n,r,a),r=Se?Go:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&X0(t,a,n);else if(t.tag===19)X0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=k0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Mh(n)),Cu(n,!0,u,null,c,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&pu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Cu(n,!0,a,null,c,r);break;case"together":Cu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=k0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Cu(n,!1,u,a,c,r)}return n.child}function q0(t,n,a){var r=n.pendingProps;return ts(n,n.type,r.value),Mn(t,n,r.children,a),n.child}function Ca(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),fs|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Bs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ya(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ya(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Eh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ru(t)))}function fy(t,n,a){switch(n.tag){case 3:Nn(n,n.stateNode.containerInfo),ts(n,mn,t.memoizedState.cache),Fs();break;case 27:case 5:Hn(n);break;case 4:Nn(n,n.stateNode.containerInfo);break;case 10:ts(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Zf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return rs(n),n.flags|=128,null;r=Bs(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?V0(t,n,a):(rs(n),t=Ca(t,n,a),t!==null?t.sibling:null)}rs(n);break;case 19:if(n.flags&128)return yh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Bs(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return yh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Qo(n,Pn.current),r)break;return null;case 22:return n.lanes=0,I0(t,n,a,n.pendingProps);case 24:ts(n,mn,t.memoizedState.cache)}return Ca(t,n,a)}function W0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)_n=!0;else{if(!Eh(t,a)&&(n.flags&128)===0)return _n=!1,fy(t,n,a);_n=(t.flags&131072)!==0}else _n=!1,Se&&(n.flags&1048576)!==0&&Eg(n,Go,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Xs(n.elementType),n.type=t,typeof t=="function")Df(t)?(r=Ys(t,r),n.tag=1,n=H0(null,n,t,r,a)):(n.tag=0,n=gh(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===q){n.tag=11,n=L0(null,n,t,r,a);break t}else if(u===tt){n.tag=14,n=O0(null,n,t,r,a);break t}else if(u===$){n.tag=10,n.type=t,n=q0(null,n,a);break t}}throw n=Bt(t)||t,Error(s(306,n,""))}}return n;case 0:return gh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Ys(r,n.pendingProps),H0(t,n,r,u,a);case 3:t:{if(Nn(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;u=c.element,Xf(t,n),Ko(n,r,null,a);var m=n.memoizedState;if(r=m.cache,ts(n,mn,r),r!==c.cache&&Ff(n,[mn],a,!0),Zo(),r=m.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:m.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=G0(t,n,r,a);break t}else if(r!==u){u=Ti(Error(s(424)),n),Vo(u),n=G0(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Je=wi(t.firstChild),An=n,Se=!0,ja=null,Ri=!0,a=Ig(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Fs(),r===u){n=Ca(t,n,a);break t}Mn(t,n,r,a)}n=n.child}return n;case 26:return Lr(t,n),t===null?(a=_v(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=Q_(n.type,n.pendingProps,dn.current,n)):n.memoizedState=_v(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Hn(n),t===null&&Se&&(r=n.stateNode=dv(n.type,n.pendingProps,dn.current),An=n,Ri=!0,u=Je,ms(n.type)?(Sd=u,Je=wi(r.firstChild)):Je=u),Mn(t,n,n.pendingProps.children,a),Lr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((u=r=Je)&&(r=sE(r,n.type,n.pendingProps,Ri),r!==null?(n.stateNode=r,An=n,Je=wi(r.firstChild),Ri=!1,u=!0):u=!1),u||$a(n)),Hn(n),u=n.type,c=n.pendingProps,m=t!==null?t.memoizedProps:null,r=c.children,cd(u,c)?r=null:m!==null&&cd(u,m)&&(n.flags|=32),n.memoizedState!==null&&(u=Jf(t,n,ty,null,null,a),Jr._currentValue=u),Lr(t,n),Mn(t,n,r,a),n.child;case 6:return t===null&&Se&&((t=a=Je)&&(a=rE(a,n.pendingProps,Ri),a!==null?(n.stateNode=a,An=n,Je=null,t=!0):t=!1),t||$a(n)),null;case 13:return V0(t,n,a);case 4:return Nn(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=qs(n,null,r,a):Mn(t,n,r,a),n.child;case 11:return L0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Lr(t,n),Mn(t,n,r,a),n.child;case 8:return Mn(t,n,n.pendingProps.children,a),n.child;case 12:return Mn(t,n,n.pendingProps.children,a),n.child;case 10:return q0(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Hs(n),u=Ln(u),r=r(u),n.flags|=1,Mn(t,n,r,a),n.child;case 14:return O0(t,n,n.type,n.pendingProps,a);case 15:return P0(t,n,n.type,n.pendingProps,a);case 19:return yh(t,n,a);case 31:return uy(t,n,a);case 22:return I0(t,n,a,n.pendingProps);case 24:return Hs(n),r=Ln(mn),t===null?(u=Hf(),u===null&&(u=Ke,c=zf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:r,cache:u},Vf(n),ts(n,mn,u)):((t.lanes&a)!==0&&(Xf(t,n),Ko(n,null,null,a),Zo()),u=t.memoizedState,c=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ts(n,mn,r)):(r=c.cache,ts(n,mn,r),r!==u.cache&&Ff(n,[mn],a,!0))),Mn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&iu(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Lr(t,n),Mn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function wa(t){t.flags|=4}function Th(t,n,a,r,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Mv(n,r):Mv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(R_())t.flags|=8192;else throw ks=cu,Gf}else t.flags&=-16777217}function Y0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!yv(n))if(R_())t.flags|=8192;else throw ks=cu,Gf}function wu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?fr():536870912,t.lanes|=n,zr|=n)}function el(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function hy(t,n,a){var r=n.pendingProps;switch(Lf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(n),null;case 1:return je(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ba(mn),W(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ar(n)?wa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Pf())),je(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(wa(n),c!==null?(je(n),Y0(n,c)):(je(n),Th(n,u,null,r,a))):c?c!==t.memoizedState?(wa(n),je(n),Y0(n,c)):(je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&wa(n),je(n),Th(n,u,t,r,a)),null;case 27:if(He(n),a=dn.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&wa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return je(n),n.subtreeFlags&=-33554433,null}t=nn.current,Ar(n)?bg(n):(t=dv(u,r,a),n.stateNode=t,wa(n))}return je(n),n.subtreeFlags&=-33554433,null;case 5:if(He(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&wa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return je(n),n.subtreeFlags&=-33554433,null}if(c=nn.current,Ar(n))bg(n);else{var m=hl(dn.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?m.createElement("select",{is:r.is}):m.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?m.createElement(u,{is:r.is}):m.createElement(u)}}c[xn]=n,c[Un]=r;t:for(m=n.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===n)break t;for(;m.sibling===null;){if(m.return===null||m.return===n)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}n.stateNode=c;t:switch(Fn(c,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&wa(n)}}return je(n),n.subtreeFlags&=-33554433,Th(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&wa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=dn.current,Ar(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=An,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[xn]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||W_(t.nodeValue,a)),t||$a(n,!0)}else t=hl(t).createTextNode(r),t[xn]=n,n.stateNode=t}return je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Ar(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[xn]=n}else Fs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),t=!1}else a=Pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(fi(n),n):(fi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return je(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Ar(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[xn]=n}else Fs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),u=!1}else u=Pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(fi(n),n):(fi(n),null)}return fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),wu(n,n.updateQueue),je(n),null);case 4:return W(),t===null&&sd(n.stateNode.containerInfo),n.flags|=67108864,je(n),null;case 10:return ba(n.type),je(n),null;case 19:if(Kf(n),r=n.memoizedState,r===null)return je(n),null;if(u=(n.flags&128)!==0,c=r.rendering,c===null)if(u)el(r,!1);else{if(fn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=pu(t),c!==null){for(n.flags|=128,el(r,!1),t=c.updateQueue,n.updateQueue=t,wu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)xg(a,t),a=a.sibling;return Qo(n,Pn.current&1|2),Se&&Ea(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&ht()>Gu&&(n.flags|=128,u=!0,el(r,!1),n.lanes=4194304)}else{if(!u)if(t=pu(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,wu(n,t),el(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Se)return je(n),null}else 2*ht()-r.renderingStartTime>Gu&&a!==536870912&&(n.flags|=128,u=!0,el(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=ht(),t.sibling=null,c=Pn.current,c=u?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?Qo(n,c):(a=c,ee(On,n),ee(Pn,a),Gn===null&&(Gn=n)),Se&&Ea(n,r.treeForkCount),t}return je(n),null;case 22:case 23:return fi(n),Yf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(je(n),n.subtreeFlags&6&&(n.flags|=8192)):je(n),a=n.updateQueue,a!==null&&wu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Ce(Vs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ba(mn),je(n),null;case 25:return null;case 30:return n.flags|=33554432,je(n),null}throw Error(s(156,n.tag))}function dy(t,n){switch(Lf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ba(mn),W(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return He(n),null;case 31:if(n.memoizedState!==null){if(fi(n),n.alternate===null)throw Error(s(340));Fs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(fi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Fs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Kf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return W(),null;case 10:return ba(n.type),null;case 22:case 23:return fi(n),Yf(),t!==null&&Ce(Vs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ba(mn),null;case 25:return null;default:return null}}function Z0(t,n){switch(Lf(n),n.tag){case 3:ba(mn),W();break;case 26:case 27:case 5:He(n);break;case 4:W();break;case 31:n.memoizedState!==null&&fi(n);break;case 13:fi(n);break;case 19:Kf(n);break;case 10:ba(n.type);break;case 22:case 23:fi(n),Yf(),t!==null&&Ce(Vs);break;case 24:ba(mn)}}function nl(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var c=a.create,m=a.inst;r=c(),m.destroy=r}a=a.next}while(a!==u)}}catch(A){Xe(n,n.return,A)}}function ls(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var c=u.next;r=c;do{if((r.tag&t)===t){var m=r.inst,A=m.destroy;if(A!==void 0){m.destroy=void 0,u=n;var F=a,Q=A;try{Q()}catch(lt){Xe(u,F,lt)}}}r=r.next}while(r!==c)}}catch(lt){Xe(n,n.return,lt)}}function K0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{zg(n,a)}catch(r){Xe(t,t.return,r)}}}function Q0(t,n,a){a.props=Ys(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Xe(t,n,r)}}function ea(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,c=xa(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=iv(c)),r=u.ref;break;case 7:if(t.stateNode===null){var m=new gi(t);_(t.child,!1,iE,m,void 0,void 0),t.stateNode=m}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(A){Xe(t,n,A)}}function In(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Xe(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Xe(t,n,u)}else a.current=null}function Du(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)uv(t.stateNode,n[a])}function J0(t){for(var n=t.return;n!==null&&(Ah(n)&&uv(t.stateNode,n.stateNode),!bh(n));)n=n.return}function il(t){for(var n=t.return;n!==null&&(Ah(n)&&aE(t.stateNode,n.stateNode),!bh(n));)n=n.return}function bh(t){return t.tag===5||t.tag===3||t.tag===27}function Ah(t){return t&&t.tag===7&&t.stateNode!==null}function Rh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Xe(t,t.return,u)}}function Ch(t,n,a){try{var r=t.stateNode;By(r,t.type,a,n),r[Un]=n}catch(u){Xe(t,t.return,u)}}function j0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ms(t.type)||t.tag===4}function wh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||j0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ms(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Dh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ji)),Du(t,r),se=!0;else if(u!==4&&(u===27&&(Du(t,r),r=null,ms(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Dh(t,n,a,r),t=t.sibling;t!==null;)Dh(t,n,a,r),t=t.sibling}function Nu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Du(t,r),se=!0;else if(u!==4&&(u===27&&(Du(t,r),r=null,ms(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Nu(t,n,a,r),t=t.sibling;t!==null;)Nu(t,n,a,r),t=t.sibling}function $0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Fn(n,r,a),n[xn]=t,n[Un]=a}catch(c){Xe(t,t.return,c)}}var Uu=!1,hi=null;function t_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Uu=!0)}var na=null;function e_(){var t=na;return na=null,t}var $n=0;function Or(t,n,a,r,u){return $n=0,n_(t.child,n,a,r,u)}function n_(t,n,a,r,u){for(var c=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(r!==null){var A=dd(m);r.push(A),A.view&&(c=!0)}else c||dd(m).view&&(c=!0);Uu=!0,ev(m,$n===0?n:n+"_"+$n,a),$n++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||n_(t.child,n,a,r,u)&&(c=!0));t=t.sibling}return c}function ia(t,n){for(;t!==null;)t.tag===5?nv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ia(t.child,n)),t=t.sibling}function Lu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Lu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Ma(n.default,n.share),n!=="none"&&(Or(t,a,n,null,!1)||ia(t.child,!1))}t=t.sibling}}function Nh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=xa(r,a),c=Ma(r.default,a.paired?r.share:r.enter);c!=="none"?Or(t,u,c,null,!1)?(Lu(t),a.paired||n||Vr(t,r.onEnter)):ia(t.child,!1):Lu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Nh(t,n),t=t.sibling;else Lu(t)}function Uh(t){if(hi!==null&&hi.size!==0){var n=hi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var c=Ma(a.default,a.share);if(c!=="none"&&(Or(t,r,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Vr(t,a.onShare)):ia(t.child,!1)),n.delete(r),n.size===0)break}}}Uh(t)}t=t.sibling}}}function Lh(t){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode),r=hi!==null?hi.get(a):void 0,u=Ma(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Or(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,hi.delete(a),Vr(t,n.onShare)):Vr(t,n.onExit):ia(t.child,!1)),hi!==null&&Uh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Lh(t),t=t.sibling;else hi!==null&&Uh(t)}function i_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode);n=Ma(n.default,n.update),t.flags&=-5,n!=="none"&&Or(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&i_(t);t=t.sibling}}function Oh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ia(t.child,!1))}Oh(t)}t=t.sibling}}function Ou(t){if(t.tag===30)t.stateNode.paired=null,ia(t.child,!1),Oh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ou(t),t=t.sibling;else Oh(t)}function a_(t){for(t=t.child;t!==null;)t.tag===30?ia(t.child,!1):(t.subtreeFlags&33554432)!==0&&a_(t),t=t.sibling}function Ph(t,n,a,r,u,c,m){for(var A=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(c!==null&&$n<c.length){var Q=c[$n],lt=dd(F);(Q.view||lt.view)&&(A=!0);var vt;if(vt=(t.flags&4)===0)if(lt.clip)vt=!0;else{vt=Q.rect;var Y=lt.rect;vt=vt.y!==Y.y||vt.x!==Y.x||vt.height!==Y.height||vt.width!==Y.width}vt&&(t.flags|=4),lt.abs?lt=!Q.abs:(Q=Q.rect,lt=lt.rect,lt=Q.height!==lt.height||Q.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&ev(F,$n===0?a:a+"_"+$n,u),A&&(t.flags&4)!==0||(na===null&&(na=[]),na.push(F,$n===0?r:r+"_"+$n,n.memoizedProps)),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&m?t.flags|=n.flags&32:Ph(t,n.child,a,r,u,c,m)&&(A=!0));n=n.sibling}return A}function s_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=xa(a,r),c=Ma(a.default,a.update),m;m=t.memoizedState,t.memoizedState=null,r=t;var A=t.child;$n=0,u=Ph(r,A,u,u,c,m,!1),(t.flags&4)!==0&&u&&Vr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&s_(t);t=t.sibling}}var Rn=!1,Be=!1,aa=!1,Ih=!1,r_=typeof WeakSet=="function"?WeakSet:Set,Cn=null,sa=!1,al=!1,Pu=!1,Fh=!1;function py(t,n,a){if(t=t.containerInfo,ld=jr,t=cg(t),Ef(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var c=u.anchorOffset,m=u.focusNode;u=u.focusOffset;try{r.nodeType,m.nodeType}catch{r=null;break t}var A=0,F=-1,Q=-1,lt=0,vt=0,Y=t,ot=null;e:for(;;){for(var Ht;Y!==r||c!==0&&Y.nodeType!==3||(F=A+c),Y!==m||u!==0&&Y.nodeType!==3||(Q=A+u),Y.nodeType===3&&(A+=Y.nodeValue.length),(Ht=Y.firstChild)!==null;)ot=Y,Y=Ht;for(;;){if(Y===t)break e;if(ot===r&&++lt===c&&(F=A),ot===m&&++vt===u&&(Q=A),(Ht=Y.nextSibling)!==null)break;Y=ot,ot=Y.parentNode}Y=Ht}r=F===-1||Q===-1?null:{start:F,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(ud={focusedElem:t,selectionRange:r},jr=!1,a=(a&335544064)===a,Cn=n,n=a?9270:1024;Cn!==null;){if(t=Cn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&Lh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&t_(t),Iu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Lh(r),Iu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&t_(t),Iu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Cn=r):(a&&i_(t),Iu(a))}}hi=null}function Iu(t){for(;Cn!==null;){var n=Cn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var m=Ys(n.type,u);a=c.getSnapshotBeforeUpdate(m,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(A){Xe(n,n.return,A)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)gd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":gd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=xa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=Ma(u.default,u.update),u!=="none"&&Or(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Cn=r;break}Cn=n.return}}function o_(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ra(t,a),r&4&&nl(5,a);break;case 1:if(ra(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(m){Xe(a,a.return,m)}else{var u=Ys(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(m){Xe(a,a.return,m)}}r&64&&K0(a),r&512&&ea(a,a.return);break;case 3:if(ra(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{zg(t,n)}catch(m){Xe(a,a.return,m)}}break;case 27:n===null&&r&4&&$0(a);case 26:case 5:ra(t,a),n===null&&r&4&&Rh(a),r&512&&ea(a,a.return);break;case 12:ra(t,a);break;case 31:ra(t,a),r&4&&f_(t,a);break;case 13:ra(t,a),r&4&&h_(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Ay.bind(null,a),oE(t,a))));break;case 22:if(r=a.memoizedState!==null||Rn,!r){var c=n!==null&&n.memoizedState!==null||Be;n=Rn,u=Be,Rn=r,(Be=c)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Hi(t,a,r)):ra(t,a),Rn=n,Be=u}break;case 30:ra(t,a),r&512&&ea(a,a.return);break;case 7:r&512&&ea(a,a.return);default:ra(t,a)}}function zh(t,n){for(t=t.child;t!==null;)l_(t,n),t=t.sibling}function l_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,m=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(F){Xe(t,t.return,F)}Bh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,se=!0}catch(F){Xe(t,t.return,F)}break;case 18:try{var A=t.stateNode;n?tv(A,!0):tv(t.stateNode,!1)}catch(F){Xe(t,t.return,F)}break;case 22:case 23:t.memoizedState===null&&zh(t,n);break;default:zh(t,n)}}function Bh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:l_(a,r);break t;case 22:a.memoizedState===null&&Bh(a,r);break t;default:Bh(a,r)}}t=t.sibling}}function u_(t){var n=t.alternate;n!==null&&(t.alternate=null,u_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ct(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,ti=!1;function zi(t,n,a){for(a=a.child;a!==null;)c_(t,n,a),a=a.sibling}function c_(t,n,a){if(te&&typeof te.onCommitFiberUnmount=="function")try{te.onCommitFiberUnmount(Kt,a)}catch{}switch(a.tag){case 26:Be||In(a,n),zi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Be&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Be||In(a,n),il(a);var r=en,u=ti;ms(a.type)&&(en=a.stateNode,ti=!1),zi(t,n,a),pv(a.stateNode,a.type,a.memoizedProps),en=r,ti=u;break;case 5:Be||In(a,n),il(a);case 6:if(a.tag===6&&il(a),r=en,u=ti,en=null,zi(t,n,a),en=r,ti=u,en!==null)if(ti)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),se=!0}catch(c){Xe(a,n,c)}else try{en.removeChild(a.stateNode),se=!0}catch(c){Xe(a,n,c)}break;case 18:en!==null&&(ti?(t=en,$_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),$r(t)):$_(en,a.stateNode));break;case 4:r=en,u=ti,en=a.stateNode.containerInfo,ti=!0,zi(t,n,a),en=r,ti=u;break;case 0:case 11:case 14:case 15:ls(2,a,n),Be||ls(4,a,n),zi(t,n,a);break;case 1:Be||(In(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Q0(a,n,r)),zi(t,n,a);break;case 21:zi(t,n,a);break;case 22:Be=(r=Be)||a.memoizedState!==null,zi(t,n,a),Be=r;break;case 30:In(a,n),zi(t,n,a);break;case 7:Be||In(a,n),zi(t,n,a);break;default:zi(t,n,a)}}function f_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{$r(t)}catch(a){Xe(n,n.return,a)}}}function h_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{$r(t)}catch(a){Xe(n,n.return,a)}}function my(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new r_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new r_),n;default:throw Error(s(435,t.tag))}}function Fu(t,n){var a=my(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=Ry.bind(null,t,r);r.then(u,u)}})}function Yn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var c=r[u],m=t,A=n,F=A;t:for(;F!==null;){switch(F.tag){case 27:if(ms(F.type)){en=F.stateNode,ti=!1;break t}break;case 5:en=F.stateNode,ti=!1;break t;case 3:case 4:en=F.stateNode.containerInfo,ti=!0;break t}F=F.return}if(en===null)throw Error(s(160));c_(m,A,c),en=null,ti=!1,m=c.alternate,m!==null&&(m.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)d_(n,t,a),n=n.sibling}var Bi=null;function d_(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var m=r[c];m.ref.impl=m.nextImpl}Yn(n,t,a),Zn(t),u&4&&(ls(3,t,t.return),nl(3,t),ls(5,t,t.return));break;case 1:Yn(n,t,a),Zn(t),u&512&&(Be||r===null||In(r,r.return)),u&64&&Rn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Bi,Yn(n,t,a),Zn(t),u&512&&(Be||r===null||In(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Rn)t.stateNode=Q_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Rt]||r[xn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Fn(r,n,a),r[xn]=t,Pt(r),n=r;break t;case"link":if(c=xv("link","href",u).get(n+(a.href||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(m,1);break e}}r=u.createElement(n),Fn(r,n,a),u.head.appendChild(r);break;case"meta":if(c=xv("meta","content",u).get(n+(a.content||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(m,1);break e}}r=u.createElement(n),Fn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[xn]=t,Pt(r),n=r}t.stateNode=n}else Rn||Ed(c,t.type,t.stateNode);else t.stateNode=Sv(c,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Be||n.parentNode.removeChild(n)):u.count--,a===null?Rn||Ed(c,t.type,t.stateNode):Sv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Ch(t,t.memoizedProps,r.memoizedProps);break;case 27:Yn(n,t,a),Zn(t),u&512&&(Be||r===null||In(r,r.return)),r!==null&&u&4&&Ch(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=aa,aa=!1,Yn(n,t,a),aa=c,Zn(t),u&512&&(Be||r===null||In(r,r.return)),t.flags&32){n=t.stateNode;try{gr(n,""),se=!0}catch(lt){Xe(t,t.return,lt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Ch(t,n,r!==null?r.memoizedProps:n)),u&1024&&(Ih=!0);break;case 6:if(Yn(n,t,a),Zn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,se=!0}catch(lt){Xe(t,t.return,lt)}}break;case 3:if(se=!1,ju=null,c=Bi,Bi=dl(n.containerInfo),Yn(n,t,a),Bi=c,Zn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{$r(n.containerInfo)}catch(lt){Xe(t,t.return,lt)}Ih&&(Ih=!1,p_(t)),se=!1;break;case 4:u=aa,aa=Rn,r=Us(),c=Bi,Bi=dl(t.stateNode.containerInfo),Yn(n,t,a),Zn(t),Bi=c,se&&al&&(Pu=!0),se=r,aa=u;break;case 12:Yn(n,t,a),Zn(t);break;case 31:Yn(n,t,a),Zn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Fu(t,n)));break;case 13:Yn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Hu=ht()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Fu(t,n)));break;case 22:c=t.memoizedState!==null,m=r!==null&&r.memoizedState!==null;var A=Rn,F=Be,Q=aa;Rn=A||c,aa=Q||c,Be=F||m,Yn(n,t,a),Be=F,aa=Q,Rn=A,Zn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||m||Rn||Be||(n=m||Be,a=Rn,r=Be,Rn=c||Rn,Be=n,us(t,2),Rn=a,Be=r),!c&&aa||zh(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Fu(t,a))));break;case 19:Yn(n,t,a),Zn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Fu(t,n)));break;case 30:u&512&&(Be||r===null||In(r,r.return)),u=Us(),c=al,m=(a&335544064)===a,A=t.memoizedProps,al=m&&Ma(A.default,A.update)!=="none",Yn(n,t,a),Zn(t),m&&r!==null&&se&&(t.flags|=4),al=c,se=u;break;case 21:break;case 7:u&512&&(Be||r===null||In(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Yn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(j0(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(Ah(u)){var c=u.stateNode;r===null?r=[c]:r.push(c)}if(bh(u))break;u=u.return}var m=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,F=wh(t);Nu(t,F,A,m);break;case 5:var Q=a.stateNode;a.flags&32&&(gr(Q,""),a.flags&=-33);var lt=wh(t);Nu(t,lt,Q,m);break;case 3:case 4:var vt=a.stateNode.containerInfo,Y=wh(t);Dh(t,Y,vt,m);break;default:throw Error(s(161))}}catch(ot){Xe(t,t.return,ot)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function p_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;p_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,jr=!0,n.reset(),jr=!1),t=t.sibling}}function Pr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)m_(n,t),n=n.sibling;else s_(n)}function m_(t,n){var a=t.alternate;if(a===null)Nh(t,!1);else switch(t.tag){case 3:if(Fh=sa=!1,e_(),Pr(n,t),!sa&&!Pu){if(t=na,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];nv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Fh=!0}na=null;break;case 5:Pr(n,t);break;case 4:r=sa,sa=!1,Pr(n,t),sa&&(Pu=!0),sa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Nh(t,!1):Pr(n,t));break;case 30:r=sa,u=e_(),sa=!1,Pr(n,t),sa&&(t.flags|=4);var c=t.memoizedProps,m=t.stateNode;n=xa(c,m),m=xa(a.memoizedProps,m);var A=Ma(c.default,c.update);A==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,$n=0,n=Ph(t,a,n,m,A,c,!0),$n!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Vr(t,t.memoizedProps.onUpdate),na=u):u!==null&&(u.push.apply(u,na),na=u),sa=(t.flags&32)!==0?!0:r;break;default:Pr(n,t)}}function ra(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)o_(t,n.alternate,n),n=n.sibling}function us(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ls(4,a,a.return),us(a,r);break;case 1:In(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Q0(a,a.return,u),us(a,r);break;case 27:(r&2)!==0&&pv(a.stateNode,a.type,a.memoizedProps);case 5:In(a,a.return),a.tag!==5&&a.tag!==27||il(a),us(a,r);break;case 6:il(a);break;case 26:In(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Be||u.parentNode.removeChild(u),us(a,r);break;case 22:a.memoizedState===null&&us(a,r);break;case 30:In(a,a.return),us(a,r);break;case 7:In(a,a.return);default:us(a,r)}t=t.sibling}}function Hi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,c=n,m=c.flags,A=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Hi(u,c,a),nl(4,c);break;case 1:if(Hi(u,c,a),r=c,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(lt){Xe(r,r.return,lt)}if(r=c,u=r.updateQueue,u!==null){var F=r.stateNode;try{var Q=u.shared.hiddenCallbacks;if(Q!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Q.length;u++)Fg(Q[u],F)}catch(lt){Xe(r,r.return,lt)}}A&&m&64&&K0(c),ea(c,c.return);break;case 27:(a&2)!==0&&$0(c);case 5:c.tag!==5&&c.tag!==27||J0(c),Hi(u,c,a),A&&r===null&&m&4&&Rh(c),ea(c,c.return);break;case 6:J0(c);break;case 26:F=c.stateNode,c.memoizedState!==null||F===null||Rn||Ed(dl(F.ownerDocument),c.type,F),Hi(u,c,a),A&&r===null&&m&4&&Rh(c),ea(c,c.return);break;case 12:Hi(u,c,a);break;case 31:Hi(u,c,a),A&&m&4&&f_(u,c);break;case 13:Hi(u,c,a),A&&m&4&&h_(u,c);break;case 22:c.memoizedState===null&&Hi(u,c,a),ea(c,c.return);break;case 30:Hi(u,c,a),ea(c,c.return);break;case 7:ea(c,c.return);default:Hi(u,c,a)}n=n.sibling}}function Hh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Xo(a))}function Gh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Xo(t))}function Ci(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)g_(t,n,a,r),n=n.sibling;else u&&a_(n)}function g_(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ou(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ci(t,n,a,r),c&2048&&nl(9,n);break;case 1:Ci(t,n,a,r);break;case 3:Ci(t,n,a,r),u&&Fh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Xo(c)));break;case 12:if(c&2048){Ci(t,n,a,r),c=n.stateNode;try{var m=n.memoizedProps,A=m.id,F=m.onPostCommit;typeof F=="function"&&F(A,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Q){Xe(n,n.return,Q)}}else Ci(t,n,a,r);break;case 31:Ci(t,n,a,r);break;case 13:Ci(t,n,a,r);break;case 23:break;case 22:m=n.stateNode,A=n.alternate,n.memoizedState!==null?(u&&A!==null&&A.memoizedState===null&&Ou(A),m._visibility&2?Ci(t,n,a,r):sl(t,n)):(u&&A!==null&&A.memoizedState!==null&&Ou(n),m._visibility&2?Ci(t,n,a,r):(m._visibility|=2,Ir(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Hh(A,n);break;case 24:Ci(t,n,a,r),c&2048&&Gh(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(ia(c.child,!0),ia(n.child,!0))),Ci(t,n,a,r);break;default:Ci(t,n,a,r)}}function Ir(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,m=n,A=a,F=r,Q=m.flags;switch(m.tag){case 0:case 11:case 15:Ir(c,m,A,F,u),nl(8,m);break;case 23:break;case 22:var lt=m.stateNode;m.memoizedState!==null?lt._visibility&2?Ir(c,m,A,F,u):sl(c,m):(lt._visibility|=2,Ir(c,m,A,F,u)),u&&Q&2048&&Hh(m.alternate,m);break;case 24:Ir(c,m,A,F,u),u&&Q&2048&&Gh(m.alternate,m);break;default:Ir(c,m,A,F,u)}n=n.sibling}}function sl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:sl(a,r),u&2048&&Hh(r.alternate,r);break;case 24:sl(a,r),u&2048&&Gh(r.alternate,r);break;default:sl(a,r)}n=n.sibling}}var Zs=8192;function Ks(t,n,a){if(t.subtreeFlags&Zs)for(t=t.child;t!==null;)__(t,n,a),t=t.sibling}function __(t,n,a){switch(t.tag){case 26:Ks(t,n,a),t.flags&Zs&&(t.memoizedState!==null?ME(a,Bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Tv(a,t)));break;case 5:Ks(t,n,a),t.flags&Zs&&(t=t.stateNode,(n&335544128)===n&&Tv(a,t));break;case 3:case 4:var r=Bi;Bi=dl(t.stateNode.containerInfo),Ks(t,n,a),Bi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Zs,Zs=16777216,Ks(t,n,a),Zs=r):Ks(t,n,a));break;case 30:if((t.flags&Zs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,hi===null&&(hi=new Map),hi.set(r,u)}Ks(t,n,a);break;default:Ks(t,n,a)}}function v_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function rl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Cn=r,x_(r,t)}v_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)S_(t),t=t.sibling}function S_(t){switch(t.tag){case 0:case 11:case 15:rl(t),t.flags&2048&&ls(9,t,t.return);break;case 3:rl(t);break;case 12:rl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,zu(t)):rl(t);break;default:rl(t)}}function zu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Cn=r,x_(r,t)}v_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ls(8,n,n.return),zu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,zu(n));break;default:zu(n)}t=t.sibling}}function x_(t,n){for(;Cn!==null;){var a=Cn;switch(a.tag){case 0:case 11:case 15:ls(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Xo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Cn=r;else t:for(a=t;Cn!==null;){r=Cn;var u=r.sibling,c=r.return;if(u_(r),r===a){Cn=null;break t}if(u!==null){u.return=c,Cn=u;break t}Cn=c}}}var gy={getCacheForType:function(t){var n=Ln(mn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Ln(mn).controller.signal}},_y=typeof WeakMap=="function"?WeakMap:Map,Pe=0,Ke=null,Me=null,Te=0,Ve=0,di=null,cs=!1,Fr=!1,Vh=!1,Da=0,fn=0,fs=0,Qs=0,Bu=0,pi=0,zr=0,ol=null,ei=null,Xh=!1,Hu=0,M_=0,Gu=1/0,Vu=null,hs=null,on=0,Gi=null,Js=null,oa=0,kh=0,qh=null,y_=null,Br=null,Hr=null,Gr=null,ll=0,Xu=null;function mi(){return(Pe&2)!==0&&Te!==0?Te&-Te:Mt.T!==null?ed():No()}function E_(){if(pi===0)if((Te&536870912)===0||Se){var t=li;li<<=1,(li&3932160)===0&&(li=262144),pi=t}else pi=536870912;return t=On.current,t!==null&&(t.flags|=32),pi}function Vr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=iv(xa(t.memoizedProps,a))),Hr===null&&(Hr=[]),Hr.push(n.bind(null,r))}}function ni(t,n,a){(t===Ke&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)&&(Xr(t,0),ds(t,Te,pi,!1)),Ya(t,a),((Pe&2)===0||t!==Ke)&&(t===Ke&&((Pe&2)===0&&(Qs|=a),fn===4&&ds(t,Te,pi,!1)),la(t))}function T_(t,n,a){if((Pe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Wa(t,n),u=r?xy(t,n):Yh(t,n,!0),c=r;do{if(u===0){Fr&&!r&&ds(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!vy(a)){u=Yh(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){n=m;t:{var A=t;u=ol;var F=A.current.memoizedState.isDehydrated;if(F&&(Xr(A,m).flags|=256),m=Yh(A,m,!1),m!==2&&m!==6){if(Vh&&!F){A.errorRecoveryDisabledLanes|=c,Qs|=c,u=4;break t}c=ei,ei=u,c!==null&&(ei===null?ei=c:ei.push.apply(ei,c))}u=m}if(c=!1,u!==2)continue}}if(u===1){Xr(t,0),ds(t,n,0,!0);break}t:{switch(r=t,c=u,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ds(r,n,pi,!cs);break t;case 2:ei=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Hu+300-ht(),10<u)){if(ds(r,n,pi,!cs),cr(r,0,!0)!==0)break t;oa=n,r.timeoutHandle=hd(b_.bind(null,r,a,ei,Vu,Xh,n,pi,Qs,zr,cs,c,"Throttled",-0,0),u);break t}b_(r,a,ei,Vu,Xh,n,pi,Qs,zr,cs,c,null,-0,0)}}break}while(!0);la(t)}function b_(t,n,a,r,u,c,m,A,F,Q,lt,vt,Y,ot){t.timeoutHandle=-1;var Ht=n.subtreeFlags,Zt=(c&335544064)===c;if(vt=null,(Zt||Ht&8192||(Ht&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ji},hi=null,__(n,c,vt),Zt&&(Ht=vt,Zt=t.containerInfo,Zt=(Zt.nodeType===9?Zt:Zt.ownerDocument).__reactViewTransition,Zt!=null&&(Ht.count++,Ht.waitingForViewTransition=!0,Ht=gl.bind(Ht),Zt.finished.then(Ht,Ht))),Ht=(c&62914560)===c?Hu-ht():(c&4194048)===c?M_-ht():0,Ht=yE(vt,Ht),Ht!==null)){oa=c,t.cancelPendingCommit=Ht(L_.bind(null,t,n,c,a,r,u,m,A,F,Q,lt,vt,null,Y,ot)),ds(t,c,m,!Q);return}L_(t,n,c,a,r,u,m,A,F,Q,lt,vt)}function vy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],c=u.getSnapshot;u=u.value;try{if(!ci(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ds(t,n,a,r){n=Ro(t,n),n&=~Bu,n&=~Qs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var c=31-kt(u),m=1<<c;r[c]=-1,u&=~m}a!==0&&Co(t,a,n)}function ku(){return(Pe&6)===0?(ul(0),!1):!0}function Wh(){if(Me!==null){if(Ve===0)var t=Me.return;else t=Me,Ta=zs=null,th(t),wr=null,Wo=0,t=Me;for(;t!==null;)Z0(t.alternate,t),t=t.return;Me=null}}function Xr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,Vy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),oa=0,Wh(),Ke=t,Me=a=ya(t.current,null),Te=n,Ve=0,di=null,cs=!1,Fr=Wa(t,n),Vh=!1,zr=pi=Bu=Qs=fs=fn=0,ei=ol=null,Xh=!1,Da=Ro(t,n),jl(),a}function A_(t,n){de=null,Mt.H=Eu,n===Cr||n===uu?(n=Lg(),Ve=3):n===Gf?(n=Lg(),Ve=4):Ve=n===mh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,di=n,Me===null&&(fn=1,Tu(t,Ti(n,t.current)))}function R_(){var t=On.current;return t===null?!0:(Te&4194048)===Te?Gn===null:(Te&62914560)===Te||(Te&536870912)!==0?t===Gn:!1}function C_(){var t=Mt.H;return Mt.H=Eu,t===null?Eu:t}function w_(){var t=Mt.A;return Mt.A=gy,t}function qu(){fn=4,cs||(Te&4194048)!==Te&&On.current!==null||(Fr=!0),(fs&134217727)===0&&(Qs&134217727)===0||Ke===null||ds(Ke,Te,pi,!1)}function Yh(t,n,a){var r=Pe;Pe|=2;var u=C_(),c=w_();(Ke!==t||Te!==n)&&(Vu=null,Xr(t,n)),n=!1;var m=fn;t:do try{if(Ve!==0&&Me!==null){var A=Me,F=di;switch(Ve){case 8:Wh(),m=6;break t;case 3:case 2:case 9:case 6:On.current===null&&(n=!0);var Q=Ve;if(Ve=0,di=null,kr(t,A,F,Q),a&&Fr){m=0;break t}break;default:Q=Ve,Ve=0,di=null,kr(t,A,F,Q)}}Sy(),m=fn;break}catch(lt){A_(t,lt)}while(!0);return n&&t.shellSuspendCounter++,Ta=zs=null,Pe=r,Mt.H=u,Mt.A=c,Me===null&&(Ke=null,Te=0,jl()),m}function Sy(){for(;Me!==null;)D_(Me)}function xy(t,n){var a=Pe;Pe|=2;var r=C_(),u=w_();Ke!==t||Te!==n?(Vu=null,Gu=ht()+500,Xr(t,n)):Fr=Wa(t,n);t:do try{if(Ve!==0&&Me!==null){n=Me;var c=di;e:switch(Ve){case 1:Ve=0,di=null,kr(t,n,c,1);break;case 2:case 9:if(Ng(c)){Ve=0,di=null,N_(n);break}n=function(){Ve!==2&&Ve!==9||Ke!==t||(Ve=7),la(t)},c.then(n,n);break t;case 3:Ve=7;break t;case 4:Ve=5;break t;case 7:Ng(c)?(Ve=0,di=null,N_(n)):(Ve=0,di=null,kr(t,n,c,7));break;case 5:var m=null;switch(Me.tag){case 26:m=Me.memoizedState;case 5:case 27:var A=Me;if(m?yv(m):A.stateNode.complete){Ve=0,di=null;var F=A.sibling;if(F!==null)Me=F;else{var Q=A.return;Q!==null?(Me=Q,Wu(Q)):Me=null}break e}}Ve=0,di=null,kr(t,n,c,5);break;case 6:Ve=0,di=null,kr(t,n,c,6);break;case 8:Wh(),fn=6;break t;default:throw Error(s(462))}}My();break}catch(lt){A_(t,lt)}while(!0);return Ta=zs=null,Mt.H=r,Mt.A=u,Pe=a,Me!==null?0:(Ke=null,Te=0,jl(),fn)}function My(){for(;Me!==null&&!wt();)D_(Me)}function D_(t){var n=W0(t.alternate,t,Da);t.memoizedProps=t.pendingProps,n===null?Wu(t):Me=n}function N_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=B0(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=B0(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:th(n);var r=n;r===An&&(Se?(au(r),r.tag===5&&r.stateNode!=null&&(Je=r.stateNode)):(au(r),Se=!0));default:Z0(a,n),n=Me=xg(n,Da),n=W0(a,n,Da)}t.memoizedProps=t.pendingProps,n===null?Wu(t):Me=n}function kr(t,n,a,r){Ta=zs=null,th(n),wr=null,Wo=0;var u=n.return;try{if(ly(t,u,n,a,Te)){fn=1,Tu(t,Ti(a,t.current)),Me=null;return}}catch(c){if(u!==null)throw Me=u,c;fn=1,Tu(t,Ti(a,t.current)),Me=null;return}n.flags&32768?(Se||r===1?t=!0:Fr||(Te&536870912)!==0?t=!1:(cs=t=!0,(r===2||r===9||r===3||r===6)&&(r=On.current,r!==null&&r.tag===13&&(r.flags|=16384))),U_(n,t)):Wu(n)}function Wu(t){var n=t;do{if((n.flags&32768)!==0){U_(n,cs);return}t=n.return;var a=hy(n.alternate,n,Da);if(a!==null){Me=a;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=t}while(n!==null);fn===0&&(fn=5)}function U_(t,n){do{var a=dy(t.alternate,t);if(a!==null){a.flags&=32767,Me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Me=t;return}Me=t=a}while(t!==null);fn=6,Me=null}function L_(t,n,a,r,u,c,m,A,F,Q,lt,vt){t.cancelPendingCommit=null;do Yu();while(on!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ke&&(Me=Ke=null,Te=0),Js=n,Gi=t,oa=a,qh=u,y_=r,yy(t,n,a,m,A,F,vt)}}function yy(t,n,a,r,u,c,m){var A=n.lanes|n.childLanes;if(kh=A,A|=Cf,dr(t,a,A,r,u,c),Hr=null,(a&335544064)===a?(Gr=QM(t),r=10262):(Gr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,Cy(pt,function(){return Jh(),null})):(t.callbackNode=null,t.callbackPriority=0),Uu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null,u=Lt.p,Lt.p=2,c=Pe,Pe|=4;try{py(t,n,a)}finally{Pe=c,Lt.p=u,Mt.T=r}}on=1,Uu?Br=Zy(m,t.containerInfo,Gr,Zh,Kh,Ty,Qh,Jh,Ey):(Zh(),Kh(),Qh())}function Ey(t){if(on!==0){var n=Gi.onRecoverableError;n(t,{componentStack:null})}}function Ty(){on===3&&(on=0,m_(Js,Gi),on=4)}function Zh(){if(on===1){on=0;var t=Gi,n=Js,a=oa,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null;var u=Lt.p;Lt.p=2;var c=Pe;Pe|=4;try{al=Pu=!1,d_(n,t,a),a=ud;var m=cg(t.containerInfo),A=a.focusedElem,F=a.selectionRange;if(m!==A&&A&&A.ownerDocument&&ug(A.ownerDocument.documentElement,A)){if(F!==null&&Ef(A)){var Q=F.start,lt=F.end;if(lt===void 0&&(lt=Q),"selectionStart"in A)A.selectionStart=Q,A.selectionEnd=Math.min(lt,A.value.length);else{var vt=A.ownerDocument||document,Y=vt&&vt.defaultView||window;if(Y.getSelection){var ot=Y.getSelection(),Ht=A.textContent.length,Zt=Math.min(F.start,Ht),pe=F.end===void 0?Zt:Math.min(F.end,Ht);!ot.extend&&Zt>pe&&(m=pe,pe=Zt,Zt=m);var K=lg(A,Zt),V=lg(A,pe);if(K&&V&&(ot.rangeCount!==1||ot.anchorNode!==K.node||ot.anchorOffset!==K.offset||ot.focusNode!==V.node||ot.focusOffset!==V.offset)){var et=vt.createRange();et.setStart(K.node,K.offset),ot.removeAllRanges(),Zt>pe?(ot.addRange(et),ot.extend(V.node,V.offset)):(et.setEnd(V.node,V.offset),ot.addRange(et))}}}}for(vt=[],ot=A;ot=ot.parentNode;)ot.nodeType===1&&vt.push({element:ot,left:ot.scrollLeft,top:ot.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<vt.length;A++){var _t=vt[A];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}jr=!!ld,ud=ld=null}finally{Pe=c,Lt.p=u,Mt.T=r}}t.current=n,on=2}}function Kh(){if(on===2){on=0;var t=Gi,n=Js,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Mt.T,Mt.T=null;var r=Lt.p;Lt.p=2;var u=Pe;Pe|=4;try{o_(t,n.alternate,n)}finally{Pe=u,Lt.p=r,Mt.T=a}}on=3}}function Qh(){if(on===4||on===3){on=0;var t=Br;Br=null,Ot();var n=Gi,a=Js,r=oa,u=y_,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?on=5:(on=0,Js=Gi=null,O_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(hs=null),pr(r),a=a.stateNode,te&&typeof te.onCommitFiberRoot=="function")try{te.onCommitFiberRoot(Kt,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Mt.T,c=Lt.p,Lt.p=2,Mt.T=null;try{for(var m=n.onRecoverableError,A=0;A<u.length;A++){var F=u[A];m(F.value,{componentStack:F.stack})}}finally{Mt.T=a,Lt.p=c}}if(u=Hr,m=Gr,Gr=null,u!==null&&(Hr=null,m===null&&(m=[]),t!==null))for(F=0;F<u.length;F++)a=(0,u[F])(m),a!==void 0&&t.finished.finally(a);(oa&3)!==0&&Yu(),la(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Xu?ll++:(ll=0,Xu=n):(ll=0,Xu=null),ul(0)}}function O_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Xo(n)))}function Yu(){return Br!==null&&(Br.skipTransition(),Br=null),Zh(),Kh(),Qh(),Jh()}function Jh(){if(on!==5)return!1;var t=Gi,n=kh;kh=0;var a=pr(oa),r=Mt.T,u=Lt.p;try{Lt.p=32>a?32:a,Mt.T=null,a=qh,qh=null;var c=Gi,m=oa;if(on=0,Js=Gi=null,oa=0,(Pe&6)!==0)throw Error(s(331));var A=Pe;if(Pe|=4,S_(c.current),g_(c,c.current,m,a),Pe=A,ul(0,!1),te&&typeof te.onPostCommitFiberRoot=="function")try{te.onPostCommitFiberRoot(Kt,c)}catch{}return!0}finally{Lt.p=u,Mt.T=r,O_(t,n)}}function P_(t,n,a){n=Ti(a,n),n=ph(t.stateNode,n,2),t=as(t,n,2),t!==null&&(Ya(t,2),la(t))}function Xe(t,n,a){if(t.tag===3)P_(t,t,a);else for(;n!==null;){if(n.tag===3){P_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(hs===null||!hs.has(r))){t=Ti(a,t),a=N0(2),r=as(n,a,2),r!==null&&(U0(a,r,n,t),Ya(r,2),la(r));break}}n=n.return}}function jh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new _y;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Vh=!0,u.add(a),t=by.bind(null,t,n,a),n.then(t,t))}function by(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ke===t&&(Te&a)===a&&((fn===4||fn===3&&(Te&62914560)===Te&&300>ht()-Hu)&&(Pe&2)===0?Xr(t,0):Bu|=a,zr===Te&&(zr=0)),la(t)}function I_(t,n){n===0&&(n=fr()),t=Ps(t,n),t!==null&&(Ya(t,n),la(t))}function Ay(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),I_(t,a)}function Ry(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),I_(t,a)}function Cy(t,n){return bt(t,n)}var qr=null,Wr=null,$h=!1,Zu=!1,td=!1,ps=0;function la(t){t!==Wr&&t.next===null&&(Wr===null?qr=Wr=t:Wr=Wr.next=t),Zu=!0,$h||($h=!0,Dy())}function ul(t,n){if(!td&&Zu){td=!0;do for(var a=!1,r=qr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var c=0;else{var m=r.suspendedLanes,A=r.pingedLanes;c=(1<<31-kt(42|t)+1)-1,c&=u&~(m&~A),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,H_(r,c))}else c=Te,c=cr(r,r===Ke?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Wa(r,c)||(a=!0,H_(r,c));r=r.next}while(a);td=!1}}function wy(){F_()}function F_(){Zu=$h=!1;var t=0;ps!==0&&Gy()&&(t=ps);for(var n=ht(),a=null,r=qr;r!==null;){var u=r.next,c=z_(r,n);c===0?(r.next=null,a===null?qr=u:a.next=u,u===null&&(Wr=a)):(a=r,(t!==0||(c&3)!==0)&&(Zu=!0)),r=u}on!==0&&on!==5||ul(t),ps!==0&&(ps=0)}function z_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var m=31-kt(c),A=1<<m,F=u[m];F===-1?((A&a)===0||(A&r)!==0)&&(u[m]=_a(A,n)):F<=n&&(t.expiredLanes|=A),c&=~A}if(n=Ke,a=Te,a=cr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&St(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Wa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&St(r),pr(a)){case 2:case 8:a=z;break;case 32:a=pt;break;case 268435456:a=Nt;break;default:a=pt}return r=B_.bind(null,t),a=bt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&St(r),t.callbackPriority=2,t.callbackNode=null,2}function B_(t,n){if(on!==0&&on!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Yu()&&t.callbackNode!==a)return null;var r=Te;return r=cr(t,t===Ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(T_(t,r,n),z_(t,ht()),t.callbackNode!=null&&t.callbackNode===a?B_.bind(null,t):null)}function H_(t,n){if(Yu())return null;T_(t,n,!0)}function Dy(){Xy(function(){(Pe&6)!==0?bt(Dt,wy):F_()})}function ed(){if(ps===0){var t=Gs;t===0&&(t=an,an<<=1,(an&261888)===0&&(an=256)),ps=t}return ps}function G_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:kl(t)}function Ny(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var c=G_((u[Un]||null).action),m=r.submitter;m&&(n=(n=m[Un]||null)?G_(n.formAction):m.getAttribute("formAction"),n!==null&&(c=n,m=null));var A=new Zl("action","action",null,r,u);t.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ps!==0){var F=new FormData(u,m);uh(a,{pending:!0,data:F,method:u.method,action:c},null,F)}}else typeof c=="function"&&(A.preventDefault(),F=new FormData(u,m),uh(a,{pending:!0,data:F,method:u.method,action:c},c,F))},currentTarget:u}]})}}for(var nd=0;nd<Rf.length;nd++){var id=Rf[nd],Uy=id.toLowerCase(),Ly=id[0].toUpperCase()+id.slice(1);Fi(Uy,"on"+Ly)}Fi(dg,"onAnimationEnd"),Fi(pg,"onAnimationIteration"),Fi(mg,"onAnimationStart"),Fi("dblclick","onDoubleClick"),Fi("focusin","onFocus"),Fi("focusout","onBlur"),Fi(VM,"onTransitionRun"),Fi(XM,"onTransitionStart"),Fi(kM,"onTransitionCancel"),Fi(gg,"onTransitionEnd"),rn("onMouseEnter",["mouseout","mouseover"]),rn("onMouseLeave",["mouseout","mouseover"]),rn("onPointerEnter",["pointerout","pointerover"]),rn("onPointerLeave",["pointerout","pointerover"]),Ae("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ae("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ae("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ae("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ae("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ae("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Oy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cl));function V_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var m=r.length-1;0<=m;m--){var A=r[m],F=A.instance,Q=A.currentTarget;if(A=A.listener,F!==c&&u.isPropagationStopped())break t;c=A,u.currentTarget=Q;try{c(u)}catch(lt){Jl(lt)}u.currentTarget=null,c=F}else for(m=0;m<r.length;m++){if(A=r[m],F=A.instance,Q=A.currentTarget,A=A.listener,F!==c&&u.isPropagationStopped())break t;c=A,u.currentTarget=Q;try{c(u)}catch(lt){Jl(lt)}u.currentTarget=null,c=F}}}}function ye(t,n){var a=n[G];a===void 0&&(a=n[G]=new Set);var r=t+"__bubble";a.has(r)||(X_(n,t,2,!1),a.add(r))}function ad(t,n,a){var r=0;n&&(r|=4),X_(a,t,r,n)}var Ku="_reactListening"+Math.random().toString(36).slice(2);function sd(t){if(!t[Ku]){t[Ku]=!0,sn.forEach(function(a){a!=="selectionchange"&&(Oy.has(a)||ad(a,!1,t),ad(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ku]||(n[Ku]=!0,ad("selectionchange",!1,n))}}function X_(t,n,a,r){switch(Uv(n)){case 2:var u=AE;break;case 8:u=RE;break;default:u=bd}a=u.bind(null,n,a,t),u=void 0,!df||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function rd(t,n,a,r,u){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var m=r.tag;if(m===3||m===4){var A=r.stateNode.containerInfo;if(A===u)break;if(m===4)for(m=r.return;m!==null;){var F=m.tag;if((F===3||F===4)&&m.stateNode.containerInfo===u)return;m=m.return}for(;A!==null;){if(m=Ft(A),m===null)return;if(F=m.tag,F===5||F===6||F===26||F===27){r=c=m;continue t}A=A.parentNode}}r=r.return}Xm(function(){var Q=c,lt=ff(a),vt=[];t:{var Y=_g.get(t);if(Y!==void 0){var ot=Zl,Ht=t;switch(t){case"keypress":if(Wl(a)===0)break t;case"keydown":case"keyup":ot=vM;break;case"focusin":Ht="focus",ot=_f;break;case"focusout":Ht="blur",ot=_f;break;case"beforeblur":case"afterblur":ot=_f;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ot=Wm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ot=rM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ot=EM;break;case dg:case pg:case mg:ot=uM;break;case gg:ot=bM;break;case"scroll":case"scrollend":ot=aM;break;case"wheel":ot=RM;break;case"copy":case"cut":case"paste":ot=fM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ot=Zm;break;case"submit":ot=MM;break;case"toggle":case"beforetoggle":ot=wM}var Zt=(n&4)!==0,pe=!Zt&&(t==="scroll"||t==="scrollend"),K=Zt?Y!==null?Y+"Capture":null:Y;Zt=[];for(var V=Q,et;V!==null;){var _t=V;if(et=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||et===null||K===null||(_t=Uo(V,K),_t!=null&&Zt.push(fl(V,_t,et))),pe)break;V=V.return}0<Zt.length&&(Y=new ot(Y,Ht,null,a,lt),vt.push({event:Y,listeners:Zt}))}}if((n&7)===0){t:{if(ot=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",ot&&a!==cf&&(Ht=a.relatedTarget||a.fromElement)&&(Ft(Ht)||Ht[R]))break t;(Y||ot)&&(Ht=lt.window===lt?lt:(ot=lt.ownerDocument)?ot.defaultView||ot.parentWindow:window,Y?(ot=a.relatedTarget||a.toElement,Y=Q,ot=ot?Ft(ot):null,ot!==null&&(pe=f(ot),Zt=ot.tag,ot!==pe||Zt!==5&&Zt!==27&&Zt!==6)&&(ot=null)):(Y=null,ot=Q),Y!==ot&&(Zt=Wm,_t="onMouseLeave",K="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Zt=Zm,_t="onPointerLeave",K="onPointerEnter",V="pointer"),pe=Y==null?Ht:ne(Y),et=ot==null?Ht:ne(ot),Ht=new Zt(_t,V+"leave",Y,a,lt),Ht.target=pe,Ht.relatedTarget=et,_t=null,Ft(lt)===Q&&(Zt=new Zt(K,V+"enter",ot,a,lt),Zt.target=et,Zt.relatedTarget=pe,_t=Zt),pe=_t,Zt=Y&&ot?P(Y,ot,Py):null,Y!==null&&k_(vt,Ht,Y,Zt,!1),ot!==null&&pe!==null&&k_(vt,pe,ot,Zt,!0)))}t:{if(Y=Q?ne(Q):window,ot=Y.nodeName&&Y.nodeName.toLowerCase(),ot==="select"||ot==="input"&&Y.type==="file")var qt=ng;else if(tg(Y))if(ig)qt=BM;else{qt=FM;var be=IM}else ot=Y.nodeName,!ot||ot.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?Q&&uf(Q.elementType)&&(qt=ng):qt=zM;if(qt&&(qt=qt(t,Q))){eg(vt,qt,a,lt);break t}be&&be(t,Y,Q)}switch(be=Q?ne(Q):window,t){case"focusin":(tg(be)||be.contentEditable==="true")&&(xr=be,Tf=Q,Ho=null);break;case"focusout":Ho=Tf=xr=null;break;case"mousedown":bf=!0;break;case"contextmenu":case"mouseup":case"dragend":bf=!1,fg(vt,a,lt);break;case"selectionchange":if(GM)break;case"keydown":case"keyup":fg(vt,a,lt)}var jt;if(Sf)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else Sr?jm(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(Km&&a.locale!=="ko"&&(Sr||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&Sr&&(jt=km()):(Ka=lt,pf="value"in Ka?Ka.value:Ka.textContent,Sr=!0)),be=Qu(Q,ie),0<be.length&&(ie=new Ym(ie,t,null,a,lt),vt.push({event:ie,listeners:be}),jt?ie.data=jt:(jt=$m(a),jt!==null&&(ie.data=jt)))),(jt=NM?UM(t,a):LM(t,a))&&(ie=Qu(Q,"onBeforeInput"),0<ie.length&&(be=new Ym("onBeforeInput","beforeinput",null,a,lt),vt.push({event:be,listeners:ie}),be.data=jt)),Ny(vt,t,Q,a,lt)}V_(vt,n)})}function fl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Qu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=Uo(t,a),u!=null&&r.unshift(fl(t,u,c)),u=Uo(t,n),u!=null&&r.push(fl(t,u,c))),t.tag===3)return r;t=t.return}return[]}function Py(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function k_(t,n,a,r,u){for(var c=n._reactName,m=[];a!==null&&a!==r;){var A=a,F=A.alternate,Q=A.stateNode;if(A=A.tag,F!==null&&F===r)break;A!==5&&A!==26&&A!==27||Q===null||(F=Q,u?(Q=Uo(a,c),Q!=null&&m.unshift(fl(a,Q,F))):u||(Q=Uo(a,c),Q!=null&&m.push(fl(a,Q,F)))),a=a.return}m.length!==0&&t.push({event:n,listeners:m})}var Iy=/\r\n?/g,Fy=/\u0000|\uFFFD/g;function q_(t){return(typeof t=="string"?t:""+t).replace(Iy,`
`).replace(Fy,"")}function W_(t,n){return n=q_(n),q_(t)===n}function ke(t,n,a,r,u,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||gr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&gr(t,""+r);else return;break;case"className":xi(t,"class",r);break;case"tabIndex":xi(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":xi(t,a,r);break;case"style":Gm(t,r,c);return;case"data":if(n!=="object"){xi(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=kl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&ke(t,n,"name",u.name,u,null),ke(t,n,"formEncType",u.formEncType,u,null),ke(t,n,"formMethod",u.formMethod,u,null),ke(t,n,"formTarget",u.formTarget,u,null)):(ke(t,n,"encType",u.encType,u,null),ke(t,n,"method",u.method,u,null),ke(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=kl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=ji);return;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=kl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":ye("beforetoggle",t),ye("toggle",t),ui(t,"popover",r);break;case"xlinkActuate":he(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":he(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":he(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":he(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":he(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":he(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":he(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":he(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":he(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ui(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=nM.get(a)||a,ui(t,a,r);else return}se=!0}function od(t,n,a,r,u,c){switch(a){case"style":Gm(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")gr(t,r);else if(typeof r=="number"||typeof r=="bigint")gr(t,""+r);else return;break;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"onClick":r!=null&&(t.onclick=ji);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ge.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Un]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,u);break t}se=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):ui(t,a,r)}return}se=!0}function Fn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var r=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var m=a[c];if(m!=null)switch(c){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,c,m,a,null)}}u&&ke(t,n,"srcSet",a.srcSet,a,null),r&&ke(t,n,"src",a.src,a,null);return;case"input":ye("invalid",t);var A=c=m=u=null,F=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":u=lt;break;case"type":m=lt;break;case"checked":F=lt;break;case"defaultChecked":Q=lt;break;case"value":c=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:ke(t,n,r,lt,a,null)}}Fm(t,c,A,F,Q,m,u,!1);return;case"select":ye("invalid",t),r=m=c=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":c=A;break;case"defaultValue":m=A;break;case"multiple":r=A;default:ke(t,n,u,A,a,null)}n=c,a=m,t.multiple=!!r,n!=null?mr(t,!!r,n,!1):a!=null&&mr(t,!!r,a,!0);return;case"textarea":ye("invalid",t),c=u=r=null;for(m in a)if(a.hasOwnProperty(m)&&(A=a[m],A!=null))switch(m){case"value":r=A;break;case"defaultValue":u=A;break;case"children":c=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:ke(t,n,m,A,a,null)}Bm(t,r,u,c);return;case"option":for(F in a)a.hasOwnProperty(F)&&(r=a[F],r!=null)&&(F==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":ke(t,n,F,r,a,null));return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(r=0;r<cl.length;r++)ye(cl[r],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,Q,r,a,null)}return;default:if(uf(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&od(t,n,lt,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&ke(t,n,A,r,a,null))}var zy={};function By(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,m=null,A=null,F=null,Q=null,lt=null;for(ot in a){var vt=a[ot];if(a.hasOwnProperty(ot)&&vt!=null)switch(ot){case"checked":break;case"value":break;case"defaultValue":F=vt;default:r.hasOwnProperty(ot)||ke(t,n,ot,null,r,vt)}}for(var Y in r){var ot=r[Y];if(vt=a[Y],r.hasOwnProperty(Y)&&(ot!=null||vt!=null))switch(Y){case"type":ot!==vt&&(se=!0),c=ot;break;case"name":ot!==vt&&(se=!0),u=ot;break;case"checked":ot!==vt&&(se=!0),Q=ot;break;case"defaultChecked":ot!==vt&&(se=!0),lt=ot;break;case"value":ot!==vt&&(se=!0),m=ot;break;case"defaultValue":ot!==vt&&(se=!0),A=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,n));break;default:ot!==vt&&ke(t,n,Y,ot,r,vt)}}of(t,m,A,F,Q,lt,c,u);return;case"select":ot=m=A=Y=null;for(c in a)if(F=a[c],a.hasOwnProperty(c)&&F!=null)switch(c){case"value":break;case"multiple":ot=F;default:r.hasOwnProperty(c)||ke(t,n,c,null,r,F)}for(u in r)if(c=r[u],F=a[u],r.hasOwnProperty(u)&&(c!=null||F!=null))switch(u){case"value":c!==F&&(se=!0),Y=c;break;case"defaultValue":c!==F&&(se=!0),A=c;break;case"multiple":c!==F&&(se=!0),m=c;default:c!==F&&ke(t,n,u,c,r,F)}n=A,a=m,r=ot,Y!=null?mr(t,!!a,Y,!1):!!r!=!!a&&(n!=null?mr(t,!!a,n,!0):mr(t,!!a,a?[]:"",!1));return;case"textarea":ot=Y=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:ke(t,n,A,null,r,u)}for(m in r)if(u=r[m],c=a[m],r.hasOwnProperty(m)&&(u!=null||c!=null))switch(m){case"value":u!==c&&(se=!0),Y=u;break;case"defaultValue":u!==c&&(se=!0),ot=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==c&&ke(t,n,m,u,r,c)}zm(t,Y,ot);return;case"option":for(var Ht in a)Y=a[Ht],a.hasOwnProperty(Ht)&&Y!=null&&!r.hasOwnProperty(Ht)&&(Ht==="selected"?t.selected=!1:ke(t,n,Ht,null,r,Y));for(F in r)Y=r[F],ot=a[F],r.hasOwnProperty(F)&&Y!==ot&&(Y!=null||ot!=null)&&(F==="selected"?(Y!==ot&&(se=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol"):ke(t,n,F,Y,r,ot));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Zt in a)Y=a[Zt],a.hasOwnProperty(Zt)&&Y!=null&&!r.hasOwnProperty(Zt)&&ke(t,n,Zt,null,r,Y);for(Q in r)if(Y=r[Q],ot=a[Q],r.hasOwnProperty(Q)&&Y!==ot&&(Y!=null||ot!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,n));break;default:ke(t,n,Q,Y,r,ot)}return;default:if(uf(n)){for(var pe in a)Y=a[pe],a.hasOwnProperty(pe)&&Y!==void 0&&!r.hasOwnProperty(pe)&&od(t,n,pe,void 0,r,Y);for(lt in r)Y=r[lt],ot=a[lt],!r.hasOwnProperty(lt)||Y===ot||Y===void 0&&ot===void 0||od(t,n,lt,Y,r,ot);return}}for(var K in a)Y=a[K],a.hasOwnProperty(K)&&Y!=null&&!r.hasOwnProperty(K)&&ke(t,n,K,null,r,Y);for(vt in r)Y=r[vt],ot=a[vt],!r.hasOwnProperty(vt)||Y===ot||Y==null&&ot==null||ke(t,n,vt,Y,r,ot)}function Y_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Hy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],c=u.transferSize,m=u.initiatorType,A=u.duration;if(c&&A&&Y_(m)){for(m=0,A=u.responseEnd,r+=1;r<a.length;r++){var F=a[r],Q=F.startTime;if(Q>A)break;var lt=F.transferSize,vt=F.initiatorType;lt&&Y_(vt)&&(F=F.responseEnd,m+=lt*(F<A?1:(A-Q)/(F-Q)))}if(--r,n+=8*(c+m)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ld=null,ud=null;function hl(t){return t.nodeType===9?t:t.ownerDocument}function Z_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function K_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Q_(t,n,a,r){return a=hl(a).createElement(t),a[xn]=r,a[Un]=n,Fn(a,t,n),Pt(a),a}function cd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var fd=null;function Gy(){var t=window.event;return t&&t.type==="popstate"?t===fd?!1:(fd=t,!0):(fd=null,!1)}var hd=typeof setTimeout=="function"?setTimeout:void 0,Vy=typeof clearTimeout=="function"?clearTimeout:void 0,J_=typeof Promise=="function"?Promise:void 0,j_=typeof requestAnimationFrame=="function"?requestAnimationFrame:hd,Xy=typeof queueMicrotask=="function"?queueMicrotask:typeof J_<"u"?function(t){return J_.resolve(null).then(t).catch(ky)}:hd;function ky(t){setTimeout(function(){throw t})}function ms(t){return t==="head"}function $_(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),$r(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")xd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,xd(a);for(var c=a.firstChild;c;){var m=c.nextSibling,A=c.nodeName;c[Rt]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=m}}else a==="body"&&xd(t.ownerDocument.body);a=u}while(a);$r(n)}function tv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function ev(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function nv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function qy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function dd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return qy(n,a,t)}function Wy(t){return t.documentElement.clientHeight}function Yy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Zy(t,n,a,r,u,c,m,A,F){var Q=n.nodeType===9?n:n.ownerDocument;try{var lt=Q.startViewTransition({update:function(){var Y=Q.defaultView,ot=Y.navigation&&Y.navigation.transition,Ht=Q.fonts.status;r();var Zt=[];if(Ht==="loaded"&&(Wy(Q),Q.fonts.status==="loading"&&Zt.push(Q.fonts.ready)),Ht=Zt.length,t!==null)for(var pe=t.suspenseyImages,K=0,V=0;V<pe.length;V++){var et=pe[V];if(!et.complete){var _t=et.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<Y.innerHeight&&_t.left<Y.innerWidth){if(K+=Ev(et),K>$u){Zt.length=Ht;break}et=new Promise(Yy.bind(et)),Zt.push(et)}}}if(0<Zt.length)return Y=Promise.race([Promise.all(Zt),new Promise(function(qt){return setTimeout(qt,500)})]).then(u,u),(ot?Promise.allSettled([ot.finished,Y]):Y).then(c,c);if(u(),ot)return ot.finished.then(c,c);c()},types:a});Q.__reactViewTransition=lt;var vt=[];return lt.ready.then(function(){for(var Y=Q.documentElement.getAnimations({subtree:!0}),ot=0;ot<Y.length;ot++){var Ht=Y[ot],Zt=Ht.effect,pe=Zt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){vt.push(Ht),Ht=Zt.getKeyframes();for(var K=pe=void 0,V=!0,et=0;et<Ht.length;et++){var _t=Ht[et],qt=_t.width;if(pe===void 0)pe=qt;else if(pe!==qt){V=!1;break}if(qt=_t.height,K===void 0)K=qt;else if(K!==qt){V=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}V&&pe!==void 0&&K!==void 0&&(Zt.setKeyframes(Ht),V=getComputedStyle(Zt.target,Zt.pseudoElement),V.width!==pe||V.height!==K)&&(V=Ht[0],V.width=pe,V.height=K,V=Ht[Ht.length-1],V.width=pe,V.height=K,Zt.setKeyframes(Ht))}}m()},function(Y){Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null);try{typeof Y=="object"&&Y!==null&&Y.name==="InvalidStateError"&&(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null),Y!==null&&F(Y)}finally{r(),u(),m()}}),lt.finished.finally(function(){for(var Y=0;Y<vt.length;Y++)vt[Y].cancel();Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null),A()}),lt}catch{return r(),u(),m(),null}}function js(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}js.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},js.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[u])}return r},js.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function iv(t){return{name:t,group:new js("group",t),imagePair:new js("image-pair",t),old:new js("old",t),new:new js("new",t)}}function gi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(sv(c,t,n,a)===-1){var m=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(F){m.removeEventListener(t,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),r!==null&&(u=m.removeEventListener.bind(m,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Yr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:u}),_(this._fragmentFiber.child,!1,Ky,t,A,r)}this._eventListeners=c}};function Ky(t,n,a,r){return x(t).addEventListener(n,a,r),!1}gi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=sv(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var c=u.cleanup;u=Yr(u.optionsOrUseCapture),_(this._fragmentFiber.child,!1,Qy,t,a,u),r.splice(n,1),c!==null&&c()}};function Qy(t,n,a,r){return x(t).removeEventListener(n,a,r),!1}function Yr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function av(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function sv(t,n,a,r){if(t.length===0)return-1;r=av(r);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&av(c.optionsOrUseCapture)===r)return u}return-1}gi.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];r.addEventListener(c.type,c.attachedListener,Yr(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],r.removeEventListener(c.type,c.attachedListener,Yr(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},gi.prototype.focus=function(t){_(this._fragmentFiber.child,!0,rv,t,void 0,void 0)};function rv(t,n){return t.tag===6?!1:(t=x(t),lE(t,n))}gi.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,pd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!rv(n[a],t);a--);};function pd(t,n){return n.push(t),!1}gi.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=x(t),t=hl(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,Jy,t,void 0,void 0))};function Jy(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,jy,t,void 0,void 0)};function jy(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}gi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,$y,t,void 0,void 0);for(var a=n=0;a<Vi.length;a++){var r=Vi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Vi[n++]=r}Vi.length=n}};function $y(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var Vi=[],md=!1;function tE(t,n,a){Vi.push({fragmentInstance:t,observer:n,instance:a}),md||(md=!0,uE(function(){md=!1;var r=Vi;Vi=[];for(var u=0;u<r.length;u++){var c=r[u];c.observer.unobserve(c.instance)}}))}gi.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,eE,t,void 0,void 0),t};function eE(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}gi.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},gi.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,pd,a,void 0,void 0);var r=x(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=x(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),u=x(a[a.length-1]);var c=E(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=n.compareDocumentPosition(t),A=u.compareDocumentPosition(t),F=m&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&c&&m&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&u===t||F||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||nE(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function nE(t,n,a,r,u){var c=Ft(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=S(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=P(a,c,I),n===null?n=!1:(_(n,!0,L,c,a),c=M,M=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=P(r,c,I),n===null?n=!1:(_(n,!0,D,c,r),c=M,U=M=null,n=c!==null)),n):!1}function ov(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];_(this._fragmentFiber.child,!1,pd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=x(r),ov(t,a);return}if(r=x(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=x(u),ov(u,a)):x(u).scrollIntoView(t),r+=a?-1:1}};function iE(t,n){return t=x(t),lv(t,n),!1}function lv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function uv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Yr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var m=0,A=0;A<Vi.length;A++){var F=Vi[A];(F.fragmentInstance!==n||F.observer!==c||F.instance!==t)&&(Vi[m++]=F)}Vi.length=m,c.observe(t)}),lv(t,n))}function aE(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Yr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?tE(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function gd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":gd(a),Ct(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function sE(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Rt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=wi(t.nextSibling),t===null)break}return null}function rE(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=wi(t.nextSibling),t===null))return null;return t}function cv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=wi(t.nextSibling),t===null))return null;return t}function _d(t){return t.data==="$?"||t.data==="$~"}function vd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function oE(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function wi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Sd=null;function fv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return wi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function hv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function lE(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function uE(t){j_(function(){j_(function(n){return t(n)})})}function dv(t,n,a){switch(n=hl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function pv(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&ke(t,n,r,null,zy,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ji&&(t.onclick=null),Ct(t)}function xd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ct(t)}var Di=new Map,mv=new Set;function dl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Na=Lt.d;Lt.d={f:cE,r:fE,D:hE,C:dE,L:pE,m:mE,X:_E,S:gE,M:vE};function cE(){var t=Na.f(),n=ku();return t||n}function fE(t){var n=Wt(t);n!==null&&n.tag===5&&n.type==="form"?_0(n):Na.r(t)}var Zr=typeof document>"u"?null:document;function gv(t,n,a){var r=Zr;if(r&&typeof n=="string"&&n){var u=yi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),mv.has(u)||(mv.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Fn(n,"link",t),Pt(n),r.head.appendChild(n)))}}function hE(t){Na.D(t),gv("dns-prefetch",t,null)}function dE(t,n){Na.C(t,n),gv("preconnect",t,n)}function pE(t,n,a){Na.L(t,n,a);var r=Zr;if(r&&t&&n){var u='link[rel="preload"][as="'+yi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+yi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+yi(a.imageSizes)+'"]')):u+='[href="'+yi(t)+'"]';var c=u;switch(n){case"style":c=Kr(t);break;case"script":c=Qr(t)}if(!(Di.has(c)||(t=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Di.set(c,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(pl(c))||n==="script"&&r.querySelector(ml(c))))){var m=r.createElement("link");Fn(m,"link",t),n==="style"&&(m[Xt]=!0,m.onload=m.onerror=function(){ve(m)}),Pt(m),r.head.appendChild(m)}}}function mE(t,n){Na.m(t,n);var a=Zr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+yi(r)+'"][href="'+yi(t)+'"]',c=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Qr(t)}if(!Di.has(c)&&(t=y({rel:"modulepreload",href:t},n),Di.set(c,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ml(c)))return}r=a.createElement("link"),Fn(r,"link",t),Pt(r),a.head.appendChild(r)}}}function gE(t,n,a){Na.S(t,n,a);var r=Zr;if(r&&t){var u=fe(r).hoistableStyles,c=Kr(t);n=n||"default";var m=u.get(c);if(!m){var A={loading:0,preload:null};if(m=r.querySelector(pl(c)))A.loading=5;else{t=y({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Di.get(c))&&Md(t,a);var F=m=r.createElement("link");Pt(F),Fn(F,"link",t),F._p=new Promise(function(Q,lt){F.onload=Q,F.onerror=lt}),F.addEventListener("load",function(){A.loading|=1}),F.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Ju(m,n,r)}m={type:"stylesheet",instance:m,count:1,state:A},u.set(c,m)}}}function _E(t,n){Na.X(t,n);var a=Zr;if(a&&t){var r=fe(a).hoistableScripts,u=Qr(t),c=r.get(u);c||(c=a.querySelector(ml(u)),c||(t=y({src:t,async:!0},n),(n=Di.get(u))&&yd(t,n),c=a.createElement("script"),Pt(c),Fn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function vE(t,n){Na.M(t,n);var a=Zr;if(a&&t){var r=fe(a).hoistableScripts,u=Qr(t),c=r.get(u);c||(c=a.querySelector(ml(u)),c||(t=y({src:t,async:!0,type:"module"},n),(n=Di.get(u))&&yd(t,n),c=a.createElement("script"),Pt(c),Fn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function _v(t,n,a,r){var u=(u=dn.current)?dl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Kr(a.href),n=fe(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Kr(a.href);var c=fe(u).hoistableStyles,m=c.get(t);if(m||(u=u.ownerDocument||u,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,m),(c=u.querySelector(pl(t)))?c._p||(m.instance=c,m.state.loading=5):(c=Di.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Di.set(t,c)),SE(u,t,c,m.state))),n&&r===null)throw Error(s(528,""));return m}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Qr(a),n=fe(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Kr(t){return'href="'+yi(t)+'"'}function pl(t){return'link[rel="stylesheet"]['+t+"]"}function vv(t){return y({},t,{"data-precedence":t.precedence,precedence:null})}function SE(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Xt]=!0,n.onload=n.onerror=ve.bind(null,n),Fn(n,"link",a),Pt(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Qr(t){return'[src="'+yi(t)+'"]'}function ml(t){return"script[async]"+t}function Sv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+yi(a.href)+'"]');if(r)return n.instance=r,Pt(r),r;var u=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Pt(r),Fn(r,"style",u),Ju(r,a.precedence,t),n.instance=r;case"stylesheet":u=Kr(a.href);var c=t.querySelector(pl(u));if(c)return n.state.loading|=4,n.instance=c,Pt(c),c;r=vv(a),(u=Di.get(u))&&Md(r,u),c=(t.ownerDocument||t).createElement("link"),Pt(c);var m=c;return m._p=new Promise(function(A,F){m.onload=A,m.onerror=F}),Fn(c,"link",r),n.state.loading|=4,Ju(c,a.precedence,t),n.instance=c;case"script":return c=Qr(a.src),(u=t.querySelector(ml(c)))?(n.instance=u,Pt(u),u):(r=a,(u=Di.get(c))&&(r=y({},a),yd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Pt(u),Fn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Ju(r,a.precedence,t));return n.instance}function Ju(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,c=u,m=0;m<r.length;m++){var A=r[m];if(A.dataset.precedence===n)c=A;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Md(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function yd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var ju=null;function xv(t,n,a){if(ju===null){var r=new Map,u=ju=new Map;u.set(a,r)}else u=ju,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Rt]||c[xn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(n)||"";m=t+m;var A=r.get(m);A?A.push(c):r.set(m,[c])}}return r}function Ed(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function xE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Mv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function yv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Ev(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Tv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Ev(n),t.suspenseyImages.push(n)),t=EE.bind(t),n.decode().then(t,t))}function ME(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Kr(r.href),c=n.querySelector(pl(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=gl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Pt(c);return}c=n.ownerDocument||n,r=vv(r),(u=Di.get(u))&&Md(r,u),c=c.createElement("link"),Pt(c);var m=c;m._p=new Promise(function(A,F){m.onload=A,m.onerror=F}),Fn(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=gl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var $u=0;function yE(t,n){return t.stylesheets&&t.count===0&&ec(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&ec(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&$u===0&&($u=62500*Hy());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ec(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>$u?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function bv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ec(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function gl(){this.count--,bv(this)}function EE(){this.imgCount--,bv(this)}var tc=null;function ec(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,tc=new Map,n.forEach(TE,t),tc=null,gl.call(t))}function TE(t,n){if(!(n.state.loading&4)){var a=tc.get(t);if(a)var r=a.get(null);else{a=new Map,tc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var m=u[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(a.set(m.dataset.precedence,m),r=m)}r&&a.set(null,r)}u=n.instance,m=u.getAttribute("data-precedence"),c=a.get(m)||r,c===r&&a.set(null,u),a.set(m,u),this.count++,r=gl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Jr={$$typeof:$,Provider:null,Consumer:null,_currentValue:ge,_currentValue2:ge,_threadCount:0};function bE(t,n,a,r,u,c,m,A,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=hr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=hr(0),this.hiddenUpdates=hr(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function Av(t,n,a,r,u,c,m,A,F,Q,lt,vt){return t=new bE(t,n,a,m,F,Q,lt,vt,A),n=1,c===!0&&(n|=24),c=jn(3,null,null,n),t.current=c,c.stateNode=t,n=zf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Vf(c),t}function Rv(t){return t?(t=Er,t):Er}function Cv(t,n,a,r,u,c){u=Rv(u),r.context===null?r.context=u:r.pendingContext=u,r=is(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=as(t,r,n),a!==null&&(ni(a,t,n),Yo(a,t,n))}function wv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Td(t,n){wv(t,n),(t=t.alternate)&&wv(t,n)}function Dv(t){if(t.tag===13||t.tag===31){var n=Ps(t,67108864);n!==null&&ni(n,t,67108864),Td(t,67108864)}}function Nv(t){if(t.tag===13||t.tag===31){var n=mi();n=Do(n);var a=Ps(t,n);a!==null&&ni(a,t,n),Td(t,n)}}var jr=!0;function AE(t,n,a,r){var u=Mt.T;Mt.T=null;var c=Lt.p;try{Lt.p=2,bd(t,n,a,r)}finally{Lt.p=c,Mt.T=u}}function RE(t,n,a,r){var u=Mt.T;Mt.T=null;var c=Lt.p;try{Lt.p=8,bd(t,n,a,r)}finally{Lt.p=c,Mt.T=u}}function bd(t,n,a,r){if(jr){var u=Ad(r);if(u===null)rd(t,n,r,nc,a),Lv(t,r);else if(wE(u,t,n,a,r))r.stopPropagation();else if(Lv(t,r),n&4&&-1<CE.indexOf(t)){for(;u!==null;){var c=Wt(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=Pi(c.pendingLanes);if(m!==0){var A=c;for(A.pendingLanes|=2,A.entangledLanes|=2;m;){var F=1<<31-kt(m);A.entanglements[1]|=F,m&=~F}la(c),(Pe&6)===0&&(Gu=ht()+500,ul(0))}}break;case 31:case 13:A=Ps(c,2),A!==null&&ni(A,c,2),ku(),Td(c,2)}if(c=Ad(r),c===null&&rd(t,n,r,nc,a),c===u)break;u=c}u!==null&&r.stopPropagation()}else rd(t,n,r,null,a)}}function Ad(t){return t=ff(t),Rd(t)}var nc=null;function Rd(t){if(nc=null,t=Ft(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return nc=t,null}function Uv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gt()){case Dt:return 2;case z:return 8;case pt:case dt:return 32;case Nt:return 268435456;default:return 32}default:return 32}}var Cd=!1,gs=null,_s=null,vs=null,_l=new Map,vl=new Map,Ss=[],CE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Lv(t,n){switch(t){case"focusin":case"focusout":gs=null;break;case"dragenter":case"dragleave":_s=null;break;case"mouseover":case"mouseout":vs=null;break;case"pointerover":case"pointerout":_l.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":vl.delete(n.pointerId)}}function Sl(t,n,a,r,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[u]},n!==null&&(n=Wt(n),n!==null&&Dv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function wE(t,n,a,r,u){switch(n){case"focusin":return gs=Sl(gs,t,n,a,r,u),!0;case"dragenter":return _s=Sl(_s,t,n,a,r,u),!0;case"mouseover":return vs=Sl(vs,t,n,a,r,u),!0;case"pointerover":var c=u.pointerId;return _l.set(c,Sl(_l.get(c)||null,t,n,a,r,u)),!0;case"gotpointercapture":return c=u.pointerId,vl.set(c,Sl(vl.get(c)||null,t,n,a,r,u)),!0}return!1}function Ov(t){var n=Ft(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Vl(t.priority,function(){Nv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Vl(t.priority,function(){Nv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ic(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Ad(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);cf=r,a.target.dispatchEvent(r),cf=null}else return n=Wt(a),n!==null&&Dv(n),t.blockedOn=a,!1;n.shift()}return!0}function Pv(t,n,a){ic(t)&&a.delete(n)}function DE(){Cd=!1,gs!==null&&ic(gs)&&(gs=null),_s!==null&&ic(_s)&&(_s=null),vs!==null&&ic(vs)&&(vs=null),_l.forEach(Pv),vl.forEach(Pv)}function ac(t,n){t.blockedOn===n&&(t.blockedOn=null,Cd||(Cd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,DE)))}var sc=null;function Iv(t){sc!==t&&(sc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){sc===t&&(sc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(Rd(r||a)===null)continue;break}var c=Wt(a);c!==null&&(t.splice(n,3),n-=3,uh(c,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function $r(t){function n(F){return ac(F,t)}gs!==null&&ac(gs,t),_s!==null&&ac(_s,t),vs!==null&&ac(vs,t),_l.forEach(n),vl.forEach(n);for(var a=0;a<Ss.length;a++){var r=Ss[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ss.length&&(a=Ss[0],a.blockedOn===null);)Ov(a),a.blockedOn===null&&Ss.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],c=a[r+1],m=u[Un]||null;if(typeof c=="function")m||Iv(a);else if(m){var A=null;if(c&&c.hasAttribute("formAction")){if(u=c,m=c[Un]||null)A=m.formAction;else if(Rd(u)!==null)continue}else A=m.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),Iv(a)}}}function Fv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return u=m})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function wd(t){this._internalRoot=t}rc.prototype.render=wd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=mi();Cv(a,r,t,n,null,null)},rc.prototype.unmount=wd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Cv(t.current,2,null,t,null,null),ku(),n[R]=null}};function rc(t){this._internalRoot=t}rc.prototype.unstable_scheduleHydration=function(t){if(t){var n=No();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ss.length&&n!==0&&n<Ss[a].priority;a++);Ss.splice(a,0,t),a===0&&Ov(t)}};var zv=e.version;if(zv!=="19.3.1")throw Error(s(527,zv,"19.3.1"));Lt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var NE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var oc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!oc.isDisabled&&oc.supportsFiber)try{Kt=oc.inject(NE),te=oc}catch{}}return Ml.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=R0,c=C0,m=w0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError)),n=Av(t,1,!1,null,null,a,r,null,u,c,m,Fv),t[R]=n.current,sd(t),new wd(n)},Ml.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",c=R0,m=C0,A=w0,F=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(m=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=Av(t,1,!0,n,a??null,r,u,F,c,m,A,Fv),n.context=Rv(null),a=n.current,r=mi(),r=Do(r),u=is(r),u.callback=null,as(a,u,r),a=r,n.current.lanes=a,Ya(n,a),la(n),t[R]=n.current,sd(t),new rc(n)},Ml.version="19.3.1",Ml}var Zv;function GE(){if(Zv)return Ud.exports;Zv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ud.exports=HE(),Ud.exports}var VE=GE();const Sm="187",_o={ROTATE:0,DOLLY:1,PAN:2},mo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},XE=0,Kv=1,kE=2,Ic=1,qE=2,wl=3,rr=0,ri=1,ha=2,vo=0,Ul=1,Sp=2,Qv=3,Jv=4,sx=5,ir=100,WE=101,YE=102,ZE=103,KE=104,QE=200,xp=201,JE=202,jE=203,rx=204,Wc=205,$E=206,tT=207,eT=208,nT=209,iT=210,aT=211,sT=212,rT=213,oT=214,Mp=0,yp=1,Ep=2,Ll=3,Tp=4,bp=5,Ap=6,Rp=7,ox=0,lT=1,uT=2,Ha=0,lx=1,ux=2,cx=3,fx=4,hx=5,dx=6,px=7,mx=300,xo=301,Ol=302,Id=303,Fd=304,Cp=1e3,Ki=1001,wp=1002,Bn=1003,cT=1004,lc=1005,Qn=1006,zd=1007,Ba=1008,Li=1009,gx=1010,_x=1011,Pl=1012,xm=1013,ma=1014,Qi=1015,ga=1016,Mm=1017,ym=1018,Mo=1020,vx=35902,Sx=35899,xx=1021,Mx=1022,da=1023,ws=1026,Rs=1027,Em=1028,Tm=1029,or=1030,bm=1031,Am=1033,Fc=33776,zc=33777,Bc=33778,Hc=33779,Dp=35840,Np=35841,Up=35842,Lp=35843,Op=36196,Pp=37492,Ip=37496,Fp=37488,zp=37489,Yc=37490,Bp=37491,Hp=37808,Gp=37809,Vp=37810,Xp=37811,kp=37812,qp=37813,Wp=37814,Yp=37815,Zp=37816,Kp=37817,Qp=37818,Jp=37819,jp=37820,$p=37821,tm=36492,em=36494,nm=36495,im=36283,am=36284,Zc=36285,sm=36286,fT=3200,jv=0,hT=1,za="",Ui="srgb",Kc="srgb-linear",Qc="linear",qe="srgb",Bd=7680,dT=519,pT=512,mT=513,gT=514,yx=515,_T=516,vT=517,Ex=518,Tx=519,bx=35044,$v="300 es",Ji=2e3,Jc=2001;function ST(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function jc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function xT(){const o=jc("canvas");return o.style.display="block",o}const tS={};function eS(...o){const e="THREE."+o.shift();console.log(e,...o)}function Ax(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function oe(...o){o=Ax(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Ie(...o){o=Ax(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function Gc(...o){const e=o.join(" ");e in tS||(tS[e]=!0,oe(...o))}function MT(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const yT={[Mp]:Mp,[Ep]:Ap,[Tp]:Tp,[Ll]:bp,[yp]:yp,[Ap]:Ep,[Rp]:Rp,[bp]:Ll};class Ds{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vc=Math.PI/180,rm=180/Math.PI;function Fl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]).toLowerCase()}function Ee(o,e,i){return Math.max(e,Math.min(i,o))}function ET(o,e){return(o%e+e)%e}function Hd(o,e,i){return(1-i)*o+i*e}function TT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Rm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bT(o,e){if(e.constructor===Float32Array)return o;const i=Rm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function AT(o,e){if(e.constructor===Float32Array)return o;const i=Rm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const RT={DEG2RAD:Vc},Lm=class Lm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ee(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*l+e.x,this.y=f*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lm.prototype.isVector2=!0;let me=Lm;class Si{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,h,d){let g=s[l+0],p=s[l+1],v=s[l+2],_=s[l+3],S=f[h+0],E=f[h+1],b=f[h+2],N=f[h+3];if(_!==N||g!==S||p!==E||v!==b){let x=g*S+p*E+v*b+_*N;x<0&&(S=-S,E=-E,b=-b,N=-N,x=-x);let M=1-d;if(x<.9995){const U=Math.acos(x),L=Math.sin(U);M=Math.sin(M*U)/L,d=Math.sin(d*U)/L,g=g*M+S*d,p=p*M+E*d,v=v*M+b*d,_=_*M+N*d}else{g=g*M+S*d,p=p*M+E*d,v=v*M+b*d,_=_*M+N*d;const U=1/Math.sqrt(g*g+p*p+v*v+_*_);g*=U,p*=U,v*=U,_*=U}}e[i]=g,e[i+1]=p,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,s,l,f,h){const d=s[l],g=s[l+1],p=s[l+2],v=s[l+3],_=f[h],S=f[h+1],E=f[h+2],b=f[h+3];return e[i]=d*b+v*_+g*E-p*S,e[i+1]=g*b+v*S+p*_-d*E,e[i+2]=p*b+v*E+d*S-g*_,e[i+3]=v*b-d*_-g*S-p*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,g=Math.sin,p=d(s/2),v=d(l/2),_=d(f/2),S=g(s/2),E=g(l/2),b=g(f/2);switch(h){case"XYZ":this._x=S*v*_+p*E*b,this._y=p*E*_-S*v*b,this._z=p*v*b+S*E*_,this._w=p*v*_-S*E*b;break;case"YXZ":this._x=S*v*_+p*E*b,this._y=p*E*_-S*v*b,this._z=p*v*b-S*E*_,this._w=p*v*_+S*E*b;break;case"ZXY":this._x=S*v*_-p*E*b,this._y=p*E*_+S*v*b,this._z=p*v*b+S*E*_,this._w=p*v*_-S*E*b;break;case"ZYX":this._x=S*v*_-p*E*b,this._y=p*E*_+S*v*b,this._z=p*v*b-S*E*_,this._w=p*v*_+S*E*b;break;case"YZX":this._x=S*v*_+p*E*b,this._y=p*E*_+S*v*b,this._z=p*v*b-S*E*_,this._w=p*v*_-S*E*b;break;case"XZY":this._x=S*v*_-p*E*b,this._y=p*E*_-S*v*b,this._z=p*v*b+S*E*_,this._w=p*v*_+S*E*b;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],h=i[1],d=i[5],g=i[9],p=i[2],v=i[6],_=i[10],S=s+d+_;if(S>0){const E=.5/Math.sqrt(S+1);this._w=.25/E,this._x=(v-g)*E,this._y=(f-p)*E,this._z=(h-l)*E}else if(s>d&&s>_){const E=2*Math.sqrt(1+s-d-_);this._w=(v-g)/E,this._x=.25*E,this._y=(l+h)/E,this._z=(f+p)/E}else if(d>_){const E=2*Math.sqrt(1+d-s-_);this._w=(f-p)/E,this._x=(l+h)/E,this._y=.25*E,this._z=(g+v)/E}else{const E=2*Math.sqrt(1+_-s-d);this._w=(h-l)/E,this._x=(f+p)/E,this._y=(g+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,h=e._w,d=i._x,g=i._y,p=i._z,v=i._w;return this._x=s*v+h*d+l*p-f*g,this._y=l*v+h*g+f*d-s*p,this._z=f*v+h*p+s*g-l*d,this._w=h*v-s*d-l*g-f*p,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(s=-s,l=-l,f=-f,h=-h,d=-d);let g=1-i;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);g=Math.sin(g*p)/v,i=Math.sin(i*p)/v,this._x=this._x*g+s*i,this._y=this._y*g+l*i,this._z=this._z*g+f*i,this._w=this._w*g+h*i,this._onChangeCallback()}else this._x=this._x*g+s*i,this._y=this._y*g+l*i,this._z=this._z*g+f*i,this._w=this._w*g+h*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Om=class Om{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(nS.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(nS.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,h=e.y,d=e.z,g=e.w,p=2*(h*l-d*s),v=2*(d*i-f*l),_=2*(f*s-h*i);return this.x=i+g*p+h*_-d*v,this.y=s+g*v+d*p-f*_,this.z=l+g*_+f*v-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,h=i.x,d=i.y,g=i.z;return this.x=l*g-f*d,this.y=f*h-s*g,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Gd.copy(this).projectOnVector(e),this.sub(Gd)}reflect(e){return this.sub(Gd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ee(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Om.prototype.isVector3=!0;let j=Om;const Gd=new j,nS=new Si,Pm=class Pm{constructor(e,i,s,l,f,h,d,g,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,g,p)}set(e,i,s,l,f,h,d,g,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=g,v[6]=s,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[3],g=s[6],p=s[1],v=s[4],_=s[7],S=s[2],E=s[5],b=s[8],N=l[0],x=l[3],M=l[6],U=l[1],L=l[4],D=l[7],I=l[2],P=l[5],y=l[8];return f[0]=h*N+d*U+g*I,f[3]=h*x+d*L+g*P,f[6]=h*M+d*D+g*y,f[1]=p*N+v*U+_*I,f[4]=p*x+v*L+_*P,f[7]=p*M+v*D+_*y,f[2]=S*N+E*U+b*I,f[5]=S*x+E*L+b*P,f[8]=S*M+E*D+b*y,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8];return i*h*v-i*d*p-s*f*v+s*d*g+l*f*p-l*h*g}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8],_=v*h-d*p,S=d*g-v*f,E=p*f-h*g,b=i*_+s*S+l*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const N=1/b;return e[0]=_*N,e[1]=(l*p-v*s)*N,e[2]=(d*s-l*h)*N,e[3]=S*N,e[4]=(v*i-l*g)*N,e[5]=(l*f-d*i)*N,e[6]=E*N,e[7]=(s*g-p*i)*N,e[8]=(h*i-s*f)*N,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,h,d){const g=Math.cos(f),p=Math.sin(f);return this.set(s*g,s*p,-s*(g*h+p*d)+h+e,-l*p,l*g,-l*(-p*h+g*d)+d+i,0,0,1),this}scale(e,i){return Gc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vd.makeScale(e,i)),this}rotate(e){return Gc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vd.makeRotation(-e)),this}translate(e,i){return Gc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pm.prototype.isMatrix3=!0;let ue=Pm;const Vd=new ue,iS=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),aS=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function CT(){const o={enabled:!0,workingColorSpace:Kc,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===qe&&(l.r=Ga(l.r),l.g=Ga(l.g),l.b=Ga(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===qe&&(l.r=So(l.r),l.g=So(l.g),l.b=So(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===za?Qc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Kc]:{primaries:e,whitePoint:s,transfer:Qc,toXYZ:iS,fromXYZ:aS,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:e,whitePoint:s,transfer:qe,toXYZ:iS,fromXYZ:aS,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),o}const Re=CT();function Ga(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function So(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let to;class wT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{to===void 0&&(to=jc("canvas")),to.width=e.width,to.height=e.height;const l=to.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=to}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=jc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=Ga(f[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ga(i[s]/255)*255):i[s]=Ga(i[s]);return{data:i,width:e.width,height:e.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let DT=0;class Cm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:DT++}),this.uuid=Fl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Xd(l[h].image)):f.push(Xd(l[h]))}else f=Xd(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Xd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?wT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}let NT=0;const kd=new j;class kn extends Ds{constructor(e=kn.DEFAULT_IMAGE,i=kn.DEFAULT_MAPPING,s=Ki,l=Ki,f=Qn,h=Ba,d=da,g=Li,p=kn.DEFAULT_ANISOTROPY,v=za){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:NT++}),this.uuid=Fl(),this.name="",this.source=new Cm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=g,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kd).x}get height(){return this.source.getSize(kd).y}get depth(){return this.source.getSize(kd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){oe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){oe(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cp:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case wp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cp:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case wp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=mx;kn.DEFAULT_ANISOTROPY=1;const Im=class Im{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const g=e.elements,p=g[0],v=g[4],_=g[8],S=g[1],E=g[5],b=g[9],N=g[2],x=g[6],M=g[10];if(Math.abs(v-S)<.01&&Math.abs(_-N)<.01&&Math.abs(b-x)<.01){if(Math.abs(v+S)<.1&&Math.abs(_+N)<.1&&Math.abs(b+x)<.1&&Math.abs(p+E+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(p+1)/2,D=(E+1)/2,I=(M+1)/2,P=(v+S)/4,y=(_+N)/4,w=(b+x)/4;return L>D&&L>I?L<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(L),l=P/s,f=y/s):D>I?D<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(D),s=P/l,f=w/l):I<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(I),s=y/f,l=w/f),this.set(s,l,f,i),this}let U=Math.sqrt((x-b)*(x-b)+(_-N)*(_-N)+(S-v)*(S-v));return Math.abs(U)<.001&&(U=1),this.x=(x-b)/U,this.y=(_-N)/U,this.z=(S-v)/U,this.w=Math.acos((p+E+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this.w=Ee(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this.w=Ee(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Im.prototype.isVector4=!0;let ln=Im;class UT extends Ds{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new ln(0,0,e,i),this.scissorTest=!1,this.viewport=new ln(0,0,e,i),this.textures=[];const l=s.count;for(let f=0;f<l;f++)this.textures[f]=new kn({width:e,height:i,depth:s.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Cm(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pa extends UT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Rx extends kn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class LT extends kn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const nf=class nf{constructor(e,i,s,l,f,h,d,g,p,v,_,S,E,b,N,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,g,p,v,_,S,E,b,N,x)}set(e,i,s,l,f,h,d,g,p,v,_,S,E,b,N,x){const M=this.elements;return M[0]=e,M[4]=i,M[8]=s,M[12]=l,M[1]=f,M[5]=h,M[9]=d,M[13]=g,M[2]=p,M[6]=v,M[10]=_,M[14]=S,M[3]=E,M[7]=b,M[11]=N,M[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nf().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/eo.setFromMatrixColumn(e,0).length(),f=1/eo.setFromMatrixColumn(e,1).length(),h=1/eo.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),g=Math.cos(l),p=Math.sin(l),v=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const S=h*v,E=h*_,b=d*v,N=d*_;i[0]=g*v,i[4]=-g*_,i[8]=p,i[1]=E+b*p,i[5]=S-N*p,i[9]=-d*g,i[2]=N-S*p,i[6]=b+E*p,i[10]=h*g}else if(e.order==="YXZ"){const S=g*v,E=g*_,b=p*v,N=p*_;i[0]=S+N*d,i[4]=b*d-E,i[8]=h*p,i[1]=h*_,i[5]=h*v,i[9]=-d,i[2]=E*d-b,i[6]=N+S*d,i[10]=h*g}else if(e.order==="ZXY"){const S=g*v,E=g*_,b=p*v,N=p*_;i[0]=S-N*d,i[4]=-h*_,i[8]=b+E*d,i[1]=E+b*d,i[5]=h*v,i[9]=N-S*d,i[2]=-h*p,i[6]=d,i[10]=h*g}else if(e.order==="ZYX"){const S=h*v,E=h*_,b=d*v,N=d*_;i[0]=g*v,i[4]=b*p-E,i[8]=S*p+N,i[1]=g*_,i[5]=N*p+S,i[9]=E*p-b,i[2]=-p,i[6]=d*g,i[10]=h*g}else if(e.order==="YZX"){const S=h*g,E=h*p,b=d*g,N=d*p;i[0]=g*v,i[4]=N-S*_,i[8]=b*_+E,i[1]=_,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=E*_+b,i[10]=S-N*_}else if(e.order==="XZY"){const S=h*g,E=h*p,b=d*g,N=d*p;i[0]=g*v,i[4]=-_,i[8]=p*v,i[1]=S*_+N,i[5]=h*v,i[9]=E*_-b,i[2]=b*_-E,i[6]=d*v,i[10]=N*_+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(OT,e,PT)}lookAt(e,i,s){const l=this.elements;return _i.subVectors(e,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Ms.crossVectors(s,_i),Ms.lengthSq()===0&&(Math.abs(s.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Ms.crossVectors(s,_i)),Ms.normalize(),uc.crossVectors(_i,Ms),l[0]=Ms.x,l[4]=uc.x,l[8]=_i.x,l[1]=Ms.y,l[5]=uc.y,l[9]=_i.y,l[2]=Ms.z,l[6]=uc.z,l[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[4],g=s[8],p=s[12],v=s[1],_=s[5],S=s[9],E=s[13],b=s[2],N=s[6],x=s[10],M=s[14],U=s[3],L=s[7],D=s[11],I=s[15],P=l[0],y=l[4],w=l[8],J=l[12],B=l[1],k=l[5],nt=l[9],st=l[13],H=l[2],$=l[6],q=l[10],X=l[14],ut=l[3],tt=l[7],ft=l[11],xt=l[15];return f[0]=h*P+d*B+g*H+p*ut,f[4]=h*y+d*k+g*$+p*tt,f[8]=h*w+d*nt+g*q+p*ft,f[12]=h*J+d*st+g*X+p*xt,f[1]=v*P+_*B+S*H+E*ut,f[5]=v*y+_*k+S*$+E*tt,f[9]=v*w+_*nt+S*q+E*ft,f[13]=v*J+_*st+S*X+E*xt,f[2]=b*P+N*B+x*H+M*ut,f[6]=b*y+N*k+x*$+M*tt,f[10]=b*w+N*nt+x*q+M*ft,f[14]=b*J+N*st+x*X+M*xt,f[3]=U*P+L*B+D*H+I*ut,f[7]=U*y+L*k+D*$+I*tt,f[11]=U*w+L*nt+D*q+I*ft,f[15]=U*J+L*st+D*X+I*xt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],h=e[1],d=e[5],g=e[9],p=e[13],v=e[2],_=e[6],S=e[10],E=e[14],b=e[3],N=e[7],x=e[11],M=e[15],U=g*E-p*S,L=d*E-p*_,D=d*S-g*_,I=h*E-p*v,P=h*S-g*v,y=h*_-d*v;return i*(N*U-x*L+M*D)-s*(b*U-x*I+M*P)+l*(b*L-N*I+M*y)-f*(b*D-N*P+x*y)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[1],h=e[5],d=e[9],g=e[2],p=e[6],v=e[10];return i*(h*v-d*p)-s*(f*v-d*g)+l*(f*p-h*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8],_=e[9],S=e[10],E=e[11],b=e[12],N=e[13],x=e[14],M=e[15],U=i*d-s*h,L=i*g-l*h,D=i*p-f*h,I=s*g-l*d,P=s*p-f*d,y=l*p-f*g,w=v*N-_*b,J=v*x-S*b,B=v*M-E*b,k=_*x-S*N,nt=_*M-E*N,st=S*M-E*x,H=U*st-L*nt+D*k+I*B-P*J+y*w;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/H;return e[0]=(d*st-g*nt+p*k)*$,e[1]=(l*nt-s*st-f*k)*$,e[2]=(N*y-x*P+M*I)*$,e[3]=(S*P-_*y-E*I)*$,e[4]=(g*B-h*st-p*J)*$,e[5]=(i*st-l*B+f*J)*$,e[6]=(x*D-b*y-M*L)*$,e[7]=(v*y-S*D+E*L)*$,e[8]=(h*nt-d*B+p*w)*$,e[9]=(s*B-i*nt-f*w)*$,e[10]=(b*P-N*D+M*U)*$,e[11]=(_*D-v*P-E*U)*$,e[12]=(d*J-h*k-g*w)*$,e[13]=(i*k-s*J+l*w)*$,e[14]=(N*L-b*I-x*U)*$,e[15]=(v*I-_*L+S*U)*$,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,h=e.x,d=e.y,g=e.z,p=f*h,v=f*d;return this.set(p*h+s,p*d-l*g,p*g+l*d,0,p*d+l*g,v*d+s,v*g-l*h,0,p*g-l*d,v*g+l*h,f*g*g+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,h){return this.set(1,s,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,h=i._y,d=i._z,g=i._w,p=f+f,v=h+h,_=d+d,S=f*p,E=f*v,b=f*_,N=h*v,x=h*_,M=d*_,U=g*p,L=g*v,D=g*_,I=s.x,P=s.y,y=s.z;return l[0]=(1-(N+M))*I,l[1]=(E+D)*I,l[2]=(b-L)*I,l[3]=0,l[4]=(E-D)*P,l[5]=(1-(S+M))*P,l[6]=(x+U)*P,l[7]=0,l[8]=(b+L)*y,l[9]=(x-U)*y,l[10]=(1-(S+N))*y,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const f=this.determinantAffine();if(f===0)return s.set(1,1,1),i.identity(),this;let h=eo.set(l[0],l[1],l[2]).length();const d=eo.set(l[4],l[5],l[6]).length(),g=eo.set(l[8],l[9],l[10]).length();f<0&&(h=-h),Xi.copy(this);const p=1/h,v=1/d,_=1/g;return Xi.elements[0]*=p,Xi.elements[1]*=p,Xi.elements[2]*=p,Xi.elements[4]*=v,Xi.elements[5]*=v,Xi.elements[6]*=v,Xi.elements[8]*=_,Xi.elements[9]*=_,Xi.elements[10]*=_,i.setFromRotationMatrix(Xi),s.x=h,s.y=d,s.z=g,this}makePerspective(e,i,s,l,f,h,d=Ji,g=!1){const p=this.elements,v=2*f/(i-e),_=2*f/(s-l),S=(i+e)/(i-e),E=(s+l)/(s-l);let b,N;if(g)b=f/(h-f),N=h*f/(h-f);else if(d===Ji)b=-(h+f)/(h-f),N=-2*h*f/(h-f);else if(d===Jc)b=-h/(h-f),N=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=_,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=N,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,h,d=Ji,g=!1){const p=this.elements,v=2/(i-e),_=2/(s-l),S=-(i+e)/(i-e),E=-(s+l)/(s-l);let b,N;if(g)b=1/(h-f),N=h/(h-f);else if(d===Ji)b=-2/(h-f),N=-(h+f)/(h-f);else if(d===Jc)b=-1/(h-f),N=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=S,p[1]=0,p[5]=_,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=b,p[14]=N,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};nf.prototype.isMatrix4=!0;let $e=nf;const eo=new j,Xi=new $e,OT=new j(0,0,0),PT=new j(1,1,1),Ms=new j,uc=new j,_i=new j,sS=new $e,rS=new Si;class lr{constructor(e=0,i=0,s=0,l=lr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],g=l[1],p=l[5],v=l[9],_=l[2],S=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(g,p)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ee(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(S,E),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Ee(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,E),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return sS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sS,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return rS.setFromEuler(this),this.setFromQuaternion(rS,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}lr.DEFAULT_ORDER="XYZ";class Cx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let IT=0;const oS=new j,no=new Si,Ua=new $e,cc=new j,yl=new j,FT=new j,zT=new Si,lS=new j(1,0,0),uS=new j(0,1,0),cS=new j(0,0,1),fS={type:"added"},BT={type:"removed"},io={type:"childadded",child:null},qd={type:"childremoved",child:null};class oi extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:IT++}),this.uuid=Fl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oi.DEFAULT_UP.clone();const e=new j,i=new lr,s=new Si,l=new j(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new $e},normalMatrix:{value:new ue}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=oi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return no.setFromAxisAngle(e,i),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,i){return no.setFromAxisAngle(e,i),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(lS,e)}rotateY(e){return this.rotateOnAxis(uS,e)}rotateZ(e){return this.rotateOnAxis(cS,e)}translateOnAxis(e,i){return oS.copy(e).applyQuaternion(this.quaternion),this.position.add(oS.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(lS,e)}translateY(e){return this.translateOnAxis(uS,e)}translateZ(e){return this.translateOnAxis(cS,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ua.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?cc.copy(e):cc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),yl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ua.lookAt(yl,cc,this.up):Ua.lookAt(cc,yl,this.up),this.quaternion.setFromRotationMatrix(Ua),l&&(Ua.extractRotation(l.matrixWorld),no.setFromRotationMatrix(Ua),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fS),io.child=e,this.dispatchEvent(io),io.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(BT),qd.child=e,this.dispatchEvent(qd),qd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ua.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ua.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ua),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fS),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,e,FT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,zT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*s-f[8]*l,f[13]+=s-f[1]*i-f[5]*s-f[9]*l,f[14]+=l-f[2]*i-f[6]*s-f[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const f=this.children;for(let h=0,d=f.length;h<d;h++)f[h].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let p=0,v=g.length;p<v;p++){const _=g[p];f(e.shapes,_)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,p=this.material.length;g<p;g++)d.push(f(e.materials,this.material[g]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];l.animations.push(f(e.animations,g))}}if(i){const d=h(e.geometries),g=h(e.materials),p=h(e.textures),v=h(e.images),_=h(e.shapes),S=h(e.skeletons),E=h(e.animations),b=h(e.nodes);d.length>0&&(s.geometries=d),g.length>0&&(s.materials=g),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),_.length>0&&(s.shapes=_),S.length>0&&(s.skeletons=S),E.length>0&&(s.animations=E),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const g=[];for(const p in d){const v=d[p];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}oi.DEFAULT_UP=new j(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Dl extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const HT={type:"move"};class Wd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,h=null;const d=this._targetRay,g=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const N of e.hand.values()){const x=i.getJointPose(N,s),M=this._getHandJoint(p,N);x!==null&&(M.matrix.fromArray(x.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=x.radius),M.visible=x!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],S=v.position.distanceTo(_.position),E=.02,b=.005;p.inputState.pinching&&S>E+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&S<=E-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1,g.eventsEnabled&&g.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(HT)))}return d!==null&&(d.visible=l!==null),g!==null&&(g.visible=f!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Dl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const wx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},fc={h:0,s:0,l:0};function Yd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ue{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Re.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Re.workingColorSpace){return this.r=e,this.g=i,this.b=s,Re.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Re.workingColorSpace){if(e=ET(e,1),i=Ee(i,0,1),s=Ee(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=Yd(h,f,e+1/3),this.g=Yd(h,f,e),this.b=Yd(h,f,e-1/3)}return Re.colorSpaceToWorking(this,l),this}setStyle(e,i=Ui){function s(f){f!==void 0&&parseFloat(f)<1&&oe("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:oe("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ui){const s=wx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ga(e.r),this.g=Ga(e.g),this.b=Ga(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ui){return Re.workingToColorSpace(Xn.copy(this),e),Math.round(Ee(Xn.r*255,0,255))*65536+Math.round(Ee(Xn.g*255,0,255))*256+Math.round(Ee(Xn.b*255,0,255))}getHexString(e=Ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Re.workingColorSpace){Re.workingToColorSpace(Xn.copy(this),i);const s=Xn.r,l=Xn.g,f=Xn.b,h=Math.max(s,l,f),d=Math.min(s,l,f);let g,p;const v=(d+h)/2;if(d===h)g=0,p=0;else{const _=h-d;switch(p=v<=.5?_/(h+d):_/(2-h-d),h){case s:g=(l-f)/_+(l<f?6:0);break;case l:g=(f-s)/_+2;break;case f:g=(s-l)/_+4;break}g/=6}return e.h=g,e.s=p,e.l=v,e}getRGB(e,i=Re.workingColorSpace){return Re.workingToColorSpace(Xn.copy(this),i),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Ui){Re.workingToColorSpace(Xn.copy(this),e);const i=Xn.r,s=Xn.g,l=Xn.b;return e!==Ui?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+i,ys.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ys),e.getHSL(fc);const s=Hd(ys.h,fc.h,i),l=Hd(ys.s,fc.s,i),f=Hd(ys.l,fc.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new Ue;Ue.NAMES=wx;class GT extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lr,this.environmentIntensity=1,this.environmentRotation=new lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const ki=new j,La=new j,Zd=new j,Oa=new j,ao=new j,so=new j,hS=new j,Kd=new j,Qd=new j,Jd=new j,jd=new ln,$d=new ln,tp=new ln;class Zi{constructor(e=new j,i=new j,s=new j){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),ki.subVectors(e,i),l.cross(ki);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){ki.subVectors(l,i),La.subVectors(s,i),Zd.subVectors(e,i);const h=ki.dot(ki),d=ki.dot(La),g=ki.dot(Zd),p=La.dot(La),v=La.dot(Zd),_=h*p-d*d;if(_===0)return f.set(0,0,0),null;const S=1/_,E=(p*g-d*v)*S,b=(h*v-d*g)*S;return f.set(1-E-b,b,E)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Oa)===null?!1:Oa.x>=0&&Oa.y>=0&&Oa.x+Oa.y<=1}static getInterpolation(e,i,s,l,f,h,d,g){return this.getBarycoord(e,i,s,l,Oa)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,Oa.x),g.addScaledVector(h,Oa.y),g.addScaledVector(d,Oa.z),g)}static getInterpolatedAttribute(e,i,s,l,f,h){return jd.setScalar(0),$d.setScalar(0),tp.setScalar(0),jd.fromBufferAttribute(e,i),$d.fromBufferAttribute(e,s),tp.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(jd,f.x),h.addScaledVector($d,f.y),h.addScaledVector(tp,f.z),h}static isFrontFacing(e,i,s,l){return ki.subVectors(s,i),La.subVectors(e,i),ki.cross(La).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),La.subVectors(this.a,this.b),ki.cross(La).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Zi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Zi.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let h,d;ao.subVectors(l,s),so.subVectors(f,s),Kd.subVectors(e,s);const g=ao.dot(Kd),p=so.dot(Kd);if(g<=0&&p<=0)return i.copy(s);Qd.subVectors(e,l);const v=ao.dot(Qd),_=so.dot(Qd);if(v>=0&&_<=v)return i.copy(l);const S=g*_-v*p;if(S<=0&&g>=0&&v<=0&&g-v>0)return h=g/(g-v),i.copy(s).addScaledVector(ao,h);Jd.subVectors(e,f);const E=ao.dot(Jd),b=so.dot(Jd);if(b>=0&&E<=b)return i.copy(f);const N=E*p-g*b;if(N<=0&&p>=0&&b<=0)return d=p/(p-b),i.copy(s).addScaledVector(so,d);const x=v*b-E*_;if(x<=0&&_-v>=0&&E-b>=0)return hS.subVectors(f,l),d=(_-v)/(_-v+(E-b)),i.copy(l).addScaledVector(hS,d);const M=1/(x+N+S);return h=N*M,d=S*M,i.copy(s).addScaledVector(ao,h).addScaledVector(so,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ur{constructor(e=new j(1/0,1/0,1/0),i=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(qi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(qi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=qi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,qi):qi.fromBufferAttribute(f,h),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),hc.copy(s.boundingBox)),hc.applyMatrix4(e.matrixWorld),this.union(hc)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(El),dc.subVectors(this.max,El),ro.subVectors(e.a,El),oo.subVectors(e.b,El),lo.subVectors(e.c,El),Es.subVectors(oo,ro),Ts.subVectors(lo,oo),$s.subVectors(ro,lo);let i=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-$s.z,$s.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,$s.z,0,-$s.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-$s.y,$s.x,0];return!ep(i,ro,oo,lo,dc)||(i=[1,0,0,0,1,0,0,0,1],!ep(i,ro,oo,lo,dc))?!1:(pc.crossVectors(Es,Ts),i=[pc.x,pc.y,pc.z],ep(i,ro,oo,lo,dc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Pa=[new j,new j,new j,new j,new j,new j,new j,new j],qi=new j,hc=new ur,ro=new j,oo=new j,lo=new j,Es=new j,Ts=new j,$s=new j,El=new j,dc=new j,pc=new j,tr=new j;function ep(o,e,i,s,l){for(let f=0,h=o.length-3;f<=h;f+=3){tr.fromArray(o,f);const d=l.x*Math.abs(tr.x)+l.y*Math.abs(tr.y)+l.z*Math.abs(tr.z),g=e.dot(tr),p=i.dot(tr),v=s.dot(tr);if(Math.max(-Math.max(g,p,v),Math.min(g,p,v))>d)return!1}return!0}const Sn=new j,mc=new me;let VT=0;class Oi extends Ds{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:VT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=bx,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=e!==void 0?Rm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)mc.fromBufferAttribute(this,i),mc.applyMatrix3(e),this.setXY(i,mc.x,mc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix3(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix4(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyNormalMatrix(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.transformDirection(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):bT(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):AT(e,this.array)}}class Dx extends Oi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Nx extends Oi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Va extends Oi{constructor(e,i,s){super(new Float32Array(e),i,s)}}const XT=new ur,Tl=new j,np=new j;class bo{constructor(e=new j,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):XT.setFromPoints(e).getCenter(s);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tl.subVectors(e,this.center);const i=Tl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Tl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(np.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tl.copy(e.center).add(np)),this.expandByPoint(Tl.copy(e.center).sub(np))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let kT=0;const Ni=new $e,ip=new oi,uo=new j,vi=new ur,bl=new ur,wn=new j;class qa extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kT++}),this.uuid=Fl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ST(e)?Nx:Dx)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ue().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,i,s){return Ni.makeTranslation(e,i,s),this.applyMatrix4(Ni),this}scale(e,i,s){return Ni.makeScale(e,i,s),this.applyMatrix4(Ni),this}lookAt(e){return ip.lookAt(e),ip.updateMatrix(),this.applyMatrix4(ip.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Va(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ur);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];vi.setFromBufferAttribute(f),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bo);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const s=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];bl.setFromBufferAttribute(d),this.morphTargetsRelative?(wn.addVectors(vi.min,bl.min),vi.expandByPoint(wn),wn.addVectors(vi.max,bl.max),vi.expandByPoint(wn)):(vi.expandByPoint(bl.min),vi.expandByPoint(bl.max))}vi.getCenter(s);let l=0;for(let f=0,h=e.count;f<h;f++)wn.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(wn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],g=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)wn.fromBufferAttribute(d,p),g&&(uo.fromBufferAttribute(e,p),wn.add(uo)),l=Math.max(l,s.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new Oi(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],g=[],p=new Uint8Array(s.count);for(let J=0;J<s.count;J++)d[J]=new j,g[J]=new j;const v=new j,_=new j,S=new j,E=new me,b=new me,N=new me,x=new j,M=new j;function U(J,B,k){p[J]=p[B]=p[k]=1,v.fromBufferAttribute(s,J),_.fromBufferAttribute(s,B),S.fromBufferAttribute(s,k),E.fromBufferAttribute(f,J),b.fromBufferAttribute(f,B),N.fromBufferAttribute(f,k),_.sub(v),S.sub(v),b.sub(E),N.sub(E);const nt=1/(b.x*N.y-N.x*b.y);isFinite(nt)&&(x.copy(_).multiplyScalar(N.y).addScaledVector(S,-b.y).multiplyScalar(nt),M.copy(S).multiplyScalar(b.x).addScaledVector(_,-N.x).multiplyScalar(nt),d[J].add(x),d[B].add(x),d[k].add(x),g[J].add(M),g[B].add(M),g[k].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let J=0,B=L.length;J<B;++J){const k=L[J],nt=k.start,st=k.count;for(let H=nt,$=nt+st;H<$;H+=3)U(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const D=new j,I=new j,P=new j,y=new j;function w(J){P.fromBufferAttribute(l,J),y.copy(P);const B=d[J];D.copy(B),D.sub(P.multiplyScalar(P.dot(B))).normalize(),I.crossVectors(y,B);const nt=I.dot(g[J])<0?-1:1;h.setXYZW(J,D.x,D.y,D.z,nt)}for(let J=0,B=s.count;J<B;++J)p[J]&&w(J);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Oi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,E=s.count;S<E;S++)s.setXYZ(S,0,0,0);const l=new j,f=new j,h=new j,d=new j,g=new j,p=new j,v=new j,_=new j;if(e)for(let S=0,E=e.count;S<E;S+=3){const b=e.getX(S+0),N=e.getX(S+1),x=e.getX(S+2);l.fromBufferAttribute(i,b),f.fromBufferAttribute(i,N),h.fromBufferAttribute(i,x),v.subVectors(h,f),_.subVectors(l,f),v.cross(_),d.fromBufferAttribute(s,b),g.fromBufferAttribute(s,N),p.fromBufferAttribute(s,x),d.add(v),g.add(v),p.add(v),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(N,g.x,g.y,g.z),s.setXYZ(x,p.x,p.y,p.z)}else for(let S=0,E=i.count;S<E;S+=3)l.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),_.subVectors(l,f),v.cross(_),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)wn.fromBufferAttribute(e,i),wn.normalize(),e.setXYZ(i,wn.x,wn.y,wn.z)}toNonIndexed(){function e(d,g){const p=d.array,v=d.itemSize,_=d.normalized,S=new p.constructor(g.length*v);let E=0,b=0;for(let N=0,x=g.length;N<x;N++){d.isInterleavedBufferAttribute?E=g[N]*d.data.stride+d.offset:E=g[N]*v;for(let M=0;M<v;M++)S[b++]=p[E++]}return new Oi(S,v,_)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new qa,s=this.index.array,l=this.attributes;for(const d in l){const g=l[d],p=e(g,s);i.setAttribute(d,p)}const f=this.morphAttributes;for(const d in f){const g=[],p=f[d];for(let v=0,_=p.length;v<_;v++){const S=p[v],E=e(S,s);g.push(E)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const g=this.parameters;for(const p in g)g[p]!==void 0&&(e[p]=g[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const g in s){const p=s[g];e.data.attributes[g]=p.toJSON(e.data)}const l={};let f=!1;for(const g in this.morphAttributes){const p=this.morphAttributes[g],v=[];for(let _=0,S=p.length;_<S;_++){const E=p[_];v.push(E.toJSON(e.data))}v.length>0&&(l[g]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const f=e.morphAttributes;for(const p in f){const v=[],_=f[p];for(let S=0,E=_.length;S<E;S++)v.push(_[S].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,v=h.length;p<v;p++){const _=h[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ap=new j,qT=new j,WT=new ue;class Fa{constructor(e=new j(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=ap.subVectors(s,i).cross(qT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(ap),f=this.normal.dot(l);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const h=-(e.start.dot(this.normal)+this.constant)/f;return s===!0&&(h<0||h>1)?null:i.copy(e.start).addScaledVector(l,h)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||WT.getNormalMatrix(e),l=this.coplanarPoint(ap).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let YT=0;class zl extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:YT++}),this.uuid=Fl(),this.name="",this.type="Material",this.blending=Ul,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rx,this.blendDst=Wc,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ll,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dT,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bd,this.stencilZFail=Bd,this.stencilZPass=Bd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){oe(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){oe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const h=[];for(const d in f){const g=f[d];delete g.metadata,h.push(g)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Fa().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new me().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ia=new j,sp=new j,gc=new j,_c=new j;class wm{constructor(e=new j,i=new j(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ia)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ia.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ia.copy(this.origin).addScaledVector(this.direction,i),Ia.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){sp.copy(e).add(i).multiplyScalar(.5),gc.copy(i).sub(e).normalize(),_c.copy(this.origin).sub(sp);const f=e.distanceTo(i)*.5,h=-this.direction.dot(gc),d=_c.dot(this.direction),g=-_c.dot(gc),p=_c.lengthSq(),v=Math.abs(1-h*h);let _,S,E,b;if(v>0)if(_=h*g-d,S=h*d-g,b=f*v,_>=0)if(S>=-b)if(S<=b){const N=1/v;_*=N,S*=N,E=_*(_+h*S+2*d)+S*(h*_+S+2*g)+p}else S=f,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*g)+p;else S=-f,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*g)+p;else S<=-b?(_=Math.max(0,-(-h*f+d)),S=_>0?-f:Math.min(Math.max(-f,-g),f),E=-_*_+S*(S+2*g)+p):S<=b?(_=0,S=Math.min(Math.max(-f,-g),f),E=S*(S+2*g)+p):(_=Math.max(0,-(h*f+d)),S=_>0?f:Math.min(Math.max(-f,-g),f),E=-_*_+S*(S+2*g)+p);else S=h>0?-f:f,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*g)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(sp).addScaledVector(gc,S),E}intersectSphere(e,i){if(e.radius<0)return null;Ia.subVectors(e.center,this.origin);const s=Ia.dot(this.direction),l=Ia.dot(Ia)-s*s,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=s-h,g=s+h;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,h,d,g;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,S=this.origin;return p>=0?(s=(e.min.x-S.x)*p,l=(e.max.x-S.x)*p):(s=(e.max.x-S.x)*p,l=(e.min.x-S.x)*p),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),s>h||f>l||((f>s||isNaN(s))&&(s=f),(h<l||isNaN(l))&&(l=h),_>=0?(d=(e.min.z-S.z)*_,g=(e.max.z-S.z)*_):(d=(e.max.z-S.z)*_,g=(e.min.z-S.z)*_),s>g||d>l)||((d>s||s!==s)&&(s=d),(g<l||l!==l)&&(l=g),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Ia)!==null}intersectTriangle(e,i,s,l,f){const h=this.origin,d=this.direction,g=d.x,p=d.y,v=d.z,_=e.x-h.x,S=e.y-h.y,E=e.z-h.z,b=i.x-h.x,N=i.y-h.y,x=i.z-h.z,M=s.x-h.x,U=s.y-h.y,L=s.z-h.z,D=Math.abs(g),I=Math.abs(p),P=Math.abs(v);let y,w,J,B,k,nt,st,H,$,q,X,ut;if(D>=I&&D>=P?(J=g,nt=_,$=b,ut=M,g>=0?(y=p,w=v,B=S,k=E,st=N,H=x,q=U,X=L):(y=v,w=p,B=E,k=S,st=x,H=N,q=L,X=U)):I>=P?(J=p,nt=S,$=N,ut=U,p>=0?(y=v,w=g,B=E,k=_,st=x,H=b,q=L,X=M):(y=g,w=v,B=_,k=E,st=b,H=x,q=M,X=L)):(J=v,nt=E,$=x,ut=L,v>=0?(y=g,w=p,B=_,k=S,st=b,H=N,q=M,X=U):(y=p,w=g,B=S,k=_,st=N,H=b,q=U,X=M)),J===0)return null;const tt=y/J,ft=w/J,xt=1/J,zt=B-tt*nt,Jt=k-ft*nt,C=st-tt*$,Z=H-ft*$,mt=q-tt*ut,yt=X-ft*ut,Et=mt*Z-yt*C,Bt=zt*yt-Jt*mt,Qt=C*Jt-Z*zt;if(l){if(Et<0||Bt<0||Qt<0)return null}else if((Et<0||Bt<0||Qt<0)&&(Et>0||Bt>0||Qt>0))return null;const Mt=Et+Bt+Qt;if(Mt===0)return null;const Lt=xt*(Et*nt+Bt*$+Qt*ut);return(Mt>0?Lt<0:Lt>0)?null:this.at(Lt/Mt,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ZT extends zl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=ox,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dS=new $e,er=new wm,vc=new bo,pS=new j,Sc=new j,xc=new j,Mc=new j,rp=new j,yc=new j,mS=new j,Ec=new j;class Xa extends oi{constructor(e=new qa,i=new ZT){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){yc.set(0,0,0);for(let g=0,p=f.length;g<p;g++){const v=d[g],_=f[g];v!==0&&(rp.fromBufferAttribute(_,e),h?yc.addScaledVector(rp,v):yc.addScaledVector(rp.sub(i),v))}i.add(yc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),vc.copy(s.boundingSphere),vc.applyMatrix4(f),er.copy(e.ray).recast(e.near),!(vc.containsPoint(er.origin)===!1&&(er.intersectSphere(vc,pS)===null||er.origin.distanceToSquared(pS)>(e.far-e.near)**2))&&(dS.copy(f).invert(),er.copy(e.ray).applyMatrix4(dS),!(s.boundingBox!==null&&er.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,er)))}_computeIntersections(e,i,s){let l;const f=this.geometry,h=this.material,d=f.index,g=f.attributes.position,p=f.attributes.uv,v=f.attributes.uv1,_=f.attributes.normal,S=f.groups,E=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,N=S.length;b<N;b++){const x=S[b],M=h[x.materialIndex],U=Math.max(x.start,E.start),L=Math.min(d.count,Math.min(x.start+x.count,E.start+E.count));for(let D=U,I=L;D<I;D+=3){const P=d.getX(D),y=d.getX(D+1),w=d.getX(D+2);l=Tc(this,M,e,s,p,v,_,P,y,w),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),N=Math.min(d.count,E.start+E.count);for(let x=b,M=N;x<M;x+=3){const U=d.getX(x),L=d.getX(x+1),D=d.getX(x+2);l=Tc(this,h,e,s,p,v,_,U,L,D),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(h))for(let b=0,N=S.length;b<N;b++){const x=S[b],M=h[x.materialIndex],U=Math.max(x.start,E.start),L=Math.min(g.count,Math.min(x.start+x.count,E.start+E.count));for(let D=U,I=L;D<I;D+=3){const P=D,y=D+1,w=D+2;l=Tc(this,M,e,s,p,v,_,P,y,w),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),N=Math.min(g.count,E.start+E.count);for(let x=b,M=N;x<M;x+=3){const U=x,L=x+1,D=x+2;l=Tc(this,h,e,s,p,v,_,U,L,D),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}}}function KT(o,e,i,s,l,f,h,d){let g;if(e.side===ri?g=s.intersectTriangle(h,f,l,!0,d):g=s.intersectTriangle(l,f,h,e.side===rr,d),g===null)return null;Ec.copy(d),Ec.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Ec);return p<i.near||p>i.far?null:{distance:p,point:Ec.clone(),object:o}}function Tc(o,e,i,s,l,f,h,d,g,p){o.getVertexPosition(d,Sc),o.getVertexPosition(g,xc),o.getVertexPosition(p,Mc);const v=KT(o,e,i,s,Sc,xc,Mc,mS);if(v){const _=new j;Zi.getBarycoord(mS,Sc,xc,Mc,_),l&&(v.uv=Zi.getInterpolatedAttribute(l,d,g,p,_,new me)),f&&(v.uv1=Zi.getInterpolatedAttribute(f,d,g,p,_,new me)),h&&(v.normal=Zi.getInterpolatedAttribute(h,d,g,p,_,new j),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:g,c:p,normal:new j,materialIndex:0};Zi.getNormal(Sc,xc,Mc,S.normal),v.face=S,v.barycoord=_}return v}class Ux extends kn{constructor(e=null,i=1,s=1,l,f,h,d,g,p=Bn,v=Bn,_,S){super(null,h,d,g,p,v,l,f,_,S),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class om extends Oi{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const co=new $e,gS=new $e,bc=[],_S=new ur,QT=new $e,Al=new Xa,Rl=new bo;class JT extends Xa{constructor(e,i,s){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new om(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,QT)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new ur),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,co),_S.copy(e.boundingBox).applyMatrix4(co),this.boundingBox.union(_S)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new bo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,co),Rl.copy(e.boundingSphere).applyMatrix4(co),this.boundingSphere.union(Rl)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){return i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,f=s.length+1,h=e*f+1;for(let d=0;d<s.length;d++)s[d]=l[h+d]}raycast(e,i){const s=this.matrixWorld,l=this.count;if(Al.geometry=this.geometry,Al.material=this.material,Al.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rl.copy(this.boundingSphere),Rl.applyMatrix4(s),e.ray.intersectsSphere(Rl)!==!1))for(let f=0;f<l;f++){this.getMatrixAt(f,co),gS.multiplyMatrices(s,co),Al.matrixWorld=gS,Al.raycast(e,bc);for(let h=0,d=bc.length;h<d;h++){const g=bc[h];g.instanceId=f,g.object=this,i.push(g)}bc.length=0}}setColorAt(e,i){return this.instanceColor===null&&(this.instanceColor=new om(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,i){return i.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new Ux(new Float32Array(l*this.count),l,this.count,Em,Qi));const f=this.morphTexture.source.data.data;let h=0;for(let p=0;p<s.length;p++)h+=s[p];const d=this.geometry.morphTargetsRelative?1:1-h,g=l*e;return f[g]=d,f.set(s,g+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const nr=new bo,jT=new me(.5,.5),Ac=new j;class $c{constructor(e=new Fa,i=new Fa,s=new Fa,l=new Fa,f=new Fa,h=new Fa){this.planes=[e,i,s,l,f,h]}set(e,i,s,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ji,s=!1){const l=this.planes,f=e.elements,h=f[0],d=f[1],g=f[2],p=f[3],v=f[4],_=f[5],S=f[6],E=f[7],b=f[8],N=f[9],x=f[10],M=f[11],U=f[12],L=f[13],D=f[14],I=f[15];if(l[0].setComponents(p-h,E-v,M-b,I-U).normalize(),l[1].setComponents(p+h,E+v,M+b,I+U).normalize(),l[2].setComponents(p+d,E+_,M+N,I+L).normalize(),l[3].setComponents(p-d,E-_,M-N,I-L).normalize(),s)l[4].setComponents(g,S,x,D).normalize(),l[5].setComponents(p-g,E-S,M-x,I-D).normalize();else if(l[4].setComponents(p-g,E-S,M-x,I-D).normalize(),i===Ji)l[5].setComponents(p+g,E+S,M+x,I+D).normalize();else if(i===Jc)l[5].setComponents(g,S,x,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),nr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);const i=jT.distanceTo(e.center);return nr.radius=.7071067811865476+i,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Ac.x=l.normal.x>0?e.max.x:e.min.x,Ac.y=l.normal.y>0?e.max.y:e.min.y,Ac.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Ac)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const vS=new $e;class Dm{constructor(){this.coordinateSystem=Ji,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const f=i[l];vS.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s[l]===void 0&&(s[l]=new $c),s[l].setFromProjectionMatrix(vS,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new $c),i[l].copy(s[l]);return this._count=e._count,this}clone(){return new Dm().copy(this)}}class $T extends zl{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const SS=new $e,lm=new wm,Rc=new bo,Cc=new j;class tb extends oi{constructor(e=new qa,i=new $T){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Rc.copy(s.boundingSphere),Rc.applyMatrix4(l),Rc.radius+=f,e.ray.intersectsSphere(Rc)===!1)return;SS.copy(l).invert(),lm.copy(e.ray).applyMatrix4(SS);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,p=s.index,_=s.attributes.position;if(p!==null){const S=Math.max(0,h.start),E=Math.min(p.count,h.start+h.count);for(let b=S,N=E;b<N;b++){const x=p.getX(b);Cc.fromBufferAttribute(_,x),xS(Cc,x,g,l,e,i,this)}}else{const S=Math.max(0,h.start),E=Math.min(_.count,h.start+h.count);for(let b=S,N=E;b<N;b++)Cc.fromBufferAttribute(_,b),xS(Cc,b,g,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function xS(o,e,i,s,l,f,h){const d=lm.distanceSqToPoint(o);if(d<i){const g=new j;lm.closestPointToPoint(o,g),g.applyMatrix4(s);const p=l.ray.origin.distanceTo(g);if(p<l.near||p>l.far)return;f.push({distance:p,distanceToRay:Math.sqrt(d),point:g,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class Lx extends kn{constructor(e=[],i=xo,s,l,f,h,d,g,p,v){super(e,i,s,l,f,h,d,g,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class eb extends kn{constructor(e,i,s,l,f,h,d,g,p){super(e,i,s,l,f,h,d,g,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yo extends kn{constructor(e,i,s=ma,l,f,h,d=Bn,g=Bn,p,v=ws,_=1){if(v!==ws&&v!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:_};super(S,l,f,h,d,g,v,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class Ox extends yo{constructor(e,i=ma,s=xo,l,f,h=Bn,d=Bn,g,p=ws){const v={width:e,height:e,depth:1},_=[v,v,v,v,v,v];super(e,e,i,s,l,f,h,d,g,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Px extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bl extends qa{constructor(e=1,i=1,s=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const g=[],p=[],v=[],_=[];let S=0,E=0;b("z","y","x",-1,-1,s,i,e,h,f,0),b("z","y","x",1,-1,s,i,-e,h,f,1),b("x","z","y",1,1,e,s,i,l,h,2),b("x","z","y",1,-1,e,s,-i,l,h,3),b("x","y","z",1,-1,e,i,s,l,f,4),b("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(g),this.setAttribute("position",new Va(p,3)),this.setAttribute("normal",new Va(v,3)),this.setAttribute("uv",new Va(_,2));function b(N,x,M,U,L,D,I,P,y,w,J){const B=D/y,k=I/w,nt=D/2,st=I/2,H=P/2,$=y+1,q=w+1;let X=0,ut=0;const tt=new j;for(let ft=0;ft<q;ft++){const xt=ft*k-st;for(let zt=0;zt<$;zt++){const Jt=zt*B-nt;tt[N]=Jt*U,tt[x]=xt*L,tt[M]=H,p.push(tt.x,tt.y,tt.z),tt[N]=0,tt[x]=0,tt[M]=P>0?1:-1,v.push(tt.x,tt.y,tt.z),_.push(zt/y),_.push(1-ft/w),X+=1}}for(let ft=0;ft<w;ft++)for(let xt=0;xt<y;xt++){const zt=S+xt+$*ft,Jt=S+xt+$*(ft+1),C=S+(xt+1)+$*(ft+1),Z=S+(xt+1)+$*ft;g.push(zt,Jt,Z),g.push(Jt,C,Z),ut+=6}d.addGroup(E,ut,J),E+=ut,S+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Hl extends qa{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(s),g=Math.floor(l),p=d+1,v=g+1,_=e/d,S=i/g,E=[],b=[],N=[],x=[];for(let M=0;M<v;M++){const U=M*S-h;for(let L=0;L<p;L++){const D=L*_-f;b.push(D,-U,0),N.push(0,0,1),x.push(L/d),x.push(1-M/g)}}for(let M=0;M<g;M++)for(let U=0;U<d;U++){const L=U+p*M,D=U+p*(M+1),I=U+1+p*(M+1),P=U+1+p*M;E.push(L,D,P),E.push(D,I,P)}this.setIndex(E),this.setAttribute("position",new Va(b,3)),this.setAttribute("normal",new Va(N,3)),this.setAttribute("uv",new Va(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hl(e.width,e.height,e.widthSegments,e.heightSegments)}}function Eo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];if(MS(l))l.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(MS(l[0])){const f=[];for(let h=0,d=l.length;h<d;h++)f[h]=l[h].clone();e[i][s]=f}else e[i][s]=l.slice();else e[i][s]=l}}return e}function Kn(o){const e={};for(let i=0;i<o.length;i++){const s=Eo(o[i]);for(const l in s)e[l]=s[l]}return e}function MS(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function nb(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Ix(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Re.workingColorSpace}const ib={clone:Eo,merge:Kn};var ab=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ka extends zl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ab,this.fragmentShader=sb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eo(e.uniforms),this.uniformsGroups=nb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Ue().setHex(l.value);break;case"v2":this.uniforms[s].value=new me().fromArray(l.value);break;case"v3":this.uniforms[s].value=new j().fromArray(l.value);break;case"v4":this.uniforms[s].value=new ln().fromArray(l.value);break;case"m3":this.uniforms[s].value=new ue().fromArray(l.value);break;case"m4":this.uniforms[s].value=new $e().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class rb extends ka{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ob extends zl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lb extends zl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const wc=new j,Dc=new Si,ua=new j;class Fx extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wc,Dc,ua),ua.x===1&&ua.y===1&&ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Dc,ua.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(wc,Dc,ua),ua.x===1&&ua.y===1&&ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Dc,ua.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const bs=new j,yS=new me,ES=new me;class Wi extends Fx{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=rm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rm*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,i){return this.getViewBounds(e,yS,ES),i.subVectors(ES,yS)}setViewOffset(e,i,s,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Vc*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,p=h.fullHeight;f+=h.offsetX*l/g,i-=h.offsetY*s/p,l*=h.width/g,s*=h.height/p}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class ub extends Fx{constructor(e=-1,i=1,s=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,h=f+p*this.view.width,d-=v*this.view.offsetY,g=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const fo=-90,ho=1;class um extends oi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Wi(fo,ho,e,i);l.layers=this.layers,this.add(l);const f=new Wi(fo,ho,e,i);f.layers=this.layers,this.add(f);const h=new Wi(fo,ho,e,i);h.layers=this.layers,this.add(h);const d=new Wi(fo,ho,e,i);d.layers=this.layers,this.add(d);const g=new Wi(fo,ho,e,i);g.layers=this.layers,this.add(g);const p=new Wi(fo,ho,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,h,d,g]=i;for(const p of i)this.remove(p);if(e===Ji)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Jc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,g,p,v]=this.children,_=e.getRenderTarget(),S=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const N=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(s,1,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,2,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,3,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,g),e.setRenderTarget(s,4,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),s.texture.mipmapsAutoUpdate=N,e.setRenderTarget(s,5,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(_,S,E),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class cb extends Wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class TS{constructor(e=1,i=0,s=0){this.radius=e,this.phi=i,this.theta=s}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Ee(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class fb extends Ds{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function bS(o,e,i,s){const l=hb(s);switch(i){case xx:return o*e;case Em:return o*e/l.components*l.byteLength;case Tm:return o*e/l.components*l.byteLength;case or:return o*e*2/l.components*l.byteLength;case bm:return o*e*2/l.components*l.byteLength;case Mx:return o*e*3/l.components*l.byteLength;case da:return o*e*4/l.components*l.byteLength;case Am:return o*e*4/l.components*l.byteLength;case Fc:case zc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Bc:case Hc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Np:case Lp:return Math.max(o,16)*Math.max(e,8)/4;case Dp:case Up:return Math.max(o,8)*Math.max(e,8)/2;case Op:case Pp:case Fp:case zp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ip:case Yc:case Bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Gp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Vp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Xp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case kp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case qp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Wp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Yp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Zp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Jp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case jp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case $p:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case tm:case em:case nm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case im:case am:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Zc:case sm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function hb(o){switch(o){case Li:case gx:return{byteLength:1,components:1};case Pl:case _x:case ga:return{byteLength:2,components:1};case Mm:case ym:return{byteLength:2,components:4};case ma:case xm:case Qi:return{byteLength:4,components:1};case vx:case Sx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sm}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sm);function zx(){let o=null,e=!1,i=null,s=null;function l(f,h){s=o.requestAnimationFrame(l),i(f,h)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function db(o){const e=new WeakMap;function i(d,g){const p=d.array,v=d.usage,_=p.byteLength,S=o.createBuffer();o.bindBuffer(g,S),o.bufferData(g,p,v),d.onUploadCallback();let E;if(p instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=o.SHORT;else if(p instanceof Uint32Array)E=o.UNSIGNED_INT;else if(p instanceof Int32Array)E=o.INT;else if(p instanceof Int8Array)E=o.BYTE;else if(p instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function s(d,g,p){const v=g.array,_=g.updateRanges;if(o.bindBuffer(p,d),_.length===0)o.bufferSubData(p,0,v);else{_.sort((E,b)=>E.start-b.start);let S=0;for(let E=1;E<_.length;E++){const b=_[S],N=_[E];N.start<=b.start+b.count+1?b.count=Math.max(b.count,N.start+N.count-b.start):(++S,_[S]=N)}_.length=S+1;for(let E=0,b=_.length;E<b;E++){const N=_[E];o.bufferSubData(p,N.start*v.BYTES_PER_ELEMENT,v,N.start,N.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=e.get(d);g&&(o.deleteBuffer(g.buffer),e.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,g));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,g),p.version=d.version}}return{get:l,remove:f,update:h}}var pb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_b=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Mb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Eb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ab=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Fb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Bb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xb="gl_FragColor = linearToOutputTexel( gl_FragColor );",kb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$b=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tA=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,eA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iA=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aA=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,sA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oA=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uA=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fA=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hA=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mA=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,gA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_A=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,MA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,EA=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,TA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RA=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,CA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wA=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,DA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,UA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,LA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,IA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,FA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,BA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,HA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,VA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,XA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,YA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ZA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,QA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,JA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$A=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,e1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,i1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,o1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,h1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const d1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,x1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,M1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,y1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,A1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,R1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,C1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,U1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,O1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,P1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,z1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,V1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,X1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_e={alphahash_fragment:pb,alphahash_pars_fragment:mb,alphamap_fragment:gb,alphamap_pars_fragment:_b,alphatest_fragment:vb,alphatest_pars_fragment:Sb,aomap_fragment:xb,aomap_pars_fragment:Mb,batching_pars_vertex:yb,batching_vertex:Eb,begin_vertex:Tb,beginnormal_vertex:bb,bsdfs:Ab,iridescence_fragment:Rb,bumpmap_pars_fragment:Cb,clipping_planes_fragment:wb,clipping_planes_pars_fragment:Db,clipping_planes_pars_vertex:Nb,clipping_planes_vertex:Ub,color_fragment:Lb,color_pars_fragment:Ob,color_pars_vertex:Pb,color_vertex:Ib,common:Fb,defaultnormal_vertex:zb,displacementmap_pars_vertex:Bb,displacementmap_vertex:Hb,emissivemap_fragment:Gb,emissivemap_pars_fragment:Vb,colorspace_fragment:Xb,colorspace_pars_fragment:kb,envmap_fragment:qb,envmap_common_pars_fragment:Wb,envmap_pars_fragment:Yb,envmap_pars_vertex:Zb,envmap_physical_pars_fragment:sA,envmap_vertex:Kb,fog_vertex:Qb,fog_pars_vertex:Jb,fog_fragment:jb,fog_pars_fragment:$b,gradientmap_pars_fragment:tA,lightmap_pars_fragment:eA,lights_lambert_fragment:nA,lights_lambert_pars_fragment:iA,lights_pars_begin:aA,lights_toon_fragment:rA,lights_toon_pars_fragment:oA,lights_phong_fragment:lA,lights_phong_pars_fragment:uA,lights_physical_fragment:cA,lights_physical_pars_fragment:fA,lights_fragment_begin:hA,lights_fragment_maps:dA,lights_fragment_end:pA,lightprobes_pars_fragment:mA,logdepthbuf_fragment:gA,logdepthbuf_pars_fragment:_A,logdepthbuf_pars_vertex:vA,logdepthbuf_vertex:SA,map_fragment:xA,map_pars_fragment:MA,map_particle_fragment:yA,map_particle_pars_fragment:EA,metalnessmap_fragment:TA,metalnessmap_pars_fragment:bA,morphinstance_vertex:AA,morphcolor_vertex:RA,morphnormal_vertex:CA,morphtarget_pars_vertex:wA,morphtarget_vertex:DA,normal_fragment_begin:NA,normal_fragment_maps:UA,normal_pars_fragment:LA,normal_pars_vertex:OA,normal_vertex:PA,normalmap_pars_fragment:IA,clearcoat_normal_fragment_begin:FA,clearcoat_normal_fragment_maps:zA,clearcoat_pars_fragment:BA,iridescence_pars_fragment:HA,opaque_fragment:GA,packing:VA,premultiplied_alpha_fragment:XA,project_vertex:kA,dithering_fragment:qA,dithering_pars_fragment:WA,roughnessmap_fragment:YA,roughnessmap_pars_fragment:ZA,shadowmap_pars_fragment:KA,shadowmap_pars_vertex:QA,shadowmap_vertex:JA,shadowmask_pars_fragment:jA,skinbase_vertex:$A,skinning_pars_vertex:t1,skinning_vertex:e1,skinnormal_vertex:n1,specularmap_fragment:i1,specularmap_pars_fragment:a1,tonemapping_fragment:s1,tonemapping_pars_fragment:r1,transmission_fragment:o1,transmission_pars_fragment:l1,uv_pars_fragment:u1,uv_pars_vertex:c1,uv_vertex:f1,worldpos_vertex:h1,background_vert:d1,background_frag:p1,backgroundCube_vert:m1,backgroundCube_frag:g1,cube_vert:_1,cube_frag:v1,depth_vert:S1,depth_frag:x1,distance_vert:M1,distance_frag:y1,equirect_vert:E1,equirect_frag:T1,linedashed_vert:b1,linedashed_frag:A1,meshbasic_vert:R1,meshbasic_frag:C1,meshlambert_vert:w1,meshlambert_frag:D1,meshmatcap_vert:N1,meshmatcap_frag:U1,meshnormal_vert:L1,meshnormal_frag:O1,meshphong_vert:P1,meshphong_frag:I1,meshphysical_vert:F1,meshphysical_frag:z1,meshtoon_vert:B1,meshtoon_frag:H1,points_vert:G1,points_frag:V1,shadow_vert:X1,shadow_frag:k1,sprite_vert:q1,sprite_frag:W1},Vt={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},fa={basic:{uniforms:Kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Kn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Kn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Kn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Kn([Vt.points,Vt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Kn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Kn([Vt.common,Vt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Kn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Kn([Vt.sprite,Vt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:Kn([Vt.common,Vt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:Kn([Vt.lights,Vt.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};fa.physical={uniforms:Kn([fa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Nc={r:0,b:0,g:0},Y1=new $e,Bx=new ue;Bx.set(-1,0,0,0,1,0,0,0,1);function Z1(o,e,i,s,l,f){const h=new Ue(0);let d=l===!0?0:1,g,p,v=null,_=0,S=null;function E(U){let L=U.isScene===!0?U.background:null;if(L&&L.isTexture){const D=U.backgroundBlurriness>0;L=e.get(L,D)}return L}function b(U){let L=!1;const D=E(U);D===null?x(h,d):D&&D.isColor&&(x(D,1),L=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,f):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||L)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function N(U,L){const D=E(L);D&&D.isCubeTexture?(p===void 0&&(p=new Xa(new Bl(1,1,1),new ka({name:"BackgroundCubeMaterial",uniforms:Eo(fa.backgroundCube.uniforms),vertexShader:fa.backgroundCube.vertexShader,fragmentShader:fa.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(I,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=D,p.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(L.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Bx),p.material.toneMapped=Re.getTransfer(D.colorSpace)!==qe,(v!==D||_!==D.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,v=D,_=D.version,S=o.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null)):D&&D.isTexture&&(g===void 0&&(g=new Xa(new Hl(2,2),new ka({name:"BackgroundMaterial",uniforms:Eo(fa.background.uniforms),vertexShader:fa.background.vertexShader,fragmentShader:fa.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(g)),g.material.uniforms.t2D.value=D,g.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,g.material.toneMapped=Re.getTransfer(D.colorSpace)!==qe,D.matrixAutoUpdate===!0&&D.updateMatrix(),g.material.uniforms.uvTransform.value.copy(D.matrix),(v!==D||_!==D.version||S!==o.toneMapping)&&(g.material.needsUpdate=!0,v=D,_=D.version,S=o.toneMapping),g.layers.enableAll(),U.unshift(g,g.geometry,g.material,0,0,null))}function x(U,L){U.getRGB(Nc,Ix(o)),i.buffers.color.setClear(Nc.r,Nc.g,Nc.b,L,f)}function M(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return h},setClearColor:function(U,L=1){h.set(U),d=L,x(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(U){d=U,x(h,d)},render:b,addToRenderList:N,dispose:M}}function K1(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=S(null);let f=l,h=!1;function d(k,nt,st,H,$){let q=!1;const X=_(k,H,st,nt);f!==X&&(f=X,p(f.object)),q=E(k,H,st,$),q&&b(k,H,st,$),$!==null&&e.update($,o.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,D(k,nt,st,H),$!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function g(){return o.createVertexArray()}function p(k){return o.bindVertexArray(k)}function v(k){return o.deleteVertexArray(k)}function _(k,nt,st,H){const $=H.wireframe===!0;let q=s[nt.id];q===void 0&&(q={},s[nt.id]=q);const X=k.isInstancedMesh===!0?k.id:0;let ut=q[X];ut===void 0&&(ut={},q[X]=ut);let tt=ut[st.id];tt===void 0&&(tt={},ut[st.id]=tt);let ft=tt[$];return ft===void 0&&(ft=S(g()),tt[$]=ft),ft}function S(k){const nt=[],st=[],H=[];for(let $=0;$<i;$++)nt[$]=0,st[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:nt,enabledAttributes:st,attributeDivisors:H,object:k,attributes:{},index:null}}function E(k,nt,st,H){const $=f.attributes,q=nt.attributes;let X=0;const ut=st.getAttributes();for(const tt in ut)if(ut[tt].location>=0){const xt=$[tt];let zt=q[tt];if(zt===void 0&&(tt==="instanceMatrix"&&k.instanceMatrix&&(zt=k.instanceMatrix),tt==="instanceColor"&&k.instanceColor&&(zt=k.instanceColor)),xt===void 0||xt.attribute!==zt||zt&&xt.data!==zt.data)return!0;X++}return f.attributesNum!==X||f.index!==H}function b(k,nt,st,H){const $={},q=nt.attributes;let X=0;const ut=st.getAttributes();for(const tt in ut)if(ut[tt].location>=0){let xt=q[tt];xt===void 0&&(tt==="instanceMatrix"&&k.instanceMatrix&&(xt=k.instanceMatrix),tt==="instanceColor"&&k.instanceColor&&(xt=k.instanceColor));const zt={};zt.attribute=xt,xt&&xt.data&&(zt.data=xt.data),$[tt]=zt,X++}f.attributes=$,f.attributesNum=X,f.index=H}function N(){const k=f.newAttributes;for(let nt=0,st=k.length;nt<st;nt++)k[nt]=0}function x(k){M(k,0)}function M(k,nt){const st=f.newAttributes,H=f.enabledAttributes,$=f.attributeDivisors;st[k]=1,H[k]===0&&(o.enableVertexAttribArray(k),H[k]=1),$[k]!==nt&&(o.vertexAttribDivisor(k,nt),$[k]=nt)}function U(){const k=f.newAttributes,nt=f.enabledAttributes;for(let st=0,H=nt.length;st<H;st++)nt[st]!==k[st]&&(o.disableVertexAttribArray(st),nt[st]=0)}function L(k,nt,st,H,$,q,X){X===!0?o.vertexAttribIPointer(k,nt,st,$,q):o.vertexAttribPointer(k,nt,st,H,$,q)}function D(k,nt,st,H){N();const $=H.attributes,q=st.getAttributes(),X=nt.defaultAttributeValues;for(const ut in q){const tt=q[ut];if(tt.location>=0){let ft=$[ut];if(ft===void 0&&(ut==="instanceMatrix"&&k.instanceMatrix&&(ft=k.instanceMatrix),ut==="instanceColor"&&k.instanceColor&&(ft=k.instanceColor)),ft!==void 0){const xt=ft.normalized,zt=ft.itemSize,Jt=e.get(ft);if(Jt===void 0)continue;const C=Jt.buffer,Z=Jt.type,mt=Jt.bytesPerElement,yt=Z===o.INT||Z===o.UNSIGNED_INT||ft.gpuType===xm;if(ft.isInterleavedBufferAttribute){const Et=ft.data,Bt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Qt=ft.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Mt=0;Mt<tt.locationSize;Mt++)M(tt.location+Mt,Et.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Mt=0;Mt<tt.locationSize;Mt++)x(tt.location+Mt);o.bindBuffer(o.ARRAY_BUFFER,C);for(let Mt=0;Mt<tt.locationSize;Mt++)L(tt.location+Mt,zt/tt.locationSize,Z,xt,Bt*mt,(Qt+zt/tt.locationSize*Mt)*mt,yt)}else{if(ft.isInstancedBufferAttribute){for(let Et=0;Et<tt.locationSize;Et++)M(tt.location+Et,ft.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Et=0;Et<tt.locationSize;Et++)x(tt.location+Et);o.bindBuffer(o.ARRAY_BUFFER,C);for(let Et=0;Et<tt.locationSize;Et++)L(tt.location+Et,zt/tt.locationSize,Z,xt,zt*mt,zt/tt.locationSize*Et*mt,yt)}}else if(X!==void 0){const xt=X[ut];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(tt.location,xt);break;case 3:o.vertexAttrib3fv(tt.location,xt);break;case 4:o.vertexAttrib4fv(tt.location,xt);break;default:o.vertexAttrib1fv(tt.location,xt)}}}}U()}function I(){J();for(const k in s){const nt=s[k];for(const st in nt){const H=nt[st];for(const $ in H){const q=H[$];for(const X in q)v(q[X].object),delete q[X];delete H[$]}}delete s[k]}}function P(k){if(s[k.id]===void 0)return;const nt=s[k.id];for(const st in nt){const H=nt[st];for(const $ in H){const q=H[$];for(const X in q)v(q[X].object),delete q[X];delete H[$]}}delete s[k.id]}function y(k){for(const nt in s){const st=s[nt];for(const H in st){const $=st[H];if($[k.id]===void 0)continue;const q=$[k.id];for(const X in q)v(q[X].object),delete q[X];delete $[k.id]}}}function w(k){for(const nt in s){const st=s[nt],H=k.isInstancedMesh===!0?k.id:0,$=st[H];if($!==void 0){for(const q in $){const X=$[q];for(const ut in X)v(X[ut].object),delete X[ut];delete $[q]}delete st[H],Object.keys(st).length===0&&delete s[nt]}}}function J(){B(),h=!0,f!==l&&(f=l,p(f.object))}function B(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:J,resetDefaultState:B,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:N,enableAttribute:x,disableUnusedAttributes:U}}function Q1(o,e,i){let s;function l(g){s=g}function f(g,p){o.drawArrays(s,g,p),i.update(p,s,1)}function h(g,p,v){v!==0&&(o.drawArraysInstanced(s,g,p,v),i.update(p,s,v))}function d(g,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,p,0,v);let S=0;for(let E=0;E<v;E++)S+=p[E];i.update(S,s,1)}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d}function J1(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(y){return!(y!==da&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(y){const w=y===ga&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Li&&y!==Qi&&!w&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function g(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=g(p);v!==p&&(oe("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),M=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=o.getParameter(o.MAX_SAMPLES),P=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:S,reversedDepthBuffer:_,maxTextures:E,maxVertexTextures:b,maxTextureSize:N,maxCubemapSize:x,maxAttributes:M,maxVertexUniforms:U,maxVaryings:L,maxFragmentUniforms:D,maxSamples:I,samples:P}}function j1(o){const e=this;let i=null,s=0,l=!1,f=!1;const h=new Fa,d=new ue,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(_,S){const E=_.length!==0||S||s!==0||l;return l=S,s=_.length,E},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,S){i=v(_,S,0)},this.setState=function(_,S,E){const b=_.clippingPlanes,N=_.clipIntersection,x=_.clipShadows,M=o.get(_);if(!l||b===null||b.length===0||f&&!x)f?v(null):p();else{const U=f?0:s,L=U*4;let D=M.clippingState||null;g.value=D,D=v(b,S,L,E);for(let I=0;I!==L;++I)D[I]=i[I];M.clippingState=D,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=U}};function p(){g.value!==i&&(g.value=i,g.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(_,S,E,b){const N=_!==null?_.length:0;let x=null;if(N!==0){if(x=g.value,b!==!0||x===null){const M=E+N*4,U=S.matrixWorldInverse;d.getNormalMatrix(U),(x===null||x.length<M)&&(x=new Float32Array(M));for(let L=0,D=E;L!==N;++L,D+=4)h.copy(_[L]).applyMatrix4(U,d),h.normal.toArray(x,D),x[D+3]=h.constant}g.value=x,g.needsUpdate=!0}return e.numPlanes=N,e.numIntersection=0,x}}class Nm extends pa{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Lx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Bl(5,5,5),f=new ka({name:"CubemapFromEquirect",uniforms:Eo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ri,blending:vo});f.uniforms.tEquirect.value=i;const h=new Xa(l,f),d=i.minFilter;return i.minFilter===Ba&&(i.minFilter=Qn),new um(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(f)}}const AS=256,$1=3,tR=20,Hx=256,Gx=16,eR=3,nR=new j,iR=new Ue;class tf{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new um(1,10,null),this._boxMesh=new Xa(new Bl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,l=100,f={}){const{size:h=256,position:d=nR}=f,g=this._renderer;this._setSize(h);const p=this._allocateTarget(),v=this._getSourceTarget(!0);i>0&&(v.texture.mipmapsAutoUpdate=!1);const _=g.autoClear,S=g.autoClearColor,E=g.autoClearDepth,b=g.autoClearStencil,N=e.background;g.autoClear=!0,g.autoClearColor=!0,g.autoClearDepth=!0,g.autoClearStencil=!0,N===null&&(e.background=g.getClearColor(iR));const x=new um(s,l,v);return x.position.copy(d),x.update(g,e),g.autoClear=_,g.autoClearColor=S,g.autoClearDepth=E,g.autoClearStencil=b,e.background=N,i>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=CS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(AS,TT(e))}_fromTexture(e,i){e.mapping===xo||e.mapping===Ol?this._setSize(e.image.length===0?AS:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=RS(e,!1,!1),s=Math.log2(e)-$1;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=RS(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const l=this._boxMesh,f=this._cubeCamera;l.material=s,f.renderTarget=e,f.activeMipmapLevel=i;const h=e.width>>i;e.viewport.set(0,0,h,h),f.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===xo||e.mapping===Ol?(this._cubemapMaterial===null&&(this._cubemapMaterial=wS()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=CS()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=aR(),this._integrationMaterial=sR());const i=this._cubeSize,s=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/Gx);for(let h=0;h<=s;h++){const d=tf.lodToRoughness(h,s);if(h>s-eR)f.roughness.value=d,this._renderCube(e,h,this._integrationMaterial);else{const g=d>0?Math.log2(i)+.5*Math.log2(6/(Hx*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=g,this._renderCube(e,h,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=rR());const s=this._blurMaterial,l=s.uniforms,f=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=f.texture,this._renderCube(e,0,s),l.envMap.value=e.texture,this._renderCube(f,0,s)}}function RS(o,e,i){return new Nm(o,{minFilter:Ba,generateMipmaps:e,type:ga,colorSpace:Kc,depthBuffer:i})}function Gl(o,e,i){return new ka({name:o,uniforms:e,vertexShader:_e.cube_vert,fragmentShader:i,side:ri,blending:vo,depthTest:!1,depthWrite:!1})}function aR(){return Gl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sR(){return Gl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rR(){return Gl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tR}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function CS(){return Gl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wS(){return Gl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function oR(o){let e=new WeakMap,i=new WeakMap,s=null;function l(S,E=!1){return S==null?null:E?h(S):f(S)}function f(S){if(S&&S.isTexture){const E=S.mapping;if(E===Id||E===Fd)if(e.has(S)){const b=e.get(S).texture;return d(b,S.mapping)}else{const b=S.image;if(b&&b.height>0){const N=new Nm(b.height);return N.fromEquirectangularTexture(o,S),e.set(S,N),S.addEventListener("dispose",p),d(N.texture,S.mapping)}else return null}}return S}function h(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){const E=S.mapping,b=E===Id||E===Fd,N=E===xo||E===Ol;if(b||N){let x=i.get(S);const M=x!==void 0?x.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==M)return s===null&&(s=new tf(o)),x=b?s.fromEquirectangular(S,x):s.fromCubemap(S,x),x.texture.pmremVersion=S.pmremVersion,i.set(S,x),x.texture;if(x!==void 0)return x.texture;{const U=S.image;return b&&U&&U.height>0||N&&U&&g(U)?(s===null&&(s=new tf(o)),x=b?s.fromEquirectangular(S):s.fromCubemap(S),x.texture.pmremVersion=S.pmremVersion,i.set(S,x),S.addEventListener("dispose",v),x.texture):null}}}return S}function d(S,E){return E===Id?S.mapping=xo:E===Fd&&(S.mapping=Ol),S}function g(S){let E=0;const b=6;for(let N=0;N<b;N++)S[N]!==void 0&&E++;return E===b}function p(S){const E=S.target;E.removeEventListener("dispose",p);const b=e.get(E);b!==void 0&&(e.delete(E),b.dispose())}function v(S){const E=S.target;E.removeEventListener("dispose",v);const b=i.get(E);b!==void 0&&(i.delete(E),b.dispose())}function _(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:_}}function lR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=o.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Gc("WebGLRenderer: "+s+" extension not supported."),l}}}function uR(o,e,i,s){const l={},f=new WeakMap,h=new FinalizationRegistry(b=>delete l[b]);function d(b){g(b.target)}function g(b){b.index!==null&&e.remove(b.index);for(const x in b.attributes)e.remove(b.attributes[x]);b.removeEventListener("dispose",d),delete l[b.id],h.unregister(b);const N=f.get(b);N&&(e.remove(N),f.delete(b)),s.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,i.memory.geometries--}function p(b,N){return l[N.id]!==void 0||(N.addEventListener("dispose",d),l[N.id]=new WeakRef(N),h.register(N,N.id,N),i.memory.geometries++),N}function v(b){const N=b.attributes;for(const x in N)e.update(N[x],o.ARRAY_BUFFER)}function _(b){const N=b.index,x=b.attributes.position;let M=0;if(x===void 0)return;const U=N!==null?N.array.length:x.array.length/3-1,L=x.count>=65535?Nx:Dx,D=new L(Math.ceil(U/3)*6,1),I=D.array;if(N!==null){const y=N.array;M=N.version;for(let w=0,J=0;w<U;w+=3){const B=y[w+0],k=y[w+1],nt=y[w+2];I[J++]=B,I[J++]=k,I[J++]=k,I[J++]=nt,I[J++]=nt,I[J++]=B}}else{M=x.version;for(let y=0,w=0;y<U;y+=3){const J=y+0,B=y+1,k=y+2;I[w++]=J,I[w++]=B,I[w++]=B,I[w++]=k,I[w++]=k,I[w++]=J}}D.version=M;const P=f.get(b);P&&e.remove(P),f.set(b,D)}function S(b){const N=f.get(b);if(N){const x=b.index;x!==null&&N.version<x.version&&_(b)}else _(b);return f.get(b)}function E(){for(const b in l){const N=l[b].deref();N!==void 0&&g(N)}}return{get:p,update:v,getWireframeAttribute:S,dispose:E}}function cR(o,e,i){let s;function l(_){s=_}let f,h;function d(_){f=_.type,h=_.bytesPerElement}function g(_,S){o.drawElements(s,S,f,_*h),i.update(S,s,1)}function p(_,S,E){E!==0&&(o.drawElementsInstanced(s,S,f,_*h,E),i.update(S,s,E))}function v(_,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,f,_,0,E);let N=0;for(let x=0;x<E;x++)N+=S[x];i.update(N,s,1)}this.setMode=l,this.setIndex=d,this.render=g,this.renderInstances=p,this.renderMultiDraw=v}function fR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:Ie("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function hR(o,e,i){const s=new WeakMap,l=new ln;function f(h,d,g){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let S=s.get(d);if(S===void 0||S.count!==_){let B=function(){w.dispose(),s.delete(d),d.removeEventListener("dispose",B)};var E=B;S!==void 0&&S.texture.dispose();const b=d.morphAttributes.position!==void 0,N=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let D=0;b===!0&&(D=1),N===!0&&(D=2),x===!0&&(D=3);let I=d.attributes.position.count*D,P=1;I>e.maxTextureSize&&(P=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const y=new Float32Array(I*P*4*_),w=new Rx(y,I,P,_);w.type=Qi,w.needsUpdate=!0;const J=D*4;for(let k=0;k<_;k++){const nt=M[k],st=U[k],H=L[k],$=I*P*4*k;for(let q=0;q<nt.count;q++){const X=q*J;b===!0&&(l.fromBufferAttribute(nt,q),y[$+X+0]=l.x,y[$+X+1]=l.y,y[$+X+2]=l.z,y[$+X+3]=0),N===!0&&(l.fromBufferAttribute(st,q),y[$+X+4]=l.x,y[$+X+5]=l.y,y[$+X+6]=l.z,y[$+X+7]=0),x===!0&&(l.fromBufferAttribute(H,q),y[$+X+8]=l.x,y[$+X+9]=l.y,y[$+X+10]=l.z,y[$+X+11]=H.itemSize===4?l.w:1)}}S={count:_,texture:w,size:new me(I,P)},s.set(d,S),d.addEventListener("dispose",B)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let x=0;x<p.length;x++)b+=p[x];const N=d.morphTargetsRelative?1:1-b;g.getUniforms().setValue(o,"morphTargetBaseInfluence",N),g.getUniforms().setValue(o,"morphTargetInfluences",p)}g.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function dR(o,e,i,s,l){let f=new WeakMap;function h(p){const v=l.render.frame,_=p.geometry,S=e.get(p,_);if(f.get(S)!==v&&(e.update(S),f.set(S,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",g)===!1&&p.addEventListener("dispose",g),f.get(p)!==v&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),f.set(p,v))),p.isSkinnedMesh){const E=p.skeleton;f.get(E)!==v&&(E.update(),f.set(E,v))}return S}function d(){f=new WeakMap}function g(p){const v=p.target;v.removeEventListener("dispose",g),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:h,dispose:d}}const pR={[lx]:"LINEAR_TONE_MAPPING",[ux]:"REINHARD_TONE_MAPPING",[cx]:"CINEON_TONE_MAPPING",[fx]:"ACES_FILMIC_TONE_MAPPING",[dx]:"AGX_TONE_MAPPING",[px]:"NEUTRAL_TONE_MAPPING",[hx]:"CUSTOM_TONE_MAPPING"};function mR(o,e,i,s,l,f){const h=new pa(e,i,{type:o,depthBuffer:l,stencilBuffer:f,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,g=null,p=null;const v=new qa;v.setAttribute("position",new Va([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new Va([0,2,0,0,2,0],2));const _=new rb({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),S=new Xa(v,_),E=new ub(-1,1,1,-1,0,1);let b=null,N=null,x=!1,M,U=null,L=[],D=!1;this.setSize=function(I,P){h.setSize(I,P),d!==null&&d.setSize(I,P),g!==null&&g.setSize(I,P);for(let y=0;y<L.length;y++){const w=L[y];w.setSize&&w.setSize(I,P)}},this.setEffects=function(I){L=I,D=L.length>0&&L[0].isRenderPass===!0;const P=h.width,y=h.height;L.length>0&&d===null&&(d=new pa(P,y,{type:ga,depthBuffer:!1,stencilBuffer:!1}),g=new pa(P,y,{type:ga,depthBuffer:!1,stencilBuffer:!1}));const w=l===!0&&L.some(J=>J.needsDepthTexture===!0);w!==(h.depthTexture!==null)&&(w===!0&&p===null&&(p=new yo(P,y),f===!0&&(p.format=Rs,p.type=Mo)),h.dispose(),h.depthTexture=w?p:null,h.resolveDepthBuffer=w,h.storeMultisampledDepthBuffer=w);for(let J=0;J<L.length;J++){const B=L[J];B.setSize&&B.setSize(P,y),w&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(p)}},this.begin=function(I,P){if(x||I.toneMapping===Ha&&L.length===0)return!1;if(U=P,P!==null){const y=P.width,w=P.height;(h.width!==y||h.height!==w)&&this.setSize(y,w)}return D===!1&&I.setRenderTarget(h),M=I.toneMapping,I.toneMapping=Ha,!0},this.hasRenderPass=function(){return D},this.end=function(I,P){I.toneMapping=M,x=!0;let y=h,w=d;for(let J=0;J<L.length;J++){const B=L[J];B.enabled!==!1&&(B.render(I,w,y,P),B.needsSwap!==!1&&(y=w,w=w===d?g:d))}if(b!==I.outputColorSpace||N!==I.toneMapping){b=I.outputColorSpace,N=I.toneMapping,_.defines={},Re.getTransfer(b)===qe&&(_.defines.SRGB_TRANSFER="");const J=pR[N];J&&(_.defines[J]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=y.texture,I.setRenderTarget(U),I.render(S,E),U=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),g!==null&&g.dispose(),v.dispose(),_.dispose()}}const Vx=new kn,Xx=new yo(1,1),kx=new Ox(1),qx=new Rx,Wx=new LT,Yx=new Lx,DS=[],NS=[],US=new Float32Array(16),LS=new Float32Array(9),OS=new Float32Array(4);function Ao(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=DS[l];if(f===void 0&&(f=new Float32Array(l),DS[l]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function En(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Tn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function af(o,e){let i=NS[e];i===void 0&&(i=new Int32Array(e),NS[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function gR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function _R(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2fv(this.addr,e),Tn(i,e)}}function vR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(En(i,e))return;o.uniform3fv(this.addr,e),Tn(i,e)}}function SR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4fv(this.addr,e),Tn(i,e)}}function xR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(En(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,s))return;OS.set(s),o.uniformMatrix2fv(this.addr,!1,OS),Tn(i,s)}}function MR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(En(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,s))return;LS.set(s),o.uniformMatrix3fv(this.addr,!1,LS),Tn(i,s)}}function yR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(En(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,s))return;US.set(s),o.uniformMatrix4fv(this.addr,!1,US),Tn(i,s)}}function ER(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function TR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2iv(this.addr,e),Tn(i,e)}}function bR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;o.uniform3iv(this.addr,e),Tn(i,e)}}function AR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4iv(this.addr,e),Tn(i,e)}}function RR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function CR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2uiv(this.addr,e),Tn(i,e)}}function wR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;o.uniform3uiv(this.addr,e),Tn(i,e)}}function DR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4uiv(this.addr,e),Tn(i,e)}}function sf(o){return o.version===0&&(o.compareFunction=Tx,o.needsUpdate=!0),o}function NR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?f=sf(Xx):f=Vx,i.setTexture2D(e||f,l)}function UR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Wx,l)}function LR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=sf(kx):f=Yx,i.setTextureCube(e||f,l)}function OR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||qx,l)}function PR(o){switch(o){case 5126:return gR;case 35664:return _R;case 35665:return vR;case 35666:return SR;case 35674:return xR;case 35675:return MR;case 35676:return yR;case 5124:case 35670:return ER;case 35667:case 35671:return TR;case 35668:case 35672:return bR;case 35669:case 35673:return AR;case 5125:return RR;case 36294:return CR;case 36295:return wR;case 36296:return DR;case 35678:case 36198:case 36298:case 36306:case 35682:return NR;case 35679:case 36299:case 36307:return UR;case 35680:case 36300:case 36308:case 36293:return LR;case 36289:case 36303:case 36311:case 36292:return OR}}function IR(o,e){o.uniform1fv(this.addr,e)}function FR(o,e){const i=Ao(e,this.size,2);o.uniform2fv(this.addr,i)}function zR(o,e){const i=Ao(e,this.size,3);o.uniform3fv(this.addr,i)}function BR(o,e){const i=Ao(e,this.size,4);o.uniform4fv(this.addr,i)}function HR(o,e){const i=Ao(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function GR(o,e){const i=Ao(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function VR(o,e){const i=Ao(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function XR(o,e){o.uniform1iv(this.addr,e)}function kR(o,e){o.uniform2iv(this.addr,e)}function qR(o,e){o.uniform3iv(this.addr,e)}function WR(o,e){o.uniform4iv(this.addr,e)}function YR(o,e){o.uniform1uiv(this.addr,e)}function ZR(o,e){o.uniform2uiv(this.addr,e)}function KR(o,e){o.uniform3uiv(this.addr,e)}function QR(o,e){o.uniform4uiv(this.addr,e)}function JR(o,e,i){const s=this.cache,l=e.length,f=af(i,l);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));let h;this.type===o.SAMPLER_2D_SHADOW?h=sf(Xx):h=Vx;for(let d=0;d!==l;++d)i.setTexture2D(e[d]||h,f[d])}function jR(o,e,i){const s=this.cache,l=e.length,f=af(i,l);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Wx,f[h])}function $R(o,e,i){const s=this.cache,l=e.length,f=af(i,l);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));let h;this.type===o.SAMPLER_CUBE_SHADOW?h=sf(kx):h=Yx;for(let d=0;d!==l;++d)i.setTextureCube(e[d]||h,f[d])}function tC(o,e,i){const s=this.cache,l=e.length,f=af(i,l);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||qx,f[h])}function eC(o){switch(o){case 5126:return IR;case 35664:return FR;case 35665:return zR;case 35666:return BR;case 35674:return HR;case 35675:return GR;case 35676:return VR;case 5124:case 35670:return XR;case 35667:case 35671:return kR;case 35668:case 35672:return qR;case 35669:case 35673:return WR;case 5125:return YR;case 36294:return ZR;case 36295:return KR;case 36296:return QR;case 35678:case 36198:case 36298:case 36306:case 35682:return JR;case 35679:case 36299:case 36307:return jR;case 35680:case 36300:case 36308:case 36293:return $R;case 36289:case 36303:case 36311:case 36292:return tC}}class nC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=PR(i.type)}}class iC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=eC(i.type)}}class aC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],s)}}}const op=/(\w+)(\])?(\[|\.)?/g;function PS(o,e){o.seq.push(e),o.map[e.id]=e}function sC(o,e,i){const s=o.name,l=s.length;for(op.lastIndex=0;;){const f=op.exec(s),h=op.lastIndex;let d=f[1];const g=f[2]==="]",p=f[3];if(g&&(d=d|0),p===void 0||p==="["&&h+2===l){PS(i,p===void 0?new nC(d,o,e):new iC(d,o,e));break}else{let _=i.map[d];_===void 0&&(_=new aC(d),PS(i,_)),i=_}}}class Xc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=e.getActiveUniform(i,h),g=e.getUniformLocation(i,d.name);sC(d,g,this)}const l=[],f=[];for(const h of this.seq)h.type===e.SAMPLER_2D_SHADOW||h.type===e.SAMPLER_CUBE_SHADOW||h.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(h):f.push(h);l.length>0&&(this.seq=l.concat(f))}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],g=s[d.id];g.needsUpdate!==!1&&d.setValue(e,g.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function IS(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const rC=37297;let oC=0;function lC(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const FS=new ue;function uC(o){Re._getMatrix(FS,Re.workingColorSpace,o);const e=`mat3( ${FS.elements.map(i=>i.toFixed(4))} )`;switch(Re.getTransfer(o)){case Qc:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function zS(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+lC(o.getShaderSource(e),d)}else return f}function cC(o,e){const i=uC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fC={[lx]:"Linear",[ux]:"Reinhard",[cx]:"Cineon",[fx]:"ACESFilmic",[dx]:"AgX",[px]:"Neutral",[hx]:"Custom"};function hC(o,e){const i=fC[e];return i===void 0?(oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Uc=new j;function dC(){Re.getLuminanceCoefficients(Uc);const o=Uc.x.toFixed(4),e=Uc.y.toFixed(4),i=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nl).join(`
`)}function mC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function gC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Nl(o){return o!==""}function BS(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function HS(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _C=/^[ \t]*#include +<([\w\d./]+)>/gm;function cm(o){return o.replace(_C,vC)}function vC(o,e){const i=_e[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cm(i)}const SC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function GS(o){return o.replace(SC,xC)}function xC(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function VS(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const MC={[Ic]:"SHADOWMAP_TYPE_PCF",[wl]:"SHADOWMAP_TYPE_VSM"};function yC(o){return MC[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const EC={[Ol]:"ENVMAP_MODE_REFRACTION"};function TC(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":EC[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bC={[ox]:"ENVMAP_BLENDING_MULTIPLY",[lT]:"ENVMAP_BLENDING_MIX",[uT]:"ENVMAP_BLENDING_ADD"};function AC(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":bC[o.combine]||"ENVMAP_BLENDING_NONE"}function RC(o,e,i,s){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const g=yC(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=TC(i),_=AC(i),S=pC(i),E=mC(f),b=l.createProgram();let N,x,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(N=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Nl).join(`
`),N.length>0&&(N+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Nl).join(`
`),x.length>0&&(x+=`
`)):(N=[VS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nl).join(`
`),x=[VS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ha?"#define TONE_MAPPING":"",i.toneMapping!==Ha?_e.tonemapping_pars_fragment:"",i.toneMapping!==Ha?hC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,cC("linearToOutputTexel",i.outputColorSpace),dC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Nl).join(`
`)),h=cm(h),h=BS(h,i),h=HS(h,i),d=cm(d),d=BS(d,i),d=HS(d,i),h=GS(h),d=GS(d),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,N=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,x=["#define varying in",i.glslVersion===$v?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===$v?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const U=M+N+h,L=M+x+d,D=IS(l,l.VERTEX_SHADER,U),I=IS(l,l.FRAGMENT_SHADER,L);l.attachShader(b,D),l.attachShader(b,I),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function P(B){if(o.debug.checkShaderErrors){const k=l.getProgramInfoLog(b)||"",nt=l.getShaderInfoLog(D)||"",st=l.getShaderInfoLog(I)||"",H=k.trim(),$=nt.trim(),q=st.trim();let X=!0,ut=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(X=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,D,I);else{const tt=zS(l,D,"vertex"),ft=zS(l,I,"fragment");Ie("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+H+`
`+tt+`
`+ft)}else H!==""?oe("WebGLProgram: Program Info Log:",H):($===""||q==="")&&(ut=!1);ut&&(B.diagnostics={runnable:X,programLog:H,vertexShader:{log:$,prefix:N},fragmentShader:{log:q,prefix:x}})}l.deleteShader(D),l.deleteShader(I),y=new Xc(l,b),w=gC(l,b)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let J=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return J===!1&&(J=l.getProgramParameter(b,rC)),J},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=oC++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=D,this.fragmentShader=I,this}let CC=0;class wC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new DC(e),i.set(e,s)),s}}class DC{constructor(e){this.id=CC++,this.code=e,this.usedTimes=0}}function NC(o){return o===or||o===Yc||o===Zc}function UC(o,e,i,s,l,f){const h=new Cx,d=new wC,g=new Set,p=[],v=new Map,_=s.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(y){return g.add(y),y===0?"uv":`uv${y}`}function b(y,w,J,B,k,nt){const st=B.fog,H=k.geometry,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?B.environment:null,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||$,q),ut=S[y.type];let tt=s.precision;y.precision!==null&&(tt=s.getMaxPrecision(y.precision),tt!==y.precision&&oe("WebGLProgram.getParameters:",y.precision,"not supported, using",tt,"instead."));const ft=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,xt=ft!==void 0?ft.length:0;let zt=0;H.morphAttributes.position!==void 0&&(zt=1),H.morphAttributes.normal!==void 0&&(zt=2),H.morphAttributes.color!==void 0&&(zt=3);let Jt,C,Z,mt;if(ut){const Gt=fa[ut];Jt=Gt.vertexShader,C=Gt.fragmentShader}else{Jt=y.vertexShader,C=y.fragmentShader;const Gt=d.getVertexShaderStage(y),Le=d.getFragmentShaderStage(y);d.update(y,Gt,Le),Z=Gt.id,mt=Le.id}const yt=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),Bt=k.isInstancedMesh===!0,Qt=k.isBatchedMesh===!0,Mt=!!y.map,Lt=!!y.matcap,ge=!!X,le=ge&&X.isPMREMTexture===!0,ze=!!y.aoMap,Ne=!!y.lightMap,Ce=!!y.bumpMap&&y.wireframe===!1,ee=!!y.normalMap,nn=!!y.displacementMap,Qe=!!y.emissiveMap,dn=!!y.metalnessMap,Dn=!!y.roughnessMap,Nn=y.anisotropy>0,W=y.clearcoat>0,Hn=y.diffuseRoughness>0,He=y.dispersion>0,We=y.retroreflectivity>0,It=y.iridescence>0,Ye=y.sheen>0,$t=y.transmission>0,ae=Nn&&!!y.anisotropyMap,O=W&&!!y.clearcoatMap,T=W&&!!y.clearcoatNormalMap,it=W&&!!y.clearcoatRoughnessMap,bt=Hn&&!!y.diffuseRoughnessMap,St=It&&!!y.iridescenceMap,wt=It&&!!y.iridescenceThicknessMap,Ot=Ye&&!!y.sheenColorMap,ht=Ye&&!!y.sheenRoughnessMap,gt=!!y.specularMap,Dt=!!y.specularColorMap,z=!!y.specularIntensityMap,pt=$t&&!!y.transmissionMap,dt=$t&&!!y.thicknessMap,Nt=!!y.gradientMap,At=!!y.alphaMap,Ut=y.alphaTest>0,Kt=!!y.alphaHash,te=!!y.extensions;let Tt=Ha;y.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Tt=o.toneMapping);const kt=le?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ce={shaderID:ut,shaderType:y.type,shaderName:y.name,vertexShader:Jt,fragmentShader:C,defines:y.defines,customVertexShaderID:Z,customFragmentShaderID:mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:tt,batching:Qt,batchingColor:Qt&&k._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&k.instanceColor!==null,instancingMorph:Bt&&k.morphTexture!==null,outputColorSpace:yt===null?o.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Mt,matcap:Lt,envMap:ge,envMapMode:ge&&X.mapping,envMapPMREM:le,envMapMaxLod:le?kt.length-1:null,envMapSize:le?kt[0].width:null,aoMap:ze,lightMap:Ne,bumpMap:Ce,normalMap:ee,displacementMap:nn,emissiveMap:Qe,normalMapObjectSpace:ee&&y.normalMapType===hT,normalMapTangentSpace:ee&&y.normalMapType===jv,packedNormalMap:ee&&y.normalMapType===jv&&NC(y.normalMap.format),metalnessMap:dn,roughnessMap:Dn,anisotropy:Nn,anisotropyMap:ae,clearcoat:W,clearcoatMap:O,clearcoatNormalMap:T,clearcoatRoughnessMap:it,diffuseRoughness:Hn,diffuseRoughnessMap:bt,dispersion:He,retroreflection:We,iridescence:It,iridescenceMap:St,iridescenceThicknessMap:wt,sheen:Ye,sheenColorMap:Ot,sheenRoughnessMap:ht,specularMap:gt,specularColorMap:Dt,specularIntensityMap:z,transmission:$t,transmissionMap:pt,thicknessMap:dt,gradientMap:Nt,opaque:y.transparent===!1&&y.blending===Ul&&y.alphaToCoverage===!1,alphaMap:At,alphaTest:Ut,alphaHash:Kt,combine:y.combine,mapUv:Mt&&E(y.map.channel),aoMapUv:ze&&E(y.aoMap.channel),lightMapUv:Ne&&E(y.lightMap.channel),bumpMapUv:Ce&&E(y.bumpMap.channel),normalMapUv:ee&&E(y.normalMap.channel),displacementMapUv:nn&&E(y.displacementMap.channel),emissiveMapUv:Qe&&E(y.emissiveMap.channel),metalnessMapUv:dn&&E(y.metalnessMap.channel),roughnessMapUv:Dn&&E(y.roughnessMap.channel),anisotropyMapUv:ae&&E(y.anisotropyMap.channel),clearcoatMapUv:O&&E(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&E(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&E(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&E(y.diffuseRoughnessMap.channel),iridescenceMapUv:St&&E(y.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&E(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&E(y.sheenColorMap.channel),sheenRoughnessMapUv:ht&&E(y.sheenRoughnessMap.channel),specularMapUv:gt&&E(y.specularMap.channel),specularColorMapUv:Dt&&E(y.specularColorMap.channel),specularIntensityMapUv:z&&E(y.specularIntensityMap.channel),transmissionMapUv:pt&&E(y.transmissionMap.channel),thicknessMapUv:dt&&E(y.thicknessMap.channel),alphaMapUv:At&&E(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ee||Nn),vertexNormals:!!H.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(Mt||At),fog:!!st,useFog:y.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||H.attributes.normal===void 0&&ee===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Et,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:zt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:nt.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&J.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Mt&&y.map.isVideoTexture===!0&&Re.getTransfer(y.map.colorSpace)===qe,decodeVideoTextureEmissive:Qe&&y.emissiveMap.isVideoTexture===!0&&Re.getTransfer(y.emissiveMap.colorSpace)===qe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ha,flipSided:y.side===ri,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:te&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&y.extensions.multiDraw===!0||Qt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ce.vertexUv1s=g.has(1),ce.vertexUv2s=g.has(2),ce.vertexUv3s=g.has(3),g.clear(),ce}function N(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const J in y.defines)w.push(J),w.push(y.defines[J]);return y.isRawShaderMaterial===!1&&(x(w,y),M(w,y),w.push(o.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function x(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){h.disableAll(),w.instancing&&h.enable(0),w.instancingColor&&h.enable(1),w.instancingMorph&&h.enable(2),w.matcap&&h.enable(3),w.envMap&&h.enable(4),w.normalMapObjectSpace&&h.enable(5),w.normalMapTangentSpace&&h.enable(6),w.clearcoat&&h.enable(7),w.iridescence&&h.enable(8),w.alphaTest&&h.enable(9),w.vertexColors&&h.enable(10),w.vertexAlphas&&h.enable(11),w.vertexUv1s&&h.enable(12),w.vertexUv2s&&h.enable(13),w.vertexUv3s&&h.enable(14),w.vertexTangents&&h.enable(15),w.anisotropy&&h.enable(16),w.alphaHash&&h.enable(17),w.batching&&h.enable(18),w.dispersion&&h.enable(19),w.retroreflection&&h.enable(24),w.diffuseRoughness&&h.enable(25),w.batchingColor&&h.enable(20),w.gradientMap&&h.enable(21),w.packedNormalMap&&h.enable(22),w.vertexNormals&&h.enable(23),y.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reversedDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),w.numLightProbeGrids>0&&h.enable(22),w.hasPositionAttribute&&h.enable(23),y.push(h.mask)}function U(y){const w=S[y.type];let J;if(w){const B=fa[w];J=ib.clone(B.uniforms)}else J=y.uniforms;return J}function L(y,w){let J=v.get(w);return J!==void 0?++J.usedTimes:(J=new RC(o,w,y,l),p.push(J),v.set(w,J)),J}function D(y){if(--y.usedTimes===0){const w=p.indexOf(y);p[w]=p[p.length-1],p.pop(),v.delete(y.cacheKey),y.destroy()}}function I(y){d.remove(y)}function P(){d.dispose()}return{getParameters:b,getProgramCacheKey:N,getUniforms:U,acquireProgram:L,releaseProgram:D,releaseShaderCache:I,programs:p,dispose:P}}function LC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,g){o.get(h)[d]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function OC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function XS(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function kS(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function h(S){let E=0;return S.isInstancedMesh&&(E+=2),S.isSkinnedMesh&&(E+=1),E}function d(S,E,b,N,x,M){let U=o[e];return U===void 0?(U={id:S.id,object:S,geometry:E,material:b,materialVariant:h(S),groupOrder:N,renderOrder:S.renderOrder,z:x,group:M},o[e]=U):(U.id=S.id,U.object=S,U.geometry=E,U.material=b,U.materialVariant=h(S),U.groupOrder=N,U.renderOrder=S.renderOrder,U.z=x,U.group=M),e++,U}function g(S,E,b,N,x,M,U){U.reversedDepth===!0&&(x=-x);const L=d(S,E,b,N,x,M);b.transmission>0?s.push(L):b.transparent===!0?l.push(L):i.push(L)}function p(S,E,b,N,x,M){const U=d(S,E,b,N,x,M);b.transmission>0?s.unshift(U):b.transparent===!0?l.unshift(U):i.unshift(U)}function v(S,E){i.length>1&&i.sort(S||OC),s.length>1&&s.sort(E||XS),l.length>1&&l.sort(E||XS)}function _(){for(let S=e,E=o.length;S<E;S++){const b=o[S];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:g,unshift:p,finish:_,sort:v}}function PC(){let o=new WeakMap;function e(s,l){const f=o.get(s);let h;return f===void 0?(h=new kS,o.set(s,[h])):l>=f.length?(h=new kS,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function IC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new j,color:new Ue};break;case"SpotLight":i={position:new j,direction:new j,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new j,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new j,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":i={color:new Ue,position:new j,halfWidth:new j,halfHeight:new j};break}return o[e.id]=i,i}}}function FC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let zC=0;function BC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function HC(o){const e=new IC,i=FC(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new j);const l=new j,f=new $e,h=new $e;function d(p){let v=0,_=0,S=0;for(let nt=0;nt<9;nt++)s.probe[nt].set(0,0,0);let E=0,b=0,N=0,x=0,M=0,U=0,L=0,D=0,I=0,P=0,y=0,w=0,J=0,B=0;p.sort(BC);for(let nt=0,st=p.length;nt<st;nt++){const H=p[nt],$=H.color,q=H.intensity,X=H.distance;let ut=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===or?ut=H.shadow.map.texture:ut=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)v+=$.r*q,_+=$.g*q,S+=$.b*q;else if(H.isLightProbe){for(let tt=0;tt<9;tt++)s.probe[tt].addScaledVector(H.sh.coefficients[tt],q);B++}else if(H.isSunLight){const tt=e.get(H);if(tt.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const ft=H.shadow,xt=i.get(H);xt.shadowIntensity=ft.intensity,xt.shadowBias=ft.bias,xt.shadowNormalBias=ft.normalBias,xt.shadowRadius=ft.radius,xt.shadowMapSize.copy(ft.mapSize).multiply(ft.getFrameExtents()),s.sunShadow[b]=xt,s.sunShadowMap[b]=ut;const zt=ft.getViewportCount();for(let Jt=0;Jt<zt;Jt++)s.sunShadowMatrix[N+Jt]=ft.getMatrix(Jt),s.sunShadowCascade[N+Jt]=ft._cascadeData[Jt];N+=zt,b++}s.sun[E]=tt,E++}else if(H.isDirectionalLight){const tt=e.get(H);if(tt.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const ft=H.shadow,xt=i.get(H);xt.shadowIntensity=ft.intensity,xt.shadowBias=ft.bias,xt.shadowNormalBias=ft.normalBias,xt.shadowRadius=ft.radius,xt.shadowMapSize=ft.mapSize,s.directionalShadow[x]=xt,s.directionalShadowMap[x]=ut,s.directionalShadowMatrix[x]=H.shadow.matrix,I++}s.directional[x]=tt,x++}else if(H.isSpotLight){const tt=e.get(H);tt.position.setFromMatrixPosition(H.matrixWorld),tt.color.copy($).multiplyScalar(q),tt.distance=X,tt.coneCos=Math.cos(H.angle),tt.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),tt.decay=H.decay,s.spot[U]=tt;const ft=H.shadow;if(H.map&&(s.spotLightMap[w]=H.map,w++,ft.updateMatrices(H),H.castShadow&&J++),s.spotLightMatrix[U]=ft.matrix,H.castShadow){const xt=i.get(H);xt.shadowIntensity=ft.intensity,xt.shadowBias=ft.bias,xt.shadowNormalBias=ft.normalBias,xt.shadowRadius=ft.radius,xt.shadowMapSize=ft.mapSize,s.spotShadow[U]=xt,s.spotShadowMap[U]=ut,y++}U++}else if(H.isRectAreaLight){const tt=e.get(H);tt.color.copy($).multiplyScalar(q),tt.halfWidth.set(H.width*.5,0,0),tt.halfHeight.set(0,H.height*.5,0),s.rectArea[L]=tt,L++}else if(H.isPointLight){const tt=e.get(H);if(tt.color.copy(H.color).multiplyScalar(H.intensity),tt.distance=H.distance,tt.decay=H.decay,H.castShadow){const ft=H.shadow,xt=i.get(H);xt.shadowIntensity=ft.intensity,xt.shadowBias=ft.bias,xt.shadowNormalBias=ft.normalBias,xt.shadowRadius=ft.radius,xt.shadowMapSize=ft.mapSize,xt.shadowCameraNear=ft.camera.near,xt.shadowCameraFar=ft.camera.far,s.pointShadow[M]=xt,s.pointShadowMap[M]=ut,s.pointShadowMatrix[M]=H.shadow.matrix,P++}s.point[M]=tt,M++}else if(H.isHemisphereLight){const tt=e.get(H);tt.skyColor.copy(H.color).multiplyScalar(q),tt.groundColor.copy(H.groundColor).multiplyScalar(q),s.hemi[D]=tt,D++}}L>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Vt.LTC_FLOAT_1,s.rectAreaLTC2=Vt.LTC_FLOAT_2):(s.rectAreaLTC1=Vt.LTC_HALF_1,s.rectAreaLTC2=Vt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=_,s.ambient[2]=S;const k=s.hash;(k.sunLength!==E||k.directionalLength!==x||k.pointLength!==M||k.spotLength!==U||k.rectAreaLength!==L||k.hemiLength!==D||k.numSunShadows!==b||k.numDirectionalShadows!==I||k.numPointShadows!==P||k.numSpotShadows!==y||k.numSpotMaps!==w||k.numLightProbes!==B)&&(s.sun.length=E,s.directional.length=x,s.spot.length=U,s.rectArea.length=L,s.point.length=M,s.hemi.length=D,s.sunShadow.length=b,s.sunShadowMap.length=b,s.sunShadowMatrix.length=N,s.sunShadowCascade.length=N,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.directionalShadowMatrix.length=I,s.pointShadow.length=P,s.pointShadowMap.length=P,s.pointShadowMatrix.length=P,s.spotShadow.length=y,s.spotShadowMap.length=y,s.spotLightMatrix.length=y+w-J,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=J,s.numLightProbes=B,k.sunLength=E,k.directionalLength=x,k.pointLength=M,k.spotLength=U,k.rectAreaLength=L,k.hemiLength=D,k.numSunShadows=b,k.numDirectionalShadows=I,k.numPointShadows=P,k.numSpotShadows=y,k.numSpotMaps=w,k.numLightProbes=B,s.version=zC++)}function g(p,v){let _=0,S=0,E=0,b=0,N=0,x=0;const M=v.matrixWorldInverse;for(let U=0,L=p.length;U<L;U++){const D=p[U];if(D.isSunLight){const I=s.sun[_];I.direction.setFromMatrixPosition(D.matrixWorld),I.direction.transformDirection(M),_++}else if(D.isDirectionalLight){const I=s.directional[S];I.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(M),S++}else if(D.isSpotLight){const I=s.spot[b];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(M),I.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(M),b++}else if(D.isRectAreaLight){const I=s.rectArea[N];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(M),h.identity(),f.copy(D.matrixWorld),f.premultiply(M),h.extractRotation(f),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),I.halfWidth.applyMatrix4(h),I.halfHeight.applyMatrix4(h),N++}else if(D.isPointLight){const I=s.point[E];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(M),E++}else if(D.isHemisphereLight){const I=s.hemi[x];I.direction.setFromMatrixPosition(D.matrixWorld),I.direction.transformDirection(M),x++}}}return{setup:d,setupView:g,state:s}}function qS(o){const e=new HC(o),i=[],s=[],l=[];function f(_){v.camera=_,i.length=0,s.length=0,l.length=0}function h(_){_.isLightProbeGrid?l.push(_):i.push(_)}function d(_){s.push(_)}function g(){e.setup(i),l.sort((_,S)=>_.priority-S.priority||_.id-S.id)}function p(_){e.setupView(i,_)}const v={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:v,setupLights:g,setupLightsView:p,pushLight:h,pushShadow:d}}function GC(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new qS(o),e.set(l,[d])):f>=h.length?(d=new qS(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const VC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kC=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],qC=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],WS=new $e,Cl=new j,lp=new j;function WC(o,e,i){let s=new $c;const l=new me,f=new me,h=new ln,d=new ob,g=new lb,p={},v=i.maxTextureSize,_={[rr]:ri,[ri]:rr,[ha]:ha},S=new ka({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:VC,fragmentShader:XC}),E=S.clone();E.defines.HORIZONTAL_PASS=1;const b=new qa;b.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new Xa(b,S),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ic;let M=this.type;this.render=function(P,y,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;this.type===qE&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ic);const J=o.getRenderTarget(),B=o.getActiveCubeFace(),k=o.getActiveMipmapLevel(),nt=o.state;nt.setBlending(vo),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);const st=M!==this.type;st&&y.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach($=>$.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,$=P.length;H<$;H++){const q=P[H],X=q.shadow;if(X===void 0){oe("WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;l.copy(X.mapSize);const ut=X.getFrameExtents();l.multiply(ut),f.copy(X.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/ut.x),l.x=f.x*ut.x,X.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/ut.y),l.y=f.y*ut.y,X.mapSize.y=f.y));const tt=o.state.buffers.depth.getReversed();if(X.camera._reversedDepth=tt,X.map===null||st===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===wl){if(q.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new pa(l.x,l.y,{format:or,type:ga,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),X.map.texture.name=q.name+".shadowMap",X.map.depthTexture=new yo(l.x,l.y,Qi),X.map.depthTexture.name=q.name+".shadowMapDepth",X.map.depthTexture.format=ws,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Bn,X.map.depthTexture.magFilter=Bn}else q.isPointLight?(X.map=new Nm(l.x),X.map.depthTexture=new Ox(l.x,ma)):(X.map=new pa(l.x,l.y),X.map.depthTexture=new yo(l.x,l.y,ma)),X.map.depthTexture.name=q.name+".shadowMap",X.map.depthTexture.format=ws,this.type===Ic?(X.map.depthTexture.compareFunction=tt?Ex:yx,X.map.depthTexture.minFilter=Qn,X.map.depthTexture.magFilter=Qn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Bn,X.map.depthTexture.magFilter=Bn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==l.x||X.map.height!==l.y)&&X.map.setSize(l.x,l.y);const ft=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();q.isPointLight!==!0&&X.updateMatrices(q,w);const xt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let zt=0;zt<ft;zt++){const Jt=X.getCamera(zt);if(q.isPointLight){const C=X.camera,Z=X.matrix,mt=q.distance||C.far;mt!==C.far&&(C.far=mt,C.updateProjectionMatrix()),Cl.setFromMatrixPosition(q.matrixWorld),C.position.copy(Cl),lp.copy(C.position),lp.add(kC[zt]),C.up.copy(qC[zt]),C.lookAt(lp),C.updateMatrixWorld(),Z.makeTranslation(-Cl.x,-Cl.y,-Cl.z),WS.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),X._frustum.setFromProjectionMatrix(WS,C.coordinateSystem,C.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)o.setRenderTarget(X.map,zt),o.clear();else{zt===0&&(o.setRenderTarget(X.map),o.clear());const C=X.getViewport(zt);h.set(f.x*C.x,f.y*C.y,f.x*C.z,f.y*C.w),nt.viewport(h)}s=X.getFrustum(zt),D(y,w,Jt,q,xt,this.type)}X.isPointLightShadow!==!0&&this.type===wl&&U(X,w),X.needsUpdate=!1}M=this.type,x.needsUpdate=!1,o.setRenderTarget(J,B,k)};function U(P,y){const w=e.update(N);S.defines.VSM_SAMPLES!==P.blurSamples&&(S.defines.VSM_SAMPLES=P.blurSamples,E.defines.VSM_SAMPLES=P.blurSamples,S.needsUpdate=!0,E.needsUpdate=!0),P.mapPass===null?P.mapPass=new pa(l.x,l.y,{format:or,type:ga}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),S.uniforms.shadow_pass.value=P.map.depthTexture,S.uniforms.resolution.value.set(P.map.width,P.map.height),S.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(y,null,w,S,N,null),E.uniforms.shadow_pass.value=P.mapPass.texture,E.uniforms.resolution.value.set(P.map.width,P.map.height),E.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(y,null,w,E,N,null)}function L(P,y,w,J){let B=null;const k=w.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(k!==void 0)B=k;else if(B=w.isPointLight===!0?g:d,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const nt=B.uuid,st=y.uuid;let H=p[nt];H===void 0&&(H={},p[nt]=H);let $=H[st];$===void 0&&($=B.clone(),H[st]=$,y.addEventListener("dispose",I)),B=$}if(B.visible=y.visible,B.wireframe=y.wireframe,J===wl?B.side=y.shadowSide!==null?y.shadowSide:y.side:B.side=y.shadowSide!==null?y.shadowSide:_[y.side],B.alphaMap=y.alphaMap,B.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,B.map=y.map,B.clipShadows=y.clipShadows,B.clippingPlanes=y.clippingPlanes,B.clipIntersection=y.clipIntersection,B.displacementMap=y.displacementMap,B.displacementScale=y.displacementScale,B.displacementBias=y.displacementBias,B.wireframeLinewidth=y.wireframeLinewidth,B.linewidth=y.linewidth,w.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const nt=o.properties.get(B);nt.light=w}return B}function D(P,y,w,J,B,k){if(P.visible===!1)return;if(P.layers.test(B)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&k===wl)&&(!P.frustumCulled||P.intersectsFrustum(s))){P.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,P.matrixWorld);const H=e.update(P),$=P.material;if(Array.isArray($)){const q=H.groups;for(let X=0,ut=q.length;X<ut;X++){const tt=q[X],ft=$[tt.materialIndex];if(ft&&ft.visible){const xt=L(P,ft,J,k);P.onBeforeShadow(o,P,y,w,H,xt,tt),o.renderBufferDirect(w,null,H,xt,P,tt),P.onAfterShadow(o,P,y,w,H,xt,tt)}}}else if($.visible){const q=L(P,$,J,k);P.onBeforeShadow(o,P,y,w,H,q,null),o.renderBufferDirect(w,null,H,q,P,null),P.onAfterShadow(o,P,y,w,H,q,null)}}const st=P.children;for(let H=0,$=st.length;H<$;H++)D(st[H],y,w,J,B,k)}function I(P){P.target.removeEventListener("dispose",I);for(const w in p){const J=p[w],B=P.target.uuid;B in J&&(J[B].dispose(),delete J[B])}}}function YC(o,e){function i(){let z=!1;const pt=new ln;let dt=null;const Nt=new ln(0,0,0,0);return{setMask:function(At){dt!==At&&!z&&(o.colorMask(At,At,At,At),dt=At)},setLocked:function(At){z=At},setClear:function(At,Ut,Kt,te,Tt){Tt===!0&&(At*=te,Ut*=te,Kt*=te),pt.set(At,Ut,Kt,te),Nt.equals(pt)===!1&&(o.clearColor(At,Ut,Kt,te),Nt.copy(pt))},reset:function(){z=!1,dt=null,Nt.set(-1,0,0,0)}}}function s(){let z=!1,pt=!1,dt=null,Nt=null,At=null;return{setReversed:function(Ut){if(pt!==Ut){const Kt=e.get("EXT_clip_control");Ut?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),pt=Ut;const te=At;At=null,this.setClear(te)}},getReversed:function(){return pt},setTest:function(Ut){Ut?Et(o.DEPTH_TEST):Bt(o.DEPTH_TEST)},setMask:function(Ut){dt!==Ut&&!z&&(o.depthMask(Ut),dt=Ut)},setFunc:function(Ut){if(pt&&(Ut=yT[Ut]),Nt!==Ut){switch(Ut){case Mp:o.depthFunc(o.NEVER);break;case yp:o.depthFunc(o.ALWAYS);break;case Ep:o.depthFunc(o.LESS);break;case Ll:o.depthFunc(o.LEQUAL);break;case Tp:o.depthFunc(o.EQUAL);break;case bp:o.depthFunc(o.GEQUAL);break;case Ap:o.depthFunc(o.GREATER);break;case Rp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Nt=Ut}},setLocked:function(Ut){z=Ut},setClear:function(Ut){At!==Ut&&(At=Ut,pt&&(Ut=1-Ut),o.clearDepth(Ut))},reset:function(){z=!1,dt=null,Nt=null,At=null,pt=!1}}}function l(){let z=!1,pt=null,dt=null,Nt=null,At=null,Ut=null,Kt=null,te=null,Tt=null;return{setTest:function(kt){z||(kt?Et(o.STENCIL_TEST):Bt(o.STENCIL_TEST))},setMask:function(kt){pt!==kt&&!z&&(o.stencilMask(kt),pt=kt)},setFunc:function(kt,ce,Gt){(dt!==kt||Nt!==ce||At!==Gt)&&(o.stencilFunc(kt,ce,Gt),dt=kt,Nt=ce,At=Gt)},setOp:function(kt,ce,Gt){(Ut!==kt||Kt!==ce||te!==Gt)&&(o.stencilOp(kt,ce,Gt),Ut=kt,Kt=ce,te=Gt)},setLocked:function(kt){z=kt},setClear:function(kt){Tt!==kt&&(o.clearStencil(kt),Tt=kt)},reset:function(){z=!1,pt=null,dt=null,Nt=null,At=null,Ut=null,Kt=null,te=null,Tt=null}}}const f=new i,h=new s,d=new l;let g={};const p=new WeakMap;let v={},_={},S={},E=new WeakMap,b=[],N=null,x=!1,M=null,U=null,L=null,D=null,I=null,P=null,y=null,w=new Ue(0,0,0),J=0,B=!1,k=null,nt=null,st=null,H=null,$=null;const q=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ut=0;const tt=o.getParameter(o.VERSION);tt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(tt)[1]),X=ut>=1):tt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),X=ut>=2);let ft=null,xt={};const zt=o.getParameter(o.SCISSOR_BOX),Jt=o.getParameter(o.VIEWPORT),C=new ln().fromArray(zt),Z=new ln().fromArray(Jt);function mt(z,pt,dt,Nt){const At=new Uint8Array(4),Ut=o.createTexture();o.bindTexture(z,Ut),o.texParameteri(z,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(z,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Kt=0;Kt<dt;Kt++)z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY?o.texImage3D(pt,0,o.RGBA,1,1,Nt,0,o.RGBA,o.UNSIGNED_BYTE,At):o.texImage2D(pt+Kt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,At);return Ut}const yt={};yt[o.TEXTURE_2D]=mt(o.TEXTURE_2D,o.TEXTURE_2D,1),yt[o.TEXTURE_CUBE_MAP]=mt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[o.TEXTURE_2D_ARRAY]=mt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),yt[o.TEXTURE_3D]=mt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Et(o.DEPTH_TEST),h.setFunc(Ll),Ce(!1),ee(Kv),Et(o.CULL_FACE),ze(vo);function Et(z){v[z]!==!0&&(o.enable(z),v[z]=!0)}function Bt(z){v[z]!==!1&&(o.disable(z),v[z]=!1)}function Qt(z,pt){return S[z]!==pt?(o.bindFramebuffer(z,pt),S[z]=pt,z===o.DRAW_FRAMEBUFFER&&(S[o.FRAMEBUFFER]=pt),z===o.FRAMEBUFFER&&(S[o.DRAW_FRAMEBUFFER]=pt),!0):!1}function Mt(z,pt){let dt=b,Nt=!1;if(z){dt=E.get(pt),dt===void 0&&(dt=[],E.set(pt,dt));const At=z.textures;if(dt.length!==At.length||dt[0]!==o.COLOR_ATTACHMENT0){for(let Ut=0,Kt=At.length;Ut<Kt;Ut++)dt[Ut]=o.COLOR_ATTACHMENT0+Ut;dt.length=At.length,Nt=!0}}else dt[0]!==o.BACK&&(dt[0]=o.BACK,Nt=!0);Nt&&o.drawBuffers(dt)}function Lt(z){return N!==z?(o.useProgram(z),N=z,!0):!1}const ge={[ir]:o.FUNC_ADD,[WE]:o.FUNC_SUBTRACT,[YE]:o.FUNC_REVERSE_SUBTRACT};ge[ZE]=o.MIN,ge[KE]=o.MAX;const le={[QE]:o.ZERO,[xp]:o.ONE,[JE]:o.SRC_COLOR,[rx]:o.SRC_ALPHA,[iT]:o.SRC_ALPHA_SATURATE,[eT]:o.DST_COLOR,[$E]:o.DST_ALPHA,[jE]:o.ONE_MINUS_SRC_COLOR,[Wc]:o.ONE_MINUS_SRC_ALPHA,[nT]:o.ONE_MINUS_DST_COLOR,[tT]:o.ONE_MINUS_DST_ALPHA,[aT]:o.CONSTANT_COLOR,[sT]:o.ONE_MINUS_CONSTANT_COLOR,[rT]:o.CONSTANT_ALPHA,[oT]:o.ONE_MINUS_CONSTANT_ALPHA};function ze(z,pt,dt,Nt,At,Ut,Kt,te,Tt,kt){if(z===vo){x===!0&&(Bt(o.BLEND),x=!1);return}if(x===!1&&(Et(o.BLEND),x=!0),z!==sx){if(z!==M||kt!==B){if((U!==ir||I!==ir)&&(o.blendEquation(o.FUNC_ADD),U=ir,I=ir),kt)switch(z){case Ul:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Sp:o.blendFunc(o.ONE,o.ONE);break;case Qv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Jv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Ie("WebGLState: Invalid blending: ",z);break}else switch(z){case Ul:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Sp:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Qv:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jv:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",z);break}L=null,D=null,P=null,y=null,w.set(0,0,0),J=0,M=z,B=kt}return}At=At||pt,Ut=Ut||dt,Kt=Kt||Nt,(pt!==U||At!==I)&&(o.blendEquationSeparate(ge[pt],ge[At]),U=pt,I=At),(dt!==L||Nt!==D||Ut!==P||Kt!==y)&&(o.blendFuncSeparate(le[dt],le[Nt],le[Ut],le[Kt]),L=dt,D=Nt,P=Ut,y=Kt),(te.equals(w)===!1||Tt!==J)&&(o.blendColor(te.r,te.g,te.b,Tt),w.copy(te),J=Tt),M=z,B=!1}function Ne(z,pt){z.side===ha?Bt(o.CULL_FACE):Et(o.CULL_FACE);let dt=z.side===ri;pt&&(dt=!dt),Ce(dt),z.blending===Ul&&z.transparent===!1?ze(vo):ze(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),h.setFunc(z.depthFunc),h.setTest(z.depthTest),h.setMask(z.depthWrite),f.setMask(z.colorWrite);const Nt=z.stencilWrite;d.setTest(Nt),Nt&&(d.setMask(z.stencilWriteMask),d.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),d.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Qe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Et(o.SAMPLE_ALPHA_TO_COVERAGE):Bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(z){k!==z&&(z?o.frontFace(o.CW):o.frontFace(o.CCW),k=z)}function ee(z){z!==XE?(Et(o.CULL_FACE),z!==nt&&(z===Kv?o.cullFace(o.BACK):z===kE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Bt(o.CULL_FACE),nt=z}function nn(z){z!==st&&(X&&o.lineWidth(z),st=z)}function Qe(z,pt,dt){z?(Et(o.POLYGON_OFFSET_FILL),(H!==pt||$!==dt)&&(H=pt,$=dt,h.getReversed()&&(pt=-pt,dt=-dt),o.polygonOffset(pt,dt))):Bt(o.POLYGON_OFFSET_FILL)}function dn(z){z?Et(o.SCISSOR_TEST):Bt(o.SCISSOR_TEST)}function Dn(z){z===void 0&&(z=o.TEXTURE0+q-1),ft!==z&&(o.activeTexture(z),ft=z)}function Nn(z,pt,dt){dt===void 0&&(ft===null?dt=o.TEXTURE0+q-1:dt=ft);let Nt=xt[dt];Nt===void 0&&(Nt={type:void 0,texture:void 0},xt[dt]=Nt),(Nt.type!==z||Nt.texture!==pt)&&(ft!==dt&&(o.activeTexture(dt),ft=dt),o.bindTexture(z,pt||yt[z]),Nt.type=z,Nt.texture=pt)}function W(){const z=xt[ft];z!==void 0&&z.type!==void 0&&(o.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Hn(){try{o.compressedTexImage2D(...arguments)}catch(z){Ie("WebGLState:",z)}}function He(){try{o.compressedTexImage3D(...arguments)}catch(z){Ie("WebGLState:",z)}}function We(){try{o.texSubImage2D(...arguments)}catch(z){Ie("WebGLState:",z)}}function It(){try{o.texSubImage3D(...arguments)}catch(z){Ie("WebGLState:",z)}}function Ye(){try{o.compressedTexSubImage2D(...arguments)}catch(z){Ie("WebGLState:",z)}}function $t(){try{o.compressedTexSubImage3D(...arguments)}catch(z){Ie("WebGLState:",z)}}function ae(){try{o.texStorage2D(...arguments)}catch(z){Ie("WebGLState:",z)}}function O(){try{o.texStorage3D(...arguments)}catch(z){Ie("WebGLState:",z)}}function T(){try{o.texImage2D(...arguments)}catch(z){Ie("WebGLState:",z)}}function it(){try{o.texImage3D(...arguments)}catch(z){Ie("WebGLState:",z)}}function bt(z){return _[z]!==void 0?_[z]:o.getParameter(z)}function St(z,pt){_[z]!==pt&&(o.pixelStorei(z,pt),_[z]=pt)}function wt(z){C.equals(z)===!1&&(o.scissor(z.x,z.y,z.z,z.w),C.copy(z))}function Ot(z){Z.equals(z)===!1&&(o.viewport(z.x,z.y,z.z,z.w),Z.copy(z))}function ht(z,pt){let dt=p.get(pt);dt===void 0&&(dt=new WeakMap,p.set(pt,dt));let Nt=dt.get(z);Nt===void 0&&(Nt=o.getUniformBlockIndex(pt,z.name),o.uniformBlockBinding(pt,Nt,Nt),dt.set(z,Nt))}function gt(z,pt,dt){const At=p.get(pt).get(z);g[At]!==dt&&(o.bindBufferBase(o.UNIFORM_BUFFER,At,dt),g[At]=dt)}function Dt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),v={},_={},ft=null,xt={},S={},g={},E=new WeakMap,b=[],N=null,x=!1,M=null,U=null,L=null,D=null,I=null,P=null,y=null,w=new Ue(0,0,0),J=0,B=!1,k=null,nt=null,st=null,H=null,$=null,C.set(0,0,o.canvas.width,o.canvas.height),Z.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:Et,disable:Bt,bindFramebuffer:Qt,drawBuffers:Mt,useProgram:Lt,setBlending:ze,setMaterial:Ne,setFlipSided:Ce,setCullFace:ee,setLineWidth:nn,setPolygonOffset:Qe,setScissorTest:dn,activeTexture:Dn,bindTexture:Nn,unbindTexture:W,compressedTexImage2D:Hn,compressedTexImage3D:He,texImage2D:T,texImage3D:it,pixelStorei:St,getParameter:bt,updateUBOMapping:ht,uniformBlockBinding:gt,texStorage2D:ae,texStorage3D:O,texSubImage2D:We,texSubImage3D:It,compressedTexSubImage2D:Ye,compressedTexSubImage3D:$t,scissor:wt,viewport:Ot,reset:Dt}}function ZC(o,e,i,s,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new me,v=new WeakMap,_=new Set;let S;const E=new WeakMap,b=new Set,N=new FinalizationRegistry(O=>b.delete(O));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(O,T){return x?new OffscreenCanvas(O,T):jc("canvas")}function U(O,T,it){let bt=1;const St=ae(O);if((St.width>it||St.height>it)&&(bt=it/Math.max(St.width,St.height)),bt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const wt=Math.floor(bt*St.width),Ot=Math.floor(bt*St.height);S===void 0&&(S=M(wt,Ot));const ht=T?M(wt,Ot):S;return ht.width=wt,ht.height=Ot,ht.getContext("2d").drawImage(O,0,0,wt,Ot),oe("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+wt+"x"+Ot+")."),ht}else return"data"in O&&oe("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),O;return O}function L(O){return O.generateMipmaps}function D(O){o.generateMipmap(O)}function I(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(O,T,it,bt,St,wt=!1){if(O!==null){if(o[O]!==void 0)return o[O];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Ot;bt&&(Ot=e.get("EXT_texture_norm16"),Ot||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=T;if(T===o.RED&&(it===o.FLOAT&&(ht=o.R32F),it===o.HALF_FLOAT&&(ht=o.R16F),it===o.UNSIGNED_BYTE&&(ht=o.R8),it===o.UNSIGNED_SHORT&&Ot&&(ht=Ot.R16_EXT),it===o.SHORT&&Ot&&(ht=Ot.R16_SNORM_EXT)),T===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(ht=o.R8UI),it===o.UNSIGNED_SHORT&&(ht=o.R16UI),it===o.UNSIGNED_INT&&(ht=o.R32UI),it===o.BYTE&&(ht=o.R8I),it===o.SHORT&&(ht=o.R16I),it===o.INT&&(ht=o.R32I)),T===o.RG&&(it===o.FLOAT&&(ht=o.RG32F),it===o.HALF_FLOAT&&(ht=o.RG16F),it===o.UNSIGNED_BYTE&&(ht=o.RG8),it===o.UNSIGNED_SHORT&&Ot&&(ht=Ot.RG16_EXT),it===o.SHORT&&Ot&&(ht=Ot.RG16_SNORM_EXT)),T===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(ht=o.RG8UI),it===o.UNSIGNED_SHORT&&(ht=o.RG16UI),it===o.UNSIGNED_INT&&(ht=o.RG32UI),it===o.BYTE&&(ht=o.RG8I),it===o.SHORT&&(ht=o.RG16I),it===o.INT&&(ht=o.RG32I)),T===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),it===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),it===o.UNSIGNED_INT&&(ht=o.RGB32UI),it===o.BYTE&&(ht=o.RGB8I),it===o.SHORT&&(ht=o.RGB16I),it===o.INT&&(ht=o.RGB32I)),T===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),it===o.UNSIGNED_INT&&(ht=o.RGBA32UI),it===o.BYTE&&(ht=o.RGBA8I),it===o.SHORT&&(ht=o.RGBA16I),it===o.INT&&(ht=o.RGBA32I)),T===o.RGB&&(it===o.UNSIGNED_SHORT&&Ot&&(ht=Ot.RGB16_EXT),it===o.SHORT&&Ot&&(ht=Ot.RGB16_SNORM_EXT),it===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),it===o.UNSIGNED_INT_10F_11F_11F_REV&&(ht=o.R11F_G11F_B10F)),T===o.RGBA){const gt=wt?Qc:Re.getTransfer(St);it===o.FLOAT&&(ht=o.RGBA32F),it===o.HALF_FLOAT&&(ht=o.RGBA16F),it===o.UNSIGNED_BYTE&&(ht=gt===qe?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT&&Ot&&(ht=Ot.RGBA16_EXT),it===o.SHORT&&Ot&&(ht=Ot.RGBA16_SNORM_EXT),it===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function y(O,T){let it;return O?T===null||T===ma||T===Mo?it=o.DEPTH24_STENCIL8:T===Qi?it=o.DEPTH32F_STENCIL8:T===Pl&&(it=o.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ma||T===Mo?it=o.DEPTH_COMPONENT24:T===Qi?it=o.DEPTH_COMPONENT32F:T===Pl&&(it=o.DEPTH_COMPONENT16),it}function w(O,T){return L(O)===!0||O.isFramebufferTexture&&O.minFilter!==Bn&&O.minFilter!==Qn?Math.log2(Math.max(T.width,T.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?T.mipmaps.length:1}function J(O){const T=new WeakRef(O);s.get(O).__ref=T,b.add(T),N.register(O,T,T)}function B(O){const T=s.get(O).__ref;T!==void 0&&(b.delete(T),N.unregister(T))}function k(O){st(O.target)}function nt(O){H(O.target)}function st(O){O.removeEventListener("dispose",k),B(O),q(O),O.isVideoTexture&&v.delete(O),O.isHTMLTexture&&_.delete(O)}function H(O){O.removeEventListener("dispose",nt),B(O),ut(O)}function $(){for(const O of b){const T=O.deref();T!==void 0&&(T.isRenderTarget===!0?H(T):st(T))}b.clear(),_.clear()}function q(O){const T=s.get(O);if(T.__webglInit===void 0)return;const it=O.source,bt=E.get(it);if(bt){const St=bt[T.__cacheKey];St.usedTimes--,St.usedTimes===0&&X(O),Object.keys(bt).length===0&&E.delete(it)}s.remove(O)}function X(O){const T=s.get(O);o.deleteTexture(T.__webglTexture);const it=O.source,bt=E.get(it);delete bt[T.__cacheKey],h.memory.textures--}function ut(O){const T=s.get(O);T.__depthDisposeCallback&&T.__depthDisposeCallback();const it=O.depthTexture;if(it&&it.renderTarget===O&&st(it),O.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(T.__webglFramebuffer[St]))for(let wt=0;wt<T.__webglFramebuffer[St].length;wt++)o.deleteFramebuffer(T.__webglFramebuffer[St][wt]);else o.deleteFramebuffer(T.__webglFramebuffer[St]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[St])}else{if(Array.isArray(T.__webglFramebuffer))for(let St=0;St<T.__webglFramebuffer.length;St++)o.deleteFramebuffer(T.__webglFramebuffer[St]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let St=0;St<T.__webglColorRenderbuffer.length;St++)T.__webglColorRenderbuffer[St]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[St]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const bt=O.textures;for(let St=0,wt=bt.length;St<wt;St++){const Ot=s.get(bt[St]);Ot.__webglTexture&&(o.deleteTexture(Ot.__webglTexture),h.memory.textures--),s.remove(bt[St])}s.remove(O)}let tt=0;function ft(){tt=0}function xt(){return tt}function zt(O){tt=O}function Jt(){const O=tt;return O>=l.maxTextures&&oe("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+l.maxTextures),tt+=1,O}function C(O){const T=[];return T.push(O.wrapS),T.push(O.wrapT),T.push(O.wrapR||0),T.push(O.magFilter),T.push(O.minFilter),T.push(O.anisotropy),T.push(O.internalFormat),T.push(O.format),T.push(O.type),T.push(O.generateMipmaps),T.push(O.mipmapsAutoUpdate),T.push(O.premultiplyAlpha),T.push(O.flipY),T.push(O.unpackAlignment),T.push(O.colorSpace),T.join()}function Z(O,T){const it=s.get(O);if(O.isVideoTexture&&Ye(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&it.__version!==O.version){const bt=O.image;if(bt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(it,O,T);return}}else O.isExternalTexture&&(it.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+T)}function mt(O,T){const it=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){Ne(it,O,T);return}else O.isExternalTexture&&(it.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+T)}function yt(O,T){const it=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){Ne(it,O,T);return}i.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+T)}function Et(O,T){const it=s.get(O);if(O.version>0&&it.__version!==O.version){Ce(it,O,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+T)}const Bt={[Cp]:o.REPEAT,[Ki]:o.CLAMP_TO_EDGE,[wp]:o.MIRRORED_REPEAT},Qt={[Bn]:o.NEAREST,[cT]:o.NEAREST_MIPMAP_NEAREST,[lc]:o.NEAREST_MIPMAP_LINEAR,[Qn]:o.LINEAR,[zd]:o.LINEAR_MIPMAP_NEAREST,[Ba]:o.LINEAR_MIPMAP_LINEAR},Mt={[pT]:o.NEVER,[Tx]:o.ALWAYS,[mT]:o.LESS,[yx]:o.LEQUAL,[gT]:o.EQUAL,[Ex]:o.GEQUAL,[_T]:o.GREATER,[vT]:o.NOTEQUAL};function Lt(O,T){if(T.type===Qi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Qn||T.magFilter===zd||T.magFilter===lc||T.magFilter===Ba||T.minFilter===Qn||T.minFilter===zd||T.minFilter===lc||T.minFilter===Ba)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,Bt[T.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,Bt[T.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,Bt[T.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,Qt[T.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,Qt[T.minFilter]),T.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Mt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Bn||T.minFilter!==lc&&T.minFilter!==Ba||T.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const it=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function ge(O,T){let it=!1;O.__webglInit===void 0&&(O.__webglInit=!0,T.addEventListener("dispose",k),J(T));const bt=T.source;let St=E.get(bt);St===void 0&&(St={},E.set(bt,St));const wt=C(T);if(wt!==O.__cacheKey){St[wt]===void 0&&(St[wt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,it=!0),St[wt].usedTimes++;const Ot=St[O.__cacheKey];Ot!==void 0&&(St[O.__cacheKey].usedTimes--,Ot.usedTimes===0&&X(T)),O.__cacheKey=wt,O.__webglTexture=St[wt].texture}return it}function le(O,T,it){return Math.floor(Math.floor(O/it)/T)}function ze(O,T,it,bt){const wt=O.updateRanges;if(wt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,it,bt,T.data);else{wt.sort((z,pt)=>z.start-pt.start);let Ot=0;for(let z=1;z<wt.length;z++){const pt=wt[Ot],dt=wt[z],Nt=pt.start+pt.count,At=le(dt.start,T.width,4),Ut=le(pt.start,T.width,4);dt.start<=Nt+1&&At===Ut&&le(dt.start+dt.count-1,T.width,4)===At?pt.count=Math.max(pt.count,dt.start+dt.count-pt.start):(++Ot,wt[Ot]=dt)}wt.length=Ot+1;const ht=i.getParameter(o.UNPACK_ROW_LENGTH),gt=i.getParameter(o.UNPACK_SKIP_PIXELS),Dt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let z=0,pt=wt.length;z<pt;z++){const dt=wt[z],Nt=Math.floor(dt.start/4),At=Math.ceil(dt.count/4),Ut=Nt%T.width,Kt=Math.floor(Nt/T.width),te=At,Tt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(o.UNPACK_SKIP_ROWS,Kt),i.texSubImage2D(o.TEXTURE_2D,0,Ut,Kt,te,Tt,it,bt,T.data)}O.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ht),i.pixelStorei(o.UNPACK_SKIP_PIXELS,gt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Dt)}}function Ne(O,T,it){let bt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(bt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(bt=o.TEXTURE_3D);const St=ge(O,T),wt=T.source;i.bindTexture(bt,O.__webglTexture,o.TEXTURE0+it);const Ot=s.get(wt);if(wt.version!==Ot.__version||St===!0){if(i.activeTexture(o.TEXTURE0+it),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Tt=Re.getPrimaries(Re.workingColorSpace),kt=T.colorSpace===za?null:Re.getPrimaries(T.colorSpace),ce=T.colorSpace===za||Tt===kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment);let gt=U(T.image,!1,l.maxTextureSize);gt=$t(T,gt);const Dt=f.convert(T.format,T.colorSpace),z=f.convert(T.type);let pt=P(T.internalFormat,Dt,z,T.normalized,T.colorSpace,T.isVideoTexture);Lt(bt,T);let dt;const Nt=T.mipmaps,At=T.isVideoTexture!==!0,Ut=Ot.__version===void 0||St===!0,Kt=wt.dataReady,te=w(T,gt);if(T.isDepthTexture)pt=y(T.format===Rs,T.type),Ut&&(At?i.texStorage2D(o.TEXTURE_2D,1,pt,gt.width,gt.height):i.texImage2D(o.TEXTURE_2D,0,pt,gt.width,gt.height,0,Dt,z,null));else if(T.isDataTexture)if(Nt.length>0){At&&Ut&&i.texStorage2D(o.TEXTURE_2D,te,pt,Nt[0].width,Nt[0].height);for(let Tt=0,kt=Nt.length;Tt<kt;Tt++)dt=Nt[Tt],At?Kt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Dt,z,dt.data):i.texImage2D(o.TEXTURE_2D,Tt,pt,dt.width,dt.height,0,Dt,z,dt.data);T.generateMipmaps=!1}else At?(Ut&&i.texStorage2D(o.TEXTURE_2D,te,pt,gt.width,gt.height),Kt&&ze(T,gt,Dt,z)):i.texImage2D(o.TEXTURE_2D,0,pt,gt.width,gt.height,0,Dt,z,gt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){At&&Ut&&i.texStorage3D(o.TEXTURE_2D_ARRAY,te,pt,Nt[0].width,Nt[0].height,gt.depth);for(let Tt=0,kt=Nt.length;Tt<kt;Tt++)if(dt=Nt[Tt],T.format!==da)if(Dt!==null)if(At){if(Kt)if(T.layerUpdates.size>0){const ce=bS(dt.width,dt.height,T.format,T.type);for(const Gt of T.layerUpdates){const Le=dt.data.subarray(Gt*ce/dt.data.BYTES_PER_ELEMENT,(Gt+1)*ce/dt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,Gt,dt.width,dt.height,1,Dt,Le)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,dt.width,dt.height,gt.depth,Dt,dt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,pt,dt.width,dt.height,gt.depth,0,dt.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Kt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,dt.width,dt.height,gt.depth,Dt,z,dt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,pt,dt.width,dt.height,gt.depth,0,Dt,z,dt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{At&&Ut&&i.texStorage2D(o.TEXTURE_2D,te,pt,Nt[0].width,Nt[0].height);for(let Tt=0,kt=Nt.length;Tt<kt;Tt++)dt=Nt[Tt],T.format!==da?Dt!==null?At?Kt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Dt,dt.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,pt,dt.width,dt.height,0,dt.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Kt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Dt,z,dt.data):i.texImage2D(o.TEXTURE_2D,Tt,pt,dt.width,dt.height,0,Dt,z,dt.data)}else if(T.isDataArrayTexture)if(At){if(Ut&&i.texStorage3D(o.TEXTURE_2D_ARRAY,te,pt,gt.width,gt.height,gt.depth),Kt)if(T.layerUpdates.size>0){const Tt=bS(gt.width,gt.height,T.format,T.type);for(const kt of T.layerUpdates){const ce=gt.data.subarray(kt*Tt/gt.data.BYTES_PER_ELEMENT,(kt+1)*Tt/gt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,kt,gt.width,gt.height,1,Dt,z,ce)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Dt,z,gt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,pt,gt.width,gt.height,gt.depth,0,Dt,z,gt.data);else if(T.isData3DTexture)At?(Ut&&i.texStorage3D(o.TEXTURE_3D,te,pt,gt.width,gt.height,gt.depth),Kt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Dt,z,gt.data)):i.texImage3D(o.TEXTURE_3D,0,pt,gt.width,gt.height,gt.depth,0,Dt,z,gt.data);else if(T.isFramebufferTexture){if(Ut)if(At)i.texStorage2D(o.TEXTURE_2D,te,pt,gt.width,gt.height);else{let Tt=gt.width,kt=gt.height;for(let ce=0;ce<te;ce++)i.texImage2D(o.TEXTURE_2D,ce,pt,Tt,kt,0,Dt,z,null),Tt>>=1,kt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in o){const Tt=o.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),gt.parentNode!==Tt){Tt.appendChild(gt),_.add(T),Tt.onpaint=kt=>{const ce=kt.changedElements;for(const Gt of _)ce.includes(Gt.image)&&(Gt.needsUpdate=!0)},Tt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,gt);else{const ce=o.RGBA,Gt=o.RGBA,Le=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,ce,Gt,Le,gt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(At&&Ut){const Tt=ae(Nt[0]);i.texStorage2D(o.TEXTURE_2D,te,pt,Tt.width,Tt.height)}for(let Tt=0,kt=Nt.length;Tt<kt;Tt++)dt=Nt[Tt],At?Kt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Dt,z,dt):i.texImage2D(o.TEXTURE_2D,Tt,pt,Dt,z,dt);T.generateMipmaps=!1}else if(At){if(Ut){const Tt=ae(gt);i.texStorage2D(o.TEXTURE_2D,te,pt,Tt.width,Tt.height)}Kt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Dt,z,gt)}else i.texImage2D(o.TEXTURE_2D,0,pt,Dt,z,gt);L(T)&&T.mipmapsAutoUpdate===!0&&D(bt),Ot.__version=wt.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function Ce(O,T,it){if(T.image.length!==6)return;const bt=ge(O,T),St=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+it);const wt=s.get(St);if(St.version!==wt.__version||bt===!0){i.activeTexture(o.TEXTURE0+it);const Ot=Re.getPrimaries(Re.workingColorSpace),ht=T.colorSpace===za?null:Re.getPrimaries(T.colorSpace),gt=T.colorSpace===za||Ot===ht?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Dt=T.isCompressedTexture||T.image[0].isCompressedTexture,z=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let Gt=0;Gt<6;Gt++)!Dt&&!z?pt[Gt]=U(T.image[Gt],!0,l.maxCubemapSize):pt[Gt]=z?T.image[Gt].image:T.image[Gt],pt[Gt]=$t(T,pt[Gt]);const dt=pt[0],Nt=f.convert(T.format,T.colorSpace),At=f.convert(T.type);let Ut=P(T.internalFormat,Nt,At,T.normalized,T.colorSpace);const Kt=T.isVideoTexture!==!0,te=wt.__version===void 0||bt===!0,Tt=St.dataReady;let kt=w(T,dt);Lt(o.TEXTURE_CUBE_MAP,T);let ce;if(T.isDepthTexture){if(Ut=y(T.format===Rs,T.type),te)if(Kt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ut,dt.width,dt.height);else for(let Gt=0;Gt<6;Gt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ut,dt.width,dt.height,0,Nt,At,null)}else if(Dt){Kt&&te&&i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,Ut,dt.width,dt.height);for(let Gt=0;Gt<6;Gt++){ce=pt[Gt].mipmaps;for(let Le=0;Le<ce.length;Le++){const an=ce[Le];T.format!==da?Nt!==null?Kt?Tt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Le,0,0,an.width,an.height,Nt,an.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Le,Ut,an.width,an.height,0,an.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Le,0,0,an.width,an.height,Nt,At,an.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Le,Ut,an.width,an.height,0,Nt,At,an.data)}}}else{if(ce=T.mipmaps,Kt&&te){ce.length>0&&kt++;const Gt=ae(pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,Ut,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(z){Kt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,pt[Gt].width,pt[Gt].height,Nt,At,pt[Gt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ut,pt[Gt].width,pt[Gt].height,0,Nt,At,pt[Gt].data);for(let Le=0;Le<ce.length;Le++){const li=ce[Le].image[Gt].image;Kt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Le+1,0,0,li.width,li.height,Nt,At,li.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Le+1,Ut,li.width,li.height,0,Nt,At,li.data)}}else{Kt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,Nt,At,pt[Gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ut,Nt,At,pt[Gt]);for(let Le=0;Le<ce.length;Le++){const an=ce[Le];Kt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Le+1,0,0,Nt,At,an.image[Gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Le+1,Ut,Nt,At,an.image[Gt])}}}L(T)&&T.mipmapsAutoUpdate===!0&&D(o.TEXTURE_CUBE_MAP),wt.__version=St.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function ee(O,T,it,bt,St,wt){const Ot=f.convert(it.format,it.colorSpace),ht=f.convert(it.type),gt=P(it.internalFormat,Ot,ht,it.normalized,it.colorSpace),Dt=s.get(T),z=s.get(it);if(z.__renderTarget=T,!Dt.__hasExternalTextures){const pt=Math.max(1,T.width>>wt),dt=Math.max(1,T.height>>wt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,wt,gt,pt,dt,T.depth,0,Ot,ht,null):i.texImage2D(St,wt,gt,pt,dt,0,Ot,ht,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),It(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,bt,St,z.__webglTexture,0,We(T)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,bt,St,z.__webglTexture,wt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function nn(O,T,it){if(o.bindRenderbuffer(o.RENDERBUFFER,O),T.depthBuffer){const bt=T.depthTexture,St=bt&&bt.isDepthTexture?bt.type:null,wt=y(T.stencilBuffer,St),Ot=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;It(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,We(T),wt,T.width,T.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,We(T),wt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,wt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ot,o.RENDERBUFFER,O)}else{const bt=T.textures;for(let St=0;St<bt.length;St++){const wt=bt[St],Ot=f.convert(wt.format,wt.colorSpace),ht=f.convert(wt.type),gt=P(wt.internalFormat,Ot,ht,wt.normalized,wt.colorSpace);It(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,We(T),gt,T.width,T.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,We(T),gt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,gt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Qe(O,T,it){const bt=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const St=s.get(T.depthTexture);St.__renderTarget=T;const wt=bt?T.depthTexture.image[0]:T.depthTexture.image;(!St.__webglTexture||wt.width!==T.width||wt.height!==T.height)&&(wt.width=T.width,wt.height=T.height,T.depthTexture.needsUpdate=!0),bt?Et(T.depthTexture,0):Z(T.depthTexture,0);const Ot=St.__webglTexture,ht=We(T),gt=bt?o.TEXTURE_CUBE_MAP_POSITIVE_X+it:o.TEXTURE_2D,Dt=T.depthTexture.format===Rs?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(T.depthTexture.format===ws)It(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Dt,gt,Ot,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,Dt,gt,Ot,0);else if(T.depthTexture.format===Rs)It(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Dt,gt,Ot,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,Dt,gt,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(O){const T=s.get(O),it=O.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==O.depthTexture){const bt=O.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),bt){const St=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,bt.removeEventListener("dispose",St)};bt.addEventListener("dispose",St),T.__depthDisposeCallback=St}T.__boundDepthTexture=bt}if(O.depthTexture&&!T.__autoAllocateDepthBuffer)if(it)for(let bt=0;bt<6;bt++)Qe(T.__webglFramebuffer[bt],O,bt);else O.texture.mipmaps.length>0?Qe(T.__webglFramebuffer[0],O,0):Qe(T.__webglFramebuffer,O,0);else if(it){T.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[bt]),T.__webglDepthbuffer[bt]===void 0)T.__webglDepthbuffer[bt]=o.createRenderbuffer(),nn(T.__webglDepthbuffer[bt],O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer[bt];o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,wt)}}else if(O.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),nn(T.__webglDepthbuffer,O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,wt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Dn(O,T,it){const bt=s.get(O);T!==void 0&&ee(bt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&dn(O)}function Nn(O){const T=O.texture,it=s.get(O),bt=s.get(T);O.addEventListener("dispose",nt),J(O);const St=O.textures,wt=O.isWebGLCubeRenderTarget===!0,Ot=St.length>1;if(Ot||(bt.__webglTexture===void 0&&(bt.__webglTexture=o.createTexture()),bt.__version=T.version,h.memory.textures++),wt){it.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0){it.__webglFramebuffer[ht]=[];for(let gt=0;gt<T.mipmaps.length;gt++)it.__webglFramebuffer[ht][gt]=o.createFramebuffer()}else it.__webglFramebuffer[ht]=o.createFramebuffer()}else{if(T.mipmaps.length>0){it.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)it.__webglFramebuffer[ht]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(Ot)for(let ht=0,gt=St.length;ht<gt;ht++){const Dt=s.get(St[ht]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&It(O)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let ht=0;ht<St.length;ht++){const gt=St[ht];it.__webglColorRenderbuffer[ht]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[ht]);const Dt=f.convert(gt.format,gt.colorSpace),z=f.convert(gt.type),pt=P(gt.internalFormat,Dt,z,gt.normalized,gt.colorSpace,O.isXRRenderTarget===!0),dt=We(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,dt,pt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ht,o.RENDERBUFFER,it.__webglColorRenderbuffer[ht])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),nn(it.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(wt){i.bindTexture(o.TEXTURE_CUBE_MAP,bt.__webglTexture),Lt(o.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)ee(it.__webglFramebuffer[ht][gt],O,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else ee(it.__webglFramebuffer[ht],O,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);L(T)?D(o.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Ot){for(let ht=0,gt=St.length;ht<gt;ht++){const Dt=St[ht],z=s.get(Dt);let pt=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(pt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(pt,z.__webglTexture),Lt(pt,Dt),ee(it.__webglFramebuffer,O,Dt,o.COLOR_ATTACHMENT0+ht,pt,0),L(Dt)&&D(pt)}i.unbindTexture()}else{let ht=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ht=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ht,bt.__webglTexture),Lt(ht,T),T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)ee(it.__webglFramebuffer[gt],O,T,o.COLOR_ATTACHMENT0,ht,gt);else ee(it.__webglFramebuffer,O,T,o.COLOR_ATTACHMENT0,ht,0);L(T)?D(ht):T.mipmaps.length>0&&o.texParameteri(ht,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}O.depthBuffer&&dn(O)}function W(O){const T=O.textures;for(let it=0,bt=T.length;it<bt;it++){const St=T[it];if(L(St)&&St.mipmapsAutoUpdate===!0){const wt=I(O),Ot=s.get(St).__webglTexture;i.bindTexture(wt,Ot),D(wt),i.unbindTexture()}}}const Hn=[];function He(O){if(O.samples>0){if(It(O)===!1){const T=O.textures,it=O.width,bt=O.height;let St=o.COLOR_BUFFER_BIT;const wt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=s.get(O),ht=T.length>1;if(ht)for(let Dt=0;Dt<T.length;Dt++)i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Dt=0;Dt<T.length;Dt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),ht){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const z=s.get(T[Dt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,z,0)}o.blitFramebuffer(0,0,it,bt,0,0,it,bt,St,o.NEAREST),g===!0&&(Hn.length=0,Hn.push(o.COLOR_ATTACHMENT0+Dt),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Hn.push(wt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Hn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ht)for(let Dt=0;Dt<T.length;Dt++){i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const z=s.get(T[Dt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,z,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&g){const T=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function We(O){return Math.min(l.maxSamples,O.samples)}function It(O){const T=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ye(O){const T=h.render.frame;v.get(O)!==T&&(v.set(O,T),O.update())}function $t(O,T){const it=O.colorSpace,bt=O.format,St=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||it!==Kc&&it!==za&&(Re.getTransfer(it)===qe?(bt!==da||St!==Li)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",it)),T}function ae(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(p.width=O.naturalWidth||O.width,p.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(p.width=O.displayWidth,p.height=O.displayHeight):(p.width=O.width,p.height=O.height),p}this.allocateTextureUnit=Jt,this.resetTextureUnits=ft,this.getTextureUnits=xt,this.setTextureUnits=zt,this.setTexture2D=Z,this.setTexture2DArray=mt,this.setTexture3D=yt,this.setTextureCube=Et,this.rebindTextures=Dn,this.setupRenderTarget=Nn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=It,this.dispose=$}function KC(o,e){function i(s,l=za){let f;const h=Re.getTransfer(l);if(s===Li)return o.UNSIGNED_BYTE;if(s===Mm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===ym)return o.UNSIGNED_SHORT_5_5_5_1;if(s===vx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Sx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===gx)return o.BYTE;if(s===_x)return o.SHORT;if(s===Pl)return o.UNSIGNED_SHORT;if(s===xm)return o.INT;if(s===ma)return o.UNSIGNED_INT;if(s===Qi)return o.FLOAT;if(s===ga)return o.HALF_FLOAT;if(s===xx)return o.ALPHA;if(s===Mx)return o.RGB;if(s===da)return o.RGBA;if(s===ws)return o.DEPTH_COMPONENT;if(s===Rs)return o.DEPTH_STENCIL;if(s===Em)return o.RED;if(s===Tm)return o.RED_INTEGER;if(s===or)return o.RG;if(s===bm)return o.RG_INTEGER;if(s===Am)return o.RGBA_INTEGER;if(s===Fc||s===zc||s===Bc||s===Hc)if(h===qe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Fc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===zc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Bc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Hc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Fc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===zc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Bc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Hc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Dp||s===Np||s===Up||s===Lp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Dp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Np)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Up)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Lp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Op||s===Pp||s===Ip||s===Fp||s===zp||s===Yc||s===Bp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Op||s===Pp)return h===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Ip)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===Fp)return f.COMPRESSED_R11_EAC;if(s===zp)return f.COMPRESSED_SIGNED_R11_EAC;if(s===Yc)return f.COMPRESSED_RG11_EAC;if(s===Bp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Hp||s===Gp||s===Vp||s===Xp||s===kp||s===qp||s===Wp||s===Yp||s===Zp||s===Kp||s===Qp||s===Jp||s===jp||s===$p)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Hp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Gp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Vp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Xp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===kp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===qp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Wp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Yp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Zp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Kp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Qp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Jp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===jp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===$p)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===tm||s===em||s===nm)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===tm)return h===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===em)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===nm)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===im||s===am||s===Zc||s===sm)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===im)return f.COMPRESSED_RED_RGTC1_EXT;if(s===am)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Zc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===sm)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Mo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const QC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class jC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new Px(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ka({vertexShader:QC,fragmentShader:JC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Xa(new Hl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $C extends Ds{constructor(e,i){super();const s=this;let l=null,f=1,h=null,d="local-floor",g=1,p=null,v=null,_=null,S=null,E=null,b=null;const N=typeof XRWebGLBinding<"u",x=new jC,M={},U=i.getContextAttributes();let L=null,D=null;const I=[],P=[],y=new me;let w=null,J=null;const B=new Wi;B.viewport=new ln;const k=new Wi;k.viewport=new ln;const nt=[B,k],st=new cb;let H=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let Z=I[C];return Z===void 0&&(Z=new Wd,I[C]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(C){let Z=I[C];return Z===void 0&&(Z=new Wd,I[C]=Z),Z.getGripSpace()},this.getHand=function(C){let Z=I[C];return Z===void 0&&(Z=new Wd,I[C]=Z),Z.getHandSpace()};function q(C){const Z=P.indexOf(C.inputSource);if(Z===-1)return;const mt=I[Z];mt!==void 0&&(mt.update(C.inputSource,C.frame,p||h),mt.dispatchEvent({type:C.type,data:C.inputSource}))}function X(){l.removeEventListener("select",q),l.removeEventListener("selectstart",q),l.removeEventListener("selectend",q),l.removeEventListener("squeeze",q),l.removeEventListener("squeezestart",q),l.removeEventListener("squeezeend",q),l.removeEventListener("end",X),l.removeEventListener("inputsourceschange",ut);for(let C=0;C<I.length;C++){const Z=P[C];Z!==null&&(P[C]=null,I[C].disconnect(Z))}H=null,$=null,x.reset();for(const C in M)delete M[C];if(e.setRenderTarget(L),E=null,S=null,_=null,l=null,D=null,Jt.stop(),s.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),J!==null){const C=J.camera;C.fov=J.fov,C.zoom=J.zoom,C.updateProjectionMatrix(),J=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){f=C,s.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){d=C,s.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(C){p=C},this.getBaseLayer=function(){return S!==null?S:E},this.getBinding=function(){return _===null&&N&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(C){if(l=C,l!==null){if(L=e.getRenderTarget(),l.addEventListener("select",q),l.addEventListener("selectstart",q),l.addEventListener("selectend",q),l.addEventListener("squeeze",q),l.addEventListener("squeezestart",q),l.addEventListener("squeezeend",q),l.addEventListener("end",X),l.addEventListener("inputsourceschange",ut),U.xrCompatible!==!0&&await i.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,yt=null,Et=null;U.depth&&(Et=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,mt=U.stencil?Rs:ws,yt=U.stencil?Mo:ma);const Bt={colorFormat:i.RGBA8,depthFormat:Et,scaleFactor:f};_=this.getBinding(),S=_.createProjectionLayer(Bt),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),D=new pa(S.textureWidth,S.textureHeight,{format:da,type:Li,depthTexture:new yo(S.textureWidth,S.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{const mt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(l,i,mt),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),D=new pa(E.framebufferWidth,E.framebufferHeight,{format:da,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(g),p=null,h=await l.requestReferenceSpace(d),Jt.setContext(l),Jt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ut(C){for(let Z=0;Z<C.removed.length;Z++){const mt=C.removed[Z],yt=P.indexOf(mt);yt>=0&&(P[yt]=null,I[yt].disconnect(mt))}for(let Z=0;Z<C.added.length;Z++){const mt=C.added[Z];let yt=P.indexOf(mt);if(yt===-1){for(let Bt=0;Bt<I.length;Bt++)if(Bt>=P.length){P.push(mt),yt=Bt;break}else if(P[Bt]===null){P[Bt]=mt,yt=Bt;break}if(yt===-1)break}const Et=I[yt];Et&&Et.connect(mt)}}function tt(C,Z){Z===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(Z.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(l===null)return;let Z=C.near,mt=C.far;x.texture!==null&&(x.depthNear>0&&(Z=x.depthNear),x.depthFar>0&&(mt=x.depthFar)),st.near=k.near=B.near=Z,st.far=k.far=B.far=mt,(H!==st.near||$!==st.far)&&(l.updateRenderState({depthNear:st.near,depthFar:st.far}),H=st.near,$=st.far),st.layers.mask=C.layers.mask|6,B.layers.mask=st.layers.mask&-5,k.layers.mask=st.layers.mask&-3;const yt=C.parent,Et=st.cameras;tt(st,yt);for(let Bt=0;Bt<Et.length;Bt++)tt(Et[Bt],yt);st.projectionMatrix.copy(B.projectionMatrix),st.projectionMatrixInverse.copy(B.projectionMatrixInverse),J===null&&C.isPerspectiveCamera&&(J={camera:C,fov:C.fov,zoom:C.zoom}),ft(C,st,yt)};function ft(C,Z,mt){mt===null?C.matrix.copy(Z.matrixWorld):(C.matrix.copy(mt.matrixWorld),C.matrix.invert(),C.matrix.multiply(Z.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(Z.projectionMatrix),C.projectionMatrixInverse.copy(Z.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=rm*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return st},this.getFoveation=function(){if(!(S===null&&E===null))return g},this.setFoveation=function(C){g=C,S!==null&&(S.fixedFoveation=C),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=C)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(st)},this.getCameraTexture=function(C){return M[C]};let xt=null;function zt(C,Z){if(v=Z.getViewerPose(p||h),b=Z,v!==null){const mt=v.views;E!==null&&(e.setRenderTargetFramebuffer(D,E.framebuffer),e.setRenderTarget(D));let yt=!1;mt.length!==st.cameras.length&&(st.cameras.length=0,yt=!0);for(let Mt=0;Mt<mt.length;Mt++){const Lt=mt[Mt];let ge=null;if(E!==null)ge=E.getViewport(Lt);else{const ze=_.getViewSubImage(S,Lt);ge=ze.viewport,Mt===0&&(e.setRenderTargetTextures(D,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(D))}let le=nt[Mt];le===void 0&&(le=new Wi,le.layers.enable(Mt),le.viewport=new ln,nt[Mt]=le),le.matrix.fromArray(Lt.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Lt.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(ge.x,ge.y,ge.width,ge.height),Mt===0&&(st.matrix.copy(le.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale)),yt===!0&&st.cameras.push(le)}const Et=l.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&N){_=s.getBinding();const Mt=_.getDepthInformation(mt[0]);Mt&&Mt.isValid&&Mt.texture&&x.init(Mt,l.renderState)}if(Et&&Et.includes("camera-access")&&N){e.state.unbindTexture(),_=s.getBinding();for(let Mt=0;Mt<mt.length;Mt++){const Lt=mt[Mt].camera;if(Lt){let ge=M[Lt];ge||(ge=new Px,M[Lt]=ge);const le=_.getCameraImage(Lt);ge.sourceTexture=le}}}}for(let mt=0;mt<I.length;mt++){const yt=P[mt],Et=I[mt];yt!==null&&Et!==void 0&&Et.update(yt,Z,p||h)}xt&&xt(C,Z),Z.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Z}),b=null}const Jt=new zx;Jt.setAnimationLoop(zt),this.setAnimationLoop=function(C){xt=C},this.dispose=function(){}}}const t3=new $e,Zx=new ue;Zx.set(-1,0,0,0,1,0,0,0,1);function e3(o,e){function i(x,M){x.matrixAutoUpdate===!0&&x.updateMatrix(),M.value.copy(x.matrix)}function s(x,M){M.color.getRGB(x.fogColor.value,Ix(o)),M.isFog?(x.fogNear.value=M.near,x.fogFar.value=M.far):M.isFogExp2&&(x.fogDensity.value=M.density)}function l(x,M,U,L,D){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?f(x,M):M.isMeshLambertMaterial?(f(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(f(x,M),_(x,M)):M.isMeshPhongMaterial?(f(x,M),v(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(f(x,M),S(x,M),M.isMeshPhysicalMaterial&&E(x,M,D)):M.isMeshMatcapMaterial?(f(x,M),b(x,M)):M.isMeshDepthMaterial?f(x,M):M.isMeshDistanceMaterial?(f(x,M),N(x,M)):M.isMeshNormalMaterial?f(x,M):M.isLineBasicMaterial?(h(x,M),M.isLineDashedMaterial&&d(x,M)):M.isPointsMaterial?g(x,M,U,L):M.isSpriteMaterial?p(x,M):M.isShadowMaterial?(x.color.value.copy(M.color),x.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function f(x,M){x.opacity.value=M.opacity,M.color&&x.diffuse.value.copy(M.color),M.emissive&&x.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.bumpMap&&(x.bumpMap.value=M.bumpMap,i(M.bumpMap,x.bumpMapTransform),x.bumpScale.value=M.bumpScale,M.side===ri&&(x.bumpScale.value*=-1)),M.normalMap&&(x.normalMap.value=M.normalMap,i(M.normalMap,x.normalMapTransform),x.normalScale.value.copy(M.normalScale),M.side===ri&&x.normalScale.value.negate()),M.displacementMap&&(x.displacementMap.value=M.displacementMap,i(M.displacementMap,x.displacementMapTransform),x.displacementScale.value=M.displacementScale,x.displacementBias.value=M.displacementBias),M.emissiveMap&&(x.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,x.emissiveMapTransform)),M.specularMap&&(x.specularMap.value=M.specularMap,i(M.specularMap,x.specularMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest);const U=e.get(M),L=U.envMap,D=U.envMapRotation;L&&(x.envMap.value=L,x.envMapRotation.value.setFromMatrix4(t3.makeRotationFromEuler(D)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Zx),x.reflectivity.value=M.reflectivity,x.ior.value=M.ior,x.refractionRatio.value=M.refractionRatio),M.lightMap&&(x.lightMap.value=M.lightMap,x.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,x.lightMapTransform)),M.aoMap&&(x.aoMap.value=M.aoMap,x.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,x.aoMapTransform))}function h(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform))}function d(x,M){x.dashSize.value=M.dashSize,x.totalSize.value=M.dashSize+M.gapSize,x.scale.value=M.scale}function g(x,M,U,L){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.size.value=M.size*U,x.scale.value=L*.5,M.map&&(x.map.value=M.map,i(M.map,x.uvTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function p(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.rotation.value=M.rotation,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function v(x,M){x.specular.value.copy(M.specular),x.shininess.value=Math.max(M.shininess,1e-4)}function _(x,M){M.gradientMap&&(x.gradientMap.value=M.gradientMap)}function S(x,M){x.metalness.value=M.metalness,M.metalnessMap&&(x.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,x.metalnessMapTransform)),x.roughness.value=M.roughness,M.roughnessMap&&(x.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,x.roughnessMapTransform)),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)}function E(x,M,U){x.ior.value=M.ior,M.diffuseRoughness>0&&(x.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),M.sheen>0&&(x.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),x.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(x.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,x.sheenColorMapTransform)),M.sheenRoughnessMap&&(x.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,x.sheenRoughnessMapTransform))),M.clearcoat>0&&(x.clearcoat.value=M.clearcoat,x.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(x.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,x.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(x.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===ri&&x.clearcoatNormalScale.value.negate())),M.dispersion>0&&(x.dispersion.value=M.dispersion),M.retroreflectivity>0&&(x.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(x.iridescence.value=M.iridescence,x.iridescenceIOR.value=M.iridescenceIOR,x.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(x.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,x.iridescenceMapTransform)),M.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),M.transmission>0&&(x.transmission.value=M.transmission,x.transmissionSamplerMap.value=U.texture,x.transmissionSamplerSize.value.set(U.width,U.height),M.transmissionMap&&(x.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,x.transmissionMapTransform)),x.thickness.value=M.thickness,M.thicknessMap&&(x.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=M.attenuationDistance,x.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(x.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(x.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=M.specularIntensity,x.specularColor.value.copy(M.specularColor),M.specularColorMap&&(x.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,x.specularColorMapTransform)),M.specularIntensityMap&&(x.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,x.specularIntensityMapTransform))}function b(x,M){M.matcap&&(x.matcap.value=M.matcap)}function N(x,M){const U=e.get(M).light;x.referencePosition.value.setFromMatrixPosition(U.matrixWorld),x.nearDistance.value=U.shadow.camera.near,x.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function n3(o,e,i,s){let l={},f={};function h(U,L){const D=L.program;s.uniformBlockBinding(U,D,l[U.id])}function d(U,L){let D=l[U.id];D===void 0&&(b(U),D=g(U),l[U.id]=D,U.addEventListener("dispose",x));const I=L.program;s.updateUBOMapping(U,I);const P=e.render.frame;f[U.id]!==P&&(p(U),f[U.id]=P)}function g(U){const L=o.createBuffer(),D=U.__size,I=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,L),o.bufferData(o.UNIFORM_BUFFER,D,I),o.bindBuffer(o.UNIFORM_BUFFER,null),L}function p(U){const L=l[U.id],D=U.uniforms,I=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let P=0,y=D.length;P<y;P++){const w=D[P];if(Array.isArray(w))for(let J=0,B=w.length;J<B;J++)v(w[J],P,J,I);else v(w,P,0,I)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function v(U,L,D,I){if(S(U,L,D,I)===!0){const P=U.__offset,y=U.value;if(Array.isArray(y)){let w=0;for(let J=0;J<y.length;J++){const B=y[J],k=N(B,!0);_(B,U.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else _(y,U.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,P,U.__data)}}function _(U,L,D){typeof U=="number"||typeof U=="boolean"?L[D]=U:U.isMatrix3?(L[D]=U.elements[0],L[D+1]=U.elements[1],L[D+2]=U.elements[2],L[D+3]=0,L[D+4]=U.elements[3],L[D+5]=U.elements[4],L[D+6]=U.elements[5],L[D+7]=0,L[D+8]=U.elements[6],L[D+9]=U.elements[7],L[D+10]=U.elements[8],L[D+11]=0):ArrayBuffer.isView(U)?L.set(U.subarray(0,L.length-D),D):U.toArray(L,D)}function S(U,L,D,I){const P=U.value,y=L+"_"+D;if(Array.isArray(P)){I[y]===void 0&&(I[y]=[]);const w=I[y];let J=!1;for(let B=0;B<P.length;B++)E(P[B],w,B)===!0&&(J=!0);return J}return E(P,I,y)}function E(U,L,D){if(L[D]===void 0)return typeof U=="number"||typeof U=="boolean"?L[D]=U:ArrayBuffer.isView(U)?L[D]=U.slice():L[D]=U.clone(),!0;{const I=L[D];if(typeof U=="number"||typeof U=="boolean"){if(I!==U)return L[D]=U,!0}else{if(ArrayBuffer.isView(U))return!0;if(I.equals(U)===!1)return I.copy(U),!0}}return!1}function b(U){const L=U.uniforms;let D=0;const I=16;for(let y=0,w=L.length;y<w;y++){const J=Array.isArray(L[y])?L[y]:[L[y]];for(let B=0,k=J.length;B<k;B++){const nt=J[B],st=Array.isArray(nt.value)?nt.value:[nt.value],H=Array.isArray(L[y])||Array.isArray(nt.value);let $=D;for(let X=0,ut=st.length;X<ut;X++){const tt=st[X],ft=N(tt,H),xt=D%I,zt=xt%ft.boundary,Jt=xt+zt;D+=zt,Jt!==0&&I-Jt<ft.storage&&(D+=I-Jt),X===0&&($=D),D+=ft.storage}const q=nt.type==="int"?Int32Array:nt.type==="uint"?Uint32Array:Float32Array;nt.__data=new q((D-$)/Float32Array.BYTES_PER_ELEMENT),nt.__offset=$}}const P=D%I;return P>0&&(D+=I-P),U.__size=D,U.__cache={},this}function N(U,L){const D={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(D.boundary=4,D.storage=4):U.isVector2?(D.boundary=8,D.storage=8):U.isVector3||U.isColor?(D.boundary=16,D.storage=12):U.isVector4?(D.boundary=16,D.storage=16):U.isMatrix3?(D.boundary=16,D.storage=48):U.isMatrix4?(D.boundary=16,D.storage=64):U.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(U)?(D.boundary=16,D.storage=U.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",U),L===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function x(U){const L=U.target;L.removeEventListener("dispose",x),o.deleteBuffer(l[L.id]),delete l[L.id],delete f[L.id]}function M(){for(const U in l)o.deleteBuffer(l[U]);l={},f={}}return{bind:h,update:d,dispose:M}}const i3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ca=null;function a3(){return ca===null&&(ca=new Ux(i3,16,16,or,ga),ca.name="DFG_LUT",ca.minFilter=Qn,ca.magFilter=Qn,ca.wrapS=Ki,ca.wrapT=Ki,ca.generateMipmaps=!1,ca.needsUpdate=!0),ca}class s3{constructor(e={}){const{canvas:i=xT(),context:s=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:S=!1,outputBufferType:E=Li}=e;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=h;const N=E,x=new Set([Am,bm,Tm]),M=new Set([Li,ma,Pl,Mo,Mm,ym]),U=new Uint32Array(4),L=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]};let I=null,P=null;const y=[],w=[];let J=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ha,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let k=!1,nt=null,st=null,H=null,$=null;this._outputColorSpace=Ui;let q=0,X=0,ut=null,tt=-1,ft=null;const xt=new ln,zt=new ln;let Jt=null;const C=new Ue(0);let Z=0,mt=i.width,yt=i.height,Et=1,Bt=null,Qt=null;const Mt=new ln(0,0,mt,yt),Lt=new ln(0,0,mt,yt);let ge=!1;const le=new $c,ze=new Dm;let Ne=!1,Ce=!1;const ee=new $e,nn=new j,Qe=new ln,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dn=!1;function Nn(){return ut===null?Et:1}let W=s;function Hn(R,G){return i.getContext(R,G)}let He,We,It,Ye,$t,ae,O,T,it,bt,St,wt,Ot,ht,gt,Dt,z,pt,dt,Nt,At,Ut,Kt;try{const R={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Sm}`),i.addEventListener("webglcontextlost",kt,!1),i.addEventListener("webglcontextrestored",ce,!1),i.addEventListener("webglcontextcreationerror",Gt,!1),W===null){const G="webgl2";if(W=Hn(G,R),W===null)throw Hn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(R){throw i.removeEventListener("webglcontextlost",kt,!1),i.removeEventListener("webglcontextrestored",ce,!1),i.removeEventListener("webglcontextcreationerror",Gt,!1),Ie("WebGLRenderer: "+R.message),R}function te(){He=new lR(W),He.init(),At=new KC(W,He),We=new J1(W,He,e,At),It=new YC(W,He),We.reversedDepthBuffer&&S&&It.buffers.depth.setReversed(!0),st=W.createFramebuffer(),H=W.createFramebuffer(),$=W.createFramebuffer(),Ye=new fR(W),$t=new LC,ae=new ZC(W,He,It,$t,We,At,Ye),O=new oR(B),T=new db(W),Ut=new K1(W,T),it=new uR(W,T,Ye,Ut),bt=new dR(W,it,T,Ut,Ye),pt=new hR(W,We,ae),gt=new j1($t),St=new UC(B,O,He,We,Ut,gt),wt=new e3(B,$t),Ot=new PC,ht=new GC(He),z=new Z1(B,O,It,bt,b,g),Dt=new WC(B,bt,We),Kt=new n3(W,Ye,We,It),dt=new Q1(W,He,Ye),Nt=new cR(W,He,Ye),Ye.programs=St.programs,B.capabilities=We,B.extensions=He,B.properties=$t,B.renderLists=Ot,B.shadowMap=Dt,B.state=It,B.info=Ye}N!==Li&&(J=new mR(N,i.width,i.height,d,l,f));const Tt=new $C(B,W);this.xr=Tt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=He.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=He.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(R){R!==void 0&&(Et=R,this.setSize(mt,yt,!1))},this.getSize=function(R){return R.set(mt,yt)},this.setSize=function(R,G,ct=!0){if(Tt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=R,yt=G,i.width=Math.floor(R*Et),i.height=Math.floor(G*Et),ct===!0&&(i.style.width=R+"px",i.style.height=G+"px"),J!==null&&J.setSize(i.width,i.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(mt*Et,yt*Et).floor()},this.setDrawingBufferSize=function(R,G,ct){mt=R,yt=G,Et=ct,i.width=Math.floor(R*ct),i.height=Math.floor(G*ct),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(N===Li){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}J.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(xt)},this.getViewport=function(R){return R.copy(Mt)},this.setViewport=function(R,G,ct,at){R.isVector4?Mt.set(R.x,R.y,R.z,R.w):Mt.set(R,G,ct,at),It.viewport(xt.copy(Mt).multiplyScalar(Nn()).round())},this.getScissor=function(R){return R.copy(Lt)},this.setScissor=function(R,G,ct,at){R.isVector4?Lt.set(R.x,R.y,R.z,R.w):Lt.set(R,G,ct,at),It.scissor(zt.copy(Lt).multiplyScalar(Nn()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(R){It.setScissorTest(ge=R)},this.setOpaqueSort=function(R){Bt=R},this.setTransparentSort=function(R){Qt=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,ct=!0){let at=0;if(R){let rt=!1;if(ut!==null){const Rt=ut.texture.format;rt=x.has(Rt)}if(rt){const Rt=ut.texture.type,Xt=M.has(Rt),Ct=z.getClearColor(),Ft=z.getClearAlpha(),Wt=Ct.r,ne=Ct.g,fe=Ct.b;Xt?(U[0]=Wt,U[1]=ne,U[2]=fe,U[3]=Ft,W.clearBufferuiv(W.COLOR,0,U)):(L[0]=Wt,L[1]=ne,L[2]=fe,L[3]=Ft,W.clearBufferiv(W.COLOR,0,L))}else at|=W.COLOR_BUFFER_BIT}G&&(at|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(at|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&W.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),nt=R},this.dispose=function(){i.removeEventListener("webglcontextlost",kt,!1),i.removeEventListener("webglcontextrestored",ce,!1),i.removeEventListener("webglcontextcreationerror",Gt,!1),z.dispose(),Ot.dispose(),ht.dispose(),ae.dispose(),$t.dispose(),O.dispose(),bt.dispose(),it.dispose(),Ut.dispose(),Kt.dispose(),St.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Wa),Tt.removeEventListener("sessionend",Ro),_a.stop()};function kt(R){R.preventDefault(),eS("WebGLRenderer: Context Lost."),k=!0}function ce(){eS("WebGLRenderer: Context Restored."),k=!1;const R=Ye.autoReset,G=Dt.enabled,ct=Dt.autoUpdate,at=Dt.needsUpdate,rt=Dt.type;te(),Ye.autoReset=R,Dt.enabled=G,Dt.autoUpdate=ct,Dt.needsUpdate=at,Dt.type=rt}function Gt(R){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Le(R){const G=R.target;G.removeEventListener("dispose",Le),an(G)}function an(R){li(R),$t.remove(R)}function li(R){const G=$t.get(R).programs;G!==void 0&&(G.forEach(function(ct){St.releaseProgram(ct)}),R.isShaderMaterial&&St.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,ct,at,rt,Rt){G===null&&(G=dn);const Xt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Ct=Vl(R,G,ct,at,rt);It.setMaterial(at,Xt);let Ft=ct.index,Wt=1;if(at.wireframe===!0){if(Ft=it.getWireframeAttribute(ct),Ft===void 0)return;Wt=2}const ne=ct.drawRange,fe=ct.attributes.position;let Pt=ne.start*Wt,ve=(ne.start+ne.count)*Wt;Rt!==null&&(Pt=Math.max(Pt,Rt.start*Wt),ve=Math.min(ve,(Rt.start+Rt.count)*Wt)),Ft!==null?(Pt=Math.max(Pt,0),ve=Math.min(ve,Ft.count)):fe!=null&&(Pt=Math.max(Pt,0),ve=Math.min(ve,fe.count));const sn=ve-Pt;if(sn<0||sn===1/0)return;Ut.setup(rt,at,Ct,ct,Ft);let Ge,Ae=dt;if(Ft!==null&&(Ge=T.get(Ft),Ae=Nt,Ae.setIndex(Ge)),rt.isMesh)at.wireframe===!0?(It.setLineWidth(at.wireframeLinewidth*Nn()),Ae.setMode(W.LINES)):Ae.setMode(W.TRIANGLES);else if(rt.isLine){let rn=at.linewidth;rn===void 0&&(rn=1),It.setLineWidth(rn*Nn()),rt.isLineSegments?Ae.setMode(W.LINES):rt.isLineLoop?Ae.setMode(W.LINE_LOOP):Ae.setMode(W.LINE_STRIP)}else rt.isPoints?Ae.setMode(W.POINTS):rt.isSprite&&Ae.setMode(W.TRIANGLES);if(rt.isBatchedMesh)if(He.get("WEBGL_multi_draw"))Ae.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const rn=rt._multiDrawStarts,Yt=rt._multiDrawCounts,bn=rt._multiDrawCount,we=Ft?T.get(Ft).bytesPerElement:1,va=$t.get(at).currentProgram.getUniforms();for(let se=0;se<bn;se++)va.setValue(W,"_gl_DrawID",se),Ae.render(rn[se]/we,Yt[se])}else if(rt.isInstancedMesh)Ae.renderInstances(Pt,sn,rt.count);else if(ct.isInstancedBufferGeometry){const rn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Yt=Math.min(ct.instanceCount,rn);Ae.renderInstances(Pt,sn,Yt)}else Ae.render(Pt,sn)};function Ns(R,G,ct,at){nt!==null&&R.isNodeMaterial&&nt.setObject(at,R),Ne===!0&&gt.setState(R,ct,!1),R.transparent===!0&&R.side===ha&&R.forceSinglePass===!1?(R.side=ri,R.needsUpdate=!0,Za(R,G,at),R.side=rr,R.needsUpdate=!0,Za(R,G,at),R.side=ha):Za(R,G,at)}this.compile=function(R,G,ct=null){ct===null&&(ct=R),nt!==null&&nt.renderStart(R,G,ct),P=ht.get(ct),P.init(G),w.push(P),ct.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),R!==ct&&R.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),P.setupLights(),nt!==null&&nt.updateLights(P.state.lightsArray),Ce=this.localClippingEnabled,Ne=gt.init(this.clippingPlanes,Ce),Ne===!0&&gt.setGlobalState(this.clippingPlanes,G),nt!==null&&Dt.render(P.state.shadowsArray,ct,G);const at=new Set;return R.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Rt=rt.material;if(Rt)if(Array.isArray(Rt))for(let Xt=0;Xt<Rt.length;Xt++){const Ct=Rt[Xt];Ns(Ct,ct,G,rt),at.add(Ct)}else Ns(Rt,ct,G,rt),at.add(Rt)}),P=w.pop(),nt!==null&&nt.renderEnd(),at},this.compileAsync=function(R,G,ct=null){const at=this.compile(R,G,ct);return new Promise(rt=>{function Rt(){if(at.forEach(function(Xt){const Ft=$t.get(Xt).currentProgram;(Ft===void 0||Ft.isReady())&&at.delete(Xt)}),at.size===0){rt(R);return}setTimeout(Rt,10)}He.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Pi=null;function cr(R){Pi&&Pi(R)}function Wa(){_a.stop()}function Ro(){_a.start()}const _a=new zx;_a.setAnimationLoop(cr),typeof self<"u"&&_a.setContext(self),this.setAnimationLoop=function(R){Pi=R,Tt.setAnimationLoop(R),R===null?_a.stop():_a.start()},Tt.addEventListener("sessionstart",Wa),Tt.addEventListener("sessionend",Ro),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;nt!==null&&nt.renderStart(R,G);const ct=Tt.enabled===!0&&Tt.isPresenting===!0,at=J!==null&&(ut===null||ct)&&J.begin(B,ut);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(J===null||J.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(G),G=Tt.getCamera()),R.isScene===!0&&R.onBeforeRender(B,R,G,ut),P=ht.get(R,w.length),P.init(G),P.state.textureUnits=ae.getTextureUnits(),w.push(P),ee.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ze.setFromArrayCamera(G):le.setFromProjectionMatrix(ee,Ji,G.reversedDepth),Ce=this.localClippingEnabled,Ne=gt.init(this.clippingPlanes,Ce),I=Ot.get(R,y.length),I.init(),y.push(I),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){const Xt=B.xr.getDepthSensingMesh();Xt!==null&&fr(Xt,G,-1/0,B.sortObjects)}fr(R,G,0,B.sortObjects),I.finish(),nt!==null&&nt.updateLights(P.state.lightsArray),B.sortObjects===!0&&I.sort(Bt,Qt),Dn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Dn&&z.addToRenderList(I,R),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&gt.beginShadows();const rt=P.state.shadowsArray;if(Dt.render(rt,R,G),Ne===!0&&gt.endShadows(),(at&&J.hasRenderPass())===!1){const Xt=I.opaque,Ct=I.transmissive;if(P.setupLights(),G.isArrayCamera){const Ft=G.cameras;if(Ct.length>0)for(let Wt=0,ne=Ft.length;Wt<ne;Wt++){const fe=Ft[Wt];Ya(Xt,Ct,R,fe)}Dn&&z.render(R);for(let Wt=0,ne=Ft.length;Wt<ne;Wt++){const fe=Ft[Wt];hr(I,R,fe,fe.viewport)}}else Ct.length>0&&Ya(Xt,Ct,R,G),Dn&&z.render(R),hr(I,R,G)}ut!==null&&X===0&&(ae.updateMultisampleRenderTarget(ut),ae.updateRenderTargetMipmap(ut)),at&&J.end(B),R.isScene===!0&&R.onAfterRender(B,R,G),Ut.resetDefaultState(),tt=-1,ft=null,w.pop(),w.length>0?(P=w[w.length-1],ae.setTextureUnits(P.state.textureUnits),Ne===!0&&gt.setGlobalState(B.clippingPlanes,P.state.camera)):P=null,y.pop(),y.length>0?I=y[y.length-1]:I=null,nt!==null&&nt.renderEnd()};function fr(R,G,ct,at){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)ct=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)P.pushLight(R),R.castShadow&&P.pushShadow(R);else if(R.isSprite){const Xt=G.isArrayCamera?ze:le;if(!R.frustumCulled||R.intersectsFrustum(Xt)){at&&Qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ee);const Ct=bt.update(R),Ft=R.material;Ft.visible&&I.push(R,Ct,Ft,ct,Qe.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){const Xt=G.isArrayCamera?ze:le;if(!R.frustumCulled||R.intersectsFrustum(Xt)){const Ct=bt.update(R),Ft=R.material;if(at&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qe.copy(R.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Qe.copy(Ct.boundingSphere.center)),Qe.applyMatrix4(R.matrixWorld).applyMatrix4(ee)),Array.isArray(Ft)){const Wt=Ct.groups;for(let ne=0,fe=Wt.length;ne<fe;ne++){const Pt=Wt[ne],ve=Ft[Pt.materialIndex];ve&&ve.visible&&I.push(R,Ct,ve,ct,Qe.z,Pt,G)}}else Ft.visible&&I.push(R,Ct,Ft,ct,Qe.z,null,G)}}}const Rt=R.children;for(let Xt=0,Ct=Rt.length;Xt<Ct;Xt++)fr(Rt[Xt],G,ct,at)}function hr(R,G,ct,at){const{opaque:rt,transmissive:Rt,transparent:Xt}=R;P.setupLightsView(ct),Ne===!0&&gt.setGlobalState(B.clippingPlanes,ct),at&&It.viewport(xt.copy(at)),rt.length>0&&dr(rt,G,ct),Rt.length>0&&dr(Rt,G,ct),Xt.length>0&&dr(Xt,G,ct),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Ya(R,G,ct,at){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[at.id]===void 0){const Pt=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[at.id]=new pa(1,1,{generateMipmaps:!0,type:Pt?ga:Li,minFilter:Ba,samples:Math.max(4,We.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Re.workingColorSpace})}const Rt=P.state.transmissionRenderTarget[at.id],Xt=at.viewport||xt;Rt.setSize(Xt.z*B.transmissionResolutionScale,Xt.w*B.transmissionResolutionScale);const Ct=B.getRenderTarget(),Ft=B.getActiveCubeFace(),Wt=B.getActiveMipmapLevel();B.setRenderTarget(Rt),B.getClearColor(C),Z=B.getClearAlpha(),Z<1&&B.setClearColor(16777215,.5),B.clear(),Dn&&z.render(ct);const ne=B.toneMapping;B.toneMapping=Ha;const fe=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),P.setupLightsView(at),Ne===!0&&gt.setGlobalState(B.clippingPlanes,at),dr(R,ct,at),ae.updateMultisampleRenderTarget(Rt),ae.updateRenderTargetMipmap(Rt),He.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ve=0,sn=G.length;ve<sn;ve++){const Ge=G[ve],{object:Ae,geometry:rn,material:Yt,group:bn}=Ge;if(Yt.side===ha&&Ae.layers.test(at.layers)){const we=Yt.side;Yt.side=ri,Yt.needsUpdate=!0,Co(Ae,ct,at,rn,Yt,bn),Yt.side=we,Yt.needsUpdate=!0,Pt=!0}}Pt===!0&&(ae.updateMultisampleRenderTarget(Rt),ae.updateRenderTargetMipmap(Rt))}B.setRenderTarget(Ct,Ft,Wt),B.setClearColor(C,Z),fe!==void 0&&(at.viewport=fe),B.toneMapping=ne}function dr(R,G,ct){const at=G.isScene===!0?G.overrideMaterial:null;for(let rt=0,Rt=R.length;rt<Rt;rt++){const Xt=R[rt],{object:Ct,geometry:Ft,group:Wt}=Xt;let ne=Xt.material;ne.allowOverride===!0&&at!==null&&(ne=at),Ct.layers.test(ct.layers)&&Co(Ct,G,ct,Ft,ne,Wt)}}function Co(R,G,ct,at,rt,Rt){nt!==null&&rt.isNodeMaterial&&nt.setObject(R,rt),R.onBeforeRender(B,G,ct,at,rt,Rt),R.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),rt.onBeforeRender(B,G,ct,at,R,Rt),rt.transparent===!0&&rt.side===ha&&rt.forceSinglePass===!1?(rt.side=ri,rt.needsUpdate=!0,B.renderBufferDirect(ct,G,at,rt,R,Rt),rt.side=rr,rt.needsUpdate=!0,B.renderBufferDirect(ct,G,at,rt,R,Rt),rt.side=ha):B.renderBufferDirect(ct,G,at,rt,R,Rt),R.onAfterRender(B,G,ct,at,rt,Rt)}function wo(R){let G=0;for(const ct of R)ct.texture!==null&&G++;return G}function Za(R,G,ct){G.isScene!==!0&&(G=dn);const at=$t.get(R),rt=P.state.lights,Rt=P.state.shadowsArray,Xt=rt.state.version,Ct=St.getParameters(R,rt.state,Rt,G,ct,P.state.lightProbeGridArray),Ft=St.getProgramCacheKey(Ct);let Wt=at.programs;at.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,at.fog=G.fog;const ne=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;at.envMap=O.get(R.envMap||at.environment,ne),at.envMapRotation=at.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",Le),Wt=new Map,at.programs=Wt,at.programVariants=new Map);let fe=Wt.get(Ft);if(fe!==void 0){if(at.currentProgram===fe&&at.lightsStateVersion===Xt)return No(R,Ct),fe}else Ct.uniforms=St.getUniforms(R),nt!==null&&R.isNodeMaterial&&nt.build(R,ct,Ct),R.onBeforeCompile(Ct,B),fe=St.acquireProgram(Ct,Ft),Wt.set(Ft,fe),at.uniforms=Ct.uniforms;const Pt=at.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pt.clippingPlanes=gt.uniform),No(R,Ct),at.needsLights=xn(R),at.lightsStateVersion=Xt,at.needsLights&&(Pt.ambientLightColor.value=rt.state.ambient,Pt.lightProbe.value=rt.state.probe,Pt.sunLights.value=rt.state.sun,Pt.sunLightShadows.value=rt.state.sunShadow,Pt.directionalLights.value=rt.state.directional,Pt.directionalLightShadows.value=rt.state.directionalShadow,Pt.spotLights.value=rt.state.spot,Pt.spotLightShadows.value=rt.state.spotShadow,Pt.rectAreaLights.value=rt.state.rectArea,Pt.ltc_1.value=rt.state.rectAreaLTC1,Pt.ltc_2.value=rt.state.rectAreaLTC2,Pt.pointLights.value=rt.state.point,Pt.pointLightShadows.value=rt.state.pointShadow,Pt.hemisphereLights.value=rt.state.hemi,Pt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Pt.sunShadowCascade.value=rt.state.sunShadowCascade,Pt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Pt.spotLightMatrix.value=rt.state.spotLightMatrix,Pt.spotLightMap.value=rt.state.spotLightMap,Pt.pointShadowMatrix.value=rt.state.pointShadowMatrix),at.numLightProbeGrids=wo(P.state.lightProbeGridArray),at.currentProgram=fe,at.uniformsList=null,fe}function Do(R,G,ct,at,rt){const Rt=$t.get(R),Xt=Rt.currentProgram.id+","+at+","+rt;let Ct=Rt.programVariants.get(Xt);return Ct===void 0?(Ct=Za(R,G,ct),Rt.programVariants.set(Xt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=at,Rt.toneMapping=rt),Ct}function pr(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=Xc.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function No(R,G){const ct=$t.get(R);ct.outputColorSpace=G.outputColorSpace,ct.batching=G.batching,ct.batchingColor=G.batchingColor,ct.instancing=G.instancing,ct.instancingColor=G.instancingColor,ct.instancingMorph=G.instancingMorph,ct.skinning=G.skinning,ct.morphTargets=G.morphTargets,ct.morphNormals=G.morphNormals,ct.morphColors=G.morphColors,ct.morphTargetsCount=G.morphTargetsCount,ct.numClippingPlanes=G.numClippingPlanes,ct.numIntersection=G.numClipIntersection,ct.vertexAlphas=G.vertexAlphas,ct.vertexTangents=G.vertexTangents,ct.toneMapping=G.toneMapping}function Vl(R,G,ct,at,rt){G.isScene!==!0&&(G=dn),ae.resetTextureUnits();const Rt=G.fog,Xt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?G.environment:null,Ct=ut===null?B.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Re.workingColorSpace,Ft=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Wt=O.get(at.envMap||Xt,Ft),ne=at.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,fe=!!ct.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Pt=!!ct.morphAttributes.position,ve=!!ct.morphAttributes.normal,sn=!!ct.morphAttributes.color;let Ge=Ha;at.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ge=B.toneMapping);const Ae=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,rn=Ae!==void 0?Ae.length:0,Yt=$t.get(at),bn=P.state.lights;if(Ne===!0&&(Ce===!0||R!==ft)){const tn=R===ft&&at.id===tt;gt.setState(at,R,tn)}let we=!1,va=!1;at.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==bn.state.version||rt.isBatchedMesh&&Yt.batching===!1||!rt.isBatchedMesh&&Yt.batching===!0||rt.isBatchedMesh&&Yt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Yt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Yt.instancing===!1||!rt.isInstancedMesh&&Yt.instancing===!0||rt.isSkinnedMesh&&Yt.skinning===!1||!rt.isSkinnedMesh&&Yt.skinning===!0||rt.isInstancedMesh&&Yt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Yt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Yt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Yt.instancingMorph===!1&&rt.morphTexture!==null||Yt.envMap!==Wt||at.fog===!0&&Yt.fog!==Rt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==gt.numPlanes||Yt.numIntersection!==gt.numIntersection)||Yt.vertexAlphas!==ne||Yt.vertexTangents!==fe||Yt.morphTargets!==Pt||Yt.morphNormals!==ve||Yt.morphColors!==sn||Yt.morphTargetsCount!==rn||Yt.numLightProbeGrids!==wo(P.state.lightProbeGridArray)?we=!0:(Yt.outputColorSpace!==Ct||Yt.toneMapping!==Ge)&&(va=!0):(we=!0,Yt.__version=at.version);let se=Yt.currentProgram;(we===!0||va===!0)&&(se=va===!0?Do(at,G,rt,Ct,Ge):Za(at,G,rt),nt&&at.isNodeMaterial&&nt.onUpdateProgram(at,se,Yt));let Us=!1,ui=!1,xi=!1;const he=se.getUniforms(),Oe=Yt.uniforms;if(It.useProgram(se.program)&&(Us=!0,ui=!0,xi=!0),at.id!==tt&&(tt=at.id,ui=!0),Us||ft!==R){It.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),he.setValue(W,"projectionMatrix",R.projectionMatrix),he.setValue(W,"viewMatrix",R.matrixWorldInverse);const un=he.map.cameraPosition;un!==void 0&&un.setValue(W,nn.setFromMatrixPosition(R.matrixWorld)),We.logarithmicDepthBuffer&&he.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&he.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),ft!==R&&(ft=R,ui=!0,xi=!0)}if(Yt.needsLights&&(bn.state.sunShadowMap.length>0&&he.setValue(W,"sunShadowMap",bn.state.sunShadowMap,ae),bn.state.directionalShadowMap.length>0&&he.setValue(W,"directionalShadowMap",bn.state.directionalShadowMap,ae),bn.state.spotShadowMap.length>0&&he.setValue(W,"spotShadowMap",bn.state.spotShadowMap,ae),bn.state.pointShadowMap.length>0&&he.setValue(W,"pointShadowMap",bn.state.pointShadowMap,ae)),rt.isSkinnedMesh){he.setOptional(W,rt,"bindMatrix"),he.setOptional(W,rt,"bindMatrixInverse");const tn=rt.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),he.setValue(W,"boneTexture",tn.boneTexture,ae))}rt.isBatchedMesh&&(he.setOptional(W,rt,"batchingTexture"),he.setValue(W,"batchingTexture",rt._matricesTexture,ae),he.setOptional(W,rt,"batchingIdTexture"),he.setValue(W,"batchingIdTexture",rt._indirectTexture,ae),he.setOptional(W,rt,"batchingColorTexture"),rt._colorsTexture!==null&&he.setValue(W,"batchingColorTexture",rt._colorsTexture,ae));const Jn=ct.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&pt.update(rt,ct,se),(ui||Yt.receiveShadow!==rt.receiveShadow)&&(Yt.receiveShadow=rt.receiveShadow,he.setValue(W,"receiveShadow",rt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&G.environment!==null&&(Oe.envMapIntensity.value=G.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=a3()),ui){if(he.setValue(W,"toneMappingExposure",B.toneMappingExposure),Yt.needsLights&&Ii(Oe,xi),Rt&&at.fog===!0&&wt.refreshFogUniforms(Oe,Rt),wt.refreshMaterialUniforms(Oe,at,Et,yt,P.state.transmissionRenderTarget[R.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){const tn=D;let un=0;for(const Mi of P.state.lightProbeGridArray)Mi.texture!==null&&(tn.textures[un]=Mi.texture,tn.min[un]=Mi.boundingBox.min,tn.max[un]=Mi.boundingBox.max,tn.resolution[un]=Mi.resolution,un++);for(const Mi in tn)tn[Mi].length=un;Oe.probesSH.value=tn.textures,Oe.probesMin.value=tn.min,Oe.probesMax.value=tn.max,Oe.probesResolution.value=tn.resolution}Xc.upload(W,pr(Yt),Oe,ae)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Xc.upload(W,pr(Yt),Oe,ae),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&he.setValue(W,"center",rt.center),he.setValue(W,"modelViewMatrix",rt.modelViewMatrix),he.setValue(W,"normalMatrix",rt.normalMatrix),he.setValue(W,"modelMatrix",rt.matrixWorld),at.uniformsGroups!==void 0){const tn=at.uniformsGroups;for(let un=0,Mi=tn.length;un<Mi;un++){const Xl=tn[un];Kt.update(Xl,se),Kt.bind(Xl,se)}}return se}function Ii(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function xn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(R,G,ct){const at=$t.get(R);at.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),$t.get(R.texture).__webglTexture=G,$t.get(R.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ct,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const ct=$t.get(R);ct.__webglFramebuffer=G,ct.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,ct=0){ut=R,q=G,X=ct;let at=null,rt=!1,Rt=!1;if(R){const Ct=$t.get(R);if(Ct.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(W.FRAMEBUFFER,Ct.__webglFramebuffer),xt.copy(R.viewport),zt.copy(R.scissor),Jt=R.scissorTest,It.viewport(xt),It.scissor(zt),It.setScissorTest(Jt),tt=-1;return}else if(Ct.__webglFramebuffer===void 0)ae.setupRenderTarget(R);else if(Ct.__hasExternalTextures)ae.rebindTextures(R,$t.get(R.texture).__webglTexture,$t.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ne=R.depthTexture;if(Ct.__boundDepthTexture!==ne){if(ne!==null&&$t.has(ne)&&(R.width!==ne.image.width||R.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(R)}}const Ft=R.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Rt=!0);const Wt=$t.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Wt[G])?at=Wt[G][ct]:at=Wt[G],rt=!0):R.samples>0&&ae.useMultisampledRTT(R)===!1?at=$t.get(R).__webglMultisampledFramebuffer:Array.isArray(Wt)?at=Wt[ct]:at=Wt,xt.copy(R.viewport),zt.copy(R.scissor),Jt=R.scissorTest}else xt.copy(Mt).multiplyScalar(Et).floor(),zt.copy(Lt).multiplyScalar(Et).floor(),Jt=ge;if(ct!==0&&(at=st),It.bindFramebuffer(W.FRAMEBUFFER,at)&&It.drawBuffers(R,at),It.viewport(xt),It.scissor(zt),It.setScissorTest(Jt),rt){const Ct=$t.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ct.__webglTexture,ct)}else if(Rt){const Ct=G;for(let Ft=0;Ft<R.textures.length;Ft++){const Wt=$t.get(R.textures[Ft]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ft,Wt.__webglTexture,ct,Ct)}}else if(R!==null&&ct!==0){const Ct=$t.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ct.__webglTexture,ct)}tt=-1};function Un(R){const G=$t.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=We.textureFormatReadable(R.format),G.__typeReadable=We.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,ct,at,rt,Rt,Xt,Ct=0){if(!(R&&R.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=$t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ft=Ft[Xt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){It.bindFramebuffer(W.FRAMEBUFFER,Ft);try{const Wt=R.textures[Ct],ne=Wt.format,fe=Wt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ct);const Pt=Un(Wt);if(Pt.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-at&&ct>=0&&ct<=R.height-rt&&W.readPixels(G,ct,at,rt,At.convert(ne),At.convert(fe),Rt)}finally{const Wt=ut!==null?$t.get(ut).__webglFramebuffer:null;It.bindFramebuffer(W.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,G,ct,at,rt,Rt,Xt,Ct=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=$t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ft=Ft[Xt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(G>=0&&G<=R.width-at&&ct>=0&&ct<=R.height-rt){It.bindFramebuffer(W.FRAMEBUFFER,Ft);const Wt=R.textures[Ct],ne=Wt.format,fe=Wt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ct);const Pt=Un(Wt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ve),W.bufferData(W.PIXEL_PACK_BUFFER,Rt.byteLength,W.STREAM_READ),W.readPixels(G,ct,at,rt,At.convert(ne),At.convert(fe),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const sn=ut!==null?$t.get(ut).__webglFramebuffer:null;It.bindFramebuffer(W.FRAMEBUFFER,sn);const Ge=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await MT(W,Ge,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ve),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Rt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(ve),W.deleteSync(Ge),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,ct=0){const at=Math.pow(2,-ct),rt=Math.floor(R.image.width*at),Rt=Math.floor(R.image.height*at),Xt=G!==null?G.x:0,Ct=G!==null?G.y:0;ae.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,ct,0,0,Xt,Ct,rt,Rt),It.unbindTexture()},this.copyTextureToTexture=function(R,G,ct=null,at=null,rt=0,Rt=0){let Xt,Ct,Ft,Wt,ne,fe,Pt,ve,sn;const Ge=R.isCompressedTexture?R.mipmaps[Rt]:R.image;if(ct!==null)Xt=ct.max.x-ct.min.x,Ct=ct.max.y-ct.min.y,Ft=ct.isBox3?ct.max.z-ct.min.z:1,Wt=ct.min.x,ne=ct.min.y,fe=ct.isBox3?ct.min.z:0;else{const he=Math.pow(2,-rt);Xt=Math.floor(Ge.width*he),Ct=Math.floor(Ge.height*he),R.isDataArrayTexture?Ft=Ge.depth:R.isData3DTexture?Ft=Math.floor(Ge.depth*he):Ft=1,Wt=0,ne=0,fe=0}at!==null?(Pt=at.x,ve=at.y,sn=at.z):(Pt=0,ve=0,sn=0);const Ae=At.convert(G.format),rn=At.convert(G.type);let Yt;G.isData3DTexture?(ae.setTexture3D(G,0),Yt=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ae.setTexture2DArray(G,0),Yt=W.TEXTURE_2D_ARRAY):(ae.setTexture2D(G,0),Yt=W.TEXTURE_2D),It.activeTexture(W.TEXTURE0),It.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),It.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),It.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);const bn=It.getParameter(W.UNPACK_ROW_LENGTH),we=It.getParameter(W.UNPACK_IMAGE_HEIGHT),va=It.getParameter(W.UNPACK_SKIP_PIXELS),se=It.getParameter(W.UNPACK_SKIP_ROWS),Us=It.getParameter(W.UNPACK_SKIP_IMAGES);It.pixelStorei(W.UNPACK_ROW_LENGTH,Ge.width),It.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ge.height),It.pixelStorei(W.UNPACK_SKIP_PIXELS,Wt),It.pixelStorei(W.UNPACK_SKIP_ROWS,ne),It.pixelStorei(W.UNPACK_SKIP_IMAGES,fe);const ui=R.isDataArrayTexture||R.isData3DTexture,xi=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const he=$t.get(R),Oe=$t.get(G),Jn=$t.get(he.__renderTarget),tn=$t.get(Oe.__renderTarget);It.bindFramebuffer(W.READ_FRAMEBUFFER,Jn.__webglFramebuffer),It.bindFramebuffer(W.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let un=0;un<Ft;un++)ui&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,$t.get(R).__webglTexture,rt,fe+un),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,$t.get(G).__webglTexture,Rt,sn+un)),W.blitFramebuffer(Wt,ne,Wt+Xt,ne+Ct,Pt,ve,Pt+Xt,ve+Ct,W.DEPTH_BUFFER_BIT,W.NEAREST);It.bindFramebuffer(W.READ_FRAMEBUFFER,null),It.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(rt!==0||R.isRenderTargetTexture||$t.has(R)){const he=$t.get(R),Oe=$t.get(G);It.bindFramebuffer(W.READ_FRAMEBUFFER,H),It.bindFramebuffer(W.DRAW_FRAMEBUFFER,$);for(let Jn=0;Jn<Ft;Jn++)ui?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,he.__webglTexture,rt,fe+Jn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,he.__webglTexture,rt),xi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Oe.__webglTexture,Rt,sn+Jn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Oe.__webglTexture,Rt),rt!==0?W.blitFramebuffer(Wt,ne,Wt+Xt,ne+Ct,Pt,ve,Pt+Xt,ve+Ct,W.COLOR_BUFFER_BIT,W.NEAREST):xi?W.copyTexSubImage3D(Yt,Rt,Pt,ve,sn+Jn,Wt,ne,Xt,Ct):W.copyTexSubImage2D(Yt,Rt,Pt,ve,Wt,ne,Xt,Ct);It.bindFramebuffer(W.READ_FRAMEBUFFER,null),It.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else xi?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Yt,Rt,Pt,ve,sn,Xt,Ct,Ft,Ae,rn,Ge.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(Yt,Rt,Pt,ve,sn,Xt,Ct,Ft,Ae,Ge.data):W.texSubImage3D(Yt,Rt,Pt,ve,sn,Xt,Ct,Ft,Ae,rn,Ge):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Rt,Pt,ve,Xt,Ct,Ae,rn,Ge.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Rt,Pt,ve,Ge.width,Ge.height,Ae,Ge.data):W.texSubImage2D(W.TEXTURE_2D,Rt,Pt,ve,Xt,Ct,Ae,rn,Ge);It.pixelStorei(W.UNPACK_ROW_LENGTH,bn),It.pixelStorei(W.UNPACK_IMAGE_HEIGHT,we),It.pixelStorei(W.UNPACK_SKIP_PIXELS,va),It.pixelStorei(W.UNPACK_SKIP_ROWS,se),It.pixelStorei(W.UNPACK_SKIP_IMAGES,Us),Rt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&W.generateMipmap(Yt),It.unbindTexture()},this.initRenderTarget=function(R){$t.get(R).__webglFramebuffer===void 0&&ae.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ae.setTextureCube(R,0):R.isData3DTexture?ae.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ae.setTexture2DArray(R,0):ae.setTexture2D(R,0),It.unbindTexture()},this.resetState=function(){q=0,X=0,ut=null,It.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(e),i.unpackColorSpace=Re._getUnpackColorSpace()}}const YS={type:"change"},Um={type:"start"},Kx={type:"end"},Lc=new wm,ZS=new Fa,r3=Math.cos(70*RT.DEG2RAD),yn=new j,ii=2*Math.PI,Fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},up=1e-6;class o3 extends fb{constructor(e,i=null){super(e,i),this.state=Fe.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_o.ROTATE,MIDDLE:_o.DOLLY,RIGHT:_o.PAN},this.touches={ONE:mo.ROTATE,TWO:mo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new Si,this._lastTargetPosition=new j,this._quat=new Si().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new TS,this._sphericalDelta=new TS,this._scale=1,this._panOffset=new j,this._rotateStart=new me,this._rotateEnd=new me,this._rotateDelta=new me,this._panStart=new me,this._panEnd=new me,this._panDelta=new me,this._dollyStart=new me,this._dollyEnd=new me,this._dollyDelta=new me,this._dollyDirection=new j,this._mouse=new me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=u3.bind(this),this._onPointerDown=l3.bind(this),this._onPointerUp=c3.bind(this),this._onContextMenu=_3.bind(this),this._onMouseWheel=d3.bind(this),this._onKeyDown=p3.bind(this),this._onTouchStart=m3.bind(this),this._onTouchMove=g3.bind(this),this._onMouseDown=f3.bind(this),this._onMouseMove=h3.bind(this),this._interceptControlDown=v3.bind(this),this._interceptControlUp=S3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(YS),this.update(),this.state=Fe.NONE}pan(e,i){this._pan(e,i),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const i=this.object.position;yn.copy(i).sub(this.target),yn.applyQuaternion(this._quat),this._spherical.setFromVector3(yn),this.autoRotate&&this.state===Fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ii:s>Math.PI&&(s-=ii),l<-Math.PI?l+=ii:l>Math.PI&&(l-=ii),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(yn.setFromSpherical(this._spherical),yn.applyQuaternion(this._quatInverse),i.copy(this.target).add(yn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=yn.length();h=this._clampDistance(d*this._scale);const g=d-h;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),f=!!g}else if(this.object.isOrthographicCamera){const d=new j(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=g!==this.object.zoom;const p=new j(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),h=yn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Lc.origin.copy(this.object.position),Lc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lc.direction))<r3?this.object.lookAt(this.target):(ZS.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lc.intersectPlane(ZS,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>up||8*(1-this._lastQuaternion.dot(this.object.quaternion))>up||this._lastTargetPosition.distanceToSquared(this.target)>up?(this.dispatchEvent(YS),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ii/60*this.autoRotateSpeed*e:ii/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){yn.setFromMatrixColumn(i,0),yn.multiplyScalar(-e),this._panOffset.add(yn)}_panUp(e,i){this.screenSpacePanning===!0?yn.setFromMatrixColumn(i,1):(yn.setFromMatrixColumn(i,0),yn.crossVectors(this.object.up,yn)),yn.multiplyScalar(e),this._panOffset.add(yn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;yn.copy(l).sub(this.target);let f=yn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/s.clientHeight,this.object.matrix),this._panUp(2*i*f/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,f=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/i.clientHeight),this._rotateUp(ii*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),f=.5*(e.pageY+s.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/i.clientHeight),this._rotateUp(ii*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new me,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function l3(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function u3(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function c3(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kx),this.state=Fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function f3(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case _o.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Fe.DOLLY;break;case _o.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Fe.ROTATE}break;case _o.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Fe.PAN}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(Um)}function h3(o){switch(this.state){case Fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function d3(o){this.enabled===!1||this.enableZoom===!1||this.state!==Fe.NONE||(o.preventDefault(),this.dispatchEvent(Um),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Kx))}function p3(o){this.enabled!==!1&&this._handleKeyDown(o)}function m3(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case mo.ROTATE:if(this.enableRotate===!1){this.state=Fe.NONE;break}this._handleTouchStartRotate(o),this.state=Fe.TOUCH_ROTATE;break;case mo.PAN:if(this.enablePan===!1){this.state=Fe.NONE;break}this._handleTouchStartPan(o),this.state=Fe.TOUCH_PAN;break;default:this.state=Fe.NONE}break;case 2:switch(this.touches.TWO){case mo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Fe.TOUCH_DOLLY_PAN;break;case mo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Fe.TOUCH_DOLLY_ROTATE;break;default:this.state=Fe.NONE}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(Um)}function g3(o){switch(this._trackPointer(o),this.state){case Fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Fe.NONE}}function _3(o){this.enabled!==!1&&o.preventDefault()}function v3(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function S3(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const x3=[{lang:"English",text:"I love you"},{lang:"Czech",text:"Miluji tě"},{lang:"Slovak",text:"Milujem ťa"},{lang:"Polish",text:"Kocham cię"},{lang:"Spanish",text:"Te quiero"},{lang:"French",text:"Je t'aime"},{lang:"German",text:"Ich liebe dich"},{lang:"Italian",text:"Ti amo"},{lang:"Portuguese",text:"Eu te amo"},{lang:"Dutch",text:"Ik hou van jou"},{lang:"Hindi",text:"मैं तुमसे प्यार करता हूँ"},{lang:"Bengali",text:"আমি তোমাকে ভালোবাসি"},{lang:"Urdu",text:"میں تم سے محبت کرتا ہوں"},{lang:"Punjabi",text:"ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ"},{lang:"Gujarati",text:"હું તમને પ્રેમ કરું છું"},{lang:"Marathi",text:"मी तुझ्यावर प्रेम करतो"},{lang:"Nepali",text:"म तिमीलाई माया गर्छु"},{lang:"Sinhala",text:"මම ඔබට ආදරෙයි"},{lang:"Tamil",text:"நான் உன்னை காதலிக்கிறேன்"},{lang:"Telugu",text:"నేను నిన్ను ప్రేమిస్తున్నాను"},{lang:"Kannada",text:"ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ"},{lang:"Malayalam",text:"ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു"},{lang:"Arabic",text:"أحبك"},{lang:"Hebrew",text:"אני אוהב אותך"},{lang:"Persian",text:"دوستت دارم"},{lang:"Pashto",text:"زه له تا سره مینه لرم"},{lang:"Kurdish",text:"Ez te hez dikim"},{lang:"Turkish",text:"Seni seviyorum"},{lang:"Azerbaijani",text:"Səni sevirəm"},{lang:"Kazakh",text:"Мен сені жақсы көремін"},{lang:"Uzbek",text:"Men seni sevaman"},{lang:"Uyghur",text:"مەن سىزنى سۆيىمەن"},{lang:"Tajik",text:"Ман туро дӯст медорам"},{lang:"Turkmen",text:"Men seni söýýärin"},{lang:"Kyrgyz",text:"Мен сени жакшы көрөм"},{lang:"Russian",text:"Я тебя люблю"},{lang:"Ukrainian",text:"Я тебе кохаю"},{lang:"Belarusian",text:"Я цябе кахаю"},{lang:"Bulgarian",text:"Обичам те"},{lang:"Serbian",text:"Волим те"},{lang:"Croatian",text:"Volim te"},{lang:"Bosnian",text:"Volim te"},{lang:"Slovenian",text:"Ljubim te"},{lang:"Macedonian",text:"Те сакам"},{lang:"Albanian",text:"Të dua"},{lang:"Greek",text:"Σ'αγαπώ"},{lang:"Romanian",text:"Te iubesc"},{lang:"Hungarian",text:"Szeretlek"},{lang:"Finnish",text:"Rakastan sinua"},{lang:"Estonian",text:"Ma armastan sind"},{lang:"Latvian",text:"Es tevi mīlu"},{lang:"Lithuanian",text:"Aš tave myliu"},{lang:"Icelandic",text:"Ég elska þig"},{lang:"Norwegian",text:"Jeg elsker deg"},{lang:"Swedish",text:"Jag älskar dig"},{lang:"Danish",text:"Jeg elsker dig"},{lang:"Irish",text:"Tá grá agam duit"},{lang:"Scottish Gaelic",text:"Tha gaol agam ort"},{lang:"Welsh",text:"Rwy'n dy garu di"},{lang:"Breton",text:"Me a gar ac'hanout"},{lang:"Basque",text:"Maite zaitut"},{lang:"Catalan",text:"T'estimo"},{lang:"Galician",text:"Quérote"},{lang:"Maltese",text:"Inħobbok"},{lang:"Georgian",text:"მიყვარხარ"},{lang:"Armenian",text:"Ես քեզ սիրում եմ"},{lang:"Chinese",text:"我爱你"},{lang:"Japanese",text:"愛してる"},{lang:"Korean",text:"사랑해"},{lang:"Mongolian",text:"Би чамд хайртай"},{lang:"Tibetan",text:"ང་ཁྱོད་ལ་དགའ།"},{lang:"Thai",text:"ฉันรักคุณ"},{lang:"Vietnamese",text:"Anh yêu em"},{lang:"Indonesian",text:"Aku cinta kamu"},{lang:"Malay",text:"Saya cinta awak"},{lang:"Filipino",text:"Mahal kita"},{lang:"Burmese",text:"ချစ်တယ်"},{lang:"Khmer",text:"ខ្ញុំស្រលាញ់អ្នក"},{lang:"Lao",text:"ຂ້ອຍຮັກເຈົ້າ"},{lang:"Javanese",text:"Aku tresna kowe"},{lang:"Balinese",text:"Tiang tresna sareng ragane"},{lang:"Swahili",text:"Nakupenda"},{lang:"Amharic",text:"እወድሃለሁ"},{lang:"Yoruba",text:"Mo nifẹ rẹ"},{lang:"Igbo",text:"Ahụrụ m gị n'anya"},{lang:"Hausa",text:"Ina sonki"},{lang:"Zulu",text:"Ngiyakuthanda"},{lang:"Xhosa",text:"Ndiyakuthanda"},{lang:"Afrikaans",text:"Ek is lief vir jou"},{lang:"Somali",text:"Waan ku jeclahay"},{lang:"Oromo",text:"Si jaalladha"},{lang:"Tigrinya",text:"የፈትወኪ እየ"},{lang:"Malagasy",text:"Tiako ianao"},{lang:"Kinyarwanda",text:"Ndagukunda"},{lang:"Lingala",text:"Nalingi yo"},{lang:"Shona",text:"Ndinokuda"},{lang:"Sesotho",text:"Ke a o rata"},{lang:"Tamazight",text:"Ḥemleɣ-kem"},{lang:"Egyptian Arabic",text:"بحبك"},{lang:"Hawaiian",text:"Aloha au iā ʻoe"},{lang:"Maori",text:"Aroha ana ahau ki a koe"},{lang:"Samoan",text:"Ou te alofa ia te oe"},{lang:"Tongan",text:"ʻOku ou ʻofa ʻiate koe"},{lang:"Fijian",text:"Au domoni iko"},{lang:"Tahitian",text:"Ua here au ia oe"},{lang:"Esperanto",text:"Mi amas vin"},{lang:"Latin",text:"Te amo"},{lang:"Yiddish",text:"איך האָב דיך ליב"},{lang:"Luxembourgish",text:"Ech hunn dech gär"},{lang:"Faroese",text:"Eg elski teg"},{lang:"Corsican",text:"Ti tengu caru"},{lang:"Sardinian",text:"Ti amo"},{lang:"Sicilian",text:"Ti amu"},{lang:"Occitan",text:"T'aimi"},{lang:"Frisian",text:"Ik hâld fan dy"},{lang:"Greenlandic",text:"Asavakkit"},{lang:"Quechua",text:"Kuyayki"}],Oc=9,KS=13,ar=420,sr=150,po=18,cp=78,M3=26,y3=/[\u0590-\u05FF\u0600-\u06FF\u0700-\u074F\u0750-\u077F\u08A0-\u08FF\uFB1D-\uFB4F\uFB50-\uFDFF\uFE70-\uFEFF]/,E3=/[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF]/,T3=/[\u0900-\u097F\u0980-\u09FF\u0A00-\u0A7F\u0A80-\u0AFF\u0B00-\u0B7F\u0B80-\u0BFF\u0C00-\u0C7F\u0C80-\u0CFF\u0D00-\u0D7F\u0D80-\u0DFF\u0E00-\u0E7F\u0E80-\u0EFF\u0F00-\u0FFF\u1000-\u109F\u1780-\u17FF]/;function QS(o,e){return E3.test(o)?`500 ${e}px "Cormorant Garamond", "Hiragino Mincho ProN", "Yu Mincho", "Noto Serif CJK SC", "Microsoft YaHei", "PingFang SC", sans-serif`:T3.test(o)?`500 ${e}px "Noto Sans Devanagari", "Noto Sans Bengali", "Noto Sans Tamil", "Noto Sans Telugu", "Noto Sans Thai", "Noto Sans Khmer", "Noto Sans Myanmar", "Noto Sans Tibetan", "Noto Sans Sinhala", "Nirmala UI", sans-serif`:`500 ${e}px "Cormorant Garamond", Georgia, "Times New Roman", "Noto Serif", "Segoe UI", serif`}function JS(o,e,i,s){const l=o.measureText(e),f=l.actualBoundingBoxLeft??ar,h=l.actualBoundingBoxRight??ar,d=l.actualBoundingBoxAscent??sr*.5,g=l.actualBoundingBoxDescent??sr*.2;return{x0:i-f,y0:s-d,w:Math.max(1,f+h),h:Math.max(1,d+g)}}function b3(o){const e=Oc*ar,i=KS*sr,s=document.createElement("canvas");s.width=e,s.height=i;const l=s.getContext("2d",{alpha:!0});l.clearRect(0,0,e,i),l.textAlign="center",l.textBaseline="middle";const f=[];o.forEach((d,g)=>{const p=g%Oc,v=Math.floor(g/Oc),_=p*ar,S=v*sr,E=_+ar*.5,b=S+sr*.5,N=String(d.text??"").trim()||"I love you",x=y3.test(N);l.direction=x?"rtl":"ltr";const M=ar-po*2,U=sr-po*2;l.font=QS(N,cp);let L=JS(l,N,E,b),D=cp*Math.min(M/L.w,U/L.h,1);D=Math.max(M3,Math.min(cp,D)),l.font=QS(N,D);const I=JS(l,N,E,b);l.fillStyle="#ffffff",l.shadowColor="rgba(255, 236, 246, 0.55)",l.shadowBlur=12,l.shadowOffsetX=0,l.shadowOffsetY=0,l.fillText(N,E,b),l.shadowBlur=5,l.fillText(N,E,b),l.shadowBlur=0,l.fillText(N,E,b);const P=Math.max(_+1,I.x0-po),y=Math.max(S+1,I.y0-po),w=Math.min(_+ar-1,I.x0+I.w+po),J=Math.min(S+sr-1,I.y0+I.h+po),B=Math.max(2,w-P),k=Math.max(2,J-y);f.push({index:g,lang:d.lang??`Language ${g+1}`,text:N,rtl:x,uOffset:P/e,vOffset:1-J/i,uScale:B/e,vScale:k/i,aspect:B/k,cellWidthPx:B,cellHeightPx:k})}),l.direction="ltr";const h=new eb(s);return h.colorSpace=za,h.wrapS=Ki,h.wrapT=Ki,h.magFilter=Qn,h.minFilter=Ba,h.generateMipmaps=!0,h.premultiplyAlpha=!1,h.needsUpdate=!0,{texture:h,canvas:s,cells:f,width:e,height:i,columns:Oc,rows:KS}}async function A3(o,e=4e3){return typeof document<"u"&&document.fonts?.ready&&await Promise.race([document.fonts.ready,new Promise(i=>setTimeout(i,e))]),b3(o)}const R3=117,Qx=[3,5,8,13,13,17,19],fm=25,kc=10,C3=Qx.reduce((o,e)=>o+e,0),Jx=C3*fm*kc,hm=62,dm=17,pm=34,mm=24,w3=hm*dm,D3=pm*mm,jx=w3+D3*2,$x=Jx+jx,N3=-.55,U3=10.6,L3=.095,O3=.12,P3=.3,Il=Math.PI/180,I3=2.399963229728653;function F3(o){let e=o>>>0;return function(){e=e+1831565813|0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function rf(o){const e=parseInt(o.replace("#",""),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}function gm(o,e,i){return[o[0]+(e[0]-o[0])*i,o[1]+(e[1]-o[1])*i,o[2]+(e[2]-o[2])*i]}function fp(o,e){const i=Math.max(0,Math.min(1,e))*(o.length-1),s=Math.min(o.length-2,Math.floor(i));return gm(o[s],o[s+1],i-s)}function hp(o,e,i=0){return[o[0]*e+i,o[1]*e+i,o[2]*e+i]}const z3=[{r0:.14,len:1.8,tilt0:2,tiltTip:16,width:.62,cup:1,yBase:1.25,bend:1.25,spiral:.62,ramp:["#4A0518","#8E0C31","#C4184B"],opacity:.5},{r0:.28,len:2.1,tilt0:8,tiltTip:26,width:.76,cup:.9,yBase:.9,bend:1.28,spiral:.5,ramp:["#6E0A24","#B3123F","#E02A63"],opacity:.55},{r0:.48,len:2.6,tilt0:14,tiltTip:38,width:.95,cup:.78,yBase:.62,bend:1.3,spiral:.4,ramp:["#8E0F30","#D61F58","#F5548C"],opacity:.6},{r0:.76,len:3,tilt0:22,tiltTip:52,width:1.16,cup:.68,yBase:.3,bend:1.32,spiral:.3,ramp:["#B31444","#EE3A7C","#FF87B4"],opacity:.65},{r0:1.1,len:3.4,tilt0:34,tiltTip:70,width:1.36,cup:.6,yBase:0,bend:1.34,spiral:.22,ramp:["#C22A5E","#E86F9C","#FFB3D2"],opacity:.7},{r0:1.5,len:3.8,tilt0:48,tiltTip:84,width:1.48,cup:.55,yBase:-.28,bend:1.36,spiral:.16,ramp:["#D13A78","#EE85AE","#FFC9DE"],opacity:.74},{r0:1.9,len:3.9,tilt0:62,tiltTip:96,width:1.55,cup:.52,yBase:-.5,bend:1.38,spiral:.11,ramp:["#DE5590","#F49BBE","#FFE3EC"],opacity:.78}].map(o=>({...o,tilt0:o.tilt0*Il,tiltTip:o.tiltTip*Il,colors:o.ramp.map(rf)})),B3=["#0A3D20","#126B36","#1C9A4E"].map(rf),H3=["#0C5C36","#17A968","#7CF0BE"].map(rf),G3=rf("#B6FFE0");function V3(o){return Math.pow(Math.sin(Math.PI*(.08+.84*Math.pow(o,.85))),.85)*(1-.24*Math.pow(o,3))}function X3(o,e){return{r0:.05+e*.02,len:o.len*.46,tilt0:2*Il,tiltTip:(9+e*3.2)*Il,width:o.width*.88,cup:o.cup*1.25,yBase:.05+e*.02,bend:1.1,spiral:o.spiral*.4}}const go=96;function jS(o){const e=new Float64Array(go+1),i=new Float64Array(go+1);let s=o.r0,l=o.yBase;e[0]=s,i[0]=l;const f=1/go,h=o.tiltTip-o.tilt0;for(let d=1;d<=go;d++){const g=o.tilt0+h*Math.pow((d-1)*f,o.bend),p=o.tilt0+h*Math.pow(d*f,o.bend),v=(g+p)*.5;s+=Math.sin(v)*o.len*f,l+=Math.cos(v)*o.len*f,e[d]=s,i[d]=l}return{rs:e,ys:i}}function k3(o,e){const i=Math.max(0,Math.min(1,e))*go,s=Math.min(go-1,Math.floor(i)),l=i-s;return{r:o.rs[s]+(o.rs[s+1]-o.rs[s])*l,y:o.ys[s]+(o.ys[s+1]-o.ys[s])*l}}const dp=new j,Pc=new j,Cs=new j,To=new $e;function $S(o,e,i,s,l,f){const h=o.tilt0+(o.tiltTip-o.tilt0)*Math.pow(i,o.bend),{r:d,y:g}=k3(e,i),p=o.width*V3(i)*(1-.1*s*s),v=Math.cos(l),_=Math.sin(l),S=Math.sin(h),E=Math.cos(h);return dp.set(v*S,E,_*S),Pc.set(-_,0,v),Cs.crossVectors(Pc,dp).normalize(),f.position.set(v*d,g,_*d),f.position.addScaledVector(Pc,s*p),f.position.addScaledVector(Cs,o.cup*p*s*s),To.makeBasis(Pc,dp,Cs),f.quaternion.setFromRotationMatrix(To),f}const _m=new j,tx=new j,ex=new j,Yi=new j,si=new j,pp=new j,mp=new j,q3=new j(0,0,1);function qc(o,e){const i=N3-o*U3,s=Math.sin(o*2.3)*.75*Math.pow(o,.85)+Math.sin(o*5.7)*.07,l=Math.cos(o*1.8+.7)*.55*Math.pow(o,.95);return e.set(s,i,l)}function W3(o,e,i){qc(Math.max(0,o-.004),_m),qc(Math.min(1,o+.004),tx),qc(o,ex),Yi.subVectors(tx,_m).normalize(),si.crossVectors(Yi,q3),si.lengthSq()<1e-6&&si.set(1,0,0),si.normalize(),pp.crossVectors(Yi,si).normalize();const s=.14+.1*o+Math.sin(o*21+e*3)*.012,l=Math.cos(e),f=Math.sin(e);return i.position.copy(ex).addScaledVector(si,l*s).addScaledVector(pp,f*s),mp.copy(si).multiplyScalar(-f).addScaledVector(pp,l).normalize(),Cs.crossVectors(mp,Yi).normalize(),To.makeBasis(mp,Yi,Cs),i.quaternion.setFromRotationMatrix(To),i}function Y3(o){return Math.pow(Math.sin(Math.PI*Math.pow(o,.62)),.85)*Math.min(1,o/.05)}const Z3=[{attach:.34,azimuth:.55,length:3.4,halfWidth:1.15,fold:.5,rise:.34,droop:.42,tilt:.2},{attach:.6,azimuth:3.55,length:2.95,halfWidth:1,fold:.55,rise:.28,droop:.5,tilt:-.16}],K3=new j(0,1,0);function Q3(o){const e=qc(o.attach,new j),i=new j(Math.cos(o.azimuth),o.tilt,Math.sin(o.azimuth)).normalize(),s=e.clone().addScaledVector(i,o.length*.48);s.y+=o.length*o.rise;const l=e.clone().addScaledVector(i,o.length);return l.y-=o.length*o.droop,{p0:e,p1:s,p2:l}}function J3(o,e,i,s,l){const f=1-i;l.position.copy(o.p0).multiplyScalar(f*f),l.position.addScaledVector(o.p1,2*f*i),l.position.addScaledVector(o.p2,i*i),Yi.copy(o.p1).sub(o.p0).multiplyScalar(2*f),Yi.addScaledVector(_m.copy(o.p2).sub(o.p1),2*i),Yi.normalize(),si.crossVectors(Yi,K3),si.lengthSq()<1e-6&&si.set(0,0,1),si.normalize(),Cs.crossVectors(si,Yi).normalize();const h=e.halfWidth*Y3(i)*(1+.055*Math.sin(i*42));return l.position.addScaledVector(si,s*h),l.position.addScaledVector(Cs,e.fold*h*s*s),To.makeBasis(si,Yi,Cs),l.quaternion.setFromRotationMatrix(To),l}function gp(o,e){const i=9+Math.pow(o(),.55)*23,s=o()*Math.PI*2+i*.085,l=.42+.58*o(),f=(o()-.5)*2*i*.42*l-1.5;return e.set(Math.cos(s)*i,f,Math.sin(s)*i)}function nx(o,e,i){const s=.1+o()*.3;return new j(Math.cos(i+e*3.1)*s,-.25-e*.55+(o()-.5)*.25,Math.sin(i+e*3.1)*s)}function _p(o){const e=Math.min(P3,Math.max(O3,L3*o));return{x:e,y:e/o}}function j3(o){if(!Array.isArray(o)||o.length===0)throw new Error("generateFlowerData needs the atlas cell list");const e=F3(20261215),i=$x,s=new Float32Array(i*4),l=new Float32Array(i*4),f=new Float32Array(i*4),h=new Float32Array(i*4),d=new Float32Array(i*4),g=new Float32Array(i*4),p=new Float32Array(i*4),v=new Float32Array(i*4);let _=0;const S=L=>{const D=_*4;s.set([L.startPos.x,L.startPos.y,L.startPos.z,L.timing[0]],D),l.set([L.budPos.x,L.budPos.y,L.budPos.z,L.timing[1]],D),f.set([L.targetPos.x,L.targetPos.y,L.targetPos.z,L.timing[2]],D),h.set([L.size.x,L.size.y,L.timing[3],L.opacity],D),d.set([L.budQuat.x,L.budQuat.y,L.budQuat.z,L.budQuat.w],D),g.set([L.targetQuat.x,L.targetQuat.y,L.targetQuat.z,L.targetQuat.w],D),p.set([L.rgb[0],L.rgb[1],L.rgb[2],e()],D),v.set([L.cell.uOffset,L.cell.vOffset,L.cell.uScale,L.cell.vScale],D),_++},E=L=>o[Math.abs(L)%o.length],b={position:new j,quaternion:new Si},N=new j;z3.forEach((L,D)=>{const I=Qx[D],P=X3(L,D),y=D*I3,w=4+(6-D)*.22,J=1.5+D*.1;for(let B=0;B<I;B++){const k=B/I*Math.PI*2+y,nt=.94+e()*.12,st=.92+e()*.16,H=(e()-.5)*6*Il,$={...L,len:L.len*nt,width:L.width*st,tilt0:L.tilt0+H,tiltTip:L.tiltTip+H*1.4,yBase:L.yBase+(e()-.5)*.12},q={...P,len:P.len*nt,width:P.width*st},X=jS($),ut=jS(q);for(let tt=0;tt<fm;tt++){const ft=(tt+.5)/fm,xt=(tt%2===0?.25:-.25)/kc;for(let zt=0;zt<kc;zt++){const Jt=(zt+.5)/kc*2-1+xt,C=Math.min(.995,Math.max(.012,ft+(e()-.5)*.032)),Z=Math.min(.985,Math.max(-.985,Jt+(e()-.5)*.075)),mt=k+$.spiral*C+(e()-.5)*.012;$S($,X,C,Z,mt,b);const yt=b.position.clone(),Et=b.quaternion.clone();$S(q,ut,C,Z*.92,k+q.spiral*C,b);const Bt=b.position.clone(),Qt=b.quaternion.clone(),Mt=E(_*31+D*17+B*7),Lt=_p(Mt.aspect),ge=Math.pow(C,1.6),le=Math.abs(Z);let ze=fp(L.colors,.15+ge*.85);ze=gm(ze,L.colors[2],le*le*.28),ze=hp(ze,.9+e()*.2,.012);const Ne=L.opacity*(.82+.36*e())*(1-.18*le*le),Ce=Math.pow(e(),1.6)*1.6+(e()<.12?2.2+e()*3.5:0),ee=.8+e()*.45,nn=w+(e()-.5)*.7+C*.3,Qe=J*(.85+e()*.3);S({startPos:gp(e,N),budPos:Bt,budQuat:Qt,targetPos:yt,targetQuat:Et,cell:Mt,size:Lt,rgb:ze,opacity:Ne,timing:[Ce,ee,nn,Qe]})}}}});const x={position:new j,quaternion:new Si};for(let L=0;L<hm;L++){const D=(L+.5)/hm;for(let I=0;I<dm;I++){const P=I/dm*Math.PI*2+D*1.6+(e()-.5)*.06;W3(Math.min(.999,Math.max(.001,D)),P,x);const y=o[I%2===0?0:1],w=_p(y.aspect),J=.75+.5*Math.max(0,Math.cos(P-.9)),B=hp(fp(B3,.15+D*.75),J);S({startPos:gp(e,new j),budPos:nx(e,D,P),budQuat:x.quaternion.clone(),targetPos:x.position.clone(),targetQuat:x.quaternion.clone(),cell:y,size:{x:w.x*1.7,y:w.y*1.7},rgb:B,opacity:.8,timing:[.1+Math.pow(e(),1.5)*.9,.7+e()*.35,.7+D*1.4+(e()-.5)*.25,1+e()*.4]})}}const M={position:new j,quaternion:new Si};if(Z3.forEach((L,D)=>{const I=Q3(L);for(let P=0;P<pm;P++){const y=(P+.5)/pm;for(let w=0;w<mm;w++){const J=(w+.5)/mm*2-1,B=Math.min(.997,Math.max(.008,y+(e()-.5)*.018)),k=Math.min(.97,Math.max(-.97,J+(e()-.5)*.06));J3(I,L,B,k,M);const nt=o[w%2===0?0:1],st=_p(nt.aspect),H=.85+e()*.35;let $=fp(H3,.1+B*.55+Math.abs(k)*.35);$=gm($,G3,Math.pow(Math.abs(k),3)*.45*(.4+B)),$=hp($,H),S({startPos:gp(e,new j),budPos:nx(e,.25+D*.2,B*3),budQuat:M.quaternion.clone(),targetPos:M.position.clone(),targetQuat:M.quaternion.clone(),cell:nt,size:{x:st.x*1.5,y:st.y*1.5},rgb:$,opacity:.85,timing:[.3+Math.pow(e(),1.5)*1,.8+e()*.4,2.2+D*.5+B*1.1+(e()-.5)*.25,1.2+e()*.4]})}}}),_!==i)throw new Error(`Particle count mismatch: produced ${_}, expected ${i}`);const U=new Float32Array(i);for(let L=0;L<i;L++)U[L]=s[L*4+3]+l[L*4+3];return U.sort(),{count:i,petalCount:Jx,greenCount:jx,arrays:{aFrom:s,aBud:l,aTarget:f,aParams:h,aQuatBud:d,aQuatBloom:g,aColor:p,aUvBox:v},sortedFinish:U}}function $3(o,e){let i=0,s=o.length;for(;i<s;){const l=i+s>>1;o[l]<=e?i=l+1:s=l}return i}const tw=`
attribute vec4 aFrom;
attribute vec4 aBud;
attribute vec4 aTarget;
attribute vec4 aParams;
attribute vec4 aQuatBud;
attribute vec4 aQuatBloom;
attribute vec4 aColor;
attribute vec4 aUvBox;

uniform float uTime;
uniform vec4  uCamQuat;
uniform float uFade;
uniform float uRelease;
uniform float uFlutter;
uniform float uNear;
uniform float uFar;

varying vec2 vAtlasUv;
varying vec4 vColor;
varying float vFade;

const float PI = 3.141592653589793;

float easeOutCubic(float x)   { return 1.0 - pow(1.0 - x, 3.0); }
float easeInOutCubic(float x) { return x < 0.5 ? 4.0*x*x*x : 1.0 - pow(-2.0*x + 2.0, 3.0) * 0.5; }

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

vec4 quatAxisAngle(vec3 axis, float angle) {
  float h = angle * 0.5;
  return vec4(axis * sin(h), cos(h));
}

vec4 quatMul(vec4 a, vec4 b) {
  return vec4(
    a.w*b.x + a.x*b.w + a.y*b.z - a.z*b.y,
    a.w*b.y - a.x*b.z + a.y*b.w + a.z*b.x,
    a.w*b.z + a.x*b.y - a.y*b.x + a.z*b.w,
    a.w*b.w - dot(a.xyz, b.xyz)
  );
}

vec4 quatSlerp(vec4 a, vec4 b, float t) {
  float d = dot(a, b);
  if (d < 0.0) { b = -b; d = -d; }
  if (d > 0.9995) return normalize(mix(a, b, t));
  float th = acos(clamp(d, -1.0, 1.0));
  float s  = sin(th);
  if (s < 1e-5) return normalize(a);
  return normalize((a * sin((1.0 - t) * th) + b * sin(t * th)) / s);
}

vec3 rotateByQuat(vec3 v, vec4 q) {
  vec3 t = 2.0 * cross(q.xyz, v);
  return v + q.w * t + cross(q.xyz, t);
}

vec3 rotateY(vec3 v, float a) {
  float c = cos(a), s = sin(a);
  return vec3(c*v.x + s*v.z, v.y, -s*v.x + c*v.z);
}

void main() {
  vec3  spawn       = aFrom.xyz;
  float convStart   = aFrom.w;
  vec3  budPos      = aBud.xyz;
  float convDur     = max(aBud.w, 0.001);
  vec3  targetPos   = aTarget.xyz;
  float openStart   = aTarget.w;
  float openDur     = max(aParams.z, 0.001);
  vec2  quadSize    = aParams.xy;
  float baseOpacity = aParams.w;
  float sd          = aColor.w;

  float k1 = clamp((uTime - convStart) / convDur, 0.0, 1.0);
  float k2 = clamp((uTime - openStart) / openDur, 0.0, 1.0);
  float e1 = easeOutCubic(k1);
  float e2 = easeInOutCubic(k2);

  /* all per-instance randomness is hashed from the seed channel */
  float rndA = hash11(sd * 127.1 + 311.7);
  float rndB = hash11(sd * 269.5 + 183.3);
  float rndC = hash11(sd * 419.2 + 371.9);

  /* --- nebula -> bud, flying in on a swirling arc --- */
  vec3 dir = normalize(spawn + vec3(1e-4, 2e-4, 3e-4));
  vec3 swirlAxis = normalize(cross(dir, vec3(0.0, 1.0, 0.0)) + vec3(1e-4, 1e-4, 1e-4));
  float arc = sin(PI * k1);

  vec3 p = mix(spawn, budPos, e1);
  p += swirlAxis * arc * (1.4 + 4.2 * rndA);
  p.y += arc * (rndB - 0.5) * 3.2;
  p = rotateY(p, arc * (rndA - 0.5) * 1.5);

  /* --- bud -> bloom: petals unfurl, stem cascades down --- */
  p = mix(p, targetPos, e2);

  /* --- subtle surface flutter once settled --- */
  vec4 qLanded = quatSlerp(aQuatBud, aQuatBloom, e2);
  vec3 flutterN = rotateByQuat(vec3(0.0, 0.0, 1.0), qLanded);
  p += flutterN * sin(uTime * 1.5 + rndC * 31.0) * 0.014 * uFlutter * e2;

  /* --- end-of-loop release: words drift off the flower --- */
  vec3 releaseDir = normalize(targetPos - vec3(0.0, 0.4, 0.0) + vec3(1e-3));
  p += releaseDir * uRelease * (1.5 + 7.5 * rndB);
  p.y += uRelease * uRelease * (1.5 + 5.0 * rndA);
  p = rotateY(p, uRelease * (rndC - 0.5) * 1.2);

  /* --- orientation: billboard while floating, tangential once landed --- */
  vec3 tumbleAxis = normalize(
    vec3(hash11(sd * 74.7 + 11.3), hash11(sd * 91.1 + 57.7), hash11(sd * 53.9 + 97.1)) * 2.0 - 1.0
  );
  float tumbleSpeed = 0.22 + hash11(sd * 17.3 + 5.9) * 0.85;
  float tumble = uTime * tumbleSpeed + rndA * 6.2831;
  vec4 qNebula = quatMul(quatAxisAngle(tumbleAxis, tumble * (1.0 - e1 * 0.85)), uCamQuat);
  vec4 q = quatSlerp(qNebula, qLanded, e1);

  /* --- quad corner in the instance frame --- */
  /* words are larger and softer while adrift, tightening as they land */
  vec2 size = quadSize * mix(3.0, 1.0, e1) * (0.5 + 0.5 * e1);
  vec3 corner = vec3(position.x * size.x, position.y * size.y, 0.0);
  vec3 local = p + rotateByQuat(corner, q);

  vec4 world = modelMatrix * vec4(local, 1.0);
  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;

  vAtlasUv = aUvBox.xy + uv * aUvBox.zw;

  float dist = -mv.z;
  /* 1 - smoothstep: GLSL leaves smoothstep undefined when edge0 >= edge1 */
  float depthFade = (1.0 - smoothstep(uNear, uFar, dist)) * smoothstep(0.08, 0.85, dist);
  vFade = depthFade * uFade;
  /* closed words stay translucent so the bud keeps its word texture */
  float openAlpha = mix(0.42, 1.0, e2);
  vColor = vec4(aColor.rgb, baseOpacity * (0.55 + 0.45 * e1) * openAlpha);
}
`,ew=`
precision highp float;

uniform sampler2D uAtlas;
uniform float uGlow;

varying vec2 vAtlasUv;
varying vec4 vColor;
varying float vFade;

void main() {
  float mask = texture2D(uAtlas, vAtlasUv).a;
  if (mask < 0.012) discard;

  float a = pow(mask, 0.88);
  float alpha = a * vColor.a * vFade;
  if (alpha < 0.004) discard;

  /* premultiplied output: dense overlaps saturate toward the petal colour
   * instead of blowing out to white */
  vec3 col = vColor.rgb * (1.0 + uGlow * a * a);
  gl_FragColor = vec4(col * alpha, alpha);
}
`,nw=`
attribute float aSize;
attribute float aPhase;
attribute vec3  aTint;

uniform float uTime;
uniform float uPixelRatio;
uniform float uOpacity;

varying vec3  vTint;
varying float vTwinkle;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;

  float tw = 0.45 + 0.55 * sin(uTime * (0.5 + aPhase * 0.9) + aPhase * 27.0);
  vTwinkle = tw * uOpacity;
  vTint = aTint;

  gl_PointSize = aSize * uPixelRatio * (260.0 / max(-mv.z, 1.0));
}
`,iw=`
precision highp float;

varying vec3  vTint;
varying float vTwinkle;

void main() {
  vec2 d = gl_PointCoord - vec2(0.5);
  float r = length(d);
  float a = 1.0 - smoothstep(0.03, 0.5, r);
  a *= a;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vTint * (0.6 + 0.6 * vTwinkle), a * vTwinkle);
}
`,ai=29,ef=[{id:"bud",label:"bud",start:0,end:3},{id:"stem",label:"stem",start:3,end:5.5},{id:"bloom",label:"bloom",start:5.5,end:24},{id:"quote",label:"quote",start:24,end:29}],aw=["Love has no language,","yet every language knows how to express it."];function sw(o){for(let e=ef.length-1;e>=0;e--)if(o>=ef[e].start)return e;return 0}function rw(o){const e=Math.max(0,Math.min(ai,o)),i=Math.floor(e);return`00:${String(i).padStart(2,"0")}`}const ow=[{t:0,pos:[0,1.6,21],tgt:[0,.2,0],fov:50},{t:2.5,pos:[.6,1.2,19],tgt:[0,-.6,0],fov:50},{t:4.5,pos:[2.2,.6,15.5],tgt:[0,-.8,0],fov:48},{t:6.5,pos:[4.4,.6,10.8],tgt:[0,.2,0],fov:46},{t:8.5,pos:[2.6,-2,6.2],tgt:[.3,0,0],fov:44},{t:10.5,pos:[.8,-2.9,3.2],tgt:[0,-1.7,0],fov:32},{t:12.5,pos:[-2.4,-3.4,4.6],tgt:[0,-1.2,0],fov:44},{t:14.5,pos:[-1.6,-6.4,3.4],tgt:[0,-3.4,0],fov:46},{t:17,pos:[-3.4,4.6,7.6],tgt:[0,.4,0],fov:46},{t:20,pos:[-1.2,9.6,6.2],tgt:[0,.6,0],fov:44},{t:22.5,pos:[2.8,5.2,12.6],tgt:[0,-1.4,0],fov:46},{t:25,pos:[.4,-.6,16.5],tgt:[0,-2.2,0],fov:48},{t:29,pos:[.4,-.5,17],tgt:[0,-2.2,0],fov:48}];function vp(o,e,i,s,l){const f=l*l,h=f*l;return .5*(2*e+(-o+i)*l+(2*o-5*e+4*i-s)*f+(-o+3*e-3*i+s)*h)}function lw(o,e){const i=ow;let s=0;for(;s<i.length-2&&o>=i[s+1].t;)s++;const l=i[s],f=i[s+1],h=i[Math.max(0,s-1)],d=i[Math.min(i.length-1,s+2)],g=Math.max(1e-4,f.t-l.t),p=Math.max(0,Math.min(1,(o-l.t)/g));for(let v=0;v<3;v++)e.pos[v]=vp(h.pos[v],l.pos[v],f.pos[v],d.pos[v],p),e.tgt[v]=vp(h.tgt[v],l.tgt[v],f.tgt[v],d.tgt[v],p);return e.fov=vp(h.fov,l.fov,f.fov,d.fov,p),e}function As(o,e,i){const s=Math.max(0,Math.min(1,(i-o)/(e-o)));return s*s*(3-2*s)}function uw(o){const i=new Float32Array(1350),s=new Float32Array(450),l=new Float32Array(450),f=new Float32Array(450*3),h=[[1,1,1],[.78,.85,1],[1,.84,.93],[.92,.95,1]];for(let v=0;v<450;v++){const _=58+Math.pow(Math.random(),.6)*135,S=Math.random()*Math.PI*2,E=Math.acos(2*Math.random()-1);i[v*3]=_*Math.sin(E)*Math.cos(S),i[v*3+1]=_*Math.cos(E)*.75,i[v*3+2]=_*Math.sin(E)*Math.sin(S),s[v]=.5+Math.pow(Math.random(),3)*1.9,l[v]=Math.random();const b=h[Math.random()*h.length|0];f[v*3]=b[0],f[v*3+1]=b[1],f[v*3+2]=b[2]}const d=new qa;d.setAttribute("position",new Oi(i,3)),d.setAttribute("aSize",new Oi(s,1)),d.setAttribute("aPhase",new Oi(l,1)),d.setAttribute("aTint",new Oi(f,3));const g=new ka({uniforms:{uTime:{value:0},uPixelRatio:{value:o},uOpacity:{value:1}},vertexShader:nw,fragmentShader:iw,transparent:!0,depthWrite:!1,depthTest:!1,blending:Sp,toneMapped:!1}),p=new tb(d,g);return p.frustumCulled=!1,p.renderOrder=-1,p}function cw({orbit:o=!1,paused:e=!1,onHud:i,controllerRef:s}){const l=hn.useRef(null),[f,h]=hn.useState(!1),[d,g]=hn.useState(null),p=hn.useRef(o),v=hn.useRef(e),_=hn.useRef(i);return p.current=o,v.current=e,_.current=i,hn.useEffect(()=>{const S=l.current;if(!S)return;let E=!1,b=0,N=null,x=null;const M=new s3({antialias:!0,alpha:!1,powerPreference:"high-performance"});M.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),M.setSize(S.clientWidth||1,S.clientHeight||1),M.setClearColor(328965,1),M.domElement.style.display="block",S.appendChild(M.domElement);const U=new GT;U.background=new Ue(328965);const L=new Wi(46,1,.06,600);L.position.set(0,3.5,34);const D=new o3(L,M.domElement);D.enableDamping=!0,D.dampingFactor=.065,D.rotateSpeed=.55,D.zoomSpeed=.8,D.panSpeed=.5,D.minDistance=.55,D.maxDistance=110,D.target.set(0,-1,0),D.enabled=p.current;const I=uw(M.getPixelRatio());U.add(I);const P=new Dl;U.add(P);const y=new Hl(1,1),w=new ka({uniforms:{uTime:{value:0},uCamQuat:{value:new ln(0,0,0,1)},uFade:{value:0},uRelease:{value:0},uFlutter:{value:1},uNear:{value:18},uFar:{value:96},uGlow:{value:.12},uAtlas:{value:null}},vertexShader:tw,fragmentShader:ew,transparent:!0,depthWrite:!1,depthTest:!0,blending:sx,blendEquation:ir,blendSrc:xp,blendDst:Wc,blendSrcAlpha:xp,blendDstAlpha:Wc,side:ha,toneMapped:!1});let J=null;(async()=>{if(N=await A3(x3),E||(x=j3(N.cells),E))return;const C=Math.min(8,M.capabilities.getMaxAnisotropy());N.texture.anisotropy=C,N.texture.needsUpdate=!0,w.uniforms.uAtlas.value=N.texture;const Z=x.arrays;for(const mt of Object.keys(Z))y.setAttribute(mt,new om(Z[mt],4));J=new JT(y,w,x.count),J.frustumCulled=!1,J.instanceMatrix.setUsage(bx),J.renderOrder=1,P.add(J),h(!0)})().catch(C=>{E||g(C instanceof Error?C.message:String(C))});function k(){const C=S.clientWidth||1,Z=S.clientHeight||1;M.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),M.setSize(C,Z,!1),L.aspect=C/Z,L.updateProjectionMatrix(),I.material.uniforms.uPixelRatio.value=M.getPixelRatio()}k();const nt=new ResizeObserver(k);nt.observe(S),window.addEventListener("orientationchange",k);let st=0,H=1,$=performance.now(),q=0,X=p.current;const ut={pos:[0,0,0],tgt:[0,0,0],fov:46},tt=new j,ft=new j,xt=new Si,zt=new Si;s&&(s.current={seek(C){st=(C%ai+ai)%ai,H=1},nudge(C){st=((st+C)%ai+ai)%ai},restart(){st=0,H=1},getElapsed(){return st}});function Jt(C){b=requestAnimationFrame(Jt);const Z=Math.min(.06,Math.max(0,(C-$)/1e3));$=C,x&&!v.current&&(st=(st+Z)%ai);const mt=.05+As(6,10,st)*.05;P.rotation.y+=Z*mt,I.rotation.y-=Z*.006;const yt=As(26.8,28.6,st),Et=As(0,.4,st)*(1-As(27.6,28.9,st));w.uniforms.uTime.value=st,w.uniforms.uRelease.value=yt,w.uniforms.uFade.value=Et,w.uniforms.uFlutter.value=1,I.material.uniforms.uTime.value=C*.001;const Bt=.4+.4*(1-As(16,24,st)*.3);I.material.uniforms.uOpacity.value=Bt*As(0,.6,st)*(1-As(28,28.9,st));const Qt=p.current;if(Qt!==X&&(X=Qt,D.enabled=Qt,H=Qt?1:0,Qt&&D.update()),!Qt&&J){lw(st,ut),tt.set(ut.pos[0],ut.pos[1],ut.pos[2]),ft.set(ut.tgt[0],ut.tgt[1],ut.tgt[2]),H=Math.min(1,H+Z/1.4);const Lt=H>=1?1:1-Math.pow(1-H,3);L.position.lerp(tt,Lt),D.target.lerp(ft,Lt),Math.abs(L.fov-ut.fov)>.01&&(L.fov+=(ut.fov-L.fov)*(Lt===1?1:.08),L.updateProjectionMatrix()),L.lookAt(D.target)}else Qt&&D.update();if(P.getWorldQuaternion(xt),zt.copy(xt).invert().multiply(L.quaternion),w.uniforms.uCamQuat.value.set(zt.x,zt.y,zt.z,zt.w),M.render(U,L),q+=Z,q>=.05&&_.current&&x){q=0;const Lt=$3(x.sortedFinish,st),ge=Math.round(R3*As(.2,3.2,st));_.current({elapsed:st,progress:st/ai,phaseIndex:sw(st),sentences:Lt,languages:st<.2?0:Math.max(1,ge)})}}return b=requestAnimationFrame(Jt),()=>{E=!0,cancelAnimationFrame(b),nt.disconnect(),window.removeEventListener("orientationchange",k),D.dispose(),J&&(P.remove(J),J.dispose()),y.dispose(),w.dispose(),I.geometry.dispose(),I.material.dispose(),N&&N.texture.dispose(),M.dispose(),M.domElement.parentNode===S&&S.removeChild(M.domElement),s&&(s.current=null)}},[s]),xe.jsxs("div",{className:"scene-root",ref:l,children:[!f&&!d&&xe.jsxs("div",{className:"scene-loader",children:[xe.jsx("span",{className:"scene-loader__dot"}),"setting 22,186 sentences in motion…"]}),d&&xe.jsxs("div",{className:"scene-loader scene-loader--error",children:["WebGL failed: ",d]}),xe.jsxs("div",{className:"scene-meta",children:[$x.toLocaleString("en-US")," instances · one draw call"]})]})}function tM(o){return Math.max(0,Math.min(1,o))}function ix(o,e,i){const s=tM((i-o)/(e-o));return s*s*(3-2*s)}const ax=["#ff5f9e","#3ddc8a","#ff8fc4","#ffe9f3"],fw=22186,hw=fw.toLocaleString("en-US");function dw({hud:o,orbit:e,onToggleOrbit:i,onSeek:s,onScrubChange:l}){const f=hn.useRef(null),h=hn.useRef(!1),{elapsed:d=0,sentences:g=0,languages:p=0,phaseIndex:v=0}=o,_=hn.useCallback(x=>{const M=f.current;if(!M)return 0;const U=M.getBoundingClientRect();return tM((x-U.left)/Math.max(1,U.width))},[]),S=hn.useCallback(x=>{h.current=!0,x.currentTarget.setPointerCapture?.(x.pointerId),l?.(!0),s(_(x.clientX)*ai)},[s,l,_]),E=hn.useCallback(x=>{h.current&&s(_(x.clientX)*ai)},[s,_]),b=hn.useCallback(x=>{h.current&&(h.current=!1,x.currentTarget.releasePointerCapture?.(x.pointerId),l?.(!1))},[l]),N=ix(23.8,24.6,d)*(1-ix(28,28.8,d));return xe.jsxs("div",{className:"hud",children:[xe.jsxs("div",{className:"hud__counters",children:[xe.jsxs("div",{className:"counter",children:[xe.jsx("span",{className:"counter__label",children:"sentences"}),xe.jsxs("span",{className:"counter__value",children:[g.toLocaleString("en-US"),xe.jsxs("span",{className:"counter__total",children:[" / ",hw]})]})]}),xe.jsxs("div",{className:"counter",children:[xe.jsx("span",{className:"counter__label",children:"languages"}),xe.jsxs("span",{className:"counter__value",children:[p,xe.jsx("span",{className:"counter__total",children:" / 117"})]})]})]}),xe.jsxs("div",{className:"hud__title",children:[xe.jsx("span",{className:"hud__title-main",children:"Language of Love"}),xe.jsx("span",{className:"hud__title-sub",children:"117 tongues · one flower"})]}),xe.jsx("div",{className:"hud__quote",style:{opacity:N},"aria-hidden":N<.02,children:aw.map(x=>xe.jsx("p",{children:x},x))}),xe.jsxs("div",{className:"hud__dock",children:[xe.jsx("div",{className:"dock__phases",children:ef.map((x,M)=>{const U=M===v,L=d>=x.start;return xe.jsxs("button",{type:"button",className:`phase-btn${U?" phase-btn--active":""}${L?" phase-btn--reached":""}`,style:{"--phase-color":ax[M]},onClick:()=>s(x.start+.001),children:[xe.jsx("span",{className:"phase-btn__dot"}),x.label]},x.id)})}),xe.jsxs("div",{className:"scrubber",ref:f,onPointerDown:S,onPointerMove:E,onPointerUp:b,onPointerCancel:b,role:"slider","aria-label":"Timeline","aria-valuemin":0,"aria-valuemax":ai,"aria-valuenow":Number(d.toFixed(1)),tabIndex:0,children:[xe.jsx("div",{className:"scrubber__segments",children:ef.map((x,M)=>xe.jsx("span",{className:`scrubber__segment${M<=v?" scrubber__segment--on":""}`,style:{flexGrow:x.end-x.start,"--phase-color":ax[M]}},x.id))}),xe.jsx("div",{className:"scrubber__fill",style:{width:`${d/ai*100}%`}}),xe.jsx("div",{className:"scrubber__head",style:{left:`${d/ai*100}%`}})]}),xe.jsxs("div",{className:"dock__right",children:[xe.jsx("span",{className:"timer",children:rw(d)}),xe.jsxs("button",{type:"button",className:`orbit-toggle${e?" orbit-toggle--on":""}`,onClick:i,"aria-pressed":e,title:"Free orbit / zoom with the mouse",children:[xe.jsx("span",{className:"orbit-toggle__glyph"}),"orbit"]})]})]})]})}function pw(){const o=hn.useRef(null),[e,i]=hn.useState(!1),[s,l]=hn.useState(!1),[f,h]=hn.useState({elapsed:0,progress:0,phaseIndex:0,sentences:0,languages:0}),d=hn.useCallback(_=>h(_),[]),g=hn.useCallback(_=>o.current?.seek(_),[]),p=hn.useCallback(()=>i(_=>!_),[]),v=hn.useCallback(_=>l(_),[]);return xe.jsxs("div",{className:"app",children:[xe.jsx(cw,{orbit:e,paused:s,onHud:d,controllerRef:o}),xe.jsx(dw,{hud:f,orbit:e,onToggleOrbit:p,onSeek:g,onScrubChange:v})]})}VE.createRoot(document.getElementById("root")).render(xe.jsx(hn.StrictMode,{children:xe.jsx(pw,{})}));
