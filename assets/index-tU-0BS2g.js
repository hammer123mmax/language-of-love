(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var Ld={exports:{}},xl={};var Gv;function WE(){if(Gv)return xl;Gv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:f}}return xl.Fragment=e,xl.jsx=i,xl.jsxs=i,xl}var Vv;function YE(){return Vv||(Vv=1,Ld.exports=WE()),Ld.exports}var me=YE(),Ud={exports:{}},le={};var kv;function ZE(){if(kv)return le;kv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),E=Symbol.iterator;function b(w){return w===null||typeof w!="object"?null:(w=E&&w[E]||w["@@iterator"],typeof w=="function"?w:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function L(w,Q,_t){this.props=w,this.context=Q,this.refs=y,this.updater=_t||D}L.prototype.isReactComponent={},L.prototype.setState=function(w,Q){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,Q,"setState")},L.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function F(){}F.prototype=L.prototype;function P(w,Q,_t){this.props=w,this.context=Q,this.refs=y,this.updater=_t||D}var N=P.prototype=new F;N.constructor=P,M(N,L.prototype),N.isPureReactComponent=!0;var U=Array.isArray;function x(){}var C={H:null,A:null,T:null,S:null},Y=Object.prototype.hasOwnProperty;function B(w,Q,_t){var yt=_t.ref;return{$$typeof:o,type:w,key:Q,ref:yt!==void 0?yt:null,props:_t}}function z(w,Q){return B(w.type,Q,w.props)}function Z(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function ot(w){var Q={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(_t){return Q[_t]})}var G=/\/+/g;function j(w,Q){return typeof w=="object"&&w!==null&&w.key!=null?ot(""+w.key):Q.toString(36)}function q(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(x,x):(w.status="pending",w.then(function(Q){w.status==="pending"&&(w.status="fulfilled",w.value=Q)},function(Q){w.status==="pending"&&(w.status="rejected",w.reason=Q)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function V(w,Q,_t,yt,Et){var Rt=typeof w;(Rt==="undefined"||Rt==="boolean")&&(w=null);var Jt=!1;if(w===null)Jt=!0;else switch(Rt){case"bigint":case"string":case"number":Jt=!0;break;case"object":switch(w.$$typeof){case o:case e:Jt=!0;break;case v:return Jt=w._init,V(Jt(w._payload),Q,_t,yt,Et)}}if(Jt)return Et=Et(w),Jt=yt===""?"."+j(w,0):yt,U(Et)?(_t="",Jt!=null&&(_t=Jt.replace(G,"$&/")+"/"),V(Et,Q,_t,"",function(fe){return fe})):Et!=null&&(Z(Et)&&(Et=z(Et,_t+(Et.key==null||w&&w.key===Et.key?"":(""+Et.key).replace(G,"$&/")+"/")+Jt)),Q.push(Et)),1;Jt=0;var mt=yt===""?".":yt+":";if(U(w))for(var Pt=0;Pt<w.length;Pt++)yt=w[Pt],Rt=mt+j(yt,Pt),Jt+=V(yt,Q,_t,Rt,Et);else if(Pt=b(w),typeof Pt=="function")for(w=Pt.call(w),Pt=0;!(yt=w.next()).done;)yt=yt.value,Rt=mt+j(yt,Pt++),Jt+=V(yt,Q,_t,Rt,Et);else if(Rt==="object"){if(typeof w.then=="function")return V(q(w),Q,_t,yt,Et);throw Q=String(w),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return Jt}function ut(w,Q,_t){if(w==null)return w;var yt=[],Et=0;return V(w,yt,"","",function(Rt){return Q.call(_t,Rt,Et++)}),yt}function et(w){if(w._status===-1){var Q=w._result,_t=Q();_t.then(function(yt){(w._status===0||w._status===-1)&&(w._status=1,w._result=yt,_t.status===void 0&&(_t.status="fulfilled",_t.value=yt))},function(yt){(w._status===0||w._status===-1)&&(w._status=2,w._result=yt,_t.status===void 0&&(_t.status="rejected",_t.reason=yt))}),w._status===-1&&(w._status=0,w._result=_t)}if(w._status===1)return w._result.default;throw w._result}var ct=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Mt(w){var Q=C.T,_t={};_t.types=Q!==null?Q.types:null,C.T=_t;try{var yt=w(),Et=C.S;Et!==null&&Et(_t,yt),typeof yt=="object"&&yt!==null&&typeof yt.then=="function"&&yt.then(x,ct)}catch(Rt){ct(Rt)}finally{Q!==null&&_t.types!==null&&(Q.types=_t.types),C.T=Q}}function Vt(w){var Q=C.T;if(Q!==null){var _t=Q.types;_t===null?Q.types=[w]:_t.indexOf(w)===-1&&_t.push(w)}else Mt(Vt.bind(null,w))}var Ht={map:ut,forEach:function(w,Q,_t){ut(w,function(){Q.apply(this,arguments)},_t)},count:function(w){var Q=0;return ut(w,function(){Q++}),Q},toArray:function(w){return ut(w,function(Q){return Q})||[]},only:function(w){if(!Z(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return le.Activity=_,le.Children=Ht,le.Component=L,le.Fragment=i,le.Profiler=l,le.PureComponent=P,le.StrictMode=s,le.Suspense=m,le.ViewTransition=S,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,le.__COMPILER_RUNTIME={__proto__:null,c:function(w){return C.H.useMemoCache(w)}},le.addTransitionType=Vt,le.cache=function(w){return function(){return w.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(w,Q,_t){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var yt=M({},w.props),Et=w.key;if(Q!=null)for(Rt in Q.key!==void 0&&(Et=""+Q.key),Q)!Y.call(Q,Rt)||Rt==="key"||Rt==="__self"||Rt==="__source"||Rt==="ref"&&Q.ref===void 0||(yt[Rt]=Q[Rt]);var Rt=arguments.length-2;if(Rt===1)yt.children=_t;else if(1<Rt){for(var Jt=Array(Rt),mt=0;mt<Rt;mt++)Jt[mt]=arguments[mt+2];yt.children=Jt}return B(w.type,Et,yt)},le.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},le.createElement=function(w,Q,_t){var yt,Et={},Rt=null;if(Q!=null)for(yt in Q.key!==void 0&&(Rt=""+Q.key),Q)Y.call(Q,yt)&&yt!=="key"&&yt!=="__self"&&yt!=="__source"&&(Et[yt]=Q[yt]);var Jt=arguments.length-2;if(Jt===1)Et.children=_t;else if(1<Jt){for(var mt=Array(Jt),Pt=0;Pt<Jt;Pt++)mt[Pt]=arguments[Pt+2];Et.children=mt}if(w&&w.defaultProps)for(yt in Jt=w.defaultProps,Jt)Et[yt]===void 0&&(Et[yt]=Jt[yt]);return B(w,Rt,Et)},le.createRef=function(){return{current:null}},le.forwardRef=function(w){return{$$typeof:d,render:w}},le.isValidElement=Z,le.lazy=function(w){return{$$typeof:v,_payload:{_status:-1,_result:w},_init:et}},le.memo=function(w,Q){return{$$typeof:p,type:w,compare:Q===void 0?null:Q}},le.startTransition=Mt,le.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},le.use=function(w){return C.H.use(w)},le.useActionState=function(w,Q,_t){return C.H.useActionState(w,Q,_t)},le.useCallback=function(w,Q){return C.H.useCallback(w,Q)},le.useContext=function(w){return C.H.useContext(w)},le.useDebugValue=function(){},le.useDeferredValue=function(w,Q){return C.H.useDeferredValue(w,Q)},le.useEffect=function(w,Q){return C.H.useEffect(w,Q)},le.useEffectEvent=function(w){return C.H.useEffectEvent(w)},le.useId=function(){return C.H.useId()},le.useImperativeHandle=function(w,Q,_t){return C.H.useImperativeHandle(w,Q,_t)},le.useInsertionEffect=function(w,Q){return C.H.useInsertionEffect(w,Q)},le.useLayoutEffect=function(w,Q){return C.H.useLayoutEffect(w,Q)},le.useMemo=function(w,Q){return C.H.useMemo(w,Q)},le.useOptimistic=function(w,Q){return C.H.useOptimistic(w,Q)},le.useReducer=function(w,Q,_t){return C.H.useReducer(w,Q,_t)},le.useRef=function(w){return C.H.useRef(w)},le.useState=function(w){return C.H.useState(w)},le.useSyncExternalStore=function(w,Q,_t){return C.H.useSyncExternalStore(w,Q,_t)},le.useTransition=function(){return C.H.useTransition()},le.version="19.3.1",le}var Xv;function vm(){return Xv||(Xv=1,Ud.exports=ZE()),Ud.exports}var Ie=vm(),Od={exports:{}},Ml={},Pd={exports:{}},Id={};var qv;function KE(){return qv||(qv=1,(function(o){function e(q,V){var ut=q.length;q.push(V);t:for(;0<ut;){var et=ut-1>>>1,ct=q[et];if(0<l(ct,V))q[et]=V,q[ut]=ct,ut=et;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var V=q[0],ut=q.pop();if(ut!==V){q[0]=ut;t:for(var et=0,ct=q.length,Mt=ct>>>1;et<Mt;){var Vt=2*(et+1)-1,Ht=q[Vt],w=Vt+1,Q=q[w];if(0>l(Ht,ut))w<ct&&0>l(Q,Ht)?(q[et]=Q,q[w]=ut,et=w):(q[et]=Ht,q[Vt]=ut,et=Vt);else if(w<ct&&0>l(Q,ut))q[et]=Q,q[w]=ut,et=w;else break t}}return V}function l(q,V){var ut=q.sortIndex-V.sortIndex;return ut!==0?ut:q.id-V.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],v=1,_=null,S=3,E=!1,b=!1,D=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,F=typeof setImmediate<"u"?setImmediate:null;function P(q){for(var V=i(p);V!==null;){if(V.callback===null)s(p);else if(V.startTime<=q)s(p),V.sortIndex=V.expirationTime,e(m,V);else break;V=i(p)}}function N(q){if(D=!1,P(q),!b)if(i(m)!==null)b=!0,U||(U=!0,Z());else{var V=i(p);V!==null&&j(N,V.startTime-q)}}var U=!1,x=-1,C=5,Y=-1;function B(){return M?!0:!(o.unstable_now()-Y<C)}function z(){if(M=!1,U){var q=o.unstable_now();Y=q;var V=!0;try{t:{b=!1,D&&(D=!1,L(x),x=-1),E=!0;var ut=S;try{e:{for(P(q),_=i(m);_!==null&&!(_.expirationTime>q&&B());){var et=_.callback;if(typeof et=="function"){_.callback=null,S=_.priorityLevel;var ct=et(_.expirationTime<=q);if(q=o.unstable_now(),typeof ct=="function"){_.callback=ct,P(q),V=!0;break e}_===i(m)&&s(m),P(q)}else s(m);_=i(m)}if(_!==null)V=!0;else{var Mt=i(p);Mt!==null&&j(N,Mt.startTime-q),V=!1}}break t}finally{_=null,S=ut,E=!1}V=void 0}}finally{V?Z():U=!1}}}var Z;if(typeof F=="function")Z=function(){F(z)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,G=ot.port2;ot.port1.onmessage=z,Z=function(){G.postMessage(null)}}else Z=function(){y(z,0)};function j(q,V){x=y(function(){q(o.unstable_now())},V)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(q){switch(S){case 1:case 2:case 3:var V=3;break;default:V=S}var ut=S;S=V;try{return q()}finally{S=ut}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,V){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var ut=S;S=q;try{return V()}finally{S=ut}},o.unstable_scheduleCallback=function(q,V,ut){var et=o.unstable_now();switch(typeof ut=="object"&&ut!==null?(ut=ut.delay,ut=typeof ut=="number"&&0<ut?et+ut:et):ut=et,q){case 1:var ct=-1;break;case 2:ct=250;break;case 5:ct=1073741823;break;case 4:ct=1e4;break;default:ct=5e3}return ct=ut+ct,q={id:v++,callback:V,priorityLevel:q,startTime:ut,expirationTime:ct,sortIndex:-1},ut>et?(q.sortIndex=ut,e(p,q),i(m)===null&&q===i(p)&&(D?(L(x),x=-1):D=!0,j(N,ut-et))):(q.sortIndex=ct,e(m,q),b||E||(b=!0,U||(U=!0,Z()))),q},o.unstable_shouldYield=B,o.unstable_wrapCallback=function(q){var V=S;return function(){var ut=S;S=V;try{return q.apply(this,arguments)}finally{S=ut}}}})(Id)),Id}var Wv;function QE(){return Wv||(Wv=1,Pd.exports=KE()),Pd.exports}var Fd={exports:{}},Bn={};var Yv;function JE(){if(Yv)return Bn;Yv=1;var o=vm();function e(v){var _="https://react.dev/errors/"+v;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)_+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,_,S){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:E==null?null:E===h?h:""+E,children:v,containerInfo:_,implementation:S}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,_){if(v==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Bn.browser=function(v){return{$$typeof:f,_reason:v}},Bn.createPortal=function(v,_){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return d(v,_,null,S)},Bn.flushSync=function(v){var _=m.T,S=s.p;try{if(m.T=null,s.p=2,v)return v()}finally{m.T=_,s.p=S,s.d.f()}},Bn.preconnect=function(v,_){typeof v=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,s.d.C(v,_))},Bn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Bn.preinit=function(v,_){if(typeof v=="string"&&_&&typeof _.as=="string"){var S=_.as,E=p(S,_.crossOrigin),b=typeof _.integrity=="string"?_.integrity:void 0,D=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;S==="style"?s.d.S(v,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:E,integrity:b,fetchPriority:D}):S==="script"&&s.d.X(v,{crossOrigin:E,integrity:b,fetchPriority:D,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Bn.preinitModule=function(v,_){if(typeof v=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var S=p(_.as,_.crossOrigin);s.d.M(v,{crossOrigin:S,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&s.d.M(v)},Bn.preload=function(v,_){if(typeof v=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var S=_.as,E=p(S,_.crossOrigin);s.d.L(v,S,{crossOrigin:E,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Bn.preloadModule=function(v,_){if(typeof v=="string")if(_){var S=p(_.as,_.crossOrigin);s.d.m(v,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:S,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else s.d.m(v)},Bn.requestFormReset=function(v){s.d.r(v)},Bn.unstable_batchedUpdates=function(v,_){return v(_)},Bn.useFormState=function(v,_,S){return m.H.useFormState(v,_,S)},Bn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var Zv;function jE(){if(Zv)return Fd.exports;Zv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Fd.exports=JE(),Fd.exports}var Kv;function $E(){if(Kv)return Ml;Kv=1;var o=QE(),e=vm(),i=jE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(f(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return m(u),t;if(c===r)return m(u),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=c;else{for(var g=!1,A=u.child;A;){if(A===a){g=!0,a=u,r=c;break}if(A===r){g=!0,r=u,a=c;break}A=A.sibling}if(!g){for(A=c.child;A;){if(A===a){g=!0,a=c,r=u;break}if(A===r){g=!0,r=c,a=u;break}A=A.sibling}if(!g)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,r,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,r,u,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=S(t);return a===null||D(n,t,a.child,{foundSelf:!1}),n}function D(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&D(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,L=null;function F(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function P(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(y=t),!0):!1}function N(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function U(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var c=n;c;c=a(c))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var x=Object.assign,C=Symbol.for("react.element"),Y=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),z=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),ot=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),j=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),ut=Symbol.for("react.suspense_list"),et=Symbol.for("react.memo"),ct=Symbol.for("react.lazy"),Mt=Symbol.for("react.activity"),Vt=Symbol.for("react.legacy_hidden"),Ht=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),Q=Symbol.for("react.recoverable"),_t=Symbol.iterator;function yt(t){return t===null||typeof t!="object"?null:(t=_t&&t[_t]||t["@@iterator"],typeof t=="function"?t:null)}var Et=Symbol.for("react.client.reference");function Rt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case z:return"Fragment";case ot:return"Profiler";case Z:return"StrictMode";case V:return"Suspense";case ut:return"SuspenseList";case Mt:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case B:return"Portal";case j:return t.displayName||"Context";case G:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case et:return n=t.displayName||null,n!==null?n:Rt(t.type)||"Memo";case ct:n=t._payload,t=t._init;try{return Rt(t(n))}catch{}}return null}var Jt=Array.isArray,mt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fe={pending:!1,data:null,method:null,action:null},ue=[],Fe=-1;function Re(t){return{current:t}}function ye(t){0>Fe||(t.current=ue[Fe],ue[Fe]=null,Fe--)}function jt(t,n){Fe++,ue[Fe]=t.current,t.current=n}var je=Re(null),Pe=Re(null),qe=Re(null),dn=Re(null);function rn(t,n){switch(jt(qe,n),jt(Pe,t),jt(je,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Q_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Q_(n),t=J_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ye(je),jt(je,t)}function W(){ye(je),ye(Pe),ye(qe)}function re(t){var n=t.memoizedState;n!==null&&(Kr._currentValue=n.memoizedState,jt(dn,t)),n=je.current;var a=J_(n,t.type);n!==a&&(jt(Pe,t),jt(je,a))}function Te(t){Pe.current===t&&(ye(je),ye(Pe)),dn.current===t&&(ye(dn),Kr._currentValue=fe)}var Ce,Ot;function ze(t){if(Ce===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ce=n&&n[1]||"",Ot=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ce+t+Ot}var $t=!1;function ee(t,n){if(!t||$t)return"";$t=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var St=function(){throw Error()};if(Object.defineProperty(St.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(St,[])}catch(Bt){var K=Bt}Reflect.construct(t,[],St)}else{try{St.call()}catch(Bt){K=Bt}St=!1;try{var rt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),St=!0,new t}finally{St&&(rt!==void 0?Object.defineProperty(t.prototype,"props",rt):delete t.prototype.props)}}}else{try{throw Error()}catch(Bt){K=Bt}(St=t())&&typeof St.catch=="function"&&St.catch(function(){})}}catch(Bt){if(Bt&&K&&typeof Bt.stack=="string")return[Bt.stack,K.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],A=c[1];if(g&&A){var I=g.split(`
`),$=A.split(`
`);for(u=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(r===I.length||u===$.length)for(r=I.length-1,u=$.length-1;1<=r&&0<=u&&I[r]!==$[u];)u--;for(;1<=r&&0<=u;r--,u--)if(I[r]!==$[u]){if(r!==1||u!==1)do if(r--,u--,0>u||I[r]!==$[u]){var lt=`
`+I[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=u);break}}}finally{$t=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?ze(a):""}function O(t,n){switch(t.tag){case 26:case 27:case 5:return ze(t.type);case 16:return ze("Lazy");case 13:return t.child!==n&&n!==null?ze("Suspense Fallback"):ze("Suspense");case 19:return ze("SuspenseList");case 0:case 15:return ee(t.type,!1);case 11:return ee(t.type.render,!1);case 1:return ee(t.type,!0);case 31:return ze("Activity");case 30:return ze("ViewTransition");default:return""}}function T(t){try{var n="",a=null;do n+=O(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var nt=Object.prototype.hasOwnProperty,bt=o.unstable_scheduleCallback,xt=o.unstable_cancelCallback,Dt=o.unstable_shouldYield,It=o.unstable_requestPaint,ht=o.unstable_now,gt=o.unstable_getCurrentPriorityLevel,Nt=o.unstable_ImmediatePriority,H=o.unstable_UserBlockingPriority,pt=o.unstable_NormalPriority,dt=o.unstable_LowPriority,Lt=o.unstable_IdlePriority,At=o.log,Ut=o.unstable_setDisableYieldValue,Qt=null,ne=null;function Tt(t){if(typeof At=="function"&&Ut(t),ne&&typeof ne.setStrictMode=="function")try{ne.setStrictMode(Qt,t)}catch{}}var qt=Math.clz32?Math.clz32:He,he=Math.log,Gt=Math.LN2;function He(t){return t>>>=0,t===0?32:31-(he(t)/Gt|0)|0}var on=256,li=262144,Ns=4194304;function Pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function lr(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var A=r&134217727;return A!==0?(r=A&~c,r!==0?u=Pi(r):(g&=A,g!==0?u=Pi(g):a||(a=A&~t,a!==0&&(u=Pi(a))))):(A=r&~c,A!==0?u=Pi(A):g!==0?u=Pi(g):a||(a=r&~t,a!==0&&(u=Pi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function qa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ro(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-qt(a),u=1<<r;n|=t[r],a&=~u}return n}function Sa(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ur(){var t=Ns;return Ns<<=1,(Ns&62914560)===0&&(Ns=4194304),t}function cr(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Wa(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function fr(t,n,a,r,u,c){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,I=t.expirationTimes,$=t.hiddenUpdates;for(a=g&~a;0<a;){var lt=31-qt(a),St=1<<lt;A[lt]=0,I[lt]=-1;var K=$[lt];if(K!==null)for($[lt]=null,lt=0;lt<K.length;lt++){var rt=K[lt];rt!==null&&(rt.lane&=-536870913)}a&=~St}r!==0&&Co(t,r,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~n))}function Co(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-qt(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function wo(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-qt(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function Ya(t,n){var a=n&-n;return a=(a&42)!==0?1:Do(a),(a&(t.suspendedLanes|n))!==0?0:a}function Do(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function hr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function No(){var t=Pt.p;return t!==0?t:(t=window.event,t===void 0?32:Ov(t.type))}function Wl(t,n){var a=Pt.p;try{return Pt.p=t,n()}finally{Pt.p=a}}var Ii=Math.random().toString(36).slice(2),En="__reactFiber$"+Ii,Un="__reactProps$"+Ii,R="__reactContainer$"+Ii,k="__reactEvents$"+Ii,ft="__reactListeners$"+Ii,at="__reactHandles$"+Ii,st="__reactResources$"+Ii,Ct="__reactMarker$"+Ii,Xt="__reactLoad$"+Ii;function wt(t){delete t[En],delete t[Un],delete t[ft],delete t[at]}function zt(t){var n;if(n=t[En])return n;for(var a=t.parentNode;a;){if(n=a[R]||a[En]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=pv(t);t!==null;){if(a=t[En])return a;t=pv(t)}return n}t=a,a=t.parentNode}return null}function Yt(t){if(t=t[En]||t[R]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ie(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function de(t){var n=t[st];return n||(n=t[st]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ft(t){t[Ct]=!0}function xe(t){t[Xt]=void 0}var ln=new Set,Ye={};function Ne(t,n){un(t,n),un(t+"Capture",n)}function un(t,n){for(Ye[t]=n,t=0;t<n.length;t++)ln.add(n[t])}var Zt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},Ue={};function xa(t){return nt.call(Ue,t)?!0:nt.call(Cn,t)?!1:Zt.test(t)?Ue[t]=!0:(Cn[t]=!0,!1)}var se=!1;function Ls(){var t=se;return se=!1,t}function ui(t,n,a){if(xa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Mi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function pe(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Ge(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function an(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(g){a=""+g,c.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function pn(t){if(!t._valueTracker){var n=jn(t)?"checked":"value";t._valueTracker=an(t,n,""+t[n])}}function yi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=jn(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Yl=/[\n"\\]/g;function Ei(t){return t.replace(Yl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function uf(t,n,a,r,u,c,g,A){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Ge(n)):t.value!==""+Ge(n)&&(t.value=""+Ge(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?cf(t,Ge(t.value)):cf(t,Ge(n)):a!=null?cf(t,Ge(a)):r!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+Ge(A):t.removeAttribute("name")}function Bm(t,n,a,r,u,c,g,A){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){pn(t);return}a=a!=null?""+Ge(a):"",n=n!=null?""+Ge(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=A?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),pn(t)}function cf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function dr(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Ge(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Hm(t,n,a){if(n!=null&&(n=""+Ge(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Ge(a):""}function Gm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Jt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Ge(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),pn(t)}function pr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var pM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Vm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||pM.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function km(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",se=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(Vm(t,u,r),se=!0)}else for(var c in n)n.hasOwnProperty(c)&&Vm(t,c,n[c])}function ff(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),gM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zl(t){return gM.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ji(){}var hf=null;function df(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var mr=null,gr=null;function Xm(t){var n=Yt(t);if(n&&(t=n.stateNode)){var a=t[Un]||null;t:switch(t=n.stateNode,n.type){case"input":if(uf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ei(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Un]||null;if(!u)throw Error(s(90));uf(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&yi(r)}break t;case"textarea":Hm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&dr(t,!!a.multiple,n,!1)}}}var pf=!1;function qm(t,n,a){if(pf)return t(n,a);pf=!0;try{var r=t(n);return r}finally{if(pf=!1,(mr!==null||gr!==null)&&(Zu(),mr&&(n=mr,t=gr,gr=mr=null,Xm(n),t)))for(n=0;n<t.length;n++)Xm(t[n])}}function Lo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Un]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ma=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),mf=!1;if(Ma)try{var Uo={};Object.defineProperty(Uo,"passive",{get:function(){mf=!0}}),window.addEventListener("test",Uo,Uo),window.removeEventListener("test",Uo,Uo)}catch{mf=!1}var Za=null,gf=null,Kl=null;function Wm(){if(Kl)return Kl;var t,n=gf,a=n.length,r,u="value"in Za?Za.value:Za.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var g=a-t;for(r=1;r<=g&&n[a-r]===u[c-r];r++);return Kl=u.slice(t,1<r?1-r:void 0)}function Ql(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Jl(){return!0}function Ym(){return!1}function qn(t){function n(a,r,u,c,g){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(c):c[A]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Jl:Ym,this.isPropagationStopped=Ym,this}return x(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Jl)},persist:function(){},isPersistent:Jl}),n}var Ka={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jl=qn(Ka),Oo=x({},Ka,{view:0,detail:0}),_M=qn(Oo),_f,vf,Po,$l=x({},Oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Po&&(Po&&t.type==="mousemove"?(_f=t.screenX-Po.screenX,vf=t.screenY-Po.screenY):vf=_f=0,Po=t),_f)},movementY:function(t){return"movementY"in t?t.movementY:vf}}),Zm=qn($l),vM=x({},$l,{dataTransfer:0}),SM=qn(vM),xM=x({},Oo,{relatedTarget:0}),Sf=qn(xM),MM=x({},Ka,{animationName:0,elapsedTime:0,pseudoElement:0}),yM=qn(MM),EM=x({},Ka,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),TM=qn(EM),bM=x({},Ka,{data:0}),Km=qn(bM),AM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},RM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},CM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wM(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=CM[t])?!!n[t]:!1}function xf(){return wM}var DM=x({},Oo,{key:function(t){if(t.key){var n=AM[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ql(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?RM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xf,charCode:function(t){return t.type==="keypress"?Ql(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ql(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),NM=qn(DM),LM=x({},$l,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qm=qn(LM),UM=x({},Ka,{submitter:0}),OM=qn(UM),PM=x({},Oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xf}),IM=qn(PM),FM=x({},Ka,{propertyName:0,elapsedTime:0,pseudoElement:0}),zM=qn(FM),BM=x({},$l,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),HM=qn(BM),GM=x({},Ka,{newState:0,oldState:0,source:0}),VM=qn(GM),kM=[9,13,27,32],Mf=Ma&&"CompositionEvent"in window,Io=null;Ma&&"documentMode"in document&&(Io=document.documentMode);var XM=Ma&&"TextEvent"in window&&!Io,Jm=Ma&&(!Mf||Io&&8<Io&&11>=Io),jm=" ",$m=!1;function t0(t,n){switch(t){case"keyup":return kM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function e0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var _r=!1;function qM(t,n){switch(t){case"compositionend":return e0(n);case"keypress":return n.which!==32?null:($m=!0,jm);case"textInput":return t=n.data,t===jm&&$m?null:t;default:return null}}function WM(t,n){if(_r)return t==="compositionend"||!Mf&&t0(t,n)?(t=Wm(),Kl=gf=Za=null,_r=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Jm&&n.locale!=="ko"?null:n.data;default:return null}}var YM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function n0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!YM[t.type]:n==="textarea"}function i0(t,n,a,r){mr?gr?gr.push(r):gr=[r]:mr=r,n=tc(n,"onChange"),0<n.length&&(a=new jl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Fo=null,zo=null;function ZM(t){X_(t,0)}function tu(t){var n=ie(t);if(yi(n))return t}function a0(t,n){if(t==="change")return n}var s0=!1;if(Ma){var yf;if(Ma){var Ef="oninput"in document;if(!Ef){var r0=document.createElement("div");r0.setAttribute("oninput","return;"),Ef=typeof r0.oninput=="function"}yf=Ef}else yf=!1;s0=yf&&(!document.documentMode||9<document.documentMode)}function o0(){Fo&&(Fo.detachEvent("onpropertychange",l0),zo=Fo=null)}function l0(t){if(t.propertyName==="value"&&tu(zo)){var n=[];i0(n,zo,t,df(t)),qm(ZM,n)}}function KM(t,n,a){t==="focusin"?(o0(),Fo=n,zo=a,Fo.attachEvent("onpropertychange",l0)):t==="focusout"&&o0()}function QM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return tu(zo)}function JM(t,n){if(t==="click")return tu(n)}function jM(t,n){if(t==="input"||t==="change")return tu(n)}function $M(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ci=typeof Object.is=="function"?Object.is:$M;function Bo(t,n){if(ci(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!nt.call(n,u)||!ci(t[u],n[u]))return!1}return!0}function Tf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function u0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function c0(t,n){var a=u0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=u0(a)}}function f0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?f0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function h0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Tf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Tf(t.document)}return n}function bf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var ty=Ma&&"documentMode"in document&&11>=document.documentMode,vr=null,Af=null,Ho=null,Rf=!1;function d0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Rf||vr==null||vr!==Tf(r)||(r=vr,"selectionStart"in r&&bf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ho&&Bo(Ho,r)||(Ho=r,r=tc(Af,"onSelect"),0<r.length&&(n=new jl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=vr)))}function Us(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Sr={animationend:Us("Animation","AnimationEnd"),animationiteration:Us("Animation","AnimationIteration"),animationstart:Us("Animation","AnimationStart"),transitionrun:Us("Transition","TransitionRun"),transitionstart:Us("Transition","TransitionStart"),transitioncancel:Us("Transition","TransitionCancel"),transitionend:Us("Transition","TransitionEnd")},Cf={},p0={};Ma&&(p0=document.createElement("div").style,"AnimationEvent"in window||(delete Sr.animationend.animation,delete Sr.animationiteration.animation,delete Sr.animationstart.animation),"TransitionEvent"in window||delete Sr.transitionend.transition);function Os(t){if(Cf[t])return Cf[t];if(!Sr[t])return t;var n=Sr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in p0)return Cf[t]=n[a];return t}var m0=Os("animationend"),g0=Os("animationiteration"),_0=Os("animationstart"),ey=Os("transitionrun"),ny=Os("transitionstart"),iy=Os("transitioncancel"),v0=Os("transitionend"),S0=new Map,wf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");wf.push("scrollEnd");function Fi(t,n){S0.set(t,n),Ne(n,[t])}var ay=0;function ya(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Gi.identifierPrefix;var a=ay++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function x0(t){if(t==null||typeof t=="string")return t;var n=null,a=Br;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function Ea(t,n){return t=x0(t),n=x0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var eu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ti=[],xr=0,Df=0;function nu(){for(var t=xr,n=Df=xr=0;n<t;){var a=Ti[n];Ti[n++]=null;var r=Ti[n];Ti[n++]=null;var u=Ti[n];Ti[n++]=null;var c=Ti[n];if(Ti[n++]=null,r!==null&&u!==null){var g=r.pending;g===null?u.next=u:(u.next=g.next,g.next=u),r.pending=u}c!==0&&M0(a,u,c)}}function iu(t,n,a,r){Ti[xr++]=t,Ti[xr++]=n,Ti[xr++]=a,Ti[xr++]=r,Df|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Nf(t,n,a,r){return iu(t,n,a,r),au(t)}function Ps(t,n){return iu(t,null,null,n),au(t)}function M0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-qt(a),t=c.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),c):null}function au(t){if(50<ll)throw ll=0,Yu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Mr={};function sy(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,n,a,r){return new sy(t,n,a,r)}function Lf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ta(t,n){var a=t.alternate;return a===null?(a=$n(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function y0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function su(t,n,a,r,u,c){var g=0;if(r=t,typeof r=="function")Lf(r)&&(g=1);else if(typeof r=="string")g=UE(t,a,je.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Mt:return t=$n(31,a,n,u),t.elementType=Mt,t.lanes=c,t;case z:return Is(a.children,u,c,n);case Z:g=8,u|=24;break;case ot:return t=$n(12,a,n,u|2),t.elementType=ot,t.lanes=c,t;case V:return t=$n(13,a,n,u),t.elementType=V,t.lanes=c,t;case ut:return t=$n(19,a,n,u),t.elementType=ut,t.lanes=c,t;case Vt:case w:return t=u|32,t=$n(30,a,n,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case j:g=10;break t;case G:g=9;break t;case q:g=11;break t;case et:g=14;break t;case ct:g=16,r=null;break t}g=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=$n(g,a,n,u),n.elementType=t,n.type=r,n.lanes=c,n}function Is(t,n,a,r){return t=$n(7,t,r,n),t.lanes=a,t}function Uf(t,n,a){return t=$n(6,t,null,n),t.lanes=a,t}function E0(t){var n=$n(18,null,null,0);return n.stateNode=t,n}function Of(t,n,a){return n=$n(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var T0=new WeakMap;function bi(t,n){if(typeof t=="object"&&t!==null){var a=T0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:T(n)},T0.set(t,n),n)}return{value:t,source:n,stack:T(n)}}var yr=[],Er=0,ru=null,Go=0,Ai=[],Ri=0,Qa=null,$i=1,ta="";function ba(t,n){yr[Er++]=Go,yr[Er++]=ru,ru=t,Go=n}function b0(t,n,a){Ai[Ri++]=$i,Ai[Ri++]=ta,Ai[Ri++]=Qa,Qa=t;var r=$i;t=ta;var u=32-qt(r)-1;r&=~(1<<u),a+=1;var c=32-qt(n)+u;if(30<c){var g=u-u%5;c=(r&(1<<g)-1).toString(32),r>>=g,u-=g,$i=1<<32-qt(n)+u|a<<u|r,ta=c+t}else $i=1<<c|a<<u|r,ta=t}function ou(t){t.return!==null&&(ba(t,1),b0(t,1,0))}function Pf(t){for(;t===ru;)ru=yr[--Er],yr[Er]=null,Go=yr[--Er],yr[Er]=null;for(;t===Qa;)Qa=Ai[--Ri],Ai[Ri]=null,ta=Ai[--Ri],Ai[Ri]=null,$i=Ai[--Ri],Ai[Ri]=null}function A0(t,n){Ai[Ri++]=$i,Ai[Ri++]=ta,Ai[Ri++]=Qa,$i=n.id,ta=n.overflow,Qa=t}var wn=null,en=null,Me=!1,Ja=null,Ci=!1,If=Error(s(519));function ja(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vo(bi(n,t)),If}function R0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[En]=t,n[Un]=r,a){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(a=0;a<cl.length;a++)Ae(cl[a],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),Bm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),Gm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Z_(n.textContent,a)?(r.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),r.onScroll!=null&&Ae("scroll",n),r.onScrollEnd!=null&&Ae("scrollend",n),r.onClick!=null&&(n.onclick=ji),n=!0):n=!1,n||ja(t,!0)}function lu(t){for(wn=t.return;wn;)switch(wn.tag){case 5:case 31:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:wn=wn.return}}function Tr(t){if(t!==wn)return!1;if(!Me)return lu(t),Me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||hd(t.type,t.memoizedProps)),a=!a),a&&en&&ja(t),lu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));en=dv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));en=dv(t)}else n===27?(n=en,ps(t.type)?(t=Md,Md=null,en=t):en=n):en=wn?Di(t.stateNode.nextSibling):null;return!0}function Fs(){en=wn=null,Me=!1}function Ff(){var t=Ja;return t!==null&&(ni===null?ni=t:ni.push.apply(ni,t),Ja=null),t}function Vo(t){Ja===null?Ja=[t]:Ja.push(t)}var zf=Re(null),zs=null,Aa=null;function $a(t,n,a){jt(zf,n._currentValue),n._currentValue=a}function Ra(t){t._currentValue=zf.current,ye(zf)}function uu(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Bf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var g=u.child;c=c.firstContext;t:for(;c!==null;){var A=c;c=u;for(var I=0;I<n.length;I++)if(A.context===n[I]){c.lanes|=a,A=c.alternate,A!==null&&(A.lanes|=a),uu(c.return,a,t),r||(g=null);break t}c=A.next}}else if(u.tag===18){if(g=u.return,g===null)throw Error(s(341));g.lanes|=a,c=g.alternate,c!==null&&(c.lanes|=a),uu(g,a,t),g=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,g=u.alternate,g!==null&&(g.lanes|=a),uu(u.return,a,t),g=u.child,g=g!==null?g.sibling:null):g=u.child;if(g!==null)g.return=u;else for(g=u;g!==null;){if(g===t){g=null;break}if(u=g.sibling,u!==null){u.return=g.return,g=u;break}g=g.return}u=g}}function Bs(t,n,a,r){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var g=u.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var A=u.type;ci(u.pendingProps.value,g.value)||(t!==null?t.push(A):t=[A])}}else if(u===dn.current){if(g=u.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Kr):t=[Kr])}u=u.return}return t!==null&&Bf(n,t,a,r),n.flags|=262144,t!==null}function cu(t){for(t=t.firstContext;t!==null;){if(!ci(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Hs(t){zs=t,Aa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function On(t){return C0(zs,t)}function fu(t,n){return zs===null&&Hs(t),C0(t,n)}function C0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Aa===null){if(t===null)throw Error(s(308));Aa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Aa=Aa.next=n;return a}var ry=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},oy=o.unstable_scheduleCallback,ly=o.unstable_NormalPriority,vn={$$typeof:j,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Hf(){return{controller:new ry,data:new Map,refCount:0}}function ko(t){t.refCount--,t.refCount===0&&oy(ly,function(){t.controller.abort()})}function w0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Xo=null;function uy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var qo=null,Gf=0,Gs=0,br=null;function cy(t,n){if(qo===null){var a=qo=[];Gf=0,Gs=id(),br={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Gf++,n.then(D0,D0),n}function D0(){if(--Gf===0&&(Xo=null,qo!==null)){br!==null&&(br.status="fulfilled");var t=qo;qo=null,Gs=0,br=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function fy(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var N0=mt.S;mt.S=function(t,n){if(E_=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&cy(t,n),Xo!==null)for(var a=kr;a!==null;)w0(a,Xo),a=a.next;if(a=t.types,a!==null){for(var r=kr;r!==null;)w0(r,a),r=r.next;if(Gs!==0){r=Xo,r===null&&(r=Xo=[]);for(var u=0;u<a.length;u++){var c=a[u];r.indexOf(c)===-1&&r.push(c)}}}N0!==null&&N0(t,n)};var Vs=Re(null);function Vf(){var t=Vs.current;return t!==null?t:tn.pooledCache}function hu(t,n){n===null?jt(Vs,Vs.current):jt(Vs,n.pool)}function L0(){var t=Vf();return t===null?null:{parent:vn._currentValue,pool:t}}var Ar=Error(s(460)),kf=Error(s(474)),du=Error(s(542)),pu={then:function(){}};function U0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function O0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ji,ji),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,I0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(ji,ji);else{if(t=tn,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,I0(t),t}throw Xs=n,Ar}}function ks(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Xs=a,Ar):a}}var Xs=null;function P0(){if(Xs===null)throw Error(s(459));var t=Xs;return Xs=null,t}function I0(t){if(t===Ar||t===du)throw Error(s(483))}var Rr=null,Wo=0;function mu(t){var n=Wo;return Wo+=1,Rr===null&&(Rr=[]),O0(Rr,t,n)}function ts(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function gu(t,n){throw n.$$typeof===C?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function F0(t){function n(J,X){if(t){var it=J.deletions;it===null?(J.deletions=[X],J.flags|=16):it.push(X)}}function a(J,X){if(!t)return null;for(;X!==null;)n(J,X),X=X.sibling;return null}function r(J){for(var X=new Map;J!==null;)J.key===null?X.set(J.index,J):X.set(J.key,J),J=J.sibling;return X}function u(J,X){return J=Ta(J,X),J.index=0,J.sibling=null,J}function c(J,X,it){return J.index=it,t?(it=J.alternate,it!==null?(it=it.index,it<X?(J.flags|=2,X):it):(J.flags|=134217730,X)):(J.flags|=1048576,X)}function g(J){return t&&J.alternate===null&&(J.flags|=134217730),J}function A(J,X,it,vt){return X===null||X.tag!==6?(X=Uf(it,J.mode,vt),X.return=J,X):(X=u(X,it),X.return=J,X)}function I(J,X,it,vt){var Wt=it.type;return Wt===z?(J=lt(J,X,it.props.children,vt,it.key),ts(J,it),J):X!==null&&(X.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===ct&&ks(Wt)===X.type)?(X=u(X,it.props),ts(X,it),X.return=J,X):(X=su(it.type,it.key,it.props,null,J.mode,vt),ts(X,it),X.return=J,X)}function $(J,X,it,vt){return X===null||X.tag!==4||X.stateNode.containerInfo!==it.containerInfo||X.stateNode.implementation!==it.implementation?(X=Of(it,J.mode,vt),X.return=J,X):(X=u(X,it.children||[]),X.return=J,X)}function lt(J,X,it,vt,Wt){return X===null||X.tag!==7?(X=Is(it,J.mode,vt,Wt),X.return=J,X):(X=u(X,it),X.return=J,X)}function St(J,X,it){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Uf(""+X,J.mode,it),X.return=J,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case Y:return it=su(X.type,X.key,X.props,null,J.mode,it),ts(it,X),it.return=J,it;case B:return X=Of(X,J.mode,it),X.return=J,X;case ct:return X=ks(X),St(J,X,it)}if(Jt(X)||yt(X))return X=Is(X,J.mode,it,null),X.return=J,X;if(typeof X.then=="function")return St(J,mu(X),it);if(X.$$typeof===j)return St(J,fu(J,X),it);gu(J,X)}return null}function K(J,X,it,vt){var Wt=X!==null?X.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return Wt!==null?null:A(J,X,""+it,vt);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case Y:return it.key===Wt?I(J,X,it,vt):null;case B:return it.key===Wt?$(J,X,it,vt):null;case ct:return it=ks(it),K(J,X,it,vt)}if(Jt(it)||yt(it))return Wt!==null?null:lt(J,X,it,vt,null);if(typeof it.then=="function")return K(J,X,mu(it),vt);if(it.$$typeof===j)return K(J,X,fu(J,it),vt);gu(J,it)}return null}function rt(J,X,it,vt,Wt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return J=J.get(it)||null,A(X,J,""+vt,Wt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case Y:return J=J.get(vt.key===null?it:vt.key)||null,I(X,J,vt,Wt);case B:return J=J.get(vt.key===null?it:vt.key)||null,$(X,J,vt,Wt);case ct:return vt=ks(vt),rt(J,X,it,vt,Wt)}if(Jt(vt)||yt(vt))return J=J.get(it)||null,lt(X,J,vt,Wt,null);if(typeof vt.then=="function")return rt(J,X,it,mu(vt),Wt);if(vt.$$typeof===j)return rt(J,X,it,fu(X,vt),Wt);gu(X,vt)}return null}function Bt(J,X,it,vt){for(var Wt=null,De=null,te=X,ae=X=0,Mn=null;te!==null&&ae<it.length;ae++){te.index>ae?(Mn=te,te=null):Mn=te.sibling;var Oe=K(J,te,it[ae],vt);if(Oe===null){te===null&&(te=Mn);break}t&&te&&Oe.alternate===null&&n(J,te),X=c(Oe,X,ae),De===null?Wt=Oe:De.sibling=Oe,De=Oe,te=Mn}if(ae===it.length)return a(J,te),Me&&ba(J,ae),Wt;if(te===null){for(;ae<it.length;ae++)te=St(J,it[ae],vt),te!==null&&(X=c(te,X,ae),De===null?Wt=te:De.sibling=te,De=te);return Me&&ba(J,ae),Wt}for(te=r(te);ae<it.length;ae++)Mn=rt(te,J,ae,it[ae],vt),Mn!==null&&(t&&(Oe=Mn.alternate,Oe!==null&&te.delete(Oe.key===null?ae:Oe.key)),X=c(Mn,X,ae),De===null?Wt=Mn:De.sibling=Mn,De=Mn);return t&&te.forEach(function(Ss){return n(J,Ss)}),Me&&ba(J,ae),Wt}function Kt(J,X,it,vt){if(it==null)throw Error(s(151));for(var Wt=null,De=null,te=X,ae=X=0,Mn=null,Oe=it.next();te!==null&&!Oe.done;ae++,Oe=it.next()){te.index>ae?(Mn=te,te=null):Mn=te.sibling;var Ss=K(J,te,Oe.value,vt);if(Ss===null){te===null&&(te=Mn);break}t&&te&&Ss.alternate===null&&n(J,te),X=c(Ss,X,ae),De===null?Wt=Ss:De.sibling=Ss,De=Ss,te=Mn}if(Oe.done)return a(J,te),Me&&ba(J,ae),Wt;if(te===null){for(;!Oe.done;ae++,Oe=it.next())Oe=St(J,Oe.value,vt),Oe!==null&&(X=c(Oe,X,ae),De===null?Wt=Oe:De.sibling=Oe,De=Oe);return Me&&ba(J,ae),Wt}for(te=r(te);!Oe.done;ae++,Oe=it.next())Oe=rt(te,J,ae,Oe.value,vt),Oe!==null&&(t&&(Mn=Oe.alternate,Mn!==null&&te.delete(Mn.key===null?ae:Mn.key)),X=c(Oe,X,ae),De===null?Wt=Oe:De.sibling=Oe,De=Oe);return t&&te.forEach(function(qE){return n(J,qE)}),Me&&ba(J,ae),Wt}function _e(J,X,it,vt){if(typeof it=="object"&&it!==null&&it.type===z&&it.key===null&&it.props.ref===void 0&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case Y:t:{for(var Wt=it.key;X!==null;){if(X.key===Wt){if(Wt=it.type,Wt===z){if(X.tag===7){a(J,X.sibling),vt=u(X,it.props.children),ts(vt,it),vt.return=J,J=vt;break t}}else if(X.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===ct&&ks(Wt)===X.type){a(J,X.sibling),vt=u(X,it.props),ts(vt,it),vt.return=J,J=vt;break t}a(J,X);break}else n(J,X);X=X.sibling}it.type===z?(vt=Is(it.props.children,J.mode,vt,it.key),ts(vt,it),vt.return=J,J=vt):(vt=su(it.type,it.key,it.props,null,J.mode,vt),ts(vt,it),vt.return=J,J=vt)}return g(J);case B:t:{for(Wt=it.key;X!==null;){if(X.key===Wt)if(X.tag===4&&X.stateNode.containerInfo===it.containerInfo&&X.stateNode.implementation===it.implementation){a(J,X.sibling),vt=u(X,it.children||[]),vt.return=J,J=vt;break t}else{a(J,X);break}else n(J,X);X=X.sibling}vt=Of(it,J.mode,vt),vt.return=J,J=vt}return g(J);case ct:return it=ks(it),_e(J,X,it,vt)}if(Jt(it))return Bt(J,X,it,vt);if(yt(it)){if(Wt=yt(it),typeof Wt!="function")throw Error(s(150));return it=Wt.call(it),Kt(J,X,it,vt)}if(typeof it.then=="function")return _e(J,X,mu(it),vt);if(it.$$typeof===j)return _e(J,X,fu(J,it),vt);gu(J,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,X!==null&&X.tag===6?(a(J,X.sibling),vt=u(X,it),vt.return=J,J=vt):(a(J,X),vt=Uf(it,J.mode,vt),vt.return=J,J=vt),g(J)):a(J,X)}return function(J,X,it,vt){try{Wo=0;var Wt=_e(J,X,it,vt);return Rr=null,Wt}catch(te){if(te===Ar||te===du)throw te;var De=$n(29,te,null,J.mode);return De.lanes=vt,De.return=J,De}}}var qs=F0(!0),z0=F0(!1),es=!1;function Xf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ns(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function is(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ve&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=au(t),M0(t,null,a),n}return iu(t,r,n,a),au(t)}function Yo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,wo(t,a)}}function Wf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=g:c=c.next=g,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Yf=!1;function Zo(){if(Yf){var t=br;if(t!==null)throw t}}function Ko(t,n,a,r){Yf=!1;var u=t.updateQueue;es=!1;var c=u.firstBaseUpdate,g=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var I=A,$=I.next;I.next=null,g===null?c=$:g.next=$,g=I;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,A=lt.lastBaseUpdate,A!==g&&(A===null?lt.firstBaseUpdate=$:A.next=$,lt.lastBaseUpdate=I))}if(c!==null){var St=u.baseState;g=0,lt=$=I=null,A=c;do{var K=A.lane&-536870913,rt=K!==A.lane;if(rt?(we&K)===K:(r&K)===K){K!==0&&K===Gs&&(Yf=!0),lt!==null&&(lt=lt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Bt=t,Kt=A;K=n;var _e=a;switch(Kt.tag){case 1:if(Bt=Kt.payload,typeof Bt=="function"){St=Bt.call(_e,St,K);break t}St=Bt;break t;case 3:Bt.flags=Bt.flags&-65537|128;case 0:if(Bt=Kt.payload,K=typeof Bt=="function"?Bt.call(_e,St,K):Bt,K==null)break t;St=x({},St,K);break t;case 2:es=!0}}K=A.callback,K!==null&&(t.flags|=64,rt&&(t.flags|=8192),rt=u.callbacks,rt===null?u.callbacks=[K]:rt.push(K))}else rt={lane:K,tag:A.tag,payload:A.payload,callback:A.callback,next:null},lt===null?($=lt=rt,I=St):lt=lt.next=rt,g|=K;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;rt=A,A=rt.next,rt.next=null,u.lastBaseUpdate=rt,u.shared.pending=null}}while(!0);lt===null&&(I=St),u.baseState=I,u.firstBaseUpdate=$,u.lastBaseUpdate=lt,c===null&&(u.shared.lanes=0),cs|=g,t.lanes=g,t.memoizedState=St}}function B0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function H0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)B0(a[t],n)}var as=Re(null),_u=Re(0);function G0(t,n){t=La,jt(_u,t),jt(as,n),La=t|n.baseLanes}function Zf(){jt(_u,La),jt(as,as.current)}function Kf(){La=_u.current,ye(as),ye(_u)}var Pn=Re(null),Vn=null;function ss(t){var n=t.alternate;jt(In,In.current&1),jt(Pn,t),Vn===null&&(n===null||as.current!==null||n.memoizedState!==null)&&(Vn=t)}function Qf(t){jt(In,In.current),jt(Pn,t),Vn===null&&(Vn=t)}function V0(t){t.tag===22?(jt(In,In.current),jt(Pn,t),Vn===null&&(Vn=t)):rs()}function rs(){jt(In,In.current),jt(Pn,Pn.current)}function fi(t){ye(Pn),Vn===t&&(Vn=null),ye(In)}var In=Re(0);function Qo(t,n){jt(Pn,Pn.current),jt(In,n)}function Jf(t){ye(In),ye(Pn),Vn===t&&(Vn=null)}function vu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Sd(a)||xd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ca=0,ge=null,$e=null,Sn=null,Su=!1,Cr=!1,Ws=!1,xu=0,Jo=0,wr=null,hy=0;function mn(){throw Error(s(321))}function jf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ci(t[a],n[a]))return!1;return!0}function $f(t,n,a,r,u,c){return Ca=c,ge=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,mt.H=t===null||t.memoizedState===null?bg:Ag,Ws=!1,c=a(r,u),Ws=!1,Cr&&(c=X0(n,a,r,u)),k0(t),c}function k0(t){mt.H=Ru;var n=$e!==null&&$e.next!==null;if(Ca=0,Sn=$e=ge=null,Su=!1,Jo=0,wr=null,n)throw Error(s(300));t===null||xn||(t=t.dependencies,t!==null&&cu(t)&&(xn=!0))}function X0(t,n,a,r){ge=t;var u=0;do{if(Cr&&(wr=null),Jo=0,Cr=!1,25<=u)throw Error(s(301));if(u+=1,Sn=$e=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}mt.H=xy,c=n(a,r)}while(Cr);return c}function dy(){var t=mt.H,n=t.useState()[0];return n=typeof n.then=="function"?jo(n):n,t=t.useState()[0],($e!==null?$e.memoizedState:null)!==t&&(ge.flags|=1024),n}function th(){var t=xu!==0;return xu=0,t}function eh(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function nh(t){if(Su){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Su=!1}Ca=0,Sn=$e=ge=null,Cr=!1,Jo=xu=0,wr=null}function Wn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?ge.memoizedState=Sn=t:Sn=Sn.next=t,Sn}function _n(){if($e===null){var t=ge.alternate;t=t!==null?t.memoizedState:null}else t=$e.next;var n=Sn===null?ge.memoizedState:Sn.next;if(n!==null)Sn=n,$e=t;else{if(t===null)throw ge.alternate===null?Error(s(467)):Error(s(310));$e=t,t={memoizedState:$e.memoizedState,baseState:$e.baseState,baseQueue:$e.baseQueue,queue:$e.queue,next:null},Sn===null?ge.memoizedState=Sn=t:Sn=Sn.next=t}return Sn}function Mu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(t){var n=Jo;return Jo+=1,wr===null&&(wr=[]),t=O0(wr,t,n),n=ge,(Sn===null?n.memoizedState:Sn.next)===null&&(n=n.alternate,mt.H=n===null||n.memoizedState===null?bg:Ag),t}function yu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return jo(t);if(t.$$typeof===Q)return;if(t.$$typeof===j)return On(t)}throw Error(s(438,String(t)))}function ih(t){var n=null,a=ge.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ge.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Mu(),ge.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Ht;return n.index++,a}function wa(t,n){return typeof n=="function"?n(t):n}function Eu(t){var n=_n();return ah(n,$e,t)}function ah(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,c=r.pending;if(c!==null){if(u!==null){var g=u.next;u.next=c.next,c.next=g}n.baseQueue=u=c,r.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var A=g=null,I=null,$=n,lt=!1;do{var St=$.lane&-536870913;if(St!==$.lane?(we&St)===St:(Ca&St)===St){var K=$.revertLane;if(K===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),St===Gs&&(lt=!0);else if((Ca&K)===K){$=$.next,K===Gs&&(lt=!0);continue}else St={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(A=I=St,g=c):I=I.next=St,ge.lanes|=K,cs|=K;St=$.action,Ws&&a(c,St),c=$.hasEagerState?$.eagerState:a(c,St)}else K={lane:St,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(A=I=K,g=c):I=I.next=K,ge.lanes|=St,cs|=St;$=$.next}while($!==null&&$!==n);if(I===null?g=c:I.next=A,!ci(c,t.memoizedState)&&(xn=!0,lt&&(a=br,a!==null)))throw a;t.memoizedState=c,t.baseState=g,t.baseQueue=I,r.lastRenderedState=c}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function sh(t){var n=_n(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var g=u=u.next;do c=t(c,g.action),g=g.next;while(g!==u);ci(c,n.memoizedState)||(xn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function q0(t,n,a){var r=ge,u=_n(),c=Me;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var g=!ci(($e||u).memoizedState,a);if(g&&(u.memoizedState=a,xn=!0),u=u.queue,lh(Z0.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||g||Sn!==null&&(Sn.memoizedState.tag&1)!==0,Dr(t?9:8,{destroy:void 0},Y0.bind(null,r,u,a,n),null),t){if(r.flags|=2048,tn===null)throw Error(s(349));c||(Ca&127)!==0||W0(r,n,a)}return a}function W0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ge.updateQueue,n===null?(n=Mu(),ge.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Y0(t,n,a,r){n.value=a,n.getSnapshot=r,K0(n)&&Q0(t)}function Z0(t,n,a){return a(function(){K0(n)&&Q0(t)})}function K0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ci(t,a)}catch{return!0}}function Q0(t){var n=Ps(t,2);n!==null&&ii(n,t,2)}function rh(t){var n=Wn();if(typeof t=="function"){var a=t;if(t=a(),Ws){Tt(!0);try{a()}finally{Tt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:t},n}function J0(t,n,a,r){return t.baseState=a,ah(t,$e,typeof r=="function"?r:wa)}function py(t,n,a,r,u){if(Au(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};mt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,j0(n,c)):(c.next=a.next,n.pending=a.next=c)}}function j0(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var c=mt.T,g={};g.types=c!==null?c.types:null,mt.T=g;try{var A=a(u,r),I=mt.S;I!==null&&I(g,A),$0(t,n,A)}catch($){oh(t,n,$)}finally{c!==null&&g.types!==null&&(c.types=g.types),mt.T=c}}else try{c=a(u,r),$0(t,n,c)}catch($){oh(t,n,$)}}function $0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){tg(t,n,r)},function(r){return oh(t,n,r)}):tg(t,n,a)}function tg(t,n,a){n.status="fulfilled",n.value=a,eg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,j0(t,a)))}function oh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,eg(n),n=n.next;while(n!==r)}t.action=null}function eg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function ng(t,n){return n}function ig(t,n){if(Me){var a=tn.formState;if(a!==null){t:{var r=ge;if(Me){if(en){e:{for(var u=en,c=Ci;u.nodeType!==8;){if(!c){u=null;break e}if(u=Di(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){en=Di(u.nextSibling),r=u.data==="F!";break t}}ja(r)}r=!1}r&&(n=a[0])}}return a=Wn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ng,lastRenderedState:n},a.queue=r,a=yg.bind(null,ge,r),r.dispatch=a,r=rh(!1),c=dh.bind(null,ge,!1,r.queue),r=Wn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=py.bind(null,ge,u,c,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function ag(t){var n=_n();return sg(n,$e,t)}function sg(t,n,a){if(n=ah(t,n,ng)[0],t=Eu(wa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=jo(n)}catch(g){throw g===Ar?du:g}else r=n;n=_n();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(ge.flags|=2048,Dr(9,{destroy:void 0},my.bind(null,u,a),null)),[r,c,t]}function my(t,n){t.action=n}function rg(t){var n=_n(),a=$e;if(a!==null)return sg(n,a,t);_n(),n=n.memoizedState,a=_n();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Dr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ge.updateQueue,n===null&&(n=Mu(),ge.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function og(){return _n().memoizedState}function Tu(t,n,a,r){var u=Wn();ge.flags|=t,u.memoizedState=Dr(1|n,{destroy:void 0},a,r===void 0?null:r)}function bu(t,n,a,r){var u=_n();r=r===void 0?null:r;var c=u.memoizedState.inst;$e!==null&&r!==null&&jf(r,$e.memoizedState.deps)?u.memoizedState=Dr(n,c,a,r):(ge.flags|=t,u.memoizedState=Dr(1|n,c,a,r))}function lg(t,n){Tu(8390656,8,t,n)}function lh(t,n){bu(2048,8,t,n)}function gy(t){ge.flags|=4;var n=ge.updateQueue;if(n===null)n=Mu(),ge.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function ug(t){var n=_n().memoizedState;return gy({ref:n,nextImpl:t}),function(){if((Ve&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function cg(t,n){return bu(4,2,t,n)}function fg(t,n){return bu(4,4,t,n)}function hg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function dg(t,n,a){a=a!=null?a.concat([t]):null,bu(4,4,hg.bind(null,n,t),a)}function uh(){}function pg(t,n){var a=_n();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&jf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function mg(t,n){var a=_n();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&jf(n,r[1]))return r[0];if(r=t(),Ws){Tt(!0);try{t()}finally{Tt(!1)}}return a.memoizedState=[r,n],r}function ch(t,n,a){return a===void 0||(Ca&1073741824)!==0&&(we&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=b_(),ge.lanes|=t,cs|=t,a)}function gg(t,n,a,r){return ci(a,n)?a:as.current!==null?(t=ch(t,a,r),ci(t,n)||(xn=!0),t):(Ca&106)===0||(Ca&1073741824)!==0&&(we&261930)===0?(xn=!0,t.memoizedState=a):(t=b_(),ge.lanes|=t,cs|=t,n)}function _g(t,n,a,r,u){var c=Pt.p;Pt.p=c!==0&&8>c?c:8;var g=mt.T,A={};A.types=g!==null?g.types:null,mt.T=A,dh(t,!1,n,a);try{var I=u(),$=mt.S;if($!==null&&$(A,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var lt=fy(I,r);$o(t,n,lt,mi(t))}else $o(t,n,r,mi(t))}catch(St){$o(t,n,{then:function(){},status:"rejected",reason:St},mi())}finally{Pt.p=c,g!==null&&A.types!==null&&(g.types=A.types),mt.T=g}}function _y(){}function fh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=vg(t).queue;_g(t,u,n,fe,a===null?_y:function(){return Sg(t),a(r)})}function vg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:fe,baseState:fe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:fe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Sg(t){var n=vg(t);n.next===null&&(n=t.alternate.memoizedState),$o(t,n.next.queue,{},mi())}function hh(){return On(Kr)}function xg(){return _n().memoizedState}function Mg(){return _n().memoizedState}function vy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=mi();t=ns(a);var r=is(n,t,a);r!==null&&(ii(r,n,a),Yo(r,n,a)),n={cache:Hf()},t.payload=n;return}n=n.return}}function Sy(t,n,a){var r=mi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Au(t)?Eg(n,a):(a=Nf(t,n,a,r),a!==null&&(ii(a,t,r),Tg(a,n,r)))}function yg(t,n,a){var r=mi();$o(t,n,a,r)}function $o(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Au(t))Eg(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,A=c(g,a);if(u.hasEagerState=!0,u.eagerState=A,ci(A,g))return iu(t,n,u,0),tn===null&&nu(),!1}catch{}if(a=Nf(t,n,u,r),a!==null)return ii(a,t,r),Tg(a,n,r),!0}return!1}function dh(t,n,a,r){if(r={lane:2,revertLane:id(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Au(t)){if(n)throw Error(s(479))}else n=Nf(t,a,r,2),n!==null&&ii(n,t,2)}function Au(t){var n=t.alternate;return t===ge||n!==null&&n===ge}function Eg(t,n){Cr=Su=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Tg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,wo(t,a)}}var Ru={readContext:On,use:yu,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useLayoutEffect:mn,useInsertionEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useSyncExternalStore:mn,useId:mn,useHostTransitionStatus:mn,useFormState:mn,useActionState:mn,useOptimistic:mn,useMemoCache:mn,useCacheRefresh:mn,useEffectEvent:mn},bg={readContext:On,use:yu,useCallback:function(t,n){return Wn().memoizedState=[t,n===void 0?null:n],t},useContext:On,useEffect:lg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Tu(4194308,4,hg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Tu(4194308,4,t,n)},useInsertionEffect:function(t,n){Tu(4,2,t,n)},useMemo:function(t,n){var a=Wn();n=n===void 0?null:n;var r=t();if(Ws){Tt(!0);try{t()}finally{Tt(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Wn();if(a!==void 0){var u=a(n);if(Ws){Tt(!0);try{a(n)}finally{Tt(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=Sy.bind(null,ge,t),[r.memoizedState,t]},useRef:function(t){var n=Wn();return t={current:t},n.memoizedState=t},useState:function(t){t=rh(t);var n=t.queue,a=yg.bind(null,ge,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:uh,useDeferredValue:function(t,n){var a=Wn();return ch(a,t,n)},useTransition:function(){var t=rh(!1);return t=_g.bind(null,ge,t.queue,!0,!1),Wn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ge,u=Wn();if(Me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),tn===null)throw Error(s(349));(we&127)!==0||W0(r,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,lg(Z0.bind(null,r,c,t),[t]),r.flags|=2048,Dr(9,{destroy:void 0},Y0.bind(null,r,c,a,n),null),a},useId:function(){var t=Wn(),n=tn.identifierPrefix;if(Me){var a=ta,r=$i;a=(r&~(1<<32-qt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=xu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=hy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:hh,useFormState:ig,useActionState:ig,useOptimistic:function(t){var n=Wn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=dh.bind(null,ge,!0,a),a.dispatch=n,[t,n]},useMemoCache:ih,useCacheRefresh:function(){return Wn().memoizedState=vy.bind(null,ge)},useEffectEvent:function(t){var n=Wn(),a={impl:t};return n.memoizedState=a,function(){if((Ve&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Ag={readContext:On,use:yu,useCallback:pg,useContext:On,useEffect:lh,useImperativeHandle:dg,useInsertionEffect:cg,useLayoutEffect:fg,useMemo:mg,useReducer:Eu,useRef:og,useState:function(){return Eu(wa)},useDebugValue:uh,useDeferredValue:function(t,n){var a=_n();return gg(a,$e.memoizedState,t,n)},useTransition:function(){var t=Eu(wa)[0],n=_n().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:q0,useId:xg,useHostTransitionStatus:hh,useFormState:ag,useActionState:ag,useOptimistic:function(t,n){var a=_n();return J0(a,$e,t,n)},useMemoCache:ih,useCacheRefresh:Mg,useEffectEvent:ug},xy={readContext:On,use:yu,useCallback:pg,useContext:On,useEffect:lh,useImperativeHandle:dg,useInsertionEffect:cg,useLayoutEffect:fg,useMemo:mg,useReducer:sh,useRef:og,useState:function(){return sh(wa)},useDebugValue:uh,useDeferredValue:function(t,n){var a=_n();return $e===null?ch(a,t,n):gg(a,$e.memoizedState,t,n)},useTransition:function(){var t=sh(wa)[0],n=_n().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:q0,useId:xg,useHostTransitionStatus:hh,useFormState:rg,useActionState:rg,useOptimistic:function(t,n){var a=_n();return $e!==null?J0(a,$e,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:ih,useCacheRefresh:Mg,useEffectEvent:ug};function ph(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:x({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var mh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=mi(),u=ns(r);u.payload=n,a!=null&&(u.callback=a),n=is(t,u,r),n!==null&&(ii(n,t,r),Yo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=mi(),u=ns(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=is(t,u,r),n!==null&&(ii(n,t,r),Yo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=mi(),r=ns(a);r.tag=2,n!=null&&(r.callback=n),n=is(t,r,a),n!==null&&(ii(n,t,a),Yo(n,t,a))}};function Rg(t,n,a,r,u,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,g):n.prototype&&n.prototype.isPureReactComponent?!Bo(a,r)||!Bo(u,c):!0}function Cg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&mh.enqueueReplaceState(n,n.state,null)}function Ys(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=x({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function wg(t){eu(t)}function Dg(t){console.error(t)}function Ng(t){eu(t)}function Cu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Lg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function gh(t,n,a){return a=ns(a),a.tag=3,a.payload={element:null},a.callback=function(){Cu(t,n)},a}function Ug(t){return t=ns(t),t.tag=3,t}function Og(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=r.value;t.payload=function(){return u(c)},t.callback=function(){Lg(n,a,r)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Lg(n,a,r),typeof u!="function"&&(fs===null?fs=new Set([this]):fs.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function My(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Bs(n,a,u,!0),a=Pn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Vn===null?Ku():a.alternate===null&&gn===0&&(gn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===pu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),td(t,r,u)),!1;case 22:return a.flags|=65536,r===pu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),td(t,r,u)),!1}throw Error(s(435,a.tag))}return td(t,r,u),Ku(),!1}if(Me)return n=Pn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==If&&(t=Error(s(422),{cause:r}),Vo(bi(t,a)))):(r!==If&&(n=Error(s(423),{cause:r}),Vo(bi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=bi(r,a),u=gh(t.stateNode,r,u),Wf(t,u),gn!==4&&(gn=2)),!1;var c=Error(s(520),{cause:r});if(c=bi(c,a),ol===null?ol=[c]:ol.push(c),gn!==4&&(gn=2),n===null)return!0;r=bi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=gh(a.stateNode,r,t),Wf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(fs===null||!fs.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Ug(u),Og(u,t,a,r),Wf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var _h=Error(s(461)),xn=!1;function Tn(t,n,a,r){n.child=t===null?z0(n,null,a,r):qs(n,t.child,a,r)}function Pg(t,n,a,r,u){a=a.render;var c=n.ref;if("ref"in r){var g={};for(var A in r)A!=="ref"&&(g[A]=r[A])}else g=r;return Hs(n),r=$f(t,n,a,g,c,u),A=th(),t!==null&&!xn?(eh(t,n,u),Da(t,n,u)):(Me&&A&&ou(n),n.flags|=1,Tn(t,n,r,u),n.child)}function Ig(t,n,a,r,u){if(t===null){var c=a.type;return typeof c=="function"&&!Lf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,Fg(t,n,c,r,u)):(t=su(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!bh(t,u)){var g=c.memoizedProps;if(a=a.compare,a=a!==null?a:Bo,a(g,r)&&t.ref===n.ref)return Da(t,n,u)}return n.flags|=1,t=Ta(c,r),t.ref=n.ref,t.return=n,n.child=t}function Fg(t,n,a,r,u){if(t!==null){var c=t.memoizedProps;if(Bo(c,r)&&t.ref===n.ref)if(xn=!1,n.pendingProps=r=c,bh(t,u))(t.flags&131072)!==0&&(xn=!0);else return n.lanes=t.lanes,Da(t,n,u)}return vh(t,n,a,r,u)}function zg(t,n,a,r){var u=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~c}else r=0,n.child=null;return Bg(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&hu(n,c!==null?c.cachePool:null),c!==null?G0(n,c):Zf(),V0(n);else return r=n.lanes=536870912,Bg(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(hu(n,c.cachePool),G0(n,c),rs(),n.memoizedState=null):(t!==null&&hu(n,null),Zf(),rs());return Tn(t,n,u,a),n.child}function tl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Bg(t,n,a,r,u){var c=Vf();return c=c===null?null:{parent:vn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&hu(n,null),Zf(),V0(n),t!==null&&Bs(t,n,r,!0),n.childLanes=u,null}function wu(t,n){return n=Du({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Hg(t,n,a){return qs(n,t.child,null,a),t=wu(n,n.pendingProps),t.flags|=2,fi(n),n.memoizedState=null,t}function yy(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Me){if(r.mode==="hidden")return t=wu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},tl(null,t);if(Qf(n),(t=en)?(t=hv(t,Ci),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Qa!==null?{id:$i,overflow:ta}:null,retryLane:536870912,hydrationErrors:null},a=E0(t),a.return=n,n.child=a,wn=n,en=null)):t=null,t===null)throw ja(n);return n.lanes=536870912,null}return wu(n,r)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(Qf(n),u)if(n.flags&256)n.flags&=-257,n=Hg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(xn||Bs(t,n,a,!1),u=(a&t.childLanes)!==0,xn||u){if(as.current===null){if(r=tn,r!==null&&(g=Ya(r,a),g!==0&&g!==c.retryLane))throw c.retryLane=g,Ps(t,g),ii(r,t,g),_h;Ku()}n=Hg(t,n,a)}else t=c.treeContext,en=Di(g.nextSibling),wn=n,Me=!0,Ja=null,Ci=!1,t!==null&&A0(n,t),n=wu(n,r),n.flags|=134221824;return n}return t=Ta(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Nr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function vh(t,n,a,r,u){return Hs(n),a=$f(t,n,a,r,void 0,u),r=th(),t!==null&&!xn?(eh(t,n,u),Da(t,n,u)):(Me&&r&&ou(n),n.flags|=1,Tn(t,n,a,u),n.child)}function Gg(t,n,a,r,u,c){return Hs(n),n.updateQueue=null,a=X0(n,r,a,u),k0(t),r=th(),t!==null&&!xn?(eh(t,n,c),Da(t,n,c)):(Me&&r&&ou(n),n.flags|=1,Tn(t,n,a,c),n.child)}function Vg(t,n,a,r,u){if(Hs(n),n.stateNode===null){var c=Mr,g=a.contextType;typeof g=="object"&&g!==null&&(c=On(g)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=mh,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Xf(n),g=a.contextType,c.context=typeof g=="object"&&g!==null?On(g):Mr,c.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(ph(n,a,g,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&mh.enqueueReplaceState(c,c.state,null),Ko(n,r,c,u),Zo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var A=n.memoizedProps,I=Ys(a,A);c.props=I;var $=c.context,lt=a.contextType;g=Mr,typeof lt=="object"&&lt!==null&&(g=On(lt));var St=a.getDerivedStateFromProps;lt=typeof St=="function"||typeof c.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,lt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(A||$!==g)&&Cg(n,c,r,g),es=!1;var K=n.memoizedState;c.state=K,Ko(n,r,c,u),Zo(),$=n.memoizedState,A||K!==$||es?(typeof St=="function"&&(ph(n,a,St,r),$=n.memoizedState),(I=es||Rg(n,a,I,r,K,$,g))?(lt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=$),c.props=r,c.state=$,c.context=g,r=I):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,qf(t,n),g=n.memoizedProps,lt=Ys(a,g),c.props=lt,St=n.pendingProps,K=c.context,$=a.contextType,I=Mr,typeof $=="object"&&$!==null&&(I=On($)),A=a.getDerivedStateFromProps,($=typeof A=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==St||K!==I)&&Cg(n,c,r,I),es=!1,K=n.memoizedState,c.state=K,Ko(n,r,c,u),Zo();var rt=n.memoizedState;g!==St||K!==rt||es||t!==null&&t.dependencies!==null&&cu(t.dependencies)?(typeof A=="function"&&(ph(n,a,A,r),rt=n.memoizedState),(lt=es||Rg(n,a,lt,r,K,rt,I)||t!==null&&t.dependencies!==null&&cu(t.dependencies))?($||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,rt,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,rt,I)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=rt),c.props=r,c.state=rt,c.context=I,r=lt):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,Nr(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=qs(n,t.child,null,u),n.child=qs(n,null,a,u)):Tn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=Da(t,n,u),t}function kg(t,n,a,r){return Fs(),n.flags|=256,Tn(t,n,a,r),n.child}var Sh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xh(t){return{baseLanes:t,cachePool:L0()}}function Mh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=pi),t}function Xg(t,n,a){var r=n.pendingProps,u=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(In.current&2)!==0),g&&(u=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(Me){if(u?ss(n):rs(),(t=en)?(t=hv(t,Ci),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Qa!==null?{id:$i,overflow:ta}:null,retryLane:536870912,hydrationErrors:null},a=E0(t),a.return=n,n.child=a,wn=n,en=null)):t=null,t===null)throw ja(n);return xd(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,u?(rs(),u=n.mode,c=Du({mode:"hidden",children:c},u),r=Is(r,u,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=xh(a),r.childLanes=Mh(t,g,a),n.memoizedState=Sh,tl(null,r)):(ss(n),yh(n,c))}var A=t.memoizedState;if(A!==null){var I=A.dehydrated;if(I!==null)return Ey(t,n,c,g,r,I,A,a)}return u?(rs(),u=r.fallback,c=n.mode,A=t.child,I=A.sibling,r=Ta(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,I!==null?u=Ta(I,u):(u=Is(u,c,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,tl(null,r),r=n.child,u=t.child.memoizedState,u===null?u=xh(a):(c=u.cachePool,c!==null?(A=vn._currentValue,c=c.parent!==A?{parent:A,pool:A}:c):c=L0(),u={baseLanes:u.baseLanes|a,cachePool:c}),r.memoizedState=u,r.childLanes=Mh(t,g,a),n.memoizedState=Sh,tl(t.child,r)):(ss(n),a=t.child,t=a.sibling,a=Ta(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function yh(t,n){return n=Du({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Du(t,n){return t=$n(22,t,null,n),t.lanes=0,t}function Nu(t,n,a){return qs(n,t.child,null,a),t=yh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Ey(t,n,a,r,u,c,g,A){if(a)return n.flags&256?(ss(n),n.flags&=-257,Nu(t,n,A)):n.memoizedState!==null?(rs(),n.child=t.child,n.flags|=128,null):(rs(),c=u.fallback,g=n.mode,u=Du({mode:"visible",children:u.children},g),c=Is(c,g,A,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,qs(n,t.child,null,A),u=n.child,u.memoizedState=xh(A),u.childLanes=Mh(t,r,A),n.memoizedState=Sh,tl(null,u));if(ss(n),xd(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Vo({value:u,source:null,stack:null})),Nu(t,n,A)}if(xn||Bs(t,n,A,!1),r=(A&t.childLanes)!==0,xn||r){if(as.current!==null)return Nu(t,n,A);if(r=tn,r!==null&&(u=Ya(r,A),u!==0&&u!==g.retryLane))throw g.retryLane=u,Ps(t,u),ii(r,t,u),_h;return Sd(c)||Ku(),Nu(t,n,A)}return Sd(c)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,en=Di(c.nextSibling),wn=n,Me=!0,Ja=null,Ci=!1,t!==null&&A0(n,t),n=yh(n,u.children),n.flags|=134221824,n)}function qg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),uu(t.return,n,a)}function Wg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&vu(a)===null&&(n=t),t=t.sibling}return n}function Lu(t,n,a,r,u,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=a,g.tailMode=u,g.treeForkCount=c)}function Eh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Th(t,n,a){var r=n.pendingProps,u=r.revealOrder,c=r.tail;r=r.children;var g=In.current;if(n.flags&128)return Qo(n,g),null;var A=(g&2)!==0;if(A?(g=g&1|2,n.flags|=128):g&=1,Qo(n,g),u==="backwards"&&t!==null?(Eh(t),Tn(t,n,r,a),Eh(t)):Tn(t,n,r,a),r=Me?Go:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&qg(t,a,n);else if(t.tag===19)qg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=Wg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Eh(n)),Lu(n,!0,u,null,c,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&vu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Lu(n,!0,a,null,c,r);break;case"together":Lu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Wg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Lu(n,!1,u,a,c,r)}return n.child}function Yg(t,n,a){var r=n.pendingProps;return $a(n,n.type,r.value),Tn(t,n,r.children,a),n.child}function Da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),cs|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Bs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Ta(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Ta(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function bh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&cu(t)))}function Ty(t,n,a){switch(n.tag){case 3:rn(n,n.stateNode.containerInfo),$a(n,vn,t.memoizedState.cache),Fs();break;case 27:case 5:re(n);break;case 4:rn(n,n.stateNode.containerInfo);break;case 10:$a(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Qf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ss(n),n.flags|=128,null;r=Bs(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?Xg(t,n,a):(ss(n),t=Da(t,n,a),t!==null?t.sibling:null)}ss(n);break;case 19:if(n.flags&128)return Th(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Bs(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Th(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Qo(n,In.current),r)break;return null;case 22:return n.lanes=0,zg(t,n,a,n.pendingProps);case 24:$a(n,vn,t.memoizedState.cache)}return Da(t,n,a)}function Zg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)xn=!0;else{if(!bh(t,a)&&(n.flags&128)===0)return xn=!1,Ty(t,n,a);xn=(t.flags&131072)!==0}else xn=!1,Me&&(n.flags&1048576)!==0&&b0(n,Go,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=ks(n.elementType),n.type=t,typeof t=="function")Lf(t)?(r=Ys(t,r),n.tag=1,n=Vg(null,n,t,r,a)):(n.tag=0,n=vh(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===q){n.tag=11,n=Pg(null,n,t,r,a);break t}else if(u===et){n.tag=14,n=Ig(null,n,t,r,a);break t}else if(u===j){n.tag=10,n.type=t,n=Yg(null,n,a);break t}}throw n=Rt(t)||t,Error(s(306,n,""))}}return n;case 0:return vh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Ys(r,n.pendingProps),Vg(t,n,r,u,a);case 3:t:{if(rn(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;u=c.element,qf(t,n),Ko(n,r,null,a);var g=n.memoizedState;if(r=g.cache,$a(n,vn,r),r!==c.cache&&Bf(n,[vn],a,!0),Zo(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=kg(t,n,r,a);break t}else if(r!==u){u=bi(Error(s(424)),n),Vo(u),n=kg(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,en=Di(t.firstChild),wn=n,Me=!0,Ja=null,Ci=!0,a=z0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Fs(),r===u){n=Da(t,n,a);break t}Tn(t,n,r,a)}n=n.child}return n;case 26:return Nr(t,n),t===null?(a=Sv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Me||(n.stateNode=j_(n.type,n.pendingProps,qe.current,n)):n.memoizedState=Sv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return re(n),t===null&&Me&&(r=n.stateNode=mv(n.type,n.pendingProps,qe.current),wn=n,Ci=!0,u=en,ps(n.type)?(Md=u,en=Di(r.firstChild)):en=u),Tn(t,n,n.pendingProps.children,a),Nr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Me&&((u=r=en)&&(r=vE(r,n.type,n.pendingProps,Ci),r!==null?(n.stateNode=r,wn=n,en=Di(r.firstChild),Ci=!1,u=!0):u=!1),u||ja(n)),re(n),u=n.type,c=n.pendingProps,g=t!==null?t.memoizedProps:null,r=c.children,hd(u,c)?r=null:g!==null&&hd(u,g)&&(n.flags|=32),n.memoizedState!==null&&(u=$f(t,n,dy,null,null,a),Kr._currentValue=u),Nr(t,n),Tn(t,n,r,a),n.child;case 6:return t===null&&Me&&((t=a=en)&&(a=SE(a,n.pendingProps,Ci),a!==null?(n.stateNode=a,wn=n,en=null,t=!0):t=!1),t||ja(n)),null;case 13:return Xg(t,n,a);case 4:return rn(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=qs(n,null,r,a):Tn(t,n,r,a),n.child;case 11:return Pg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Nr(t,n),Tn(t,n,r,a),n.child;case 8:return Tn(t,n,n.pendingProps.children,a),n.child;case 12:return Tn(t,n,n.pendingProps.children,a),n.child;case 10:return Yg(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Hs(n),u=On(u),r=r(u),n.flags|=1,Tn(t,n,r,a),n.child;case 14:return Ig(t,n,n.type,n.pendingProps,a);case 15:return Fg(t,n,n.type,n.pendingProps,a);case 19:return Th(t,n,a);case 31:return yy(t,n,a);case 22:return zg(t,n,a,n.pendingProps);case 24:return Hs(n),r=On(vn),t===null?(u=Vf(),u===null&&(u=tn,c=Hf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:r,cache:u},Xf(n),$a(n,vn,u)):((t.lanes&a)!==0&&(qf(t,n),Ko(n,null,null,a),Zo()),u=t.memoizedState,c=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),$a(n,vn,r)):(r=c.cache,$a(n,vn,r),r!==u.cache&&Bf(n,[vn],a,!0))),Tn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Me&&ou(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Nr(t,n),Tn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Na(t){t.flags|=4}function Ah(t,n,a,r,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Ev(n,r):Ev(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(w_())t.flags|=8192;else throw Xs=pu,kf}else t.flags&=-16777217}function Kg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Tv(n))if(w_())t.flags|=8192;else throw Xs=pu,kf}function Uu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?ur():536870912,t.lanes|=n,Ir|=n)}function el(t,n){if(!Me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function nn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function by(t,n,a){var r=n.pendingProps;switch(Pf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return nn(n),null;case 1:return nn(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ra(vn),W(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Tr(n)?Na(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ff())),nn(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(Na(n),c!==null?(nn(n),Kg(n,c)):(nn(n),Ah(n,u,null,r,a))):c?c!==t.memoizedState?(Na(n),nn(n),Kg(n,c)):(nn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Na(n),nn(n),Ah(n,u,t,r,a)),null;case 27:if(Te(n),a=qe.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Na(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return nn(n),n.subtreeFlags&=-33554433,null}t=je.current,Tr(n)?R0(n):(t=mv(u,r,a),n.stateNode=t,Na(n))}return nn(n),n.subtreeFlags&=-33554433,null;case 5:if(Te(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Na(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return nn(n),n.subtreeFlags&=-33554433,null}if(c=je.current,Tr(n))R0(n);else{var g=hl(qe.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(u,{is:r.is}):g.createElement(u)}}c[En]=n,c[Un]=r;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;t:switch(zn(c,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Na(n)}}return nn(n),n.subtreeFlags&=-33554433,Ah(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Na(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=qe.current,Tr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=wn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[En]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Z_(t.nodeValue,a)),t||ja(n,!0)}else t=hl(t).createTextNode(r),t[En]=n,n.stateNode=t}return nn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Tr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[En]=n}else Fs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;nn(n),t=!1}else a=Ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(fi(n),n):(fi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return nn(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Tr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[En]=n}else Fs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;nn(n),u=!1}else u=Ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(fi(n),n):(fi(n),null)}return fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Uu(n,n.updateQueue),nn(n),null);case 4:return W(),t===null&&od(n.stateNode.containerInfo),n.flags|=67108864,nn(n),null;case 10:return Ra(n.type),nn(n),null;case 19:if(Jf(n),r=n.memoizedState,r===null)return nn(n),null;if(u=(n.flags&128)!==0,c=r.rendering,c===null)if(u)el(r,!1);else{if(gn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=vu(t),c!==null){for(n.flags|=128,el(r,!1),t=c.updateQueue,n.updateQueue=t,Uu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)y0(a,t),a=a.sibling;return Qo(n,In.current&1|2),Me&&ba(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&ht()>qu&&(n.flags|=128,u=!0,el(r,!1),n.lanes=4194304)}else{if(!u)if(t=vu(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Uu(n,t),el(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Me)return nn(n),null}else 2*ht()-r.renderingStartTime>qu&&a!==536870912&&(n.flags|=128,u=!0,el(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=ht(),t.sibling=null,c=In.current,c=u?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Me?Qo(n,c):(a=c,jt(Pn,n),jt(In,a),Vn===null&&(Vn=n)),Me&&ba(n,r.treeForkCount),t}return nn(n),null;case 22:case 23:return fi(n),Kf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(nn(n),n.subtreeFlags&6&&(n.flags|=8192)):nn(n),a=n.updateQueue,a!==null&&Uu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&ye(Vs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ra(vn),nn(n),null;case 25:return null;case 30:return n.flags|=33554432,nn(n),null}throw Error(s(156,n.tag))}function Ay(t,n){switch(Pf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ra(vn),W(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Te(n),null;case 31:if(n.memoizedState!==null){if(fi(n),n.alternate===null)throw Error(s(340));Fs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(fi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Fs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Jf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return W(),null;case 10:return Ra(n.type),null;case 22:case 23:return fi(n),Kf(),t!==null&&ye(Vs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ra(vn),null;case 25:return null;default:return null}}function Qg(t,n){switch(Pf(n),n.tag){case 3:Ra(vn),W();break;case 26:case 27:case 5:Te(n);break;case 4:W();break;case 31:n.memoizedState!==null&&fi(n);break;case 13:fi(n);break;case 19:Jf(n);break;case 10:Ra(n.type);break;case 22:case 23:fi(n),Kf(),t!==null&&ye(Vs);break;case 24:Ra(vn)}}function nl(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var c=a.create,g=a.inst;r=c(),g.destroy=r}a=a.next}while(a!==u)}}catch(A){Ke(n,n.return,A)}}function os(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var c=u.next;r=c;do{if((r.tag&t)===t){var g=r.inst,A=g.destroy;if(A!==void 0){g.destroy=void 0,u=n;var I=a,$=A;try{$()}catch(lt){Ke(u,I,lt)}}}r=r.next}while(r!==c)}}catch(lt){Ke(n,n.return,lt)}}function Jg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{H0(n,a)}catch(r){Ke(t,t.return,r)}}}function jg(t,n,a){a.props=Ys(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ke(t,n,r)}}function ea(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,c=ya(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=sv(c)),r=u.ref;break;case 7:if(t.stateNode===null){var g=new gi(t);_(t.child,!1,gE,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(A){Ke(t,n,A)}}function Fn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Ke(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ke(t,n,u)}else a.current=null}function Ou(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)fv(t.stateNode,n[a])}function $g(t){for(var n=t.return;n!==null&&(Ch(n)&&fv(t.stateNode,n.stateNode),!Rh(n));)n=n.return}function il(t){for(var n=t.return;n!==null&&(Ch(n)&&_E(t.stateNode,n.stateNode),!Rh(n));)n=n.return}function Rh(t){return t.tag===5||t.tag===3||t.tag===27}function Ch(t){return t&&t.tag===7&&t.stateNode!==null}function wh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Ke(t,t.return,u)}}function Dh(t,n,a){try{var r=t.stateNode;jy(r,t.type,a,n),r[Un]=n}catch(u){Ke(t,t.return,u)}}function t_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ps(t.type)||t.tag===4}function Nh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||t_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ps(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Lh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ji)),Ou(t,r),se=!0;else if(u!==4&&(u===27&&(Ou(t,r),r=null,ps(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Lh(t,n,a,r),t=t.sibling;t!==null;)Lh(t,n,a,r),t=t.sibling}function Pu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Ou(t,r),se=!0;else if(u!==4&&(u===27&&(Ou(t,r),r=null,ps(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Pu(t,n,a,r),t=t.sibling;t!==null;)Pu(t,n,a,r),t=t.sibling}function e_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);zn(n,r,a),n[En]=t,n[Un]=a}catch(c){Ke(t,t.return,c)}}var Iu=!1,hi=null;function n_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Iu=!0)}var na=null;function i_(){var t=na;return na=null,t}var ti=0;function Lr(t,n,a,r,u){return ti=0,a_(t.child,n,a,r,u)}function a_(t,n,a,r,u){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var A=md(g);r.push(A),A.view&&(c=!0)}else c||md(g).view&&(c=!0);Iu=!0,iv(g,ti===0?n:n+"_"+ti,a),ti++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||a_(t.child,n,a,r,u)&&(c=!0));t=t.sibling}return c}function ia(t,n){for(;t!==null;)t.tag===5?av(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ia(t.child,n)),t=t.sibling}function Fu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Fu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Ea(n.default,n.share),n!=="none"&&(Lr(t,a,n,null,!1)||ia(t.child,!1))}t=t.sibling}}function Uh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=ya(r,a),c=Ea(r.default,a.paired?r.share:r.enter);c!=="none"?Lr(t,u,c,null,!1)?(Fu(t),a.paired||n||Hr(t,r.onEnter)):ia(t.child,!1):Fu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Uh(t,n),t=t.sibling;else Fu(t)}function Oh(t){if(hi!==null&&hi.size!==0){var n=hi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var c=Ea(a.default,a.share);if(c!=="none"&&(Lr(t,r,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Hr(t,a.onShare)):ia(t.child,!1)),n.delete(r),n.size===0)break}}}Oh(t)}t=t.sibling}}}function Ph(t){if(t.tag===30){var n=t.memoizedProps,a=ya(n,t.stateNode),r=hi!==null?hi.get(a):void 0,u=Ea(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Lr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,hi.delete(a),Hr(t,n.onShare)):Hr(t,n.onExit):ia(t.child,!1)),hi!==null&&Oh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ph(t),t=t.sibling;else hi!==null&&Oh(t)}function s_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ya(n,t.stateNode);n=Ea(n.default,n.update),t.flags&=-5,n!=="none"&&Lr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&s_(t);t=t.sibling}}function Ih(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ia(t.child,!1))}Ih(t)}t=t.sibling}}function zu(t){if(t.tag===30)t.stateNode.paired=null,ia(t.child,!1),Ih(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)zu(t),t=t.sibling;else Ih(t)}function r_(t){for(t=t.child;t!==null;)t.tag===30?ia(t.child,!1):(t.subtreeFlags&33554432)!==0&&r_(t),t=t.sibling}function Fh(t,n,a,r,u,c,g){for(var A=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(c!==null&&ti<c.length){var $=c[ti],lt=md(I);($.view||lt.view)&&(A=!0);var St;if(St=(t.flags&4)===0)if(lt.clip)St=!0;else{St=$.rect;var K=lt.rect;St=St.y!==K.y||St.x!==K.x||St.height!==K.height||St.width!==K.width}St&&(t.flags|=4),lt.abs?lt=!$.abs:($=$.rect,lt=lt.rect,lt=$.height!==lt.height||$.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&iv(I,ti===0?a:a+"_"+ti,u),A&&(t.flags&4)!==0||(na===null&&(na=[]),na.push(I,ti===0?r:r+"_"+ti,n.memoizedProps)),ti++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:Fh(t,n.child,a,r,u,c,g)&&(A=!0));n=n.sibling}return A}function o_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=ya(a,r),c=Ea(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var A=t.child;ti=0,u=Fh(r,A,u,u,c,g,!1),(t.flags&4)!==0&&u&&Hr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&o_(t);t=t.sibling}}var Dn=!1,We=!1,aa=!1,zh=!1,l_=typeof WeakSet=="function"?WeakSet:Set,Nn=null,sa=!1,al=!1,Bu=!1,Bh=!1;function Ry(t,n,a){if(t=t.containerInfo,cd=Qr,t=h0(t),bf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var c=u.anchorOffset,g=u.focusNode;u=u.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var A=0,I=-1,$=-1,lt=0,St=0,K=t,rt=null;e:for(;;){for(var Bt;K!==r||c!==0&&K.nodeType!==3||(I=A+c),K!==g||u!==0&&K.nodeType!==3||($=A+u),K.nodeType===3&&(A+=K.nodeValue.length),(Bt=K.firstChild)!==null;)rt=K,K=Bt;for(;;){if(K===t)break e;if(rt===r&&++lt===c&&(I=A),rt===g&&++St===u&&($=A),(Bt=K.nextSibling)!==null)break;K=rt,rt=K.parentNode}K=Bt}r=I===-1||$===-1?null:{start:I,end:$}}else r=null}r=r||{start:0,end:0}}else r=null;for(fd={focusedElem:t,selectionRange:r},Qr=!1,a=(a&335544064)===a,Nn=n,n=a?9270:1024;Nn!==null;){if(t=Nn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&Ph(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&n_(t),Hu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Ph(r),Hu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&n_(t),Hu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Nn=r):(a&&s_(t),Hu(a))}}hi=null}function Hu(t){for(;Nn!==null;){var n=Nn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var g=Ys(n.type,u);a=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(A){Ke(n,n.return,A)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)vd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":vd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ya(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=Ea(u.default,u.update),u!=="none"&&Lr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Nn=r;break}Nn=n.return}}function u_(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ra(t,a),r&4&&nl(5,a);break;case 1:if(ra(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Ke(a,a.return,g)}else{var u=Ys(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Ke(a,a.return,g)}}r&64&&Jg(a),r&512&&ea(a,a.return);break;case 3:if(ra(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{H0(t,n)}catch(g){Ke(a,a.return,g)}}break;case 27:n===null&&r&4&&e_(a);case 26:case 5:ra(t,a),n===null&&r&4&&wh(a),r&512&&ea(a,a.return);break;case 12:ra(t,a);break;case 31:ra(t,a),r&4&&d_(t,a);break;case 13:ra(t,a),r&4&&p_(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=By.bind(null,a),xE(t,a))));break;case 22:if(r=a.memoizedState!==null||Dn,!r){var c=n!==null&&n.memoizedState!==null||We;n=Dn,u=We,Dn=r,(We=c)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Hi(t,a,r)):ra(t,a),Dn=n,We=u}break;case 30:ra(t,a),r&512&&ea(a,a.return);break;case 7:r&512&&ea(a,a.return);default:ra(t,a)}}function Hh(t,n){for(t=t.child;t!==null;)c_(t,n),t=t.sibling}function c_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){Ke(t,t.return,I)}Gh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,se=!0}catch(I){Ke(t,t.return,I)}break;case 18:try{var A=t.stateNode;n?nv(A,!0):nv(t.stateNode,!1)}catch(I){Ke(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Hh(t,n);break;default:Hh(t,n)}}function Gh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:c_(a,r);break t;case 22:a.memoizedState===null&&Gh(a,r);break t;default:Gh(a,r)}}t=t.sibling}}function f_(t){var n=t.alternate;n!==null&&(t.alternate=null,f_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&wt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var sn=null,ei=!1;function zi(t,n,a){for(a=a.child;a!==null;)h_(t,n,a),a=a.sibling}function h_(t,n,a){if(ne&&typeof ne.onCommitFiberUnmount=="function")try{ne.onCommitFiberUnmount(Qt,a)}catch{}switch(a.tag){case 26:We||Fn(a,n),zi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!We&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:We||Fn(a,n),il(a);var r=sn,u=ei;ps(a.type)&&(sn=a.stateNode,ei=!1),zi(t,n,a),gv(a.stateNode,a.type,a.memoizedProps),sn=r,ei=u;break;case 5:We||Fn(a,n),il(a);case 6:if(a.tag===6&&il(a),r=sn,u=ei,sn=null,zi(t,n,a),sn=r,ei=u,sn!==null)if(ei)try{(sn.nodeType===9?sn.body:sn.nodeName==="HTML"?sn.ownerDocument.body:sn).removeChild(a.stateNode),se=!0}catch(c){Ke(a,n,c)}else try{sn.removeChild(a.stateNode),se=!0}catch(c){Ke(a,n,c)}break;case 18:sn!==null&&(ei?(t=sn,ev(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Jr(t)):ev(sn,a.stateNode));break;case 4:r=sn,u=ei,sn=a.stateNode.containerInfo,ei=!0,zi(t,n,a),sn=r,ei=u;break;case 0:case 11:case 14:case 15:os(2,a,n),We||os(4,a,n),zi(t,n,a);break;case 1:We||(Fn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&jg(a,n,r)),zi(t,n,a);break;case 21:zi(t,n,a);break;case 22:We=(r=We)||a.memoizedState!==null,zi(t,n,a),We=r;break;case 30:Fn(a,n),zi(t,n,a);break;case 7:We||Fn(a,n),zi(t,n,a);break;default:zi(t,n,a)}}function d_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Jr(t)}catch(a){Ke(n,n.return,a)}}}function p_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Jr(t)}catch(a){Ke(n,n.return,a)}}function Cy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new l_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new l_),n;default:throw Error(s(435,t.tag))}}function Gu(t,n){var a=Cy(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=Hy.bind(null,t,r);r.then(u,u)}})}function Yn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var c=r[u],g=t,A=n,I=A;t:for(;I!==null;){switch(I.tag){case 27:if(ps(I.type)){sn=I.stateNode,ei=!1;break t}break;case 5:sn=I.stateNode,ei=!1;break t;case 3:case 4:sn=I.stateNode.containerInfo,ei=!0;break t}I=I.return}if(sn===null)throw Error(s(160));h_(g,A,c),sn=null,ei=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)m_(n,t,a),n=n.sibling}var Bi=null;function m_(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}Yn(n,t,a),Zn(t),u&4&&(os(3,t,t.return),nl(3,t),os(5,t,t.return));break;case 1:Yn(n,t,a),Zn(t),u&512&&(We||r===null||Fn(r,r.return)),u&64&&Dn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Bi,Yn(n,t,a),Zn(t),u&512&&(We||r===null||Fn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Dn)t.stateNode=j_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Ct]||r[En]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),zn(r,n,a),r[En]=t,Ft(r),n=r;break t;case"link":if(c=yv("link","href",u).get(n+(a.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(g,1);break e}}r=u.createElement(n),zn(r,n,a),u.head.appendChild(r);break;case"meta":if(c=yv("meta","content",u).get(n+(a.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(g,1);break e}}r=u.createElement(n),zn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[En]=t,Ft(r),n=r}t.stateNode=n}else Dn||bd(c,t.type,t.stateNode);else t.stateNode=Mv(c,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||We||n.parentNode.removeChild(n)):u.count--,a===null?Dn||bd(c,t.type,t.stateNode):Mv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Dh(t,t.memoizedProps,r.memoizedProps);break;case 27:Yn(n,t,a),Zn(t),u&512&&(We||r===null||Fn(r,r.return)),r!==null&&u&4&&Dh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=aa,aa=!1,Yn(n,t,a),aa=c,Zn(t),u&512&&(We||r===null||Fn(r,r.return)),t.flags&32){n=t.stateNode;try{pr(n,""),se=!0}catch(lt){Ke(t,t.return,lt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Dh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(zh=!0);break;case 6:if(Yn(n,t,a),Zn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,se=!0}catch(lt){Ke(t,t.return,lt)}}break;case 3:if(se=!1,nc=null,c=Bi,Bi=dl(n.containerInfo),Yn(n,t,a),Bi=c,Zn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Jr(n.containerInfo)}catch(lt){Ke(t,t.return,lt)}zh&&(zh=!1,g_(t)),se=!1;break;case 4:u=aa,aa=Dn,r=Ls(),c=Bi,Bi=dl(t.stateNode.containerInfo),Yn(n,t,a),Zn(t),Bi=c,se&&al&&(Bu=!0),se=r,aa=u;break;case 12:Yn(n,t,a),Zn(t);break;case 31:Yn(n,t,a),Zn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gu(t,n)));break;case 13:Yn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Xu=ht()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gu(t,n)));break;case 22:c=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var A=Dn,I=We,$=aa;Dn=A||c,aa=$||c,We=I||g,Yn(n,t,a),We=I,aa=$,Dn=A,Zn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||g||Dn||We||(n=g||We,a=Dn,r=We,Dn=c||Dn,We=n,ls(t,2),Dn=a,We=r),!c&&aa||Hh(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Gu(t,a))));break;case 19:Yn(n,t,a),Zn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gu(t,n)));break;case 30:u&512&&(We||r===null||Fn(r,r.return)),u=Ls(),c=al,g=(a&335544064)===a,A=t.memoizedProps,al=g&&Ea(A.default,A.update)!=="none",Yn(n,t,a),Zn(t),g&&r!==null&&se&&(t.flags|=4),al=c,se=u;break;case 21:break;case 7:u&512&&(We||r===null||Fn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Yn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(t_(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(Ch(u)){var c=u.stateNode;r===null?r=[c]:r.push(c)}if(Rh(u))break;u=u.return}var g=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,I=Nh(t);Pu(t,I,A,g);break;case 5:var $=a.stateNode;a.flags&32&&(pr($,""),a.flags&=-33);var lt=Nh(t);Pu(t,lt,$,g);break;case 3:case 4:var St=a.stateNode.containerInfo,K=Nh(t);Lh(t,K,St,g);break;default:throw Error(s(161))}}catch(rt){Ke(t,t.return,rt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function g_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;g_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Qr=!0,n.reset(),Qr=!1),t=t.sibling}}function Ur(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)__(n,t),n=n.sibling;else o_(n)}function __(t,n){var a=t.alternate;if(a===null)Uh(t,!1);else switch(t.tag){case 3:if(Bh=sa=!1,i_(),Ur(n,t),!sa&&!Bu){if(t=na,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];av(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Bh=!0}na=null;break;case 5:Ur(n,t);break;case 4:r=sa,sa=!1,Ur(n,t),sa&&(Bu=!0),sa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Uh(t,!1):Ur(n,t));break;case 30:r=sa,u=i_(),sa=!1,Ur(n,t),sa&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;n=ya(c,g),g=ya(a.memoizedProps,g);var A=Ea(c.default,c.update);A==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,ti=0,n=Fh(t,a,n,g,A,c,!0),ti!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Hr(t,t.memoizedProps.onUpdate),na=u):u!==null&&(u.push.apply(u,na),na=u),sa=(t.flags&32)!==0?!0:r;break;default:Ur(n,t)}}function ra(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)u_(t,n.alternate,n),n=n.sibling}function ls(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:os(4,a,a.return),ls(a,r);break;case 1:Fn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&jg(a,a.return,u),ls(a,r);break;case 27:(r&2)!==0&&gv(a.stateNode,a.type,a.memoizedProps);case 5:Fn(a,a.return),a.tag!==5&&a.tag!==27||il(a),ls(a,r);break;case 6:il(a);break;case 26:Fn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||We||u.parentNode.removeChild(u),ls(a,r);break;case 22:a.memoizedState===null&&ls(a,r);break;case 30:Fn(a,a.return),ls(a,r);break;case 7:Fn(a,a.return);default:ls(a,r)}t=t.sibling}}function Hi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,c=n,g=c.flags,A=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Hi(u,c,a),nl(4,c);break;case 1:if(Hi(u,c,a),r=c,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(lt){Ke(r,r.return,lt)}if(r=c,u=r.updateQueue,u!==null){var I=r.stateNode;try{var $=u.shared.hiddenCallbacks;if($!==null)for(u.shared.hiddenCallbacks=null,u=0;u<$.length;u++)B0($[u],I)}catch(lt){Ke(r,r.return,lt)}}A&&g&64&&Jg(c),ea(c,c.return);break;case 27:(a&2)!==0&&e_(c);case 5:c.tag!==5&&c.tag!==27||$g(c),Hi(u,c,a),A&&r===null&&g&4&&wh(c),ea(c,c.return);break;case 6:$g(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||Dn||bd(dl(I.ownerDocument),c.type,I),Hi(u,c,a),A&&r===null&&g&4&&wh(c),ea(c,c.return);break;case 12:Hi(u,c,a);break;case 31:Hi(u,c,a),A&&g&4&&d_(u,c);break;case 13:Hi(u,c,a),A&&g&4&&p_(u,c);break;case 22:c.memoizedState===null&&Hi(u,c,a),ea(c,c.return);break;case 30:Hi(u,c,a),ea(c,c.return);break;case 7:ea(c,c.return);default:Hi(u,c,a)}n=n.sibling}}function Vh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&ko(a))}function kh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&ko(t))}function wi(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)v_(t,n,a,r),n=n.sibling;else u&&r_(n)}function v_(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&zu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:wi(t,n,a,r),c&2048&&nl(9,n);break;case 1:wi(t,n,a,r);break;case 3:wi(t,n,a,r),u&&Bh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&ko(c)));break;case 12:if(c&2048){wi(t,n,a,r),c=n.stateNode;try{var g=n.memoizedProps,A=g.id,I=g.onPostCommit;typeof I=="function"&&I(A,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch($){Ke(n,n.return,$)}}else wi(t,n,a,r);break;case 31:wi(t,n,a,r);break;case 13:wi(t,n,a,r);break;case 23:break;case 22:g=n.stateNode,A=n.alternate,n.memoizedState!==null?(u&&A!==null&&A.memoizedState===null&&zu(A),g._visibility&2?wi(t,n,a,r):sl(t,n)):(u&&A!==null&&A.memoizedState!==null&&zu(n),g._visibility&2?wi(t,n,a,r):(g._visibility|=2,Or(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Vh(A,n);break;case 24:wi(t,n,a,r),c&2048&&kh(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(ia(c.child,!0),ia(n.child,!0))),wi(t,n,a,r);break;default:wi(t,n,a,r)}}function Or(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,g=n,A=a,I=r,$=g.flags;switch(g.tag){case 0:case 11:case 15:Or(c,g,A,I,u),nl(8,g);break;case 23:break;case 22:var lt=g.stateNode;g.memoizedState!==null?lt._visibility&2?Or(c,g,A,I,u):sl(c,g):(lt._visibility|=2,Or(c,g,A,I,u)),u&&$&2048&&Vh(g.alternate,g);break;case 24:Or(c,g,A,I,u),u&&$&2048&&kh(g.alternate,g);break;default:Or(c,g,A,I,u)}n=n.sibling}}function sl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:sl(a,r),u&2048&&Vh(r.alternate,r);break;case 24:sl(a,r),u&2048&&kh(r.alternate,r);break;default:sl(a,r)}n=n.sibling}}var Zs=8192;function Ks(t,n,a){if(t.subtreeFlags&Zs)for(t=t.child;t!==null;)S_(t,n,a),t=t.sibling}function S_(t,n,a){switch(t.tag){case 26:Ks(t,n,a),t.flags&Zs&&(t.memoizedState!==null?OE(a,Bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Av(a,t)));break;case 5:Ks(t,n,a),t.flags&Zs&&(t=t.stateNode,(n&335544128)===n&&Av(a,t));break;case 3:case 4:var r=Bi;Bi=dl(t.stateNode.containerInfo),Ks(t,n,a),Bi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Zs,Zs=16777216,Ks(t,n,a),Zs=r):Ks(t,n,a));break;case 30:if((t.flags&Zs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,hi===null&&(hi=new Map),hi.set(r,u)}Ks(t,n,a);break;default:Ks(t,n,a)}}function x_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function rl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Nn=r,y_(r,t)}x_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)M_(t),t=t.sibling}function M_(t){switch(t.tag){case 0:case 11:case 15:rl(t),t.flags&2048&&os(9,t,t.return);break;case 3:rl(t);break;case 12:rl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Vu(t)):rl(t);break;default:rl(t)}}function Vu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Nn=r,y_(r,t)}x_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:os(8,n,n.return),Vu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Vu(n));break;default:Vu(n)}t=t.sibling}}function y_(t,n){for(;Nn!==null;){var a=Nn;switch(a.tag){case 0:case 11:case 15:os(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ko(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Nn=r;else t:for(a=t;Nn!==null;){r=Nn;var u=r.sibling,c=r.return;if(f_(r),r===a){Nn=null;break t}if(u!==null){u.return=c,Nn=u;break t}Nn=c}}}var wy={getCacheForType:function(t){var n=On(vn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return On(vn).controller.signal}},Dy=typeof WeakMap=="function"?WeakMap:Map,Ve=0,tn=null,be=null,we=0,Ze=0,di=null,us=!1,Pr=!1,Xh=!1,La=0,gn=0,cs=0,Qs=0,ku=0,pi=0,Ir=0,ol=null,ni=null,qh=!1,Xu=0,E_=0,qu=1/0,Wu=null,fs=null,cn=0,Gi=null,Js=null,oa=0,Wh=0,Yh=null,T_=null,Fr=null,zr=null,Br=null,ll=0,Yu=null;function mi(){return(Ve&2)!==0&&we!==0?we&-we:mt.T!==null?id():No()}function b_(){if(pi===0)if((we&536870912)===0||Me){var t=li;li<<=1,(li&3932160)===0&&(li=262144),pi=t}else pi=536870912;return t=Pn.current,t!==null&&(t.flags|=32),pi}function Hr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=sv(ya(t.memoizedProps,a))),zr===null&&(zr=[]),zr.push(n.bind(null,r))}}function ii(t,n,a){(t===tn&&(Ze===2||Ze===9)||t.cancelPendingCommit!==null)&&(Gr(t,0),hs(t,we,pi,!1)),Wa(t,a),((Ve&2)===0||t!==tn)&&(t===tn&&((Ve&2)===0&&(Qs|=a),gn===4&&hs(t,we,pi,!1)),la(t))}function A_(t,n,a){if((Ve&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||qa(t,n),u=r?Uy(t,n):Kh(t,n,!0),c=r;do{if(u===0){Pr&&!r&&hs(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!Ny(a)){u=Kh(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var A=t;u=ol;var I=A.current.memoizedState.isDehydrated;if(I&&(Gr(A,g).flags|=256),g=Kh(A,g,!1),g!==2&&g!==6){if(Xh&&!I){A.errorRecoveryDisabledLanes|=c,Qs|=c,u=4;break t}c=ni,ni=u,c!==null&&(ni===null?ni=c:ni.push.apply(ni,c))}u=g}if(c=!1,u!==2)continue}}if(u===1){Gr(t,0),hs(t,n,0,!0);break}t:{switch(r=t,c=u,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:hs(r,n,pi,!us);break t;case 2:ni=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Xu+300-ht(),10<u)){if(hs(r,n,pi,!us),lr(r,0,!0)!==0)break t;oa=n,r.timeoutHandle=pd(R_.bind(null,r,a,ni,Wu,qh,n,pi,Qs,Ir,us,c,"Throttled",-0,0),u);break t}R_(r,a,ni,Wu,qh,n,pi,Qs,Ir,us,c,null,-0,0)}}break}while(!0);la(t)}function R_(t,n,a,r,u,c,g,A,I,$,lt,St,K,rt){t.timeoutHandle=-1;var Bt=n.subtreeFlags,Kt=(c&335544064)===c;if(St=null,(Kt||Bt&8192||(Bt&16785408)===16785408)&&(St={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ji},hi=null,S_(n,c,St),Kt&&(Bt=St,Kt=t.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(Bt.count++,Bt.waitingForViewTransition=!0,Bt=gl.bind(Bt),Kt.finished.then(Bt,Bt))),Bt=(c&62914560)===c?Xu-ht():(c&4194048)===c?E_-ht():0,Bt=PE(St,Bt),Bt!==null)){oa=c,t.cancelPendingCommit=Bt(P_.bind(null,t,n,c,a,r,u,g,A,I,$,lt,St,null,K,rt)),hs(t,c,g,!$);return}P_(t,n,c,a,r,u,g,A,I,$,lt,St)}function Ny(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],c=u.getSnapshot;u=u.value;try{if(!ci(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function hs(t,n,a,r){n=Ro(t,n),n&=~ku,n&=~Qs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var c=31-qt(u),g=1<<c;r[c]=-1,u&=~g}a!==0&&Co(t,a,n)}function Zu(){return(Ve&6)===0?(ul(0),!1):!0}function Zh(){if(be!==null){if(Ze===0)var t=be.return;else t=be,Aa=zs=null,nh(t),Rr=null,Wo=0,t=be;for(;t!==null;)Qg(t.alternate,t),t=t.return;be=null}}function Gr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,eE(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),oa=0,Zh(),tn=t,be=a=Ta(t.current,null),we=n,Ze=0,di=null,us=!1,Pr=qa(t,n),Xh=!1,Ir=pi=ku=Qs=cs=gn=0,ni=ol=null,qh=!1,La=Ro(t,n),nu(),a}function C_(t,n){ge=null,mt.H=Ru,n===Ar||n===du?(n=P0(),Ze=3):n===kf?(n=P0(),Ze=4):Ze=n===_h?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,di=n,be===null&&(gn=1,Cu(t,bi(n,t.current)))}function w_(){var t=Pn.current;return t===null?!0:(we&4194048)===we?Vn===null:(we&62914560)===we||(we&536870912)!==0?t===Vn:!1}function D_(){var t=mt.H;return mt.H=Ru,t===null?Ru:t}function N_(){var t=mt.A;return mt.A=wy,t}function Ku(){gn=4,us||(we&4194048)!==we&&Pn.current!==null||(Pr=!0),(cs&134217727)===0&&(Qs&134217727)===0||tn===null||hs(tn,we,pi,!1)}function Kh(t,n,a){var r=Ve;Ve|=2;var u=D_(),c=N_();(tn!==t||we!==n)&&(Wu=null,Gr(t,n)),n=!1;var g=gn;t:do try{if(Ze!==0&&be!==null){var A=be,I=di;switch(Ze){case 8:Zh(),g=6;break t;case 3:case 2:case 9:case 6:Pn.current===null&&(n=!0);var $=Ze;if(Ze=0,di=null,Vr(t,A,I,$),a&&Pr){g=0;break t}break;default:$=Ze,Ze=0,di=null,Vr(t,A,I,$)}}Ly(),g=gn;break}catch(lt){C_(t,lt)}while(!0);return n&&t.shellSuspendCounter++,Aa=zs=null,Ve=r,mt.H=u,mt.A=c,be===null&&(tn=null,we=0,nu()),g}function Ly(){for(;be!==null;)L_(be)}function Uy(t,n){var a=Ve;Ve|=2;var r=D_(),u=N_();tn!==t||we!==n?(Wu=null,qu=ht()+500,Gr(t,n)):Pr=qa(t,n);t:do try{if(Ze!==0&&be!==null){n=be;var c=di;e:switch(Ze){case 1:Ze=0,di=null,Vr(t,n,c,1);break;case 2:case 9:if(U0(c)){Ze=0,di=null,U_(n);break}n=function(){Ze!==2&&Ze!==9||tn!==t||(Ze=7),la(t)},c.then(n,n);break t;case 3:Ze=7;break t;case 4:Ze=5;break t;case 7:U0(c)?(Ze=0,di=null,U_(n)):(Ze=0,di=null,Vr(t,n,c,7));break;case 5:var g=null;switch(be.tag){case 26:g=be.memoizedState;case 5:case 27:var A=be;if(g?Tv(g):A.stateNode.complete){Ze=0,di=null;var I=A.sibling;if(I!==null)be=I;else{var $=A.return;$!==null?(be=$,Qu($)):be=null}break e}}Ze=0,di=null,Vr(t,n,c,5);break;case 6:Ze=0,di=null,Vr(t,n,c,6);break;case 8:Zh(),gn=6;break t;default:throw Error(s(462))}}Oy();break}catch(lt){C_(t,lt)}while(!0);return Aa=zs=null,mt.H=r,mt.A=u,Ve=a,be!==null?0:(tn=null,we=0,nu(),gn)}function Oy(){for(;be!==null&&!Dt();)L_(be)}function L_(t){var n=Zg(t.alternate,t,La);t.memoizedProps=t.pendingProps,n===null?Qu(t):be=n}function U_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Gg(a,n,n.pendingProps,n.type,void 0,we);break;case 11:n=Gg(a,n,n.pendingProps,n.type.render,n.ref,we);break;case 5:nh(n);var r=n;r===wn&&(Me?(lu(r),r.tag===5&&r.stateNode!=null&&(en=r.stateNode)):(lu(r),Me=!0));default:Qg(a,n),n=be=y0(n,La),n=Zg(a,n,La)}t.memoizedProps=t.pendingProps,n===null?Qu(t):be=n}function Vr(t,n,a,r){Aa=zs=null,nh(n),Rr=null,Wo=0;var u=n.return;try{if(My(t,u,n,a,we)){gn=1,Cu(t,bi(a,t.current)),be=null;return}}catch(c){if(u!==null)throw be=u,c;gn=1,Cu(t,bi(a,t.current)),be=null;return}n.flags&32768?(Me||r===1?t=!0:Pr||(we&536870912)!==0?t=!1:(us=t=!0,(r===2||r===9||r===3||r===6)&&(r=Pn.current,r!==null&&r.tag===13&&(r.flags|=16384))),O_(n,t)):Qu(n)}function Qu(t){var n=t;do{if((n.flags&32768)!==0){O_(n,us);return}t=n.return;var a=by(n.alternate,n,La);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);gn===0&&(gn=5)}function O_(t,n){do{var a=Ay(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);gn=6,be=null}function P_(t,n,a,r,u,c,g,A,I,$,lt,St){t.cancelPendingCommit=null;do Ju();while(cn!==0);if((Ve&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===tn&&(be=tn=null,we=0),Js=n,Gi=t,oa=a,Yh=u,T_=r,Py(t,n,a,g,A,I,St)}}function Py(t,n,a,r,u,c,g){var A=n.lanes|n.childLanes;if(Wh=A,A|=Df,fr(t,a,A,r,u,c),zr=null,(a&335544064)===a?(Br=uy(t),r=10262):(Br=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,Gy(pt,function(){return $h(),null})):(t.callbackNode=null,t.callbackPriority=0),Iu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=mt.T,mt.T=null,u=Pt.p,Pt.p=2,c=Ve,Ve|=4;try{Ry(t,n,a)}finally{Ve=c,Pt.p=u,mt.T=r}}cn=1,Iu?Fr=oE(g,t.containerInfo,Br,Qh,Jh,Fy,jh,$h,Iy):(Qh(),Jh(),jh())}function Iy(t){if(cn!==0){var n=Gi.onRecoverableError;n(t,{componentStack:null})}}function Fy(){cn===3&&(cn=0,__(Js,Gi),cn=4)}function Qh(){if(cn===1){cn=0;var t=Gi,n=Js,a=oa,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=mt.T,mt.T=null;var u=Pt.p;Pt.p=2;var c=Ve;Ve|=4;try{al=Bu=!1,m_(n,t,a),a=fd;var g=h0(t.containerInfo),A=a.focusedElem,I=a.selectionRange;if(g!==A&&A&&A.ownerDocument&&f0(A.ownerDocument.documentElement,A)){if(I!==null&&bf(A)){var $=I.start,lt=I.end;if(lt===void 0&&(lt=$),"selectionStart"in A)A.selectionStart=$,A.selectionEnd=Math.min(lt,A.value.length);else{var St=A.ownerDocument||document,K=St&&St.defaultView||window;if(K.getSelection){var rt=K.getSelection(),Bt=A.textContent.length,Kt=Math.min(I.start,Bt),_e=I.end===void 0?Kt:Math.min(I.end,Bt);!rt.extend&&Kt>_e&&(g=_e,_e=Kt,Kt=g);var J=c0(A,Kt),X=c0(A,_e);if(J&&X&&(rt.rangeCount!==1||rt.anchorNode!==J.node||rt.anchorOffset!==J.offset||rt.focusNode!==X.node||rt.focusOffset!==X.offset)){var it=St.createRange();it.setStart(J.node,J.offset),rt.removeAllRanges(),Kt>_e?(rt.addRange(it),rt.extend(X.node,X.offset)):(it.setEnd(X.node,X.offset),rt.addRange(it))}}}}for(St=[],rt=A;rt=rt.parentNode;)rt.nodeType===1&&St.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<St.length;A++){var vt=St[A];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}Qr=!!cd,fd=cd=null}finally{Ve=c,Pt.p=u,mt.T=r}}t.current=n,cn=2}}function Jh(){if(cn===2){cn=0;var t=Gi,n=Js,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=mt.T,mt.T=null;var r=Pt.p;Pt.p=2;var u=Ve;Ve|=4;try{u_(t,n.alternate,n)}finally{Ve=u,Pt.p=r,mt.T=a}}cn=3}}function jh(){if(cn===4||cn===3){cn=0;var t=Fr;Fr=null,It();var n=Gi,a=Js,r=oa,u=T_,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?cn=5:(cn=0,Js=Gi=null,I_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(fs=null),hr(r),a=a.stateNode,ne&&typeof ne.onCommitFiberRoot=="function")try{ne.onCommitFiberRoot(Qt,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=mt.T,c=Pt.p,Pt.p=2,mt.T=null;try{for(var g=n.onRecoverableError,A=0;A<u.length;A++){var I=u[A];g(I.value,{componentStack:I.stack})}}finally{mt.T=a,Pt.p=c}}if(u=zr,g=Br,Br=null,u!==null&&(zr=null,g===null&&(g=[]),t!==null))for(I=0;I<u.length;I++)a=(0,u[I])(g),a!==void 0&&t.finished.finally(a);(oa&3)!==0&&Ju(),la(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Yu?ll++:(ll=0,Yu=n):(ll=0,Yu=null),ul(0)}}function I_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,ko(n)))}function Ju(){return Fr!==null&&(Fr.skipTransition(),Fr=null),Qh(),Jh(),jh(),$h()}function $h(){if(cn!==5)return!1;var t=Gi,n=Wh;Wh=0;var a=hr(oa),r=mt.T,u=Pt.p;try{Pt.p=32>a?32:a,mt.T=null,a=Yh,Yh=null;var c=Gi,g=oa;if(cn=0,Js=Gi=null,oa=0,(Ve&6)!==0)throw Error(s(331));var A=Ve;if(Ve|=4,M_(c.current),v_(c,c.current,g,a),Ve=A,ul(0,!1),ne&&typeof ne.onPostCommitFiberRoot=="function")try{ne.onPostCommitFiberRoot(Qt,c)}catch{}return!0}finally{Pt.p=u,mt.T=r,I_(t,n)}}function F_(t,n,a){n=bi(a,n),n=gh(t.stateNode,n,2),t=is(t,n,2),t!==null&&(Wa(t,2),la(t))}function Ke(t,n,a){if(t.tag===3)F_(t,t,a);else for(;n!==null;){if(n.tag===3){F_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(fs===null||!fs.has(r))){t=bi(a,t),a=Ug(2),r=is(n,a,2),r!==null&&(Og(a,r,n,t),Wa(r,2),la(r));break}}n=n.return}}function td(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new Dy;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Xh=!0,u.add(a),t=zy.bind(null,t,n,a),n.then(t,t))}function zy(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,tn===t&&(we&a)===a&&((gn===4||gn===3&&(we&62914560)===we&&300>ht()-Xu)&&(Ve&2)===0?Gr(t,0):ku|=a,Ir===we&&(Ir=0)),la(t)}function z_(t,n){n===0&&(n=ur()),t=Ps(t,n),t!==null&&(Wa(t,n),la(t))}function By(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),z_(t,a)}function Hy(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),z_(t,a)}function Gy(t,n){return bt(t,n)}var kr=null,Xr=null,ed=!1,ju=!1,nd=!1,ds=0;function la(t){t!==Xr&&t.next===null&&(Xr===null?kr=Xr=t:Xr=Xr.next=t),ju=!0,ed||(ed=!0,ky())}function ul(t,n){if(!nd&&ju){nd=!0;do for(var a=!1,r=kr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var c=0;else{var g=r.suspendedLanes,A=r.pingedLanes;c=(1<<31-qt(42|t)+1)-1,c&=u&~(g&~A),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,V_(r,c))}else c=we,c=lr(r,r===tn?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||qa(r,c)||(a=!0,V_(r,c));r=r.next}while(a);nd=!1}}function Vy(){B_()}function B_(){ju=ed=!1;var t=0;ds!==0&&tE()&&(t=ds);for(var n=ht(),a=null,r=kr;r!==null;){var u=r.next,c=H_(r,n);c===0?(r.next=null,a===null?kr=u:a.next=u,u===null&&(Xr=a)):(a=r,(t!==0||(c&3)!==0)&&(ju=!0)),r=u}cn!==0&&cn!==5||ul(t),ds!==0&&(ds=0)}function H_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-qt(c),A=1<<g,I=u[g];I===-1?((A&a)===0||(A&r)!==0)&&(u[g]=Sa(A,n)):I<=n&&(t.expiredLanes|=A),c&=~A}if(n=tn,a=we,a=lr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ze===2||Ze===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&xt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||qa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&xt(r),hr(a)){case 2:case 8:a=H;break;case 32:a=pt;break;case 268435456:a=Lt;break;default:a=pt}return r=G_.bind(null,t),a=bt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&xt(r),t.callbackPriority=2,t.callbackNode=null,2}function G_(t,n){if(cn!==0&&cn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ju()&&t.callbackNode!==a)return null;var r=we;return r=lr(t,t===tn?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(A_(t,r,n),H_(t,ht()),t.callbackNode!=null&&t.callbackNode===a?G_.bind(null,t):null)}function V_(t,n){if(Ju())return null;A_(t,n,!0)}function ky(){nE(function(){(Ve&6)!==0?bt(Nt,Vy):B_()})}function id(){if(ds===0){var t=Gs;t===0&&(t=on,on<<=1,(on&261888)===0&&(on=256)),ds=t}return ds}function k_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Zl(t)}function Xy(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var c=k_((u[Un]||null).action),g=r.submitter;g&&(n=(n=g[Un]||null)?k_(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var A=new jl("action","action",null,r,u);t.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ds!==0){var I=new FormData(u,g);fh(a,{pending:!0,data:I,method:u.method,action:c},null,I)}}else typeof c=="function"&&(A.preventDefault(),I=new FormData(u,g),fh(a,{pending:!0,data:I,method:u.method,action:c},c,I))},currentTarget:u}]})}}for(var ad=0;ad<wf.length;ad++){var sd=wf[ad],qy=sd.toLowerCase(),Wy=sd[0].toUpperCase()+sd.slice(1);Fi(qy,"on"+Wy)}Fi(m0,"onAnimationEnd"),Fi(g0,"onAnimationIteration"),Fi(_0,"onAnimationStart"),Fi("dblclick","onDoubleClick"),Fi("focusin","onFocus"),Fi("focusout","onBlur"),Fi(ey,"onTransitionRun"),Fi(ny,"onTransitionStart"),Fi(iy,"onTransitionCancel"),Fi(v0,"onTransitionEnd"),un("onMouseEnter",["mouseout","mouseover"]),un("onMouseLeave",["mouseout","mouseover"]),un("onPointerEnter",["pointerout","pointerover"]),un("onPointerLeave",["pointerout","pointerover"]),Ne("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ne("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ne("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ne("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ne("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ne("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Yy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cl));function X_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var g=r.length-1;0<=g;g--){var A=r[g],I=A.instance,$=A.currentTarget;if(A=A.listener,I!==c&&u.isPropagationStopped())break t;c=A,u.currentTarget=$;try{c(u)}catch(lt){eu(lt)}u.currentTarget=null,c=I}else for(g=0;g<r.length;g++){if(A=r[g],I=A.instance,$=A.currentTarget,A=A.listener,I!==c&&u.isPropagationStopped())break t;c=A,u.currentTarget=$;try{c(u)}catch(lt){eu(lt)}u.currentTarget=null,c=I}}}}function Ae(t,n){var a=n[k];a===void 0&&(a=n[k]=new Set);var r=t+"__bubble";a.has(r)||(q_(n,t,2,!1),a.add(r))}function rd(t,n,a){var r=0;n&&(r|=4),q_(a,t,r,n)}var $u="_reactListening"+Math.random().toString(36).slice(2);function od(t){if(!t[$u]){t[$u]=!0,ln.forEach(function(a){a!=="selectionchange"&&(Yy.has(a)||rd(a,!1,t),rd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[$u]||(n[$u]=!0,rd("selectionchange",!1,n))}}function q_(t,n,a,r){switch(Ov(n)){case 2:var u=BE;break;case 8:u=HE;break;default:u=Rd}a=u.bind(null,n,a,t),u=void 0,!mf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function ld(t,n,a,r,u){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var A=r.stateNode.containerInfo;if(A===u)break;if(g===4)for(g=r.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===u)return;g=g.return}for(;A!==null;){if(g=zt(A),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){r=c=g;continue t}A=A.parentNode}}r=r.return}qm(function(){var $=c,lt=df(a),St=[];t:{var K=S0.get(t);if(K!==void 0){var rt=jl,Bt=t;switch(t){case"keypress":if(Ql(a)===0)break t;case"keydown":case"keyup":rt=NM;break;case"focusin":Bt="focus",rt=Sf;break;case"focusout":Bt="blur",rt=Sf;break;case"beforeblur":case"afterblur":rt=Sf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=Zm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=SM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=IM;break;case m0:case g0:case _0:rt=yM;break;case v0:rt=zM;break;case"scroll":case"scrollend":rt=_M;break;case"wheel":rt=HM;break;case"copy":case"cut":case"paste":rt=TM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=Qm;break;case"submit":rt=OM;break;case"toggle":case"beforetoggle":rt=VM}var Kt=(n&4)!==0,_e=!Kt&&(t==="scroll"||t==="scrollend"),J=Kt?K!==null?K+"Capture":null:K;Kt=[];for(var X=$,it;X!==null;){var vt=X;if(it=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||it===null||J===null||(vt=Lo(X,J),vt!=null&&Kt.push(fl(X,vt,it))),_e)break;X=X.return}0<Kt.length&&(K=new rt(K,Bt,null,a,lt),St.push({event:K,listeners:Kt}))}}if((n&7)===0){t:{if(rt=t==="mouseover"||t==="pointerover",K=t==="mouseout"||t==="pointerout",rt&&a!==hf&&(Bt=a.relatedTarget||a.fromElement)&&(zt(Bt)||Bt[R]))break t;(K||rt)&&(Bt=lt.window===lt?lt:(rt=lt.ownerDocument)?rt.defaultView||rt.parentWindow:window,K?(rt=a.relatedTarget||a.toElement,K=$,rt=rt?zt(rt):null,rt!==null&&(_e=f(rt),Kt=rt.tag,rt!==_e||Kt!==5&&Kt!==27&&Kt!==6)&&(rt=null)):(K=null,rt=$),K!==rt&&(Kt=Zm,vt="onMouseLeave",J="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=Qm,vt="onPointerLeave",J="onPointerEnter",X="pointer"),_e=K==null?Bt:ie(K),it=rt==null?Bt:ie(rt),Bt=new Kt(vt,X+"leave",K,a,lt),Bt.target=_e,Bt.relatedTarget=it,vt=null,zt(lt)===$&&(Kt=new Kt(J,X+"enter",rt,a,lt),Kt.target=it,Kt.relatedTarget=_e,vt=Kt),_e=vt,Kt=K&&rt?U(K,rt,Zy):null,K!==null&&W_(St,Bt,K,Kt,!1),rt!==null&&_e!==null&&W_(St,_e,rt,Kt,!0)))}t:{if(K=$?ie($):window,rt=K.nodeName&&K.nodeName.toLowerCase(),rt==="select"||rt==="input"&&K.type==="file")var Wt=a0;else if(n0(K))if(s0)Wt=jM;else{Wt=QM;var De=KM}else rt=K.nodeName,!rt||rt.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?$&&ff($.elementType)&&(Wt=a0):Wt=JM;if(Wt&&(Wt=Wt(t,$))){i0(St,Wt,a,lt);break t}De&&De(t,K,$)}switch(De=$?ie($):window,t){case"focusin":(n0(De)||De.contentEditable==="true")&&(vr=De,Af=$,Ho=null);break;case"focusout":Ho=Af=vr=null;break;case"mousedown":Rf=!0;break;case"contextmenu":case"mouseup":case"dragend":Rf=!1,d0(St,a,lt);break;case"selectionchange":if(ty)break;case"keydown":case"keyup":d0(St,a,lt)}var te;if(Mf)t:{switch(t){case"compositionstart":var ae="onCompositionStart";break t;case"compositionend":ae="onCompositionEnd";break t;case"compositionupdate":ae="onCompositionUpdate";break t}ae=void 0}else _r?t0(t,a)&&(ae="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ae="onCompositionStart");ae&&(Jm&&a.locale!=="ko"&&(_r||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&_r&&(te=Wm()):(Za=lt,gf="value"in Za?Za.value:Za.textContent,_r=!0)),De=tc($,ae),0<De.length&&(ae=new Km(ae,t,null,a,lt),St.push({event:ae,listeners:De}),te?ae.data=te:(te=e0(a),te!==null&&(ae.data=te)))),(te=XM?qM(t,a):WM(t,a))&&(ae=tc($,"onBeforeInput"),0<ae.length&&(De=new Km("onBeforeInput","beforeinput",null,a,lt),St.push({event:De,listeners:ae}),De.data=te)),Xy(St,t,$,a,lt)}X_(St,n)})}function fl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function tc(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=Lo(t,a),u!=null&&r.unshift(fl(t,u,c)),u=Lo(t,n),u!=null&&r.push(fl(t,u,c))),t.tag===3)return r;t=t.return}return[]}function Zy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function W_(t,n,a,r,u){for(var c=n._reactName,g=[];a!==null&&a!==r;){var A=a,I=A.alternate,$=A.stateNode;if(A=A.tag,I!==null&&I===r)break;A!==5&&A!==26&&A!==27||$===null||(I=$,u?($=Lo(a,c),$!=null&&g.unshift(fl(a,$,I))):u||($=Lo(a,c),$!=null&&g.push(fl(a,$,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var Ky=/\r\n?/g,Qy=/\u0000|\uFFFD/g;function Y_(t){return(typeof t=="string"?t:""+t).replace(Ky,`
`).replace(Qy,"")}function Z_(t,n){return n=Y_(n),Y_(t)===n}function Qe(t,n,a,r,u,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||pr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&pr(t,""+r);else return;break;case"className":Mi(t,"class",r);break;case"tabIndex":Mi(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Mi(t,a,r);break;case"style":km(t,r,c);return;case"data":if(n!=="object"){Mi(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Zl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Qe(t,n,"name",u.name,u,null),Qe(t,n,"formEncType",u.formEncType,u,null),Qe(t,n,"formMethod",u.formMethod,u,null),Qe(t,n,"formTarget",u.formTarget,u,null)):(Qe(t,n,"encType",u.encType,u,null),Qe(t,n,"method",u.method,u,null),Qe(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Zl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=ji);return;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Zl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),ui(t,"popover",r);break;case"xlinkActuate":pe(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":pe(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":pe(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":pe(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":pe(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":pe(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":pe(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":pe(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":pe(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ui(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=mM.get(a)||a,ui(t,a,r);else return}se=!0}function ud(t,n,a,r,u,c){switch(a){case"style":km(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")pr(t,r);else if(typeof r=="number"||typeof r=="bigint")pr(t,""+r);else return;break;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"onClick":r!=null&&(t.onclick=ji);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ye.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Un]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,u);break t}se=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):ui(t,a,r)}return}se=!0}function zn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var r=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var g=a[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Qe(t,n,c,g,a,null)}}u&&Qe(t,n,"srcSet",a.srcSet,a,null),r&&Qe(t,n,"src",a.src,a,null);return;case"input":Ae("invalid",t);var A=c=g=u=null,I=null,$=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":u=lt;break;case"type":g=lt;break;case"checked":I=lt;break;case"defaultChecked":$=lt;break;case"value":c=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Qe(t,n,r,lt,a,null)}}Bm(t,c,A,I,$,g,u,!1);return;case"select":Ae("invalid",t),r=g=c=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":c=A;break;case"defaultValue":g=A;break;case"multiple":r=A;default:Qe(t,n,u,A,a,null)}n=c,a=g,t.multiple=!!r,n!=null?dr(t,!!r,n,!1):a!=null&&dr(t,!!r,a,!0);return;case"textarea":Ae("invalid",t),c=u=r=null;for(g in a)if(a.hasOwnProperty(g)&&(A=a[g],A!=null))switch(g){case"value":r=A;break;case"defaultValue":u=A;break;case"children":c=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Qe(t,n,g,A,a,null)}Gm(t,r,u,c);return;case"option":for(I in a)a.hasOwnProperty(I)&&(r=a[I],r!=null)&&(I==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Qe(t,n,I,r,a,null));return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(r=0;r<cl.length;r++)Ae(cl[r],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(r=a[$],r!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Qe(t,n,$,r,a,null)}return;default:if(ff(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&ud(t,n,lt,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&Qe(t,n,A,r,a,null))}var Jy={};function jy(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,g=null,A=null,I=null,$=null,lt=null;for(rt in a){var St=a[rt];if(a.hasOwnProperty(rt)&&St!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":I=St;default:r.hasOwnProperty(rt)||Qe(t,n,rt,null,r,St)}}for(var K in r){var rt=r[K];if(St=a[K],r.hasOwnProperty(K)&&(rt!=null||St!=null))switch(K){case"type":rt!==St&&(se=!0),c=rt;break;case"name":rt!==St&&(se=!0),u=rt;break;case"checked":rt!==St&&(se=!0),$=rt;break;case"defaultChecked":rt!==St&&(se=!0),lt=rt;break;case"value":rt!==St&&(se=!0),g=rt;break;case"defaultValue":rt!==St&&(se=!0),A=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:rt!==St&&Qe(t,n,K,rt,r,St)}}uf(t,g,A,I,$,lt,c,u);return;case"select":rt=g=A=K=null;for(c in a)if(I=a[c],a.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":rt=I;default:r.hasOwnProperty(c)||Qe(t,n,c,null,r,I)}for(u in r)if(c=r[u],I=a[u],r.hasOwnProperty(u)&&(c!=null||I!=null))switch(u){case"value":c!==I&&(se=!0),K=c;break;case"defaultValue":c!==I&&(se=!0),A=c;break;case"multiple":c!==I&&(se=!0),g=c;default:c!==I&&Qe(t,n,u,c,r,I)}n=A,a=g,r=rt,K!=null?dr(t,!!a,K,!1):!!r!=!!a&&(n!=null?dr(t,!!a,n,!0):dr(t,!!a,a?[]:"",!1));return;case"textarea":rt=K=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Qe(t,n,A,null,r,u)}for(g in r)if(u=r[g],c=a[g],r.hasOwnProperty(g)&&(u!=null||c!=null))switch(g){case"value":u!==c&&(se=!0),K=u;break;case"defaultValue":u!==c&&(se=!0),rt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==c&&Qe(t,n,g,u,r,c)}Hm(t,K,rt);return;case"option":for(var Bt in a)K=a[Bt],a.hasOwnProperty(Bt)&&K!=null&&!r.hasOwnProperty(Bt)&&(Bt==="selected"?t.selected=!1:Qe(t,n,Bt,null,r,K));for(I in r)K=r[I],rt=a[I],r.hasOwnProperty(I)&&K!==rt&&(K!=null||rt!=null)&&(I==="selected"?(K!==rt&&(se=!0),t.selected=K&&typeof K!="function"&&typeof K!="symbol"):Qe(t,n,I,K,r,rt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)K=a[Kt],a.hasOwnProperty(Kt)&&K!=null&&!r.hasOwnProperty(Kt)&&Qe(t,n,Kt,null,r,K);for($ in r)if(K=r[$],rt=a[$],r.hasOwnProperty($)&&K!==rt&&(K!=null||rt!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(s(137,n));break;default:Qe(t,n,$,K,r,rt)}return;default:if(ff(n)){for(var _e in a)K=a[_e],a.hasOwnProperty(_e)&&K!==void 0&&!r.hasOwnProperty(_e)&&ud(t,n,_e,void 0,r,K);for(lt in r)K=r[lt],rt=a[lt],!r.hasOwnProperty(lt)||K===rt||K===void 0&&rt===void 0||ud(t,n,lt,K,r,rt);return}}for(var J in a)K=a[J],a.hasOwnProperty(J)&&K!=null&&!r.hasOwnProperty(J)&&Qe(t,n,J,null,r,K);for(St in r)K=r[St],rt=a[St],!r.hasOwnProperty(St)||K===rt||K==null&&rt==null||Qe(t,n,St,K,r,rt)}function K_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function $y(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],c=u.transferSize,g=u.initiatorType,A=u.duration;if(c&&A&&K_(g)){for(g=0,A=u.responseEnd,r+=1;r<a.length;r++){var I=a[r],$=I.startTime;if($>A)break;var lt=I.transferSize,St=I.initiatorType;lt&&K_(St)&&(I=I.responseEnd,g+=lt*(I<A?1:(A-$)/(I-$)))}if(--r,n+=8*(c+g)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var cd=null,fd=null;function hl(t){return t.nodeType===9?t:t.ownerDocument}function Q_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function J_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function j_(t,n,a,r){return a=hl(a).createElement(t),a[En]=r,a[Un]=n,zn(a,t,n),Ft(a),a}function hd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var dd=null;function tE(){var t=window.event;return t&&t.type==="popstate"?t===dd?!1:(dd=t,!0):(dd=null,!1)}var pd=typeof setTimeout=="function"?setTimeout:void 0,eE=typeof clearTimeout=="function"?clearTimeout:void 0,$_=typeof Promise=="function"?Promise:void 0,tv=typeof requestAnimationFrame=="function"?requestAnimationFrame:pd,nE=typeof queueMicrotask=="function"?queueMicrotask:typeof $_<"u"?function(t){return $_.resolve(null).then(t).catch(iE)}:pd;function iE(t){setTimeout(function(){throw t})}function ps(t){return t==="head"}function ev(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Jr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")yd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,yd(a);for(var c=a.firstChild;c;){var g=c.nextSibling,A=c.nodeName;c[Ct]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=g}}else a==="body"&&yd(t.ownerDocument.body);a=u}while(a);Jr(n)}function nv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function iv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function av(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function aE(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function md(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return aE(n,a,t)}function sE(t){return t.documentElement.clientHeight}function rE(t){this.addEventListener("load",t),this.addEventListener("error",t)}function oE(t,n,a,r,u,c,g,A,I){var $=n.nodeType===9?n:n.ownerDocument;try{var lt=$.startViewTransition({update:function(){var K=$.defaultView,rt=K.navigation&&K.navigation.transition,Bt=$.fonts.status;r();var Kt=[];if(Bt==="loaded"&&(sE($),$.fonts.status==="loading"&&Kt.push($.fonts.ready)),Bt=Kt.length,t!==null)for(var _e=t.suspenseyImages,J=0,X=0;X<_e.length;X++){var it=_e[X];if(!it.complete){var vt=it.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<K.innerHeight&&vt.left<K.innerWidth){if(J+=bv(it),J>ic){Kt.length=Bt;break}it=new Promise(rE.bind(it)),Kt.push(it)}}}if(0<Kt.length)return K=Promise.race([Promise.all(Kt),new Promise(function(Wt){return setTimeout(Wt,500)})]).then(u,u),(rt?Promise.allSettled([rt.finished,K]):K).then(c,c);if(u(),rt)return rt.finished.then(c,c);c()},types:a});$.__reactViewTransition=lt;var St=[];return lt.ready.then(function(){for(var K=$.documentElement.getAnimations({subtree:!0}),rt=0;rt<K.length;rt++){var Bt=K[rt],Kt=Bt.effect,_e=Kt.pseudoElement;if(_e!=null&&_e.startsWith("::view-transition")){St.push(Bt),Bt=Kt.getKeyframes();for(var J=_e=void 0,X=!0,it=0;it<Bt.length;it++){var vt=Bt[it],Wt=vt.width;if(_e===void 0)_e=Wt;else if(_e!==Wt){X=!1;break}if(Wt=vt.height,J===void 0)J=Wt;else if(J!==Wt){X=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}X&&_e!==void 0&&J!==void 0&&(Kt.setKeyframes(Bt),X=getComputedStyle(Kt.target,Kt.pseudoElement),X.width!==_e||X.height!==J)&&(X=Bt[0],X.width=_e,X.height=J,X=Bt[Bt.length-1],X.width=_e,X.height=J,Kt.setKeyframes(Bt))}}g()},function(K){$.__reactViewTransition===lt&&($.__reactViewTransition=null);try{typeof K=="object"&&K!==null&&K.name==="InvalidStateError"&&(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null),K!==null&&I(K)}finally{r(),u(),g()}}),lt.finished.finally(function(){for(var K=0;K<St.length;K++)St[K].cancel();$.__reactViewTransition===lt&&($.__reactViewTransition=null),A()}),lt}catch{return r(),u(),g(),null}}function js(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}js.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:x({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},js.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[u])}return r},js.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function sv(t){return{name:t,group:new js("group",t),imagePair:new js("image-pair",t),old:new js("old",t),new:new js("new",t)}}function gi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(ov(c,t,n,a)===-1){var g=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(u=g.removeEventListener.bind(g,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=qr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:u}),_(this._fragmentFiber.child,!1,lE,t,A,r)}this._eventListeners=c}};function lE(t,n,a,r){return M(t).addEventListener(n,a,r),!1}gi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=ov(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var c=u.cleanup;u=qr(u.optionsOrUseCapture),_(this._fragmentFiber.child,!1,uE,t,a,u),r.splice(n,1),c!==null&&c()}};function uE(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function qr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function rv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function ov(t,n,a,r){if(t.length===0)return-1;r=rv(r);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&rv(c.optionsOrUseCapture)===r)return u}return-1}gi.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];r.addEventListener(c.type,c.attachedListener,qr(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],r.removeEventListener(c.type,c.attachedListener,qr(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},gi.prototype.focus=function(t){_(this._fragmentFiber.child,!0,lv,t,void 0,void 0)};function lv(t,n){return t.tag===6?!1:(t=M(t),ME(t,n))}gi.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,gd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!lv(n[a],t);a--);};function gd(t,n){return n.push(t),!1}gi.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=M(t),t=hl(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,cE,t,void 0,void 0))};function cE(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,fE,t,void 0,void 0)};function fE(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}gi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,hE,t,void 0,void 0);for(var a=n=0;a<Vi.length;a++){var r=Vi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Vi[n++]=r}Vi.length=n}};function hE(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Vi=[],_d=!1;function dE(t,n,a){Vi.push({fragmentInstance:t,observer:n,instance:a}),_d||(_d=!0,yE(function(){_d=!1;var r=Vi;Vi=[];for(var u=0;u<r.length;u++){var c=r[u];c.observer.unobserve(c.instance)}}))}gi.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,pE,t,void 0,void 0),t};function pE(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}gi.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},gi.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,gd,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var c=E(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),A=u.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&u===t||I||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||mE(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function mE(t,n,a,r,u){var c=zt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=S(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=U(a,c,N),n===null?n=!1:(_(n,!0,F,c,a),c=y,y=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=U(r,c,N),n===null?n=!1:(_(n,!0,P,c,r),c=y,L=y=null,n=c!==null)),n):!1}function uv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];_(this._fragmentFiber.child,!1,gd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),uv(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),uv(u,a)):M(u).scrollIntoView(t),r+=a?-1:1}};function gE(t,n){return t=M(t),cv(t,n),!1}function cv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function fv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,qr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var g=0,A=0;A<Vi.length;A++){var I=Vi[A];(I.fragmentInstance!==n||I.observer!==c||I.instance!==t)&&(Vi[g++]=I)}Vi.length=g,c.observe(t)}),cv(t,n))}function _E(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,qr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?dE(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function vd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":vd(a),wt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function vE(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ct])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Di(t.nextSibling),t===null)break}return null}function SE(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Di(t.nextSibling),t===null))return null;return t}function hv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Di(t.nextSibling),t===null))return null;return t}function Sd(t){return t.data==="$?"||t.data==="$~"}function xd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function xE(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Di(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Md=null;function dv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Di(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function pv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function ME(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function yE(t){tv(function(){tv(function(n){return t(n)})})}function mv(t,n,a){switch(n=hl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function gv(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Qe(t,n,r,null,Jy,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ji&&(t.onclick=null),wt(t)}function yd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);wt(t)}var Ni=new Map,_v=new Set;function dl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ua=Pt.d;Pt.d={f:EE,r:TE,D:bE,C:AE,L:RE,m:CE,X:DE,S:wE,M:NE};function EE(){var t=Ua.f(),n=Zu();return t||n}function TE(t){var n=Yt(t);n!==null&&n.tag===5&&n.type==="form"?Sg(n):Ua.r(t)}var Wr=typeof document>"u"?null:document;function vv(t,n,a){var r=Wr;if(r&&typeof n=="string"&&n){var u=Ei(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),_v.has(u)||(_v.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),zn(n,"link",t),Ft(n),r.head.appendChild(n)))}}function bE(t){Ua.D(t),vv("dns-prefetch",t,null)}function AE(t,n){Ua.C(t,n),vv("preconnect",t,n)}function RE(t,n,a){Ua.L(t,n,a);var r=Wr;if(r&&t&&n){var u='link[rel="preload"][as="'+Ei(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Ei(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Ei(a.imageSizes)+'"]')):u+='[href="'+Ei(t)+'"]';var c=u;switch(n){case"style":c=Yr(t);break;case"script":c=Zr(t)}if(!(Ni.has(c)||(t=x({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ni.set(c,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(pl(c))||n==="script"&&r.querySelector(ml(c))))){var g=r.createElement("link");zn(g,"link",t),n==="style"&&(g[Xt]=!0,g.onload=g.onerror=function(){xe(g)}),Ft(g),r.head.appendChild(g)}}}function CE(t,n){Ua.m(t,n);var a=Wr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Ei(r)+'"][href="'+Ei(t)+'"]',c=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Zr(t)}if(!Ni.has(c)&&(t=x({rel:"modulepreload",href:t},n),Ni.set(c,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ml(c)))return}r=a.createElement("link"),zn(r,"link",t),Ft(r),a.head.appendChild(r)}}}function wE(t,n,a){Ua.S(t,n,a);var r=Wr;if(r&&t){var u=de(r).hoistableStyles,c=Yr(t);n=n||"default";var g=u.get(c);if(!g){var A={loading:0,preload:null};if(g=r.querySelector(pl(c)))A.loading=5;else{t=x({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ni.get(c))&&Ed(t,a);var I=g=r.createElement("link");Ft(I),zn(I,"link",t),I._p=new Promise(function($,lt){I.onload=$,I.onerror=lt}),I.addEventListener("load",function(){A.loading|=1}),I.addEventListener("error",function(){A.loading|=2}),A.loading|=4,ec(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:A},u.set(c,g)}}}function DE(t,n){Ua.X(t,n);var a=Wr;if(a&&t){var r=de(a).hoistableScripts,u=Zr(t),c=r.get(u);c||(c=a.querySelector(ml(u)),c||(t=x({src:t,async:!0},n),(n=Ni.get(u))&&Td(t,n),c=a.createElement("script"),Ft(c),zn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function NE(t,n){Ua.M(t,n);var a=Wr;if(a&&t){var r=de(a).hoistableScripts,u=Zr(t),c=r.get(u);c||(c=a.querySelector(ml(u)),c||(t=x({src:t,async:!0,type:"module"},n),(n=Ni.get(u))&&Td(t,n),c=a.createElement("script"),Ft(c),zn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function Sv(t,n,a,r){var u=(u=qe.current)?dl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Yr(a.href),n=de(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Yr(a.href);var c=de(u).hoistableStyles,g=c.get(t);if(g||(u=u.ownerDocument||u,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=u.querySelector(pl(t)))?c._p||(g.instance=c,g.state.loading=5):(c=Ni.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ni.set(t,c)),LE(u,t,c,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Zr(a),n=de(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Yr(t){return'href="'+Ei(t)+'"'}function pl(t){return'link[rel="stylesheet"]['+t+"]"}function xv(t){return x({},t,{"data-precedence":t.precedence,precedence:null})}function LE(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Xt]=!0,n.onload=n.onerror=xe.bind(null,n),zn(n,"link",a),Ft(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Zr(t){return'[src="'+Ei(t)+'"]'}function ml(t){return"script[async]"+t}function Mv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+Ei(a.href)+'"]');if(r)return n.instance=r,Ft(r),r;var u=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ft(r),zn(r,"style",u),ec(r,a.precedence,t),n.instance=r;case"stylesheet":u=Yr(a.href);var c=t.querySelector(pl(u));if(c)return n.state.loading|=4,n.instance=c,Ft(c),c;r=xv(a),(u=Ni.get(u))&&Ed(r,u),c=(t.ownerDocument||t).createElement("link"),Ft(c);var g=c;return g._p=new Promise(function(A,I){g.onload=A,g.onerror=I}),zn(c,"link",r),n.state.loading|=4,ec(c,a.precedence,t),n.instance=c;case"script":return c=Zr(a.src),(u=t.querySelector(ml(c)))?(n.instance=u,Ft(u),u):(r=a,(u=Ni.get(c))&&(r=x({},a),Td(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ft(u),zn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,ec(r,a.precedence,t));return n.instance}function ec(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,c=u,g=0;g<r.length;g++){var A=r[g];if(A.dataset.precedence===n)c=A;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Ed(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Td(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var nc=null;function yv(t,n,a){if(nc===null){var r=new Map,u=nc=new Map;u.set(a,r)}else u=nc,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Ct]||c[En]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=t+g;var A=r.get(g);A?A.push(c):r.set(g,[c])}}return r}function bd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function UE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Ev(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Tv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function bv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Av(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=bv(n),t.suspenseyImages.push(n)),t=IE.bind(t),n.decode().then(t,t))}function OE(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Yr(r.href),c=n.querySelector(pl(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=gl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Ft(c);return}c=n.ownerDocument||n,r=xv(r),(u=Ni.get(u))&&Ed(r,u),c=c.createElement("link"),Ft(c);var g=c;g._p=new Promise(function(A,I){g.onload=A,g.onerror=I}),zn(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=gl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var ic=0;function PE(t,n){return t.stylesheets&&t.count===0&&sc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&sc(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&ic===0&&(ic=62500*$y());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&sc(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>ic?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function Rv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)sc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function gl(){this.count--,Rv(this)}function IE(){this.imgCount--,Rv(this)}var ac=null;function sc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ac=new Map,n.forEach(FE,t),ac=null,gl.call(t))}function FE(t,n){if(!(n.state.loading&4)){var a=ac.get(t);if(a)var r=a.get(null);else{a=new Map,ac.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var g=u[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),r=g)}r&&a.set(null,r)}u=n.instance,g=u.getAttribute("data-precedence"),c=a.get(g)||r,c===r&&a.set(null,u),a.set(g,u),this.count++,r=gl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Kr={$$typeof:j,Provider:null,Consumer:null,_currentValue:fe,_currentValue2:fe,_threadCount:0};function zE(t,n,a,r,u,c,g,A,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=cr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=cr(0),this.hiddenUpdates=cr(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function Cv(t,n,a,r,u,c,g,A,I,$,lt,St){return t=new zE(t,n,a,g,I,$,lt,St,A),n=1,c===!0&&(n|=24),c=$n(3,null,null,n),t.current=c,c.stateNode=t,n=Hf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Xf(c),t}function wv(t){return t?(t=Mr,t):Mr}function Dv(t,n,a,r,u,c){u=wv(u),r.context===null?r.context=u:r.pendingContext=u,r=ns(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=is(t,r,n),a!==null&&(ii(a,t,n),Yo(a,t,n))}function Nv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Ad(t,n){Nv(t,n),(t=t.alternate)&&Nv(t,n)}function Lv(t){if(t.tag===13||t.tag===31){var n=Ps(t,67108864);n!==null&&ii(n,t,67108864),Ad(t,67108864)}}function Uv(t){if(t.tag===13||t.tag===31){var n=mi();n=Do(n);var a=Ps(t,n);a!==null&&ii(a,t,n),Ad(t,n)}}var Qr=!0;function BE(t,n,a,r){var u=mt.T;mt.T=null;var c=Pt.p;try{Pt.p=2,Rd(t,n,a,r)}finally{Pt.p=c,mt.T=u}}function HE(t,n,a,r){var u=mt.T;mt.T=null;var c=Pt.p;try{Pt.p=8,Rd(t,n,a,r)}finally{Pt.p=c,mt.T=u}}function Rd(t,n,a,r){if(Qr){var u=Cd(r);if(u===null)ld(t,n,r,rc,a),Pv(t,r);else if(VE(u,t,n,a,r))r.stopPropagation();else if(Pv(t,r),n&4&&-1<GE.indexOf(t)){for(;u!==null;){var c=Yt(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Pi(c.pendingLanes);if(g!==0){var A=c;for(A.pendingLanes|=2,A.entangledLanes|=2;g;){var I=1<<31-qt(g);A.entanglements[1]|=I,g&=~I}la(c),(Ve&6)===0&&(qu=ht()+500,ul(0))}}break;case 31:case 13:A=Ps(c,2),A!==null&&ii(A,c,2),Zu(),Ad(c,2)}if(c=Cd(r),c===null&&ld(t,n,r,rc,a),c===u)break;u=c}u!==null&&r.stopPropagation()}else ld(t,n,r,null,a)}}function Cd(t){return t=df(t),wd(t)}var rc=null;function wd(t){if(rc=null,t=zt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return rc=t,null}function Ov(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gt()){case Nt:return 2;case H:return 8;case pt:case dt:return 32;case Lt:return 268435456;default:return 32}default:return 32}}var Dd=!1,ms=null,gs=null,_s=null,_l=new Map,vl=new Map,vs=[],GE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Pv(t,n){switch(t){case"focusin":case"focusout":ms=null;break;case"dragenter":case"dragleave":gs=null;break;case"mouseover":case"mouseout":_s=null;break;case"pointerover":case"pointerout":_l.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":vl.delete(n.pointerId)}}function Sl(t,n,a,r,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[u]},n!==null&&(n=Yt(n),n!==null&&Lv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function VE(t,n,a,r,u){switch(n){case"focusin":return ms=Sl(ms,t,n,a,r,u),!0;case"dragenter":return gs=Sl(gs,t,n,a,r,u),!0;case"mouseover":return _s=Sl(_s,t,n,a,r,u),!0;case"pointerover":var c=u.pointerId;return _l.set(c,Sl(_l.get(c)||null,t,n,a,r,u)),!0;case"gotpointercapture":return c=u.pointerId,vl.set(c,Sl(vl.get(c)||null,t,n,a,r,u)),!0}return!1}function Iv(t){var n=zt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Wl(t.priority,function(){Uv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Wl(t.priority,function(){Uv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function oc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);hf=r,a.target.dispatchEvent(r),hf=null}else return n=Yt(a),n!==null&&Lv(n),t.blockedOn=a,!1;n.shift()}return!0}function Fv(t,n,a){oc(t)&&a.delete(n)}function kE(){Dd=!1,ms!==null&&oc(ms)&&(ms=null),gs!==null&&oc(gs)&&(gs=null),_s!==null&&oc(_s)&&(_s=null),_l.forEach(Fv),vl.forEach(Fv)}function lc(t,n){t.blockedOn===n&&(t.blockedOn=null,Dd||(Dd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,kE)))}var uc=null;function zv(t){uc!==t&&(uc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){uc===t&&(uc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(wd(r||a)===null)continue;break}var c=Yt(a);c!==null&&(t.splice(n,3),n-=3,fh(c,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Jr(t){function n(I){return lc(I,t)}ms!==null&&lc(ms,t),gs!==null&&lc(gs,t),_s!==null&&lc(_s,t),_l.forEach(n),vl.forEach(n);for(var a=0;a<vs.length;a++){var r=vs[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<vs.length&&(a=vs[0],a.blockedOn===null);)Iv(a),a.blockedOn===null&&vs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],c=a[r+1],g=u[Un]||null;if(typeof c=="function")g||zv(a);else if(g){var A=null;if(c&&c.hasAttribute("formAction")){if(u=c,g=c[Un]||null)A=g.formAction;else if(wd(u)!==null)continue}else A=g.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),zv(a)}}}function Bv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return u=g})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Nd(t){this._internalRoot=t}cc.prototype.render=Nd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=mi();Dv(a,r,t,n,null,null)},cc.prototype.unmount=Nd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Dv(t.current,2,null,t,null,null),Zu(),n[R]=null}};function cc(t){this._internalRoot=t}cc.prototype.unstable_scheduleHydration=function(t){if(t){var n=No();t={blockedOn:null,target:t,priority:n};for(var a=0;a<vs.length&&n!==0&&n<vs[a].priority;a++);vs.splice(a,0,t),a===0&&Iv(t)}};var Hv=e.version;if(Hv!=="19.3.1")throw Error(s(527,Hv,"19.3.1"));Pt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var XE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fc.isDisabled&&fc.supportsFiber)try{Qt=fc.inject(XE),ne=fc}catch{}}return Ml.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=wg,c=Dg,g=Ng;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Cv(t,1,!1,null,null,a,r,null,u,c,g,Bv),t[R]=n.current,od(t),new Nd(n)},Ml.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",c=wg,g=Dg,A=Ng,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Cv(t,1,!0,n,a??null,r,u,I,c,g,A,Bv),n.context=wv(null),a=n.current,r=mi(),r=Do(r),u=ns(r),u.callback=null,is(a,u,r),a=r,n.current.lanes=a,Wa(n,a),la(n),t[R]=n.current,od(t),new cc(n)},Ml.version="19.3.1",Ml}var Qv;function tT(){if(Qv)return Od.exports;Qv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Od.exports=$E(),Od.exports}var eT=tT();const Sm="187",_o={ROTATE:0,DOLLY:1,PAN:2},po={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nT=0,Jv=1,iT=2,Hc=1,aT=2,Cl=3,sr=0,ri=1,ha=2,vo=0,Ll=1,Sp=2,jv=3,$v=4,fx=5,ar=100,sT=101,rT=102,oT=103,lT=104,uT=200,xp=201,cT=202,fT=203,hx=204,Kc=205,hT=206,dT=207,pT=208,mT=209,gT=210,_T=211,vT=212,ST=213,xT=214,Mp=0,yp=1,Ep=2,Pl=3,Tp=4,bp=5,Ap=6,Rp=7,dx=0,MT=1,yT=2,Va=0,px=1,mx=2,gx=3,_x=4,vx=5,Sx=6,xx=7,Mx=300,xo=301,Il=302,zd=303,Bd=304,Cp=1e3,Ki=1001,wp=1002,Gn=1003,ET=1004,hc=1005,Qn=1006,Hd=1007,Ga=1008,Si=1009,yx=1010,Ex=1011,Fl=1012,xm=1013,ga=1014,da=1015,_a=1016,Mm=1017,ym=1018,Mo=1020,Tx=35902,bx=35899,Ax=1021,Rx=1022,pa=1023,Cs=1026,As=1027,Em=1028,Tm=1029,rr=1030,bm=1031,Am=1033,Gc=33776,Vc=33777,kc=33778,Xc=33779,Dp=35840,Np=35841,Lp=35842,Up=35843,Op=36196,Pp=37492,Ip=37496,Fp=37488,zp=37489,Qc=37490,Bp=37491,Hp=37808,Gp=37809,Vp=37810,kp=37811,Xp=37812,qp=37813,Wp=37814,Yp=37815,Zp=37816,Kp=37817,Qp=37818,Jp=37819,jp=37820,$p=37821,tm=36492,em=36494,nm=36495,im=36283,am=36284,Jc=36285,sm=36286,TT=3200,tS=0,bT=1,Ha="",Ui="srgb",jc="srgb-linear",$c="linear",Je="srgb",Gd=7680,AT=519,RT=512,CT=513,wT=514,Cx=515,DT=516,NT=517,wx=518,Dx=519,Nx=35044,eS="300 es",Qi=2e3,tf=2001;function LT(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function ef(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function UT(){const o=ef("canvas");return o.style.display="block",o}const nS={};function iS(...o){const e="THREE."+o.shift();console.log(e,...o)}function Lx(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function oe(...o){o=Lx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function ke(...o){o=Lx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function qc(...o){const e=o.join(" ");e in nS||(nS[e]=!0,oe(...o))}function OT(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const PT={[Mp]:Mp,[Ep]:Ap,[Tp]:Tp,[Pl]:bp,[yp]:yp,[Ap]:Ep,[Rp]:Rp,[bp]:Pl};class Ds{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let aS=1234567;const Ul=Math.PI/180,zl=180/Math.PI;function bo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(kn[o&255]+kn[o>>8&255]+kn[o>>16&255]+kn[o>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[i&63|128]+kn[i>>8&255]+"-"+kn[i>>16&255]+kn[i>>24&255]+kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]).toLowerCase()}function Ee(o,e,i){return Math.max(e,Math.min(i,o))}function Rm(o,e){return(o%e+e)%e}function IT(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function FT(o,e,i){return o!==e?(i-o)/(e-o):0}function Ol(o,e,i){return(1-i)*o+i*e}function zT(o,e,i,s){return Ol(o,e,1-Math.exp(-i*s))}function BT(o,e=1){return e-Math.abs(Rm(o,e*2)-e)}function HT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function GT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function VT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function kT(o,e){return o+Math.random()*(e-o)}function XT(o){return o*(.5-Math.random())}function qT(o){o!==void 0&&(aS=o);let e=aS+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function WT(o){return o*Ul}function YT(o){return o*zl}function ZT(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function KT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Ux(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function QT(o,e,i,s,l){const f=Math.cos,h=Math.sin,d=f(i/2),m=h(i/2),p=f((e+s)/2),v=h((e+s)/2),_=f((e-s)/2),S=h((e-s)/2),E=f((s-e)/2),b=h((s-e)/2);switch(l){case"XYX":o.set(d*v,m*_,m*S,d*p);break;case"YZY":o.set(m*S,d*v,m*_,d*p);break;case"ZXZ":o.set(m*_,m*S,d*v,d*p);break;case"XZX":o.set(d*v,m*b,m*E,d*p);break;case"YXY":o.set(m*E,d*v,m*b,d*p);break;case"ZYZ":o.set(m*b,m*E,d*v,d*p);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Cm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ox(o,e){if(e.constructor===Float32Array)return o;const i=Cm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function Px(o,e){if(e.constructor===Float32Array)return o;const i=Cm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const rm={DEG2RAD:Ul,RAD2DEG:zl,generateUUID:bo,clamp:Ee,euclideanModulo:Rm,mapLinear:IT,inverseLerp:FT,lerp:Ol,damp:zT,pingpong:BT,smoothstep:HT,smootherstep:GT,randInt:VT,randFloat:kT,randFloatSpread:XT,seededRandom:qT,degToRad:WT,radToDeg:YT,isPowerOfTwo:ZT,ceilPowerOfTwo:KT,floorPowerOfTwo:Ux,setQuaternionFromProperEuler:QT,normalize:Px,denormalize:Ox},Pm=class Pm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ee(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*l+e.x,this.y=f*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pm.prototype.isVector2=!0;let ve=Pm;class xi{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,h,d){let m=s[l+0],p=s[l+1],v=s[l+2],_=s[l+3],S=f[h+0],E=f[h+1],b=f[h+2],D=f[h+3];if(_!==D||m!==S||p!==E||v!==b){let M=m*S+p*E+v*b+_*D;M<0&&(S=-S,E=-E,b=-b,D=-D,M=-M);let y=1-d;if(M<.9995){const L=Math.acos(M),F=Math.sin(L);y=Math.sin(y*L)/F,d=Math.sin(d*L)/F,m=m*y+S*d,p=p*y+E*d,v=v*y+b*d,_=_*y+D*d}else{m=m*y+S*d,p=p*y+E*d,v=v*y+b*d,_=_*y+D*d;const L=1/Math.sqrt(m*m+p*p+v*v+_*_);m*=L,p*=L,v*=L,_*=L}}e[i]=m,e[i+1]=p,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,s,l,f,h){const d=s[l],m=s[l+1],p=s[l+2],v=s[l+3],_=f[h],S=f[h+1],E=f[h+2],b=f[h+3];return e[i]=d*b+v*_+m*E-p*S,e[i+1]=m*b+v*S+p*_-d*E,e[i+2]=p*b+v*E+d*S-m*_,e[i+3]=v*b-d*_-m*S-p*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,m=Math.sin,p=d(s/2),v=d(l/2),_=d(f/2),S=m(s/2),E=m(l/2),b=m(f/2);switch(h){case"XYZ":this._x=S*v*_+p*E*b,this._y=p*E*_-S*v*b,this._z=p*v*b+S*E*_,this._w=p*v*_-S*E*b;break;case"YXZ":this._x=S*v*_+p*E*b,this._y=p*E*_-S*v*b,this._z=p*v*b-S*E*_,this._w=p*v*_+S*E*b;break;case"ZXY":this._x=S*v*_-p*E*b,this._y=p*E*_+S*v*b,this._z=p*v*b+S*E*_,this._w=p*v*_-S*E*b;break;case"ZYX":this._x=S*v*_-p*E*b,this._y=p*E*_+S*v*b,this._z=p*v*b-S*E*_,this._w=p*v*_+S*E*b;break;case"YZX":this._x=S*v*_+p*E*b,this._y=p*E*_+S*v*b,this._z=p*v*b-S*E*_,this._w=p*v*_-S*E*b;break;case"XZY":this._x=S*v*_-p*E*b,this._y=p*E*_-S*v*b,this._z=p*v*b+S*E*_,this._w=p*v*_+S*E*b;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],h=i[1],d=i[5],m=i[9],p=i[2],v=i[6],_=i[10],S=s+d+_;if(S>0){const E=.5/Math.sqrt(S+1);this._w=.25/E,this._x=(v-m)*E,this._y=(f-p)*E,this._z=(h-l)*E}else if(s>d&&s>_){const E=2*Math.sqrt(1+s-d-_);this._w=(v-m)/E,this._x=.25*E,this._y=(l+h)/E,this._z=(f+p)/E}else if(d>_){const E=2*Math.sqrt(1+d-s-_);this._w=(f-p)/E,this._x=(l+h)/E,this._y=.25*E,this._z=(m+v)/E}else{const E=2*Math.sqrt(1+_-s-d);this._w=(h-l)/E,this._x=(f+p)/E,this._y=(m+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,h=e._w,d=i._x,m=i._y,p=i._z,v=i._w;return this._x=s*v+h*d+l*p-f*m,this._y=l*v+h*m+f*d-s*p,this._z=f*v+h*p+s*m-l*d,this._w=h*v-s*d-l*m-f*p,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(s=-s,l=-l,f=-f,h=-h,d=-d);let m=1-i;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);m=Math.sin(m*p)/v,i=Math.sin(i*p)/v,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+h*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+h*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Im=class Im{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(sS.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(sS.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,h=e.y,d=e.z,m=e.w,p=2*(h*l-d*s),v=2*(d*i-f*l),_=2*(f*s-h*i);return this.x=i+m*p+h*_-d*v,this.y=s+m*v+d*p-f*_,this.z=l+m*_+f*v-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-f*d,this.y=f*h-s*m,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Vd.copy(this).projectOnVector(e),this.sub(Vd)}reflect(e){return this.sub(Vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ee(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Im.prototype.isVector3=!0;let tt=Im;const Vd=new tt,sS=new xi,Fm=class Fm{constructor(e,i,s,l,f,h,d,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,m,p)}set(e,i,s,l,f,h,d,m,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=m,v[6]=s,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],v=s[4],_=s[7],S=s[2],E=s[5],b=s[8],D=l[0],M=l[3],y=l[6],L=l[1],F=l[4],P=l[7],N=l[2],U=l[5],x=l[8];return f[0]=h*D+d*L+m*N,f[3]=h*M+d*F+m*U,f[6]=h*y+d*P+m*x,f[1]=p*D+v*L+_*N,f[4]=p*M+v*F+_*U,f[7]=p*y+v*P+_*x,f[2]=S*D+E*L+b*N,f[5]=S*M+E*F+b*U,f[8]=S*y+E*P+b*x,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],m=e[6],p=e[7],v=e[8];return i*h*v-i*d*p-s*f*v+s*d*m+l*f*p-l*h*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],m=e[6],p=e[7],v=e[8],_=v*h-d*p,S=d*m-v*f,E=p*f-h*m,b=i*_+s*S+l*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const D=1/b;return e[0]=_*D,e[1]=(l*p-v*s)*D,e[2]=(d*s-l*h)*D,e[3]=S*D,e[4]=(v*i-l*m)*D,e[5]=(l*f-d*i)*D,e[6]=E*D,e[7]=(s*m-p*i)*D,e[8]=(h*i-s*f)*D,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,h,d){const m=Math.cos(f),p=Math.sin(f);return this.set(s*m,s*p,-s*(m*h+p*d)+h+e,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(e,i){return qc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kd.makeScale(e,i)),this}rotate(e){return qc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kd.makeRotation(-e)),this}translate(e,i){return qc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fm.prototype.isMatrix3=!0;let ce=Fm;const kd=new ce,rS=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oS=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function JT(){const o={enabled:!0,workingColorSpace:jc,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Je&&(l.r=ka(l.r),l.g=ka(l.g),l.b=ka(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Je&&(l.r=So(l.r),l.g=So(l.g),l.b=So(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ha?$c:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[jc]:{primaries:e,whitePoint:s,transfer:$c,toXYZ:rS,fromXYZ:oS,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:e,whitePoint:s,transfer:Je,toXYZ:rS,fromXYZ:oS,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),o}const Le=JT();function ka(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function So(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let jr;class jT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{jr===void 0&&(jr=ef("canvas")),jr.width=e.width,jr.height=e.height;const l=jr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=jr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=ef("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=ka(f[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ka(i[s]/255)*255):i[s]=ka(i[s]);return{data:i,width:e.width,height:e.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $T=0;class wm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$T++}),this.uuid=bo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Xd(l[h].image)):f.push(Xd(l[h]))}else f=Xd(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Xd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?jT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}let tb=0;const qd=new tt;class Jn extends Ds{constructor(e=Jn.DEFAULT_IMAGE,i=Jn.DEFAULT_MAPPING,s=Ki,l=Ki,f=Qn,h=Ga,d=pa,m=Si,p=Jn.DEFAULT_ANISOTROPY,v=Ha){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=bo(),this.name="",this.source=new wm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qd).x}get height(){return this.source.getSize(qd).y}get depth(){return this.source.getSize(qd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){oe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){oe(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cp:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case wp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cp:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case wp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Mx;Jn.DEFAULT_ANISOTROPY=1;const zm=class zm{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const m=e.elements,p=m[0],v=m[4],_=m[8],S=m[1],E=m[5],b=m[9],D=m[2],M=m[6],y=m[10];if(Math.abs(v-S)<.01&&Math.abs(_-D)<.01&&Math.abs(b-M)<.01){if(Math.abs(v+S)<.1&&Math.abs(_+D)<.1&&Math.abs(b+M)<.1&&Math.abs(p+E+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const F=(p+1)/2,P=(E+1)/2,N=(y+1)/2,U=(v+S)/4,x=(_+D)/4,C=(b+M)/4;return F>P&&F>N?F<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(F),l=U/s,f=x/s):P>N?P<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(P),s=U/l,f=C/l):N<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(N),s=x/f,l=C/f),this.set(s,l,f,i),this}let L=Math.sqrt((M-b)*(M-b)+(_-D)*(_-D)+(S-v)*(S-v));return Math.abs(L)<.001&&(L=1),this.x=(M-b)/L,this.y=(_-D)/L,this.z=(S-v)/L,this.w=Math.acos((p+E+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this.w=Ee(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this.w=Ee(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zm.prototype.isVector4=!0;let fn=zm;class eb extends Ds{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new fn(0,0,e,i),this.scissorTest=!1,this.viewport=new fn(0,0,e,i),this.textures=[];const l=s.count;for(let f=0;f<l;f++)this.textures[f]=new Jn({width:e,height:i,depth:s.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new wm(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ma extends eb{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Ix extends Jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nb extends Jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const sf=class sf{constructor(e,i,s,l,f,h,d,m,p,v,_,S,E,b,D,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,m,p,v,_,S,E,b,D,M)}set(e,i,s,l,f,h,d,m,p,v,_,S,E,b,D,M){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=f,y[5]=h,y[9]=d,y[13]=m,y[2]=p,y[6]=v,y[10]=_,y[14]=S,y[3]=E,y[7]=b,y[11]=D,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sf().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/$r.setFromMatrixColumn(e,0).length(),f=1/$r.setFromMatrixColumn(e,1).length(),h=1/$r.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),v=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const S=h*v,E=h*_,b=d*v,D=d*_;i[0]=m*v,i[4]=-m*_,i[8]=p,i[1]=E+b*p,i[5]=S-D*p,i[9]=-d*m,i[2]=D-S*p,i[6]=b+E*p,i[10]=h*m}else if(e.order==="YXZ"){const S=m*v,E=m*_,b=p*v,D=p*_;i[0]=S+D*d,i[4]=b*d-E,i[8]=h*p,i[1]=h*_,i[5]=h*v,i[9]=-d,i[2]=E*d-b,i[6]=D+S*d,i[10]=h*m}else if(e.order==="ZXY"){const S=m*v,E=m*_,b=p*v,D=p*_;i[0]=S-D*d,i[4]=-h*_,i[8]=b+E*d,i[1]=E+b*d,i[5]=h*v,i[9]=D-S*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const S=h*v,E=h*_,b=d*v,D=d*_;i[0]=m*v,i[4]=b*p-E,i[8]=S*p+D,i[1]=m*_,i[5]=D*p+S,i[9]=E*p-b,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const S=h*m,E=h*p,b=d*m,D=d*p;i[0]=m*v,i[4]=D-S*_,i[8]=b*_+E,i[1]=_,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=E*_+b,i[10]=S-D*_}else if(e.order==="XZY"){const S=h*m,E=h*p,b=d*m,D=d*p;i[0]=m*v,i[4]=-_,i[8]=p*v,i[1]=S*_+D,i[5]=h*v,i[9]=E*_-b,i[2]=b*_-E,i[6]=d*v,i[10]=D*_+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ib,e,ab)}lookAt(e,i,s){const l=this.elements;return _i.subVectors(e,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),xs.crossVectors(s,_i),xs.lengthSq()===0&&(Math.abs(s.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),xs.crossVectors(s,_i)),xs.normalize(),dc.crossVectors(_i,xs),l[0]=xs.x,l[4]=dc.x,l[8]=_i.x,l[1]=xs.y,l[5]=dc.y,l[9]=_i.y,l[2]=xs.z,l[6]=dc.z,l[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],v=s[1],_=s[5],S=s[9],E=s[13],b=s[2],D=s[6],M=s[10],y=s[14],L=s[3],F=s[7],P=s[11],N=s[15],U=l[0],x=l[4],C=l[8],Y=l[12],B=l[1],z=l[5],Z=l[9],ot=l[13],G=l[2],j=l[6],q=l[10],V=l[14],ut=l[3],et=l[7],ct=l[11],Mt=l[15];return f[0]=h*U+d*B+m*G+p*ut,f[4]=h*x+d*z+m*j+p*et,f[8]=h*C+d*Z+m*q+p*ct,f[12]=h*Y+d*ot+m*V+p*Mt,f[1]=v*U+_*B+S*G+E*ut,f[5]=v*x+_*z+S*j+E*et,f[9]=v*C+_*Z+S*q+E*ct,f[13]=v*Y+_*ot+S*V+E*Mt,f[2]=b*U+D*B+M*G+y*ut,f[6]=b*x+D*z+M*j+y*et,f[10]=b*C+D*Z+M*q+y*ct,f[14]=b*Y+D*ot+M*V+y*Mt,f[3]=L*U+F*B+P*G+N*ut,f[7]=L*x+F*z+P*j+N*et,f[11]=L*C+F*Z+P*q+N*ct,f[15]=L*Y+F*ot+P*V+N*Mt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],h=e[1],d=e[5],m=e[9],p=e[13],v=e[2],_=e[6],S=e[10],E=e[14],b=e[3],D=e[7],M=e[11],y=e[15],L=m*E-p*S,F=d*E-p*_,P=d*S-m*_,N=h*E-p*v,U=h*S-m*v,x=h*_-d*v;return i*(D*L-M*F+y*P)-s*(b*L-M*N+y*U)+l*(b*F-D*N+y*x)-f*(b*P-D*U+M*x)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[1],h=e[5],d=e[9],m=e[2],p=e[6],v=e[10];return i*(h*v-d*p)-s*(f*v-d*m)+l*(f*p-h*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],m=e[6],p=e[7],v=e[8],_=e[9],S=e[10],E=e[11],b=e[12],D=e[13],M=e[14],y=e[15],L=i*d-s*h,F=i*m-l*h,P=i*p-f*h,N=s*m-l*d,U=s*p-f*d,x=l*p-f*m,C=v*D-_*b,Y=v*M-S*b,B=v*y-E*b,z=_*M-S*D,Z=_*y-E*D,ot=S*y-E*M,G=L*ot-F*Z+P*z+N*B-U*Y+x*C;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/G;return e[0]=(d*ot-m*Z+p*z)*j,e[1]=(l*Z-s*ot-f*z)*j,e[2]=(D*x-M*U+y*N)*j,e[3]=(S*U-_*x-E*N)*j,e[4]=(m*B-h*ot-p*Y)*j,e[5]=(i*ot-l*B+f*Y)*j,e[6]=(M*P-b*x-y*F)*j,e[7]=(v*x-S*P+E*F)*j,e[8]=(h*Z-d*B+p*C)*j,e[9]=(s*B-i*Z-f*C)*j,e[10]=(b*U-D*P+y*L)*j,e[11]=(_*P-v*U-E*L)*j,e[12]=(d*Y-h*z-m*C)*j,e[13]=(i*z-s*Y+l*C)*j,e[14]=(D*F-b*N-M*L)*j,e[15]=(v*N-_*F+S*L)*j,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,h=e.x,d=e.y,m=e.z,p=f*h,v=f*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,v*d+s,v*m-l*h,0,p*m-l*d,v*m+l*h,f*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,h){return this.set(1,s,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,h=i._y,d=i._z,m=i._w,p=f+f,v=h+h,_=d+d,S=f*p,E=f*v,b=f*_,D=h*v,M=h*_,y=d*_,L=m*p,F=m*v,P=m*_,N=s.x,U=s.y,x=s.z;return l[0]=(1-(D+y))*N,l[1]=(E+P)*N,l[2]=(b-F)*N,l[3]=0,l[4]=(E-P)*U,l[5]=(1-(S+y))*U,l[6]=(M+L)*U,l[7]=0,l[8]=(b+F)*x,l[9]=(M-L)*x,l[10]=(1-(S+D))*x,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const f=this.determinantAffine();if(f===0)return s.set(1,1,1),i.identity(),this;let h=$r.set(l[0],l[1],l[2]).length();const d=$r.set(l[4],l[5],l[6]).length(),m=$r.set(l[8],l[9],l[10]).length();f<0&&(h=-h),ki.copy(this);const p=1/h,v=1/d,_=1/m;return ki.elements[0]*=p,ki.elements[1]*=p,ki.elements[2]*=p,ki.elements[4]*=v,ki.elements[5]*=v,ki.elements[6]*=v,ki.elements[8]*=_,ki.elements[9]*=_,ki.elements[10]*=_,i.setFromRotationMatrix(ki),s.x=h,s.y=d,s.z=m,this}makePerspective(e,i,s,l,f,h,d=Qi,m=!1){const p=this.elements,v=2*f/(i-e),_=2*f/(s-l),S=(i+e)/(i-e),E=(s+l)/(s-l);let b,D;if(m)b=f/(h-f),D=h*f/(h-f);else if(d===Qi)b=-(h+f)/(h-f),D=-2*h*f/(h-f);else if(d===tf)b=-h/(h-f),D=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=_,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=D,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,h,d=Qi,m=!1){const p=this.elements,v=2/(i-e),_=2/(s-l),S=-(i+e)/(i-e),E=-(s+l)/(s-l);let b,D;if(m)b=1/(h-f),D=h/(h-f);else if(d===Qi)b=-2/(h-f),D=-(h+f)/(h-f);else if(d===tf)b=-1/(h-f),D=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=S,p[1]=0,p[5]=_,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=b,p[14]=D,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};sf.prototype.isMatrix4=!0;let hn=sf;const $r=new tt,ki=new hn,ib=new tt(0,0,0),ab=new tt(1,1,1),xs=new tt,dc=new tt,_i=new tt,lS=new hn,uS=new xi;class or{constructor(e=0,i=0,s=0,l=or.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],m=l[1],p=l[5],v=l[9],_=l[2],S=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-Ee(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(S,E),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Ee(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,E),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return lS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lS,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return uS.setFromEuler(this),this.setFromQuaternion(uS,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}or.DEFAULT_ORDER="XYZ";class Fx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sb=0;const cS=new tt,to=new xi,Oa=new hn,pc=new tt,yl=new tt,rb=new tt,ob=new xi,fS=new tt(1,0,0),hS=new tt(0,1,0),dS=new tt(0,0,1),pS={type:"added"},lb={type:"removed"},eo={type:"childadded",child:null},Wd={type:"childremoved",child:null};class oi extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oi.DEFAULT_UP.clone();const e=new tt,i=new or,s=new xi,l=new tt(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new hn},normalMatrix:{value:new ce}}),this.matrix=new hn,this.matrixWorld=new hn,this.matrixAutoUpdate=oi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return to.setFromAxisAngle(e,i),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,i){return to.setFromAxisAngle(e,i),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(fS,e)}rotateY(e){return this.rotateOnAxis(hS,e)}rotateZ(e){return this.rotateOnAxis(dS,e)}translateOnAxis(e,i){return cS.copy(e).applyQuaternion(this.quaternion),this.position.add(cS.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(fS,e)}translateY(e){return this.translateOnAxis(hS,e)}translateZ(e){return this.translateOnAxis(dS,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?pc.copy(e):pc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),yl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oa.lookAt(yl,pc,this.up):Oa.lookAt(pc,yl,this.up),this.quaternion.setFromRotationMatrix(Oa),l&&(Oa.extractRotation(l.matrixWorld),to.setFromRotationMatrix(Oa),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pS),eo.child=e,this.dispatchEvent(eo),eo.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(lb),Wd.child=e,this.dispatchEvent(Wd),Wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pS),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,e,rb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,ob,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*s-f[8]*l,f[13]+=s-f[1]*i-f[5]*s-f[9]*l,f[14]+=l-f[2]*i-f[6]*s-f[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const f=this.children;for(let h=0,d=f.length;h<d;h++)f[h].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const _=m[p];f(e.shapes,_)}else f(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(f(e.materials,this.material[m]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(f(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),p=h(e.textures),v=h(e.images),_=h(e.shapes),S=h(e.skeletons),E=h(e.animations),b=h(e.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),_.length>0&&(s.shapes=_),S.length>0&&(s.skeletons=S),E.length>0&&(s.animations=E),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const m=[];for(const p in d){const v=d[p];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}oi.DEFAULT_UP=new tt(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class wl extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ub={type:"move"};class Yd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const D of e.hand.values()){const M=i.getJointPose(D,s),y=this._getHandJoint(p,D);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],S=v.position.distanceTo(_.position),E=.02,b=.005;p.inputState.pinching&&S>E+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&S<=E-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(ub)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=f!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new wl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const zx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},mc={h:0,s:0,l:0};function Zd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Be{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Le.workingColorSpace){return this.r=e,this.g=i,this.b=s,Le.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Le.workingColorSpace){if(e=Rm(e,1),i=Ee(i,0,1),s=Ee(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=Zd(h,f,e+1/3),this.g=Zd(h,f,e),this.b=Zd(h,f,e-1/3)}return Le.colorSpaceToWorking(this,l),this}setStyle(e,i=Ui){function s(f){f!==void 0&&parseFloat(f)<1&&oe("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:oe("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ui){const s=zx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ka(e.r),this.g=ka(e.g),this.b=ka(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ui){return Le.workingToColorSpace(Xn.copy(this),e),Math.round(Ee(Xn.r*255,0,255))*65536+Math.round(Ee(Xn.g*255,0,255))*256+Math.round(Ee(Xn.b*255,0,255))}getHexString(e=Ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.workingToColorSpace(Xn.copy(this),i);const s=Xn.r,l=Xn.g,f=Xn.b,h=Math.max(s,l,f),d=Math.min(s,l,f);let m,p;const v=(d+h)/2;if(d===h)m=0,p=0;else{const _=h-d;switch(p=v<=.5?_/(h+d):_/(2-h-d),h){case s:m=(l-f)/_+(l<f?6:0);break;case l:m=(f-s)/_+2;break;case f:m=(s-l)/_+4;break}m/=6}return e.h=m,e.s=p,e.l=v,e}getRGB(e,i=Le.workingColorSpace){return Le.workingToColorSpace(Xn.copy(this),i),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Ui){Le.workingToColorSpace(Xn.copy(this),e);const i=Xn.r,s=Xn.g,l=Xn.b;return e!==Ui?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+i,Ms.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Ms),e.getHSL(mc);const s=Ol(Ms.h,mc.h,i),l=Ol(Ms.s,mc.s,i),f=Ol(Ms.l,mc.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new Be;Be.NAMES=zx;class cb extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new or,this.environmentIntensity=1,this.environmentRotation=new or,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Xi=new tt,Pa=new tt,Kd=new tt,Ia=new tt,no=new tt,io=new tt,mS=new tt,Qd=new tt,Jd=new tt,jd=new tt,$d=new fn,tp=new fn,ep=new fn;class Zi{constructor(e=new tt,i=new tt,s=new tt){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Xi.subVectors(e,i),l.cross(Xi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Xi.subVectors(l,i),Pa.subVectors(s,i),Kd.subVectors(e,i);const h=Xi.dot(Xi),d=Xi.dot(Pa),m=Xi.dot(Kd),p=Pa.dot(Pa),v=Pa.dot(Kd),_=h*p-d*d;if(_===0)return f.set(0,0,0),null;const S=1/_,E=(p*m-d*v)*S,b=(h*v-d*m)*S;return f.set(1-E-b,b,E)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ia)===null?!1:Ia.x>=0&&Ia.y>=0&&Ia.x+Ia.y<=1}static getInterpolation(e,i,s,l,f,h,d,m){return this.getBarycoord(e,i,s,l,Ia)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,Ia.x),m.addScaledVector(h,Ia.y),m.addScaledVector(d,Ia.z),m)}static getInterpolatedAttribute(e,i,s,l,f,h){return $d.setScalar(0),tp.setScalar(0),ep.setScalar(0),$d.fromBufferAttribute(e,i),tp.fromBufferAttribute(e,s),ep.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector($d,f.x),h.addScaledVector(tp,f.y),h.addScaledVector(ep,f.z),h}static isFrontFacing(e,i,s,l){return Xi.subVectors(s,i),Pa.subVectors(e,i),Xi.cross(Pa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),Pa.subVectors(this.a,this.b),Xi.cross(Pa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Zi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Zi.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let h,d;no.subVectors(l,s),io.subVectors(f,s),Qd.subVectors(e,s);const m=no.dot(Qd),p=io.dot(Qd);if(m<=0&&p<=0)return i.copy(s);Jd.subVectors(e,l);const v=no.dot(Jd),_=io.dot(Jd);if(v>=0&&_<=v)return i.copy(l);const S=m*_-v*p;if(S<=0&&m>=0&&v<=0&&m-v>0)return h=m/(m-v),i.copy(s).addScaledVector(no,h);jd.subVectors(e,f);const E=no.dot(jd),b=io.dot(jd);if(b>=0&&E<=b)return i.copy(f);const D=E*p-m*b;if(D<=0&&p>=0&&b<=0)return d=p/(p-b),i.copy(s).addScaledVector(io,d);const M=v*b-E*_;if(M<=0&&_-v>=0&&E-b>=0)return mS.subVectors(f,l),d=(_-v)/(_-v+(E-b)),i.copy(l).addScaledVector(mS,d);const y=1/(M+D+S);return h=D*y,d=S*y,i.copy(s).addScaledVector(no,h).addScaledVector(io,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gl{constructor(e=new tt(1/0,1/0,1/0),i=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(qi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(qi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=qi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,qi):qi.fromBufferAttribute(f,h),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),gc.copy(s.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(El),_c.subVectors(this.max,El),ao.subVectors(e.a,El),so.subVectors(e.b,El),ro.subVectors(e.c,El),ys.subVectors(so,ao),Es.subVectors(ro,so),$s.subVectors(ao,ro);let i=[0,-ys.z,ys.y,0,-Es.z,Es.y,0,-$s.z,$s.y,ys.z,0,-ys.x,Es.z,0,-Es.x,$s.z,0,-$s.x,-ys.y,ys.x,0,-Es.y,Es.x,0,-$s.y,$s.x,0];return!np(i,ao,so,ro,_c)||(i=[1,0,0,0,1,0,0,0,1],!np(i,ao,so,ro,_c))?!1:(vc.crossVectors(ys,Es),i=[vc.x,vc.y,vc.z],np(i,ao,so,ro,_c))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Fa=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],qi=new tt,gc=new Gl,ao=new tt,so=new tt,ro=new tt,ys=new tt,Es=new tt,$s=new tt,El=new tt,_c=new tt,vc=new tt,tr=new tt;function np(o,e,i,s,l){for(let f=0,h=o.length-3;f<=h;f+=3){tr.fromArray(o,f);const d=l.x*Math.abs(tr.x)+l.y*Math.abs(tr.y)+l.z*Math.abs(tr.z),m=e.dot(tr),p=i.dot(tr),v=s.dot(tr);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>d)return!1}return!0}const yn=new tt,Sc=new ve;let fb=0;class Oi extends Ds{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fb++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Nx,this.updateRanges=[],this.gpuType=da,this.version=0,this._normalizationScale=e!==void 0?Cm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Sc.fromBufferAttribute(this,i),Sc.applyMatrix3(e),this.setXY(i,Sc.x,Sc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix3(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix4(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyNormalMatrix(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.transformDirection(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):Ox(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):Px(e,this.array)}}class Bx extends Oi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Hx extends Oi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Ji extends Oi{constructor(e,i,s){super(new Float32Array(e),i,s)}}const hb=new Gl,Tl=new tt,ip=new tt;class Vl{constructor(e=new tt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):hb.setFromPoints(e).getCenter(s);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tl.subVectors(e,this.center);const i=Tl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Tl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ip.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tl.copy(e.center).add(ip)),this.expandByPoint(Tl.copy(e.center).sub(ip))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let db=0;const Li=new hn,ap=new oi,oo=new tt,vi=new Gl,bl=new Gl,Ln=new tt;class va extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(LT(e)?Hx:Bx)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ce().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,i,s){return Li.makeTranslation(e,i,s),this.applyMatrix4(Li),this}scale(e,i,s){return Li.makeScale(e,i,s),this.applyMatrix4(Li),this}lookAt(e){return ap.lookAt(e),ap.updateMatrix(),this.applyMatrix4(ap.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Ji(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];vi.setFromBufferAttribute(f),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(e){const s=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];bl.setFromBufferAttribute(d),this.morphTargetsRelative?(Ln.addVectors(vi.min,bl.min),vi.expandByPoint(Ln),Ln.addVectors(vi.max,bl.max),vi.expandByPoint(Ln)):(vi.expandByPoint(bl.min),vi.expandByPoint(bl.max))}vi.getCenter(s);let l=0;for(let f=0,h=e.count;f<h;f++)Ln.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(Ln));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],m=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)Ln.fromBufferAttribute(d,p),m&&(oo.fromBufferAttribute(e,p),Ln.add(oo)),l=Math.max(l,s.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new Oi(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],m=[],p=new Uint8Array(s.count);for(let Y=0;Y<s.count;Y++)d[Y]=new tt,m[Y]=new tt;const v=new tt,_=new tt,S=new tt,E=new ve,b=new ve,D=new ve,M=new tt,y=new tt;function L(Y,B,z){p[Y]=p[B]=p[z]=1,v.fromBufferAttribute(s,Y),_.fromBufferAttribute(s,B),S.fromBufferAttribute(s,z),E.fromBufferAttribute(f,Y),b.fromBufferAttribute(f,B),D.fromBufferAttribute(f,z),_.sub(v),S.sub(v),b.sub(E),D.sub(E);const Z=1/(b.x*D.y-D.x*b.y);isFinite(Z)&&(M.copy(_).multiplyScalar(D.y).addScaledVector(S,-b.y).multiplyScalar(Z),y.copy(S).multiplyScalar(b.x).addScaledVector(_,-D.x).multiplyScalar(Z),d[Y].add(M),d[B].add(M),d[z].add(M),m[Y].add(y),m[B].add(y),m[z].add(y))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let Y=0,B=F.length;Y<B;++Y){const z=F[Y],Z=z.start,ot=z.count;for(let G=Z,j=Z+ot;G<j;G+=3)L(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const P=new tt,N=new tt,U=new tt,x=new tt;function C(Y){U.fromBufferAttribute(l,Y),x.copy(U);const B=d[Y];P.copy(B),P.sub(U.multiplyScalar(U.dot(B))).normalize(),N.crossVectors(x,B);const Z=N.dot(m[Y])<0?-1:1;h.setXYZW(Y,P.x,P.y,P.z,Z)}for(let Y=0,B=s.count;Y<B;++Y)p[Y]&&C(Y);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Oi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,E=s.count;S<E;S++)s.setXYZ(S,0,0,0);const l=new tt,f=new tt,h=new tt,d=new tt,m=new tt,p=new tt,v=new tt,_=new tt;if(e)for(let S=0,E=e.count;S<E;S+=3){const b=e.getX(S+0),D=e.getX(S+1),M=e.getX(S+2);l.fromBufferAttribute(i,b),f.fromBufferAttribute(i,D),h.fromBufferAttribute(i,M),v.subVectors(h,f),_.subVectors(l,f),v.cross(_),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,D),p.fromBufferAttribute(s,M),d.add(v),m.add(v),p.add(v),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(D,m.x,m.y,m.z),s.setXYZ(M,p.x,p.y,p.z)}else for(let S=0,E=i.count;S<E;S+=3)l.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),_.subVectors(l,f),v.cross(_),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Ln.fromBufferAttribute(e,i),Ln.normalize(),e.setXYZ(i,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(d,m){const p=d.array,v=d.itemSize,_=d.normalized,S=new p.constructor(m.length*v);let E=0,b=0;for(let D=0,M=m.length;D<M;D++){d.isInterleavedBufferAttribute?E=m[D]*d.data.stride+d.offset:E=m[D]*v;for(let y=0;y<v;y++)S[b++]=p[E++]}return new Oi(S,v,_)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new va,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=e(m,s);i.setAttribute(d,p)}const f=this.morphAttributes;for(const d in f){const m=[],p=f[d];for(let v=0,_=p.length;v<_;v++){const S=p[v],E=e(S,s);m.push(E)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let f=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let _=0,S=p.length;_<S;_++){const E=p[_];v.push(E.toJSON(e.data))}v.length>0&&(l[m]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const f=e.morphAttributes;for(const p in f){const v=[],_=f[p];for(let S=0,E=_.length;S<E;S++)v.push(_[S].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,v=h.length;p<v;p++){const _=h[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sp=new tt,pb=new tt,mb=new ce;class Ba{constructor(e=new tt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=sp.subVectors(s,i).cross(pb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(sp),f=this.normal.dot(l);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const h=-(e.start.dot(this.normal)+this.constant)/f;return s===!0&&(h<0||h>1)?null:i.copy(e.start).addScaledVector(l,h)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||mb.getNormalMatrix(e),l=this.coplanarPoint(sp).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let gb=0;class kl extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=bo(),this.name="",this.type="Material",this.blending=Ll,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hx,this.blendDst=Kc,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Pl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=AT,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gd,this.stencilZFail=Gd,this.stencilZPass=Gd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){oe(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){oe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const h=[];for(const d in f){const m=f[d];delete m.metadata,h.push(m)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Ba().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new ve().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const za=new tt,rp=new tt,xc=new tt,Mc=new tt;class Dm{constructor(e=new tt,i=new tt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,za)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=za.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(za.copy(this.origin).addScaledVector(this.direction,i),za.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){rp.copy(e).add(i).multiplyScalar(.5),xc.copy(i).sub(e).normalize(),Mc.copy(this.origin).sub(rp);const f=e.distanceTo(i)*.5,h=-this.direction.dot(xc),d=Mc.dot(this.direction),m=-Mc.dot(xc),p=Mc.lengthSq(),v=Math.abs(1-h*h);let _,S,E,b;if(v>0)if(_=h*m-d,S=h*d-m,b=f*v,_>=0)if(S>=-b)if(S<=b){const D=1/v;_*=D,S*=D,E=_*(_+h*S+2*d)+S*(h*_+S+2*m)+p}else S=f,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*m)+p;else S=-f,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*m)+p;else S<=-b?(_=Math.max(0,-(-h*f+d)),S=_>0?-f:Math.min(Math.max(-f,-m),f),E=-_*_+S*(S+2*m)+p):S<=b?(_=0,S=Math.min(Math.max(-f,-m),f),E=S*(S+2*m)+p):(_=Math.max(0,-(h*f+d)),S=_>0?f:Math.min(Math.max(-f,-m),f),E=-_*_+S*(S+2*m)+p);else S=h>0?-f:f,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(rp).addScaledVector(xc,S),E}intersectSphere(e,i){if(e.radius<0)return null;za.subVectors(e.center,this.origin);const s=za.dot(this.direction),l=za.dot(za)-s*s,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,h,d,m;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,S=this.origin;return p>=0?(s=(e.min.x-S.x)*p,l=(e.max.x-S.x)*p):(s=(e.max.x-S.x)*p,l=(e.min.x-S.x)*p),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),s>h||f>l||((f>s||isNaN(s))&&(s=f),(h<l||isNaN(l))&&(l=h),_>=0?(d=(e.min.z-S.z)*_,m=(e.max.z-S.z)*_):(d=(e.max.z-S.z)*_,m=(e.min.z-S.z)*_),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,za)!==null}intersectTriangle(e,i,s,l,f){const h=this.origin,d=this.direction,m=d.x,p=d.y,v=d.z,_=e.x-h.x,S=e.y-h.y,E=e.z-h.z,b=i.x-h.x,D=i.y-h.y,M=i.z-h.z,y=s.x-h.x,L=s.y-h.y,F=s.z-h.z,P=Math.abs(m),N=Math.abs(p),U=Math.abs(v);let x,C,Y,B,z,Z,ot,G,j,q,V,ut;if(P>=N&&P>=U?(Y=m,Z=_,j=b,ut=y,m>=0?(x=p,C=v,B=S,z=E,ot=D,G=M,q=L,V=F):(x=v,C=p,B=E,z=S,ot=M,G=D,q=F,V=L)):N>=U?(Y=p,Z=S,j=D,ut=L,p>=0?(x=v,C=m,B=E,z=_,ot=M,G=b,q=F,V=y):(x=m,C=v,B=_,z=E,ot=b,G=M,q=y,V=F)):(Y=v,Z=E,j=M,ut=F,v>=0?(x=m,C=p,B=_,z=S,ot=b,G=D,q=y,V=L):(x=p,C=m,B=S,z=_,ot=D,G=b,q=L,V=y)),Y===0)return null;const et=x/Y,ct=C/Y,Mt=1/Y,Vt=B-et*Z,Ht=z-ct*Z,w=ot-et*j,Q=G-ct*j,_t=q-et*ut,yt=V-ct*ut,Et=_t*Q-yt*w,Rt=Vt*yt-Ht*_t,Jt=w*Ht-Q*Vt;if(l){if(Et<0||Rt<0||Jt<0)return null}else if((Et<0||Rt<0||Jt<0)&&(Et>0||Rt>0||Jt>0))return null;const mt=Et+Rt+Jt;if(mt===0)return null;const Pt=Mt*(Et*Z+Rt*j+Jt*ut);return(mt>0?Pt<0:Pt>0)?null:this.at(Pt/mt,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _b extends kl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new or,this.combine=dx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gS=new hn,er=new Dm,yc=new Vl,_S=new tt,Ec=new tt,Tc=new tt,bc=new tt,op=new tt,Ac=new tt,vS=new tt,Rc=new tt;class ws extends oi{constructor(e=new va,i=new _b){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){Ac.set(0,0,0);for(let m=0,p=f.length;m<p;m++){const v=d[m],_=f[m];v!==0&&(op.fromBufferAttribute(_,e),h?Ac.addScaledVector(op,v):Ac.addScaledVector(op.sub(i),v))}i.add(Ac)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),yc.copy(s.boundingSphere),yc.applyMatrix4(f),er.copy(e.ray).recast(e.near),!(yc.containsPoint(er.origin)===!1&&(er.intersectSphere(yc,_S)===null||er.origin.distanceToSquared(_S)>(e.far-e.near)**2))&&(gS.copy(f).invert(),er.copy(e.ray).applyMatrix4(gS),!(s.boundingBox!==null&&er.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,er)))}_computeIntersections(e,i,s){let l;const f=this.geometry,h=this.material,d=f.index,m=f.attributes.position,p=f.attributes.uv,v=f.attributes.uv1,_=f.attributes.normal,S=f.groups,E=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,D=S.length;b<D;b++){const M=S[b],y=h[M.materialIndex],L=Math.max(M.start,E.start),F=Math.min(d.count,Math.min(M.start+M.count,E.start+E.count));for(let P=L,N=F;P<N;P+=3){const U=d.getX(P),x=d.getX(P+1),C=d.getX(P+2);l=Cc(this,y,e,s,p,v,_,U,x,C),l&&(l.faceIndex=Math.floor(P/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),D=Math.min(d.count,E.start+E.count);for(let M=b,y=D;M<y;M+=3){const L=d.getX(M),F=d.getX(M+1),P=d.getX(M+2);l=Cc(this,h,e,s,p,v,_,L,F,P),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let b=0,D=S.length;b<D;b++){const M=S[b],y=h[M.materialIndex],L=Math.max(M.start,E.start),F=Math.min(m.count,Math.min(M.start+M.count,E.start+E.count));for(let P=L,N=F;P<N;P+=3){const U=P,x=P+1,C=P+2;l=Cc(this,y,e,s,p,v,_,U,x,C),l&&(l.faceIndex=Math.floor(P/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),D=Math.min(m.count,E.start+E.count);for(let M=b,y=D;M<y;M+=3){const L=M,F=M+1,P=M+2;l=Cc(this,h,e,s,p,v,_,L,F,P),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function vb(o,e,i,s,l,f,h,d){let m;if(e.side===ri?m=s.intersectTriangle(h,f,l,!0,d):m=s.intersectTriangle(l,f,h,e.side===sr,d),m===null)return null;Rc.copy(d),Rc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Rc);return p<i.near||p>i.far?null:{distance:p,point:Rc.clone(),object:o}}function Cc(o,e,i,s,l,f,h,d,m,p){o.getVertexPosition(d,Ec),o.getVertexPosition(m,Tc),o.getVertexPosition(p,bc);const v=vb(o,e,i,s,Ec,Tc,bc,vS);if(v){const _=new tt;Zi.getBarycoord(vS,Ec,Tc,bc,_),l&&(v.uv=Zi.getInterpolatedAttribute(l,d,m,p,_,new ve)),f&&(v.uv1=Zi.getInterpolatedAttribute(f,d,m,p,_,new ve)),h&&(v.normal=Zi.getInterpolatedAttribute(h,d,m,p,_,new tt),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:m,c:p,normal:new tt,materialIndex:0};Zi.getNormal(Ec,Tc,bc,S.normal),v.face=S,v.barycoord=_}return v}class Gx extends Jn{constructor(e=null,i=1,s=1,l,f,h,d,m,p=Gn,v=Gn,_,S){super(null,h,d,m,p,v,l,f,_,S),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sb extends Oi{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const nr=new Vl,xb=new ve(.5,.5),wc=new tt;class nf{constructor(e=new Ba,i=new Ba,s=new Ba,l=new Ba,f=new Ba,h=new Ba){this.planes=[e,i,s,l,f,h]}set(e,i,s,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Qi,s=!1){const l=this.planes,f=e.elements,h=f[0],d=f[1],m=f[2],p=f[3],v=f[4],_=f[5],S=f[6],E=f[7],b=f[8],D=f[9],M=f[10],y=f[11],L=f[12],F=f[13],P=f[14],N=f[15];if(l[0].setComponents(p-h,E-v,y-b,N-L).normalize(),l[1].setComponents(p+h,E+v,y+b,N+L).normalize(),l[2].setComponents(p+d,E+_,y+D,N+F).normalize(),l[3].setComponents(p-d,E-_,y-D,N-F).normalize(),s)l[4].setComponents(m,S,M,P).normalize(),l[5].setComponents(p-m,E-S,y-M,N-P).normalize();else if(l[4].setComponents(p-m,E-S,y-M,N-P).normalize(),i===Qi)l[5].setComponents(p+m,E+S,y+M,N+P).normalize();else if(i===tf)l[5].setComponents(m,S,M,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),nr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);const i=xb.distanceTo(e.center);return nr.radius=.7071067811865476+i,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(wc.x=l.normal.x>0?e.max.x:e.min.x,wc.y=l.normal.y>0?e.max.y:e.min.y,wc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(wc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const SS=new hn;class Nm{constructor(){this.coordinateSystem=Qi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const f=i[l];SS.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s[l]===void 0&&(s[l]=new nf),s[l].setFromProjectionMatrix(SS,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new nf),i[l].copy(s[l]);return this._count=e._count,this}clone(){return new Nm().copy(this)}}class Mb extends kl{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xS=new hn,om=new Dm,Dc=new Vl,Nc=new tt;class yb extends oi{constructor(e=new va,i=new Mb){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Dc.copy(s.boundingSphere),Dc.applyMatrix4(l),Dc.radius+=f,e.ray.intersectsSphere(Dc)===!1)return;xS.copy(l).invert(),om.copy(e.ray).applyMatrix4(xS);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=s.index,_=s.attributes.position;if(p!==null){const S=Math.max(0,h.start),E=Math.min(p.count,h.start+h.count);for(let b=S,D=E;b<D;b++){const M=p.getX(b);Nc.fromBufferAttribute(_,M),MS(Nc,M,m,l,e,i,this)}}else{const S=Math.max(0,h.start),E=Math.min(_.count,h.start+h.count);for(let b=S,D=E;b<D;b++)Nc.fromBufferAttribute(_,b),MS(Nc,b,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function MS(o,e,i,s,l,f,h){const d=om.distanceSqToPoint(o);if(d<i){const m=new tt;om.closestPointToPoint(o,m),m.applyMatrix4(s);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;f.push({distance:p,distanceToRay:Math.sqrt(d),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class Vx extends Jn{constructor(e=[],i=xo,s,l,f,h,d,m,p,v){super(e,i,s,l,f,h,d,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yo extends Jn{constructor(e,i,s=ga,l,f,h,d=Gn,m=Gn,p,v=Cs,_=1){if(v!==Cs&&v!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:_};super(S,l,f,h,d,m,v,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class kx extends yo{constructor(e,i=ga,s=xo,l,f,h=Gn,d=Gn,m,p=Cs){const v={width:e,height:e,depth:1},_=[v,v,v,v,v,v];super(e,e,i,s,l,f,h,d,m,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xx extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xl extends va{constructor(e=1,i=1,s=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const m=[],p=[],v=[],_=[];let S=0,E=0;b("z","y","x",-1,-1,s,i,e,h,f,0),b("z","y","x",1,-1,s,i,-e,h,f,1),b("x","z","y",1,1,e,s,i,l,h,2),b("x","z","y",1,-1,e,s,-i,l,h,3),b("x","y","z",1,-1,e,i,s,l,f,4),b("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(m),this.setAttribute("position",new Ji(p,3)),this.setAttribute("normal",new Ji(v,3)),this.setAttribute("uv",new Ji(_,2));function b(D,M,y,L,F,P,N,U,x,C,Y){const B=P/x,z=N/C,Z=P/2,ot=N/2,G=U/2,j=x+1,q=C+1;let V=0,ut=0;const et=new tt;for(let ct=0;ct<q;ct++){const Mt=ct*z-ot;for(let Vt=0;Vt<j;Vt++){const Ht=Vt*B-Z;et[D]=Ht*L,et[M]=Mt*F,et[y]=G,p.push(et.x,et.y,et.z),et[D]=0,et[M]=0,et[y]=U>0?1:-1,v.push(et.x,et.y,et.z),_.push(Vt/x),_.push(1-ct/C),V+=1}}for(let ct=0;ct<C;ct++)for(let Mt=0;Mt<x;Mt++){const Vt=S+Mt+j*ct,Ht=S+Mt+j*(ct+1),w=S+(Mt+1)+j*(ct+1),Q=S+(Mt+1)+j*ct;m.push(Vt,Ht,Q),m.push(Ht,w,Q),ut+=6}d.addGroup(E,ut,Y),E+=ut,S+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class rf extends va{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,v=m+1,_=e/d,S=i/m,E=[],b=[],D=[],M=[];for(let y=0;y<v;y++){const L=y*S-h;for(let F=0;F<p;F++){const P=F*_-f;b.push(P,-L,0),D.push(0,0,1),M.push(F/d),M.push(1-y/m)}}for(let y=0;y<m;y++)for(let L=0;L<d;L++){const F=L+p*y,P=L+p*(y+1),N=L+1+p*(y+1),U=L+1+p*y;E.push(F,P,U),E.push(P,N,U)}this.setIndex(E),this.setAttribute("position",new Ji(b,3)),this.setAttribute("normal",new Ji(D,3)),this.setAttribute("uv",new Ji(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rf(e.width,e.height,e.widthSegments,e.heightSegments)}}function Eo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];if(yS(l))l.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(yS(l[0])){const f=[];for(let h=0,d=l.length;h<d;h++)f[h]=l[h].clone();e[i][s]=f}else e[i][s]=l.slice();else e[i][s]=l}}return e}function Kn(o){const e={};for(let i=0;i<o.length;i++){const s=Eo(o[i]);for(const l in s)e[l]=s[l]}return e}function yS(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function Eb(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function qx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const Tb={clone:Eo,merge:Kn};var bb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ab=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xa extends kl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bb,this.fragmentShader=Ab,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eo(e.uniforms),this.uniformsGroups=Eb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Be().setHex(l.value);break;case"v2":this.uniforms[s].value=new ve().fromArray(l.value);break;case"v3":this.uniforms[s].value=new tt().fromArray(l.value);break;case"v4":this.uniforms[s].value=new fn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new ce().fromArray(l.value);break;case"m4":this.uniforms[s].value=new hn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Rb extends Xa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Cb extends kl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=TT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wb extends kl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Lc=new tt,Uc=new xi,ua=new tt;class Wx extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hn,this.projectionMatrix=new hn,this.projectionMatrixInverse=new hn,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lc,Uc,ua),ua.x===1&&ua.y===1&&ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Uc,ua.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(Lc,Uc,ua),ua.x===1&&ua.y===1&&ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Uc,ua.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ts=new tt,ES=new ve,TS=new ve;class Wi extends Wx{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=zl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ul*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(Ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,i){return this.getViewBounds(e,ES,TS),i.subVectors(TS,ES)}setViewOffset(e,i,s,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ul*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;f+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class Db extends Wx{constructor(e=-1,i=1,s=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,h=f+p*this.view.width,d-=v*this.view.offsetY,m=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Nb extends va{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const lo=-90,uo=1;class lm extends oi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Wi(lo,uo,e,i);l.layers=this.layers,this.add(l);const f=new Wi(lo,uo,e,i);f.layers=this.layers,this.add(f);const h=new Wi(lo,uo,e,i);h.layers=this.layers,this.add(h);const d=new Wi(lo,uo,e,i);d.layers=this.layers,this.add(d);const m=new Wi(lo,uo,e,i);m.layers=this.layers,this.add(m);const p=new Wi(lo,uo,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,h,d,m]=i;for(const p of i)this.remove(p);if(e===Qi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===tf)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,m,p,v]=this.children,_=e.getRenderTarget(),S=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const D=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let M=!1;e.isWebGLRenderer===!0?M=e.state.buffers.depth.getReversed():M=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),M&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(s,1,l),M&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,2,l),M&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,3,l),M&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(s,4,l),M&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),s.texture.mipmapsAutoUpdate=D,e.setRenderTarget(s,5,l),M&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(_,S,E),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Lb extends Wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class bS{constructor(e=1,i=0,s=0){this.radius=e,this.phi=i,this.theta=s}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Ee(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ub extends Ds{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function AS(o,e,i,s){const l=Ob(s);switch(i){case Ax:return o*e;case Em:return o*e/l.components*l.byteLength;case Tm:return o*e/l.components*l.byteLength;case rr:return o*e*2/l.components*l.byteLength;case bm:return o*e*2/l.components*l.byteLength;case Rx:return o*e*3/l.components*l.byteLength;case pa:return o*e*4/l.components*l.byteLength;case Am:return o*e*4/l.components*l.byteLength;case Gc:case Vc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case kc:case Xc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Np:case Up:return Math.max(o,16)*Math.max(e,8)/4;case Dp:case Lp:return Math.max(o,8)*Math.max(e,8)/2;case Op:case Pp:case Fp:case zp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ip:case Qc:case Bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Gp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Vp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case kp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Xp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case qp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Wp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Yp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Zp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Jp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case jp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case $p:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case tm:case em:case nm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case im:case am:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Jc:case sm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Ob(o){switch(o){case Si:case yx:return{byteLength:1,components:1};case Fl:case Ex:case _a:return{byteLength:2,components:1};case Mm:case ym:return{byteLength:2,components:4};case ga:case xm:case da:return{byteLength:4,components:1};case Tx:case bx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sm}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sm);function Yx(){let o=null,e=!1,i=null,s=null;function l(f,h){s=o.requestAnimationFrame(l),i(f,h)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Pb(o){const e=new WeakMap;function i(d,m){const p=d.array,v=d.usage,_=p.byteLength,S=o.createBuffer();o.bindBuffer(m,S),o.bufferData(m,p,v),d.onUploadCallback();let E;if(p instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=o.SHORT;else if(p instanceof Uint32Array)E=o.UNSIGNED_INT;else if(p instanceof Int32Array)E=o.INT;else if(p instanceof Int8Array)E=o.BYTE;else if(p instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function s(d,m,p){const v=m.array,_=m.updateRanges;if(o.bindBuffer(p,d),_.length===0)o.bufferSubData(p,0,v);else{_.sort((E,b)=>E.start-b.start);let S=0;for(let E=1;E<_.length;E++){const b=_[S],D=_[E];D.start<=b.start+b.count+1?b.count=Math.max(b.count,D.start+D.count-b.start):(++S,_[S]=D)}_.length=S+1;for(let E=0,b=_.length;E<b;E++){const D=_[E];o.bufferSubData(p,D.start*v.BYTES_PER_ELEMENT,v,D.start,D.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,m),p.version=d.version}}return{get:l,remove:f,update:h}}var Ib=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fb=`#ifdef USE_ALPHAHASH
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
#endif`,zb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vb=`#ifdef USE_AOMAP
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
#endif`,kb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xb=`#ifdef USE_BATCHING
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
#endif`,qb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kb=`#ifdef USE_IRIDESCENCE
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
#endif`,Qb=`#ifdef USE_BUMPMAP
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
#endif`,Jb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$b=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,aA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sA=`#define PI 3.141592653589793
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
} // validated`,rA=`vec3 transformedNormal = objectNormal;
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
#endif`,oA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fA="gl_FragColor = linearToOutputTexel( gl_FragColor );",hA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dA=`#ifdef USE_ENVMAP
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
#endif`,pA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mA=`#ifdef USE_ENVMAP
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
#endif`,gA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_A=`#ifdef USE_ENVMAP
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
#endif`,vA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,MA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yA=`#ifdef USE_GRADIENTMAP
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
}`,EA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,RA=`#ifdef USE_ENVMAP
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
#endif`,CA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,NA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,LA=`PhysicalMaterial material;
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
#endif`,UA=`uniform sampler2D dfgLUT;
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
}`,OA=`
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
#endif`,PA=`#if defined( RE_IndirectDiffuse )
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
#endif`,IA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,FA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,XA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qA=`#if defined( USE_POINTS_UV )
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
#endif`,WA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,YA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ZA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KA=`#if defined( USE_MORPHCOLORS )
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
#endif`,QA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JA=`#ifdef USE_MORPHTARGETS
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
#endif`,jA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$A=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a1=`#ifdef USE_NORMALMAP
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
#endif`,s1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x1=`float getShadowMask() {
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,E1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,b1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const P1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I1=`uniform sampler2D t2D;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`uniform float backgroundBlurriness;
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`#include <common>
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
}`,V1=`#if DEPTH_PACKING == 3200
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
}`,k1=`#define DISTANCE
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
}`,X1=`#define DISTANCE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,Q1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,j1=`#define LAMBERT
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
}`,$1=`#define MATCAP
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
}`,tR=`#define MATCAP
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
}`,eR=`#define NORMAL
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
}`,nR=`#define NORMAL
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
}`,iR=`#define PHONG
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
}`,aR=`#define PHONG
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
}`,sR=`#define STANDARD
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
}`,rR=`#define STANDARD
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
}`,oR=`#define TOON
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
}`,lR=`#define TOON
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
}`,uR=`uniform float size;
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
}`,cR=`uniform vec3 diffuse;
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
}`,fR=`#include <common>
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
}`,hR=`uniform vec3 color;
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
}`,dR=`uniform float rotation;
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
}`,pR=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:Ib,alphahash_pars_fragment:Fb,alphamap_fragment:zb,alphamap_pars_fragment:Bb,alphatest_fragment:Hb,alphatest_pars_fragment:Gb,aomap_fragment:Vb,aomap_pars_fragment:kb,batching_pars_vertex:Xb,batching_vertex:qb,begin_vertex:Wb,beginnormal_vertex:Yb,bsdfs:Zb,iridescence_fragment:Kb,bumpmap_pars_fragment:Qb,clipping_planes_fragment:Jb,clipping_planes_pars_fragment:jb,clipping_planes_pars_vertex:$b,clipping_planes_vertex:tA,color_fragment:eA,color_pars_fragment:nA,color_pars_vertex:iA,color_vertex:aA,common:sA,defaultnormal_vertex:rA,displacementmap_pars_vertex:oA,displacementmap_vertex:lA,emissivemap_fragment:uA,emissivemap_pars_fragment:cA,colorspace_fragment:fA,colorspace_pars_fragment:hA,envmap_fragment:dA,envmap_common_pars_fragment:pA,envmap_pars_fragment:mA,envmap_pars_vertex:gA,envmap_physical_pars_fragment:RA,envmap_vertex:_A,fog_vertex:vA,fog_pars_vertex:SA,fog_fragment:xA,fog_pars_fragment:MA,gradientmap_pars_fragment:yA,lightmap_pars_fragment:EA,lights_lambert_fragment:TA,lights_lambert_pars_fragment:bA,lights_pars_begin:AA,lights_toon_fragment:CA,lights_toon_pars_fragment:wA,lights_phong_fragment:DA,lights_phong_pars_fragment:NA,lights_physical_fragment:LA,lights_physical_pars_fragment:UA,lights_fragment_begin:OA,lights_fragment_maps:PA,lights_fragment_end:IA,lightprobes_pars_fragment:FA,logdepthbuf_fragment:zA,logdepthbuf_pars_fragment:BA,logdepthbuf_pars_vertex:HA,logdepthbuf_vertex:GA,map_fragment:VA,map_pars_fragment:kA,map_particle_fragment:XA,map_particle_pars_fragment:qA,metalnessmap_fragment:WA,metalnessmap_pars_fragment:YA,morphinstance_vertex:ZA,morphcolor_vertex:KA,morphnormal_vertex:QA,morphtarget_pars_vertex:JA,morphtarget_vertex:jA,normal_fragment_begin:$A,normal_fragment_maps:t1,normal_pars_fragment:e1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:a1,clearcoat_normal_fragment_begin:s1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:l1,opaque_fragment:u1,packing:c1,premultiplied_alpha_fragment:f1,project_vertex:h1,dithering_fragment:d1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:v1,shadowmap_vertex:S1,shadowmask_pars_fragment:x1,skinbase_vertex:M1,skinning_pars_vertex:y1,skinning_vertex:E1,skinnormal_vertex:T1,specularmap_fragment:b1,specularmap_pars_fragment:A1,tonemapping_fragment:R1,tonemapping_pars_fragment:C1,transmission_fragment:w1,transmission_pars_fragment:D1,uv_pars_fragment:N1,uv_pars_vertex:L1,uv_vertex:U1,worldpos_vertex:O1,background_vert:P1,background_frag:I1,backgroundCube_vert:F1,backgroundCube_frag:z1,cube_vert:B1,cube_frag:H1,depth_vert:G1,depth_frag:V1,distance_vert:k1,distance_frag:X1,equirect_vert:q1,equirect_frag:W1,linedashed_vert:Y1,linedashed_frag:Z1,meshbasic_vert:K1,meshbasic_frag:Q1,meshlambert_vert:J1,meshlambert_frag:j1,meshmatcap_vert:$1,meshmatcap_frag:tR,meshnormal_vert:eR,meshnormal_frag:nR,meshphong_vert:iR,meshphong_frag:aR,meshphysical_vert:sR,meshphysical_frag:rR,meshtoon_vert:oR,meshtoon_frag:lR,points_vert:uR,points_frag:cR,shadow_vert:fR,shadow_frag:hR,sprite_vert:dR,sprite_frag:pR},kt={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},fa={basic:{uniforms:Kn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Kn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Kn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Kn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Kn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Be(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Kn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Kn([kt.points,kt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Kn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Kn([kt.common,kt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Kn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Kn([kt.sprite,kt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:Kn([kt.common,kt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:Kn([kt.lights,kt.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};fa.physical={uniforms:Kn([fa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};const Oc={r:0,b:0,g:0},mR=new hn,Zx=new ce;Zx.set(-1,0,0,0,1,0,0,0,1);function gR(o,e,i,s,l,f){const h=new Be(0);let d=l===!0?0:1,m,p,v=null,_=0,S=null;function E(L){let F=L.isScene===!0?L.background:null;if(F&&F.isTexture){const P=L.backgroundBlurriness>0;F=e.get(F,P)}return F}function b(L){let F=!1;const P=E(L);P===null?M(h,d):P&&P.isColor&&(M(P,1),F=!0);const N=o.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,f):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||F)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function D(L,F){const P=E(F);P&&P.isCubeTexture?(p===void 0&&(p=new ws(new Xl(1,1,1),new Xa({name:"BackgroundCubeMaterial",uniforms:Eo(fa.backgroundCube.uniforms),vertexShader:fa.backgroundCube.vertexShader,fragmentShader:fa.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(N,U,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=P,p.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(mR.makeRotationFromEuler(F.backgroundRotation)).transpose(),P.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Zx),p.material.toneMapped=Le.getTransfer(P.colorSpace)!==Je,(v!==P||_!==P.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,v=P,_=P.version,S=o.toneMapping),p.layers.enableAll(),L.unshift(p,p.geometry,p.material,0,0,null)):P&&P.isTexture&&(m===void 0&&(m=new ws(new rf(2,2),new Xa({name:"BackgroundMaterial",uniforms:Eo(fa.background.uniforms),vertexShader:fa.background.vertexShader,fragmentShader:fa.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=P,m.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,m.material.toneMapped=Le.getTransfer(P.colorSpace)!==Je,P.matrixAutoUpdate===!0&&P.updateMatrix(),m.material.uniforms.uvTransform.value.copy(P.matrix),(v!==P||_!==P.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,v=P,_=P.version,S=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function M(L,F){L.getRGB(Oc,qx(o)),i.buffers.color.setClear(Oc.r,Oc.g,Oc.b,F,f)}function y(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(L,F=1){h.set(L),d=F,M(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(L){d=L,M(h,d)},render:b,addToRenderList:D,dispose:y}}function _R(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=S(null);let f=l,h=!1;function d(z,Z,ot,G,j){let q=!1;const V=_(z,G,ot,Z);f!==V&&(f=V,p(f.object)),q=E(z,G,ot,j),q&&b(z,G,ot,j),j!==null&&e.update(j,o.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,P(z,Z,ot,G),j!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function m(){return o.createVertexArray()}function p(z){return o.bindVertexArray(z)}function v(z){return o.deleteVertexArray(z)}function _(z,Z,ot,G){const j=G.wireframe===!0;let q=s[Z.id];q===void 0&&(q={},s[Z.id]=q);const V=z.isInstancedMesh===!0?z.id:0;let ut=q[V];ut===void 0&&(ut={},q[V]=ut);let et=ut[ot.id];et===void 0&&(et={},ut[ot.id]=et);let ct=et[j];return ct===void 0&&(ct=S(m()),et[j]=ct),ct}function S(z){const Z=[],ot=[],G=[];for(let j=0;j<i;j++)Z[j]=0,ot[j]=0,G[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:ot,attributeDivisors:G,object:z,attributes:{},index:null}}function E(z,Z,ot,G){const j=f.attributes,q=Z.attributes;let V=0;const ut=ot.getAttributes();for(const et in ut)if(ut[et].location>=0){const Mt=j[et];let Vt=q[et];if(Vt===void 0&&(et==="instanceMatrix"&&z.instanceMatrix&&(Vt=z.instanceMatrix),et==="instanceColor"&&z.instanceColor&&(Vt=z.instanceColor)),Mt===void 0||Mt.attribute!==Vt||Vt&&Mt.data!==Vt.data)return!0;V++}return f.attributesNum!==V||f.index!==G}function b(z,Z,ot,G){const j={},q=Z.attributes;let V=0;const ut=ot.getAttributes();for(const et in ut)if(ut[et].location>=0){let Mt=q[et];Mt===void 0&&(et==="instanceMatrix"&&z.instanceMatrix&&(Mt=z.instanceMatrix),et==="instanceColor"&&z.instanceColor&&(Mt=z.instanceColor));const Vt={};Vt.attribute=Mt,Mt&&Mt.data&&(Vt.data=Mt.data),j[et]=Vt,V++}f.attributes=j,f.attributesNum=V,f.index=G}function D(){const z=f.newAttributes;for(let Z=0,ot=z.length;Z<ot;Z++)z[Z]=0}function M(z){y(z,0)}function y(z,Z){const ot=f.newAttributes,G=f.enabledAttributes,j=f.attributeDivisors;ot[z]=1,G[z]===0&&(o.enableVertexAttribArray(z),G[z]=1),j[z]!==Z&&(o.vertexAttribDivisor(z,Z),j[z]=Z)}function L(){const z=f.newAttributes,Z=f.enabledAttributes;for(let ot=0,G=Z.length;ot<G;ot++)Z[ot]!==z[ot]&&(o.disableVertexAttribArray(ot),Z[ot]=0)}function F(z,Z,ot,G,j,q,V){V===!0?o.vertexAttribIPointer(z,Z,ot,j,q):o.vertexAttribPointer(z,Z,ot,G,j,q)}function P(z,Z,ot,G){D();const j=G.attributes,q=ot.getAttributes(),V=Z.defaultAttributeValues;for(const ut in q){const et=q[ut];if(et.location>=0){let ct=j[ut];if(ct===void 0&&(ut==="instanceMatrix"&&z.instanceMatrix&&(ct=z.instanceMatrix),ut==="instanceColor"&&z.instanceColor&&(ct=z.instanceColor)),ct!==void 0){const Mt=ct.normalized,Vt=ct.itemSize,Ht=e.get(ct);if(Ht===void 0)continue;const w=Ht.buffer,Q=Ht.type,_t=Ht.bytesPerElement,yt=Q===o.INT||Q===o.UNSIGNED_INT||ct.gpuType===xm;if(ct.isInterleavedBufferAttribute){const Et=ct.data,Rt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Jt=ct.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let mt=0;mt<et.locationSize;mt++)y(et.location+mt,Et.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let mt=0;mt<et.locationSize;mt++)M(et.location+mt);o.bindBuffer(o.ARRAY_BUFFER,w);for(let mt=0;mt<et.locationSize;mt++)F(et.location+mt,Vt/et.locationSize,Q,Mt,Rt*_t,(Jt+Vt/et.locationSize*mt)*_t,yt)}else{if(ct.isInstancedBufferAttribute){for(let Et=0;Et<et.locationSize;Et++)y(et.location+Et,ct.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Et=0;Et<et.locationSize;Et++)M(et.location+Et);o.bindBuffer(o.ARRAY_BUFFER,w);for(let Et=0;Et<et.locationSize;Et++)F(et.location+Et,Vt/et.locationSize,Q,Mt,Vt*_t,Vt/et.locationSize*Et*_t,yt)}}else if(V!==void 0){const Mt=V[ut];if(Mt!==void 0)switch(Mt.length){case 2:o.vertexAttrib2fv(et.location,Mt);break;case 3:o.vertexAttrib3fv(et.location,Mt);break;case 4:o.vertexAttrib4fv(et.location,Mt);break;default:o.vertexAttrib1fv(et.location,Mt)}}}}L()}function N(){Y();for(const z in s){const Z=s[z];for(const ot in Z){const G=Z[ot];for(const j in G){const q=G[j];for(const V in q)v(q[V].object),delete q[V];delete G[j]}}delete s[z]}}function U(z){if(s[z.id]===void 0)return;const Z=s[z.id];for(const ot in Z){const G=Z[ot];for(const j in G){const q=G[j];for(const V in q)v(q[V].object),delete q[V];delete G[j]}}delete s[z.id]}function x(z){for(const Z in s){const ot=s[Z];for(const G in ot){const j=ot[G];if(j[z.id]===void 0)continue;const q=j[z.id];for(const V in q)v(q[V].object),delete q[V];delete j[z.id]}}}function C(z){for(const Z in s){const ot=s[Z],G=z.isInstancedMesh===!0?z.id:0,j=ot[G];if(j!==void 0){for(const q in j){const V=j[q];for(const ut in V)v(V[ut].object),delete V[ut];delete j[q]}delete ot[G],Object.keys(ot).length===0&&delete s[Z]}}}function Y(){B(),h=!0,f!==l&&(f=l,p(f.object))}function B(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:B,dispose:N,releaseStatesOfGeometry:U,releaseStatesOfObject:C,releaseStatesOfProgram:x,initAttributes:D,enableAttribute:M,disableUnusedAttributes:L}}function vR(o,e,i){let s;function l(m){s=m}function f(m,p){o.drawArrays(s,m,p),i.update(p,s,1)}function h(m,p,v){v!==0&&(o.drawArraysInstanced(s,m,p,v),i.update(p,s,v))}function d(m,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,p,0,v);let S=0;for(let E=0;E<v;E++)S+=p[E];i.update(S,s,1)}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d}function SR(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(x){return!(x!==pa&&s.convert(x)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(x){const C=x===_a&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Si&&x!==da&&!C&&s.convert(x)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function m(x){if(x==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=m(p);v!==p&&(oe("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),F=o.getParameter(o.MAX_VARYING_VECTORS),P=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),N=o.getParameter(o.MAX_SAMPLES),U=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:S,reversedDepthBuffer:_,maxTextures:E,maxVertexTextures:b,maxTextureSize:D,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:L,maxVaryings:F,maxFragmentUniforms:P,maxSamples:N,samples:U}}function xR(o){const e=this;let i=null,s=0,l=!1,f=!1;const h=new Ba,d=new ce,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,S){const E=_.length!==0||S||s!==0||l;return l=S,s=_.length,E},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,S){i=v(_,S,0)},this.setState=function(_,S,E){const b=_.clippingPlanes,D=_.clipIntersection,M=_.clipShadows,y=o.get(_);if(!l||b===null||b.length===0||f&&!M)f?v(null):p();else{const L=f?0:s,F=L*4;let P=y.clippingState||null;m.value=P,P=v(b,S,F,E);for(let N=0;N!==F;++N)P[N]=i[N];y.clippingState=P,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=L}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(_,S,E,b){const D=_!==null?_.length:0;let M=null;if(D!==0){if(M=m.value,b!==!0||M===null){const y=E+D*4,L=S.matrixWorldInverse;d.getNormalMatrix(L),(M===null||M.length<y)&&(M=new Float32Array(y));for(let F=0,P=E;F!==D;++F,P+=4)h.copy(_[F]).applyMatrix4(L,d),h.normal.toArray(M,P),M[P+3]=h.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,M}}class Lm extends ma{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Vx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Xl(5,5,5),f=new Xa({name:"CubemapFromEquirect",uniforms:Eo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ri,blending:vo});f.uniforms.tEquirect.value=i;const h=new ws(l,f),d=i.minFilter;return i.minFilter===Ga&&(i.minFilter=Qn),new lm(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(f)}}const RS=256,MR=3,yR=20,Kx=256,Qx=16,ER=3,TR=new tt,bR=new Be;class af{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lm(1,10,null),this._boxMesh=new ws(new Xl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,l=100,f={}){const{size:h=256,position:d=TR}=f,m=this._renderer;this._setSize(h);const p=this._allocateTarget(),v=this._getSourceTarget(!0);i>0&&(v.texture.mipmapsAutoUpdate=!1);const _=m.autoClear,S=m.autoClearColor,E=m.autoClearDepth,b=m.autoClearStencil,D=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,D===null&&(e.background=m.getClearColor(bR));const M=new lm(s,l,v);return M.position.copy(d),M.update(m,e),m.autoClear=_,m.autoClearColor=S,m.autoClearDepth=E,m.autoClearStencil=b,e.background=D,i>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=DS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(RS,Ux(e))}_fromTexture(e,i){e.mapping===xo||e.mapping===Il?this._setSize(e.image.length===0?RS:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=CS(e,!1,!1),s=Math.log2(e)-MR;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=CS(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const l=this._boxMesh,f=this._cubeCamera;l.material=s,f.renderTarget=e,f.activeMipmapLevel=i;const h=e.width>>i;e.viewport.set(0,0,h,h),f.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===xo||e.mapping===Il?(this._cubemapMaterial===null&&(this._cubemapMaterial=DS()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wS()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=AR(),this._integrationMaterial=RR());const i=this._cubeSize,s=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/Qx);for(let h=0;h<=s;h++){const d=af.lodToRoughness(h,s);if(h>s-ER)f.roughness.value=d,this._renderCube(e,h,this._integrationMaterial);else{const m=d>0?Math.log2(i)+.5*Math.log2(6/(Kx*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=m,this._renderCube(e,h,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=CR());const s=this._blurMaterial,l=s.uniforms,f=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=f.texture,this._renderCube(e,0,s),l.envMap.value=e.texture,this._renderCube(f,0,s)}}function CS(o,e,i){return new Lm(o,{minFilter:Ga,generateMipmaps:e,type:_a,colorSpace:jc,depthBuffer:i})}function ql(o,e,i){return new Xa({name:o,uniforms:e,vertexShader:Se.cube_vert,fragmentShader:i,side:ri,blending:vo,depthTest:!1,depthWrite:!1})}function AR(){return ql("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kx}u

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
	`)}function RR(){return ql("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qx}},`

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
	`)}function CR(){return ql("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yR}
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
	`)}function wS(){return ql("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function DS(){return ql("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wR(o){let e=new WeakMap,i=new WeakMap,s=null;function l(S,E=!1){return S==null?null:E?h(S):f(S)}function f(S){if(S&&S.isTexture){const E=S.mapping;if(E===zd||E===Bd)if(e.has(S)){const b=e.get(S).texture;return d(b,S.mapping)}else{const b=S.image;if(b&&b.height>0){const D=new Lm(b.height);return D.fromEquirectangularTexture(o,S),e.set(S,D),S.addEventListener("dispose",p),d(D.texture,S.mapping)}else return null}}return S}function h(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){const E=S.mapping,b=E===zd||E===Bd,D=E===xo||E===Il;if(b||D){let M=i.get(S);const y=M!==void 0?M.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==y)return s===null&&(s=new af(o)),M=b?s.fromEquirectangular(S,M):s.fromCubemap(S,M),M.texture.pmremVersion=S.pmremVersion,i.set(S,M),M.texture;if(M!==void 0)return M.texture;{const L=S.image;return b&&L&&L.height>0||D&&L&&m(L)?(s===null&&(s=new af(o)),M=b?s.fromEquirectangular(S):s.fromCubemap(S),M.texture.pmremVersion=S.pmremVersion,i.set(S,M),S.addEventListener("dispose",v),M.texture):null}}}return S}function d(S,E){return E===zd?S.mapping=xo:E===Bd&&(S.mapping=Il),S}function m(S){let E=0;const b=6;for(let D=0;D<b;D++)S[D]!==void 0&&E++;return E===b}function p(S){const E=S.target;E.removeEventListener("dispose",p);const b=e.get(E);b!==void 0&&(e.delete(E),b.dispose())}function v(S){const E=S.target;E.removeEventListener("dispose",v);const b=i.get(E);b!==void 0&&(i.delete(E),b.dispose())}function _(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:_}}function DR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=o.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&qc("WebGLRenderer: "+s+" extension not supported."),l}}}function NR(o,e,i,s){const l={},f=new WeakMap,h=new FinalizationRegistry(b=>delete l[b]);function d(b){m(b.target)}function m(b){b.index!==null&&e.remove(b.index);for(const M in b.attributes)e.remove(b.attributes[M]);b.removeEventListener("dispose",d),delete l[b.id],h.unregister(b);const D=f.get(b);D&&(e.remove(D),f.delete(b)),s.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,i.memory.geometries--}function p(b,D){return l[D.id]!==void 0||(D.addEventListener("dispose",d),l[D.id]=new WeakRef(D),h.register(D,D.id,D),i.memory.geometries++),D}function v(b){const D=b.attributes;for(const M in D)e.update(D[M],o.ARRAY_BUFFER)}function _(b){const D=b.index,M=b.attributes.position;let y=0;if(M===void 0)return;const L=D!==null?D.array.length:M.array.length/3-1,F=M.count>=65535?Hx:Bx,P=new F(Math.ceil(L/3)*6,1),N=P.array;if(D!==null){const x=D.array;y=D.version;for(let C=0,Y=0;C<L;C+=3){const B=x[C+0],z=x[C+1],Z=x[C+2];N[Y++]=B,N[Y++]=z,N[Y++]=z,N[Y++]=Z,N[Y++]=Z,N[Y++]=B}}else{y=M.version;for(let x=0,C=0;x<L;x+=3){const Y=x+0,B=x+1,z=x+2;N[C++]=Y,N[C++]=B,N[C++]=B,N[C++]=z,N[C++]=z,N[C++]=Y}}P.version=y;const U=f.get(b);U&&e.remove(U),f.set(b,P)}function S(b){const D=f.get(b);if(D){const M=b.index;M!==null&&D.version<M.version&&_(b)}else _(b);return f.get(b)}function E(){for(const b in l){const D=l[b].deref();D!==void 0&&m(D)}}return{get:p,update:v,getWireframeAttribute:S,dispose:E}}function LR(o,e,i){let s;function l(_){s=_}let f,h;function d(_){f=_.type,h=_.bytesPerElement}function m(_,S){o.drawElements(s,S,f,_*h),i.update(S,s,1)}function p(_,S,E){E!==0&&(o.drawElementsInstanced(s,S,f,_*h,E),i.update(S,s,E))}function v(_,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,f,_,0,E);let D=0;for(let M=0;M<E;M++)D+=S[M];i.update(D,s,1)}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=v}function UR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:ke("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function OR(o,e,i){const s=new WeakMap,l=new fn;function f(h,d,m){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let S=s.get(d);if(S===void 0||S.count!==_){let B=function(){C.dispose(),s.delete(d),d.removeEventListener("dispose",B)};var E=B;S!==void 0&&S.texture.dispose();const b=d.morphAttributes.position!==void 0,D=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],F=d.morphAttributes.color||[];let P=0;b===!0&&(P=1),D===!0&&(P=2),M===!0&&(P=3);let N=d.attributes.position.count*P,U=1;N>e.maxTextureSize&&(U=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const x=new Float32Array(N*U*4*_),C=new Ix(x,N,U,_);C.type=da,C.needsUpdate=!0;const Y=P*4;for(let z=0;z<_;z++){const Z=y[z],ot=L[z],G=F[z],j=N*U*4*z;for(let q=0;q<Z.count;q++){const V=q*Y;b===!0&&(l.fromBufferAttribute(Z,q),x[j+V+0]=l.x,x[j+V+1]=l.y,x[j+V+2]=l.z,x[j+V+3]=0),D===!0&&(l.fromBufferAttribute(ot,q),x[j+V+4]=l.x,x[j+V+5]=l.y,x[j+V+6]=l.z,x[j+V+7]=0),M===!0&&(l.fromBufferAttribute(G,q),x[j+V+8]=l.x,x[j+V+9]=l.y,x[j+V+10]=l.z,x[j+V+11]=G.itemSize===4?l.w:1)}}S={count:_,texture:C,size:new ve(N,U)},s.set(d,S),d.addEventListener("dispose",B)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let M=0;M<p.length;M++)b+=p[M];const D=d.morphTargetsRelative?1:1-b;m.getUniforms().setValue(o,"morphTargetBaseInfluence",D),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function PR(o,e,i,s,l){let f=new WeakMap;function h(p){const v=l.render.frame,_=p.geometry,S=e.get(p,_);if(f.get(S)!==v&&(e.update(S),f.set(S,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),f.get(p)!==v&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),f.set(p,v))),p.isSkinnedMesh){const E=p.skeleton;f.get(E)!==v&&(E.update(),f.set(E,v))}return S}function d(){f=new WeakMap}function m(p){const v=p.target;v.removeEventListener("dispose",m),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:h,dispose:d}}const IR={[px]:"LINEAR_TONE_MAPPING",[mx]:"REINHARD_TONE_MAPPING",[gx]:"CINEON_TONE_MAPPING",[_x]:"ACES_FILMIC_TONE_MAPPING",[Sx]:"AGX_TONE_MAPPING",[xx]:"NEUTRAL_TONE_MAPPING",[vx]:"CUSTOM_TONE_MAPPING"};function FR(o,e,i,s,l,f){const h=new ma(e,i,{type:o,depthBuffer:l,stencilBuffer:f,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,m=null,p=null;const v=new va;v.setAttribute("position",new Ji([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new Ji([0,2,0,0,2,0],2));const _=new Rb({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),S=new ws(v,_),E=new Db(-1,1,1,-1,0,1);let b=null,D=null,M=!1,y,L=null,F=[],P=!1;this.setSize=function(N,U){h.setSize(N,U),d!==null&&d.setSize(N,U),m!==null&&m.setSize(N,U);for(let x=0;x<F.length;x++){const C=F[x];C.setSize&&C.setSize(N,U)}},this.setEffects=function(N){F=N,P=F.length>0&&F[0].isRenderPass===!0;const U=h.width,x=h.height;F.length>0&&d===null&&(d=new ma(U,x,{type:_a,depthBuffer:!1,stencilBuffer:!1}),m=new ma(U,x,{type:_a,depthBuffer:!1,stencilBuffer:!1}));const C=l===!0&&F.some(Y=>Y.needsDepthTexture===!0);C!==(h.depthTexture!==null)&&(C===!0&&p===null&&(p=new yo(U,x),f===!0&&(p.format=As,p.type=Mo)),h.dispose(),h.depthTexture=C?p:null,h.resolveDepthBuffer=C,h.storeMultisampledDepthBuffer=C);for(let Y=0;Y<F.length;Y++){const B=F[Y];B.setSize&&B.setSize(U,x),C&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(p)}},this.begin=function(N,U){if(M||N.toneMapping===Va&&F.length===0)return!1;if(L=U,U!==null){const x=U.width,C=U.height;(h.width!==x||h.height!==C)&&this.setSize(x,C)}return P===!1&&N.setRenderTarget(h),y=N.toneMapping,N.toneMapping=Va,!0},this.hasRenderPass=function(){return P},this.end=function(N,U){N.toneMapping=y,M=!0;let x=h,C=d;for(let Y=0;Y<F.length;Y++){const B=F[Y];B.enabled!==!1&&(B.render(N,C,x,U),B.needsSwap!==!1&&(x=C,C=C===d?m:d))}if(b!==N.outputColorSpace||D!==N.toneMapping){b=N.outputColorSpace,D=N.toneMapping,_.defines={},Le.getTransfer(b)===Je&&(_.defines.SRGB_TRANSFER="");const Y=IR[D];Y&&(_.defines[Y]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=x.texture,N.setRenderTarget(L),N.render(S,E),L=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),m!==null&&m.dispose(),v.dispose(),_.dispose()}}const Jx=new Jn,jx=new yo(1,1),$x=new kx(1),tM=new Ix,eM=new nb,nM=new Vx,NS=[],LS=[],US=new Float32Array(16),OS=new Float32Array(9),PS=new Float32Array(4);function Ao(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=NS[l];if(f===void 0&&(f=new Float32Array(l),NS[l]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function An(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Rn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function of(o,e){let i=LS[e];i===void 0&&(i=new Int32Array(e),LS[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function zR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function BR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2fv(this.addr,e),Rn(i,e)}}function HR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(An(i,e))return;o.uniform3fv(this.addr,e),Rn(i,e)}}function GR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4fv(this.addr,e),Rn(i,e)}}function VR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(An(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Rn(i,e)}else{if(An(i,s))return;PS.set(s),o.uniformMatrix2fv(this.addr,!1,PS),Rn(i,s)}}function kR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(An(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Rn(i,e)}else{if(An(i,s))return;OS.set(s),o.uniformMatrix3fv(this.addr,!1,OS),Rn(i,s)}}function XR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(An(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Rn(i,e)}else{if(An(i,s))return;US.set(s),o.uniformMatrix4fv(this.addr,!1,US),Rn(i,s)}}function qR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function WR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2iv(this.addr,e),Rn(i,e)}}function YR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(An(i,e))return;o.uniform3iv(this.addr,e),Rn(i,e)}}function ZR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4iv(this.addr,e),Rn(i,e)}}function KR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function QR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2uiv(this.addr,e),Rn(i,e)}}function JR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(An(i,e))return;o.uniform3uiv(this.addr,e),Rn(i,e)}}function jR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4uiv(this.addr,e),Rn(i,e)}}function lf(o){return o.version===0&&(o.compareFunction=Dx,o.needsUpdate=!0),o}function $R(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?f=lf(jx):f=Jx,i.setTexture2D(e||f,l)}function t3(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||eM,l)}function e3(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=lf($x):f=nM,i.setTextureCube(e||f,l)}function n3(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||tM,l)}function i3(o){switch(o){case 5126:return zR;case 35664:return BR;case 35665:return HR;case 35666:return GR;case 35674:return VR;case 35675:return kR;case 35676:return XR;case 5124:case 35670:return qR;case 35667:case 35671:return WR;case 35668:case 35672:return YR;case 35669:case 35673:return ZR;case 5125:return KR;case 36294:return QR;case 36295:return JR;case 36296:return jR;case 35678:case 36198:case 36298:case 36306:case 35682:return $R;case 35679:case 36299:case 36307:return t3;case 35680:case 36300:case 36308:case 36293:return e3;case 36289:case 36303:case 36311:case 36292:return n3}}function a3(o,e){o.uniform1fv(this.addr,e)}function s3(o,e){const i=Ao(e,this.size,2);o.uniform2fv(this.addr,i)}function r3(o,e){const i=Ao(e,this.size,3);o.uniform3fv(this.addr,i)}function o3(o,e){const i=Ao(e,this.size,4);o.uniform4fv(this.addr,i)}function l3(o,e){const i=Ao(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function u3(o,e){const i=Ao(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function c3(o,e){const i=Ao(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function f3(o,e){o.uniform1iv(this.addr,e)}function h3(o,e){o.uniform2iv(this.addr,e)}function d3(o,e){o.uniform3iv(this.addr,e)}function p3(o,e){o.uniform4iv(this.addr,e)}function m3(o,e){o.uniform1uiv(this.addr,e)}function g3(o,e){o.uniform2uiv(this.addr,e)}function _3(o,e){o.uniform3uiv(this.addr,e)}function v3(o,e){o.uniform4uiv(this.addr,e)}function S3(o,e,i){const s=this.cache,l=e.length,f=of(i,l);An(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));let h;this.type===o.SAMPLER_2D_SHADOW?h=lf(jx):h=Jx;for(let d=0;d!==l;++d)i.setTexture2D(e[d]||h,f[d])}function x3(o,e,i){const s=this.cache,l=e.length,f=of(i,l);An(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||eM,f[h])}function M3(o,e,i){const s=this.cache,l=e.length,f=of(i,l);An(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));let h;this.type===o.SAMPLER_CUBE_SHADOW?h=lf($x):h=nM;for(let d=0;d!==l;++d)i.setTextureCube(e[d]||h,f[d])}function y3(o,e,i){const s=this.cache,l=e.length,f=of(i,l);An(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||tM,f[h])}function E3(o){switch(o){case 5126:return a3;case 35664:return s3;case 35665:return r3;case 35666:return o3;case 35674:return l3;case 35675:return u3;case 35676:return c3;case 5124:case 35670:return f3;case 35667:case 35671:return h3;case 35668:case 35672:return d3;case 35669:case 35673:return p3;case 5125:return m3;case 36294:return g3;case 36295:return _3;case 36296:return v3;case 35678:case 36198:case 36298:case 36306:case 35682:return S3;case 35679:case 36299:case 36307:return x3;case 35680:case 36300:case 36308:case 36293:return M3;case 36289:case 36303:case 36311:case 36292:return y3}}class T3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=i3(i.type)}}class b3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=E3(i.type)}}class A3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],s)}}}const lp=/(\w+)(\])?(\[|\.)?/g;function IS(o,e){o.seq.push(e),o.map[e.id]=e}function R3(o,e,i){const s=o.name,l=s.length;for(lp.lastIndex=0;;){const f=lp.exec(s),h=lp.lastIndex;let d=f[1];const m=f[2]==="]",p=f[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){IS(i,p===void 0?new T3(d,o,e):new b3(d,o,e));break}else{let _=i.map[d];_===void 0&&(_=new A3(d),IS(i,_)),i=_}}}class Wc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=e.getActiveUniform(i,h),m=e.getUniformLocation(i,d.name);R3(d,m,this)}const l=[],f=[];for(const h of this.seq)h.type===e.SAMPLER_2D_SHADOW||h.type===e.SAMPLER_CUBE_SHADOW||h.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(h):f.push(h);l.length>0&&(this.seq=l.concat(f))}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],m=s[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function FS(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const C3=37297;let w3=0;function D3(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const zS=new ce;function N3(o){Le._getMatrix(zS,Le.workingColorSpace,o);const e=`mat3( ${zS.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case $c:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function BS(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+D3(o.getShaderSource(e),d)}else return f}function L3(o,e){const i=N3(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const U3={[px]:"Linear",[mx]:"Reinhard",[gx]:"Cineon",[_x]:"ACESFilmic",[Sx]:"AgX",[xx]:"Neutral",[vx]:"Custom"};function O3(o,e){const i=U3[e];return i===void 0?(oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Pc=new tt;function P3(){Le.getLuminanceCoefficients(Pc);const o=Pc.x.toFixed(4),e=Pc.y.toFixed(4),i=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dl).join(`
`)}function F3(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function z3(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Dl(o){return o!==""}function HS(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function GS(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const B3=/^[ \t]*#include +<([\w\d./]+)>/gm;function um(o){return o.replace(B3,H3)}function H3(o,e){const i=Se[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return um(i)}const G3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function VS(o){return o.replace(G3,V3)}function V3(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function kS(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const k3={[Hc]:"SHADOWMAP_TYPE_PCF",[Cl]:"SHADOWMAP_TYPE_VSM"};function X3(o){return k3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const q3={[Il]:"ENVMAP_MODE_REFRACTION"};function W3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":q3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Y3={[dx]:"ENVMAP_BLENDING_MULTIPLY",[MT]:"ENVMAP_BLENDING_MIX",[yT]:"ENVMAP_BLENDING_ADD"};function Z3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":Y3[o.combine]||"ENVMAP_BLENDING_NONE"}function K3(o,e,i,s){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=X3(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=W3(i),_=Z3(i),S=I3(i),E=F3(f),b=l.createProgram();let D,M,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(D=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Dl).join(`
`),D.length>0&&(D+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Dl).join(`
`),M.length>0&&(M+=`
`)):(D=[kS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dl).join(`
`),M=[kS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Va?"#define TONE_MAPPING":"",i.toneMapping!==Va?Se.tonemapping_pars_fragment:"",i.toneMapping!==Va?O3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,L3("linearToOutputTexel",i.outputColorSpace),P3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Dl).join(`
`)),h=um(h),h=HS(h,i),h=GS(h,i),d=um(d),d=HS(d,i),d=GS(d,i),h=VS(h),d=VS(d),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,D=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,M=["#define varying in",i.glslVersion===eS?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===eS?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const L=y+D+h,F=y+M+d,P=FS(l,l.VERTEX_SHADER,L),N=FS(l,l.FRAGMENT_SHADER,F);l.attachShader(b,P),l.attachShader(b,N),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function U(B){if(o.debug.checkShaderErrors){const z=l.getProgramInfoLog(b)||"",Z=l.getShaderInfoLog(P)||"",ot=l.getShaderInfoLog(N)||"",G=z.trim(),j=Z.trim(),q=ot.trim();let V=!0,ut=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(V=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,P,N);else{const et=BS(l,P,"vertex"),ct=BS(l,N,"fragment");ke("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+G+`
`+et+`
`+ct)}else G!==""?oe("WebGLProgram: Program Info Log:",G):(j===""||q==="")&&(ut=!1);ut&&(B.diagnostics={runnable:V,programLog:G,vertexShader:{log:j,prefix:D},fragmentShader:{log:q,prefix:M}})}l.deleteShader(P),l.deleteShader(N),x=new Wc(l,b),C=z3(l,b)}let x;this.getUniforms=function(){return x===void 0&&U(this),x};let C;this.getAttributes=function(){return C===void 0&&U(this),C};let Y=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=l.getProgramParameter(b,C3)),Y},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=w3++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=P,this.fragmentShader=N,this}let Q3=0;class J3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new j3(e),i.set(e,s)),s}}class j3{constructor(e){this.id=Q3++,this.code=e,this.usedTimes=0}}function $3(o){return o===rr||o===Qc||o===Jc}function tC(o,e,i,s,l,f){const h=new Fx,d=new J3,m=new Set,p=[],v=new Map,_=s.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(x){return m.add(x),x===0?"uv":`uv${x}`}function b(x,C,Y,B,z,Z){const ot=B.fog,G=z.geometry,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||j,q),ut=S[x.type];let et=s.precision;x.precision!==null&&(et=s.getMaxPrecision(x.precision),et!==x.precision&&oe("WebGLProgram.getParameters:",x.precision,"not supported, using",et,"instead."));const ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Mt=ct!==void 0?ct.length:0;let Vt=0;G.morphAttributes.position!==void 0&&(Vt=1),G.morphAttributes.normal!==void 0&&(Vt=2),G.morphAttributes.color!==void 0&&(Vt=3);let Ht,w,Q,_t;if(ut){const Gt=fa[ut];Ht=Gt.vertexShader,w=Gt.fragmentShader}else{Ht=x.vertexShader,w=x.fragmentShader;const Gt=d.getVertexShaderStage(x),He=d.getFragmentShaderStage(x);d.update(x,Gt,He),Q=Gt.id,_t=He.id}const yt=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),Rt=z.isInstancedMesh===!0,Jt=z.isBatchedMesh===!0,mt=!!x.map,Pt=!!x.matcap,fe=!!V,ue=fe&&V.isPMREMTexture===!0,Fe=!!x.aoMap,Re=!!x.lightMap,ye=!!x.bumpMap&&x.wireframe===!1,jt=!!x.normalMap,je=!!x.displacementMap,Pe=!!x.emissiveMap,qe=!!x.metalnessMap,dn=!!x.roughnessMap,rn=x.anisotropy>0,W=x.clearcoat>0,re=x.diffuseRoughness>0,Te=x.dispersion>0,Ce=x.retroreflectivity>0,Ot=x.iridescence>0,ze=x.sheen>0,$t=x.transmission>0,ee=rn&&!!x.anisotropyMap,O=W&&!!x.clearcoatMap,T=W&&!!x.clearcoatNormalMap,nt=W&&!!x.clearcoatRoughnessMap,bt=re&&!!x.diffuseRoughnessMap,xt=Ot&&!!x.iridescenceMap,Dt=Ot&&!!x.iridescenceThicknessMap,It=ze&&!!x.sheenColorMap,ht=ze&&!!x.sheenRoughnessMap,gt=!!x.specularMap,Nt=!!x.specularColorMap,H=!!x.specularIntensityMap,pt=$t&&!!x.transmissionMap,dt=$t&&!!x.thicknessMap,Lt=!!x.gradientMap,At=!!x.alphaMap,Ut=x.alphaTest>0,Qt=!!x.alphaHash,ne=!!x.extensions;let Tt=Va;x.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Tt=o.toneMapping);const qt=ue?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,he={shaderID:ut,shaderType:x.type,shaderName:x.name,vertexShader:Ht,fragmentShader:w,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:_t,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:et,batching:Jt,batchingColor:Jt&&z._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&z.instanceColor!==null,instancingMorph:Rt&&z.morphTexture!==null,outputColorSpace:yt===null?o.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:mt,matcap:Pt,envMap:fe,envMapMode:fe&&V.mapping,envMapPMREM:ue,envMapMaxLod:ue?qt.length-1:null,envMapSize:ue?qt[0].width:null,aoMap:Fe,lightMap:Re,bumpMap:ye,normalMap:jt,displacementMap:je,emissiveMap:Pe,normalMapObjectSpace:jt&&x.normalMapType===bT,normalMapTangentSpace:jt&&x.normalMapType===tS,packedNormalMap:jt&&x.normalMapType===tS&&$3(x.normalMap.format),metalnessMap:qe,roughnessMap:dn,anisotropy:rn,anisotropyMap:ee,clearcoat:W,clearcoatMap:O,clearcoatNormalMap:T,clearcoatRoughnessMap:nt,diffuseRoughness:re,diffuseRoughnessMap:bt,dispersion:Te,retroreflection:Ce,iridescence:Ot,iridescenceMap:xt,iridescenceThicknessMap:Dt,sheen:ze,sheenColorMap:It,sheenRoughnessMap:ht,specularMap:gt,specularColorMap:Nt,specularIntensityMap:H,transmission:$t,transmissionMap:pt,thicknessMap:dt,gradientMap:Lt,opaque:x.transparent===!1&&x.blending===Ll&&x.alphaToCoverage===!1,alphaMap:At,alphaTest:Ut,alphaHash:Qt,combine:x.combine,mapUv:mt&&E(x.map.channel),aoMapUv:Fe&&E(x.aoMap.channel),lightMapUv:Re&&E(x.lightMap.channel),bumpMapUv:ye&&E(x.bumpMap.channel),normalMapUv:jt&&E(x.normalMap.channel),displacementMapUv:je&&E(x.displacementMap.channel),emissiveMapUv:Pe&&E(x.emissiveMap.channel),metalnessMapUv:qe&&E(x.metalnessMap.channel),roughnessMapUv:dn&&E(x.roughnessMap.channel),anisotropyMapUv:ee&&E(x.anisotropyMap.channel),clearcoatMapUv:O&&E(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&E(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&E(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&E(x.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&E(x.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&E(x.iridescenceThicknessMap.channel),sheenColorMapUv:It&&E(x.sheenColorMap.channel),sheenRoughnessMapUv:ht&&E(x.sheenRoughnessMap.channel),specularMapUv:gt&&E(x.specularMap.channel),specularColorMapUv:Nt&&E(x.specularColorMap.channel),specularIntensityMapUv:H&&E(x.specularIntensityMap.channel),transmissionMapUv:pt&&E(x.transmissionMap.channel),thicknessMapUv:dt&&E(x.thicknessMap.channel),alphaMapUv:At&&E(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(jt||rn),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(mt||At),fog:!!ot,useFog:x.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&jt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Et,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Vt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:Z.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:x.dithering,shadowMapEnabled:o.shadowMap.enabled&&Y.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,decodeVideoTexture:mt&&x.map.isVideoTexture===!0&&Le.getTransfer(x.map.colorSpace)===Je,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&Le.getTransfer(x.emissiveMap.colorSpace)===Je,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ha,flipSided:x.side===ri,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ne&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&x.extensions.multiDraw===!0||Jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return he.vertexUv1s=m.has(1),he.vertexUv2s=m.has(2),he.vertexUv3s=m.has(3),m.clear(),he}function D(x){const C=[];if(x.shaderID?C.push(x.shaderID):(C.push(x.customVertexShaderID),C.push(x.customFragmentShaderID)),x.defines!==void 0)for(const Y in x.defines)C.push(Y),C.push(x.defines[Y]);return x.isRawShaderMaterial===!1&&(M(C,x),y(C,x),C.push(o.outputColorSpace)),C.push(x.customProgramCacheKey),C.join()}function M(x,C){x.push(C.precision),x.push(C.outputColorSpace),x.push(C.envMapMode),x.push(C.envMapPMREM),x.push(C.envMapMaxLod),x.push(C.envMapSize),x.push(C.mapUv),x.push(C.alphaMapUv),x.push(C.lightMapUv),x.push(C.aoMapUv),x.push(C.bumpMapUv),x.push(C.normalMapUv),x.push(C.displacementMapUv),x.push(C.emissiveMapUv),x.push(C.metalnessMapUv),x.push(C.roughnessMapUv),x.push(C.anisotropyMapUv),x.push(C.clearcoatMapUv),x.push(C.clearcoatNormalMapUv),x.push(C.clearcoatRoughnessMapUv),x.push(C.diffuseRoughnessMapUv),x.push(C.iridescenceMapUv),x.push(C.iridescenceThicknessMapUv),x.push(C.sheenColorMapUv),x.push(C.sheenRoughnessMapUv),x.push(C.specularMapUv),x.push(C.specularColorMapUv),x.push(C.specularIntensityMapUv),x.push(C.transmissionMapUv),x.push(C.thicknessMapUv),x.push(C.combine),x.push(C.fogExp2),x.push(C.sizeAttenuation),x.push(C.morphTargetsCount),x.push(C.numSunLights),x.push(C.numDirLights),x.push(C.numPointLights),x.push(C.numSpotLights),x.push(C.numSpotLightMaps),x.push(C.numHemiLights),x.push(C.numRectAreaLights),x.push(C.numSunLightShadows),x.push(C.numDirLightShadows),x.push(C.numPointLightShadows),x.push(C.numSpotLightShadows),x.push(C.numSpotLightShadowsWithMaps),x.push(C.numLightProbes),x.push(C.numLightProbeGrids),x.push(C.shadowMapType),x.push(C.toneMapping),x.push(C.numClippingPlanes),x.push(C.numClipIntersection),x.push(C.depthPacking)}function y(x,C){h.disableAll(),C.instancing&&h.enable(0),C.instancingColor&&h.enable(1),C.instancingMorph&&h.enable(2),C.matcap&&h.enable(3),C.envMap&&h.enable(4),C.normalMapObjectSpace&&h.enable(5),C.normalMapTangentSpace&&h.enable(6),C.clearcoat&&h.enable(7),C.iridescence&&h.enable(8),C.alphaTest&&h.enable(9),C.vertexColors&&h.enable(10),C.vertexAlphas&&h.enable(11),C.vertexUv1s&&h.enable(12),C.vertexUv2s&&h.enable(13),C.vertexUv3s&&h.enable(14),C.vertexTangents&&h.enable(15),C.anisotropy&&h.enable(16),C.alphaHash&&h.enable(17),C.batching&&h.enable(18),C.dispersion&&h.enable(19),C.retroreflection&&h.enable(24),C.diffuseRoughness&&h.enable(25),C.batchingColor&&h.enable(20),C.gradientMap&&h.enable(21),C.packedNormalMap&&h.enable(22),C.vertexNormals&&h.enable(23),x.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),C.numLightProbeGrids>0&&h.enable(22),C.hasPositionAttribute&&h.enable(23),x.push(h.mask)}function L(x){const C=S[x.type];let Y;if(C){const B=fa[C];Y=Tb.clone(B.uniforms)}else Y=x.uniforms;return Y}function F(x,C){let Y=v.get(C);return Y!==void 0?++Y.usedTimes:(Y=new K3(o,C,x,l),p.push(Y),v.set(C,Y)),Y}function P(x){if(--x.usedTimes===0){const C=p.indexOf(x);p[C]=p[p.length-1],p.pop(),v.delete(x.cacheKey),x.destroy()}}function N(x){d.remove(x)}function U(){d.dispose()}return{getParameters:b,getProgramCacheKey:D,getUniforms:L,acquireProgram:F,releaseProgram:P,releaseShaderCache:N,programs:p,dispose:U}}function eC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function nC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function XS(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function qS(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function h(S){let E=0;return S.isInstancedMesh&&(E+=2),S.isSkinnedMesh&&(E+=1),E}function d(S,E,b,D,M,y){let L=o[e];return L===void 0?(L={id:S.id,object:S,geometry:E,material:b,materialVariant:h(S),groupOrder:D,renderOrder:S.renderOrder,z:M,group:y},o[e]=L):(L.id=S.id,L.object=S,L.geometry=E,L.material=b,L.materialVariant=h(S),L.groupOrder=D,L.renderOrder=S.renderOrder,L.z=M,L.group=y),e++,L}function m(S,E,b,D,M,y,L){L.reversedDepth===!0&&(M=-M);const F=d(S,E,b,D,M,y);b.transmission>0?s.push(F):b.transparent===!0?l.push(F):i.push(F)}function p(S,E,b,D,M,y){const L=d(S,E,b,D,M,y);b.transmission>0?s.unshift(L):b.transparent===!0?l.unshift(L):i.unshift(L)}function v(S,E){i.length>1&&i.sort(S||nC),s.length>1&&s.sort(E||XS),l.length>1&&l.sort(E||XS)}function _(){for(let S=e,E=o.length;S<E;S++){const b=o[S];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:m,unshift:p,finish:_,sort:v}}function iC(){let o=new WeakMap;function e(s,l){const f=o.get(s);let h;return f===void 0?(h=new qS,o.set(s,[h])):l>=f.length?(h=new qS,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function aC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new tt,color:new Be};break;case"SpotLight":i={position:new tt,direction:new tt,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new tt,color:new Be,distance:0,decay:0};break;case"HemisphereLight":i={direction:new tt,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":i={color:new Be,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return o[e.id]=i,i}}}function sC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let rC=0;function oC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function lC(o){const e=new aC,i=sC(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new tt);const l=new tt,f=new hn,h=new hn;function d(p){let v=0,_=0,S=0;for(let Z=0;Z<9;Z++)s.probe[Z].set(0,0,0);let E=0,b=0,D=0,M=0,y=0,L=0,F=0,P=0,N=0,U=0,x=0,C=0,Y=0,B=0;p.sort(oC);for(let Z=0,ot=p.length;Z<ot;Z++){const G=p[Z],j=G.color,q=G.intensity,V=G.distance;let ut=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===rr?ut=G.shadow.map.texture:ut=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)v+=j.r*q,_+=j.g*q,S+=j.b*q;else if(G.isLightProbe){for(let et=0;et<9;et++)s.probe[et].addScaledVector(G.sh.coefficients[et],q);B++}else if(G.isSunLight){const et=e.get(G);if(et.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ct=G.shadow,Mt=i.get(G);Mt.shadowIntensity=ct.intensity,Mt.shadowBias=ct.bias,Mt.shadowNormalBias=ct.normalBias,Mt.shadowRadius=ct.radius,Mt.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),s.sunShadow[b]=Mt,s.sunShadowMap[b]=ut;const Vt=ct.getViewportCount();for(let Ht=0;Ht<Vt;Ht++)s.sunShadowMatrix[D+Ht]=ct.getMatrix(Ht),s.sunShadowCascade[D+Ht]=ct._cascadeData[Ht];D+=Vt,b++}s.sun[E]=et,E++}else if(G.isDirectionalLight){const et=e.get(G);if(et.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ct=G.shadow,Mt=i.get(G);Mt.shadowIntensity=ct.intensity,Mt.shadowBias=ct.bias,Mt.shadowNormalBias=ct.normalBias,Mt.shadowRadius=ct.radius,Mt.shadowMapSize=ct.mapSize,s.directionalShadow[M]=Mt,s.directionalShadowMap[M]=ut,s.directionalShadowMatrix[M]=G.shadow.matrix,N++}s.directional[M]=et,M++}else if(G.isSpotLight){const et=e.get(G);et.position.setFromMatrixPosition(G.matrixWorld),et.color.copy(j).multiplyScalar(q),et.distance=V,et.coneCos=Math.cos(G.angle),et.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),et.decay=G.decay,s.spot[L]=et;const ct=G.shadow;if(G.map&&(s.spotLightMap[C]=G.map,C++,ct.updateMatrices(G),G.castShadow&&Y++),s.spotLightMatrix[L]=ct.matrix,G.castShadow){const Mt=i.get(G);Mt.shadowIntensity=ct.intensity,Mt.shadowBias=ct.bias,Mt.shadowNormalBias=ct.normalBias,Mt.shadowRadius=ct.radius,Mt.shadowMapSize=ct.mapSize,s.spotShadow[L]=Mt,s.spotShadowMap[L]=ut,x++}L++}else if(G.isRectAreaLight){const et=e.get(G);et.color.copy(j).multiplyScalar(q),et.halfWidth.set(G.width*.5,0,0),et.halfHeight.set(0,G.height*.5,0),s.rectArea[F]=et,F++}else if(G.isPointLight){const et=e.get(G);if(et.color.copy(G.color).multiplyScalar(G.intensity),et.distance=G.distance,et.decay=G.decay,G.castShadow){const ct=G.shadow,Mt=i.get(G);Mt.shadowIntensity=ct.intensity,Mt.shadowBias=ct.bias,Mt.shadowNormalBias=ct.normalBias,Mt.shadowRadius=ct.radius,Mt.shadowMapSize=ct.mapSize,Mt.shadowCameraNear=ct.camera.near,Mt.shadowCameraFar=ct.camera.far,s.pointShadow[y]=Mt,s.pointShadowMap[y]=ut,s.pointShadowMatrix[y]=G.shadow.matrix,U++}s.point[y]=et,y++}else if(G.isHemisphereLight){const et=e.get(G);et.skyColor.copy(G.color).multiplyScalar(q),et.groundColor.copy(G.groundColor).multiplyScalar(q),s.hemi[P]=et,P++}}F>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=kt.LTC_FLOAT_1,s.rectAreaLTC2=kt.LTC_FLOAT_2):(s.rectAreaLTC1=kt.LTC_HALF_1,s.rectAreaLTC2=kt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=_,s.ambient[2]=S;const z=s.hash;(z.sunLength!==E||z.directionalLength!==M||z.pointLength!==y||z.spotLength!==L||z.rectAreaLength!==F||z.hemiLength!==P||z.numSunShadows!==b||z.numDirectionalShadows!==N||z.numPointShadows!==U||z.numSpotShadows!==x||z.numSpotMaps!==C||z.numLightProbes!==B)&&(s.sun.length=E,s.directional.length=M,s.spot.length=L,s.rectArea.length=F,s.point.length=y,s.hemi.length=P,s.sunShadow.length=b,s.sunShadowMap.length=b,s.sunShadowMatrix.length=D,s.sunShadowCascade.length=D,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.directionalShadowMatrix.length=N,s.pointShadow.length=U,s.pointShadowMap.length=U,s.pointShadowMatrix.length=U,s.spotShadow.length=x,s.spotShadowMap.length=x,s.spotLightMatrix.length=x+C-Y,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=Y,s.numLightProbes=B,z.sunLength=E,z.directionalLength=M,z.pointLength=y,z.spotLength=L,z.rectAreaLength=F,z.hemiLength=P,z.numSunShadows=b,z.numDirectionalShadows=N,z.numPointShadows=U,z.numSpotShadows=x,z.numSpotMaps=C,z.numLightProbes=B,s.version=rC++)}function m(p,v){let _=0,S=0,E=0,b=0,D=0,M=0;const y=v.matrixWorldInverse;for(let L=0,F=p.length;L<F;L++){const P=p[L];if(P.isSunLight){const N=s.sun[_];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(y),_++}else if(P.isDirectionalLight){const N=s.directional[S];N.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(y),S++}else if(P.isSpotLight){const N=s.spot[b];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(y),N.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(y),b++}else if(P.isRectAreaLight){const N=s.rectArea[D];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(y),h.identity(),f.copy(P.matrixWorld),f.premultiply(y),h.extractRotation(f),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),N.halfWidth.applyMatrix4(h),N.halfHeight.applyMatrix4(h),D++}else if(P.isPointLight){const N=s.point[E];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(y),E++}else if(P.isHemisphereLight){const N=s.hemi[M];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(y),M++}}}return{setup:d,setupView:m,state:s}}function WS(o){const e=new lC(o),i=[],s=[],l=[];function f(_){v.camera=_,i.length=0,s.length=0,l.length=0}function h(_){_.isLightProbeGrid?l.push(_):i.push(_)}function d(_){s.push(_)}function m(){e.setup(i),l.sort((_,S)=>_.priority-S.priority||_.id-S.id)}function p(_){e.setupView(i,_)}const v={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:v,setupLights:m,setupLightsView:p,pushLight:h,pushShadow:d}}function uC(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new WS(o),e.set(l,[d])):f>=h.length?(d=new WS(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const cC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fC=`uniform sampler2D shadow_pass;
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
}`,hC=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],dC=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],YS=new hn,Al=new tt,up=new tt;function pC(o,e,i){let s=new nf;const l=new ve,f=new ve,h=new fn,d=new Cb,m=new wb,p={},v=i.maxTextureSize,_={[sr]:ri,[ri]:sr,[ha]:ha},S=new Xa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:cC,fragmentShader:fC}),E=S.clone();E.defines.HORIZONTAL_PASS=1;const b=new va;b.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new ws(b,S),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let y=this.type;this.render=function(U,x,C){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||U.length===0)return;this.type===aT&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hc);const Y=o.getRenderTarget(),B=o.getActiveCubeFace(),z=o.getActiveMipmapLevel(),Z=o.state;Z.setBlending(vo),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const ot=y!==this.type;ot&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(j=>j.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,j=U.length;G<j;G++){const q=U[G],V=q.shadow;if(V===void 0){oe("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;l.copy(V.mapSize);const ut=V.getFrameExtents();l.multiply(ut),f.copy(V.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/ut.x),l.x=f.x*ut.x,V.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/ut.y),l.y=f.y*ut.y,V.mapSize.y=f.y));const et=o.state.buffers.depth.getReversed();if(V.camera._reversedDepth=et,V.map===null||ot===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Cl){if(q.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ma(l.x,l.y,{format:rr,type:_a,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new yo(l.x,l.y,da),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=Cs,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Gn,V.map.depthTexture.magFilter=Gn}else q.isPointLight?(V.map=new Lm(l.x),V.map.depthTexture=new kx(l.x,ga)):(V.map=new ma(l.x,l.y),V.map.depthTexture=new yo(l.x,l.y,ga)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=Cs,this.type===Hc?(V.map.depthTexture.compareFunction=et?wx:Cx,V.map.depthTexture.minFilter=Qn,V.map.depthTexture.magFilter=Qn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Gn,V.map.depthTexture.magFilter=Gn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==l.x||V.map.height!==l.y)&&V.map.setSize(l.x,l.y);const ct=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,C);const Mt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:C.layers;for(let Vt=0;Vt<ct;Vt++){const Ht=V.getCamera(Vt);if(q.isPointLight){const w=V.camera,Q=V.matrix,_t=q.distance||w.far;_t!==w.far&&(w.far=_t,w.updateProjectionMatrix()),Al.setFromMatrixPosition(q.matrixWorld),w.position.copy(Al),up.copy(w.position),up.add(hC[Vt]),w.up.copy(dC[Vt]),w.lookAt(up),w.updateMatrixWorld(),Q.makeTranslation(-Al.x,-Al.y,-Al.z),YS.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),V._frustum.setFromProjectionMatrix(YS,w.coordinateSystem,w.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)o.setRenderTarget(V.map,Vt),o.clear();else{Vt===0&&(o.setRenderTarget(V.map),o.clear());const w=V.getViewport(Vt);h.set(f.x*w.x,f.y*w.y,f.x*w.z,f.y*w.w),Z.viewport(h)}s=V.getFrustum(Vt),P(x,C,Ht,q,Mt,this.type)}V.isPointLightShadow!==!0&&this.type===Cl&&L(V,C),V.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(Y,B,z)};function L(U,x){const C=e.update(D);S.defines.VSM_SAMPLES!==U.blurSamples&&(S.defines.VSM_SAMPLES=U.blurSamples,E.defines.VSM_SAMPLES=U.blurSamples,S.needsUpdate=!0,E.needsUpdate=!0),U.mapPass===null?U.mapPass=new ma(l.x,l.y,{format:rr,type:_a}):(U.mapPass.width!==U.map.width||U.mapPass.height!==U.map.height)&&U.mapPass.setSize(U.map.width,U.map.height),S.uniforms.shadow_pass.value=U.map.depthTexture,S.uniforms.resolution.value.set(U.map.width,U.map.height),S.uniforms.radius.value=U.radius,o.setRenderTarget(U.mapPass),o.clear(),o.renderBufferDirect(x,null,C,S,D,null),E.uniforms.shadow_pass.value=U.mapPass.texture,E.uniforms.resolution.value.set(U.map.width,U.map.height),E.uniforms.radius.value=U.radius,o.setRenderTarget(U.map),o.clear(),o.renderBufferDirect(x,null,C,E,D,null)}function F(U,x,C,Y){let B=null;const z=C.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(z!==void 0)B=z;else if(B=C.isPointLight===!0?m:d,o.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const Z=B.uuid,ot=x.uuid;let G=p[Z];G===void 0&&(G={},p[Z]=G);let j=G[ot];j===void 0&&(j=B.clone(),G[ot]=j,x.addEventListener("dispose",N)),B=j}if(B.visible=x.visible,B.wireframe=x.wireframe,Y===Cl?B.side=x.shadowSide!==null?x.shadowSide:x.side:B.side=x.shadowSide!==null?x.shadowSide:_[x.side],B.alphaMap=x.alphaMap,B.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,B.map=x.map,B.clipShadows=x.clipShadows,B.clippingPlanes=x.clippingPlanes,B.clipIntersection=x.clipIntersection,B.displacementMap=x.displacementMap,B.displacementScale=x.displacementScale,B.displacementBias=x.displacementBias,B.wireframeLinewidth=x.wireframeLinewidth,B.linewidth=x.linewidth,C.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const Z=o.properties.get(B);Z.light=C}return B}function P(U,x,C,Y,B,z){if(U.visible===!1)return;if(U.layers.test(B)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&z===Cl)&&(!U.frustumCulled||U.intersectsFrustum(s))){U.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,U.matrixWorld);const G=e.update(U),j=U.material;if(Array.isArray(j)){const q=G.groups;for(let V=0,ut=q.length;V<ut;V++){const et=q[V],ct=j[et.materialIndex];if(ct&&ct.visible){const Mt=F(U,ct,Y,z);U.onBeforeShadow(o,U,x,C,G,Mt,et),o.renderBufferDirect(C,null,G,Mt,U,et),U.onAfterShadow(o,U,x,C,G,Mt,et)}}}else if(j.visible){const q=F(U,j,Y,z);U.onBeforeShadow(o,U,x,C,G,q,null),o.renderBufferDirect(C,null,G,q,U,null),U.onAfterShadow(o,U,x,C,G,q,null)}}const ot=U.children;for(let G=0,j=ot.length;G<j;G++)P(ot[G],x,C,Y,B,z)}function N(U){U.target.removeEventListener("dispose",N);for(const C in p){const Y=p[C],B=U.target.uuid;B in Y&&(Y[B].dispose(),delete Y[B])}}}function mC(o,e){function i(){let H=!1;const pt=new fn;let dt=null;const Lt=new fn(0,0,0,0);return{setMask:function(At){dt!==At&&!H&&(o.colorMask(At,At,At,At),dt=At)},setLocked:function(At){H=At},setClear:function(At,Ut,Qt,ne,Tt){Tt===!0&&(At*=ne,Ut*=ne,Qt*=ne),pt.set(At,Ut,Qt,ne),Lt.equals(pt)===!1&&(o.clearColor(At,Ut,Qt,ne),Lt.copy(pt))},reset:function(){H=!1,dt=null,Lt.set(-1,0,0,0)}}}function s(){let H=!1,pt=!1,dt=null,Lt=null,At=null;return{setReversed:function(Ut){if(pt!==Ut){const Qt=e.get("EXT_clip_control");Ut?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),pt=Ut;const ne=At;At=null,this.setClear(ne)}},getReversed:function(){return pt},setTest:function(Ut){Ut?Et(o.DEPTH_TEST):Rt(o.DEPTH_TEST)},setMask:function(Ut){dt!==Ut&&!H&&(o.depthMask(Ut),dt=Ut)},setFunc:function(Ut){if(pt&&(Ut=PT[Ut]),Lt!==Ut){switch(Ut){case Mp:o.depthFunc(o.NEVER);break;case yp:o.depthFunc(o.ALWAYS);break;case Ep:o.depthFunc(o.LESS);break;case Pl:o.depthFunc(o.LEQUAL);break;case Tp:o.depthFunc(o.EQUAL);break;case bp:o.depthFunc(o.GEQUAL);break;case Ap:o.depthFunc(o.GREATER);break;case Rp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Lt=Ut}},setLocked:function(Ut){H=Ut},setClear:function(Ut){At!==Ut&&(At=Ut,pt&&(Ut=1-Ut),o.clearDepth(Ut))},reset:function(){H=!1,dt=null,Lt=null,At=null,pt=!1}}}function l(){let H=!1,pt=null,dt=null,Lt=null,At=null,Ut=null,Qt=null,ne=null,Tt=null;return{setTest:function(qt){H||(qt?Et(o.STENCIL_TEST):Rt(o.STENCIL_TEST))},setMask:function(qt){pt!==qt&&!H&&(o.stencilMask(qt),pt=qt)},setFunc:function(qt,he,Gt){(dt!==qt||Lt!==he||At!==Gt)&&(o.stencilFunc(qt,he,Gt),dt=qt,Lt=he,At=Gt)},setOp:function(qt,he,Gt){(Ut!==qt||Qt!==he||ne!==Gt)&&(o.stencilOp(qt,he,Gt),Ut=qt,Qt=he,ne=Gt)},setLocked:function(qt){H=qt},setClear:function(qt){Tt!==qt&&(o.clearStencil(qt),Tt=qt)},reset:function(){H=!1,pt=null,dt=null,Lt=null,At=null,Ut=null,Qt=null,ne=null,Tt=null}}}const f=new i,h=new s,d=new l;let m={};const p=new WeakMap;let v={},_={},S={},E=new WeakMap,b=[],D=null,M=!1,y=null,L=null,F=null,P=null,N=null,U=null,x=null,C=new Be(0,0,0),Y=0,B=!1,z=null,Z=null,ot=null,G=null,j=null;const q=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ut=0;const et=o.getParameter(o.VERSION);et.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(et)[1]),V=ut>=1):et.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),V=ut>=2);let ct=null,Mt={};const Vt=o.getParameter(o.SCISSOR_BOX),Ht=o.getParameter(o.VIEWPORT),w=new fn().fromArray(Vt),Q=new fn().fromArray(Ht);function _t(H,pt,dt,Lt){const At=new Uint8Array(4),Ut=o.createTexture();o.bindTexture(H,Ut),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qt=0;Qt<dt;Qt++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(pt,0,o.RGBA,1,1,Lt,0,o.RGBA,o.UNSIGNED_BYTE,At):o.texImage2D(pt+Qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,At);return Ut}const yt={};yt[o.TEXTURE_2D]=_t(o.TEXTURE_2D,o.TEXTURE_2D,1),yt[o.TEXTURE_CUBE_MAP]=_t(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[o.TEXTURE_2D_ARRAY]=_t(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),yt[o.TEXTURE_3D]=_t(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Et(o.DEPTH_TEST),h.setFunc(Pl),ye(!1),jt(Jv),Et(o.CULL_FACE),Fe(vo);function Et(H){v[H]!==!0&&(o.enable(H),v[H]=!0)}function Rt(H){v[H]!==!1&&(o.disable(H),v[H]=!1)}function Jt(H,pt){return S[H]!==pt?(o.bindFramebuffer(H,pt),S[H]=pt,H===o.DRAW_FRAMEBUFFER&&(S[o.FRAMEBUFFER]=pt),H===o.FRAMEBUFFER&&(S[o.DRAW_FRAMEBUFFER]=pt),!0):!1}function mt(H,pt){let dt=b,Lt=!1;if(H){dt=E.get(pt),dt===void 0&&(dt=[],E.set(pt,dt));const At=H.textures;if(dt.length!==At.length||dt[0]!==o.COLOR_ATTACHMENT0){for(let Ut=0,Qt=At.length;Ut<Qt;Ut++)dt[Ut]=o.COLOR_ATTACHMENT0+Ut;dt.length=At.length,Lt=!0}}else dt[0]!==o.BACK&&(dt[0]=o.BACK,Lt=!0);Lt&&o.drawBuffers(dt)}function Pt(H){return D!==H?(o.useProgram(H),D=H,!0):!1}const fe={[ar]:o.FUNC_ADD,[sT]:o.FUNC_SUBTRACT,[rT]:o.FUNC_REVERSE_SUBTRACT};fe[oT]=o.MIN,fe[lT]=o.MAX;const ue={[uT]:o.ZERO,[xp]:o.ONE,[cT]:o.SRC_COLOR,[hx]:o.SRC_ALPHA,[gT]:o.SRC_ALPHA_SATURATE,[pT]:o.DST_COLOR,[hT]:o.DST_ALPHA,[fT]:o.ONE_MINUS_SRC_COLOR,[Kc]:o.ONE_MINUS_SRC_ALPHA,[mT]:o.ONE_MINUS_DST_COLOR,[dT]:o.ONE_MINUS_DST_ALPHA,[_T]:o.CONSTANT_COLOR,[vT]:o.ONE_MINUS_CONSTANT_COLOR,[ST]:o.CONSTANT_ALPHA,[xT]:o.ONE_MINUS_CONSTANT_ALPHA};function Fe(H,pt,dt,Lt,At,Ut,Qt,ne,Tt,qt){if(H===vo){M===!0&&(Rt(o.BLEND),M=!1);return}if(M===!1&&(Et(o.BLEND),M=!0),H!==fx){if(H!==y||qt!==B){if((L!==ar||N!==ar)&&(o.blendEquation(o.FUNC_ADD),L=ar,N=ar),qt)switch(H){case Ll:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Sp:o.blendFunc(o.ONE,o.ONE);break;case jv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case $v:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:ke("WebGLState: Invalid blending: ",H);break}else switch(H){case Ll:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Sp:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case jv:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $v:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",H);break}F=null,P=null,U=null,x=null,C.set(0,0,0),Y=0,y=H,B=qt}return}At=At||pt,Ut=Ut||dt,Qt=Qt||Lt,(pt!==L||At!==N)&&(o.blendEquationSeparate(fe[pt],fe[At]),L=pt,N=At),(dt!==F||Lt!==P||Ut!==U||Qt!==x)&&(o.blendFuncSeparate(ue[dt],ue[Lt],ue[Ut],ue[Qt]),F=dt,P=Lt,U=Ut,x=Qt),(ne.equals(C)===!1||Tt!==Y)&&(o.blendColor(ne.r,ne.g,ne.b,Tt),C.copy(ne),Y=Tt),y=H,B=!1}function Re(H,pt){H.side===ha?Rt(o.CULL_FACE):Et(o.CULL_FACE);let dt=H.side===ri;pt&&(dt=!dt),ye(dt),H.blending===Ll&&H.transparent===!1?Fe(vo):Fe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),h.setFunc(H.depthFunc),h.setTest(H.depthTest),h.setMask(H.depthWrite),f.setMask(H.colorWrite);const Lt=H.stencilWrite;d.setTest(Lt),Lt&&(d.setMask(H.stencilWriteMask),d.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),d.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Pe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Et(o.SAMPLE_ALPHA_TO_COVERAGE):Rt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ye(H){z!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),z=H)}function jt(H){H!==nT?(Et(o.CULL_FACE),H!==Z&&(H===Jv?o.cullFace(o.BACK):H===iT?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Rt(o.CULL_FACE),Z=H}function je(H){H!==ot&&(V&&o.lineWidth(H),ot=H)}function Pe(H,pt,dt){H?(Et(o.POLYGON_OFFSET_FILL),(G!==pt||j!==dt)&&(G=pt,j=dt,h.getReversed()&&(pt=-pt,dt=-dt),o.polygonOffset(pt,dt))):Rt(o.POLYGON_OFFSET_FILL)}function qe(H){H?Et(o.SCISSOR_TEST):Rt(o.SCISSOR_TEST)}function dn(H){H===void 0&&(H=o.TEXTURE0+q-1),ct!==H&&(o.activeTexture(H),ct=H)}function rn(H,pt,dt){dt===void 0&&(ct===null?dt=o.TEXTURE0+q-1:dt=ct);let Lt=Mt[dt];Lt===void 0&&(Lt={type:void 0,texture:void 0},Mt[dt]=Lt),(Lt.type!==H||Lt.texture!==pt)&&(ct!==dt&&(o.activeTexture(dt),ct=dt),o.bindTexture(H,pt||yt[H]),Lt.type=H,Lt.texture=pt)}function W(){const H=Mt[ct];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function re(){try{o.compressedTexImage2D(...arguments)}catch(H){ke("WebGLState:",H)}}function Te(){try{o.compressedTexImage3D(...arguments)}catch(H){ke("WebGLState:",H)}}function Ce(){try{o.texSubImage2D(...arguments)}catch(H){ke("WebGLState:",H)}}function Ot(){try{o.texSubImage3D(...arguments)}catch(H){ke("WebGLState:",H)}}function ze(){try{o.compressedTexSubImage2D(...arguments)}catch(H){ke("WebGLState:",H)}}function $t(){try{o.compressedTexSubImage3D(...arguments)}catch(H){ke("WebGLState:",H)}}function ee(){try{o.texStorage2D(...arguments)}catch(H){ke("WebGLState:",H)}}function O(){try{o.texStorage3D(...arguments)}catch(H){ke("WebGLState:",H)}}function T(){try{o.texImage2D(...arguments)}catch(H){ke("WebGLState:",H)}}function nt(){try{o.texImage3D(...arguments)}catch(H){ke("WebGLState:",H)}}function bt(H){return _[H]!==void 0?_[H]:o.getParameter(H)}function xt(H,pt){_[H]!==pt&&(o.pixelStorei(H,pt),_[H]=pt)}function Dt(H){w.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),w.copy(H))}function It(H){Q.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),Q.copy(H))}function ht(H,pt){let dt=p.get(pt);dt===void 0&&(dt=new WeakMap,p.set(pt,dt));let Lt=dt.get(H);Lt===void 0&&(Lt=o.getUniformBlockIndex(pt,H.name),o.uniformBlockBinding(pt,Lt,Lt),dt.set(H,Lt))}function gt(H,pt,dt){const At=p.get(pt).get(H);m[At]!==dt&&(o.bindBufferBase(o.UNIFORM_BUFFER,At,dt),m[At]=dt)}function Nt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),v={},_={},ct=null,Mt={},S={},m={},E=new WeakMap,b=[],D=null,M=!1,y=null,L=null,F=null,P=null,N=null,U=null,x=null,C=new Be(0,0,0),Y=0,B=!1,z=null,Z=null,ot=null,G=null,j=null,w.set(0,0,o.canvas.width,o.canvas.height),Q.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:Et,disable:Rt,bindFramebuffer:Jt,drawBuffers:mt,useProgram:Pt,setBlending:Fe,setMaterial:Re,setFlipSided:ye,setCullFace:jt,setLineWidth:je,setPolygonOffset:Pe,setScissorTest:qe,activeTexture:dn,bindTexture:rn,unbindTexture:W,compressedTexImage2D:re,compressedTexImage3D:Te,texImage2D:T,texImage3D:nt,pixelStorei:xt,getParameter:bt,updateUBOMapping:ht,uniformBlockBinding:gt,texStorage2D:ee,texStorage3D:O,texSubImage2D:Ce,texSubImage3D:Ot,compressedTexSubImage2D:ze,compressedTexSubImage3D:$t,scissor:Dt,viewport:It,reset:Nt}}function gC(o,e,i,s,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ve,v=new WeakMap,_=new Set;let S;const E=new WeakMap,b=new Set,D=new FinalizationRegistry(O=>b.delete(O));let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(O,T){return M?new OffscreenCanvas(O,T):ef("canvas")}function L(O,T,nt){let bt=1;const xt=ee(O);if((xt.width>nt||xt.height>nt)&&(bt=nt/Math.max(xt.width,xt.height)),bt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const Dt=Math.floor(bt*xt.width),It=Math.floor(bt*xt.height);S===void 0&&(S=y(Dt,It));const ht=T?y(Dt,It):S;return ht.width=Dt,ht.height=It,ht.getContext("2d").drawImage(O,0,0,Dt,It),oe("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Dt+"x"+It+")."),ht}else return"data"in O&&oe("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),O;return O}function F(O){return O.generateMipmaps}function P(O){o.generateMipmap(O)}function N(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(O,T,nt,bt,xt,Dt=!1){if(O!==null){if(o[O]!==void 0)return o[O];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let It;bt&&(It=e.get("EXT_texture_norm16"),It||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=T;if(T===o.RED&&(nt===o.FLOAT&&(ht=o.R32F),nt===o.HALF_FLOAT&&(ht=o.R16F),nt===o.UNSIGNED_BYTE&&(ht=o.R8),nt===o.UNSIGNED_SHORT&&It&&(ht=It.R16_EXT),nt===o.SHORT&&It&&(ht=It.R16_SNORM_EXT)),T===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.R8UI),nt===o.UNSIGNED_SHORT&&(ht=o.R16UI),nt===o.UNSIGNED_INT&&(ht=o.R32UI),nt===o.BYTE&&(ht=o.R8I),nt===o.SHORT&&(ht=o.R16I),nt===o.INT&&(ht=o.R32I)),T===o.RG&&(nt===o.FLOAT&&(ht=o.RG32F),nt===o.HALF_FLOAT&&(ht=o.RG16F),nt===o.UNSIGNED_BYTE&&(ht=o.RG8),nt===o.UNSIGNED_SHORT&&It&&(ht=It.RG16_EXT),nt===o.SHORT&&It&&(ht=It.RG16_SNORM_EXT)),T===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RG8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RG16UI),nt===o.UNSIGNED_INT&&(ht=o.RG32UI),nt===o.BYTE&&(ht=o.RG8I),nt===o.SHORT&&(ht=o.RG16I),nt===o.INT&&(ht=o.RG32I)),T===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),nt===o.UNSIGNED_INT&&(ht=o.RGB32UI),nt===o.BYTE&&(ht=o.RGB8I),nt===o.SHORT&&(ht=o.RGB16I),nt===o.INT&&(ht=o.RGB32I)),T===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),nt===o.UNSIGNED_INT&&(ht=o.RGBA32UI),nt===o.BYTE&&(ht=o.RGBA8I),nt===o.SHORT&&(ht=o.RGBA16I),nt===o.INT&&(ht=o.RGBA32I)),T===o.RGB&&(nt===o.UNSIGNED_SHORT&&It&&(ht=It.RGB16_EXT),nt===o.SHORT&&It&&(ht=It.RGB16_SNORM_EXT),nt===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),nt===o.UNSIGNED_INT_10F_11F_11F_REV&&(ht=o.R11F_G11F_B10F)),T===o.RGBA){const gt=Dt?$c:Le.getTransfer(xt);nt===o.FLOAT&&(ht=o.RGBA32F),nt===o.HALF_FLOAT&&(ht=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(ht=gt===Je?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT&&It&&(ht=It.RGBA16_EXT),nt===o.SHORT&&It&&(ht=It.RGBA16_SNORM_EXT),nt===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function x(O,T){let nt;return O?T===null||T===ga||T===Mo?nt=o.DEPTH24_STENCIL8:T===da?nt=o.DEPTH32F_STENCIL8:T===Fl&&(nt=o.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ga||T===Mo?nt=o.DEPTH_COMPONENT24:T===da?nt=o.DEPTH_COMPONENT32F:T===Fl&&(nt=o.DEPTH_COMPONENT16),nt}function C(O,T){return F(O)===!0||O.isFramebufferTexture&&O.minFilter!==Gn&&O.minFilter!==Qn?Math.log2(Math.max(T.width,T.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?T.mipmaps.length:1}function Y(O){const T=new WeakRef(O);s.get(O).__ref=T,b.add(T),D.register(O,T,T)}function B(O){const T=s.get(O).__ref;T!==void 0&&(b.delete(T),D.unregister(T))}function z(O){ot(O.target)}function Z(O){G(O.target)}function ot(O){O.removeEventListener("dispose",z),B(O),q(O),O.isVideoTexture&&v.delete(O),O.isHTMLTexture&&_.delete(O)}function G(O){O.removeEventListener("dispose",Z),B(O),ut(O)}function j(){for(const O of b){const T=O.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):ot(T))}b.clear(),_.clear()}function q(O){const T=s.get(O);if(T.__webglInit===void 0)return;const nt=O.source,bt=E.get(nt);if(bt){const xt=bt[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&V(O),Object.keys(bt).length===0&&E.delete(nt)}s.remove(O)}function V(O){const T=s.get(O);o.deleteTexture(T.__webglTexture);const nt=O.source,bt=E.get(nt);delete bt[T.__cacheKey],h.memory.textures--}function ut(O){const T=s.get(O);T.__depthDisposeCallback&&T.__depthDisposeCallback();const nt=O.depthTexture;if(nt&&nt.renderTarget===O&&ot(nt),O.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(T.__webglFramebuffer[xt]))for(let Dt=0;Dt<T.__webglFramebuffer[xt].length;Dt++)o.deleteFramebuffer(T.__webglFramebuffer[xt][Dt]);else o.deleteFramebuffer(T.__webglFramebuffer[xt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[xt])}else{if(Array.isArray(T.__webglFramebuffer))for(let xt=0;xt<T.__webglFramebuffer.length;xt++)o.deleteFramebuffer(T.__webglFramebuffer[xt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xt=0;xt<T.__webglColorRenderbuffer.length;xt++)T.__webglColorRenderbuffer[xt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[xt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const bt=O.textures;for(let xt=0,Dt=bt.length;xt<Dt;xt++){const It=s.get(bt[xt]);It.__webglTexture&&(o.deleteTexture(It.__webglTexture),h.memory.textures--),s.remove(bt[xt])}s.remove(O)}let et=0;function ct(){et=0}function Mt(){return et}function Vt(O){et=O}function Ht(){const O=et;return O>=l.maxTextures&&oe("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+l.maxTextures),et+=1,O}function w(O){const T=[];return T.push(O.wrapS),T.push(O.wrapT),T.push(O.wrapR||0),T.push(O.magFilter),T.push(O.minFilter),T.push(O.anisotropy),T.push(O.internalFormat),T.push(O.format),T.push(O.type),T.push(O.generateMipmaps),T.push(O.mipmapsAutoUpdate),T.push(O.premultiplyAlpha),T.push(O.flipY),T.push(O.unpackAlignment),T.push(O.colorSpace),T.join()}function Q(O,T){const nt=s.get(O);if(O.isVideoTexture&&ze(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&nt.__version!==O.version){const bt=O.image;if(bt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(nt,O,T);return}}else O.isExternalTexture&&(nt.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+T)}function _t(O,T){const nt=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){Re(nt,O,T);return}else O.isExternalTexture&&(nt.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+T)}function yt(O,T){const nt=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){Re(nt,O,T);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+T)}function Et(O,T){const nt=s.get(O);if(O.version>0&&nt.__version!==O.version){ye(nt,O,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+T)}const Rt={[Cp]:o.REPEAT,[Ki]:o.CLAMP_TO_EDGE,[wp]:o.MIRRORED_REPEAT},Jt={[Gn]:o.NEAREST,[ET]:o.NEAREST_MIPMAP_NEAREST,[hc]:o.NEAREST_MIPMAP_LINEAR,[Qn]:o.LINEAR,[Hd]:o.LINEAR_MIPMAP_NEAREST,[Ga]:o.LINEAR_MIPMAP_LINEAR},mt={[RT]:o.NEVER,[Dx]:o.ALWAYS,[CT]:o.LESS,[Cx]:o.LEQUAL,[wT]:o.EQUAL,[wx]:o.GEQUAL,[DT]:o.GREATER,[NT]:o.NOTEQUAL};function Pt(O,T){if(T.type===da&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Qn||T.magFilter===Hd||T.magFilter===hc||T.magFilter===Ga||T.minFilter===Qn||T.minFilter===Hd||T.minFilter===hc||T.minFilter===Ga)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,Rt[T.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,Rt[T.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,Rt[T.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,Jt[T.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,Jt[T.minFilter]),T.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,mt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Gn||T.minFilter!==hc&&T.minFilter!==Ga||T.type===da&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function fe(O,T){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,T.addEventListener("dispose",z),Y(T));const bt=T.source;let xt=E.get(bt);xt===void 0&&(xt={},E.set(bt,xt));const Dt=w(T);if(Dt!==O.__cacheKey){xt[Dt]===void 0&&(xt[Dt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),xt[Dt].usedTimes++;const It=xt[O.__cacheKey];It!==void 0&&(xt[O.__cacheKey].usedTimes--,It.usedTimes===0&&V(T)),O.__cacheKey=Dt,O.__webglTexture=xt[Dt].texture}return nt}function ue(O,T,nt){return Math.floor(Math.floor(O/nt)/T)}function Fe(O,T,nt,bt){const Dt=O.updateRanges;if(Dt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,nt,bt,T.data);else{Dt.sort((H,pt)=>H.start-pt.start);let It=0;for(let H=1;H<Dt.length;H++){const pt=Dt[It],dt=Dt[H],Lt=pt.start+pt.count,At=ue(dt.start,T.width,4),Ut=ue(pt.start,T.width,4);dt.start<=Lt+1&&At===Ut&&ue(dt.start+dt.count-1,T.width,4)===At?pt.count=Math.max(pt.count,dt.start+dt.count-pt.start):(++It,Dt[It]=dt)}Dt.length=It+1;const ht=i.getParameter(o.UNPACK_ROW_LENGTH),gt=i.getParameter(o.UNPACK_SKIP_PIXELS),Nt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let H=0,pt=Dt.length;H<pt;H++){const dt=Dt[H],Lt=Math.floor(dt.start/4),At=Math.ceil(dt.count/4),Ut=Lt%T.width,Qt=Math.floor(Lt/T.width),ne=At,Tt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(o.UNPACK_SKIP_ROWS,Qt),i.texSubImage2D(o.TEXTURE_2D,0,Ut,Qt,ne,Tt,nt,bt,T.data)}O.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ht),i.pixelStorei(o.UNPACK_SKIP_PIXELS,gt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Nt)}}function Re(O,T,nt){let bt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(bt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(bt=o.TEXTURE_3D);const xt=fe(O,T),Dt=T.source;i.bindTexture(bt,O.__webglTexture,o.TEXTURE0+nt);const It=s.get(Dt);if(Dt.version!==It.__version||xt===!0){if(i.activeTexture(o.TEXTURE0+nt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Tt=Le.getPrimaries(Le.workingColorSpace),qt=T.colorSpace===Ha?null:Le.getPrimaries(T.colorSpace),he=T.colorSpace===Ha||Tt===qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment);let gt=L(T.image,!1,l.maxTextureSize);gt=$t(T,gt);const Nt=f.convert(T.format,T.colorSpace),H=f.convert(T.type);let pt=U(T.internalFormat,Nt,H,T.normalized,T.colorSpace,T.isVideoTexture);Pt(bt,T);let dt;const Lt=T.mipmaps,At=T.isVideoTexture!==!0,Ut=It.__version===void 0||xt===!0,Qt=Dt.dataReady,ne=C(T,gt);if(T.isDepthTexture)pt=x(T.format===As,T.type),Ut&&(At?i.texStorage2D(o.TEXTURE_2D,1,pt,gt.width,gt.height):i.texImage2D(o.TEXTURE_2D,0,pt,gt.width,gt.height,0,Nt,H,null));else if(T.isDataTexture)if(Lt.length>0){At&&Ut&&i.texStorage2D(o.TEXTURE_2D,ne,pt,Lt[0].width,Lt[0].height);for(let Tt=0,qt=Lt.length;Tt<qt;Tt++)dt=Lt[Tt],At?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Nt,H,dt.data):i.texImage2D(o.TEXTURE_2D,Tt,pt,dt.width,dt.height,0,Nt,H,dt.data);T.generateMipmaps=!1}else At?(Ut&&i.texStorage2D(o.TEXTURE_2D,ne,pt,gt.width,gt.height),Qt&&Fe(T,gt,Nt,H)):i.texImage2D(o.TEXTURE_2D,0,pt,gt.width,gt.height,0,Nt,H,gt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){At&&Ut&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ne,pt,Lt[0].width,Lt[0].height,gt.depth);for(let Tt=0,qt=Lt.length;Tt<qt;Tt++)if(dt=Lt[Tt],T.format!==pa)if(Nt!==null)if(At){if(Qt)if(T.layerUpdates.size>0){const he=AS(dt.width,dt.height,T.format,T.type);for(const Gt of T.layerUpdates){const He=dt.data.subarray(Gt*he/dt.data.BYTES_PER_ELEMENT,(Gt+1)*he/dt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,Gt,dt.width,dt.height,1,Nt,He)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,dt.width,dt.height,gt.depth,Nt,dt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,pt,dt.width,dt.height,gt.depth,0,dt.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Qt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,dt.width,dt.height,gt.depth,Nt,H,dt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,pt,dt.width,dt.height,gt.depth,0,Nt,H,dt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{At&&Ut&&i.texStorage2D(o.TEXTURE_2D,ne,pt,Lt[0].width,Lt[0].height);for(let Tt=0,qt=Lt.length;Tt<qt;Tt++)dt=Lt[Tt],T.format!==pa?Nt!==null?At?Qt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Nt,dt.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,pt,dt.width,dt.height,0,dt.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,dt.width,dt.height,Nt,H,dt.data):i.texImage2D(o.TEXTURE_2D,Tt,pt,dt.width,dt.height,0,Nt,H,dt.data)}else if(T.isDataArrayTexture)if(At){if(Ut&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ne,pt,gt.width,gt.height,gt.depth),Qt)if(T.layerUpdates.size>0){const Tt=AS(gt.width,gt.height,T.format,T.type);for(const qt of T.layerUpdates){const he=gt.data.subarray(qt*Tt/gt.data.BYTES_PER_ELEMENT,(qt+1)*Tt/gt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,qt,gt.width,gt.height,1,Nt,H,he)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Nt,H,gt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,pt,gt.width,gt.height,gt.depth,0,Nt,H,gt.data);else if(T.isData3DTexture)At?(Ut&&i.texStorage3D(o.TEXTURE_3D,ne,pt,gt.width,gt.height,gt.depth),Qt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Nt,H,gt.data)):i.texImage3D(o.TEXTURE_3D,0,pt,gt.width,gt.height,gt.depth,0,Nt,H,gt.data);else if(T.isFramebufferTexture){if(Ut)if(At)i.texStorage2D(o.TEXTURE_2D,ne,pt,gt.width,gt.height);else{let Tt=gt.width,qt=gt.height;for(let he=0;he<ne;he++)i.texImage2D(o.TEXTURE_2D,he,pt,Tt,qt,0,Nt,H,null),Tt>>=1,qt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in o){const Tt=o.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),gt.parentNode!==Tt){Tt.appendChild(gt),_.add(T),Tt.onpaint=qt=>{const he=qt.changedElements;for(const Gt of _)he.includes(Gt.image)&&(Gt.needsUpdate=!0)},Tt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,gt);else{const he=o.RGBA,Gt=o.RGBA,He=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,he,Gt,He,gt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(At&&Ut){const Tt=ee(Lt[0]);i.texStorage2D(o.TEXTURE_2D,ne,pt,Tt.width,Tt.height)}for(let Tt=0,qt=Lt.length;Tt<qt;Tt++)dt=Lt[Tt],At?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Nt,H,dt):i.texImage2D(o.TEXTURE_2D,Tt,pt,Nt,H,dt);T.generateMipmaps=!1}else if(At){if(Ut){const Tt=ee(gt);i.texStorage2D(o.TEXTURE_2D,ne,pt,Tt.width,Tt.height)}Qt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Nt,H,gt)}else i.texImage2D(o.TEXTURE_2D,0,pt,Nt,H,gt);F(T)&&T.mipmapsAutoUpdate===!0&&P(bt),It.__version=Dt.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function ye(O,T,nt){if(T.image.length!==6)return;const bt=fe(O,T),xt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+nt);const Dt=s.get(xt);if(xt.version!==Dt.__version||bt===!0){i.activeTexture(o.TEXTURE0+nt);const It=Le.getPrimaries(Le.workingColorSpace),ht=T.colorSpace===Ha?null:Le.getPrimaries(T.colorSpace),gt=T.colorSpace===Ha||It===ht?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,H=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let Gt=0;Gt<6;Gt++)!Nt&&!H?pt[Gt]=L(T.image[Gt],!0,l.maxCubemapSize):pt[Gt]=H?T.image[Gt].image:T.image[Gt],pt[Gt]=$t(T,pt[Gt]);const dt=pt[0],Lt=f.convert(T.format,T.colorSpace),At=f.convert(T.type);let Ut=U(T.internalFormat,Lt,At,T.normalized,T.colorSpace);const Qt=T.isVideoTexture!==!0,ne=Dt.__version===void 0||bt===!0,Tt=xt.dataReady;let qt=C(T,dt);Pt(o.TEXTURE_CUBE_MAP,T);let he;if(T.isDepthTexture){if(Ut=x(T.format===As,T.type),ne)if(Qt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ut,dt.width,dt.height);else for(let Gt=0;Gt<6;Gt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ut,dt.width,dt.height,0,Lt,At,null)}else if(Nt){Qt&&ne&&i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,Ut,dt.width,dt.height);for(let Gt=0;Gt<6;Gt++){he=pt[Gt].mipmaps;for(let He=0;He<he.length;He++){const on=he[He];T.format!==pa?Lt!==null?Qt?Tt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He,0,0,on.width,on.height,Lt,on.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He,Ut,on.width,on.height,0,on.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He,0,0,on.width,on.height,Lt,At,on.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He,Ut,on.width,on.height,0,Lt,At,on.data)}}}else{if(he=T.mipmaps,Qt&&ne){he.length>0&&qt++;const Gt=ee(pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,Ut,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(H){Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,pt[Gt].width,pt[Gt].height,Lt,At,pt[Gt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ut,pt[Gt].width,pt[Gt].height,0,Lt,At,pt[Gt].data);for(let He=0;He<he.length;He++){const li=he[He].image[Gt].image;Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He+1,0,0,li.width,li.height,Lt,At,li.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He+1,Ut,li.width,li.height,0,Lt,At,li.data)}}else{Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,Lt,At,pt[Gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ut,Lt,At,pt[Gt]);for(let He=0;He<he.length;He++){const on=he[He];Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He+1,0,0,Lt,At,on.image[Gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,He+1,Ut,Lt,At,on.image[Gt])}}}F(T)&&T.mipmapsAutoUpdate===!0&&P(o.TEXTURE_CUBE_MAP),Dt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function jt(O,T,nt,bt,xt,Dt){const It=f.convert(nt.format,nt.colorSpace),ht=f.convert(nt.type),gt=U(nt.internalFormat,It,ht,nt.normalized,nt.colorSpace),Nt=s.get(T),H=s.get(nt);if(H.__renderTarget=T,!Nt.__hasExternalTextures){const pt=Math.max(1,T.width>>Dt),dt=Math.max(1,T.height>>Dt);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?i.texImage3D(xt,Dt,gt,pt,dt,T.depth,0,It,ht,null):i.texImage2D(xt,Dt,gt,pt,dt,0,It,ht,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Ot(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,bt,xt,H.__webglTexture,0,Ce(T)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,bt,xt,H.__webglTexture,Dt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function je(O,T,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,O),T.depthBuffer){const bt=T.depthTexture,xt=bt&&bt.isDepthTexture?bt.type:null,Dt=x(T.stencilBuffer,xt),It=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ot(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ce(T),Dt,T.width,T.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ce(T),Dt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Dt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,It,o.RENDERBUFFER,O)}else{const bt=T.textures;for(let xt=0;xt<bt.length;xt++){const Dt=bt[xt],It=f.convert(Dt.format,Dt.colorSpace),ht=f.convert(Dt.type),gt=U(Dt.internalFormat,It,ht,Dt.normalized,Dt.colorSpace);Ot(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ce(T),gt,T.width,T.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ce(T),gt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,gt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Pe(O,T,nt){const bt=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const xt=s.get(T.depthTexture);xt.__renderTarget=T;const Dt=bt?T.depthTexture.image[0]:T.depthTexture.image;(!xt.__webglTexture||Dt.width!==T.width||Dt.height!==T.height)&&(Dt.width=T.width,Dt.height=T.height,T.depthTexture.needsUpdate=!0),bt?Et(T.depthTexture,0):Q(T.depthTexture,0);const It=xt.__webglTexture,ht=Ce(T),gt=bt?o.TEXTURE_CUBE_MAP_POSITIVE_X+nt:o.TEXTURE_2D,Nt=T.depthTexture.format===As?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(T.depthTexture.format===Cs)Ot(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Nt,gt,It,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,Nt,gt,It,0);else if(T.depthTexture.format===As)Ot(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Nt,gt,It,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,Nt,gt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(O){const T=s.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==O.depthTexture){const bt=O.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),bt){const xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,bt.removeEventListener("dispose",xt)};bt.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=bt}if(O.depthTexture&&!T.__autoAllocateDepthBuffer)if(nt)for(let bt=0;bt<6;bt++)Pe(T.__webglFramebuffer[bt],O,bt);else O.texture.mipmaps.length>0?Pe(T.__webglFramebuffer[0],O,0):Pe(T.__webglFramebuffer,O,0);else if(nt){T.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[bt]),T.__webglDepthbuffer[bt]===void 0)T.__webglDepthbuffer[bt]=o.createRenderbuffer(),je(T.__webglDepthbuffer[bt],O,!1);else{const xt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer[bt];o.bindRenderbuffer(o.RENDERBUFFER,Dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,Dt)}}else if(O.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),je(T.__webglDepthbuffer,O,!1);else{const xt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,Dt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function dn(O,T,nt){const bt=s.get(O);T!==void 0&&jt(bt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&qe(O)}function rn(O){const T=O.texture,nt=s.get(O),bt=s.get(T);O.addEventListener("dispose",Z),Y(O);const xt=O.textures,Dt=O.isWebGLCubeRenderTarget===!0,It=xt.length>1;if(It||(bt.__webglTexture===void 0&&(bt.__webglTexture=o.createTexture()),bt.__version=T.version,h.memory.textures++),Dt){nt.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0){nt.__webglFramebuffer[ht]=[];for(let gt=0;gt<T.mipmaps.length;gt++)nt.__webglFramebuffer[ht][gt]=o.createFramebuffer()}else nt.__webglFramebuffer[ht]=o.createFramebuffer()}else{if(T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)nt.__webglFramebuffer[ht]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(It)for(let ht=0,gt=xt.length;ht<gt;ht++){const Nt=s.get(xt[ht]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Ot(O)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let ht=0;ht<xt.length;ht++){const gt=xt[ht];nt.__webglColorRenderbuffer[ht]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[ht]);const Nt=f.convert(gt.format,gt.colorSpace),H=f.convert(gt.type),pt=U(gt.internalFormat,Nt,H,gt.normalized,gt.colorSpace,O.isXRRenderTarget===!0),dt=Ce(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,dt,pt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ht,o.RENDERBUFFER,nt.__webglColorRenderbuffer[ht])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),je(nt.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Dt){i.bindTexture(o.TEXTURE_CUBE_MAP,bt.__webglTexture),Pt(o.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)jt(nt.__webglFramebuffer[ht][gt],O,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else jt(nt.__webglFramebuffer[ht],O,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);F(T)?P(o.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(It){for(let ht=0,gt=xt.length;ht<gt;ht++){const Nt=xt[ht],H=s.get(Nt);let pt=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(pt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(pt,H.__webglTexture),Pt(pt,Nt),jt(nt.__webglFramebuffer,O,Nt,o.COLOR_ATTACHMENT0+ht,pt,0),F(Nt)&&P(pt)}i.unbindTexture()}else{let ht=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ht=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ht,bt.__webglTexture),Pt(ht,T),T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)jt(nt.__webglFramebuffer[gt],O,T,o.COLOR_ATTACHMENT0,ht,gt);else jt(nt.__webglFramebuffer,O,T,o.COLOR_ATTACHMENT0,ht,0);F(T)?P(ht):T.mipmaps.length>0&&o.texParameteri(ht,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}O.depthBuffer&&qe(O)}function W(O){const T=O.textures;for(let nt=0,bt=T.length;nt<bt;nt++){const xt=T[nt];if(F(xt)&&xt.mipmapsAutoUpdate===!0){const Dt=N(O),It=s.get(xt).__webglTexture;i.bindTexture(Dt,It),P(Dt),i.unbindTexture()}}}const re=[];function Te(O){if(O.samples>0){if(Ot(O)===!1){const T=O.textures,nt=O.width,bt=O.height;let xt=o.COLOR_BUFFER_BIT;const Dt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,It=s.get(O),ht=T.length>1;if(ht)for(let Nt=0;Nt<T.length;Nt++)i.bindFramebuffer(o.FRAMEBUFFER,It.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,It.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),ht){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,It.__webglColorRenderbuffer[Nt]);const H=s.get(T[Nt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,H,0)}o.blitFramebuffer(0,0,nt,bt,0,0,nt,bt,xt,o.NEAREST),m===!0&&(re.length=0,re.push(o.COLOR_ATTACHMENT0+Nt),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&re.push(Dt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ht)for(let Nt=0;Nt<T.length;Nt++){i.bindFramebuffer(o.FRAMEBUFFER,It.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,It.__webglColorRenderbuffer[Nt]);const H=s.get(T[Nt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,It.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,H,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&m){const T=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function Ce(O){return Math.min(l.maxSamples,O.samples)}function Ot(O){const T=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ze(O){const T=h.render.frame;v.get(O)!==T&&(v.set(O,T),O.update())}function $t(O,T){const nt=O.colorSpace,bt=O.format,xt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==jc&&nt!==Ha&&(Le.getTransfer(nt)===Je?(bt!==pa||xt!==Si)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",nt)),T}function ee(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(p.width=O.naturalWidth||O.width,p.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(p.width=O.displayWidth,p.height=O.displayHeight):(p.width=O.width,p.height=O.height),p}this.allocateTextureUnit=Ht,this.resetTextureUnits=ct,this.getTextureUnits=Mt,this.setTextureUnits=Vt,this.setTexture2D=Q,this.setTexture2DArray=_t,this.setTexture3D=yt,this.setTextureCube=Et,this.rebindTextures=dn,this.setupRenderTarget=rn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=Ot,this.dispose=j}function _C(o,e){function i(s,l=Ha){let f;const h=Le.getTransfer(l);if(s===Si)return o.UNSIGNED_BYTE;if(s===Mm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===ym)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Tx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===bx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===yx)return o.BYTE;if(s===Ex)return o.SHORT;if(s===Fl)return o.UNSIGNED_SHORT;if(s===xm)return o.INT;if(s===ga)return o.UNSIGNED_INT;if(s===da)return o.FLOAT;if(s===_a)return o.HALF_FLOAT;if(s===Ax)return o.ALPHA;if(s===Rx)return o.RGB;if(s===pa)return o.RGBA;if(s===Cs)return o.DEPTH_COMPONENT;if(s===As)return o.DEPTH_STENCIL;if(s===Em)return o.RED;if(s===Tm)return o.RED_INTEGER;if(s===rr)return o.RG;if(s===bm)return o.RG_INTEGER;if(s===Am)return o.RGBA_INTEGER;if(s===Gc||s===Vc||s===kc||s===Xc)if(h===Je)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Gc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Vc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===kc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Xc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Gc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Vc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===kc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Xc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Dp||s===Np||s===Lp||s===Up)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Dp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Np)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Lp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Up)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Op||s===Pp||s===Ip||s===Fp||s===zp||s===Qc||s===Bp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Op||s===Pp)return h===Je?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Ip)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===Fp)return f.COMPRESSED_R11_EAC;if(s===zp)return f.COMPRESSED_SIGNED_R11_EAC;if(s===Qc)return f.COMPRESSED_RG11_EAC;if(s===Bp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Hp||s===Gp||s===Vp||s===kp||s===Xp||s===qp||s===Wp||s===Yp||s===Zp||s===Kp||s===Qp||s===Jp||s===jp||s===$p)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Hp)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Gp)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Vp)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===kp)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Xp)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===qp)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Wp)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Yp)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Zp)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Kp)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Qp)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Jp)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===jp)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===$p)return h===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===tm||s===em||s===nm)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===tm)return h===Je?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===em)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===nm)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===im||s===am||s===Jc||s===sm)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===im)return f.COMPRESSED_RED_RGTC1_EXT;if(s===am)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Jc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===sm)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Mo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const vC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SC=`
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

}`;class xC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new Xx(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Xa({vertexShader:vC,fragmentShader:SC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ws(new rf(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class MC extends Ds{constructor(e,i){super();const s=this;let l=null,f=1,h=null,d="local-floor",m=1,p=null,v=null,_=null,S=null,E=null,b=null;const D=typeof XRWebGLBinding<"u",M=new xC,y={},L=i.getContextAttributes();let F=null,P=null;const N=[],U=[],x=new ve;let C=null,Y=null;const B=new Wi;B.viewport=new fn;const z=new Wi;z.viewport=new fn;const Z=[B,z],ot=new Lb;let G=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let Q=N[w];return Q===void 0&&(Q=new Yd,N[w]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(w){let Q=N[w];return Q===void 0&&(Q=new Yd,N[w]=Q),Q.getGripSpace()},this.getHand=function(w){let Q=N[w];return Q===void 0&&(Q=new Yd,N[w]=Q),Q.getHandSpace()};function q(w){const Q=U.indexOf(w.inputSource);if(Q===-1)return;const _t=N[Q];_t!==void 0&&(_t.update(w.inputSource,w.frame,p||h),_t.dispatchEvent({type:w.type,data:w.inputSource}))}function V(){l.removeEventListener("select",q),l.removeEventListener("selectstart",q),l.removeEventListener("selectend",q),l.removeEventListener("squeeze",q),l.removeEventListener("squeezestart",q),l.removeEventListener("squeezeend",q),l.removeEventListener("end",V),l.removeEventListener("inputsourceschange",ut);for(let w=0;w<N.length;w++){const Q=U[w];Q!==null&&(U[w]=null,N[w].disconnect(Q))}G=null,j=null,M.reset();for(const w in y)delete y[w];if(e.setRenderTarget(F),E=null,S=null,_=null,l=null,P=null,Ht.stop(),s.isPresenting=!1,e.setPixelRatio(C),e.setSize(x.width,x.height,!1),Y!==null){const w=Y.camera;w.fov=Y.fov,w.zoom=Y.zoom,w.updateProjectionMatrix(),Y=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,s.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){d=w,s.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(w){p=w},this.getBaseLayer=function(){return S!==null?S:E},this.getBinding=function(){return _===null&&D&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(w){if(l=w,l!==null){if(F=e.getRenderTarget(),l.addEventListener("select",q),l.addEventListener("selectstart",q),l.addEventListener("selectend",q),l.addEventListener("squeeze",q),l.addEventListener("squeezestart",q),l.addEventListener("squeezeend",q),l.addEventListener("end",V),l.addEventListener("inputsourceschange",ut),L.xrCompatible!==!0&&await i.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(x),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,yt=null,Et=null;L.depth&&(Et=L.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,_t=L.stencil?As:Cs,yt=L.stencil?Mo:ga);const Rt={colorFormat:i.RGBA8,depthFormat:Et,scaleFactor:f};_=this.getBinding(),S=_.createProjectionLayer(Rt),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),P=new ma(S.textureWidth,S.textureHeight,{format:pa,type:Si,depthTexture:new yo(S.textureWidth,S.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{const _t={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(l,i,_t),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),P=new ma(E.framebufferWidth,E.framebufferHeight,{format:pa,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),Ht.setContext(l),Ht.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ut(w){for(let Q=0;Q<w.removed.length;Q++){const _t=w.removed[Q],yt=U.indexOf(_t);yt>=0&&(U[yt]=null,N[yt].disconnect(_t))}for(let Q=0;Q<w.added.length;Q++){const _t=w.added[Q];let yt=U.indexOf(_t);if(yt===-1){for(let Rt=0;Rt<N.length;Rt++)if(Rt>=U.length){U.push(_t),yt=Rt;break}else if(U[Rt]===null){U[Rt]=_t,yt=Rt;break}if(yt===-1)break}const Et=N[yt];Et&&Et.connect(_t)}}function et(w,Q){Q===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(Q.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(l===null)return;let Q=w.near,_t=w.far;M.texture!==null&&(M.depthNear>0&&(Q=M.depthNear),M.depthFar>0&&(_t=M.depthFar)),ot.near=z.near=B.near=Q,ot.far=z.far=B.far=_t,(G!==ot.near||j!==ot.far)&&(l.updateRenderState({depthNear:ot.near,depthFar:ot.far}),G=ot.near,j=ot.far),ot.layers.mask=w.layers.mask|6,B.layers.mask=ot.layers.mask&-5,z.layers.mask=ot.layers.mask&-3;const yt=w.parent,Et=ot.cameras;et(ot,yt);for(let Rt=0;Rt<Et.length;Rt++)et(Et[Rt],yt);ot.projectionMatrix.copy(B.projectionMatrix),ot.projectionMatrixInverse.copy(B.projectionMatrixInverse),Y===null&&w.isPerspectiveCamera&&(Y={camera:w,fov:w.fov,zoom:w.zoom}),ct(w,ot,yt)};function ct(w,Q,_t){_t===null?w.matrix.copy(Q.matrixWorld):(w.matrix.copy(_t.matrixWorld),w.matrix.invert(),w.matrix.multiply(Q.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(Q.projectionMatrix),w.projectionMatrixInverse.copy(Q.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=zl*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return ot},this.getFoveation=function(){if(!(S===null&&E===null))return m},this.setFoveation=function(w){m=w,S!==null&&(S.fixedFoveation=w),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=w)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(ot)},this.getCameraTexture=function(w){return y[w]};let Mt=null;function Vt(w,Q){if(v=Q.getViewerPose(p||h),b=Q,v!==null){const _t=v.views;E!==null&&(e.setRenderTargetFramebuffer(P,E.framebuffer),e.setRenderTarget(P));let yt=!1;_t.length!==ot.cameras.length&&(ot.cameras.length=0,yt=!0);for(let mt=0;mt<_t.length;mt++){const Pt=_t[mt];let fe=null;if(E!==null)fe=E.getViewport(Pt);else{const Fe=_.getViewSubImage(S,Pt);fe=Fe.viewport,mt===0&&(e.setRenderTargetTextures(P,Fe.colorTexture,Fe.depthStencilTexture),e.setRenderTarget(P))}let ue=Z[mt];ue===void 0&&(ue=new Wi,ue.layers.enable(mt),ue.viewport=new fn,Z[mt]=ue),ue.matrix.fromArray(Pt.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Pt.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(fe.x,fe.y,fe.width,fe.height),mt===0&&(ot.matrix.copy(ue.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale)),yt===!0&&ot.cameras.push(ue)}const Et=l.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&D){_=s.getBinding();const mt=_.getDepthInformation(_t[0]);mt&&mt.isValid&&mt.texture&&M.init(mt,l.renderState)}if(Et&&Et.includes("camera-access")&&D){e.state.unbindTexture(),_=s.getBinding();for(let mt=0;mt<_t.length;mt++){const Pt=_t[mt].camera;if(Pt){let fe=y[Pt];fe||(fe=new Xx,y[Pt]=fe);const ue=_.getCameraImage(Pt);fe.sourceTexture=ue}}}}for(let _t=0;_t<N.length;_t++){const yt=U[_t],Et=N[_t];yt!==null&&Et!==void 0&&Et.update(yt,Q,p||h)}Mt&&Mt(w,Q),Q.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Q}),b=null}const Ht=new Yx;Ht.setAnimationLoop(Vt),this.setAnimationLoop=function(w){Mt=w},this.dispose=function(){}}}const yC=new hn,iM=new ce;iM.set(-1,0,0,0,1,0,0,0,1);function EC(o,e){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function s(M,y){y.color.getRGB(M.fogColor.value,qx(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,L,F,P){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?f(M,y):y.isMeshLambertMaterial?(f(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(f(M,y),_(M,y)):y.isMeshPhongMaterial?(f(M,y),v(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(f(M,y),S(M,y),y.isMeshPhysicalMaterial&&E(M,y,P)):y.isMeshMatcapMaterial?(f(M,y),b(M,y)):y.isMeshDepthMaterial?f(M,y):y.isMeshDistanceMaterial?(f(M,y),D(M,y)):y.isMeshNormalMaterial?f(M,y):y.isLineBasicMaterial?(h(M,y),y.isLineDashedMaterial&&d(M,y)):y.isPointsMaterial?m(M,y,L,F):y.isSpriteMaterial?p(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===ri&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===ri&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const L=e.get(y),F=L.envMap,P=L.envMapRotation;F&&(M.envMap.value=F,M.envMapRotation.value.setFromMatrix4(yC.makeRotationFromEuler(P)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(iM),M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function h(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function d(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function m(M,y,L,F){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*L,M.scale.value=F*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function p(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function v(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function _(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function S(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function E(M,y,L){M.ior.value=y.ior,y.diffuseRoughness>0&&(M.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=y.diffuseRoughnessMap,i(y.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ri&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.retroreflectivity>0&&(M.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,y){y.matcap&&(M.matcap.value=y.matcap)}function D(M,y){const L=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function TC(o,e,i,s){let l={},f={};function h(L,F){const P=F.program;s.uniformBlockBinding(L,P,l[L.id])}function d(L,F){let P=l[L.id];P===void 0&&(b(L),P=m(L),l[L.id]=P,L.addEventListener("dispose",M));const N=F.program;s.updateUBOMapping(L,N);const U=e.render.frame;f[L.id]!==U&&(p(L),f[L.id]=U)}function m(L){const F=o.createBuffer(),P=L.__size,N=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,F),o.bufferData(o.UNIFORM_BUFFER,P,N),o.bindBuffer(o.UNIFORM_BUFFER,null),F}function p(L){const F=l[L.id],P=L.uniforms,N=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,F);for(let U=0,x=P.length;U<x;U++){const C=P[U];if(Array.isArray(C))for(let Y=0,B=C.length;Y<B;Y++)v(C[Y],U,Y,N);else v(C,U,0,N)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function v(L,F,P,N){if(S(L,F,P,N)===!0){const U=L.__offset,x=L.value;if(Array.isArray(x)){let C=0;for(let Y=0;Y<x.length;Y++){const B=x[Y],z=D(B,!0);_(B,L.__data,C),C+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else _(x,L.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,U,L.__data)}}function _(L,F,P){typeof L=="number"||typeof L=="boolean"?F[P]=L:L.isMatrix3?(F[P]=L.elements[0],F[P+1]=L.elements[1],F[P+2]=L.elements[2],F[P+3]=0,F[P+4]=L.elements[3],F[P+5]=L.elements[4],F[P+6]=L.elements[5],F[P+7]=0,F[P+8]=L.elements[6],F[P+9]=L.elements[7],F[P+10]=L.elements[8],F[P+11]=0):ArrayBuffer.isView(L)?F.set(L.subarray(0,F.length-P),P):L.toArray(F,P)}function S(L,F,P,N){const U=L.value,x=F+"_"+P;if(Array.isArray(U)){N[x]===void 0&&(N[x]=[]);const C=N[x];let Y=!1;for(let B=0;B<U.length;B++)E(U[B],C,B)===!0&&(Y=!0);return Y}return E(U,N,x)}function E(L,F,P){if(F[P]===void 0)return typeof L=="number"||typeof L=="boolean"?F[P]=L:ArrayBuffer.isView(L)?F[P]=L.slice():F[P]=L.clone(),!0;{const N=F[P];if(typeof L=="number"||typeof L=="boolean"){if(N!==L)return F[P]=L,!0}else{if(ArrayBuffer.isView(L))return!0;if(N.equals(L)===!1)return N.copy(L),!0}}return!1}function b(L){const F=L.uniforms;let P=0;const N=16;for(let x=0,C=F.length;x<C;x++){const Y=Array.isArray(F[x])?F[x]:[F[x]];for(let B=0,z=Y.length;B<z;B++){const Z=Y[B],ot=Array.isArray(Z.value)?Z.value:[Z.value],G=Array.isArray(F[x])||Array.isArray(Z.value);let j=P;for(let V=0,ut=ot.length;V<ut;V++){const et=ot[V],ct=D(et,G),Mt=P%N,Vt=Mt%ct.boundary,Ht=Mt+Vt;P+=Vt,Ht!==0&&N-Ht<ct.storage&&(P+=N-Ht),V===0&&(j=P),P+=ct.storage}const q=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new q((P-j)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=j}}const U=P%N;return U>0&&(P+=N-U),L.__size=P,L.__cache={},this}function D(L,F){const P={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(P.boundary=4,P.storage=4):L.isVector2?(P.boundary=8,P.storage=8):L.isVector3||L.isColor?(P.boundary=16,P.storage=12):L.isVector4?(P.boundary=16,P.storage=16):L.isMatrix3?(P.boundary=16,P.storage=48):L.isMatrix4?(P.boundary=16,P.storage=64):L.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(L)?(P.boundary=16,P.storage=L.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",L),F===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function M(L){const F=L.target;F.removeEventListener("dispose",M),o.deleteBuffer(l[F.id]),delete l[F.id],delete f[F.id]}function y(){for(const L in l)o.deleteBuffer(l[L]);l={},f={}}return{bind:h,update:d,dispose:y}}const bC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ca=null;function AC(){return ca===null&&(ca=new Gx(bC,16,16,rr,_a),ca.name="DFG_LUT",ca.minFilter=Qn,ca.magFilter=Qn,ca.wrapS=Ki,ca.wrapT=Ki,ca.generateMipmaps=!1,ca.needsUpdate=!0),ca}class RC{constructor(e={}){const{canvas:i=UT(),context:s=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:S=!1,outputBufferType:E=Si}=e;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=h;const D=E,M=new Set([Am,bm,Tm]),y=new Set([Si,ga,Fl,Mo,Mm,ym]),L=new Uint32Array(4),F=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[]};let N=null,U=null;const x=[],C=[];let Y=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Va,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let z=!1,Z=null,ot=null,G=null,j=null;this._outputColorSpace=Ui;let q=0,V=0,ut=null,et=-1,ct=null;const Mt=new fn,Vt=new fn;let Ht=null;const w=new Be(0);let Q=0,_t=i.width,yt=i.height,Et=1,Rt=null,Jt=null;const mt=new fn(0,0,_t,yt),Pt=new fn(0,0,_t,yt);let fe=!1;const ue=new nf,Fe=new Nm;let Re=!1,ye=!1;const jt=new hn,je=new tt,Pe=new fn,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dn=!1;function rn(){return ut===null?Et:1}let W=s;function re(R,k){return i.getContext(R,k)}let Te,Ce,Ot,ze,$t,ee,O,T,nt,bt,xt,Dt,It,ht,gt,Nt,H,pt,dt,Lt,At,Ut,Qt;try{const R={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Sm}`),i.addEventListener("webglcontextlost",qt,!1),i.addEventListener("webglcontextrestored",he,!1),i.addEventListener("webglcontextcreationerror",Gt,!1),W===null){const k="webgl2";if(W=re(k,R),W===null)throw re(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(R){throw i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",he,!1),i.removeEventListener("webglcontextcreationerror",Gt,!1),ke("WebGLRenderer: "+R.message),R}function ne(){Te=new DR(W),Te.init(),At=new _C(W,Te),Ce=new SR(W,Te,e,At),Ot=new mC(W,Te),Ce.reversedDepthBuffer&&S&&Ot.buffers.depth.setReversed(!0),ot=W.createFramebuffer(),G=W.createFramebuffer(),j=W.createFramebuffer(),ze=new UR(W),$t=new eC,ee=new gC(W,Te,Ot,$t,Ce,At,ze),O=new wR(B),T=new Pb(W),Ut=new _R(W,T),nt=new NR(W,T,ze,Ut),bt=new PR(W,nt,T,Ut,ze),pt=new OR(W,Ce,ee),gt=new xR($t),xt=new tC(B,O,Te,Ce,Ut,gt),Dt=new EC(B,$t),It=new iC,ht=new uC(Te),H=new gR(B,O,Ot,bt,b,m),Nt=new pC(B,bt,Ce),Qt=new TC(W,ze,Ce,Ot),dt=new vR(W,Te,ze),Lt=new LR(W,Te,ze),ze.programs=xt.programs,B.capabilities=Ce,B.extensions=Te,B.properties=$t,B.renderLists=It,B.shadowMap=Nt,B.state=Ot,B.info=ze}D!==Si&&(Y=new FR(D,i.width,i.height,d,l,f));const Tt=new MC(B,W);this.xr=Tt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=Te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(R){R!==void 0&&(Et=R,this.setSize(_t,yt,!1))},this.getSize=function(R){return R.set(_t,yt)},this.setSize=function(R,k,ft=!0){if(Tt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=R,yt=k,i.width=Math.floor(R*Et),i.height=Math.floor(k*Et),ft===!0&&(i.style.width=R+"px",i.style.height=k+"px"),Y!==null&&Y.setSize(i.width,i.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(_t*Et,yt*Et).floor()},this.setDrawingBufferSize=function(R,k,ft){_t=R,yt=k,Et=ft,i.width=Math.floor(R*ft),i.height=Math.floor(k*ft),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(D===Si){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Mt)},this.getViewport=function(R){return R.copy(mt)},this.setViewport=function(R,k,ft,at){R.isVector4?mt.set(R.x,R.y,R.z,R.w):mt.set(R,k,ft,at),Ot.viewport(Mt.copy(mt).multiplyScalar(rn()).round())},this.getScissor=function(R){return R.copy(Pt)},this.setScissor=function(R,k,ft,at){R.isVector4?Pt.set(R.x,R.y,R.z,R.w):Pt.set(R,k,ft,at),Ot.scissor(Vt.copy(Pt).multiplyScalar(rn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){Ot.setScissorTest(fe=R)},this.setOpaqueSort=function(R){Rt=R},this.setTransparentSort=function(R){Jt=R},this.getClearColor=function(R){return R.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,ft=!0){let at=0;if(R){let st=!1;if(ut!==null){const Ct=ut.texture.format;st=M.has(Ct)}if(st){const Ct=ut.texture.type,Xt=y.has(Ct),wt=H.getClearColor(),zt=H.getClearAlpha(),Yt=wt.r,ie=wt.g,de=wt.b;Xt?(L[0]=Yt,L[1]=ie,L[2]=de,L[3]=zt,W.clearBufferuiv(W.COLOR,0,L)):(F[0]=Yt,F[1]=ie,F[2]=de,F[3]=zt,W.clearBufferiv(W.COLOR,0,F))}else at|=W.COLOR_BUFFER_BIT}k&&(at|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(at|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&W.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),Z=R},this.dispose=function(){i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",he,!1),i.removeEventListener("webglcontextcreationerror",Gt,!1),H.dispose(),It.dispose(),ht.dispose(),ee.dispose(),$t.dispose(),O.dispose(),bt.dispose(),nt.dispose(),Ut.dispose(),Qt.dispose(),xt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",qa),Tt.removeEventListener("sessionend",Ro),Sa.stop()};function qt(R){R.preventDefault(),iS("WebGLRenderer: Context Lost."),z=!0}function he(){iS("WebGLRenderer: Context Restored."),z=!1;const R=ze.autoReset,k=Nt.enabled,ft=Nt.autoUpdate,at=Nt.needsUpdate,st=Nt.type;ne(),ze.autoReset=R,Nt.enabled=k,Nt.autoUpdate=ft,Nt.needsUpdate=at,Nt.type=st}function Gt(R){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function He(R){const k=R.target;k.removeEventListener("dispose",He),on(k)}function on(R){li(R),$t.remove(R)}function li(R){const k=$t.get(R).programs;k!==void 0&&(k.forEach(function(ft){xt.releaseProgram(ft)}),R.isShaderMaterial&&xt.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,ft,at,st,Ct){k===null&&(k=qe);const Xt=st.isMesh&&st.matrixWorld.determinantAffine()<0,wt=Wl(R,k,ft,at,st);Ot.setMaterial(at,Xt);let zt=ft.index,Yt=1;if(at.wireframe===!0){if(zt=nt.getWireframeAttribute(ft),zt===void 0)return;Yt=2}const ie=ft.drawRange,de=ft.attributes.position;let Ft=ie.start*Yt,xe=(ie.start+ie.count)*Yt;Ct!==null&&(Ft=Math.max(Ft,Ct.start*Yt),xe=Math.min(xe,(Ct.start+Ct.count)*Yt)),zt!==null?(Ft=Math.max(Ft,0),xe=Math.min(xe,zt.count)):de!=null&&(Ft=Math.max(Ft,0),xe=Math.min(xe,de.count));const ln=xe-Ft;if(ln<0||ln===1/0)return;Ut.setup(st,at,wt,ft,zt);let Ye,Ne=dt;if(zt!==null&&(Ye=T.get(zt),Ne=Lt,Ne.setIndex(Ye)),st.isMesh)at.wireframe===!0?(Ot.setLineWidth(at.wireframeLinewidth*rn()),Ne.setMode(W.LINES)):Ne.setMode(W.TRIANGLES);else if(st.isLine){let un=at.linewidth;un===void 0&&(un=1),Ot.setLineWidth(un*rn()),st.isLineSegments?Ne.setMode(W.LINES):st.isLineLoop?Ne.setMode(W.LINE_LOOP):Ne.setMode(W.LINE_STRIP)}else st.isPoints?Ne.setMode(W.POINTS):st.isSprite&&Ne.setMode(W.TRIANGLES);if(st.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))Ne.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const un=st._multiDrawStarts,Zt=st._multiDrawCounts,Cn=st._multiDrawCount,Ue=zt?T.get(zt).bytesPerElement:1,xa=$t.get(at).currentProgram.getUniforms();for(let se=0;se<Cn;se++)xa.setValue(W,"_gl_DrawID",se),Ne.render(un[se]/Ue,Zt[se])}else if(st.isInstancedMesh)Ne.renderInstances(Ft,ln,st.count);else if(ft.isInstancedBufferGeometry){const un=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Zt=Math.min(ft.instanceCount,un);Ne.renderInstances(Ft,ln,Zt)}else Ne.render(Ft,ln)};function Ns(R,k,ft,at){Z!==null&&R.isNodeMaterial&&Z.setObject(at,R),Re===!0&&gt.setState(R,ft,!1),R.transparent===!0&&R.side===ha&&R.forceSinglePass===!1?(R.side=ri,R.needsUpdate=!0,Ya(R,k,at),R.side=sr,R.needsUpdate=!0,Ya(R,k,at),R.side=ha):Ya(R,k,at)}this.compile=function(R,k,ft=null){ft===null&&(ft=R),Z!==null&&Z.renderStart(R,k,ft),U=ht.get(ft),U.init(k),C.push(U),ft.traverseVisible(function(st){st.isLight&&st.layers.test(k.layers)&&(U.pushLight(st),st.castShadow&&U.pushShadow(st))}),R!==ft&&R.traverseVisible(function(st){st.isLight&&st.layers.test(k.layers)&&(U.pushLight(st),st.castShadow&&U.pushShadow(st))}),U.setupLights(),Z!==null&&Z.updateLights(U.state.lightsArray),ye=this.localClippingEnabled,Re=gt.init(this.clippingPlanes,ye),Re===!0&&gt.setGlobalState(this.clippingPlanes,k),Z!==null&&Nt.render(U.state.shadowsArray,ft,k);const at=new Set;return R.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const Ct=st.material;if(Ct)if(Array.isArray(Ct))for(let Xt=0;Xt<Ct.length;Xt++){const wt=Ct[Xt];Ns(wt,ft,k,st),at.add(wt)}else Ns(Ct,ft,k,st),at.add(Ct)}),U=C.pop(),Z!==null&&Z.renderEnd(),at},this.compileAsync=function(R,k,ft=null){const at=this.compile(R,k,ft);return new Promise(st=>{function Ct(){if(at.forEach(function(Xt){const zt=$t.get(Xt).currentProgram;(zt===void 0||zt.isReady())&&at.delete(Xt)}),at.size===0){st(R);return}setTimeout(Ct,10)}Te.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Pi=null;function lr(R){Pi&&Pi(R)}function qa(){Sa.stop()}function Ro(){Sa.start()}const Sa=new Yx;Sa.setAnimationLoop(lr),typeof self<"u"&&Sa.setContext(self),this.setAnimationLoop=function(R){Pi=R,Tt.setAnimationLoop(R),R===null?Sa.stop():Sa.start()},Tt.addEventListener("sessionstart",qa),Tt.addEventListener("sessionend",Ro),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;Z!==null&&Z.renderStart(R,k);const ft=Tt.enabled===!0&&Tt.isPresenting===!0,at=Y!==null&&(ut===null||ft)&&Y.begin(B,ut);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(k),k=Tt.getCamera()),R.isScene===!0&&R.onBeforeRender(B,R,k,ut),U=ht.get(R,C.length),U.init(k),U.state.textureUnits=ee.getTextureUnits(),C.push(U),jt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Fe.setFromArrayCamera(k):ue.setFromProjectionMatrix(jt,Qi,k.reversedDepth),ye=this.localClippingEnabled,Re=gt.init(this.clippingPlanes,ye),N=It.get(R,x.length),N.init(),x.push(N),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){const Xt=B.xr.getDepthSensingMesh();Xt!==null&&ur(Xt,k,-1/0,B.sortObjects)}ur(R,k,0,B.sortObjects),N.finish(),Z!==null&&Z.updateLights(U.state.lightsArray),B.sortObjects===!0&&N.sort(Rt,Jt),dn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,dn&&H.addToRenderList(N,R),this.info.autoReset===!0&&this.info.reset(),Re===!0&&gt.beginShadows();const st=U.state.shadowsArray;if(Nt.render(st,R,k),Re===!0&&gt.endShadows(),(at&&Y.hasRenderPass())===!1){const Xt=N.opaque,wt=N.transmissive;if(U.setupLights(),k.isArrayCamera){const zt=k.cameras;if(wt.length>0)for(let Yt=0,ie=zt.length;Yt<ie;Yt++){const de=zt[Yt];Wa(Xt,wt,R,de)}dn&&H.render(R);for(let Yt=0,ie=zt.length;Yt<ie;Yt++){const de=zt[Yt];cr(N,R,de,de.viewport)}}else wt.length>0&&Wa(Xt,wt,R,k),dn&&H.render(R),cr(N,R,k)}ut!==null&&V===0&&(ee.updateMultisampleRenderTarget(ut),ee.updateRenderTargetMipmap(ut)),at&&Y.end(B),R.isScene===!0&&R.onAfterRender(B,R,k),Ut.resetDefaultState(),et=-1,ct=null,C.pop(),C.length>0?(U=C[C.length-1],ee.setTextureUnits(U.state.textureUnits),Re===!0&&gt.setGlobalState(B.clippingPlanes,U.state.camera)):U=null,x.pop(),x.length>0?N=x[x.length-1]:N=null,Z!==null&&Z.renderEnd()};function ur(R,k,ft,at){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)ft=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)U.pushLight(R),R.castShadow&&U.pushShadow(R);else if(R.isSprite){const Xt=k.isArrayCamera?Fe:ue;if(!R.frustumCulled||R.intersectsFrustum(Xt)){at&&Pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(jt);const wt=bt.update(R),zt=R.material;zt.visible&&N.push(R,wt,zt,ft,Pe.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){const Xt=k.isArrayCamera?Fe:ue;if(!R.frustumCulled||R.intersectsFrustum(Xt)){const wt=bt.update(R),zt=R.material;if(at&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pe.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Pe.copy(wt.boundingSphere.center)),Pe.applyMatrix4(R.matrixWorld).applyMatrix4(jt)),Array.isArray(zt)){const Yt=wt.groups;for(let ie=0,de=Yt.length;ie<de;ie++){const Ft=Yt[ie],xe=zt[Ft.materialIndex];xe&&xe.visible&&N.push(R,wt,xe,ft,Pe.z,Ft,k)}}else zt.visible&&N.push(R,wt,zt,ft,Pe.z,null,k)}}}const Ct=R.children;for(let Xt=0,wt=Ct.length;Xt<wt;Xt++)ur(Ct[Xt],k,ft,at)}function cr(R,k,ft,at){const{opaque:st,transmissive:Ct,transparent:Xt}=R;U.setupLightsView(ft),Re===!0&&gt.setGlobalState(B.clippingPlanes,ft),at&&Ot.viewport(Mt.copy(at)),st.length>0&&fr(st,k,ft),Ct.length>0&&fr(Ct,k,ft),Xt.length>0&&fr(Xt,k,ft),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Wa(R,k,ft,at){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[at.id]===void 0){const Ft=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[at.id]=new ma(1,1,{generateMipmaps:!0,type:Ft?_a:Si,minFilter:Ga,samples:Math.max(4,Ce.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}const Ct=U.state.transmissionRenderTarget[at.id],Xt=at.viewport||Mt;Ct.setSize(Xt.z*B.transmissionResolutionScale,Xt.w*B.transmissionResolutionScale);const wt=B.getRenderTarget(),zt=B.getActiveCubeFace(),Yt=B.getActiveMipmapLevel();B.setRenderTarget(Ct),B.getClearColor(w),Q=B.getClearAlpha(),Q<1&&B.setClearColor(16777215,.5),B.clear(),dn&&H.render(ft);const ie=B.toneMapping;B.toneMapping=Va;const de=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),U.setupLightsView(at),Re===!0&&gt.setGlobalState(B.clippingPlanes,at),fr(R,ft,at),ee.updateMultisampleRenderTarget(Ct),ee.updateRenderTargetMipmap(Ct),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let xe=0,ln=k.length;xe<ln;xe++){const Ye=k[xe],{object:Ne,geometry:un,material:Zt,group:Cn}=Ye;if(Zt.side===ha&&Ne.layers.test(at.layers)){const Ue=Zt.side;Zt.side=ri,Zt.needsUpdate=!0,Co(Ne,ft,at,un,Zt,Cn),Zt.side=Ue,Zt.needsUpdate=!0,Ft=!0}}Ft===!0&&(ee.updateMultisampleRenderTarget(Ct),ee.updateRenderTargetMipmap(Ct))}B.setRenderTarget(wt,zt,Yt),B.setClearColor(w,Q),de!==void 0&&(at.viewport=de),B.toneMapping=ie}function fr(R,k,ft){const at=k.isScene===!0?k.overrideMaterial:null;for(let st=0,Ct=R.length;st<Ct;st++){const Xt=R[st],{object:wt,geometry:zt,group:Yt}=Xt;let ie=Xt.material;ie.allowOverride===!0&&at!==null&&(ie=at),wt.layers.test(ft.layers)&&Co(wt,k,ft,zt,ie,Yt)}}function Co(R,k,ft,at,st,Ct){Z!==null&&st.isNodeMaterial&&Z.setObject(R,st),R.onBeforeRender(B,k,ft,at,st,Ct),R.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),st.onBeforeRender(B,k,ft,at,R,Ct),st.transparent===!0&&st.side===ha&&st.forceSinglePass===!1?(st.side=ri,st.needsUpdate=!0,B.renderBufferDirect(ft,k,at,st,R,Ct),st.side=sr,st.needsUpdate=!0,B.renderBufferDirect(ft,k,at,st,R,Ct),st.side=ha):B.renderBufferDirect(ft,k,at,st,R,Ct),R.onAfterRender(B,k,ft,at,st,Ct)}function wo(R){let k=0;for(const ft of R)ft.texture!==null&&k++;return k}function Ya(R,k,ft){k.isScene!==!0&&(k=qe);const at=$t.get(R),st=U.state.lights,Ct=U.state.shadowsArray,Xt=st.state.version,wt=xt.getParameters(R,st.state,Ct,k,ft,U.state.lightProbeGridArray),zt=xt.getProgramCacheKey(wt);let Yt=at.programs;at.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,at.fog=k.fog;const ie=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;at.envMap=O.get(R.envMap||at.environment,ie),at.envMapRotation=at.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Yt===void 0&&(R.addEventListener("dispose",He),Yt=new Map,at.programs=Yt,at.programVariants=new Map);let de=Yt.get(zt);if(de!==void 0){if(at.currentProgram===de&&at.lightsStateVersion===Xt)return No(R,wt),de}else wt.uniforms=xt.getUniforms(R),Z!==null&&R.isNodeMaterial&&Z.build(R,ft,wt),R.onBeforeCompile(wt,B),de=xt.acquireProgram(wt,zt),Yt.set(zt,de),at.uniforms=wt.uniforms;const Ft=at.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ft.clippingPlanes=gt.uniform),No(R,wt),at.needsLights=En(R),at.lightsStateVersion=Xt,at.needsLights&&(Ft.ambientLightColor.value=st.state.ambient,Ft.lightProbe.value=st.state.probe,Ft.sunLights.value=st.state.sun,Ft.sunLightShadows.value=st.state.sunShadow,Ft.directionalLights.value=st.state.directional,Ft.directionalLightShadows.value=st.state.directionalShadow,Ft.spotLights.value=st.state.spot,Ft.spotLightShadows.value=st.state.spotShadow,Ft.rectAreaLights.value=st.state.rectArea,Ft.ltc_1.value=st.state.rectAreaLTC1,Ft.ltc_2.value=st.state.rectAreaLTC2,Ft.pointLights.value=st.state.point,Ft.pointLightShadows.value=st.state.pointShadow,Ft.hemisphereLights.value=st.state.hemi,Ft.sunShadowMatrix.value=st.state.sunShadowMatrix,Ft.sunShadowCascade.value=st.state.sunShadowCascade,Ft.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Ft.spotLightMatrix.value=st.state.spotLightMatrix,Ft.spotLightMap.value=st.state.spotLightMap,Ft.pointShadowMatrix.value=st.state.pointShadowMatrix),at.numLightProbeGrids=wo(U.state.lightProbeGridArray),at.currentProgram=de,at.uniformsList=null,de}function Do(R,k,ft,at,st){const Ct=$t.get(R),Xt=Ct.currentProgram.id+","+at+","+st;let wt=Ct.programVariants.get(Xt);return wt===void 0?(wt=Ya(R,k,ft),Ct.programVariants.set(Xt,wt)):(Ct.currentProgram=wt,Ct.uniformsList=null,Ct.outputColorSpace=at,Ct.toneMapping=st),wt}function hr(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=Wc.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function No(R,k){const ft=$t.get(R);ft.outputColorSpace=k.outputColorSpace,ft.batching=k.batching,ft.batchingColor=k.batchingColor,ft.instancing=k.instancing,ft.instancingColor=k.instancingColor,ft.instancingMorph=k.instancingMorph,ft.skinning=k.skinning,ft.morphTargets=k.morphTargets,ft.morphNormals=k.morphNormals,ft.morphColors=k.morphColors,ft.morphTargetsCount=k.morphTargetsCount,ft.numClippingPlanes=k.numClippingPlanes,ft.numIntersection=k.numClipIntersection,ft.vertexAlphas=k.vertexAlphas,ft.vertexTangents=k.vertexTangents,ft.toneMapping=k.toneMapping}function Wl(R,k,ft,at,st){k.isScene!==!0&&(k=qe),ee.resetTextureUnits();const Ct=k.fog,Xt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?k.environment:null,wt=ut===null?B.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Le.workingColorSpace,zt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Yt=O.get(at.envMap||Xt,zt),ie=at.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,de=!!ft.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Ft=!!ft.morphAttributes.position,xe=!!ft.morphAttributes.normal,ln=!!ft.morphAttributes.color;let Ye=Va;at.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ye=B.toneMapping);const Ne=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,un=Ne!==void 0?Ne.length:0,Zt=$t.get(at),Cn=U.state.lights;if(Re===!0&&(ye===!0||R!==ct)){const an=R===ct&&at.id===et;gt.setState(at,R,an)}let Ue=!1,xa=!1;at.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Cn.state.version||st.isBatchedMesh&&Zt.batching===!1||!st.isBatchedMesh&&Zt.batching===!0||st.isBatchedMesh&&Zt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Zt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Zt.instancing===!1||!st.isInstancedMesh&&Zt.instancing===!0||st.isSkinnedMesh&&Zt.skinning===!1||!st.isSkinnedMesh&&Zt.skinning===!0||st.isInstancedMesh&&Zt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Zt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Zt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Zt.instancingMorph===!1&&st.morphTexture!==null||Zt.envMap!==Yt||at.fog===!0&&Zt.fog!==Ct||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==gt.numPlanes||Zt.numIntersection!==gt.numIntersection)||Zt.vertexAlphas!==ie||Zt.vertexTangents!==de||Zt.morphTargets!==Ft||Zt.morphNormals!==xe||Zt.morphColors!==ln||Zt.morphTargetsCount!==un||Zt.numLightProbeGrids!==wo(U.state.lightProbeGridArray)?Ue=!0:(Zt.outputColorSpace!==wt||Zt.toneMapping!==Ye)&&(xa=!0):(Ue=!0,Zt.__version=at.version);let se=Zt.currentProgram;(Ue===!0||xa===!0)&&(se=xa===!0?Do(at,k,st,wt,Ye):Ya(at,k,st),Z&&at.isNodeMaterial&&Z.onUpdateProgram(at,se,Zt));let Ls=!1,ui=!1,Mi=!1;const pe=se.getUniforms(),Ge=Zt.uniforms;if(Ot.useProgram(se.program)&&(Ls=!0,ui=!0,Mi=!0),at.id!==et&&(et=at.id,ui=!0),Ls||ct!==R){Ot.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),pe.setValue(W,"projectionMatrix",R.projectionMatrix),pe.setValue(W,"viewMatrix",R.matrixWorldInverse);const pn=pe.map.cameraPosition;pn!==void 0&&pn.setValue(W,je.setFromMatrixPosition(R.matrixWorld)),Ce.logarithmicDepthBuffer&&pe.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&pe.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),ct!==R&&(ct=R,ui=!0,Mi=!0)}if(Zt.needsLights&&(Cn.state.sunShadowMap.length>0&&pe.setValue(W,"sunShadowMap",Cn.state.sunShadowMap,ee),Cn.state.directionalShadowMap.length>0&&pe.setValue(W,"directionalShadowMap",Cn.state.directionalShadowMap,ee),Cn.state.spotShadowMap.length>0&&pe.setValue(W,"spotShadowMap",Cn.state.spotShadowMap,ee),Cn.state.pointShadowMap.length>0&&pe.setValue(W,"pointShadowMap",Cn.state.pointShadowMap,ee)),st.isSkinnedMesh){pe.setOptional(W,st,"bindMatrix"),pe.setOptional(W,st,"bindMatrixInverse");const an=st.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),pe.setValue(W,"boneTexture",an.boneTexture,ee))}st.isBatchedMesh&&(pe.setOptional(W,st,"batchingTexture"),pe.setValue(W,"batchingTexture",st._matricesTexture,ee),pe.setOptional(W,st,"batchingIdTexture"),pe.setValue(W,"batchingIdTexture",st._indirectTexture,ee),pe.setOptional(W,st,"batchingColorTexture"),st._colorsTexture!==null&&pe.setValue(W,"batchingColorTexture",st._colorsTexture,ee));const jn=ft.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&pt.update(st,ft,se),(ui||Zt.receiveShadow!==st.receiveShadow)&&(Zt.receiveShadow=st.receiveShadow,pe.setValue(W,"receiveShadow",st.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&k.environment!==null&&(Ge.envMapIntensity.value=k.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=AC()),ui){if(pe.setValue(W,"toneMappingExposure",B.toneMappingExposure),Zt.needsLights&&Ii(Ge,Mi),Ct&&at.fog===!0&&Dt.refreshFogUniforms(Ge,Ct),Dt.refreshMaterialUniforms(Ge,at,Et,yt,U.state.transmissionRenderTarget[R.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){const an=P;let pn=0;for(const yi of U.state.lightProbeGridArray)yi.texture!==null&&(an.textures[pn]=yi.texture,an.min[pn]=yi.boundingBox.min,an.max[pn]=yi.boundingBox.max,an.resolution[pn]=yi.resolution,pn++);for(const yi in an)an[yi].length=pn;Ge.probesSH.value=an.textures,Ge.probesMin.value=an.min,Ge.probesMax.value=an.max,Ge.probesResolution.value=an.resolution}Wc.upload(W,hr(Zt),Ge,ee)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Wc.upload(W,hr(Zt),Ge,ee),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&pe.setValue(W,"center",st.center),pe.setValue(W,"modelViewMatrix",st.modelViewMatrix),pe.setValue(W,"normalMatrix",st.normalMatrix),pe.setValue(W,"modelMatrix",st.matrixWorld),at.uniformsGroups!==void 0){const an=at.uniformsGroups;for(let pn=0,yi=an.length;pn<yi;pn++){const Yl=an[pn];Qt.update(Yl,se),Qt.bind(Yl,se)}}return se}function Ii(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function En(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(R,k,ft){const at=$t.get(R);at.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),$t.get(R.texture).__webglTexture=k,$t.get(R.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ft,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){const ft=$t.get(R);ft.__webglFramebuffer=k,ft.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,ft=0){ut=R,q=k,V=ft;let at=null,st=!1,Ct=!1;if(R){const wt=$t.get(R);if(wt.__useDefaultFramebuffer!==void 0){Ot.bindFramebuffer(W.FRAMEBUFFER,wt.__webglFramebuffer),Mt.copy(R.viewport),Vt.copy(R.scissor),Ht=R.scissorTest,Ot.viewport(Mt),Ot.scissor(Vt),Ot.setScissorTest(Ht),et=-1;return}else if(wt.__webglFramebuffer===void 0)ee.setupRenderTarget(R);else if(wt.__hasExternalTextures)ee.rebindTextures(R,$t.get(R.texture).__webglTexture,$t.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ie=R.depthTexture;if(wt.__boundDepthTexture!==ie){if(ie!==null&&$t.has(ie)&&(R.width!==ie.image.width||R.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(R)}}const zt=R.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ct=!0);const Yt=$t.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[k])?at=Yt[k][ft]:at=Yt[k],st=!0):R.samples>0&&ee.useMultisampledRTT(R)===!1?at=$t.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?at=Yt[ft]:at=Yt,Mt.copy(R.viewport),Vt.copy(R.scissor),Ht=R.scissorTest}else Mt.copy(mt).multiplyScalar(Et).floor(),Vt.copy(Pt).multiplyScalar(Et).floor(),Ht=fe;if(ft!==0&&(at=ot),Ot.bindFramebuffer(W.FRAMEBUFFER,at)&&Ot.drawBuffers(R,at),Ot.viewport(Mt),Ot.scissor(Vt),Ot.setScissorTest(Ht),st){const wt=$t.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+k,wt.__webglTexture,ft)}else if(Ct){const wt=k;for(let zt=0;zt<R.textures.length;zt++){const Yt=$t.get(R.textures[zt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+zt,Yt.__webglTexture,ft,wt)}}else if(R!==null&&ft!==0){const wt=$t.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,wt.__webglTexture,ft)}et=-1};function Un(R){const k=$t.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=Ce.textureFormatReadable(R.format),k.__typeReadable=Ce.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,ft,at,st,Ct,Xt,wt=0){if(!(R&&R.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=$t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(zt=zt[Xt],Array.isArray(zt)&&(zt=zt[0])),zt){Ot.bindFramebuffer(W.FRAMEBUFFER,zt);try{const Yt=R.textures[wt],ie=Yt.format,de=Yt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+wt);const Ft=Un(Yt);if(Ft.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-at&&ft>=0&&ft<=R.height-st&&W.readPixels(k,ft,at,st,At.convert(ie),At.convert(de),Ct)}finally{const Yt=ut!==null?$t.get(ut).__webglFramebuffer:null;Ot.bindFramebuffer(W.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(R,k,ft,at,st,Ct,Xt,wt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=$t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(zt=zt[Xt],Array.isArray(zt)&&(zt=zt[0])),zt)if(k>=0&&k<=R.width-at&&ft>=0&&ft<=R.height-st){Ot.bindFramebuffer(W.FRAMEBUFFER,zt);const Yt=R.textures[wt],ie=Yt.format,de=Yt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+wt);const Ft=Un(Yt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,xe),W.bufferData(W.PIXEL_PACK_BUFFER,Ct.byteLength,W.STREAM_READ),W.readPixels(k,ft,at,st,At.convert(ie),At.convert(de),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const ln=ut!==null?$t.get(ut).__webglFramebuffer:null;Ot.bindFramebuffer(W.FRAMEBUFFER,ln);const Ye=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await OT(W,Ye,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,xe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ct),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(xe),W.deleteSync(Ye),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,ft=0){const at=Math.pow(2,-ft),st=Math.floor(R.image.width*at),Ct=Math.floor(R.image.height*at),Xt=k!==null?k.x:0,wt=k!==null?k.y:0;ee.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,ft,0,0,Xt,wt,st,Ct),Ot.unbindTexture()},this.copyTextureToTexture=function(R,k,ft=null,at=null,st=0,Ct=0){let Xt,wt,zt,Yt,ie,de,Ft,xe,ln;const Ye=R.isCompressedTexture?R.mipmaps[Ct]:R.image;if(ft!==null)Xt=ft.max.x-ft.min.x,wt=ft.max.y-ft.min.y,zt=ft.isBox3?ft.max.z-ft.min.z:1,Yt=ft.min.x,ie=ft.min.y,de=ft.isBox3?ft.min.z:0;else{const pe=Math.pow(2,-st);Xt=Math.floor(Ye.width*pe),wt=Math.floor(Ye.height*pe),R.isDataArrayTexture?zt=Ye.depth:R.isData3DTexture?zt=Math.floor(Ye.depth*pe):zt=1,Yt=0,ie=0,de=0}at!==null?(Ft=at.x,xe=at.y,ln=at.z):(Ft=0,xe=0,ln=0);const Ne=At.convert(k.format),un=At.convert(k.type);let Zt;k.isData3DTexture?(ee.setTexture3D(k,0),Zt=W.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ee.setTexture2DArray(k,0),Zt=W.TEXTURE_2D_ARRAY):(ee.setTexture2D(k,0),Zt=W.TEXTURE_2D),Ot.activeTexture(W.TEXTURE0),Ot.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,k.flipY),Ot.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Ot.pixelStorei(W.UNPACK_ALIGNMENT,k.unpackAlignment);const Cn=Ot.getParameter(W.UNPACK_ROW_LENGTH),Ue=Ot.getParameter(W.UNPACK_IMAGE_HEIGHT),xa=Ot.getParameter(W.UNPACK_SKIP_PIXELS),se=Ot.getParameter(W.UNPACK_SKIP_ROWS),Ls=Ot.getParameter(W.UNPACK_SKIP_IMAGES);Ot.pixelStorei(W.UNPACK_ROW_LENGTH,Ye.width),Ot.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ye.height),Ot.pixelStorei(W.UNPACK_SKIP_PIXELS,Yt),Ot.pixelStorei(W.UNPACK_SKIP_ROWS,ie),Ot.pixelStorei(W.UNPACK_SKIP_IMAGES,de);const ui=R.isDataArrayTexture||R.isData3DTexture,Mi=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){const pe=$t.get(R),Ge=$t.get(k),jn=$t.get(pe.__renderTarget),an=$t.get(Ge.__renderTarget);Ot.bindFramebuffer(W.READ_FRAMEBUFFER,jn.__webglFramebuffer),Ot.bindFramebuffer(W.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let pn=0;pn<zt;pn++)ui&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,$t.get(R).__webglTexture,st,de+pn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,$t.get(k).__webglTexture,Ct,ln+pn)),W.blitFramebuffer(Yt,ie,Yt+Xt,ie+wt,Ft,xe,Ft+Xt,xe+wt,W.DEPTH_BUFFER_BIT,W.NEAREST);Ot.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(st!==0||R.isRenderTargetTexture||$t.has(R)){const pe=$t.get(R),Ge=$t.get(k);Ot.bindFramebuffer(W.READ_FRAMEBUFFER,G),Ot.bindFramebuffer(W.DRAW_FRAMEBUFFER,j);for(let jn=0;jn<zt;jn++)ui?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pe.__webglTexture,st,de+jn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,pe.__webglTexture,st),Mi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ge.__webglTexture,Ct,ln+jn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ge.__webglTexture,Ct),st!==0?W.blitFramebuffer(Yt,ie,Yt+Xt,ie+wt,Ft,xe,Ft+Xt,xe+wt,W.COLOR_BUFFER_BIT,W.NEAREST):Mi?W.copyTexSubImage3D(Zt,Ct,Ft,xe,ln+jn,Yt,ie,Xt,wt):W.copyTexSubImage2D(Zt,Ct,Ft,xe,Yt,ie,Xt,wt);Ot.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Mi?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Zt,Ct,Ft,xe,ln,Xt,wt,zt,Ne,un,Ye.data):k.isCompressedArrayTexture?W.compressedTexSubImage3D(Zt,Ct,Ft,xe,ln,Xt,wt,zt,Ne,Ye.data):W.texSubImage3D(Zt,Ct,Ft,xe,ln,Xt,wt,zt,Ne,un,Ye):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ct,Ft,xe,Xt,wt,Ne,un,Ye.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ct,Ft,xe,Ye.width,Ye.height,Ne,Ye.data):W.texSubImage2D(W.TEXTURE_2D,Ct,Ft,xe,Xt,wt,Ne,un,Ye);Ot.pixelStorei(W.UNPACK_ROW_LENGTH,Cn),Ot.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ue),Ot.pixelStorei(W.UNPACK_SKIP_PIXELS,xa),Ot.pixelStorei(W.UNPACK_SKIP_ROWS,se),Ot.pixelStorei(W.UNPACK_SKIP_IMAGES,Ls),Ct===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&W.generateMipmap(Zt),Ot.unbindTexture()},this.initRenderTarget=function(R){$t.get(R).__webglFramebuffer===void 0&&ee.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ee.setTextureCube(R,0):R.isData3DTexture?ee.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ee.setTexture2DArray(R,0):ee.setTexture2D(R,0),Ot.unbindTexture()},this.resetState=function(){q=0,V=0,ut=null,Ot.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}const ZS={type:"change"},Um={type:"start"},aM={type:"end"},Ic=new Dm,KS=new Ba,CC=Math.cos(70*rm.DEG2RAD),bn=new tt,ai=2*Math.PI,Xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cp=1e-6;class wC extends Ub{constructor(e,i=null){super(e,i),this.state=Xe.NONE,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_o.ROTATE,MIDDLE:_o.DOLLY,RIGHT:_o.PAN},this.touches={ONE:po.ROTATE,TWO:po.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new xi,this._lastTargetPosition=new tt,this._quat=new xi().setFromUnitVectors(e.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bS,this._sphericalDelta=new bS,this._scale=1,this._panOffset=new tt,this._rotateStart=new ve,this._rotateEnd=new ve,this._rotateDelta=new ve,this._panStart=new ve,this._panEnd=new ve,this._panDelta=new ve,this._dollyStart=new ve,this._dollyEnd=new ve,this._dollyDelta=new ve,this._dollyDirection=new tt,this._mouse=new ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=NC.bind(this),this._onPointerDown=DC.bind(this),this._onPointerUp=LC.bind(this),this._onContextMenu=BC.bind(this),this._onMouseWheel=PC.bind(this),this._onKeyDown=IC.bind(this),this._onTouchStart=FC.bind(this),this._onTouchMove=zC.bind(this),this._onMouseDown=UC.bind(this),this._onMouseMove=OC.bind(this),this._interceptControlDown=HC.bind(this),this._interceptControlUp=GC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ZS),this.update(),this.state=Xe.NONE}pan(e,i){this._pan(e,i),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const i=this.object.position;bn.copy(i).sub(this.target),bn.applyQuaternion(this._quat),this._spherical.setFromVector3(bn),this.autoRotate&&this.state===Xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ai:s>Math.PI&&(s-=ai),l<-Math.PI?l+=ai:l>Math.PI&&(l-=ai),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(bn.setFromSpherical(this._spherical),bn.applyQuaternion(this._quatInverse),i.copy(this.target).add(bn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=bn.length();h=this._clampDistance(d*this._scale);const m=d-h;this.object.position.addScaledVector(this._dollyDirection,m),this.object.updateMatrixWorld(),f=!!m}else if(this.object.isOrthographicCamera){const d=new tt(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=m!==this.object.zoom;const p=new tt(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),h=bn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Ic.origin.copy(this.object.position),Ic.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ic.direction))<CC?this.object.lookAt(this.target):(KS.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ic.intersectPlane(KS,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>cp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cp||this._lastTargetPosition.distanceToSquared(this.target)>cp?(this.dispatchEvent(ZS),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ai/60*this.autoRotateSpeed*e:ai/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){bn.setFromMatrixColumn(i,0),bn.multiplyScalar(-e),this._panOffset.add(bn)}_panUp(e,i){this.screenSpacePanning===!0?bn.setFromMatrixColumn(i,1):(bn.setFromMatrixColumn(i,0),bn.crossVectors(this.object.up,bn)),bn.multiplyScalar(e),this._panOffset.add(bn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;bn.copy(l).sub(this.target);let f=bn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/s.clientHeight,this.object.matrix),this._panUp(2*i*f/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,f=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ai*this._rotateDelta.x/i.clientHeight),this._rotateUp(ai*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),f=.5*(e.pageY+s.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ai*this._rotateDelta.x/i.clientHeight),this._rotateUp(ai*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ve,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function DC(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function NC(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function LC(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(aM),this.state=Xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function UC(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case _o.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Xe.DOLLY;break;case _o.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Xe.ROTATE}break;case _o.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Xe.PAN}break;default:this.state=Xe.NONE}this.state!==Xe.NONE&&this.dispatchEvent(Um)}function OC(o){switch(this.state){case Xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function PC(o){this.enabled===!1||this.enableZoom===!1||this.state!==Xe.NONE||(o.preventDefault(),this.dispatchEvent(Um),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(aM))}function IC(o){this.enabled!==!1&&this._handleKeyDown(o)}function FC(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case po.ROTATE:if(this.enableRotate===!1){this.state=Xe.NONE;break}this._handleTouchStartRotate(o),this.state=Xe.TOUCH_ROTATE;break;case po.PAN:if(this.enablePan===!1){this.state=Xe.NONE;break}this._handleTouchStartPan(o),this.state=Xe.TOUCH_PAN;break;default:this.state=Xe.NONE}break;case 2:switch(this.touches.TWO){case po.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Xe.TOUCH_DOLLY_PAN;break;case po.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Xe.TOUCH_DOLLY_ROTATE;break;default:this.state=Xe.NONE}break;default:this.state=Xe.NONE}this.state!==Xe.NONE&&this.dispatchEvent(Um)}function zC(o){switch(this._trackPointer(o),this.state){case Xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Xe.NONE}}function BC(o){this.enabled!==!1&&o.preventDefault()}function HC(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function GC(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const VC=[{lang:"English",text:"I love you"},{lang:"Czech",text:"Miluji tě"},{lang:"Slovak",text:"Milujem ťa"},{lang:"Polish",text:"Kocham cię"},{lang:"Spanish",text:"Te quiero"},{lang:"French",text:"Je t'aime"},{lang:"German",text:"Ich liebe dich"},{lang:"Italian",text:"Ti amo"},{lang:"Portuguese",text:"Eu te amo"},{lang:"Dutch",text:"Ik hou van jou"},{lang:"Hindi",text:"मैं तुमसे प्यार करता हूँ"},{lang:"Bengali",text:"আমি তোমাকে ভালোবাসি"},{lang:"Urdu",text:"میں تم سے محبت کرتا ہوں"},{lang:"Punjabi",text:"ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ"},{lang:"Gujarati",text:"હું તમને પ્રેમ કરું છું"},{lang:"Marathi",text:"मी तुझ्यावर प्रेम करतो"},{lang:"Nepali",text:"म तिमीलाई माया गर्छु"},{lang:"Sinhala",text:"මම ඔබට ආදරෙයි"},{lang:"Tamil",text:"நான் உன்னை காதலிக்கிறேன்"},{lang:"Telugu",text:"నేను నిన్ను ప్రేమిస్తున్నాను"},{lang:"Kannada",text:"ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ"},{lang:"Malayalam",text:"ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു"},{lang:"Arabic",text:"أحبك"},{lang:"Hebrew",text:"אני אוהב אותך"},{lang:"Persian",text:"دوستت دارم"},{lang:"Pashto",text:"زه له تا سره مینه لرم"},{lang:"Kurdish",text:"Ez te hez dikim"},{lang:"Turkish",text:"Seni seviyorum"},{lang:"Azerbaijani",text:"Səni sevirəm"},{lang:"Kazakh",text:"Мен сені жақсы көремін"},{lang:"Uzbek",text:"Men seni sevaman"},{lang:"Uyghur",text:"مەن سىزنى سۆيىمەن"},{lang:"Tajik",text:"Ман туро дӯст медорам"},{lang:"Turkmen",text:"Men seni söýýärin"},{lang:"Kyrgyz",text:"Мен сени жакшы көрөм"},{lang:"Russian",text:"Я тебя люблю"},{lang:"Ukrainian",text:"Я тебе кохаю"},{lang:"Belarusian",text:"Я цябе кахаю"},{lang:"Bulgarian",text:"Обичам те"},{lang:"Serbian",text:"Волим те"},{lang:"Croatian",text:"Volim te"},{lang:"Bosnian",text:"Volim te"},{lang:"Slovenian",text:"Ljubim te"},{lang:"Macedonian",text:"Те сакам"},{lang:"Albanian",text:"Të dua"},{lang:"Greek",text:"Σ'αγαπώ"},{lang:"Romanian",text:"Te iubesc"},{lang:"Hungarian",text:"Szeretlek"},{lang:"Finnish",text:"Rakastan sinua"},{lang:"Estonian",text:"Ma armastan sind"},{lang:"Latvian",text:"Es tevi mīlu"},{lang:"Lithuanian",text:"Aš tave myliu"},{lang:"Icelandic",text:"Ég elska þig"},{lang:"Norwegian",text:"Jeg elsker deg"},{lang:"Swedish",text:"Jag älskar dig"},{lang:"Danish",text:"Jeg elsker dig"},{lang:"Irish",text:"Tá grá agam duit"},{lang:"Scottish Gaelic",text:"Tha gaol agam ort"},{lang:"Welsh",text:"Rwy'n dy garu di"},{lang:"Breton",text:"Me a gar ac'hanout"},{lang:"Basque",text:"Maite zaitut"},{lang:"Catalan",text:"T'estimo"},{lang:"Galician",text:"Quérote"},{lang:"Maltese",text:"Inħobbok"},{lang:"Georgian",text:"მიყვარხარ"},{lang:"Armenian",text:"Ես քեզ սիրում եմ"},{lang:"Chinese",text:"我爱你"},{lang:"Japanese",text:"愛してる"},{lang:"Korean",text:"사랑해"},{lang:"Mongolian",text:"Би чамд хайртай"},{lang:"Tibetan",text:"ང་ཁྱོད་ལ་དགའ།"},{lang:"Thai",text:"ฉันรักคุณ"},{lang:"Vietnamese",text:"Anh yêu em"},{lang:"Indonesian",text:"Aku cinta kamu"},{lang:"Malay",text:"Saya cinta awak"},{lang:"Filipino",text:"Mahal kita"},{lang:"Burmese",text:"ချစ်တယ်"},{lang:"Khmer",text:"ខ្ញុំស្រលាញ់អ្នក"},{lang:"Lao",text:"ຂ້ອຍຮັກເຈົ້າ"},{lang:"Javanese",text:"Aku tresna kowe"},{lang:"Balinese",text:"Tiang tresna sareng ragane"},{lang:"Swahili",text:"Nakupenda"},{lang:"Amharic",text:"እወድሃለሁ"},{lang:"Yoruba",text:"Mo nifẹ rẹ"},{lang:"Igbo",text:"Ahụrụ m gị n'anya"},{lang:"Hausa",text:"Ina sonki"},{lang:"Zulu",text:"Ngiyakuthanda"},{lang:"Xhosa",text:"Ndiyakuthanda"},{lang:"Afrikaans",text:"Ek is lief vir jou"},{lang:"Somali",text:"Waan ku jeclahay"},{lang:"Oromo",text:"Si jaalladha"},{lang:"Tigrinya",text:"የፈትወኪ እየ"},{lang:"Malagasy",text:"Tiako ianao"},{lang:"Kinyarwanda",text:"Ndagukunda"},{lang:"Lingala",text:"Nalingi yo"},{lang:"Shona",text:"Ndinokuda"},{lang:"Sesotho",text:"Ke a o rata"},{lang:"Tamazight",text:"Ḥemleɣ-kem"},{lang:"Egyptian Arabic",text:"بحبك"},{lang:"Hawaiian",text:"Aloha au iā ʻoe"},{lang:"Maori",text:"Aroha ana ahau ki a koe"},{lang:"Samoan",text:"Ou te alofa ia te oe"},{lang:"Tongan",text:"ʻOku ou ʻofa ʻiate koe"},{lang:"Fijian",text:"Au domoni iko"},{lang:"Tahitian",text:"Ua here au ia oe"},{lang:"Esperanto",text:"Mi amas vin"},{lang:"Latin",text:"Te amo"},{lang:"Yiddish",text:"איך האָב דיך ליב"},{lang:"Luxembourgish",text:"Ech hunn dech gär"},{lang:"Faroese",text:"Eg elski teg"},{lang:"Corsican",text:"Ti tengu caru"},{lang:"Sardinian",text:"Ti amo"},{lang:"Sicilian",text:"Ti amu"},{lang:"Occitan",text:"T'aimi"},{lang:"Frisian",text:"Ik hâld fan dy"},{lang:"Greenlandic",text:"Asavakkit"},{lang:"Quechua",text:"Kuyayki"}],Fc=9,QS=13,co=340,fo=128,bs=14,kC=66,XC=11,sM=3,rM=1.14,oM=600,Om="Cormorant Garamond",qC=[{id:"kana",re:/[\u3040-\u30FF\u31F0-\u31FF]/,family:"Noto Serif JP"},{id:"hangul",re:/[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]/,family:"Noto Serif KR"},{id:"han",re:/[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/,family:"Noto Serif SC"},{id:"hebrew",re:/[\u0590-\u05FF\uFB1D-\uFB4F]/,family:"Noto Serif Hebrew",rtl:!0},{id:"arabic",re:/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/,family:"Noto Naskh Arabic",rtl:!0},{id:"syriac",re:/[\u0700-\u074F]/,family:"Noto Naskh Arabic",rtl:!0},{id:"ethiopic",re:/[\u1200-\u137F]/,family:"Noto Serif Ethiopic"},{id:"armenian",re:/[\u0530-\u058F]/,family:"Noto Serif Armenian"},{id:"georgian",re:/[\u10A0-\u10FF\u2D00-\u2D2F]/,family:"Noto Serif Georgian"},{id:"greek",re:/[\u0370-\u03FF\u1F00-\u1FFF]/,family:"Noto Serif"},{id:"cyrillic",re:/[\u0400-\u04FF\u0500-\u052F]/,family:Om},{id:"devanagari",re:/[\u0900-\u097F\uA8E0-\uA8FF]/,family:"Noto Serif Devanagari"},{id:"bengali",re:/[\u0980-\u09FF]/,family:"Noto Serif Bengali"},{id:"gurmukhi",re:/[\u0A00-\u0A7F]/,family:"Noto Serif Gurmukhi"},{id:"gujarati",re:/[\u0A80-\u0AFF]/,family:"Noto Serif Gujarati"},{id:"oriya",re:/[\u0B00-\u0B7F]/,family:"Noto Serif Oriya"},{id:"tamil",re:/[\u0B80-\u0BFF]/,family:"Noto Serif Tamil"},{id:"telugu",re:/[\u0C00-\u0C7F]/,family:"Noto Serif Telugu"},{id:"kannada",re:/[\u0C80-\u0CFF]/,family:"Noto Serif Kannada"},{id:"malayalam",re:/[\u0D00-\u0D7F]/,family:"Noto Serif Malayalam"},{id:"sinhala",re:/[\u0D80-\u0DFF]/,family:"Noto Serif Sinhala"},{id:"thai",re:/[\u0E00-\u0E7F]/,family:"Noto Serif Thai",charWrap:!0},{id:"lao",re:/[\u0E80-\u0EFF]/,family:"Noto Serif Lao",charWrap:!0},{id:"tibetan",re:/[\u0F00-\u0FFF]/,family:"Noto Serif Tibetan",charWrap:!0},{id:"myanmar",re:/[\u1000-\u109F\uAA60-\uAA7F]/,family:"Noto Sans Myanmar",charWrap:!0},{id:"khmer",re:/[\u1780-\u17FF\u19E0-\u19FF]/,family:"Noto Serif Khmer",charWrap:!0}],JS=typeof Intl<"u"&&typeof Intl.Segmenter=="function"?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null;function WC(o){return JS?Array.from(JS.segment(o),e=>e.segment):Array.from(o)}function lM(o){for(const e of qC)if(e.re.test(o))return e;return{id:"latin",re:null,family:Om}}function uM(o,e){const i=o.family===Om?'Georgia, "Times New Roman", "Noto Serif", serif':'"Noto Serif", Georgia, serif';return`${oM} ${e}px "${o.family}", ${i}`}const YC="https://fonts.googleapis.com/css2";function ZC(o){const e=`family=${o.replace(/ /g,"+")}`;return[...document.querySelectorAll('link[rel="stylesheet"]')].some(i=>(i.href||"").includes(e))}function KC(o){const e=[...o].filter(i=>!ZC(i)).sort().map(i=>`family=${i.replace(/ /g,"+")}:wght@400;600`).join("&");return`${YC}?${e}&display=swap`}function QC(o){return new Promise(e=>{const i=document.querySelector("link[data-lol-fonts]");if(i&&i.href===o){e();return}const s=document.createElement("link");s.rel="stylesheet",s.href=o,s.dataset.lolFonts="1",s.onload=()=>e(),s.onerror=()=>e(),setTimeout(e,9e3),document.head.appendChild(s)})}async function JC(o,e,i){if(typeof document>"u"||!document.fonts?.load)return!1;try{const s=await Promise.race([document.fonts.load(`${oM} 64px "${o}"`,e),new Promise(l=>setTimeout(()=>l(null),i))]);return Array.isArray(s)&&s.length>0}catch{return!1}}async function jC(o,e){const i=new Map;for(const f of o){const h=String(f.text??"").trim()||"I love you",d=lM(h),m=i.get(d.family);i.set(d.family,m?`${m}${h}`:h)}await QC(KC(i.keys()));const s=[],l=[];return await Promise.all([...i].map(async([f,h])=>{(await JC(f,h.slice(0,300),e)?s:l).push(f)})),document.fonts?.ready&&await Promise.race([document.fonts.ready,new Promise(f=>setTimeout(f,e))]),s.sort(),l.sort(),{loaded:s,failed:l}}function $C(o,e){const i=o.measureText(e),s=i.actualBoundingBoxLeft??0,l=i.actualBoundingBoxRight??i.width,f=i.actualBoundingBoxAscent??0,h=i.actualBoundingBoxDescent??0;return{left:s,right:l,ascent:f,descent:h,w:Math.max(1,s+l),h:Math.max(1,f+h)}}function tw(o,e,i,s){const l=s?WC(e):e.split(/\s+/).filter(Boolean),f=s?"":" ",h=[];let d="";for(const m of l){const p=d?d+f+m:m;d&&o.measureText(p).width>i?(h.push(d),d=m):d=p}return d&&h.push(d),h}function ew(o,e,i,s,l){let f=null;for(let h=kC;h>=XC;h-=1){o.font=uM(i,h);const d=tw(o,e,s,!!i.charWrap),m=d.map(E=>$C(o,E)),p=m.reduce((E,b)=>Math.max(E,b.h),1),v=m.reduce((E,b)=>Math.max(E,b.w),1),_=p*d.length*rM,S={px:h,lines:d,ink:m,lineH:p,w:v,h:_};if(d.length<=sM&&v<=s&&_<=l)return S;f=S}return f}function nw(o){const e=Fc*co,i=QS*fo,s=document.createElement("canvas");s.width=e,s.height=i;const l=s.getContext("2d",{alpha:!0,willReadFrequently:!0});l.clearRect(0,0,e,i),l.textAlign="center",l.textBaseline="middle";const f=[];o.forEach((p,v)=>{const _=v%Fc,S=Math.floor(v/Fc),E=_*co,b=S*fo,D=E+co*.5,M=b+fo*.5,y=String(p.text??"").trim()||"I love you",L=lM(y);l.direction=L.rtl?"rtl":"ltr";const F=ew(l,y,L,co-bs*2,fo-bs*2);l.font=uM(L,F.px);const P=F.lineH*rM,N=M-(F.lines.length-1)*P/2;let U=1/0,x=1/0,C=-1/0,Y=-1/0;l.fillStyle="#ffffff",l.shadowColor="rgba(255, 232, 244, 0.5)",F.lines.forEach((q,V)=>{const ut=N+V*P,et=F.ink[V];U=Math.min(U,D-et.left),C=Math.max(C,D+et.right),x=Math.min(x,ut-et.ascent),Y=Math.max(Y,ut+et.descent),l.shadowBlur=10,l.fillText(q,D,ut),l.shadowBlur=4,l.fillText(q,D,ut),l.shadowBlur=0,l.fillText(q,D,ut)}),l.direction="ltr";const B=Math.max(E+1,U-bs),z=Math.max(b+1,x-bs),Z=Math.min(E+co-1,C+bs),ot=Math.min(b+fo-1,Y+bs),G=Math.max(2,Z-B),j=Math.max(2,ot-z);f.push({index:v,lang:p.lang??`Language ${v+1}`,text:y,script:L.id,family:L.family,rtl:!!L.rtl,lines:F.lines.length,fontPx:F.px,clipped:F.w>co-bs*2||F.h>fo-bs*2||F.lines.length>sM,uOffset:B/e,vOffset:1-ot/i,uScale:G/e,vScale:j/i,aspect:G/j,cellWidthPx:G,cellHeightPx:j})});const h=l.getImageData(0,0,e,i).data,d=new Uint8Array(e*i);for(let p=0,v=3;p<d.length;p++,v+=4)d[p]=h[v];const m=new Gx(d,e,i,Em,Si);return m.colorSpace=Ha,m.wrapS=Ki,m.wrapT=Ki,m.magFilter=Qn,m.minFilter=Ga,m.generateMipmaps=!0,m.unpackAlignment=1,m.needsUpdate=!0,{texture:m,canvas:s,cells:f,width:e,height:i,columns:Fc,rows:QS}}function iw({canvas:o,cells:e,width:i,height:s,fonts:l}){const f=e.map(h=>{const d=Math.round(h.uOffset*i),m=Math.round((1-h.vOffset-h.vScale)*s),p=Math.round(h.uScale*i),v=Math.round(h.vScale*s);return`<tr${h.clipped?' class="warn"':""}><td>${h.index}</td><td>${Rl(h.lang)}</td><td>${h.script}</td><td>${Rl(h.family)}</td><td>${l.loaded.includes(h.family)?"yes":"<b>NO</b>"}</td><td>${h.rtl?"rtl":"ltr"}</td><td>${h.lines}</td><td>${h.fontPx}</td><td>${p}×${v}</td><td>${h.aspect.toFixed(2)}</td><td><canvas data-sx="${d}" data-sy="${m}" data-sw="${p}" data-sh="${v}" width="${Math.min(260,Math.max(24,p))}" height="${Math.max(10,Math.round(Math.min(260,Math.max(24,p))*(v/p)))}"></canvas></td><td>${Rl(h.text)}</td></tr>`}).join("");return`<!doctype html><meta charset="utf-8"><title>Language of Love — text atlas</title>
<style>
body{background:#0b0b0d;color:#e8e2e6;font:12px/1.5 ui-monospace,Menlo,Consolas,monospace;margin:0;padding:18px}
h1{font-size:15px;letter-spacing:.1em;margin:0 0 4px}
.meta{color:#9a8f96;margin-bottom:14px}
.atlas{max-width:100%;border:1px solid #2a2a30;background:#000}
table{border-collapse:collapse;width:100%;margin-top:16px}
th,td{border-bottom:1px solid #1e1e24;padding:4px 6px;text-align:left;vertical-align:middle}
th{color:#ff8fc4;font-weight:400;letter-spacing:.08em;position:sticky;top:0;background:#0b0b0d}
tr.warn td{background:#2a1a10}
canvas{background:#000;border:1px solid #232329;max-width:260px}
.ok{color:#6ee7a8}.bad{color:#ff8080}
</style>
<h1>TEXT ATLAS — ${e.length} languages</h1>
<div class="meta">${i}×${s} px · R8 single channel · ${(i*s*1.34/1048576).toFixed(1)} MB GPU with mipmaps<br>
fonts loaded <span class="ok">${l.loaded.length}</span>: ${Rl(l.loaded.join(", "))}<br>
fonts <span class="${l.failed.length?"bad":"ok"}">missing ${l.failed.length}</span>: ${Rl(l.failed.join(", ")||"none")}<br>
clipped cells: ${e.filter(h=>h.clipped).length} · multi-line cells: ${e.filter(h=>h.lines>1).length}</div>
<canvas class="atlas" id="atlas" width="${i}" height="${s}"></canvas>
<table><thead><tr><th>#</th><th>language</th><th>script</th><th>font family</th><th>loaded</th><th>dir</th><th>lines</th><th>px</th><th>ink</th><th>aspect</th><th>cell</th><th>text</th></tr></thead><tbody>${f}</tbody></table>
<script>
const src = window.__atlasCanvas;
const atlas = document.getElementById('atlas');
atlas.getContext('2d').drawImage(src, 0, 0);
document.querySelectorAll('tbody canvas').forEach(c => {
  const g = c.getContext('2d');
  g.drawImage(src, +c.dataset.sx, +c.dataset.sy, +c.dataset.sw, +c.dataset.sh, 0, 0, c.width, c.height);
});
<\/script>`}function Rl(o){return String(o).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function aw(o){const e=window.open("","_blank");return e?(e.__atlasCanvas=o.canvas,e.document.write(iw(o)),e.document.close(),e):null}async function sw(o,e=3500){const i=await jC(o,e),s=nw(o);return s.fonts=i,s}const Nl=117,cM=[3,5,6,7,8,10,11],cm=26,Yc=15,rw=cM.reduce((o,e)=>o+e,0),fM=rw*cm*Yc,fm=62,hm=17,dm=34,pm=24,ow=fm*hm,lw=dm*pm,hM=ow+lw*2,dM=fM+hM,uw=-.45,cw=6.6,fw=2.14,hw=.082,dw=.1,pw=.28,Bl=Math.PI/180,mw=2.399963229728653;function gw(o){let e=o>>>0;return function(){e=e+1831565813|0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Hl(o){const e=parseInt(o.replace("#",""),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}function mm(o,e,i){return[o[0]+(e[0]-o[0])*i,o[1]+(e[1]-o[1])*i,o[2]+(e[2]-o[2])*i]}function fp(o,e){const i=Math.max(0,Math.min(1,e))*(o.length-1),s=Math.min(o.length-2,Math.floor(i));return mm(o[s],o[s+1],i-s)}function hp(o,e,i=0){return[o[0]*e+i,o[1]*e+i,o[2]*e+i]}const _w=[{attachR:.05,attachY:.1,len:1.05,tilt0:18,tiltTip:-25,width:.42,cup:1.3,reflex:0,ruffle:0,bend:2.2,spiral:.9,opacity:.62,ramp:["#3E0413","#7C0A2B","#B81443"]},{attachR:.11,attachY:.02,len:1.32,tilt0:26,tiltTip:-12,width:.5,cup:1.25,reflex:0,ruffle:.02,bend:1.8,spiral:.72,opacity:.6,ramp:["#59071C","#A11039","#DE2A62"]},{attachR:.18,attachY:-.05,len:1.42,tilt0:38,tiltTip:2,width:.58,cup:1.1,reflex:.06,ruffle:.04,bend:1.5,spiral:.56,opacity:.58,ramp:["#75092A","#C4184B","#F0487F"]},{attachR:.27,attachY:-.12,len:1.46,tilt0:46,tiltTip:12,width:.64,cup:.98,reflex:.18,ruffle:.07,bend:1.35,spiral:.44,opacity:.56,ramp:["#920F33","#DC2360","#FF6C9C"]},{attachR:.36,attachY:-.19,len:1.48,tilt0:54,tiltTip:26,width:.7,cup:.86,reflex:.34,ruffle:.11,bend:1.3,spiral:.34,opacity:.54,ramp:["#AC1746","#E8507F","#FF96BC"]},{attachR:.46,attachY:-.26,len:1.58,tilt0:62,tiltTip:40,width:.72,cup:.72,reflex:.6,ruffle:.16,bend:1.28,spiral:.25,opacity:.52,ramp:["#BE2A5C","#E8699A","#FFA9CB"]},{attachR:.56,attachY:-.33,len:1.55,tilt0:71,tiltTip:55,width:.76,cup:.6,reflex:.8,ruffle:.22,bend:1.25,spiral:.17,opacity:.5,ramp:["#C43562","#EE85AC","#FFB4D2"]}].map(o=>({...o,tilt0:o.tilt0*Bl,tiltTip:o.tiltTip*Bl,colors:o.ramp.map(Hl),highlight:Hl("#FFF1F7")})),vw=["#0A3D20","#126B36","#1C9A4E"].map(Hl),Sw=["#0C5C36","#17A968","#7CF0BE"].map(Hl),xw=Hl("#B6FFE0");function Mw(o){const e=Math.pow(Math.min(1,o/.09),.55),i=.55+.45*Math.sin(Math.PI*(.1+.78*Math.pow(o,.7))),s=1-.5*Math.pow(o,10);return e*i*s}function yw(o,e){return{attachR:.05+e*.026,attachY:.06-e*.063,len:o.len*(.63+e*.045),tilt0:(7+e*3)*Bl,tiltTip:-(10+e*1.5)*Bl,width:o.width*.62,cup:o.cup*1.1,reflex:0,ruffle:o.ruffle*.15,bend:1.05,spiral:o.spiral*.45,colors:o.colors,highlight:o.highlight,opacity:o.opacity}}const mo=96;function zc(o){const e=new Float64Array(mo+1),i=new Float64Array(mo+1);let s=o.attachR,l=o.attachY;e[0]=s,i[0]=l;const f=1/mo,h=o.tiltTip-o.tilt0;for(let d=1;d<=mo;d++){const m=o.tilt0+h*Math.pow((d-1)*f,o.bend),p=o.tilt0+h*Math.pow(d*f,o.bend),v=(m+p)*.5;s=Math.max(.012,s+Math.sin(v)*o.len*f),l+=Math.cos(v)*o.len*f,e[d]=s,i[d]=l}return{rs:e,ys:i}}function Ew(o,e){const i=Math.max(0,Math.min(1,e))*mo,s=Math.min(mo-1,Math.floor(i)),l=i-s;return{r:o.rs[s]+(o.rs[s+1]-o.rs[s])*l,y:o.ys[s]+(o.ys[s+1]-o.ys[s])*l}}const dp=new tt,Bc=new tt,Rs=new tt,To=new hn;function jS(o,e,i,s,l,f){const h=o.tilt0+(o.tiltTip-o.tilt0)*Math.pow(i,o.bend),{r:d,y:m}=Ew(e,i),p=1+o.ruffle*Math.sin(s*9.4+i*6.1)*i*i,v=o.width*Mw(i)*p*(1-.08*s*s),_=o.cup*v*(1-o.reflex*i*i*.9),S=Math.cos(l),E=Math.sin(l),b=Math.sin(h),D=Math.cos(h);return dp.set(S*b,D,E*b),Bc.set(-E,0,S),Rs.crossVectors(Bc,dp).normalize(),f.position.set(S*d,m,E*d),f.position.addScaledVector(Bc,s*v),f.position.addScaledVector(Rs,_*s*s),To.makeBasis(Bc,dp,Rs),f.quaternion.setFromRotationMatrix(To),f}const gm=new tt,$S=new tt,tx=new tt,Yi=new tt,si=new tt,pp=new tt,mp=new tt,Tw=new tt(0,0,1);function Zc(o,e){const i=uw-o*cw,s=Math.sin(o*2.3)*.7*Math.pow(o,.85)+Math.sin(o*5.7)*.06,l=Math.cos(o*1.8+.7)*.5*Math.pow(o,.95);return e.set(s,i,l)}function bw(o,e,i){Zc(Math.max(0,o-.004),gm),Zc(Math.min(1,o+.004),$S),Zc(o,tx),Yi.subVectors($S,gm).normalize(),si.crossVectors(Yi,Tw),si.lengthSq()<1e-6&&si.set(1,0,0),si.normalize(),pp.crossVectors(Yi,si).normalize();const s=.13+.09*o+Math.sin(o*21+e*3)*.011,l=Math.cos(e),f=Math.sin(e);return i.position.copy(tx).addScaledVector(si,l*s).addScaledVector(pp,f*s),mp.copy(si).multiplyScalar(-f).addScaledVector(pp,l).normalize(),Rs.crossVectors(mp,Yi).normalize(),To.makeBasis(mp,Yi,Rs),i.quaternion.setFromRotationMatrix(To),i}function Aw(o){return Math.pow(Math.sin(Math.PI*Math.pow(o,.62)),.85)*Math.min(1,o/.05)}const Rw=[{attach:.3,azimuth:.62,length:2.6,halfWidth:.9,fold:.5,rise:.32,droop:.4,tilt:.2},{attach:.56,azimuth:3.62,length:2.3,halfWidth:.8,fold:.55,rise:.26,droop:.48,tilt:-.16}],Cw=new tt(0,1,0);function ww(o){const e=Zc(o.attach,new tt),i=new tt(Math.cos(o.azimuth),o.tilt,Math.sin(o.azimuth)).normalize(),s=e.clone().addScaledVector(i,o.length*.48);s.y+=o.length*o.rise;const l=e.clone().addScaledVector(i,o.length);return l.y-=o.length*o.droop,{p0:e,p1:s,p2:l}}function Dw(o,e,i,s,l){const f=1-i;l.position.copy(o.p0).multiplyScalar(f*f),l.position.addScaledVector(o.p1,2*f*i),l.position.addScaledVector(o.p2,i*i),Yi.copy(o.p1).sub(o.p0).multiplyScalar(2*f),Yi.addScaledVector(gm.copy(o.p2).sub(o.p1),2*i),Yi.normalize(),si.crossVectors(Yi,Cw),si.lengthSq()<1e-6&&si.set(0,0,1),si.normalize(),Rs.crossVectors(si,Yi).normalize();const h=e.halfWidth*Aw(i)*(1+.05*Math.sin(i*42));return l.position.addScaledVector(si,s*h),l.position.addScaledVector(Rs,e.fold*h*s*s),To.makeBasis(si,Yi,Rs),l.quaternion.setFromRotationMatrix(To),l}function gp(o,e){const i=8+Math.pow(o(),.55)*21,s=o()*Math.PI*2+i*.085,l=.42+.58*o(),f=(o()-.5)*2*i*.42*l-1.2;return e.set(Math.cos(s)*i,f,Math.sin(s)*i)}function ex(o,e,i){const s=.08+o()*.24;return new tt(Math.cos(i+e*3.1)*s,-.2-e*.5+(o()-.5)*.22,Math.sin(i+e*3.1)*s)}function _p(o){const e=Math.min(pw,Math.max(dw,hw*o));return{x:e,y:e/o}}function Nw(o){if(!Array.isArray(o)||o.length===0)throw new Error("generateFlowerData needs the atlas cell list");const e=gw(20261215),i=dM,s=new Float32Array(i*4),l=new Float32Array(i*4),f=new Float32Array(i*4),h=new Float32Array(i*4),d=new Float32Array(i*4),m=new Float32Array(i*4),p=new Float32Array(i*4),v=new Float32Array(i*4),_=Array.from({length:Nl},()=>[]);let S=0;const E=N=>{const U=S*4;s.set([N.startPos.x,N.startPos.y,N.startPos.z,N.timing[0]],U),l.set([N.budPos.x,N.budPos.y,N.budPos.z,N.timing[1]],U),f.set([N.targetPos.x,N.targetPos.y,N.targetPos.z,N.timing[2]],U),h.set([N.size.x,N.size.y,N.timing[3],N.opacity],U),d.set([N.budQuat.x,N.budQuat.y,N.budQuat.z,N.budQuat.w],U),m.set([N.targetQuat.x,N.targetQuat.y,N.targetQuat.z,N.targetQuat.w],U),p.set([N.rgb[0],N.rgb[1],N.rgb[2],e()],U),v.set([N.cell.uOffset,N.cell.vOffset,N.cell.uScale,N.cell.vScale],U),_[N.cell.index%Nl].push(N.timing[0]+N.timing[1]),S++},b=N=>o[Math.abs(N)%o.length],D={position:new tt,quaternion:new xi},M=new tt;_w.forEach((N,U)=>{const x=cM[U],C=yw(N,U),Y=U*mw,B=4.1+(6-U)*.24,z=1.45+U*.11,Z=zc(N),ot=zc(C);for(let G=0;G<x;G++){const j=G/x*Math.PI*2+Y,q=.9+e()*.2,V=.88+e()*.24,ut=(e()-.5)*12*Bl,et=.84+e()*.3,ct={...N,len:N.len*q,width:N.width*V,tilt0:N.tilt0+ut,tiltTip:N.tiltTip+ut*1.5,attachR:N.attachR*(.82+e()*.36),attachY:N.attachY+(e()-.5)*.12},Mt={...C,len:C.len*q,width:C.width*V},Vt=q===1?Z:zc(ct),Ht=q===1?ot:zc(Mt);for(let w=0;w<cm;w++){const Q=(w+.5)/cm,_t=(w%2===0?.25:-.25)/Yc;for(let yt=0;yt<Yc;yt++){const Et=(yt+.5)/Yc*2-1+_t,Rt=Math.min(.995,Math.max(.012,Q+(e()-.5)*.06)),Jt=Math.min(.985,Math.max(-.985,Et+(e()-.5)*.12)),mt=j+ct.spiral*Rt+(e()-.5)*.011;jS(ct,Vt,Rt,Jt,mt,D);const Pt=D.position.clone(),fe=D.quaternion.clone();jS(Mt,Ht,Rt,Jt*.9,j+Mt.spiral*Rt,D);const ue=D.position.clone(),Fe=D.quaternion.clone(),Re=b(S*31+U*17+G*7),ye=_p(Re.aspect),jt=Math.pow(Rt,1.5),je=Math.abs(Jt),Pe=Pt.length();let qe=fp(N.colors,.12+jt*.88);const dn=.8+.34*rm.clamp((Pt.y+.5)/2,0,1),rn=.66+.34*rm.smoothstep(Pe,.15,fw),W=Math.pow(je,2.2);qe=hp(qe,dn*rn*et*(1-.3*W)),qe=mm(qe,N.highlight,Math.pow(jt,3)*(1-W)*.3);const re=N.opacity*(.84+.32*e())*(1-.22*je*je)*(.9+.2*rn),Te=Math.pow(e(),1.6)*1.6+(e()<.12?2.2+e()*3.5:0),Ce=.8+e()*.45,Ot=B+(e()-.5)*.7+Rt*.3,ze=z*(.85+e()*.3);E({startPos:gp(e,M),budPos:ue,budQuat:Fe,targetPos:Pt,targetQuat:fe,cell:Re,size:ye,rgb:qe,opacity:re,timing:[Te,Ce,Ot,ze]})}}}});const y={position:new tt,quaternion:new xi};for(let N=0;N<fm;N++){const U=(N+.5)/fm;for(let x=0;x<hm;x++){const C=x/hm*Math.PI*2+U*1.6+(e()-.5)*.06;bw(Math.min(.999,Math.max(.001,U)),C,y);const Y=o[x%2===0?0:1],B=_p(Y.aspect),z=.72+.52*Math.max(0,Math.cos(C-.9)),Z=hp(fp(vw,.15+U*.75),z);E({startPos:gp(e,new tt),budPos:ex(e,U,C),budQuat:y.quaternion.clone(),targetPos:y.position.clone(),targetQuat:y.quaternion.clone(),cell:Y,size:{x:B.x*1.85,y:B.y*1.85},rgb:Z,opacity:.82,timing:[.1+Math.pow(e(),1.5)*.9,.7+e()*.35,.7+U*1.4+(e()-.5)*.25,1+e()*.4]})}}const L={position:new tt,quaternion:new xi};if(Rw.forEach((N,U)=>{const x=ww(N);for(let C=0;C<dm;C++){const Y=(C+.5)/dm;for(let B=0;B<pm;B++){const z=(B+.5)/pm*2-1,Z=Math.min(.997,Math.max(.008,Y+(e()-.5)*.018)),ot=Math.min(.97,Math.max(-.97,z+(e()-.5)*.06));Dw(x,N,Z,ot,L);const G=o[B%2===0?0:1],j=_p(G.aspect),q=.82+e()*.36;let V=fp(Sw,.1+Z*.55+Math.abs(ot)*.35);V=mm(V,xw,Math.pow(Math.abs(ot),3)*.42*(.4+Z)),V=hp(V,q),E({startPos:gp(e,new tt),budPos:ex(e,.25+U*.2,Z*3),budQuat:L.quaternion.clone(),targetPos:L.position.clone(),targetQuat:L.quaternion.clone(),cell:G,size:{x:j.x*1.6,y:j.y*1.6},rgb:V,opacity:.86,timing:[.3+Math.pow(e(),1.5)*1,.8+e()*.4,2.2+U*.5+Z*1.1+(e()-.5)*.25,1.2+e()*.4]})}}}),S!==i)throw new Error(`Particle count mismatch: produced ${S}, expected ${i}`);const F=new Float32Array(i);for(let N=0;N<i;N++)F[N]=s[N*4+3]+l[N*4+3];F.sort();const P=new Float32Array(Nl);for(let N=0;N<Nl;N++){const U=_[N];if(U.length===0){P[N]=1/0;continue}U.sort((x,C)=>x-C),P[N]=U[Math.floor(U.length*.5)]}return P.sort(),{count:i,petalCount:fM,greenCount:hM,arrays:{aFrom:s,aBud:l,aTarget:f,aParams:h,aQuatBud:d,aQuatBloom:m,aColor:p,aUvBox:v},sortedFinish:F,sortedLangFinish:P,langCoverage:_.map(N=>N.length)}}function Lw(o,e){let i=0,s=o.length;for(;i<s;){const l=i+s>>1;o[l]<=e?i=l+1:s=l}return i}function Uw(o,e){let i=0,s=o.length;for(;i<s;){const l=i+s>>1;o[l]<=e?i=l+1:s=l}return i}const Ow=`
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
`,Pw=`
precision highp float;

uniform sampler2D uAtlas;
uniform float uGlow;

varying vec2 vAtlasUv;
varying vec4 vColor;
varying float vFade;

void main() {
  /* the atlas is uploaded as a single-channel R8 texture, so the glyph mask
   * lives in .r — reading .a would return the constant 1.0 swizzle */
  float mask = texture2D(uAtlas, vAtlasUv).r;
  if (mask < 0.012) discard;

  float a = pow(mask, 0.88);
  float alpha = a * vColor.a * vFade;
  if (alpha < 0.004) discard;

  /* premultiplied output: dense overlaps saturate toward the petal colour
   * instead of blowing out to white */
  vec3 col = vColor.rgb * (1.0 + uGlow * a * a);
  gl_FragColor = vec4(col * alpha, alpha);
}
`,Iw=`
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
`,Fw=`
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
`,Hn=29,go=[{id:"bud",label:"bud",start:0,end:3},{id:"stem",label:"stem",start:3,end:5.5},{id:"bloom",label:"bloom",start:5.5,end:24},{id:"quote",label:"quote",start:24,end:29}],zw=["Love has no language,","yet every language knows how to express it."];function Bw(o){for(let e=go.length-1;e>=0;e--)if(o>=go[e].start)return e;return 0}function Hw(o){const e=Math.max(0,Math.min(Hn,o)),i=Math.floor(e);return`00:${String(i).padStart(2,"0")}`}const Gw=[{t:0,pos:[0,1.6,17],tgt:[0,.3,0],fov:50},{t:2.5,pos:[.4,1,11.5],tgt:[0,.35,0],fov:46},{t:4.5,pos:[1.2,-1.6,8.6],tgt:[0,-1.4,0],fov:44},{t:6.5,pos:[3,2.6,6.2],tgt:[0,.4,0],fov:42},{t:9,pos:[2,3.2,4.8],tgt:[0,.45,0],fov:40},{t:11.5,pos:[.5,3.8,4],tgt:[0,.5,0],fov:40},{t:14,pos:[-2.4,.6,5.4],tgt:[0,.2,0],fov:42},{t:16.5,pos:[-2.2,-2.2,6.4],tgt:[0,-1.6,0],fov:46},{t:19,pos:[-3.2,1.7,6],tgt:[0,.5,0],fov:42},{t:21.5,pos:[-1.4,2.4,6.8],tgt:[0,.45,0],fov:44},{t:24,pos:[1.8,1.6,7.4],tgt:[0,.4,0],fov:45},{t:26.5,pos:[.3,.9,7.6],tgt:[0,.45,0],fov:44},{t:29,pos:[.15,.75,7.1],tgt:[0,.45,0],fov:44}],nx=25;function vp(o,e,i,s,l){const f=l*l,h=f*l;return .5*(2*e+(-o+i)*l+(2*o-5*e+4*i-s)*f+(-o+3*e-3*i+s)*h)}function ix(o,e){const i=Gw;let s=0;for(;s<i.length-2&&o>=i[s+1].t;)s++;const l=i[s],f=i[s+1],h=i[Math.max(0,s-1)],d=i[Math.min(i.length-1,s+2)],m=Math.max(1e-4,f.t-l.t),p=Math.max(0,Math.min(1,(o-l.t)/m));for(let v=0;v<3;v++)e.pos[v]=vp(h.pos[v],l.pos[v],f.pos[v],d.pos[v],p),e.tgt[v]=vp(h.tgt[v],l.tgt[v],f.tgt[v],d.tgt[v],p);return e.fov=vp(h.fov,l.fov,f.fov,d.fov,p),e}function ir(o,e,i){const s=Math.max(0,Math.min(1,(i-o)/(e-o)));return s*s*(3-2*s)}function Vw(o){const i=new Float32Array(1350),s=new Float32Array(450),l=new Float32Array(450),f=new Float32Array(450*3),h=[[1,1,1],[.78,.85,1],[1,.84,.93],[.92,.95,1]];for(let v=0;v<450;v++){const _=58+Math.pow(Math.random(),.6)*135,S=Math.random()*Math.PI*2,E=Math.acos(2*Math.random()-1);i[v*3]=_*Math.sin(E)*Math.cos(S),i[v*3+1]=_*Math.cos(E)*.75,i[v*3+2]=_*Math.sin(E)*Math.sin(S),s[v]=.5+Math.pow(Math.random(),3)*1.9,l[v]=Math.random();const b=h[Math.random()*h.length|0];f[v*3]=b[0],f[v*3+1]=b[1],f[v*3+2]=b[2]}const d=new va;d.setAttribute("position",new Oi(i,3)),d.setAttribute("aSize",new Oi(s,1)),d.setAttribute("aPhase",new Oi(l,1)),d.setAttribute("aTint",new Oi(f,3));const m=new Xa({uniforms:{uTime:{value:0},uPixelRatio:{value:o},uOpacity:{value:1}},vertexShader:Iw,fragmentShader:Fw,transparent:!0,depthWrite:!1,depthTest:!1,blending:Sp,toneMapped:!1}),p=new yb(d,m);return p.frustumCulled=!1,p.renderOrder=-1,p}const ax=1.6,ho={fov:46,dolly:1},sx=[0,0,0];function rx(o,e){if(e>=ax)return ho.fov=o,ho.dolly=1,ho;const i=Math.min(ax/e,2.4),s=Math.atan(Math.tan(o*Math.PI/360)*Math.sqrt(i));return ho.fov=Math.min(s*360/Math.PI,78),ho.dolly=Math.min(Math.sqrt(i),1.6),ho}function ox(o,e,i,s){return s[0]=e[0]+(o[0]-e[0])*i,s[1]=e[1]+(o[1]-e[1])*i,s[2]=e[2]+(o[2]-e[2])*i,s}function kw(o,e){const i=new Nb;i.setAttribute("position",new Ji([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),i.setAttribute("uv",new Ji([0,0,1,0,1,1,0,1],2)),i.setIndex([0,1,2,0,2,3]);for(const s of Object.keys(o)){const l=new Sb(o[s],4);l.setUsage(Nx),i.setAttribute(s,l)}return i.instanceCount=e,i.boundingSphere=new Vl(new tt(0,0,0),60),i}function Xw({orbit:o=!1,paused:e=!1,onHud:i,controllerRef:s}){const l=Ie.useRef(null),[f,h]=Ie.useState(!1),[d,m]=Ie.useState(null),[p,v]=Ie.useState(null),_=Ie.useRef(o),S=Ie.useRef(e),E=Ie.useRef(i);return _.current=o,S.current=e,E.current=i,Ie.useEffect(()=>{const b=l.current;if(!b)return;let D;try{D=new RC({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(re){m(`this piece needs WebGL 2 — ${re instanceof Error?re.message:String(re)}`);return}let M=!1,y=0,L=!1,F=!1,P=!1,N=null,U=null;const x=Math.min(window.devicePixelRatio||1,2);D.setPixelRatio(x),D.setSize(b.clientWidth||1,b.clientHeight||1,!1),D.setClearColor(328965,1),D.domElement.style.display="block",b.appendChild(D.domElement);const C=new cb;C.background=new Be(328965);const Y=new Wi(46,1,.06,600);Y.position.set(0,3.5,34);const B=new wC(Y,D.domElement);B.enableDamping=!0,B.dampingFactor=.065,B.rotateSpeed=.55,B.zoomSpeed=.8,B.panSpeed=.5,B.minDistance=.55,B.maxDistance=110,B.target.set(0,.45,0),B.enabled=_.current;const z=Vw(D.getPixelRatio());C.add(z);const Z=new wl;C.add(Z);const ot=new Xa({uniforms:{uTime:{value:0},uCamQuat:{value:new fn(0,0,0,1)},uFade:{value:0},uRelease:{value:0},uFlutter:{value:1},uNear:{value:18},uFar:{value:96},uGlow:{value:.12},uAtlas:{value:null}},vertexShader:Ow,fragmentShader:Pw,transparent:!0,depthWrite:!1,depthTest:!0,blending:fx,blendEquation:ar,blendSrc:xp,blendDst:Kc,blendSrcAlpha:xp,blendDstAlpha:Kc,side:ha,toneMapped:!1});let G=null,j=null,q=!1;(async()=>{if(N=await sw(VC),M||(U=Nw(N.cells),M))return;const re=Math.min(8,D.capabilities.getMaxAnisotropy());N.texture.anisotropy=re,N.texture.needsUpdate=!0,ot.uniforms.uAtlas.value=N.texture,G=kw(U.arrays,U.count),j=new ws(G,ot),j.frustumCulled=!1,j.renderOrder=1,Z.add(j),h(!0)})().catch(re=>{M||m(re instanceof Error?re.message:String(re))});function ut(){const re=b.clientWidth||1,Te=b.clientHeight||1;D.setSize(re,Te,!1),Y.aspect=re/Te,Y.updateProjectionMatrix()}function et(){D.setPixelRatio(P?1:x),z.material.uniforms.uPixelRatio.value=D.getPixelRatio(),ut()}et();const ct=new ResizeObserver(et);ct.observe(b),window.addEventListener("orientationchange",et);const Mt=window.matchMedia?.("(prefers-reduced-motion: reduce)"),Vt=!!Mt?.matches;let Ht=Vt?nx:0,w=Vt,Q=1,_t=performance.now(),yt=0,Et=_.current,Rt=0,Jt=0;const mt={pos:[0,0,0],tgt:[0,0,0],fov:46},Pt=new tt,fe=new tt,ue=new xi,Fe=new xi;s&&(s.current={seek(re){Ht=(re%Hn+Hn)%Hn,Q=1,w=!1},nudge(re){Ht=((Ht+re)%Hn+Hn)%Hn,w=!1},restart(){Ht=0,Q=1,w=!1},getElapsed(){return Ht},isStill(){return w}});const Re=()=>{const re=!!Mt?.matches;re&&!w?(w=!0,Ht=nx):re||(w=!1)};Mt?.addEventListener?.("change",Re),window.__flower={seek:re=>s?.current?.seek(re),nudge:re=>s?.current?.nudge(re),restart:()=>s?.current?.restart(),getElapsed:()=>Ht,isStill:()=>w,renderer:D,scene:C,camera:Y,inspectAtlas:()=>N?aw(N):null,get mesh(){return j},get data(){return U},get atlas(){return N}};function ye(){L||F||(L=!0,_t=performance.now(),y=requestAnimationFrame(je))}function jt(){L=!1,cancelAnimationFrame(y),y=0}function je(re){if(!L)return;y=requestAnimationFrame(je);const Te=(re-_t)/1e3;_t=re;const Ce=Math.min(.06,Math.max(0,Te));if(U&&!S.current&&!w&&(Ht=(Ht+Ce)%Hn),!w){const T=.05+ir(6,10,Ht)*.05;Z.rotation.y+=Ce*T,z.rotation.y-=Ce*.006}const Ot=ir(26.8,28.6,Ht),ze=ir(0,.4,Ht)*(1-ir(27.6,28.9,Ht));ot.uniforms.uTime.value=Ht,ot.uniforms.uRelease.value=Ot,ot.uniforms.uFade.value=ze,ot.uniforms.uFlutter.value=1,z.material.uniforms.uTime.value=re*.001;const $t=.4+.4*(1-ir(16,24,Ht)*.3);z.material.uniforms.uOpacity.value=$t*ir(0,.6,Ht)*(1-ir(28,28.9,Ht));const ee=_.current;if(ee!==Et&&(Et=ee,B.enabled=ee,ee?B.update():Q=0),!ee&&j){ix(Ht,mt);const T=rx(mt.fov,Y.aspect);Pt.set(...ox(mt.pos,mt.tgt,T.dolly,sx)),fe.set(mt.tgt[0],mt.tgt[1],mt.tgt[2]),Q=Math.min(1,Q+Ce/1.4);const nt=Q>=1?1:1-Math.pow(1-Q,3);Y.position.lerp(Pt,nt),B.target.lerp(fe,nt),Math.abs(Y.fov-T.fov)>.01&&(Y.fov+=(T.fov-Y.fov)*(nt===1?1:.08),Y.updateProjectionMatrix()),Y.lookAt(B.target)}else ee&&B.update();if(Z.getWorldQuaternion(ue),Fe.copy(ue).invert().multiply(Y.quaternion),ot.uniforms.uCamQuat.value.set(Fe.x,Fe.y,Fe.z,Fe.w),D.render(C,Y),!q&&j){q=!0;const T=D.getContext(),nt=T.getError();nt!==T.NO_ERROR&&!M&&m(`WebGL reported error 0x${nt.toString(16)} while drawing the rose`)}!P&&j&&(Rt+=Te,Jt++,Jt>=90&&(Rt/Jt>.024&&D.getPixelRatio()>1&&(P=!0,et()),Rt=0,Jt=0)),yt+=Ce,yt>=.05&&E.current&&U&&(yt=0,E.current({elapsed:Ht,progress:Ht/Hn,phaseIndex:Bw(Ht),sentences:Lw(U.sortedFinish,Ht),languages:Uw(U.sortedLangFinish,Ht)}))}const Pe=D.domElement,qe=re=>{re.preventDefault(),F=!0,jt(),M||v("graphics context lost — restoring…")},dn=()=>{F=!1,!M&&(v(null),N&&(N.texture.needsUpdate=!0),et(),ye())};Pe.addEventListener("webglcontextlost",qe,!1),Pe.addEventListener("webglcontextrestored",dn,!1);const rn=()=>{document.hidden?jt():ye()};document.addEventListener("visibilitychange",rn),ix(Ht,mt);const W=rx(mt.fov,Y.aspect);return Y.position.set(...ox(mt.pos,mt.tgt,W.dolly,sx)),Y.fov=W.fov,Y.updateProjectionMatrix(),B.target.set(mt.tgt[0],mt.tgt[1],mt.tgt[2]),fe.copy(B.target),Y.lookAt(B.target),Q=1,ye(),()=>{M=!0,jt(),ct.disconnect(),window.removeEventListener("orientationchange",et),document.removeEventListener("visibilitychange",rn),Mt?.removeEventListener?.("change",Re),Pe.removeEventListener("webglcontextlost",qe),Pe.removeEventListener("webglcontextrestored",dn),B.dispose(),j&&Z.remove(j),C.remove(z),G?.dispose(),ot.dispose(),z.geometry.dispose(),z.material.dispose(),N?.texture.dispose(),D.dispose(),Pe.parentNode===b&&b.removeChild(Pe),s&&(s.current=null),window.__flower?.renderer===D&&delete window.__flower}},[s]),me.jsxs("div",{className:"scene-root",ref:l,children:[!f&&!d&&!p&&me.jsxs("div",{className:"scene-loader",children:[me.jsx("span",{className:"scene-loader__dot"}),"setting 22,186 sentences in motion…"]}),p&&!d&&me.jsxs("div",{className:"scene-loader",children:[me.jsx("span",{className:"scene-loader__dot"}),p]}),d&&me.jsx("div",{className:"scene-loader scene-loader--error",children:d}),me.jsxs("div",{className:"scene-meta",children:[dM.toLocaleString("en-US")," instances · one draw call · ",Nl," languages"]})]})}function _m(o){return Math.max(0,Math.min(1,o))}function qw(o){return Math.max(0,Math.min(Hn,o))}function lx(o,e,i){const s=_m((i-o)/(e-o));return s*s*(3-2*s)}const ux=["#ff5f9e","#3ddc8a","#ff8fc4","#ffe9f3"],Ww=22186,Yw=Ww.toLocaleString("en-US"),Zw=.5,Kw=.1,cx=2,Qw=350;function Jw({hud:o,orbit:e,onToggleOrbit:i,onSeek:s,onScrubChange:l}){const f=Ie.useRef(null),h=Ie.useRef(!1),d=Ie.useRef(!1),m=Ie.useRef(0),p=Ie.useRef(null),v=Ie.useRef(0),[_,S]=Ie.useState(!1),{elapsed:E=0,sentences:b=0,languages:D=0,phaseIndex:M=0}=o;v.current=E;const y=Ie.useCallback(z=>{const Z=f.current;if(!Z)return 0;const ot=Z.getBoundingClientRect();return _m((z-ot.left)/Math.max(1,ot.width))},[]),L=Ie.useCallback(()=>{window.clearTimeout(m.current),!d.current&&(d.current=!0,S(!0),l?.(!0))},[l]),F=Ie.useCallback(()=>{window.clearTimeout(m.current),m.current=0,p.current=null,d.current&&(d.current=!1,S(!1),l?.(!1))},[l]);Ie.useEffect(()=>()=>window.clearTimeout(m.current),[]);const P=Ie.useCallback(z=>{h.current=!0,z.currentTarget.setPointerCapture?.(z.pointerId),L(),s(y(z.clientX)*Hn)},[L,s,y]),N=Ie.useCallback(z=>{h.current&&s(y(z.clientX)*Hn)},[s,y]),U=Ie.useCallback(z=>{h.current&&(h.current=!1,z.currentTarget.releasePointerCapture?.(z.pointerId),F())},[F]),x=Ie.useCallback(()=>{h.current&&(h.current=!1,F())},[F]),C=Ie.useCallback(z=>{const Z=p.current??v.current,ot=z.shiftKey?Kw:Zw;let G;switch(z.key){case"ArrowRight":case"ArrowUp":G=Z+ot;break;case"ArrowLeft":case"ArrowDown":G=Z-ot;break;case"PageUp":G=Z+cx;break;case"PageDown":G=Z-cx;break;case"Home":G=0;break;case"End":G=Hn;break;default:return}z.preventDefault();const j=qw(G);p.current=j,L(),s(j),window.clearTimeout(m.current),m.current=window.setTimeout(F,Qw)},[L,F,s]),Y=go[M]??go[0],B=lx(23.8,24.6,E)*(1-lx(28,28.8,E));return me.jsxs("div",{className:"hud",children:[me.jsxs("div",{className:"hud__counters","aria-hidden":"true",children:[me.jsxs("div",{className:"counter counter--sentences",children:[me.jsx("span",{className:"counter__label",children:"sentences"}),me.jsxs("span",{className:"counter__value",children:[me.jsx("span",{className:"counter__digits",children:b.toLocaleString("en-US")}),me.jsxs("span",{className:"counter__total",children:[" / ",Yw]})]})]}),me.jsxs("div",{className:"counter",children:[me.jsx("span",{className:"counter__label",children:"languages"}),me.jsxs("span",{className:"counter__value",children:[me.jsx("span",{className:"counter__digits",children:D}),me.jsx("span",{className:"counter__total",children:" / 117"})]})]})]}),me.jsxs("div",{className:"hud__title",children:[me.jsx("span",{className:"hud__title-main",children:"Language of Love"}),me.jsx("span",{className:"hud__title-sub",children:"117 tongues · one flower"})]}),me.jsx("div",{className:"hud__quote",style:{opacity:B,"--quote-o":B},"aria-hidden":B<.5,children:zw.map(z=>me.jsx("p",{children:z},z))}),me.jsxs("div",{className:"hud__dock",children:[me.jsx("div",{className:"dock__phases",children:go.map((z,Z)=>{const ot=Z===M,G=E>=z.start,j=Math.max(.001,z.end-z.start),q=ot?_m((E-z.start)/j):G?1:0;return me.jsxs("button",{type:"button",className:`phase-btn${ot?" phase-btn--active":""}${G?" phase-btn--reached":""}`,style:{"--phase-color":ux[Z],"--phase-fill":q},onClick:()=>s(z.start+.001),"aria-label":`Jump to ${z.label} phase`,"aria-current":ot?"step":void 0,title:`Jump to ${z.label}`,children:[me.jsx("span",{className:"phase-btn__dot"}),me.jsx("span",{className:"phase-btn__label",children:z.label})]},z.id)})}),me.jsxs("div",{className:`scrubber${_?" scrubber--scrubbing":""}`,ref:f,onPointerDown:P,onPointerMove:N,onPointerUp:U,onPointerCancel:U,onLostPointerCapture:x,onKeyDown:C,role:"slider","aria-label":"Timeline","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":Hn,"aria-valuenow":Number(E.toFixed(1)),"aria-valuetext":`${E.toFixed(1)} seconds of ${Hn} — ${Y.label}`,tabIndex:0,children:[me.jsx("div",{className:"scrubber__segments",children:go.map((z,Z)=>me.jsx("span",{className:`scrubber__segment${Z<=M?" scrubber__segment--on":""}`,style:{flexGrow:z.end-z.start,"--phase-color":ux[Z]}},z.id))}),me.jsx("div",{className:"scrubber__fill",style:{width:`${E/Hn*100}%`}}),me.jsx("div",{className:"scrubber__head",style:{left:`${E/Hn*100}%`}})]}),me.jsxs("div",{className:"dock__right",children:[me.jsx("span",{className:"timer",children:Hw(E)}),me.jsxs("button",{type:"button",className:`orbit-toggle${e?" orbit-toggle--on":""}`,onClick:i,"aria-pressed":e,"aria-label":"Free orbit camera",title:"Free orbit / zoom with the mouse",children:[me.jsx("span",{className:"orbit-toggle__glyph"}),"orbit"]})]})]})]})}function jw(){const o=Ie.useRef(null),[e,i]=Ie.useState(!1),[s,l]=Ie.useState(!1),[f,h]=Ie.useState({elapsed:0,progress:0,phaseIndex:0,sentences:0,languages:0}),d=Ie.useCallback(_=>h(_),[]),m=Ie.useCallback(_=>o.current?.seek(_),[]),p=Ie.useCallback(()=>i(_=>!_),[]),v=Ie.useCallback(_=>l(_),[]);return me.jsxs("div",{className:"app",children:[me.jsx(Xw,{orbit:e,paused:s,onHud:d,controllerRef:o}),me.jsx(Jw,{hud:f,orbit:e,onToggleOrbit:p,onSeek:m,onScrubChange:v})]})}eT.createRoot(document.getElementById("root")).render(me.jsx(Ie.StrictMode,{children:me.jsx(jw,{})}));
