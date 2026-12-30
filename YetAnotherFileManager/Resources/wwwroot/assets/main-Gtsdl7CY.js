const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-BJSXENdk.js","assets/three.core-BzjGPUsE.js","assets/BufferGeometryUtils-drg4co32.js","assets/OBJLoader-CqbBIraH.js","assets/MTLLoader-Bmet7mEK.js","assets/STLLoader-ldIB5J5u.js","assets/PLYLoader-D25IDDxA.js","assets/FBXLoader-DUXpTw-S.js","assets/fflate.module-BmF1JoPm.js","assets/ColladaLoader-D4m_o5ib.js","assets/TDSLoader-mFT7UyjA.js","assets/3MFLoader-CE2Vjc3O.js","assets/AMFLoader-CfYyaB_6.js","assets/USDLoader-CUC1XwLN.js","assets/three.module-R68DIqgh.js","assets/OrbitControls-wkBax07l.js","assets/OverviewView-Bvj3iKN9.js","assets/scrollbars-B5KxxwHV.js","assets/scrollbars-CVtdg9be.css","assets/textSearch-BRqAr1L2.js","assets/SettingsView-BKh0jhp-.js","assets/GalleryView-DPFq6BfM.js","assets/RecycleView-tvF_Qe15.js","assets/HistoryView-Cqe_xB5x.js","assets/PickerWindow-BxA5dMR6.js","assets/TrayWindow-D3y6VyeH.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,$r as n,$t as r,A as i,Ai as a,An as o,Ar as s,At as c,B as l,Bn as u,Br as d,Bt as f,C as p,Ci as m,Cn as h,Cr as g,Ct as _,D as v,Dn as y,Dr as b,Dt as x,E as S,Ei as C,En as w,Er as T,Et as E,F as D,Fi as O,Fn as k,Fr as ee,Ft as te,G as A,Gn as j,Gr as ne,Gt as re,H as ie,Hn as ae,Hr as oe,Ht as se,I as ce,In as le,Ir as M,It as ue,Jn as de,Jr as N,Jt as fe,K as P,Kn as pe,Kr as F,Kt as me,L as he,Ln as ge,Lr as _e,Lt as ve,M as ye,Mi as be,Mn as xe,Mr as Se,Mt as Ce,N as we,Ni as Te,Nn as Ee,Nr as et,Nt as tt,O as nt,Oi as rt,On as I,Ot as it,P as at,Pn as L,Pt as ot,Q as st,Qn as ct,Qr as lt,Qt as ut,R as dt,Rn as ft,Rr as pt,Rt as mt,S as ht,Si as gt,Sr as _t,St as vt,T as yt,Ti as R,Tn as bt,Tr as xt,Tt as St,U as Ct,Un as wt,Ur as z,Ut as Tt,V as Et,Vn as B,Vr as en,Vt as tn,W as nn,Wn as rn,Wr as an,Wt as on,X as sn,Xr as cn,Xt as ln,Y as un,Yn as V,Yr as dn,Yt as fn,Z as pn,Zn as mn,Zr as hn,Zt as gn,_i as _n,_n as vn,_r as yn,_t as bn,ai as xn,ar as Sn,at as Cn,b as wn,bi as Tn,br as En,bt as er,c as tr,cn as nr,cr as rr,ct as ir,d as ar,dn as or,dr as sr,dt as cr,en as lr,et as ur,f as dr,fn as fr,ft as pr,g as mr,gr as hr,h as gr,hi as _r,hn as vr,ht as yr,i as br,ii as xr,in as Sr,it as Cr,j as wr,ji as Tr,jn as Er,jr as ei,jt as ti,k as ni,ki as H,kn as ri,kr as ii,kt as ai,l as oi,li as si,ln as ci,lr as li,lt as ui,m as di,mn as fi,mr as U,mt as pi,n as mi,ni as hi,nn as gi,nr as _i,oi as vi,on as W,p as yi,pn as bi,pr as xi,pt as Si,q as Ci,qn as wi,qr as Ti,qt as Ei,ri as ea,rn as ta,rt as na,sn as ra,sr as ia,st as aa,t as oa,ti as sa,tn as ca,tr as la,tt as ua,un as da,ur as fa,v as pa,vi as ma,vn as ha,vr as ga,vt as _a,w as va,wi as ya,wr as ba,wt as xa,x as Sa,xi as G,xn as Ca,xr as wa,xt as Ta,y as Ea,yi as eo,yn as to,yr as no,yt as ro,z as K,zn as io,zr as q,zt as ao}from"./scrollbars-B5KxxwHV.js";var J=O(Te(),1);Te();var oo=Tr(),so=null;function co(e){so=e}function lo(e){return so?so(e):Promise.resolve(!1)}var uo=class extends Error{status;constructor(e,t){super(e),this.status=t,this.name=`ArchiveFailure`}};function fo(e){return e instanceof uo?e.status:null}function po(e){return e===`PasswordRequired`||e===`WrongPassword`}function mo(e){return e===`WrongPassword`}var ho={passwords:[],archives:[]},go=new Map;function _o(e){return _e(s(e)?ga(e):e)}function vo(e){return s(e)?ga(e):e}function yo(e){return go.get(_o(e))}function bo(e){go.delete(_o(e))}function xo(e){return e?.passwordVerified===!0}function So(e,t){return e&&t>0}async function Y(){return R.available?await R.request(`archive.password.state`):ho}async function Co(e,t){let n=vo(e);return function(e,t){go.set(_o(e),t)}(n,t),R.available?await R.request(`archive.password.remember`,{path:n,password:t}):ho}async function wo(e,t){let n=vo(e);return t||bo(n),R.available?await R.request(`archive.password.auto`,{path:n,autoDecrypt:t}):ho}async function To(e){let t=vo(e);return bo(t),R.available?await R.request(`archive.password.forget`,{path:t}):ho}async function Eo(e){for(let[t,n]of[...go])n===e&&go.delete(t);return R.available?await R.request(`archive.password.remove`,{password:e}):ho}var es=new Map,ts=new Map,ns=new Map,rs=2e4,is=new Set,as=4096,os=0;function ss(e,t,n){for(e.delete(t),e.set(t,n);e.size>as;){let t=e.keys().next().value;if(t===void 0)break;e.delete(t)}}function cs(e,t){let n=e.get(t);if(n!==void 0)return e.delete(t),e.set(t,n),n}function ls(e){let t=ns.get(e)??0;return t>Date.now()?t:(ns.delete(e),0)}function us(e,t=rs){for(ns.set(e,Date.now()+t);ns.size>as;){let e=ns.keys().next().value;if(e===void 0)break;ns.delete(e)}}function ds(){es.clear(),ts.clear(),ns.clear(),os+=1,is.forEach(e=>e())}function fs(e,t){let n=e.toLowerCase(),r=t.toLowerCase().replace(/[\\/]+$/,``);return n.includes(`:${r}\\`)||n.includes(`:${r}/`)||n.endsWith(`:${r}`)}function ps(e){if(!e)return;let t=!1,n=[es,ns];for(let r of n)for(let n of r.keys())fs(n,e)&&(r.delete(n),t=!0);t&&(os+=1,is.forEach(e=>e()))}function ms(){let[e,t]=J.useState(os);return J.useEffect(()=>{let e=()=>t(os);return is.add(e),()=>{is.delete(e)}},[]),e}var hs=new Set(`.lnk,.url,.website,.pif,.scf,.application,.appref-ms,.exe,.com,.scr,.cpl,.msi,.msp,.mst,.ico,.appx,.appxbundle,.msix,.msixbundle,.appinstaller,.gadget,.settingcontent-ms,.library-ms,.searchconnector-ms,.wsc,.contact,.diagcpl,.diagpkg,.diagcab,.theme,.themepack`.split(`,`));function gs(e){return hs.has(g(e))}var _s=new Map;function vs(e,t,n=!1){let r=ms(),i=e===null?``:function(e,t,n){let r=n?`1`:`0`;return t?`d:${r}:${e}`:gs(e)?`f:${r}:${e}`:`f:${r}:${g(e)}`}(e,t,n),[a,o]=J.useState(()=>es.get(i)??null);return J.useEffect(()=>{if(e===null||F(e)){o(null);return}if(!R.available)return;let r=cs(es,i);if(r!==void 0){o(r);return}if(ls(i)>0){o(null);return}let a=!0,s=_s.get(i);return s||(s=(async()=>{let r=()=>R.request(`fs.icon`,{path:e,directory:t,large:n}).then(e=>e.dataUrl??null),a=null,o=!1;try{a=await r()}catch{o=!0}return!o&&a===null&&(await new Promise(e=>window.setTimeout(e,600)),a=await r().catch(()=>null)),a?(ss(es,i,a),ns.delete(i),a):(us(i),null)})().finally(()=>_s.delete(i)),_s.set(i,s)),s.then(e=>{a&&o(e)}),()=>{a=!1}},[i,e,t,n,r]),e!==null&&F(e)?null:a}function ys(e){let[t,n]=J.useState(e);return J.useEffect(()=>{if(!e||F(e)){n(null);return}if(!s(e)){n(e);return}let t=!0;return tf(e,0,yo(e)).then(e=>{t&&n(e.path??null)},()=>{t&&n(null)}),()=>{t=!1}},[e]),e!==null&&F(e)?null:t}function bs(e){let t=ms(),[n,r]=J.useState(()=>e?ts.get(e)??null:null);return J.useEffect(()=>{if(!e||!R.available){r(null);return}let t=cs(ts,e);if(t!==void 0){r(t);return}if(ls(`file:${e}`)>0){r(null);return}let n=!0;return R.request(`fs.iconFile`,{path:e}).then(t=>{t.dataUrl?ss(ts,e,t.dataUrl):us(`file:${e}`),n&&r(t.dataUrl??null)},()=>{us(`file:${e}`,5e3),n&&r(null)}),()=>{n=!1}},[e,t]),n}var xs=null,Ss=null;function Cs(){return typeof location<`u`&&location.protocol===`yafm:`?Promise.resolve(`${location.origin}/data`):xs===null?R.available?Ss??=R.request(`app.thumbnails`).then(e=>xs=e.base??``,()=>(xs=``,``)):Promise.resolve(``):Promise.resolve(xs)}var ws=3,Ts=6,Es=2048,ec=new Map,tc=new Map,X=[],nc=0;sr(()=>{li()&&ic()});function rc(e){for(ec.delete(e),ec.set(e,!0);ec.size>Es;){let e=ec.keys().next().value;if(e===void 0)break;ec.delete(e)}}function ic(){if(li())for(;nc<Ts&&X.length>0;){let e=0;for(let t=1;t<X.length;t++)X[t].priority<X[e].priority&&(e=t);ac(X.splice(e,1)[0])}}function ac(e){let t=new Image;e.image=t,e.started=!0,nc+=1;let n=t=>{if(!e.settled&&(e.settled=!0,e.image=null,tc.delete(e.url),--nc,ic(),t)){rc(e.url);for(let t of e.waiters)t()}};t.decoding=`async`,t.onload=()=>{typeof t.decode==`function`?t.decode().then(()=>n(!0),()=>n(t.naturalWidth>0)):n(!0)},t.onerror=()=>n(!1),t.src=e.url}function oc(e){if(e.settled)return;if(e.settled=!0,tc.delete(e.url),!e.started){let t=X.indexOf(e);t>=0&&X.splice(t,1);return}let t=e.image;e.image=null,t&&(t.onload=null,t.onerror=null,t.src=``),--nc,ic()}function sc(e,t,n){if(ec.has(e))return rc(e),()=>{};let r=tc.get(e);return r?t<r.priority&&(r.priority=t):(r={url:e,priority:t,image:null,waiters:new Set,started:!1,settled:!1,cancel:0},tc.set(e,r),X.push(r)),r.cancel!==0&&(window.clearTimeout(r.cancel),r.cancel=0),r.waiters.add(n),ic(),()=>{!r.waiters.delete(n)||r.waiters.size>0||r.settled||(r.cancel=window.setTimeout(()=>{r.cancel=0,r.waiters.size===0&&oc(r)},0))}}function cc(e,t=128,n=0,r=0){let[i,a]=J.useState(xs);J.useEffect(()=>{if(!e||F(e)||i!==null)return;let t=!0;return Cs().then(e=>{t&&a(e)}),()=>{t=!1}},[e,i]);let o=!e||F(e)||!i?null:function(e,t,n,r){return`${e}/thumb?path=${encodeURIComponent(t)}&size=${n}&v=${r}-${ws}`}(i,e,t,n),[s,c]=J.useState(null);return J.useEffect(()=>{if(!o)c(null);else return sc(o,r,()=>c(o))},[o,r]),o&&(ec.has(o)||s===o)?o:null}function lc(e,t=0,n=``){let[r,i]=J.useState(xs);if(J.useEffect(()=>{if(!e||F(e)||r!==null)return;let t=!0;return Cs().then(e=>{t&&i(e)}),()=>{t=!1}},[e,r]),!e||F(e)||!r)return null;let a=n?`&ext=${encodeURIComponent(n)}`:``;return`${r}/media?path=${encodeURIComponent(e)}&v=${t}${a}`}function uc(e,t=0){let[n,r]=J.useState(xs);return J.useEffect(()=>{if(!e||F(e)||n!==null)return;let t=!0;return Cs().then(e=>{t&&r(e)}),()=>{t=!1}},[e,n]),!e||F(e)||!n?null:`${n}/pdf?path=${encodeURIComponent(e)}&v=${t}`}function dc(e){let t=new DataView(e),n=new TextDecoder,r=0,i=e=>{if(e<24)return e;switch(e){case 24:return t.getUint8(r++);case 25:{let e=t.getUint16(r);return r+=2,e}case 26:{let e=t.getUint32(r);return r+=4,e}case 27:{let e=t.getUint32(r),n=t.getUint32(r+4);return r+=8,e*4294967296+n}default:throw Error(`Unsupported CBOR length (${e}).`)}},a=e=>{let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*2**-14*(r/1024):n===31?r===0?t*(1/0):NaN:t*2**(n-15)*(1+r/1024)},o=()=>{if(r>=t.byteLength)throw Error(`Truncated CBOR body.`);let s=t.getUint8(r++),c=s>>5,l=s&31;switch(c){case 0:return i(l);case 1:return-1-i(l);case 2:{let t=i(l),n=new Uint8Array(e,r,t);return r+=t,n}case 3:{let t=i(l),a=n.decode(new Uint8Array(e,r,t));return r+=t,a}case 4:{let e=i(l),t=Array(e);for(let n=0;n<e;n++)t[n]=o();return t}case 5:{let e=i(l),t={};for(let n=0;n<e;n++){let e=o();t[String(e)]=o()}return t}case 6:return i(l),o();case 7:switch(l){case 20:return!1;case 21:return!0;case 22:return null;case 23:return;case 25:{let e=t.getUint16(r);return r+=2,a(e)}case 26:{let e=t.getFloat32(r);return r+=4,e}case 27:{let e=t.getFloat64(r);return r+=8,e}}}throw Error(`Unsupported CBOR value (${c}/${l}).`)};return o()}async function fc(e){return(e.headers.get(`content-type`)??``).includes(`cbor`)?dc(await e.arrayBuffer()):await e.json()}var pc=()=>typeof performance<`u`?performance.now():Date.now(),mc=function(){if(typeof window>`u`)return!1;try{let e=new URLSearchParams(window.location?.search??``).get(`yafmPerf`);if(e===`1`||e===`true`)return!0}catch{}try{if(typeof localStorage<`u`&&localStorage.getItem(`yafmPerf`)===`1`)return!0}catch{}return window.__yafmPerfEnabled===!0}(),hc=new Map,gc=[],_c={origin:pc(),bootstrapStartedAt:0,firstMetaLogged:!1,firstPageLogged:!1,firstPaintLogged:!1},vc=new Map,yc=16,Z=64;function bc(e){return Math.round(e*10)/10}function xc(e){return e.replace(/\//g,`\\`).toLowerCase()}function Sc(e){let t=pc();return hc.set(e,t),typeof performance<`u`&&typeof performance.mark==`function`&&performance.mark(`yafm.${e}`),t}function Cc(e,t){for(gc.push({kind:e,at:bc(pc()-_c.origin),...t});gc.length>Z;)gc.shift();C.info(`perf.${e}`,t)}function wc(e){for(e.path&&vc.set(xc(e.path),e);vc.size>yc;){let e=vc.keys().next().value;if(e===void 0)break;vc.delete(e)}}typeof window<`u`&&(window.__yafmPerf={get enabled(){return mc},get marks(){return hc},get records(){return gc},get folderTraces(){return vc},setEnabled(e){mc=e},mark(e){mc&&Sc(e)},measure(e,t,n){if(!mc)return 0;let r=hc.get(t),i=n?hc.get(n):pc();if(r===void 0||i===void 0)return 0;if(typeof performance<`u`&&typeof performance.measure==`function`)try{n&&hc.has(n)?performance.measure(`yafm.${e}`,`yafm.${t}`,`yafm.${n}`):performance.measure(`yafm.${e}`,`yafm.${t}`)}catch{}return bc(i-r)}});function Tc(){mc=!0}function Ec(e){mc&&Cc(`startup.bootstrap`,{ms:bc(Sc(`startup.bootstrap.done`)-(_c.bootstrapStartedAt||_c.origin)),ok:e})}function el(e){if(!mc)return;let t=pc(),n={path:e,startedAt:t,metaAt:0,pageAt:0,paintedAt:0,total:0,rows:0,startup:t-_c.origin<1e4,logged:!1};return wc(n),n}function tl(e,t,n){mc&&e&&(t&&e.path!==t?(e.path=t,wc(e)):t&&wc(e),(n>0||e.total===0)&&(e.total=n),e.metaAt||(e.metaAt=pc(),Sc(`folder.meta`),e.startup&&!_c.firstMetaLogged&&(_c.firstMetaLogged=!0,Cc(`startup.listing.meta`,{path:e.path||t,total:e.total,sinceStartMs:bc(e.metaAt-_c.origin),fromOpenMs:bc(e.metaAt-e.startedAt)}))))}function nl(e,t,n,r){mc&&e&&(t&&e.path!==t?(e.path=t,wc(e)):t&&wc(e),e.pageAt?e.total=r:(e.pageAt=pc(),e.rows=n,e.total=r,Sc(`folder.page`),e.startup&&!_c.firstPageLogged&&(_c.firstPageLogged=!0,Cc(`startup.listing.page`,{path:e.path||t,rows:n,total:r,sinceStartMs:bc(e.pageAt-_c.origin),metaToPageMs:bc(e.pageAt-(e.metaAt||e.startedAt))}))))}function rl(e,t,n){if(!mc)return;let r=xc(e),i=vc.get(r);if(!i||i.logged||!i.metaAt||!i.pageAt)return;let a=Sc(`folder.paint`);i.paintedAt=a,i.rows=t,n!==void 0&&(i.total=n),i.logged=!0,Cc(`folder.open`,{path:i.path||e,rows:i.rows,total:i.total,navToMetaMs:bc(i.metaAt-i.startedAt),metaToPageMs:bc(i.pageAt-i.metaAt),pageToPaintMs:bc(a-i.pageAt),totalMs:bc(a-i.startedAt)}),i.startup&&!_c.firstPaintLogged&&(_c.firstPaintLogged=!0,Cc(`startup.firstPaint`,{path:i.path||e,rows:i.rows,total:i.total,sinceStartMs:bc(a-_c.origin),pageToPaintMs:bc(a-i.pageAt)})),vc.delete(r)}var il=0x54534c50,al=1,ol=32,sl=65535,cl=1,ll=2,ul=4,dl=8,fl=16,pl=new Map,ml=64;function hl(e){return _e(e)}function gl(e,t,n){for(pl.delete(e),pl.set(e,{etag:t,page:n,pathKey:hl(n.path)});pl.size>ml;){let e=pl.keys().next().value;if(e===void 0)break;pl.delete(e)}}function _l(e){let t=hl(e);if(!t){pl.clear();return}let n=t.startsWith(`/`)?`/`:`\\`,r=t.endsWith(n)?t:`${t}${n}`;for(let[e,n]of pl)(n.pathKey===t||n.pathKey.startsWith(r))&&pl.delete(e)}function vl(e){if(!e)return null;let t=Number.parseInt(e.replaceAll(`"`,``),16);return Number.isFinite(t)?t:null}async function yl(e,t={}){let n=await Cs();if(!n)throw Error(`The data server is not running.`);let r=new URLSearchParams({path:e,from:String(t.from??0),count:String(t.count??400)});t.sort&&r.set(`sort`,t.sort),t.descending&&r.set(`dir`,`desc`);let i=`${e} ${t.sort??`name`} ${+!!t.descending} ${t.from??0} ${t.count??400}`,a=pl.get(i),o=await fetch(`${n}/list?${r}`,{cache:`no-cache`,signal:t.signal,headers:a?.etag?{"If-None-Match":a.etag}:void 0});if(o.status===304&&a)return Sl(t.signal),nl(t.trace,a.page.path,a.page.entries.length,a.page.total),a.page;if(!o.ok)throw Error(`The listing failed (${o.status}).`);let s=Number(o.headers.get(`x-listing-total`)??0),c=vl(o.headers.get(`x-listing-signature`))??vl(o.headers.get(`etag`))??0,l=await wl(await o.arrayBuffer(),s,c,t.signal);if(l.path&&function(e){return/^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(e)}(e)&&!e.split(/[\\/]/).includes(`..`)&&!z(l.path,e))throw Error(`The listing answered for another folder.`);let u=o.headers.get(`etag`)??``;return u&&gl(i,u,l),nl(t.trace,l.path,l.entries.length,l.total),l}function bl(e){let t=new DataView(e);if(e.byteLength<ol||t.getUint32(0,!0)!==il)throw Error(`Not a listing block.`);if(t.getUint16(4,!0)!==al)throw Error(`This build cannot read that listing version.`);let n=t.getUint32(8,!0),r=t.getUint32(12,!0),i=t.getUint32(16,!0),a=t.getUint32(20,!0),o=t.getUint32(24,!0),s=!!(t.getUint16(6,!0)&1),c=ol,l=(t,r)=>{let i=new t(e,c,n);return c+=r*n,i},u=l(Float64Array,8),f=l(Float64Array,8),p=l(Float64Array,8),m=l(Uint32Array,4),h=l(Uint16Array,2),g=l(Uint16Array,2),_=l(Uint16Array,2),v=l(Uint8Array,1),y=l(Uint8Array,1),b=[];for(let e=0;e<a;e++)b.push({offset:t.getUint32(c,!0),length:t.getUint16(c+4,!0)}),c+=6;let x=new Map;for(let e=0;e<o;e++)x.set(t.getUint32(c,!0),{offset:t.getUint32(c+4,!0),length:t.getUint16(c+8,!0)}),c+=10;let S=new Uint8Array(e,c,r),C=new TextDecoder,w=(e,t)=>C.decode(S.subarray(e,e+t)),T=w(0,i);return{count:n,absolute:s,size:u,modified:f,created:p,nameOffset:m,nameLength:h,iconIndex:g,linkIndex:_,flags:v,linkCount:y,links:x,pool:S,decoder:C,path:T,separator:d(T),iconValues:b.map(e=>w(e.offset,e.length))}}function xl(e,t,n,r){let{absolute:i,size:a,modified:o,created:s,nameOffset:c,nameLength:l,iconIndex:u,linkIndex:d,flags:f,linkCount:p,links:m,decoder:h,pool:g,path:_,separator:v,iconValues:y}=e;for(let e=n;e<r;e++){let n=f[e],r=h.decode(g.subarray(c[e],c[e]+l[e])),b=d[e]===sl?void 0:m.get(e),x=i?r:_.endsWith(v)?_+r:_+v+r,S=i?no(r):r;t[e]={name:S,fullPath:x,isDirectory:(n&cl)!==0,size:a[e],modified:o[e],isHidden:(n&ll)!==0,isSystem:(n&ul)!==0,iconSource:u[e]===sl?null:y[u[e]]??null,created:s[e],linkTarget:b?h.decode(g.subarray(b.offset,b.offset+b.length)):null,linkValid:d[e]===sl?null:(n&fl)!==0,linkCount:p[e],isEncrypted:(n&dl)!==0||null}}}function Sl(e){if(e?.aborted)throw new DOMException(`The request was superseded.`,`AbortError`)}async function Cl(){let e=globalThis.scheduler;e?.yield?await e.yield():await new Promise(e=>setTimeout(e,0))}async function wl(e,t,n,r){Sl(r);let i=bl(e),a=Array(i.count);if(i.count<=512)return xl(i,a,0,i.count),Sl(r),{path:i.path,signature:n,total:t,entries:a};for(let e=0;e<i.count;e+=512){Sl(r);let t=Math.min(e+512,i.count);xl(i,a,e,t),t<i.count&&await Cl()}return Sl(r),{path:i.path,signature:n,total:t,entries:a}}async function Tl(e,t,n=!1,r){let i=await Cs();if(!i)throw Error(`The data server is not running.`);let a=new URLSearchParams({offset:String(e),count:String(t)});n&&a.set(`refresh`,`1`);let o=await fetch(`${i}/gallery?${a}`,{cache:`no-cache`,signal:r});if(!o.ok)throw Error(`The gallery failed (${o.status}).`);let s=Number(o.headers.get(`x-listing-total`)??0);return{entries:(await wl(await o.arrayBuffer(),s,0,r)).entries.map(e=>({path:e.fullPath,name:e.name,modified:e.modified,size:e.size})),total:s}}async function El(e){let t=await Cs();if(!t)return{sizes:{},counts:{}};let n=await fetch(`${t}/measure?path=${encodeURIComponent(e)}`,{cache:`no-cache`});if(!n.ok)throw Error(`The measurement failed (${n.status}).`);let r=await fc(n);return{sizes:r.sizes??{},counts:r.counts??{}}}async function eu(e){let t=await Cs();if(!t)return{};let n=await fetch(`${t}/encrypted?path=${encodeURIComponent(e)}`,{cache:`no-cache`});if(!n.ok)throw Error(`The encryption check failed (${n.status}).`);return(await fc(n)).encrypted??{}}var tu=null,nu=null,ru=null,iu=new Set;function au(){return ru}function ou(e){return iu.add(e),()=>{iu.delete(e)}}function su(e){ru=e;for(let e of iu)e();return e}function cu(e){tu=e}function lu(e,t){if(!e)return null;tu=t;let n=pu(e,t);return su(n),nu=n,n}async function uu(){if(!R.available)throw Error(`Settings need the host.`);return tu??=await ea()}function du(){if(!tu)throw Error(`The settings defaults have not been loaded yet.`);return tu}async function fu(){if(nu){let e=nu;return nu=null,e}let e=await uu();return su(pu(await R.request(`settings.get`),e))}function pu(e,t){let n=Object.fromEntries(Object.entries(e??{}).filter(([,e])=>e!=null)),r={...t,...n};return r.defaultView=e?.defaultView?{...t.defaultView??{},...e.defaultView}:t.defaultView,r.themeMode=ia(r.themeMode),r}async function mu(){return R.available?(await uu()).protectedPaths:[]}var hu={registered:!1,pathMatches:!1,registeredPath:null},gu={registered:!1,pathMatches:!1,registeredPath:null};async function _u(){return R.available?await R.request(`app.defaultManager.status`):gu}async function vu(e){return R.available?await R.request(`app.defaultManager.set`,{enabled:e}):gu}async function yu(){return R.available?await R.request(`app.archive.status`):hu}async function bu(){return R.available?await R.request(`app.archive.register`):hu}async function xu(){return R.available?await R.request(`app.archive.unregister`):hu}async function Su(e){if(!R.available)return su(e);let t=await R.request(`settings.save`,e),n=Object.fromEntries(Object.entries(t??{}).filter(([,e])=>e!=null));return su({...e,...n})}async function Cu(e,t,n,r,i){R.available&&await R.request(`app.tabs.set`,{tabs:e,active:t,pinned:n,groups:r,savedGroups:i})}async function wu(e,t,n){return R.available?(await R.request(`fs.icon.set`,{directory:e,name:t,source:n})).ok:!1}var Tu=new m({baseMessage:`app.data`}),Eu={isArchive:!1,format:null,writable:!1,supportsEncoding:!1,supportsExtraction:!1,supportsInPlace:!1};function ed(e){return{isArchive:e?.isArchive===!0,format:typeof e?.format==`string`?e.format:null,writable:e?.writable===!0,supportsEncoding:e?.supportsEncoding===!0,supportsExtraction:e?.supportsExtraction===!0,supportsInPlace:e?.supportsInPlace===!0}}function td(e){let t=e?.archive,n=t?.isArchive===!0,r=n&&t?.supportsExtraction===!0,i=n&&t?.supportsEncoding===!0,a=n&&e?.archiveEncrypted===!0;return{archived:n,writable:n&&t?.writable===!0,encrypted:a,extractable:r,encodable:i,supportsInPlace:r&&t?.supportsInPlace===!0,actionsVisible:r}}async function nd(e){let t=[...new Set(e.filter(e=>e.length>0))],n=()=>Object.fromEntries(t.map(e=>[e,{...Eu}]));if(t.length===0)return{};if(!R.available)return n();let r=new Map(t.map(e=>[_e(e),e]));try{let e=await R.request(`fs.archive.capabilities`,{paths:t}),i=n();for(let t of e.entries??[]){if(typeof t?.path!=`string`||t.path.length===0)continue;let e=i[t.path]===void 0?r.get(_e(t.path))??t.path:t.path;i[e]=ed(t)}return i}catch{return n()}}function rd(e,t){if(!e)return;if(e[t])return e[t];let n=_e(t);for(let[t,r]of Object.entries(e))if(r&&_e(t)===n)return r}function id(e,t,n){let r=e?.isArchive===!0,i=r?[]:t.filter(e=>{if(e.isDirectory)return!1;let t=rd(n,e.path);return t?.isArchive===!0&&t.supportsExtraction===!0}).map(e=>e.path);return{archiveView:r,writable:!r||e?.writable===!0,extractPaths:i,supportsInPlace:i.length>0&&i.every(e=>rd(n,e)?.supportsInPlace===!0)}}function ad(){return du().defaultView}function od(){let e=ad();return{mode:e.mode,iconSize:e.iconSize,gridSize:e.gridSize,sort:e.sort,sortDescending:e.sortDescending}}async function sd(){try{let e=await Cs();if(!e)return null;let t=await fetch(`${e}/live`,{cache:`no-store`});if(!t.ok)return null;let n=await t.json();return typeof n.url==`string`&&n.url.length>0?n.url:null}catch{return null}}function cd(e){return e.replace(/\/+$/,``)}async function ld(e,t){try{let n=await fetch(`${cd(e)}/info?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?await n.json():null}catch{return null}}function ud(e,t,n=0,r=960,i=540){let a=Number.isFinite(n)?Math.max(0,Math.round(n)):0,o=Number.isFinite(r)?Math.max(1,Math.round(r)):960,s=Number.isFinite(i)?Math.max(1,Math.round(i)):540;return`${cd(e)}/video?path=${encodeURIComponent(t)}&start=${a}&w=${o}&h=${s}`}async function dd(e,t){return R.available?await R.request(`fs.drive.rename`,{root:e,label:t}):{ok:!1,needsAdmin:!1,error:`Volume labels need the desktop app.`}}async function fd(e){return R.available?(await R.request(`fs.open`,{path:e})).ok:!1}async function pd(e){if(!R.available)return!1;try{return(await R.request(`fs.assoc.default`,{path:e}))?.ok===!0}catch{return!1}}async function md(e,t=!0,n=!1,r=0,i,a,o=!1){return await R.request(`fs.list.meta`,{path:e??null,sizes:t,includeLinks:n,codePage:r,password:i,id:a??null,refresh:o})}async function hd(e,t,n,r,i,a,o,c){if(e&&s(e)){let s=await R.request(`fs.list`,{path:e,sizes:t,includeLinks:n,codePage:r,password:i,id:a??null,refresh:o});if(s.errorStatus)throw new uo(s.error??``,s.errorStatus);return tl(c,s.path,s.total),nl(c,s.path,s.entries.length,s.total),s}let l=await md(e,t,n,r,i,a,o);tl(c,l.path,l.total);let u=await yl(l.path,{count:400,sort:l.view?.sort??`name`,descending:l.view?.sortDescending??!1,trace:c});return{...l,entries:u.entries,ordered:!0}}var gd=new Map,_d=500,vd=`\0sizes`;function yd(e){let t=_e(e),n=`${t} `,r=/^[a-z]:$/.test(t)||t.length===0||t===`/`?``:`${t}${t.startsWith(`/`)?`/`:`\\`}`;for(let e of gd.keys())(e.startsWith(n)||r.length>0&&e.startsWith(r))&&gd.delete(e);_l(e)}function bd(e,t){return!t||!/^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(t)||t.split(/[\\/]/).includes(`..`)?!0:_e(e)===_e(t)}function xd(e){for(let[t,n]of gd)!n.running&&e-n.at>_d&&gd.delete(t)}async function Sd(e,t=!0,n=!1,r=0,i,a,o=!1,s){let c=function(e,t,n,r){return`${_e(e??``)} ${+!!t} ${n} ${r??``}`}(e,n,r,i),l=c+vd,u=t?[l]:[l,c],d=t?l:c;for(let c=0;c<2;c++){xd(Date.now());let l=null;if(!o)for(let e of u){let t=gd.get(e);if(t){l=t;break}}if(l)try{let t=await l.promise;if(bd(t.path,e))return tl(s,t.path,t.total),nl(s,t.path,t.entries.length,t.total),t;for(let e of u)gd.get(e)===l&&gd.delete(e);if(c===0)continue;throw Error(`The listing answered for another folder.`)}catch(e){for(let e of u)gd.get(e)===l&&gd.delete(e);if(c===0)continue;throw e}let f={promise:hd(e,t,n,r,i,a,o,s),at:0,running:!0};gd.set(d,f);try{let t=await f.promise;if(!bd(t.path,e))throw gd.get(d)===f&&gd.delete(d),Error(`The listing answered for another folder.`);return f.running=!1,f.at=Date.now(),t}catch(e){throw gd.get(d)===f&&gd.delete(d),e}}throw Error(`The folder could not be read.`)}async function Cd(e,t){if(!R.available)return[];if(t?.aborted)throw new DOMException(`The request was superseded.`,`AbortError`);let n=await R.request(`fs.list.names`,{path:e});if(t?.aborted)throw new DOMException(`The request was superseded.`,`AbortError`);return n.names??[]}async function wd(e,t,n,r,i,a=400){let o=await yl(e,{from:t,count:a,sort:n,descending:r,signal:i});return{entries:o.entries,total:o.total}}async function Td(e){return R.available?(await R.request(`fs.archive.force`,{path:e})).ok:!1}async function Ed(e,t,n=0,r,i=!1,a){let o=await R.request(`fs.archive.extract`,{path:e,target:t,codePage:n,password:r,deleteAfter:i,...a});for(let s=0;s<2&&o.required&&o.token&&o.protected?.length;s++){if(!await lo({hits:o.protected,delaySeconds:o.delaySeconds??5,action:`write`}))return{ok:!1,error:null,cancelled:!0,written:0,errorStatus:null};o=await R.request(`fs.archive.extract`,{path:e,target:t,codePage:n,password:r,deleteAfter:i,...a,confirm:o.token})}return{ok:o.ok,error:o.error,cancelled:o.cancelled===!0,nestedSkipped:o.nestedSkipped??[],nestedExtracted:o.nestedExtracted??0,written:o.written??0,errorStatus:o.errorStatus??null}}async function ef(e,t,n=0,r){let i=await R.request(`fs.archive.extractEntries`,{paths:e,target:t,codePage:n,password:r});for(let a=0;a<2&&i.required&&i.token&&i.protected?.length;a++){if(!await lo({hits:i.protected,delaySeconds:i.delaySeconds??5,action:`write`}))return{ok:!1,error:null,cancelled:!0,written:0,errorStatus:null};i=await R.request(`fs.archive.extractEntries`,{paths:e,target:t,codePage:n,password:r,confirm:i.token})}return{ok:i.ok,error:i.error,cancelled:i.cancelled===!0,written:i.written??0,errorStatus:i.errorStatus??null}}async function tf(e,t=0,n){let r=await R.request(`fs.archive.extractEntry`,{path:e,codePage:t,password:n});return{path:r.path,error:r.error,errorStatus:r.errorStatus??null}}async function nf(e){R.available&&e.length!==0&&await R.request(`fs.archive.release`,{paths:e})}async function rf(e,t){return R.available?(await R.request(`fs.view.set`,{directory:e,view:t})).ok:!1}async function af(e,t,n,r){return R.available?(await R.request(`fs.tags.set`,{directory:e,name:t,tags:n,colors:r??null})).ok:!1}async function of(e,t=!1){return R.available?await R.request(`fs.list.cached`,{path:e??null,includeLinks:t}):{cached:!1,listing:null}}async function sf(){return(await R.request(`fs.places`)).places}async function cf(){return(await R.request(`fs.drives`)).drives}var lf=new Map;async function uf(e=`current`){let t=e,n=lf.get(t),r=await Cs();if(r)try{let i=await fetch(`${r}/recycle?mode=${encodeURIComponent(e)}`,{cache:`no-cache`,headers:n?.etag?{"If-None-Match":n.etag}:void 0});if(i.status===304&&n)return n.entries;if(i.ok){let e=ya(await i.arrayBuffer()).rows.map(e=>({id:String(e.id),name:String(e.name),originalPath:String(e.originalPath),size:Number(e.size),deleted:Number(e.deleted),isDirectory:Number(e.isDirectory)!==0,isOrphan:Number(e.isOrphan)!==0,hasContent:Number(e.hasContent)!==0,owner:typeof e.owner==`string`&&e.owner.length>0?e.owner:null,ownerName:typeof e.ownerName==`string`&&e.ownerName.length>0?e.ownerName:null,removable:Number(e.removable)!==0,contentPath:String(e.contentPath),isHidden:Number(e.isHidden)!==0}));return lf.set(t,{etag:i.headers.get(`etag`)??``,entries:e}),e}}catch{}return(await R.request(`fs.recycle`,{includeOrphans:e===`orphans`,mode:e})).entries}async function df(){return R.available?(await R.request(`fs.recycle.watch`)).watching===!0:!1}async function ff(e,t,n){let r=n;for(let n=0;n<2&&r.required&&r.token&&r.protected?.length;n++){if(!await lo({hits:r.protected,delaySeconds:r.delaySeconds??5,action:`delete`,permanent:!0}))return{...r,ok:!1,cancelled:!0};r=await R.request(e,{...t,confirm:r.token})}return r}async function pf(e=!1,t){let n=t?{ids:t}:{includeOrphans:e};return await ff(`fs.recycle.empty`,n,await R.request(`fs.recycle.empty`,n))}async function mf(e){return!R.available||e.length===0?{ok:!1,done:0}:await R.request(`fs.recycle.restoreMany`,{ids:e})}async function hf(e){if(!R.available||e.length===0)return{ok:!1,done:0};let t=await R.request(`fs.recycle.deleteMany`,{ids:e}),n=await ff(`fs.recycle.deleteMany`,{ids:e},t);return{ok:n.ok,done:n.done??0,cancelled:n.cancelled}}async function gf(e){R.available&&e&&await R.request(`fs.recycle.properties`,{id:e})}async function _f(e=`orphans`){if(!R.available)return{entries:[],cancelled:!0,failed:!1};let t=await R.request(`fs.recycle.admin.list`,{mode:e});return{entries:t.entries??[],cancelled:t.cancelled,failed:t.failed}}async function vf(e){let t={ids:e,orphanPurge:!0};return await ff(`fs.recycle.empty`,t,await R.request(`fs.recycle.empty`,t))}async function yf(){return R.available?(await R.request(`fs.recent`)).entries:[]}async function bf(){return R.available?(await R.request(`fs.frequent`)).entries:[]}async function xf(e){R.available&&await R.request(`fs.history.record`,{path:e})}async function Sf(){await R.request(`fs.recent.clear`)}async function Cf(){await R.request(`fs.frequent.clear`)}async function wf(){return await R.request(`fs.visibility`)}async function Tf(){return await R.request(`fs.hidden.toggle`)}async function Ef(e){return await R.request(`fs.hidden.set`,{show:e})}async function ep(){return R.available?await R.request(`app.background.tasks`):{indexing:[],encryption:[],focused:[],backlog:[],running:[],recent:[]}}var tp=6e3,np=null,rp=null;function ip(e){return typeof e==`object`&&!!e}function ap(e){if(!ip(e))return null;let t={},n=!1;return ip(e.info)&&(t.info=e.info,n=!0),ip(e.settings)&&(t.settings=e.settings,n=!0),ip(e.defaults)&&(t.defaults=e.defaults,n=!0),ip(e.i18n)&&typeof e.i18n.locale==`string`&&ip(e.i18n.strings)&&(t.i18n=e.i18n,n=!0),ip(e.tray)&&typeof e.tray.available==`boolean`&&(t.tray=e.tray,n=!0),ip(e.startup)&&typeof e.startup.mode==`string`&&(t.startup=e.startup,n=!0),`update`in e&&(t.update=ip(e.update)?e.update:null,n=!0),ip(e.places)&&Array.isArray(e.places.places)&&(t.places=e.places,n=!0),ip(e.drives)&&Array.isArray(e.drives.drives)&&(t.drives=e.drives,n=!0),ip(e.recent)&&Array.isArray(e.recent.entries)&&(t.recent=e.recent,n=!0),n?t:null}function op(){return np??=(async()=>{if(mc&&(_c.bootstrapStartedAt=Sc(`startup.bootstrap.start`)),!R.available)return rp=null,Ec(!1),null;try{let e=ap(await R.request(`app.bootstrap`,void 0,tp));return rp=e,Ec(e!==null),e}catch{return rp=null,Ec(!1),null}})()}function sp(){return rp}function cp(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function lp(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?cp(g(e.name),g(t.name)):cp(e.name,t.name);return i===0&&n!==`name`&&(i=cp(e.name,t.name)),r?-i:i}function up(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;lp(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function dp(e,t){return[...e].sort((e,n)=>lp(e,n,t.sort,t.sortDescending))}var fp=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`model`,label:`models`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],pp={image:new Set(`.jpg,.jpeg,.png,.gif,.webp,.bmp,.avif,.heic,.heif,.tif,.tiff,.svg,.svgz,.ico,.cur,.tga,.dds,.hdr,.exr,.pcx,.dib,.jxl,.jpe,.jfif,.apng,.qoi,.pnm,.pbm,.pgm,.ppm,.pam,.ff`.split(`,`)),video:new Set(`.mp4,.m4v,.mov,.wmv,.avi,.mkv,.webm,.mpg,.mpeg,.3gp,.3g2,.ts,.m2ts,.mts,.flv,.ogv,.asf,.vob,.rm,.rmvb,.f4v,.mxf,.nut,.dv,.m1v,.m2v,.mpv,.divx,.xvid`.split(`,`)),model:new Set([`.stl`,`.obj`,`.ply`,`.gltf`,`.glb`,`.3mf`,`.fbx`,`.dae`,`.3ds`,`.off`,`.amf`,`.vrm`,`.usdz`,`.blend`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function mp(e){let t=g(e);for(let{kind:e}of fp)if(pp[e].has(t))return e;return null}function hp(e){return mp(e)!==null}function gp(e){let t=mp(e);return t===`image`||t===`video`}function _p(e,t){if(e===`grid`)return`grid`;if(e===`list`||!t||t.length===0)return`list`;let n=0,r=0;for(let e of t)e.isDirectory||(n+=1,gp(e.name)&&(r+=1));return n>0&&r/n>=.8?`grid`:`list`}var vp=4e3,yp=null,bp=null;function xp(e){e.platform!==`web`&&(yp=e,bp=Promise.resolve(e))}async function Sp(){return R.available?yp||await(bp??=R.request(`app.info`,void 0,vp).then(e=>e.platform===`web`?(bp=null,e):(yp=e,e),e=>{throw bp=null,e})):{version:`dev`,platform:`web`,logDirectory:``,rounded:!1,debug:!1}}var Cp={managed:0,private:0,workingSet:0,available:0};async function wp(){return R.available?await R.request(`app.memory`):Cp}async function Tp(){return R.available?await R.request(`app.memory.trim`):Cp}async function Ep(){return R.available?(await R.request(`app.memory.webview`)).ok===!0:!1}async function em(){R.available&&await R.request(`app.openCrashDumps`)}async function tm(){return R.available?(await R.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var nm={registered:!1,pathMatches:!1,registeredPath:null};async function rm(){return R.available?await R.request(`app.scheme`):nm}async function im(e){return R.available?await R.request(`app.scheme.set`,{enabled:e}):nm}var am={supported:!1,mode:`none`,active:!1,error:null},om=null,sm=null;function cm(e){om=e}function lm(e){sm=e}async function um(){if(!R.available)return am;if(om){let e=om;return om=null,e}return await R.request(`app.startup`)}async function dm(){if(!R.available)return{available:!1};if(sm){let e=sm;return sm=null,e}return await R.request(`app.tray`)}async function fm(e){return R.available?await R.request(`app.startup.set`,{mode:e}):am}function pm(e){return xi(`app.tray.changed`,e)}var mm=null,hm=new Set;function gm(){mm=null,hm.forEach(e=>e(null))}async function _m(e){return R.available?(await R.request(`fs.operation.properties.info`,{paths:[e]}))?.[0]??null:null}async function vm(e){return R.available?await R.request(`fs.operation.properties.hash`,{path:e}):null}async function ym(e){return R.available?await R.request(`fs.operation.properties.edit`,e):{ok:!1,error:null}}async function bm(e){return R.available?await R.request(`fs.operation.properties.details`,{path:e}):null}async function xm(e){return R.available?(await R.request(`fs.operation.properties.details.set`,e))?.ok!==!1:!1}var Sm=null;function Cm(e){Sm=e}function wm(e,t){return e.length===0||!Sm?Promise.resolve([]):new Promise(n=>Sm?.({conflicts:e,move:t,resolve:n}))}function Tm(e){let t=new Set(e.map(e=>yo(e)).filter(e=>!!e));return t.size===1?[...t][0]:void 0}async function Em(e,t=!1){return!R.available||e.length===0?!1:(await R.request(t?`fs.clipboard.cut`:`fs.clipboard.copy`,{paths:e})).ok}async function eh(e){if(!R.available||!e)return!1;try{return(await R.request(`fs.clipboard.copyImage`,{path:e})).ok}catch{return!1}}async function th(){return R.available?(await R.request(`fs.clipboard.hasFiles`)).hasFiles:!1}async function nh(){return R.available?await R.request(`fs.clipboard.files`):{entries:[],move:!1,sequence:0}}async function rh(e,t,n,r){if(!R.available||e.length===0)return{ok:!1,error:`nothing_to_transfer`,created:[]};if(!r){let i=await ah(e,t,n);if(i.length>0){let e=await wm(i,n);if(e===null)return{ok:!1,error:null,created:[],cancelled:!0};r=e}}let i=yo(t)??Tm(e);return await oh({action:n?`move`:`write`},a=>R.request(`fs.operation.transfer`,{paths:e,target:t,move:n,decisions:r??null,confirm:a,password:i}),e=>({ok:e.ok,error:e.error,created:e.created,cancelled:e.cancelled===!0}),()=>({ok:!1,error:null,created:[],cancelled:!0}))}async function ih(e,t,n){return R.available?await R.request(`fs.shell.startMenu`,{path:e,scope:t,pin:n}):{ok:!1,path:null,pinned:!1,error:null}}async function ah(e,t,n){if(!R.available||e.length===0)return[];let r=yo(t)??Tm(e);return(await R.request(`fs.operation.transfer.conflicts`,{paths:e,target:t,move:n,password:r})).conflicts??[]}async function oh(e,t,n,r){let i=await t();for(let n=0;n<2&&i.required&&i.token&&i.protected?.length;n++){if(!await lo({hits:i.protected,delaySeconds:i.delaySeconds??5,action:e.action,permanent:e.permanent}))return r();i=await t(i.token)}return n(i)}async function sh(e){return!R.available||e.length===0?[]:(await R.request(`fs.paths.info`,{paths:e})).entries}async function ch(e,t=!1,n){if(!R.available)return{ok:!1,created:[]};if(!n){let t=await nh(),r=t.entries.filter(e=>e.exists).map(e=>e.path);if(r.length>0){let i=await ah(r,e,t.move);if(i.length>0){let e=await wm(i,t.move);if(e===null)return{ok:!1,created:[],cancelled:!0};n=e}}}return await oh({action:t?`move`:`write`},t=>R.request(`fs.clipboard.paste`,{directory:e,decisions:n??null,confirm:t,password:yo(e)}),e=>({ok:e.ok,created:e.created??[],cancelled:e.cancelled===!0}),()=>({ok:!1,created:[],cancelled:!0}))}async function lh(e,t=!1,n=!1){if(!R.available||e.length===0)return{ok:!1,error:null};let r=Tm(e),i=await R.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,password:r}),a=!1;for(let o=0;o<2&&i.required&&i.token&&i.protected?.length;o++){if(!await lo({hits:i.protected,delaySeconds:i.delaySeconds??5,action:`delete`,permanent:t})){a=!0;break}i=await R.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,confirm:i.token,password:r})}return a?{...i,ok:!1,cancelled:!0}:i}async function uh(e,t){return R.available?await oh({action:`rename`},n=>R.request(`fs.operation.rename`,{path:e,name:t,confirm:n,password:yo(e)}),e=>({ok:e.ok,path:e.path,error:e.error}),()=>({ok:!1,path:null,error:null,cancelled:!0})):{ok:!1,path:null,error:`Renaming needs the desktop app.`}}async function dh(e,t=!1){return R.available?await R.request(`fs.operation.newFolder`,{directory:e,caseSensitive:t,password:yo(e)}):{ok:!1,path:null,error:`Creating folders needs the desktop app.`}}async function fh(e){if(!R.available)return null;let t=await R.request(`fs.caseSensitive.get`,{path:e});return t.ok?t.enabled:null}async function ph(e,t){return R.available?await R.request(`fs.caseSensitive.set`,{path:e,enabled:t}):{ok:!1,enabled:t,error:`Case-sensitive folders need the desktop app.`}}async function mh(e,t,n){return R.available?await R.request(`fs.link.create`,{kind:e,source:t,link:n}):{ok:!1,link:null,error:`Creating links needs the desktop app.`}}async function hh(e,t){return R.available?await R.request(`fs.operation.newFile`,{directory:e,extension:t,password:yo(e)}):{ok:!1,path:null,error:`Creating files needs the desktop app.`}}async function gh(e,t){return R.available?await R.request(`fs.operation.shortcut`,{target:e,directory:t??null,password:yo(e)??(t?yo(t):void 0)}):{ok:!1,path:null,error:`Creating shortcuts needs the desktop app.`}}async function _h(e){if(!R.available||e.length===0)return;let t=await R.request(`fs.operation.properties`,{paths:e});!t.system&&t.items?.length&&function(e){mm=e,hm.forEach(e=>e(mm))}({items:t.items,canUseSystemSheet:!!t.canUseSystemSheet})}async function vh(e){R.available&&e.length!==0&&await R.request(`fs.operation.systemProperties`,{paths:e})}async function yh(e){return!R.available||e.length===0?{ok:!1,error:null}:await R.request(`fs.share`,{paths:e})}async function bh(e){R.available&&await R.request(`fs.operation.openWith`,{path:e})}async function xh(e){R.available&&await R.request(`fs.operation.terminal`,{path:e})}async function Sh(e){return R.available?await R.request(`fs.openWith.programs`,{path:e}):{recommended:[],other:[]}}async function Ch(e,t){return R.available?(await R.request(`fs.openWith.program`,{filePath:e,programPath:t})).ok:!1}async function wh(){return R.available?await R.request(`fs.history.undo`):{ok:!1,error:`Undo needs the desktop app.`,paths:[]}}async function Th(){return R.available?await R.request(`fs.history.redo`):{ok:!1,error:`Redo needs the desktop app.`,paths:[]}}async function Eh(e){R.available&&await R.request(`fs.operation.showInExplorer`,{path:e})}var eg=6e4,tg=8,ng=new Map;function rg(e){if(!R.available||e.length===0)return null;let t=e.join(`
`),n=ng.get(t);return n?Date.now()-n.at>eg?(ng.delete(t),null):n.value:null}async function ig(e){if(!R.available||e.length===0)return{verbs:[],covered:0,total:0};let t=await R.request(`shell.verbs`,{paths:e});return ng.size>=tg&&ng.clear(),ng.set(e.join(`
`),{at:Date.now(),value:t}),t}async function ag(e,t,n){R.available&&e.length!==0&&(ng.clear(),await R.request(`shell.invoke`,{paths:e,verb:t,offset:n}))}async function og(e,t){return!R.available||e.length===0?{ok:!1,path:null,error:`Compressing needs the desktop app.`}:await R.request(`fs.operation.compress`,{...t,paths:e})}async function sg(){return R.available?(await R.request(`app.tasks`)).tasks:[]}async function cg(){R.available&&await R.request(`app.tasks.clear`)}async function lg(e){return R.available?(await R.request(`app.tasks.cancel`,{id:e})).ok:!1}async function ug(e,t){return R.available?(await R.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function dg(e,t=null){R.available&&e&&await R.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function fg(){return R.available?pg((await R.request(`fs.busy`)).entries??[]):{}}function pg(e){let t={};for(let n of e)t[_e(n.path)]=n.kind;return t}function mg(e,t){let n=_e(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=pt(n);if(r===null)return null;n=_e(r)}return null}var hg={};function gg(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=vg(r);hg=t,wg=Cg(hg,`openInNewTab`)}function _g(){return{...hg}}function vg(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function yg(e){return e.join(`|`)}function bg(e){let t={};for(let[n,r]of Object.entries(e))t[n]=yg(r);return t}function xg(e){let t={...hg};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=vg(r));return t}function Sg(e,t,n){return e[t]?.includes(n)??!1}function Cg(e,t){return e[t]?.[0]??``}var wg=``;function Tg(e){let t=wg.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Eg(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function e_(e){return e.split(`+`).filter(Boolean).map(e=>n_[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function t_(e){return(e??[]).filter(Boolean).map(e_).join(` / `)}var n_={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function r_(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var i_={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},a_={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function o_(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=t.matchCase?t.query:function(e){return e.query!==s_&&(s_=e.query,c_=e.query.toLowerCase()),c_}(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=d_(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var s_=`\0`,c_=``,l_=`\0`,u_=null;function d_(e){let t=`${e.matchCase?`1`:`0`} ${e.query}`;if(t===l_)return u_;l_=t;try{u_=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{u_=null}return u_}function f_(e,t){return o_(e,t)!==null}var p_=J.createContext({places:{},useIcons:!1}),m_=p_.Provider;function h_(){return J.useContext(p_)}function g_(e,t){return e.places[_e(t)]}function __(e,t,n){return g_(e,t)?.name||n}var Q=gt(),v_={file:ci,folder:da,text:ct,code:fe,image:Ca,model:y,video:la,audio:mt,archive:ot,pdf:L,executable:W,font:or,database:r,config:fn,spreadsheet:pe,presentation:u,document:ca},y_={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".stl":`model`,".obj":`model`,".ply":`model`,".gltf":`model`,".glb":`model`,".3mf":`model`,".fbx":`model`,".dae":`model`,".3ds":`model`,".off":`model`,".amf":`model`,".vrm":`model`,".usdz":`model`,".blend":`model`,".bmp":`image`,".svg":`image`,".ico":`image`,".cur":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function b_(e){return y_[g(e)]??`file`}function x_({name:e,size:t}){let n=v_[e??`file`]??ci;return Q.jsx(n,{size:t})}var S_={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function C_(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=g(e),o=r(S_[b_(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var w_=Date.now(),T_=new Set,E_=null,e1=()=>{if(li()){w_=Date.now();for(let e of T_)e()}};sr(e=>{e&&e1()});function t1(e){return T_.add(e),E_===null&&(E_=window.setInterval(e1,1e3)),()=>{T_.delete(e),T_.size===0&&E_!==null&&(window.clearInterval(E_),E_=null)}}function n1(){return w_}function r1({value:e}){let t=J.useSyncExternalStore(t1,n1);return Q.jsx(Q.Fragment,{children:ii(e,t)})}var i1=new Map,a1=new Map,o1=0;function s1(e){let t=i1.get(e);return t===void 0?R.available?null:localStorage.getItem(e):t}function c1(e,t){i1.set(e,t),a1.set(e,t),window.clearTimeout(o1),o1=window.setTimeout(l1,200)}function l1(){if(o1=0,a1.size===0)return;let e=Object.fromEntries(a1);if(a1.clear(),!R.available)try{for(let[t,n]of Object.entries(e))localStorage.setItem(t,n)}catch{}else R.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function u1(){window.clearTimeout(o1),l1()}function d1(e,t){let n=s1(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function f1(e,t){c1(e,String(t))}function p1(e){try{return JSON.parse(s1(e)??`null`)}catch{return null}}function m1(e,t){c1(e,JSON.stringify(t))}async function h1(e,t,n){return R.available?(await R.request(`pick.open`,{mode:e,extensions:t,initial:n},0x7fffffff))?.paths[0]??null:null}function g1(e){return h1(`folder`,[],e??``)}function _1(e){return h1(`file`,e??[],``)}var v1=null,y1=null;function b1(e){v1=e}function $(e){return v1?v1(e):Promise.resolve()}function x1(e){y1=e}function S1(e,t=!1){return y1?y1(e,t):Promise.resolve(null)}async function C1(e,t){if(!R.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await R.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:_t(e)}}}async function w1(e,t=0,n=50){if(!R.available)throw Error(`Git is unavailable in the browser preview.`);return await R.request(`git.log`,{path:e,skip:t,limit:n})}async function T1(e,t){if(!R.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await R.request(e,t)}catch(e){return{ok:!1,message:_t(e)}}}async function E1(e){return await T1(`git.fetch`,{path:e})}async function e0(e){return await T1(`git.pull`,{path:e})}async function t0(e){return await T1(`git.push`,{path:e})}async function n0(e,t,n){return await T1(`git.commit`,{path:e,message:t,paths:n})}var r0=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}];async function i0(e){await navigator.clipboard.writeText(e).catch(()=>void 0)}var a0=null,o0=0,s0=new Set;function c0(e){return s0.add(e),()=>s0.delete(e)}function l0(){return o0}function u0(e){a0=e,function(){o0+=1;for(let e of s0)e()}()}var d0=be();function f0({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=J.useState([]),s=J.useRef(void 0);if(bn(null,i,{escape:!0,keep:[`[data-yafm-menu]`],resize:!0,scroll:!0,capture:!0}),J.useEffect(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push(Q.jsx(S0,{},`group-rule-${i}`)),n.push(Q.jsx(x0,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push(Q.jsx(S0,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push(Q.jsxs(v0,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[Q.jsx(y0,{children:e.loading?Q.jsx(Si,{duration:700,head:`var(--accent-primary)`,size:10,track:`var(--border-color-hover)`,width:1}):e.icon}),Q.jsx(b0,{children:e.label}),a?Q.jsx(on,{size:12}):e.checked&&Q.jsx(Tt,{size:12})]},`${e.label}-${i}`))}),n};return d0.createPortal(Q.jsxs(Q.Fragment,{children:[Q.jsxs(p0,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(m0,{children:r.map((e,t)=>Q.jsxs(h0,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[Q.jsx(g0,{children:e.icon}),Q.jsx(_0,{children:e.label})]},`${e.label}-${t}`))}),Q.jsx(S0,{})]}),m(n,0)]}),a.map((e,t)=>Q.jsx(p0,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var p0=H.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${er}
    ${xa}
    transform-origin: top left;
`,m0=H.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,h0=H.button`
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    min-width: 48px;
    padding: 5px 4px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: ${({$danger:e})=>e?`#fca5a5`:`var(--text-secondary)`};
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover:not(:disabled) {
        background: var(--bg-card-hover);
        color: ${({$danger:e})=>e?`#fecaca`:`var(--text-primary)`};
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }
`,g0=H.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,_0=H.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,v0=H.button`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 7px 10px 7px ${({$depth:e=0})=>10+e*14}px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: ${({$danger:e})=>e?`#fca5a5`:`var(--text-secondary)`};
    font: inherit;
    font-size: 13px;
    text-align: left;
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover:not(:disabled) {
        background: var(--bg-card-hover);
        color: ${({$danger:e})=>e?`#fecaca`:`var(--text-primary)`};
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,y0=H.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,b0=H.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,x0=H.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,S0=H.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,C0=[{id:`new`,label:`new`,scope:`folder`,submenu:!0,icon:Q.jsx(io,{size:14})},{id:`open`,label:`open`,scope:`file`,icon:Q.jsx(ue,{size:14})},{id:`open_in_new_tab`,label:`open_in_new_tab`,scope:`both`,icon:Q.jsx(io,{size:14})},{id:`paste_into_folder`,label:`paste_into_folder`,scope:`file`,icon:Q.jsx(Ee,{size:14})},{id:`open_in_terminal`,label:`open_in_terminal`,scope:`both`,icon:Q.jsx(mn,{size:14})},{id:`open_as_archive`,label:`open_as_archive`,scope:`file`,icon:Q.jsx(ot,{size:14})},{id:`git`,label:`git`,scope:`both`,submenu:!0,icon:Q.jsx(fi,{size:14})},{id:`extract_archive`,label:`extract_archive`,scope:`file`,submenu:!0,icon:Q.jsx(ot,{size:14})},{id:`add_to_start_menu`,label:`add_to_start_menu`,scope:`file`,submenu:!0,windowsOnly:!0,icon:Q.jsx(wi,{size:14})},{id:`open_with_2`,label:`open_with_2`,scope:`file`,submenu:!0,windowsOnly:!0,icon:Q.jsx(W,{size:14})},{id:`share`,label:`share`,scope:`file`,windowsOnly:!0,icon:Q.jsx(rn,{size:14})},{id:`compress`,label:`compress`,scope:`file`,submenu:!0,icon:Q.jsx(ot,{size:14})},{id:`create_link`,label:`create_link`,scope:`both`,submenu:!0,icon:Q.jsx(rn,{size:14})},{id:`create_shortcut`,label:`create_shortcut`,scope:`file`,windowsOnly:!0,icon:Q.jsx(rn,{size:14})},{id:`case_sensitive_names`,label:`case_sensitive_names`,scope:`both`,windowsOnly:!0,icon:Q.jsx(se,{size:14})},{id:`copy_as_path`,label:`copy_as_path`,scope:`both`,icon:Q.jsx(ln,{size:14})},{id:`copy_image`,label:`copy_image`,scope:`file`,icon:Q.jsx(Ca,{size:14})},{id:`add_to_file_tray`,label:`add_to_file_tray`,scope:`both`,icon:Q.jsx(o,{size:14})},{id:`add_to_favorites`,label:`add_to_favorites`,scope:`both`,icon:Q.jsx(vn,{size:14})},{id:`show_in_explorer`,label:`show_in_explorer`,labelWithoutExplorer:`show_in_file_manager`,scope:`both`,icon:Q.jsx(da,{size:14})},{id:`more_actions`,label:`more_actions`,scope:`both`,submenu:!0,windowsOnly:!0,icon:Q.jsx(W,{size:14})}],w0=[{id:`both`,label:`general`},{id:`file`,label:`items`},{id:`folder`,label:`folder`}];function T0(e){return C0.filter(t=>e||!t.windowsOnly)}function E0(e,t){return!t&&e.labelWithoutExplorer?e.labelWithoutExplorer:e.label}function ev(e,t){return e.flatMap(e=>{if(e.id&&t.has(e.id))return[];if(!e.children?.length)return[e];let n=ev(e.children,t);return n.length>0?[{...e,children:n}]:[]})}function tv({menu:e,directory:n,archiveCapabilities:r,target:i,targets:a,shortcuts:s,canPaste:c=!1,onClose:l,onOpen:u,onOpenFile:f,onSelectEntry:p,onOpenExternally:m,onRename:h,onDelete:g,onCopy:_,onPaste:v,onCreateFolder:y,onCreateFile:b,creationOnly:x=!1,onRefresh:S,onAddToTray:C,onAddFavorite:w,onRemoveFavorite:T,favoritePaths:E,onExtractArchive:D,onExtractArchiveEntries:O,onOpenAsArchive:ee,onAddToStartMenu:te,allowCompression:A=!1,platform:j,onCompressTo:ne,onArchiveCreated:re,gitEntries:ie,gitRepository:ae,onGitChanged:oe,onGitCommit:ce,extraItems:le}){let M=G(),de=(J.useSyncExternalStore(c0,l0,l0),a0),N=r?.isArchive===!0,fe=new Set(J.useSyncExternalStore(ou,au)?.contextMenuHidden??[]),P=j===`windows`,[pe,F]=J.useState({verbs:[],covered:0,total:0,loading:!1}),[me,he]=J.useState({recommended:[],other:[],loading:!1}),[ve,ye]=J.useState(null),[be,xe]=J.useState({}),Se=J.useRef(0),Ce=J.useRef(0),we=J.useRef(0),Te=e?.paths.length===1,et=e?.background?n?[n]:[]:e?.paths??[],tt=e?.background?n||null:Te&&i?.isDirectory?i.path:null,nt=e&&!e.background?a??(i?[i]:e.paths.map(e=>({path:e,isDirectory:!1}))):[],rt=[...new Set(nt.filter(e=>!e.isDirectory).map(e=>e.path))].join(`\0`);if(J.useEffect(()=>{let t=++we.current;if(xe({}),!e||rt.length===0)return;let n=!0;return nd(rt.split(`\0`)).then(e=>{n&&we.current===t&&xe(e)},()=>{n&&we.current===t&&xe({})}),()=>{n=!1}},[e,rt]),J.useEffect(()=>{if(!e){F({verbs:[],covered:0,total:0,loading:!1}),he({recommended:[],other:[],loading:!1});return}let t=++Se.current,n=P&&!N?rg(et):null;F(n?{...n,loading:!1}:{verbs:[],covered:0,total:0,loading:P&&et.length>0&&!N}),!n&&P&&et.length>0&&!N&&ig(et).then(e=>{Se.current===t&&F({...e,loading:!1})},()=>{Se.current===t&&F({verbs:[],covered:0,total:0,loading:!1})});let r=++Ce.current;!N&&Te&&i&&!i.isDirectory&&P?(he({recommended:[],other:[],loading:!0}),Sh(i.path).then(e=>{Ce.current===r&&he({...e,loading:!1})},()=>{Ce.current===r&&he({recommended:[],other:[],loading:!1})})):he({recommended:[],other:[],loading:!1})},[e,Te,i?.path,i?.isDirectory,et.length,N,P]),J.useEffect(()=>{if(!e||N||!P||!tt){ye(null);return}let t=!0;return fh(tt).then(e=>{t&&ye(e)},()=>{t&&ye(null)}),()=>{t=!1}},[e,tt,N,P]),!e)return null;let I=[],it=[],at=()=>x||p?I:ev(I,fe),L=new Set((E??[]).map(_e)),st=e.background?n?[n]:[]:e.paths,ct=st.length>0&&st.every(e=>L.has(_e(e))),{writable:lt,extractPaths:dt,supportsInPlace:ft}=id(r,nt,be),pt=()=>i?mt(i.path,i.isDirectory):`Archive`,mt=(e,t)=>{let n=no(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},ht=async(e,t=pt())=>{let r=await og(e,{directory:n,name:t,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?re?.(r.path,!0):$(r.error??M(`could_not_create_the_archive`)))},gt=e=>i0(e.join(`
`)),_t=Te&&i&&!i.isDirectory&&mp(no(i.path))===`image`?i.path:null,vt=e=>{eh(e).then(e=>{e||$(M(`could_not_copy_the_image`))})},yt=new Map(Object.entries(ie??{}).map(([e,t])=>[e.toLowerCase(),t])),R=e=>yt.get(no(e).toLowerCase())??null,bt=async(e,t)=>{let n=await C1(e,t);n.ok?oe?.():$(n.error??M(`git_index_change_failed`))},xt=async e=>{let t=await e;t.ok?oe?.():$(t.message??M(`git_operation_failed`))},St=e=>{let t=[],r=[];for(let n of e){let e=R(n);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(n),e!==`??`&&e[0]!==`.`&&t.push(n))}let i=[{label:M(`git_commit`),icon:Q.jsx(fi,{size:14}),onSelect:()=>ce?.(e)},{label:M(`git_fetch`),icon:Q.jsx(fi,{size:14}),separatorBefore:!0,onSelect:()=>void xt(E1(n))},{label:M(`git_pull`),icon:Q.jsx(fi,{size:14}),onSelect:()=>void xt(e0(n))},{label:M(`git_push`),icon:Q.jsx(fi,{size:14}),onSelect:()=>void xt(t0(n))}];return r.length>0&&i.push({label:M(`git_stage`),icon:Q.jsx(fi,{size:14}),separatorBefore:!0,onSelect:()=>void bt(r,!1)}),t.length>0&&i.push({label:M(`git_unstage`),icon:Q.jsx(fi,{size:14}),separatorBefore:r.length===0,onSelect:()=>void bt(t,!0)}),i},Ct=async()=>{if(!tt||ve===null)return;let e=await ph(tt,!ve);e.ok?(ye(e.enabled),S?.()):$(e.error??M(`could_not_change_the_case_sensitivity`))},wt=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=d(n),s=e=>`${a}${o}${e}`,c=await mh(e,t,s(r));if(!i&&!c.ok&&/exist/i.test(c.error??``))for(let n=1;n<=9&&!(c=await mh(e,t,s(rv(r,n)))).ok&&/exist/i.test(c.error??``);n++);c.ok?S?.():$(c.error??M(`could_not_create_the_link`))},z=async e=>{if(!i)return;let t=await g1(n);t&&await wt(e,i.path,t,no(i.path),e.endsWith(`-copy`))},Et=async e=>{let t=de?.paths??[];for(let r of t){let t=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(t===`hard`&&r.isDirectory)continue;let i=t===`smart-copy`||t===`smart-mirror`||t===`multi-version-smart-copy`||t===`hard-copy`||t===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=_e(a)===_e(n);await wt(t,r.path,n,no(r.path),i&&!o)}},B=async e=>{let t=null;for(let n of e)t??=(await gh(n)).error;t?$(t):S?.()},en=async e=>{let t=e===`file`?await _1():await g1();if(!t)return;let r=await gh(t,n);r.ok?S?.():$(r.error??M(`could_not_create_the_shortcut`))},tn=async()=>{let t=(await sh(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&u0({paths:t})},nn=()=>{let e=de?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:M(`cancel_selected_link`),icon:Q.jsx(gn,{size:14}),onSelect:()=>u0(null)},...t?[{label:M(`hard_link`),icon:Q.jsx(ci,{size:14}),separatorBefore:!0,onSelect:()=>void Et(`hard`)}]:[],{label:M(`symbolic_link`),icon:Q.jsx(ci,{size:14}),separatorBefore:!t,onSelect:()=>void Et(`symbolic-file`)},...n?[...P?[{label:M(`directory_junction`),icon:Q.jsx(da,{size:14}),onSelect:()=>void Et(`junction`)}]:[],{label:M(`smart_copy`),icon:Q.jsx(ln,{size:14}),separatorBefore:!0,onSelect:()=>void Et(`smart-copy`)},{label:M(`smart_mirror`),icon:Q.jsx(ln,{size:14}),onSelect:()=>void Et(`smart-mirror`)},{label:M(`multi_version_smart_copy`),icon:Q.jsx(ln,{size:14}),onSelect:()=>void Et(`multi-version-smart-copy`)},{label:M(`hardlink_copy`),icon:Q.jsx(ln,{size:14}),separatorBefore:!0,onSelect:()=>void Et(`hard-copy`)},{label:M(`symbolic_link_copy`),icon:Q.jsx(ln,{size:14}),onSelect:()=>void Et(`symbolic-copy`)}]:[]]};if(e.background){if(lt&&y&&it.push({label:M(`new_folder`),icon:Q.jsx(io,{size:16}),shortcut:t_(s.newFolder),onSelect:y}),lt&&(b||y)){let e=[];y&&(e.push({label:M(`folder`),icon:Q.jsx(da,{size:14}),onSelect:()=>y(!1)}),!N&&P&&e.push({label:M(`case_sensitive_folder`),icon:Q.jsx(se,{size:14}),onSelect:()=>y(!0)})),b&&e.push(...r0.map((e,t)=>({label:`${M(e.label)} (${e.extension})`,icon:Q.jsx(ci,{size:14}),separatorBefore:t===0,onSelect:()=>b(e.extension)}))),!N&&P&&e.push({label:M(`shortcut_to_a_file`),icon:Q.jsx(rn,{size:14}),separatorBefore:!0,onSelect:()=>void en(`file`)},{label:M(`shortcut_to_a_folder`),icon:Q.jsx(da,{size:14}),onSelect:()=>void en(`folder`)}),I.push({id:`new`,label:M(`new`),icon:Q.jsx(io,{size:14}),children:e,onSelect:()=>void 0})}if(N||I.push({id:`create_link`,label:M(`create_link`),icon:Q.jsx(rn,{size:14}),disabled:!de,children:nn(),onSelect:()=>void 0}),x)return Q.jsx(f0,{items:at(),onClose:l,quick:it,x:e.x,y:e.y});!N&&u&&I.push({id:`open_in_new_tab`,label:M(`open_in_new_tab`),icon:Q.jsx(io,{size:14}),onSelect:()=>u(n,!0)}),I.push({id:`copy_as_path`,label:M(`copy_as_path`),icon:Q.jsx(ln,{size:14}),onSelect:()=>void gt([n])}),C&&I.push({id:`add_to_file_tray`,label:M(`add_to_file_tray`),icon:Q.jsx(o,{size:14}),onSelect:()=>C([n])}),!N&&(ct?T:w)&&I.push({id:`add_to_favorites`,label:M(ct?`remove_from_favorites`:`add_to_favorites`),icon:ct?Q.jsx(ha,{size:14}):Q.jsx(vn,{size:14}),onSelect:()=>ct?T?.([n]):w?.([n])}),!N&&P&&ve!==null&&I.push({id:`case_sensitive_names`,label:M(`case_sensitive_names`),icon:Q.jsx(se,{size:14}),checked:ve,onSelect:()=>void Ct()}),!N&&oe&&ae&&I.push({id:`git`,label:M(`git`),icon:Q.jsx(fi,{size:14}),separatorBefore:!0,children:St([]),onSelect:()=>void 0}),!N&&A&&(I.push({id:`open_in_terminal`,label:M(`open_in_terminal`),icon:Q.jsx(mn,{size:14}),onSelect:()=>void xh(n)}),I.push({id:`show_in_explorer`,label:M(P?`show_in_explorer`:`show_in_file_manager`),icon:Q.jsx(da,{size:14}),separatorBefore:!0,onSelect:()=>void Eh(n)})),lt&&v&&it.push({label:M(`paste`),icon:Q.jsx(Ee,{size:16}),disabled:!c,shortcut:t_(s.paste),onSelect:()=>v(n)}),N||it.push({label:M(`properties`),icon:Q.jsx(bi,{size:16}),shortcut:t_(s.properties),onSelect:()=>void _h([n])})}else{if(p&&I.push({label:M(`choose`),icon:Q.jsx(Tt,{size:14}),onSelect:()=>{p(i?e.paths.length>1?[...e.paths]:[i.path]:[...e.paths])}}),u&&I.push({id:`open`,label:M(`open`),icon:Q.jsx(ue,{size:14}),onSelect:()=>{i?.isDirectory?u(i.path):i&&(m??f)?.(i.path)}}),i?.isDirectory&&(u&&I.push({id:`open_in_new_tab`,label:M(`open_in_new_tab`),icon:Q.jsx(io,{size:14}),onSelect:()=>u(i.path,!0)}),lt&&v&&I.push({id:`paste_into_folder`,label:M(`paste_into_folder`),icon:Q.jsx(Ee,{size:14}),disabled:!c,onSelect:()=>v(i.path)}),N||I.push({id:`open_in_terminal`,label:M(`open_in_terminal`),icon:Q.jsx(mn,{size:14}),onSelect:()=>void xh(i.path)})),!N&&Te&&i&&!i.isDirectory&&ee&&I.push({id:`open_as_archive`,label:M(`open_as_archive`),icon:Q.jsx(ot,{size:14}),onSelect:()=>ee(i.path)}),!N&&oe&&ae&&I.push({id:`git`,label:M(`git`),icon:Q.jsx(fi,{size:14}),separatorBefore:!0,children:St(e.paths),onSelect:()=>void 0}),!N&&dt.length>0&&D&&I.push({id:`extract_archive`,label:M(`extract_archive`),icon:Q.jsx(ot,{size:14}),separatorBefore:!0,children:[{label:M(`extract_here`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`here`})},...ft?[{label:M(`extract_here_and_free_the_archive_s_space`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`here`,deleteAfter:!0,inPlace:!0})}]:[],{label:M(`extract_here_and_unpack_the_inner_archives`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`here`,nested:!0})},...ft?[{label:M(`extract_here_free_the_space_and_unpack_the_inner_archives`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})}]:[],{label:M(`extract_to_a_folder_named_after_the_archive`),icon:Q.jsx(ot,{size:14}),separatorBefore:!0,onSelect:()=>D(dt,{base:`named`})},{label:M(`auto_extract_to_the_current_folder`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`auto`})},{label:M(`extract_here_and_delete`),icon:Q.jsx(ot,{size:14}),separatorBefore:!0,onSelect:()=>D(dt,{base:`here`,deleteAfter:!0})},{label:M(`extract_to_a_folder_and_delete_archive`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`named`,deleteAfter:!0})},{label:M(`auto_extract_and_delete_archive`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`auto`,deleteAfter:!0})},{label:M(`extract_to`),icon:Q.jsx(da,{size:14}),separatorBefore:!0,onSelect:()=>D(dt,{base:`choose`})}],onSelect:()=>void 0}),N&&e.paths.length>0&&O&&I.push({id:`extract_archive`,label:M(`extract`),icon:Q.jsx(ot,{size:14}),separatorBefore:!0,children:[{label:M(`extract_here`),icon:Q.jsx(ot,{size:14}),onSelect:()=>O(e.paths,`here`)},{label:M(`extract_to`),icon:Q.jsx(da,{size:14}),onSelect:()=>O(e.paths,`choose`)}],onSelect:()=>void 0}),P&&!N&&Te&&i&&te&&I.push({id:`add_to_start_menu`,label:M(`add_to_start_menu`),icon:Q.jsx(wi,{size:14}),separatorBefore:!0,children:[{label:M(`add_to_user_start_menu`),icon:Q.jsx(wi,{size:14}),onSelect:()=>te(i.path,`user`,!1)},{label:M(`pin_to_user_start_menu`),icon:Q.jsx(ge,{size:14}),onSelect:()=>te(i.path,`user`,!0)},{label:M(`add_to_global_start_menu`),icon:Q.jsx(vr,{size:14}),separatorBefore:!0,onSelect:()=>te(i.path,`machine`,!1)},{label:M(`pin_to_global_start_menu`),icon:Q.jsx(ge,{size:14}),onSelect:()=>te(i.path,`machine`,!0)}],onSelect:()=>void 0}),!N&&P&&Te&&i&&!i.isDirectory){let e=[];if(me.loading)e.push({label:M(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of me.recommended)e.push({label:t.name,group:M(`suggested_apps`),icon:t.icon?Q.jsx(`img`,{alt:``,height:14,src:t.icon,width:14}):Q.jsx(W,{size:14}),onSelect:()=>void Ch(i.path,t.path).then(e=>{e||bh(i.path)})});for(let t of me.other)e.push({label:t.name,group:M(`other_apps`),icon:t.icon?Q.jsx(`img`,{alt:``,height:14,src:t.icon,width:14}):Q.jsx(W,{size:14}),onSelect:()=>void Ch(i.path,t.path).then(e=>{e||bh(i.path)})})}e.push({label:M(`choose_another_app`),icon:Q.jsx(W,{size:14}),separatorBefore:!0,onSelect:()=>void bh(i.path)}),I.push({id:`open_with_2`,label:M(`open_with_2`),icon:Q.jsx(W,{size:14}),children:e,onSelect:()=>void bh(i.path)})}if(!N&&P&&e.paths.length>0&&I.push({id:`share`,label:M(`share`),icon:Q.jsx(rn,{size:14}),separatorBefore:!0,onSelect:()=>void yh(e.paths).then(e=>{e.ok||$(e.error??M(`could_not_open_the_share_sheet`))})}),N||I.push({id:`compress`,label:M(`compress`),icon:Q.jsx(ot,{size:14}),separatorBefore:!0,children:[{label:M(`compress_to_zip`),icon:Q.jsx(ot,{size:14}),onSelect:()=>void ht(e.paths)},{label:M(`compress_to`),icon:Q.jsx(ot,{size:14}),onSelect:()=>ne?.(e.paths,pt())}],onSelect:()=>void 0}),!N&&(e?.paths.length??0)>0){let e=[{label:M(`select_link_source`),icon:Q.jsx(rn,{size:14}),onSelect:()=>void tn()},...de?[{label:M(`cancel_selected_link`),icon:Q.jsx(gn,{size:14}),onSelect:()=>u0(null)}]:[],...Te&&i?i.isDirectory?[{label:M(`symbolic_link`),icon:Q.jsx(da,{size:14}),separatorBefore:!0,onSelect:()=>void z(`symbolic-folder`)},...P?[{label:M(`directory_junction`),icon:Q.jsx(da,{size:14}),onSelect:()=>void z(`junction`)}]:[],{label:M(`smart_copy`),icon:Q.jsx(ln,{size:14}),separatorBefore:!0,onSelect:()=>void z(`smart-copy`)},{label:M(`smart_mirror`),icon:Q.jsx(ln,{size:14}),onSelect:()=>void z(`smart-mirror`)},{label:M(`multi_version_smart_copy`),icon:Q.jsx(ln,{size:14}),onSelect:()=>void z(`multi-version-smart-copy`)},{label:M(`hardlink_copy`),icon:Q.jsx(ln,{size:14}),separatorBefore:!0,onSelect:()=>void z(`hard-copy`)},{label:M(`symbolic_link_copy`),icon:Q.jsx(ln,{size:14}),onSelect:()=>void z(`symbolic-copy`)}]:[{label:M(`symbolic_link`),icon:Q.jsx(ci,{size:14}),separatorBefore:!0,onSelect:()=>void z(`symbolic-file`)},{label:M(`hard_link`),icon:Q.jsx(ci,{size:14}),onSelect:()=>void z(`hard`)}]:[]];I.push({id:`create_link`,label:M(`create_link`),icon:Q.jsx(rn,{size:14}),children:e,onSelect:()=>void 0})}!N&&P&&e.paths.length>0&&I.push({id:`create_shortcut`,label:M(`create_shortcut`),icon:Q.jsx(rn,{size:14}),onSelect:()=>void B(e.paths)}),!N&&P&&i?.isDirectory&&ve!==null&&I.push({id:`case_sensitive_names`,label:M(`case_sensitive_names`),icon:Q.jsx(se,{size:14}),checked:ve,onSelect:()=>void Ct()}),I.push({id:`copy_as_path`,label:M(`copy_as_path`),icon:Q.jsx(ln,{size:14}),onSelect:()=>void gt(e.paths)}),_t&&I.push({id:`copy_image`,label:M(`copy_image`),icon:Q.jsx(Ca,{size:14}),onSelect:()=>vt(_t)}),C&&I.push({id:`add_to_file_tray`,label:M(`add_to_file_tray`),icon:Q.jsx(o,{size:14}),onSelect:()=>C(e.paths)}),!N&&(ct?T:w)&&I.push({id:`add_to_favorites`,label:M(ct?`remove_from_favorites`:`add_to_favorites`),icon:ct?Q.jsx(ha,{size:14}):Q.jsx(vn,{size:14}),onSelect:()=>ct?T?.(st):w?.(st)}),le?.length&&I.push(...le),N||I.push({id:`show_in_explorer`,label:M(P?`show_in_explorer`:`show_in_file_manager`),icon:Q.jsx(da,{size:14}),separatorBefore:!0,onSelect:()=>void Eh(st[0])}),_&&(lt&&it.push({label:M(`cut`),icon:Q.jsx(ut,{size:16}),shortcut:t_(s.cut),onSelect:()=>_(e.paths,!0)}),it.push({label:M(`copy`),icon:Q.jsx(ln,{size:16}),shortcut:t_(s.copy),onSelect:()=>_(e.paths,!1)})),lt&&Te&&i&&h&&it.push({label:M(`rename`),icon:Q.jsx(k,{size:16}),shortcut:t_(s.rename),onSelect:()=>h(i.path)}),lt&&g&&it.push({label:M(`delete`),icon:Q.jsx(t,{size:16}),danger:!0,shortcut:t_(s.delete),onSelect:()=>g(e.paths)}),N||it.push({label:M(`properties`),icon:Q.jsx(bi,{size:16}),shortcut:t_(s.properties),onSelect:()=>void _h(e.paths)})}if(P&&pe.loading)I.push({id:`more_actions`,label:M(`more_actions`),icon:Q.jsx(W,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(P&&pe.verbs.length>0){let e={items:[],children:new Map};for(let t of pe.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:Q.jsx(nv,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void ag(et,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:Q.jsx(nv,{source:t(r)}),children:n(r),onSelect:()=>void 0}))],r=pe.total>pe.covered?` (${pe.covered}/${pe.total})`:``;I.push({id:`more_actions`,label:`${M(`more_actions`)}${r}`,icon:Q.jsx(W,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return Q.jsx(f0,{items:at(),onClose:l,quick:it,x:e.x,y:e.y})}function nv({source:e}){if(!e)return null;if(e.startsWith(`data:`))return Q.jsx(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return Q.jsx(ue,{size:14});case`document`:return Q.jsx(ca,{size:14});case`cut`:return Q.jsx(ut,{size:14});case`copy`:return Q.jsx(ln,{size:14});case`paste`:return Q.jsx(Ee,{size:14});case`trash`:return Q.jsx(t,{size:14});case`pencil`:return Q.jsx(k,{size:14});case`gear`:return Q.jsx(bi,{size:14});case`star`:return Q.jsx(wi,{size:14});case`pin`:return Q.jsx(ge,{size:14});case`executable`:return Q.jsx(W,{size:14});case`share`:return Q.jsx(rn,{size:14});case`arrow`:return Q.jsx(ue,{size:14});default:return Q.jsx(tt,{size:14})}}function rv(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var iv=H.div`
    ${ro}
    z-index: ${({$zIndex:e})=>e};
    display: grid;
    place-items: center;
    padding: 24px;
`,av=H.div`
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${E}
`,ov=H.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,sv=H.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`;function cv({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=J.useRef(e);a.current=e;let o=J.useRef(t);o.current=t;let s=t!==void 0;J.useEffect(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var lv=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],uv=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],dv=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],fv=dv.filter(e=>e.value===`none`||e.value===`aes256`),pv=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],mv=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function hv({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=G(),a=J.useRef(null),[o,s]=J.useState(e),[c,l]=J.useState(t),[u,d]=J.useState(`zip`),[f,p]=J.useState(`5`),[m,h]=J.useState(`default`),[g,_]=J.useState(`none`),[v,y]=J.useState(``),[b,x]=J.useState(!1),[S,C]=J.useState(`0`),[w,T]=J.useState(!1);cv({onCancel:n,initialFocus:a}),J.useEffect(()=>{a.current?.select()},[]);let E=lv.find(e=>e.value===u)??lv[0],D=u===`zip`||u===`zipx`,O=D||u===`7z`,k=u===`7z`?fv:dv,ee=O&&g!==`none`,te=u===`7z`&&g!==`none`,A=u===`zip`||u===`7z`,j=async()=>{if(w||!c.trim()||!o||ee&&v.length===0)return;T(!0);let e=r({directory:o,name:c.trim(),format:u,level:E.level?Number(f):0,method:D?m:null,encryption:O?g:`none`,password:ee?v:void 0,encryptHeader:te&&b,splitSize:A?Number(S):0});n(),await e};return d0.createPortal(Q.jsx(iv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!w&&n()},children:Q.jsxs(gv,{"aria-modal":`true`,role:`dialog`,children:[Q.jsx(_v,{children:i(`compress_to`)}),Q.jsxs(vv,{children:[Q.jsx(yv,{children:i(`archive_name`)}),Q.jsx(bv,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&j()}}),Q.jsx(Sv,{children:E.extension})]}),Q.jsxs(vv,{children:[Q.jsx(yv,{children:i(`format`)}),Q.jsx(un,{onChange:e=>{let t=e;d(t),t!==`7z`&&x(!1),t!==`zip`&&t!==`zipx`&&t!==`7z`?(_(`none`),y(``)):t===`7z`&&g!==`none`&&g!==`aes256`&&_(`aes256`)},options:lv.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),Q.jsxs(vv,{children:[Q.jsx(yv,{children:i(`method`)}),Q.jsx(un,{disabled:!D,onChange:h,options:uv.map(e=>({...e,label:i(e.label)})),value:D?m:`default`,width:236,zIndex:3700})]}),Q.jsxs(vv,{children:[Q.jsx(yv,{children:i(`encryption`)}),Q.jsx(un,{disabled:!O,onChange:e=>{_(e),e===`none`&&(y(``),x(!1))},options:k.map(e=>({...e,label:i(e.label)})),value:O?g:`none`,width:236,zIndex:3700})]}),ee&&Q.jsxs(vv,{children:[Q.jsx(yv,{children:i(`password`)}),Q.jsx(bv,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),te&&Q.jsxs(vv,{children:[Q.jsx(yv,{}),Q.jsxs(xv,{children:[Q.jsx(`input`,{checked:b,onChange:e=>x(e.target.checked),type:`checkbox`}),Q.jsx(`span`,{children:i(`encrypt_file_names`)})]})]}),Q.jsxs(vv,{children:[Q.jsx(yv,{children:i(`split_volumes`)}),Q.jsx(un,{disabled:!A,onChange:C,options:pv.map(e=>({...e,label:i(e.label)})),value:A?S:`0`,width:236,zIndex:3700})]}),Q.jsxs(vv,{children:[Q.jsx(yv,{children:i(`compression_level`)}),Q.jsx(un,{disabled:!E.level,onChange:p,options:mv.map(e=>({...e,label:i(e.label)})),value:E.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),Q.jsxs(vv,{$stack:!0,children:[Q.jsx(yv,{children:i(`destination`)}),Q.jsxs(Cv,{children:[Q.jsx(wv,{title:o,children:o}),Q.jsx(Ev,{disabled:w,onClick:()=>void g1(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),Q.jsxs(Tv,{children:[Q.jsx(Ev,{disabled:w,onClick:n,type:`button`,children:i(`cancel`)}),Q.jsx(ey,{disabled:w||!c.trim()||ee&&v.length===0,onClick:()=>void j(),type:`button`,children:i(w?`compressing`:`compress`)})]})]})}),document.body)}var gv=H(av)`
    width: min(490px, 100%);
    padding: 18px;
`,_v=H(ov)`
    margin: 0 0 18px;
`,vv=H.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,yv=H.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,bv=H(e)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,xv=H.label`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 7px;
    color: var(--text-secondary);
    font-size: 11px;
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,Sv=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,Cv=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,wv=H.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Tv=H(sv)`
    margin-top: 20px;
`,Ev=H(ir)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,ey=H(Cn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function ty({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=G(),c=J.useRef(null);if(cv({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?na:ir;return d0.createPortal(Q.jsx(iv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:Q.jsxs(ny,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsx(ov,{children:t}),Q.jsx(ry,{children:n}),Q.jsxs(sv,{children:[Q.jsx(ir,{onClick:o,type:`button`,children:s(`cancel`)}),Q.jsx(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var ny=H(av)`
    width: min(420px, 100%);
`,ry=H.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function iy({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=G(),[c,l]=J.useState(t),[u,d]=J.useState(i??r?.[0]?.value),f=J.useRef(null);cv({onCancel:a,initialFocus:f,stopOtherKeys:!1}),J.useEffect(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return d0.createPortal(Q.jsx(iv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:Q.jsxs(ay,{"aria-modal":`true`,role:`dialog`,children:[Q.jsx(oy,{as:`h3`,children:e}),Q.jsx(sy,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&Q.jsx(cy,{children:r.map(e=>Q.jsx(ly,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),Q.jsxs(uy,{children:[Q.jsx(Cr,{onClick:a,type:`button`,children:s(`cancel`)}),Q.jsx(dy,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var ay=H(av)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,oy=H(ov)`
    margin-bottom: 14px;
    font-size: 13px;
`,sy=H(pn)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,cy=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,ly=H.button`
    width: 22px;
    height: 22px;
    padding: 0;
    border: 2px solid ${({$active:e})=>e?`var(--text-primary)`:`transparent`};
    border-radius: 50%;
    background: ${({$color:e})=>e};
    box-shadow: ${({$active:e})=>e?`0 0 0 2px var(--bg-elevated)`:`none`};
    opacity: ${({$active:e})=>e?1:.72};
    cursor: pointer;
    transition: opacity 120ms ease;

    &:hover {
        opacity: 1;
    }
`,uy=H(sv)`
    margin-top: 18px;
`,dy=H(Cn)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function fy({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=G(),o=J.useRef(null);return cv({onCancel:r,initialFocus:o}),d0.createPortal(Q.jsx(iv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:Q.jsxs(my,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsx(ov,{children:a(`the_program_is_running`)}),Q.jsx(hy,{children:t}),Q.jsx(gy,{children:e.map(e=>Q.jsx(py,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),Q.jsxs(sv,{children:[Q.jsx(ir,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&Q.jsx(na,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function py({program:e,title:t}){let n=vs(e.path,!1,!0);return Q.jsxs(_y,{title:e.path,children:[Q.jsx(vy,{children:n?Q.jsx(yy,{alt:``,src:n}):Q.jsx(by,{})}),Q.jsxs(xy,{children:[Q.jsx(Sy,{children:e.name}),Q.jsx(Cy,{children:t})]})]})}var my=H(av)`
    width: min(520px, 100%);
`,hy=H.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,gy=H.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 220px;
    margin-bottom: 14px;
    overflow-y: auto;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.55);
`,_y=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,vy=H.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,yy=H.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,by=H.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,xy=H.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Sy=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cy=H.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;async function wy(e){return R.available?await R.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function Ty(e){return R.available?await R.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var Ey=4,e2=1024,t2=new Map,n2=new Map,r2=[],i2=0;sr(()=>{li()&&s2()});function a2(e){if(!t2.has(e))return;let t=t2.get(e)??null;return t2.delete(e),t2.set(e,t),t}function o2(e,t){for(t2.delete(e),t2.set(e,t);t2.size>e2;){let e=t2.keys().next().value;if(e===void 0)break;t2.delete(e)}}function s2(){if(li())for(;i2<Ey&&r2.length>0;){let e=0;for(let t=1;t<r2.length;t++)r2[t].priority<r2[e].priority&&(e=t);c2(r2.splice(e,1)[0])}}function c2(e){e.started=!0,i2+=1,Ty(e.path).then(t=>{let n=t.error==null?typeof t.text==`string`&&t.text.length>0?{cache:!0,text:t.text}:{cache:!0,text:null}:{cache:!1,text:null};n.cache&&o2(e.key,n.text),l2(e,n.text)},()=>l2(e,null))}function l2(e,t){if(!e.settled){e.settled=!0,n2.get(e.key)===e&&n2.delete(e.key),--i2,s2();for(let n of e.waiters)n(t)}}function u2(e){if(e.settled||e.started)return;e.settled=!0,n2.delete(e.key);let t=r2.indexOf(e);t>=0&&r2.splice(t,1)}function d2(e,t,n,r){let i=a2(e);if(i!==void 0)return r(i),()=>{};let a=n2.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},n2.set(e,a),r2.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),s2(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&u2(a)},0))}}function f2(e,t=0,n=0){let r=e?function(e,t){return`${t} ${e}`}(e,t):null,[i,a]=J.useState(null);if(J.useEffect(()=>{if(!r||!e){a(null);return}let t=a2(r);if(t!==void 0)a({key:r,text:t});else return a(null),d2(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=a2(r);return o===void 0?null:o}var p2=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function m2(e,t=8192){if(e.length===0)return[];let n=Math.max(1,Math.floor(t)),r=[];for(let t=0;t<e.length;){let i=Math.min(e.length,t+n);if(i<e.length){let n=e.lastIndexOf(`
`,i-1);n>=t&&(i=n+1)}let a=e.slice(t,i),o=0;for(let e=0;e<a.length;e++)a.charCodeAt(e)===10&&(o+=1);a.endsWith(`
`)||(o+=1),r.push({text:a,lines:Math.max(1,o)}),t=i}return r}function h2(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}function g2(e){return Number.isFinite(e)&&e>0?e:0}function _2(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function v2(e,t){e.volume=t,e.muted=t<=0}function y2(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=g2(t);return r>0?Math.min(n,r):n}var b2=.05;function x2(e,t,n,r){let i=g2(r);return e||t&&i>0&&n>=i-b2?`replay`:t?`play`:`pause`}function S2(e,t,n,r){return x2(e,t,n,r)}var C2=`yafm.preview.volume`,w2=`yafm.preview.volume.audible`,T2=null,E2=null,e4=new Set;function t4(){return T2??=_2(d1(C2,1))}function n4(){if(E2===null){let e=t4(),t=e>0?e:_2(d1(w2,1));E2=t>0?t:1}return E2}function r4(e){let t=_2(e),n=t!==t4();if(t>0&&t!==n4()&&(E2=t,f1(w2,t)),n){T2=t,f1(C2,t);for(let e of e4)e()}}function i4(e){return e4.add(e),()=>{e4.delete(e)}}function a4(){return J.useSyncExternalStore(i4,t4,t4)}function o4(e,t,n){let r=a4(),[i,a]=J.useState(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;J.useEffect(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{r4(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:n4())}}var s4={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function c4(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var l4=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??s4,this.durationMs=n.durationMs??160,this.level=c4(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=c4(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=c4(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},u4=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new l4(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=_2(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=_2(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),v2(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken,r;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),v2(e,0));try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),v2(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||v2(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),v2(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function d4(e,t,n,r=!0){let i=J.useRef(null);i.current??=new u4;let a=i.current;return J.useLayoutEffect(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),J.useEffect(()=>()=>a.dispose(),[a]),a}function f4({size:e=16,...t}){return Q.jsxs(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[Q.jsx(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),Q.jsx(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),Q.jsx(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function p4({size:e=16,...t}){return Q.jsxs(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[Q.jsx(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),Q.jsx(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function m4(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var h4=H.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,g4=H(h4)`
    video,
    canvas {
        width: 100%;
        height: 100%;
        cursor: pointer;
    }

    canvas {
        display: block;
        object-fit: contain;
    }
`,_4=H.button`
    position: absolute;
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 50%;
    /* A media control stays dark in both palettes: the picture behind it is either way. */
    background: rgba(8, 10, 18, 0.62);
    color: #fff;
    cursor: pointer;
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    opacity: ${({$visible:e})=>+!!e};
    transform: ${({$visible:e})=>e?`scale(1)`:`scale(0.82)`};
    pointer-events: ${({$visible:e})=>e?`auto`:`none`};
    transition: opacity 180ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
    background 140ms ease, border-color 140ms ease;

    svg {
        margin-left: ${({$play:e=!0})=>e?`3px`:`0`};
        fill: currentColor;
        stroke: currentColor;
    }

    &:hover {
        border-color: var(--border-color-focus);
        background: rgba(var(--bg-rgb), 0.86);
        transform: scale(1.06);
    }
`,v4=H.div`
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 24px 10px 8px;
    background: linear-gradient(to top, rgba(var(--bg-rgb), 0.92), rgba(var(--bg-rgb), 0));
    opacity: ${({$visible:e})=>+!!e};
    transform: translateY(${({$visible:e})=>e?`0`:`8px`});
    pointer-events: ${({$visible:e})=>e?`auto`:`none`};
    transition: opacity 160ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,y4=H.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,b4=H.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,x4=H.button`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: #e2e8f0;
    cursor: pointer;
    transition: background 140ms ease, color 140ms ease;

    &:hover {
        background: rgba(255, 255, 255, 0.14);
        color: #fff;
    }
`,S4=H.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function C4({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return Q.jsxs(S4,{"data-media-volume":``,onClick:u1,onKeyUp:u1,onPointerUp:u1,children:[Q.jsx(x4,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?Q.jsx(p4,{size:15}):Q.jsx(f4,{size:15})}),Q.jsx(ur,{$fill:ua(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var w4=H.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    img {
        display: block;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        -webkit-user-drag: none;
    }

    svg {
        color: var(--text-muted);
    }
`,T4=H.span`
    position: absolute;
    bottom: 10px;
    left: 50%;
    max-width: calc(100% - 20px);
    padding: 3px 9px;
    border: 1px solid var(--border-color);
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.86);
    color: var(--text-secondary);
    font-family: var(--font-sans);
    font-size: 10px;
    line-height: 1.4;
    text-align: center;
    transform: translateX(-50%);
`;function E4({src:e,autoplay:t}){let n=G(),r=J.useRef(null),i=J.useRef(!1),[a,o]=J.useState(!1),[s,c]=J.useState(!1),[l,u]=J.useState(0),[d,f]=J.useState(0),[p,m]=J.useState(!1),{volume:h,changeVolume:g,toggleMute:_}=function(){let e=a4();return{volume:e,changeVolume:e=>r4(e),toggleMute:()=>r4(e>0?0:n4())}}(),v=d4(r,h,e,!p);J.useEffect(()=>{i.current=!1,o(!1),c(!1),u(0),f(0),m(!1)},[e]);let y=()=>{let e=r.current;if(!e)return;let t=v.isPausing()?`play`:x2(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(o(!1),v.pause(e)):(t===`replay`&&(e.currentTime=0,f(0)),o(!0),v.play(e,()=>{r.current===e&&o(!1)}))};return p?Q.jsxs(w4,{children:[Q.jsx(t3,{"aria-hidden":!0,children:Q.jsx(I,{size:76})}),Q.jsx(T4,{children:n(`cannot_play_this_format_here`)})]}):Q.jsxs(e3,{onClick:y,onPointerEnter:()=>c(!0),onPointerLeave:()=>c(!1),children:[Q.jsx(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;o(!0),v.play(n,()=>{r.current===n&&o(!1)})},onDurationChange:e=>u(g2(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;v.handleEnded(t),o(!1),f(g2(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(o(!1),m(!0))},onLoadedMetadata:e=>{u(g2(e.currentTarget.duration)),f(e.currentTarget.currentTime)},onPause:e=>{v.handlePause(e.currentTarget),o(!1)},onPlay:e=>{v.handlePlay(e.currentTarget),o(!0)},onSeeked:e=>{f(e.currentTarget.currentTime),o(!e.currentTarget.paused&&!v.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||f(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),Q.jsx(t3,{"aria-hidden":!0,children:Q.jsx(I,{size:76})}),!a&&Q.jsx(_4,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),y()},title:n(`play`),type:`button`,children:Q.jsx(ft,{size:28})}),Q.jsxs(v4,{$visible:s,onClick:e=>e.stopPropagation(),children:[Q.jsxs(y4,{children:[Q.jsx(`span`,{children:m4(d)}),Q.jsx(`span`,{children:m4(l)})]}),Q.jsxs(b4,{children:[Q.jsx(ur,{$fill:ua(d,0,l),"aria-label":n(`seek`),max:l,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=y2(Number(e.target.value),g2(t.duration));t.currentTime=n,f(n)},step:.1,type:`range`,value:Math.min(d,l)}),Q.jsx(C4,{muteLabel:n(`mute`),onToggleMute:_,onVolumeChange:g,unmuteLabel:n(`unmute`),volume:h,volumeLabel:n(`volume`)})]})]})]})}var e3=H(h4)`
    cursor: pointer;
`,t3=H.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,n3=960,r3=540;function i3({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=G(),[a,o]=J.useState(`connecting`),[s,c]=J.useState(!1),[l,u]=J.useState(!1),[d,f]=J.useState(0),[p,m]=J.useState(0),[h,g]=J.useState(null),[_,v]=J.useState(null),{volume:y,changeVolume:b,toggleMute:x}=o4(n,r,e),S=J.useRef(null),C=J.useRef(null),w=J.useRef(null),T=J.useRef(null),E=J.useRef(_),D=J.useRef(0),O=J.useRef(r),k=J.useRef(a),ee=J.useRef(!1),te=J.useRef(!1),A=J.useRef(!1),j=J.useRef(!1),ne=J.useRef(!0),re=J.useRef(0);E.current=_,O.current=r,k.current=a;let ie=e=>{let t=E.current?.key;c(!0);let n=()=>{E.current?.key===t&&C.current===e&&(A.current=!1,c(!1))};try{e.play().catch(n)}catch{n()}},ae=()=>{ee.current||(ee.current=!0,A.current=!1,j.current=!1,c(!1),o(`error`))},oe=(t,n)=>{let r=T.current;if(!r)return;let i=D.current,a=y2(t,i);if(i>0&&a>=i){te.current=!0,A.current=!1,j.current=!1,C.current?.pause(),c(!1),m(i);return}let o=function(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}(a*1e3,i*1e3);w.current=null,g(null),te.current=!1,j.current=!1,A.current=n,c(n),m(a),v({key:++re.current,url:ud(r,e,o,n3,r3),offsetSeconds:o/1e3})};J.useEffect(()=>{let t=!0;return o(`connecting`),c(!1),u(!1),f(0),m(0),g(null),v(null),ee.current=!1,w.current=null,te.current=!1,A.current=!1,j.current=!1,ne.current=!0,T.current=null,D.current=0,E.current=null,(async()=>{let n=await sd();if(!t)return;if(!n){ae();return}let r=await ld(n,e);if(!t)return;if(!r){ae();return}T.current=n;let i=g2(r.durationMs/1e3);D.current=i,f(i),v({key:++re.current,url:ud(n,e,0,n3,r3),offsetSeconds:0})})(),()=>{t=!1}},[e]),J.useEffect(()=>sr(e=>{let t=C.current;t&&(e?j.current&&(j.current=!1,!te.current&&k.current===`ready`&&t.paused&&ie(t)):t.paused||(j.current=!0,t.pause()))}),[]),J.useEffect(()=>{let e=C.current;e&&v2(e,y)},[y,_?.key]);let se=()=>{if(a!==`ready`)return;let e=C.current;if(!e)return;let t=E.current?.offsetSeconds??0,n=S2(te.current,e.paused,t+e.currentTime,D.current);n===`replay`?oe(0,!0):n===`pause`?(A.current=!1,j.current=!1,e.pause(),c(!1)):ie(e)},ce=(e,t)=>{if(e!==C.current||E.current?.key!==t.key)return;if(D.current<=0){let t=g2(e.duration);t>0&&(D.current=t,f(t))}o(`ready`),m(t.offsetSeconds);let n=ne.current;ne.current=!1;let r=(n?O.current:A.current)&&li();A.current=!1,r&&ie(e)},le=e=>{e===C.current&&(te.current=!0,A.current=!1,j.current=!1,c(!1),m(D.current))},M=e=>{let t=y2(e,D.current);w.current=t,g(t)},ue=()=>{let e=w.current;e!==null&&(w.current=null,g(null),oe(e,(s||A.current)&&!te.current))},de=e=>{e===C.current&&e.error?.code!==1&&ae()};return a===`error`?Q.jsxs(w4,{children:[t?Q.jsx(`img`,{alt:``,src:t}):Q.jsx(ci,{size:64}),Q.jsx(T4,{children:i(`cannot_play_this_format_here`)})]}):Q.jsxs(g4,{onClick:se,onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),ref:S,children:[a!==`ready`&&(t?Q.jsx(w4,{children:Q.jsx(`img`,{alt:``,src:t})}):Q.jsx(ci,{size:64})),_&&Q.jsx(`video`,{controls:!1,onDurationChange:e=>{if(D.current>0)return;let t=g2(e.currentTarget.duration);t>0&&(D.current=t,f(t))},onEnded:e=>le(e.currentTarget),onError:e=>de(e.currentTarget),onLoadedMetadata:e=>ce(e.currentTarget,_),onPause:e=>{e.currentTarget===C.current&&!te.current&&c(!1)},onPlay:e=>{e.currentTarget===C.current&&c(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==C.current||te.current)return;let n=D.current,r=_.offsetSeconds+t.currentTime;m(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:t??void 0,preload:`auto`,ref:C,src:_.url},_.key),a===`connecting`&&Q.jsx(T4,{children:i(`loading`)}),a===`ready`&&Q.jsxs(Q.Fragment,{children:[Q.jsx(_4,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),se()},title:i(`play`),type:`button`,children:Q.jsx(ft,{size:28})}),Q.jsxs(v4,{$visible:l,onClick:e=>e.stopPropagation(),children:[Q.jsxs(y4,{children:[Q.jsx(`span`,{children:m4(p)}),Q.jsx(`span`,{children:m4(d)})]}),Q.jsxs(b4,{children:[Q.jsx(ur,{$fill:ua(h??p,0,d||0),"aria-label":i(`seek`),max:d||0,min:0,onBlur:ue,onChange:e=>M(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&ue()},onPointerCancel:ue,onPointerUp:ue,step:.1,type:`range`,value:Math.min(h??p,d||0)}),Q.jsx(C4,{muteLabel:i(`mute`),onToggleMute:x,onVolumeChange:b,unmuteLabel:i(`unmute`),volume:y,volumeLabel:i(`volume`)})]})]})]})]})}function a3(e){return e.replace(/\/+$/,``)}function o3(e,t,n){return`${a3(e)}/model?path=${encodeURIComponent(t)}`+(n?`&format=${n}`:``)}function s3(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e&&e!==`.`&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function c3(e,t,n){return`${a3(e)}/model?path=${encodeURIComponent(t)}&resource=${encodeURIComponent(s3(n))}`}function l3(e,t,n){if(!n||/^(?:data|blob):/i.test(n))return n;let r=a3(e),i=r?`${r}/`:``,a=n=>{if(n===`model`||n.startsWith(`model?`)||n.startsWith(`model/`))return null;let r=n.split(/[?#]/,1)[0];if(!r)return null;let i=s3(r);return i?c3(e,t,i):null};if(/^[a-z][a-z0-9+.-]*:/i.test(n)||n.startsWith(`//`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return n}if(n.startsWith(`/`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return!r&&!n.startsWith(`/model?`)&&!n.startsWith(`/data/`)?a(n.slice(1))??n:n}return c3(e,t,n)}function u3(e){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0}function d3(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return{format:typeof t.format==`string`?t.format:``,meshes:u3(t.meshes),vertices:u3(t.vertices),triangles:u3(t.triangles),materials:u3(t.materials),animations:u3(t.animations),width:u3(t.width),height:u3(t.height),depth:u3(t.depth)}}async function f3(e,t){try{let n=await fetch(`${a3(e)}/modelinfo?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?d3(await n.json()):null}catch{return null}}async function p3(e){try{return await f3(await Cs(),e)}catch{return null}}var m3=`modulepreload`,h3=function(e){return`/`+e},g3={},_3={},v3=function(e){return e.pathname.endsWith(`.css`)},y3=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},b3=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=h3(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=v3(i);return y3(g3,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?_3[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:m3,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete _3[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(_3[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function x3(e){let t=new Set;e.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let r=n.material;Array.isArray(r)?r.forEach(e=>t.add(e)):r&&t.add(r)});for(let e of t){for(let t of Object.values(e)){let e=t;e&&typeof e==`object`&&e.isTexture&&e.dispose()}e.dispose()}}function S3(e,t=!1){return new e.MeshStandardMaterial({color:t?0xffffff:0xaab8c8,metalness:.22,roughness:.58,vertexColors:t,side:e.DoubleSide})}function C3(e,t){if(!t)return e;let n=e,r=n.parse;return n.parse=function(...e){return t(),r.apply(this,e)},e}async function w3(e,t,n,r,i,a,o={}){let{onProgress:s,onParseStart:c}=o;switch(t){case`.glb`:case`.gltf`:case`.vrm`:case`.blend`:{let{GLTFLoader:e}=await b3(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-BJSXENdk.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]));return(await C3(new e(n),c).loadAsync(a,s)).scene}case`.obj`:{let{OBJLoader:e}=await b3(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-CqbBIraH.js`);return{OBJLoader:e}},__vite__mapDeps([3,1])),t=C3(new e(n),c),o=`${no(i).replace(/\.[^.]+$/,``)}.mtl`;try{let{MTLLoader:e}=await b3(async()=>{let{MTLLoader:e}=await import(`./MTLLoader-Bmet7mEK.js`);return{MTLLoader:e}},__vite__mapDeps([4,1])),a=await new e(n).loadAsync(c3(r,i,o));a.preload(),t.setMaterials(a)}catch{}return await t.loadAsync(a,s)}case`.stl`:{let{STLLoader:t}=await b3(async()=>{let{STLLoader:e}=await import(`./STLLoader-ldIB5J5u.js`);return{STLLoader:e}},__vite__mapDeps([5,1])),r=await C3(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,S3(e))}case`.ply`:{let{PLYLoader:t}=await b3(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-D25IDDxA.js`);return{PLYLoader:e}},__vite__mapDeps([6,1])),r=await C3(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,S3(e,!!r.attributes.color))}case`.fbx`:{let{FBXLoader:e}=await b3(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-DUXpTw-S.js`);return{FBXLoader:e}},__vite__mapDeps([7,1,8]));return await C3(new e(n),c).loadAsync(a,s)}case`.dae`:{let{ColladaLoader:e}=await b3(async()=>{let{ColladaLoader:e}=await import(`./ColladaLoader-D4m_o5ib.js`);return{ColladaLoader:e}},__vite__mapDeps([9,1])),t=await C3(new e(n),c).loadAsync(a,s);if(!t?.scene)throw Error(`The COLLADA file has no scene`);return t.scene}case`.3ds`:{let{TDSLoader:e}=await b3(async()=>{let{TDSLoader:e}=await import(`./TDSLoader-mFT7UyjA.js`);return{TDSLoader:e}},__vite__mapDeps([10,1]));return await C3(new e(n),c).loadAsync(a,s)}case`.3mf`:{let{ThreeMFLoader:e}=await b3(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-CE2Vjc3O.js`);return{ThreeMFLoader:e}},__vite__mapDeps([11,1,8,2]));return await C3(new e(n),c).loadAsync(a,s)}case`.amf`:{let{AMFLoader:e}=await b3(async()=>{let{AMFLoader:e}=await import(`./AMFLoader-CfYyaB_6.js`);return{AMFLoader:e}},__vite__mapDeps([12,1,8]));return await C3(new e(n),c).loadAsync(a,s)}case`.usdz`:{let{USDLoader:e}=await b3(async()=>{let{USDLoader:e}=await import(`./USDLoader-CUC1XwLN.js`);return{USDLoader:e}},__vite__mapDeps([13,1,8]));return await C3(new e(n),c).loadAsync(a,s)}default:throw Error(`No 3D loader for ${t||`this format`}`)}}var T3={position:`absolute`,inset:0};function E3({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s}){let c=J.useRef(null);return J.useEffect(()=>{let r=!1,l=!1,u=()=>{};a({stage:`download`,loaded:0,total:0});let d=()=>{r||(t.current=null,s())};return(async()=>{try{let s=await Cs(),f=o3(s,n,i?`glb`:void 0);if(r)return;let p=e.current,m=c.current;if(!p||!m)return;let h=await b3(()=>import(`./three.module-R68DIqgh.js`),__vite__mapDeps([14,1])),{OrbitControls:_}=await b3(async()=>{let{OrbitControls:e}=await import(`./OrbitControls-wkBax07l.js`);return{OrbitControls:e}},__vite__mapDeps([15,1]));if(r)return;let v;try{v=new h.WebGLRenderer({canvas:m,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{d();return}v.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),v.outputColorSpace=h.SRGBColorSpace,v.toneMapping=h.ACESFilmicToneMapping,v.toneMappingExposure=1.05,v.setClearColor(0,0),v.setSize(Math.max(1,p.clientWidth),Math.max(1,p.clientHeight),!1);let y=new h.Scene,b=new h.PerspectiveCamera(38,1,.01,1e3),x=new h.HemisphereLight(0xffffff,3489874,1.6),S=new h.DirectionalLight(0xffffff,2.4);S.position.set(4,6,5);let C=new h.DirectionalLight(0xa9c6ff,.9);C.position.set(-5,-2,-4),y.add(x,S,C);let w=new _(b,m);w.enableDamping=!0,w.dampingFactor=.08,w.enablePan=!1,w.rotateSpeed=.85,w.zoomSpeed=.9,w.touches.ONE=h.TOUCH.ROTATE,w.touches.TWO=h.TOUCH.DOLLY_ROTATE;let T=null,E=null,D=0,O=!1,k=!1,ee=new h.Vector3(0,0,5),te=()=>{if(D=0,r||l)return;let e=w.update();v.render(y,b),(O||e)&&A()},A=()=>{r||l||D!==0||(D=requestAnimationFrame(te))},j=()=>{O=!0,A()},ne=()=>{O=!1,A()},re=()=>{b.position.copy(ee),w.target.set(0,0,0),w.update(),A()},ie=e=>{let t=new h.Box3().setFromObject(e);if(t.isEmpty())throw Error(`The model has no visible geometry`);let n=t.getSize(new h.Vector3),r=t.getCenter(new h.Vector3);e.position.sub(r);let i=Math.max(n.length()/2,Math.max(n.x,n.y,n.z)*.5,1e-4),a=Math.max(1,p.clientWidth)/Math.max(1,p.clientHeight),o=h.MathUtils.degToRad(b.fov/2),s=i/Math.sin(o)*(a<1?1/a:1)*1.18;b.aspect=a,b.near=Math.max(s/2e3,i*5e-4,1e-4),b.far=s+i*12,b.updateProjectionMatrix(),ee.set(1,.68,1).normalize().multiplyScalar(s),b.position.copy(ee),b.lookAt(0,0,0),w.target.set(0,0,0),w.minDistance=i*.05,w.maxDistance=s*12,w.update(),k=!0,A()},ae=()=>{let e=Math.max(1,p.clientWidth),t=Math.max(1,p.clientHeight);v.setSize(e,t,!1),k&&(b.aspect=e/t,b.updateProjectionMatrix(),A())},oe=e=>{e.preventDefault(),d(),u()};u=()=>{l||(l=!0,D!==0&&cancelAnimationFrame(D),D=0,E?.disconnect(),E=null,m.removeEventListener(`webglcontextlost`,oe),w.removeEventListener(`change`,A),w.removeEventListener(`start`,j),w.removeEventListener(`end`,ne),w.dispose(),T&&=(y.remove(T),x3(T),null),v.dispose())},E=new ResizeObserver(ae),E.observe(p),m.addEventListener(`webglcontextlost`,oe),w.addEventListener(`change`,A),w.addEventListener(`start`,j),w.addEventListener(`end`,ne),t.current=re;let se=new h.LoadingManager;se.setURLModifier(e=>l3(s,n,e));let ce=await w3(h,g(n),se,s,n,f,{onProgress:e=>a({stage:`download`,loaded:Number(e.loaded)||0,total:Number(e.total)||0}),onParseStart:()=>a({stage:`parse`,loaded:0,total:0})});if(r){x3(ce);return}let le=S3(h),M=!1;if(ce.traverse(e=>{if(!e.isMesh)return;let t=e;t.material&&(!Array.isArray(t.material)||t.material.length>0)||(t.material=le,M=!0)}),M||le.dispose(),y.add(ce),T=ce,ie(ce),r)return;o(),A()}catch{u(),d()}})(),()=>{r=!0,t.current=null,u()}},[n,r,i,e,t,a,o,s]),Q.jsx(`div`,{style:T3,children:Q.jsx(`canvas`,{"aria-label":`3D model preview`,ref:c})})}var e6={position:`absolute`,inset:0};function t6({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s,onUnsupported:c}){let l=J.useRef(null);return J.useEffect(()=>{let r=!1,u=!1,d=null,f=null,p=null,m=null,h=null,g=null,_=null,v=null,y=!1,b=!1,x=0,S=!1,C=[0,0,5],w=[0,0,0],T=null;function E(){u||(u=!0,r=!0,x!==0&&cancelAnimationFrame(x),x=0,p?.disconnect(),p=null,g&&=(g(),null),m=null,h=null,d&&=(d.onmessage=null,d.onerror=null,d.onmessageerror=null,d.terminate(),null),f?.remove(),f=null,t.current===T&&(t.current=null),T=null)}function D(){if(r||y||!v||!_||!f)return;y=!0;let n=v,{THREE:i,OrbitControls:a}=_,o=e.current,s=Math.max(1,o?.clientWidth??1),c=Math.max(1,o?.clientHeight??1),l=new i.PerspectiveCamera(n.fov,s/c,n.near,n.far);l.position.fromArray(n.position),l.lookAt(new i.Vector3().fromArray(n.target)),h=l;let u=new a(l,f);u.enableDamping=!0,u.dampingFactor=.08,u.enablePan=!1,u.rotateSpeed=.85,u.zoomSpeed=.9,u.touches.ONE=i.TOUCH.ROTATE,u.touches.TWO=i.TOUCH.DOLLY_ROTATE,u.minDistance=n.minDistance,u.maxDistance=n.maxDistance,u.target.fromArray(n.target),u.update(),m=u,C=n.position,w=n.target;function p(){h&&!r&&d?.postMessage({type:`camera`,position:[h.position.x,h.position.y,h.position.z],quaternion:[h.quaternion.x,h.quaternion.y,h.quaternion.z,h.quaternion.w]})}function b(){r||x!==0||(x=requestAnimationFrame(E))}function E(){if(x=0,r||!m)return;let e=m.update();p(),(S||e)&&b()}let D=()=>{S=!0,b()},O=()=>{S=!1,b()};u.addEventListener(`change`,b),u.addEventListener(`start`,D),u.addEventListener(`end`,O),g=()=>{u.removeEventListener(`change`,b),u.removeEventListener(`start`,D),u.removeEventListener(`end`,O),u.dispose()},T=()=>{h&&m&&(h.position.fromArray(C),m.target.fromArray(w),m.update(),b())},t.current=T,p()}function O(e){if(r)return;b=!0;let t=e.data;switch(t.type){case`progress`:a(t.progress);break;case`fit`:v=t.fit,D();break;case`ready`:o();break;case`failed`:s(),E();break;case`unsupported`:c(),E()}}function k(){r||(b?s():c(),E())}return(async()=>{try{let t=await Cs();if(r)return;let a=e.current,o=l.current;if(!a||!o)return;let s=document.createElement(`canvas`);if(s.setAttribute(`aria-label`,`3D model preview`),o.appendChild(s),f=s,typeof s.transferControlToOffscreen!=`function`){c(),E();return}let u=s.transferControlToOffscreen();d=new Worker(new URL(`/assets/Viewer.worker-BIjzhhYd.js`,``+import.meta.url),{type:`module`}),d.onmessage=O,d.onerror=k,d.onmessageerror=k,d.postMessage({type:`init`,canvas:u,base:t,path:n,isBlend:i,width:Math.max(1,a.clientWidth),height:Math.max(1,a.clientHeight),dpr:Math.min(window.devicePixelRatio||1,2)},[u]),p=new ResizeObserver(()=>{if(r)return;let e=Math.max(1,a.clientWidth),t=Math.max(1,a.clientHeight);d?.postMessage({type:`resize`,width:e,height:t,dpr:Math.min(window.devicePixelRatio||1,2)}),h&&(h.aspect=e/t,h.updateProjectionMatrix())}),p.observe(a);let[m,g]=await Promise.all([b3(()=>import(`./three.module-R68DIqgh.js`),__vite__mapDeps([14,1])),b3(()=>import(`./OrbitControls-wkBax07l.js`),__vite__mapDeps([15,1]))]);if(r)return;_={THREE:m,OrbitControls:g.OrbitControls},D()}catch{k()}})(),E},[n,r,i,e,t,a,o,s,c]),Q.jsx(`div`,{ref:l,style:e6})}function n6(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e))}function r6(e){return(e>=100?e.toFixed(0):e>=1?e.toFixed(3):e.toPrecision(2)).replace(/\.?0+(?=$|e)/,``)}function i6(e){let t=[];return e.format&&t.push(e.format.toUpperCase()),e.triangles>0?t.push(`${n6(e.triangles)} tris`):e.vertices>0&&t.push(`${n6(e.vertices)} verts`),e.meshes===1?t.push(`1 mesh`):e.meshes>1&&t.push(`${e.meshes} meshes`),e.materials>0&&t.push(`${e.materials} mat${e.materials===1?``:`s`}`),(e.width>0||e.height>0||e.depth>0)&&t.push(`${r6(e.width)} × ${r6(e.height)} × ${r6(e.depth)}`),t}function a6({path:e,poster:t,version:n=0,className:r}){var i;let a=G(),o=g(e)===`.blend`,s=J.useRef(null),c=J.useRef(null),[l,u]=J.useState(()=>typeof Worker<`u`&&typeof OffscreenCanvas<`u`&&typeof HTMLCanvasElement<`u`&&`transferControlToOffscreen`in HTMLCanvasElement.prototype?`worker`:`local`),[d,f]=J.useState(!1),[p,m]=J.useState(!1),[h,_]=J.useState({stage:`download`,loaded:0,total:0}),[v,b]=J.useState(null);J.useEffect(()=>{let t=!0;return b(null),p3(e).then(e=>{t&&b(e)}),()=>{t=!1}},[e,n]),J.useEffect(()=>{f(!1),m(!1),_({stage:`download`,loaded:0,total:0}),c.current=null},[e,n,o,l]);let x=J.useCallback(e=>_(e),[]),S=J.useCallback(()=>f(!0),[]),C=J.useCallback(()=>{f(!1),m(!0)},[]),w=J.useCallback(()=>u(`local`),[]),T=(d||o)&&v?i6(v):[],E=(i=h).stage!==`download`||i.total<=0?null:Math.round(Math.min(Math.max(i.loaded/i.total,0),1)*100);return Q.jsxs(s6,{className:r,onDoubleClick:()=>c.current?.(),ref:s,children:[l===`worker`?Q.jsx(t6,{hostRef:s,resetRef:c,path:e,version:n,isBlend:o,onProgress:x,onReady:S,onFailed:C,onUnsupported:w}):Q.jsx(E3,{hostRef:s,resetRef:c,path:e,version:n,isBlend:o,onProgress:x,onReady:S,onFailed:C}),!d&&(t?Q.jsx(c6,{alt:``,decoding:`async`,draggable:!1,src:t}):Q.jsx(l6,{$failed:p,children:Q.jsx(y,{size:56})})),!d&&!p&&Q.jsxs(u6,{"aria-label":a(`loading`),"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":E??void 0,role:`progressbar`,children:[Q.jsxs(d6,{children:[Q.jsx(`span`,{children:a(`loading`)}),E!==null&&Q.jsxs(f6,{children:[E,`%`]})]}),Q.jsx(p6,{children:E===null?Q.jsx(h6,{}):Q.jsx(m6,{$percent:E})})]}),T.length>0&&Q.jsx(g6,{$raised:!d,children:T.map(e=>Q.jsx(`span`,{children:e},e))})]})}var o6=rt`
    from {
        transform: translateX(-110%);
    }
    to {
        transform: translateX(310%);
    }
`,s6=H.div`
    position: absolute;
    inset: 0;
    overflow: hidden;
    cursor: grab;
    touch-action: none;
    background:
        radial-gradient(circle at 50% 42%, rgba(var(--accent-rgb), 0.14), transparent 62%),
        linear-gradient(180deg, rgba(var(--bg-rgb), 0.12), rgba(var(--bg-rgb), 0.4));

    &:active {
        cursor: grabbing;
    }

    canvas {
        display: block;
        width: 100%;
        height: 100%;
        outline: none;
        touch-action: none;
    }
`,c6=H.img`
    position: absolute;
    inset: 0;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    padding: 6px;
    object-fit: contain;
    pointer-events: none;
    user-select: none;
    -webkit-user-drag: none;
`,l6=H.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed:e})=>e?.55:.45};
    pointer-events: none;
`,u6=H.div`
    position: absolute;
    left: 10px;
    right: 10px;
    bottom: 10px;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 7px 10px 8px;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--bg-rgb), 0.78);
    color: var(--text-secondary);
    font-family: var(--font-details), var(--font-cjk);
    font-size: 10px;
    line-height: 1.3;
    pointer-events: none;
    user-select: none;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
`,d6=H.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
`,f6=H.span`
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-variant-numeric: tabular-nums;
`,p6=H.span`
    display: block;
    height: 4px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
`,m6=H.span`
    display: block;
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    transition: width 120ms linear;
`,h6=H.span`
    display: block;
    width: 34%;
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    animation: ${o6} 1.1s ease-in-out infinite;
`,g6=H.div`
    position: absolute;
    left: 8px;
    bottom: ${({$raised:e})=>e?`58px`:`8px`};
    display: flex;
    flex-wrap: wrap;
    gap: 2px 8px;
    max-width: calc(100% - 16px);
    padding: 3px 7px;
    border: 1px solid var(--border-color);
    border-radius: 6px;
    background: rgba(var(--bg-rgb), 0.72);
    color: var(--text-secondary);
    font-family: var(--font-details), var(--font-cjk);
    font-size: 10px;
    line-height: 1.45;
    font-variant-numeric: tabular-nums;
    pointer-events: none;
    user-select: none;
    backdrop-filter: blur(8px);
`,_6=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),v6=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),y6=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function b6({text:e}){let t=J.useMemo(()=>m2(e),[e]);return Q.jsx(rb,{children:t.map((e,t)=>Q.jsx(ib,{$lines:e.lines,children:e.text},t))})}function x6({info:e,width:t,onWidth:n,onWidthCommit:r,open:i=!0,platform:a,videoAudio:o,videoAutoplay:c,selectionNote:l,emptyNote:u}){let d=G(),f=J.useSyncExternalStore(ou,au,au)?.previewAudioAutoplay??!1,[p,m]=J.useState(null),[h,g]=J.useState(!1),_=a===`windows`||a===`linux`,[v,y]=J.useState(!1),[b,x]=J.useState(!1),[S,C]=J.useState(0),[w,T]=J.useState(0),[E,D]=J.useState(null),[O,k]=J.useState(!1),ee=J.useRef(null),te=J.useRef(null),A=J.useRef(null),j=J.useRef(null),ne=J.useRef(n);ne.current=n;let re=J.useRef(r);re.current=r;let[ie,ae]=J.useState(()=>{let e=d1(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});J.useEffect(()=>()=>{A.current?.frame&&cancelAnimationFrame(A.current.frame),j.current?.frame&&cancelAnimationFrame(j.current.frame),A.current=null,j.current=null},[]);let oe=i?e?.path??null:null,se=oe&&!F(oe)?oe:null,ce=ys(se),le=se?s(se)?ce:se:null,M=e?function(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}(e.name):``,ue=!!e&&!e.isDirectory&&_6.has(M),de=!!e&&!e.isDirectory&&v6.has(M),N=!!e&&!e.isDirectory&&y6.has(M),fe=!!e&&!e.isDirectory&&mp(e.name)===`model`,P=!!e&&!e.isDirectory&&M===`pdf`,pe=!!e&&!e.isDirectory&&!ue&&!de&&!N&&!fe&&!P,me=E?.path===le?E.preview:null,he=me?.text!=null,ge=cc(ue?le:null,512,e?.modified??0),_e=cc(N?le:null,1024,e?.modified??0),ve=cc(fe?le:null,1024,e?.modified??0),ye=lc(ue||de?le:null,e?.modified??0,M),be=uc(P?le:null,e?.modified??0),xe=vs(!ue&&!de&&!N&&!fe&&!P&&!he?le:null,e?.isDirectory??!1,!0),Se=Math.max(40,Math.min(ie-56,160)),{volume:Ce,changeVolume:we,toggleMute:Te}=o4(o,c,ye),Ee=d4(ee,Ce,ye,!!(ue&&ye&&!h&&p!==ye));if(J.useEffect(()=>{m(null),g(!1),y(!1),x(!1),C(0),T(0)},[ye]),J.useEffect(()=>{m(null),g(!1),k(!1)},[oe,o,a]),J.useEffect(()=>{if(!le||!pe){D(null);return}let e=!0;return D(null),wy(le).then(t=>{e&&D({path:le,preview:t})},()=>{e&&D({path:le,preview:{text:null,truncated:!1,error:d(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[le,pe]),!e&&!u)return null;let et=()=>{n(320),r?.(320)},tt=e=>{let n=te.current?.getBoundingClientRect().width??t;A.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},nt=e=>{let t=A.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,ne.current(t.latest))})))},rt=e=>{let t=A.current;A.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,ne.current(t.latest)),t.moved&&re.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},I=e=>{j.current={y:e.clientY,height:ie,latest:ie,applied:ie,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},it=e=>{let t=j.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,ae(t.latest))})))},at=e=>{let t=j.current;j.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,ae(t.latest)),t.moved&&f1(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return Q.jsxs(S6,{$open:i,children:[i&&Q.jsx(C6,{onPointerDown:tt,onPointerMove:nt,onPointerUp:rt,onDoubleClick:et,title:d(`drag_to_resize_double_click_to_reset`)}),Q.jsx(w6,{$open:i,ref:te,style:{width:i?t:0},children:Q.jsxs(T6,{children:[Q.jsx(da,{size:56}),Q.jsx(`span`,{children:u})]})})]});let L=()=>{let e=ee.current;if(!e)return;let t=Ee.isPausing()?`play`:S2(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(y(!1),Ee.pause(e)):(t===`replay`&&(e.currentTime=0,T(0)),y(!0),Ee.play(e,()=>{ee.current===e&&y(!1)}))};return Q.jsxs(S6,{$open:i,children:[i&&Q.jsx(C6,{onPointerDown:tt,onPointerMove:nt,onPointerUp:rt,onDoubleClick:et,title:d(`drag_to_resize_double_click_to_reset`)}),Q.jsxs(w6,{$open:i,ref:te,style:{width:i?t:0},children:[Q.jsx(E6,{style:{height:ie},children:ue?ye?h?ge?Q.jsx(`img`,{alt:``,src:ge}):Q.jsx(ci,{size:64}):p===ye?Q.jsx(i3,{path:le,poster:ge,videoAudio:o,videoAutoplay:c},ye):Q.jsxs(g4,{onPointerEnter:()=>x(!0),onPointerLeave:()=>x(!1),children:[Q.jsx(`video`,{autoPlay:c,controls:!1,onClick:L,onDurationChange:e=>C(g2(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Ee.handleEnded(t),y(!1),T(g2(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Ee.handleEnded(e.currentTarget),y(!1),_?m(ye):g(!0))},onLoadedMetadata:e=>{C(g2(e.currentTarget.duration)),T(e.currentTarget.currentTime)},onPause:e=>{Ee.handlePause(e.currentTarget),y(!1)},onPlay:e=>{Ee.handlePlay(e.currentTarget),y(!0)},onSeeked:e=>{T(e.currentTarget.currentTime),y(!e.currentTarget.paused&&!Ee.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||T(e.currentTarget.currentTime)},playsInline:!0,poster:ge??void 0,preload:`metadata`,ref:ee,src:ye},ye),Q.jsx(_4,{$play:!0,$visible:!v,onClick:L,title:d(`play`),type:`button`,children:Q.jsx(ft,{size:28})}),Q.jsxs(v4,{$visible:b,onClick:e=>e.stopPropagation(),children:[Q.jsxs(y4,{children:[Q.jsx(`span`,{children:m4(w)}),Q.jsx(`span`,{children:m4(S)})]}),Q.jsxs(b4,{children:[Q.jsx(ur,{$fill:ua(w,0,S||0),"aria-label":d(`seek`),max:S||0,min:0,onChange:e=>{let t=ee.current;if(!t)return;let n=y2(Number(e.target.value),g2(t.duration));t.currentTime=n,T(n)},step:.1,type:`range`,value:Math.min(w,S||0)}),Q.jsx(C4,{muteLabel:d(`mute`),onToggleMute:Te,onVolumeChange:we,unmuteLabel:d(`unmute`),volume:Ce,volumeLabel:d(`volume`)})]})]})]}):ge?Q.jsx(`img`,{alt:``,src:ge}):Q.jsx(ci,{size:64}):de?ye?Q.jsx(E4,{autoplay:f,src:ye}):Q.jsx(ci,{size:64}):fe?le?Q.jsx(a6,{path:le,poster:ve,version:e.modified},le):Q.jsx(x_,{name:b_(e.name),size:Se}):N&&_e?Q.jsx(eb,{children:Q.jsx(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:_e})}):P&&be&&!O?Q.jsx(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>k(!0),src:be}):P?Q.jsx(ci,{size:64}):pe&&me?.text!=null?Q.jsxs(nb,{children:[Q.jsx(b6,{text:me.text}),me.truncated&&Q.jsx(ab,{children:d(`showing_the_first_256_kb`)})]}):xe?Q.jsx(`img`,{alt:``,height:Se,src:xe,width:Se}):e.isDirectory?Q.jsx(da,{size:Se}):Q.jsx(x_,{name:b_(e.name),size:Se})}),Q.jsx(tb,{onDoubleClick:()=>{ae(210),f1(`yafm.preview.media.height`,210)},onPointerDown:I,onPointerMove:it,onPointerUp:at,title:d(`drag_to_resize_double_click_to_reset`)}),Q.jsxs(ob,{children:[Q.jsx(sb,{title:e.path,children:e.name}),l&&Q.jsx(cb,{children:l}),Q.jsx(lb,{children:e.fields.map(e=>Q.jsxs(ub,{children:[Q.jsx(db,{children:e.label}),Q.jsx(fb,{title:e.value,children:e.time===void 0?e.value:Q.jsx(r1,{value:e.time})})]},e.label))})]})]})]})}var S6=H.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,C6=H.div`
    width: 7px;
    flex-shrink: 0;
    cursor: col-resize;
    /* The accent bar only exists while the pointer is on the handle, so it fades instead of
       appearing at once; the seam should swell into a grab target, not blink. */
    transition: background 130ms ease;

    &:hover {
        background: linear-gradient(
            to right,
            transparent 2px,
            rgba(var(--accent-rgb), 0.35) 2px,
            rgba(var(--accent-rgb), 0.35) 5px,
            transparent 5px
        );
    }
`,w6=H.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${Ta}
    /* Keep the vertical gap while closing so the card's top edge stays put; only the right gap
       follows the width collapse. */
    margin: 8px ${({$open:e})=>e?`8px`:`0`} 8px 0;
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1),
        margin-right 180ms cubic-bezier(0.22, 1, 0.36, 1),
        border-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,T6=H.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 24px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
    /* The empty state is a glyph and a sentence, not something to highlight. */
    user-select: none;

    svg {
        color: var(--text-muted);
        opacity: 0.45;
    }
`,E6=H.div`
    position: relative;
    display: grid;
    place-items: center;
    height: 210px;
    flex-shrink: 0;
    overflow: hidden;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.34);
    /* Only text is worth selecting in this pane. A drag that started on the picture, on its poster
       or on a file icon used to paint the web view's image highlight over the whole box. */
    user-select: none;

    /* Only a direct picture is fitted to the box. A picture in the stage below is not one of these:
       that stage gives it the full pane width and lets it grow taller than the box instead. */
    > img,
    video {
        display: block;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        /* A picture is not something to drag out of the pane either; the list is where a drag
           starts. */
        -webkit-user-drag: none;
    }

    audio {
        width: calc(100% - 20px);
    }

    svg {
        color: var(--text-muted);
    }
`,eb=H.div`
    position: absolute;
    inset: 0;
    display: flex;
    overflow-x: hidden;
    overflow-y: auto;

    img {
        display: block;
        width: 100%;
        height: auto;
        margin-block: auto;
        -webkit-user-drag: none;
    }
`,tb=H.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,nb=H.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
    /* The text preview is the one part of the media area that is meant to be read and copied, so it
       takes selection back from the box around it. */
    user-select: text;
`,rb=H.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,ib=H.span`
    display: block;
    content-visibility: auto;
    contain-intrinsic-size: auto ${({$lines:e})=>e*15}px;
`,ab=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,ob=H.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,sb=H.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,cb=H.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,lb=H.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,ub=H.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,db=H.span`
    color: var(--text-muted);
`,fb=H.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,pb=[{id:`name`,label:`name`},...Sa.map(e=>({id:e.id,label:e.label}))];function mb({sort:e,descending:t,options:n,onChange:r,onToggle:i}){let a=G();return Q.jsxs(hb,{onClick:e=>e.stopPropagation(),children:[Q.jsx(gb,{children:a(`sort_by`)}),Q.jsx(un,{onChange:t=>{t!==e&&r(t)},options:n.map(e=>({value:e.id,label:a(e.label)})),value:e,width:148}),Q.jsxs(_b,{"aria-label":a(t?`descending`:`ascending`),onClick:i,title:a(t?`descending`:`ascending`),type:`button`,children:[Q.jsx(ve,{size:12,style:{transform:t?`rotate(180deg)`:void 0}}),a(t?`descending`:`ascending`)]})]})}var hb=H.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 6px;
    margin-left: auto;
    min-width: 0;
`,gb=H.span`
    color: var(--text-muted);
    font-size: 11px;
`,_b=H.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 32px;
    padding: 0 9px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        transition: transform 140ms ease;
    }

    &:hover {
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,vb={folder:e=>Q.jsx(da,{size:e}),home:e=>Q.jsx(to,{size:e}),desktop:e=>Q.jsx(lr,{size:e}),documents:e=>Q.jsx(gi,{size:e}),downloads:e=>Q.jsx(ta,{size:e}),pictures:e=>Q.jsx(le,{size:e}),music:e=>Q.jsx(I,{size:e}),videos:e=>Q.jsx(_i,{size:e}),drive:e=>Q.jsx(Sr,{size:e}),image:e=>Q.jsx(Ca,{size:e}),video:e=>Q.jsx(la,{size:e}),audio:e=>Q.jsx(mt,{size:e}),text:e=>Q.jsx(ct,{size:e}),code:e=>Q.jsx(fe,{size:e}),clock:e=>Q.jsx(re,{size:e}),star:e=>Q.jsx(wi,{size:e}),file:e=>Q.jsx(ci,{size:e}),archive:e=>Q.jsx(ot,{size:e}),pdf:e=>Q.jsx(L,{size:e}),executable:e=>Q.jsx(W,{size:e}),font:e=>Q.jsx(or,{size:e}),database:e=>Q.jsx(r,{size:e}),config:e=>Q.jsx(fn,{size:e}),spreadsheet:e=>Q.jsx(pe,{size:e}),presentation:e=>Q.jsx(u,{size:e}),document:e=>Q.jsx(ca,{size:e}),app:e=>Q.jsx(tt,{size:e}),gear:e=>Q.jsx(bi,{size:e}),pin:e=>Q.jsx(ge,{size:e}),trash:e=>Q.jsx(t,{size:e}),overview:e=>Q.jsx(ri,{size:e}),book:e=>Q.jsx(ao,{size:e}),briefcase:e=>Q.jsx(f,{size:e}),cloud:e=>Q.jsx(Ei,{size:e}),gamepad:e=>Q.jsx(fr,{size:e}),camera:e=>Q.jsx(tn,{size:e}),terminal:e=>Q.jsx(mn,{size:e}),server:e=>Q.jsx(wt,{size:e}),package:e=>Q.jsx(o,{size:e}),globe:e=>Q.jsx(vr,{size:e}),heart:e=>Q.jsx(vn,{size:e}),share:e=>Q.jsx(wt,{size:e}),favorites:e=>Q.jsx(vn,{size:e}),network:e=>Q.jsx(vr,{size:e}),wsl:e=>Q.jsx(mn,{size:e}),ssh:e=>Q.jsx(mn,{size:e})},yb=`home`;function bb(e){return e.split(`:`)[0]===yb}function xb(e){return e.startsWith(`folder:`)||bb(e)?`folder`:e.split(`:`)[0]}function Sb(e,t,n){return e.id===`quick`?t:(e.places??[]).map(e=>{let r=t.find(t=>z(t.path,e));return{name:n?.placeNames?.[e]??r?.name??(no(e)||e),path:e,kind:`folder`,icon:r?.icon??n?.placeIcons?.[e]??null}})}var Cb=`yafm.overview.sizes`,wb=120;function Tb(){return{iconSize:ad().iconSize,gridSize:wb}}function Eb(){let e=p1(Cb),t=Tb(),n={};for(let[r,i]of Object.entries(e??{}))n[r]={iconSize:t8(i?.iconSize,t.iconSize),gridSize:t8(i?.gridSize,t.gridSize)};return n}function e8(e){m1(Cb,e)}function t8(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function n8({place:e,size:t=18}){let n=bs(e.icon?.startsWith(`file:`)?e.icon.slice(5):null);return n?Q.jsx(`img`,{alt:``,height:t,src:n,style:{objectFit:`contain`},width:t}):e.icon&&vb[e.icon]?Q.jsx(Q.Fragment,{children:vb[e.icon](t)}):Q.jsx(da,{size:t})}var r8=`yafm.colors.saved`,i8=`yafm.colors.history`,a8=24,o8=16,s8=0,c8=new Set;function l8(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function u8(e,t){let n=p1(e),r=new Set,i=[];for(let e of n??[]){let n=l8(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function d8(){return u8(r8,a8)}function f8(){return u8(i8,o8)}function p8(){s8+=1;for(let e of c8)e()}function m8(e){let t=l8(e);t&&(m1(i8,[t,...f8().filter(e=>e!==t)].slice(0,o8)),p8())}function h8(e){let t=l8(e);t&&(m1(r8,[t,...d8().filter(e=>e!==t)].slice(0,a8)),p8())}function g8(e){let t=l8(e);t&&(m1(r8,d8().filter(e=>e!==t)),p8())}function _8(e){return c8.add(e),()=>{c8.delete(e)}}function v8(e){let t=l8(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function y8({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function b8({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function x8({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function S8({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=G(),s=J.useRef(null),c=J.useRef(null),l=J.useRef(null),u=J.useRef(!1),d=J.useRef(!1),[f,p]=J.useState(!1),[m,h]=J.useState(null),g=v8(e)??{r:0,g:0,b:0},[_,v]=J.useState(()=>b8(g)),[y,b]=J.useState(e),{saved:x,history:S}=function(){let e=J.useSyncExternalStore(_8,()=>s8);return J.useMemo(()=>({saved:d8(),history:f8()}),[e])}(),C=y8(x8(_)),w=x8(_),[T,E]=J.useState(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=J.useRef(C);D.current=C;let O=J.useCallback(()=>{p(!1),d.current&&=(m8(D.current),!1)},[]),k=e=>{v(e);let n=y8(x8(e));b(n),d.current=!0,t(n)},ee=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||k(b8({...w,[e]:n}))},te=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));J.useEffect(()=>{if(f)return;let t=v8(e);t&&(v(b8(t)),b(e))},[e,f]),J.useEffect(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),J.useLayoutEffect(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),J.useEffect(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||O()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),O())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,O),window.addEventListener(`resize`,O),document.addEventListener(`scroll`,O,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,O),window.removeEventListener(`resize`,O),document.removeEventListener(`scroll`,O,!0)}},[f,O]);let A=()=>{if(n)return;if(f){O();return}let t=v8(e);t&&(v(b8(t)),b(e)),p(!0)},j=J.useRef(0),ne=J.useRef(null),re=J.useRef(k);re.current=k;let ie=(e,t,n)=>{let r=l.current?.getBoundingClientRect();if(!r)return;let i=Math.max(0,Math.min(1,(e-r.left)/r.width)),a=1-Math.max(0,Math.min(1,(t-r.top)/r.height));re.current({h:n,s:i,v:a})},ae=e=>{ne.current={x:e.clientX,y:e.clientY,h:_.h},j.current===0&&(j.current=requestAnimationFrame(()=>{j.current=0;let e=ne.current;ne.current=null,e&&ie(e.x,e.y,e.h)}))},oe=()=>{j.current!==0&&(cancelAnimationFrame(j.current),j.current=0);let e=ne.current;ne.current=null,e&&ie(e.x,e.y,e.h)};J.useEffect(()=>()=>{j.current!==0&&cancelAnimationFrame(j.current),j.current=0,ne.current=null},[]);let se=e=>{let n=v8(e);n&&(v(b8(n)),b(e),D.current=e,d.current=!1,t(e),m8(e),p(!1))},ce=l8(e)??C;return Q.jsxs(Q.Fragment,{children:[Q.jsx(C8,{$variant:a,"aria-label":i??r,disabled:n,onClick:A,ref:s,title:r,type:`button`,children:Q.jsx(w8,{$color:ce})}),f&&m&&d0.createPortal(Q.jsxs(T8,{ref:c,style:{top:m.top,left:m.left},children:[Q.jsx(E8,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ae(e)},onPointerMove:e=>{u.current&&ae(e)},onPointerUp:e=>{u.current=!1,oe(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},onPointerCancel:e=>{u.current=!1,oe(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:Q.jsx(ex,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:ce}})}),Q.jsx(tx,{$fill:ua(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>k({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),Q.jsxs(nx,{children:[Q.jsx(rx,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=l8(n),i=r?v8(r):null;i&&(v(b8(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),Q.jsx(cx,{onClick:()=>h8(C),title:o(`save_color`),type:`button`,children:Q.jsx(io,{size:11})})]}),Q.jsx(ix,{children:[`r`,`g`,`b`].map(e=>Q.jsxs(ax,{children:[Q.jsx(ox,{children:e.toUpperCase()}),Q.jsx(sx,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>te(e),onChange:t=>ee(e,t.target.value),value:T[e]})]},e))}),x.length>0&&Q.jsxs(lx,{children:[Q.jsx(ux,{children:o(`saved_colors`)}),Q.jsx(dx,{children:x.map(e=>Q.jsxs(fx,{children:[Q.jsx(px,{$color:e,onClick:()=>se(e),title:e,type:`button`}),Q.jsx(mx,{onClick:t=>{t.stopPropagation(),g8(e)},title:o(`remove_saved_color`),type:`button`,children:Q.jsx(gn,{size:8})})]},e))})]}),S.length>0&&Q.jsxs(lx,{children:[Q.jsx(ux,{children:o(`color_history`)}),Q.jsx(dx,{children:S.map(e=>Q.jsx(px,{$color:e,onClick:()=>se(e),title:e,type:`button`},e))})]})]}),document.body)]})}var C8=H.button`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: ${({$variant:e})=>e===`well`?`26px`:`18px`};
    height: ${({$variant:e})=>e===`well`?`26px`:`18px`};
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: ${({$variant:e})=>e===`well`?`6px`:`50%`};
    background: transparent;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,w8=H.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,T8=H.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${er}
    ${E}
`,E8=H.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,ex=H.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,tx=H(ur)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,nx=H.div`
    display: flex;
    gap: 5px;
`,rx=H(e)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,ix=H.div`
    display: flex;
    gap: 5px;
`,ax=H.label`
    display: flex;
    flex: 1;
    align-items: center;
    gap: 4px;
    min-width: 0;
    padding: 3px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);

    &:focus-within {
        border-color: var(--border-color-focus);
    }
`,ox=H.span`
    color: var(--text-muted);
    font-size: 9px;
`,sx=H.input`
    flex: 1;
    width: 100%;
    min-width: 0;
    padding: 0;
    border: 0;
    background: none;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 10.5px;
    outline: none;
`,cx=H.button`    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 26px;
    height: 26px;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,lx=H.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,ux=H.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,dx=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,fx=H.div`
    position: relative;
`,px=H.button`
    width: 18px;
    height: 18px;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: 50%;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-focus);
    }
`,mx=H.button`
    position: absolute;
    top: -4px;
    right: -4px;
    display: none;
    place-items: center;
    width: 12px;
    height: 12px;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: 50%;
    background: var(--bg-secondary);
    color: var(--text-muted);
    cursor: pointer;

    ${fx}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,hx=`#64748b`;function gx(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function _x({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=G(),[c,l]=J.useState(``),[u,d]=J.useState(`#2dd4bf`),f=J.useRef(null);bn(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return d0.createPortal(Q.jsxs(vx,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[Q.jsxs(yx,{children:[Q.jsx(`span`,{children:s(`tags`)}),Q.jsx(bx,{onClick:o,title:s(`close`),type:`button`,children:Q.jsx(gn,{size:11})})]}),Q.jsxs(xx,{children:[p.length===0&&Q.jsx(wx,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return Q.jsxs(Sx,{children:[Q.jsx(S8,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),Q.jsxs(Cx,{$color:t,$ink:gx(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&Q.jsx(Tt,{size:11}),Q.jsx(`span`,{children:e})]})]},e)})]}),Q.jsxs(Tx,{children:[Q.jsx(S8,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),Q.jsx(Ex,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),Q.jsx(e5,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var vx=H.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${E}
`,yx=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,bx=H.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,xx=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Sx=H.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Cx=H.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 100%;
    padding: 3px 9px;
    border: 1px solid ${({$on:e,$color:t})=>e?t:`var(--border-color)`};
    border-radius: 999px;
    background: ${({$on:e,$color:t})=>e?t:`transparent`};
    color: ${({$on:e,$ink:t})=>e?t:`var(--text-secondary)`};
    font-size: 11px;
    text-align: left;
    cursor: pointer;

    span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    &:hover {
        border-color: ${({$color:e})=>e};
    }
`,wx=H.span`
    font-size: 11px;
    color: var(--text-muted);
`,Tx=H.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,Ex=H(e)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,e5=H.button`
    padding: 4px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font-size: 11px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`;function t5({path:e,name:t,isDirectory:n,size:r=18}){let i=vs(e,n);return i?Q.jsx(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?Q.jsx(da,{size:r}):Q.jsx(x_,{name:b_(t),size:r})}var n5=`application/x-yafm-paths`,r5=`yafm.path-drag-end`,i5=[n5,`text/uri-list`,`text/plain`,`files`];function a5(e){return e?(e.files?.length??0)>0?!0:e.types?.some(e=>i5.includes(e.toLowerCase()))??!1:!1}function o5(e){if(!e)return[];let t=[];for(let n of e.matchAll(/href\s*=\s*(["'])(.*?)\1/gi)){let e=u5(s5(n[2]));e!==null&&!t.includes(e)&&t.push(e)}return t}function s5(e){return e.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi,(e,t)=>{let n=t.toLowerCase();return n===`amp`?`&`:n===`lt`?`<`:n===`gt`?`>`:n===`quot`?`"`:n===`apos`?`'`:n.startsWith(`#x`)?String.fromCodePoint(Number.parseInt(n.slice(2),16)):n.startsWith(`#`)?String.fromCodePoint(Number.parseInt(n.slice(1),10)):e})}function c5(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(n5);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(u5).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}let i=o5(t.getData(`text/html`));if(i.length>0)return{paths:i,move:!0};let a=[...t.files??[]].map(e=>e.path).filter(e=>typeof e==`string`&&e.length>0);if(a.length>0)return{paths:a,move:!0};let o=t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim());return{paths:o.filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!o.includes(`#yafm:copy`)}}var l5=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function u5(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return l5?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function d5(e){let t=d(e)===`\\`,n=t?e.replace(/\\/g,`/`):e,r=n.split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`);return/^[a-zA-Z]:/.test(n)?`file:///${r}`:t&&n.startsWith(`//`)?`file:${r}`:`file:///${r.replace(/^\/+/,``)}`}function f5(e,t,n=!0){e.dataTransfer.setData(n5,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`text/uri-list`,t.map(d5).join(`\r
`))}function p5(e,t,n=!0,r){if(!l5){f5(e,t,n);return}e.dataTransfer.setData(n5,JSON.stringify({paths:t,move:n})),e.preventDefault();let i=r?.getBoundingClientRect(),a=i&&i.width>0&&i.height>0?{left:i.left,top:i.top,width:i.width,height:i.height,offsetX:(e.clientX??i.left+i.width/2)-i.left,offsetY:(e.clientY??i.top+i.height/2)-i.top,scale:window.devicePixelRatio||1}:void 0;R.request(`fs.drag.start`,{paths:[...t],move:n,dragImage:a},6e5).catch(()=>void 0).finally(()=>window.dispatchEvent(new Event(r5)))}function m5({items:e,clipboardItems:t,clipboardMove:n,currentDirectory:r,onAdd:i,onRemove:a,onClear:s,onClose:c,onCopyToClipboard:l,onTransfer:u,onDragActive:d}){let f=G(),p=vi(),[m,h]=J.useState(()=>new Set),g=J.useRef(!1),_=J.useMemo(()=>e.filter(e=>m.has(e.path)),[e,m]),v=J.useMemo(()=>t.filter(e=>m.has(e.path)),[t,m]),y=J.useRef(null);J.useEffect(()=>{let e=e=>{let t=e.dataTransfer;t&&(e.preventDefault(),t.dropEffect=a5(t)?`copy`:`none`,g.current||(g.current=!0,d?.()))},t=()=>{g.current=!1},n=e=>{if(t(),!e.dataTransfer)return;e.preventDefault();let{paths:n}=c5(e);n.length>0&&i(n)};return window.addEventListener(`dragenter`,e,!0),window.addEventListener(`dragover`,e,!0),window.addEventListener(`drop`,n,!0),window.addEventListener(`dragend`,t,!0),()=>{window.removeEventListener(`dragenter`,e,!0),window.removeEventListener(`dragover`,e,!0),window.removeEventListener(`drop`,n,!0),window.removeEventListener(`dragend`,t,!0)}},[i,d]),J.useEffect(()=>{h(n=>{let r=new Set([...e,...t].map(e=>e.path)),i=new Set([...n].filter(e=>r.has(e)));return i.size===n.size?n:i})},[e,t]);let b=new Set([...e,...t].map(e=>e.path)),x=b.size>0&&[...b].every(e=>m.has(e)),S=b.size,C=e=>{h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},w=()=>{h(x?new Set:b)},T=()=>{let e=_.map(e=>e.path);e.length!==0&&(a(e),h(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},E=()=>{let e=_.map(e=>e.path);e.length!==0&&l(e)},D=()=>{let e=new Map;for(let t of _)e.set(t.path,!0);for(let t of v)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),i=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&u(t,r,!0),i.length>0&&u(i,r,!1),h(new Set)},O=(e,t)=>{let n=m.has(e.path);return Q.jsxs(T5,{$checked:n,draggable:!0,onClick:()=>C(e.path),onDragStart:r=>{p5(r,n&&m.size>0?[...new Set([..._,...v].map(e=>e.path))]:[e.path],t,r.currentTarget)},title:e.path,children:[Q.jsx(E5,{$checked:n,onClick:t=>{t.stopPropagation(),C(e.path)},type:`button`,children:n&&Q.jsx(Tt,{size:8})}),Q.jsx(t5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),Q.jsxs(e7,{children:[Q.jsx(t7,{children:e.name}),Q.jsx(n7,{children:q(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)};return Q.jsxs(h5,{"data-tray":`true`,ref:y,children:[Q.jsxs(g5,{onMouseDown:p.onMouseDown,children:[Q.jsxs(_5,{children:[Q.jsx(o,{size:12}),f(`tray`),Q.jsx(ui,{filled:!0,padding:`0 5px`,tone:`count`,children:S})]}),Q.jsxs(v5,{onMouseDown:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[Q.jsx(y5,{onClick:w,title:f(x?`select_none`:`select_all`),type:`button`,children:f(x?`none`:`all`)}),Q.jsx(y5,{onClick:s,title:f(`remove_everything_from_the_tray`),type:`button`,children:f(`clear`)}),Q.jsx(b5,{onClick:c,title:f(`hide_the_tray`),type:`button`,children:Q.jsx(gn,{size:10})})]})]}),Q.jsxs(x5,{children:[Q.jsxs(C5,{children:[f(`in_this_app`),Q.jsx(ui,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&Q.jsx(S5,{children:f(`drag_files_or_folders_here`)}),e.map(e=>O(e,!0)),t.length>0&&Q.jsxs(Q.Fragment,{children:[Q.jsxs(C5,{$clipboard:!0,children:[f(`clipboard`),Q.jsx(ui,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&Q.jsx(w5,{children:f(`cut`)})]}),t.map(e=>O(e,n))]})]}),Q.jsxs(r7,{children:[Q.jsx(i7,{$plain:!0,disabled:_.length===0,onClick:E,title:f(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:f(`to_clipboard`)}),Q.jsx(i7,{disabled:m.size===0||!r,onClick:D,type:`button`,children:f(`move_here`)}),Q.jsx(i7,{$danger:!0,disabled:_.length===0,onClick:T,type:`button`,children:f(`remove`)})]})]})}var h5=H.div`
    position: relative;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${er}
    ${E}
    overflow: hidden;
    user-select: none;
    -webkit-user-select: none;
`,g5=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 9px 10px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
    cursor: grab;

    &:active {
        cursor: grabbing;
    }
`,_5=H.span`
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,v5=H.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,y5=H.button`
    padding: 3px 7px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 9px;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,b5=H.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,x5=H.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,S5=H.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,C5=H.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: ${({$clipboard:e})=>e?`8px 6px 3px`:`3px 6px`};
    margin-top: ${({$clipboard:e})=>e?`4px`:`0`};
    border-top: ${({$clipboard:e})=>e?`1px solid var(--border-color)`:`0`};
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,w5=H.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,T5=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 5px 6px;
    border: 1px solid ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.4)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.1)`:`transparent`};
    cursor: grab;
    transition: background 120ms ease, border-color 120ms ease, transform 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.07);
        transform: translateX(1px);
    }

    &:active {
        cursor: grabbing;
    }
`,E5=H.button`
    display: grid;
    place-items: center;
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid ${({$checked:e})=>e?`var(--border-color-focus)`:`var(--border-color-hover)`};
    border-radius: 4px;
    background: ${({$checked:e})=>e?`var(--accent-primary)`:`transparent`};
    color: #fff;
    cursor: pointer;
    transition: border-color 120ms ease, background 120ms ease;
`,e7=H.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,t7=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,n7=H.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,r7=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,i7=H.button`
    flex: 1 1 30%;
    min-width: 78px;
    padding: 5px 6px;
    border: 1px solid ${({$danger:e,$plain:t})=>e?`rgba(248, 113, 113, 0.35)`:t?`var(--border-color)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$danger:e,$plain:t})=>e||t?`transparent`:`var(--accent-gradient)`};
    color: ${({$danger:e,$plain:t})=>e?`#fca5a5`:t?`var(--text-secondary)`:`#fff`};
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease, filter 130ms ease;

    &:hover:not(:disabled) {
        border-color: ${({$danger:e,$plain:t})=>e?`rgba(248, 113, 113, 0.6)`:t?`var(--border-color-hover)`:`transparent`};
        background: ${({$danger:e,$plain:t})=>e?`rgba(248, 113, 113, 0.14)`:t?`rgba(var(--accent-rgb), 0.10)`:`var(--accent-gradient)`};
        color: ${({$danger:e,$plain:t})=>e?`#fecaca`:t?`var(--text-primary)`:`#fff`};
        filter: ${({$danger:e,$plain:t})=>e||t?`none`:`brightness(1.08)`};
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,a7={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function o7(){return R.available?await R.request(`share.list`):a7}async function s7(e,t){return R.available?await R.request(`share.add`,{path:e,mode:t}):a7}async function c7(e){return R.available?await R.request(`share.remove`,{id:e}):a7}async function l7(e,t){return R.available?await R.request(`share.mode`,{id:e,mode:t}):a7}async function u7(){return R.available?(await R.request(`share.peers`)).peers??[]:[]}async function d7(){return R.available?(await R.request(`share.peers.refresh`)).peers??[]:[]}async function f7(e,t){R.available&&await R.request(`share.pair.start`,{host:e,port:t})}async function p7(e,t){R.available&&await R.request(`share.pair.respond`,{requestId:e,accept:t})}async function m7(e,t){R.available&&await R.request(`share.port`,{mode:t,port:e})}async function h7(e,t=0){let n=hn(e);if(!n||!R.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await R.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:lt(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:lt(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function g7(e){let t=hn(e);if(!t||!R.available)throw Error(`This shared file is only available in the desktop app.`);let n=await R.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function _7(e){await fd(await g7(e))}async function v7(){return R.available?await R.request(`share.certificate`):null}async function y7(e,t){return await R.request(`share.certificate.import`,{path:e,password:t})}async function b7(){return await R.request(`share.certificate.reset`)}async function x7(){return R.available?(await R.request(`share.devices.clear`)).devices??[]:[]}async function S7(){return R.available?(await R.request(`share.devices.list`)).devices??[]:[]}async function C7(e,t,n){return R.available?(await R.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function w7(e){return R.available?(await R.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function T7(){return R.available?(await R.request(`share.access.status`)).hasPassword:!1}async function E7(e){return R.available?(await R.request(`share.access.password`,{password:e})).hasPassword:!1}async function e9(){return R.available?(await R.request(`ssh.status`)).connections??[]:[]}async function t9(e,t={}){return R.available?await R.request(`ssh.connect`,{connectionId:e,password:t.password??null,passphrase:t.passphrase??null,trustHostKey:t.trustHostKey??!1,hostKeyFingerprint:t.hostKeyFingerprint??null}):{ok:!1,errorCode:`unavailable`,error:`SSH needs the desktop app.`}}async function n9(e){return R.available?(await R.request(`ssh.disconnect`,{connectionId:e})).connections??[]:[]}async function r9(e){return R.available?(await R.request(`ssh.hostkey.forget`,{connectionId:e})).connections??[]:[]}async function i9(e,t=0){let n=Ti(e);if(!n||!R.available)throw Error(`This SSH folder is only available in the desktop app.`);let r=await R.request(`ssh.browse`,{connectionId:n.connectionId,path:n.path,since:t});if(!r.ok)throw Error(r.error??`The SSH folder could not be read.`);let i=r.entries??[];return{path:r.location??e,parent:r.parent||null,total:i.length,signature:r.signature??0,unchanged:r.unchanged??!1,entries:i,folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function a9(e){let t=Ti(e);if(!t||!R.available)throw Error(`This SSH file is only available in the desktop app.`);let n=await R.request(`ssh.download`,{connectionId:t.connectionId,path:t.path});if(!n.ok||!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function o9(e){await fd(await a9(e))}var s9=new Map,c9=new Set,l9=0;function u9(e,t){t?s9.set(e,t):s9.delete(e),function(){l9+=1;for(let e of c9)e()}()}function d9(e,t,n){s9.get(e)?.(t,n)}function f9(e){return c9.add(e),()=>c9.delete(e)}function p9(){return l9}function m9(e){return J.useSyncExternalStore(f9,p9,p9),{available:function(e){return s9.has(e)}(e),open:(t,n)=>d9(e,t,n)}}function h9(e){return[...s9.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function g9(e){return J.useSyncExternalStore(f9,p9,p9),{available:h9(e).length>0,open:(t,n)=>{let r=h9(e).at(-1);r&&d9(r,t,n)}}}var _9=fp.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.isDirectory&&mp(t.name)===e})),v9=[{id:`folders`,label:`folders`,match:e=>e.isDirectory},..._9.filter(e=>e.id===`image`||e.id===`video`||e.id===`model`),{id:`files`,label:`other_files`,match:()=>!0}];function y9(e,t,n){let r=t.map(e=>({id:e.id,label:e.label,items:[]}));for(let i of e){let e=n(i),a=t.findIndex(t=>t.match(e));a>=0&&r[a].items.push(i)}return r.filter(e=>e.items.length>0)}var b9=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function x9(e,t){return f_(e,t)}function S9(e,t){return!!e&&(t===`modified`||t===`created`)}function C9(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function w9(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:b9.compare(String(t),String(r));return i?-a:a}function T9(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function E9(e){return{labels:e.labels,fields:{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}}function eS(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function tS(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!x9(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(S9(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=C9(t,o,n.sort));s.sort((t,r)=>w9(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function nS(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!x9(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(S9(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=C9(t,r,i.sort)}for(let e of l)d[e]=C9(t,e,i.sort);l.sort((e,t)=>w9(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];w9(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function rS(e,t){return e.isDirectory?__(t,e.fullPath,e.name):e.name}function iS(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?__(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?C_(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function aS(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=rS(e[r],t);return n}var oS=null,sS=!1,cS=1,lS=new Map;function uS(){return!sS&&typeof Worker<`u`}function dS(){sS=!0;let e=oS;if(oS=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...lS.values()];lS.clear();for(let e of t)e.onFailed()}function fS(){if(oS)return oS;if(sS||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-BzlDNCSj.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=lS.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(lS.delete(t.client),n.onFailed()))},e.onerror=()=>dS(),e.onmessageerror=()=>dS(),oS=e,e}catch{return sS=!0,null}}function pS(e,t){if(!fS())return null;let n=cS++;lS.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{oS?.postMessage(e)}catch{dS()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,lS.delete(n),oS)){let e={type:`dispose`,client:n};try{oS.postMessage(e)}catch{}}}}}var mS=200,hS=3e3,gS=new Set,_S={},vS=`yafm.columnWidths`,yS=64,bS=720,xS=160,SS=30,CS=32;function wS(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function TS(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=wS(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function ES(e,t,n,r,i,a,o=0){let s=Math.max(1,Number.isFinite(a)?a:0),c=Number.isFinite(i)?Math.max(0,Math.floor(i)):0,l=e=>e<=0?0:e<n.length?n[e]:r+(e-n.length)*s,u=l(c),d=Math.max(1,Number.isFinite(t)?t:0),f=Math.min(Math.max(0,Number.isFinite(e)?e:0),Math.max(0,u+Math.max(0,o)-d)),p=e=>{let t=0,n=c;for(;t<n;){let r=t+n>>1;l(r)<e?t=r+1:n=r}return t},m=c===0?0:Math.max(0,p(f)-4);return{top:f,start:m,end:c===0?0:Math.min(c,Math.max(m,p(f+d+s*4)))}}function eC(e){return(e.target instanceof Element?e.target.closest(`[data-path]`):null)||(typeof document.elementFromPoint==`function`?document.elementFromPoint(e.clientX,e.clientY)?.closest(`[data-path]`)??null:null)}function tC({listing:e,loading:t,error:n,find:r=a_,view:a,showImages:o,listPreviews:s=!0,imageStripHeight:c=190,onImageStripHeight:l,onSort:u,showSortControls:d=!1,onSetTags:f,onOpen:m,onOpenFile:h,onSelectEntry:g,onOpenExternally:_,showCheckboxes:v=!0,openOnSingleClick:y=!1,shortcuts:x=_g(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:O=gS,onTransfer:k,onAddToTray:ee,platform:te,onAddFavorite:A,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onExtractArchiveEntries:ie,onOpenAsArchive:ae,onAddToStartMenu:oe,onPaste:se,confirmDelete:ce=!1,previewVideoAudio:le=!1,previewVideoAutoplay:M=!0,showDetails:ue=!0,onPreviewInfo:de,onActivate:N,groupOf:fe,onGridScroll:pe,gridFooter:me,allowBackgroundMenu:he=!0,readOnly:ge=!1,onSelectionChange:_e,onSelectionCountChange:ve,selectionMenuRequest:be,selectionMenuId:xe,singleSelect:Se=!1,pendingRename:Ce=null,pendingRenameToken:Te=0,selectMatchesToken:Ee=0,selectRequest:et=null,onLoadMore:tt,onLoadRest:rt,onEnsureComplete:I,busyPaths:it=_S}){let L=G(),ot=h_(),st=J.useRef(null),ct=J.useRef(null),lt=J.useRef(null),ut=J.useRef(0),dt=J.useRef(null),ft=J.useRef(null),pt=J.useRef(0),mt=J.useRef(null),[gt,_t]=J.useState(()=>({top:0,height:640,path:e?.path??``})),vt=J.useCallback(()=>{pt.current!==0&&(cancelAnimationFrame(pt.current),pt.current=0),mt.current=null},[]),yt=J.useRef(null),R=J.useRef(e?.path??``);R.current=e?.path??``;let bt=J.useRef(!1),St=J.useRef(!1),Ct=J.useRef(null),wt=J.useRef(null),[Et,B]=J.useState(null),tn=P(c,l),[rn,an]=J.useState(mS),[on,sn]=J.useState(()=>new Set),[ln,un]=J.useState(()=>p1(vS)??{}),V=J.useRef(on),dn=J.useRef([]);V.current=on,J.useEffect(()=>_e?.([...on]),[on,_e]),J.useEffect(()=>ve?.(on.size),[on,ve]),J.useEffect(()=>{let e=be;if(!e||e.token===mn.current)return;mn.current=e.token;let t=[...V.current].filter(e=>!mg(it,e));t.length!==0&&(pn({x:e.x,y:e.y,paths:t,background:!1}),th().then(ar,()=>ar(!1)))},[it,be]);let[fn,pn]=J.useState(null),mn=J.useRef(0),[hn,gn]=J.useState(null),[_n,vn]=J.useState(null),[yn,bn]=J.useState(null),[xn,Sn]=J.useState(null),Cn=J.useRef(xn);Cn.current=xn;let Tn=J.useRef(0),En=J.useRef(N);En.current=N;let[er,tr]=J.useState(()=>{let e=d1(`yafm.preview.width`,320);return e>=220?e:320}),nr=J.useCallback(e=>{tr(e)},[]),rr=J.useCallback(e=>{f1(`yafm.preview.width`,e)},[]),[ir,ar]=J.useState(!1),or=J.useCallback((e,t)=>{let n=[...V.current];n.length!==0&&(pn({x:e,y:t,paths:n,background:!1}),th().then(ar,()=>ar(!1)))},[]);J.useEffect(()=>{if(xe)return u9(xe,on.size>0?or:null),()=>u9(xe,null)},[xe,on,or]),J.useEffect(()=>{sn(new Set),Sn(null),pn(null),yt.current=null},[e?.path]),J.useEffect(()=>{sn(new Set),Sn(null),yt.current=null},[C]);let sr=r.query.length>0,cr=J.useMemo(()=>Sa.filter(e=>a.columns?.includes(e.id)),[a.columns]),lr=a.columns?.includes(`linkTarget`)??!1,ur=J.useCallback(e=>Math.min(bS,Math.max(yS,ln[e.id]??e.width)),[ln]),dr=J.useMemo(()=>`minmax(160px, 1fr) ${cr.map(e=>`${ur(e)}px`).join(` `)}`.trim(),[cr,ur]),fr=J.useRef(null),pr=J.useRef(null),mr=()=>Math.floor(pr.current?.getBoundingClientRect().width??xS),hr=e=>{let t=cr[0];t&&(e.preventDefault(),e.stopPropagation(),fr.current={left:{id:t.id,start:ur(t)},startX:e.clientX,nameStart:mr()})},gr=(e,t)=>{let n=cr[t],r=cr[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),fr.current={left:{id:n.id,start:ur(n)},right:{id:r.id,start:ur(r)},startX:e.clientX,nameStart:0})},_r=e=>un(t=>{let n={...t};return delete n[e],m1(vS,n),n});J.useEffect(()=>{let e=0,t=0,n=()=>{e=0;let n=fr.current;if(!n)return;let r=t-n.startX;un(e=>{if(!n.right){let t=Math.max(0,n.nameStart-xS),i=Math.min(Math.min(bS,n.left.start+t),Math.max(yS,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(bS,Math.max(yS,n.left.start+r)),a=Math.min(Math.min(bS,t-yS),Math.max(Math.max(yS,t-bS),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{fr.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{fr.current&&(e!==0&&(cancelAnimationFrame(e),n()),fr.current=null,un(e=>(m1(vS,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),J.useEffect(()=>{let e=()=>un(()=>(m1(vS,{}),{}));return window.addEventListener(wn,e),()=>window.removeEventListener(wn,e)},[]);let vr=J.useMemo(()=>({query:r?.query??``,matchCase:r?.matchCase??!1,regex:r?.regex??!1}),[r?.query,r?.matchCase,r?.regex]),yr=r?.mode??`dim`,br=J.useDeferredValue(vr),xr=J.useMemo(()=>({searching:sr,query:br,mode:yr,sort:a.sort,descending:a.sortDescending,ordered:e?.ordered??!1}),[sr,br,yr,a.sort,a.sortDescending,e?.ordered]),Sr=J.useMemo(()=>T9(xr),[xr]),[Cr,wr]=J.useState(!1),[Tr,Er]=J.useState(null),ei=J.useRef(null),ti=J.useRef(0),ni=J.useRef(``),H=J.useRef(null),ri=J.useRef(0),ii=J.useRef(null),ai=(e?.entries.length??0)>1500&&!Cr&&uS(),oi=J.useMemo(()=>{if(!e)return null;let t=a.sort===`type`,n=[e.path,e.signature,e.tags,e.folderSizes,e.counts,ot,L],r=ii.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=e.entries.length&&(r.entries.length===0||r.entries[0]===e.entries[0]&&r.entries[r.entries.length-1]===e.entries[r.entries.length-1]);if(r&&o&&(!t||r.types))return e.entries.length>r.entries.length&&iS(r.data,e.entries,r.entries.length,e.entries.length,e,ot,L,r.types),r.entries=e.entries,{data:r.data,generation:r.generation,count:e.entries.length,types:r.types};let s=t||(r?.types??!1),c=function(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return iS(a,e,0,e.length,t,n,r,i),a}(e.entries,e,ot,L,s),l=++ri.current;return ii.current={shape:n,entries:e.entries,data:c,generation:l,types:s},{data:c,generation:l,count:e.entries.length,types:s}},[e?.entries,e?.path,e?.signature,e?.tags,e?.folderSizes,e?.counts,a.sort===`type`,ot,L]),si=J.useRef(oi);si.current=oi,J.useEffect(()=>{if(!ai||ei.current)return;let e=pS(e=>{e.generation===si.current?.generation&&e.request===ti.current&&Er({...e,specKey:ni.current})},()=>wr(!0));e?(ei.current=e,H.current=null,Er(null)):wr(!0)},[ai]),J.useEffect(()=>{let e=ei.current;if(!ai||!e||!oi)return;let t=H.current;!t||t.generation!==oi.generation?(e.snapshot(oi.generation,E9(oi.data)),H.current={generation:oi.generation,length:oi.count}):t.length<oi.count?(e.append(oi.generation,eS(oi.data,t.length,oi.count)),H.current={generation:oi.generation,length:oi.count}):t.length>oi.count&&(e.snapshot(oi.generation,E9(oi.data)),H.current={generation:oi.generation,length:oi.count})},[ai,oi?.generation,oi?.count]),J.useEffect(()=>{let e=ei.current;if(!ai||!e||!oi)return;let t=++ti.current;ni.current=Sr,e.query(oi.generation,t,xr)},[ai,oi?.generation,oi?.count,xr,Sr]),J.useEffect(()=>()=>{ei.current?.dispose(),ei.current=null,H.current=null},[]);let ci=J.useRef(null),li=J.useMemo(()=>{if(!oi||ai)return null;let e=ci.current,t=oi.data;if(e&&e.generation===oi.generation&&e.specKey===Sr&&e.matched.length<=oi.count){if(e.matched.length<oi.count){let n=nS(t.labels,t,e,e.matched.length,xr);return ci.current={generation:oi.generation,specKey:Sr,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=tS(t.labels,t,xr);return ci.current={generation:oi.generation,specKey:Sr,order:n.order,matched:n.matched},n},[oi,ai,xr,Sr]),ui=ai&&!(Tr&&oi&&Tr.generation===oi.generation&&Tr.specKey===Sr&&Tr.matched.length===oi.count),di=J.useRef(null),fi=J.useRef(!1),U=J.useMemo(()=>{if(!e||!oi)return fi.current=!1,[];let t=Tr,n=ai&&t!==null&&t.generation===oi.generation&&t.specKey===Sr&&t.matched.length===oi.count,r=[e.path,e.signature,e.tags,e.git,e.repositories,ot,O,xr.searching,xr.query],i=di.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(ai&&!n){let t=i!==null&&a&&i.path===e.path&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries===e.entries||i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]);return fi.current=!t,t&&i?i.rows:[]}let o=ai?t===null?null:{order:t.order,matched:t.matched}:li;if(!o)return fi.current=!1,[];fi.current=!1;let s=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=e.repositories?new Set(e.repositories):null,l=(t,n)=>{let r=t.isDirectory?g_(ot,t.fullPath):void 0,i=r?.name||t.name;return{key:function(e,t){return`${e} ${t}`}(e.path,n),entry:t,place:r,label:i,ranges:xr.searching&&o.matched[n]===1?o_(i,xr.query):null,tags:e.tags[t.name]??[],git:s?.get(t.name.toLowerCase())??null,repository:t.isDirectory&&(c?.has(t.name)??!1),cut:O.has(t.fullPath)}},u=i!==null&&a&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(e.entries.length),f=[];for(let t=0;t<o.order.length;t++){let n=o.order[t],r=e.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return di.current={shape:r,entries:e.entries,path:e.path,byIndex:d,rows:f},f},[e?.entries,e?.tags,e?.path,e?.signature,e?.git,e?.repositories,ot,O,xr,Sr,oi,ai,Tr,li]),pi=fi.current,mi=t&&!e||pi;dn.current=U;let hi=J.useMemo(()=>_p(a.mode,e?.entries),[a.mode,e?.entries]),gi=hi===`grid`;J.useEffect(()=>{if(!mc||!e||t||e.entries.length>0&&U.length===0)return;let n=!1,r=requestAnimationFrame(()=>{n||rl(e.path,U.length,e.total)});return()=>{n=!0,cancelAnimationFrame(r)}},[e?.path,e?.entries,e?.entries.length,e?.total,t,U.length]),J.useEffect(()=>{Ee!==0&&sn(new Set(dn.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Ee]);let _i=Math.max(40,a.iconSize+20),vi=hi===`list`&&a.showListCategories===!0,W=J.useMemo(()=>{if(!vi)return null;let e=y9(U,v9,e=>e.entry),t=[],n=[],r=new Map,i=0;for(let a of e){n.push(i),t.push({kind:`header`,key:`header:${a.id}`,label:a.label,items:a.items}),i+=CS;for(let e of a.items)n.push(i),t.push({kind:`row`,key:`row:${e.key}`,row:e}),r.set(e,i),i+=_i}return{items:t,offsets:n,rowTops:r,totalHeight:i}},[vi,U,_i]),yi=(tt!==void 0||rt!==void 0)&&!sr,bi=e?.total,xi=typeof bi==`number`&&Number.isFinite(bi)?Math.max(0,Math.floor(bi)):0,Si=yi?Math.max(U.length,xi):U.length,wi=e?.path??``,Ti=gt.path===wi?gt.top:0,Ei=W?Math.max(0,Si-U.length):0,ea=W?W.items.length+Ei:Si,ta=Math.max(0,(W?W.totalHeight+Ei*_i:Si*_i)+SS-Math.max(1,gt.height)),na=W?ES(Ti,gt.height,W.offsets,W.totalHeight,ea,_i,SS):TS(Ti,gt.height,_i,Si,U.length,SS),ra=na.start,ia=na.end,aa=W?Math.min(ia,W.items.length):na.loadedEnd,oa=J.useMemo(()=>W?[]:U.slice(Math.min(ra,U.length),aa),[W,U,ra,aa]),sa=J.useCallback(e=>W?e<W.items.length?W.offsets[e]:W.totalHeight+(e-W.items.length)*_i:e*_i,[W,_i]),ca=W?0:na.pending,la=W?W.items.length:U.length;J.useEffect(()=>{ui||U.length===0||ea<=la||(ra>=la?rt?rt():tt?.():ia>=la&&tt?.())},[tt,rt,U.length,ea,la,ra,ia,ui]),J.useEffect(()=>{vt();let e=ft.current;if(!e||hi!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),_t({top:0,height:e.clientHeight,path:R.current});let t=()=>_t(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[hi,vt]),J.useLayoutEffect(()=>{let e=gt.path!==wi,t=e?0:Math.min(Math.max(0,gt.top),ta);(e||t!==gt.top)&&(vt(),_t(e=>{let t=e.path===wi?Math.min(Math.max(0,e.top),ta):0;return e.path===wi&&e.top===t?e:{...e,top:t,path:wi}}));let n=ft.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>ta+1&&n.scrollTo({top:ta,behavior:`instant`}))},[wi,gt.path,gt.top,ta,vt]);let[ua,da]=J.useState({section:0,line:0}),[fa,pa]=J.useState({columns:0,header:44,gap:10,margin:22}),ma=J.useRef(null),ha=J.useMemo(()=>{if(!gi)return[];if(!fe)return a.showGridCategories===!1?U.length>0?[{id:`all`,label:``,items:U,headerShown:!1}]:[]:y9(U,v9,e=>e.entry);let e=[];for(let t of U){let n=fe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[U,gi,fe,a.showGridCategories]);J.useLayoutEffect(()=>{let e=Ct.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:fa.margin;pa(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,ga]=J.useState(0);J.useEffect(()=>{let e=Ct.current;if(!e||hi!==`grid`)return;let t=new ResizeObserver(()=>ga(e=>e+1));return t.observe(e),()=>t.disconnect()},[hi]);let _a=J.useMemo(()=>{let e=a.gridSize,t=Math.max(1,fa.columns),{header:n,gap:r,margin:i}=fa,o=0;return{items:ha.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u=a.headerShown===!1?0:n,d={section:a,start:o,height:u+l};return o=d.start+d.height+(s===ha.length-1?0:i),d}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[ha,fa,a.gridSize]),va=J.useMemo(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=_a;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(ua.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(ua.line,0),l-1),d=c.section.headerShown===!1?0:i,f=c.start+(u>0?d+u*(n+r):0),p=[],m=320,h=0;for(let o=s;o<e.length&&m>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,m);if(d<=0)continue;let f=c.section.headerShown!==!1&&!(o===s&&u>0),g=Math.ceil(d/t);p.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:f}),h+=(f?i:0)+g*n+(g-1)*r,p.length>1&&(h+=a),m-=d}return{parts:p,top:f,height:h,total:o}},[_a,ua]),ya=J.useRef(null);J.useLayoutEffect(()=>{let e=Ct.current,t=ma.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=_C(_a,Math.max(0,r-e.clientHeight/2));da(e=>e.section===i.section&&e.line===i.line?e:i)},[_a.columns,_a.tile,_a.header,_a.gap,_a.margin]),J.useLayoutEffect(()=>{let e=ya.current,t=Ct.current,n=ma.current;if(ya.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[ua]);let ba=J.useRef(0),xa=J.useCallback(e=>{ba.current===0&&(ba.current=requestAnimationFrame(()=>{ba.current=0;let t=ma.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=va;if(r<a-2||r+i*1.5>a+o){let e=_C(_a,Math.max(0,r-i));da(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&tt?.()}))},[_a,va,tt]);J.useEffect(()=>()=>{vt(),ba.current!==0&&cancelAnimationFrame(ba.current)},[vt]);let Ca=J.useCallback(e=>{for(let t=0;t<_a.items.length;t++){let n=_a.items[t].section.items.findIndex(t=>z(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/_a.columns),i=_a.items[t].start+(r>0?_a.header+r*(_a.tile+_a.gap):0);return ya.current={top:i},da({section:t,line:r}),!0}return!1},[_a]),wa=J.useCallback(e=>{let t=e.filter(e=>U.some(t=>z(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=U.find(e=>z(e.entry.fullPath,n)),i=r?U.indexOf(r):-1,a=r&&W?.rowTops.get(r)!==void 0?W.rowTops.get(r):i*_i;return sn(new Set(t)),yt.current=n,hi===`list`&&ft.current&&i>=0?ft.current.scrollTo({top:Math.max(0,a-ft.current.clientHeight/2),behavior:`instant`}):Ca(n),!0},[W,U,_i,hi,Ca]);J.useEffect(()=>{let e=ct.current;e&&e.length!==0&&wa(e)&&(ct.current=null)},[wa]);let Ta=J.useRef(0);J.useEffect(()=>{et&&z(et.directory,e?.path??``)&&et.token!==Ta.current&&wa(et.paths)&&(Ta.current=et.token)},[et,e?.path,wa]),J.useEffect(()=>{ya.current=null,da({section:0,line:0}),Ct.current&&Ct.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),J.useEffect(()=>{ua.section<ha.length||(ya.current=null,da({section:0,line:0}),Ct.current&&Ct.current.scrollTo({top:0,behavior:`instant`}))},[ha.length,ua.section]);let eo=r.currentPath?`${r.query} ${+!!r.matchCase} ${+!!r.regex} ${hi} ${r.currentPath}`:``,to=J.useRef(``);J.useEffect(()=>{if(!r.currentPath)to.current=``;else if(to.current!==eo){if(hi===`list`){let e=U.find(e=>e.entry.fullPath===r.currentPath),t=ft.current;if(!e||!t)return;let n=W?.rowTops.get(e)??U.indexOf(e)*_i;(n<t.scrollTop||n+_i>t.scrollTop+t.clientHeight)&&Ea(t,Math.max(0,n-t.clientHeight/2)),to.current=eo}else fa.columns<=0||Ca(r.currentPath)&&(to.current=eo)}},[eo,r.currentPath,hi,W,U,_i,Ca,fa.columns]);let ro=F(e?.path??``),K=J.useMemo(()=>!ro&&U.some(e=>!e.entry.isDirectory&&hp(e.entry.name)),[ro,U]),io=Ci(o&&hi===`list`&&K),q=J.useMemo(()=>!ro&&(o||io.mounted)?U.filter(e=>!e.entry.isDirectory&&hp(e.entry.name)):[],[ro,U,o,io.mounted]),ao=q.length,oo=J.useMemo(()=>q.map(e=>e.entry.fullPath),[q]),so=J.useMemo(()=>q.slice(0,rn),[q,rn]),co=J.useMemo(()=>o||io.mounted?y9(so,_9,e=>e.entry):[],[so,o,io.mounted]),lo=J.useMemo(()=>co.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[co]),uo=oo.filter(e=>on.has(e)).length,fo=oo.length>0&&uo===oo.length,po=uo>0&&!fo;J.useEffect(()=>{an(mS),lt.current=null,window.clearTimeout(ut.current)},[e?.path]),J.useEffect(()=>{o&&hi===`list`||(bt.current=!1)},[o,hi]);let mo=J.useMemo(()=>U.map(e=>e.entry.fullPath),[U]),ho=J.useMemo(()=>gi?ha.flatMap(e=>e.items.map(e=>e.entry.fullPath)):W?W.items.flatMap(e=>e.kind===`row`?[e.row.entry.fullPath]:[]):mo,[mo,gi,ha,W]),go=J.useMemo(()=>[...new Set(mo)],[mo]),_o=go.length>0&&go.every(e=>on.has(e)),vo=on.size>0&&!_o,yo=!I||sr||(e?.entries.length??0)>=(e?.total??0),bo=e=>{if(Se)return;if(!yo){lt.current=e,I?.(),window.clearTimeout(ut.current),ut.current=window.setTimeout(()=>{lt.current&&(lt.current=null,sn(new Set(dn.current.map(e=>e.entry.fullPath))))},hS);return}let t=e===`rows`?mo:oo;window.clearTimeout(ut.current),lt.current=null,sn(new Set(t)),yt.current=t[0]??null};J.useEffect(()=>{let e=lt.current;if(!e||!yo)return;window.clearTimeout(ut.current),lt.current=null;let t=e===`rows`?U.map(e=>e.entry.fullPath):oo;sn(new Set(t)),yt.current=t[0]??null},[oo,U,yo]);let xo=()=>{Se||(_o?ts():bo(`rows`))},So=J.useCallback((e,t)=>{Se||e.length===0||(sn(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(yt.current=e[0]??null))},[Se]),Y=e?.path??``,Co=e?.archive?.isArchive===!0,wo=J.useCallback((e,t)=>{if(Se){yt.current=t,sn(new Set([t]));return}let n=e.ctrlKey||e.metaKey;sn(r=>{if(e.shiftKey&&yt.current!==null){let e=mo.indexOf(yt.current),i=mo.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(mo[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),yt.current=t,e}return yt.current=t,new Set([t])})},[mo,Se]),To=J.useCallback((e,t)=>{St.current=!1,wo(e,t)},[wo]),Eo=J.useCallback((e,t)=>{St.current=!0,wo(e,t)},[wo]),es=J.useCallback(e=>{Se?(yt.current=e,sn(new Set([e]))):(yt.current=e,sn(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[Se]),ts=J.useCallback(()=>{yt.current=null,St.current=!1,lt.current=null,window.clearTimeout(ut.current),sn(new Set)},[]);J.useEffect(()=>{if(Te===0||!Ce||Tn.current===Te||!e?.entries.some(e=>e.fullPath===Ce))return;Tn.current=Te,yt.current=Ce,sn(new Set([Ce])),Sn({path:Ce,value:no(Ce)});let t=U.findIndex(e=>e.entry.fullPath===Ce),n=ft.current;if(!(t<0||!n)){if(hi===`list`){let e=W?.rowTops.get(U[t])??t*_i;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Ce)}"]`)?.scrollIntoView({block:`nearest`})})}},[ft,hi,W,e,Ce,Te,_i,U]),J.useEffect(()=>{if(!xn)return;let e=U.findIndex(e=>e.entry.fullPath===xn.path),t=ft.current;if(!(e<0||!t)){if(hi===`list`){let n=W?.rowTops.get(U[e])??e*_i;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(xn.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[ft,hi,W,xn,_i,U]);let ns=J.useCallback(()=>pn(null),[]),rs=J.useCallback((e,t)=>{mg(it,e.fullPath)||(e.isDirectory?m(e.fullPath,Tg(t)):h?.(e.fullPath,Tg(t)))},[it,m,h]),is=J.useCallback((e,t,n)=>{mg(it,e.fullPath)||B({entry:e,x:t,y:n})},[it]),as=J.useRef(null),os=J.useCallback(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=on.has(n)?[...on]:[n];r.some(e=>mg(it,e))?e.preventDefault():p5(e,r,!0,t)},[it,on]),ss=J.useCallback(e=>{if(!a5(e.dataTransfer))return;e.preventDefault();let t=eC(e);as.current=t?.dataset.directory===`true`?t.dataset.path??Y:Y,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Y]),cs=J.useCallback(e=>{if(ge)return;let{paths:t,move:n}=c5(e),r=as.current===null?eC(e):null,i=as.current??(r?.dataset.directory===`true`?r.dataset.path??Y:Y);as.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,i,!e.ctrlKey&&n))},[Y,k,ge]),ls=J.useCallback((e,t)=>{if(e.preventDefault(),e.stopPropagation(),ge&&!Co||mg(it,t??Y)||!t&&!he||t&&mg(it,t))return;let n=V.current;t&&!n.has(t)&&sn(new Set([t])),t&&(yt.current=t);let r=t?n.has(t)?[...n]:[t]:[];pn({x:e.clientX,y:e.clientY,paths:r,background:!t}),th().then(ar,()=>ar(!1))},[he,Co,it,Y,ge]),us=J.useCallback(()=>w?.(),[w]),ds=(e,t)=>{yt.current=e,sn(new Set([e])),t&&Sn({path:e,value:no(e)}),us()},fs=hn&&Q.jsx(hv,{initialDirectory:Y,initialName:hn.name,onCancel:()=>gn(null),onCompress:async e=>{let t=await og(hn.paths,e);return t.cancelled?!0:!t.ok||!t.path?($(t.error??L(`could_not_create_the_archive`)),!1):(ds(t.path,!1),!0)}}),ps=_n&&Q.jsx(iy,{confirmLabel:L(`git_commit`),initial:``,onCancel:()=>vn(null),onConfirm:e=>{let t=_n;vn(null),n0(Y,e,t).then(e=>{e.ok?us():$(e.message??L(`git_operation_failed`))})},title:L(`git_commit_message`)}),ms=async(e,t=!1)=>{let n=e.filter(e=>!mg(it,e));if(n.length===0)return;let r=t;if(e.some(e=>cn(e)||F(e))){let t=[];for(let n of e){let e=cn(n),r=F(n);if(!e&&!r)t.push(n);else{if(dn.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){$(L(r?`the_file_could_not_be_copied`:`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(e?await g7(n):await a9(n))}catch(e){$(e instanceof Error?e.message:L(`the_file_could_not_be_copied`));return}}}n=t,r=!1}await Em(n,r)&&(ar(!0),E?.())},hs=async e=>{if(!e||mg(it,e))return;let t=await ch(e);t.cancelled||(t.ok?(ct.current=t.created,us(),se?.()):$(L(`nothing_on_the_clipboard_could_be_pasted_here`)))},gs=async(e,t=!1)=>{if(!Y)return;let n=e===null?await dh(Y,t):await hh(Y,e);!n.ok||n.path===null?$(n.error??L(`could_not_create_the_item`)):(yt.current=n.path,sn(new Set([n.path])),Sn({path:n.path,value:no(n.path)}),us())},_s=e=>{mg(it,e.fullPath)||(sn(new Set([e.fullPath])),yt.current=e.fullPath,Sn({path:e.fullPath,value:e.name}))},vs=J.useCallback(e=>Sn(t=>t&&{...t,value:e}),[]),ys=J.useCallback(()=>Sn(null),[]),bs=J.useCallback(async()=>{let e=Cn.current;if(Sn(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=dn.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||mg(it,e.path))return;let r=await uh(e.path,t);r.ok?(ts(),r.path&&T?.(e.path,r.path),us(),window.setTimeout(()=>us(),250)):$(r.error??L(`could_not_rename_the_entry`))},[it,ts,T,us,L]),xs=async(e,t=!1)=>{let n=e.filter(e=>!mg(it,e));if(n.length===0||(t||ce)&&!await Ss(n,t))return;let r=t,i=await lh(n,r);if(!i.ok&&i.needsPermanent){if(!await Ss(n,!0))return;r=!0,i=await lh(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Cs(n,r,i.running??[],!1))return;i=await lh(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Cs(n,r,i.running??[],!0);else if(i.ok)ts(),us();else{if(i.cancelled){us();return}$(i.error??L(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Ss=J.useCallback((e,t)=>new Promise(n=>bn({paths:e,permanent:t,resolve:n})),[]),Cs=J.useCallback((e,t,n,r)=>new Promise(i=>bn({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),ws=J.useCallback(e=>{bn(t=>(t?.resolve(e),null))},[]),Ts=J.useCallback(()=>St.current&&wt.current!==null,[]),Es=J.useCallback(()=>Ts()?lo:ho,[Ts,lo,ho]),ec=J.useCallback(e=>{let t=Ts(),n=t?wt.current:hi===`grid`?Ct.current:ft.current;if(!n||!t&&hi===`list`&&(e===`left`||e===`right`))return;let r=Es();if(r.length===0)return;let i=yt.current&&r.includes(yt.current)?yt.current:on.size===1?[...on][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,s=i?r.indexOf(i):-1,c=e===`left`?-1:1,l;(l=o?e===`left`||e===`right`?r[((s<0?c>0?-1:0:s)+c+r.length)%r.length]:rC(a,o.getBoundingClientRect(),e)?.dataset.path??(s>=0?r[s+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0])&&(sn(new Set([l])),yt.current=l,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(l)}"]`)?.scrollIntoView({block:`nearest`})}))},[Es,on,Ts,hi]);J.useEffect(()=>{if(!S||fn)return;let e=e=>{if(r_(e.target))return;En.current?.();let t=Eg(e),n=[...on],r=n.length===1?U.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),ec(t.slice(5));else if(t===`home`||t===`end`){let n=Es();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];sn(new Set([r])),yt.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else Sg(x,`copy`,t)&&i(()=>{n.length>0&&ms(n)}),!ge&&Sg(x,`duplicate`,t)&&i(()=>{n.length!==0&&Y&&rh(n,Y,!1).then(e=>{e.ok&&(e.created.length>0&&sn(new Set(e.created)),us())})}),!ge&&Sg(x,`cut`,t)&&i(()=>{n.length>0&&ms(n,!0)}),!ge&&Sg(x,`paste`,t)&&i(()=>void hs(Y)),!ge&&Sg(x,`delete`,t)&&i(()=>{n.length>0&&xs(n)}),!ge&&Sg(x,`deletePermanently`,t)&&i(()=>{n.length>0&&xs(n,!0)}),Sg(x,`selectAll`,t)&&i(()=>{bo(bt.current&&o&&oo.length>0?`previews`:`rows`)}),Sg(x,`invertSelection`,t)&&i(()=>{sn(new Set(mo.filter(e=>!on.has(e)))),yt.current=mo[0]??null}),!ge&&Sg(x,`rename`,t)&&r&&i(()=>void _s(r)),Sg(x,`open`,t)&&r&&!mg(it,r.fullPath)&&i(()=>{r.isDirectory?m(r.fullPath):h?.(r.fullPath)}),!ge&&Sg(x,`newFolder`,t)&&i(()=>void gs(null)),!ge&&Sg(x,`terminal`,t)&&i(()=>void xh(Y)),!ge&&Sg(x,`properties`,t)&&i(()=>void _h(n.length>0?n:Y?[Y]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[mo,it,ms,gs,Y,S,fn,m,h,Es,hs,oo,ge,xs,_s,U,on,x,o,ec]);let tc=yn?.running?Q.jsx(fy,{confirmLabel:yn.permanent?L(`delete`):L(`move`),message:yn.blocked?L(`programs_are_using_target_close_them_and_try_again`,{programs:yC(yn.programs),target:yn.paths.length===1?L(`this_item`):L(`count_items`,{count:yn.paths.length})}):L(`programs_are_using_target_continue`,{programs:yC(yn.programs),target:yn.paths.length===1?L(`this_item`):L(`count_items`,{count:yn.paths.length})}),onCancel:()=>ws(!1),onConfirm:yn.blocked?void 0:()=>ws(!0),programs:yn.programs??[]}):yn?Q.jsx(ty,{confirmLabel:yn.permanent?L(`delete`):L(`move`),danger:yn.permanent,message:yn.permanent?L(`permanently_delete_target_this_cannot_be_undone`,{target:yn.paths.length===1?L(`this_item`):L(`count_items`,{count:yn.paths.length})}):L(`move_target_to_the_recycle_bin`,{target:yn.paths.length===1?L(`this_item`):L(`count_items`,{count:yn.paths.length})}),onCancel:()=>ws(!1),onConfirm:()=>ws(!0),open:!0,title:yn.permanent?L(`delete_permanently`):L(`move_to_the_recycle_bin`)}):null,X=J.useMemo(()=>{if(!e||on.size===0)return null;let t=mo.find(e=>on.has(e));return t?U.find(e=>e.entry.fullPath===t)?.entry??null:null},[mo,e,U,on]),nc=J.useMemo(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:no(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:L(`type`),value:L(`folder`)},{label:L(`location`),value:e.parent??`—`},{label:L(`path`),value:e.path},{label:L(`size`),value:xt(t)},{label:L(`items`),value:en(L,n,`k_1_item`,`count_items`)},{label:L(`modified`),value:`—`},{label:L(`created`),value:`—`},{label:L(`attributes`),value:`—`}]}},[e,L]),rc=J.useMemo(()=>{if(!X||!e)return null;let t=X.isDirectory?e.folderSizes[X.name]:void 0,n=e.tags[X.name]??[],r=X.name.lastIndexOf(`.`),i=r>0&&r<X.name.length-1?X.name.slice(r+1).toUpperCase():`—`;return{name:X.name,path:X.fullPath,isDirectory:X.isDirectory,size:X.size,modified:X.modified,created:X.created,fields:[{label:L(`type`),value:C_(X.name,X.isDirectory,X.linkTarget,L)},...X.isDirectory&&e.repositories?.includes(X.name)?[{label:L(`git`),value:L(`git_repository`)}]:[],...X.isEncrypted?[{label:L(`encryption`),value:L(`password_required`)}]:[],{label:L(`extension`),value:X.isDirectory?`—`:i},{label:L(`location`),value:e.path},{label:L(`full_path`),value:X.fullPath},{label:L(`size`),value:X.isDirectory?t===void 0?`—`:xt(t):xt(X.size)},...X.isDirectory?[{label:L(`items`),value:`${e.counts[X.name]??`—`}`}]:[],{label:L(`modified`),value:b(X.modified),time:X.modified},{label:L(`created`),value:b(X.created),time:X.created},{label:L(`link_status`),value:X.linkTarget==null?X.linkCount>1?L(`hard_link`):`—`:X.linkValid?`ok`:L(`broken`)},...X.linkTarget?[{label:L(`target`),value:X.linkTarget}]:[],...X.linkCount>1?[{label:L(`links`),value:String(X.linkCount)}]:[],{label:L(`attributes`),value:[X.isHidden?L(`hidden`):``,X.isSystem?L(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:L(`tags`),value:n.join(`, `)}]:[]]}},[e,X,L]),ic=fn?.paths.length===1?fn.paths[0]:null,ac=ic?U.find(e=>e.entry.fullPath===ic)?.entry:void 0,oc=ac?{path:ac.fullPath,isDirectory:ac.isDirectory}:null,sc=J.useMemo(()=>{let e=new Map(U.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(fn?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[fn,U]),cc=rc??nc,lc=J.useRef(de);lc.current=de,J.useEffect(()=>{lc.current?.(cc)},[de,cc]);let uc=ue&&cc&&Q.jsx(x6,{info:cc,onWidth:nr,onWidthCommit:rr,platform:te,selectionNote:on.size>1?en(L,on.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:le,videoAutoplay:M,width:er}),dc=t=>{let n=t.entry.fullPath;return Q.jsx(nw,{busy:mg(it,n),current:sr&&n===r.currentPath,dim:sr&&t.ranges===null,height:_i,iconSize:a.iconSize,listPreviews:s,innerRef:st,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:ls,onOpen:rs,onRenameCancel:ys,onRenameChange:vs,onRenameCommit:bs,onSelect:To,onTagEdit:is,onToggle:es,openOnSingleClick:y,renaming:xn?.path===n?{value:xn.value}:null,row:t,selected:on.has(n),showCheckboxes:v,showTarget:lr,template:dr,visible:cr},`row:${t.key}`)};return n&&!e?Q.jsx(vT,{children:Q.jsx(oC,{error:n,t:L})}):!e&&!t?Q.jsx(gT,{children:Q.jsx(_T,{children:L(`nothing_selected`)})}):hi===`grid`?Q.jsxs(dw,{onPointerDown:N,children:[Q.jsxs(fw,{children:[Q.jsxs(p,{ref:Ct,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||ts()},onContextMenu:e=>ls(e),onDragOver:ss,onDragStart:os,onDrop:cs,onScroll:e=>{let t=e.currentTarget;pe?.(t),xa(t)},children:[U.length>0&&(v||d)&&Q.jsxs(nt,{children:[v&&Q.jsxs(Q.Fragment,{children:[Q.jsx(i,{$checked:!Se&&_o,$partial:!Se&&vo,"aria-label":L(_o?`select_none`:`select_all`),disabled:Se,onClick:e=>{e.stopPropagation(),xo()},title:L(_o?`select_none`:`select_all`),type:`button`,children:_o?Q.jsx(Tt,{size:10}):vo?Q.jsx(ht,{}):null}),Q.jsx(`span`,{children:L(_o?`select_none`:`select_all`)})]}),d&&Q.jsx(mb,{descending:a.sortDescending,onChange:u,onToggle:()=>u(a.sort),options:pb,sort:a.sort})]}),mi?Q.jsx(nn,{$size:a.gridSize,children:Q.jsx(wC,{size:a.gridSize})}):Q.jsxs(`div`,{ref:ma,children:[Q.jsx(gw,{"aria-hidden":`true`,style:{height:va.top}}),Q.jsx(ew,{busyPaths:it,counts:e?.counts,currentPath:sr?r.currentPath:null,groups:va.parts,gridSize:a.gridSize,innerRef:st,onContextMenu:ls,onOpen:m,onOpenFile:h,onRenameCancel:ys,onRenameChange:vs,onRenameCommit:bs,onSelect:To,onToggle:es,onTogglePaths:Se?void 0:So,openOnSingleClick:y,renaming:xn,searching:sr,selected:on,showCheckboxes:v,showTarget:lr,textTiles:!fe&&!ro}),Q.jsx(gw,{"aria-hidden":`true`,style:{height:Math.max(0,va.total-va.top-va.height)}})]}),!t&&!pi&&e&&U.length===0&&(n?Q.jsx(vT,{children:Q.jsx(oC,{error:n,t:L})}):Q.jsx(hT,{children:Q.jsx(_T,{children:sr&&r.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`)})})),me]}),fn&&Q.jsx(tv,{canPaste:ir,directory:Y,archiveCapabilities:e?.archive,platform:te,allowCompression:!0,menu:fn,onAddToTray:ee,onAddFavorite:A,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onExtractArchiveEntries:ie,onOpenAsArchive:ae,onAddToStartMenu:oe,onArchiveCreated:ds,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:us,onGitCommit:vn,onClose:ns,onCompressTo:(e,t)=>gn({paths:e,name:t}),onCopy:ms,onCreateFile:e=>void gs(e),onCreateFolder:e=>void gs(null,e),onDelete:xs,onOpen:m,onOpenFile:h,onPaste:hs,onRefresh:us,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&_s(t)},shortcuts:x,target:oc,targets:sc}),fs,ps,tc]}),uc]}):Q.jsxs(dw,{onPointerDown:N,children:[Q.jsxs(fw,{children:[Q.jsxs(pw,{"data-scrollbar":`none`,onScroll:e=>{ft.current&&ft.current.scrollLeft!==e.currentTarget.scrollLeft&&(ft.current.scrollLeft=e.currentTarget.scrollLeft)},ref:dt,style:{gridTemplateColumns:dr},children:[Q.jsxs(ow,{ref:pr,children:[v&&Q.jsx(i,{$checked:!Se&&_o,$partial:!Se&&vo,"aria-label":L(_o?`select_none`:`select_all`),disabled:Se,onClick:e=>{e.stopPropagation(),xo()},title:L(_o?`select_none`:`select_all`),type:`button`,children:_o?Q.jsx(Tt,{size:10}):vo?Q.jsx(ht,{}):null}),Q.jsxs(mw,{onClick:()=>u(`name`),type:`button`,children:[L(`name`),nC(a,`name`)]}),Q.jsx(cw,{"aria-label":L(`resize_column`),onDoubleClick:()=>cr[0]&&_r(cr[0].id),onPointerDown:hr,role:`separator`})]}),cr.map((e,t)=>Q.jsxs(sw,{children:[Q.jsxs(mw,{onClick:()=>u(e.id),type:`button`,children:[L(e.label),nC(a,e.id)]}),t<cr.length-1&&Q.jsx(cw,{"aria-label":L(`resize_column`),onDoubleClick:()=>_r(e.id),onPointerDown:e=>gr(e,t),role:`separator`})]},e.id))]}),Q.jsxs(hw,{onClick:e=>{e.target===e.currentTarget&&ts()},onContextMenu:e=>ls(e),onDragOver:ss,onDragStart:os,onDrop:cs,onScroll:e=>{let t=e.currentTarget;dt.current&&dt.current.scrollLeft!==t.scrollLeft&&(dt.current.scrollLeft=t.scrollLeft),mt.current=t,pt.current===0&&(pt.current=requestAnimationFrame(()=>{pt.current=0;let e=mt.current;if(!e||e!==ft.current)return;let t=R.current;_t(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:ft,children:[mi?Q.jsx(SC,{template:dr,columns:cr.length}):Q.jsxs(Q.Fragment,{children:[ra>0&&Q.jsx(`div`,{style:{height:W?sa(ra):ra*_i}}),W?Array.from({length:Math.max(0,ia-ra)},(e,t)=>{let n=ra+t,r=W.items[n];return r?r.kind===`header`?Q.jsx(EC,{items:r.items,label:r.label,onTogglePaths:Se?void 0:So,selected:on,showCheckboxes:v},r.key):dc(r.row):Q.jsx(CC,{height:_i},`pending:${n}`)}):oa.map(dc),ca>0&&Array.from({length:ca},(e,t)=>Q.jsx(CC,{height:_i},`pending:${t}`)),ia<ea&&Q.jsx(`div`,{style:{height:W?sa(ea)-sa(ia):(Si-ia)*_i}})]}),!t&&!pi&&e&&U.length===0&&(n?Q.jsx(vT,{children:Q.jsx(oC,{error:n,t:L})}):Q.jsx(gT,{children:Q.jsx(_T,{children:sr&&r.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`)})}))]}),io.mounted&&q.length>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(ye,{$open:io.expanded,onDoubleClick:tn.reset,onPointerDown:tn.onPointerDown,onPointerMove:tn.onPointerMove,onPointerUp:tn.onPointerUp,title:L(`drag_to_resize_double_click_to_reset`)}),Q.jsxs(we,{$dragging:tn.dragging,$open:io.expanded,"data-preview-strip":``,"data-strip-dragging":tn.dragging?``:void 0,"data-strip-motion":io.animating?``:void 0,onPointerEnter:()=>{bt.current=!0},onPointerLeave:()=>{bt.current=!1},onTransitionEnd:io.onTransitionEnd,style:{height:io.expanded?tn.height:0},children:[Q.jsxs(D,{children:[v&&!Se&&oo.length>0&&Q.jsx(i,{$checked:fo,$partial:po,"aria-label":L(fo?`select_none`:`select_all`),disabled:Se,onClick:e=>{e.stopPropagation(),fo?(lt.current=null,So(oo,!1)):bo(`previews`)},title:L(fo?`select_none`:`select_all`),type:`button`,children:fo?Q.jsx(Tt,{size:10}):po?Q.jsx(ht,{}):null}),L(`preview`),Q.jsx(at,{children:ao>rn?`${so.length} / ${ao}`:ao})]}),Q.jsx(p,{ref:wt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||ts()},onContextMenu:e=>ls(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||an(e=>e<ao?Math.min(ao,e+mS):e)},children:Q.jsx(ew,{busyPaths:it,counts:e?.counts,currentPath:sr?r.currentPath:null,groups:co,gridSize:a.gridSize,onContextMenu:ls,onOpen:m,onOpenFile:h,onSelect:Eo,onToggle:es,onTogglePaths:Se?void 0:So,openOnSingleClick:y,searching:sr,selected:on,showCheckboxes:v,showTarget:lr,textTiles:!1})})]})]}),Et&&e&&Q.jsx(_x,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>f?.(Et.entry.name,e,t),onClose:()=>B(null),tags:e.tags[Et.entry.name]??[],x:Et.x,y:Et.y}),fn&&Q.jsx(tv,{canPaste:ir,directory:Y,archiveCapabilities:e?.archive,platform:te,allowCompression:!0,menu:fn,onAddToTray:ee,onAddFavorite:A,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onExtractArchiveEntries:ie,onOpenAsArchive:ae,onAddToStartMenu:oe,onArchiveCreated:ds,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:us,onGitCommit:vn,onClose:ns,onCompressTo:(e,t)=>gn({paths:e,name:t}),onCopy:ms,onCreateFile:e=>void gs(e),onCreateFolder:e=>void gs(null,e),onDelete:xs,onOpen:m,onOpenExternally:_,onOpenFile:h,onSelectEntry:g,onPaste:hs,onRefresh:us,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&_s(t)},shortcuts:x,target:oc,targets:sc}),fs,ps,tc]}),uc]})}function nC(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function rC(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function iC(e,t){return e(t===`extract`?`extracting_in_place`:t===`move`?`moving`:`deleting`)}function aC(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);if(t===`extract`)return e(`this_archive_is_being_extracted_in_place_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function oC({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return Q.jsxs(yT,{role:`alert`,children:[Q.jsx(bT,{children:t(`could_not_open_this_folder`)}),Q.jsx(xT,{children:n.trim()}),i.length>0&&Q.jsx(ST,{children:i})]})}function sC(e,t,n,r,i){switch(e){case`type`:return C_(t.name,t.isDirectory,t.linkTarget,i);case`size`:return bC(t,n);case`modified`:return b(t.modified);case`created`:return b(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function cC(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function lC(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(cC(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function uC(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function dC(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function fC(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(cC(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${dC(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${dC(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function pC(e,t){return`${e(`git_changes_inside`)}
${fC(e,t)}`}function mC({name:e,ranges:t}){if(!t||t.length===0)return Q.jsx(Q.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push(Q.jsx(mT,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),Q.jsx(Q.Fragment,{children:n})}var hC=new Map;function gC(e){let t=hC.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},hC.set(e,t)}return t}function _C(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function vC(e,t,n){let r=gC(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function yC(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function bC(e,t){if(!e.isDirectory)return xt(e.size);let n=t[e.name];return n===void 0?`—`:xt(n)}function xC({entry:e,size:t=18,preview:n=!1}){let r=G(),i=J.useRef(null),[a,o]=J.useState(!1),s=t>32||gs(e.fullPath)?`0px`:`250px`;J.useEffect(()=>{if(a)return;let e=i.current;if(e){if(!(`IntersectionObserver`in window))o(!0);else return function(e,t,n){return vC(e,e=>{e&&t()},n)}(e,()=>o(!0),s)}},[a,s]);let c=vs(a?e.fullPath:null,e.isDirectory,t>32),l=bs(e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null),u=n&&!e.isDirectory&&hp(e.name),d=cc(u&&a?e.fullPath:null,Math.min(256,Math.max(48,Math.ceil(t*2))),e.modified,+!a),[f,p]=J.useState(null),m=u&&d!==null&&f!==d?d:null;return Q.jsxs(rw,{$size:t,ref:i,children:[m?Q.jsx(iw,{alt:``,decoding:`async`,onError:()=>p(m),src:m}):e.iconSource?.startsWith(`icon:`)?Q.jsx(x_,{name:e.iconSource.slice(5),size:t}):l?Q.jsx(`img`,{alt:``,height:t,src:l,width:t}):c?Q.jsx(`img`,{alt:``,height:t,src:c,width:t}):e.isDirectory?Q.jsx(da,{size:t}):Q.jsx(x_,{name:b_(e.name),size:t}),e.isEncrypted&&Q.jsx(aw,{title:r(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:Q.jsx(bt,{size:Math.max(8,Math.round(t*.52))})})]})}function SC({template:e,columns:t}){return Q.jsx(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>Q.jsxs(_w,{style:{gridTemplateColumns:e},children:[Q.jsxs(Sw,{children:[Q.jsx(yw,{style:{flexShrink:0,height:18,width:18}}),Q.jsx(yw,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>Q.jsx(yw,{style:{width:t%2==0?44:92}},t))]},r))})}function CC({height:e}){return Q.jsxs(vw,{style:{height:e},children:[Q.jsx(yw,{style:{flexShrink:0,height:18,width:18}}),Q.jsx(yw,{style:{width:`34%`}})]})}function wC({size:e}){return Q.jsx(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>Q.jsxs(ce,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[Q.jsx(K,{children:Q.jsx(yw,{style:{height:e,width:e}})}),Q.jsx(he,{children:Q.jsx(yw,{style:{height:9,width:`${t}%`}})})]},n))})}var TC=J.memo(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:u,openOnSingleClick:d,textTiles:f,renaming:p,onRenameChange:m,onRenameCommit:g,onRenameCancel:_,onSelect:v,onToggle:y,onContextMenu:b,onOpen:x,onOpenFile:S}){let C=G(),w=h_(),T=!F(e.entry.fullPath)&&!e.entry.isDirectory&&hp(e.entry.name),E=f&&!e.entry.isDirectory&&!T&&!t&&!p&&function(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||p2.has(e.slice(t+1).toLowerCase())}(e.entry.name),D=T||E,O=J.useRef(null),[k,ee]=J.useState(!1),[te,A]=J.useState(!1);J.useEffect(()=>{let e=O.current;if(!e)return;if(!(`IntersectionObserver`in window)){ee(!0),A(D);return}let t=vC(e,ee,`300px`),n=D?vC(e,A,`0px`):null;return D||A(!1),()=>{t(),n?.()}},[D]);let j=cc(T&&k?e.entry.fullPath:null,192,e.entry.modified,+!te),ne=f2(E&&k?e.entry.fullPath:null,e.entry.modified,+!te),re=ne?h2(ne):``,[ae,oe]=J.useState(null),[se,le]=J.useState(null);J.useEffect(()=>{k||(oe(null),le(null))},[k]);let M=T?j:null,ue=M!==null&&ae!==M&&se===M,de=e.entry.fullPath,N=n=>{t||(e.entry.isDirectory?x(de,Tg(n)):S?.(de,Tg(n)))};return Q.jsxs(ce,{$busy:t!==null,$current:n,$dim:r,$image:ue,$selected:c,onClick:e=>{v(e,de),d&&N(e)},onContextMenu:e=>b(e,de),onDoubleClick:e=>{d||N(e)},ref:e=>{O.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":de,draggable:!p&&!t,children:[u&&Q.jsx(lw,{$checked:c,onClick:e=>{e.stopPropagation(),y(de)},onDoubleClick:e=>e.stopPropagation(),title:C(c?`deselect`:`select`),type:`button`,children:c&&Q.jsx(Tt,{size:10})}),Q.jsxs(K,{children:[M!==null&&ae!==M&&Q.jsx(ie,{$shown:ue,alt:``,decoding:`async`,onError:()=>oe(M),onLoad:()=>le(M),src:M}),!ue&&re.length>0&&Q.jsx(Ct,{children:re}),!ue&&re.length===0&&Q.jsx(dt,{children:e.place&&w.useIcons?Q.jsx(n8,{place:e.place,size:i}):Q.jsx(xC,{entry:e.entry,size:i})}),e.git&&Q.jsx(nT,{code:e.git,mark:!0,title:e.entry.isDirectory?pC(C,e.git):fC(C,e.git)}),e.repository&&Q.jsx(Tw,{title:C(`git_repository`),children:Q.jsx(fi,{size:9})})]}),Q.jsxs(uw,{children:[p?Q.jsx(tw,{onCancel:()=>_?.(),onChange:e=>m?.(e),onCommit:()=>g?.(),value:p.value}):Q.jsx(Et,{$broken:e.entry.linkValid===!1,children:Q.jsx(mC,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&Q.jsxs(cr,{tone:`amber`,title:C(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[Q.jsx(bt,{size:9}),C(`encrypted`)]}),t&&Q.jsxs(cr,{gap:4,tone:`danger`,title:aC(C,t),children:[Q.jsx(ww,{}),iC(C,t)]}),Q.jsx(ni,{enabled:k,path:de}),e.cut&&Q.jsxs(oT,{tone:`accent`,title:C(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[Q.jsx(ut,{size:9}),C(`cut`)]}),Q.jsx(l,{children:e.entry.isDirectory?a===void 0?C_(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C):C(`type_count_items`,{type:C_(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),count:a}):C(`type_size`,{type:C_(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),size:xt(e.entry.size)})}),o&&e.entry.linkTarget&&Q.jsxs(cT,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[Q.jsx(h,{size:9}),Q.jsx(`span`,{children:e.entry.linkTarget})]})]})]})});function EC({label:e,items:t,selected:n,showCheckboxes:r,onTogglePaths:a}){let o=G(),s=t.map(e=>e.entry.fullPath),c=s.length>0&&s.every(e=>n.has(e)),l=!c&&s.some(e=>n.has(e));return Q.jsxs(bw,{children:[r&&a&&s.length>0&&Q.jsx(i,{$checked:c,$partial:l,"aria-label":o(c?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),a(s,!c)},title:o(c?`select_none`:`select_all`),type:`button`,children:c?Q.jsx(Tt,{size:10}):l?Q.jsx(ht,{}):null}),o(e),Q.jsx(va,{children:s.length}),Q.jsx(S,{})]})}function ew({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:a,searching:o,currentPath:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,textTiles:f,renaming:p,onSelect:m,onToggle:h,onTogglePaths:g,onContextMenu:_,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:C,onRenameCancel:w}){let T=G();return Q.jsx(Q.Fragment,{children:t.map(t=>{let E=t.items.map(e=>e.entry.fullPath),D=E.filter(e=>l.has(e)).length,O=E.length>0&&D===E.length,k=D>0&&!O,ee=t.total!==void 0&&t.items.length<t.total;return Q.jsxs(v,{children:[t.headerShown!==!1&&Q.jsxs(yt,{children:[u&&g&&!ee&&E.length>0&&Q.jsx(i,{$checked:O,$partial:k,"aria-label":T(O?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),g(E,!O)},title:T(O?`select_none`:`select_all`),type:`button`,children:O?Q.jsx(Tt,{size:10}):k?Q.jsx(ht,{}):null}),T(t.label),Q.jsx(va,{children:t.total??t.items.length}),Q.jsx(S,{})]}),Q.jsx(nn,{$size:n,children:t.items.map(t=>Q.jsx(TC,{busy:mg(e,t.entry.fullPath),current:o&&t.entry.fullPath===s,dim:o&&t.ranges===null,iconSize:A(n),innerRef:c,itemCount:r?.[t.entry.name],onContextMenu:_,onOpen:y,onOpenFile:b,onSelect:m,onToggle:h,openOnSingleClick:d,onRenameCancel:w,onRenameChange:x,onRenameCommit:C,renaming:p?.path===t.entry.fullPath?p:null,row:t,selected:l.has(t.entry.fullPath),showCheckboxes:u,showTarget:a,textTiles:f},t.key))})]},t.id)})})}function tw({value:e,onChange:t,onCommit:n,onCancel:r}){let i=J.useRef(null);return J.useEffect(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),Q.jsx(sT,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var nw=J.memo(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,listPreviews:l,height:u,template:d,visible:f,folderSizes:p,counts:m,tagColors:g,innerRef:_,renaming:v,onSelect:y,onToggle:b,onContextMenu:x,onOpen:S,onTagEdit:C,onRenameChange:w,onRenameCommit:T,onRenameCancel:E}){let D=G(),O=h_(),k=e.entry.fullPath,ee=J.useRef(null),[te,A]=J.useState(!1);J.useEffect(()=>{let e=ee.current;if(e){if(!(`IntersectionObserver`in window))A(!0);else return vC(e,A,`300px`)}},[]);let j=J.useCallback(e=>{ee.current=e,n&&_&&(_.current=e)},[n,_]);return Q.jsxs(xw,{$busy:t!==null,$current:n,$dim:r,$height:u,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{y(n,k),s&&!t&&S(e.entry,n)},onContextMenu:e=>x(e,k),onDoubleClick:n=>{!s&&!t&&S(e.entry,n)},ref:j,style:{gridTemplateColumns:d},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":k,draggable:!v&&!t,children:[Q.jsxs(Sw,{children:[a&&Q.jsx(wr,{$checked:i,onClick:e=>{e.stopPropagation(),b(k)},onDoubleClick:e=>e.stopPropagation(),title:D(i?`deselect`:`select`),type:`button`,children:i&&Q.jsx(Tt,{size:10})}),e.place&&O.useIcons?Q.jsx(rw,{children:Q.jsx(n8,{place:e.place,size:c})}):Q.jsx(xC,{entry:e.entry,preview:l,size:c}),v?Q.jsx(tw,{onCancel:E,onChange:w,onCommit:T,value:v.value}):Q.jsx(Cw,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:Q.jsx(mC,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&Q.jsxs(cr,{tone:`amber`,title:D(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[Q.jsx(bt,{size:9}),D(`encrypted`)]}),t&&Q.jsxs(cr,{gap:4,tone:`danger`,title:aC(D,t),children:[Q.jsx(ww,{}),iC(D,t)]}),Q.jsx(ni,{enabled:te,path:k}),e.git&&Q.jsx(nT,{code:e.git,title:e.entry.isDirectory?pC(D,e.git):fC(D,e.git)}),e.repository&&Q.jsxs(cr,{tone:`violet`,title:D(`git_repository`),children:[Q.jsx(fi,{size:9}),D(`git`)]}),e.cut&&Q.jsxs(oT,{tone:`accent`,title:D(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[Q.jsx(ut,{size:9}),D(`cut`)]}),o&&e.entry.linkTarget&&Q.jsxs(cT,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[Q.jsx(h,{size:9}),Q.jsx(`span`,{children:e.entry.linkTarget})]})]}),f.map(t=>Q.jsx(lT,{children:t.id===`tags`?Q.jsx(uT,{onClick:t=>{t.stopPropagation(),C(e.entry,t.clientX,t.clientY)},title:D(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map((e,t)=>{let n=g?.[e]??`#64748b`;return Q.jsx(dT,{$color:n,$ink:gx(n),children:e},`${e}:${t}`)}):Q.jsx(fT,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?Q.jsx(pT,{children:D(`broken`)}):t.id===`modified`?Q.jsx(r1,{value:e.entry.modified}):t.id===`created`?Q.jsx(r1,{value:e.entry.created}):sC(t.id,e.entry,p,m,D)},t.id))]})}),rw=H.span`
    position: relative;
    display: grid;
    place-items: center;
    width: ${({$size:e=18})=>e}px;
    height: ${({$size:e=18})=>e}px;
    flex-shrink: 0;

    svg {
        color: var(--text-muted);
    }

    img {
        display: block;
    }
`,iw=H.img`
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: var(--radius-sm);
`,aw=H.span`
    position: absolute;
    right: -4px;
    bottom: -4px;
    display: grid;
    place-items: center;
    width: 14px;
    height: 14px;
    border: 1px solid var(--bg-primary);
    border-radius: 50%;
    background: #fbbf24;
    color: #1f2937;

    svg {
        color: inherit;
        stroke-width: 2.4;
    }
`,ow=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,sw=H.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,cw=H.span`
    position: absolute;
    top: -10px;
    right: -13px;
    bottom: -10px;
    width: 10px;
    z-index: 2;
    cursor: col-resize;
    touch-action: none;

    &::after {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        left: 4px;
        width: 1px;
        background: transparent;
        transition: background 120ms ease;
    }

    &:hover::after,
    &:active::after {
        background: rgba(var(--accent-rgb), 0.75);
    }
`,lw=H(wr)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,uw=H(he)`
    user-select: none;
`,dw=H.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,fw=H.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,pw=H.div`
    display: grid;
    gap: 16px;
    padding: 10px 22px;
    border-bottom: 1px solid var(--border-color);
    font-size: 11px;
    min-width: 0;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        height: 0;
    }

    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,mw=H.button`
    display: flex;
    align-items: center;
    min-width: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    cursor: pointer;
    transition: color 120ms ease;

    &:hover {
        color: var(--text-primary);
    }
`,hw=H.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,gw=H.div`
    flex: none;
`,_w=H.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,vw=H.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,yw=H.span`
    display: block;
    height: 9px;
    border-radius: 4px;
    background: var(--border-color);
    animation: yafm-bone 1.25s ease-in-out infinite;

    @keyframes yafm-bone {
        0%, 100% {
            opacity: 0.3;
        }
        50% {
            opacity: 0.7;
        }
    }
`,bw=H(yt)`
    height: ${CS}px;
    margin: 0;
    padding: 0 12px;
    box-sizing: border-box;
    flex-shrink: 0;
`,xw=H.div`
    display: grid;
    gap: 16px;
    align-items: center;
    height: ${({$height:e})=>e}px;
    padding: 9px 12px;
    border: 1px solid ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.35)`:`transparent`};
    border-radius: var(--radius-md);
    background: ${({$current:e,$selected:t})=>e?`rgba(var(--accent-rgb), 0.14)`:t?`rgba(var(--accent-rgb), 0.09)`:`transparent`};
    box-shadow: ${({$current:e})=>e?`inset 3px 0 0 var(--accent-primary)`:`none`};
    font-size: 13px;
    color: var(--text-secondary);
    opacity: ${({$hidden:e,$dim:t,$busy:n})=>n?.55:t?.3:e?.55:1};
    cursor: default;
    user-select: none;
    overflow: hidden;
    transition: background 110ms ease, border-color 110ms ease, opacity 110ms ease, color 110ms ease, box-shadow 110ms ease;

    &:hover {
        background: var(--bg-card-hover);
        border-color: var(--border-color);
        color: var(--text-primary);
    }
`,Sw=H.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Cw=H.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function ww(){return Q.jsx(Si,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Tw=H.span`
    position: absolute;
    left: 5px;
    bottom: 5px;
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    border: 1px solid var(--bg-primary);
    border-radius: 50%;
    background: #a78bfa;
    color: #1f2937;
    pointer-events: none;

    svg {
        color: inherit;
        stroke-width: 2.4;
    }
`;function Ew(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function eT(e){return`color-mix(in srgb, ${Ew(e)} 62%, var(--text-primary))`}function tT(e,t){return`color-mix(in srgb, ${Ew(e)} ${t}%, transparent)`}function nT({code:e,title:t,mark:n=!1}){let r=n?aT:iT;return Q.jsx(rT,{$mark:n,title:t,children:lC(e).map(t=>Q.jsx(r,{$tone:uC(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var rT=H.span`
    display: inline-flex;
    align-items: center;
    gap: 3px;
    flex-shrink: 0;

    ${({$mark:e})=>e&&`
        position: absolute;
        top: 5px;
        right: 5px;
        pointer-events: none;
    `}
`,iT=H.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>tT(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>tT(e,12)};
    color: ${({$tone:e})=>eT(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,aT=H.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>tT(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>tT(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>eT(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,oT=H(cr)`
    opacity: 0.85;
`,sT=H.input`
    flex: 1;
    min-width: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-focus);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    /* The row around it refuses selection, and an editor the user cannot select in is broken; the
       field asks for its text back so a name can still be picked apart while it is being edited. */
    user-select: text;
    /* The border and the padding make the box six pixels taller than the line it edits. Pulling
       them back out of the flow keeps the text on the very line the name was on, instead of the
       grid sizing its row by the taller box and pushing the whole line down. */
    margin-block: -3px;
    outline: none;
`,cT=H.span`
    display: inline-flex;
    flex: ${({$block:e})=>e?`0 0 auto`:`0 1 auto`};
    align-items: center;
    gap: 4px;
    overflow: hidden;
    min-width: 0;
    max-width: 100%;
    width: ${({$block:e})=>e?`100%`:`auto`};
    padding: 1px 7px;
    border: 1px solid ${({$broken:e})=>e?`rgba(248, 113, 113, 0.45)`:`rgba(var(--accent-rgb), 0.35)`};
    border-radius: 999px;
    background: ${({$broken:e})=>e?`rgba(248, 113, 113, 0.12)`:`rgba(var(--accent-rgb), 0.12)`};
    color: ${({$broken:e})=>e?`#f87171`:`var(--accent-primary)`};
    font-family: var(--font-mono);
    font-size: ${({$block:e})=>e?`9px`:`10px`};
    white-space: nowrap;

    svg {
        flex-shrink: 0;
        opacity: 0.85;
    }

    span {
        overflow: hidden;
        min-width: 0;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`,lT=H.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,uT=H.button`
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 3px;
    width: 100%;
    max-height: 100%;
    overflow: hidden;
    padding: 2px 4px;
    border: 1px dashed transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    text-align: left;
    cursor: pointer;
    transition: border-color 120ms ease, background 120ms ease;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
    }
`,dT=H.span`
    max-width: 100%;
    padding: 2px 8px;
    overflow: hidden;
    border-radius: 999px;
    background: ${({$color:e})=>e};
    color: ${({$ink:e})=>e};
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.5;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fT=H.span`
    color: var(--text-muted);
    font-size: 11px;
`,pT=H.span`
    color: #fca5a5;
`,mT=H.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,hT=H.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,gT=H.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,_T=H.p`
    font-size: 13px;
    color: var(--text-muted);
`,vT=H.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,yT=H.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    ${er}
    width: fit-content;
    max-width: min(560px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 22px 20px;
    border-color: rgba(248, 113, 113, 0.28);
    text-align: center;
    cursor: text;
    user-select: text;
`,bT=H.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,xT=H.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,ST=H.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`,CT=50,wT=160;function TT({git:e}){let t=G(),n=J.useRef(null),r=J.useRef(null),i=J.useRef(0),a=J.useRef(!1),[o,s]=J.useState(!1),[c,l]=J.useState(null),[u,d]=J.useState([]),[f,p]=J.useState(!1),[m,h]=J.useState(!1),[g,_]=J.useState(null),v=e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`,y=e.detached?t(`git_detached`):e.branch||t(`git`),b=J.useCallback(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await w1(e,n,CT);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),x=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,b(e.root,0,!0))},S=J.useCallback(()=>s(!1),[]),C=J.useCallback(()=>{f&&!a.current&&b(e.root,u.length,!1)},[u.length,e.root,f,b]);bn(n,S,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),J.useEffect(()=>{s(!1)},[e.root]),J.useEffect(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&C()},[o,u.length,f,m,C]);let w=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return Q.jsxs(Q.Fragment,{children:[Q.jsxs(iE,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?S():x(),ref:n,title:[y,w,e.changed>0?en(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[Q.jsx(fi,{size:11}),Q.jsx(aE,{children:y}),v===`synced`&&Q.jsx(sE,{$state:`synced`,title:t(`git_synced`),children:Q.jsx(Tt,{size:9})}),v===`pending`&&Q.jsxs(Q.Fragment,{children:[e.ahead>0&&Q.jsxs(sE,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&Q.jsxs(sE,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&Q.jsx(oE,{title:t(`git_no_upstream`)}),e.changed>0&&Q.jsx(cE,{children:e.changed})]}),o&&c&&d0.createPortal(Q.jsxs(lE,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[Q.jsxs(uE,{children:[Q.jsxs(gr,{children:[Q.jsx(fi,{size:12}),t(`git`)]}),Q.jsx(dr,{"aria-label":t(`close`),onClick:S,title:t(`close`),type:`button`,children:Q.jsx(gn,{size:10})})]}),Q.jsx(dE,{title:e.root,children:e.root}),Q.jsxs(fE,{children:[Q.jsxs(pE,{title:y,children:[Q.jsx(fi,{size:10}),y]}),e.upstream&&Q.jsxs(mE,{children:[`→ `,e.upstream]}),Q.jsxs(hE,{$state:v,children:[v===`synced`&&Q.jsx(Tt,{size:9}),w]})]}),e.changed>0&&Q.jsxs(gE,{children:[Q.jsx(_E,{}),en(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),Q.jsxs(vE,{children:[t(`commits`),u.length>0&&Q.jsxs(yE,{children:[u.length,f?`+`:``]})]}),Q.jsxs(bE,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-wT&&C()},ref:r,children:[u.length===0&&!g&&Q.jsx(rD,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>Q.jsx(ET,{commit:e},e.hash)),m&&u.length>0&&Q.jsx(oD,{children:t(`git_loading_commits`)}),g&&Q.jsxs(iD,{children:[Q.jsx(`span`,{children:g}),Q.jsx(aD,{onClick:()=>void b(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function ET({commit:e}){let t=(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean),n=t.slice(0,2);return Q.jsxs(xE,{children:[Q.jsxs(SE,{children:[Q.jsx(CE,{title:e.hash,children:e.short}),Q.jsx(wE,{title:e.subject,children:e.subject})]}),Q.jsxs(TE,{children:[Q.jsx(`span`,{children:e.author}),Q.jsx(EE,{children:`·`}),Q.jsx(r1,{value:Date.parse(e.date)}),n.length>0&&Q.jsxs(eD,{children:[n.map(e=>Q.jsx(tD,{title:e,children:e},e)),t.length>n.length&&Q.jsxs(nD,{children:[`+`,t.length-n.length]})]})]})]})}function eE(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function tE(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var nE=`#58c982`,rE=`#e7b341`,iE=H.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?tE(nE,50):tE(rE,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?tE(nE,10):tE(rE,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>eE(e===`synced`?nE:rE)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?tE(nE,70):tE(rE,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,aE=H.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,oE=H.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${eE(rE)};
`,sE=H.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>eE(e===`synced`?nE:rE)};
`,cE=H.span`
    flex-shrink: 0;
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.20);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,lE=H(di)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,uE=H(yi)`
    gap: 10px;
    padding: 10px 12px;
`,dE=H.div`
    overflow: hidden;
    flex-shrink: 0;
    padding: 7px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fE=H.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,pE=H.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    max-width: 190px;
    padding: 1px 7px;
    border: 1px solid rgba(var(--accent-rgb), 0.25);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,mE=H.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hE=H.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?tE(nE,50):tE(rE,55)};
    background: ${({$state:e})=>e===`synced`?tE(nE,10):tE(rE,12)};
    color: ${({$state:e})=>eE(e===`synced`?nE:rE)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,gE=H.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,_E=H.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,vE=H.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 9px 12px 5px;
    color: var(--text-muted);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
`,yE=H.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,bE=H(ar)`
    flex: 1;
    padding: 0 6px;
`,xE=H.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,SE=H.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,CE=H.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,wE=H.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,TE=H.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,EE=H.span`
    opacity: 0.6;
`,eD=H.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,tD=H.span`
    overflow: hidden;
    max-width: 110px;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.08);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 8px;
    line-height: 13px;
    text-overflow: ellipsis;
`,nD=H.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,rD=H.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,iD=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,aD=H.button`
    flex-shrink: 0;
    padding: 3px 8px;
    border: 1px solid rgba(240, 113, 113, 0.4);
    border-radius: var(--radius-sm);
    background: rgba(240, 113, 113, 0.10);
    color: #f07171;
    font: inherit;
    font-size: 9.5px;
    cursor: pointer;
    transition: background 120ms ease;

    &:hover {
        background: rgba(240, 113, 113, 0.18);
    }
`,oD=H.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,sD=1500,cD=40;function lD(){let e=G(),t=J.useRef(null),[n,r]=J.useState(null),[i,a]=J.useState(!1),[o,s]=J.useState(null);J.useEffect(()=>{let e=!0,t=()=>{document.hidden||ep().then(t=>{e&&r(t)},()=>{e&&r(null)})};t();let n=window.setInterval(t,sD);return document.addEventListener(`visibilitychange`,t),()=>{e=!1,window.clearInterval(n),document.removeEventListener(`visibilitychange`,t)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;J.useEffect(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=J.useCallback(()=>a(!1),[]);return bn(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:Q.jsxs(Q.Fragment,{children:[Q.jsxs(pD,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[Q.jsx(mD,{$busy:f.length>0,children:Q.jsx(de,{size:11})}),Q.jsx(hD,{children:h>9?`9+`:h})]}),i&&o&&d0.createPortal(Q.jsxs(gD,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[Q.jsxs(yi,{children:[Q.jsxs(gr,{children:[Q.jsx(de,{size:12}),e(`background_tasks`),Q.jsx(ui,{filled:!0,tone:`count`,children:h})]}),Q.jsx(dr,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:Q.jsx(gn,{size:10})})]}),Q.jsxs(ar,{$gap:`8px`,$padding:`10px 12px 12px`,children:[Q.jsx(uD,{busy:!0,glyph:Q.jsx(xD,{}),label:e(`walking_now`),paths:f,tone:`active`}),Q.jsx(uD,{glyph:Q.jsx(da,{size:11}),label:e(`this_folder_queue`),paths:u}),Q.jsx(uD,{glyph:Q.jsx(da,{size:11}),label:e(`other_folders_queue`),paths:d}),Q.jsx(uD,{glyph:Q.jsx(de,{size:11}),label:e(`encryption`),paths:l}),m===0&&Q.jsx(uD,{glyph:Q.jsx(re,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&Q.jsx(ED,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function uD({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:Q.jsxs(_D,{children:[Q.jsxs(vD,{children:[Q.jsxs(yD,{$active:r===`active`,children:[n,e]}),Q.jsx(bD,{filled:!0,tone:r===`muted`?`muted`:`count`,children:t.length})]}),t.slice(0,cD).map(e=>Q.jsx(dD,{busy:i,path:e},e)),t.length>cD&&Q.jsxs(TD,{children:[`+`,t.length-cD]})]})}function dD({path:e,busy:t=!1}){let{name:n,parent:r}=function(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}(e);return Q.jsxs(SD,{$busy:t,title:e,children:[Q.jsx(CD,{children:n}),r&&Q.jsx(wD,{children:r})]})}var fD=rt`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,pD=H.button`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 1px 7px;
    border: 1px solid rgba(var(--accent-rgb), 0.45);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }

    &:hover {
        border-color: rgba(var(--accent-rgb), 0.75);
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,mD=H.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,hD=H.span`
    min-width: 14px;
    padding: 0 3px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 14px;
    text-align: center;
`,gD=H(di)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
`,_D=H.section`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 9px 10px;
    ${_a}
`,vD=H.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,yD=H(pr)`
    display: flex;
    align-items: center;
    gap: 6px;
    ${({$active:e})=>e&&`color: var(--accent-primary);`}

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,bD=H(ui)`
    margin-left: auto;
`,xD=H.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${fD} 1.35s ease-in-out infinite;
`,SD=H.div`
    display: flex;
    align-items: baseline;
    gap: 7px;
    min-width: 0;
    padding: 4px 6px;
    /* The border is drawn at every state, so a hover never nudges the row's height. */
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    color: ${({$busy:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font-size: 12px;
    transition: background 120ms ease, border-color 120ms ease, color 120ms ease;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,CD=H.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wD=H.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,TD=H.span`
    padding: 4px 6px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,ED=H.p`
    padding: 18px 10px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,eO={},tO=!1,nO=new Set;async function rO(){let e=await u7(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};eO=t;for(let e of nO)e()}function iO(e){return tO||(tO=!0,rO().catch(()=>void 0),R.on(e=>{e.type===`share.peers`&&rO().catch(()=>void 0)})),nO.add(e),()=>{nO.delete(e)}}var aO=()=>eO;function oO(){return J.useSyncExternalStore(iO,aO)}var sO=[];function cO(){return J.useSyncExternalStore(ou,au,au)?.sshConnections??sO}var lO={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},uO=`yafm://`,dO={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function fO(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)&&!t.startsWith(`yafm://ssh/`)}function pO(e){return`${uO}${e===`home`?`overview`:e}`}function mO(e){return fO(e)?dO[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function hO(e){let t=e.trim();if(t.length===0)return null;if(!fO(t))return t;let n=dO[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?pO(n):null}function gO({location:e,size:n=13}){switch(mO(e)){case`home`:return Q.jsx(to,{size:n});case`settings`:return Q.jsx(bi,{size:n});case`recycle`:return Q.jsx(t,{size:n});case`gallery`:return Q.jsx(da,{size:n});default:return F(e)?Q.jsx(mn,{size:n}):s(e)?Q.jsx(ot,{size:n}):Q.jsx(da,{size:n})}}function _O(e){return no(e)}function vO(){let e=G(),t=oO(),r=cO();return i=>{let a=mO(i);return a?e(lO[a]):n(i,t)??dn(i,r)??_O(i)}}var yO=null,bO=!1,xO=Promise.resolve();function SO(e,t){return R.available?(yO={visible:e,state:t},bO?xO:(bO=!0,xO=(async()=>{try{for(;yO;){let e=yO;yO=null;try{await R.request(`tray.sync`,e)}catch{}}}finally{bO=!1}})())):Promise.resolve()}function CO(){return xO}async function wO(){if(!R.available)return null;try{let e=await R.request(`tray.visible`);return typeof e?.ok==`boolean`?e.ok:null}catch{return null}}async function TO(){R.available&&await R.request(`tray.ready`)}function EO(e){return R.available?R.on(t=>{let n=t;n.type===`tray.state`&&n.data!==null&&typeof n.data==`object`&&e(n.data)}):()=>void 0}async function ek(e){R.available&&await R.request(`tray.action`,e)}async function tk(e){R.available&&await R.request(`tray.resize`,{height:e})}function nk({destination:e,count:t,extractable:n=!0,inPlace:r,inPlaceAvailable:i=!1,nested:a,onCancel:o,onExtract:s}){let c=G(),l=J.useRef(null),[u,d]=J.useState(e),f=n&&i,[p,m]=J.useState(f&&r),[h,g]=J.useState(n&&a);cv({onCancel:o,initialFocus:l,stopOtherKeys:!1}),J.useEffect(()=>{l.current?.select()},[]);let _=u.trim(),v=()=>{n&&_.length!==0&&s({destination:_,deleteAfter:f&&p,inPlace:f&&p,nested:n&&h})};return d0.createPortal(Q.jsx(iv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:Q.jsxs(rk,{role:`dialog`,"aria-modal":`true`,children:[Q.jsx(ov,{children:c(`extract_archive`)}),t>1&&Q.jsx(dk,{children:c(`the_destination_is_used_for_every_selected_archive`)}),Q.jsxs(ik,{children:[Q.jsx(ak,{children:c(`destination`)}),Q.jsxs(ok,{children:[Q.jsx(sk,{onChange:e=>d(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),v())},ref:l,spellCheck:!1,value:u}),Q.jsx(pk,{onClick:()=>void g1(_).then(e=>{e&&d(e)}),type:`button`,children:c(`choose_folder`)})]})]}),f&&Q.jsxs(ck,{children:[Q.jsx(`input`,{checked:p,onChange:e=>m(e.target.checked),type:`checkbox`}),Q.jsxs(lk,{children:[Q.jsx(`span`,{children:c(`free_the_archive_s_space_while_extracting`)}),Q.jsx(uk,{children:c(`the_archive_is_removed_and_only_zip_and_plain_tar_on_the_same_drive_can_give_its_space_up_while_extracting_anything_else_is_extracted_and_then_deleted`)})]})]}),n&&Q.jsxs(ck,{children:[Q.jsx(`input`,{checked:h,onChange:e=>g(e.target.checked),type:`checkbox`}),Q.jsxs(lk,{children:[Q.jsx(`span`,{children:c(`also_unpack_the_archives_inside`)}),Q.jsx(uk,{children:c(`unpacks_the_archives_that_came_out_of_this_one_each_into_a_folder_beside_itself_one_level_only`)})]})]}),Q.jsxs(fk,{children:[Q.jsx(pk,{onClick:o,type:`button`,children:c(`cancel`)}),Q.jsx(mk,{disabled:!n||_.length===0,onClick:v,type:`button`,children:c(`extract`)})]})]})}),document.body)}var rk=H(av)`
    width: min(520px, 100%);
    padding: 18px;
`,ik=H.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,ak=H.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,ok=H.div`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 8px;
`,sk=H(pn)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,ck=H.label`
    display: flex;
    align-items: flex-start;
    gap: 7px;
    margin-bottom: 12px;
    color: var(--text-secondary);
    font-size: 11px;
    cursor: pointer;

    input {
        margin-top: 1px;
        accent-color: var(--accent-primary);
    }
`,lk=H.span`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
`,uk=H.span`
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,dk=H.p`
    margin: 0 0 12px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,fk=H(sv)`
    margin-top: 18px;
`,pk=H(ir)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,mk=H(Cn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function hk({settings:e,theme:t,bounds:n=null}){let r=e?.backgroundSource??null,i=r?.startsWith(`url:`)?r.slice(4):et(r)?r:null,a=r?.startsWith(`file:`)?r.slice(5):null,o=lc(a),s=r?.startsWith(`builtin:`)?tr(r,t):i??o,c=i===null?a===null?r!==null&&oi(r):ee(a):ee(i.split(/[?#]/)[0]);if(!r||!s)return null;let l=e?.backgroundBlur??du().backgroundBlur,u=e?.backgroundSaturation??du().backgroundSaturation,d=e?.backgroundBrightness??du().backgroundBrightness;return Q.jsx(br,{blur:l,bounds:n,brightness:d,saturation:u,url:s,video:c})}function gk({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=G(),s=J.useRef(null),[c,l]=J.useState(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return cv({onCancel:i,initialFocus:s}),J.useEffect(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),d0.createPortal(Q.jsx(iv,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:Q.jsxs(bk,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsx(ov,{children:o(`protected_folder`)}),Q.jsx(xk,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),Q.jsx(Sk,{children:t.map(e=>Q.jsxs(Ck,{children:[Q.jsx(wk,{children:e.path}),Q.jsx(Tk,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),Q.jsx(Ek,{children:_k(o,u,r??!1)}),Q.jsx(eA,{children:vk(o,u)}),Q.jsx(tA,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),Q.jsxs(sv,{children:[Q.jsx(ir,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),Q.jsx(nA,{disabled:c>0,onClick:a,type:`button`,children:c>0?yk(o,u,c):yk(o,u,0)})]})]})}),document.body)}function _k(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function vk(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function yk(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var bk=H(av)`
    width: min(560px, 100%);
`,xk=H.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Sk=H.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-height: 220px;
    margin-bottom: 12px;
    overflow-y: auto;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.55);
`,Ck=H.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,wk=H.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Tk=H.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Ek=H.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,eA=H.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,tA=H.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,nA=H(na)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function rA(){let e=G(),[t,n]=J.useState(null),r=J.useRef(null),i=J.useRef(null);J.useEffect(()=>(b1(e=>new Promise(t=>{r.current=t,n(e)})),()=>b1(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return cv({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:d0.createPortal(Q.jsx(iv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:Q.jsxs(iA,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsx(ov,{children:e(`notice`)}),Q.jsx(aA,{children:t}),Q.jsx(sv,{children:Q.jsx(ir,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var iA=H(av)`
    width: min(440px, 100%);
`,aA=H.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function oA({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=G(),a=J.useRef(null),o=J.useRef(null),[s,c]=J.useState(null);return J.useLayoutEffect(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),J.useLayoutEffect(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),J.useEffect(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),Q.jsxs(Q.Fragment,{children:[Q.jsx(`span`,{ref:a,style:{display:`none`}}),s&&d0.createPortal(Q.jsxs(sA,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(vb).map(n=>Q.jsx(cA,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:vb[n](16)},n)),Q.jsx(cA,{onClick:async()=>{let e=await _1(U);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:Q.jsx(io,{size:13})}),r&&Q.jsx(cA,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:Q.jsx(gn,{size:12})})]}),document.body)]})}var sA=H.div`
    position: absolute;
    z-index: 3600;
    top: calc(100% + 6px);
    left: 0;
    display: grid;
    grid-template-columns: repeat(6, 24px);
    gap: 4px;
    width: max-content;
    max-height: 236px;
    overflow-y: auto;
    padding: 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-float);
    ${xa}
    transform-origin: top left;
`,cA=H.button`
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    padding: 0;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`transparent`};
    border-radius: 5px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.24)`:`transparent`};
    color: var(--text-secondary);
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,lA=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function uA({request:e}){let t=G(),n=J.useRef(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=J.useState(`general`),[s,c]=J.useState(e.items[0]),[l,u]=J.useState(s.name),[d,f]=J.useState(yA(s,`ReadOnly`)),[p,m]=J.useState(yA(s,`Hidden`)),[h,g]=J.useState(yA(s,`Archive`)),[_,v]=J.useState(s.unixModeValue??0),[y,b]=J.useState(!1),[x,S]=J.useState(null),[C,w]=J.useState(null),[T,E]=J.useState(!1),D=J.useRef(!1),[O,k]=J.useState(null),[ee,te]=J.useState(0),[A,j]=J.useState(``),[ne,re]=J.useState([]),[ie,ae]=J.useState({}),[oe,se]=J.useState(!1),[ce,le]=J.useState(!1),[M,ue]=J.useState(!1),de=J.useRef(!1),N=r&&!s.error,fe=r&&!s.directory&&!s.error,P=N&&l.trim()!==s.name,pe=N&&i&&(d!==yA(s,`ReadOnly`)||p!==yA(s,`Hidden`)||!s.directory&&h!==yA(s,`Archive`)),F=N&&!i&&_!==(s.unixModeValue??0),me=N&&!i&&(F||oe&&s.directory),he=O!==null&&!function(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}(ne,O.tags),ge=O!==null&&ee!==O.rating,_e=O!==null&&A!==(O.comment??``),ve=O!==null&&!function(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}(ie,O.colors),ye=he||ge||_e||ve,be=P||pe||me||ye,xe=e=>{c(e),u(e.name),f(yA(e,`ReadOnly`)),m(yA(e,`Hidden`)),g(yA(e,`Archive`)),v(e.unixModeValue??0)},Se=async()=>{if(!be||y)return!0;b(!0),S(null);try{let e=s.path;if(P){let n=await uh(e,l.trim());if(!n.ok)return S(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(pe||me){let n=await ym({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?h:void 0,unixMode:i?void 0:_,recursive:!i&&s.directory?oe:void 0});if(!n.ok)return S(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(xe(n.info),e=n.info.path)}if(ye){if(!await xm({path:e,tags:he?ne:void 0,rating:ge?ee:void 0,comment:_e?A:void 0,colors:ve?ie:void 0}))return S(t(`could_not_change_the_properties`)),!1;k({tags:[...ne],rating:ee,comment:A.length>0?A:null,editable:!0,allTags:(O?.allTags??[]).map(e=>({...e,color:ie[e.name]??e.color})),colors:{...ie}})}if(P&&!pe&&!F){let t=await _m(e);t&&xe(t)}return!0}finally{b(!1)}},Ce=()=>gm(),we=async()=>{await Se()&&Ce()};J.useEffect(()=>{a===`hashes`&&!D.current&&fe&&(D.current=!0,E(!0),vm(s.path).then(e=>w(e),()=>w({items:[]})).finally(()=>E(!1)))},[a,fe,s.path]),J.useEffect(()=>{a===`details`&&!de.current&&r&&(de.current=!0,bm(s.path).then(e=>{e&&(k(e),te(e.rating),j(e.comment??``),re(e.tags),ae(e.colors))},()=>void 0))},[a,r,s.path]);let Te=async()=>{let e=await _m(s.path);e&&xe(e)},Ee=async e=>{if(ue(!1),!N)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=no(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await wu(n,r,i)?(c(e=>({...e,iconSource:i})),ds()):S(t(`could_not_change_the_properties`))};return cv({onCancel:gm,initialFocus:n}),d0.createPortal(Q.jsx(iv,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&Ce()},children:Q.jsxs(xA,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[Q.jsx(SA,{children:r?Q.jsxs(Q.Fragment,{children:[Q.jsx(wA,{disabled:!N,onClick:()=>ue(e=>!e),title:N?t(`change_icon`):void 0,type:`button`,children:Q.jsx(vA,{info:s})}),M&&Q.jsx(oA,{allowDefault:!0,onClose:()=>ue(!1),onPick:e=>void Ee(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),Q.jsxs(TA,{children:[Q.jsx(ej,{"aria-label":t(`name`),disabled:!N,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&we()},spellCheck:!1,value:l}),Q.jsx(tj,{children:C_(s.name,s.directory,s.linkTarget,t)})]})]}):Q.jsxs(Q.Fragment,{children:[Q.jsx(wA,{children:Q.jsx(da,{size:30})}),Q.jsxs(TA,{children:[Q.jsx(EA,{children:t(`count_items`,{count:e.items.length})}),Q.jsx(tj,{children:t(`selection`)})]})]})}),Q.jsx(nj,{}),r&&Q.jsxs(rj,{role:`tablist`,children:[Q.jsx(ij,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),Q.jsx(ij,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),fe&&Q.jsx(ij,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&Q.jsx(ij,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),Q.jsxs(aj,{children:[r?s.error?Q.jsx(CM,{children:s.error}):a===`general`?Q.jsx(dA,{info:s,readOnly:d,hidden:p,archive:h,windows:i,editable:N,onRefresh:()=>void Te(),onReadOnly:f,onHidden:m,onArchive:g}):a===`details`?Q.jsx(fA,{info:s,editable:N&&O!==null,allTags:O?.allTags??[],tags:ne,colors:ie,rating:ee,comment:A,onTags:re,onColors:ae,onRating:te,onComment:j}):a===`hashes`?Q.jsx(pA,{hashes:C,hashing:T}):Q.jsx(mA,{info:s,mode:_,recursive:oe,advanced:ce,onAdvanced:le,onRecursive:se,onChange:v}):Q.jsx(yM,{children:e.items.map(e=>Q.jsxs(bM,{children:[Q.jsx(xM,{title:e.path,children:e.name}),Q.jsx(SM,{children:e.error?e.error:e.directory?t(`folder`):xt(e.size)})]},e.path))}),x&&Q.jsx(CM,{children:x})]}),Q.jsx(nj,{}),Q.jsxs(wM,{children:[i&&Q.jsx(EM,{onClick:()=>void vh(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),Q.jsx(TM,{}),Q.jsx(eN,{disabled:y,onClick:()=>void we(),ref:n,type:`button`,children:t(`ok`)}),Q.jsx(eN,{disabled:y,onClick:Ce,type:`button`,children:t(`cancel`)}),Q.jsx(eN,{disabled:y||!be,onClick:()=>void Se(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function dA({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:l}){let u=G(),d=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),f=Math.max(0,e.volumeTotal-e.volumeFree),p=e.volumeTotal>0?f/e.volumeTotal:0;return Q.jsxs(sj,{children:[Q.jsxs(cj,{children:[Q.jsx(lj,{children:u(`general`)}),Q.jsx(uj,{onClick:o,title:u(`refresh`),type:`button`,children:Q.jsx(B,{size:12})})]}),Q.jsxs(oj,{children:[Q.jsx(gA,{label:u(`type`),value:C_(e.name,e.directory,e.linkTarget,u)}),Q.jsx(gA,{label:u(`location`),value:d,wrap:!0}),Q.jsx(gA,{label:u(`size`),value:e.size>0?u(`bytes_in_parentheses`,{size:xt(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&Q.jsx(gA,{label:u(`items`),value:u(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&Q.jsx(gA,{label:u(`size_on_disk`),value:xt(e.sizeOnDisk)}),e.fileSystem&&Q.jsx(gA,{label:u(`filesystem`),value:e.fileSystem}),e.mountPoint&&Q.jsx(gA,{label:u(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&Q.jsx(gA,{label:u(`mount_source`),value:e.mountSource,wrap:!0}),i?Q.jsx(gA,{label:u(`attributes`),value:Q.jsxs(cM,{children:[Q.jsx(_A,{checked:t,disabled:!a,label:u(`read_only`),onChange:s}),Q.jsx(_A,{checked:n,disabled:!a,label:u(`hidden`),onChange:c}),!e.directory&&Q.jsx(_A,{checked:r,disabled:!a,label:u(`archive`),onChange:l})]})}):Q.jsx(gA,{label:u(`attributes`),value:e.attributes.map(e=>bA(u,e)).join(`, `)||`—`}),Q.jsx(gA,{label:u(`created`),value:Q.jsx(hA,{value:e.created})}),Q.jsx(gA,{label:u(`modified`),value:Q.jsx(hA,{value:e.modified})}),Q.jsx(gA,{label:u(`accessed`),value:Q.jsx(hA,{value:e.accessed})})]}),e.volumeTotal>0&&Q.jsxs(fj,{children:[Q.jsxs(pj,{children:[Q.jsx(`span`,{children:u(`free_space`)}),Q.jsxs(`span`,{children:[xt(e.volumeFree),` / `,xt(e.volumeTotal)]})]}),Q.jsx(pi,{height:6,radius:3,ratio:Math.round(p*100)/100,tone:ne(p),track:`var(--bg-input)`}),Q.jsxs(mj,{children:[Math.round((1-p)*100),`%`]})]})]})}function fA({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=G(),[f,p]=J.useState(``),[m,h]=J.useState(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return Q.jsxs(sj,{children:[Q.jsx(cj,{children:Q.jsx(lj,{children:d(`details`)})}),Q.jsxs(oj,{children:[Q.jsx(gA,{label:d(`type`),value:C_(e.name,e.directory,e.linkTarget,d)}),Q.jsx(gA,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&Q.jsx(gA,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&Q.jsx(gA,{label:d(`permissions`),value:Q.jsx(uM,{children:e.unixMode})})]}),Q.jsxs(hj,{children:[Q.jsx(gj,{children:d(`tags`)}),_.length>0&&Q.jsx(vj,{children:_.map(e=>{let n=g(e),i=r.includes(e);return Q.jsxs(yj,{children:[Q.jsx(S8,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),Q.jsxs(bj,{$color:n,$ink:gx(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&Q.jsx(Tt,{size:10}),Q.jsx(`span`,{children:e})]})]},e)})}),Q.jsxs(_j,{children:[Q.jsx(S8,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),Q.jsx(xj,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),Q.jsxs(Sj,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[Q.jsx(io,{size:11}),d(`add`)]})]})]}),Q.jsxs(hj,{children:[Q.jsx(gj,{children:d(`rating`)}),Q.jsx(Cj,{children:[1,2,3,4,5].map(e=>Q.jsx(wj,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:Q.jsx(wi,{size:16})},e))})]}),Q.jsxs(hj,{children:[Q.jsx(gj,{children:d(`comment`)}),Q.jsx(Tj,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function pA({hashes:e,hashing:t}){let n=G(),[r,i]=J.useState(``);if(t||!e)return Q.jsxs(dM,{children:[n(`calculating`),`…`]});if(e.error)return Q.jsx(CM,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return Q.jsxs(`div`,{children:[Q.jsx(oj,{children:a.map(e=>Q.jsx(gA,{label:e.name,value:Q.jsxs(fM,{children:[Q.jsx(pM,{children:e.value}),Q.jsx(mM,{onClick:()=>void i0(e.value),title:n(`copy`),type:`button`,children:Q.jsx(ln,{size:11})})]}),wrap:!0},e.name))}),Q.jsxs(hM,{children:[Q.jsx(gM,{children:n(`paste_a_hash_to_compare`)}),Q.jsx(_M,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&Q.jsx(vM,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function mA({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=G(),c=J.useMemo(()=>lA.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>lA.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=lA.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return Q.jsxs(sj,{children:[Q.jsx(cj,{children:Q.jsx(lj,{children:s(`permissions`)})}),Q.jsxs(oj,{children:[Q.jsx(gA,{label:s(`permissions`),value:Q.jsx(uM,{children:c})}),e.owner&&Q.jsx(gA,{label:s(`owner`),value:e.owner}),e.group&&Q.jsx(gA,{label:s(`group`),value:e.group})]}),Q.jsxs(hj,{children:[Q.jsx(gj,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>Q.jsxs(Ej,{children:[Q.jsx(eM,{children:s(e)}),Q.jsx(tM,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>Q.jsx(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),Q.jsxs(hj,{children:[Q.jsxs(nM,{onClick:()=>i(!r),type:`button`,children:[Q.jsx(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&Q.jsxs(rM,{children:[Q.jsx(aM,{}),Q.jsx(aM,{children:s(`read`)}),Q.jsx(aM,{children:s(`write`)}),Q.jsx(aM,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>Q.jsxs(iM,{children:[Q.jsx(aM,{children:s(e)}),lA.filter(t=>t.group===e).map(e=>Q.jsx(aM,{children:Q.jsx(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&Q.jsx(hj,{children:Q.jsx(_A,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function hA({value:e}){let t=J.useSyncExternalStore(t1,n1),n=b(e),r=ii(e,t);return Q.jsxs(`span`,{children:[n,r!==n&&Q.jsxs(dj,{children:[` · `,r]})]})}function gA({label:e,value:t,wrap:n=!1}){return Q.jsxs(Q.Fragment,{children:[Q.jsx(oM,{children:e}),Q.jsx(sM,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function _A({checked:e,disabled:t=!1,label:n,onChange:r}){return Q.jsxs(lM,{$disabled:t,children:[Q.jsx(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function vA({info:e}){let t=e.iconSource,n=bs(t?.startsWith(`file:`)?t.slice(5):null),r=vs(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?Q.jsx(x_,{name:t.slice(5),size:30}):n?Q.jsx(CA,{alt:``,src:n}):r?Q.jsx(CA,{alt:``,src:r}):e.directory?Q.jsx(da,{size:30}):Q.jsx(ci,{size:30})}function yA(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function bA(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var xA=H(av)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,SA=H.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,CA=H.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,wA=H.button`    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 38px;
    height: 38px;
    padding: 0;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: none;
    color: var(--accent-primary);
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color);
        background: var(--bg-input);
    }

    &:disabled {
        cursor: default;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,TA=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,EA=H.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ej=H(e)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,tj=H.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nj=H.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,rj=H.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,ij=H.button`
    padding: 6px 12px;
    border: 0;
    border-bottom: 2px solid ${({$active:e})=>e?`var(--accent-primary)`:`transparent`};
    background: none;
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 11.5px;
    cursor: pointer;
    transition: border-bottom-color 130ms ease, color 130ms ease;

    &:hover {
        color: var(--text-primary);
    }
`,aj=H.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,oj=H.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,sj=H.div`
    display: flex;
    flex-direction: column;
`,cj=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,lj=H.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,uj=H.button`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-muted);
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,dj=H.span`
    color: var(--text-muted);
`,fj=H.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,pj=H.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,mj=H.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,hj=H.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,gj=H.div`
    color: var(--text-muted);
    font-size: 11px;
`,_j=H.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,vj=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,yj=H.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,bj=H.button`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border: 1px solid ${({$on:e,$color:t})=>e?t:`var(--border-color)`};
    border-radius: 10px;
    background: ${({$on:e,$color:t})=>e?t:`transparent`};
    color: ${({$on:e,$ink:t})=>e?t:`var(--text-secondary)`};
    font: inherit;
    font-size: 10.5px;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: ${({$color:e})=>e};
    }

    &:disabled {
        opacity: 0.6;
        cursor: default;
    }
`,xj=H(e)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,Sj=H(aa)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,Cj=H.div`
    display: flex;
    gap: 2px;
`,wj=H.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 0;
    background: none;
    color: ${({$on:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
    cursor: pointer;

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }

    &:disabled {
        cursor: default;
    }
`,Tj=H.textarea`
    width: 100%;
    padding: 6px 7px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
    resize: vertical;

    &:focus {
        border-color: var(--border-color-focus);
        outline: none;
    }
`,Ej=H.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,eM=H.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,tM=H.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,nM=H.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    align-self: flex-start;
    padding: 0;
    border: 0;
    background: none;
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
    cursor: pointer;

    span {
        color: var(--text-muted);
        font-size: 10px;
    }
`,rM=H.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,iM=H.div`
    display: contents;
`,aM=H.div`
    color: var(--text-primary);
    font-size: 11px;

    &:first-child {
        color: var(--text-muted);
    }

    input {
        accent-color: var(--accent-primary);
        width: 13px;
        height: 13px;
    }
`,oM=H.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,sM=H.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,cM=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,lM=H.label`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: ${({$disabled:e})=>e?`var(--text-muted)`:`var(--text-primary)`};
    font-size: 11.5px;
    cursor: ${({$disabled:e})=>e?`default`:`pointer`};

    input {
        accent-color: var(--accent-primary);
        width: 13px;
        height: 13px;
    }
`,uM=H.span`
    font-family: var(--font-mono);
`,dM=H.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,fM=H.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,pM=H.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,mM=H.button`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 18px;
    height: 18px;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-muted);
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,hM=H.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,gM=H.span`
    color: var(--text-muted);
    font-size: 11px;
`,_M=H(e)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,vM=H.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,yM=H.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,bM=H.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,xM=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,SM=H.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,CM=H.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,wM=H(sv)`
    align-items: center;
    padding: 10px 14px;
`,TM=H.div`
    flex: 1;
`,EM=H.button`
    padding: 4px 2px;
    border: 0;
    background: none;
    color: var(--accent-primary);
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover {
        text-decoration: underline;
    }
`,eN=H(ir)`
    min-width: 74px;
    padding: 6px 14px;
    border-color: var(--border-color-hover);
    color: var(--text-primary);
    transition: background 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
        background: var(--bg-card-hover);
    }

    &:disabled {
        opacity: 0.5;
    }
`;function tN(e){let t=e.sourceModified>0&&e.targetModified>0,n=e.sourceCreated>0&&e.targetCreated>0,r=t&&e.sourceModified===e.targetModified;return{sourceNewer:t&&e.sourceModified>e.targetModified,targetNewer:t&&e.targetModified>e.sourceModified,identical:!e.samePath&&!e.directory&&r&&e.sourceSize===e.targetSize,sourceCreatedNewer:n&&e.sourceCreated>e.targetCreated,targetCreatedNewer:n&&e.targetCreated>e.sourceCreated}}var nN=`yafm.conflicts.last`;function rN(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function iN({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=G(),c=(r?rN(p1(nN)):null)??rN(n),[l,u]=J.useState(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=J.useRef(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return cv({onCancel:()=>i(null),initialFocus:d}),d0.createPortal(Q.jsx(iv,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:Q.jsxs(oN,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[Q.jsxs(sN,{children:[Q.jsx(cN,{children:a??s(`copy_conflicts`)}),Q.jsx(lN,{children:o??Q.jsxs(Q.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&Q.jsxs(hN,{children:[Q.jsx(gN,{children:s(`apply_to_all`)}),Q.jsx(EN,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),Q.jsx(EN,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),Q.jsx(EN,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),Q.jsx(uN,{children:e.map(e=>{let t=l[e.source],n=tN(e);return Q.jsxs(dN,{children:[Q.jsxs(fN,{children:[Q.jsxs(pN,{title:e.source,children:[Q.jsx(aN,{directory:e.directory,path:e.source}),Q.jsx(_N,{children:e.name}),n.sourceNewer&&Q.jsx(yN,{children:s(`newer`)})]}),Q.jsx(mN,{children:`→`}),Q.jsxs(pN,{title:e.destination,children:[Q.jsx(aN,{directory:e.directory,path:e.destination}),Q.jsx(_N,{children:e.name}),n.targetNewer&&Q.jsx(yN,{children:s(`newer`)})]}),e.samePath?Q.jsx(bN,{children:s(`this_is_the_same_path`)}):n.identical&&Q.jsx(vN,{children:s(`identical_files`)})]}),Q.jsxs(xN,{children:[Q.jsx(`span`,{}),Q.jsx(SN,{children:s(`source`)}),Q.jsx(SN,{children:s(`destination`)}),Q.jsx(CN,{children:s(`modified`)}),Q.jsx(wN,{$new:n.sourceNewer,children:b(e.sourceModified)}),Q.jsx(wN,{$new:n.targetNewer,children:e.targetModified>0?b(e.targetModified):`—`}),Q.jsx(CN,{children:s(`created`)}),Q.jsx(wN,{$new:n.sourceCreatedNewer,children:b(e.sourceCreated)}),Q.jsx(wN,{$new:n.targetCreatedNewer,children:e.targetCreated>0?b(e.targetCreated):`—`}),!e.directory&&Q.jsxs(Q.Fragment,{children:[Q.jsx(CN,{children:s(`size`)}),Q.jsx(wN,{$new:e.sourceSize>e.targetSize,children:xt(e.sourceSize)}),Q.jsx(wN,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?xt(e.targetSize):`—`})]})]}),Q.jsxs(TN,{children:[Q.jsx(EN,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),Q.jsx(EN,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),Q.jsx(EN,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&Q.jsxs(eP,{children:[Q.jsx(tP,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),Q.jsx(nP,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&Q.jsx(bN,{children:s(`replace_the_whole_folder`)})]},e.source)})}),Q.jsxs(rP,{children:[Q.jsx(iP,{}),Q.jsx(aP,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),Q.jsx(oP,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];m1(nN,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function aN({path:e,directory:t}){let n=vs(e??null,t);return n?Q.jsx(`img`,{alt:``,height:22,src:n,width:22}):t?Q.jsx(da,{size:22}):Q.jsx(ci,{size:22})}var oN=H(av)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,sN=H.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,cN=H.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,lN=H.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,uN=H.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,dN=H.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,fN=H.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,pN=H.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,mN=H.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,hN=H.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,gN=H.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,_N=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vN=H.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: #4ade80;
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;
`,yN=H.span`
    flex: 0 0 auto;
    margin-left: 2px;
    padding: 1px 6px;
    border: 1px solid rgba(74, 222, 128, 0.35);
    border-radius: 999px;
    background: rgba(74, 222, 128, 0.14);
    color: #4ade80;
    font-size: 9px;
    font-weight: 600;
    line-height: 1.45;
    white-space: nowrap;
`,bN=H.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,xN=H.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,SN=H.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,CN=H.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,wN=H.span`
    overflow: hidden;
    color: ${({$new:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: ${({$new:e})=>e?600:400};
    text-overflow: ellipsis;
    white-space: nowrap;

    &::before {
        content: ${({$new:e})=>e?`"● "`:`""`};
        color: var(--accent-primary);
        font-size: 7px;
    }
`,TN=H.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,EN=H.button`
    padding: 3px 9px;
    border: 1px solid ${({$on:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: 999px;
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.18)`:`transparent`};
    color: ${({$on:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,eP=H.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,tP=H(e)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,nP=H(aa)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,rP=H(sv)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,iP=H.div`
    flex: 1;
`,aP=H(ir)`
    min-width: 74px;
    padding: 6px 14px;
    border-color: var(--border-color-hover);
    color: var(--text-primary);
    transition: background 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.5;
    }
`,oP=H(aP)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function sP(){let e=G(),[t,n]=J.useState(null);J.useEffect(()=>xi(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&R.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return Q.jsx(ty,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function cP(){let e=G(),[t,n]=J.useState(null),[r,i]=J.useState(``),[a,o]=J.useState([]),s=J.useRef(null),c=J.useRef(null),l=J.useRef(0);J.useEffect(()=>(x1((e,t)=>new Promise(r=>{let a=++l.current;s.current=r,i(``),o([]),n({archive:e,wrong:t}),Y().then(e=>{l.current===a&&o(e.passwords)},()=>void 0)})),()=>x1(null)),[]);let u=e=>{l.current++;let t=s.current;s.current=null,n(null),o([]),t?.(e)};if(cv({onCancel:()=>u(null),initialFocus:c,open:t!==null,stopOtherKeys:!1}),!t)return null;let d=()=>{r.length>0&&u(r)};return d0.createPortal(Q.jsx(iv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&u(null)},children:Q.jsxs(lP,{role:`dialog`,"aria-modal":`true`,children:[Q.jsx(ov,{children:e(`archive_password`)}),Q.jsx(uP,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),Q.jsx(dP,{title:t.archive,children:t.archive}),Q.jsx(fP,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),d()):e.key===`Escape`&&(e.preventDefault(),u(null))},ref:c,spellCheck:!1,type:`password`,value:r}),a.length>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(pP,{children:e(`saved_passwords_click_to_fill`)}),Q.jsx(mP,{children:a.map(t=>Q.jsxs(hP,{"aria-label":e(`fill_saved_password`),onClick:()=>{i(t.password),c.current?.focus()},title:t.password,type:`button`,children:[Q.jsx(bt,{size:11}),Q.jsxs(gP,{children:[Q.jsx(_P,{children:Array.from(t.password)[0]??``}),Q.jsx(vP,{children:`•`.repeat(8)})]})]},t.password))})]}),Q.jsxs(yP,{children:[Q.jsx(ir,{onClick:()=>u(null),type:`button`,children:e(`cancel`)}),Q.jsx(Cn,{disabled:r.length===0,onClick:d,type:`button`,children:e(`ok`)})]})]})}),document.body)}var lP=H(av)`
    width: min(430px, 100%);
`,uP=H.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,dP=H.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fP=H(pn)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,pP=H.div`
    margin: 12px 0 6px;
    color: var(--text-muted);
    font-size: 10px;
`,mP=H.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 112px;
    overflow: auto;
`,hP=H.button`
    display: flex;
    align-items: center;
    width: 100%;
    min-width: 0;
    gap: 7px;
    padding: 6px 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-muted);
    font: inherit;
    text-align: left;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,gP=H.span`
    display: inline-flex;
    align-items: baseline;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,_P=H.span`
    color: var(--text-primary);
`,vP=H.span`
    color: var(--text-muted);
    letter-spacing: 0.08em;
`,yP=H(sv)`
    margin-top: 16px;
`,bP=null,xP=null;function SP(e){bP=e}function CP(e){xP=e}function wP(e){return bP?bP(e):Promise.resolve(null)}function TP(e){return xP?xP(e):Promise.resolve(!1)}function EP(e){let t=e.host?.trim()??``,n=e.username?.trim()??``;return`${n?`${n}@${t}`:t}${e.port&&e.port!==22?`:${e.port}`:``}`}function eF(e){return e.name?.trim()||EP(e)}var tF={authentication_failed:`Authentication failed. Check the username and password and try again.`,invalid_passphrase:`The passphrase did not unlock the private key. Try again.`,host_key_changed_message:`The host key for {host}:{port} has changed.
New key ({algorithm}): {fingerprint}
Previously trusted: {expected}
Forget the saved host key from the connection menu before connecting again.`,ssh_key_error:`The private key file could not be read: {error}`,ssh_public_key_selected:`That is a public key (.pub). Choose the matching private key without the .pub extension; the public key belongs on the server in ~/.ssh/authorized_keys.`,ssh_system_failed:`System SSH could not connect: {error}`,ssh_connection_failed:`Could not connect to the SSH server: {error}`,ssh_connection_not_found:`That SSH connection no longer exists.`,ssh_unavailable:`SSH connections need the desktop app.`,ssh_invalid_connection:`The SSH connection settings are not valid: {error}`},nF=((e,t)=>function(e,t){return t?e.replace(/\{(\w+)\}/g,(e,n)=>t[n]===void 0?e:String(t[n])):e}(tF[e]??e,t));async function rF(e,t=nF){let n=t,r=function(e){let t=e.name?.trim(),n=EP(e);return t?`${t} (${n})`:n}(e),i=e.auth===`key`;if(e.client===`system`){try{let t=await t9(e.id,{});if(t.ok)return t.location??null;await $(n(`ssh_system_failed`,{error:t.error?.trim()||t.errorCode||`unknown error`}))}catch(e){await $(n(`ssh_system_failed`,{error:e instanceof Error?e.message:String(e)}))}return null}let a,o,s,c,l=!1,u;for(;;){let t={},d;i?o!==void 0&&(t.passphrase=o):a!==void 0&&(t.password=a),l&&u&&(t.trustHostKey=!0,t.hostKeyFingerprint=u);try{d=await t9(e.id,t)}catch(e){return await $(n(`ssh_connection_failed`,{error:e instanceof Error?e.message:String(e)})),null}if(d.ok)return d.location??null;let f=d.errorCode??``;switch(f){case`password_required`:{let e=await wP({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`auth_failed`:{if(i)return await $(n(`authentication_failed`)),null;a=void 0,s=n(`authentication_failed`);let e=await wP({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`passphrase_required`:{let e=await wP({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`invalid_passphrase`:{o=void 0,c=n(`invalid_passphrase`);let e=await wP({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`host_key_unknown`:{let t=d.hostKeyAlgorithm??``,n=d.hostKeyFingerprint??``;if(!await TP({connectionLabel:r,host:e.host,port:e.port,algorithm:t,fingerprint:n}))return null;l=!0,u=n;break}case`host_key_changed`:return await $(n(`host_key_changed_message`,{host:e.host,port:e.port,algorithm:d.hostKeyAlgorithm??``,fingerprint:d.hostKeyFingerprint??``,expected:d.expectedHostKeyFingerprint??``})),null;case`key_error`:return await $(n(`ssh_key_error`,{error:d.error?.trim()||f})),null;case`public_key_selected`:return await $(n(`ssh_public_key_selected`)),null;case`connection_failed`:return await $(n(`ssh_connection_failed`,{error:d.error?.trim()||f})),null;case`not_found`:return await $(n(`ssh_connection_not_found`)),null;case`unavailable`:return await $(n(`ssh_unavailable`)),null;case`invalid`:return await $(n(`ssh_invalid_connection`,{error:d.error?.trim()||f})),null;default:return await $(d.error?.trim()||n(`ssh_connection_failed`,{error:f})),null}}}function iF(){let e=G(),[t,n]=J.useState(null),[r,i]=J.useState(null),[a,o]=J.useState(``),s=J.useRef(null),c=J.useRef(null),l=J.useRef(null),u=J.useRef(null);J.useEffect(()=>(SP(e=>new Promise(t=>{s.current=t,o(``),n(e)})),CP(e=>new Promise(t=>{c.current=t,i(e)})),()=>{SP(null),CP(null)}),[]);let d=e=>{let t=s.current;s.current=null,n(null),o(``),t?.(e)},f=e=>{let t=c.current;c.current=null,i(null),t?.(e)};if(cv({onCancel:()=>d(null),initialFocus:l,open:t!==null,stopOtherKeys:!1}),cv({onCancel:()=>f(!1),initialFocus:u,open:r!==null}),t){let n=()=>{a.length>0&&d(a)},r=t.kind===`password`;return d0.createPortal(Q.jsx(iv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&d(null)},children:Q.jsxs(aF,{role:`dialog`,"aria-modal":`true`,children:[Q.jsx(ov,{children:e(r?`password_prompt`:`passphrase_prompt`)}),Q.jsx(oF,{$error:!!t.error,children:t.error??e(r?`password_prompt_message`:`passphrase_prompt_message`)}),Q.jsx(sF,{title:t.connectionLabel,children:t.connectionLabel}),Q.jsx(cF,{onChange:e=>o(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),d(null))},ref:l,spellCheck:!1,type:`password`,value:a}),Q.jsxs(pF,{children:[Q.jsx(ir,{onClick:()=>d(null),type:`button`,children:e(`cancel`)}),Q.jsx(Cn,{disabled:a.length===0,onClick:n,type:`button`,children:e(`ok`)})]})]})}),document.body)}return r?d0.createPortal(Q.jsx(iv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&f(!1)},children:Q.jsxs(aF,{role:`dialog`,"aria-modal":`true`,children:[Q.jsx(ov,{children:e(`host_key_title`)}),Q.jsx(oF,{children:e(`host_key_message`,{host:r.host,port:r.port})}),Q.jsx(sF,{title:r.connectionLabel,children:r.connectionLabel}),Q.jsxs(lF,{children:[Q.jsx(uF,{children:e(`host_key_algorithm`)}),Q.jsx(dF,{children:r.algorithm}),Q.jsx(uF,{children:e(`host_key_fingerprint`)}),Q.jsx(fF,{children:r.fingerprint})]}),Q.jsxs(pF,{children:[Q.jsx(ir,{onClick:()=>f(!1),type:`button`,children:e(`cancel`)}),Q.jsx(Cn,{onClick:()=>f(!0),ref:u,type:`button`,children:e(`trust_and_connect`)})]})]})}),document.body):null}var aF=H(av)`
    width: min(460px, 100%);
`,oF=H.p`
    margin: 0 0 8px;
    color: ${({$error:e})=>e?`#fca5a5`:`var(--text-secondary)`};
    font-size: 12px;
    line-height: 1.55;
`,sF=H.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cF=H(pn)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,lF=H.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 5px 10px;
    align-items: baseline;
    margin-bottom: 4px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    font-size: 11px;
`,uF=H.span`
    color: var(--text-muted);
`,dF=H.span`
    color: var(--text-primary);
    font-family: var(--font-mono);
    overflow-wrap: anywhere;
`,fF=H(dF)`
    font-size: 10px;
    line-height: 1.5;
`,pF=H(sv)`
    margin-top: 16px;
`;function mF({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=G(),v=J.useRef(null),y=c??_(`search_this_folder`);J.useEffect(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return Q.jsxs(hF,{children:[Q.jsx(ae,{}),Q.jsx(gF,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&Q.jsxs(Q.Fragment,{children:[Q.jsx(_F,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&Q.jsx(vF,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:Q.jsx(Tt,{size:12})}),Q.jsx(vF,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:Q.jsx(on,{size:12})}),Q.jsx(vF,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:Q.jsx(on,{size:12})})]}),Q.jsx(yF,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),Q.jsx(yF,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&Q.jsx(bF,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?Q.jsx(nr,{size:12}):Q.jsx(ra,{size:12})}),Q.jsx(vF,{onClick:h,title:_(`close_search_esc`),type:`button`,children:Q.jsx(gn,{size:12})})]})}var hF=H.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${er}
    color: var(--text-muted);
    ${it}
`,gF=H.input`
    width: 180px;
    padding: 4px 2px;
    border: 0;
    background: transparent;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 12px;
    outline: none;

    &::placeholder {
        color: var(--text-muted);
    }
`,_F=H.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,vF=H.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;

    svg {
        transform: ${({$chevron:e,$down:t})=>e?`rotate(${t?`90deg`:`-90deg`})`:`none`};
    }

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:disabled {
        background: transparent;
        color: var(--text-secondary);
        opacity: 0.35;
        cursor: default;
    }
`,yF=H.button`
    min-width: 24px;
    height: 22px;
    padding: 0 4px;
    border: 1px solid ${({$on:e})=>e?`var(--border-color-focus)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.18)`:`transparent`};
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font-family: var(--font-mono);
    font-size: 10px;
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
    }
`,bF=H(yF)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function xF(e,t,n,r){if(t<=0||n<=0)return 10;let i=e.right-12,a=e.bottom-10,o=i-t,s=a-n,c=10;for(let t of r)t.right<=t.left||t.bottom<=t.top||o<t.right&&i>t.left&&s<t.bottom&&a>t.top&&(c=Math.max(c,e.bottom-t.top+8));return c}function SF(){let[e,t]=J.useState(!1),[n,r]=J.useState(!1);return J.useEffect(()=>{if(!R.available)return;let e=!1;Sp().then(n=>{e||t(n.rounded===!0)},()=>void 0);let n=R.on(e=>{let t=e;t.type===`window.state`&&typeof t.data?.maximized==`boolean`&&r(t.data.maximized)});return()=>{e=!0,n()}},[]),J.useEffect(()=>{document.documentElement.classList.toggle(`window-rounded`,e)},[e]),e&&!n}function CF({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=G(),s=h_(),[c,l]=J.useState(!1),[u,d]=J.useState(``),[f,p]=J.useState([]),[m,h]=J.useState(0),[g,_]=J.useState(null),[v,y]=J.useState(null),b=oO(),x=cO(),S=J.useRef(null),C=J.useRef(null),w=J.useRef(0),T=hn(e),E=T?b[`${T.deviceId}/${T.shareId}`]??null:null,D=Ti(e),O=D?x.find(e=>e.id===D.connectionId)?.name??null:null;J.useEffect(()=>{c||d(EF(e))},[e,c]),J.useEffect(()=>{r&&r!==w.current&&(w.current=r,d(EF(e)),l(!0))},[r,e]),J.useEffect(()=>{c&&S.current?.select()},[c]),J.useEffect(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let k=()=>{d(EF(e)),l(!0)},ee=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};J.useEffect(()=>{if(!c){p([]);return}let e=nI(u);if(!e){p([]);return}let t=new AbortController,n=window.setTimeout(()=>{Cd(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));p(i),h(0)},()=>{t.signal.aborted||p([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[u,c]);let te=(e,t=!1)=>{l(!1),i(e.path,t)};if(J.useLayoutEffect(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return Q.jsxs(cI,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[Q.jsxs(fI,{children:[Q.jsx(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${EF(t.path)}/`)}else e.key===`Enter`?f.length>0?te(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):ee(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),Q.jsx(sn,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:Q.jsx(gn,{size:12})}),Q.jsx(sn,{$apply:!0,onClick:ee,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:Q.jsx(Tt,{size:14})})]}),f.length>0&&g&&d0.createPortal(Q.jsx(lI,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>Q.jsxs(uI,{$active:t===m,onClick:t=>te(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[Q.jsx(t5,{isDirectory:!0,name:e.name,path:e.path,size:14}),Q.jsx(dI,{children:e.name})]},e.path))}),document.body)]});let A=t?[{label:t,path:e,icon:n}]:wF(e,E)??TF(e,O)??tI(e,s.places);return Q.jsxs(Q.Fragment,{children:[Q.jsx(rI,{onClick:k,title:o(`click_to_type_a_path`),children:A.map((t,n)=>Q.jsxs(iI,{$last:n===A.length-1,children:[n>0&&Q.jsx(oI,{children:Q.jsx(on,{size:9})}),Q.jsxs(sI,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a&&!F(t.path)?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?Q.jsx(aI,{children:Q.jsx(n8,{place:t.place,size:13})}):t.icon&&Q.jsx(aI,{children:t.icon}),t.label]})]},t.path))}),v&&Q.jsx(f0,{items:[{label:o(`open`),icon:Q.jsx(ue,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:Q.jsx(io,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:Q.jsx(ln,{size:14}),separatorBefore:!0,onSelect:()=>void i0(v.path)},...!fO(v.path)&&!F(v.path)?[{label:o(`properties`),icon:Q.jsx(bi,{size:14}),onSelect:()=>void _h([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function wF(e,t){let n=hn(e);if(!n)return null;let r=lt(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:Q.jsx(wt,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function TF(e,t){let n=Ti(e);if(!n)return null;let r=N(n.connectionId),i=[{label:t??n.connectionId,path:r,icon:Q.jsx(mn,{size:13})}],a=n.path.split(`/`).filter(Boolean);for(let e=0;e<a.length;e++){let t=`/${a.slice(0,e+1).join(`/`)}`;i.push({label:a[e],path:N(n.connectionId,t)})}return i}function EF(e){return d(e)===`\\`?e.replace(/\\/g,`/`):e}function eI(e){let t=d(e),n=t===`/`?e.split(`/`).filter(e=>e.length>0):e.split(/[\\/]/).filter(e=>e.length>0),r=[];if(t===`/`){let t=e.startsWith(`/`);t&&r.push({label:`/`,path:`/`});let i=t?`/`:``;for(let e of n)i=i===`/`?`/${e}`:i.length===0?e:`${i}/${e}`,r.push({label:e,path:i});return r}let i=``;return n.forEach((e,t)=>{i=t===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`,r.push({label:e,path:i})}),r}function tI(e,t){let n=eI(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>z(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function nI(e){if(fO(e)||cn(e)||F(e))return null;let t=d(e)===`/`?e.lastIndexOf(`/`):Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var rI=H.div`
    display: flex;
    align-items: center;
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 10px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    overflow: hidden;
    cursor: text;
    font-family: var(--font-path), var(--font-cjk);
    transition: border-color 130ms ease, background 130ms ease, box-shadow 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        background: var(--bg-input);
        box-shadow: inset 0 0 0 1px rgba(var(--accent-secondary-rgb), 0.08);
    }
`,iI=H.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,aI=H.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,oI=H.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,sI=H.button`
    display: inline-flex;
    align-items: center;
    padding: 4px 8px;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: -1px;
    }
`,cI=H.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,lI=H.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${er}
    animation: yafm-path-in 130ms cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: top left;

    @keyframes yafm-path-in {
        from {
            opacity: 0;
            transform: translateY(-4px) scale(0.99);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }
`,uI=H.button`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 6px 8px;
    border: 0;
    border-radius: var(--radius-sm);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`transparent`};
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;
    transition: background 100ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.14);
    }
`,dI=H.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fI=H(st)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 4px 0 10px;
    border-radius: var(--radius-md);
    gap: 4px;

    input {
        flex: 1;
        min-width: 0;
        font-family: var(--font-mono);
        font-size: 12px;
    }
`,pI={quick:{title:`quick_access`,addOrder:0,defaultOrder:0,defaultView:`grid`,addable:!0,defaultPinned:!0},recent:{title:`recent`,addOrder:1,defaultOrder:2,addable:!0,defaultPinned:!0},frequent:{title:`frequent`,addOrder:2,defaultOrder:1,addable:!0,defaultPinned:!0},drives:{title:`drives`,addLabel:`this_pc`,addOrder:3,defaultOrder:3,addable:!0,defaultPinned:!0},folder:{title:`folder_2`,addOrder:6,addable:!0,defaultPinned:!1,selfFramed:!0,resizable:!0},share:{title:`shared`,addOrder:4,defaultOrder:8,addable:!0,defaultPinned:!1},favorites:{title:`favorites`,addOrder:5,defaultOrder:9,addable:!0,defaultPinned:!1},network:{title:`network`,addOrder:7,defaultOrder:4,addable:!0,defaultPinned:!1},cloud:{title:`cloud`,addOrder:8,defaultOrder:5,addable:!0,defaultPinned:!1},wsl:{title:`wsl`,addOrder:9,defaultOrder:6,platforms:[`windows`],addable:!0,defaultPinned:!1},ssh:{title:`ssh`,addOrder:10,defaultOrder:7,addable:!0,defaultPinned:!1}},mI=pI;function hI(e){return mI[e]??mI.folder}var gI=Object.keys(pI),_I=gI.filter(e=>mI[e].defaultOrder!==void 0).sort((e,t)=>(mI[e].defaultOrder??0)-(mI[t].defaultOrder??0));Object.fromEntries(gI.map(e=>[e,mI[e].title]));var vI=_I.filter(e=>mI[e].defaultPinned),yI=gI.filter(e=>mI[e].addable).sort((e,t)=>(mI[e].addOrder??2**53-1)-(mI[t].addOrder??2**53-1));function bI(e,t){let n=mI[e].platforms;if(!n||t===void 0)return!0;let r=t.toLowerCase();return n.some(e=>e===r)}function xI(e){return gI.filter(t=>bI(t,e))}function SI(e){return _I.filter(t=>bI(t,e))}var CI=[`quick`,`recent`,`frequent`,`drives`,`folder`,`share`,`favorites`];function wI(e,t,n){let r=SI(n),i=function(e){let t=e&&e.length>0?e:CI;return new Set(t.map(e=>xb(e)))}(t),a=r.filter(e=>!i.has(e));if(a.length===0)return[...e];let o=[...e],s=new Set(o.map(e=>xb(e))),c=new Map(r.map((e,t)=>[e,t]));for(let e of a){if(s.has(e))continue;let t=c.get(e)??r.length,n=o.findIndex(e=>{let n=c.get(xb(e));return n!==void 0&&n>t});o.splice(n<0?o.length:n,0,e),s.add(e)}return o}function TI(e,t=``,n){let r=e?.overviewPanels,i=e?.overviewHidden??[],a=r==null?SI(n):wI(r,e?.overviewPanelCatalog,n),o=[...new Set(a)].filter(e=>!i.includes(e)&&function(e){return e.startsWith(`folder:`)||bb(e)?!0:gI.some(t=>t!==`folder`&&(e===t||e.startsWith(`${t}:`)))}(e)&&bI(xb(e),n)),s=e?.overviewTitles??{},c=e?.overviewViews??{},l=e?.overviewIcons??{},u=e?.overviewPinned??function(e){return vI.filter(t=>bI(t,e))}(n);return o.map(n=>{let r=xb(n),i=hI(r);return{id:n,kind:r,path:r===`folder`?bb(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:s[n]??function(e,t){return bb(e)?`home`:t===`folder`?no(e.slice(7))||e:`${hI(t).title}${function(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}(e)}`}(n,r),view:c[n]===`grid`?`grid`:c[n]===`list`?`list`:i.defaultView??`list`,icon:l[n],pinned:u.includes(n)}})}var EI={onedrive:`OneDrive`,"google-drive":`Google Drive`,dropbox:`Dropbox`,icloud:`iCloud Drive`,nextcloud:`Nextcloud`,owncloud:`ownCloud`,pcloud:`pCloud`,mega:`MEGA`,box:`Box`,wsl:`WSL`,smb:`SMB`,nfs:`NFS`,ssh:`SSH`,webdav:`WebDAV`,afp:`AFP`,seafile:`Seafile`,"synology-drive":`Synology Drive`,"proton-drive":`Proton Drive`,filen:`Filen`,kdrive:`kDrive`,jottacloud:`Jottacloud`,"yandex-disk":`Yandex Disk`,koofr:`Koofr`};function eL(e){return!e.kind||e.kind===`volume`}function tL(e){return e.provider&&EI[e.provider]?EI[e.provider]:e.format?e.format.toUpperCase():e.kind===`wsl`?`WSL`:e.kind===`cloud`?`Cloud`:e.kind===`network`?`Network`:``}function nL({drive:e,size:t=18}){return e.kind===`cloud`?Q.jsx(Ei,{size:t}):e.kind===`wsl`?Q.jsx(mn,{size:t}):e.kind===`network`?Q.jsx(wt,{size:t}):Q.jsx(Sr,{size:t})}function rL({value:e,onChange:t,onCommit:n,onCancel:r,maxLength:i=120}){let a=G();return Q.jsxs(iL,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[Q.jsx(`input`,{autoFocus:!0,maxLength:i,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&r()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),Q.jsx(aL,{onClick:r,title:a(`cancel`),type:`button`,children:Q.jsx(gn,{size:11})}),Q.jsx(aL,{$apply:!0,onClick:n,title:a(`rename_volume`),type:`button`,children:Q.jsx(Tt,{size:12})})]})}var iL=H.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    max-width: 100%;
    padding: 1px 2px 1px 6px;
    border: 1px solid var(--border-color-focus);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);

    input {
        min-width: 4ch;
        border: 0;
        outline: 0;
        background: transparent;
        color: var(--text-primary);
        font: inherit;
        font-size: 12.5px;
        /* The row or card around this editor refuses selection; the field itself must not, or a
           name could not be selected while it is being corrected. */
        user-select: text;
    }
`,aL=H.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: ${({$apply:e})=>e?`rgba(34, 197, 94, 0.22)`:`rgba(148, 163, 184, 0.2)`};
        color: ${({$apply:e})=>e?`#4ade80`:`var(--text-primary)`};
    }
`,oL=J.createContext(null);function sL(){let e=J.useContext(oL);if(!e)throw Error(`Overview panel components must be rendered inside OverviewView.`);return e}var cL=H.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: 5px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.24)`:`var(--bg-input)`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }

    img {
        width: 14px;
        height: 14px;
        object-fit: contain;
    }
`,lL=H.button`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 8px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,uL=H.div`
    position: relative;
    display: inline-flex;
`,dL=H.div`
    position: absolute;
    z-index: 40;
    top: calc(100% + 6px);
    right: 0;
    display: flex;
    flex-direction: column;
    min-width: 150px;
    padding: 5px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-float);
`,fL=H.button`
    padding: 6px 10px;
    border: 0;
    border-radius: 7px;
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,pL=H.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,mL=H.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
    animation: yafm-overview-in 460ms cubic-bezier(0.22, 1, 0.36, 1) both;

    @keyframes yafm-overview-in {
        from {
            opacity: 0;
            transform: translateY(7px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`,hL=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    /* Headers without a trailing action are shorter than one with a clear/open button, which
       would move their panel bodies a few pixels up. Keep every head one height so each row's
       panel cards start on the same line. */
    min-height: 26px;
`,gL=H.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,_L=H.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,vL=H.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,yL=H.input`
    width: 100%;
    max-width: 190px;
    padding: 3px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    outline: 0;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 13px;
    font-weight: 600;

    &:focus {
        border-color: var(--border-color-focus);
    }
`,bL=H.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,xL=H.div`
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    overflow: hidden;
    padding: 11px 13px;
    border: 1px solid ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-md);
    background: ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`var(--bg-card)`};
    color: var(--text-primary);
    font: inherit;
    text-align: left;
    cursor: ${({$plain:e})=>e?`default`:`pointer`};
    /* A card is one place, not a paragraph: dragging across the grid picks cards instead of
       painting their names and paths blue. */
    user-select: none;
    transition: background 130ms ease, border-color 130ms ease, transform 140ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 140ms ease;

    ${({$selected:e})=>e?`box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);`:``}
    &:hover {
        border-color: ${({$plain:e})=>e?`var(--border-color)`:`var(--border-color-hover)`};
        background: ${({$plain:e})=>e?`var(--bg-card)`:`var(--bg-card-hover)`};
        box-shadow: ${({$plain:e})=>e?`none`:`0 8px 20px rgba(0, 0, 0, 0.22)`};
        transform: ${({$plain:e})=>e?`none`:`translateY(-1px)`};
    }
`,SL=H.span`
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    border-radius: 8px;
    background: rgba(var(--accent-secondary-rgb), 0.16);
    color: var(--accent-primary);

    img {
        width: 18px;
        height: 18px;
        object-fit: contain;
    }
`,CL=H.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,wL=H.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,TL=H.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,EL=H.button`
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    overflow: hidden;
    min-height: ${({$height:e})=>e?`${e}px`:`0`};
    padding: 7px 10px;
    border: 1px solid ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$selected:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    text-align: left;
    cursor: pointer;
    /* The same rule as a card: a row is an entry of a list, so a drag over the panel selects
       entries and never the words written in them. */
    user-select: none;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }
`,eR=H.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,tR=H.button`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: ${({$row:e})=>e?`7px 10px`:`11px 13px`};
    border: 1px dashed var(--border-color-hover);
    border-radius: ${({$row:e})=>e?`var(--radius-sm)`:`var(--radius-md)`};
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    text-align: left;
    cursor: pointer;
    /* The placeholder entry sits in the same list, so it follows the same rule. */
    user-select: none;

    strong {
        font-size: ${({$row:e})=>e?`12.5px`:`13px`};
        font-weight: ${({$row:e})=>e?500:600};
    }

    &:hover {
        border-color: var(--border-color-focus);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,nR=H.span`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,rR=H.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,iR=H.span`
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-width: 0;
    color: var(--text-primary);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);

    svg {
        color: inherit;
        opacity: 0.9;
    }
`,aR=H.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: right;
    opacity: 0.85;
    transition: color 130ms ease;
`,oR=H(wL)`
    color: inherit;
    opacity: 0.8;
`,sR=H.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,cR=H.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,lR=H.button`
    display: inline-grid;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: inherit;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-secondary-rgb), 0.22);
    }
`,uR=H.button`
    position: ${({$inline:e})=>e?`static`:`absolute`};
    top: 5px;
    right: 5px;
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: rgba(148, 163, 184, 0.18);
    color: var(--text-secondary);
    cursor: pointer;

    &:hover {
        background: rgba(239, 68, 68, 0.25);
        color: #fca5a5;
    }
`,dR=H.button`
    display: inline-grid;
    place-items: center;
    width: 16px;
    height: 16px;
    margin-left: 4px;
    padding: 0;
    border: 0;
    border-radius: 4px;
    background: transparent;
    color: var(--text-muted);
    opacity: 0.55;
    vertical-align: -3px;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-secondary-rgb), 0.28);
        color: #c7d2fe;
        opacity: 1;
    }
`,fR=H.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`;function pR({editing:e=!1,renaming:t=!1}={}){return!e&&!t}function mR(e,t){let n=t.local??!0,r=[{label:e(`open`),icon:Q.jsx(ue,{size:14}),onSelect:t.onOpen}];return t.onOpenInNewTab&&r.push({label:e(`open_in_new_tab`),icon:Q.jsx(io,{size:14}),onSelect:t.onOpenInNewTab}),n&&(r.push({label:e(`copy_as_path`),icon:Q.jsx(ln,{size:14}),separatorBefore:!0,onSelect:()=>void i0(t.path)}),!t.isDirectory&&mp(no(t.path))===`image`&&r.push({label:e(`copy_image`),icon:Q.jsx(Ca,{size:14}),onSelect:()=>void eh(t.path).then(t=>{t||$(e(`could_not_copy_the_image`))})}),t.isDirectory&&r.push({label:e(`open_in_terminal`),icon:Q.jsx(mn,{size:14}),onSelect:()=>void xh(t.path)}),t.favorite&&r.push({label:e(t.favorite.active?`remove_from_favorites`:`add_to_favorites`),icon:t.favorite.active?Q.jsx(ha,{size:14}):Q.jsx(vn,{size:14}),onSelect:t.favorite.onSelect})),t.remove&&r.push({label:e(t.remove.label),icon:Q.jsx(gn,{size:14}),onSelect:t.remove.onSelect}),n&&r.push({label:e(t.platform===`windows`?`show_in_explorer`:`show_in_file_manager`),icon:Q.jsx(da,{size:14}),separatorBefore:!0,onSelect:()=>void Eh(t.path)},{label:e(`properties`),icon:Q.jsx(bi,{size:14}),onSelect:()=>void _h([t.path])}),r}var hR=H(p)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,gR=H(wr)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,_R=H(he)`
    user-select: none;
`;function vR({path:e,mode:t,iconSize:n,gridSize:r,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:c,showCheckboxes:u,visibilityVersion:d}){let f=G(),[p,m]=J.useState(null),[h,g]=J.useState(()=>new Set),[_,y]=J.useState(`name`),[b,x]=J.useState(!1),C=J.useRef(null),w=h_();J.useEffect(()=>{e&&(m(null),Sd(e).then(m,()=>m(null)))},[e,d]),J.useEffect(()=>{if(R.available)return xi(`fs.changed`,t=>{typeof t?.path==`string`&&z(t.path,e)&&Sd(e,!1,!1,0,void 0,void 0,!0).then(m,()=>void 0)})},[e]),J.useEffect(()=>g(new Set),[e]);let T=J.useMemo(()=>p?y9(dp(p.entries,{mode:t,iconSize:n,gridSize:r,sort:_,sortDescending:b,columns:[]}),v9,e=>e):[],[p,t,n,r,_,b]),E=J.useMemo(()=>T.flatMap(e=>e.items.map(e=>e.fullPath)),[T]);if(J.useEffect(()=>c?.([...h]),[h,c]),!p)return Q.jsx(fR,{children:f(`reading`)});let D=E.length>0&&h.size>=E.length,O=h.size>0&&!D,k=Math.max(34,n+14),ee=(e,t)=>{let n=e.ctrlKey||e.metaKey;g(r=>{if(e.shiftKey&&C.current!==null){let e=E.indexOf(C.current),i=E.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(E[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),C.current=t,e}return C.current=t,new Set([t])})},te=e=>{C.current=e,g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},j=(e,t)=>{g(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},ne=()=>{D?g(new Set):(C.current=E[0]??null,g(new Set(E)))},re=(e,t)=>{t.isDirectory?a(t.fullPath,Tg(e)):s?s(t.fullPath):fd(t.fullPath)},ie=e=>{let t=C_(e.name,e.isDirectory,null,f);if(!e.isDirectory)return f(`type_size`,{type:t,size:xt(e.size)});let n=p.counts[e.name];return n===void 0?t:f(`type_count_items`,{type:t,count:n})},ae=e=>{let t=g_(w,e.fullPath),n=h.has(e.fullPath);return Q.jsxs(ce,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:n,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>ee(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>re(t,e),title:e.name,children:[u&&Q.jsx(gR,{$checked:n,onClick:t=>{t.stopPropagation(),te(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:f(n?`deselect`:`select`),type:`button`,children:n&&Q.jsx(Tt,{size:10})}),Q.jsx(K,{children:Q.jsx(dt,{children:t&&w.useIcons?Q.jsx(n8,{place:t,size:A(r)}):Q.jsx(t5,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:A(r)})})}),Q.jsxs(_R,{children:[Q.jsx(Et,{children:t?.name||e.name}),Q.jsx(l,{children:ie(e)})]})]},e.fullPath)},oe=e=>{let t=g_(w,e.fullPath),r=h.has(e.fullPath);return Q.jsxs(EL,{as:`div`,$height:k,$selected:r,"data-path":e.fullPath,onClick:t=>ee(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>re(t,e),title:e.name,children:[u&&Q.jsx(wr,{$checked:r,onClick:t=>{t.stopPropagation(),te(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:f(r?`deselect`:`select`),type:`button`,children:r&&Q.jsx(Tt,{size:10})}),t&&w.useIcons?Q.jsx(n8,{place:t,size:n}):Q.jsx(t5,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:n}),Q.jsxs(eR,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(wL,{children:ie(e)})]})]},e.fullPath)};return Q.jsx(hR,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||g(new Set)},children:p.entries.length===0?Q.jsx(fR,{children:f(`this_folder_is_empty`)}):Q.jsxs(Q.Fragment,{children:[Q.jsxs(nt,{children:[u&&Q.jsxs(Q.Fragment,{children:[Q.jsx(i,{$checked:D,$partial:O,"aria-label":f(D?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),ne()},title:f(D?`select_none`:`select_all`),type:`button`,children:D?Q.jsx(Tt,{size:10}):O?Q.jsx(ht,{}):null}),Q.jsx(`span`,{children:f(D?`select_none`:`select_all`)})]}),Q.jsx(mb,{descending:b,onChange:y,onToggle:()=>x(e=>!e),options:pb,sort:_})]}),T.map(e=>{let n=e.items.map(e=>e.fullPath),a=n.filter(e=>h.has(e)).length,o=n.length>0&&a===n.length;return Q.jsxs(v,{children:[Q.jsxs(yt,{children:[u&&Q.jsx(i,{$checked:o,$partial:a>0&&!o,"aria-label":f(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),j(n,!o)},title:f(o?`select_none`:`select_all`),type:`button`,children:o?Q.jsx(Tt,{size:10}):a>0?Q.jsx(ht,{}):null}),f(e.label),Q.jsx(va,{children:e.items.length}),Q.jsx(S,{})]}),t===`grid`?Q.jsx(nn,{$size:r,children:e.items.map(ae)}):Q.jsx(TL,{children:e.items.map(oe)})]},e.id)})]})})}var yR=H.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,bR=H.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,xR=H.input`
    flex: 1;
    min-width: 0;
    height: 28px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11px;
    outline: none;

    &:focus {
        border-color: var(--border-color-focus);
    }

    &::placeholder {
        color: var(--text-muted);
    }
`,SR=H.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${_a}
`,CR=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,wR=H.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,TR=H(ui)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,ER=H.button`
    padding: 3px 10px;
    border: 1px solid var(--border-color-focus);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.12);
    color: var(--text-primary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.22);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;function ez({panel:e}){let t=G(),{drives:n,selectedPath:r,pickCard:i,onOpen:a,openCardMenu:o}=sL(),s=e.kind,c=n.filter(e=>e.kind===s);return c.length===0?Q.jsx(fR,{children:t(s===`network`?`no_network_locations_are_available`:s===`cloud`?`no_cloud_locations_are_available`:`no_wsl_distributions_are_available`)}):e.view===`grid`?Q.jsx(bL,{children:c.map(e=>Q.jsx(xL,{$plain:!1,$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,Tg(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,children:Q.jsxs(iR,{children:[Q.jsx(SL,{children:Q.jsx(nL,{drive:e,size:18})}),Q.jsxs(CL,{children:[Q.jsx(`strong`,{children:wa(e)}),Q.jsx(oR,{children:tL(e)})]})]})},e.name))}):Q.jsx(TL,{children:c.map(e=>Q.jsx(EL,{$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,Tg(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,type:`button`,children:Q.jsxs(iR,{children:[Q.jsx(nL,{drive:e,size:18}),Q.jsxs(eR,{children:[Q.jsx(`strong`,{children:wa(e)}),Q.jsx(oR,{children:tL(e)})]})]})},e.name))})}function tz(e){try{let e=globalThis.crypto?.randomUUID?.();if(e)return e}catch{}return`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function nz(e){return e.trim().toLowerCase().endsWith(`.pub`)}function rz(e){let t=e.trim().replace(/[\\/]+$/,``);return t.split(/[\\/]/).filter(Boolean).at(-1)??t}function iz(e){let t=e.trim().replace(/[\\/]+$/,``);return/^[a-zA-Z]:[\\/]/.test(t)||t.startsWith(`\\\\`)||t.startsWith(`//`)?t.replace(/\//g,`\\`).toLowerCase():t}function az(e,t,n){let r=new Set(n.map(e=>e.id)),i=new Map(t.filter(e=>!r.has(e.id)).map(e=>[e.id,e.path]));if(i.size===0)return null;let a=!1,o=e.map(e=>!e.keyId||!i.has(e.keyId)?e:(a=!0,{...e,keyId:null,keyPath:i.get(e.keyId)??e.keyPath}));return a?o:null}var oz=[{value:`password`,label:`authentication_password`},{value:`key`,label:`authentication_private_key`}],sz=[{value:`builtin`,label:`ssh_client_builtin`},{value:`system`,label:`ssh_client_system`}];function cz({connection:e,keys:t,onSaveKeys:n,onCancel:r,onSave:i}){let a=G(),o=J.useRef(null),s=J.useRef(e?.id??tz(`ssh`)),c=`__legacy__`,[l,u]=J.useState(e?.name??``),[d,f]=J.useState(e?.host??``),[p,m]=J.useState(String(e?.port??22)),[h,g]=J.useState(e?.username??``),[_,v]=J.useState(e?.client===`system`?`system`:`builtin`),[y,b]=J.useState(e?.auth===`key`?`key`:`password`),[x,S]=J.useState(()=>e?.keyId??(e?.keyPath?c:``)),[C,w]=J.useState(()=>[...t]),[T,E]=J.useState(e?.defaultPath??``),[D,O]=J.useState(!1),[k,ee]=J.useState(!1),te=t.map(e=>`${e.id} ${e.name} ${e.path}`).join(``);J.useEffect(()=>{w([...t])},[te]),cv({onCancel:()=>{D||r()},initialFocus:o,stopOtherKeys:!1});let A=d.trim(),j=h.trim(),ne=p.trim(),re=/^\d+$/.test(ne)?Number(ne):NaN,ie=Number.isInteger(re)&&re>=1&&re<=65535,ae=_===`system`,oe=C.find(e=>e.id===x),se=!ae&&y===`key`&&x.length>0&&x!==c&&!oe,ce=x===c&&!!e?.keyPath,le=oe?.path??(ce?e?.keyPath??``:``),M=!ae&&y===`key`&&nz(le),ue=A.length>0&&(ae||j.length>0)&&ie&&!M&&!se&&!k&&!D,de=async()=>{if(!ue)return;let t=T.trim(),n={id:s.current,name:l.trim()||(j?`${j}@${A}`:A),host:A,port:re,username:j,auth:y,keyPath:y===`key`&&ce&&e?.keyPath?.trim()||null,keyId:y===`key`&&oe?oe.id:null,defaultPath:t||null,client:_};O(!0);try{await i(n)}catch{}finally{O(!1)}},N=e=>{e.key===`Enter`&&(e.preventDefault(),de())},fe=async()=>{let r=await _1();if(!r)return;if(nz(r)){await $(a(`ssh_public_key_selected`));return}let i=r.trim(),o=iz(i),s=C.find(e=>iz(e.path)===o);if(s){S(s.id);return}let l={id:tz(`key`),name:rz(i),path:i},u=[...C,l];w(u),S(l.id),ee(!0);try{await n(u)}catch{w([...t]),S(e?.keyId??(e?.keyPath?c:``))}finally{ee(!1)}},P=[{value:``,label:a(`ssh_key_automatic`)},...e?.keyPath&&!e.keyId?[{value:c,label:rz(e.keyPath),title:e.keyPath}]:[],...se?[{value:x,label:a(`ssh_key_missing`)}]:[],...C.map(e=>({value:e.id,label:e.name||rz(e.path),title:e.path}))];return d0.createPortal(Q.jsx(iv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!D&&r()},children:Q.jsxs(lz,{"aria-modal":`true`,role:`dialog`,children:[Q.jsx(uz,{children:a(e?`edit_connection`:`add_connection`)}),Q.jsxs(dz,{children:[Q.jsx(fz,{children:a(`name`)}),Q.jsx(pz,{onChange:e=>u(e.target.value),onKeyDown:N,value:l})]}),Q.jsxs(dz,{children:[Q.jsx(fz,{children:a(`ssh_client`)}),Q.jsx(un,{onChange:e=>v(e===`system`?`system`:`builtin`),options:sz.map(e=>({value:e.value,label:a(e.label)})),value:_,width:236,zIndex:3700})]}),ae&&Q.jsx(_z,{children:a(`ssh_system_help`)}),Q.jsxs(dz,{children:[Q.jsx(fz,{children:a(`host`)}),Q.jsx(pz,{onChange:e=>f(e.target.value),onKeyDown:N,ref:o,spellCheck:!1,value:d})]}),Q.jsxs(dz,{children:[Q.jsx(fz,{children:a(`port`)}),Q.jsx(mz,{inputMode:`numeric`,onChange:e=>m(e.target.value),onKeyDown:N,value:p})]}),!ie&&Q.jsx(gz,{children:a(`port_invalid`)}),Q.jsxs(dz,{children:[Q.jsx(fz,{children:a(`username`)}),Q.jsx(pz,{onChange:e=>g(e.target.value),onKeyDown:N,spellCheck:!1,value:h})]}),!ae&&Q.jsxs(dz,{children:[Q.jsx(fz,{children:a(`authentication`)}),Q.jsx(un,{onChange:e=>b(e===`key`?`key`:`password`),options:oz.map(e=>({value:e.value,label:a(e.label)})),value:y,width:236,zIndex:3700})]}),!ae&&y===`key`&&Q.jsxs(Q.Fragment,{children:[Q.jsxs(dz,{children:[Q.jsx(fz,{children:a(`private_key_path`)}),Q.jsxs(hz,{children:[Q.jsx(un,{onChange:e=>S(e),options:P,value:x,width:236,zIndex:3700}),Q.jsx(bz,{disabled:k,onClick:()=>void fe(),type:`button`,children:a(`add_key`)})]})]}),M?Q.jsx(gz,{children:a(`ssh_public_key_selected`)}):se?Q.jsx(gz,{children:a(`ssh_key_missing`)}):oe?Q.jsx(_z,{children:oe.path}):ce?Q.jsx(_z,{children:a(`ssh_existing_key_path`,{path:e?.keyPath??``})}):Q.jsx(_z,{children:a(`private_key_help`)})]}),Q.jsxs(dz,{children:[Q.jsx(fz,{children:a(`default_remote_folder`)}),Q.jsx(pz,{onChange:e=>E(e.target.value),onKeyDown:N,placeholder:a(`default_remote_folder_hint`),spellCheck:!1,value:T})]}),Q.jsxs(vz,{children:[Q.jsx(yz,{disabled:D,onClick:r,type:`button`,children:a(`cancel`)}),Q.jsx(xz,{disabled:!ue,onClick:()=>void de(),type:`button`,children:a(`save`)})]})]})}),document.body)}var lz=H(av)`
    width: min(510px, 100%);
    padding: 18px;
`,uz=H(ov)`
    margin: 0 0 18px;
`,dz=H.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,fz=H.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,pz=H(e)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,mz=H(pz)`
    flex: 0 0 110px;
`,hz=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 0;
`,gz=H.div`
    margin: -8px 0 12px 124px;
    color: #fca5a5;
    font-size: 10px;
    line-height: 1.45;
`,_z=H.div`
    margin: -8px 0 12px 124px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.45;
`,vz=H(sv)`
    margin-top: 20px;
`,yz=H(ir)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,bz=H(yz)`
    flex-shrink: 0;
`,xz=H(Cn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,Sz=H(CL)`
    flex: 1;
    overflow: hidden;

    strong {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`,Cz=H(tR)`
    width: 100%;
`,wz=H.div`
    margin-top: 8px;
`,Tz=H.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    margin-left: auto;
`,Ez=H.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: ${({$danger:e})=>e?`rgba(248, 113, 113, 0.16)`:`rgba(var(--accent-secondary-rgb), 0.24)`};
        color: ${({$danger:e})=>e?`#fca5a5`:`var(--text-primary)`};
    }
`,eB=H(ui)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$state:e})=>e===`connected`?`rgba(var(--accent-rgb), 0.14)`:e===`busy`?`rgba(251, 191, 36, 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$state:e})=>e===`connected`?`var(--accent-primary)`:e===`busy`?`#fcd34d`:`var(--text-muted)`};
`;function tB({keys:e,onCancel:t,onSave:n}){let r=G(),i=J.useRef(null),[a,o]=J.useState(()=>e.map(e=>({...e}))),[s,c]=J.useState(!1);cv({onCancel:()=>{s||t()},initialFocus:i,stopOtherKeys:!1});let l=async()=>{let e=await _1();if(!e)return;if(nz(e)){await $(r(`ssh_public_key_selected`));return}let t=e.trim(),n=iz(t);a.some(e=>iz(e.path)===n)||o(e=>[...e,{id:tz(`key`),name:rz(t),path:t}])},u=(e,t)=>{o(n=>n.map(n=>n.id===e?{...n,name:t}:n))},d=e=>{o(t=>t.filter(t=>t.id!==e))},f=async()=>{if(!s){c(!0);try{await n(a.map(e=>({...e,name:e.name.trim()||rz(e.path)})))}catch{}finally{c(!1)}}};return d0.createPortal(Q.jsx(iv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!s&&t()},children:Q.jsxs(nB,{"aria-modal":`true`,role:`dialog`,children:[Q.jsx(rB,{children:r(`manage_ssh_keys`)}),Q.jsx(iB,{children:r(`ssh_keys_note`)}),a.length===0?Q.jsx(aB,{children:r(`no_ssh_keys_yet`)}):Q.jsx(oB,{children:a.map(e=>Q.jsxs(sB,{children:[Q.jsx(cB,{"aria-label":r(`name`),onChange:t=>u(e.id,t.target.value),spellCheck:!1,value:e.name}),Q.jsx(lB,{title:e.path,children:e.path}),Q.jsx(uB,{onClick:()=>d(e.id),title:r(`remove`),type:`button`,children:Q.jsx(gn,{size:10})})]},e.id))}),Q.jsx(dB,{children:Q.jsxs(ir,{onClick:()=>void l(),type:`button`,children:[Q.jsx(io,{size:12}),r(`add_key`)]})}),Q.jsxs(fB,{children:[Q.jsx(pB,{disabled:s,onClick:t,type:`button`,children:r(`cancel`)}),Q.jsx(mB,{disabled:s,onClick:()=>void f(),ref:i,type:`button`,children:r(`save`)})]})]})}),document.body)}var nB=H(av)`
    width: min(580px, 100%);
    padding: 18px;
`,rB=H(ov)`
    margin: 0 0 8px;
`,iB=H.p`
    margin: 0 0 14px;
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,aB=H.p`
    margin: 0 0 6px;
    padding: 14px 12px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    color: var(--text-secondary);
    font-size: 11px;
    line-height: 1.5;
`,oB=H.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-height: 260px;
    overflow-y: auto;
`,sB=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,cB=H(e)`
    flex: 0 0 150px;
    height: 28px;
    padding: 0 7px;
    font-size: 11px;
`,lB=H.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,uB=H.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: rgba(239, 68, 68, 0.14);
        color: #f87171;
    }
`,dB=H.div`
    margin-top: 10px;
`,fB=H(sv)`
    margin-top: 16px;
`,pB=H(ir)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;
`,mB=H(Cn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;
`,hB=J.createContext(null);function gB(){let e=J.useContext(hB);if(!e)throw Error(`Sidebar panel components must be rendered inside Sidebar.`);return e}var _B=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function vB(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{_B(t)&&e(t)}}}function yB(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}var bB=H.aside`
    position: absolute;
    z-index: 20;
    top: 8px;
    bottom: 8px;
    left: 8px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 52px;
    padding: 10px 8px;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), 0.78);
    backdrop-filter: blur(16px) saturate(115%);
    -webkit-backdrop-filter: blur(16px) saturate(115%);
    box-shadow: var(--shadow-float);
    transition: width 150ms ease, padding 150ms ease, box-shadow 150ms ease, background 150ms ease;

    html.has-wallpaper & {
        background: rgba(var(--bg-rgb), 0.52);
    }

    &::-webkit-scrollbar {
        display: none;
    }

    &:hover,
    &:focus-within {
        width: 228px;
        padding: 10px 10px;
        background: rgba(var(--bg-rgb), 0.90);
        box-shadow: var(--shadow-menu), 0 0 28px rgba(var(--accent-secondary-rgb), 0.06);
        overflow-y: auto;
        scrollbar-width: none;
    }

    &:not(:hover):not(:focus-within) ${()=>nV} {
        display: none;
    }

    &:hover ${()=>tV},
    &:focus-within ${()=>tV} {
        opacity: 1;
    }
`,xB=H.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,SB=H(xB)`
    margin-top: auto;
`,CB=H.div`
    display: flex;
    flex-direction: column;
`,wB=H.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${bB}:hover ${CB}:hover > &,
    ${bB}:focus-within ${CB}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,TB=H.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-height: 0;
    max-height: 40vh;
    padding-left: 10px;
    overflow-y: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        width: 0;
    }
`,EB=H.button`
    position: relative;
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    padding: 7px 8px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 12.5px;
    text-align: left;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease, transform 130ms ease;

    &::before {
        content: "";
        position: absolute;
        z-index: 2;
        left: -1px;
        top: 50%;
        width: 2px;
        height: 0;
        border-radius: 2px;
        background: var(--accent-primary);
        transform: translateY(-50%);
        transition: height 160ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    ${({$active:e})=>e&&`&::before { height: 56%; }`}
    svg {
        flex-shrink: 0;
        color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
        transition: color 130ms ease, transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
        transform: scale(${({$active:e})=>e?1.08:1});
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        border-color: var(--border-color);
        color: var(--text-primary);

        svg {
            transform: scale(1.08);
        }
    }

    &:active {
        transform: scale(0.99);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,eV=H.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;

    img {
        width: 16px;
        height: 16px;
        object-fit: contain;
    }
`,tV=H.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nV=H.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,rV=H.span`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,iV=H.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,aV=H.span`
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    min-width: 0;
    color: var(--text-primary);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);

    svg {
        color: inherit;
        opacity: 0.9;
    }
`,oV=H(tV)`
    flex: 1;
`,sV=H.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,cV=H.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lV=H.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    opacity: 0.85;
    transition: color 130ms ease;
`,uV=H(nV)`
    color: inherit;
    opacity: 0.78;
`;function dV({children:e}){return Q.jsx(EB,{as:`div`,$active:!1,children:Q.jsx(tV,{children:e})})}function fV({path:e,name:t,isDirectory:n=!1,active:r=!1,trackActive:i=!1,label:a,icon:o,title:s,onActivate:c,onPathMenu:l}){let u=h_(),d=g_(u,e),f=o??(d&&u.useIcons?Q.jsx(n8,{place:d}):Q.jsx(t5,{isDirectory:n,name:t,path:e,size:18}));return Q.jsxs(EB,{$active:r,"data-sidebar-active":i&&r?`true`:void 0,onClick:c,...vB(l),title:s??e,type:`button`,children:[f,Q.jsx(tV,{children:a??(d?.name||t)})]})}function pV({drive:e,active:t,trackActive:n=!1,showUsage:r=!1,onActivate:i,onPathMenu:a}){let o=eL(e),s=o&&e.totalSize>0?1-e.freeSpace/e.totalSize:0,c=Math.round(Math.min(Math.max(s,0),1)*100),l=ne(s),u=r&&o;return Q.jsxs(EB,{$active:t,"data-sidebar-active":n&&t?`true`:void 0,onClick:i,...vB(a),title:e.name,type:`button`,children:[u&&Q.jsx(rV,{"aria-hidden":`true`,children:Q.jsx(iV,{style:{width:`${c}%`,background:l}})}),Q.jsxs(aV,{children:[Q.jsx(nL,{drive:e}),Q.jsxs(oV,{children:[Q.jsxs(sV,{children:[Q.jsx(cV,{children:wa(e)}),u&&Q.jsxs(lV,{$ink:an(s),children:[c,`%`]})]}),Q.jsx(uV,{children:u?`${xt(e.freeSpace)} free`:tL(e)})]})]})]})}var mV=10,hV=40;function gV({panel:e}){let{drives:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=gB();return Q.jsx(Q.Fragment,{children:t.filter(t=>t.kind===e.kind).map(e=>Q.jsx(pV,{drive:e,active:r&&z(n,e.name),trackActive:!0,onActivate:t=>i(e.name,Tg(t)),onPathMenu:t=>a(t,e.name,!0,{favorite:!1,onOpen:()=>i(e.name,!1),onOpenInNewTab:()=>i(e.name,!0)})},e.name))})}var _V={quick:{icon:da,overviewBody:function({panel:e}){let t=G(),{places:n,editing:r,settings:i,selectedPath:a,readOnly:o,pickCard:s,onOpen:c,openCardMenu:l,setIconEditor:u,isPlaceIconOpen:d,setPlaceIcon:f,placeRename:p,setPlaceRename:m,renamePlaceName:h,placeDrop:g,addPlace:_,removePlace:v}=sL(),y=Sb(e,n,i),b=(n,r)=>l(n,r,!0,o?void 0:[{label:t(`remove_from_quick_access`),icon:Q.jsx(gn,{size:14}),onSelect:()=>void v(e,r)}]);return!r&&y.length===0?Q.jsx(fR,{children:t(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?Q.jsxs(bL,{children:[y.map(n=>Q.jsxs(xL,{$plain:r,$selected:a===n.path,...g(e,n.path),onClick:e=>{!r&&!s(n.path,!0)&&c(n.path,Tg(e))},onDoubleClick:()=>!r&&c(n.path,!1),onContextMenu:e=>pR({editing:r})&&b(e,n.path),title:n.path,children:[r&&Q.jsx(uR,{onClick:t=>{t.stopPropagation(),v(e,n.path)},title:t(`remove_from_quick_access`),type:`button`,children:Q.jsx(gn,{size:11})}),Q.jsxs(cR,{children:[r?Q.jsx(lR,{onClick:e=>{e.stopPropagation(),u(d(n.path)?null:{kind:`place`,id:n.path})},onPointerDown:e=>e.stopPropagation(),title:t(`change_icon`),type:`button`,children:Q.jsx(SL,{children:Q.jsx(n8,{place:n})})}):Q.jsx(SL,{children:Q.jsx(n8,{place:n})}),d(n.path)&&Q.jsx(oA,{onPick:e=>void f(n.path,e),value:i?.placeIcons?.[n.path]??n.icon})]}),Q.jsxs(CL,{children:[p?.path===n.path?Q.jsx(`strong`,{children:Q.jsx(rL,{onCancel:()=>m(null),onChange:e=>m({path:n.path,name:e}),onCommit:()=>void h(n.path,p?.name??``),value:p?.name??``})}):Q.jsxs(`strong`,{children:[n.name,r&&Q.jsx(dR,{onClick:e=>{e.stopPropagation(),u(null),m({path:n.path,name:n.name})},title:t(`rename_folder`),type:`button`,children:Q.jsx(k,{size:11})})]}),Q.jsx(wL,{children:n.path})]})]},n.path)),r&&Q.jsxs(tR,{onClick:()=>void _(e),title:t(`pin_a_folder_here`),type:`button`,children:[Q.jsx(SL,{children:Q.jsx(io,{size:15})}),Q.jsxs(CL,{children:[Q.jsx(`strong`,{children:t(`add_folder`)}),Q.jsx(wL,{children:t(`pin_a_directory_here`)})]})]})]}):Q.jsxs(TL,{children:[y.map(n=>Q.jsxs(EL,{$selected:a===n.path,...g(e,n.path),onClick:e=>{!r&&!s(n.path,!0)&&c(n.path,Tg(e))},onDoubleClick:()=>!r&&c(n.path,!1),onContextMenu:e=>pR({editing:r})&&b(e,n.path),title:n.path,type:`button`,children:[Q.jsxs(cR,{children:[r?Q.jsx(lR,{onClick:e=>{e.stopPropagation(),u(d(n.path)?null:{kind:`place`,id:n.path})},onPointerDown:e=>e.stopPropagation(),title:t(`change_icon`),type:`button`,children:Q.jsx(n8,{place:n,size:15})}):Q.jsx(n8,{place:n,size:15}),d(n.path)&&Q.jsx(oA,{onPick:e=>void f(n.path,e),value:i?.placeIcons?.[n.path]??n.icon})]}),Q.jsxs(eR,{children:[p?.path===n.path?Q.jsx(`strong`,{children:Q.jsx(rL,{onCancel:()=>m(null),onChange:e=>m({path:n.path,name:e}),onCommit:()=>void h(n.path,p?.name??``),value:p?.name??``})}):Q.jsxs(`strong`,{children:[n.name,r&&Q.jsx(dR,{onClick:e=>{e.stopPropagation(),u(null),m({path:n.path,name:n.name})},title:t(`rename_folder`),type:`button`,children:Q.jsx(k,{size:11})})]}),Q.jsx(wL,{children:n.path})]}),r&&Q.jsx(uR,{$inline:!0,onClick:t=>{t.stopPropagation(),v(e,n.path)},title:t(`remove_from_quick_access`),type:`button`,children:Q.jsx(gn,{size:11})})]},n.path)),r&&Q.jsxs(tR,{$row:!0,onClick:()=>void _(e),title:t(`pin_a_folder_here`),type:`button`,children:[Q.jsx(io,{size:15}),Q.jsxs(eR,{children:[Q.jsx(`strong`,{children:t(`add_folder`)}),Q.jsx(wL,{children:t(`pin_a_directory_here`)})]})]})]})},sidebarBody:function({panel:e}){let{places:t,settings:n,currentPath:r,showFiles:i,onNavigate:a,openPathMenu:o,removeQuickPlace:s,onSettingsChanged:c}=gB();return Q.jsx(Q.Fragment,{children:Sb(e,t,n).map(t=>{let n=i&&z(r,t.path);return Q.jsx(fV,{path:t.path,name:t.name,label:t.name,icon:Q.jsx(n8,{place:t}),isDirectory:!0,active:n,trackActive:!0,onActivate:e=>a(t.path,Tg(e)),onPathMenu:n=>o(n,t.path,!0,{onOpen:()=>a(t.path,!1),onOpenInNewTab:()=>a(t.path,!0),remove:c?{label:`remove_from_quick_access`,onSelect:()=>s(e,t.path)}:void 0})},t.path)})})}},recent:{icon:re,overviewBody:function({panel:e}){let t=G(),n=h_(),{recent:r,recentLimit:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c}=sL();if(r.length===0)return Q.jsx(fR,{children:t(`files_and_folders_you_open_show_up_here`)});let l=r.slice(0,i);return e.view===`grid`?Q.jsx(bL,{children:l.map(e=>{let t=g_(n,e.path);return Q.jsxs(xL,{$plain:!1,$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,Tg(t)):fd(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):fd(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,children:[Q.jsx(SL,{children:t&&n.useIcons?Q.jsx(n8,{place:t,size:18}):Q.jsx(t5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),Q.jsxs(CL,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(wL,{children:e.path})]})]},e.path)})}):Q.jsx(TL,{children:l.map(e=>{let t=g_(n,e.path);return Q.jsxs(EL,{$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,Tg(t)):fd(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):fd(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?Q.jsx(n8,{place:t,size:15}):Q.jsx(t5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),Q.jsxs(eR,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(wL,{children:e.path})]})]},e.path)})})},overviewActions:function(){let e=G(),{onRecentCleared:t}=sL();return Q.jsx(lL,{onClick:()=>void Sf().then(t),title:e(`clear`),type:`button`,children:e(`clear`)})},sidebarBody:function(){let{recent:e,recentLimit:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=gB();return Q.jsx(Q.Fragment,{children:e.slice(0,t).map(e=>{let t=r&&z(n,e.path);return Q.jsx(fV,{path:e.path,name:e.name,isDirectory:e.isDirectory,active:t,onActivate:t=>e.isDirectory?i(e.path,Tg(t)):void fd(e.path),onPathMenu:t=>a(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?i(e.path,!1):void fd(e.path),onOpenInNewTab:e.isDirectory?()=>i(e.path,!0):void 0})},e.path)})})}},frequent:{icon:wi,overviewBody:function({panel:e}){let t=G(),n=h_(),{historyVersion:r,selectCards:i,onOpen:a,onSelectionChange:o,openCardMenu:s}=sL(),[c,l]=J.useState(null),[u,d]=J.useState(null),f=e=>i?(d(e),o?.([e]),!0):!1;if(J.useEffect(()=>{bf().then(l,()=>l([]))},[r]),!c)return Q.jsx(fR,{children:t(`reading`)});if(c.length===0)return Q.jsx(fR,{children:t(`folders_you_open_often_show_up_here`)});let p=e=>en(t,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),m=(e,t)=>{f(e.path)||(e.isDirectory?a(e.path,t):fd(e.path))};return e.view===`grid`?Q.jsx(bL,{children:c.map(e=>{let t=g_(n,e.path);return Q.jsxs(xL,{$plain:!1,$selected:u===e.path,onClick:t=>m(e,Tg(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):fd(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,children:[Q.jsx(SL,{children:t&&n.useIcons?Q.jsx(n8,{place:t,size:18}):Q.jsx(t5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),Q.jsxs(CL,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(wL,{children:p(e)})]})]},e.path)})}):Q.jsx(TL,{children:c.map(e=>{let t=g_(n,e.path);return Q.jsxs(EL,{$selected:u===e.path,onClick:t=>m(e,Tg(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):fd(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?Q.jsx(n8,{place:t,size:15}):Q.jsx(t5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),Q.jsxs(eR,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(wL,{children:p(e)})]})]},e.path)})})},overviewActions:function(){let e=G(),{onHistoryChanged:t}=sL();return Q.jsx(lL,{onClick:()=>void Cf().then(()=>t?.()),title:e(`clear_the_frequent_list`),type:`button`,children:e(`clear`)})},sidebarBody:function(){let e=G(),{historyVersion:t,onNavigate:n,openPathMenu:r}=gB(),[i,a]=J.useState(null);return J.useEffect(()=>{bf().then(a,()=>a([]))},[t]),Q.jsx(Q.Fragment,{children:(i??[]).slice(0,15).map(t=>Q.jsx(fV,{path:t.path,name:t.name,isDirectory:t.isDirectory,title:en(e,t.count,`k_1_visit_path`,`count_visits_path`,{path:t.path}),onActivate:e=>t.isDirectory?n(t.path,Tg(e)):void fd(t.path),onPathMenu:e=>r(e,t.path,t.isDirectory,{onOpen:()=>t.isDirectory?n(t.path,!1):void fd(t.path),onOpenInNewTab:t.isDirectory?()=>n(t.path,!0):void 0})},t.path))})}},drives:{icon:Sr,overviewBody:function({panel:e}){let t=G(),{drives:n,editing:r,platform:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c,driveRename:l,setDriveRename:u,startDriveRename:d,applyDriveRename:f}=sL();if(n.length===0)return Q.jsx(fR,{children:t(`no_drives_are_available`)});let p=i===`windows`,m=n.map(n=>{let i=eL(n),m=i&&n.totalSize>0?1-n.freeSpace/n.totalSize:0,h=Math.round(Math.min(Math.max(m,0),1)*100),g=ne(m),_=i?Q.jsx(nR,{"aria-hidden":`true`,children:Q.jsx(rR,{style:{width:`${h}%`,background:g}})}):null,v=l?.drive.name===n.name,y=v?Q.jsx(rL,{maxLength:32,onCancel:()=>u(null),onChange:e=>u({drive:n,label:e}),onCommit:()=>void f(),value:l?.label??``}):Q.jsx(Q.Fragment,{children:wa(n)}),b=!v&&r&&p&&i&&Q.jsx(dR,{onClick:e=>{e.stopPropagation(),d(n)},title:t(`rename_volume`),type:`button`,children:Q.jsx(k,{size:11})}),x=i?Q.jsx(oR,{children:t(`free_free_of_total`,{free:xt(n.freeSpace),total:xt(n.totalSize)})}):Q.jsx(oR,{children:tL(n)});return e.view===`grid`?Q.jsxs(xL,{$plain:!1,$selected:a===n.name,onClick:e=>{!v&&o(n.name,!0)||v||s(n.name,Tg(e))},onDoubleClick:()=>!v&&s(n.name,!1),onContextMenu:e=>!v&&c(e,n.name,!0),title:n.name,children:[_,Q.jsxs(iR,{children:[Q.jsx(SL,{children:Q.jsx(nL,{drive:n,size:18})}),Q.jsxs(CL,{children:[Q.jsxs(`strong`,{children:[y,v&&En(n),b]}),x]}),i&&Q.jsxs(aR,{$ink:an(m),children:[h,`%`]})]})]},n.name):Q.jsxs(EL,{as:v?`div`:`button`,$selected:a===n.name,onClick:v?void 0:e=>{o(n.name,!0)||s(n.name,Tg(e))},onDoubleClick:v?void 0:()=>s(n.name,!1),onContextMenu:v?void 0:e=>c(e,n.name,!0),title:n.name,type:v?void 0:`button`,children:[_,Q.jsxs(iR,{children:[Q.jsx(nL,{drive:n,size:18}),Q.jsxs(eR,{children:[Q.jsxs(`strong`,{children:[y,v&&En(n),b]}),x]}),i&&Q.jsxs(aR,{$ink:an(m),children:[h,`%`]})]})]},n.name)});return e.view===`grid`?Q.jsx(bL,{children:m}):Q.jsx(TL,{children:m})},sidebarBody:function(){let{drives:e,currentPath:t,showFiles:n,onNavigate:r,openPathMenu:i}=gB();return Q.jsx(Q.Fragment,{children:e.map(e=>Q.jsx(pV,{drive:e,active:n&&z(t,e.name),showUsage:!0,onActivate:t=>r(e.name,Tg(t)),onPathMenu:t=>i(t,e.name,!0,{favorite:!1,onOpen:()=>r(e.name,!1),onOpenInNewTab:()=>r(e.name,!0)})},e.name))})}},folder:{icon:da,overviewBody:function({panel:e}){let{homePath:t,settings:n,panelSizes:r,visibilityVersion:i,openCardMenu:a,onOpen:o,onPick:s,onSelectionChange:c}=sL(),l=r[e.id]??Tb();return Q.jsx(vR,{gridSize:l.gridSize,iconSize:l.iconSize,mode:e.view,onContextMenu:a,onOpen:o,onPick:s,onSelectionChange:c,path:e.path??t,showCheckboxes:n?.showCheckboxes??du().showCheckboxes,visibilityVersion:i})},overviewActions:function({panel:e}){let t=G(),{homePath:n,onOpen:r}=sL();return Q.jsx(lL,{onClick:()=>r(e.path??n),title:t(`open_folder`),type:`button`,children:t(`open`)})},sidebarBody:function({panel:e}){let{homePath:t,onNavigate:n,openPathMenu:r}=gB(),i=e.path||t,[a,o]=J.useState(null);J.useEffect(()=>{i&&(o(null),Sd(i,!1).then(o,()=>o(null)))},[i]),J.useEffect(()=>{if(i&&R.available)return xi(`fs.changed`,e=>{typeof e?.path==`string`&&z(e.path,i)&&Sd(i,!1,!1,0,void 0,void 0,!0).then(o,()=>void 0)})},[i]);let s=a?.entries??[],c=s.filter(e=>e.isDirectory).slice(0,mV),l=s.filter(e=>!e.isDirectory).slice(0,hV),u=e=>{let t=()=>e.isDirectory?n(e.fullPath,!1):void fd(e.fullPath);return Q.jsx(fV,{path:e.fullPath,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.fullPath,Tg(t)):void fd(e.fullPath),onPathMenu:i=>r(i,e.fullPath,e.isDirectory,{onOpen:t,onOpenInNewTab:e.isDirectory?()=>n(e.fullPath,!0):void 0})},e.fullPath)};return Q.jsxs(Q.Fragment,{children:[c.map(u),l.map(u)]})}},share:{icon:wt,overviewBody:function(){let e=G(),{onOpen:t,platform:n}=sL(),[r,i]=J.useState([]),[a,o]=J.useState(null),[s,c]=J.useState(``),[l,u]=J.useState(null);J.useEffect(()=>{if(R.available)return d7().then(i,()=>void 0),R.on(e=>{e.type===`share.peers`&&u7().then(i,()=>void 0)})},[]);let d=async e=>{o(e.id);try{await f7(e.host,e.port)}finally{o(null)}},f=async()=>{let e=s.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){o(`manual`);try{await f7(n,r)}finally{o(null)}}};return Q.jsxs(Q.Fragment,{children:[Q.jsxs(yR,{children:[Q.jsxs(bR,{children:[Q.jsx(xR,{onChange:e=>c(e.target.value),onKeyDown:e=>{e.key===`Enter`&&f()},placeholder:e(`address_e_g_192_168_1_20_45701`),value:s}),Q.jsx(ER,{disabled:a!==null||!s.includes(`:`),onClick:()=>void f(),type:`button`,children:e(a===`manual`?`pairing`:`pair_by_address`)})]}),r.length===0&&Q.jsx(fR,{children:e(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),r.map(n=>Q.jsxs(SR,{children:[Q.jsxs(CR,{children:[Q.jsx(wt,{size:14}),Q.jsx(wR,{title:n.host,children:n.name}),Q.jsx(TR,{$online:n.online,filled:!0,padding:`1px 7px`,size:9.5,children:n.paired?n.online?e(`paired`):e(`offline`):e(`not_paired`)}),!n.paired&&n.online&&Q.jsx(ER,{disabled:a===n.id,onClick:()=>void d(n),type:`button`,children:a===n.id?e(`pairing`):e(`pair`)})]}),n.paired&&n.shares.length===0&&Q.jsx(wL,{children:e(`no_folders_are_shared_with_the_app_on_this_device`)}),n.shares.map(e=>Q.jsxs(EL,{onClick:r=>t(lt(n.id,e.id),Tg(r)),onContextMenu:t=>{t.preventDefault(),t.stopPropagation(),u({x:t.clientX,y:t.clientY,location:lt(n.id,e.id)})},title:`${n.name} · ${e.name}`,type:`button`,children:[Q.jsx(wt,{size:14}),Q.jsxs(eR,{children:[Q.jsx(`strong`,{children:e.name}),Q.jsx(wL,{children:n.name})]}),Q.jsx(vr,{size:12})]},e.id))]},n.id))]}),l&&Q.jsx(f0,{items:mR(e,{path:l.location,isDirectory:!0,local:!1,platform:n,onOpen:()=>t(l.location,!1),onOpenInNewTab:()=>t(l.location,!0)}),onClose:()=>u(null),x:l.x,y:l.y})]})},sidebarBody:function(){let e=G(),{onNavigate:t,openPathMenu:n}=gB(),[r,i]=J.useState(null);J.useEffect(()=>{u7().then(i,()=>i([]))},[]),J.useEffect(()=>R.on(e=>{e.type===`share.peers`&&u7().then(i,()=>void 0)}),[]);let a=(r??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return a.length===0?Q.jsx(dV,{children:e(`nothing_is_shared_yet`)}):Q.jsx(Q.Fragment,{children:a.map(({peer:e,share:r})=>Q.jsxs(EB,{$active:!1,onClick:n=>t(lt(e.id,r.id),Tg(n)),...vB(i=>n(i,lt(e.id,r.id),!0,{local:!1,favorite:!1,onOpen:()=>t(lt(e.id,r.id),!1),onOpenInNewTab:()=>t(lt(e.id,r.id),!0)})),title:`${e.name} · ${r.name}`,type:`button`,children:[Q.jsx(wt,{size:16}),Q.jsxs(tV,{children:[r.name,Q.jsx(nV,{children:e.name})]})]},`${e.id}:${r.id}`))})}},favorites:{icon:vn,overviewBody:function({panel:e}){let t=G(),n=h_(),{settings:r,save:i,editing:a,selectedPath:o,pickCard:s,onOpen:c,openCardMenu:l}=sL(),u=r?.favorites??[],d=async e=>{await i({favorites:u.filter(t=>t.path!==e)})},f=async(e,t)=>{e&&!u.some(t=>z(t.path,e))&&await i({favorites:[...u,{path:e,name:no(e)||e,isDirectory:t}]})},p=(e,t,n)=>{a||s(t,n)||(n?c(t,Tg(e)):fd(t))},m=a?Q.jsxs(Q.Fragment,{children:[Q.jsxs(tR,{$row:e.view===`list`,onClick:()=>void _1().then(e=>f(e,!1)),title:t(`pin_any_file_here`),type:`button`,children:[e.view===`list`?Q.jsx(io,{size:15}):Q.jsx(SL,{children:Q.jsx(io,{size:15})}),e.view===`list`?Q.jsxs(eR,{children:[Q.jsx(`strong`,{children:t(`add_file`)}),Q.jsx(wL,{children:t(`pin_any_file_here`)})]}):Q.jsxs(CL,{children:[Q.jsx(`strong`,{children:t(`add_file`)}),Q.jsx(wL,{children:t(`pin_any_file_here`)})]})]}),Q.jsxs(tR,{$row:e.view===`list`,onClick:()=>void g1().then(e=>f(e,!0)),title:t(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?Q.jsx(io,{size:15}):Q.jsx(SL,{children:Q.jsx(io,{size:15})}),e.view===`list`?Q.jsxs(eR,{children:[Q.jsx(`strong`,{children:t(`add_folder`)}),Q.jsx(wL,{children:t(`pin_any_folder_here`)})]}):Q.jsxs(CL,{children:[Q.jsx(`strong`,{children:t(`add_folder`)}),Q.jsx(wL,{children:t(`pin_any_folder_here`)})]})]})]}):null;return u.length===0&&!a?Q.jsx(fR,{children:t(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?Q.jsxs(bL,{children:[u.map(e=>{let r=g_(n,e.path);return Q.jsxs(xL,{$plain:a,$selected:o===e.path,onClick:t=>p(t,e.path,e.isDirectory),onDoubleClick:()=>!a&&c(e.path,!1),onContextMenu:t=>pR({editing:a})&&l(t,e.path,e.isDirectory),title:e.path,children:[a&&Q.jsx(uR,{onClick:t=>{t.stopPropagation(),d(e.path)},title:t(`remove_from_favorites`),type:`button`,children:Q.jsx(gn,{size:11})}),Q.jsx(SL,{children:r&&n.useIcons?Q.jsx(n8,{place:r,size:18}):Q.jsx(t5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),Q.jsxs(CL,{children:[Q.jsx(`strong`,{children:r?.name||e.name}),Q.jsx(wL,{children:e.path})]})]},e.path)}),m]}):Q.jsxs(TL,{children:[u.map(e=>{let r=g_(n,e.path);return Q.jsxs(EL,{$selected:o===e.path,onClick:t=>p(t,e.path,e.isDirectory),onDoubleClick:()=>!a&&c(e.path,!1),onContextMenu:t=>pR({editing:a})&&l(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[r&&n.useIcons?Q.jsx(n8,{place:r,size:15}):Q.jsx(t5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),Q.jsxs(eR,{children:[Q.jsx(`strong`,{children:r?.name||e.name}),Q.jsx(wL,{children:e.path})]}),a&&Q.jsx(uR,{$inline:!0,onClick:t=>{t.stopPropagation(),d(e.path)},title:t(`remove_from_favorites`),type:`button`,children:Q.jsx(gn,{size:11})})]},e.path)}),m]})},sidebarBody:function(){let e=G(),{settings:t,onNavigate:n,openPathMenu:r}=gB(),i=t?.favorites??[];return i.length===0?Q.jsx(dV,{children:e(`no_favorites_yet`)}):Q.jsx(Q.Fragment,{children:i.map(e=>Q.jsx(fV,{path:e.path,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.path,Tg(t)):void fd(e.path),onPathMenu:t=>r(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?n(e.path,!1):void fd(e.path),onOpenInNewTab:e.isDirectory?()=>n(e.path,!0):void 0})},e.path))})}},network:{icon:vr,overviewBody:ez,sidebarBody:gV},cloud:{icon:Ei,overviewBody:ez,sidebarBody:gV},wsl:{icon:mn,overviewBody:ez,sidebarBody:gV},ssh:{icon:mn,overviewBody:function({panel:e}){let t=G(),{settings:n,save:r,editing:i,onOpen:a}=sL(),o=n?.sshConnections??[],[s,c]=J.useState([]),[l,u]=J.useState(null),[d,f]=J.useState(null),[p,m]=J.useState(null),[h,g]=J.useState(null),_=J.useCallback(()=>{R.available&&e9().then(c,()=>void 0)},[]);J.useEffect(()=>{if(R.available)return _(),R.on(e=>{e.type===`ssh.changed`&&_()})},[_]);let v=new Map(s.map(e=>[e.id,e])),y=async(e,n)=>{if(!(i||l!==null)){u(e.id);try{let r=await rF(e,t);r&&(_(),a(r,n))}finally{u(null)}}},b=async e=>{try{c(await n9(e.id))}catch{_()}},x=async e=>{try{c(await r9(e.id))}catch{_()}},S=async e=>{let t=n?.sshConnections??[],i=t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?e:t):[...t,e];await r({sshConnections:i}),m(null)},C=async e=>{let t=az(n?.sshConnections??[],n?.sshKeys??[],e);await r(t?{sshKeys:e,sshConnections:t}:{sshKeys:e})},w=async()=>{let e=h;if(!e)return;g(null);let t=(n?.sshConnections??[]).filter(t=>t.id!==e.id);try{await r({sshConnections:t})}catch{return}v.get(e.id)?.connected&&n9(e.id).then(c,()=>_())},T=(e,t)=>{i||(e.preventDefault(),e.stopPropagation(),f({x:e.clientX,y:e.clientY,connection:t}))},E=e=>Q.jsxs(Tz,{children:[Q.jsx(Ez,{onClick:t=>{t.stopPropagation(),m({connection:e})},title:t(`edit`),type:`button`,children:Q.jsx(k,{size:11})}),Q.jsx(Ez,{$danger:!0,onClick:t=>{t.stopPropagation(),g(e)},title:t(`delete`),type:`button`,children:Q.jsx(gn,{size:11})})]}),D=e=>{let n=l===e.id?`busy`:v.get(e.id)?.connected?`connected`:`disconnected`;return Q.jsx(eB,{$state:n,filled:!0,padding:`1px 7px`,size:9.5,children:t(n===`busy`?`connecting`:n===`connected`?`connected`:`disconnected`)})},O=Q.jsxs(Cz,{$row:e.view===`list`,onClick:()=>m({connection:null}),title:t(`add_connection`),type:`button`,children:[e.view===`list`?Q.jsx(io,{size:15}):Q.jsx(SL,{children:Q.jsx(io,{size:15})}),e.view===`list`?Q.jsx(eR,{children:Q.jsx(`strong`,{children:t(`add_connection`)})}):Q.jsx(CL,{children:Q.jsx(`strong`,{children:t(`add_connection`)})})]}),ee=[];if(d){let e=d.connection,n=v.get(e.id)?.connected??!1;ee.push({label:t(`connect`),onSelect:()=>void y(e,!1),disabled:l!==null}),n&&ee.push({label:t(`disconnect`),onSelect:()=>void b(e)}),ee.push({label:t(`edit`),onSelect:()=>m({connection:e}),separatorBefore:!0},{label:t(`forget_host_key`),onSelect:()=>void x(e)},{label:t(`delete`),onSelect:()=>g(e),danger:!0,separatorBefore:!0})}let te=Q.jsxs(Q.Fragment,{children:[p&&Q.jsx(cz,{connection:p.connection,keys:n?.sshKeys??[],onSaveKeys:C,onCancel:()=>m(null),onSave:S},p.connection?.id??`new`),Q.jsx(ty,{confirmLabel:t(`delete`),danger:!0,message:h?t(`delete_connection_question`,{name:eF(h)}):``,onCancel:()=>g(null),onConfirm:()=>void w(),open:h!==null,title:t(`delete_connection`)}),d&&Q.jsx(f0,{items:ee,onClose:()=>f(null),x:d.x,y:d.y})]});return o.length===0?Q.jsxs(Q.Fragment,{children:[Q.jsx(fR,{children:t(`no_ssh_connections_yet`)}),Q.jsx(wz,{children:O}),te]}):e.view===`grid`?Q.jsxs(Q.Fragment,{children:[Q.jsxs(bL,{children:[o.map(e=>{let t=eF(e),n=EP(e);return Q.jsx(xL,{$plain:i,onClick:t=>{i||y(e,Tg(t))},onContextMenu:t=>{i||T(t,e)},title:n,children:Q.jsxs(iR,{children:[Q.jsx(SL,{children:Q.jsx(mn,{size:18})}),Q.jsxs(Sz,{children:[Q.jsx(`strong`,{children:t}),Q.jsx(oR,{children:n})]}),i?E(e):D(e)]})},e.id)}),i&&O]}),te]}):Q.jsxs(Q.Fragment,{children:[Q.jsxs(TL,{children:[o.map(e=>{let t=eF(e),n=EP(e);return Q.jsxs(EL,{onClick:t=>{i||y(e,Tg(t))},onContextMenu:t=>{i||T(t,e)},title:n,type:`button`,children:[Q.jsx(mn,{size:15}),Q.jsxs(eR,{children:[Q.jsx(`strong`,{children:t}),Q.jsx(wL,{children:n})]}),i?E(e):D(e)]},e.id)}),i&&O]}),te]})},overviewActions:function(){let e=G(),{settings:t,save:n}=sL(),[r,i]=J.useState(!1),[a,o]=J.useState(!1),s=async e=>{t&&(await n({sshConnections:[...t.sshConnections??[],e]}),i(!1))},c=async e=>{if(!t)return;let r=az(t.sshConnections??[],t.sshKeys??[],e);await n(r?{sshKeys:e,sshConnections:r}:{sshKeys:e})};return Q.jsxs(Q.Fragment,{children:[Q.jsx(lL,{onClick:()=>o(!0),title:e(`manage_ssh_keys`),type:`button`,children:e(`manage_ssh_keys`)}),Q.jsx(lL,{onClick:()=>i(!0),title:e(`add_connection`),type:`button`,children:e(`add_connection`)}),r&&Q.jsx(cz,{connection:null,keys:t?.sshKeys??[],onSaveKeys:c,onCancel:()=>i(!1),onSave:s}),a&&Q.jsx(tB,{keys:t?.sshKeys??[],onCancel:()=>o(!1),onSave:async e=>{await c(e),o(!1)}})]})},sidebarBody:function(){let e=G(),{settings:t,onNavigate:n}=gB(),[r,i]=J.useState(null),a=t?.sshConnections??[];if(a.length===0)return Q.jsx(dV,{children:e(`no_ssh_connections_yet`)});let o=async(t,a)=>{if(r===null){i(t.id);try{let r=await rF(t,e);r&&n(r,a)}finally{i(null)}}};return Q.jsx(Q.Fragment,{children:a.map(t=>{let n=eF(t),i=EP(t);return Q.jsxs(EB,{$active:!1,onClick:e=>void o(t,Tg(e)),title:`${n} · ${i}`,type:`button`,children:[Q.jsx(mn,{size:16}),Q.jsxs(tV,{children:[n,Q.jsx(nV,{children:r===t.id?e(`connecting`):i})]})]},t.id)})})}}},vV=Object.fromEntries(gI.map(e=>[e,{kind:e,...mI[e],..._V[e]}]));function yV(e){return vV[e]??vV.folder}yI.map(e=>vV[e]);function bV(e){return function(e){return yI.filter(t=>bI(t,e))}(e).map(e=>vV[e])}function xV({panel:e,size:t=16}){let n=bs(e.icon?.startsWith(`file:`)?e.icon.slice(5):null);if(n)return Q.jsx(`img`,{alt:``,src:n,style:{width:t,height:t,objectFit:`contain`}});let r=e.icon?vb[e.icon]:void 0;if(r)return Q.jsx(Q.Fragment,{children:r(t)});let i=yV(e.kind).icon;return Q.jsx(i,{size:t})}function SV(e,t,n,r){if(t.id===`quick`){let t=e.quickAccess??r,i=t.filter(e=>!z(e,n));return i.length===t.length?e:{...e,quickAccess:i}}let i=e.panelPlaces?.[t.id]??t.places??[],a=i.filter(e=>!z(e,n));return a.length===i.length?e:{...e,panelPlaces:{...e.panelPlaces,[t.id]:a}}}function CV({places:e,drives:n,recent:r,recentLimit:i,currentPath:a,activeKind:o,homePath:s=``,version:c=0,historyVersion:l=0,hiddenViews:u=[],hiddenPanels:d=[],asideRef:f,platform:p,favoritePaths:m=[],onAddFavorite:h,onRemoveFavorite:g,onSettingsChanged:_,onNavigate:v,onOpenView:y}){let[b,x]=J.useState([]),[S,C]=J.useState(null),w=G(),[T,E]=J.useState(null),D=J.useRef(null),O=J.useRef(0),k=J.useRef(Promise.resolve()),ee=J.useMemo(()=>new Set(m.map(_e)),[m]);J.useEffect(()=>{let e=!0,t=O.current;return fu().then(n=>{e&&O.current===t&&(D.current=n,E(n),x(TI(n,s,p).filter(e=>e.pinned)))},()=>{e&&O.current===t&&(D.current=null,E(null),x([]))}),()=>{e=!1}},[c,s,p]),J.useEffect(()=>{if(!R.available)return;let e=b.filter(e=>e.kind===`folder`).map(e=>e.path||s).filter(e=>e.length>0);return R.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>R.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[b,s]);let te=o===`files`,A=(e,t)=>{C({...yB(e),items:t})},j=(e,t)=>{A(e,function(e,t,n){return[{label:e(`open`),icon:Q.jsx(ue,{size:14}),onSelect:t},{label:e(`open_in_new_tab`),icon:Q.jsx(io,{size:14}),onSelect:n}]}(w,()=>y(t,!1),()=>y(t,!0)))},ne=(e,t,n,r)=>{let i=ee.has(_e(t)),a=r.favorite!==!1&&(i?g:h)?{active:i,onSelect:()=>i?g?.([t]):h?.([t])}:void 0;A(e,mR(w,{path:t,isDirectory:n,local:r.local,platform:p,onOpen:r.onOpen,onOpenInNewTab:r.onOpenInNewTab,favorite:a,remove:r.remove}))},ie=e=>{O.current+=1,D.current=e,E(e),x(TI(e,s,p).filter(e=>e.pinned))},ae=async()=>{try{ie(await fu())}catch{}},oe=(t,n)=>{k.current=k.current.then(async()=>{let r=D.current;if(!r)return;let i=SV(r,t,n,e.map(e=>e.path));if(i!==r){try{ie(await Su(i))}catch{await ae();return}_?.()}}).catch(()=>void 0)},se=e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},ce={places:e,drives:n,recent:r,recentLimit:i,settings:T,homePath:s,currentPath:a,showFiles:te,historyVersion:l,onNavigate:v,openPathMenu:ne,removeQuickPlace:oe,onSettingsChanged:_};return Q.jsxs(Q.Fragment,{children:[Q.jsxs(bB,{ref:f,"data-scrollbar":`none`,onKeyDown:se,children:[Q.jsxs(xB,{children:[!u.includes(`home`)&&Q.jsxs(EB,{$active:o===`home`,"data-sidebar-active":o===`home`?`true`:void 0,onClick:e=>y(`home`,Tg(e)),...vB(e=>j(e,`home`)),title:w(`overview`),type:`button`,children:[Q.jsx(ri,{}),Q.jsx(tV,{children:w(`overview`)})]}),!u.includes(`recycle`)&&Q.jsxs(EB,{$active:o===`recycle`,"data-sidebar-active":o===`recycle`?`true`:void 0,onClick:e=>y(`recycle`,Tg(e)),...vB(e=>j(e,`recycle`)),title:w(`recycle_bin`),type:`button`,children:[Q.jsx(t,{}),Q.jsx(tV,{children:w(`recycle_bin`)})]}),!u.includes(`gallery`)&&Q.jsxs(EB,{$active:o===`gallery`,"data-sidebar-active":o===`gallery`?`true`:void 0,onClick:e=>y(`gallery`,Tg(e)),...vB(e=>j(e,`gallery`)),title:w(`gallery`),type:`button`,children:[Q.jsx(Ca,{}),Q.jsx(tV,{children:w(`gallery`)})]}),!u.includes(`history`)&&Q.jsxs(EB,{$active:o===`history`,"data-sidebar-active":o===`history`?`true`:void 0,onClick:e=>y(`history`,Tg(e)),...vB(e=>j(e,`history`)),title:w(`history`),type:`button`,children:[Q.jsx(re,{}),Q.jsx(tV,{children:w(`history`)})]})]}),Q.jsx(hB.Provider,{value:ce,children:b.filter(e=>!d.includes(e.kind)).map(e=>{let t=yV(e.kind).sidebarBody;return Q.jsxs(CB,{children:[Q.jsxs(EB,{as:`div`,$active:!1,children:[Q.jsx(eV,{children:Q.jsx(xV,{panel:e,size:16})}),Q.jsx(tV,{children:w(e.title)})]}),Q.jsx(wB,{children:Q.jsx(TB,{"data-scrollbar":`none`,children:Q.jsx(t,{panel:e})})})]},e.id)})}),!u.includes(`settings`)&&Q.jsx(SB,{children:Q.jsxs(EB,{$active:o===`settings`,"data-sidebar-active":o===`settings`?`true`:void 0,onClick:e=>y(`settings`,Tg(e)),...vB(e=>j(e,`settings`)),title:w(`settings`),type:`button`,children:[Q.jsx(bi,{}),Q.jsx(tV,{children:w(`settings`)})]})})]}),S&&Q.jsx(f0,{items:S.items,onClose:()=>C(null),x:S.x,y:S.y})]})}function wV({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=G(),o=vO(),s=J.useRef(null),c=r;return bn(s,()=>c(!1),{enabled:n}),Q.jsxs(TV,{ref:s,children:[Q.jsx(mr,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:Q.jsx(me,{size:15})}),n&&Q.jsxs(di,{$maxHeight:`440px`,$width:`390px`,children:[Q.jsxs(yi,{children:[Q.jsxs(gr,{children:[Q.jsx(me,{size:12}),a(`recently_closed_tabs`)]}),Q.jsx(dr,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:Q.jsx(gn,{size:10})})]}),e.length===0?Q.jsx(rH,{children:a(`no_recently_closed_tabs`)}):Q.jsx(ar,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=mO(n);return Q.jsxs(EV,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[Q.jsx(gO,{location:n}),Q.jsxs(eH,{children:[Q.jsx(tH,{children:o(n)}),Q.jsx(nH,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var TV=H.div`
    position: relative;
    display: flex;
`,EV=H.button`
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 9px 12px;
    border: 0;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition: background 120ms ease;

    &:last-child {
        border-bottom: 0;
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
    }

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }
`,eH=H.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,tH=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nH=H.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rH=H.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function iH({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=G(),l=J.useRef(null),u=s;return bn(l,()=>u(!1),{enabled:o}),Q.jsxs(oH,{ref:l,children:[Q.jsx(mr,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:Q.jsx(V,{size:15})}),o&&Q.jsxs(di,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[Q.jsxs(yi,{children:[Q.jsxs(gr,{children:[Q.jsx(V,{size:12}),c(`all_tabs`)]}),Q.jsx(dr,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:Q.jsx(gn,{size:10})})]}),Q.jsxs(ar,{children:[Q.jsx(sH,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return Q.jsxs(cH,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[Q.jsx(lH,{children:Q.jsx(aH,{tab:e})}),Q.jsxs(uH,{children:[Q.jsxs(dH,{children:[e.pinned&&Q.jsx(fH,{children:Q.jsx(ge,{size:9})}),e.title]}),Q.jsxs(mH,{children:[n&&Q.jsxs(hH,{children:[Q.jsx(gH,{$color:n.color}),n.name]}),Q.jsx(pH,{children:e.path})]})]})]},e.id)}),Q.jsx(sH,{children:c(`saved_groups`)}),n.length===0?Q.jsx(vH,{children:c(`no_closed_groups`)}):n.map((e,t)=>Q.jsxs(cH,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[Q.jsx(lH,{children:Q.jsx(_H,{$color:e.color})}),Q.jsxs(uH,{children:[Q.jsx(dH,{children:e.name}),Q.jsx(pH,{children:en(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),Q.jsxs(yH,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[Q.jsx(re,{size:14}),c(`history`)]})]})]})}function aH({tab:e}){switch(e.kind){case`home`:return Q.jsx(to,{size:13});case`settings`:return Q.jsx(bi,{size:13});case`recycle`:return Q.jsx(t,{size:13});case`gallery`:return Q.jsx(Ca,{size:13});case`history`:return Q.jsx(re,{size:13});default:return e.archive?Q.jsx(ot,{size:13}):Q.jsx(da,{size:13})}}var oH=H.div`
    position: relative;
    display: flex;
`,sH=H.span`
    padding: 9px 12px 5px;
    ${yr}
    font-size: 9px;
`,cH=H.button`
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 8px 12px;
    border: 0;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition: background 120ms ease;

    &:last-child {
        border-bottom: 0;
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
    }
`,lH=H.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,uH=H.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,dH=H.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fH=H.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,pH=H.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mH=H.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,hH=H.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,gH=H.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,_H=H.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,vH=H.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,yH=H.button`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 12px;
    border: 0;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.04);
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,bH=H.span`
    position: absolute;
    top: 6px;
    right: 2px;
    min-width: 13px;
    height: 13px;
    padding: 0 3px;
    border-radius: 999px;
    background: var(--accent-primary);
    color: #fff;
    font-family: var(--font-mono);
    font-size: 8px;
    line-height: 13px;
    text-align: center;
`;function xH({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=G(),s=J.useRef(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return bn(s,()=>i(!1),{enabled:r}),Q.jsxs(CH,{ref:s,children:[Q.jsxs(wH,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?en(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[Q.jsx(de,{size:13}),l>0&&Q.jsx(bH,{children:l>9?`9+`:l})]}),r&&Q.jsxs(di,{$maxHeight:`396px`,$width:`348px`,children:[Q.jsxs(TH,{children:[Q.jsxs(gr,{children:[Q.jsx(de,{size:12}),o(`status_center`)]}),Q.jsxs(EH,{children:[Q.jsx(eU,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),Q.jsx(dr,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:Q.jsx(gn,{size:10})})]})]}),e.length===0?Q.jsx(tU,{children:o(`no_operations_yet`)}):Q.jsx(ar,{$padding:`4px`,children:e.map(e=>Q.jsx(SH,{onCancel:n,task:e},e.id))})]})]})}function SH({task:e,onCancel:t}){let n=G(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return Q.jsxs(nU,{children:[Q.jsxs(rU,{children:[Q.jsx(iU,{$state:e.state,children:e.state===`done`?Q.jsx(Tt,{size:10}):e.state===`failed`?Q.jsx(gn,{size:10}):Q.jsx(Si,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),Q.jsx(aU,{title:e.label,children:e.label}),s&&Q.jsx(oU,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&Q.jsxs(oU,{children:[xt(e.bytesDone),` / `,xt(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&Q.jsxs(oU,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&Q.jsx(sU,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:Q.jsx(gn,{size:9})})]}),o&&Q.jsx(cU,{children:Q.jsx(lU,{$percent:a,$indeterminate:r===0})}),e.error&&Q.jsx(uU,{children:e.error})]})}var CH=H.div`
    position: relative;
    display: flex;
`,wH=H(mr)`
    position: relative;
`,TH=H(yi)`
    gap: 10px;
`,EH=H.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,eU=H.button`
    padding: 4px 7px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,tU=H.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,nU=H.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${_}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,rU=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,iU=H.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,aU=H.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,oU=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,sU=H.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    margin-left: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
        color: #f87171;
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,cU=H.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,lU=H.div`
    width: ${({$percent:e,$indeterminate:t})=>t?`35%`:`${e}%`};
    height: 100%;
    border-radius: inherit;
    background: var(--accent-gradient);
    transition: width 120ms linear;
    animation: ${({$indeterminate:e})=>e?`yafm-task-slide 1.1s ease-in-out infinite`:`none`};

    @keyframes yafm-task-slide {
        0% {
            transform: translateX(-120%);
        }
        100% {
            transform: translateX(320%);
        }
    }
`,uU=H.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function dU(){if(!R.available)return[];try{return(await Tu.readBlock(`/history`)).rows.map(e=>{let t=pU(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await R.request(`fs.history.list`)).entries}}async function fU(e){return R.available?(await R.request(`fs.history.undoTo`,{id:e})).ok:!1}function pU(e){return typeof e==`string`?e:``}function mU({open:e,onOpenChange:t,shortcut:n=``}){let r=G(),[i,a]=J.useState([]),[o,s]=J.useState(!1),c=J.useRef(null),l=t,u=()=>void dU().then(a,()=>a([]));J.useEffect(()=>{if(!e)return;let t=()=>{document.hidden||u()};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[e]),bn(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await fU(e),u()}finally{s(!1)}};return Q.jsxs(_U,{ref:c,children:[Q.jsx(mr,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:Q.jsx(re,{size:14})}),e&&Q.jsxs(di,{$maxHeight:`440px`,$width:`390px`,children:[Q.jsxs(yi,{children:[Q.jsxs(gr,{children:[Q.jsx(re,{size:12}),r(`history`)]}),Q.jsx(dr,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:Q.jsx(gn,{size:10})})]}),i.length===0?Q.jsx(TU,{children:r(`no_operations_yet`)}):Q.jsx(ar,{children:i.map(e=>Q.jsxs(vU,{children:[Q.jsxs(yU,{children:[Q.jsxs(bU,{children:[Q.jsx(gU,{label:e.label}),hU(r,e.label)]}),Q.jsx(xU,{children:T(e.at)})]}),e.paths.length>0&&Q.jsxs(SU,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),Q.jsx(CU,{children:Q.jsx(wU,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function hU(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function gU({label:e}){return e.startsWith(`delete`)?Q.jsx(t,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?Q.jsx(ln,{size:13}):e.startsWith(`rename`)?Q.jsx(k,{size:13}):e.startsWith(`compress`)?Q.jsx(ot,{size:13}):e.startsWith(`new`)?Q.jsx(io,{size:13}):Q.jsx(ue,{size:13})}var _U=H.div`
    position: relative;
    display: flex;
`,vU=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,yU=H.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,bU=H.span`
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }
`,xU=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,SU=H.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,CU=H.div`
    display: flex;
    justify-content: flex-end;
`,wU=H(aa)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,TU=H.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,EU=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(EU||{}),eW=[0,1],tW=[1,0],nW=[2,3],rW=[3,2],iW={L:eW,M:tW,Q:nW,H:rW},aW=/^\d*$/,oW=/^[A-Z0-9 $%*+./:-]*$/,sW=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,cW=1,lW=40,uW=3,dW=3,fW=40,pW=10,mW=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],hW=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],gW=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<cW||e>lW)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,EU.Timing),this.setFunctionModule(e,6,e%2==0,EU.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,vW(r,e));this.setFunctionModule(8,7,vW(r,6)),this.setFunctionModule(8,8,vW(r,7)),this.setFunctionModule(7,8,vW(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,vW(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,vW(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,vW(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=vW(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,EU.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,EU.Alignment)}setFunctionModule(e,t,n,r=EU.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==aG(t,n))throw RangeError(`Invalid argument`);let r=hW[n[0]][t],i=mW[n[0]][t],a=Math.floor(iG(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=oG(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=sG(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(iG(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=vW(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?++r===5?e+=uW:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*fW),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*fW}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?++r===5?e+=uW:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*fW),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*fW}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=dW)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*pW}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function _W(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function vW(e,t){return!!(e>>>t&1)}var yW=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},bW=[1,10,12,14],xW=[2,9,11,13],SW=[4,8,16,16];function CW(e,t){return e[Math.floor((t+7)/17)+1]}function wW(e){let t=[];for(let n of e)_W(n,8,t);return new yW(SW,e.length,t)}function TW(e){if(!eG(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);_W(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new yW(bW,e.length,t)}function EW(e){if(!tG(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=sW.indexOf(e.charAt(n))*45;r+=sW.indexOf(e.charAt(n+1)),_W(r,11,t)}return n<e.length&&_W(sW.indexOf(e.charAt(n)),6,t),new yW(xW,e.length,t)}function eG(e){return aW.test(e)}function tG(e){return oW.test(e)}function nG(e,t){let n=0;for(let r of e){let e=CW(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function rG(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function iG(e){if(e<cW||e>lW)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function aG(e,t){return Math.floor(iG(e)/8)-mW[t[0]][e]*hW[t[0]][e]}function oG(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=cG(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=cG(n,2)}return t}function sG(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=cG(t,e))}return n}function cG(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function lG(e,t,n=1,r=40,i=-1,a=!0){if(!(cW<=n&&n<=r&&r<=lW)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=aG(o,t)*8,i=nG(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[tW,nW,rW])a&&s<=aG(o,e)*8&&(t=e);let c=[];for(let t of e){_W(t.mode[0],4,c),_W(t.numChars,CW(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=aG(o,t)*8;_W(0,Math.min(4,l-c.length),c),_W(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)_W(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new gW(o,t,u,i)}function uG(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?e===``?[]:eG(e)?[TW(e)]:tG(e)?[EW(e)]:[wW(rG(e))]:Array.isArray(e)?[wW(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=lG(c,iW[n],i,a,o,r),u=dG({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function dG(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=EU.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function fG(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function pG(e,t={}){let n=uG(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${fG(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${fG(a)}" d="${l.join(``)}"/>`,c+=`</svg>`}function mG({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=G(),[a,o]=J.useState(null),[s,c]=J.useState(!1),l=J.useRef(null),u=n;J.useEffect(()=>{let e=()=>{document.hidden||o7().then(o,()=>void 0)};e();let n=window.setInterval(e,t?2500:5e3);return document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(n),document.removeEventListener(`visibilitychange`,e)}},[t]),bn(l,()=>u(!1),{enabled:t});let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>z(t.path,e))??!1;return Q.jsxs(hG,{ref:l,children:[Q.jsxs(gG,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[Q.jsx(wt,{size:15}),a&&a.shares.length>0&&Q.jsx(bH,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&Q.jsxs(di,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[Q.jsxs(yi,{children:[Q.jsxs(gr,{children:[Q.jsx(rn,{size:12}),i(`share`)]}),Q.jsx(dr,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:Q.jsx(gn,{size:10})})]}),Q.jsxs(ar,{$gap:`6px`,$padding:`10px 12px 14px`,children:[Q.jsxs(_G,{children:[Q.jsx(tt,{size:15}),Q.jsxs(`span`,{children:[Q.jsx(`strong`,{children:a?.deviceName||i(`this_device`)}),Q.jsx(SG,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&Q.jsx(CG,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>Q.jsxs(wG,{children:[Q.jsxs(TG,{children:[Q.jsx(EG,{title:e.path,children:e.name}),Q.jsx(tK,{disabled:s,onClick:()=>void d(()=>c7(e.id)),title:i(`stop_sharing`),type:`button`,children:Q.jsx(gn,{size:10})})]}),Q.jsx(eK,{title:e.path,children:e.path}),Q.jsxs(nK,{children:[Q.jsxs(rK,{$active:e.mode===`client`,onClick:()=>void d(()=>l7(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[Q.jsx(tt,{size:11}),i(`app`)]}),Q.jsxs(rK,{$active:e.mode===`web`,onClick:()=>void d(()=>l7(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[Q.jsx(vr,{size:11}),i(`web`)]})]})]},e.id)),Q.jsxs(iK,{disabled:s||e.length===0||f,onClick:()=>void d(()=>s7(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[Q.jsx(io,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&Q.jsxs(aK,{children:[Q.jsxs(oK,{children:[Q.jsx(vr,{size:12}),i(`browser_access`)]}),Q.jsxs(yG,{children:[Q.jsx(bG,{children:a.urls.map(e=>Q.jsx(sK,{onClick:()=>void _r(e),type:`button`,children:e},e))}),a.preferredUrl&&Q.jsx(vG,{value:a.preferredUrl})]}),Q.jsx(SG,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var hG=H.div`
    position: relative;
    display: flex;
`,gG=H(mr)`
    position: relative;
`,_G=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${_a}

    span {
        display: flex;
        flex-direction: column;
        min-width: 0;
    }

    strong {
        color: var(--text-primary);
        font-size: 12px;
        font-weight: 600;
    }
`;function vG({value:e}){let t=G(),n=J.useMemo(()=>pG(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return Q.jsx(xG,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var yG=H.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,bG=H.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,xG=H.div`
    flex-shrink: 0;
    width: 84px;
    height: 84px;
    padding: 6px;
    border-radius: var(--radius-sm);
    background: #ffffff;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.28);

    svg {
        display: block;
        width: 100%;
        height: 100%;
    }
`,SG=H.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,CG=H.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,wG=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${_a}
`,TG=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,EG=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,eK=H.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tK=H.button`
    display: grid;
    flex-shrink: 0;
    place-items: center;
    width: 20px;
    height: 20px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover {
        background: rgba(232, 17, 35, 0.18);
        color: #ff8a95;
    }
`,nK=H.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,rK=H.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 8px;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: 999px;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,iK=H.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-top: 2px;
    padding: 8px;
    border: 1px dashed var(--border-color-hover);
    border-radius: var(--radius-md);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 11.5px;
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,aK=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,oK=H.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,sK=H.button`
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-align: left;
    cursor: pointer;
    overflow-wrap: anywhere;

    &:hover {
        text-decoration: underline;
    }
`,cK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:Q.jsx(`path`,{d:`M6.5 2 3.5 5l3 3`})}),lK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:Q.jsx(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),uK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:Q.jsx(`path`,{d:`m2 2 6 6M8 2 2 8`})}),dK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:Q.jsx(`path`,{d:`M2 5h6`})}),fK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:Q.jsx(`rect`,{height:6,width:6,x:2,y:2})}),pK=e=>Q.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[Q.jsx(`rect`,{height:6,width:6,x:3,y:1}),Q.jsx(`rect`,{height:6,width:6,x:1,y:3})]});function mK({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:s,onReorder:c,onTransferToTab:l,viewMenu:u,tasks:d,onClearTasks:f,onCancelTask:p,activityOpen:m,onActivityOpenChange:h,panel:g,onPanelChange:_,trayCount:v,trayVisible:y,onToggleTray:b,split:x,canSplit:S,onToggleSplit:C,details:w,canDetails:T,onToggleDetails:E,shortcuts:D,currentFolder:O,groups:k=[],selectedTabs:ee,onToggleGroup:te,onTabContextMenu:A,onGroupContextMenu:ne,onTabSelect:re,onReorderGroup:ie,onReorderToEnd:ae,onReorderGroupToEnd:oe,savedGroups:se=[],onRestoreSavedGroup:ce,onOpenHistory:le}){let M=G(),ue=xn(),de=vi(),[N,fe]=J.useState({left:!1,right:!1}),[P,pe]=J.useState(null),[F,me]=J.useState(null),[he,ge]=J.useState(null),[_e,ve]=J.useState(null),[ye,be]=J.useState(`before`),[Se,Ce]=J.useState(null),[we,Te]=J.useState(null),Ee=J.useRef(null),et=J.useRef(null),nt=J.useRef(null),rt=e.find(e=>e.id===t)?.kind,I=rt===`files`||rt===`recycle`||rt===`gallery`,it=J.useCallback(()=>{let e=et.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;fe(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);J.useEffect(()=>{it();let e=et.current;if(!e)return;let t=new ResizeObserver(it);return t.observe(e),()=>t.disconnect()},[it,e.length]),J.useEffect(()=>()=>{Ee.current&&window.clearTimeout(Ee.current.timer)},[]),J.useEffect(()=>{nt.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let at=e=>et.current?.scrollBy({left:e,behavior:`smooth`}),L=()=>{Ee.current&&window.clearTimeout(Ee.current.timer),Ee.current=null,ve(null)},ot=J.useRef(void 0),st=()=>{window.clearTimeout(ot.current),ot.current=void 0,ge(null)},ct=()=>{Se||(window.clearTimeout(ot.current),ot.current=window.setTimeout(()=>ge(null),160))},lt=()=>{window.clearTimeout(ot.current),ot.current=void 0},ut=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ge({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};J.useEffect(()=>()=>window.clearTimeout(ot.current),[]),J.useEffect(()=>{he&&!k.find(e=>e.id===he.id)?.collapsed&&ge(null)},[k,he]);let dt=e=>e.groupId?k.find(t=>t.id===e.groupId):void 0,ft=[],pt=new Map;for(let n of e){let e=dt(n);if(!e){ft.push({kind:`tab`,tab:n});continue}let r=pt.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},pt.set(e.id,r),ft.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let mt=e=>Q.jsxs(iq,{$active:e.id===t,$dragging:P===e.id,$dropTarget:_e===e.id,$dropAfter:ye===`after`,$pinned:!!e.pinned,$selected:ee?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!a5(t.dataTransfer)||!hK(e)||(t.preventDefault(),Ee.current?.id===e.id))return;L(),ve(e.id);let n=window.setTimeout(()=>{i(e.id),Ee.current=null},500);Ee.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Ee.current?.id===e.id||_e===e.id)&&L()},onDragEnd:()=>{pe(null),L()},onDragOver:t=>{if(F||P){if(e.id!==P&&e.groupId!==F){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(_e!==e.id||ye!==r)&&(ve(e.id),be(r))}t.preventDefault()}else a5(t.dataTransfer)&&hK(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>pe(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(F)ie?.(F,e.id,r),me(null);else if(P)c(P,e.id,r,e.groupId??null);else if(hK(e)&&a5(t.dataTransfer)){let{paths:n,move:r}=c5(t);n.length>0&&(i(e.id),l(n,e.path,!t.ctrlKey&&r))}pe(null),L()},onClick:t=>{re?re(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),A?.(e.id,t.clientX,t.clientY)},ref:e.id===t?nt:void 0,title:e.path||e.title,type:`button`,children:[Q.jsx(gK,{tab:e}),!e.pinned&&Q.jsx(aq,{children:e.title}),!e.pinned&&e.partner&&Q.jsxs(Q.Fragment,{children:[Q.jsx(oq,{children:`|`}),Q.jsx(_K,{place:e.partner.place}),Q.jsx(aq,{children:e.partner.title})]}),!e.pinned&&Q.jsx(sq,{"data-shortcut":t_(D.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:M(`close_tab`),children:Q.jsx(uK,{})})]},e.id),ht={onDragOver:e=>{(P||F)&&e.preventDefault()},onDrop:e=>{(P||F)&&(e.preventDefault(),F?(oe?.(F),me(null)):P&&(ae?.(P),pe(null),L()))}};return Q.jsxs(vK,{children:[Q.jsx(yK,{children:Q.jsx(tt,{size:20})}),Q.jsxs(bK,{children:[N.left&&Q.jsx(rq,{onClick:()=>at(-180),title:M(`scroll_tabs_left`),type:`button`,children:Q.jsx(cK,{})}),Q.jsx(xK,{"data-scrollbar":`none`,onScroll:it,onWheel:e=>{let t=et.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:et,children:ft.map(t=>t.kind===`group`?Q.jsxs(SK,{$color:t.group.color,children:[Q.jsxs(CK,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{st(),te?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),st(),ne?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>me(null),onDragOver:e=>{(F&&F!==t.group.id||P)&&e.preventDefault()},onDragStart:e=>{me(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(F){if(F===t.group.id)return;n.preventDefault(),o&&ie?.(F,o.id,a),me(null)}else P&&!r.some(e=>e.id===P)&&(n.preventDefault(),o&&c(P,o.id,a,t.group.id),pe(null))},onPointerEnter:e=>ut(t.group,e.currentTarget),onPointerLeave:ct,title:t.group.collapsed?M(`expand_group`):M(`collapse_group`),type:`button`,children:[Q.jsx(wK,{style:{background:t.group.color}}),Q.jsx(TK,{children:t.group.name}),Q.jsx(EK,{children:t.group.count}),Q.jsx(eq,{$collapsed:t.group.collapsed,children:Q.jsx(lK,{})})]}),t.tabs.map(mt)]},`group-${t.group.id}`):mt(t.tab))}),N.right&&Q.jsx(rq,{onClick:()=>at(180),title:M(`scroll_tabs_right`),type:`button`,children:Q.jsx(lK,{})}),Q.jsx(lq,{"data-shortcut":t_(D.newTab),onClick:s,title:M(`new_tab`),type:`button`,children:Q.jsx(io,{size:13})}),Q.jsx(cq,{...ht})]}),he&&(()=>{let t=k.find(e=>e.id===he.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:d0.createPortal(Q.jsx(tq,{onPointerEnter:lt,onPointerLeave:ct,style:{left:he.left,top:he.top},children:n.map(e=>Q.jsxs(nq,{$drop:we?.id===e.id?we.after?`after`:`before`:null,$dragging:Se===e.id,draggable:!0,onClick:()=>{st(),i(e.id)},onDragEnd:()=>{Ce(null),Te(null)},onDragOver:t=>{if(!Se||Se===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(we?.id!==e.id||we.after!==r)&&Te({id:e.id,after:r}),lt()},onDragStart:t=>{Ce(e.id),t.dataTransfer.effectAllowed=`move`,lt()},onDrop:n=>{if(!Se||Se===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();c(Se,e.id,n.clientY>r.top+r.height/2,t.id),Ce(null),Te(null),lt()},type:`button`,children:[Q.jsx(gK,{tab:e}),Q.jsx(`span`,{children:e.title})]},e.id))}),document.body)})(),Q.jsx(uq,{...de,...ht}),Q.jsxs(dq,{children:[Q.jsx(pq,{$active:x,"data-shortcut":t_(D.splitView),disabled:!S,onClick:C,title:M(x?`close_split_view`:`split_view`),type:`button`,children:Q.jsx(j,{size:15})}),Q.jsx(pq,{$active:w,"data-shortcut":t_(D.detailsPanel),disabled:!T,onClick:E,title:M(w?`hide_details_panel`:`show_details_panel`),type:`button`,children:Q.jsx(xe,{size:15})}),Q.jsxs(fq,{$active:y,"data-shortcut":t_(D.fileTray),onClick:b,title:M(y?`hide_file_tray`:`show_file_tray`),type:`button`,children:[Q.jsx(o,{size:14}),v>0&&Q.jsx(bH,{children:v>9?`9+`:v})]}),Q.jsx(iH,{tabs:e,groups:k,savedGroups:se,onSelect:e=>i(e),onRestoreGroup:e=>ce?.(e),onOpenHistory:e=>le?.(e),open:g===`tabs`,onOpenChange:e=>_(e?`tabs`:null)}),Q.jsx(wV,{onRestore:r,tabs:n,open:g===`closedTabs`,onOpenChange:e=>_(e?`closedTabs`:null),shortcut:t_(D.closedTabsPanel)}),Q.jsx(mU,{open:g===`history`,onOpenChange:e=>_(e?`history`:null),shortcut:t_(D.historyPanel)}),Q.jsx(mG,{currentFolder:O,open:g===`share`,onOpenChange:e=>_(e?`share`:null),shortcut:t_(D.sharePanel)}),Q.jsx(xH,{tasks:d,onClear:f,onCancel:p,open:m,onOpenChange:h,shortcut:t_(D.statusCenter)}),Q.jsx(mi,{...u,disabled:!I,open:g===`view`,onOpenChange:e=>_(e?`view`:null),shortcut:t_(D.viewMenu)}),Q.jsx(mq,{onClick:ue.minimize,title:M(`minimize`),type:`button`,children:Q.jsx(dK,{})}),Q.jsx(mq,{onClick:ue.toggleMaximize,title:ue.maximized?M(`restore`):M(`maximize`),type:`button`,children:ue.maximized?Q.jsx(pK,{}):Q.jsx(fK,{})}),Q.jsx(hq,{onClick:ue.close,title:M(`close`),type:`button`,children:Q.jsx(uK,{})})]})]})}function hK(e){return e.kind===`files`&&(!s(e.path)||M(e.path))}function gK({tab:e}){switch(e.kind){case`home`:return Q.jsx(to,{size:13});case`settings`:return Q.jsx(bi,{size:13});case`recycle`:return Q.jsx(t,{size:13});default:return e.archive?Q.jsx(ot,{size:13}):Q.jsx(_K,{place:e.place})}}function _K({place:e}){return e?Q.jsx(n8,{place:e,size:13}):Q.jsx(da,{size:13})}var vK=H.header`
    position: relative;
    z-index: 2;
    display: flex;
    align-items: stretch;
    height: 44px;
    flex-shrink: 0;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    font-family: var(--font-title), var(--font-cjk);
    user-select: none;
    -webkit-user-select: none;

    html.has-wallpaper & {
        // The blur lives on a pseudo-element, not on the bar itself: an element with backdrop-filter
        // becomes a backdrop root, and every floating panel opened from this bar (share, status
        // centre, view, history) would then blur nothing but the bar's own paint.
        background: transparent;
        isolation: isolate;

        &::before {
            content: "";
            position: absolute;
            inset: 0;
            z-index: -1;
            background: rgba(var(--bg-rgb), 0.5);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            pointer-events: none;
        }
    }
`,yK=H.span`
    display: grid;
    place-items: center;
    align-self: center;
    width: 20px;
    height: 20px;
    margin-left: 12px;
    flex-shrink: 0;
`,bK=H.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,xK=H.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-behavior: smooth;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }
`,SK=H.div`
    position: relative;
    display: flex;
    align-items: flex-end;
    gap: 4px;
    flex: 0 0 auto;

    &::after {
        content: "";
        position: absolute;
        z-index: 1;
        right: 2px;
        bottom: 0;
        left: 2px;
        height: 2px;
        border-radius: 1px;
        background: ${({$color:e})=>e};
        pointer-events: none;
    }
`,CK=H.button`
    display: flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    flex: 0 0 auto;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: 9px;
    background: ${({$collapsed:e})=>e?`rgba(var(--accent-rgb), 0.10)`:`var(--bg-card)`};
    color: ${({$collapsed:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
        border-color: var(--border-color-hover);
    }
`,wK=H.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,TK=H.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,EK=H.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,eq=H.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,tq=H.div`
    position: fixed;
    z-index: 2600;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 200px;
    max-width: 300px;
    max-height: min(60vh, 420px);
    overflow-y: auto;
    padding: 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: var(--radius-sm);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-menu);
    ${xa}
`,nq=H.button`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-width: 0;
    padding: 5px 8px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;
    opacity: ${({$dragging:e})=>e?.45:1};
    ${({$drop:e})=>e===`before`?`box-shadow: inset 0 2px 0 var(--accent-primary);`:e===`after`?`box-shadow: inset 0 -2px 0 var(--accent-primary);`:``}

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }

    span {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,rq=H.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 26px;
    flex-shrink: 0;
    margin-bottom: 2px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    svg {
        width: 10px;
        height: 10px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.4;
    }

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,iq=H.button`
    display: flex;
    align-items: center;
    gap: 7px;
    width: ${({$pinned:e,$split:t})=>e?`40px`:t?`300px`:`176px`};
    height: 32px;
    flex: 0 0 auto;
    justify-content: ${({$pinned:e})=>e?`center`:`flex-start`};
    padding: ${({$pinned:e})=>e?`0`:`0 6px 0 10px`};
    border: 1px solid ${({$dropTarget:e,$active:t,$selected:n})=>e?`var(--accent-primary)`:t?`var(--border-color)`:n?`rgba(var(--accent-rgb), 0.45)`:`transparent`};
    border-bottom: 0;
    border-radius: 9px 9px 0 0;
    background: ${({$active:e,$selected:t})=>e?`rgba(var(--accent-rgb), 0.10)`:t?`rgba(var(--accent-rgb), 0.17)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    opacity: ${({$dragging:e})=>e?.45:1};
    box-shadow: ${({$dropTarget:e,$dropAfter:t,$active:n})=>e?`inset ${t?`-3px`:`3px`} 0 0 var(--accent-primary), 0 0 12px rgba(var(--accent-rgb), 0.22)`:n?`inset 0 -2px 0 var(--accent-primary)`:`none`};
    transition: background 120ms ease, color 120ms ease, opacity 120ms ease, box-shadow 120ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }

    &:hover > span:last-child {
        opacity: 1;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: -2px;
    }
`,aq=H.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,oq=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,sq=H.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 4px;
    opacity: 0;

    svg {
        width: 8px;
        height: 8px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.3;
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.14);
        color: var(--text-primary);
    }
`,cq=H.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,lq=H.button`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    margin-bottom: 2px;
    border: 1px solid transparent;
    border-radius: 8px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        border-color: var(--border-color);
        color: var(--text-primary);
    }
`,uq=H.div`
    flex: 1;
    min-width: 28px;
`,dq=H.div`
    display: flex;
    flex-shrink: 0;
`,fq=H.button`
    position: relative;
    display: grid;
    place-items: center;
    width: 34px;
    height: 100%;
    border: 0;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: var(--text-secondary);
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }
`,pq=H.button`
    display: grid;
    place-items: center;
    width: 34px;
    height: 100%;
    border: 0;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }
`,mq=H.button`
    display: grid;
    place-items: center;
    width: 46px;
    height: 100%;
    border: 0;
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
    transition: background 100ms ease, color 100ms ease;

    svg {
        width: 10px;
        height: 10px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.2;
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.14);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: -2px;
    }
`,hq=H(mq)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function gq(){let[e,t]=J.useState(null),n=J.useRef(null),r=J.useRef(void 0);return J.useEffect(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?d0.createPortal(Q.jsx(_q,{tooltip:e}),document.body):null}function _q({tooltip:e}){let t=J.useRef(null),[n,r]=J.useState(()=>Math.max(8,e.center-120)),[i,a]=J.useState(()=>e.bottom+6);return J.useLayoutEffect(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),Q.jsxs(vq,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[Q.jsx(yq,{children:e.text}),e.shortcut&&Q.jsx(bq,{children:e.shortcut})]})}var vq=H.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    align-items: center;
    gap: 10px;
    max-width: min(360px, calc(100vw - 16px));
    padding: 6px 9px;
    border: 1px solid var(--border-color-hover);
    border-radius: var(--radius-sm);
    // The window's own surface colour, so a light or a custom palette keeps its tooltip light, and
    // translucent enough to see the window behind it; the blur keeps the text there unreadable.
    background: rgba(var(--bg-rgb), var(--tooltip-alpha));
    backdrop-filter: var(--tooltip-blur);
    -webkit-backdrop-filter: var(--tooltip-blur);
    box-shadow: var(--shadow-float);
    pointer-events: none;
    ${_}
`,yq=H.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,bq=H.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,xq=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function Sq(e){return`"${e.replaceAll(`"`,``)}"`}function Cq(e){let t=document.documentElement.style;for(let n of xq){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${Sq(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function wq(){return R.available?(await R.request(`app.fonts`)).fonts??[]:[]}var Tq=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],Eq=`yafm.recycle.columns`,eJ=`yafm.recycle.preview`,tJ=`yafm.recycle.mode`,nJ=`yafm.recycle.gridSize`,rJ=`yafm.recycle.iconSize`;function iJ(){let e=p1(Eq),t=Tq.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function aJ(){return p1(eJ)??!0}function oJ(){let e=p1(tJ);return e===`list`||e===`grid`||e===`auto`?e:`auto`}function sJ(){return d1(nJ,148)}function cJ(){return d1(rJ,18)}function lJ(e,t,n=t){return e===`orphans`?[]:e===`all`?t.filter(e=>!e.isOrphan):n.filter(e=>!e.isOrphan&&e.removable)}function uJ(e){return e.filter(e=>e.isOrphan)}function dJ({deviceName:e,code:t,onAccept:n,onReject:r}){let i=G(),a=J.useRef(null);return cv({onCancel:r,onConfirm:n,initialFocus:a}),d0.createPortal(Q.jsx(iv,{$zIndex:4500,children:Q.jsxs(fJ,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsxs(pJ,{children:[Q.jsx(wt,{size:15}),i(`pair_for_sharing`)]}),Q.jsx(mJ,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),Q.jsx(hJ,{children:t}),Q.jsx(gJ,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),Q.jsxs(_J,{children:[Q.jsx(Cr,{onClick:r,type:`button`,children:i(`reject`)}),Q.jsx(vJ,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var fJ=H(av)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,pJ=H(ov)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,mJ=H.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,hJ=H.div`
    padding: 10px;
    border: 1px solid rgba(var(--accent-rgb), 0.28);
    border-radius: var(--radius-sm);
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 20px;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-align: center;
`,gJ=H.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,_J=H(sv)`
    margin-top: 4px;
`,vJ=H(Cn)`
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;
    transition: border-color 130ms ease, color 130ms ease, filter 130ms ease;

    &:hover:not(:disabled) {
        border-color: transparent;
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`;function yJ(e){if(!e)return null;let t=e.trim().replace(/\//g,`\\`);if(!t.startsWith(`\\\\`))return null;let n=t.slice(2),r=n.indexOf(`\\`),i=(r<0?n:n.slice(0,r)).toLowerCase();if(i!==`wsl.localhost`&&i!==`wsl$`)return null;if(r<0)return``;let a=n.slice(r+1),o=a.indexOf(`\\`);return(o<0?a:a.slice(0,o)).trim()}function bJ(e){return yJ(e)!==null}function xJ(e,t){let n=yJ(e);if(n===null)return!0;let r=t.map(e=>e.trim()).filter(e=>e.length>0);if(n.length===0)return r.length>0;let i=n.toLowerCase();return r.some(e=>e.toLowerCase()===i)}async function SJ(){return R.available?(await R.request(`fs.wsl.distros`)).distros??[]:[]}var CJ=new Map,wJ=new Map;function TJ(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function EJ(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function eY(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=TJ(e,t);if(r.length===0)return;let i=CJ.get(n);i||(i=new Map,CJ.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?(i.delete(r),i.size===0&&CJ.delete(n)):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function tY(e){let t=`${e} `;for(let n of CJ.keys())(n===e||n.startsWith(t))&&(CJ.delete(n),wJ.set(n,(wJ.get(n)??0)+1));wJ.set(e,(wJ.get(e)??0)+1)}function nY(e,t){let n=CJ.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=wJ.get(t)??0,a=new Set,o=Date.now()+15e3,s=!1,c=()=>{s=!0;for(let e of a)window.clearTimeout(e);a.clear(),e.removeEventListener(`wheel`,c,!0),e.removeEventListener(`pointerdown`,c,!0),e.removeEventListener(`touchstart`,c,!0),e.removeEventListener(`keydown`,c,!0)},l=()=>{if(s)return;if((wJ.get(t)??0)!==i){c();return}let n=!1;for(let[t,i]of r){let r=EJ(e,t);if(!r){n=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(n=!0)}if(n&&Date.now()<o){let e=window.setTimeout(()=>{a.delete(e),l()},250);a.add(e)}};return e.addEventListener(`wheel`,c,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,c,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,c,{capture:!0,passive:!0}),e.addEventListener(`keydown`,c,!0),l(),c}var rY=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function iY(e){return e?e instanceof HTMLInputElement?!rY.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function aY(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(iY(t))return t;return null}function oY(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function sY(){let e=G(),[t,n]=J.useState(null);if(J.useEffect(()=>{let e=e=>{if(e.defaultPrevented)return;let t=aY(e.target)??aY(document.activeElement),r=t?oY(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:Q.jsx(ut,{size:14}),disabled:!t.cuttable,onSelect:()=>{i0(t.text),r&&(r.focus(),document.execCommand(`delete`))}},{label:e(`copy`),icon:Q.jsx(ln,{size:14}),disabled:!i,onSelect:()=>void i0(t.text)},{label:e(`paste`),icon:Q.jsx(Ee,{size:14}),onSelect:()=>void tm().then(e=>{r&&e&&function(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}(r,e)})}]:[{label:e(`copy`),icon:Q.jsx(ln,{size:14}),onSelect:()=>void i0(t.text)}];return Q.jsx(f0,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var cY=H.button`
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
    transition: color 130ms ease, border-color 130ms ease, background 130ms ease, transform 130ms ease, opacity 130ms ease;

    &:hover:not(:disabled) {
        color: var(--text-primary);
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
        transform: translateY(-1px);
    }

    &:active:not(:disabled) {
        transform: translateY(0);
    }

    &:disabled {
        opacity: 0.32;
        cursor: default;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,lY=H.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,uY=J.lazy(()=>b3(()=>import(`./OverviewView-Bvj3iKN9.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([16,17,18,19]))),dY=J.lazy(()=>b3(()=>import(`./SettingsView-BKh0jhp-.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([20,17,18,19]))),fY=J.lazy(()=>b3(()=>import(`./GalleryView-DPFq6BfM.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([21,17,18]))),pY=J.lazy(()=>b3(()=>import(`./RecycleView-tvF_Qe15.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([22,17,18,19]))),mY=J.lazy(()=>b3(()=>import(`./HistoryView-Cqe_xB5x.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([23,17,18,19]))),hY=0,gY=new Set;function _Y(e){gY.add(e),R.send({type:`app.navigate.done`,payload:{path:e}})}var vY=20,yY=5e3,bY=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],xY=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function SY(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var CY=1e3,wY=2e4,TY=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function EY(e){return e.history[e.index]??pO(`home`)}function eX(e){return mO(EY(e))??`files`}function tX(e){let t=EY(e);return mO(t)?``:e.listing?.path||t}function nX(e,t){return!t||!/^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(t)||t.split(/[\\/]/).includes(`..`)?!0:z(e.path,t)}function rX(e){if(eX(e)!==`files`)return null;let t=e.listing?.parent;if(t)return t;let n=tX(e);return n?pt(n):null}function iX(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||eX(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function aX(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||ad().iconSize,gridSize:e.view?.gridSize||t.gridSize||ad().gridSize,sort:e.view?.sort??ad().sort,sortDescending:e.view?.sortDescending??ad().sortDescending,columns:t.columns??ad().columns??[],showListCategories:t.showListCategories??!1,showGridCategories:t.showGridCategories??!0}}function oX(e=pO(`home`)){return hY+=1,{id:`tab-${hY}`,listing:null,loading:!mO(e),error:null,history:[e],index:0,fresh:!0,view:null}}function sX(e){let t=no(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function cX(e){return s(e)?yo(e):void 0}function lX(e,t){return e.fullPath===t.fullPath&&e.isDirectory===t.isDirectory&&e.size===t.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem&&e.linkCount===t.linkCount&&e.iconSource===t.iconSource&&e.linkTarget===t.linkTarget&&e.linkValid===t.linkValid&&e.isEncrypted===t.isEncrypted}function uX(e,t,n){if(!e||!z(e.path,t.path)||e.entries.length<=t.entries.length||e.view?.sort!==t.view?.sort||e.view?.sortDescending!==t.view?.sortDescending)return t;let r=new Set(t.entries.map(e=>_e(e.fullPath))),i=e.entries.length-1;for(;i>=0&&!r.has(_e(e.entries[i].fullPath));)i--;if(i<0)return t;let a=new Map;for(let t=0;t<=i&&a.size<r.size;t++){let n=e.entries[t],i=_e(n.fullPath);r.has(i)&&a.set(i,n)}let o=[],s=!1;for(let e of t.entries){let t=a.get(_e(e.fullPath));if(!t){o.push(e);continue}let n=lX(t,e);o.push(n?t:e),n||(s=!0)}let c=[...o,...e.entries.slice(i+1)];c.length>t.total&&(c.length=Math.max(t.total,0));let l=c.length===e.entries.length&&c.every((t,n)=>t===e.entries[n]);return{...t,entries:l?e.entries:c,signature:l?e.signature:e.signature+1,ordered:s&&(n.sort===`modified`||n.sort===`created`)?!1:t.ordered,folderSizes:{...e.folderSizes,...t.folderSizes},counts:{...e.counts,...t.counts}}}function dX(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function fX(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function pX(e){let[t,n]=J.useState(null),[r,i]=J.useState(10);return J.useLayoutEffect(()=>{let n=e.current;if(!n||!t){i(10);return}let r=0,a=new Set,o=()=>{let e=n.getBoundingClientRect(),r=t.getBoundingClientRect();if(r.width<=0||r.height<=0)return;let a=Array.from(n.querySelectorAll(`[data-preview-strip]`),e=>e.getBoundingClientRect()),o=xF(e,r.width,r.height,a);i(e=>e===o?e:o)},s=()=>{r===0&&(r=requestAnimationFrame(()=>{r=0,o()}))},c=typeof ResizeObserver>`u`?null:new ResizeObserver(s);c?.observe(n),c?.observe(t);let l=()=>{let e=new Set(n.querySelectorAll(`[data-preview-strip]`)),t=!1;for(let n of a)e.has(n)||(c?.unobserve(n),a.delete(n),t=!0);for(let n of e)a.has(n)||(c?.observe(n),a.add(n),t=!0);t&&s()},u=typeof MutationObserver>`u`?null:new MutationObserver(l);return u?.observe(n,{childList:!0,subtree:!0}),window.addEventListener(`resize`,s),l(),o(),()=>{cancelAnimationFrame(r),u?.disconnect(),c?.disconnect(),window.removeEventListener(`resize`,s)}},[e,t]),{setCard:n,bottom:r}}function mX(){let e=G(),r=sp(),[i,a]=J.useState(()=>[oX()]),[c,l]=J.useState(()=>i[0].id),[u,f]=J.useState(()=>new Set([i[0].id])),p=J.useRef(i[0].id),[m,h]=J.useState([]),[g,_]=J.useState([]),[v,y]=J.useState(null),[b,S]=J.useState(null),[C,T]=J.useState(null),[E,D]=J.useState(()=>{let e=d1(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[O,ee]=J.useState(!1),[A,j]=J.useState(!1),[ne,ie]=J.useState(!1),se=J.useRef(null),ce=J.useRef(null),[le,M]=J.useState(()=>r?.places?.places??[]),[de,N]=J.useState(()=>r?.drives?.drives??[]),[fe,P]=J.useState(()=>r?.info&&r.info.platform!==`web`?r.info:null),[pe,me]=J.useState(()=>r?.update??null),[he,ye]=J.useState(null),be=SF(),xe=function(){let[e,t]=J.useState(mm);return J.useEffect(()=>(hm.add(t),()=>{hm.delete(t)}),[]),e}(),[Ce,we]=J.useState(null);J.useEffect(()=>(Cm(e=>we(e)),()=>Cm(null)),[]),J.useEffect(()=>{if(!Ce)return;let t=null,n=!0;return ug(Ce.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:dg(e)},()=>void 0),()=>{n=!1,dg(t)}},[Ce]);let[Te,Ee]=J.useState(i_),[et,tt]=J.useState(0),[nt,rt]=J.useState(0),[I,it]=J.useState(0),[at,L]=J.useState(null),st=J.useRef(0),[ct,lt]=J.useState(i_),[ut,dt]=J.useState(0),[ft,mt]=J.useState(0),[ht,gt]=J.useState(0),[vt,yt]=J.useState(0),St=J.useRef(vt);St.current=vt;let[Ct,wt]=J.useState(()=>r?.recent?.entries??[]),[Tt,Et]=J.useState(10),[B,tn]=J.useState(null),nn=hi(ia(B?.themeMode)),rn=J.useMemo(()=>(B?.favorites??[]).map(e=>_e(e.path)),[B?.favorites]),[an,sn]=J.useState(0),[V,fn]=J.useState(()=>_g()),[pn,mn]=J.useState(0),[hn,_n]=J.useState(0),[vn,bn]=J.useState(0),[xn,Cn]=J.useState(null),wn=J.useRef(null),[,Tn]=J.useState(0),[En,er]=J.useState(!0),[tr,nr]=J.useState(()=>{let e=d1(`yafm.preview.width`,320);return e>=220?e:320}),[rr,ir]=J.useState(null),[ar,or]=J.useState(null),[sr,cr]=J.useState({kind:null,info:null}),[lr,ur]=J.useState(`primary`),[dr,fr]=J.useState(null),[pr,mr]=J.useState(null),[gr,_r]=J.useState(null),[yr,br]=J.useState(null),[Sr,Cr]=J.useState(null),[wr,Tr]=J.useState(null),[ti,ni]=J.useState({primary:0,secondary:0}),[H,ii]=J.useState({primary:null,secondary:null}),[ai,oi]=J.useState(null),[ci,li]=J.useState([]),[ui,di]=J.useState({}),[fi,U]=J.useState(!1),[pi,mi]=J.useState(null),gi=J.useRef(null),[_i,vi]=J.useState(null),[W,yi]=J.useState(null),Si=J.useRef([]),Ci=J.useRef([]),[wi,Ti]=J.useState([]),[Ei,ea]=J.useState([]),[ta,na]=J.useState(!1),[ra,aa]=J.useState(iJ),[oa,sa]=J.useState(aJ),[ca,la]=J.useState(oJ),[ua,da]=J.useState(sJ),[pa,ma]=J.useState(cJ),ha=J.useCallback(e=>{aa(e),function(e){m1(Eq,e)}(e)},[]),_a=J.useCallback(e=>{sa(e),function(e){m1(eJ,e)}(e)},[]),va=J.useCallback(e=>{e.mode&&(la(e.mode),function(e){m1(tJ,e)}(e.mode)),e.gridSize!==void 0&&(da(e.gridSize),function(e){f1(nJ,e)}(e.gridSize)),e.iconSize!==void 0&&(ma(e.iconSize),function(e){f1(rJ,e)}(e.iconSize))},[]),ya=J.useMemo(()=>ta?new Set(Ei.map(e=>e.path)):new Set,[Ei,ta]),[xa,Sa]=J.useState(!1),[wa,Ta]=J.useState([]),[Ea,eo]=J.useState(null),to=J.useRef(0),ro=J.useCallback(()=>{Sa(!0)},[]),K=i.find(e=>e.id===c)??i[0],q=eX(K),ao=EY(K);J.useEffect(()=>{R.available&&SO(xa,{items:wa,clipboardItems:Ei,clipboardMove:ta,currentDirectory:q===`files`?ao:``}).catch(()=>void 0)},[xa,wa,Ei,ta,q,ao]),J.useEffect(()=>{if(!R.available)return;let e=0,t=()=>{window.clearTimeout(e),e=window.setTimeout(()=>{(async()=>{await CO();let e=await wO();e!==null&&Sa(e)})()},300)};return window.addEventListener(`focus`,t),()=>{window.removeEventListener(`focus`,t),window.clearTimeout(e)}},[]);let oo=tX(K),so=q===`files`?K.listing?.parent??pt(oo):null,lo=K.splitWith?i.find(e=>e.id===K.splitWith):void 0,uo=q===`files`&&lo!==void 0,ho=O||A,_o=lo?tX(lo):``,vo=lo?lo.listing?.parent??pt(_o):null,Y=uo&&lo&&lr===`secondary`?lo:K,wo=B?.defaultView??ad(),To=aX(Y,wo),Eo=J.useRef(wo);Eo.current=wo,J.useEffect(()=>{Sn(B?.accentColor,B?.secondaryColor,nn)},[B?.accentColor,B?.secondaryColor,nn]),J.useEffect(()=>{Cq(B?.fonts)},[B?.fonts]),J.useEffect(()=>{B&&!(B.archivePasswordAutoDecrypt??du().archivePasswordAutoDecrypt)&&go.clear()},[B?.archivePasswordAutoDecrypt]),J.useEffect(()=>{yn(B?.timeFormat,B?.timeFormatPattern),hr(B?.relativeTime,B?.relativeTimeWindowMinutes)},[B?.timeFormat,B?.timeFormatPattern,B?.relativeTime,B?.relativeTimeWindowMinutes]),J.useEffect(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!B?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[B?.backgroundSource]),J.useEffect(()=>(co(e=>new Promise(t=>{eo({id:++to.current,prompt:e,resolve:t})})),()=>co(null)),[]),J.useEffect(()=>{ur(`primary`)},[c]),J.useEffect(()=>{lt(i_),mt(0),gt(0)},[q]),J.useEffect(()=>{mt(0)},[ct.query,ct.matchCase,ct.regex]),J.useEffect(()=>{mt(e=>ht===0?0:Math.min(e,ht-1))},[ht]);let es=To.columns.includes(`linkCount`),ts=J.useRef(es);ts.current=es;let ns=J.useMemo(()=>{let e={},t=TI(B,``,fe?.platform),n={};for(let[e,t]of Object.entries(B?.placeNames??{}))n[_e(e)]=t;for(let t of le)e[_e(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=_e(t),i=le.find(e=>_e(e.path)===r);e[r]={name:n[r]??i?.name??(no(t)||t),path:t,kind:`folder`,icon:i?.icon??B?.placeIcons?.[t]??null}}return e},[le,B,fe?.platform]),rs=oO(),is=cO(),as=J.useMemo(()=>({places:ns,useIcons:B?.systemIcons===!1}),[ns,B?.systemIcons]),os=B?.defaultView?.showImages??ad().showImages,ss=B?.defaultView?.imageStripHeight??ad().imageStripHeight,cs=B?.defaultView?.showListCategories??ad().showListCategories,ls=B?.defaultView?.showGridCategories??ad().showGridCategories,us=B?.defaultView?.listPreviews??ad().listPreviews??!0,fs=q===`home`?Q.jsx(ri,{size:13}):q===`settings`?Q.jsx(bi,{size:13}):q===`recycle`?Q.jsx(t,{size:13}):q===`gallery`?Q.jsx(Ca,{size:13}):q===`history`?Q.jsx(re,{size:13}):void 0,ms=Te.open&&Te.query.length>0,hs=J.useDeferredValue(Te),gs=Y.listing,[_s,vs]=J.useState(!1),[ys,bs]=J.useState(null),xs=J.useRef(null),Ss=J.useRef(0),Cs=J.useRef(``),ws=J.useRef(null),Ts=J.useRef(0),Es=J.useRef(null),ec=J.useRef(null),tc=ms&&(gs?.entries.length??0)>1500&&!_s&&uS(),X=J.useMemo(()=>{if(!tc||!gs)return null;let e=[gs.path,gs.signature,as],t=Es.current,n=t!==null&&e.length===t.shape.length&&e.every((e,n)=>e===t.shape[n]),r=t!==null&&n&&t.entries.length<=gs.entries.length&&(t.entries.length===0||t.entries[0]===gs.entries[0]&&t.entries[t.entries.length-1]===gs.entries[t.entries.length-1]);if(t&&r)return gs.entries.length>t.entries.length&&function(e,t,n,r,i){for(let a=n;a<r;a++)e.push(rS(t[a],i))}(t.labels,gs.entries,t.entries.length,gs.entries.length,as),t.entries=gs.entries,{labels:t.labels,generation:t.generation,count:gs.entries.length};let i=aS(gs.entries,as),a=++Ts.current;return Es.current={shape:e,entries:gs.entries,labels:i,generation:a},{labels:i,generation:a,count:gs.entries.length}},[tc,gs?.entries,gs?.path,gs?.signature,as]),nc=J.useMemo(()=>({searching:!0,query:{query:hs.query,matchCase:hs.matchCase,regex:hs.regex},mode:`dim`,sort:`name`,descending:!1,ordered:!1,matchOnly:!0}),[hs.query,hs.matchCase,hs.regex]),rc=J.useMemo(()=>T9(nc),[nc]),ic=J.useRef(X);ic.current=X,J.useEffect(()=>{if(!tc||xs.current)return;let e=pS(e=>{e.generation===ic.current?.generation&&e.request===Ss.current&&bs({generation:e.generation,request:e.request,specKey:Cs.current,matched:e.matched})},()=>vs(!0));e?(xs.current=e,ws.current=null,bs(null)):vs(!0)},[tc]),J.useEffect(()=>{let e=xs.current;if(!tc||!e||!X)return;let t=ws.current;!t||t.generation!==X.generation?(e.snapshot(X.generation,{labels:X.labels}),ws.current={generation:X.generation,length:X.count}):t.length<X.count?(e.append(X.generation,{labels:X.labels.slice(t.length,X.count)}),ws.current={generation:X.generation,length:X.count}):t.length>X.count&&(e.snapshot(X.generation,{labels:X.labels}),ws.current={generation:X.generation,length:X.count})},[tc,X?.generation,X?.count]),J.useEffect(()=>{let e=xs.current;if(!tc||!e||!X)return;let t=++Ss.current;Cs.current=rc,e.query(X.generation,t,nc)},[tc,X?.generation,X?.count,nc,rc]),J.useEffect(()=>()=>{xs.current?.dispose(),xs.current=null,ws.current=null},[]),J.useEffect(()=>{ms||(ec.current=null)},[ms]);let ac=J.useMemo(()=>{if(!ms||!gs)return[];let e=gs.entries;if(tc){let t=X,n=ys;if(t&&n&&n.generation===t.generation&&n.specKey===rc&&n.matched.length===e.length){let r=[];for(let t=0;t<e.length;t++)n.matched[t]===1&&r.push(e[t].fullPath);return ec.current={entries:e,generation:t.generation,hits:r},r}let r=ec.current;return r!==null&&X!==null&&r.generation===X.generation&&r.entries.length<=e.length&&(r.entries===e||r.entries.length===0||r.entries[0]===e[0]&&r.entries[r.entries.length-1]===e[r.entries.length-1])&&r?r.hits:[]}let t={query:hs.query,matchCase:hs.matchCase,regex:hs.regex},n=[];for(let r of e)x9(rS(r,as),t)&&n.push(r.fullPath);return n},[ms,hs,gs,as,tc,X,rc,ys]);J.useEffect(()=>{tt(0)},[Te.query,Te.matchCase,Te.regex,Y.listing?.path]);let oc=ac.length===0?-1:Math.min(et,ac.length-1);J.useEffect(()=>{f(e=>e.has(c)?e:new Set([c]))},[c]);let sc=J.useRef(null),cc=pX(sc),lc=EY(Y),uc=function(e,t){return`${e} ${t}`}(Y.id,lc),dc=J.useRef({key:uc,ready:!Y.loading});dc.current={key:uc,ready:!Y.loading},J.useEffect(()=>{let e=sc.current;if(!e)return;let t=t=>{dc.current.ready&&eY(e,t.target,dc.current.key)};return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let fc=J.useRef(null);J.useEffect(()=>{let e=fc.current;fc.current={tab:Y.id,key:uc},e&&e.tab===Y.id&&e.key!==uc&&tY(e.key)},[Y.id,uc]),J.useEffect(()=>{let e=sc.current;if(e)return nY(e,uc)},[uc]);let pc=J.useCallback(()=>{Ee(e=>({...e,open:!1,query:``})),tt(0)},[]),mc=J.useCallback(()=>{Ee(e=>({...e,open:!0})),rt(e=>e+1)},[]),hc=J.useCallback(()=>{lt(e=>({...e,open:!0})),dt(e=>e+1)},[]),gc=J.useCallback(()=>{lt(i_),mt(0),gt(0)},[]),_c=J.useCallback(e=>{mt(t=>ht===0?0:(Math.min(t,ht-1)+e+ht)%ht)},[ht]),vc=J.useCallback(e=>{Ee(t=>({...t,open:!0,query:t.open?t.query+e:e})),rt(e=>e+1)},[]),yc=J.useCallback(e=>{tt(t=>ac.length===0?0:(Math.min(t,ac.length-1)+e+ac.length)%ac.length)},[ac.length]),Z=J.useRef({tabs:i,activeId:c,activePane:lr});Z.current={tabs:i,activeId:c,activePane:lr};let bc=J.useRef(B);bc.current=B;let xc=J.useRef(!1),Sc=J.useRef([]),Cc=J.useRef(!1),wc=J.useCallback((e,t)=>{a(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Tc=J.useRef(new Map),Ec=J.useRef(new Set),rl=J.useCallback(e=>{let t=(Tc.current.get(e)??0)+1;return Tc.current.set(e,t),Ec.current.delete(e),()=>Tc.current.get(e)===t},[]),il=J.useRef(new Map),al=J.useRef(new Map),ol=J.useRef(new Map),sl=J.useCallback((e,t)=>{let n=ol.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),cl=J.useCallback(e=>{let t=il.current.get(e.path),n=al.current.get(e.path),r=sl(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[sl]),ll=J.useCallback((e,t)=>{R.available&&t&&!cn(t)&&!F(t)&&e===iX(Z.current)&&R.send({type:`fs.focus`,payload:{path:t}})},[]),ul=J.useCallback(e=>{!e||cn(e)||F(e)||xf(e).catch(()=>void 0)},[]),dl=J.useCallback(async(e,t,n)=>{if(!(t&&(cn(t)||F(t)||s(t))))try{let r=(await of(t,ts.current)).listing;if(!n()||!r||!nX(r,t))return;wc(e,e=>{if(!e.loading)return{};let n=e.history[e.index];return t&&n!==void 0&&!mO(n)&&!z(n,t)?{}:{listing:cl({...r,total:r.entries.length,signature:0}),view:r.view??null}})}catch{}},[wc,cl]),fl=J.useRef(new Map),pl=J.useCallback(async(e,t,n=!1,r)=>{let i=el(t??``),a=rl(e);pc(),ll(e,t);let o=!n||!Z.current.tabs.find(t=>t.id===e)?.listing,s=!n&&t!==void 0;wc(e,e=>{if(!s)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&z(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{o&&dl(e,t,a);let c=t&&cn(t)?await h7(t,n?Z.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):t&&F(t)?await i9(t,n?Z.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await Sd(t,!0,ts.current,St.current,t?r?.password??cX(t):void 0,e,n,i);if(!a())return;if(r&&xo(c)&&Co(r.archive,r.password).catch(()=>void 0),c.unchanged){wc(e,()=>({loading:!1})),n||ul(c.path);return}if(tl(i,c.path,c.total),nl(i,c.path,c.entries.length,c.total),!nX(c,t))throw Error(`The listing answered for another folder.`);wc(e,e=>({listing:cl(n&&e.listing?uX(e.listing,c,aX(e,Eo.current)):c),view:c.view??null,loading:!1,error:null,fresh:!1,history:s?e.history.map((t,n)=>n===e.index?c.path:t):e.history,index:e.index})),n||ul(c.path)}catch(i){if(!a())return;let o=Z.current.tabs.find(t=>t.id===e),s=t&&t.length>0?t:o?tX(o):``,c=pt(s),l=_t(i);if(s&&!cn(s)&&!F(s)&&po(fo(i))){let o=ga(s),c=fo(i),l=yo(o);l&&bo(o);let u=await S1(o,!!l||mo(c)||!!r);if(!a())return;if(u){ml(e,t,n,{archive:o,password:u});return}}wc(e,e=>({listing:{path:s,parent:c,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:l,history:n?e.history:e.history.map((t,n)=>n===e.index&&s||t),index:e.index}))}},[rl,wc,ul,ll,pc,dl,cl]),ml=J.useCallback((e,t,n=!1,r)=>{let i=pl(e,t,n,r).finally(()=>{fl.current.get(e)===i&&fl.current.delete(e)});return fl.current.set(e,i),i},[pl]),hl=J.useRef(new Set),gl=J.useRef(new Set),_l=J.useRef(new Map),vl=J.useRef(0);J.useEffect(()=>{if(_l.current.size!==0)for(let[e,t]of[..._l.current]){let n=i.find(e=>e.id===t.id)?.listing;if((Tc.current.get(t.id)??0)!==t.token||!n||!z(n.path,t.path)||n.signature!==t.signature||(n.view?.sort??`name`)!==t.sort||(n.view?.sortDescending??!1)!==t.descending){_l.current.delete(e),t.settle(!1);continue}let r=t.offset+t.count;n.entries.length===r&&n.entries[r-1]===t.lastEntry?(_l.current.delete(e),t.settle(!0)):n.entries.length!==t.offset&&(_l.current.delete(e),t.settle(!1))}},[i]);let yl=(e,t,n,r,i)=>`${e} ${t} ${_e(n)} ${r} ${+!!i}`,bl=J.useCallback((e,t,n)=>Ec.current.has(e)?dp(t,n):t,[]),xl=J.useCallback(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||eX(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0))return;let i=Tc.current.get(e)??0,a=n.view?.sort??`name`,o=n.view?.sortDescending??!1,s=yl(e,i,n.path,a,o);if(gl.current.has(s))return;let c=`${s} ${r}`;if(hl.current.add(c))try{let s=await wd(n.path,r,a,o);J.startTransition(()=>{wc(e,c=>{let l=c.listing;if((Tc.current.get(e)??0)!==i||!l||!z(l.path,n.path)||l.entries.length!==r||l.signature!==n.signature||(l.view?.sort??`name`)!==a||(l.view?.sortDescending??!1)!==o||(l.total??0)!==(n.total??0))return{};let u=[...l.entries,...sl(l.path,s.entries)],d=s.total,f=bl(e,u,aX(t,wo));return d>0&&f.length>=d&&Ec.current.delete(e),{listing:{...l,entries:f,total:d}}})})}catch{}finally{hl.current.delete(c)}},[sl,wc,bl,wo]),Sl=J.useCallback(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||eX(t)!==`files`||!n||n.entries.length>=(n.total??0))return;let r=Tc.current.get(e)??0,i=n.view?.sort??`name`,a=n.view?.sortDescending??!1,o=yl(e,r,n.path,i,a);if(gl.current.add(o))try{let t=n.entries.length,o=n.total??0,s=0;for(;t<o;){if((Tc.current.get(e)??0)!==r)return;let c=Z.current.tabs.find(t=>t.id===e)?.listing;if(!c||!z(c.path,n.path)||c.signature!==n.signature||(c.view?.sort??`name`)!==i||(c.view?.sortDescending??!1)!==a)return;let l=await wd(n.path,t,i,a,void 0,Math.min(CY,Math.max(o-t,1)));if((Tc.current.get(e)??0)!==r)return;if(l.entries.length===0)break;let u=sl(n.path,l.entries),d=t,f=l.total,p=++vl.current;if(!await new Promise(t=>{_l.current.set(p,{id:e,token:r,path:n.path,signature:n.signature,sort:i,descending:a,offset:d,count:u.length,lastEntry:u[u.length-1],settle:t}),J.startTransition(()=>{wc(e,t=>{let o=t.listing;return(Tc.current.get(e)??0)!==r||!o||!z(o.path,n.path)||o.entries.length!==d||o.signature!==n.signature||(o.view?.sort??`name`)!==i||(o.view?.sortDescending??!1)!==a?{}:{listing:{...o,entries:[...o.entries,...u],total:f}}})})}))return;s+=u.length,t+=u.length,o=f}if(s===0)return;Ec.current.delete(e)}catch{}finally{gl.current.delete(o)}},[sl,wc]),Cl=J.useCallback(async e=>{await Sl(e)},[Sl]),wl=Y.id,Tl=eX(Y),tu=Y.listing?.entries.length??0,nu=Y.listing?.total??0;J.useEffect(()=>{Te.open&&Te.query.length!==0&&(Tl!==`files`||tu>=nu||Sl(wl))},[Te.open,Te.query,wl,Tl,tu,nu,Sl]),J.useEffect(()=>{if(_p(To.mode,Y.listing?.entries)!==`grid`||Tl!==`files`||tu>=nu||nu>wY||cn(Y.listing?.path??``)||F(Y.listing?.path??``))return;let e=window.setTimeout(()=>void Sl(wl),300);return()=>window.clearTimeout(e)},[To.mode,Y.listing?.entries,wl,Tl,tu,nu,Sl,Y.listing?.path]);let ru=J.useCallback((e,t)=>{let n=hO(t);n&&(mO(n)?(pc(),rl(e),wc(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):ml(e,n))},[rl,ml,wc,pc]),iu=J.useCallback(async(e,t,n,r)=>{let i=el(t);if(pc(),mO(t)){rl(e),wc(e,()=>({index:n,listing:null,loading:!1,error:null,fresh:!1}));return}let a=rl(e);ll(e,t),wc(e,()=>({index:n,listing:null,loading:!0,error:null,fresh:!1}));try{!cn(t)&&!F(t)&&dl(e,t,a);let o=cn(t)?await h7(t):F(t)?await i9(t):await Sd(t,!0,ts.current,St.current,r?.password??cX(t),e,!1,i);if(!a())return;if(r&&xo(o)&&Co(r.archive,r.password).catch(()=>void 0),ul(o.path),o.unchanged){wc(e,()=>({loading:!1}));return}if(tl(i,o.path,o.total),nl(i,o.path,o.entries.length,o.total),!nX(o,t))throw Error(`The listing answered for another folder.`);wc(e,e=>({listing:cl(o),view:o.view??null,loading:!1,error:null,history:e.history.map((e,t)=>t===n?o.path:e),index:n}))}catch(i){if(!a())return;let o=_t(i);if(!cn(t)&&!F(t)&&po(fo(i))){let o=ga(t),s=fo(i),c=yo(o);c&&bo(o);let l=await S1(o,!!c||mo(s)||!!r);if(!a())return;if(l){iu(e,t,n,{archive:o,password:l});return}}wc(e,e=>({listing:{path:t,parent:pt(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:o,history:e.history.map((e,r)=>r===n?t:e),index:n}))}},[rl,wc,ul,ll,pc,dl,cl]),au=J.useCallback((e,t=!0,n=!0)=>{let{tabs:r,activeId:i}=Z.current,o=(n?r.find(e=>e.id===i&&!e.hidden):void 0)?.group,s={...oX(e??pO(`home`)),group:o};return a(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&l(s.id),e&&!mO(e)&&ml(s.id,e),s.id},[ml]),ou=J.useCallback(e=>{for(let t of Z.current.tabs)eX(t)===`files`&&z(tX(t),e)&&ml(t.id,e,!0)},[ml]),su=J.useCallback((e,t)=>{let n=no(t);for(let r of Z.current.tabs)r.listing?.entries.some(t=>z(t.fullPath,e))&&wc(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>z(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[wc]),cu=J.useRef(new Map);J.useLayoutEffect(()=>{let e=new Map;for(let t of i){let n=t.listing?.path??t.history[t.index]??``;if(n&&!F(n)&&s(n)){let t=ga(n);e.set(_e(t),t)}}let t=[...cu.current].filter(([t])=>!e.has(t)).map(([,e])=>e);cu.current=e,t.length>0&&(ba(t),nf(t),Tn(e=>e+1))},[i]);let lu=J.useCallback((e,t=!1)=>{t?au(pO(e)):ru(Z.current.activeId,pO(e))},[au,ru]),uu=J.useCallback(()=>{let e=gi.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),pu=J.useCallback(e=>{let{tabs:t,activeId:n}=Z.current,r=new Set(e);for(let e of t)r.has(e.id)&&e.splitWith&&r.add(e.splitWith);let i=t.filter(e=>r.has(e.id));if(i.length===0)return;let o=!1;for(let e of i)e.hidden||(o=!0,Ci.current.push(EY(e)),Ci.current.length>vY&&Ci.current.shift());o&&Ti([...Ci.current]);let s=t.filter(e=>!r.has(e.id));if(s.length===0){let e=oX();a([e]),l(e.id);return}let c=Math.max(t.findIndex(t=>t.id===e[0]),0);a(s),r.has(n)&&l(s[Math.min(c,s.length-1)].id)},[]),mu=J.useCallback(e=>pu([e]),[pu]),hu=J.useCallback(()=>{let e=Ci.current.pop();if(!e)return;Ti([...Ci.current]);let t={...oX(e),fresh:!1};a(e=>[...e,t]),l(t.id),eX(t)===`files`&&ml(t.id,tX(t))},[ml]),gu=J.useCallback(e=>{let t=Ci.current,n=t[e];if(!n)return;t.splice(e,1),Ti([...t]);let r={...oX(n),fresh:!1};a(e=>[...e,r]),l(r.id),eX(r)===`files`&&ml(r.id,tX(r))},[ml]),_u=J.useCallback(e=>{let t=Z.current.tabs.find(t=>t.id===e);if(!t)return;let n={...oX(EY(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};a(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),l(n.id),eX(n)===`files`&&ml(n.id,tX(n),!0)},[ml]),vu=(e,t)=>{if(t.ctrlKey||t.metaKey)f(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),p.current=e;else{if(t.shiftKey&&p.current){let t=Z.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(p.current),r=t.indexOf(e);if(n>=0&&r>=0){f(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),l(e);return}}f(new Set([e])),p.current=e,l(e)}},yu=J.useCallback((e,t)=>{a(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),bu=(t,n)=>{let r={id:SY(),name:t.trim()||e(`group`),color:n??bY[m.length%bY.length],collapsed:!1};return h(e=>[...e,r]),r},xu=(e,t)=>{a(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},wu=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Tu=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Eu=e=>{h(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},ed=e=>{h(t=>t.filter(t=>t.id!==e)),a(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},rd=e=>{let t=Z.current.tabs.filter(t=>t.group===e);h(t=>t.filter(t=>t.id!==e)),t.length>0&&pu(t.map(e=>e.id))},id=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let r={id:SY(),name:t.name,color:t.color,collapsed:!1},i=n.map(e=>({...oX(EY(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:r.id}));h(e=>[...e,r]),a(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...i),r}),l(i[0].id);for(let e of i)eX(e)===`files`&&ml(e.id,tX(e),!0)},od=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(_(e=>[...e,{name:t.name,color:t.color,tabs:n.map(EY)}]),h(t=>t.filter(t=>t.id!==e)),pu(n.map(e=>e.id)))},sd=e=>{let t=g[e];if(!t)return;let n={id:SY(),name:t.name,color:t.color,collapsed:!1},r=t.tabs.map(e=>({...oX(e),fresh:!1,group:n.id}));if(r.length!==0){h(e=>[...e,n]),a(e=>[...e,...r]),_(t=>t.filter((t,n)=>n!==e)),l(r[0].id);for(let e of r){if(eX(e)!==`files`)continue;let t=tX(e);ml(e.id,t,!0),mO(t)||ul(t)}}},cd=(e,t)=>{if(!g[e]||t.length===0)return;let n=new Set(t),r=Z.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(EY);r.length!==0&&(_(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),pu(t))},ld=e=>{let t={...oX(),group:e};a(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),h(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),l(t.id)},ud=(e,t,n=!1)=>{a(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},dd=e=>{a(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},md=e=>{a(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},hd=(e,t)=>{let n=b;S(null),n&&(n.kind===`rename-group`?wu(n.group,e):xu(n.tabs,bu(e,t).id))},gd=t=>{let n=i.filter(e=>!e.hidden),r=n.find(e=>e.id===t);if(!r)return[];let a=n.filter(e=>u.has(e.id)).map(e=>e.id),s=a.includes(t)&&a.length>1?a:[t],c=s.length>1,l=s.every(e=>n.find(t=>t.id===e)?.pinned),d=s.filter(e=>n.find(t=>t.id===e)?.group),f=[{label:e(`new_group`),icon:Q.jsx(io,{size:14}),onSelect:()=>S({kind:`new-group`,tabs:s})},...m.map(e=>({label:e.name,icon:Q.jsx(_X,{style:{background:e.color}}),checked:s.every(t=>n.find(e=>e.id===t)?.group===e.id),onSelect:()=>xu(s,e.id)}))];d.length>0&&f.push({label:e(`remove_from_group`),icon:Q.jsx(gn,{size:14}),separatorBefore:!0,onSelect:()=>xu(s,null)}),g.forEach((t,n)=>{f.push({label:`${t.name} (${t.tabs.length})`,icon:Q.jsx(vX,{$color:t.color}),onSelect:()=>cd(n,s),...n===0?{group:e(`saved_groups`)}:{}})});let p=[];return c||p.push({label:e(`duplicate`),icon:Q.jsx(ln,{size:14}),onSelect:()=>_u(r.id)}),p.push({label:c?`${e(l?`unpin_tabs`:`pin_tabs`)} (${s.length})`:r.pinned?e(`unpin_tab`):e(`pin_tab`),icon:Q.jsx(ge,{size:14}),onSelect:()=>yu(s,!l)}),p.push({label:e(`group`),icon:Q.jsx(o,{size:16}),children:f,onSelect:()=>void 0}),p.push({label:c?`${e(`close_tabs`)} (${s.length})`:e(`close_tab`),icon:Q.jsx(gn,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of s)mu(e)}}),p},_d=(e,t,n)=>{u.has(e)||(f(new Set([e])),p.current=e),y({x:t,y:n,tab:e})},vd=n=>{let r=m.find(e=>e.id===n);return r?[{label:e(`new_tab_in_group`),icon:Q.jsx(io,{size:14}),onSelect:()=>ld(r.id)},{label:e(`duplicate_group`),icon:Q.jsx(ln,{size:14}),onSelect:()=>id(r.id)},{label:e(`save_group`),icon:Q.jsx(ot,{size:14}),onSelect:()=>od(r.id)},{label:e(`rename_group`),icon:Q.jsx(k,{size:14}),separatorBefore:!0,onSelect:()=>S({kind:`rename-group`,group:r.id,value:r.name})},{label:r.collapsed?e(`expand_group`):e(`collapse_group`),icon:Q.jsx(on,{size:12}),onSelect:()=>Eu(r.id)},{label:e(`color`),icon:Q.jsx(Er,{size:16}),children:bY.map((t,n)=>({label:e(xY[n]),icon:Q.jsx(_X,{style:{background:t}}),checked:r.color===t,onSelect:()=>Tu(r.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:Q.jsx(gn,{size:14}),separatorBefore:!0,onSelect:()=>ed(r.id)},{label:e(`delete_group`),icon:Q.jsx(t,{size:14}),danger:!0,onSelect:()=>rd(r.id)}]:[]},bd=J.useCallback((e,t=!1)=>{t?au(e):ru(iX(Z.current),e??pO(`home`))},[ru,au]),xd=J.useCallback(e=>{let{tabs:t,activeId:n}=Z.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;l(r[i].id)},[]),Cd=J.useCallback((e,t)=>{Z.current.tabs.find(t=>t.id===e)?.splitWith===t&&(a(e=>e.filter(e=>e.id!==t)),wc(e,()=>({splitWith:void 0})),ur(`primary`))},[wc]),lf=J.useCallback(()=>{se.current!==null&&window.clearTimeout(se.current),se.current=null,ce.current=null,j(!1)},[]),uf=J.useCallback(()=>{let e=ce.current;lf(),e&&Cd(e.hostId,e.paneId)},[lf,Cd]);J.useEffect(()=>()=>{se.current!==null&&window.clearTimeout(se.current),se.current=null,ce.current=null},[]),J.useEffect(()=>{if(!O)return;let e=0,t=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>ee(!1))});return()=>{cancelAnimationFrame(t),cancelAnimationFrame(e)}},[O]);let df=J.useCallback(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);if(!n||eX(n)!==`files`)return;if(ce.current?.hostId===t){lf(),ee(!0);return}ce.current&&uf();let r=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(r){if(x()){Cd(t,r.id);return}ce.current={hostId:t,paneId:r.id},j(!0),se.current=window.setTimeout(()=>{se.current=null,ce.current=null,Cd(t,r.id),j(!1)},200);return}let i=tX(n),o={...oX(i),hidden:!0};j(!1),ee(!x()),a(e=>[...e,o]),wc(t,()=>({splitWith:o.id})),ml(o.id,i),ur(`primary`)},[lf,uf,ml,wc,Cd]),ff=J.useCallback(e=>{nr(e)},[]),pf=J.useCallback(e=>{f1(`yafm.preview.width`,e)},[]),mf=J.useCallback((e,t,n)=>cr(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),hf=J.useCallback((e,t)=>mf(`gallery`,e,t),[mf]),gf=J.useCallback((e,t)=>mf(`recycle`,e,t),[mf]),_f=J.useCallback(e=>yi({tabId:c,kind:q,text:e}),[c,q]),vf=uo?lr===`secondary`?ar??rr:rr??ar:rr,bf=uo&&lr===`secondary`?ti.secondary:ti.primary,Sf=q===`files`?vf:sr.kind===q?sr.info:null,Cf=q===`files`?bf>1?en(e,bf,`k_1_item_selected`,`count_items_selected`):void 0:sr.kind===q?sr.note:void 0,ep=J.useMemo(()=>q===`files`&&K.listing?function(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return en(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:xt(n)})}(e,K.listing):W?.tabId===c&&W.kind===q?W.text:``,[q,K.listing,c,e,W]),tp=q===`files`?K.listing?.git??null:null,np=fe&&fe.platform!==`web`?fe:null,rp=!np&&!R.available,ip=J.useRef(null),ap=e=>{e.preventDefault();let t=ip.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1);ie(!0);let r=0,i=-1,a=!1,o=()=>{r=0,i>=0&&D(i)},s=e=>{i=Math.min(Math.max((e.clientX-t.left)/n,.2),.8),a=!0,r===0&&(r=requestAnimationFrame(o))},c=()=>{window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),r!==0&&(cancelAnimationFrame(r),r=0),a&&i>=0&&(D(i),f1(`yafm.split.ratio`,i)),ie(!1)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)},op=(e,t,n)=>{t&&fr({x:e.clientX,y:e.clientY,directory:t,refresh:n})},cp=J.useCallback((e,t)=>{ni(n=>n[e]===t?n:{...n,[e]:t})},[]),lp=J.useCallback(e=>cp(`primary`,e),[cp]),fp=J.useCallback(e=>cp(`secondary`,e),[cp]);J.useEffect(()=>{q!==`files`&&ni(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[q]);let pp=(e,t)=>{ti[e]!==0&&ii(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},mp=async(e,t=!1)=>{let n=dr;if(fr(null),!n)return;let r=e===null?await dh(n.directory,t):await hh(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;pc(),oi(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},hp=J.useCallback(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===iX(Z.current));if(!t||t.index<=0)return;let n=t.history[t.index-1];n!==void 0&&iu(t.id,n,t.index-1)},[iu]),gp=J.useCallback(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===iX(Z.current));if(!t||t.index>=t.history.length-1)return;let n=t.history[t.index+1];n!==void 0&&iu(t.id,n,t.index+1)},[iu]),vp=J.useCallback(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===iX(Z.current)),n=t?rX(t):null;n&&bd(n)},[bd]),yp=J.useRef(null),bp=J.useCallback(()=>{for(let e of Z.current.tabs)e.listing&&ml(e.id,e.listing.path,!0)},[ml]),xp=J.useCallback(e=>{Cn(e),tn(t=>t&&{...t,showHidden:e.showHidden}),bn(e=>e+1),bp()},[bp]),Cp=J.useCallback(e=>{R.available&&Ef(e).then(xp,()=>void 0)},[xp]),wp=J.useCallback(()=>{R.available&&wf().then(Cn,()=>Cn(null))},[]),Tp=J.useCallback(e=>{e.length!==0&&(Ta(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),ro())},[ro]),Ep=J.useCallback(async e=>{let t=await sh(e);t.length!==0&&Tp(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Tp]),em=J.useCallback(e=>{let t=new Set(e);Ta(e=>e.filter(e=>!t.has(e.path)))},[]),tm=J.useCallback(async e=>{let t=bc.current;if(!t)return;let n=await sh(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>_e(e.path))),i=n.filter(e=>!r.has(_e(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};tn(a),await Su(a),mn(e=>e+1)},[]),nm=J.useCallback(async e=>{let t=bc.current;if(!t)return;let n=new Set(e.map(_e)),r=(t.favorites??[]).filter(e=>!n.has(_e(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};tn(i),await Su(i),mn(e=>e+1)},[]),rm=J.useCallback(()=>Ta([]),[]),im=J.useRef(-1),am=J.useCallback(e=>{ea(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),na(e.move),e.entries.length>0&&ro()},[ro]),om=J.useCallback(async()=>{if(R.available)try{let e=await nh();im.current=e.sequence,am(e)}catch{}},[am]),sm=J.useCallback(async e=>{e.length!==0&&await Em(e,!1)&&await om()},[om]),cm=J.useRef(wa);cm.current=wa;let lm=J.useRef(xa);lm.current=xa;let um=J.useRef(!1);J.useEffect(()=>{let e=B?.trayAutoShow??du().trayAutoShow,t=t=>{e&&a5(t)&&(lm.current||(um.current=!0),ro())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{um.current&&window.setTimeout(()=>{um.current&&cm.current.length===0&&Sa(!1),um.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),window.addEventListener(r5,i),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),window.removeEventListener(r5,i),document.removeEventListener(`dragleave`,s)}},[ro,B?.trayAutoShow]),J.useEffect(()=>{let e=e=>{let t=e.dataTransfer;t&&(e.type===`drop`||a5(t))&&e.preventDefault()};return window.addEventListener(`dragenter`,e),window.addEventListener(`dragover`,e),window.addEventListener(`drop`,e),()=>{window.removeEventListener(`dragenter`,e),window.removeEventListener(`dragover`,e),window.removeEventListener(`drop`,e)}},[]);let dm=J.useCallback(async()=>{let e=cm.current;if(e.length>0){let t=await sh(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Ta(e=>e.filter(e=>n.has(e.path)))}await om()},[om]),fm=J.useCallback(()=>{dm(),bn(e=>e+1),bp()},[dm,bp]),pm=J.useCallback(()=>{um.current=!1,xa?Sa(!1):ro()},[ro,xa]),gm=J.useCallback(async(t,n,r)=>{let i=await rh(t,n,r);if(i.cancelled)return;if(!i.ok){$(i.error??e(`the_files_could_not_be_transferred`));return}r&&em(t),bn(e=>e+1),bp(),om();let{tabs:a,activeId:o,activePane:s}=Z.current,c=a.find(e=>e.id===iX({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&z(tX(c),n)&&(st.current+=1,L({directory:n,paths:i.created,token:st.current}))},[bp,om,em]);J.useEffect(()=>{if(R.available)return xi(`tray.action`,e=>{switch(e.type){case`close`:um.current=!1,Sa(!1);break;case`add`:Ep(e.paths??[]);break;case`remove`:em(e.paths??[]);break;case`clear`:rm();break;case`copy`:sm(e.paths??[]);break;case`drag-active`:um.current=!1;break;case`transfer`:{let t=e.paths??[],n=e.target??``;t.length>0&&n&&gm(t,n,e.move!==!1)}}})},[Ep,em,rm,sm,gm]),J.useEffect(()=>{if(!R.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await sg(),t=n&&e.some(e=>{let t=Si.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Si.current=e,li(e),t&&U(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),R.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let _m=J.useCallback(()=>{cg().then(()=>sg().then(e=>{Si.current=e,li(e)},()=>void 0))},[]),vm=J.useCallback(e=>{lg(e)},[]);J.useEffect(()=>{if(!R.available)return;let e=()=>{fg().then(di,()=>void 0)};return e(),xi(`fs.busy.changed`,t=>{t?.entries?di(pg(t.entries)):e()})},[]),J.useEffect(()=>{if(!R.available)return;let e=!0,t=async()=>{if(!(document.hidden||!document.hasFocus()&&!lm.current))try{let t=await nh();if(!e||t.sequence===im.current)return;im.current=t.sequence,am(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[am]);let ym=J.useCallback(async e=>{let t=e?await wh():await Th();t.ok?(bn(e=>e+1),bp()):t.error&&!t.error.startsWith(`Nothing to`)&&$(t.error)},[bp]),bm=J.useRef(es);J.useEffect(()=>{bm.current!==es&&(bm.current=es,bp())},[es,bp]);let xm=J.useCallback((e,t,n=!1)=>{let{tabs:r}=Z.current,i=r.find(t=>t.id===e);if(!i||eX(i)!==`files`)return Promise.resolve();let a=tX(i),o=bc.current?.defaultView??ad(),s={mode:i.view?.mode??o.mode,iconSize:i.view?.iconSize||o.iconSize||ad().iconSize,gridSize:i.view?.gridSize||o.gridSize||ad().gridSize,sort:i.view?.sort??ad().sort,sortDescending:i.view?.sortDescending??ad().sortDescending,...t};return wc(e,()=>({view:s})),yp.current!==null&&(window.clearTimeout(yp.current),yp.current=null),n?rf(a,s).then(()=>void 0):(yp.current=window.setTimeout(()=>{yp.current=null,rf(a,s)},250),Promise.resolve())},[wc]),Sm=J.useCallback(e=>{xm(iX(Z.current),e)},[xm]),wm=J.useCallback(e=>{let t=bc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ad(),columns:e}};tn(n),Su(n)},[]),Tm=J.useCallback(e=>{let t=bc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ad(),showImages:e}};tn(n),Su(n)},[]),eh=J.useCallback(e=>{let t=bc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ad(),listPreviews:e}};tn(n),Su(n)},[]),th=J.useCallback(e=>{let t=bc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ad(),showListCategories:e}};tn(n),Su(n)},[]),ah=J.useCallback(e=>{let t=bc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ad(),showGridCategories:e}};tn(n),Su(n)},[]),oh=J.useCallback(e=>{let t=bc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ad(),imageStripHeight:e}};tn(n),Su(n)},[]),uh=J.useCallback(e=>{let t=bc.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??ad(),gridSize:e.gridSize}};tn(n),Su(n)},[]),fh=J.useCallback((e,t,n,r)=>{let i=Z.current.tabs.find(t=>t.id===e);if(!i||eX(i)!==`files`||!i.listing)return;let a=tX(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));wc(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),af(a,t,n,r)},[wc]),ph=J.useCallback((e,t)=>{let n=Z.current.tabs.find(t=>t.id===e);if(!n)return;let r=aX(n,bc.current?.defaultView??ad());xm(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending},!0).catch(()=>void 0).then(()=>ml(e,tX(n),!0))},[xm,ml]),mh=J.useCallback((e,t,n=!1,r)=>{a(i=>{let a=i.findIndex(t=>t.id===e);if(a<0||e===t)return i;let o=r===void 0?i[a]:{...i[a],group:r??void 0,pinned:!r&&i[a].pinned},s=i.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?i:(s.splice(n?c+1:c,0,o),s)})},[]),gh=J.useCallback(()=>{sf().then(M,()=>M([]))},[]),_h=J.useCallback(async e=>{_(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(hO),n=t.some(e=>e!==null&&bJ(e))?await SJ().catch(()=>[]):[],r=t.map(e=>e!==null&&(!bJ(e)||xJ(e,n))?e:null);if(!r.some(e=>e!==null))return!1;let i=new Set(e.pinnedTabs??[]),o=r.map((t,n)=>t!==null&&(e.restoreTabs||i.has(n)));if(!o.some(Boolean))return!1;let s=r.map((e,t)=>t).filter(e=>o[e]),c=s.map(e=>({...oX(r[e]),fresh:!1,pinned:i.has(e)})),u=new Map(s.map((e,t)=>[e,t])),d=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>u.get(e)).filter(e=>e!==void 0&&!c[e].pinned);if(e.length!==0){d.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)c[n]={...c[n],group:t.id}}}a(c),h(d);let f=Math.min(Math.max(u.get(e.activeTab??0)??0,0),c.length-1),p=c[f].group;if(p&&d.some(e=>e.id===p&&e.collapsed)){let e=c.findIndex(e=>!e.group||!d.some(t=>t.id===e.group&&t.collapsed));e>=0&&(f=e)}l(c[f].id);let m=c[f];return(eX(m)===`files`?ml(m.id,tX(m),!0):Promise.resolve()).then(()=>{for(let e of c)e!==m&&eX(e)===`files`&&ml(e.id,tX(e),!0)}),!0},[ml]),vh=J.useCallback(e=>{let t=Sc.current;if(Sc.current=[],t.length===0)return;let n=t.filter(e=>!gY.has(e));for(let e of t)n.includes(e)||_Y(e);if(n.length===0)return;let{tabs:r}=Z.current;if(!e&&r.length===1&&r[0].fresh){ru(r[0].id,n[0]),_Y(n[0]);for(let e of n.slice(1))au(e,!0,!1),_Y(e);return}let i=n.map(e=>{let t=au(e,!0,!1);return _Y(e),t}).at(-1);i&&setTimeout(()=>l(i),0)},[au,ru]),yh=J.useCallback(()=>{fu().then(e=>{tn(e),Et(e.recentLimit),wp();let t=`${e.showHidden??``}|${e.hideDotfiles??``}`;wn.current!==null&&wn.current!==t&&(bn(e=>e+1),bp()),wn.current=t;let n=xg(e.shortcuts);fn(n),function(e){wg=e.trim()}(Cg(n,`openInNewTab`)),mn(e=>e+1),xc.current||(xc.current=!0,_h(e).then(e=>vh(e),()=>vh(!1)))},()=>{Et(10),xc.current=!0,vh(!1)})},[vh,bp,wp,_h]),bh=J.useCallback(()=>{yf().then(wt,()=>wt([]))},[]);J.useEffect(()=>xi(`history.changed`,()=>{bh(),sn(e=>e+1)}),[bh]);let xh=J.useCallback(()=>{cf().then(N,()=>N([]))},[]);J.useEffect(()=>{if(R.available)return R.on(e=>{e.type===`fs.drives.changed`&&xh()})},[xh]);let Sh=i.filter(e=>!e.hidden),Ch=Sh.map(EY),Eh=Math.max(Sh.findIndex(e=>e.id===c),0),eg=Sh.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),tg=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Sh.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),ng=JSON.stringify([Ch,Eh,eg,tg,g]);J.useEffect(()=>{if(!B)return;let e=(B.pinnedTabs?.length??0)>0||(B.tabGroups?.length??0)>0||(B.savedTabGroups?.length??0)>0;if(!B.restoreTabs&&!e&&eg.length===0&&tg.length===0&&g.length===0)return;let t=setTimeout(()=>void Cu(Ch,Eh,eg,tg,g),700);return()=>clearTimeout(t)},[ng,B?.restoreTabs]),J.useEffect(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);n&&n.fresh&&eX(n)===`files`&&ml(n.id,tX(n),!0);let r=sp();r?.places||gh(),yh(),r?.drives||xh()},[ml,gh,yh,xh]),J.useEffect(()=>{let e=sp()?.info;if(e&&e.platform!==`web`)return;let t=!0,n,r=e=>{Sp().then(i=>{t&&(i.platform===`web`?(P(e=>e&&e.platform!==`web`?e:i),n=window.setTimeout(()=>r(e+1),yY)):P(i))},()=>{if(!t)return;let i=Math.min(300*2**Math.min(e,4),yY);n=window.setTimeout(()=>r(e+1),i)})};return r(0),()=>{t=!1,n!==void 0&&window.clearTimeout(n)}},[]),J.useEffect(()=>{if(sp()||si().then(me,()=>me(null)),R.available)return xi(`update.checked`,()=>{si().then(me,()=>me(null))})},[]),J.useEffect(()=>{if(!R.available)return;let t=xi(`share.pair.request`,e=>{e.requestId&&e.code&&T({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=xi(`share.pair.code`,t=>{t.code&&$(e(`pairing_code_code`,{code:t.code}))}),r=xi(`share.pair.result`,t=>{t.ok===!1&&$(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),J.useEffect(()=>{let e=setInterval(()=>{document.hidden||xh()},3e4);return()=>clearInterval(e)},[xh]),J.useEffect(()=>{if(q===`home`){if(Cc.current)bh(),xh();else{Cc.current=!0;let e=sp();e?.recent?.entries||bh(),e?.drives?.drives||xh()}}},[q,K.id,bh,xh]),J.useEffect(()=>{if(R.available)return xi(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;eu(t).then(e=>{Object.keys(e).length!==0&&(fX(ol.current,t,e),a(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),J.useEffect(()=>{if(!R.available)return;let e=R.on(e=>{e.type===`app.resume`&&(fa(),window.setTimeout(()=>R.send({type:`app.ready`}),200))});return R.send({type:`app.ready`}),e},[]),J.useEffect(()=>{if(R.available)return xi(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Z.current,r=e.startup===!0;r&&gY.has(t)?_Y(t):r&&!xc.current?Sc.current.includes(t)||Sc.current.push(t):(r&&n.length===1&&n[0].fresh?ru(n[0].id,t):mO(t)?ru(iX(Z.current),t):au(t,!0,!1),r&&_Y(t))})},[ru,au]),J.useEffect(()=>{if(R.available)return xi(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;El(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(dX(il.current,t,e),a(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(dX(al.current,t,n),a(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),J.useEffect(()=>{let e=e=>{if(r_(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),hp();return}if(e.key===`BrowserForward`){e.preventDefault(),gp();return}if(e.key===`Escape`&&Te.open){e.preventDefault(),pc();return}let t=Eg(e);if(Sg(V,`closeTab`,t)&&(e.preventDefault(),mu(iX(Z.current))),Sg(V,`newTab`,t)&&(e.preventDefault(),au()),Sg(V,`reopenTab`,t)&&(e.preventDefault(),hu()),Sg(V,`goBack`,t)&&(e.preventDefault(),hp()),Sg(V,`goForward`,t)&&(e.preventDefault(),gp()),Sg(V,`goUp`,t)&&(e.preventDefault(),vp()),Sg(V,`find`,t)&&(e.preventDefault(),q===`files`?mc():hc()),Sg(V,`location`,t)&&(e.preventDefault(),_n(e=>e+1)),Sg(V,`home`,t)){e.preventDefault();let t=le.find(e=>e.kind===`home`)?.path;t&&bd(t)}Sg(V,`iconsView`,t)&&(e.preventDefault(),q===`files`&&Sm({mode:`grid`})),Sg(V,`detailsView`,t)&&(e.preventDefault(),q===`files`&&Sm({mode:`list`})),Sg(V,`nextTab`,t)&&(e.preventDefault(),xd(1)),Sg(V,`previousTab`,t)&&(e.preventDefault(),xd(-1)),Sg(V,`hidden`,t)&&(e.preventDefault(),Tf().then(xp,()=>void 0)),Sg(V,`undo`,t)&&(e.preventDefault(),ym(!0)),Sg(V,`redo`,t)&&(e.preventDefault(),ym(!1)),Sg(V,`statusCenter`,t)&&(e.preventDefault(),mi(null),U(e=>!e)),Sg(V,`historyPanel`,t)&&(e.preventDefault(),U(!1),mi(e=>e===`history`?null:`history`)),Sg(V,`sharePanel`,t)&&(e.preventDefault(),U(!1),mi(e=>e===`share`?null:`share`)),Sg(V,`closedTabsPanel`,t)&&(e.preventDefault(),U(!1),mi(e=>e===`closedTabs`?null:`closedTabs`)),Sg(V,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(U(!1),mi(e=>e===`view`?null:`view`))),Sg(V,`fileTray`,t)&&(e.preventDefault(),pm()),Sg(V,`detailsPanel`,t)&&(e.preventDefault(),q===`files`||q===`recycle`||q===`gallery`)&&er(e=>!e),Sg(V,`overview`,t)&&(e.preventDefault(),mi(null),U(!1),lu(`home`)),Sg(V,`recycleBin`,t)&&(e.preventDefault(),mi(null),U(!1),lu(`recycle`)),Sg(V,`gallery`,t)&&(e.preventDefault(),mi(null),U(!1),lu(`gallery`)),Sg(V,`settings`,t)&&(e.preventDefault(),mi(null),U(!1),lu(`settings`)),Sg(V,`sidebar`,t)&&(e.preventDefault(),uu()),Sg(V,`splitView`,t)?(e.preventDefault(),df()):Object.keys(V).some(e=>e!==`openInNewTab`&&Sg(V,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),vc(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[V,q,Te.open,mu,hu,au,hp,gp,vp,mc,hc,pc,vc,Sm,xd,bd,le,bp,ym,df,lu,uu,pm,xp]),J.useEffect(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),hp()):(e.button===4||e.button===9)&&(e.preventDefault(),gp())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[hp,gp]),J.useEffect(()=>{if(R.available)return xi(`app.navigation`,e=>{switch(e?.direction){case`back`:hp();break;case`forward`:gp()}})},[hp,gp]);let rg=J.useMemo(()=>{let e=new Set;for(let t of i){if(eX(t)!==`files`)continue;let n=tX(t);if(!(!n||cn(n)||F(n))){if(s(n)){let t=pt(ga(n));t&&e.add(t)}else e.add(n)}}return[...e]},[i]),ig=rg.join(`\0`);J.useEffect(()=>{if(!R.available)return;let e=()=>R.send({type:`fs.watch`,payload:{paths:rg,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[ig,c]);let ag=eX(Y)===`files`?tX(Y):``,mg=cn(ag)||F(ag)?``:ag;J.useEffect(()=>{R.available&&R.send({type:`fs.focus`,payload:{path:mg||null}})},[mg]);let hg=J.useCallback(e=>{if(eX(e)!==`files`||e.loading)return;let t=tX(e);t&&ml(e.id,t,!0)},[ml]),gg=J.useCallback(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);n&&hg(n)},[hg]),vg=J.useCallback(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);if(n&&(hg(n),n.splitWith)){let t=e.find(e=>e.id===n.splitWith);t&&hg(t)}},[hg]),yg=J.useRef(new Map),bg=J.useRef(0),e_=J.useRef(c);J.useEffect(()=>{if(e_.current===c)return;e_.current=c;let e=Date.now();e-(yg.current.get(c)??0)<1e3||(yg.current.set(c,e),gg())},[c,gg]),J.useEffect(()=>{if(!R.available)return;let e=()=>{if(document.visibilityState!==`visible`)return;let e=Date.now();e-bg.current<500||(bg.current=e,vg())};return document.addEventListener(`visibilitychange`,e),window.addEventListener(`focus`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`focus`,e)}},[vg]),J.useEffect(()=>{if(!R.available)return;let e=e=>{if(document.hidden)return;let{tabs:t,activeId:n}=Z.current;for(let r of t){if(eX(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=tX(r);t&&(cn(t)||F(t))&&ml(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[ml]);let n_=J.useCallback((e,t)=>{let n=!0;for(let r of Z.current.tabs){let i=r.listing;if(eX(r)!==`files`||!i||!z(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>z(t.fullPath,e.path)))){n=!1;continue}let a=aX(r,wo);wc(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>z(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(up(i,l,a),0,l),(n.total??0)>i.length&&Ec.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[wc,wo]);J.useEffect(()=>{if(R.available)return xi(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&n_(t,e.entries))return;let n=Z.current.tabs.filter(e=>eX(e)===`files`&&z(tX(e),t)),r=Z.current.tabs.filter(e=>{let n=tX(e);return eX(e)===`files`&&n.length>0&&s(n)&&z(ga(n),t)});if(n.length!==0||r.length!==0){ps(t);for(let e of r){let n=Z.current.tabs.find(t=>t.id===e.id),r=n?tX(n):``;n&&eX(n)===`files`&&!n.loading&&s(r)&&z(ga(r),t)&&ml(e.id,r,!0)}n.length!==0&&(yd(t),Sd(t,!0,es,0,void 0,void 0,!0).then(e=>{let t=async t=>{let n=fl.current.get(t);n&&await n;let r=Z.current.tabs.find(e=>e.id===t);r&&eX(r)===`files`&&r.listing&&z(r.listing.path,e.path)&&wc(t,()=>({listing:cl(uX(r.listing,e,aX(r,wo)))}))};for(let e of n)t(e.id)},()=>void 0))}})},[es,ml,wc,n_,wo,cl]);let a_=K.index>0,o_=K.index<K.history.length-1,s_=(e,t)=>{let n=aX(e,wo),r=e.listing?.archive??null,i=r?.isArchive===!0,a=i&&r?.writable===!0;return Q.jsx(tC,{platform:fe?.platform,busyPaths:ui,confirmDelete:B?.confirmDelete??du().confirmDelete,cutPaths:ya,previewVideoAudio:B?.previewVideoAudio??du().previewVideoAudio,previewVideoAutoplay:B?.previewVideoAutoplay??du().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?ir:or,onActivate:()=>ur(t?`primary`:`secondary`),enableShortcuts:!uo||(t?lr===`primary`:lr===`secondary`),error:e.error,find:e.id===Y.id?{...Te,currentPath:oc<0?null:ac[oc]}:void 0,selectMatchesToken:e.id===Y.id?I:0,selectRequest:e.id===Y.id?at:null,imageStripHeight:ss,listing:e.listing,loading:e.loading,onImageStripHeight:oh,readOnly:i&&!a||cn(e.listing?.path??``)||F(e.listing?.path??``),onOpen:(t,n)=>{n?au(t):ml(e.id,t)},onOpenFile:(t,n)=>{cn(t)?_7(t).catch(e=>void $(_t(e))):F(t)?o9(t).catch(e=>void $(_t(e))):ei(t)?(async()=>{Se(t)||await pd(t)?n?au(t):await ml(e.id,t):fd(t)})():s(t)?(async()=>{let e=await tf(t,St.current,cX(t));if(!e.path&&po(e.errorStatus)){let n=ga(t),r=yo(n);r&&bo(n);let i=await S1(n,!!r);i&&(e=await tf(t,St.current,i),function(e){return typeof e==`string`&&e.length>0}(e.path)&&Co(n,i).catch(()=>void 0))}e.path?fd(e.path):e.error&&$(e.error)})():fd(t)},onRefresh:()=>{let t=e.listing?.path;t&&ou(t)},onLoadMore:()=>void xl(e.id),onLoadRest:()=>void Sl(e.id),onEnsureComplete:()=>void Cl(e.id),onRename:su,onSelectionCountChange:t?lp:fp,onSetTags:(t,n,r)=>fh(e.id,t,n,r),selectionMenuRequest:t?H.primary:H.secondary,onSort:t=>ph(e.id,t),showSortControls:!0,onPaste:fm,onClipboardChanged:()=>void om(),onTransfer:gm,onAddToTray:e=>void Ep(e),onAddFavorite:e=>void tm(e),onRemoveFavorite:e=>void nm(e),favoritePaths:rn,onExtractArchive:(e,t)=>void T_(e,t),onExtractArchiveEntries:(e,t)=>void S_(e,t),onOpenAsArchive:e=>void t1(e),onAddToStartMenu:(e,t,n)=>void e1(e,t,n),openOnSingleClick:B?.openOnSingleClick??du().openOnSingleClick,pendingRename:ai&&t===(lr===`primary`)&&z(ai.directory,e.listing?.path??``)?ai.path:null,pendingRenameToken:ai?.token??0,refreshToken:vn,shortcuts:V,showCheckboxes:B?.showCheckboxes??du().showCheckboxes,showImages:os,listPreviews:us,view:n})},c_=Te.open&&Q.jsx(mF,{current:oc,focusToken:nt,matchCase:Te.matchCase,mode:Te.mode,onClose:pc,onMatchCase:()=>Ee(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Ee(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>yc(1),onPrevious:()=>yc(-1),onQuery:e=>Ee(t=>({...t,query:e})),onRegex:()=>Ee(e=>({...e,regex:!e.regex})),query:Te.query,regex:Te.regex,total:ac.length,onSelectMatches:ac.length>0?()=>it(e=>e+1):void 0}),l_=td(q===`files`?K.listing:null),u_=td(lo?lo.listing:null),d_=l_.archived,f_=l_.writable,p_=l_.encrypted,h_=l_.actionsVisible,v_=l_.extractable,y_=l_.encodable,b_=l_.supportsInPlace,x_=async(e,t,n)=>{let r=ga(e),i=await Ed(r,t,St.current,cX(r),n.deleteAfter,n);if(!i.ok&&po(i.errorStatus)){let e=yo(r);e&&bo(r);let a=await S1(r,!!e||mo(i.errorStatus));a&&(i=await Ed(r,t,St.current,a,n.deleteAfter,n),So(i.ok,i.written)&&Co(r,a).catch(()=>void 0))}return i.cancelled?{error:null,nested:[]}:{error:i.ok?null:i.error??``,nested:i.ok?i.nestedSkipped??[]:[]}},S_=async(t,n)=>{if(t.length===0)return;let r=ga(t[0]),i=pt(r),a=n===`here`?i:await g1(i??void 0);if(!a)return;let o=await ef(t,a,St.current,cX(r));if(!o.ok&&po(o.errorStatus)){let e=yo(r);e&&bo(r);let n=await S1(r,!!e||mo(o.errorStatus));n&&(o=await ef(t,a,St.current,n),So(o.ok,o.written)&&Co(r,n).catch(()=>void 0))}if(o.cancelled)return;if(!o.ok){$(o.error??e(`could_not_extract_the_archive`));return}ds(),ou(a);let s=pt(a);s&&ou(s)},C_=async(e,t)=>{let n=pt(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t;if(z(e,oo))t=K.listing?.entries??[];else{let n=async t=>await Sd(e,!1,!1,St.current,t);try{t=(await n(cX(e))).entries}catch(r){let i=fo(r);if(!po(i))throw r;let a=yo(e);a&&bo(e);let o=await S1(e,!!a||mo(i));if(!o)return null;try{let r=await n(o);t=r.entries,xo(r)&&Co(e,o).catch(()=>void 0)}catch(e){return $(_t(e)),null}}}r=!(t.length===1&&t[0].isDirectory)}let i=d(n);return r?`${n.replace(/[\\/]+$/,``)}${i}${sX(e)}`:n},w_=async(t,n)=>{let r=[],i=[];for(let{archive:e,target:a}of t){let o=await x_(e,a,n);i.push(...o.nested),o.error!==null&&r.push(o.error.length>0&&t.length>1?`${no(e)}: ${o.error}`:o.error)}ds();for(let e of new Set([...t.map(e=>e.target),oo]))ou(e);let a=[];if(r.length>0&&a.push(`${e(`could_not_extract_the_archive`)}
${r.join(`
`)}`),i.length>0&&a.push(`${e(`some_inner_archives_were_not_extracted`)}
${i.join(`
`)}`),a.length>0&&$(a.join(`

`)),r.length>0)return;let o=n.deleteAfter&&s(oo)?t.find(e=>z(ga(oo),e.archive)):void 0;if(o){let e=pt(o.archive)??oo;wc(K.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),ml(K.id,e,!0)}},T_=async(e,t)=>{let n=e.map(ga);if(n.length===0)return;let r=await nd([...new Set(n)]),i=n.map((t,n)=>({archive:t,path:e[n]})).filter(({archive:e})=>{let t=r[e];return t?.isArchive===!0&&t.supportsExtraction===!0});if(i.length===0)return;let a=i.map(({path:e})=>e),o=i.map(({archive:e})=>e),s=o.every(e=>r[e]?.supportsInPlace===!0),c={deleteAfter:t.deleteAfter??!1,inPlace:(t.inPlace??!1)&&s,nested:t.nested};if(t.base===`choose`){let e=await C_(o[0],`here`);if(!e)return;_r({paths:a,destination:e,count:o.length,deleteAfter:c.deleteAfter&&s,inPlace:c.inPlace,nested:c.nested??B?.extractNestedArchives??!1,supportsInPlace:s,extractable:!0});return}let l=[];for(let e of o){let n=await C_(e,t.base);n&&l.push({archive:e,target:n})}await w_(l,c)},E_=async(e,t)=>{await T_([e],t)},e1=async(t,n,r)=>{if(fe?.platform!==`windows`)return;let i=await ih(t,n,r);i.ok?r&&!i.pinned&&$(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):$(i.error??e(`could_not_add_the_shortcut`))},t1=async t=>{if(!await Td(t)){$(e(`this_file_could_not_be_opened_as_an_archive`));return}let n=Z.current.tabs.find(e=>e.id===Z.current.activeId)??Z.current.tabs[0];n?(oe(t),ml(n.id,t)):nf([t])},n1=async e=>{v_&&await E_(oo,e)},r1=async()=>{v_&&await E_(oo,{base:`choose`})},i1=e=>{if(!d_||!y_)return;let t=Number(e);yt(t),St.current=t,ml(K.id,oo,!0)},a1=q===`home`&&!!B?.overviewBanner,o1=Q.jsxs(xX,{children:[Q.jsx(CX,{"data-shortcut":t_(V.goBack),disabled:!a_,onClick:e=>{K.index>0&&Tg(e)?au(K.history[K.index-1]):hp()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),br({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:Q.jsx(te,{})}),Q.jsx(CX,{"data-shortcut":t_(V.goForward),disabled:!o_,onClick:e=>{K.index<K.history.length-1&&Tg(e)?au(K.history[K.index+1]):gp()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),br({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:Q.jsx(ue,{})}),Q.jsx(CX,{"data-shortcut":t_(V.goUp),disabled:q!==`files`||!so,onClick:e=>{so&&(Tg(e)?au(so):bd(so))},title:e(`up_one_level`),type:`button`,children:Q.jsx(ve,{})}),Q.jsx(CF,{focusToken:hn,icon:fs,label:q===`files`?void 0:e(lO[q]),onContextMenu:q===`files`?(e,t,n)=>Cr({x:t,y:n,path:e}):void 0,onNavigate:bd,path:q===`files`?oo:ao}),q===`files`&&(!d_||f_)&&Q.jsx(CX,{onClick:e=>op(e,oo,()=>void ml(K.id,oo,!0)),title:e(`new_folder_or_file`),type:`button`,children:Q.jsx(io,{})}),Q.jsx(CX,{"data-shortcut":t_(V.find),onClick:()=>q===`files`?mc():hc(),title:e(`search`),type:`button`,children:Q.jsx(ae,{})}),q===`files`&&ti.primary>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(lY,{}),Q.jsx(CX,{onClick:e=>pp(`primary`,e),title:e(`selection_menu`),type:`button`,children:Q.jsx(w,{})})]}),Q.jsx(`span`,{ref:vi,style:{display:`contents`}}),d_&&h_&&Q.jsxs(wX,{children:[Q.jsx(lY,{}),p_&&Q.jsxs(TX,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[Q.jsx(bt,{size:12}),e(`encrypted`)]}),v_&&Q.jsx(CX,{onClick:()=>void r1(),onContextMenu:e=>{e.preventDefault(),mr({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:Q.jsx(ot,{})}),y_&&Q.jsx(un,{icon:Q.jsx(vr,{size:15}),onChange:i1,options:TY.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(TY.find(e=>e.value===String(vt))?.label??`auto`)}`,value:String(vt)})]})]}),s1=ct.open?{...ct,index:ft}:null,c1=t=>{let r=mO(t);return r?e(lO[r]):n(t,rs)??dn(t,is)??__(as,t,_O(t)||e(`files`))},l1=J.useMemo(()=>({columns:ra,gridSize:ua,iconSize:pa,mode:ca,sort:`name`,sortDescending:!1}),[ra,ua,pa,ca]),u1=J.useMemo(()=>({...To,columns:[],mode:`grid`}),[To]),p1=xn?.showHidden??B?.showHidden??!1,h1=xn?.dotfilesHidden??(fe?.platform===`linux`||fe?.platform===`windows`&&(B?.hideDotfiles??du().hideDotfiles)),_1=J.useMemo(()=>[{id:`hidden`,label:e(`show_hidden_files`),checked:p1,onChange:Cp}],[p1,Cp,e]),v1=J.useMemo(()=>q===`recycle`?{autoMode:!0,columnList:Tq,columns:ra,defaults:ad(),global:!1,onChange:va,onColumns:ha,onShowGridCategories:ah,onShowImages:_a,onShowListCategories:th,onShowListPreviews:eh,resetSizes:{iconSize:18},resetWidths:!1,showGridCategories:ls,showImages:oa,showListCategories:cs,showListPreviews:us,toggles:_1,togglesTitle:`display`,view:l1}:q===`gallery`?{columnsPanel:!1,defaults:ad(),listIconSize:!1,modeSwitch:!1,onChange:uh,toggles:_1,togglesTitle:`display`,view:u1}:{autoMode:!0,defaults:ad(),onChange:Sm,onColumns:wm,onShowGridCategories:ah,onShowImages:Tm,onShowListCategories:th,onShowListPreviews:eh,showGridCategories:ls,showImages:os,showListCategories:cs,showListPreviews:us,toggles:_1,togglesTitle:`display`,view:To},[q,ra,oa,l1,ha,_a,va,u1,uh,To,Sm,wm,os,cs,ls,us,Tm,eh,th,ah,_1]);return Q.jsx(m_,{value:as,children:Q.jsxs(hX,{$rounded:be,children:[Q.jsx(hk,{settings:B,theme:nn}),Q.jsx(mK,{activeId:K.id,closedTabs:wi,groups:m.map(e=>({...e,count:Sh.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:mu,onGroupContextMenu:(e,t,n)=>y({x:t,y:n,group:e}),onNewTab:()=>au(),onReorder:mh,onReorderGroup:ud,onReorderGroupToEnd:md,onReorderToEnd:dd,savedGroups:g.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:sd,onOpenHistory:e=>lu(`history`,e),onRestoreClosed:gu,onTabContextMenu:_d,onTabSelect:vu,onToggleGroup:Eu,onTransferToTab:gm,onSelect:l,viewMenu:v1,tasks:ci,onClearTasks:_m,onCancelTask:vm,activityOpen:fi,onActivityOpenChange:U,panel:pi,onPanelChange:mi,trayCount:wa.length+Ei.length,trayVisible:xa,onToggleTray:pm,split:uo,canSplit:q===`files`,onToggleSplit:df,details:En,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>er(e=>!e),currentFolder:q===`files`&&!cn(oo)&&!F(oo)?oo:``,shortcuts:V,tabs:i.filter(e=>!e.hidden).map(t=>{let r=eX(t),a=tX(t),o=t.splitWith?i.find(e=>e.id===t.splitWith):void 0,s=o?tX(o):``;return{id:t.id,kind:r,path:o?`${a}  |  ${s}`:a,place:r===`files`?g_(as,a):void 0,archive:r===`files`&&t.listing?.archive?.isArchive===!0,split:!!o,pinned:t.pinned,groupId:t.group,title:r===`files`?n(a,rs)??dn(a,is)??__(as,a,no(a)||e(`files`)):e(lO[r]),partner:o?{title:n(s,rs)??dn(s,is)??__(as,s,no(s)||e(`files`)),place:g_(as,s)}:void 0}})}),Q.jsxs(gX,{children:[Q.jsx(CV,{activeKind:q,asideRef:gi,currentPath:q===`files`?ao:``,drives:de,favoritePaths:rn,historyVersion:an,onAddFavorite:e=>void tm(e),onNavigate:bd,onOpenView:lu,onRemoveFavorite:e=>void nm(e),onSettingsChanged:()=>{gh(),yh()},platform:fe?.platform,homePath:le.find(e=>e.kind===`home`)?.path??``,places:le,recent:Ct,recentLimit:Tt,version:pn}),Q.jsxs(yX,{ref:sc,children:[Q.jsxs(iZ,{children:[Q.jsxs(aZ,{children:[q!==`files`&&(a1?Q.jsx(SX,{children:o1}):o1),Q.jsx(bX,{children:Q.jsxs(J.Suspense,{fallback:null,children:[q!==`files`&&ct.open&&Q.jsx(mF,{current:ft,focusToken:ut,matchCase:ct.matchCase,mode:ct.mode,onClose:gc,onMatchCase:()=>lt(e=>({...e,matchCase:!e.matchCase})),onMode:()=>lt(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>_c(1),onPrevious:()=>_c(-1),onQuery:e=>lt(t=>({...t,query:e})),onRegex:()=>lt(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:ct.query,regex:ct.regex,total:ht,onSelectMatches:q===`gallery`||q===`recycle`?()=>it(e=>e+1):void 0}),q===`files`?uo&&lo?Q.jsxs(eZ,{ref:ip,children:[Q.jsxs(tZ,{$eased:!ne,style:{flex:ho?1:E},children:[Q.jsxs(EX,{$active:lr===`primary`,onPointerDown:()=>ur(`primary`),children:[Q.jsx(CX,{"data-shortcut":t_(V.goBack),disabled:!a_,onClick:e=>{let t=K.index-1;t<0||(Tg(e)?au(K.history[t]):iu(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),br({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:Q.jsx(te,{})}),Q.jsx(CX,{"data-shortcut":t_(V.goForward),disabled:!o_,onClick:e=>{let t=K.index+1;t>=K.history.length||(Tg(e)?au(K.history[t]):iu(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),br({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:Q.jsx(ue,{})}),Q.jsx(CX,{"data-shortcut":t_(V.goUp),disabled:!so,onClick:e=>{so&&(Tg(e)?au(so):ml(K.id,so))},title:e(`up_one_level`),type:`button`,children:Q.jsx(ve,{})}),Q.jsx(CF,{focusToken:lr===`primary`?hn:void 0,onContextMenu:(e,t,n)=>Cr({x:t,y:n,path:e}),onNavigate:(e,t)=>t?au(e):void ml(K.id,e),path:oo}),Q.jsx(CX,{onClick:e=>op(e,oo,()=>void ml(K.id,oo,!0)),title:e(`new_folder_or_file`),type:`button`,children:Q.jsx(io,{})}),Q.jsx(CX,{"data-shortcut":t_(V.find),onClick:mc,title:e(`search`),type:`button`,children:Q.jsx(ae,{})}),ti.primary>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(lY,{}),Q.jsx(CX,{onClick:e=>pp(`primary`,e),title:e(`selection_menu`),type:`button`,children:Q.jsx(w,{})})]})]}),s_(K,!0),lr===`primary`&&c_]}),Q.jsx(nZ,{$closing:A,onDoubleClick:()=>D(.5),onPointerDown:ap,title:e(`drag_to_resize_double_click_to_reset`)}),Q.jsxs(tZ,{$eased:!ne,$folded:ho,style:{flex:ho?0:1-E},children:[Q.jsxs(EX,{$active:lr===`secondary`,onPointerDown:()=>ur(`secondary`),children:[Q.jsx(CX,{"data-shortcut":t_(V.goBack),disabled:lo.index<=0,onClick:e=>{let t=lo.index-1;t<0||(Tg(e)?au(lo.history[t]):iu(lo.id,lo.history[t],t))},onContextMenu:e=>{lo.index<=0||(e.preventDefault(),br({x:e.clientX,y:e.clientY,tab:lo,direction:`back`}))},title:e(`back`),type:`button`,children:Q.jsx(te,{})}),Q.jsx(CX,{"data-shortcut":t_(V.goForward),disabled:lo.index>=lo.history.length-1,onClick:e=>{let t=lo.index+1;t>=lo.history.length||(Tg(e)?au(lo.history[t]):iu(lo.id,lo.history[t],t))},onContextMenu:e=>{lo.index>=lo.history.length-1||(e.preventDefault(),br({x:e.clientX,y:e.clientY,tab:lo,direction:`forward`}))},title:e(`forward`),type:`button`,children:Q.jsx(ue,{})}),Q.jsx(CX,{"data-shortcut":t_(V.goUp),disabled:!vo,onClick:e=>{vo&&(Tg(e)?au(vo):ml(lo.id,vo))},title:e(`up_one_level`),type:`button`,children:Q.jsx(ve,{})}),Q.jsx(CF,{focusToken:lr===`secondary`?hn:void 0,onContextMenu:(e,t,n)=>Cr({x:t,y:n,path:e}),onNavigate:(e,t)=>t?au(e):void ml(lo.id,e),path:_o}),(!u_.archived||u_.writable)&&Q.jsx(CX,{onClick:e=>op(e,_o,()=>void ml(lo.id,_o,!0)),title:e(`new_folder_or_file`),type:`button`,children:Q.jsx(io,{})}),Q.jsx(CX,{"data-shortcut":t_(V.find),onClick:mc,title:e(`search`),type:`button`,children:Q.jsx(ae,{})}),ti.secondary>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(lY,{}),Q.jsx(CX,{onClick:e=>pp(`secondary`,e),title:e(`selection_menu`),type:`button`,children:Q.jsx(w,{})})]})]}),s_(lo,!1),lr===`secondary`&&c_]})]}):Q.jsxs(Q.Fragment,{children:[o1,Q.jsxs(rZ,{children:[s_(K,!0),c_]})]}):q===`home`?Q.jsx(uY,{platform:fe?.platform,drives:de,find:s1,historyVersion:an,onSearchMatches:gt,homePath:le.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:xh,onHistoryChanged:()=>sn(e=>e+1),onAddToTray:e=>void Ep(e),onAddFavorite:e=>void tm(e),onRemoveFavorite:e=>void nm(e),favoritePaths:rn,onExtractArchive:(e,t)=>void T_(e,t),onOpenAsArchive:e=>void t1(e),onAddToStartMenu:(e,t,n)=>void e1(e,t,n),settingsVersion:pn,theme:nn,onOpen:bd,onLayoutChanged:yh,onPlacesChanged:M,onRecentCleared:bh,places:le,recent:Ct,recentLimit:Tt,visibilityVersion:vn}):q===`settings`?Q.jsx(dY,{appInfo:fe,find:s1,focusSection:he,onSearchMatches:gt,onSettingsChanged:yh}):q===`gallery`?Q.jsx(fY,{platform:fe?.platform,toolbarSlot:_i,onStatusChange:_f,confirmDelete:B?.confirmDelete??du().confirmDelete,find:s1,onSearchMatches:gt,openOnSingleClick:B?.openOnSingleClick??du().openOnSingleClick,onAddToTray:e=>void Ep(e),onAddFavorite:e=>void tm(e),onRemoveFavorite:e=>void nm(e),favoritePaths:rn,onExtractArchive:(e,t)=>void T_(e,t),onOpenAsArchive:e=>void t1(e),onAddToStartMenu:(e,t,n)=>void e1(e,t,n),shortcuts:V,showCheckboxes:B?.showCheckboxes??du().showCheckboxes,selectMatchesToken:I,onPreviewChange:hf,visibilityVersion:vn,view:To}):q===`history`?Q.jsx(mY,{find:s1,onOpen:(e,t)=>t?au(e):bd(e),onSearchMatches:gt,onStatusChange:_f,toolbarSlot:_i}):Q.jsx(pY,{find:s1,toolbarSlot:_i,columns:ra,gridSize:ua,iconSize:pa,listPreviews:us,imageStripHeight:ss,mode:ca,onImageStripHeight:oh,onStatusChange:_f,onOpenLocation:bd,onShowDetails:()=>er(!0),platform:fe?.platform,selectMatchesToken:I,showPreview:oa,onPreviewChange:gf,showHidden:p1,dotfilesHidden:h1,showListCategories:cs,showGridCategories:ls})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&Q.jsx(x6,{emptyNote:e(`nothing_selected`),info:Sf,onWidth:ff,onWidthCommit:pf,open:En,platform:fe?.platform,selectionNote:Cf,videoAudio:B?.previewVideoAudio??du().previewVideoAudio,videoAutoplay:B?.previewVideoAutoplay??du().previewVideoAutoplay,width:tr})]}),Q.jsx(oZ,{style:{bottom:cc.bottom},children:(ep||np||rp||tp)&&Q.jsxs(sZ,{$right:!0,ref:cc.setCard,children:[ep&&Q.jsx(cZ,{title:ep,children:ep}),!rp&&Q.jsx(lD,{}),tp&&Q.jsx(TT,{git:tp}),np?Q.jsxs(Q.Fragment,{children:[Q.jsxs(`span`,{children:[`v`,np.version,` · `,np.platform]}),np.debug&&Q.jsx(dZ,{children:`debug`}),pe?.available&&Q.jsxs(lZ,{onClick:e=>{ye(`updates`),lu(`settings`,Tg(e))},title:e(`version_version_is_available`,{version:pe.latest}),type:`button`,children:[Q.jsx(uZ,{}),e(`update_available`)]})]}):rp?Q.jsx(`span`,{children:e(`browser_preview`)}):null]})})]})]}),dr&&Q.jsx(tv,{creationOnly:!0,directory:dr.directory,menu:{x:dr.x,y:dr.y,paths:[],background:!0},onClose:()=>fr(null),onCreateFile:e=>void mp(e),onCreateFolder:e=>void mp(null,e),platform:fe?.platform,shortcuts:V}),Sr&&Q.jsx(tv,{allowCompression:!0,directory:pt(Sr.path)??Sr.path,archiveCapabilities:K.listing?.archive,menu:{x:Sr.x,y:Sr.y,paths:[Sr.path]},onAddToTray:e=>void Ep(e),onAddFavorite:e=>void tm(e),onRemoveFavorite:e=>void nm(e),favoritePaths:rn,onExtractArchive:(e,t)=>void T_(e,t),onExtractArchiveEntries:(e,t)=>void S_(e,t),onOpenAsArchive:e=>void t1(e),onAddToStartMenu:(e,t,n)=>void e1(e,t,n),onArchiveCreated:e=>{e&&ou(pt(Sr.path)??Sr.path)},onClose:()=>Cr(null),onCompressTo:(e,t)=>Tr({paths:e,name:t}),onCopy:(e,t)=>void Em(e,t),onDelete:e=>void lh(e,!1).then(()=>ou(pt(Sr.path)??Sr.path)),onOpen:(e,t)=>t?au(e):void ml(K.id,e),onOpenFile:e=>void fd(e),onPaste:e=>void ch(e).then(t=>{t.ok&&ou(e)}),onRefresh:()=>ou(Sr.path),platform:fe?.platform,shortcuts:V,target:{path:Sr.path,isDirectory:!0}}),wr&&Q.jsx(hv,{initialDirectory:pt(Sr?.path??oo)??oo,initialName:wr.name,onCancel:()=>Tr(null),onCompress:async e=>{let t=await og(wr.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&$(t.error),t.ok)}}),yr&&Q.jsx(f0,{items:[{label:c1(yr.tab.history[yr.tab.index]??``),icon:Q.jsx(gO,{location:yr.tab.history[yr.tab.index]??``}),tooltip:yr.tab.history[yr.tab.index]??``,disabled:!0,onSelect:()=>void 0},...yr.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>yr.direction===`back`?e<yr.tab.index:e>yr.tab.index).sort((e,t)=>yr.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:c1(e),icon:Q.jsx(gO,{location:e}),tooltip:e,onSelect:()=>{let n=yr.tab;br(null),iu(n.id,e,t)}}))],onClose:()=>br(null),x:yr.x,y:yr.y}),v&&`tab`in v&&Q.jsx(f0,{items:gd(v.tab),onClose:()=>y(null),x:v.x,y:v.y}),v&&`group`in v&&Q.jsx(f0,{items:vd(v.group),onClose:()=>y(null),x:v.x,y:v.y}),b&&Q.jsx(iy,{colors:b.kind===`new-group`?bY.map((t,n)=>({value:t,label:e(xY[n])})):void 0,confirmLabel:e(`ok`),initial:b.kind===`rename-group`?b.value:e(`group`),initialColor:b.kind===`new-group`?bY[m.length%bY.length]:void 0,onCancel:()=>S(null),onConfirm:hd,title:b.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),Q.jsx(sY,{}),pr&&Q.jsx(f0,{items:[{label:e(`extract_here`),onSelect:()=>void n1({base:`here`})},...b_?[{label:e(`extract_here_and_free_the_archive_s_space`),onSelect:()=>void n1({base:`here`,deleteAfter:!0,inPlace:!0})}]:[],{label:e(`extract_here_and_unpack_the_inner_archives`),onSelect:()=>void n1({base:`here`,nested:!0})},...b_?[{label:e(`extract_here_free_the_space_and_unpack_the_inner_archives`),onSelect:()=>void n1({base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})}]:[],{label:e(`extract_to_a_folder_named_after_the_archive`),separatorBefore:!0,onSelect:()=>void n1({base:`named`})},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void n1({base:`auto`})},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void n1({base:`here`,deleteAfter:!0})},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void n1({base:`named`,deleteAfter:!0})},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void n1({base:`auto`,deleteAfter:!0})},{label:e(`extract_to`),separatorBefore:!0,onSelect:()=>void n1({base:`choose`})}],onClose:()=>mr(null),x:pr.x,y:pr.y}),gr&&Q.jsx(nk,{count:gr.count,destination:gr.destination,extractable:gr.extractable,inPlace:gr.inPlace||gr.deleteAfter,inPlaceAvailable:gr.supportsInPlace,nested:gr.nested,onCancel:()=>_r(null),onExtract:e=>{let t=gr.paths;_r(null),w_(t.map(t=>({archive:ga(t),target:e.destination})),{deleteAfter:e.deleteAfter,inPlace:e.inPlace,nested:e.nested})}}),Ea&&Q.jsx(gk,{action:Ea.prompt.action,delaySeconds:Ea.prompt.delaySeconds,hits:Ea.prompt.hits,onCancel:()=>{Ea.resolve(!1),eo(null)},onConfirm:()=>{Ea.resolve(!0),eo(null)},permanent:Ea.prompt.permanent},Ea.id),Q.jsx(rA,{}),Q.jsx(cP,{}),Q.jsx(iF,{}),Q.jsx(sP,{}),xe&&Q.jsx(uA,{request:xe}),Ce&&Q.jsx(iN,{conflicts:Ce.conflicts,move:Ce.move,defaultAction:B?.conflictDefaultAction??du().conflictDefaultAction,remember:B?.conflictRememberChoice??du().conflictRememberChoice,onResolve:e=>{Ce.resolve(e),we(null)}}),C&&Q.jsx(dJ,{code:C.code,deviceName:C.deviceName,onAccept:()=>{p7(C.requestId,!0),T(null)},onReject:()=>{p7(C.requestId,!1),T(null)}}),Q.jsx(gq,{}),Q.jsx(xr,{})]})})}var hX=H.div`
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    background: var(--bg-primary);

    html.has-wallpaper & {
        background: transparent;
    }

    /* An undecorated window gets no frame from the compositor, so the corners are drawn here. */
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,gX=H.div`
    position: relative;
    z-index: 1;
    display: flex;
    flex: 1;
    min-height: 0;
    background: radial-gradient(1200px 650px at 12% -10%, rgba(var(--accent-secondary-rgb), 0.12), transparent 60%),
    radial-gradient(900px 520px at 110% 18%, rgba(var(--accent-rgb), 0.09), transparent 55%),
    linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-media) 100%);

    html.has-wallpaper & {
        background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.12), rgba(var(--bg-rgb), 0.3));

        /* The light artwork needs no veil: its own colours are pale enough for dark text. */
        html[data-theme="light"] & {
            background: transparent;
        }
    }
`,_X=H.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,vX=H.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,yX=H.main`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* The floating rail sits 8px from the edge and is 52px wide; leave the same gap on its right. */
    margin-left: 68px;

    /* Dragging the preview strip's divider moves its top on every frame, and the strip's own open
       and close already moves its top smoothly; the status card has to stay glued to it instead
       of easing behind it. Only moves with no strip motion of their own (the details pane opening
       or closing, the window resizing) use the ease. */
    &:has([data-preview-strip][data-strip-dragging]),
    &:has([data-preview-strip][data-strip-motion]) {
        --status-dock-transition: 0ms;
    }
`,bX=H.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${St}
`,xX=H.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${vt}
`,SX=H.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,CX=cY,wX=H.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,TX=H.span`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    border: 1px solid rgba(251, 191, 36, 0.45);
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.12);
    color: #fbbf24;
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.03em;
    white-space: nowrap;
`,EX=H.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${vt}
    transition: background 140ms ease;

    /* The two panes used to be tinted the other way round: the pane being operated on was the light
       one. The colours themselves were right, so they are only swapped now - the idle pane carries
       the soft accent tint and the pane that owns the keyboard keeps the surface's own, solid
       colour. Nothing new enters the palette. */
    ${({$active:e})=>!e&&a`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,eZ=H.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,tZ=H.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    /* The halves grow into the stored ratio instead of snapping, and the right pane comes with
       them. A divider drag writes that ratio on every pointermove, so its easing is off then: an
       eased width cannot follow the pointer. */
    ${({$eased:e})=>e&&Ce}
    ${({$folded:e})=>e&&ai}
`,nZ=H.div`
    position: relative;
    width: 7px;
    flex-shrink: 0;
    cursor: col-resize;
    background: transparent;
    touch-action: none;

    &::before {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        left: 3px;
        width: 1px;
        background: var(--border-color);
        transform-origin: center;
        transition: background 120ms ease, box-shadow 120ms ease;
        /* Closing folds the line away with the pane, so the divider never outlives its panes. */
        ${({$closing:e})=>e?ti:c}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,rZ=H.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,iZ=H.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,aZ=H.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,oZ=H.div`
    position: absolute;
    right: 12px;
    bottom: 10px;
    left: 12px;
    z-index: 7;
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    gap: 12px;
    pointer-events: none;
    transition: bottom var(--status-dock-transition, 180ms) cubic-bezier(0.22, 1, 0.36, 1);
`,sZ=H.div`
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    max-width: min(52%, 520px);
    padding: 6px 12px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), 0.74);
    backdrop-filter: blur(14px) saturate(115%);
    -webkit-backdrop-filter: blur(14px) saturate(115%);
    box-shadow: var(--shadow-float);
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
    pointer-events: auto;
    transition: background 140ms ease, border-color 140ms ease;

    html.has-wallpaper & {
        background: rgba(var(--bg-rgb), 0.56);
    }

    ${({$right:e})=>e&&a`
        flex-shrink: 0;
        max-width: 100%;
        margin-left: auto;
    `}
`,cZ=H.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lZ=H.button`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 2px 9px;
    border: 1px solid rgba(var(--accent-rgb), 0.55);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
    font: inherit;
    font-size: 10px;
    font-weight: 600;
    cursor: pointer;
    /* The pill keeps drawing attention with its pulse, but the pointer's own reply is a state
       change rather than a flash, so it eases in like every other button in the bar. */
    transition: border-color 130ms ease, background 130ms ease;
    animation: updatePulse 2.4s ease-in-out infinite;

    &:hover {
        border-color: var(--accent-primary);
        background: rgba(var(--accent-rgb), 0.32);
    }

    &:focus-visible {
        outline: 1px solid var(--border-color-focus);
        outline-offset: 2px;
    }

    @keyframes updatePulse {
        0%, 100% {
            box-shadow: 0 0 0 0 rgba(var(--accent-rgb), 0);
        }
        50% {
            box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.16);
        }
    }
`,uZ=H.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,dZ=H.span`
    padding: 1px 6px;
    border: 1px solid rgba(251, 191, 36, 0.5);
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.14);
    color: #fbbf24;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,fZ=null,pZ=null,mZ=void 0;function hZ(e,t){e&&typeof e.locale==`string`&&e.strings&&(fZ=e,Array.isArray(e.available)&&(pZ=e.available),mZ=t===void 0?void 0:t||null,typeof document<`u`&&(document.documentElement.lang=e.locale))}function gZ(){return pZ}function _Z(e){return typeof e==`string`&&e.length>0?e:null}function vZ({children:e}){let[t,n]=J.useState(()=>eo(fZ?.strings??{})),[r,i]=J.useState(()=>fZ?.locale??`en`);return J.useEffect(()=>{let e=!1,t=0,r=e=>{e&&typeof e.locale==`string`&&e.strings&&(fZ=e,Array.isArray(e.available)&&(pZ=e.available),i(e.locale),n(()=>eo(e.strings)))},a=async()=>{let n=++t;try{let i=await Tn();if(e||n!==t)return;if(r(i),mZ===void 0){let e=au();e&&(mZ=_Z(e.language))}}catch{}};if(mZ===void 0){let e=au();e&&(mZ=_Z(e.language))}fZ||a();let o=e=>{mZ===void 0?mZ=e:e!==mZ&&(mZ=e,a())},s=ou(()=>{o(_Z(au()?.language))}),c=R.available?R.on(e=>{if(e.type!==`settings.changed`)return;let t=e.data;typeof t==`object`&&t&&o(_Z(t.language))}):()=>void 0;return()=>{e=!0,t++,s(),c()}},[]),J.useEffect(()=>{document.documentElement.lang=r},[r]),Q.jsx(ma.Provider,{value:t,children:Q.jsx(_n.Provider,{value:r,children:e})})}document.documentElement.dataset.theme=sa()?`dark`:`light`;var yZ=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,yZ),oa(),rr(),pa(),window.addEventListener(`pagehide`,u1),function(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&i1.set(e,t)}catch{}}();var bZ=document.getElementById(`root`),xZ=new URLSearchParams(window.location.search),SZ=xZ.get(`picker`),CZ=xZ.get(`tray`)===`1`,wZ=CZ&&xZ.get(`trayBlur`)===`1`;CZ&&(document.documentElement.classList.add(`tray-window`),wZ&&document.documentElement.classList.add(`tray-blur`));var TZ=SZ===`folder`||SZ===`file`||SZ===`save`?J.lazy(()=>b3(()=>import(`./PickerWindow-BxA5dMR6.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([24,17,18,21,16,19]))):null,EZ=CZ?J.lazy(()=>b3(()=>import(`./TrayWindow-D3y6VyeH.js`).then(e=>({default:e.TrayWindow})),__vite__mapDeps([25,17,18]))):null,eQ=TZ===null?Promise.resolve(null):async function(){return R.available?await R.request(`picker.request`,void 0,5e3):null}().catch(()=>null),tQ=300,nQ=Symbol(`bootstrap-timeout`);function rQ(e){if(!e)return null;try{return e.info&&e.info.perf===!0&&Tc(),e.defaults&&cu(e.defaults),e.settings&&e.defaults&&lu(e.settings,e.defaults),e.info&&xp(e.info),e.i18n&&hZ(e.i18n,e.settings?e.settings.language:void 0),e.tray&&lm(e.tray),e.startup&&cm(e.startup),e}catch{return null}}if(bZ){let e=e=>{oo.createRoot(bZ).render(Q.jsx(J.StrictMode,{children:Q.jsx(vZ,{children:EZ===null?TZ===null?Q.jsx(mX,{}):Q.jsx(J.Suspense,{fallback:null,children:Q.jsx(TZ,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:SZ===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:SZ===`save`})}):Q.jsx(J.Suspense,{fallback:null,children:Q.jsx(EZ,{})})})}))},t=new Promise(e=>{let t=!1,n=n=>{t||(t=!0,window.clearTimeout(r),e(n))},r=window.setTimeout(()=>n(nQ),tQ);TZ===null?op().then(e=>n(e),()=>n(null)):n(null)}).then(e=>e===nQ?uu().catch(()=>null):rQ(e)?.defaults??uu().catch(()=>null));Promise.all([t,eQ]).then(([t,n])=>{t!==null&&(gg(t.shortcuts),yn(t.timeFormat,t.timeFormatPattern)),e(n)})}export{_9 as $,Y as $n,dh as $t,eL as A,mf as An,E0 as At,oA as B,Su as Bn,a_ as Bt,pL as C,yf as Cn,ty as Ct,yL as D,vf as Dn,tv as Dt,vL as E,fd as En,ov as Et,CF as F,_u as Fn,g1 as Ft,tk as G,fc as Gn,e_ as Gt,gk as H,xu as Hn,o_ as Ht,SF as I,mu as In,p1 as It,gO as J,vs as Jn,yg as Jt,ek as K,ds as Kn,xg as Kt,mF as L,uu as Ln,m1 as Lt,SI as M,gf as Mn,i0 as Mt,xI as N,du as Nn,$ as Nt,oL as O,df as On,w0 as Ot,bI as P,yu as Pn,_1 as Pt,v9 as Q,To as Qn,hh as Qt,sP as R,fu as Rn,x_ as Rt,fL as S,sf as Sn,b3 as St,mL as T,_f as Tn,iv as Tt,hk as U,Tl as Un,Eg as Ut,rA as V,vu as Vn,f_ as Vt,EO as W,El as Wn,_g as Wt,mO as X,lc as Xn,Em as Xt,vO as Y,bs as Yn,bg as Yt,tC as Z,cc as Zn,sh as Zt,gL as _,hf as _n,m8 as _t,lJ as a,um as an,v7 as at,lR as b,Sd as bn,e8 as bt,wq as c,em as cn,S7 as ct,bV as d,fm as dn,C7 as dt,_h as en,Eo as er,y9 as et,yV as f,Tp as fn,E7 as ft,_L as g,ad as gn,S8 as gt,hL as h,od as hn,hx as ht,uJ as i,rm as in,x7 as it,TI as j,Ef as jn,f0 as jt,sL as k,dd as kn,T0 as kt,CV as l,Ep as ln,w7 as lt,lL as m,hp as mn,m5 as mt,cY as n,Sp as nn,co as nr,m9 as nt,xq as o,dm as on,T7 as ot,uL as p,_p as pn,m7 as pt,TO as q,Cs as qn,vg as qt,lY as r,wp as rn,g9 as rt,Cq as s,pm as sn,y7 as st,gZ as t,nm as tn,wo as tr,u9 as tt,xV as u,im as un,b7 as ut,cR as v,pf as vn,Tb as vt,sR as w,uf as wn,sv as wt,dL as x,cf as xn,mb as xt,cL as y,wf as yn,Eb as yt,iN as z,bu as zn,i_ as zt};