const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-BJSXENdk.js","assets/three.core-BzjGPUsE.js","assets/BufferGeometryUtils-drg4co32.js","assets/OBJLoader-CqbBIraH.js","assets/MTLLoader-Bmet7mEK.js","assets/STLLoader-ldIB5J5u.js","assets/PLYLoader-D25IDDxA.js","assets/FBXLoader-DUXpTw-S.js","assets/fflate.module-BmF1JoPm.js","assets/ColladaLoader-D4m_o5ib.js","assets/TDSLoader-mFT7UyjA.js","assets/3MFLoader-CE2Vjc3O.js","assets/AMFLoader-CfYyaB_6.js","assets/USDLoader-CUC1XwLN.js","assets/three.module-R68DIqgh.js","assets/OrbitControls-wkBax07l.js","assets/OverviewView-CO4thPDc.js","assets/scrollbars-B5KxxwHV.js","assets/scrollbars-CVtdg9be.css","assets/textSearch-B1hf0w0f.js","assets/SettingsView-dXtl653C.js","assets/GalleryView-CF2jC7Is.js","assets/RecycleView-BrVZpXsK.js","assets/HistoryView-CrRWxN8u.js","assets/PickerWindow-DVtrjXBq.js","assets/TrayWindow-BJIvyqMg.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,$r as n,$t as r,A as i,Ai as a,An as o,Ar as s,At as c,B as l,Bn as u,Br as d,Bt as f,C as p,Ci as m,Cn as h,Cr as g,Ct as _,D as v,Dn as y,Dr as b,Dt as x,E as S,Ei as C,En as w,Er as T,Et as E,F as D,Fi as O,Fn as k,Fr as A,Ft as ee,G as j,Gn as M,Gr as te,Gt as ne,H as re,Hn as ie,Hr as ae,Ht as oe,I as se,In as ce,Ir as N,It as le,Jn as ue,Jr as P,Jt as de,K as F,Kn as fe,Kr as I,Kt as pe,L as me,Ln as he,Lr as ge,Lt as _e,M as ve,Mi as ye,Mn as be,Mr as xe,Mt as Se,N as Ce,Ni as we,Nn as Te,Nr as Ee,Nt as et,O as tt,Oi as nt,On as rt,Ot as it,P as at,Pn as L,Pt as ot,Q as st,Qn as ct,Qr as lt,Qt as ut,R as dt,Rn as ft,Rr as pt,Rt as mt,S as ht,Si as gt,Sr as _t,St as vt,T as yt,Ti as R,Tn as bt,Tr as xt,Tt as St,U as Ct,Un as wt,Ur as Tt,Ut as Et,V as en,Vn as z,Vr as tn,Vt as nn,W as rn,Wn as an,Wr as on,Wt as sn,X as cn,Xr as ln,Xt as un,Y as dn,Yn as B,Yr as fn,Yt as pn,Z as mn,Zn as hn,Zr as gn,Zt as _n,_i as vn,_n as yn,_r as bn,_t as xn,ai as Sn,ar as Cn,at as wn,b as Tn,bi as En,br as er,bt as tr,c as nr,cn as rr,cr as ir,ct as ar,d as or,dn as sr,dr as cr,dt as lr,en as ur,et as dr,f as fr,fn as pr,ft as mr,g as hr,gr,h as _r,hi as vr,hn as yr,ht as br,i as xr,ii as Sr,in as Cr,it as wr,j as Tr,ji as Er,jn as ei,jr as ti,jt as ni,k as ri,ki as V,kn as ii,kr as ai,kt as oi,l as si,li as ci,ln as li,lr as ui,lt as di,m as fi,mn as pi,mr as H,mt as mi,n as hi,ni as gi,nn as _i,nr as vi,oi as yi,on as U,p as bi,pn as xi,pr as Si,pt as Ci,q as wi,qn as Ti,qr as Ei,qt as ea,ri as ta,rn as na,rt as ra,sn as ia,sr as aa,st as oa,t as sa,ti as ca,tn as la,tr as ua,tt as da,un as fa,ur as pa,v as ma,vi as ha,vn as ga,vr as _a,vt as va,w as ya,wi as ba,wr as xa,wt as Sa,x as Ca,xi as W,xn as wa,xr as Ta,xt as Ea,y as eo,yi as to,yn as no,yr as ro,yt as io,z as G,zn as ao,zr as K,zt as oo}from"./scrollbars-B5KxxwHV.js";var q=O(we(),1);we();var so=Er(),co=null;function lo(e){co=e}function uo(e){return co?co(e):Promise.resolve(!1)}var fo=class extends Error{status;constructor(e,t){super(e),this.status=t,this.name=`ArchiveFailure`}};function po(e){return e instanceof fo?e.status:null}function mo(e){return e===`PasswordRequired`||e===`WrongPassword`}function ho(e){return e===`WrongPassword`}var go={passwords:[],archives:[]},_o=new Map;function vo(e){return ge(s(e)?_a(e):e)}function yo(e){return s(e)?_a(e):e}function bo(e){return _o.get(vo(e))}function xo(e){_o.delete(vo(e))}function So(e){return e?.passwordVerified===!0}function Co(e,t){return e&&t>0}async function J(){return R.available?await R.request(`archive.password.state`):go}async function wo(e,t){let n=yo(e);return function(e,t){_o.set(vo(e),t)}(n,t),R.available?await R.request(`archive.password.remember`,{path:n,password:t}):go}async function To(e,t){let n=yo(e);return t||xo(n),R.available?await R.request(`archive.password.auto`,{path:n,autoDecrypt:t}):go}async function Eo(e){let t=yo(e);return xo(t),R.available?await R.request(`archive.password.forget`,{path:t}):go}async function es(e){for(let[t,n]of[..._o])n===e&&_o.delete(t);return R.available?await R.request(`archive.password.remove`,{password:e}):go}var ts=new Map,ns=new Map,rs=new Map,is=2e4,as=new Set,os=4096,ss=0;function cs(e,t,n){for(e.delete(t),e.set(t,n);e.size>os;){let t=e.keys().next().value;if(t===void 0)break;e.delete(t)}}function ls(e,t){let n=e.get(t);if(n!==void 0)return e.delete(t),e.set(t,n),n}function us(e){let t=rs.get(e)??0;return t>Date.now()?t:(rs.delete(e),0)}function ds(e,t=is){for(rs.set(e,Date.now()+t);rs.size>os;){let e=rs.keys().next().value;if(e===void 0)break;rs.delete(e)}}function fs(){ts.clear(),ns.clear(),rs.clear(),ss+=1,as.forEach(e=>e())}function ps(e,t){let n=e.toLowerCase(),r=t.toLowerCase().replace(/[\\/]+$/,``);return n.includes(`:${r}\\`)||n.includes(`:${r}/`)||n.endsWith(`:${r}`)}function ms(e){if(!e)return;let t=!1,n=[ts,rs];for(let r of n)for(let n of r.keys())ps(n,e)&&(r.delete(n),t=!0);t&&(ss+=1,as.forEach(e=>e()))}function hs(){let[e,t]=q.useState(ss);return q.useEffect(()=>{let e=()=>t(ss);return as.add(e),()=>{as.delete(e)}},[]),e}var gs=new Set(`.lnk,.url,.website,.pif,.scf,.application,.appref-ms,.exe,.com,.scr,.cpl,.msi,.msp,.mst,.ico,.appx,.appxbundle,.msix,.msixbundle,.appinstaller,.gadget,.settingcontent-ms,.library-ms,.searchconnector-ms,.wsc,.contact,.diagcpl,.diagpkg,.diagcab,.theme,.themepack`.split(`,`));function _s(e){return gs.has(g(e))}var vs=new Map;function ys(e,t,n=!1){let r=hs(),i=e===null?``:function(e,t,n){let r=n?`1`:`0`;return t?`d:${r}:${e}`:_s(e)?`f:${r}:${e}`:`f:${r}:${g(e)}`}(e,t,n),[a,o]=q.useState(()=>ts.get(i)??null);return q.useEffect(()=>{if(e===null||I(e)){o(null);return}if(!R.available)return;let r=ls(ts,i);if(r!==void 0){o(r);return}if(us(i)>0){o(null);return}let a=!0,s=vs.get(i);return s||(s=(async()=>{let r=()=>R.request(`fs.icon`,{path:e,directory:t,large:n}).then(e=>e.dataUrl??null),a=null,o=!1;try{a=await r()}catch{o=!0}return!o&&a===null&&(await new Promise(e=>window.setTimeout(e,600)),a=await r().catch(()=>null)),a?(cs(ts,i,a),rs.delete(i),a):(ds(i),null)})().finally(()=>vs.delete(i)),vs.set(i,s)),s.then(e=>{a&&o(e)}),()=>{a=!1}},[i,e,t,n,r]),e!==null&&I(e)?null:a}function bs(e){let[t,n]=q.useState(e);return q.useEffect(()=>{if(!e||I(e)){n(null);return}if(!s(e)){n(e);return}let t=!0;return tf(e,0,bo(e)).then(e=>{t&&n(e.path??null)},()=>{t&&n(null)}),()=>{t=!1}},[e]),e!==null&&I(e)?null:t}function xs(e){let t=hs(),[n,r]=q.useState(()=>e?ns.get(e)??null:null);return q.useEffect(()=>{if(!e||!R.available){r(null);return}let t=ls(ns,e);if(t!==void 0){r(t);return}if(us(`file:${e}`)>0){r(null);return}let n=!0;return R.request(`fs.iconFile`,{path:e}).then(t=>{t.dataUrl?cs(ns,e,t.dataUrl):ds(`file:${e}`),n&&r(t.dataUrl??null)},()=>{ds(`file:${e}`,5e3),n&&r(null)}),()=>{n=!1}},[e,t]),n}var Ss=null,Cs=null;function ws(){return typeof location<`u`&&location.protocol===`yafm:`?Promise.resolve(`${location.origin}/data`):Ss===null?R.available?Cs??=R.request(`app.thumbnails`).then(e=>Ss=e.base??``,()=>(Ss=``,``)):Promise.resolve(``):Promise.resolve(Ss)}var Ts=3,Es=6,ec=2048,tc=new Map,nc=new Map,Y=[],rc=0;cr(()=>{ui()&&ac()});function ic(e){for(tc.delete(e),tc.set(e,!0);tc.size>ec;){let e=tc.keys().next().value;if(e===void 0)break;tc.delete(e)}}function ac(){if(ui())for(;rc<Es&&Y.length>0;){let e=0;for(let t=1;t<Y.length;t++)Y[t].priority<Y[e].priority&&(e=t);oc(Y.splice(e,1)[0])}}function oc(e){let t=new Image;e.image=t,e.started=!0,rc+=1;let n=t=>{if(!e.settled&&(e.settled=!0,e.image=null,nc.delete(e.url),--rc,ac(),t)){ic(e.url);for(let t of e.waiters)t()}};t.decoding=`async`,t.onload=()=>{typeof t.decode==`function`?t.decode().then(()=>n(!0),()=>n(t.naturalWidth>0)):n(!0)},t.onerror=()=>n(!1),t.src=e.url}function sc(e){if(e.settled)return;if(e.settled=!0,nc.delete(e.url),!e.started){let t=Y.indexOf(e);t>=0&&Y.splice(t,1);return}let t=e.image;e.image=null,t&&(t.onload=null,t.onerror=null,t.src=``),--rc,ac()}function cc(e,t,n){if(tc.has(e))return ic(e),()=>{};let r=nc.get(e);return r?t<r.priority&&(r.priority=t):(r={url:e,priority:t,image:null,waiters:new Set,started:!1,settled:!1,cancel:0},nc.set(e,r),Y.push(r)),r.cancel!==0&&(window.clearTimeout(r.cancel),r.cancel=0),r.waiters.add(n),ac(),()=>{!r.waiters.delete(n)||r.waiters.size>0||r.settled||(r.cancel=window.setTimeout(()=>{r.cancel=0,r.waiters.size===0&&sc(r)},0))}}function lc(e,t=128,n=0,r=0){let[i,a]=q.useState(Ss);q.useEffect(()=>{if(!e||I(e)||i!==null)return;let t=!0;return ws().then(e=>{t&&a(e)}),()=>{t=!1}},[e,i]);let o=!e||I(e)||!i?null:function(e,t,n,r){return`${e}/thumb?path=${encodeURIComponent(t)}&size=${n}&v=${r}-${Ts}`}(i,e,t,n),[s,c]=q.useState(null);return q.useEffect(()=>{if(!o)c(null);else return cc(o,r,()=>c(o))},[o,r]),o&&(tc.has(o)||s===o)?o:null}function uc(e,t=0,n=``){let[r,i]=q.useState(Ss);if(q.useEffect(()=>{if(!e||I(e)||r!==null)return;let t=!0;return ws().then(e=>{t&&i(e)}),()=>{t=!1}},[e,r]),!e||I(e)||!r)return null;let a=n?`&ext=${encodeURIComponent(n)}`:``;return`${r}/media?path=${encodeURIComponent(e)}&v=${t}${a}`}function dc(e,t=0){let[n,r]=q.useState(Ss);return q.useEffect(()=>{if(!e||I(e)||n!==null)return;let t=!0;return ws().then(e=>{t&&r(e)}),()=>{t=!1}},[e,n]),!e||I(e)||!n?null:`${n}/pdf?path=${encodeURIComponent(e)}&v=${t}`}function fc(e){let t=new DataView(e),n=new TextDecoder,r=0,i=e=>{if(e<24)return e;switch(e){case 24:return t.getUint8(r++);case 25:{let e=t.getUint16(r);return r+=2,e}case 26:{let e=t.getUint32(r);return r+=4,e}case 27:{let e=t.getUint32(r),n=t.getUint32(r+4);return r+=8,e*4294967296+n}default:throw Error(`Unsupported CBOR length (${e}).`)}},a=e=>{let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*2**-14*(r/1024):n===31?r===0?t*(1/0):NaN:t*2**(n-15)*(1+r/1024)},o=()=>{if(r>=t.byteLength)throw Error(`Truncated CBOR body.`);let s=t.getUint8(r++),c=s>>5,l=s&31;switch(c){case 0:return i(l);case 1:return-1-i(l);case 2:{let t=i(l),n=new Uint8Array(e,r,t);return r+=t,n}case 3:{let t=i(l),a=n.decode(new Uint8Array(e,r,t));return r+=t,a}case 4:{let e=i(l),t=Array(e);for(let n=0;n<e;n++)t[n]=o();return t}case 5:{let e=i(l),t={};for(let n=0;n<e;n++){let e=o();t[String(e)]=o()}return t}case 6:return i(l),o();case 7:switch(l){case 20:return!1;case 21:return!0;case 22:return null;case 23:return;case 25:{let e=t.getUint16(r);return r+=2,a(e)}case 26:{let e=t.getFloat32(r);return r+=4,e}case 27:{let e=t.getFloat64(r);return r+=8,e}}}throw Error(`Unsupported CBOR value (${c}/${l}).`)};return o()}async function pc(e){return(e.headers.get(`content-type`)??``).includes(`cbor`)?fc(await e.arrayBuffer()):await e.json()}var mc=()=>typeof performance<`u`?performance.now():Date.now(),hc=function(){if(typeof window>`u`)return!1;try{let e=new URLSearchParams(window.location?.search??``).get(`yafmPerf`);if(e===`1`||e===`true`)return!0}catch{}try{if(typeof localStorage<`u`&&localStorage.getItem(`yafmPerf`)===`1`)return!0}catch{}return window.__yafmPerfEnabled===!0}(),gc=new Map,_c=[],vc={origin:mc(),bootstrapStartedAt:0,firstMetaLogged:!1,firstPageLogged:!1,firstPaintLogged:!1},yc=new Map,bc=16,X=64;function xc(e){return Math.round(e*10)/10}function Sc(e){return e.replace(/\//g,`\\`).toLowerCase()}function Cc(e){let t=mc();return gc.set(e,t),typeof performance<`u`&&typeof performance.mark==`function`&&performance.mark(`yafm.${e}`),t}function wc(e,t){for(_c.push({kind:e,at:xc(mc()-vc.origin),...t});_c.length>X;)_c.shift();C.info(`perf.${e}`,t)}function Tc(e){for(e.path&&yc.set(Sc(e.path),e);yc.size>bc;){let e=yc.keys().next().value;if(e===void 0)break;yc.delete(e)}}typeof window<`u`&&(window.__yafmPerf={get enabled(){return hc},get marks(){return gc},get records(){return _c},get folderTraces(){return yc},setEnabled(e){hc=e},mark(e){hc&&Cc(e)},measure(e,t,n){if(!hc)return 0;let r=gc.get(t),i=n?gc.get(n):mc();if(r===void 0||i===void 0)return 0;if(typeof performance<`u`&&typeof performance.measure==`function`)try{n&&gc.has(n)?performance.measure(`yafm.${e}`,`yafm.${t}`,`yafm.${n}`):performance.measure(`yafm.${e}`,`yafm.${t}`)}catch{}return xc(i-r)}});function Ec(){hc=!0}function el(e){hc&&wc(`startup.bootstrap`,{ms:xc(Cc(`startup.bootstrap.done`)-(vc.bootstrapStartedAt||vc.origin)),ok:e})}function tl(e){if(!hc)return;let t=mc(),n={path:e,startedAt:t,metaAt:0,pageAt:0,paintedAt:0,total:0,rows:0,startup:t-vc.origin<1e4,logged:!1};return Tc(n),n}function nl(e,t,n){hc&&e&&(t&&e.path!==t?(e.path=t,Tc(e)):t&&Tc(e),(n>0||e.total===0)&&(e.total=n),e.metaAt||(e.metaAt=mc(),Cc(`folder.meta`),e.startup&&!vc.firstMetaLogged&&(vc.firstMetaLogged=!0,wc(`startup.listing.meta`,{path:e.path||t,total:e.total,sinceStartMs:xc(e.metaAt-vc.origin),fromOpenMs:xc(e.metaAt-e.startedAt)}))))}function rl(e,t,n,r){hc&&e&&(t&&e.path!==t?(e.path=t,Tc(e)):t&&Tc(e),e.pageAt?e.total=r:(e.pageAt=mc(),e.rows=n,e.total=r,Cc(`folder.page`),e.startup&&!vc.firstPageLogged&&(vc.firstPageLogged=!0,wc(`startup.listing.page`,{path:e.path||t,rows:n,total:r,sinceStartMs:xc(e.pageAt-vc.origin),metaToPageMs:xc(e.pageAt-(e.metaAt||e.startedAt))}))))}function il(e,t,n){if(!hc)return;let r=Sc(e),i=yc.get(r);if(!i||i.logged||!i.metaAt||!i.pageAt)return;let a=Cc(`folder.paint`);i.paintedAt=a,i.rows=t,n!==void 0&&(i.total=n),i.logged=!0,wc(`folder.open`,{path:i.path||e,rows:i.rows,total:i.total,navToMetaMs:xc(i.metaAt-i.startedAt),metaToPageMs:xc(i.pageAt-i.metaAt),pageToPaintMs:xc(a-i.pageAt),totalMs:xc(a-i.startedAt)}),i.startup&&!vc.firstPaintLogged&&(vc.firstPaintLogged=!0,wc(`startup.firstPaint`,{path:i.path||e,rows:i.rows,total:i.total,sinceStartMs:xc(a-vc.origin),pageToPaintMs:xc(a-i.pageAt)})),yc.delete(r)}var al=0x54534c50,ol=1,sl=32,cl=65535,ll=1,ul=2,dl=4,fl=8,pl=16,ml=new Map,Z=64;function hl(e){return ge(e)}function gl(e,t,n){for(ml.delete(e),ml.set(e,{etag:t,page:n,pathKey:hl(n.path)});ml.size>Z;){let e=ml.keys().next().value;if(e===void 0)break;ml.delete(e)}}function _l(e){let t=hl(e);if(!t){ml.clear();return}let n=t.startsWith(`/`)?`/`:`\\`,r=t.endsWith(n)?t:`${t}${n}`;for(let[e,n]of ml)(n.pathKey===t||n.pathKey.startsWith(r))&&ml.delete(e)}function vl(e){if(!e)return null;let t=Number.parseInt(e.replaceAll(`"`,``),16);return Number.isFinite(t)?t:null}async function yl(e,t={}){let n=await ws();if(!n)throw Error(`The data server is not running.`);let r=new URLSearchParams({path:e,from:String(t.from??0),count:String(t.count??400)});t.sort&&r.set(`sort`,t.sort),t.descending&&r.set(`dir`,`desc`);let i=`${e} ${t.sort??`name`} ${+!!t.descending} ${t.from??0} ${t.count??400}`,a=ml.get(i),o=await fetch(`${n}/list?${r}`,{cache:`no-cache`,signal:t.signal,headers:a?.etag?{"If-None-Match":a.etag}:void 0});if(o.status===304&&a)return Sl(t.signal),rl(t.trace,a.page.path,a.page.entries.length,a.page.total),a.page;if(!o.ok)throw Error(`The listing failed (${o.status}).`);let s=Number(o.headers.get(`x-listing-total`)??0),c=vl(o.headers.get(`x-listing-signature`))??vl(o.headers.get(`etag`))??0,l=await wl(await o.arrayBuffer(),s,c,t.signal);if(l.path&&function(e){return/^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(e)}(e)&&!e.split(/[\\/]/).includes(`..`)&&!Tt(l.path,e))throw Error(`The listing answered for another folder.`);let u=o.headers.get(`etag`)??``;return u&&gl(i,u,l),rl(t.trace,l.path,l.entries.length,l.total),l}function bl(e){let t=new DataView(e);if(e.byteLength<sl||t.getUint32(0,!0)!==al)throw Error(`Not a listing block.`);if(t.getUint16(4,!0)!==ol)throw Error(`This build cannot read that listing version.`);let n=t.getUint32(8,!0),r=t.getUint32(12,!0),i=t.getUint32(16,!0),a=t.getUint32(20,!0),o=t.getUint32(24,!0),s=!!(t.getUint16(6,!0)&1),c=sl,l=(t,r)=>{let i=new t(e,c,n);return c+=r*n,i},u=l(Float64Array,8),f=l(Float64Array,8),p=l(Float64Array,8),m=l(Uint32Array,4),h=l(Uint16Array,2),g=l(Uint16Array,2),_=l(Uint16Array,2),v=l(Uint8Array,1),y=l(Uint8Array,1),b=[];for(let e=0;e<a;e++)b.push({offset:t.getUint32(c,!0),length:t.getUint16(c+4,!0)}),c+=6;let x=new Map;for(let e=0;e<o;e++)x.set(t.getUint32(c,!0),{offset:t.getUint32(c+4,!0),length:t.getUint16(c+8,!0)}),c+=10;let S=new Uint8Array(e,c,r),C=new TextDecoder,w=(e,t)=>C.decode(S.subarray(e,e+t)),T=w(0,i);return{count:n,absolute:s,size:u,modified:f,created:p,nameOffset:m,nameLength:h,iconIndex:g,linkIndex:_,flags:v,linkCount:y,links:x,pool:S,decoder:C,path:T,separator:d(T),iconValues:b.map(e=>w(e.offset,e.length))}}function xl(e,t,n,r){let{absolute:i,size:a,modified:o,created:s,nameOffset:c,nameLength:l,iconIndex:u,linkIndex:d,flags:f,linkCount:p,links:m,decoder:h,pool:g,path:_,separator:v,iconValues:y}=e;for(let e=n;e<r;e++){let n=f[e],r=h.decode(g.subarray(c[e],c[e]+l[e])),b=d[e]===cl?void 0:m.get(e),x=i?r:_.endsWith(v)?_+r:_+v+r,S=i?ro(r):r;t[e]={name:S,fullPath:x,isDirectory:(n&ll)!==0,size:a[e],modified:o[e],isHidden:(n&ul)!==0,isSystem:(n&dl)!==0,iconSource:u[e]===cl?null:y[u[e]]??null,created:s[e],linkTarget:b?h.decode(g.subarray(b.offset,b.offset+b.length)):null,linkValid:d[e]===cl?null:(n&pl)!==0,linkCount:p[e],isEncrypted:(n&fl)!==0||null}}}function Sl(e){if(e?.aborted)throw new DOMException(`The request was superseded.`,`AbortError`)}async function Cl(){let e=globalThis.scheduler;e?.yield?await e.yield():await new Promise(e=>setTimeout(e,0))}async function wl(e,t,n,r){Sl(r);let i=bl(e),a=Array(i.count);if(i.count<=512)return xl(i,a,0,i.count),Sl(r),{path:i.path,signature:n,total:t,entries:a};for(let e=0;e<i.count;e+=512){Sl(r);let t=Math.min(e+512,i.count);xl(i,a,e,t),t<i.count&&await Cl()}return Sl(r),{path:i.path,signature:n,total:t,entries:a}}async function Tl(e,t,n=!1,r){let i=await ws();if(!i)throw Error(`The data server is not running.`);let a=new URLSearchParams({offset:String(e),count:String(t)});n&&a.set(`refresh`,`1`);let o=await fetch(`${i}/gallery?${a}`,{cache:`no-cache`,signal:r});if(!o.ok)throw Error(`The gallery failed (${o.status}).`);let s=Number(o.headers.get(`x-listing-total`)??0);return{entries:(await wl(await o.arrayBuffer(),s,0,r)).entries.map(e=>({path:e.fullPath,name:e.name,modified:e.modified,size:e.size})),total:s}}async function El(e){let t=await ws();if(!t)return{sizes:{},counts:{}};let n=await fetch(`${t}/measure?path=${encodeURIComponent(e)}`,{cache:`no-cache`});if(!n.ok)throw Error(`The measurement failed (${n.status}).`);let r=await pc(n);return{sizes:r.sizes??{},counts:r.counts??{}}}async function eu(e){let t=await ws();if(!t)return{};let n=await fetch(`${t}/encrypted?path=${encodeURIComponent(e)}`,{cache:`no-cache`});if(!n.ok)throw Error(`The encryption check failed (${n.status}).`);return(await pc(n)).encrypted??{}}var tu=null,nu=null,ru=null,iu=new Set;function au(){return ru}function ou(e){return iu.add(e),()=>{iu.delete(e)}}function su(e){ru=e;for(let e of iu)e();return e}function cu(e){tu=e}function lu(e,t){if(!e)return null;tu=t;let n=pu(e,t);return su(n),nu=n,n}async function uu(){if(!R.available)throw Error(`Settings need the host.`);return tu??=await ta()}function du(){if(!tu)throw Error(`The settings defaults have not been loaded yet.`);return tu}async function fu(){if(nu){let e=nu;return nu=null,e}let e=await uu();return su(pu(await R.request(`settings.get`),e))}function pu(e,t){let n=Object.fromEntries(Object.entries(e??{}).filter(([,e])=>e!=null)),r={...t,...n};return r.defaultView=e?.defaultView?{...t.defaultView??{},...e.defaultView}:t.defaultView,r.themeMode=aa(r.themeMode),r}async function mu(){return R.available?(await uu()).protectedPaths:[]}var hu={registered:!1,pathMatches:!1,registeredPath:null},gu={registered:!1,pathMatches:!1,registeredPath:null};async function _u(){return R.available?await R.request(`app.defaultManager.status`):gu}async function vu(e){return R.available?await R.request(`app.defaultManager.set`,{enabled:e}):gu}async function yu(){return R.available?await R.request(`app.archive.status`):hu}async function bu(){return R.available?await R.request(`app.archive.register`):hu}async function xu(){return R.available?await R.request(`app.archive.unregister`):hu}async function Su(e){if(!R.available)return su(e);let t=await R.request(`settings.save`,e),n=Object.fromEntries(Object.entries(t??{}).filter(([,e])=>e!=null));return su({...e,...n})}async function Cu(e,t,n,r,i){R.available&&await R.request(`app.tabs.set`,{tabs:e,active:t,pinned:n,groups:r,savedGroups:i})}async function wu(e,t,n){return R.available?(await R.request(`fs.icon.set`,{directory:e,name:t,source:n})).ok:!1}var Tu=new m({baseMessage:`app.data`}),Eu={isArchive:!1,format:null,writable:!1,supportsEncoding:!1,supportsExtraction:!1,supportsInPlace:!1};function ed(e){return{isArchive:e?.isArchive===!0,format:typeof e?.format==`string`?e.format:null,writable:e?.writable===!0,supportsEncoding:e?.supportsEncoding===!0,supportsExtraction:e?.supportsExtraction===!0,supportsInPlace:e?.supportsInPlace===!0}}function td(e){let t=e?.archive,n=t?.isArchive===!0,r=n&&t?.supportsExtraction===!0,i=n&&t?.supportsEncoding===!0,a=n&&e?.archiveEncrypted===!0;return{archived:n,writable:n&&t?.writable===!0,encrypted:a,extractable:r,encodable:i,supportsInPlace:r&&t?.supportsInPlace===!0,actionsVisible:r}}async function nd(e){let t=[...new Set(e.filter(e=>e.length>0))],n=()=>Object.fromEntries(t.map(e=>[e,{...Eu}]));if(t.length===0)return{};if(!R.available)return n();let r=new Map(t.map(e=>[ge(e),e]));try{let e=await R.request(`fs.archive.capabilities`,{paths:t}),i=n();for(let t of e.entries??[]){if(typeof t?.path!=`string`||t.path.length===0)continue;let e=i[t.path]===void 0?r.get(ge(t.path))??t.path:t.path;i[e]=ed(t)}return i}catch{return n()}}function rd(e,t){if(!e)return;if(e[t])return e[t];let n=ge(t);for(let[t,r]of Object.entries(e))if(r&&ge(t)===n)return r}function id(e,t,n){let r=e?.isArchive===!0,i=r?[]:t.filter(e=>{if(e.isDirectory)return!1;let t=rd(n,e.path);return t?.isArchive===!0&&t.supportsExtraction===!0}).map(e=>e.path);return{archiveView:r,writable:!r||e?.writable===!0,extractPaths:i,supportsInPlace:i.length>0&&i.every(e=>rd(n,e)?.supportsInPlace===!0)}}function ad(){return du().defaultView}function od(){let e=ad();return{mode:e.mode,iconSize:e.iconSize,gridSize:e.gridSize,sort:e.sort,sortDescending:e.sortDescending}}async function sd(){try{let e=await ws();if(!e)return null;let t=await fetch(`${e}/live`,{cache:`no-store`});if(!t.ok)return null;let n=await t.json();return typeof n.url==`string`&&n.url.length>0?n.url:null}catch{return null}}function cd(e){return e.replace(/\/+$/,``)}async function ld(e,t){try{let n=await fetch(`${cd(e)}/info?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?await n.json():null}catch{return null}}function ud(e,t,n=0,r=960,i=540){let a=Number.isFinite(n)?Math.max(0,Math.round(n)):0,o=Number.isFinite(r)?Math.max(1,Math.round(r)):960,s=Number.isFinite(i)?Math.max(1,Math.round(i)):540;return`${cd(e)}/video?path=${encodeURIComponent(t)}&start=${a}&w=${o}&h=${s}`}async function dd(e,t){return R.available?await R.request(`fs.drive.rename`,{root:e,label:t}):{ok:!1,needsAdmin:!1,error:`Volume labels need the desktop app.`}}async function fd(e){return R.available?(await R.request(`fs.open`,{path:e})).ok:!1}async function pd(e){if(!R.available)return!1;try{return(await R.request(`fs.assoc.default`,{path:e}))?.ok===!0}catch{return!1}}async function md(e,t=!0,n=!1,r=0,i,a,o=!1){return await R.request(`fs.list.meta`,{path:e??null,sizes:t,includeLinks:n,codePage:r,password:i,id:a??null,refresh:o})}async function hd(e,t,n,r,i,a,o,c){if(e&&s(e)){let s=await R.request(`fs.list`,{path:e,sizes:t,includeLinks:n,codePage:r,password:i,id:a??null,refresh:o});if(s.errorStatus)throw new fo(s.error??``,s.errorStatus);return nl(c,s.path,s.total),rl(c,s.path,s.entries.length,s.total),s}let l=await md(e,t,n,r,i,a,o);nl(c,l.path,l.total);let u=await yl(l.path,{count:400,sort:l.view?.sort??`name`,descending:l.view?.sortDescending??!1,trace:c});return{...l,entries:u.entries,ordered:!0}}var gd=new Map,_d=500,vd=`\0sizes`;function yd(e){let t=ge(e),n=`${t} `,r=/^[a-z]:$/.test(t)||t.length===0||t===`/`?``:`${t}${t.startsWith(`/`)?`/`:`\\`}`;for(let e of gd.keys())(e.startsWith(n)||r.length>0&&e.startsWith(r))&&gd.delete(e);_l(e)}function bd(e,t){return!t||!/^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(t)||t.split(/[\\/]/).includes(`..`)?!0:ge(e)===ge(t)}function xd(e){for(let[t,n]of gd)!n.running&&e-n.at>_d&&gd.delete(t)}async function Sd(e,t=!0,n=!1,r=0,i,a,o=!1,s){let c=function(e,t,n,r){return`${ge(e??``)} ${+!!t} ${n} ${r??``}`}(e,n,r,i),l=c+vd,u=t?[l]:[l,c],d=t?l:c;for(let c=0;c<2;c++){xd(Date.now());let l=null;if(!o)for(let e of u){let t=gd.get(e);if(t){l=t;break}}if(l)try{let t=await l.promise;if(bd(t.path,e))return nl(s,t.path,t.total),rl(s,t.path,t.entries.length,t.total),t;for(let e of u)gd.get(e)===l&&gd.delete(e);if(c===0)continue;throw Error(`The listing answered for another folder.`)}catch(e){for(let e of u)gd.get(e)===l&&gd.delete(e);if(c===0)continue;throw e}let f={promise:hd(e,t,n,r,i,a,o,s),at:0,running:!0};gd.set(d,f);try{let t=await f.promise;if(!bd(t.path,e))throw gd.get(d)===f&&gd.delete(d),Error(`The listing answered for another folder.`);return f.running=!1,f.at=Date.now(),t}catch(e){throw gd.get(d)===f&&gd.delete(d),e}}throw Error(`The folder could not be read.`)}async function Cd(e,t){if(!R.available)return[];if(t?.aborted)throw new DOMException(`The request was superseded.`,`AbortError`);let n=await R.request(`fs.list.names`,{path:e});if(t?.aborted)throw new DOMException(`The request was superseded.`,`AbortError`);return n.names??[]}async function wd(e,t,n,r,i,a=400){let o=await yl(e,{from:t,count:a,sort:n,descending:r,signal:i});return{entries:o.entries,total:o.total}}async function Td(e){return R.available?(await R.request(`fs.archive.force`,{path:e})).ok:!1}async function Ed(e,t,n=0,r,i=!1,a){let o=await R.request(`fs.archive.extract`,{path:e,target:t,codePage:n,password:r,deleteAfter:i,...a});for(let s=0;s<2&&o.required&&o.token&&o.protected?.length;s++){if(!await uo({hits:o.protected,delaySeconds:o.delaySeconds??5,action:`write`}))return{ok:!1,error:null,cancelled:!0,written:0,errorStatus:null};o=await R.request(`fs.archive.extract`,{path:e,target:t,codePage:n,password:r,deleteAfter:i,...a,confirm:o.token})}return{ok:o.ok,error:o.error,cancelled:o.cancelled===!0,nestedSkipped:o.nestedSkipped??[],nestedExtracted:o.nestedExtracted??0,written:o.written??0,errorStatus:o.errorStatus??null}}async function ef(e,t,n=0,r){let i=await R.request(`fs.archive.extractEntries`,{paths:e,target:t,codePage:n,password:r});for(let a=0;a<2&&i.required&&i.token&&i.protected?.length;a++){if(!await uo({hits:i.protected,delaySeconds:i.delaySeconds??5,action:`write`}))return{ok:!1,error:null,cancelled:!0,written:0,errorStatus:null};i=await R.request(`fs.archive.extractEntries`,{paths:e,target:t,codePage:n,password:r,confirm:i.token})}return{ok:i.ok,error:i.error,cancelled:i.cancelled===!0,written:i.written??0,errorStatus:i.errorStatus??null}}async function tf(e,t=0,n){let r=await R.request(`fs.archive.extractEntry`,{path:e,codePage:t,password:n});return{path:r.path,error:r.error,errorStatus:r.errorStatus??null}}async function nf(e){R.available&&e.length!==0&&await R.request(`fs.archive.release`,{paths:e})}async function rf(e,t){return R.available?(await R.request(`fs.view.set`,{directory:e,view:t})).ok:!1}async function af(e,t,n,r){return R.available?(await R.request(`fs.tags.set`,{directory:e,name:t,tags:n,colors:r??null})).ok:!1}async function of(e,t=!1){return R.available?await R.request(`fs.list.cached`,{path:e??null,includeLinks:t}):{cached:!1,listing:null}}async function sf(){return(await R.request(`fs.places`)).places}async function cf(){return(await R.request(`fs.drives`)).drives}var lf=new Map;async function uf(e=`current`){let t=e,n=lf.get(t),r=await ws();if(r)try{let i=await fetch(`${r}/recycle?mode=${encodeURIComponent(e)}`,{cache:`no-cache`,headers:n?.etag?{"If-None-Match":n.etag}:void 0});if(i.status===304&&n)return n.entries;if(i.ok){let e=ba(await i.arrayBuffer()).rows.map(e=>({id:String(e.id),name:String(e.name),originalPath:String(e.originalPath),size:Number(e.size),deleted:Number(e.deleted),isDirectory:Number(e.isDirectory)!==0,isOrphan:Number(e.isOrphan)!==0,hasContent:Number(e.hasContent)!==0,owner:typeof e.owner==`string`&&e.owner.length>0?e.owner:null,ownerName:typeof e.ownerName==`string`&&e.ownerName.length>0?e.ownerName:null,removable:Number(e.removable)!==0,contentPath:String(e.contentPath),isHidden:Number(e.isHidden)!==0}));return lf.set(t,{etag:i.headers.get(`etag`)??``,entries:e}),e}}catch{}return(await R.request(`fs.recycle`,{includeOrphans:e===`orphans`,mode:e})).entries}async function df(){return R.available?(await R.request(`fs.recycle.watch`)).watching===!0:!1}async function ff(e,t,n){let r=n;for(let n=0;n<2&&r.required&&r.token&&r.protected?.length;n++){if(!await uo({hits:r.protected,delaySeconds:r.delaySeconds??5,action:`delete`,permanent:!0}))return{...r,ok:!1,cancelled:!0};r=await R.request(e,{...t,confirm:r.token})}return r}async function pf(e=!1,t){let n=t?{ids:t}:{includeOrphans:e};return await ff(`fs.recycle.empty`,n,await R.request(`fs.recycle.empty`,n))}async function mf(e){return!R.available||e.length===0?{ok:!1,done:0}:await R.request(`fs.recycle.restoreMany`,{ids:e})}async function hf(e){if(!R.available||e.length===0)return{ok:!1,done:0};let t=await R.request(`fs.recycle.deleteMany`,{ids:e}),n=await ff(`fs.recycle.deleteMany`,{ids:e},t);return{ok:n.ok,done:n.done??0,cancelled:n.cancelled}}async function gf(e){R.available&&e&&await R.request(`fs.recycle.properties`,{id:e})}async function _f(e=`orphans`){if(!R.available)return{entries:[],cancelled:!0,failed:!1};let t=await R.request(`fs.recycle.admin.list`,{mode:e});return{entries:t.entries??[],cancelled:t.cancelled,failed:t.failed}}async function vf(e){let t={ids:e,orphanPurge:!0};return await ff(`fs.recycle.empty`,t,await R.request(`fs.recycle.empty`,t))}async function yf(){return R.available?(await R.request(`fs.recent`)).entries:[]}async function bf(){return R.available?(await R.request(`fs.frequent`)).entries:[]}async function xf(e){R.available&&await R.request(`fs.history.record`,{path:e})}async function Sf(){await R.request(`fs.recent.clear`)}async function Cf(){await R.request(`fs.frequent.clear`)}async function wf(){return await R.request(`fs.visibility`)}async function Tf(){return await R.request(`fs.hidden.toggle`)}async function Ef(e){return await R.request(`fs.hidden.set`,{show:e})}async function ep(){return R.available?await R.request(`app.background.tasks`):{indexing:[],encryption:[],focused:[],backlog:[],running:[],recent:[]}}var tp=6e3,np=null,rp=null;function ip(e){return typeof e==`object`&&!!e}function ap(e){if(!ip(e))return null;let t={},n=!1;return ip(e.info)&&(t.info=e.info,n=!0),ip(e.settings)&&(t.settings=e.settings,n=!0),ip(e.defaults)&&(t.defaults=e.defaults,n=!0),ip(e.i18n)&&typeof e.i18n.locale==`string`&&ip(e.i18n.strings)&&(t.i18n=e.i18n,n=!0),ip(e.tray)&&typeof e.tray.available==`boolean`&&(t.tray=e.tray,n=!0),ip(e.startup)&&typeof e.startup.mode==`string`&&(t.startup=e.startup,n=!0),`update`in e&&(t.update=ip(e.update)?e.update:null,n=!0),ip(e.places)&&Array.isArray(e.places.places)&&(t.places=e.places,n=!0),ip(e.drives)&&Array.isArray(e.drives.drives)&&(t.drives=e.drives,n=!0),ip(e.recent)&&Array.isArray(e.recent.entries)&&(t.recent=e.recent,n=!0),n?t:null}function op(){return np??=(async()=>{if(hc&&(vc.bootstrapStartedAt=Cc(`startup.bootstrap.start`)),!R.available)return rp=null,el(!1),null;try{let e=ap(await R.request(`app.bootstrap`,void 0,tp));return rp=e,el(e!==null),e}catch{return rp=null,el(!1),null}})()}function sp(){return rp}function cp(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function lp(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?cp(g(e.name),g(t.name)):cp(e.name,t.name);return i===0&&n!==`name`&&(i=cp(e.name,t.name)),r?-i:i}function up(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;lp(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function dp(e,t){return[...e].sort((e,n)=>lp(e,n,t.sort,t.sortDescending))}var fp=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`model`,label:`models`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],pp={image:new Set(`.jpg,.jpeg,.png,.gif,.webp,.bmp,.avif,.heic,.heif,.tif,.tiff,.svg,.svgz,.ico,.cur,.tga,.dds,.hdr,.exr,.pcx,.dib,.jxl,.jpe,.jfif,.apng,.qoi,.pnm,.pbm,.pgm,.ppm,.pam,.ff`.split(`,`)),video:new Set(`.mp4,.m4v,.mov,.wmv,.avi,.mkv,.webm,.mpg,.mpeg,.3gp,.3g2,.ts,.m2ts,.mts,.flv,.ogv,.asf,.vob,.rm,.rmvb,.f4v,.mxf,.nut,.dv,.m1v,.m2v,.mpv,.divx,.xvid`.split(`,`)),model:new Set([`.stl`,`.obj`,`.ply`,`.gltf`,`.glb`,`.3mf`,`.fbx`,`.dae`,`.3ds`,`.off`,`.amf`,`.vrm`,`.usdz`,`.blend`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function mp(e){let t=g(e);for(let{kind:e}of fp)if(pp[e].has(t))return e;return null}function hp(e){return mp(e)!==null}function gp(e){let t=mp(e);return t===`image`||t===`video`}function _p(e,t){if(e===`grid`)return`grid`;if(e===`list`||!t||t.length===0)return`list`;let n=0,r=0;for(let e of t)e.isDirectory||(n+=1,gp(e.name)&&(r+=1));return n>0&&r/n>=.8?`grid`:`list`}var vp=4e3,yp=null,bp=null;function xp(e){e.platform!==`web`&&(yp=e,bp=Promise.resolve(e))}async function Sp(){return R.available?yp||await(bp??=R.request(`app.info`,void 0,vp).then(e=>e.platform===`web`?(bp=null,e):(yp=e,e),e=>{throw bp=null,e})):{version:`dev`,platform:`web`,logDirectory:``,rounded:!1,debug:!1}}var Cp={managed:0,private:0,workingSet:0,available:0};async function wp(){return R.available?await R.request(`app.memory`):Cp}async function Tp(){return R.available?await R.request(`app.memory.trim`):Cp}async function Ep(){return R.available?(await R.request(`app.memory.webview`)).ok===!0:!1}async function em(){R.available&&await R.request(`app.openCrashDumps`)}async function tm(){return R.available?(await R.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var nm={registered:!1,pathMatches:!1,registeredPath:null};async function rm(){return R.available?await R.request(`app.scheme`):nm}async function im(e){return R.available?await R.request(`app.scheme.set`,{enabled:e}):nm}var am={supported:!1,mode:`none`,active:!1,error:null},om=null,sm=null;function cm(e){om=e}function lm(e){sm=e}async function um(){if(!R.available)return am;if(om){let e=om;return om=null,e}return await R.request(`app.startup`)}async function dm(){if(!R.available)return{available:!1};if(sm){let e=sm;return sm=null,e}return await R.request(`app.tray`)}async function fm(e){return R.available?await R.request(`app.startup.set`,{mode:e}):am}function pm(e){return Si(`app.tray.changed`,e)}var mm=null,hm=new Set;function gm(){mm=null,hm.forEach(e=>e(null))}async function _m(e){return R.available?(await R.request(`fs.operation.properties.info`,{paths:[e]}))?.[0]??null:null}async function vm(e){return R.available?await R.request(`fs.operation.properties.hash`,{path:e}):null}async function ym(e){return R.available?await R.request(`fs.operation.properties.edit`,e):{ok:!1,error:null}}async function bm(e){return R.available?await R.request(`fs.operation.properties.details`,{path:e}):null}async function xm(e){return R.available?(await R.request(`fs.operation.properties.details.set`,e))?.ok!==!1:!1}var Sm=null;function Cm(e){Sm=e}function wm(e,t){return e.length===0||!Sm?Promise.resolve([]):new Promise(n=>Sm?.({conflicts:e,move:t,resolve:n}))}function Tm(e){let t=new Set(e.map(e=>bo(e)).filter(e=>!!e));return t.size===1?[...t][0]:void 0}async function Em(e,t=!1){return!R.available||e.length===0?!1:(await R.request(t?`fs.clipboard.cut`:`fs.clipboard.copy`,{paths:e})).ok}async function eh(){return R.available?(await R.request(`fs.clipboard.hasFiles`)).hasFiles:!1}async function th(){return R.available?await R.request(`fs.clipboard.files`):{entries:[],move:!1,sequence:0}}async function nh(e,t,n,r){if(!R.available||e.length===0)return{ok:!1,error:`nothing_to_transfer`,created:[]};if(!r){let i=await ih(e,t,n);if(i.length>0){let e=await wm(i,n);if(e===null)return{ok:!1,error:null,created:[],cancelled:!0};r=e}}let i=bo(t)??Tm(e);return await ah({action:n?`move`:`write`},a=>R.request(`fs.operation.transfer`,{paths:e,target:t,move:n,decisions:r??null,confirm:a,password:i}),e=>({ok:e.ok,error:e.error,created:e.created,cancelled:e.cancelled===!0}),()=>({ok:!1,error:null,created:[],cancelled:!0}))}async function rh(e,t,n){return R.available?await R.request(`fs.shell.startMenu`,{path:e,scope:t,pin:n}):{ok:!1,path:null,pinned:!1,error:null}}async function ih(e,t,n){if(!R.available||e.length===0)return[];let r=bo(t)??Tm(e);return(await R.request(`fs.operation.transfer.conflicts`,{paths:e,target:t,move:n,password:r})).conflicts??[]}async function ah(e,t,n,r){let i=await t();for(let n=0;n<2&&i.required&&i.token&&i.protected?.length;n++){if(!await uo({hits:i.protected,delaySeconds:i.delaySeconds??5,action:e.action,permanent:e.permanent}))return r();i=await t(i.token)}return n(i)}async function oh(e){return!R.available||e.length===0?[]:(await R.request(`fs.paths.info`,{paths:e})).entries}async function sh(e,t=!1,n){if(!R.available)return{ok:!1,created:[]};if(!n){let t=await th(),r=t.entries.filter(e=>e.exists).map(e=>e.path);if(r.length>0){let i=await ih(r,e,t.move);if(i.length>0){let e=await wm(i,t.move);if(e===null)return{ok:!1,created:[],cancelled:!0};n=e}}}return await ah({action:t?`move`:`write`},t=>R.request(`fs.clipboard.paste`,{directory:e,decisions:n??null,confirm:t,password:bo(e)}),e=>({ok:e.ok,created:e.created??[],cancelled:e.cancelled===!0}),()=>({ok:!1,created:[],cancelled:!0}))}async function ch(e,t=!1,n=!1){if(!R.available||e.length===0)return{ok:!1,error:null};let r=Tm(e),i=await R.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,password:r}),a=!1;for(let o=0;o<2&&i.required&&i.token&&i.protected?.length;o++){if(!await uo({hits:i.protected,delaySeconds:i.delaySeconds??5,action:`delete`,permanent:t})){a=!0;break}i=await R.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,confirm:i.token,password:r})}return a?{...i,ok:!1,cancelled:!0}:i}async function lh(e,t){return R.available?await ah({action:`rename`},n=>R.request(`fs.operation.rename`,{path:e,name:t,confirm:n,password:bo(e)}),e=>({ok:e.ok,path:e.path,error:e.error}),()=>({ok:!1,path:null,error:null,cancelled:!0})):{ok:!1,path:null,error:`Renaming needs the desktop app.`}}async function uh(e,t=!1){return R.available?await R.request(`fs.operation.newFolder`,{directory:e,caseSensitive:t,password:bo(e)}):{ok:!1,path:null,error:`Creating folders needs the desktop app.`}}async function dh(e){if(!R.available)return null;let t=await R.request(`fs.caseSensitive.get`,{path:e});return t.ok?t.enabled:null}async function fh(e,t){return R.available?await R.request(`fs.caseSensitive.set`,{path:e,enabled:t}):{ok:!1,enabled:t,error:`Case-sensitive folders need the desktop app.`}}async function ph(e,t,n){return R.available?await R.request(`fs.link.create`,{kind:e,source:t,link:n}):{ok:!1,link:null,error:`Creating links needs the desktop app.`}}async function mh(e,t){return R.available?await R.request(`fs.operation.newFile`,{directory:e,extension:t,password:bo(e)}):{ok:!1,path:null,error:`Creating files needs the desktop app.`}}async function hh(e,t){return R.available?await R.request(`fs.operation.shortcut`,{target:e,directory:t??null,password:bo(e)??(t?bo(t):void 0)}):{ok:!1,path:null,error:`Creating shortcuts needs the desktop app.`}}async function gh(e){if(!R.available||e.length===0)return;let t=await R.request(`fs.operation.properties`,{paths:e});!t.system&&t.items?.length&&function(e){mm=e,hm.forEach(e=>e(mm))}({items:t.items,canUseSystemSheet:!!t.canUseSystemSheet})}async function _h(e){R.available&&e.length!==0&&await R.request(`fs.operation.systemProperties`,{paths:e})}async function vh(e){return!R.available||e.length===0?{ok:!1,error:null}:await R.request(`fs.share`,{paths:e})}async function yh(e){R.available&&await R.request(`fs.operation.openWith`,{path:e})}async function bh(e){R.available&&await R.request(`fs.operation.terminal`,{path:e})}async function xh(e){return R.available?await R.request(`fs.openWith.programs`,{path:e}):{recommended:[],other:[]}}async function Sh(e,t){return R.available?(await R.request(`fs.openWith.program`,{filePath:e,programPath:t})).ok:!1}async function Ch(){return R.available?await R.request(`fs.history.undo`):{ok:!1,error:`Undo needs the desktop app.`,paths:[]}}async function wh(){return R.available?await R.request(`fs.history.redo`):{ok:!1,error:`Redo needs the desktop app.`,paths:[]}}async function Th(e){R.available&&await R.request(`fs.operation.showInExplorer`,{path:e})}var Eh=6e4,eg=8,tg=new Map;function ng(e){if(!R.available||e.length===0)return null;let t=e.join(`
`),n=tg.get(t);return n?Date.now()-n.at>Eh?(tg.delete(t),null):n.value:null}async function rg(e){if(!R.available||e.length===0)return{verbs:[],covered:0,total:0};let t=await R.request(`shell.verbs`,{paths:e});return tg.size>=eg&&tg.clear(),tg.set(e.join(`
`),{at:Date.now(),value:t}),t}async function ig(e,t,n){R.available&&e.length!==0&&(tg.clear(),await R.request(`shell.invoke`,{paths:e,verb:t,offset:n}))}async function ag(e,t){return!R.available||e.length===0?{ok:!1,path:null,error:`Compressing needs the desktop app.`}:await R.request(`fs.operation.compress`,{...t,paths:e})}async function og(){return R.available?(await R.request(`app.tasks`)).tasks:[]}async function sg(){R.available&&await R.request(`app.tasks.clear`)}async function cg(e){return R.available?(await R.request(`app.tasks.cancel`,{id:e})).ok:!1}async function lg(e,t){return R.available?(await R.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function ug(e,t=null){R.available&&e&&await R.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function dg(){return R.available?fg((await R.request(`fs.busy`)).entries??[]):{}}function fg(e){let t={};for(let n of e)t[ge(n.path)]=n.kind;return t}function pg(e,t){let n=ge(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=pt(n);if(r===null)return null;n=ge(r)}return null}var mg={};function hg(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=_g(r);mg=t,Cg=Sg(mg,`openInNewTab`)}function gg(){return{...mg}}function _g(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function vg(e){return e.join(`|`)}function yg(e){let t={};for(let[n,r]of Object.entries(e))t[n]=vg(r);return t}function bg(e){let t={...mg};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=_g(r));return t}function xg(e,t,n){return e[t]?.includes(n)??!1}function Sg(e,t){return e[t]?.[0]??``}var Cg=``;function wg(e){let t=Cg.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Tg(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function Eg(e){return e.split(`+`).filter(Boolean).map(e=>t_[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function e_(e){return(e??[]).filter(Boolean).map(Eg).join(` / `)}var t_={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function n_(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var r_={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},i_={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function a_(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=t.matchCase?t.query:function(e){return e.query!==o_&&(o_=e.query,s_=e.query.toLowerCase()),s_}(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=u_(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var o_=`\0`,s_=``,c_=`\0`,l_=null;function u_(e){let t=`${e.matchCase?`1`:`0`} ${e.query}`;if(t===c_)return l_;c_=t;try{l_=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{l_=null}return l_}function d_(e,t){return a_(e,t)!==null}var f_=q.createContext({places:{},useIcons:!1}),p_=f_.Provider;function m_(){return q.useContext(f_)}function h_(e,t){return e.places[ge(t)]}function g_(e,t,n){return h_(e,t)?.name||n}var Q=gt(),__={file:li,folder:fa,text:ct,code:de,image:wa,model:y,video:ua,audio:mt,archive:ot,pdf:L,executable:U,font:sr,database:r,config:pn,spreadsheet:fe,presentation:u,document:la},v_={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".stl":`model`,".obj":`model`,".ply":`model`,".gltf":`model`,".glb":`model`,".3mf":`model`,".fbx":`model`,".dae":`model`,".3ds":`model`,".off":`model`,".amf":`model`,".vrm":`model`,".usdz":`model`,".blend":`model`,".bmp":`image`,".svg":`image`,".ico":`image`,".cur":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function y_(e){return v_[g(e)]??`file`}function b_({name:e,size:t}){let n=__[e??`file`]??li;return Q.jsx(n,{size:t})}var x_={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function S_(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=g(e),o=r(x_[y_(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var C_=Date.now(),w_=new Set,T_=null,E_=()=>{if(ui()){C_=Date.now();for(let e of w_)e()}};cr(e=>{e&&E_()});function e1(e){return w_.add(e),T_===null&&(T_=window.setInterval(E_,1e3)),()=>{w_.delete(e),w_.size===0&&T_!==null&&(window.clearInterval(T_),T_=null)}}function t1(){return C_}function n1({value:e}){let t=q.useSyncExternalStore(e1,t1);return Q.jsx(Q.Fragment,{children:ai(e,t)})}var r1=new Map,i1=new Map,a1=0;function o1(e){let t=r1.get(e);return t===void 0?R.available?null:localStorage.getItem(e):t}function s1(e,t){r1.set(e,t),i1.set(e,t),window.clearTimeout(a1),a1=window.setTimeout(c1,200)}function c1(){if(a1=0,i1.size===0)return;let e=Object.fromEntries(i1);if(i1.clear(),!R.available)try{for(let[t,n]of Object.entries(e))localStorage.setItem(t,n)}catch{}else R.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function l1(){window.clearTimeout(a1),c1()}function u1(e,t){let n=o1(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function d1(e,t){s1(e,String(t))}function f1(e){try{return JSON.parse(o1(e)??`null`)}catch{return null}}function p1(e,t){s1(e,JSON.stringify(t))}async function m1(e,t,n){return R.available?(await R.request(`pick.open`,{mode:e,extensions:t,initial:n},0x7fffffff))?.paths[0]??null:null}function h1(e){return m1(`folder`,[],e??``)}function g1(e){return m1(`file`,e??[],``)}var _1=null,v1=null;function y1(e){_1=e}function $(e){return _1?_1(e):Promise.resolve()}function b1(e){v1=e}function x1(e,t=!1){return v1?v1(e,t):Promise.resolve(null)}async function S1(e,t){if(!R.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await R.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:_t(e)}}}async function C1(e,t=0,n=50){if(!R.available)throw Error(`Git is unavailable in the browser preview.`);return await R.request(`git.log`,{path:e,skip:t,limit:n})}async function w1(e,t){if(!R.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await R.request(e,t)}catch(e){return{ok:!1,message:_t(e)}}}async function T1(e){return await w1(`git.fetch`,{path:e})}async function E1(e){return await w1(`git.pull`,{path:e})}async function e0(e){return await w1(`git.push`,{path:e})}async function t0(e,t,n){return await w1(`git.commit`,{path:e,message:t,paths:n})}var n0=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}];async function r0(e){await navigator.clipboard.writeText(e).catch(()=>void 0)}var i0=null,a0=0,o0=new Set;function s0(e){return o0.add(e),()=>o0.delete(e)}function c0(){return a0}function l0(e){i0=e,function(){a0+=1;for(let e of o0)e()}()}var u0=ye();function d0({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=q.useState([]),s=q.useRef(void 0);if(xn(null,i,{escape:!0,keep:[`[data-yafm-menu]`],resize:!0,scroll:!0,capture:!0}),q.useEffect(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push(Q.jsx(x0,{},`group-rule-${i}`)),n.push(Q.jsx(b0,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push(Q.jsx(x0,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push(Q.jsxs(_0,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[Q.jsx(v0,{children:e.loading?Q.jsx(Ci,{duration:700,head:`var(--accent-primary)`,size:10,track:`var(--border-color-hover)`,width:1}):e.icon}),Q.jsx(y0,{children:e.label}),a?Q.jsx(sn,{size:12}):e.checked&&Q.jsx(Et,{size:12})]},`${e.label}-${i}`))}),n};return u0.createPortal(Q.jsxs(Q.Fragment,{children:[Q.jsxs(f0,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(p0,{children:r.map((e,t)=>Q.jsxs(m0,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[Q.jsx(h0,{children:e.icon}),Q.jsx(g0,{children:e.label})]},`${e.label}-${t}`))}),Q.jsx(x0,{})]}),m(n,0)]}),a.map((e,t)=>Q.jsx(f0,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var f0=V.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${tr}
    ${Sa}
    transform-origin: top left;
`,p0=V.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,m0=V.button`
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
`,h0=V.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,g0=V.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_0=V.button`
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
`,v0=V.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,y0=V.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,b0=V.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,x0=V.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,S0=[{id:`new`,label:`new`,scope:`folder`,submenu:!0,icon:Q.jsx(ao,{size:14})},{id:`open`,label:`open`,scope:`file`,icon:Q.jsx(le,{size:14})},{id:`open_in_new_tab`,label:`open_in_new_tab`,scope:`both`,icon:Q.jsx(ao,{size:14})},{id:`paste_into_folder`,label:`paste_into_folder`,scope:`file`,icon:Q.jsx(Te,{size:14})},{id:`open_in_terminal`,label:`open_in_terminal`,scope:`both`,icon:Q.jsx(hn,{size:14})},{id:`open_as_archive`,label:`open_as_archive`,scope:`file`,icon:Q.jsx(ot,{size:14})},{id:`git`,label:`git`,scope:`both`,submenu:!0,icon:Q.jsx(pi,{size:14})},{id:`extract_archive`,label:`extract_archive`,scope:`file`,submenu:!0,icon:Q.jsx(ot,{size:14})},{id:`add_to_start_menu`,label:`add_to_start_menu`,scope:`file`,submenu:!0,windowsOnly:!0,icon:Q.jsx(Ti,{size:14})},{id:`open_with_2`,label:`open_with_2`,scope:`file`,submenu:!0,windowsOnly:!0,icon:Q.jsx(U,{size:14})},{id:`share`,label:`share`,scope:`file`,windowsOnly:!0,icon:Q.jsx(an,{size:14})},{id:`compress`,label:`compress`,scope:`file`,submenu:!0,icon:Q.jsx(ot,{size:14})},{id:`create_link`,label:`create_link`,scope:`both`,submenu:!0,icon:Q.jsx(an,{size:14})},{id:`create_shortcut`,label:`create_shortcut`,scope:`file`,windowsOnly:!0,icon:Q.jsx(an,{size:14})},{id:`case_sensitive_names`,label:`case_sensitive_names`,scope:`both`,windowsOnly:!0,icon:Q.jsx(oe,{size:14})},{id:`copy_as_path`,label:`copy_as_path`,scope:`both`,icon:Q.jsx(un,{size:14})},{id:`add_to_file_tray`,label:`add_to_file_tray`,scope:`both`,icon:Q.jsx(o,{size:14})},{id:`add_to_favorites`,label:`add_to_favorites`,scope:`both`,icon:Q.jsx(yn,{size:14})},{id:`show_in_explorer`,label:`show_in_explorer`,labelWithoutExplorer:`show_in_file_manager`,scope:`both`,icon:Q.jsx(fa,{size:14})},{id:`more_actions`,label:`more_actions`,scope:`both`,submenu:!0,windowsOnly:!0,icon:Q.jsx(U,{size:14})}],C0=[{id:`both`,label:`general`},{id:`file`,label:`items`},{id:`folder`,label:`folder`}];function w0(e){return S0.filter(t=>e||!t.windowsOnly)}function T0(e,t){return!t&&e.labelWithoutExplorer?e.labelWithoutExplorer:e.label}function E0(e,t){return e.flatMap(e=>{if(e.id&&t.has(e.id))return[];if(!e.children?.length)return[e];let n=E0(e.children,t);return n.length>0?[{...e,children:n}]:[]})}function ev({menu:e,directory:n,archiveCapabilities:r,target:i,targets:a,shortcuts:s,canPaste:c=!1,onClose:l,onOpen:u,onOpenFile:f,onSelectEntry:p,onOpenExternally:m,onRename:h,onDelete:g,onCopy:_,onPaste:v,onCreateFolder:y,onCreateFile:b,creationOnly:x=!1,onRefresh:S,onAddToTray:C,onAddFavorite:w,onRemoveFavorite:T,favoritePaths:E,onExtractArchive:D,onExtractArchiveEntries:O,onOpenAsArchive:A,onAddToStartMenu:ee,allowCompression:j=!1,platform:M,onCompressTo:te,onArchiveCreated:ne,gitEntries:re,gitRepository:ie,onGitChanged:ae,onGitCommit:se,extraItems:ce}){let N=W(),ue=(q.useSyncExternalStore(s0,c0,c0),i0),P=r?.isArchive===!0,de=new Set(q.useSyncExternalStore(ou,au)?.contextMenuHidden??[]),F=M===`windows`,[fe,I]=q.useState({verbs:[],covered:0,total:0,loading:!1}),[pe,me]=q.useState({recommended:[],other:[],loading:!1}),[_e,ve]=q.useState(null),[ye,be]=q.useState({}),xe=q.useRef(0),Se=q.useRef(0),Ce=q.useRef(0),we=e?.paths.length===1,Ee=e?.background?n?[n]:[]:e?.paths??[],et=e?.background?n||null:we&&i?.isDirectory?i.path:null,tt=e&&!e.background?a??(i?[i]:e.paths.map(e=>({path:e,isDirectory:!1}))):[],nt=[...new Set(tt.filter(e=>!e.isDirectory).map(e=>e.path))].join(`\0`);if(q.useEffect(()=>{let t=++Ce.current;if(be({}),!e||nt.length===0)return;let n=!0;return nd(nt.split(`\0`)).then(e=>{n&&Ce.current===t&&be(e)},()=>{n&&Ce.current===t&&be({})}),()=>{n=!1}},[e,nt]),q.useEffect(()=>{if(!e){I({verbs:[],covered:0,total:0,loading:!1}),me({recommended:[],other:[],loading:!1});return}let t=++xe.current,n=F&&!P?ng(Ee):null;I(n?{...n,loading:!1}:{verbs:[],covered:0,total:0,loading:F&&Ee.length>0&&!P}),!n&&F&&Ee.length>0&&!P&&rg(Ee).then(e=>{xe.current===t&&I({...e,loading:!1})},()=>{xe.current===t&&I({verbs:[],covered:0,total:0,loading:!1})});let r=++Se.current;!P&&we&&i&&!i.isDirectory&&F?(me({recommended:[],other:[],loading:!0}),xh(i.path).then(e=>{Se.current===r&&me({...e,loading:!1})},()=>{Se.current===r&&me({recommended:[],other:[],loading:!1})})):me({recommended:[],other:[],loading:!1})},[e,we,i?.path,i?.isDirectory,Ee.length,P,F]),q.useEffect(()=>{if(!e||P||!F||!et){ve(null);return}let t=!0;return dh(et).then(e=>{t&&ve(e)},()=>{t&&ve(null)}),()=>{t=!1}},[e,et,P,F]),!e)return null;let rt=[],it=[],at=()=>x||p?rt:E0(rt,de),L=new Set((E??[]).map(ge)),st=e.background?n?[n]:[]:e.paths,ct=st.length>0&&st.every(e=>L.has(ge(e))),{writable:lt,extractPaths:dt,supportsInPlace:ft}=id(r,tt,ye),pt=()=>i?mt(i.path,i.isDirectory):`Archive`,mt=(e,t)=>{let n=ro(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},ht=async(e,t=pt())=>{let r=await ag(e,{directory:n,name:t,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ne?.(r.path,!0):$(r.error??N(`could_not_create_the_archive`)))},gt=e=>r0(e.join(`
`)),_t=new Map(Object.entries(re??{}).map(([e,t])=>[e.toLowerCase(),t])),vt=e=>_t.get(ro(e).toLowerCase())??null,yt=async(e,t)=>{let n=await S1(e,t);n.ok?ae?.():$(n.error??N(`git_index_change_failed`))},R=async e=>{let t=await e;t.ok?ae?.():$(t.message??N(`git_operation_failed`))},bt=e=>{let t=[],r=[];for(let n of e){let e=vt(n);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(n),e!==`??`&&e[0]!==`.`&&t.push(n))}let i=[{label:N(`git_commit`),icon:Q.jsx(pi,{size:14}),onSelect:()=>se?.(e)},{label:N(`git_fetch`),icon:Q.jsx(pi,{size:14}),separatorBefore:!0,onSelect:()=>void R(T1(n))},{label:N(`git_pull`),icon:Q.jsx(pi,{size:14}),onSelect:()=>void R(E1(n))},{label:N(`git_push`),icon:Q.jsx(pi,{size:14}),onSelect:()=>void R(e0(n))}];return r.length>0&&i.push({label:N(`git_stage`),icon:Q.jsx(pi,{size:14}),separatorBefore:!0,onSelect:()=>void yt(r,!1)}),t.length>0&&i.push({label:N(`git_unstage`),icon:Q.jsx(pi,{size:14}),separatorBefore:r.length===0,onSelect:()=>void yt(t,!0)}),i},xt=async()=>{if(!et||_e===null)return;let e=await fh(et,!_e);e.ok?(ve(e.enabled),S?.()):$(e.error??N(`could_not_change_the_case_sensitivity`))},St=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=d(n),s=e=>`${a}${o}${e}`,c=await ph(e,t,s(r));if(!i&&!c.ok&&/exist/i.test(c.error??``))for(let n=1;n<=9&&!(c=await ph(e,t,s(nv(r,n)))).ok&&/exist/i.test(c.error??``);n++);c.ok?S?.():$(c.error??N(`could_not_create_the_link`))},Ct=async e=>{if(!i)return;let t=await h1(n);t&&await St(e,i.path,t,ro(i.path),e.endsWith(`-copy`))},wt=async e=>{let t=ue?.paths??[];for(let r of t){let t=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(t===`hard`&&r.isDirectory)continue;let i=t===`smart-copy`||t===`smart-mirror`||t===`multi-version-smart-copy`||t===`hard-copy`||t===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=ge(a)===ge(n);await St(t,r.path,n,ro(r.path),i&&!o)}},Tt=async e=>{let t=null;for(let n of e)t??=(await hh(n)).error;t?$(t):S?.()},en=async e=>{let t=e===`file`?await g1():await h1();if(!t)return;let r=await hh(t,n);r.ok?S?.():$(r.error??N(`could_not_create_the_shortcut`))},z=async()=>{let t=(await oh(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&l0({paths:t})},tn=()=>{let e=ue?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:N(`cancel_selected_link`),icon:Q.jsx(_n,{size:14}),onSelect:()=>l0(null)},...t?[{label:N(`hard_link`),icon:Q.jsx(li,{size:14}),separatorBefore:!0,onSelect:()=>void wt(`hard`)}]:[],{label:N(`symbolic_link`),icon:Q.jsx(li,{size:14}),separatorBefore:!t,onSelect:()=>void wt(`symbolic-file`)},...n?[...F?[{label:N(`directory_junction`),icon:Q.jsx(fa,{size:14}),onSelect:()=>void wt(`junction`)}]:[],{label:N(`smart_copy`),icon:Q.jsx(un,{size:14}),separatorBefore:!0,onSelect:()=>void wt(`smart-copy`)},{label:N(`smart_mirror`),icon:Q.jsx(un,{size:14}),onSelect:()=>void wt(`smart-mirror`)},{label:N(`multi_version_smart_copy`),icon:Q.jsx(un,{size:14}),onSelect:()=>void wt(`multi-version-smart-copy`)},{label:N(`hardlink_copy`),icon:Q.jsx(un,{size:14}),separatorBefore:!0,onSelect:()=>void wt(`hard-copy`)},{label:N(`symbolic_link_copy`),icon:Q.jsx(un,{size:14}),onSelect:()=>void wt(`symbolic-copy`)}]:[]]};if(e.background){if(lt&&y&&it.push({label:N(`new_folder`),icon:Q.jsx(ao,{size:16}),shortcut:e_(s.newFolder),onSelect:y}),lt&&(b||y)){let e=[];y&&(e.push({label:N(`folder`),icon:Q.jsx(fa,{size:14}),onSelect:()=>y(!1)}),!P&&F&&e.push({label:N(`case_sensitive_folder`),icon:Q.jsx(oe,{size:14}),onSelect:()=>y(!0)})),b&&e.push(...n0.map((e,t)=>({label:`${N(e.label)} (${e.extension})`,icon:Q.jsx(li,{size:14}),separatorBefore:t===0,onSelect:()=>b(e.extension)}))),!P&&F&&e.push({label:N(`shortcut_to_a_file`),icon:Q.jsx(an,{size:14}),separatorBefore:!0,onSelect:()=>void en(`file`)},{label:N(`shortcut_to_a_folder`),icon:Q.jsx(fa,{size:14}),onSelect:()=>void en(`folder`)}),rt.push({id:`new`,label:N(`new`),icon:Q.jsx(ao,{size:14}),children:e,onSelect:()=>void 0})}if(P||rt.push({id:`create_link`,label:N(`create_link`),icon:Q.jsx(an,{size:14}),disabled:!ue,children:tn(),onSelect:()=>void 0}),x)return Q.jsx(d0,{items:at(),onClose:l,quick:it,x:e.x,y:e.y});!P&&u&&rt.push({id:`open_in_new_tab`,label:N(`open_in_new_tab`),icon:Q.jsx(ao,{size:14}),onSelect:()=>u(n,!0)}),rt.push({id:`copy_as_path`,label:N(`copy_as_path`),icon:Q.jsx(un,{size:14}),onSelect:()=>void gt([n])}),C&&rt.push({id:`add_to_file_tray`,label:N(`add_to_file_tray`),icon:Q.jsx(o,{size:14}),onSelect:()=>C([n])}),!P&&(ct?T:w)&&rt.push({id:`add_to_favorites`,label:N(ct?`remove_from_favorites`:`add_to_favorites`),icon:ct?Q.jsx(ga,{size:14}):Q.jsx(yn,{size:14}),onSelect:()=>ct?T?.([n]):w?.([n])}),!P&&F&&_e!==null&&rt.push({id:`case_sensitive_names`,label:N(`case_sensitive_names`),icon:Q.jsx(oe,{size:14}),checked:_e,onSelect:()=>void xt()}),!P&&ae&&ie&&rt.push({id:`git`,label:N(`git`),icon:Q.jsx(pi,{size:14}),separatorBefore:!0,children:bt([]),onSelect:()=>void 0}),!P&&j&&(rt.push({id:`open_in_terminal`,label:N(`open_in_terminal`),icon:Q.jsx(hn,{size:14}),onSelect:()=>void bh(n)}),rt.push({id:`show_in_explorer`,label:N(F?`show_in_explorer`:`show_in_file_manager`),icon:Q.jsx(fa,{size:14}),separatorBefore:!0,onSelect:()=>void Th(n)})),lt&&v&&it.push({label:N(`paste`),icon:Q.jsx(Te,{size:16}),disabled:!c,shortcut:e_(s.paste),onSelect:()=>v(n)}),P||it.push({label:N(`properties`),icon:Q.jsx(xi,{size:16}),shortcut:e_(s.properties),onSelect:()=>void gh([n])})}else{if(p&&rt.push({label:N(`choose`),icon:Q.jsx(Et,{size:14}),onSelect:()=>{p(i?e.paths.length>1?[...e.paths]:[i.path]:[...e.paths])}}),u&&rt.push({id:`open`,label:N(`open`),icon:Q.jsx(le,{size:14}),onSelect:()=>{i?.isDirectory?u(i.path):i&&(m??f)?.(i.path)}}),i?.isDirectory&&(u&&rt.push({id:`open_in_new_tab`,label:N(`open_in_new_tab`),icon:Q.jsx(ao,{size:14}),onSelect:()=>u(i.path,!0)}),lt&&v&&rt.push({id:`paste_into_folder`,label:N(`paste_into_folder`),icon:Q.jsx(Te,{size:14}),disabled:!c,onSelect:()=>v(i.path)}),P||rt.push({id:`open_in_terminal`,label:N(`open_in_terminal`),icon:Q.jsx(hn,{size:14}),onSelect:()=>void bh(i.path)})),!P&&we&&i&&!i.isDirectory&&A&&rt.push({id:`open_as_archive`,label:N(`open_as_archive`),icon:Q.jsx(ot,{size:14}),onSelect:()=>A(i.path)}),!P&&ae&&ie&&rt.push({id:`git`,label:N(`git`),icon:Q.jsx(pi,{size:14}),separatorBefore:!0,children:bt(e.paths),onSelect:()=>void 0}),!P&&dt.length>0&&D&&rt.push({id:`extract_archive`,label:N(`extract_archive`),icon:Q.jsx(ot,{size:14}),separatorBefore:!0,children:[{label:N(`extract_here`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`here`})},...ft?[{label:N(`extract_here_and_free_the_archive_s_space`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`here`,deleteAfter:!0,inPlace:!0})}]:[],{label:N(`extract_here_and_unpack_the_inner_archives`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`here`,nested:!0})},...ft?[{label:N(`extract_here_free_the_space_and_unpack_the_inner_archives`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})}]:[],{label:N(`extract_to_a_folder_named_after_the_archive`),icon:Q.jsx(ot,{size:14}),separatorBefore:!0,onSelect:()=>D(dt,{base:`named`})},{label:N(`auto_extract_to_the_current_folder`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`auto`})},{label:N(`extract_here_and_delete`),icon:Q.jsx(ot,{size:14}),separatorBefore:!0,onSelect:()=>D(dt,{base:`here`,deleteAfter:!0})},{label:N(`extract_to_a_folder_and_delete_archive`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`named`,deleteAfter:!0})},{label:N(`auto_extract_and_delete_archive`),icon:Q.jsx(ot,{size:14}),onSelect:()=>D(dt,{base:`auto`,deleteAfter:!0})},{label:N(`extract_to`),icon:Q.jsx(fa,{size:14}),separatorBefore:!0,onSelect:()=>D(dt,{base:`choose`})}],onSelect:()=>void 0}),P&&e.paths.length>0&&O&&rt.push({id:`extract_archive`,label:N(`extract`),icon:Q.jsx(ot,{size:14}),separatorBefore:!0,children:[{label:N(`extract_here`),icon:Q.jsx(ot,{size:14}),onSelect:()=>O(e.paths,`here`)},{label:N(`extract_to`),icon:Q.jsx(fa,{size:14}),onSelect:()=>O(e.paths,`choose`)}],onSelect:()=>void 0}),F&&!P&&we&&i&&ee&&rt.push({id:`add_to_start_menu`,label:N(`add_to_start_menu`),icon:Q.jsx(Ti,{size:14}),separatorBefore:!0,children:[{label:N(`add_to_user_start_menu`),icon:Q.jsx(Ti,{size:14}),onSelect:()=>ee(i.path,`user`,!1)},{label:N(`pin_to_user_start_menu`),icon:Q.jsx(he,{size:14}),onSelect:()=>ee(i.path,`user`,!0)},{label:N(`add_to_global_start_menu`),icon:Q.jsx(yr,{size:14}),separatorBefore:!0,onSelect:()=>ee(i.path,`machine`,!1)},{label:N(`pin_to_global_start_menu`),icon:Q.jsx(he,{size:14}),onSelect:()=>ee(i.path,`machine`,!0)}],onSelect:()=>void 0}),!P&&F&&we&&i&&!i.isDirectory){let e=[];if(pe.loading)e.push({label:N(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of pe.recommended)e.push({label:t.name,group:N(`suggested_apps`),icon:t.icon?Q.jsx(`img`,{alt:``,height:14,src:t.icon,width:14}):Q.jsx(U,{size:14}),onSelect:()=>void Sh(i.path,t.path).then(e=>{e||yh(i.path)})});for(let t of pe.other)e.push({label:t.name,group:N(`other_apps`),icon:t.icon?Q.jsx(`img`,{alt:``,height:14,src:t.icon,width:14}):Q.jsx(U,{size:14}),onSelect:()=>void Sh(i.path,t.path).then(e=>{e||yh(i.path)})})}e.push({label:N(`choose_another_app`),icon:Q.jsx(U,{size:14}),separatorBefore:!0,onSelect:()=>void yh(i.path)}),rt.push({id:`open_with_2`,label:N(`open_with_2`),icon:Q.jsx(U,{size:14}),children:e,onSelect:()=>void yh(i.path)})}if(!P&&F&&e.paths.length>0&&rt.push({id:`share`,label:N(`share`),icon:Q.jsx(an,{size:14}),separatorBefore:!0,onSelect:()=>void vh(e.paths).then(e=>{e.ok||$(e.error??N(`could_not_open_the_share_sheet`))})}),P||rt.push({id:`compress`,label:N(`compress`),icon:Q.jsx(ot,{size:14}),separatorBefore:!0,children:[{label:N(`compress_to_zip`),icon:Q.jsx(ot,{size:14}),onSelect:()=>void ht(e.paths)},{label:N(`compress_to`),icon:Q.jsx(ot,{size:14}),onSelect:()=>te?.(e.paths,pt())}],onSelect:()=>void 0}),!P&&(e?.paths.length??0)>0){let e=[{label:N(`select_link_source`),icon:Q.jsx(an,{size:14}),onSelect:()=>void z()},...ue?[{label:N(`cancel_selected_link`),icon:Q.jsx(_n,{size:14}),onSelect:()=>l0(null)}]:[],...we&&i?i.isDirectory?[{label:N(`symbolic_link`),icon:Q.jsx(fa,{size:14}),separatorBefore:!0,onSelect:()=>void Ct(`symbolic-folder`)},...F?[{label:N(`directory_junction`),icon:Q.jsx(fa,{size:14}),onSelect:()=>void Ct(`junction`)}]:[],{label:N(`smart_copy`),icon:Q.jsx(un,{size:14}),separatorBefore:!0,onSelect:()=>void Ct(`smart-copy`)},{label:N(`smart_mirror`),icon:Q.jsx(un,{size:14}),onSelect:()=>void Ct(`smart-mirror`)},{label:N(`multi_version_smart_copy`),icon:Q.jsx(un,{size:14}),onSelect:()=>void Ct(`multi-version-smart-copy`)},{label:N(`hardlink_copy`),icon:Q.jsx(un,{size:14}),separatorBefore:!0,onSelect:()=>void Ct(`hard-copy`)},{label:N(`symbolic_link_copy`),icon:Q.jsx(un,{size:14}),onSelect:()=>void Ct(`symbolic-copy`)}]:[{label:N(`symbolic_link`),icon:Q.jsx(li,{size:14}),separatorBefore:!0,onSelect:()=>void Ct(`symbolic-file`)},{label:N(`hard_link`),icon:Q.jsx(li,{size:14}),onSelect:()=>void Ct(`hard`)}]:[]];rt.push({id:`create_link`,label:N(`create_link`),icon:Q.jsx(an,{size:14}),children:e,onSelect:()=>void 0})}!P&&F&&e.paths.length>0&&rt.push({id:`create_shortcut`,label:N(`create_shortcut`),icon:Q.jsx(an,{size:14}),onSelect:()=>void Tt(e.paths)}),!P&&F&&i?.isDirectory&&_e!==null&&rt.push({id:`case_sensitive_names`,label:N(`case_sensitive_names`),icon:Q.jsx(oe,{size:14}),checked:_e,onSelect:()=>void xt()}),rt.push({id:`copy_as_path`,label:N(`copy_as_path`),icon:Q.jsx(un,{size:14}),onSelect:()=>void gt(e.paths)}),C&&rt.push({id:`add_to_file_tray`,label:N(`add_to_file_tray`),icon:Q.jsx(o,{size:14}),onSelect:()=>C(e.paths)}),!P&&(ct?T:w)&&rt.push({id:`add_to_favorites`,label:N(ct?`remove_from_favorites`:`add_to_favorites`),icon:ct?Q.jsx(ga,{size:14}):Q.jsx(yn,{size:14}),onSelect:()=>ct?T?.(st):w?.(st)}),ce?.length&&rt.push(...ce),P||rt.push({id:`show_in_explorer`,label:N(F?`show_in_explorer`:`show_in_file_manager`),icon:Q.jsx(fa,{size:14}),separatorBefore:!0,onSelect:()=>void Th(st[0])}),_&&(lt&&it.push({label:N(`cut`),icon:Q.jsx(ut,{size:16}),shortcut:e_(s.cut),onSelect:()=>_(e.paths,!0)}),it.push({label:N(`copy`),icon:Q.jsx(un,{size:16}),shortcut:e_(s.copy),onSelect:()=>_(e.paths,!1)})),lt&&we&&i&&h&&it.push({label:N(`rename`),icon:Q.jsx(k,{size:16}),shortcut:e_(s.rename),onSelect:()=>h(i.path)}),lt&&g&&it.push({label:N(`delete`),icon:Q.jsx(t,{size:16}),danger:!0,shortcut:e_(s.delete),onSelect:()=>g(e.paths)}),P||it.push({label:N(`properties`),icon:Q.jsx(xi,{size:16}),shortcut:e_(s.properties),onSelect:()=>void gh(e.paths)})}if(F&&fe.loading)rt.push({id:`more_actions`,label:N(`more_actions`),icon:Q.jsx(U,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(F&&fe.verbs.length>0){let e={items:[],children:new Map};for(let t of fe.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:Q.jsx(tv,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void ig(Ee,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:Q.jsx(tv,{source:t(r)}),children:n(r),onSelect:()=>void 0}))],r=fe.total>fe.covered?` (${fe.covered}/${fe.total})`:``;rt.push({id:`more_actions`,label:`${N(`more_actions`)}${r}`,icon:Q.jsx(U,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return Q.jsx(d0,{items:at(),onClose:l,quick:it,x:e.x,y:e.y})}function tv({source:e}){if(!e)return null;if(e.startsWith(`data:`))return Q.jsx(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return Q.jsx(le,{size:14});case`document`:return Q.jsx(la,{size:14});case`cut`:return Q.jsx(ut,{size:14});case`copy`:return Q.jsx(un,{size:14});case`paste`:return Q.jsx(Te,{size:14});case`trash`:return Q.jsx(t,{size:14});case`pencil`:return Q.jsx(k,{size:14});case`gear`:return Q.jsx(xi,{size:14});case`star`:return Q.jsx(Ti,{size:14});case`pin`:return Q.jsx(he,{size:14});case`executable`:return Q.jsx(U,{size:14});case`share`:return Q.jsx(an,{size:14});case`arrow`:return Q.jsx(le,{size:14});default:return Q.jsx(et,{size:14})}}function nv(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var rv=V.div`
    ${io}
    z-index: ${({$zIndex:e})=>e};
    display: grid;
    place-items: center;
    padding: 24px;
`,iv=V.div`
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${E}
`,av=V.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,ov=V.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`;function sv({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=q.useRef(e);a.current=e;let o=q.useRef(t);o.current=t;let s=t!==void 0;q.useEffect(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var cv=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],lv=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],uv=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],dv=uv.filter(e=>e.value===`none`||e.value===`aes256`),fv=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],pv=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function mv({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=W(),a=q.useRef(null),[o,s]=q.useState(e),[c,l]=q.useState(t),[u,d]=q.useState(`zip`),[f,p]=q.useState(`5`),[m,h]=q.useState(`default`),[g,_]=q.useState(`none`),[v,y]=q.useState(``),[b,x]=q.useState(!1),[S,C]=q.useState(`0`),[w,T]=q.useState(!1);sv({onCancel:n,initialFocus:a}),q.useEffect(()=>{a.current?.select()},[]);let E=cv.find(e=>e.value===u)??cv[0],D=u===`zip`||u===`zipx`,O=D||u===`7z`,k=u===`7z`?dv:uv,A=O&&g!==`none`,ee=u===`7z`&&g!==`none`,j=u===`zip`||u===`7z`,M=async()=>{if(w||!c.trim()||!o||A&&v.length===0)return;T(!0);let e=r({directory:o,name:c.trim(),format:u,level:E.level?Number(f):0,method:D?m:null,encryption:O?g:`none`,password:A?v:void 0,encryptHeader:ee&&b,splitSize:j?Number(S):0});n(),await e};return u0.createPortal(Q.jsx(rv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!w&&n()},children:Q.jsxs(hv,{"aria-modal":`true`,role:`dialog`,children:[Q.jsx(gv,{children:i(`compress_to`)}),Q.jsxs(_v,{children:[Q.jsx(vv,{children:i(`archive_name`)}),Q.jsx(yv,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&M()}}),Q.jsx(xv,{children:E.extension})]}),Q.jsxs(_v,{children:[Q.jsx(vv,{children:i(`format`)}),Q.jsx(dn,{onChange:e=>{let t=e;d(t),t!==`7z`&&x(!1),t!==`zip`&&t!==`zipx`&&t!==`7z`?(_(`none`),y(``)):t===`7z`&&g!==`none`&&g!==`aes256`&&_(`aes256`)},options:cv.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),Q.jsxs(_v,{children:[Q.jsx(vv,{children:i(`method`)}),Q.jsx(dn,{disabled:!D,onChange:h,options:lv.map(e=>({...e,label:i(e.label)})),value:D?m:`default`,width:236,zIndex:3700})]}),Q.jsxs(_v,{children:[Q.jsx(vv,{children:i(`encryption`)}),Q.jsx(dn,{disabled:!O,onChange:e=>{_(e),e===`none`&&(y(``),x(!1))},options:k.map(e=>({...e,label:i(e.label)})),value:O?g:`none`,width:236,zIndex:3700})]}),A&&Q.jsxs(_v,{children:[Q.jsx(vv,{children:i(`password`)}),Q.jsx(yv,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),ee&&Q.jsxs(_v,{children:[Q.jsx(vv,{}),Q.jsxs(bv,{children:[Q.jsx(`input`,{checked:b,onChange:e=>x(e.target.checked),type:`checkbox`}),Q.jsx(`span`,{children:i(`encrypt_file_names`)})]})]}),Q.jsxs(_v,{children:[Q.jsx(vv,{children:i(`split_volumes`)}),Q.jsx(dn,{disabled:!j,onChange:C,options:fv.map(e=>({...e,label:i(e.label)})),value:j?S:`0`,width:236,zIndex:3700})]}),Q.jsxs(_v,{children:[Q.jsx(vv,{children:i(`compression_level`)}),Q.jsx(dn,{disabled:!E.level,onChange:p,options:pv.map(e=>({...e,label:i(e.label)})),value:E.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),Q.jsxs(_v,{$stack:!0,children:[Q.jsx(vv,{children:i(`destination`)}),Q.jsxs(Sv,{children:[Q.jsx(Cv,{title:o,children:o}),Q.jsx(Tv,{disabled:w,onClick:()=>void h1(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),Q.jsxs(wv,{children:[Q.jsx(Tv,{disabled:w,onClick:n,type:`button`,children:i(`cancel`)}),Q.jsx(Ev,{disabled:w||!c.trim()||A&&v.length===0,onClick:()=>void M(),type:`button`,children:i(w?`compressing`:`compress`)})]})]})}),document.body)}var hv=V(iv)`
    width: min(490px, 100%);
    padding: 18px;
`,gv=V(av)`
    margin: 0 0 18px;
`,_v=V.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,vv=V.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,yv=V(e)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,bv=V.label`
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
`,xv=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,Sv=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,Cv=V.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wv=V(ov)`
    margin-top: 20px;
`,Tv=V(ar)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,Ev=V(wn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function ey({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=W(),c=q.useRef(null);if(sv({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?ra:ar;return u0.createPortal(Q.jsx(rv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:Q.jsxs(ty,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsx(av,{children:t}),Q.jsx(ny,{children:n}),Q.jsxs(ov,{children:[Q.jsx(ar,{onClick:o,type:`button`,children:s(`cancel`)}),Q.jsx(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var ty=V(iv)`
    width: min(420px, 100%);
`,ny=V.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function ry({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=W(),[c,l]=q.useState(t),[u,d]=q.useState(i??r?.[0]?.value),f=q.useRef(null);sv({onCancel:a,initialFocus:f,stopOtherKeys:!1}),q.useEffect(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return u0.createPortal(Q.jsx(rv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:Q.jsxs(iy,{"aria-modal":`true`,role:`dialog`,children:[Q.jsx(ay,{as:`h3`,children:e}),Q.jsx(oy,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&Q.jsx(sy,{children:r.map(e=>Q.jsx(cy,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),Q.jsxs(ly,{children:[Q.jsx(wr,{onClick:a,type:`button`,children:s(`cancel`)}),Q.jsx(uy,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var iy=V(iv)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,ay=V(av)`
    margin-bottom: 14px;
    font-size: 13px;
`,oy=V(mn)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,sy=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,cy=V.button`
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
`,ly=V(ov)`
    margin-top: 18px;
`,uy=V(wn)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function dy({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=W(),o=q.useRef(null);return sv({onCancel:r,initialFocus:o}),u0.createPortal(Q.jsx(rv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:Q.jsxs(py,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsx(av,{children:a(`the_program_is_running`)}),Q.jsx(my,{children:t}),Q.jsx(hy,{children:e.map(e=>Q.jsx(fy,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),Q.jsxs(ov,{children:[Q.jsx(ar,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&Q.jsx(ra,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function fy({program:e,title:t}){let n=ys(e.path,!1,!0);return Q.jsxs(gy,{title:e.path,children:[Q.jsx(_y,{children:n?Q.jsx(vy,{alt:``,src:n}):Q.jsx(yy,{})}),Q.jsxs(by,{children:[Q.jsx(xy,{children:e.name}),Q.jsx(Sy,{children:t})]})]})}var py=V(iv)`
    width: min(520px, 100%);
`,my=V.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,hy=V.div`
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
`,gy=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,_y=V.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,vy=V.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,yy=V.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,by=V.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,xy=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sy=V.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;async function Cy(e){return R.available?await R.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function wy(e){return R.available?await R.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var Ty=4,Ey=1024,e2=new Map,t2=new Map,n2=[],r2=0;cr(()=>{ui()&&o2()});function i2(e){if(!e2.has(e))return;let t=e2.get(e)??null;return e2.delete(e),e2.set(e,t),t}function a2(e,t){for(e2.delete(e),e2.set(e,t);e2.size>Ey;){let e=e2.keys().next().value;if(e===void 0)break;e2.delete(e)}}function o2(){if(ui())for(;r2<Ty&&n2.length>0;){let e=0;for(let t=1;t<n2.length;t++)n2[t].priority<n2[e].priority&&(e=t);s2(n2.splice(e,1)[0])}}function s2(e){e.started=!0,r2+=1,wy(e.path).then(t=>{let n=t.error==null?typeof t.text==`string`&&t.text.length>0?{cache:!0,text:t.text}:{cache:!0,text:null}:{cache:!1,text:null};n.cache&&a2(e.key,n.text),c2(e,n.text)},()=>c2(e,null))}function c2(e,t){if(!e.settled){e.settled=!0,t2.get(e.key)===e&&t2.delete(e.key),--r2,o2();for(let n of e.waiters)n(t)}}function l2(e){if(e.settled||e.started)return;e.settled=!0,t2.delete(e.key);let t=n2.indexOf(e);t>=0&&n2.splice(t,1)}function u2(e,t,n,r){let i=i2(e);if(i!==void 0)return r(i),()=>{};let a=t2.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},t2.set(e,a),n2.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),o2(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&l2(a)},0))}}function d2(e,t=0,n=0){let r=e?function(e,t){return`${t} ${e}`}(e,t):null,[i,a]=q.useState(null);if(q.useEffect(()=>{if(!r||!e){a(null);return}let t=i2(r);if(t!==void 0)a({key:r,text:t});else return a(null),u2(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=i2(r);return o===void 0?null:o}var f2=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function p2(e,t=8192){if(e.length===0)return[];let n=Math.max(1,Math.floor(t)),r=[];for(let t=0;t<e.length;){let i=Math.min(e.length,t+n);if(i<e.length){let n=e.lastIndexOf(`
`,i-1);n>=t&&(i=n+1)}let a=e.slice(t,i),o=0;for(let e=0;e<a.length;e++)a.charCodeAt(e)===10&&(o+=1);a.endsWith(`
`)||(o+=1),r.push({text:a,lines:Math.max(1,o)}),t=i}return r}function m2(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}function h2(e){return Number.isFinite(e)&&e>0?e:0}function g2(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function _2(e,t){e.volume=t,e.muted=t<=0}function v2(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=h2(t);return r>0?Math.min(n,r):n}var y2=.05;function b2(e,t,n,r){let i=h2(r);return e||t&&i>0&&n>=i-y2?`replay`:t?`play`:`pause`}function x2(e,t,n,r){return b2(e,t,n,r)}var S2=`yafm.preview.volume`,C2=`yafm.preview.volume.audible`,w2=null,T2=null,E2=new Set;function e4(){return w2??=g2(u1(S2,1))}function t4(){if(T2===null){let e=e4(),t=e>0?e:g2(u1(C2,1));T2=t>0?t:1}return T2}function n4(e){let t=g2(e),n=t!==e4();if(t>0&&t!==t4()&&(T2=t,d1(C2,t)),n){w2=t,d1(S2,t);for(let e of E2)e()}}function r4(e){return E2.add(e),()=>{E2.delete(e)}}function i4(){return q.useSyncExternalStore(r4,e4,e4)}function a4(e,t,n){let r=i4(),[i,a]=q.useState(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;q.useEffect(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{n4(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:t4())}}var o4={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function s4(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var c4=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??o4,this.durationMs=n.durationMs??160,this.level=s4(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=s4(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=s4(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},l4=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new c4(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=g2(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=g2(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),_2(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken,r;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),_2(e,0));try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),_2(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||_2(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),_2(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function u4(e,t,n,r=!0){let i=q.useRef(null);i.current??=new l4;let a=i.current;return q.useLayoutEffect(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),q.useEffect(()=>()=>a.dispose(),[a]),a}function d4({size:e=16,...t}){return Q.jsxs(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[Q.jsx(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),Q.jsx(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),Q.jsx(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function f4({size:e=16,...t}){return Q.jsxs(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[Q.jsx(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),Q.jsx(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function p4(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var m4=V.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,h4=V(m4)`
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
`,g4=V.button`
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
`,_4=V.div`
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
`,v4=V.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,y4=V.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,b4=V.button`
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
`,x4=V.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function S4({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return Q.jsxs(x4,{"data-media-volume":``,onClick:l1,onKeyUp:l1,onPointerUp:l1,children:[Q.jsx(b4,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?Q.jsx(f4,{size:15}):Q.jsx(d4,{size:15})}),Q.jsx(dr,{$fill:da(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var C4=V.div`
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
`,w4=V.span`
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
`;function T4({src:e,autoplay:t}){let n=W(),r=q.useRef(null),i=q.useRef(!1),[a,o]=q.useState(!1),[s,c]=q.useState(!1),[l,u]=q.useState(0),[d,f]=q.useState(0),[p,m]=q.useState(!1),{volume:h,changeVolume:g,toggleMute:_}=function(){let e=i4();return{volume:e,changeVolume:e=>n4(e),toggleMute:()=>n4(e>0?0:t4())}}(),v=u4(r,h,e,!p);q.useEffect(()=>{i.current=!1,o(!1),c(!1),u(0),f(0),m(!1)},[e]);let y=()=>{let e=r.current;if(!e)return;let t=v.isPausing()?`play`:b2(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(o(!1),v.pause(e)):(t===`replay`&&(e.currentTime=0,f(0)),o(!0),v.play(e,()=>{r.current===e&&o(!1)}))};return p?Q.jsxs(C4,{children:[Q.jsx(e3,{"aria-hidden":!0,children:Q.jsx(rt,{size:76})}),Q.jsx(w4,{children:n(`cannot_play_this_format_here`)})]}):Q.jsxs(E4,{onClick:y,onPointerEnter:()=>c(!0),onPointerLeave:()=>c(!1),children:[Q.jsx(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;o(!0),v.play(n,()=>{r.current===n&&o(!1)})},onDurationChange:e=>u(h2(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;v.handleEnded(t),o(!1),f(h2(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(o(!1),m(!0))},onLoadedMetadata:e=>{u(h2(e.currentTarget.duration)),f(e.currentTarget.currentTime)},onPause:e=>{v.handlePause(e.currentTarget),o(!1)},onPlay:e=>{v.handlePlay(e.currentTarget),o(!0)},onSeeked:e=>{f(e.currentTarget.currentTime),o(!e.currentTarget.paused&&!v.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||f(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),Q.jsx(e3,{"aria-hidden":!0,children:Q.jsx(rt,{size:76})}),!a&&Q.jsx(g4,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),y()},title:n(`play`),type:`button`,children:Q.jsx(ft,{size:28})}),Q.jsxs(_4,{$visible:s,onClick:e=>e.stopPropagation(),children:[Q.jsxs(v4,{children:[Q.jsx(`span`,{children:p4(d)}),Q.jsx(`span`,{children:p4(l)})]}),Q.jsxs(y4,{children:[Q.jsx(dr,{$fill:da(d,0,l),"aria-label":n(`seek`),max:l,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=v2(Number(e.target.value),h2(t.duration));t.currentTime=n,f(n)},step:.1,type:`range`,value:Math.min(d,l)}),Q.jsx(S4,{muteLabel:n(`mute`),onToggleMute:_,onVolumeChange:g,unmuteLabel:n(`unmute`),volume:h,volumeLabel:n(`volume`)})]})]})]})}var E4=V(m4)`
    cursor: pointer;
`,e3=V.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,t3=960,n3=540;function r3({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=W(),[a,o]=q.useState(`connecting`),[s,c]=q.useState(!1),[l,u]=q.useState(!1),[d,f]=q.useState(0),[p,m]=q.useState(0),[h,g]=q.useState(null),[_,v]=q.useState(null),{volume:y,changeVolume:b,toggleMute:x}=a4(n,r,e),S=q.useRef(null),C=q.useRef(null),w=q.useRef(null),T=q.useRef(null),E=q.useRef(_),D=q.useRef(0),O=q.useRef(r),k=q.useRef(a),A=q.useRef(!1),ee=q.useRef(!1),j=q.useRef(!1),M=q.useRef(!1),te=q.useRef(!0),ne=q.useRef(0);E.current=_,O.current=r,k.current=a;let re=e=>{let t=E.current?.key;c(!0);let n=()=>{E.current?.key===t&&C.current===e&&(j.current=!1,c(!1))};try{e.play().catch(n)}catch{n()}},ie=()=>{A.current||(A.current=!0,j.current=!1,M.current=!1,c(!1),o(`error`))},ae=(t,n)=>{let r=T.current;if(!r)return;let i=D.current,a=v2(t,i);if(i>0&&a>=i){ee.current=!0,j.current=!1,M.current=!1,C.current?.pause(),c(!1),m(i);return}let o=function(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}(a*1e3,i*1e3);w.current=null,g(null),ee.current=!1,M.current=!1,j.current=n,c(n),m(a),v({key:++ne.current,url:ud(r,e,o,t3,n3),offsetSeconds:o/1e3})};q.useEffect(()=>{let t=!0;return o(`connecting`),c(!1),u(!1),f(0),m(0),g(null),v(null),A.current=!1,w.current=null,ee.current=!1,j.current=!1,M.current=!1,te.current=!0,T.current=null,D.current=0,E.current=null,(async()=>{let n=await sd();if(!t)return;if(!n){ie();return}let r=await ld(n,e);if(!t)return;if(!r){ie();return}T.current=n;let i=h2(r.durationMs/1e3);D.current=i,f(i),v({key:++ne.current,url:ud(n,e,0,t3,n3),offsetSeconds:0})})(),()=>{t=!1}},[e]),q.useEffect(()=>cr(e=>{let t=C.current;t&&(e?M.current&&(M.current=!1,!ee.current&&k.current===`ready`&&t.paused&&re(t)):t.paused||(M.current=!0,t.pause()))}),[]),q.useEffect(()=>{let e=C.current;e&&_2(e,y)},[y,_?.key]);let oe=()=>{if(a!==`ready`)return;let e=C.current;if(!e)return;let t=E.current?.offsetSeconds??0,n=x2(ee.current,e.paused,t+e.currentTime,D.current);n===`replay`?ae(0,!0):n===`pause`?(j.current=!1,M.current=!1,e.pause(),c(!1)):re(e)},se=(e,t)=>{if(e!==C.current||E.current?.key!==t.key)return;if(D.current<=0){let t=h2(e.duration);t>0&&(D.current=t,f(t))}o(`ready`),m(t.offsetSeconds);let n=te.current;te.current=!1;let r=(n?O.current:j.current)&&ui();j.current=!1,r&&re(e)},ce=e=>{e===C.current&&(ee.current=!0,j.current=!1,M.current=!1,c(!1),m(D.current))},N=e=>{let t=v2(e,D.current);w.current=t,g(t)},le=()=>{let e=w.current;e!==null&&(w.current=null,g(null),ae(e,(s||j.current)&&!ee.current))},ue=e=>{e===C.current&&e.error?.code!==1&&ie()};return a===`error`?Q.jsxs(C4,{children:[t?Q.jsx(`img`,{alt:``,src:t}):Q.jsx(li,{size:64}),Q.jsx(w4,{children:i(`cannot_play_this_format_here`)})]}):Q.jsxs(h4,{onClick:oe,onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),ref:S,children:[a!==`ready`&&(t?Q.jsx(C4,{children:Q.jsx(`img`,{alt:``,src:t})}):Q.jsx(li,{size:64})),_&&Q.jsx(`video`,{controls:!1,onDurationChange:e=>{if(D.current>0)return;let t=h2(e.currentTarget.duration);t>0&&(D.current=t,f(t))},onEnded:e=>ce(e.currentTarget),onError:e=>ue(e.currentTarget),onLoadedMetadata:e=>se(e.currentTarget,_),onPause:e=>{e.currentTarget===C.current&&!ee.current&&c(!1)},onPlay:e=>{e.currentTarget===C.current&&c(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==C.current||ee.current)return;let n=D.current,r=_.offsetSeconds+t.currentTime;m(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:t??void 0,preload:`auto`,ref:C,src:_.url},_.key),a===`connecting`&&Q.jsx(w4,{children:i(`loading`)}),a===`ready`&&Q.jsxs(Q.Fragment,{children:[Q.jsx(g4,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),oe()},title:i(`play`),type:`button`,children:Q.jsx(ft,{size:28})}),Q.jsxs(_4,{$visible:l,onClick:e=>e.stopPropagation(),children:[Q.jsxs(v4,{children:[Q.jsx(`span`,{children:p4(p)}),Q.jsx(`span`,{children:p4(d)})]}),Q.jsxs(y4,{children:[Q.jsx(dr,{$fill:da(h??p,0,d||0),"aria-label":i(`seek`),max:d||0,min:0,onBlur:le,onChange:e=>N(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&le()},onPointerCancel:le,onPointerUp:le,step:.1,type:`range`,value:Math.min(h??p,d||0)}),Q.jsx(S4,{muteLabel:i(`mute`),onToggleMute:x,onVolumeChange:b,unmuteLabel:i(`unmute`),volume:y,volumeLabel:i(`volume`)})]})]})]})]})}function i3(e){return e.replace(/\/+$/,``)}function a3(e,t,n){return`${i3(e)}/model?path=${encodeURIComponent(t)}`+(n?`&format=${n}`:``)}function o3(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e&&e!==`.`&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function s3(e,t,n){return`${i3(e)}/model?path=${encodeURIComponent(t)}&resource=${encodeURIComponent(o3(n))}`}function c3(e,t,n){if(!n||/^(?:data|blob):/i.test(n))return n;let r=i3(e),i=r?`${r}/`:``,a=n=>{if(n===`model`||n.startsWith(`model?`)||n.startsWith(`model/`))return null;let r=n.split(/[?#]/,1)[0];if(!r)return null;let i=o3(r);return i?s3(e,t,i):null};if(/^[a-z][a-z0-9+.-]*:/i.test(n)||n.startsWith(`//`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return n}if(n.startsWith(`/`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return!r&&!n.startsWith(`/model?`)&&!n.startsWith(`/data/`)?a(n.slice(1))??n:n}return s3(e,t,n)}function l3(e){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0}function u3(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return{format:typeof t.format==`string`?t.format:``,meshes:l3(t.meshes),vertices:l3(t.vertices),triangles:l3(t.triangles),materials:l3(t.materials),animations:l3(t.animations),width:l3(t.width),height:l3(t.height),depth:l3(t.depth)}}async function d3(e,t){try{let n=await fetch(`${i3(e)}/modelinfo?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?u3(await n.json()):null}catch{return null}}async function f3(e){try{return await d3(await ws(),e)}catch{return null}}var p3=`modulepreload`,m3=function(e){return`/`+e},h3={},g3={},_3=function(e){return e.pathname.endsWith(`.css`)},v3=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},y3=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=m3(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=_3(i);return v3(h3,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?g3[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:p3,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete g3[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(g3[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function b3(e){let t=new Set;e.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let r=n.material;Array.isArray(r)?r.forEach(e=>t.add(e)):r&&t.add(r)});for(let e of t){for(let t of Object.values(e)){let e=t;e&&typeof e==`object`&&e.isTexture&&e.dispose()}e.dispose()}}function x3(e,t=!1){return new e.MeshStandardMaterial({color:t?0xffffff:0xaab8c8,metalness:.22,roughness:.58,vertexColors:t,side:e.DoubleSide})}function S3(e,t){if(!t)return e;let n=e,r=n.parse;return n.parse=function(...e){return t(),r.apply(this,e)},e}async function C3(e,t,n,r,i,a,o={}){let{onProgress:s,onParseStart:c}=o;switch(t){case`.glb`:case`.gltf`:case`.vrm`:case`.blend`:{let{GLTFLoader:e}=await y3(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-BJSXENdk.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]));return(await S3(new e(n),c).loadAsync(a,s)).scene}case`.obj`:{let{OBJLoader:e}=await y3(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-CqbBIraH.js`);return{OBJLoader:e}},__vite__mapDeps([3,1])),t=S3(new e(n),c),o=`${ro(i).replace(/\.[^.]+$/,``)}.mtl`;try{let{MTLLoader:e}=await y3(async()=>{let{MTLLoader:e}=await import(`./MTLLoader-Bmet7mEK.js`);return{MTLLoader:e}},__vite__mapDeps([4,1])),a=await new e(n).loadAsync(s3(r,i,o));a.preload(),t.setMaterials(a)}catch{}return await t.loadAsync(a,s)}case`.stl`:{let{STLLoader:t}=await y3(async()=>{let{STLLoader:e}=await import(`./STLLoader-ldIB5J5u.js`);return{STLLoader:e}},__vite__mapDeps([5,1])),r=await S3(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,x3(e))}case`.ply`:{let{PLYLoader:t}=await y3(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-D25IDDxA.js`);return{PLYLoader:e}},__vite__mapDeps([6,1])),r=await S3(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,x3(e,!!r.attributes.color))}case`.fbx`:{let{FBXLoader:e}=await y3(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-DUXpTw-S.js`);return{FBXLoader:e}},__vite__mapDeps([7,1,8]));return await S3(new e(n),c).loadAsync(a,s)}case`.dae`:{let{ColladaLoader:e}=await y3(async()=>{let{ColladaLoader:e}=await import(`./ColladaLoader-D4m_o5ib.js`);return{ColladaLoader:e}},__vite__mapDeps([9,1])),t=await S3(new e(n),c).loadAsync(a,s);if(!t?.scene)throw Error(`The COLLADA file has no scene`);return t.scene}case`.3ds`:{let{TDSLoader:e}=await y3(async()=>{let{TDSLoader:e}=await import(`./TDSLoader-mFT7UyjA.js`);return{TDSLoader:e}},__vite__mapDeps([10,1]));return await S3(new e(n),c).loadAsync(a,s)}case`.3mf`:{let{ThreeMFLoader:e}=await y3(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-CE2Vjc3O.js`);return{ThreeMFLoader:e}},__vite__mapDeps([11,1,8,2]));return await S3(new e(n),c).loadAsync(a,s)}case`.amf`:{let{AMFLoader:e}=await y3(async()=>{let{AMFLoader:e}=await import(`./AMFLoader-CfYyaB_6.js`);return{AMFLoader:e}},__vite__mapDeps([12,1,8]));return await S3(new e(n),c).loadAsync(a,s)}case`.usdz`:{let{USDLoader:e}=await y3(async()=>{let{USDLoader:e}=await import(`./USDLoader-CUC1XwLN.js`);return{USDLoader:e}},__vite__mapDeps([13,1,8]));return await S3(new e(n),c).loadAsync(a,s)}default:throw Error(`No 3D loader for ${t||`this format`}`)}}var w3={position:`absolute`,inset:0};function T3({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s}){let c=q.useRef(null);return q.useEffect(()=>{let r=!1,l=!1,u=()=>{};a({stage:`download`,loaded:0,total:0});let d=()=>{r||(t.current=null,s())};return(async()=>{try{let s=await ws(),f=a3(s,n,i?`glb`:void 0);if(r)return;let p=e.current,m=c.current;if(!p||!m)return;let h=await y3(()=>import(`./three.module-R68DIqgh.js`),__vite__mapDeps([14,1])),{OrbitControls:_}=await y3(async()=>{let{OrbitControls:e}=await import(`./OrbitControls-wkBax07l.js`);return{OrbitControls:e}},__vite__mapDeps([15,1]));if(r)return;let v;try{v=new h.WebGLRenderer({canvas:m,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{d();return}v.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),v.outputColorSpace=h.SRGBColorSpace,v.toneMapping=h.ACESFilmicToneMapping,v.toneMappingExposure=1.05,v.setClearColor(0,0),v.setSize(Math.max(1,p.clientWidth),Math.max(1,p.clientHeight),!1);let y=new h.Scene,b=new h.PerspectiveCamera(38,1,.01,1e3),x=new h.HemisphereLight(0xffffff,3489874,1.6),S=new h.DirectionalLight(0xffffff,2.4);S.position.set(4,6,5);let C=new h.DirectionalLight(0xa9c6ff,.9);C.position.set(-5,-2,-4),y.add(x,S,C);let w=new _(b,m);w.enableDamping=!0,w.dampingFactor=.08,w.enablePan=!1,w.rotateSpeed=.85,w.zoomSpeed=.9,w.touches.ONE=h.TOUCH.ROTATE,w.touches.TWO=h.TOUCH.DOLLY_ROTATE;let T=null,E=null,D=0,O=!1,k=!1,A=new h.Vector3(0,0,5),ee=()=>{if(D=0,r||l)return;let e=w.update();v.render(y,b),(O||e)&&j()},j=()=>{r||l||D!==0||(D=requestAnimationFrame(ee))},M=()=>{O=!0,j()},te=()=>{O=!1,j()},ne=()=>{b.position.copy(A),w.target.set(0,0,0),w.update(),j()},re=e=>{let t=new h.Box3().setFromObject(e);if(t.isEmpty())throw Error(`The model has no visible geometry`);let n=t.getSize(new h.Vector3),r=t.getCenter(new h.Vector3);e.position.sub(r);let i=Math.max(n.length()/2,Math.max(n.x,n.y,n.z)*.5,1e-4),a=Math.max(1,p.clientWidth)/Math.max(1,p.clientHeight),o=h.MathUtils.degToRad(b.fov/2),s=i/Math.sin(o)*(a<1?1/a:1)*1.18;b.aspect=a,b.near=Math.max(s/2e3,i*5e-4,1e-4),b.far=s+i*12,b.updateProjectionMatrix(),A.set(1,.68,1).normalize().multiplyScalar(s),b.position.copy(A),b.lookAt(0,0,0),w.target.set(0,0,0),w.minDistance=i*.05,w.maxDistance=s*12,w.update(),k=!0,j()},ie=()=>{let e=Math.max(1,p.clientWidth),t=Math.max(1,p.clientHeight);v.setSize(e,t,!1),k&&(b.aspect=e/t,b.updateProjectionMatrix(),j())},ae=e=>{e.preventDefault(),d(),u()};u=()=>{l||(l=!0,D!==0&&cancelAnimationFrame(D),D=0,E?.disconnect(),E=null,m.removeEventListener(`webglcontextlost`,ae),w.removeEventListener(`change`,j),w.removeEventListener(`start`,M),w.removeEventListener(`end`,te),w.dispose(),T&&=(y.remove(T),b3(T),null),v.dispose())},E=new ResizeObserver(ie),E.observe(p),m.addEventListener(`webglcontextlost`,ae),w.addEventListener(`change`,j),w.addEventListener(`start`,M),w.addEventListener(`end`,te),t.current=ne;let oe=new h.LoadingManager;oe.setURLModifier(e=>c3(s,n,e));let se=await C3(h,g(n),oe,s,n,f,{onProgress:e=>a({stage:`download`,loaded:Number(e.loaded)||0,total:Number(e.total)||0}),onParseStart:()=>a({stage:`parse`,loaded:0,total:0})});if(r){b3(se);return}let ce=x3(h),N=!1;if(se.traverse(e=>{if(!e.isMesh)return;let t=e;t.material&&(!Array.isArray(t.material)||t.material.length>0)||(t.material=ce,N=!0)}),N||ce.dispose(),y.add(se),T=se,re(se),r)return;o(),j()}catch{u(),d()}})(),()=>{r=!0,t.current=null,u()}},[n,r,i,e,t,a,o,s]),Q.jsx(`div`,{style:w3,children:Q.jsx(`canvas`,{"aria-label":`3D model preview`,ref:c})})}var E3={position:`absolute`,inset:0};function e6({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s,onUnsupported:c}){let l=q.useRef(null);return q.useEffect(()=>{let r=!1,u=!1,d=null,f=null,p=null,m=null,h=null,g=null,_=null,v=null,y=!1,b=!1,x=0,S=!1,C=[0,0,5],w=[0,0,0],T=null;function E(){u||(u=!0,r=!0,x!==0&&cancelAnimationFrame(x),x=0,p?.disconnect(),p=null,g&&=(g(),null),m=null,h=null,d&&=(d.onmessage=null,d.onerror=null,d.onmessageerror=null,d.terminate(),null),f?.remove(),f=null,t.current===T&&(t.current=null),T=null)}function D(){if(r||y||!v||!_||!f)return;y=!0;let n=v,{THREE:i,OrbitControls:a}=_,o=e.current,s=Math.max(1,o?.clientWidth??1),c=Math.max(1,o?.clientHeight??1),l=new i.PerspectiveCamera(n.fov,s/c,n.near,n.far);l.position.fromArray(n.position),l.lookAt(new i.Vector3().fromArray(n.target)),h=l;let u=new a(l,f);u.enableDamping=!0,u.dampingFactor=.08,u.enablePan=!1,u.rotateSpeed=.85,u.zoomSpeed=.9,u.touches.ONE=i.TOUCH.ROTATE,u.touches.TWO=i.TOUCH.DOLLY_ROTATE,u.minDistance=n.minDistance,u.maxDistance=n.maxDistance,u.target.fromArray(n.target),u.update(),m=u,C=n.position,w=n.target;function p(){h&&!r&&d?.postMessage({type:`camera`,position:[h.position.x,h.position.y,h.position.z],quaternion:[h.quaternion.x,h.quaternion.y,h.quaternion.z,h.quaternion.w]})}function b(){r||x!==0||(x=requestAnimationFrame(E))}function E(){if(x=0,r||!m)return;let e=m.update();p(),(S||e)&&b()}let D=()=>{S=!0,b()},O=()=>{S=!1,b()};u.addEventListener(`change`,b),u.addEventListener(`start`,D),u.addEventListener(`end`,O),g=()=>{u.removeEventListener(`change`,b),u.removeEventListener(`start`,D),u.removeEventListener(`end`,O),u.dispose()},T=()=>{h&&m&&(h.position.fromArray(C),m.target.fromArray(w),m.update(),b())},t.current=T,p()}function O(e){if(r)return;b=!0;let t=e.data;switch(t.type){case`progress`:a(t.progress);break;case`fit`:v=t.fit,D();break;case`ready`:o();break;case`failed`:s(),E();break;case`unsupported`:c(),E()}}function k(){r||(b?s():c(),E())}return(async()=>{try{let t=await ws();if(r)return;let a=e.current,o=l.current;if(!a||!o)return;let s=document.createElement(`canvas`);if(s.setAttribute(`aria-label`,`3D model preview`),o.appendChild(s),f=s,typeof s.transferControlToOffscreen!=`function`){c(),E();return}let u=s.transferControlToOffscreen();d=new Worker(new URL(`/assets/Viewer.worker-BIjzhhYd.js`,``+import.meta.url),{type:`module`}),d.onmessage=O,d.onerror=k,d.onmessageerror=k,d.postMessage({type:`init`,canvas:u,base:t,path:n,isBlend:i,width:Math.max(1,a.clientWidth),height:Math.max(1,a.clientHeight),dpr:Math.min(window.devicePixelRatio||1,2)},[u]),p=new ResizeObserver(()=>{if(r)return;let e=Math.max(1,a.clientWidth),t=Math.max(1,a.clientHeight);d?.postMessage({type:`resize`,width:e,height:t,dpr:Math.min(window.devicePixelRatio||1,2)}),h&&(h.aspect=e/t,h.updateProjectionMatrix())}),p.observe(a);let[m,g]=await Promise.all([y3(()=>import(`./three.module-R68DIqgh.js`),__vite__mapDeps([14,1])),y3(()=>import(`./OrbitControls-wkBax07l.js`),__vite__mapDeps([15,1]))]);if(r)return;_={THREE:m,OrbitControls:g.OrbitControls},D()}catch{k()}})(),E},[n,r,i,e,t,a,o,s,c]),Q.jsx(`div`,{ref:l,style:E3})}function t6(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e))}function n6(e){return(e>=100?e.toFixed(0):e>=1?e.toFixed(3):e.toPrecision(2)).replace(/\.?0+(?=$|e)/,``)}function r6(e){let t=[];return e.format&&t.push(e.format.toUpperCase()),e.triangles>0?t.push(`${t6(e.triangles)} tris`):e.vertices>0&&t.push(`${t6(e.vertices)} verts`),e.meshes===1?t.push(`1 mesh`):e.meshes>1&&t.push(`${e.meshes} meshes`),e.materials>0&&t.push(`${e.materials} mat${e.materials===1?``:`s`}`),(e.width>0||e.height>0||e.depth>0)&&t.push(`${n6(e.width)} × ${n6(e.height)} × ${n6(e.depth)}`),t}function i6({path:e,poster:t,version:n=0,className:r}){var i;let a=W(),o=g(e)===`.blend`,s=q.useRef(null),c=q.useRef(null),[l,u]=q.useState(()=>typeof Worker<`u`&&typeof OffscreenCanvas<`u`&&typeof HTMLCanvasElement<`u`&&`transferControlToOffscreen`in HTMLCanvasElement.prototype?`worker`:`local`),[d,f]=q.useState(!1),[p,m]=q.useState(!1),[h,_]=q.useState({stage:`download`,loaded:0,total:0}),[v,b]=q.useState(null);q.useEffect(()=>{let t=!0;return b(null),f3(e).then(e=>{t&&b(e)}),()=>{t=!1}},[e,n]),q.useEffect(()=>{f(!1),m(!1),_({stage:`download`,loaded:0,total:0}),c.current=null},[e,n,o,l]);let x=q.useCallback(e=>_(e),[]),S=q.useCallback(()=>f(!0),[]),C=q.useCallback(()=>{f(!1),m(!0)},[]),w=q.useCallback(()=>u(`local`),[]),T=(d||o)&&v?r6(v):[],E=(i=h).stage!==`download`||i.total<=0?null:Math.round(Math.min(Math.max(i.loaded/i.total,0),1)*100);return Q.jsxs(o6,{className:r,onDoubleClick:()=>c.current?.(),ref:s,children:[l===`worker`?Q.jsx(e6,{hostRef:s,resetRef:c,path:e,version:n,isBlend:o,onProgress:x,onReady:S,onFailed:C,onUnsupported:w}):Q.jsx(T3,{hostRef:s,resetRef:c,path:e,version:n,isBlend:o,onProgress:x,onReady:S,onFailed:C}),!d&&(t?Q.jsx(s6,{alt:``,decoding:`async`,draggable:!1,src:t}):Q.jsx(c6,{$failed:p,children:Q.jsx(y,{size:56})})),!d&&!p&&Q.jsxs(l6,{"aria-label":a(`loading`),"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":E??void 0,role:`progressbar`,children:[Q.jsxs(u6,{children:[Q.jsx(`span`,{children:a(`loading`)}),E!==null&&Q.jsxs(d6,{children:[E,`%`]})]}),Q.jsx(f6,{children:E===null?Q.jsx(m6,{}):Q.jsx(p6,{$percent:E})})]}),T.length>0&&Q.jsx(h6,{$raised:!d,children:T.map(e=>Q.jsx(`span`,{children:e},e))})]})}var a6=nt`
    from {
        transform: translateX(-110%);
    }
    to {
        transform: translateX(310%);
    }
`,o6=V.div`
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
`,s6=V.img`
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
`,c6=V.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed:e})=>e?.55:.45};
    pointer-events: none;
`,l6=V.div`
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
`,u6=V.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
`,d6=V.span`
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-variant-numeric: tabular-nums;
`,f6=V.span`
    display: block;
    height: 4px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
`,p6=V.span`
    display: block;
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    transition: width 120ms linear;
`,m6=V.span`
    display: block;
    width: 34%;
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    animation: ${a6} 1.1s ease-in-out infinite;
`,h6=V.div`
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
`,g6=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),_6=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),v6=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function y6({text:e}){let t=q.useMemo(()=>p2(e),[e]);return Q.jsx(nb,{children:t.map((e,t)=>Q.jsx(rb,{$lines:e.lines,children:e.text},t))})}function b6({info:e,width:t,onWidth:n,onWidthCommit:r,open:i=!0,platform:a,videoAudio:o,videoAutoplay:c,selectionNote:l,emptyNote:u}){let d=W(),f=q.useSyncExternalStore(ou,au,au)?.previewAudioAutoplay??!1,[p,m]=q.useState(null),[h,g]=q.useState(!1),_=a===`windows`||a===`linux`,[v,y]=q.useState(!1),[b,x]=q.useState(!1),[S,C]=q.useState(0),[w,T]=q.useState(0),[E,D]=q.useState(null),[O,k]=q.useState(!1),A=q.useRef(null),ee=q.useRef(null),j=q.useRef(null),M=q.useRef(null),te=q.useRef(n);te.current=n;let ne=q.useRef(r);ne.current=r;let[re,ie]=q.useState(()=>{let e=u1(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});q.useEffect(()=>()=>{j.current?.frame&&cancelAnimationFrame(j.current.frame),M.current?.frame&&cancelAnimationFrame(M.current.frame),j.current=null,M.current=null},[]);let ae=i?e?.path??null:null,oe=ae&&!I(ae)?ae:null,se=bs(oe),ce=oe?s(oe)?se:oe:null,N=e?function(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}(e.name):``,le=!!e&&!e.isDirectory&&g6.has(N),ue=!!e&&!e.isDirectory&&_6.has(N),P=!!e&&!e.isDirectory&&v6.has(N),de=!!e&&!e.isDirectory&&mp(e.name)===`model`,F=!!e&&!e.isDirectory&&N===`pdf`,fe=!!e&&!e.isDirectory&&!le&&!ue&&!P&&!de&&!F,pe=E?.path===ce?E.preview:null,me=pe?.text!=null,he=lc(le?ce:null,512,e?.modified??0),ge=lc(P?ce:null,1024,e?.modified??0),_e=lc(de?ce:null,1024,e?.modified??0),ve=uc(le||ue?ce:null,e?.modified??0,N),ye=dc(F?ce:null,e?.modified??0),be=ys(!le&&!ue&&!P&&!de&&!F&&!me?ce:null,e?.isDirectory??!1,!0),xe=Math.max(40,Math.min(re-56,160)),{volume:Se,changeVolume:Ce,toggleMute:we}=a4(o,c,ve),Te=u4(A,Se,ve,!!(le&&ve&&!h&&p!==ve));if(q.useEffect(()=>{m(null),g(!1),y(!1),x(!1),C(0),T(0)},[ve]),q.useEffect(()=>{m(null),g(!1),k(!1)},[ae,o,a]),q.useEffect(()=>{if(!ce||!fe){D(null);return}let e=!0;return D(null),Cy(ce).then(t=>{e&&D({path:ce,preview:t})},()=>{e&&D({path:ce,preview:{text:null,truncated:!1,error:d(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[ce,fe]),!e&&!u)return null;let Ee=()=>{n(320),r?.(320)},et=e=>{let n=ee.current?.getBoundingClientRect().width??t;j.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},tt=e=>{let t=j.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,te.current(t.latest))})))},nt=e=>{let t=j.current;j.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,te.current(t.latest)),t.moved&&ne.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},rt=e=>{M.current={y:e.clientY,height:re,latest:re,applied:re,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},it=e=>{let t=M.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,ie(t.latest))})))},at=e=>{let t=M.current;M.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,ie(t.latest)),t.moved&&d1(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return Q.jsxs(x6,{$open:i,children:[i&&Q.jsx(S6,{onPointerDown:et,onPointerMove:tt,onPointerUp:nt,onDoubleClick:Ee,title:d(`drag_to_resize_double_click_to_reset`)}),Q.jsx(C6,{$open:i,ref:ee,style:{width:i?t:0},children:Q.jsxs(w6,{children:[Q.jsx(fa,{size:56}),Q.jsx(`span`,{children:u})]})})]});let L=()=>{let e=A.current;if(!e)return;let t=Te.isPausing()?`play`:x2(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(y(!1),Te.pause(e)):(t===`replay`&&(e.currentTime=0,T(0)),y(!0),Te.play(e,()=>{A.current===e&&y(!1)}))};return Q.jsxs(x6,{$open:i,children:[i&&Q.jsx(S6,{onPointerDown:et,onPointerMove:tt,onPointerUp:nt,onDoubleClick:Ee,title:d(`drag_to_resize_double_click_to_reset`)}),Q.jsxs(C6,{$open:i,ref:ee,style:{width:i?t:0},children:[Q.jsx(T6,{style:{height:re},children:le?ve?h?he?Q.jsx(`img`,{alt:``,src:he}):Q.jsx(li,{size:64}):p===ve?Q.jsx(r3,{path:ce,poster:he,videoAudio:o,videoAutoplay:c},ve):Q.jsxs(h4,{onPointerEnter:()=>x(!0),onPointerLeave:()=>x(!1),children:[Q.jsx(`video`,{autoPlay:c,controls:!1,onClick:L,onDurationChange:e=>C(h2(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Te.handleEnded(t),y(!1),T(h2(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Te.handleEnded(e.currentTarget),y(!1),_?m(ve):g(!0))},onLoadedMetadata:e=>{C(h2(e.currentTarget.duration)),T(e.currentTarget.currentTime)},onPause:e=>{Te.handlePause(e.currentTarget),y(!1)},onPlay:e=>{Te.handlePlay(e.currentTarget),y(!0)},onSeeked:e=>{T(e.currentTarget.currentTime),y(!e.currentTarget.paused&&!Te.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||T(e.currentTarget.currentTime)},playsInline:!0,poster:he??void 0,preload:`metadata`,ref:A,src:ve},ve),Q.jsx(g4,{$play:!0,$visible:!v,onClick:L,title:d(`play`),type:`button`,children:Q.jsx(ft,{size:28})}),Q.jsxs(_4,{$visible:b,onClick:e=>e.stopPropagation(),children:[Q.jsxs(v4,{children:[Q.jsx(`span`,{children:p4(w)}),Q.jsx(`span`,{children:p4(S)})]}),Q.jsxs(y4,{children:[Q.jsx(dr,{$fill:da(w,0,S||0),"aria-label":d(`seek`),max:S||0,min:0,onChange:e=>{let t=A.current;if(!t)return;let n=v2(Number(e.target.value),h2(t.duration));t.currentTime=n,T(n)},step:.1,type:`range`,value:Math.min(w,S||0)}),Q.jsx(S4,{muteLabel:d(`mute`),onToggleMute:we,onVolumeChange:Ce,unmuteLabel:d(`unmute`),volume:Se,volumeLabel:d(`volume`)})]})]})]}):he?Q.jsx(`img`,{alt:``,src:he}):Q.jsx(li,{size:64}):ue?ve?Q.jsx(T4,{autoplay:f,src:ve}):Q.jsx(li,{size:64}):de?ce?Q.jsx(i6,{path:ce,poster:_e,version:e.modified},ce):Q.jsx(b_,{name:y_(e.name),size:xe}):P&&ge?Q.jsx(E6,{children:Q.jsx(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ge})}):F&&ye&&!O?Q.jsx(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>k(!0),src:ye}):F?Q.jsx(li,{size:64}):fe&&pe?.text!=null?Q.jsxs(tb,{children:[Q.jsx(y6,{text:pe.text}),pe.truncated&&Q.jsx(ib,{children:d(`showing_the_first_256_kb`)})]}):be?Q.jsx(`img`,{alt:``,height:xe,src:be,width:xe}):e.isDirectory?Q.jsx(fa,{size:xe}):Q.jsx(b_,{name:y_(e.name),size:xe})}),Q.jsx(eb,{onDoubleClick:()=>{ie(210),d1(`yafm.preview.media.height`,210)},onPointerDown:rt,onPointerMove:it,onPointerUp:at,title:d(`drag_to_resize_double_click_to_reset`)}),Q.jsxs(ab,{children:[Q.jsx(ob,{title:e.path,children:e.name}),l&&Q.jsx(sb,{children:l}),Q.jsx(cb,{children:e.fields.map(e=>Q.jsxs(lb,{children:[Q.jsx(ub,{children:e.label}),Q.jsx(db,{title:e.value,children:e.time===void 0?e.value:Q.jsx(n1,{value:e.time})})]},e.label))})]})]})]})}var x6=V.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,S6=V.div`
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
`,C6=V.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${Ea}
    /* Keep the vertical gap while closing so the card's top edge stays put; only the right gap
       follows the width collapse. */
    margin: 8px ${({$open:e})=>e?`8px`:`0`} 8px 0;
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1),
        margin-right 180ms cubic-bezier(0.22, 1, 0.36, 1),
        border-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,w6=V.div`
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
`,T6=V.div`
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
`,E6=V.div`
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
`,eb=V.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,tb=V.div`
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
`,nb=V.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,rb=V.span`
    display: block;
    content-visibility: auto;
    contain-intrinsic-size: auto ${({$lines:e})=>e*15}px;
`,ib=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,ab=V.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,ob=V.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,sb=V.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,cb=V.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,lb=V.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,ub=V.span`
    color: var(--text-muted);
`,db=V.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,fb=[{id:`name`,label:`name`},...Ca.map(e=>({id:e.id,label:e.label}))];function pb({sort:e,descending:t,options:n,onChange:r,onToggle:i}){let a=W();return Q.jsxs(mb,{onClick:e=>e.stopPropagation(),children:[Q.jsx(hb,{children:a(`sort_by`)}),Q.jsx(dn,{onChange:t=>{t!==e&&r(t)},options:n.map(e=>({value:e.id,label:a(e.label)})),value:e,width:148}),Q.jsxs(gb,{"aria-label":a(t?`descending`:`ascending`),onClick:i,title:a(t?`descending`:`ascending`),type:`button`,children:[Q.jsx(_e,{size:12,style:{transform:t?`rotate(180deg)`:void 0}}),a(t?`descending`:`ascending`)]})]})}var mb=V.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 6px;
    margin-left: auto;
    min-width: 0;
`,hb=V.span`
    color: var(--text-muted);
    font-size: 11px;
`,gb=V.button`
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
`,_b={folder:e=>Q.jsx(fa,{size:e}),home:e=>Q.jsx(no,{size:e}),desktop:e=>Q.jsx(ur,{size:e}),documents:e=>Q.jsx(_i,{size:e}),downloads:e=>Q.jsx(na,{size:e}),pictures:e=>Q.jsx(ce,{size:e}),music:e=>Q.jsx(rt,{size:e}),videos:e=>Q.jsx(vi,{size:e}),drive:e=>Q.jsx(Cr,{size:e}),image:e=>Q.jsx(wa,{size:e}),video:e=>Q.jsx(ua,{size:e}),audio:e=>Q.jsx(mt,{size:e}),text:e=>Q.jsx(ct,{size:e}),code:e=>Q.jsx(de,{size:e}),clock:e=>Q.jsx(ne,{size:e}),star:e=>Q.jsx(Ti,{size:e}),file:e=>Q.jsx(li,{size:e}),archive:e=>Q.jsx(ot,{size:e}),pdf:e=>Q.jsx(L,{size:e}),executable:e=>Q.jsx(U,{size:e}),font:e=>Q.jsx(sr,{size:e}),database:e=>Q.jsx(r,{size:e}),config:e=>Q.jsx(pn,{size:e}),spreadsheet:e=>Q.jsx(fe,{size:e}),presentation:e=>Q.jsx(u,{size:e}),document:e=>Q.jsx(la,{size:e}),app:e=>Q.jsx(et,{size:e}),gear:e=>Q.jsx(xi,{size:e}),pin:e=>Q.jsx(he,{size:e}),trash:e=>Q.jsx(t,{size:e}),overview:e=>Q.jsx(ii,{size:e}),book:e=>Q.jsx(oo,{size:e}),briefcase:e=>Q.jsx(f,{size:e}),cloud:e=>Q.jsx(ea,{size:e}),gamepad:e=>Q.jsx(pr,{size:e}),camera:e=>Q.jsx(nn,{size:e}),terminal:e=>Q.jsx(hn,{size:e}),server:e=>Q.jsx(wt,{size:e}),package:e=>Q.jsx(o,{size:e}),globe:e=>Q.jsx(yr,{size:e}),heart:e=>Q.jsx(yn,{size:e}),share:e=>Q.jsx(wt,{size:e}),favorites:e=>Q.jsx(yn,{size:e}),network:e=>Q.jsx(yr,{size:e}),wsl:e=>Q.jsx(hn,{size:e}),ssh:e=>Q.jsx(hn,{size:e})},vb=`home`;function yb(e){return e.split(`:`)[0]===vb}function bb(e){return e.startsWith(`folder:`)||yb(e)?`folder`:e.split(`:`)[0]}function xb(e,t,n){return e.id===`quick`?t:(e.places??[]).map(e=>{let r=t.find(t=>Tt(t.path,e));return{name:n?.placeNames?.[e]??r?.name??(ro(e)||e),path:e,kind:`folder`,icon:r?.icon??n?.placeIcons?.[e]??null}})}var Sb=`yafm.overview.sizes`,Cb=120;function wb(){return{iconSize:ad().iconSize,gridSize:Cb}}function Tb(){let e=f1(Sb),t=wb(),n={};for(let[r,i]of Object.entries(e??{}))n[r]={iconSize:e8(i?.iconSize,t.iconSize),gridSize:e8(i?.gridSize,t.gridSize)};return n}function Eb(e){p1(Sb,e)}function e8(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function t8({place:e,size:t=18}){let n=xs(e.icon?.startsWith(`file:`)?e.icon.slice(5):null);return n?Q.jsx(`img`,{alt:``,height:t,src:n,style:{objectFit:`contain`},width:t}):e.icon&&_b[e.icon]?Q.jsx(Q.Fragment,{children:_b[e.icon](t)}):Q.jsx(fa,{size:t})}var n8=`yafm.colors.saved`,r8=`yafm.colors.history`,i8=24,a8=16,o8=0,s8=new Set;function c8(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function l8(e,t){let n=f1(e),r=new Set,i=[];for(let e of n??[]){let n=c8(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function u8(){return l8(n8,i8)}function d8(){return l8(r8,a8)}function f8(){o8+=1;for(let e of s8)e()}function p8(e){let t=c8(e);t&&(p1(r8,[t,...d8().filter(e=>e!==t)].slice(0,a8)),f8())}function m8(e){let t=c8(e);t&&(p1(n8,[t,...u8().filter(e=>e!==t)].slice(0,i8)),f8())}function h8(e){let t=c8(e);t&&(p1(n8,u8().filter(e=>e!==t)),f8())}function g8(e){return s8.add(e),()=>{s8.delete(e)}}function _8(e){let t=c8(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function v8({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function y8({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function b8({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function x8({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=W(),s=q.useRef(null),c=q.useRef(null),l=q.useRef(null),u=q.useRef(!1),d=q.useRef(!1),[f,p]=q.useState(!1),[m,h]=q.useState(null),g=_8(e)??{r:0,g:0,b:0},[_,v]=q.useState(()=>y8(g)),[y,b]=q.useState(e),{saved:x,history:S}=function(){let e=q.useSyncExternalStore(g8,()=>o8);return q.useMemo(()=>({saved:u8(),history:d8()}),[e])}(),C=v8(b8(_)),w=b8(_),[T,E]=q.useState(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=q.useRef(C);D.current=C;let O=q.useCallback(()=>{p(!1),d.current&&=(p8(D.current),!1)},[]),k=e=>{v(e);let n=v8(b8(e));b(n),d.current=!0,t(n)},A=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||k(y8({...w,[e]:n}))},ee=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));q.useEffect(()=>{if(f)return;let t=_8(e);t&&(v(y8(t)),b(e))},[e,f]),q.useEffect(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),q.useLayoutEffect(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),q.useEffect(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||O()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),O())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,O),window.addEventListener(`resize`,O),document.addEventListener(`scroll`,O,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,O),window.removeEventListener(`resize`,O),document.removeEventListener(`scroll`,O,!0)}},[f,O]);let j=()=>{if(n)return;if(f){O();return}let t=_8(e);t&&(v(y8(t)),b(e)),p(!0)},M=q.useRef(0),te=q.useRef(null),ne=q.useRef(k);ne.current=k;let re=(e,t,n)=>{let r=l.current?.getBoundingClientRect();if(!r)return;let i=Math.max(0,Math.min(1,(e-r.left)/r.width)),a=1-Math.max(0,Math.min(1,(t-r.top)/r.height));ne.current({h:n,s:i,v:a})},ie=e=>{te.current={x:e.clientX,y:e.clientY,h:_.h},M.current===0&&(M.current=requestAnimationFrame(()=>{M.current=0;let e=te.current;te.current=null,e&&re(e.x,e.y,e.h)}))},ae=()=>{M.current!==0&&(cancelAnimationFrame(M.current),M.current=0);let e=te.current;te.current=null,e&&re(e.x,e.y,e.h)};q.useEffect(()=>()=>{M.current!==0&&cancelAnimationFrame(M.current),M.current=0,te.current=null},[]);let oe=e=>{let n=_8(e);n&&(v(y8(n)),b(e),D.current=e,d.current=!1,t(e),p8(e),p(!1))},se=c8(e)??C;return Q.jsxs(Q.Fragment,{children:[Q.jsx(S8,{$variant:a,"aria-label":i??r,disabled:n,onClick:j,ref:s,title:r,type:`button`,children:Q.jsx(C8,{$color:se})}),f&&m&&u0.createPortal(Q.jsxs(w8,{ref:c,style:{top:m.top,left:m.left},children:[Q.jsx(T8,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ie(e)},onPointerMove:e=>{u.current&&ie(e)},onPointerUp:e=>{u.current=!1,ae(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},onPointerCancel:e=>{u.current=!1,ae(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:Q.jsx(E8,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:se}})}),Q.jsx(ex,{$fill:da(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>k({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),Q.jsxs(tx,{children:[Q.jsx(nx,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=c8(n),i=r?_8(r):null;i&&(v(y8(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),Q.jsx(sx,{onClick:()=>m8(C),title:o(`save_color`),type:`button`,children:Q.jsx(ao,{size:11})})]}),Q.jsx(rx,{children:[`r`,`g`,`b`].map(e=>Q.jsxs(ix,{children:[Q.jsx(ax,{children:e.toUpperCase()}),Q.jsx(ox,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ee(e),onChange:t=>A(e,t.target.value),value:T[e]})]},e))}),x.length>0&&Q.jsxs(cx,{children:[Q.jsx(lx,{children:o(`saved_colors`)}),Q.jsx(ux,{children:x.map(e=>Q.jsxs(dx,{children:[Q.jsx(fx,{$color:e,onClick:()=>oe(e),title:e,type:`button`}),Q.jsx(px,{onClick:t=>{t.stopPropagation(),h8(e)},title:o(`remove_saved_color`),type:`button`,children:Q.jsx(_n,{size:8})})]},e))})]}),S.length>0&&Q.jsxs(cx,{children:[Q.jsx(lx,{children:o(`color_history`)}),Q.jsx(ux,{children:S.map(e=>Q.jsx(fx,{$color:e,onClick:()=>oe(e),title:e,type:`button`},e))})]})]}),document.body)]})}var S8=V.button`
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
`,C8=V.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,w8=V.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${tr}
    ${E}
`,T8=V.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,E8=V.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,ex=V(dr)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,tx=V.div`
    display: flex;
    gap: 5px;
`,nx=V(e)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,rx=V.div`
    display: flex;
    gap: 5px;
`,ix=V.label`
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
`,ax=V.span`
    color: var(--text-muted);
    font-size: 9px;
`,ox=V.input`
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
`,sx=V.button`    display: grid;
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
`,cx=V.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,lx=V.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,ux=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,dx=V.div`
    position: relative;
`,fx=V.button`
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
`,px=V.button`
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

    ${dx}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,mx=`#64748b`;function hx(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function gx({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=W(),[c,l]=q.useState(``),[u,d]=q.useState(`#2dd4bf`),f=q.useRef(null);xn(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return u0.createPortal(Q.jsxs(_x,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[Q.jsxs(vx,{children:[Q.jsx(`span`,{children:s(`tags`)}),Q.jsx(yx,{onClick:o,title:s(`close`),type:`button`,children:Q.jsx(_n,{size:11})})]}),Q.jsxs(bx,{children:[p.length===0&&Q.jsx(Cx,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return Q.jsxs(xx,{children:[Q.jsx(x8,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),Q.jsxs(Sx,{$color:t,$ink:hx(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&Q.jsx(Et,{size:11}),Q.jsx(`span`,{children:e})]})]},e)})]}),Q.jsxs(wx,{children:[Q.jsx(x8,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),Q.jsx(Tx,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),Q.jsx(Ex,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var _x=V.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${E}
`,vx=V.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,yx=V.button`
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
`,bx=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,xx=V.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Sx=V.button`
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
`,Cx=V.span`
    font-size: 11px;
    color: var(--text-muted);
`,wx=V.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,Tx=V(e)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,Ex=V.button`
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
`;function e5({path:e,name:t,isDirectory:n,size:r=18}){let i=ys(e,n);return i?Q.jsx(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?Q.jsx(fa,{size:r}):Q.jsx(b_,{name:y_(t),size:r})}var t5=`application/x-yafm-paths`,n5=`yafm.path-drag-end`,r5=[t5,`text/uri-list`,`text/plain`,`files`];function i5(e){return e?(e.files?.length??0)>0?!0:e.types?.some(e=>r5.includes(e.toLowerCase()))??!1:!1}function a5(e){if(!e)return[];let t=[];for(let n of e.matchAll(/href\s*=\s*(["'])(.*?)\1/gi)){let e=l5(o5(n[2]));e!==null&&!t.includes(e)&&t.push(e)}return t}function o5(e){return e.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi,(e,t)=>{let n=t.toLowerCase();return n===`amp`?`&`:n===`lt`?`<`:n===`gt`?`>`:n===`quot`?`"`:n===`apos`?`'`:n.startsWith(`#x`)?String.fromCodePoint(Number.parseInt(n.slice(2),16)):n.startsWith(`#`)?String.fromCodePoint(Number.parseInt(n.slice(1),10)):e})}function s5(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(t5);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(l5).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}let i=a5(t.getData(`text/html`));if(i.length>0)return{paths:i,move:!0};let a=[...t.files??[]].map(e=>e.path).filter(e=>typeof e==`string`&&e.length>0);if(a.length>0)return{paths:a,move:!0};let o=t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim());return{paths:o.filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!o.includes(`#yafm:copy`)}}var c5=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function l5(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return c5?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function u5(e){let t=d(e)===`\\`,n=t?e.replace(/\\/g,`/`):e,r=n.split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`);return/^[a-zA-Z]:/.test(n)?`file:///${r}`:t&&n.startsWith(`//`)?`file:${r}`:`file:///${r.replace(/^\/+/,``)}`}function d5(e,t,n=!0){e.dataTransfer.setData(t5,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`text/uri-list`,t.map(u5).join(`\r
`))}function f5(e,t,n=!0,r){if(!c5){d5(e,t,n);return}e.dataTransfer.setData(t5,JSON.stringify({paths:t,move:n})),e.preventDefault();let i=r?.getBoundingClientRect(),a=i&&i.width>0&&i.height>0?{left:i.left,top:i.top,width:i.width,height:i.height,offsetX:(e.clientX??i.left+i.width/2)-i.left,offsetY:(e.clientY??i.top+i.height/2)-i.top,scale:window.devicePixelRatio||1}:void 0;R.request(`fs.drag.start`,{paths:[...t],move:n,dragImage:a},6e5).catch(()=>void 0).finally(()=>window.dispatchEvent(new Event(n5)))}function p5({items:e,clipboardItems:t,clipboardMove:n,currentDirectory:r,onAdd:i,onRemove:a,onClear:s,onClose:c,onCopyToClipboard:l,onTransfer:u,onDragActive:d}){let f=W(),p=yi(),[m,h]=q.useState(()=>new Set),g=q.useRef(!1),_=q.useMemo(()=>e.filter(e=>m.has(e.path)),[e,m]),v=q.useMemo(()=>t.filter(e=>m.has(e.path)),[t,m]),y=q.useRef(null);q.useEffect(()=>{let e=e=>{let t=e.dataTransfer;t&&(e.preventDefault(),t.dropEffect=i5(t)?`copy`:`none`,g.current||(g.current=!0,d?.()))},t=()=>{g.current=!1},n=e=>{if(t(),!e.dataTransfer)return;e.preventDefault();let{paths:n}=s5(e);n.length>0&&i(n)};return window.addEventListener(`dragenter`,e,!0),window.addEventListener(`dragover`,e,!0),window.addEventListener(`drop`,n,!0),window.addEventListener(`dragend`,t,!0),()=>{window.removeEventListener(`dragenter`,e,!0),window.removeEventListener(`dragover`,e,!0),window.removeEventListener(`drop`,n,!0),window.removeEventListener(`dragend`,t,!0)}},[i,d]),q.useEffect(()=>{h(n=>{let r=new Set([...e,...t].map(e=>e.path)),i=new Set([...n].filter(e=>r.has(e)));return i.size===n.size?n:i})},[e,t]);let b=new Set([...e,...t].map(e=>e.path)),x=b.size>0&&[...b].every(e=>m.has(e)),S=b.size,C=e=>{h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},w=()=>{h(x?new Set:b)},T=()=>{let e=_.map(e=>e.path);e.length!==0&&(a(e),h(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},E=()=>{let e=_.map(e=>e.path);e.length!==0&&l(e)},D=()=>{let e=new Map;for(let t of _)e.set(t.path,!0);for(let t of v)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),i=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&u(t,r,!0),i.length>0&&u(i,r,!1),h(new Set)},O=(e,t)=>{let n=m.has(e.path);return Q.jsxs(w5,{$checked:n,draggable:!0,onClick:()=>C(e.path),onDragStart:r=>{f5(r,n&&m.size>0?[...new Set([..._,...v].map(e=>e.path))]:[e.path],t,r.currentTarget)},title:e.path,children:[Q.jsx(T5,{$checked:n,onClick:t=>{t.stopPropagation(),C(e.path)},type:`button`,children:n&&Q.jsx(Et,{size:8})}),Q.jsx(e5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),Q.jsxs(E5,{children:[Q.jsx(e7,{children:e.name}),Q.jsx(t7,{children:K(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)};return Q.jsxs(m5,{"data-tray":`true`,ref:y,children:[Q.jsxs(h5,{onMouseDown:p.onMouseDown,children:[Q.jsxs(g5,{children:[Q.jsx(o,{size:12}),f(`tray`),Q.jsx(di,{filled:!0,padding:`0 5px`,tone:`count`,children:S})]}),Q.jsxs(_5,{onMouseDown:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[Q.jsx(v5,{onClick:w,title:f(x?`select_none`:`select_all`),type:`button`,children:f(x?`none`:`all`)}),Q.jsx(v5,{onClick:s,title:f(`remove_everything_from_the_tray`),type:`button`,children:f(`clear`)}),Q.jsx(y5,{onClick:c,title:f(`hide_the_tray`),type:`button`,children:Q.jsx(_n,{size:10})})]})]}),Q.jsxs(b5,{children:[Q.jsxs(S5,{children:[f(`in_this_app`),Q.jsx(di,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&Q.jsx(x5,{children:f(`drag_files_or_folders_here`)}),e.map(e=>O(e,!0)),t.length>0&&Q.jsxs(Q.Fragment,{children:[Q.jsxs(S5,{$clipboard:!0,children:[f(`clipboard`),Q.jsx(di,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&Q.jsx(C5,{children:f(`cut`)})]}),t.map(e=>O(e,n))]})]}),Q.jsxs(n7,{children:[Q.jsx(r7,{$plain:!0,disabled:_.length===0,onClick:E,title:f(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:f(`to_clipboard`)}),Q.jsx(r7,{disabled:m.size===0||!r,onClick:D,type:`button`,children:f(`move_here`)}),Q.jsx(r7,{$danger:!0,disabled:_.length===0,onClick:T,type:`button`,children:f(`remove`)})]})]})}var m5=V.div`
    position: relative;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${tr}
    ${E}
    overflow: hidden;
    user-select: none;
    -webkit-user-select: none;
`,h5=V.div`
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
`,g5=V.span`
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
`,_5=V.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,v5=V.button`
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
`,y5=V.button`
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
`,b5=V.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,x5=V.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,S5=V.div`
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
`,C5=V.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,w5=V.div`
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
`,T5=V.button`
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
`,E5=V.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,e7=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,t7=V.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,n7=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,r7=V.button`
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
`,i7={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function a7(){return R.available?await R.request(`share.list`):i7}async function o7(e,t){return R.available?await R.request(`share.add`,{path:e,mode:t}):i7}async function s7(e){return R.available?await R.request(`share.remove`,{id:e}):i7}async function c7(e,t){return R.available?await R.request(`share.mode`,{id:e,mode:t}):i7}async function l7(){return R.available?(await R.request(`share.peers`)).peers??[]:[]}async function u7(){return R.available?(await R.request(`share.peers.refresh`)).peers??[]:[]}async function d7(e,t){R.available&&await R.request(`share.pair.start`,{host:e,port:t})}async function f7(e,t){R.available&&await R.request(`share.pair.respond`,{requestId:e,accept:t})}async function p7(e,t){R.available&&await R.request(`share.port`,{mode:t,port:e})}async function m7(e,t=0){let n=gn(e);if(!n||!R.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await R.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:lt(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:lt(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function h7(e){let t=gn(e);if(!t||!R.available)throw Error(`This shared file is only available in the desktop app.`);let n=await R.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function g7(e){await fd(await h7(e))}async function _7(){return R.available?await R.request(`share.certificate`):null}async function v7(e,t){return await R.request(`share.certificate.import`,{path:e,password:t})}async function y7(){return await R.request(`share.certificate.reset`)}async function b7(){return R.available?(await R.request(`share.devices.clear`)).devices??[]:[]}async function x7(){return R.available?(await R.request(`share.devices.list`)).devices??[]:[]}async function S7(e,t,n){return R.available?(await R.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function C7(e){return R.available?(await R.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function w7(){return R.available?(await R.request(`share.access.status`)).hasPassword:!1}async function T7(e){return R.available?(await R.request(`share.access.password`,{password:e})).hasPassword:!1}async function E7(){return R.available?(await R.request(`ssh.status`)).connections??[]:[]}async function e9(e,t={}){return R.available?await R.request(`ssh.connect`,{connectionId:e,password:t.password??null,passphrase:t.passphrase??null,trustHostKey:t.trustHostKey??!1,hostKeyFingerprint:t.hostKeyFingerprint??null}):{ok:!1,errorCode:`unavailable`,error:`SSH needs the desktop app.`}}async function t9(e){return R.available?(await R.request(`ssh.disconnect`,{connectionId:e})).connections??[]:[]}async function n9(e){return R.available?(await R.request(`ssh.hostkey.forget`,{connectionId:e})).connections??[]:[]}async function r9(e,t=0){let n=Ei(e);if(!n||!R.available)throw Error(`This SSH folder is only available in the desktop app.`);let r=await R.request(`ssh.browse`,{connectionId:n.connectionId,path:n.path,since:t});if(!r.ok)throw Error(r.error??`The SSH folder could not be read.`);let i=r.entries??[];return{path:r.location??e,parent:r.parent||null,total:i.length,signature:r.signature??0,unchanged:r.unchanged??!1,entries:i,folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function i9(e){let t=Ei(e);if(!t||!R.available)throw Error(`This SSH file is only available in the desktop app.`);let n=await R.request(`ssh.download`,{connectionId:t.connectionId,path:t.path});if(!n.ok||!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function a9(e){await fd(await i9(e))}var o9=new Map,s9=new Set,c9=0;function l9(e,t){t?o9.set(e,t):o9.delete(e),function(){c9+=1;for(let e of s9)e()}()}function u9(e,t,n){o9.get(e)?.(t,n)}function d9(e){return s9.add(e),()=>s9.delete(e)}function f9(){return c9}function p9(e){return q.useSyncExternalStore(d9,f9,f9),{available:function(e){return o9.has(e)}(e),open:(t,n)=>u9(e,t,n)}}function m9(e){return[...o9.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function h9(e){return q.useSyncExternalStore(d9,f9,f9),{available:m9(e).length>0,open:(t,n)=>{let r=m9(e).at(-1);r&&u9(r,t,n)}}}var g9=fp.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.isDirectory&&mp(t.name)===e})),_9=[{id:`folders`,label:`folders`,match:e=>e.isDirectory},...g9.filter(e=>e.id===`image`||e.id===`video`||e.id===`model`),{id:`files`,label:`other_files`,match:()=>!0}];function v9(e,t,n){let r=t.map(e=>({id:e.id,label:e.label,items:[]}));for(let i of e){let e=n(i),a=t.findIndex(t=>t.match(e));a>=0&&r[a].items.push(i)}return r.filter(e=>e.items.length>0)}var y9=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function b9(e,t){return d_(e,t)}function x9(e,t){return!!e&&(t===`modified`||t===`created`)}function S9(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function C9(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:y9.compare(String(t),String(r));return i?-a:a}function w9(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function T9(e){return{labels:e.labels,fields:{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}}function E9(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function eS(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!b9(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(x9(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=S9(t,o,n.sort));s.sort((t,r)=>C9(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function tS(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!b9(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(x9(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=S9(t,r,i.sort)}for(let e of l)d[e]=S9(t,e,i.sort);l.sort((e,t)=>C9(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];C9(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function nS(e,t){return e.isDirectory?g_(t,e.fullPath,e.name):e.name}function rS(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?g_(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?S_(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function iS(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=nS(e[r],t);return n}var aS=null,oS=!1,sS=1,cS=new Map;function lS(){return!oS&&typeof Worker<`u`}function uS(){oS=!0;let e=aS;if(aS=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...cS.values()];cS.clear();for(let e of t)e.onFailed()}function dS(){if(aS)return aS;if(oS||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-BzlDNCSj.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=cS.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(cS.delete(t.client),n.onFailed()))},e.onerror=()=>uS(),e.onmessageerror=()=>uS(),aS=e,e}catch{return oS=!0,null}}function fS(e,t){if(!dS())return null;let n=sS++;cS.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{aS?.postMessage(e)}catch{uS()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,cS.delete(n),aS)){let e={type:`dispose`,client:n};try{aS.postMessage(e)}catch{}}}}}var pS=200,mS=3e3,hS=new Set,gS={},_S=`yafm.columnWidths`,vS=64,yS=720,bS=160,xS=30,SS=32;function CS(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function wS(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=CS(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function TS(e,t,n,r,i,a,o=0){let s=Math.max(1,Number.isFinite(a)?a:0),c=Number.isFinite(i)?Math.max(0,Math.floor(i)):0,l=e=>e<=0?0:e<n.length?n[e]:r+(e-n.length)*s,u=l(c),d=Math.max(1,Number.isFinite(t)?t:0),f=Math.min(Math.max(0,Number.isFinite(e)?e:0),Math.max(0,u+Math.max(0,o)-d)),p=e=>{let t=0,n=c;for(;t<n;){let r=t+n>>1;l(r)<e?t=r+1:n=r}return t},m=c===0?0:Math.max(0,p(f)-4);return{top:f,start:m,end:c===0?0:Math.min(c,Math.max(m,p(f+d+s*4)))}}function ES(e){return(e.target instanceof Element?e.target.closest(`[data-path]`):null)||(typeof document.elementFromPoint==`function`?document.elementFromPoint(e.clientX,e.clientY)?.closest(`[data-path]`)??null:null)}function eC({listing:e,loading:t,error:n,find:r=i_,view:a,showImages:o,listPreviews:s=!0,imageStripHeight:c=190,onImageStripHeight:l,onSort:u,showSortControls:d=!1,onSetTags:f,onOpen:m,onOpenFile:h,onSelectEntry:g,onOpenExternally:_,showCheckboxes:v=!0,openOnSingleClick:y=!1,shortcuts:x=gg(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:O=hS,onTransfer:k,onAddToTray:A,platform:ee,onAddFavorite:j,onRemoveFavorite:M,favoritePaths:te,onExtractArchive:ne,onExtractArchiveEntries:re,onOpenAsArchive:ie,onAddToStartMenu:ae,onPaste:oe,confirmDelete:se=!1,previewVideoAudio:ce=!1,previewVideoAutoplay:N=!0,showDetails:le=!0,onPreviewInfo:ue,onActivate:P,groupOf:de,onGridScroll:fe,gridFooter:pe,allowBackgroundMenu:me=!0,readOnly:he=!1,onSelectionChange:ge,onSelectionCountChange:_e,selectionMenuRequest:ye,selectionMenuId:be,singleSelect:xe=!1,pendingRename:Se=null,pendingRenameToken:we=0,selectMatchesToken:Te=0,selectRequest:Ee=null,onLoadMore:et,onLoadRest:nt,onEnsureComplete:rt,busyPaths:it=gS}){let L=W(),ot=m_(),st=q.useRef(null),ct=q.useRef(null),lt=q.useRef(null),ut=q.useRef(0),dt=q.useRef(null),ft=q.useRef(null),pt=q.useRef(0),mt=q.useRef(null),[gt,_t]=q.useState(()=>({top:0,height:640,path:e?.path??``})),vt=q.useCallback(()=>{pt.current!==0&&(cancelAnimationFrame(pt.current),pt.current=0),mt.current=null},[]),yt=q.useRef(null),R=q.useRef(e?.path??``);R.current=e?.path??``;let bt=q.useRef(!1),St=q.useRef(!1),Ct=q.useRef(null),wt=q.useRef(null),[en,z]=q.useState(null),nn=F(c,l),[an,on]=q.useState(pS),[sn,cn]=q.useState(()=>new Set),[un,dn]=q.useState(()=>f1(_S)??{}),B=q.useRef(sn),fn=q.useRef([]);B.current=sn,q.useEffect(()=>ge?.([...sn]),[sn,ge]),q.useEffect(()=>_e?.(sn.size),[sn,_e]),q.useEffect(()=>{let e=ye;if(!e||e.token===hn.current)return;hn.current=e.token;let t=[...B.current].filter(e=>!pg(it,e));t.length!==0&&(mn({x:e.x,y:e.y,paths:t,background:!1}),eh().then(or,()=>or(!1)))},[it,ye]);let[pn,mn]=q.useState(null),hn=q.useRef(0),[gn,_n]=q.useState(null),[vn,yn]=q.useState(null),[bn,xn]=q.useState(null),[Sn,Cn]=q.useState(null),wn=q.useRef(Sn);wn.current=Sn;let En=q.useRef(0),er=q.useRef(P);er.current=P;let[tr,nr]=q.useState(()=>{let e=u1(`yafm.preview.width`,320);return e>=220?e:320}),rr=q.useCallback(e=>{nr(e)},[]),ir=q.useCallback(e=>{d1(`yafm.preview.width`,e)},[]),[ar,or]=q.useState(!1),sr=q.useCallback((e,t)=>{let n=[...B.current];n.length!==0&&(mn({x:e,y:t,paths:n,background:!1}),eh().then(or,()=>or(!1)))},[]);q.useEffect(()=>{if(be)return l9(be,sn.size>0?sr:null),()=>l9(be,null)},[be,sn,sr]),q.useEffect(()=>{cn(new Set),Cn(null),mn(null),yt.current=null},[e?.path]),q.useEffect(()=>{cn(new Set),Cn(null),yt.current=null},[C]);let cr=r.query.length>0,lr=q.useMemo(()=>Ca.filter(e=>a.columns?.includes(e.id)),[a.columns]),ur=a.columns?.includes(`linkTarget`)??!1,dr=q.useCallback(e=>Math.min(yS,Math.max(vS,un[e.id]??e.width)),[un]),fr=q.useMemo(()=>`minmax(160px, 1fr) ${lr.map(e=>`${dr(e)}px`).join(` `)}`.trim(),[lr,dr]),pr=q.useRef(null),mr=q.useRef(null),hr=()=>Math.floor(mr.current?.getBoundingClientRect().width??bS),gr=e=>{let t=lr[0];t&&(e.preventDefault(),e.stopPropagation(),pr.current={left:{id:t.id,start:dr(t)},startX:e.clientX,nameStart:hr()})},_r=(e,t)=>{let n=lr[t],r=lr[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),pr.current={left:{id:n.id,start:dr(n)},right:{id:r.id,start:dr(r)},startX:e.clientX,nameStart:0})},vr=e=>dn(t=>{let n={...t};return delete n[e],p1(_S,n),n});q.useEffect(()=>{let e=0,t=0,n=()=>{e=0;let n=pr.current;if(!n)return;let r=t-n.startX;dn(e=>{if(!n.right){let t=Math.max(0,n.nameStart-bS),i=Math.min(Math.min(yS,n.left.start+t),Math.max(vS,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(yS,Math.max(vS,n.left.start+r)),a=Math.min(Math.min(yS,t-vS),Math.max(Math.max(vS,t-yS),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{pr.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{pr.current&&(e!==0&&(cancelAnimationFrame(e),n()),pr.current=null,dn(e=>(p1(_S,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),q.useEffect(()=>{let e=()=>dn(()=>(p1(_S,{}),{}));return window.addEventListener(Tn,e),()=>window.removeEventListener(Tn,e)},[]);let yr=q.useMemo(()=>({query:r?.query??``,matchCase:r?.matchCase??!1,regex:r?.regex??!1}),[r?.query,r?.matchCase,r?.regex]),br=r?.mode??`dim`,xr=q.useDeferredValue(yr),Sr=q.useMemo(()=>({searching:cr,query:xr,mode:br,sort:a.sort,descending:a.sortDescending,ordered:e?.ordered??!1}),[cr,xr,br,a.sort,a.sortDescending,e?.ordered]),Cr=q.useMemo(()=>w9(Sr),[Sr]),[wr,Tr]=q.useState(!1),[Er,ei]=q.useState(null),ti=q.useRef(null),ni=q.useRef(0),ri=q.useRef(``),V=q.useRef(null),ii=q.useRef(0),ai=q.useRef(null),oi=(e?.entries.length??0)>1500&&!wr&&lS(),si=q.useMemo(()=>{if(!e)return null;let t=a.sort===`type`,n=[e.path,e.signature,e.tags,e.folderSizes,e.counts,ot,L],r=ai.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=e.entries.length&&(r.entries.length===0||r.entries[0]===e.entries[0]&&r.entries[r.entries.length-1]===e.entries[r.entries.length-1]);if(r&&o&&(!t||r.types))return e.entries.length>r.entries.length&&rS(r.data,e.entries,r.entries.length,e.entries.length,e,ot,L,r.types),r.entries=e.entries,{data:r.data,generation:r.generation,count:e.entries.length,types:r.types};let s=t||(r?.types??!1),c=function(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return rS(a,e,0,e.length,t,n,r,i),a}(e.entries,e,ot,L,s),l=++ii.current;return ai.current={shape:n,entries:e.entries,data:c,generation:l,types:s},{data:c,generation:l,count:e.entries.length,types:s}},[e?.entries,e?.path,e?.signature,e?.tags,e?.folderSizes,e?.counts,a.sort===`type`,ot,L]),ci=q.useRef(si);ci.current=si,q.useEffect(()=>{if(!oi||ti.current)return;let e=fS(e=>{e.generation===ci.current?.generation&&e.request===ni.current&&ei({...e,specKey:ri.current})},()=>Tr(!0));e?(ti.current=e,V.current=null,ei(null)):Tr(!0)},[oi]),q.useEffect(()=>{let e=ti.current;if(!oi||!e||!si)return;let t=V.current;!t||t.generation!==si.generation?(e.snapshot(si.generation,T9(si.data)),V.current={generation:si.generation,length:si.count}):t.length<si.count?(e.append(si.generation,E9(si.data,t.length,si.count)),V.current={generation:si.generation,length:si.count}):t.length>si.count&&(e.snapshot(si.generation,T9(si.data)),V.current={generation:si.generation,length:si.count})},[oi,si?.generation,si?.count]),q.useEffect(()=>{let e=ti.current;if(!oi||!e||!si)return;let t=++ni.current;ri.current=Cr,e.query(si.generation,t,Sr)},[oi,si?.generation,si?.count,Sr,Cr]),q.useEffect(()=>()=>{ti.current?.dispose(),ti.current=null,V.current=null},[]);let li=q.useRef(null),ui=q.useMemo(()=>{if(!si||oi)return null;let e=li.current,t=si.data;if(e&&e.generation===si.generation&&e.specKey===Cr&&e.matched.length<=si.count){if(e.matched.length<si.count){let n=tS(t.labels,t,e,e.matched.length,Sr);return li.current={generation:si.generation,specKey:Cr,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=eS(t.labels,t,Sr);return li.current={generation:si.generation,specKey:Cr,order:n.order,matched:n.matched},n},[si,oi,Sr,Cr]),di=oi&&!(Er&&si&&Er.generation===si.generation&&Er.specKey===Cr&&Er.matched.length===si.count),fi=q.useRef(null),pi=q.useRef(!1),H=q.useMemo(()=>{if(!e||!si)return pi.current=!1,[];let t=Er,n=oi&&t!==null&&t.generation===si.generation&&t.specKey===Cr&&t.matched.length===si.count,r=[e.path,e.signature,e.tags,e.git,e.repositories,ot,O,Sr.searching,Sr.query],i=fi.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(oi&&!n){let t=i!==null&&a&&i.path===e.path&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries===e.entries||i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]);return pi.current=!t,t&&i?i.rows:[]}let o=oi?t===null?null:{order:t.order,matched:t.matched}:ui;if(!o)return pi.current=!1,[];pi.current=!1;let s=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=e.repositories?new Set(e.repositories):null,l=(t,n)=>{let r=t.isDirectory?h_(ot,t.fullPath):void 0,i=r?.name||t.name;return{key:function(e,t){return`${e} ${t}`}(e.path,n),entry:t,place:r,label:i,ranges:Sr.searching&&o.matched[n]===1?a_(i,Sr.query):null,tags:e.tags[t.name]??[],git:s?.get(t.name.toLowerCase())??null,repository:t.isDirectory&&(c?.has(t.name)??!1),cut:O.has(t.fullPath)}},u=i!==null&&a&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(e.entries.length),f=[];for(let t=0;t<o.order.length;t++){let n=o.order[t],r=e.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return fi.current={shape:r,entries:e.entries,path:e.path,byIndex:d,rows:f},f},[e?.entries,e?.tags,e?.path,e?.signature,e?.git,e?.repositories,ot,O,Sr,Cr,si,oi,Er,ui]),mi=pi.current,hi=t&&!e||mi;fn.current=H;let gi=q.useMemo(()=>_p(a.mode,e?.entries),[a.mode,e?.entries]),_i=gi===`grid`;q.useEffect(()=>{if(!hc||!e||t||e.entries.length>0&&H.length===0)return;let n=!1,r=requestAnimationFrame(()=>{n||il(e.path,H.length,e.total)});return()=>{n=!0,cancelAnimationFrame(r)}},[e?.path,e?.entries,e?.entries.length,e?.total,t,H.length]),q.useEffect(()=>{Te!==0&&cn(new Set(fn.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Te]);let vi=Math.max(40,a.iconSize+20),yi=gi===`list`&&a.showListCategories===!0,U=q.useMemo(()=>{if(!yi)return null;let e=v9(H,_9,e=>e.entry),t=[],n=[],r=new Map,i=0;for(let a of e){n.push(i),t.push({kind:`header`,key:`header:${a.id}`,label:a.label,items:a.items}),i+=SS;for(let e of a.items)n.push(i),t.push({kind:`row`,key:`row:${e.key}`,row:e}),r.set(e,i),i+=vi}return{items:t,offsets:n,rowTops:r,totalHeight:i}},[yi,H,vi]),bi=(et!==void 0||nt!==void 0)&&!cr,xi=e?.total,Si=typeof xi==`number`&&Number.isFinite(xi)?Math.max(0,Math.floor(xi)):0,Ci=bi?Math.max(H.length,Si):H.length,Ti=e?.path??``,Ei=gt.path===Ti?gt.top:0,ea=U?Math.max(0,Ci-H.length):0,ta=U?U.items.length+ea:Ci,na=Math.max(0,(U?U.totalHeight+ea*vi:Ci*vi)+xS-Math.max(1,gt.height)),ra=U?TS(Ei,gt.height,U.offsets,U.totalHeight,ta,vi,xS):wS(Ei,gt.height,vi,Ci,H.length,xS),ia=ra.start,aa=ra.end,oa=U?Math.min(aa,U.items.length):ra.loadedEnd,sa=q.useMemo(()=>U?[]:H.slice(Math.min(ia,H.length),oa),[U,H,ia,oa]),ca=q.useCallback(e=>U?e<U.items.length?U.offsets[e]:U.totalHeight+(e-U.items.length)*vi:e*vi,[U,vi]),la=U?0:ra.pending,ua=U?U.items.length:H.length;q.useEffect(()=>{di||H.length===0||ta<=ua||(ia>=ua?nt?nt():et?.():aa>=ua&&et?.())},[et,nt,H.length,ta,ua,ia,aa,di]),q.useEffect(()=>{vt();let e=ft.current;if(!e||gi!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),_t({top:0,height:e.clientHeight,path:R.current});let t=()=>_t(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[gi,vt]),q.useLayoutEffect(()=>{let e=gt.path!==Ti,t=e?0:Math.min(Math.max(0,gt.top),na);(e||t!==gt.top)&&(vt(),_t(e=>{let t=e.path===Ti?Math.min(Math.max(0,e.top),na):0;return e.path===Ti&&e.top===t?e:{...e,top:t,path:Ti}}));let n=ft.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>na+1&&n.scrollTo({top:na,behavior:`instant`}))},[Ti,gt.path,gt.top,na,vt]);let[da,fa]=q.useState({section:0,line:0}),[pa,ma]=q.useState({columns:0,header:44,gap:10,margin:22}),ha=q.useRef(null),ga=q.useMemo(()=>{if(!_i)return[];if(!de)return a.showGridCategories===!1?H.length>0?[{id:`all`,label:``,items:H,headerShown:!1}]:[]:v9(H,_9,e=>e.entry);let e=[];for(let t of H){let n=de(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[H,_i,de,a.showGridCategories]);q.useLayoutEffect(()=>{let e=Ct.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:pa.margin;ma(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,_a]=q.useState(0);q.useEffect(()=>{let e=Ct.current;if(!e||gi!==`grid`)return;let t=new ResizeObserver(()=>_a(e=>e+1));return t.observe(e),()=>t.disconnect()},[gi]);let va=q.useMemo(()=>{let e=a.gridSize,t=Math.max(1,pa.columns),{header:n,gap:r,margin:i}=pa,o=0;return{items:ga.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u=a.headerShown===!1?0:n,d={section:a,start:o,height:u+l};return o=d.start+d.height+(s===ga.length-1?0:i),d}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[ga,pa,a.gridSize]),ya=q.useMemo(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=va;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(da.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(da.line,0),l-1),d=c.section.headerShown===!1?0:i,f=c.start+(u>0?d+u*(n+r):0),p=[],m=320,h=0;for(let o=s;o<e.length&&m>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,m);if(d<=0)continue;let f=c.section.headerShown!==!1&&!(o===s&&u>0),g=Math.ceil(d/t);p.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:f}),h+=(f?i:0)+g*n+(g-1)*r,p.length>1&&(h+=a),m-=d}return{parts:p,top:f,height:h,total:o}},[va,da]),ba=q.useRef(null);q.useLayoutEffect(()=>{let e=Ct.current,t=ha.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=gC(va,Math.max(0,r-e.clientHeight/2));fa(e=>e.section===i.section&&e.line===i.line?e:i)},[va.columns,va.tile,va.header,va.gap,va.margin]),q.useLayoutEffect(()=>{let e=ba.current,t=Ct.current,n=ha.current;if(ba.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[da]);let xa=q.useRef(0),Sa=q.useCallback(e=>{xa.current===0&&(xa.current=requestAnimationFrame(()=>{xa.current=0;let t=ha.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=ya;if(r<a-2||r+i*1.5>a+o){let e=gC(va,Math.max(0,r-i));fa(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&et?.()}))},[va,ya,et]);q.useEffect(()=>()=>{vt(),xa.current!==0&&cancelAnimationFrame(xa.current)},[vt]);let wa=q.useCallback(e=>{for(let t=0;t<va.items.length;t++){let n=va.items[t].section.items.findIndex(t=>Tt(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/va.columns),i=va.items[t].start+(r>0?va.header+r*(va.tile+va.gap):0);return ba.current={top:i},fa({section:t,line:r}),!0}return!1},[va]),Ta=q.useCallback(e=>{let t=e.filter(e=>H.some(t=>Tt(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=H.find(e=>Tt(e.entry.fullPath,n)),i=r?H.indexOf(r):-1,a=r&&U?.rowTops.get(r)!==void 0?U.rowTops.get(r):i*vi;return cn(new Set(t)),yt.current=n,gi===`list`&&ft.current&&i>=0?ft.current.scrollTo({top:Math.max(0,a-ft.current.clientHeight/2),behavior:`instant`}):wa(n),!0},[U,H,vi,gi,wa]);q.useEffect(()=>{let e=ct.current;e&&e.length!==0&&Ta(e)&&(ct.current=null)},[Ta]);let Ea=q.useRef(0);q.useEffect(()=>{Ee&&Tt(Ee.directory,e?.path??``)&&Ee.token!==Ea.current&&Ta(Ee.paths)&&(Ea.current=Ee.token)},[Ee,e?.path,Ta]),q.useEffect(()=>{ba.current=null,fa({section:0,line:0}),Ct.current&&Ct.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),q.useEffect(()=>{da.section<ga.length||(ba.current=null,fa({section:0,line:0}),Ct.current&&Ct.current.scrollTo({top:0,behavior:`instant`}))},[ga.length,da.section]);let to=r.currentPath?`${r.query} ${+!!r.matchCase} ${+!!r.regex} ${gi} ${r.currentPath}`:``,no=q.useRef(``);q.useEffect(()=>{if(!r.currentPath)no.current=``;else if(no.current!==to){if(gi===`list`){let e=H.find(e=>e.entry.fullPath===r.currentPath),t=ft.current;if(!e||!t)return;let n=U?.rowTops.get(e)??H.indexOf(e)*vi;(n<t.scrollTop||n+vi>t.scrollTop+t.clientHeight)&&eo(t,Math.max(0,n-t.clientHeight/2)),no.current=to}else pa.columns<=0||wa(r.currentPath)&&(no.current=to)}},[to,r.currentPath,gi,U,H,vi,wa,pa.columns]);let io=I(e?.path??``),G=q.useMemo(()=>!io&&H.some(e=>!e.entry.isDirectory&&hp(e.entry.name)),[io,H]),ao=wi(o&&gi===`list`&&G),K=q.useMemo(()=>!io&&(o||ao.mounted)?H.filter(e=>!e.entry.isDirectory&&hp(e.entry.name)):[],[io,H,o,ao.mounted]),oo=K.length,so=q.useMemo(()=>K.map(e=>e.entry.fullPath),[K]),co=q.useMemo(()=>K.slice(0,an),[K,an]),lo=q.useMemo(()=>o||ao.mounted?v9(co,g9,e=>e.entry):[],[co,o,ao.mounted]),uo=q.useMemo(()=>lo.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[lo]),fo=so.filter(e=>sn.has(e)).length,po=so.length>0&&fo===so.length,mo=fo>0&&!po;q.useEffect(()=>{on(pS),lt.current=null,window.clearTimeout(ut.current)},[e?.path]),q.useEffect(()=>{o&&gi===`list`||(bt.current=!1)},[o,gi]);let ho=q.useMemo(()=>H.map(e=>e.entry.fullPath),[H]),go=q.useMemo(()=>_i?ga.flatMap(e=>e.items.map(e=>e.entry.fullPath)):U?U.items.flatMap(e=>e.kind===`row`?[e.row.entry.fullPath]:[]):ho,[ho,_i,ga,U]),_o=q.useMemo(()=>[...new Set(ho)],[ho]),vo=_o.length>0&&_o.every(e=>sn.has(e)),yo=sn.size>0&&!vo,bo=!rt||cr||(e?.entries.length??0)>=(e?.total??0),xo=e=>{if(xe)return;if(!bo){lt.current=e,rt?.(),window.clearTimeout(ut.current),ut.current=window.setTimeout(()=>{lt.current&&(lt.current=null,cn(new Set(fn.current.map(e=>e.entry.fullPath))))},mS);return}let t=e===`rows`?ho:so;window.clearTimeout(ut.current),lt.current=null,cn(new Set(t)),yt.current=t[0]??null};q.useEffect(()=>{let e=lt.current;if(!e||!bo)return;window.clearTimeout(ut.current),lt.current=null;let t=e===`rows`?H.map(e=>e.entry.fullPath):so;cn(new Set(t)),yt.current=t[0]??null},[so,H,bo]);let So=()=>{xe||(vo?ns():xo(`rows`))},Co=q.useCallback((e,t)=>{xe||e.length===0||(cn(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(yt.current=e[0]??null))},[xe]),J=e?.path??``,wo=e?.archive?.isArchive===!0,To=q.useCallback((e,t)=>{if(xe){yt.current=t,cn(new Set([t]));return}let n=e.ctrlKey||e.metaKey;cn(r=>{if(e.shiftKey&&yt.current!==null){let e=ho.indexOf(yt.current),i=ho.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(ho[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),yt.current=t,e}return yt.current=t,new Set([t])})},[ho,xe]),Eo=q.useCallback((e,t)=>{St.current=!1,To(e,t)},[To]),es=q.useCallback((e,t)=>{St.current=!0,To(e,t)},[To]),ts=q.useCallback(e=>{xe?(yt.current=e,cn(new Set([e]))):(yt.current=e,cn(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[xe]),ns=q.useCallback(()=>{yt.current=null,St.current=!1,lt.current=null,window.clearTimeout(ut.current),cn(new Set)},[]);q.useEffect(()=>{if(we===0||!Se||En.current===we||!e?.entries.some(e=>e.fullPath===Se))return;En.current=we,yt.current=Se,cn(new Set([Se])),Cn({path:Se,value:ro(Se)});let t=H.findIndex(e=>e.entry.fullPath===Se),n=ft.current;if(!(t<0||!n)){if(gi===`list`){let e=U?.rowTops.get(H[t])??t*vi;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Se)}"]`)?.scrollIntoView({block:`nearest`})})}},[ft,gi,U,e,Se,we,vi,H]),q.useEffect(()=>{if(!Sn)return;let e=H.findIndex(e=>e.entry.fullPath===Sn.path),t=ft.current;if(!(e<0||!t)){if(gi===`list`){let n=U?.rowTops.get(H[e])??e*vi;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Sn.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[ft,gi,U,Sn,vi,H]);let rs=q.useCallback(()=>mn(null),[]),is=q.useCallback((e,t)=>{pg(it,e.fullPath)||(e.isDirectory?m(e.fullPath,wg(t)):h?.(e.fullPath,wg(t)))},[it,m,h]),as=q.useCallback((e,t,n)=>{pg(it,e.fullPath)||z({entry:e,x:t,y:n})},[it]),os=q.useRef(null),ss=q.useCallback(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=sn.has(n)?[...sn]:[n];r.some(e=>pg(it,e))?e.preventDefault():f5(e,r,!0,t)},[it,sn]),cs=q.useCallback(e=>{if(!i5(e.dataTransfer))return;e.preventDefault();let t=ES(e);os.current=t?.dataset.directory===`true`?t.dataset.path??J:J,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[J]),ls=q.useCallback(e=>{if(he)return;let{paths:t,move:n}=s5(e),r=os.current===null?ES(e):null,i=os.current??(r?.dataset.directory===`true`?r.dataset.path??J:J);os.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,i,!e.ctrlKey&&n))},[J,k,he]),us=q.useCallback((e,t)=>{if(e.preventDefault(),e.stopPropagation(),he&&!wo||pg(it,t??J)||!t&&!me||t&&pg(it,t))return;let n=B.current;t&&!n.has(t)&&cn(new Set([t])),t&&(yt.current=t);let r=t?n.has(t)?[...n]:[t]:[];mn({x:e.clientX,y:e.clientY,paths:r,background:!t}),eh().then(or,()=>or(!1))},[me,wo,it,J,he]),ds=q.useCallback(()=>w?.(),[w]),fs=(e,t)=>{yt.current=e,cn(new Set([e])),t&&Cn({path:e,value:ro(e)}),ds()},ps=gn&&Q.jsx(mv,{initialDirectory:J,initialName:gn.name,onCancel:()=>_n(null),onCompress:async e=>{let t=await ag(gn.paths,e);return t.cancelled?!0:!t.ok||!t.path?($(t.error??L(`could_not_create_the_archive`)),!1):(fs(t.path,!1),!0)}}),ms=vn&&Q.jsx(ry,{confirmLabel:L(`git_commit`),initial:``,onCancel:()=>yn(null),onConfirm:e=>{let t=vn;yn(null),t0(J,e,t).then(e=>{e.ok?ds():$(e.message??L(`git_operation_failed`))})},title:L(`git_commit_message`)}),hs=async(e,t=!1)=>{let n=e.filter(e=>!pg(it,e));if(n.length===0)return;let r=t;if(e.some(e=>ln(e)||I(e))){let t=[];for(let n of e){let e=ln(n),r=I(n);if(!e&&!r)t.push(n);else{if(fn.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){$(L(r?`the_file_could_not_be_copied`:`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(e?await h7(n):await i9(n))}catch(e){$(e instanceof Error?e.message:L(`the_file_could_not_be_copied`));return}}}n=t,r=!1}await Em(n,r)&&(or(!0),E?.())},gs=async e=>{if(!e||pg(it,e))return;let t=await sh(e);t.cancelled||(t.ok?(ct.current=t.created,ds(),oe?.()):$(L(`nothing_on_the_clipboard_could_be_pasted_here`)))},_s=async(e,t=!1)=>{if(!J)return;let n=e===null?await uh(J,t):await mh(J,e);!n.ok||n.path===null?$(n.error??L(`could_not_create_the_item`)):(yt.current=n.path,cn(new Set([n.path])),Cn({path:n.path,value:ro(n.path)}),ds())},vs=e=>{pg(it,e.fullPath)||(cn(new Set([e.fullPath])),yt.current=e.fullPath,Cn({path:e.fullPath,value:e.name}))},ys=q.useCallback(e=>Cn(t=>t&&{...t,value:e}),[]),bs=q.useCallback(()=>Cn(null),[]),xs=q.useCallback(async()=>{let e=wn.current;if(Cn(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=fn.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||pg(it,e.path))return;let r=await lh(e.path,t);r.ok?(ns(),r.path&&T?.(e.path,r.path),ds(),window.setTimeout(()=>ds(),250)):$(r.error??L(`could_not_rename_the_entry`))},[it,ns,T,ds,L]),Ss=async(e,t=!1)=>{let n=e.filter(e=>!pg(it,e));if(n.length===0||(t||se)&&!await Cs(n,t))return;let r=t,i=await ch(n,r);if(!i.ok&&i.needsPermanent){if(!await Cs(n,!0))return;r=!0,i=await ch(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await ws(n,r,i.running??[],!1))return;i=await ch(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await ws(n,r,i.running??[],!0);else if(i.ok)ns(),ds();else{if(i.cancelled){ds();return}$(i.error??L(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Cs=q.useCallback((e,t)=>new Promise(n=>xn({paths:e,permanent:t,resolve:n})),[]),ws=q.useCallback((e,t,n,r)=>new Promise(i=>xn({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Ts=q.useCallback(e=>{xn(t=>(t?.resolve(e),null))},[]),Es=q.useCallback(()=>St.current&&wt.current!==null,[]),ec=q.useCallback(()=>Es()?uo:go,[Es,uo,go]),tc=q.useCallback(e=>{let t=Es(),n=t?wt.current:gi===`grid`?Ct.current:ft.current;if(!n||!t&&gi===`list`&&(e===`left`||e===`right`))return;let r=ec();if(r.length===0)return;let i=yt.current&&r.includes(yt.current)?yt.current:sn.size===1?[...sn][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,s=i?r.indexOf(i):-1,c=e===`left`?-1:1,l;(l=o?e===`left`||e===`right`?r[((s<0?c>0?-1:0:s)+c+r.length)%r.length]:nC(a,o.getBoundingClientRect(),e)?.dataset.path??(s>=0?r[s+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0])&&(cn(new Set([l])),yt.current=l,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(l)}"]`)?.scrollIntoView({block:`nearest`})}))},[ec,sn,Es,gi]);q.useEffect(()=>{if(!S||pn)return;let e=e=>{if(n_(e.target))return;er.current?.();let t=Tg(e),n=[...sn],r=n.length===1?H.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),tc(t.slice(5));else if(t===`home`||t===`end`){let n=ec();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];cn(new Set([r])),yt.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else xg(x,`copy`,t)&&i(()=>{n.length>0&&hs(n)}),!he&&xg(x,`duplicate`,t)&&i(()=>{n.length!==0&&J&&nh(n,J,!1).then(e=>{e.ok&&(e.created.length>0&&cn(new Set(e.created)),ds())})}),!he&&xg(x,`cut`,t)&&i(()=>{n.length>0&&hs(n,!0)}),!he&&xg(x,`paste`,t)&&i(()=>void gs(J)),!he&&xg(x,`delete`,t)&&i(()=>{n.length>0&&Ss(n)}),!he&&xg(x,`deletePermanently`,t)&&i(()=>{n.length>0&&Ss(n,!0)}),xg(x,`selectAll`,t)&&i(()=>{xo(bt.current&&o&&so.length>0?`previews`:`rows`)}),xg(x,`invertSelection`,t)&&i(()=>{cn(new Set(ho.filter(e=>!sn.has(e)))),yt.current=ho[0]??null}),!he&&xg(x,`rename`,t)&&r&&i(()=>void vs(r)),xg(x,`open`,t)&&r&&!pg(it,r.fullPath)&&i(()=>{r.isDirectory?m(r.fullPath):h?.(r.fullPath)}),!he&&xg(x,`newFolder`,t)&&i(()=>void _s(null)),!he&&xg(x,`terminal`,t)&&i(()=>void bh(J)),!he&&xg(x,`properties`,t)&&i(()=>void gh(n.length>0?n:J?[J]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[ho,it,hs,_s,J,S,pn,m,h,ec,gs,so,he,Ss,vs,H,sn,x,o,tc]);let nc=bn?.running?Q.jsx(dy,{confirmLabel:bn.permanent?L(`delete`):L(`move`),message:bn.blocked?L(`programs_are_using_target_close_them_and_try_again`,{programs:vC(bn.programs),target:bn.paths.length===1?L(`this_item`):L(`count_items`,{count:bn.paths.length})}):L(`programs_are_using_target_continue`,{programs:vC(bn.programs),target:bn.paths.length===1?L(`this_item`):L(`count_items`,{count:bn.paths.length})}),onCancel:()=>Ts(!1),onConfirm:bn.blocked?void 0:()=>Ts(!0),programs:bn.programs??[]}):bn?Q.jsx(ey,{confirmLabel:bn.permanent?L(`delete`):L(`move`),danger:bn.permanent,message:bn.permanent?L(`permanently_delete_target_this_cannot_be_undone`,{target:bn.paths.length===1?L(`this_item`):L(`count_items`,{count:bn.paths.length})}):L(`move_target_to_the_recycle_bin`,{target:bn.paths.length===1?L(`this_item`):L(`count_items`,{count:bn.paths.length})}),onCancel:()=>Ts(!1),onConfirm:()=>Ts(!0),open:!0,title:bn.permanent?L(`delete_permanently`):L(`move_to_the_recycle_bin`)}):null,Y=q.useMemo(()=>{if(!e||sn.size===0)return null;let t=ho.find(e=>sn.has(e));return t?H.find(e=>e.entry.fullPath===t)?.entry??null:null},[ho,e,H,sn]),rc=q.useMemo(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:ro(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:L(`type`),value:L(`folder`)},{label:L(`location`),value:e.parent??`—`},{label:L(`path`),value:e.path},{label:L(`size`),value:xt(t)},{label:L(`items`),value:tn(L,n,`k_1_item`,`count_items`)},{label:L(`modified`),value:`—`},{label:L(`created`),value:`—`},{label:L(`attributes`),value:`—`}]}},[e,L]),ic=q.useMemo(()=>{if(!Y||!e)return null;let t=Y.isDirectory?e.folderSizes[Y.name]:void 0,n=e.tags[Y.name]??[],r=Y.name.lastIndexOf(`.`),i=r>0&&r<Y.name.length-1?Y.name.slice(r+1).toUpperCase():`—`;return{name:Y.name,path:Y.fullPath,isDirectory:Y.isDirectory,size:Y.size,modified:Y.modified,created:Y.created,fields:[{label:L(`type`),value:S_(Y.name,Y.isDirectory,Y.linkTarget,L)},...Y.isDirectory&&e.repositories?.includes(Y.name)?[{label:L(`git`),value:L(`git_repository`)}]:[],...Y.isEncrypted?[{label:L(`encryption`),value:L(`password_required`)}]:[],{label:L(`extension`),value:Y.isDirectory?`—`:i},{label:L(`location`),value:e.path},{label:L(`full_path`),value:Y.fullPath},{label:L(`size`),value:Y.isDirectory?t===void 0?`—`:xt(t):xt(Y.size)},...Y.isDirectory?[{label:L(`items`),value:`${e.counts[Y.name]??`—`}`}]:[],{label:L(`modified`),value:b(Y.modified),time:Y.modified},{label:L(`created`),value:b(Y.created),time:Y.created},{label:L(`link_status`),value:Y.linkTarget==null?Y.linkCount>1?L(`hard_link`):`—`:Y.linkValid?`ok`:L(`broken`)},...Y.linkTarget?[{label:L(`target`),value:Y.linkTarget}]:[],...Y.linkCount>1?[{label:L(`links`),value:String(Y.linkCount)}]:[],{label:L(`attributes`),value:[Y.isHidden?L(`hidden`):``,Y.isSystem?L(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:L(`tags`),value:n.join(`, `)}]:[]]}},[e,Y,L]),ac=pn?.paths.length===1?pn.paths[0]:null,oc=ac?H.find(e=>e.entry.fullPath===ac)?.entry:void 0,sc=oc?{path:oc.fullPath,isDirectory:oc.isDirectory}:null,cc=q.useMemo(()=>{let e=new Map(H.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(pn?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[pn,H]),lc=ic??rc,uc=q.useRef(ue);uc.current=ue,q.useEffect(()=>{uc.current?.(lc)},[ue,lc]);let dc=le&&lc&&Q.jsx(b6,{info:lc,onWidth:rr,onWidthCommit:ir,platform:ee,selectionNote:sn.size>1?tn(L,sn.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ce,videoAutoplay:N,width:tr}),fc=t=>{let n=t.entry.fullPath;return Q.jsx(tw,{busy:pg(it,n),current:cr&&n===r.currentPath,dim:cr&&t.ranges===null,height:vi,iconSize:a.iconSize,listPreviews:s,innerRef:st,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:us,onOpen:is,onRenameCancel:bs,onRenameChange:ys,onRenameCommit:xs,onSelect:Eo,onTagEdit:as,onToggle:ts,openOnSingleClick:y,renaming:Sn?.path===n?{value:Sn.value}:null,row:t,selected:sn.has(n),showCheckboxes:v,showTarget:ur,template:fr,visible:lr},`row:${t.key}`)};return n&&!e?Q.jsx(_T,{children:Q.jsx(aC,{error:n,t:L})}):!e&&!t?Q.jsx(hT,{children:Q.jsx(gT,{children:L(`nothing_selected`)})}):gi===`grid`?Q.jsxs(uw,{onPointerDown:P,children:[Q.jsxs(dw,{children:[Q.jsxs(p,{ref:Ct,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||ns()},onContextMenu:e=>us(e),onDragOver:cs,onDragStart:ss,onDrop:ls,onScroll:e=>{let t=e.currentTarget;fe?.(t),Sa(t)},children:[H.length>0&&(v||d)&&Q.jsxs(tt,{children:[v&&Q.jsxs(Q.Fragment,{children:[Q.jsx(i,{$checked:!xe&&vo,$partial:!xe&&yo,"aria-label":L(vo?`select_none`:`select_all`),disabled:xe,onClick:e=>{e.stopPropagation(),So()},title:L(vo?`select_none`:`select_all`),type:`button`,children:vo?Q.jsx(Et,{size:10}):yo?Q.jsx(ht,{}):null}),Q.jsx(`span`,{children:L(vo?`select_none`:`select_all`)})]}),d&&Q.jsx(pb,{descending:a.sortDescending,onChange:u,onToggle:()=>u(a.sort),options:fb,sort:a.sort})]}),hi?Q.jsx(rn,{$size:a.gridSize,children:Q.jsx(CC,{size:a.gridSize})}):Q.jsxs(`div`,{ref:ha,children:[Q.jsx(hw,{"aria-hidden":`true`,style:{height:ya.top}}),Q.jsx(EC,{busyPaths:it,counts:e?.counts,currentPath:cr?r.currentPath:null,groups:ya.parts,gridSize:a.gridSize,innerRef:st,onContextMenu:us,onOpen:m,onOpenFile:h,onRenameCancel:bs,onRenameChange:ys,onRenameCommit:xs,onSelect:Eo,onToggle:ts,onTogglePaths:xe?void 0:Co,openOnSingleClick:y,renaming:Sn,searching:cr,selected:sn,showCheckboxes:v,showTarget:ur,textTiles:!de&&!io}),Q.jsx(hw,{"aria-hidden":`true`,style:{height:Math.max(0,ya.total-ya.top-ya.height)}})]}),!t&&!mi&&e&&H.length===0&&(n?Q.jsx(_T,{children:Q.jsx(aC,{error:n,t:L})}):Q.jsx(mT,{children:Q.jsx(gT,{children:cr&&r.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`)})})),pe]}),pn&&Q.jsx(ev,{canPaste:ar,directory:J,archiveCapabilities:e?.archive,platform:ee,allowCompression:!0,menu:pn,onAddToTray:A,onAddFavorite:j,onRemoveFavorite:M,favoritePaths:te,onExtractArchive:ne,onExtractArchiveEntries:re,onOpenAsArchive:ie,onAddToStartMenu:ae,onArchiveCreated:fs,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:ds,onGitCommit:yn,onClose:rs,onCompressTo:(e,t)=>_n({paths:e,name:t}),onCopy:hs,onCreateFile:e=>void _s(e),onCreateFolder:e=>void _s(null,e),onDelete:Ss,onOpen:m,onOpenFile:h,onPaste:gs,onRefresh:ds,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&vs(t)},shortcuts:x,target:sc,targets:cc}),ps,ms,nc]}),dc]}):Q.jsxs(uw,{onPointerDown:P,children:[Q.jsxs(dw,{children:[Q.jsxs(fw,{"data-scrollbar":`none`,onScroll:e=>{ft.current&&ft.current.scrollLeft!==e.currentTarget.scrollLeft&&(ft.current.scrollLeft=e.currentTarget.scrollLeft)},ref:dt,style:{gridTemplateColumns:fr},children:[Q.jsxs(aw,{ref:mr,children:[v&&Q.jsx(i,{$checked:!xe&&vo,$partial:!xe&&yo,"aria-label":L(vo?`select_none`:`select_all`),disabled:xe,onClick:e=>{e.stopPropagation(),So()},title:L(vo?`select_none`:`select_all`),type:`button`,children:vo?Q.jsx(Et,{size:10}):yo?Q.jsx(ht,{}):null}),Q.jsxs(pw,{onClick:()=>u(`name`),type:`button`,children:[L(`name`),tC(a,`name`)]}),Q.jsx(sw,{"aria-label":L(`resize_column`),onDoubleClick:()=>lr[0]&&vr(lr[0].id),onPointerDown:gr,role:`separator`})]}),lr.map((e,t)=>Q.jsxs(ow,{children:[Q.jsxs(pw,{onClick:()=>u(e.id),type:`button`,children:[L(e.label),tC(a,e.id)]}),t<lr.length-1&&Q.jsx(sw,{"aria-label":L(`resize_column`),onDoubleClick:()=>vr(e.id),onPointerDown:e=>_r(e,t),role:`separator`})]},e.id))]}),Q.jsxs(mw,{onClick:e=>{e.target===e.currentTarget&&ns()},onContextMenu:e=>us(e),onDragOver:cs,onDragStart:ss,onDrop:ls,onScroll:e=>{let t=e.currentTarget;dt.current&&dt.current.scrollLeft!==t.scrollLeft&&(dt.current.scrollLeft=t.scrollLeft),mt.current=t,pt.current===0&&(pt.current=requestAnimationFrame(()=>{pt.current=0;let e=mt.current;if(!e||e!==ft.current)return;let t=R.current;_t(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:ft,children:[hi?Q.jsx(xC,{template:fr,columns:lr.length}):Q.jsxs(Q.Fragment,{children:[ia>0&&Q.jsx(`div`,{style:{height:U?ca(ia):ia*vi}}),U?Array.from({length:Math.max(0,aa-ia)},(e,t)=>{let n=ia+t,r=U.items[n];return r?r.kind===`header`?Q.jsx(TC,{items:r.items,label:r.label,onTogglePaths:xe?void 0:Co,selected:sn,showCheckboxes:v},r.key):fc(r.row):Q.jsx(SC,{height:vi},`pending:${n}`)}):sa.map(fc),la>0&&Array.from({length:la},(e,t)=>Q.jsx(SC,{height:vi},`pending:${t}`)),aa<ta&&Q.jsx(`div`,{style:{height:U?ca(ta)-ca(aa):(Ci-aa)*vi}})]}),!t&&!mi&&e&&H.length===0&&(n?Q.jsx(_T,{children:Q.jsx(aC,{error:n,t:L})}):Q.jsx(hT,{children:Q.jsx(gT,{children:cr&&r.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`)})}))]}),ao.mounted&&K.length>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(ve,{$open:ao.expanded,onDoubleClick:nn.reset,onPointerDown:nn.onPointerDown,onPointerMove:nn.onPointerMove,onPointerUp:nn.onPointerUp,title:L(`drag_to_resize_double_click_to_reset`)}),Q.jsxs(Ce,{$dragging:nn.dragging,$open:ao.expanded,"data-preview-strip":``,"data-strip-dragging":nn.dragging?``:void 0,"data-strip-motion":ao.animating?``:void 0,onPointerEnter:()=>{bt.current=!0},onPointerLeave:()=>{bt.current=!1},onTransitionEnd:ao.onTransitionEnd,style:{height:ao.expanded?nn.height:0},children:[Q.jsxs(D,{children:[v&&!xe&&so.length>0&&Q.jsx(i,{$checked:po,$partial:mo,"aria-label":L(po?`select_none`:`select_all`),disabled:xe,onClick:e=>{e.stopPropagation(),po?(lt.current=null,Co(so,!1)):xo(`previews`)},title:L(po?`select_none`:`select_all`),type:`button`,children:po?Q.jsx(Et,{size:10}):mo?Q.jsx(ht,{}):null}),L(`preview`),Q.jsx(at,{children:oo>an?`${co.length} / ${oo}`:oo})]}),Q.jsx(p,{ref:wt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||ns()},onContextMenu:e=>us(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||on(e=>e<oo?Math.min(oo,e+pS):e)},children:Q.jsx(EC,{busyPaths:it,counts:e?.counts,currentPath:cr?r.currentPath:null,groups:lo,gridSize:a.gridSize,onContextMenu:us,onOpen:m,onOpenFile:h,onSelect:es,onToggle:ts,onTogglePaths:xe?void 0:Co,openOnSingleClick:y,searching:cr,selected:sn,showCheckboxes:v,showTarget:ur,textTiles:!1})})]})]}),en&&e&&Q.jsx(gx,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>f?.(en.entry.name,e,t),onClose:()=>z(null),tags:e.tags[en.entry.name]??[],x:en.x,y:en.y}),pn&&Q.jsx(ev,{canPaste:ar,directory:J,archiveCapabilities:e?.archive,platform:ee,allowCompression:!0,menu:pn,onAddToTray:A,onAddFavorite:j,onRemoveFavorite:M,favoritePaths:te,onExtractArchive:ne,onExtractArchiveEntries:re,onOpenAsArchive:ie,onAddToStartMenu:ae,onArchiveCreated:fs,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:ds,onGitCommit:yn,onClose:rs,onCompressTo:(e,t)=>_n({paths:e,name:t}),onCopy:hs,onCreateFile:e=>void _s(e),onCreateFolder:e=>void _s(null,e),onDelete:Ss,onOpen:m,onOpenExternally:_,onOpenFile:h,onSelectEntry:g,onPaste:gs,onRefresh:ds,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&vs(t)},shortcuts:x,target:sc,targets:cc}),ps,ms,nc]}),dc]})}function tC(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function nC(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function rC(e,t){return e(t===`extract`?`extracting_in_place`:t===`move`?`moving`:`deleting`)}function iC(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);if(t===`extract`)return e(`this_archive_is_being_extracted_in_place_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function aC({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return Q.jsxs(vT,{role:`alert`,children:[Q.jsx(yT,{children:t(`could_not_open_this_folder`)}),Q.jsx(bT,{children:n.trim()}),i.length>0&&Q.jsx(xT,{children:i})]})}function oC(e,t,n,r,i){switch(e){case`type`:return S_(t.name,t.isDirectory,t.linkTarget,i);case`size`:return yC(t,n);case`modified`:return b(t.modified);case`created`:return b(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function sC(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function cC(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(sC(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function lC(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function uC(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function dC(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(sC(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${uC(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${uC(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function fC(e,t){return`${e(`git_changes_inside`)}
${dC(e,t)}`}function pC({name:e,ranges:t}){if(!t||t.length===0)return Q.jsx(Q.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push(Q.jsx(pT,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),Q.jsx(Q.Fragment,{children:n})}var mC=new Map;function hC(e){let t=mC.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},mC.set(e,t)}return t}function gC(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function _C(e,t,n){let r=hC(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function vC(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function yC(e,t){if(!e.isDirectory)return xt(e.size);let n=t[e.name];return n===void 0?`—`:xt(n)}function bC({entry:e,size:t=18,preview:n=!1}){let r=W(),i=q.useRef(null),[a,o]=q.useState(!1),s=t>32||_s(e.fullPath)?`0px`:`250px`;q.useEffect(()=>{if(a)return;let e=i.current;if(e){if(!(`IntersectionObserver`in window))o(!0);else return function(e,t,n){return _C(e,e=>{e&&t()},n)}(e,()=>o(!0),s)}},[a,s]);let c=ys(a?e.fullPath:null,e.isDirectory,t>32),l=xs(e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null),u=n&&!e.isDirectory&&hp(e.name),d=lc(u&&a?e.fullPath:null,Math.min(256,Math.max(48,Math.ceil(t*2))),e.modified,+!a),[f,p]=q.useState(null),m=u&&d!==null&&f!==d?d:null;return Q.jsxs(nw,{$size:t,ref:i,children:[m?Q.jsx(rw,{alt:``,decoding:`async`,onError:()=>p(m),src:m}):e.iconSource?.startsWith(`icon:`)?Q.jsx(b_,{name:e.iconSource.slice(5),size:t}):l?Q.jsx(`img`,{alt:``,height:t,src:l,width:t}):c?Q.jsx(`img`,{alt:``,height:t,src:c,width:t}):e.isDirectory?Q.jsx(fa,{size:t}):Q.jsx(b_,{name:y_(e.name),size:t}),e.isEncrypted&&Q.jsx(iw,{title:r(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:Q.jsx(bt,{size:Math.max(8,Math.round(t*.52))})})]})}function xC({template:e,columns:t}){return Q.jsx(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>Q.jsxs(gw,{style:{gridTemplateColumns:e},children:[Q.jsxs(xw,{children:[Q.jsx(vw,{style:{flexShrink:0,height:18,width:18}}),Q.jsx(vw,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>Q.jsx(vw,{style:{width:t%2==0?44:92}},t))]},r))})}function SC({height:e}){return Q.jsxs(_w,{style:{height:e},children:[Q.jsx(vw,{style:{flexShrink:0,height:18,width:18}}),Q.jsx(vw,{style:{width:`34%`}})]})}function CC({size:e}){return Q.jsx(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>Q.jsxs(se,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[Q.jsx(G,{children:Q.jsx(vw,{style:{height:e,width:e}})}),Q.jsx(me,{children:Q.jsx(vw,{style:{height:9,width:`${t}%`}})})]},n))})}var wC=q.memo(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:u,openOnSingleClick:d,textTiles:f,renaming:p,onRenameChange:m,onRenameCommit:g,onRenameCancel:_,onSelect:v,onToggle:y,onContextMenu:b,onOpen:x,onOpenFile:S}){let C=W(),w=m_(),T=!I(e.entry.fullPath)&&!e.entry.isDirectory&&hp(e.entry.name),E=f&&!e.entry.isDirectory&&!T&&!t&&!p&&function(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||f2.has(e.slice(t+1).toLowerCase())}(e.entry.name),D=T||E,O=q.useRef(null),[k,A]=q.useState(!1),[ee,j]=q.useState(!1);q.useEffect(()=>{let e=O.current;if(!e)return;if(!(`IntersectionObserver`in window)){A(!0),j(D);return}let t=_C(e,A,`300px`),n=D?_C(e,j,`0px`):null;return D||j(!1),()=>{t(),n?.()}},[D]);let M=lc(T&&k?e.entry.fullPath:null,192,e.entry.modified,+!ee),te=d2(E&&k?e.entry.fullPath:null,e.entry.modified,+!ee),ne=te?m2(te):``,[ie,ae]=q.useState(null),[oe,ce]=q.useState(null);q.useEffect(()=>{k||(ae(null),ce(null))},[k]);let N=T?M:null,le=N!==null&&ie!==N&&oe===N,ue=e.entry.fullPath,P=n=>{t||(e.entry.isDirectory?x(ue,wg(n)):S?.(ue,wg(n)))};return Q.jsxs(se,{$busy:t!==null,$current:n,$dim:r,$image:le,$selected:c,onClick:e=>{v(e,ue),d&&P(e)},onContextMenu:e=>b(e,ue),onDoubleClick:e=>{d||P(e)},ref:e=>{O.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":ue,draggable:!p&&!t,children:[u&&Q.jsx(cw,{$checked:c,onClick:e=>{e.stopPropagation(),y(ue)},onDoubleClick:e=>e.stopPropagation(),title:C(c?`deselect`:`select`),type:`button`,children:c&&Q.jsx(Et,{size:10})}),Q.jsxs(G,{children:[N!==null&&ie!==N&&Q.jsx(re,{$shown:le,alt:``,decoding:`async`,onError:()=>ae(N),onLoad:()=>ce(N),src:N}),!le&&ne.length>0&&Q.jsx(Ct,{children:ne}),!le&&ne.length===0&&Q.jsx(dt,{children:e.place&&w.useIcons?Q.jsx(t8,{place:e.place,size:i}):Q.jsx(bC,{entry:e.entry,size:i})}),e.git&&Q.jsx(tT,{code:e.git,mark:!0,title:e.entry.isDirectory?fC(C,e.git):dC(C,e.git)}),e.repository&&Q.jsx(ww,{title:C(`git_repository`),children:Q.jsx(pi,{size:9})})]}),Q.jsxs(lw,{children:[p?Q.jsx(ew,{onCancel:()=>_?.(),onChange:e=>m?.(e),onCommit:()=>g?.(),value:p.value}):Q.jsx(en,{$broken:e.entry.linkValid===!1,children:Q.jsx(pC,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&Q.jsxs(lr,{tone:`amber`,title:C(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[Q.jsx(bt,{size:9}),C(`encrypted`)]}),t&&Q.jsxs(lr,{gap:4,tone:`danger`,title:iC(C,t),children:[Q.jsx(Cw,{}),rC(C,t)]}),Q.jsx(ri,{enabled:k,path:ue}),e.cut&&Q.jsxs(aT,{tone:`accent`,title:C(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[Q.jsx(ut,{size:9}),C(`cut`)]}),Q.jsx(l,{children:e.entry.isDirectory?a===void 0?S_(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C):C(`type_count_items`,{type:S_(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),count:a}):C(`type_size`,{type:S_(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),size:xt(e.entry.size)})}),o&&e.entry.linkTarget&&Q.jsxs(sT,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[Q.jsx(h,{size:9}),Q.jsx(`span`,{children:e.entry.linkTarget})]})]})]})});function TC({label:e,items:t,selected:n,showCheckboxes:r,onTogglePaths:a}){let o=W(),s=t.map(e=>e.entry.fullPath),c=s.length>0&&s.every(e=>n.has(e)),l=!c&&s.some(e=>n.has(e));return Q.jsxs(yw,{children:[r&&a&&s.length>0&&Q.jsx(i,{$checked:c,$partial:l,"aria-label":o(c?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),a(s,!c)},title:o(c?`select_none`:`select_all`),type:`button`,children:c?Q.jsx(Et,{size:10}):l?Q.jsx(ht,{}):null}),o(e),Q.jsx(ya,{children:s.length}),Q.jsx(S,{})]})}function EC({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:a,searching:o,currentPath:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,textTiles:f,renaming:p,onSelect:m,onToggle:h,onTogglePaths:g,onContextMenu:_,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:C,onRenameCancel:w}){let T=W();return Q.jsx(Q.Fragment,{children:t.map(t=>{let E=t.items.map(e=>e.entry.fullPath),D=E.filter(e=>l.has(e)).length,O=E.length>0&&D===E.length,k=D>0&&!O,A=t.total!==void 0&&t.items.length<t.total;return Q.jsxs(v,{children:[t.headerShown!==!1&&Q.jsxs(yt,{children:[u&&g&&!A&&E.length>0&&Q.jsx(i,{$checked:O,$partial:k,"aria-label":T(O?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),g(E,!O)},title:T(O?`select_none`:`select_all`),type:`button`,children:O?Q.jsx(Et,{size:10}):k?Q.jsx(ht,{}):null}),T(t.label),Q.jsx(ya,{children:t.total??t.items.length}),Q.jsx(S,{})]}),Q.jsx(rn,{$size:n,children:t.items.map(t=>Q.jsx(wC,{busy:pg(e,t.entry.fullPath),current:o&&t.entry.fullPath===s,dim:o&&t.ranges===null,iconSize:j(n),innerRef:c,itemCount:r?.[t.entry.name],onContextMenu:_,onOpen:y,onOpenFile:b,onSelect:m,onToggle:h,openOnSingleClick:d,onRenameCancel:w,onRenameChange:x,onRenameCommit:C,renaming:p?.path===t.entry.fullPath?p:null,row:t,selected:l.has(t.entry.fullPath),showCheckboxes:u,showTarget:a,textTiles:f},t.key))})]},t.id)})})}function ew({value:e,onChange:t,onCommit:n,onCancel:r}){let i=q.useRef(null);return q.useEffect(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),Q.jsx(oT,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var tw=q.memo(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,listPreviews:l,height:u,template:d,visible:f,folderSizes:p,counts:m,tagColors:g,innerRef:_,renaming:v,onSelect:y,onToggle:b,onContextMenu:x,onOpen:S,onTagEdit:C,onRenameChange:w,onRenameCommit:T,onRenameCancel:E}){let D=W(),O=m_(),k=e.entry.fullPath,A=q.useRef(null),[ee,j]=q.useState(!1);q.useEffect(()=>{let e=A.current;if(e){if(!(`IntersectionObserver`in window))j(!0);else return _C(e,j,`300px`)}},[]);let M=q.useCallback(e=>{A.current=e,n&&_&&(_.current=e)},[n,_]);return Q.jsxs(bw,{$busy:t!==null,$current:n,$dim:r,$height:u,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{y(n,k),s&&!t&&S(e.entry,n)},onContextMenu:e=>x(e,k),onDoubleClick:n=>{!s&&!t&&S(e.entry,n)},ref:M,style:{gridTemplateColumns:d},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":k,draggable:!v&&!t,children:[Q.jsxs(xw,{children:[a&&Q.jsx(Tr,{$checked:i,onClick:e=>{e.stopPropagation(),b(k)},onDoubleClick:e=>e.stopPropagation(),title:D(i?`deselect`:`select`),type:`button`,children:i&&Q.jsx(Et,{size:10})}),e.place&&O.useIcons?Q.jsx(nw,{children:Q.jsx(t8,{place:e.place,size:c})}):Q.jsx(bC,{entry:e.entry,preview:l,size:c}),v?Q.jsx(ew,{onCancel:E,onChange:w,onCommit:T,value:v.value}):Q.jsx(Sw,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:Q.jsx(pC,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&Q.jsxs(lr,{tone:`amber`,title:D(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[Q.jsx(bt,{size:9}),D(`encrypted`)]}),t&&Q.jsxs(lr,{gap:4,tone:`danger`,title:iC(D,t),children:[Q.jsx(Cw,{}),rC(D,t)]}),Q.jsx(ri,{enabled:ee,path:k}),e.git&&Q.jsx(tT,{code:e.git,title:e.entry.isDirectory?fC(D,e.git):dC(D,e.git)}),e.repository&&Q.jsxs(lr,{tone:`violet`,title:D(`git_repository`),children:[Q.jsx(pi,{size:9}),D(`git`)]}),e.cut&&Q.jsxs(aT,{tone:`accent`,title:D(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[Q.jsx(ut,{size:9}),D(`cut`)]}),o&&e.entry.linkTarget&&Q.jsxs(sT,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[Q.jsx(h,{size:9}),Q.jsx(`span`,{children:e.entry.linkTarget})]})]}),f.map(t=>Q.jsx(cT,{children:t.id===`tags`?Q.jsx(lT,{onClick:t=>{t.stopPropagation(),C(e.entry,t.clientX,t.clientY)},title:D(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map((e,t)=>{let n=g?.[e]??`#64748b`;return Q.jsx(uT,{$color:n,$ink:hx(n),children:e},`${e}:${t}`)}):Q.jsx(dT,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?Q.jsx(fT,{children:D(`broken`)}):t.id===`modified`?Q.jsx(n1,{value:e.entry.modified}):t.id===`created`?Q.jsx(n1,{value:e.entry.created}):oC(t.id,e.entry,p,m,D)},t.id))]})}),nw=V.span`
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
`,rw=V.img`
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: var(--radius-sm);
`,iw=V.span`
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
`,aw=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,ow=V.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,sw=V.span`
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
`,cw=V(Tr)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,lw=V(me)`
    user-select: none;
`,uw=V.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,dw=V.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,fw=V.div`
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
`,pw=V.button`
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
`,mw=V.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,hw=V.div`
    flex: none;
`,gw=V.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,_w=V.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,vw=V.span`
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
`,yw=V(yt)`
    height: ${SS}px;
    margin: 0;
    padding: 0 12px;
    box-sizing: border-box;
    flex-shrink: 0;
`,bw=V.div`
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
`,xw=V.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Sw=V.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Cw(){return Q.jsx(Ci,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var ww=V.span`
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
`;function Tw(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Ew(e){return`color-mix(in srgb, ${Tw(e)} 62%, var(--text-primary))`}function eT(e,t){return`color-mix(in srgb, ${Tw(e)} ${t}%, transparent)`}function tT({code:e,title:t,mark:n=!1}){let r=n?iT:rT;return Q.jsx(nT,{$mark:n,title:t,children:cC(e).map(t=>Q.jsx(r,{$tone:lC(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var nT=V.span`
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
`,rT=V.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>eT(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>eT(e,12)};
    color: ${({$tone:e})=>Ew(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,iT=V.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>eT(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>eT(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Ew(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,aT=V(lr)`
    opacity: 0.85;
`,oT=V.input`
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
`,sT=V.span`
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
`,cT=V.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,lT=V.button`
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
`,uT=V.span`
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
`,dT=V.span`
    color: var(--text-muted);
    font-size: 11px;
`,fT=V.span`
    color: #fca5a5;
`,pT=V.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,mT=V.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,hT=V.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,gT=V.p`
    font-size: 13px;
    color: var(--text-muted);
`,_T=V.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,vT=V.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    ${tr}
    width: fit-content;
    max-width: min(560px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 22px 20px;
    border-color: rgba(248, 113, 113, 0.28);
    text-align: center;
    cursor: text;
    user-select: text;
`,yT=V.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,bT=V.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,xT=V.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`,ST=50,CT=160;function wT({git:e}){let t=W(),n=q.useRef(null),r=q.useRef(null),i=q.useRef(0),a=q.useRef(!1),[o,s]=q.useState(!1),[c,l]=q.useState(null),[u,d]=q.useState([]),[f,p]=q.useState(!1),[m,h]=q.useState(!1),[g,_]=q.useState(null),v=e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`,y=e.detached?t(`git_detached`):e.branch||t(`git`),b=q.useCallback(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await C1(e,n,ST);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),x=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,b(e.root,0,!0))},S=q.useCallback(()=>s(!1),[]),C=q.useCallback(()=>{f&&!a.current&&b(e.root,u.length,!1)},[u.length,e.root,f,b]);xn(n,S,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),q.useEffect(()=>{s(!1)},[e.root]),q.useEffect(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&C()},[o,u.length,f,m,C]);let w=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return Q.jsxs(Q.Fragment,{children:[Q.jsxs(rE,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?S():x(),ref:n,title:[y,w,e.changed>0?tn(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[Q.jsx(pi,{size:11}),Q.jsx(iE,{children:y}),v===`synced`&&Q.jsx(oE,{$state:`synced`,title:t(`git_synced`),children:Q.jsx(Et,{size:9})}),v===`pending`&&Q.jsxs(Q.Fragment,{children:[e.ahead>0&&Q.jsxs(oE,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&Q.jsxs(oE,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&Q.jsx(aE,{title:t(`git_no_upstream`)}),e.changed>0&&Q.jsx(sE,{children:e.changed})]}),o&&c&&u0.createPortal(Q.jsxs(cE,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[Q.jsxs(lE,{children:[Q.jsxs(_r,{children:[Q.jsx(pi,{size:12}),t(`git`)]}),Q.jsx(fr,{"aria-label":t(`close`),onClick:S,title:t(`close`),type:`button`,children:Q.jsx(_n,{size:10})})]}),Q.jsx(uE,{title:e.root,children:e.root}),Q.jsxs(dE,{children:[Q.jsxs(fE,{title:y,children:[Q.jsx(pi,{size:10}),y]}),e.upstream&&Q.jsxs(pE,{children:[`→ `,e.upstream]}),Q.jsxs(mE,{$state:v,children:[v===`synced`&&Q.jsx(Et,{size:9}),w]})]}),e.changed>0&&Q.jsxs(hE,{children:[Q.jsx(gE,{}),tn(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),Q.jsxs(_E,{children:[t(`commits`),u.length>0&&Q.jsxs(vE,{children:[u.length,f?`+`:``]})]}),Q.jsxs(yE,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-CT&&C()},ref:r,children:[u.length===0&&!g&&Q.jsx(nD,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>Q.jsx(TT,{commit:e},e.hash)),m&&u.length>0&&Q.jsx(aD,{children:t(`git_loading_commits`)}),g&&Q.jsxs(rD,{children:[Q.jsx(`span`,{children:g}),Q.jsx(iD,{onClick:()=>void b(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function TT({commit:e}){let t=(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean),n=t.slice(0,2);return Q.jsxs(bE,{children:[Q.jsxs(xE,{children:[Q.jsx(SE,{title:e.hash,children:e.short}),Q.jsx(CE,{title:e.subject,children:e.subject})]}),Q.jsxs(wE,{children:[Q.jsx(`span`,{children:e.author}),Q.jsx(TE,{children:`·`}),Q.jsx(n1,{value:Date.parse(e.date)}),n.length>0&&Q.jsxs(EE,{children:[n.map(e=>Q.jsx(eD,{title:e,children:e},e)),t.length>n.length&&Q.jsxs(tD,{children:[`+`,t.length-n.length]})]})]})]})}function ET(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function eE(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var tE=`#58c982`,nE=`#e7b341`,rE=V.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?eE(tE,50):eE(nE,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?eE(tE,10):eE(nE,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>ET(e===`synced`?tE:nE)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?eE(tE,70):eE(nE,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,iE=V.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,aE=V.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${ET(nE)};
`,oE=V.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>ET(e===`synced`?tE:nE)};
`,sE=V.span`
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
`,cE=V(fi)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,lE=V(bi)`
    gap: 10px;
    padding: 10px 12px;
`,uE=V.div`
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
`,dE=V.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,fE=V.span`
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
`,pE=V.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mE=V.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?eE(tE,50):eE(nE,55)};
    background: ${({$state:e})=>e===`synced`?eE(tE,10):eE(nE,12)};
    color: ${({$state:e})=>ET(e===`synced`?tE:nE)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,hE=V.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,gE=V.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,_E=V.div`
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
`,vE=V.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,yE=V(or)`
    flex: 1;
    padding: 0 6px;
`,bE=V.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,xE=V.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,SE=V.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,CE=V.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wE=V.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,TE=V.span`
    opacity: 0.6;
`,EE=V.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,eD=V.span`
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
`,tD=V.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,nD=V.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,rD=V.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,iD=V.button`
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
`,aD=V.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,oD=1500,sD=40;function cD(){let e=W(),t=q.useRef(null),[n,r]=q.useState(null),[i,a]=q.useState(!1),[o,s]=q.useState(null);q.useEffect(()=>{let e=!0,t=()=>{document.hidden||ep().then(t=>{e&&r(t)},()=>{e&&r(null)})};t();let n=window.setInterval(t,oD);return document.addEventListener(`visibilitychange`,t),()=>{e=!1,window.clearInterval(n),document.removeEventListener(`visibilitychange`,t)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;q.useEffect(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=q.useCallback(()=>a(!1),[]);return xn(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:Q.jsxs(Q.Fragment,{children:[Q.jsxs(fD,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[Q.jsx(pD,{$busy:f.length>0,children:Q.jsx(ue,{size:11})}),Q.jsx(mD,{children:h>9?`9+`:h})]}),i&&o&&u0.createPortal(Q.jsxs(hD,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[Q.jsxs(bi,{children:[Q.jsxs(_r,{children:[Q.jsx(ue,{size:12}),e(`background_tasks`),Q.jsx(di,{filled:!0,tone:`count`,children:h})]}),Q.jsx(fr,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:Q.jsx(_n,{size:10})})]}),Q.jsxs(or,{$gap:`8px`,$padding:`10px 12px 12px`,children:[Q.jsx(lD,{busy:!0,glyph:Q.jsx(bD,{}),label:e(`walking_now`),paths:f,tone:`active`}),Q.jsx(lD,{glyph:Q.jsx(fa,{size:11}),label:e(`this_folder_queue`),paths:u}),Q.jsx(lD,{glyph:Q.jsx(fa,{size:11}),label:e(`other_folders_queue`),paths:d}),Q.jsx(lD,{glyph:Q.jsx(ue,{size:11}),label:e(`encryption`),paths:l}),m===0&&Q.jsx(lD,{glyph:Q.jsx(ne,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&Q.jsx(TD,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function lD({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:Q.jsxs(gD,{children:[Q.jsxs(_D,{children:[Q.jsxs(vD,{$active:r===`active`,children:[n,e]}),Q.jsx(yD,{filled:!0,tone:r===`muted`?`muted`:`count`,children:t.length})]}),t.slice(0,sD).map(e=>Q.jsx(uD,{busy:i,path:e},e)),t.length>sD&&Q.jsxs(wD,{children:[`+`,t.length-sD]})]})}function uD({path:e,busy:t=!1}){let{name:n,parent:r}=function(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}(e);return Q.jsxs(xD,{$busy:t,title:e,children:[Q.jsx(SD,{children:n}),r&&Q.jsx(CD,{children:r})]})}var dD=nt`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,fD=V.button`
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
`,pD=V.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,mD=V.span`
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
`,hD=V(fi)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
`,gD=V.section`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 9px 10px;
    ${va}
`,_D=V.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,vD=V(mr)`
    display: flex;
    align-items: center;
    gap: 6px;
    ${({$active:e})=>e&&`color: var(--accent-primary);`}

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,yD=V(di)`
    margin-left: auto;
`,bD=V.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${dD} 1.35s ease-in-out infinite;
`,xD=V.div`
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
`,SD=V.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,CD=V.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wD=V.span`
    padding: 4px 6px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,TD=V.p`
    padding: 18px 10px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,ED={},eO=!1,tO=new Set;async function nO(){let e=await l7(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};ED=t;for(let e of tO)e()}function rO(e){return eO||(eO=!0,nO().catch(()=>void 0),R.on(e=>{e.type===`share.peers`&&nO().catch(()=>void 0)})),tO.add(e),()=>{tO.delete(e)}}var iO=()=>ED;function aO(){return q.useSyncExternalStore(rO,iO)}var oO=[];function sO(){return q.useSyncExternalStore(ou,au,au)?.sshConnections??oO}var cO={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},lO=`yafm://`,uO={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function dO(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)&&!t.startsWith(`yafm://ssh/`)}function fO(e){return`${lO}${e===`home`?`overview`:e}`}function pO(e){return dO(e)?uO[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function mO(e){let t=e.trim();if(t.length===0)return null;if(!dO(t))return t;let n=uO[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?fO(n):null}function hO({location:e,size:n=13}){switch(pO(e)){case`home`:return Q.jsx(no,{size:n});case`settings`:return Q.jsx(xi,{size:n});case`recycle`:return Q.jsx(t,{size:n});case`gallery`:return Q.jsx(fa,{size:n});default:return I(e)?Q.jsx(hn,{size:n}):s(e)?Q.jsx(ot,{size:n}):Q.jsx(fa,{size:n})}}function gO(e){return ro(e)}function _O(){let e=W(),t=aO(),r=sO();return i=>{let a=pO(i);return a?e(cO[a]):n(i,t)??fn(i,r)??gO(i)}}var vO=null,yO=!1,bO=Promise.resolve();function xO(e,t){return R.available?(vO={visible:e,state:t},yO?bO:(yO=!0,bO=(async()=>{try{for(;vO;){let e=vO;vO=null;try{await R.request(`tray.sync`,e)}catch{}}}finally{yO=!1}})())):Promise.resolve()}function SO(){return bO}async function CO(){if(!R.available)return null;try{let e=await R.request(`tray.visible`);return typeof e?.ok==`boolean`?e.ok:null}catch{return null}}async function wO(){R.available&&await R.request(`tray.ready`)}function TO(e){return R.available?R.on(t=>{let n=t;n.type===`tray.state`&&n.data!==null&&typeof n.data==`object`&&e(n.data)}):()=>void 0}async function EO(e){R.available&&await R.request(`tray.action`,e)}async function ek(e){R.available&&await R.request(`tray.resize`,{height:e})}function tk({destination:e,count:t,extractable:n=!0,inPlace:r,inPlaceAvailable:i=!1,nested:a,onCancel:o,onExtract:s}){let c=W(),l=q.useRef(null),[u,d]=q.useState(e),f=n&&i,[p,m]=q.useState(f&&r),[h,g]=q.useState(n&&a);sv({onCancel:o,initialFocus:l,stopOtherKeys:!1}),q.useEffect(()=>{l.current?.select()},[]);let _=u.trim(),v=()=>{n&&_.length!==0&&s({destination:_,deleteAfter:f&&p,inPlace:f&&p,nested:n&&h})};return u0.createPortal(Q.jsx(rv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:Q.jsxs(nk,{role:`dialog`,"aria-modal":`true`,children:[Q.jsx(av,{children:c(`extract_archive`)}),t>1&&Q.jsx(uk,{children:c(`the_destination_is_used_for_every_selected_archive`)}),Q.jsxs(rk,{children:[Q.jsx(ik,{children:c(`destination`)}),Q.jsxs(ak,{children:[Q.jsx(ok,{onChange:e=>d(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),v())},ref:l,spellCheck:!1,value:u}),Q.jsx(fk,{onClick:()=>void h1(_).then(e=>{e&&d(e)}),type:`button`,children:c(`choose_folder`)})]})]}),f&&Q.jsxs(sk,{children:[Q.jsx(`input`,{checked:p,onChange:e=>m(e.target.checked),type:`checkbox`}),Q.jsxs(ck,{children:[Q.jsx(`span`,{children:c(`free_the_archive_s_space_while_extracting`)}),Q.jsx(lk,{children:c(`the_archive_is_removed_and_only_zip_and_plain_tar_on_the_same_drive_can_give_its_space_up_while_extracting_anything_else_is_extracted_and_then_deleted`)})]})]}),n&&Q.jsxs(sk,{children:[Q.jsx(`input`,{checked:h,onChange:e=>g(e.target.checked),type:`checkbox`}),Q.jsxs(ck,{children:[Q.jsx(`span`,{children:c(`also_unpack_the_archives_inside`)}),Q.jsx(lk,{children:c(`unpacks_the_archives_that_came_out_of_this_one_each_into_a_folder_beside_itself_one_level_only`)})]})]}),Q.jsxs(dk,{children:[Q.jsx(fk,{onClick:o,type:`button`,children:c(`cancel`)}),Q.jsx(pk,{disabled:!n||_.length===0,onClick:v,type:`button`,children:c(`extract`)})]})]})}),document.body)}var nk=V(iv)`
    width: min(520px, 100%);
    padding: 18px;
`,rk=V.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,ik=V.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,ak=V.div`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 8px;
`,ok=V(mn)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,sk=V.label`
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
`,ck=V.span`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
`,lk=V.span`
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,uk=V.p`
    margin: 0 0 12px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,dk=V(ov)`
    margin-top: 18px;
`,fk=V(ar)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,pk=V(wn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function mk({settings:e,theme:t,bounds:n=null}){let r=e?.backgroundSource??null,i=r?.startsWith(`url:`)?r.slice(4):Ee(r)?r:null,a=r?.startsWith(`file:`)?r.slice(5):null,o=uc(a),s=r?.startsWith(`builtin:`)?nr(r,t):i??o,c=i===null?a===null?r!==null&&si(r):A(a):A(i.split(/[?#]/)[0]);if(!r||!s)return null;let l=e?.backgroundBlur??du().backgroundBlur,u=e?.backgroundSaturation??du().backgroundSaturation,d=e?.backgroundBrightness??du().backgroundBrightness;return Q.jsx(xr,{blur:l,bounds:n,brightness:d,saturation:u,url:s,video:c})}function hk({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=W(),s=q.useRef(null),[c,l]=q.useState(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return sv({onCancel:i,initialFocus:s}),q.useEffect(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),u0.createPortal(Q.jsx(rv,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:Q.jsxs(yk,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsx(av,{children:o(`protected_folder`)}),Q.jsx(bk,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),Q.jsx(xk,{children:t.map(e=>Q.jsxs(Sk,{children:[Q.jsx(Ck,{children:e.path}),Q.jsx(wk,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),Q.jsx(Tk,{children:gk(o,u,r??!1)}),Q.jsx(Ek,{children:_k(o,u)}),Q.jsx(eA,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),Q.jsxs(ov,{children:[Q.jsx(ar,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),Q.jsx(tA,{disabled:c>0,onClick:a,type:`button`,children:c>0?vk(o,u,c):vk(o,u,0)})]})]})}),document.body)}function gk(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function _k(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function vk(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var yk=V(iv)`
    width: min(560px, 100%);
`,bk=V.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,xk=V.div`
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
`,Sk=V.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Ck=V.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,wk=V.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Tk=V.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Ek=V.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,eA=V.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,tA=V(ra)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function nA(){let e=W(),[t,n]=q.useState(null),r=q.useRef(null),i=q.useRef(null);q.useEffect(()=>(y1(e=>new Promise(t=>{r.current=t,n(e)})),()=>y1(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return sv({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:u0.createPortal(Q.jsx(rv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:Q.jsxs(rA,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsx(av,{children:e(`notice`)}),Q.jsx(iA,{children:t}),Q.jsx(ov,{children:Q.jsx(ar,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var rA=V(iv)`
    width: min(440px, 100%);
`,iA=V.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function aA({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=W(),a=q.useRef(null),o=q.useRef(null),[s,c]=q.useState(null);return q.useLayoutEffect(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),q.useLayoutEffect(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),q.useEffect(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),Q.jsxs(Q.Fragment,{children:[Q.jsx(`span`,{ref:a,style:{display:`none`}}),s&&u0.createPortal(Q.jsxs(oA,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(_b).map(n=>Q.jsx(sA,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:_b[n](16)},n)),Q.jsx(sA,{onClick:async()=>{let e=await g1(H);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:Q.jsx(ao,{size:13})}),r&&Q.jsx(sA,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:Q.jsx(_n,{size:12})})]}),document.body)]})}var oA=V.div`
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
    ${Sa}
    transform-origin: top left;
`,sA=V.button`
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
`,cA=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function lA({request:e}){let t=W(),n=q.useRef(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=q.useState(`general`),[s,c]=q.useState(e.items[0]),[l,u]=q.useState(s.name),[d,f]=q.useState(vA(s,`ReadOnly`)),[p,m]=q.useState(vA(s,`Hidden`)),[h,g]=q.useState(vA(s,`Archive`)),[_,v]=q.useState(s.unixModeValue??0),[y,b]=q.useState(!1),[x,S]=q.useState(null),[C,w]=q.useState(null),[T,E]=q.useState(!1),D=q.useRef(!1),[O,k]=q.useState(null),[A,ee]=q.useState(0),[j,M]=q.useState(``),[te,ne]=q.useState([]),[re,ie]=q.useState({}),[ae,oe]=q.useState(!1),[se,ce]=q.useState(!1),[N,le]=q.useState(!1),ue=q.useRef(!1),P=r&&!s.error,de=r&&!s.directory&&!s.error,F=P&&l.trim()!==s.name,fe=P&&i&&(d!==vA(s,`ReadOnly`)||p!==vA(s,`Hidden`)||!s.directory&&h!==vA(s,`Archive`)),I=P&&!i&&_!==(s.unixModeValue??0),pe=P&&!i&&(I||ae&&s.directory),me=O!==null&&!function(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}(te,O.tags),he=O!==null&&A!==O.rating,ge=O!==null&&j!==(O.comment??``),_e=O!==null&&!function(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}(re,O.colors),ve=me||he||ge||_e,ye=F||fe||pe||ve,be=e=>{c(e),u(e.name),f(vA(e,`ReadOnly`)),m(vA(e,`Hidden`)),g(vA(e,`Archive`)),v(e.unixModeValue??0)},xe=async()=>{if(!ye||y)return!0;b(!0),S(null);try{let e=s.path;if(F){let n=await lh(e,l.trim());if(!n.ok)return S(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(fe||pe){let n=await ym({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?h:void 0,unixMode:i?void 0:_,recursive:!i&&s.directory?ae:void 0});if(!n.ok)return S(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(be(n.info),e=n.info.path)}if(ve){if(!await xm({path:e,tags:me?te:void 0,rating:he?A:void 0,comment:ge?j:void 0,colors:_e?re:void 0}))return S(t(`could_not_change_the_properties`)),!1;k({tags:[...te],rating:A,comment:j.length>0?j:null,editable:!0,allTags:(O?.allTags??[]).map(e=>({...e,color:re[e.name]??e.color})),colors:{...re}})}if(F&&!fe&&!I){let t=await _m(e);t&&be(t)}return!0}finally{b(!1)}},Se=()=>gm(),Ce=async()=>{await xe()&&Se()};q.useEffect(()=>{a===`hashes`&&!D.current&&de&&(D.current=!0,E(!0),vm(s.path).then(e=>w(e),()=>w({items:[]})).finally(()=>E(!1)))},[a,de,s.path]),q.useEffect(()=>{a===`details`&&!ue.current&&r&&(ue.current=!0,bm(s.path).then(e=>{e&&(k(e),ee(e.rating),M(e.comment??``),ne(e.tags),ie(e.colors))},()=>void 0))},[a,r,s.path]);let we=async()=>{let e=await _m(s.path);e&&be(e)},Te=async e=>{if(le(!1),!P)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=ro(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await wu(n,r,i)?(c(e=>({...e,iconSource:i})),fs()):S(t(`could_not_change_the_properties`))};return sv({onCancel:gm,initialFocus:n}),u0.createPortal(Q.jsx(rv,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&Se()},children:Q.jsxs(bA,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[Q.jsx(xA,{children:r?Q.jsxs(Q.Fragment,{children:[Q.jsx(CA,{disabled:!P,onClick:()=>le(e=>!e),title:P?t(`change_icon`):void 0,type:`button`,children:Q.jsx(_A,{info:s})}),N&&Q.jsx(aA,{allowDefault:!0,onClose:()=>le(!1),onPick:e=>void Te(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),Q.jsxs(wA,{children:[Q.jsx(EA,{"aria-label":t(`name`),disabled:!P,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Ce()},spellCheck:!1,value:l}),Q.jsx(ej,{children:S_(s.name,s.directory,s.linkTarget,t)})]})]}):Q.jsxs(Q.Fragment,{children:[Q.jsx(CA,{children:Q.jsx(fa,{size:30})}),Q.jsxs(wA,{children:[Q.jsx(TA,{children:t(`count_items`,{count:e.items.length})}),Q.jsx(ej,{children:t(`selection`)})]})]})}),Q.jsx(tj,{}),r&&Q.jsxs(nj,{role:`tablist`,children:[Q.jsx(rj,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),Q.jsx(rj,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),de&&Q.jsx(rj,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&Q.jsx(rj,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),Q.jsxs(ij,{children:[r?s.error?Q.jsx(SM,{children:s.error}):a===`general`?Q.jsx(uA,{info:s,readOnly:d,hidden:p,archive:h,windows:i,editable:P,onRefresh:()=>void we(),onReadOnly:f,onHidden:m,onArchive:g}):a===`details`?Q.jsx(dA,{info:s,editable:P&&O!==null,allTags:O?.allTags??[],tags:te,colors:re,rating:A,comment:j,onTags:ne,onColors:ie,onRating:ee,onComment:M}):a===`hashes`?Q.jsx(fA,{hashes:C,hashing:T}):Q.jsx(pA,{info:s,mode:_,recursive:ae,advanced:se,onAdvanced:ce,onRecursive:oe,onChange:v}):Q.jsx(vM,{children:e.items.map(e=>Q.jsxs(yM,{children:[Q.jsx(bM,{title:e.path,children:e.name}),Q.jsx(xM,{children:e.error?e.error:e.directory?t(`folder`):xt(e.size)})]},e.path))}),x&&Q.jsx(SM,{children:x})]}),Q.jsx(tj,{}),Q.jsxs(CM,{children:[i&&Q.jsx(TM,{onClick:()=>void _h(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),Q.jsx(wM,{}),Q.jsx(EM,{disabled:y,onClick:()=>void Ce(),ref:n,type:`button`,children:t(`ok`)}),Q.jsx(EM,{disabled:y,onClick:Se,type:`button`,children:t(`cancel`)}),Q.jsx(EM,{disabled:y||!ye,onClick:()=>void xe(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function uA({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:l}){let u=W(),d=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),f=Math.max(0,e.volumeTotal-e.volumeFree),p=e.volumeTotal>0?f/e.volumeTotal:0;return Q.jsxs(oj,{children:[Q.jsxs(sj,{children:[Q.jsx(cj,{children:u(`general`)}),Q.jsx(lj,{onClick:o,title:u(`refresh`),type:`button`,children:Q.jsx(z,{size:12})})]}),Q.jsxs(aj,{children:[Q.jsx(hA,{label:u(`type`),value:S_(e.name,e.directory,e.linkTarget,u)}),Q.jsx(hA,{label:u(`location`),value:d,wrap:!0}),Q.jsx(hA,{label:u(`size`),value:e.size>0?u(`bytes_in_parentheses`,{size:xt(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&Q.jsx(hA,{label:u(`items`),value:u(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&Q.jsx(hA,{label:u(`size_on_disk`),value:xt(e.sizeOnDisk)}),e.fileSystem&&Q.jsx(hA,{label:u(`filesystem`),value:e.fileSystem}),e.mountPoint&&Q.jsx(hA,{label:u(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&Q.jsx(hA,{label:u(`mount_source`),value:e.mountSource,wrap:!0}),i?Q.jsx(hA,{label:u(`attributes`),value:Q.jsxs(sM,{children:[Q.jsx(gA,{checked:t,disabled:!a,label:u(`read_only`),onChange:s}),Q.jsx(gA,{checked:n,disabled:!a,label:u(`hidden`),onChange:c}),!e.directory&&Q.jsx(gA,{checked:r,disabled:!a,label:u(`archive`),onChange:l})]})}):Q.jsx(hA,{label:u(`attributes`),value:e.attributes.map(e=>yA(u,e)).join(`, `)||`—`}),Q.jsx(hA,{label:u(`created`),value:Q.jsx(mA,{value:e.created})}),Q.jsx(hA,{label:u(`modified`),value:Q.jsx(mA,{value:e.modified})}),Q.jsx(hA,{label:u(`accessed`),value:Q.jsx(mA,{value:e.accessed})})]}),e.volumeTotal>0&&Q.jsxs(dj,{children:[Q.jsxs(fj,{children:[Q.jsx(`span`,{children:u(`free_space`)}),Q.jsxs(`span`,{children:[xt(e.volumeFree),` / `,xt(e.volumeTotal)]})]}),Q.jsx(mi,{height:6,radius:3,ratio:Math.round(p*100)/100,tone:te(p),track:`var(--bg-input)`}),Q.jsxs(pj,{children:[Math.round((1-p)*100),`%`]})]})]})}function dA({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=W(),[f,p]=q.useState(``),[m,h]=q.useState(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return Q.jsxs(oj,{children:[Q.jsx(sj,{children:Q.jsx(cj,{children:d(`details`)})}),Q.jsxs(aj,{children:[Q.jsx(hA,{label:d(`type`),value:S_(e.name,e.directory,e.linkTarget,d)}),Q.jsx(hA,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&Q.jsx(hA,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&Q.jsx(hA,{label:d(`permissions`),value:Q.jsx(lM,{children:e.unixMode})})]}),Q.jsxs(mj,{children:[Q.jsx(hj,{children:d(`tags`)}),_.length>0&&Q.jsx(_j,{children:_.map(e=>{let n=g(e),i=r.includes(e);return Q.jsxs(vj,{children:[Q.jsx(x8,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),Q.jsxs(yj,{$color:n,$ink:hx(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&Q.jsx(Et,{size:10}),Q.jsx(`span`,{children:e})]})]},e)})}),Q.jsxs(gj,{children:[Q.jsx(x8,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),Q.jsx(bj,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),Q.jsxs(xj,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[Q.jsx(ao,{size:11}),d(`add`)]})]})]}),Q.jsxs(mj,{children:[Q.jsx(hj,{children:d(`rating`)}),Q.jsx(Sj,{children:[1,2,3,4,5].map(e=>Q.jsx(Cj,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:Q.jsx(Ti,{size:16})},e))})]}),Q.jsxs(mj,{children:[Q.jsx(hj,{children:d(`comment`)}),Q.jsx(wj,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function fA({hashes:e,hashing:t}){let n=W(),[r,i]=q.useState(``);if(t||!e)return Q.jsxs(uM,{children:[n(`calculating`),`…`]});if(e.error)return Q.jsx(SM,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return Q.jsxs(`div`,{children:[Q.jsx(aj,{children:a.map(e=>Q.jsx(hA,{label:e.name,value:Q.jsxs(dM,{children:[Q.jsx(fM,{children:e.value}),Q.jsx(pM,{onClick:()=>void r0(e.value),title:n(`copy`),type:`button`,children:Q.jsx(un,{size:11})})]}),wrap:!0},e.name))}),Q.jsxs(mM,{children:[Q.jsx(hM,{children:n(`paste_a_hash_to_compare`)}),Q.jsx(gM,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&Q.jsx(_M,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function pA({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=W(),c=q.useMemo(()=>cA.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>cA.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=cA.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return Q.jsxs(oj,{children:[Q.jsx(sj,{children:Q.jsx(cj,{children:s(`permissions`)})}),Q.jsxs(aj,{children:[Q.jsx(hA,{label:s(`permissions`),value:Q.jsx(lM,{children:c})}),e.owner&&Q.jsx(hA,{label:s(`owner`),value:e.owner}),e.group&&Q.jsx(hA,{label:s(`group`),value:e.group})]}),Q.jsxs(mj,{children:[Q.jsx(hj,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>Q.jsxs(Tj,{children:[Q.jsx(Ej,{children:s(e)}),Q.jsx(eM,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>Q.jsx(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),Q.jsxs(mj,{children:[Q.jsxs(tM,{onClick:()=>i(!r),type:`button`,children:[Q.jsx(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&Q.jsxs(nM,{children:[Q.jsx(iM,{}),Q.jsx(iM,{children:s(`read`)}),Q.jsx(iM,{children:s(`write`)}),Q.jsx(iM,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>Q.jsxs(rM,{children:[Q.jsx(iM,{children:s(e)}),cA.filter(t=>t.group===e).map(e=>Q.jsx(iM,{children:Q.jsx(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&Q.jsx(mj,{children:Q.jsx(gA,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function mA({value:e}){let t=q.useSyncExternalStore(e1,t1),n=b(e),r=ai(e,t);return Q.jsxs(`span`,{children:[n,r!==n&&Q.jsxs(uj,{children:[` · `,r]})]})}function hA({label:e,value:t,wrap:n=!1}){return Q.jsxs(Q.Fragment,{children:[Q.jsx(aM,{children:e}),Q.jsx(oM,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function gA({checked:e,disabled:t=!1,label:n,onChange:r}){return Q.jsxs(cM,{$disabled:t,children:[Q.jsx(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function _A({info:e}){let t=e.iconSource,n=xs(t?.startsWith(`file:`)?t.slice(5):null),r=ys(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?Q.jsx(b_,{name:t.slice(5),size:30}):n?Q.jsx(SA,{alt:``,src:n}):r?Q.jsx(SA,{alt:``,src:r}):e.directory?Q.jsx(fa,{size:30}):Q.jsx(li,{size:30})}function vA(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function yA(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var bA=V(iv)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,xA=V.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,SA=V.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,CA=V.button`    display: grid;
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
`,wA=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,TA=V.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,EA=V(e)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,ej=V.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tj=V.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,nj=V.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,rj=V.button`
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
`,ij=V.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,aj=V.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,oj=V.div`
    display: flex;
    flex-direction: column;
`,sj=V.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,cj=V.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,lj=V.button`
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
`,uj=V.span`
    color: var(--text-muted);
`,dj=V.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,fj=V.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,pj=V.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,mj=V.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,hj=V.div`
    color: var(--text-muted);
    font-size: 11px;
`,gj=V.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,_j=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,vj=V.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,yj=V.button`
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
`,bj=V(e)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,xj=V(oa)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,Sj=V.div`
    display: flex;
    gap: 2px;
`,Cj=V.button`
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
`,wj=V.textarea`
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
`,Tj=V.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Ej=V.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,eM=V.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,tM=V.button`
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
`,nM=V.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,rM=V.div`
    display: contents;
`,iM=V.div`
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
`,aM=V.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,oM=V.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,sM=V.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,cM=V.label`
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
`,lM=V.span`
    font-family: var(--font-mono);
`,uM=V.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,dM=V.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,fM=V.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,pM=V.button`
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
`,mM=V.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,hM=V.span`
    color: var(--text-muted);
    font-size: 11px;
`,gM=V(e)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,_M=V.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,vM=V.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,yM=V.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,bM=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xM=V.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,SM=V.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,CM=V(ov)`
    align-items: center;
    padding: 10px 14px;
`,wM=V.div`
    flex: 1;
`,TM=V.button`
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
`,EM=V(ar)`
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
`;function eN(e){let t=e.sourceModified>0&&e.targetModified>0,n=e.sourceCreated>0&&e.targetCreated>0,r=t&&e.sourceModified===e.targetModified;return{sourceNewer:t&&e.sourceModified>e.targetModified,targetNewer:t&&e.targetModified>e.sourceModified,identical:!e.samePath&&!e.directory&&r&&e.sourceSize===e.targetSize,sourceCreatedNewer:n&&e.sourceCreated>e.targetCreated,targetCreatedNewer:n&&e.targetCreated>e.sourceCreated}}var tN=`yafm.conflicts.last`;function nN(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function rN({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=W(),c=(r?nN(f1(tN)):null)??nN(n),[l,u]=q.useState(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=q.useRef(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return sv({onCancel:()=>i(null),initialFocus:d}),u0.createPortal(Q.jsx(rv,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:Q.jsxs(aN,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[Q.jsxs(oN,{children:[Q.jsx(sN,{children:a??s(`copy_conflicts`)}),Q.jsx(cN,{children:o??Q.jsxs(Q.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&Q.jsxs(mN,{children:[Q.jsx(hN,{children:s(`apply_to_all`)}),Q.jsx(TN,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),Q.jsx(TN,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),Q.jsx(TN,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),Q.jsx(lN,{children:e.map(e=>{let t=l[e.source],n=eN(e);return Q.jsxs(uN,{children:[Q.jsxs(dN,{children:[Q.jsxs(fN,{title:e.source,children:[Q.jsx(iN,{directory:e.directory,path:e.source}),Q.jsx(gN,{children:e.name}),n.sourceNewer&&Q.jsx(vN,{children:s(`newer`)})]}),Q.jsx(pN,{children:`→`}),Q.jsxs(fN,{title:e.destination,children:[Q.jsx(iN,{directory:e.directory,path:e.destination}),Q.jsx(gN,{children:e.name}),n.targetNewer&&Q.jsx(vN,{children:s(`newer`)})]}),e.samePath?Q.jsx(yN,{children:s(`this_is_the_same_path`)}):n.identical&&Q.jsx(_N,{children:s(`identical_files`)})]}),Q.jsxs(bN,{children:[Q.jsx(`span`,{}),Q.jsx(xN,{children:s(`source`)}),Q.jsx(xN,{children:s(`destination`)}),Q.jsx(SN,{children:s(`modified`)}),Q.jsx(CN,{$new:n.sourceNewer,children:b(e.sourceModified)}),Q.jsx(CN,{$new:n.targetNewer,children:e.targetModified>0?b(e.targetModified):`—`}),Q.jsx(SN,{children:s(`created`)}),Q.jsx(CN,{$new:n.sourceCreatedNewer,children:b(e.sourceCreated)}),Q.jsx(CN,{$new:n.targetCreatedNewer,children:e.targetCreated>0?b(e.targetCreated):`—`}),!e.directory&&Q.jsxs(Q.Fragment,{children:[Q.jsx(SN,{children:s(`size`)}),Q.jsx(CN,{$new:e.sourceSize>e.targetSize,children:xt(e.sourceSize)}),Q.jsx(CN,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?xt(e.targetSize):`—`})]})]}),Q.jsxs(wN,{children:[Q.jsx(TN,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),Q.jsx(TN,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),Q.jsx(TN,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&Q.jsxs(EN,{children:[Q.jsx(eP,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),Q.jsx(tP,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&Q.jsx(yN,{children:s(`replace_the_whole_folder`)})]},e.source)})}),Q.jsxs(nP,{children:[Q.jsx(rP,{}),Q.jsx(iP,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),Q.jsx(aP,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];p1(tN,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function iN({path:e,directory:t}){let n=ys(e??null,t);return n?Q.jsx(`img`,{alt:``,height:22,src:n,width:22}):t?Q.jsx(fa,{size:22}):Q.jsx(li,{size:22})}var aN=V(iv)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,oN=V.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,sN=V.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,cN=V.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,lN=V.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,uN=V.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,dN=V.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,fN=V.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,pN=V.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,mN=V.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,hN=V.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,gN=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_N=V.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: #4ade80;
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;
`,vN=V.span`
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
`,yN=V.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,bN=V.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,xN=V.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,SN=V.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,CN=V.span`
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
`,wN=V.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,TN=V.button`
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
`,EN=V.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,eP=V(e)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,tP=V(oa)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,nP=V(ov)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,rP=V.div`
    flex: 1;
`,iP=V(ar)`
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
`,aP=V(iP)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function oP(){let e=W(),[t,n]=q.useState(null);q.useEffect(()=>Si(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&R.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return Q.jsx(ey,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function sP(){let e=W(),[t,n]=q.useState(null),[r,i]=q.useState(``),[a,o]=q.useState([]),s=q.useRef(null),c=q.useRef(null),l=q.useRef(0);q.useEffect(()=>(b1((e,t)=>new Promise(r=>{let a=++l.current;s.current=r,i(``),o([]),n({archive:e,wrong:t}),J().then(e=>{l.current===a&&o(e.passwords)},()=>void 0)})),()=>b1(null)),[]);let u=e=>{l.current++;let t=s.current;s.current=null,n(null),o([]),t?.(e)};if(sv({onCancel:()=>u(null),initialFocus:c,open:t!==null,stopOtherKeys:!1}),!t)return null;let d=()=>{r.length>0&&u(r)};return u0.createPortal(Q.jsx(rv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&u(null)},children:Q.jsxs(cP,{role:`dialog`,"aria-modal":`true`,children:[Q.jsx(av,{children:e(`archive_password`)}),Q.jsx(lP,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),Q.jsx(uP,{title:t.archive,children:t.archive}),Q.jsx(dP,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),d()):e.key===`Escape`&&(e.preventDefault(),u(null))},ref:c,spellCheck:!1,type:`password`,value:r}),a.length>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(fP,{children:e(`saved_passwords_click_to_fill`)}),Q.jsx(pP,{children:a.map(t=>Q.jsxs(mP,{"aria-label":e(`fill_saved_password`),onClick:()=>{i(t.password),c.current?.focus()},title:t.password,type:`button`,children:[Q.jsx(bt,{size:11}),Q.jsxs(hP,{children:[Q.jsx(gP,{children:Array.from(t.password)[0]??``}),Q.jsx(_P,{children:`•`.repeat(8)})]})]},t.password))})]}),Q.jsxs(vP,{children:[Q.jsx(ar,{onClick:()=>u(null),type:`button`,children:e(`cancel`)}),Q.jsx(wn,{disabled:r.length===0,onClick:d,type:`button`,children:e(`ok`)})]})]})}),document.body)}var cP=V(iv)`
    width: min(430px, 100%);
`,lP=V.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,uP=V.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dP=V(mn)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,fP=V.div`
    margin: 12px 0 6px;
    color: var(--text-muted);
    font-size: 10px;
`,pP=V.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 112px;
    overflow: auto;
`,mP=V.button`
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
`,hP=V.span`
    display: inline-flex;
    align-items: baseline;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,gP=V.span`
    color: var(--text-primary);
`,_P=V.span`
    color: var(--text-muted);
    letter-spacing: 0.08em;
`,vP=V(ov)`
    margin-top: 16px;
`,yP=null,bP=null;function xP(e){yP=e}function SP(e){bP=e}function CP(e){return yP?yP(e):Promise.resolve(null)}function wP(e){return bP?bP(e):Promise.resolve(!1)}function TP(e){let t=e.host?.trim()??``,n=e.username?.trim()??``;return`${n?`${n}@${t}`:t}${e.port&&e.port!==22?`:${e.port}`:``}`}function EP(e){return e.name?.trim()||TP(e)}var eF={authentication_failed:`Authentication failed. Check the username and password and try again.`,invalid_passphrase:`The passphrase did not unlock the private key. Try again.`,host_key_changed_message:`The host key for {host}:{port} has changed.
New key ({algorithm}): {fingerprint}
Previously trusted: {expected}
Forget the saved host key from the connection menu before connecting again.`,ssh_key_error:`The private key file could not be read: {error}`,ssh_public_key_selected:`That is a public key (.pub). Choose the matching private key without the .pub extension; the public key belongs on the server in ~/.ssh/authorized_keys.`,ssh_system_failed:`System SSH could not connect: {error}`,ssh_connection_failed:`Could not connect to the SSH server: {error}`,ssh_connection_not_found:`That SSH connection no longer exists.`,ssh_unavailable:`SSH connections need the desktop app.`,ssh_invalid_connection:`The SSH connection settings are not valid: {error}`},tF=((e,t)=>function(e,t){return t?e.replace(/\{(\w+)\}/g,(e,n)=>t[n]===void 0?e:String(t[n])):e}(eF[e]??e,t));async function nF(e,t=tF){let n=t,r=function(e){let t=e.name?.trim(),n=TP(e);return t?`${t} (${n})`:n}(e),i=e.auth===`key`;if(e.client===`system`){try{let t=await e9(e.id,{});if(t.ok)return t.location??null;await $(n(`ssh_system_failed`,{error:t.error?.trim()||t.errorCode||`unknown error`}))}catch(e){await $(n(`ssh_system_failed`,{error:e instanceof Error?e.message:String(e)}))}return null}let a,o,s,c,l=!1,u;for(;;){let t={},d;i?o!==void 0&&(t.passphrase=o):a!==void 0&&(t.password=a),l&&u&&(t.trustHostKey=!0,t.hostKeyFingerprint=u);try{d=await e9(e.id,t)}catch(e){return await $(n(`ssh_connection_failed`,{error:e instanceof Error?e.message:String(e)})),null}if(d.ok)return d.location??null;let f=d.errorCode??``;switch(f){case`password_required`:{let e=await CP({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`auth_failed`:{if(i)return await $(n(`authentication_failed`)),null;a=void 0,s=n(`authentication_failed`);let e=await CP({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`passphrase_required`:{let e=await CP({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`invalid_passphrase`:{o=void 0,c=n(`invalid_passphrase`);let e=await CP({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`host_key_unknown`:{let t=d.hostKeyAlgorithm??``,n=d.hostKeyFingerprint??``;if(!await wP({connectionLabel:r,host:e.host,port:e.port,algorithm:t,fingerprint:n}))return null;l=!0,u=n;break}case`host_key_changed`:return await $(n(`host_key_changed_message`,{host:e.host,port:e.port,algorithm:d.hostKeyAlgorithm??``,fingerprint:d.hostKeyFingerprint??``,expected:d.expectedHostKeyFingerprint??``})),null;case`key_error`:return await $(n(`ssh_key_error`,{error:d.error?.trim()||f})),null;case`public_key_selected`:return await $(n(`ssh_public_key_selected`)),null;case`connection_failed`:return await $(n(`ssh_connection_failed`,{error:d.error?.trim()||f})),null;case`not_found`:return await $(n(`ssh_connection_not_found`)),null;case`unavailable`:return await $(n(`ssh_unavailable`)),null;case`invalid`:return await $(n(`ssh_invalid_connection`,{error:d.error?.trim()||f})),null;default:return await $(d.error?.trim()||n(`ssh_connection_failed`,{error:f})),null}}}function rF(){let e=W(),[t,n]=q.useState(null),[r,i]=q.useState(null),[a,o]=q.useState(``),s=q.useRef(null),c=q.useRef(null),l=q.useRef(null),u=q.useRef(null);q.useEffect(()=>(xP(e=>new Promise(t=>{s.current=t,o(``),n(e)})),SP(e=>new Promise(t=>{c.current=t,i(e)})),()=>{xP(null),SP(null)}),[]);let d=e=>{let t=s.current;s.current=null,n(null),o(``),t?.(e)},f=e=>{let t=c.current;c.current=null,i(null),t?.(e)};if(sv({onCancel:()=>d(null),initialFocus:l,open:t!==null,stopOtherKeys:!1}),sv({onCancel:()=>f(!1),initialFocus:u,open:r!==null}),t){let n=()=>{a.length>0&&d(a)},r=t.kind===`password`;return u0.createPortal(Q.jsx(rv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&d(null)},children:Q.jsxs(iF,{role:`dialog`,"aria-modal":`true`,children:[Q.jsx(av,{children:e(r?`password_prompt`:`passphrase_prompt`)}),Q.jsx(aF,{$error:!!t.error,children:t.error??e(r?`password_prompt_message`:`passphrase_prompt_message`)}),Q.jsx(oF,{title:t.connectionLabel,children:t.connectionLabel}),Q.jsx(sF,{onChange:e=>o(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),d(null))},ref:l,spellCheck:!1,type:`password`,value:a}),Q.jsxs(fF,{children:[Q.jsx(ar,{onClick:()=>d(null),type:`button`,children:e(`cancel`)}),Q.jsx(wn,{disabled:a.length===0,onClick:n,type:`button`,children:e(`ok`)})]})]})}),document.body)}return r?u0.createPortal(Q.jsx(rv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&f(!1)},children:Q.jsxs(iF,{role:`dialog`,"aria-modal":`true`,children:[Q.jsx(av,{children:e(`host_key_title`)}),Q.jsx(aF,{children:e(`host_key_message`,{host:r.host,port:r.port})}),Q.jsx(oF,{title:r.connectionLabel,children:r.connectionLabel}),Q.jsxs(cF,{children:[Q.jsx(lF,{children:e(`host_key_algorithm`)}),Q.jsx(uF,{children:r.algorithm}),Q.jsx(lF,{children:e(`host_key_fingerprint`)}),Q.jsx(dF,{children:r.fingerprint})]}),Q.jsxs(fF,{children:[Q.jsx(ar,{onClick:()=>f(!1),type:`button`,children:e(`cancel`)}),Q.jsx(wn,{onClick:()=>f(!0),ref:u,type:`button`,children:e(`trust_and_connect`)})]})]})}),document.body):null}var iF=V(iv)`
    width: min(460px, 100%);
`,aF=V.p`
    margin: 0 0 8px;
    color: ${({$error:e})=>e?`#fca5a5`:`var(--text-secondary)`};
    font-size: 12px;
    line-height: 1.55;
`,oF=V.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,sF=V(mn)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,cF=V.div`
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
`,lF=V.span`
    color: var(--text-muted);
`,uF=V.span`
    color: var(--text-primary);
    font-family: var(--font-mono);
    overflow-wrap: anywhere;
`,dF=V(uF)`
    font-size: 10px;
    line-height: 1.5;
`,fF=V(ov)`
    margin-top: 16px;
`;function pF({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=W(),v=q.useRef(null),y=c??_(`search_this_folder`);q.useEffect(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return Q.jsxs(mF,{children:[Q.jsx(ie,{}),Q.jsx(hF,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&Q.jsxs(Q.Fragment,{children:[Q.jsx(gF,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&Q.jsx(_F,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:Q.jsx(Et,{size:12})}),Q.jsx(_F,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:Q.jsx(sn,{size:12})}),Q.jsx(_F,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:Q.jsx(sn,{size:12})})]}),Q.jsx(vF,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),Q.jsx(vF,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&Q.jsx(yF,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?Q.jsx(rr,{size:12}):Q.jsx(ia,{size:12})}),Q.jsx(_F,{onClick:h,title:_(`close_search_esc`),type:`button`,children:Q.jsx(_n,{size:12})})]})}var mF=V.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${tr}
    color: var(--text-muted);
    ${it}
`,hF=V.input`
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
`,gF=V.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,_F=V.button`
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
`,vF=V.button`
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
`,yF=V(vF)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function bF(e,t,n,r){if(t<=0||n<=0)return 10;let i=e.right-12,a=e.bottom-10,o=i-t,s=a-n,c=10;for(let t of r)t.right<=t.left||t.bottom<=t.top||o<t.right&&i>t.left&&s<t.bottom&&a>t.top&&(c=Math.max(c,e.bottom-t.top+8));return c}function xF(){let[e,t]=q.useState(!1),[n,r]=q.useState(!1);return q.useEffect(()=>{if(!R.available)return;let e=!1;Sp().then(n=>{e||t(n.rounded===!0)},()=>void 0);let n=R.on(e=>{let t=e;t.type===`window.state`&&typeof t.data?.maximized==`boolean`&&r(t.data.maximized)});return()=>{e=!0,n()}},[]),q.useEffect(()=>{document.documentElement.classList.toggle(`window-rounded`,e)},[e]),e&&!n}function SF({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=W(),s=m_(),[c,l]=q.useState(!1),[u,d]=q.useState(``),[f,p]=q.useState([]),[m,h]=q.useState(0),[g,_]=q.useState(null),[v,y]=q.useState(null),b=aO(),x=sO(),S=q.useRef(null),C=q.useRef(null),w=q.useRef(0),T=gn(e),E=T?b[`${T.deviceId}/${T.shareId}`]??null:null,D=Ei(e),O=D?x.find(e=>e.id===D.connectionId)?.name??null:null;q.useEffect(()=>{c||d(TF(e))},[e,c]),q.useEffect(()=>{r&&r!==w.current&&(w.current=r,d(TF(e)),l(!0))},[r,e]),q.useEffect(()=>{c&&S.current?.select()},[c]),q.useEffect(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let k=()=>{d(TF(e)),l(!0)},A=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};q.useEffect(()=>{if(!c){p([]);return}let e=tI(u);if(!e){p([]);return}let t=new AbortController,n=window.setTimeout(()=>{Cd(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));p(i),h(0)},()=>{t.signal.aborted||p([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[u,c]);let ee=(e,t=!1)=>{l(!1),i(e.path,t)};if(q.useLayoutEffect(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return Q.jsxs(sI,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[Q.jsxs(dI,{children:[Q.jsx(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${TF(t.path)}/`)}else e.key===`Enter`?f.length>0?ee(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):A(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),Q.jsx(cn,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:Q.jsx(_n,{size:12})}),Q.jsx(cn,{$apply:!0,onClick:A,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:Q.jsx(Et,{size:14})})]}),f.length>0&&g&&u0.createPortal(Q.jsx(cI,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>Q.jsxs(lI,{$active:t===m,onClick:t=>ee(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[Q.jsx(e5,{isDirectory:!0,name:e.name,path:e.path,size:14}),Q.jsx(uI,{children:e.name})]},e.path))}),document.body)]});let j=t?[{label:t,path:e,icon:n}]:CF(e,E)??wF(e,O)??eI(e,s.places);return Q.jsxs(Q.Fragment,{children:[Q.jsx(nI,{onClick:k,title:o(`click_to_type_a_path`),children:j.map((t,n)=>Q.jsxs(rI,{$last:n===j.length-1,children:[n>0&&Q.jsx(aI,{children:Q.jsx(sn,{size:9})}),Q.jsxs(oI,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a&&!I(t.path)?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?Q.jsx(iI,{children:Q.jsx(t8,{place:t.place,size:13})}):t.icon&&Q.jsx(iI,{children:t.icon}),t.label]})]},t.path))}),v&&Q.jsx(d0,{items:[{label:o(`open`),icon:Q.jsx(le,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:Q.jsx(ao,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:Q.jsx(un,{size:14}),separatorBefore:!0,onSelect:()=>void r0(v.path)},...!dO(v.path)&&!I(v.path)?[{label:o(`properties`),icon:Q.jsx(xi,{size:14}),onSelect:()=>void gh([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function CF(e,t){let n=gn(e);if(!n)return null;let r=lt(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:Q.jsx(wt,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function wF(e,t){let n=Ei(e);if(!n)return null;let r=P(n.connectionId),i=[{label:t??n.connectionId,path:r,icon:Q.jsx(hn,{size:13})}],a=n.path.split(`/`).filter(Boolean);for(let e=0;e<a.length;e++){let t=`/${a.slice(0,e+1).join(`/`)}`;i.push({label:a[e],path:P(n.connectionId,t)})}return i}function TF(e){return d(e)===`\\`?e.replace(/\\/g,`/`):e}function EF(e){let t=d(e),n=t===`/`?e.split(`/`).filter(e=>e.length>0):e.split(/[\\/]/).filter(e=>e.length>0),r=[];if(t===`/`){let t=e.startsWith(`/`);t&&r.push({label:`/`,path:`/`});let i=t?`/`:``;for(let e of n)i=i===`/`?`/${e}`:i.length===0?e:`${i}/${e}`,r.push({label:e,path:i});return r}let i=``;return n.forEach((e,t)=>{i=t===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`,r.push({label:e,path:i})}),r}function eI(e,t){let n=EF(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>Tt(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function tI(e){if(dO(e)||ln(e)||I(e))return null;let t=d(e)===`/`?e.lastIndexOf(`/`):Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var nI=V.div`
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
`,rI=V.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,iI=V.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,aI=V.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,oI=V.button`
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
`,sI=V.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,cI=V.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${tr}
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
`,lI=V.button`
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
`,uI=V.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dI=V(st)`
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
`,fI={quick:{title:`quick_access`,addOrder:0,defaultOrder:0,defaultView:`grid`,addable:!0,defaultPinned:!0},recent:{title:`recent`,addOrder:1,defaultOrder:2,addable:!0,defaultPinned:!0},frequent:{title:`frequent`,addOrder:2,defaultOrder:1,addable:!0,defaultPinned:!0},drives:{title:`drives`,addLabel:`this_pc`,addOrder:3,defaultOrder:3,addable:!0,defaultPinned:!0},folder:{title:`folder_2`,addOrder:6,addable:!0,defaultPinned:!1,selfFramed:!0,resizable:!0},share:{title:`shared`,addOrder:4,defaultOrder:8,addable:!0,defaultPinned:!1},favorites:{title:`favorites`,addOrder:5,defaultOrder:9,addable:!0,defaultPinned:!1},network:{title:`network`,addOrder:7,defaultOrder:4,addable:!0,defaultPinned:!1},cloud:{title:`cloud`,addOrder:8,defaultOrder:5,addable:!0,defaultPinned:!1},wsl:{title:`wsl`,addOrder:9,defaultOrder:6,platforms:[`windows`],addable:!0,defaultPinned:!1},ssh:{title:`ssh`,addOrder:10,defaultOrder:7,addable:!0,defaultPinned:!1}},pI=fI;function mI(e){return pI[e]??pI.folder}var hI=Object.keys(fI),gI=hI.filter(e=>pI[e].defaultOrder!==void 0).sort((e,t)=>(pI[e].defaultOrder??0)-(pI[t].defaultOrder??0));Object.fromEntries(hI.map(e=>[e,pI[e].title]));var _I=gI.filter(e=>pI[e].defaultPinned),vI=hI.filter(e=>pI[e].addable).sort((e,t)=>(pI[e].addOrder??2**53-1)-(pI[t].addOrder??2**53-1));function yI(e,t){let n=pI[e].platforms;if(!n||t===void 0)return!0;let r=t.toLowerCase();return n.some(e=>e===r)}function bI(e){return hI.filter(t=>yI(t,e))}function xI(e){return gI.filter(t=>yI(t,e))}var SI=[`quick`,`recent`,`frequent`,`drives`,`folder`,`share`,`favorites`];function CI(e,t,n){let r=xI(n),i=function(e){let t=e&&e.length>0?e:SI;return new Set(t.map(e=>bb(e)))}(t),a=r.filter(e=>!i.has(e));if(a.length===0)return[...e];let o=[...e],s=new Set(o.map(e=>bb(e))),c=new Map(r.map((e,t)=>[e,t]));for(let e of a){if(s.has(e))continue;let t=c.get(e)??r.length,n=o.findIndex(e=>{let n=c.get(bb(e));return n!==void 0&&n>t});o.splice(n<0?o.length:n,0,e),s.add(e)}return o}function wI(e,t=``,n){let r=e?.overviewPanels,i=e?.overviewHidden??[],a=r==null?xI(n):CI(r,e?.overviewPanelCatalog,n),o=[...new Set(a)].filter(e=>!i.includes(e)&&function(e){return e.startsWith(`folder:`)||yb(e)?!0:hI.some(t=>t!==`folder`&&(e===t||e.startsWith(`${t}:`)))}(e)&&yI(bb(e),n)),s=e?.overviewTitles??{},c=e?.overviewViews??{},l=e?.overviewIcons??{},u=e?.overviewPinned??function(e){return _I.filter(t=>yI(t,e))}(n);return o.map(n=>{let r=bb(n),i=mI(r);return{id:n,kind:r,path:r===`folder`?yb(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:s[n]??function(e,t){return yb(e)?`home`:t===`folder`?ro(e.slice(7))||e:`${mI(t).title}${function(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}(e)}`}(n,r),view:c[n]===`grid`?`grid`:c[n]===`list`?`list`:i.defaultView??`list`,icon:l[n],pinned:u.includes(n)}})}var TI={onedrive:`OneDrive`,"google-drive":`Google Drive`,dropbox:`Dropbox`,icloud:`iCloud Drive`,nextcloud:`Nextcloud`,owncloud:`ownCloud`,pcloud:`pCloud`,mega:`MEGA`,box:`Box`,wsl:`WSL`,smb:`SMB`,nfs:`NFS`,ssh:`SSH`,webdav:`WebDAV`,afp:`AFP`,seafile:`Seafile`,"synology-drive":`Synology Drive`,"proton-drive":`Proton Drive`,filen:`Filen`,kdrive:`kDrive`,jottacloud:`Jottacloud`,"yandex-disk":`Yandex Disk`,koofr:`Koofr`};function EI(e){return!e.kind||e.kind===`volume`}function eL(e){return e.provider&&TI[e.provider]?TI[e.provider]:e.format?e.format.toUpperCase():e.kind===`wsl`?`WSL`:e.kind===`cloud`?`Cloud`:e.kind===`network`?`Network`:``}function tL({drive:e,size:t=18}){return e.kind===`cloud`?Q.jsx(ea,{size:t}):e.kind===`wsl`?Q.jsx(hn,{size:t}):e.kind===`network`?Q.jsx(wt,{size:t}):Q.jsx(Cr,{size:t})}function nL({value:e,onChange:t,onCommit:n,onCancel:r,maxLength:i=120}){let a=W();return Q.jsxs(rL,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[Q.jsx(`input`,{autoFocus:!0,maxLength:i,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&r()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),Q.jsx(iL,{onClick:r,title:a(`cancel`),type:`button`,children:Q.jsx(_n,{size:11})}),Q.jsx(iL,{$apply:!0,onClick:n,title:a(`rename_volume`),type:`button`,children:Q.jsx(Et,{size:12})})]})}var rL=V.span`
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
`,iL=V.button`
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
`,aL=q.createContext(null);function oL(){let e=q.useContext(aL);if(!e)throw Error(`Overview panel components must be rendered inside OverviewView.`);return e}var sL=V.button`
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
`,cL=V.button`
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
`,lL=V.div`
    position: relative;
    display: inline-flex;
`,uL=V.div`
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
`,dL=V.button`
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
`,fL=V.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,pL=V.section`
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
`,mL=V.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    /* Headers without a trailing action are shorter than one with a clear/open button, which
       would move their panel bodies a few pixels up. Keep every head one height so each row's
       panel cards start on the same line. */
    min-height: 26px;
`,hL=V.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,gL=V.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,_L=V.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,vL=V.input`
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
`,yL=V.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,bL=V.div`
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
`,xL=V.span`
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
`,SL=V.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,CL=V.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,wL=V.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,TL=V.button`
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
`,EL=V.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,eR=V.button`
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
`,tR=V.span`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,nR=V.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,rR=V.span`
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
`,iR=V.span`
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
`,aR=V(CL)`
    color: inherit;
    opacity: 0.8;
`,oR=V.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,sR=V.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,cR=V.button`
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
`,lR=V.button`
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
`,uR=V.button`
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
`,dR=V.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`;function fR({editing:e=!1,renaming:t=!1}={}){return!e&&!t}function pR(e,t){let n=t.local??!0,r=[{label:e(`open`),icon:Q.jsx(le,{size:14}),onSelect:t.onOpen}];return t.onOpenInNewTab&&r.push({label:e(`open_in_new_tab`),icon:Q.jsx(ao,{size:14}),onSelect:t.onOpenInNewTab}),n&&(r.push({label:e(`copy_as_path`),icon:Q.jsx(un,{size:14}),separatorBefore:!0,onSelect:()=>void r0(t.path)}),t.isDirectory&&r.push({label:e(`open_in_terminal`),icon:Q.jsx(hn,{size:14}),onSelect:()=>void bh(t.path)}),t.favorite&&r.push({label:e(t.favorite.active?`remove_from_favorites`:`add_to_favorites`),icon:t.favorite.active?Q.jsx(ga,{size:14}):Q.jsx(yn,{size:14}),onSelect:t.favorite.onSelect})),t.remove&&r.push({label:e(t.remove.label),icon:Q.jsx(_n,{size:14}),onSelect:t.remove.onSelect}),n&&r.push({label:e(t.platform===`windows`?`show_in_explorer`:`show_in_file_manager`),icon:Q.jsx(fa,{size:14}),separatorBefore:!0,onSelect:()=>void Th(t.path)},{label:e(`properties`),icon:Q.jsx(xi,{size:14}),onSelect:()=>void gh([t.path])}),r}var mR=V(p)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,hR=V(Tr)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,gR=V(me)`
    user-select: none;
`;function _R({path:e,mode:t,iconSize:n,gridSize:r,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:c,showCheckboxes:u,visibilityVersion:d}){let f=W(),[p,m]=q.useState(null),[h,g]=q.useState(()=>new Set),[_,y]=q.useState(`name`),[b,x]=q.useState(!1),C=q.useRef(null),w=m_();q.useEffect(()=>{e&&(m(null),Sd(e).then(m,()=>m(null)))},[e,d]),q.useEffect(()=>{if(R.available)return Si(`fs.changed`,t=>{typeof t?.path==`string`&&Tt(t.path,e)&&Sd(e,!1,!1,0,void 0,void 0,!0).then(m,()=>void 0)})},[e]),q.useEffect(()=>g(new Set),[e]);let T=q.useMemo(()=>p?v9(dp(p.entries,{mode:t,iconSize:n,gridSize:r,sort:_,sortDescending:b,columns:[]}),_9,e=>e):[],[p,t,n,r,_,b]),E=q.useMemo(()=>T.flatMap(e=>e.items.map(e=>e.fullPath)),[T]);if(q.useEffect(()=>c?.([...h]),[h,c]),!p)return Q.jsx(dR,{children:f(`reading`)});let D=E.length>0&&h.size>=E.length,O=h.size>0&&!D,k=Math.max(34,n+14),A=(e,t)=>{let n=e.ctrlKey||e.metaKey;g(r=>{if(e.shiftKey&&C.current!==null){let e=E.indexOf(C.current),i=E.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(E[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),C.current=t,e}return C.current=t,new Set([t])})},ee=e=>{C.current=e,g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},M=(e,t)=>{g(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},te=()=>{D?g(new Set):(C.current=E[0]??null,g(new Set(E)))},ne=(e,t)=>{t.isDirectory?a(t.fullPath,wg(e)):s?s(t.fullPath):fd(t.fullPath)},re=e=>{let t=S_(e.name,e.isDirectory,null,f);if(!e.isDirectory)return f(`type_size`,{type:t,size:xt(e.size)});let n=p.counts[e.name];return n===void 0?t:f(`type_count_items`,{type:t,count:n})},ie=e=>{let t=h_(w,e.fullPath),n=h.has(e.fullPath);return Q.jsxs(se,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:n,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>A(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>ne(t,e),title:e.name,children:[u&&Q.jsx(hR,{$checked:n,onClick:t=>{t.stopPropagation(),ee(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:f(n?`deselect`:`select`),type:`button`,children:n&&Q.jsx(Et,{size:10})}),Q.jsx(G,{children:Q.jsx(dt,{children:t&&w.useIcons?Q.jsx(t8,{place:t,size:j(r)}):Q.jsx(e5,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:j(r)})})}),Q.jsxs(gR,{children:[Q.jsx(en,{children:t?.name||e.name}),Q.jsx(l,{children:re(e)})]})]},e.fullPath)},ae=e=>{let t=h_(w,e.fullPath),r=h.has(e.fullPath);return Q.jsxs(TL,{as:`div`,$height:k,$selected:r,"data-path":e.fullPath,onClick:t=>A(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>ne(t,e),title:e.name,children:[u&&Q.jsx(Tr,{$checked:r,onClick:t=>{t.stopPropagation(),ee(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:f(r?`deselect`:`select`),type:`button`,children:r&&Q.jsx(Et,{size:10})}),t&&w.useIcons?Q.jsx(t8,{place:t,size:n}):Q.jsx(e5,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:n}),Q.jsxs(EL,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(CL,{children:re(e)})]})]},e.fullPath)};return Q.jsx(mR,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||g(new Set)},children:p.entries.length===0?Q.jsx(dR,{children:f(`this_folder_is_empty`)}):Q.jsxs(Q.Fragment,{children:[Q.jsxs(tt,{children:[u&&Q.jsxs(Q.Fragment,{children:[Q.jsx(i,{$checked:D,$partial:O,"aria-label":f(D?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),te()},title:f(D?`select_none`:`select_all`),type:`button`,children:D?Q.jsx(Et,{size:10}):O?Q.jsx(ht,{}):null}),Q.jsx(`span`,{children:f(D?`select_none`:`select_all`)})]}),Q.jsx(pb,{descending:b,onChange:y,onToggle:()=>x(e=>!e),options:fb,sort:_})]}),T.map(e=>{let n=e.items.map(e=>e.fullPath),a=n.filter(e=>h.has(e)).length,o=n.length>0&&a===n.length;return Q.jsxs(v,{children:[Q.jsxs(yt,{children:[u&&Q.jsx(i,{$checked:o,$partial:a>0&&!o,"aria-label":f(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),M(n,!o)},title:f(o?`select_none`:`select_all`),type:`button`,children:o?Q.jsx(Et,{size:10}):a>0?Q.jsx(ht,{}):null}),f(e.label),Q.jsx(ya,{children:e.items.length}),Q.jsx(S,{})]}),t===`grid`?Q.jsx(rn,{$size:r,children:e.items.map(ie)}):Q.jsx(wL,{children:e.items.map(ae)})]},e.id)})]})})}var vR=V.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,yR=V.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,bR=V.input`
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
`,xR=V.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${va}
`,SR=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,CR=V.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wR=V(di)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,TR=V.button`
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
`;function ER({panel:e}){let t=W(),{drives:n,selectedPath:r,pickCard:i,onOpen:a,openCardMenu:o}=oL(),s=e.kind,c=n.filter(e=>e.kind===s);return c.length===0?Q.jsx(dR,{children:t(s===`network`?`no_network_locations_are_available`:s===`cloud`?`no_cloud_locations_are_available`:`no_wsl_distributions_are_available`)}):e.view===`grid`?Q.jsx(yL,{children:c.map(e=>Q.jsx(bL,{$plain:!1,$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,wg(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,children:Q.jsxs(rR,{children:[Q.jsx(xL,{children:Q.jsx(tL,{drive:e,size:18})}),Q.jsxs(SL,{children:[Q.jsx(`strong`,{children:Ta(e)}),Q.jsx(aR,{children:eL(e)})]})]})},e.name))}):Q.jsx(wL,{children:c.map(e=>Q.jsx(TL,{$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,wg(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,type:`button`,children:Q.jsxs(rR,{children:[Q.jsx(tL,{drive:e,size:18}),Q.jsxs(EL,{children:[Q.jsx(`strong`,{children:Ta(e)}),Q.jsx(aR,{children:eL(e)})]})]})},e.name))})}function ez(e){try{let e=globalThis.crypto?.randomUUID?.();if(e)return e}catch{}return`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function tz(e){return e.trim().toLowerCase().endsWith(`.pub`)}function nz(e){let t=e.trim().replace(/[\\/]+$/,``);return t.split(/[\\/]/).filter(Boolean).at(-1)??t}function rz(e){let t=e.trim().replace(/[\\/]+$/,``);return/^[a-zA-Z]:[\\/]/.test(t)||t.startsWith(`\\\\`)||t.startsWith(`//`)?t.replace(/\//g,`\\`).toLowerCase():t}function iz(e,t,n){let r=new Set(n.map(e=>e.id)),i=new Map(t.filter(e=>!r.has(e.id)).map(e=>[e.id,e.path]));if(i.size===0)return null;let a=!1,o=e.map(e=>!e.keyId||!i.has(e.keyId)?e:(a=!0,{...e,keyId:null,keyPath:i.get(e.keyId)??e.keyPath}));return a?o:null}var az=[{value:`password`,label:`authentication_password`},{value:`key`,label:`authentication_private_key`}],oz=[{value:`builtin`,label:`ssh_client_builtin`},{value:`system`,label:`ssh_client_system`}];function sz({connection:e,keys:t,onSaveKeys:n,onCancel:r,onSave:i}){let a=W(),o=q.useRef(null),s=q.useRef(e?.id??ez(`ssh`)),c=`__legacy__`,[l,u]=q.useState(e?.name??``),[d,f]=q.useState(e?.host??``),[p,m]=q.useState(String(e?.port??22)),[h,g]=q.useState(e?.username??``),[_,v]=q.useState(e?.client===`system`?`system`:`builtin`),[y,b]=q.useState(e?.auth===`key`?`key`:`password`),[x,S]=q.useState(()=>e?.keyId??(e?.keyPath?c:``)),[C,w]=q.useState(()=>[...t]),[T,E]=q.useState(e?.defaultPath??``),[D,O]=q.useState(!1),[k,A]=q.useState(!1),ee=t.map(e=>`${e.id} ${e.name} ${e.path}`).join(``);q.useEffect(()=>{w([...t])},[ee]),sv({onCancel:()=>{D||r()},initialFocus:o,stopOtherKeys:!1});let j=d.trim(),M=h.trim(),te=p.trim(),ne=/^\d+$/.test(te)?Number(te):NaN,re=Number.isInteger(ne)&&ne>=1&&ne<=65535,ie=_===`system`,ae=C.find(e=>e.id===x),oe=!ie&&y===`key`&&x.length>0&&x!==c&&!ae,se=x===c&&!!e?.keyPath,ce=ae?.path??(se?e?.keyPath??``:``),N=!ie&&y===`key`&&tz(ce),le=j.length>0&&(ie||M.length>0)&&re&&!N&&!oe&&!k&&!D,ue=async()=>{if(!le)return;let t=T.trim(),n={id:s.current,name:l.trim()||(M?`${M}@${j}`:j),host:j,port:ne,username:M,auth:y,keyPath:y===`key`&&se&&e?.keyPath?.trim()||null,keyId:y===`key`&&ae?ae.id:null,defaultPath:t||null,client:_};O(!0);try{await i(n)}catch{}finally{O(!1)}},P=e=>{e.key===`Enter`&&(e.preventDefault(),ue())},de=async()=>{let r=await g1();if(!r)return;if(tz(r)){await $(a(`ssh_public_key_selected`));return}let i=r.trim(),o=rz(i),s=C.find(e=>rz(e.path)===o);if(s){S(s.id);return}let l={id:ez(`key`),name:nz(i),path:i},u=[...C,l];w(u),S(l.id),A(!0);try{await n(u)}catch{w([...t]),S(e?.keyId??(e?.keyPath?c:``))}finally{A(!1)}},F=[{value:``,label:a(`ssh_key_automatic`)},...e?.keyPath&&!e.keyId?[{value:c,label:nz(e.keyPath),title:e.keyPath}]:[],...oe?[{value:x,label:a(`ssh_key_missing`)}]:[],...C.map(e=>({value:e.id,label:e.name||nz(e.path),title:e.path}))];return u0.createPortal(Q.jsx(rv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!D&&r()},children:Q.jsxs(cz,{"aria-modal":`true`,role:`dialog`,children:[Q.jsx(lz,{children:a(e?`edit_connection`:`add_connection`)}),Q.jsxs(uz,{children:[Q.jsx(dz,{children:a(`name`)}),Q.jsx(fz,{onChange:e=>u(e.target.value),onKeyDown:P,value:l})]}),Q.jsxs(uz,{children:[Q.jsx(dz,{children:a(`ssh_client`)}),Q.jsx(dn,{onChange:e=>v(e===`system`?`system`:`builtin`),options:oz.map(e=>({value:e.value,label:a(e.label)})),value:_,width:236,zIndex:3700})]}),ie&&Q.jsx(gz,{children:a(`ssh_system_help`)}),Q.jsxs(uz,{children:[Q.jsx(dz,{children:a(`host`)}),Q.jsx(fz,{onChange:e=>f(e.target.value),onKeyDown:P,ref:o,spellCheck:!1,value:d})]}),Q.jsxs(uz,{children:[Q.jsx(dz,{children:a(`port`)}),Q.jsx(pz,{inputMode:`numeric`,onChange:e=>m(e.target.value),onKeyDown:P,value:p})]}),!re&&Q.jsx(hz,{children:a(`port_invalid`)}),Q.jsxs(uz,{children:[Q.jsx(dz,{children:a(`username`)}),Q.jsx(fz,{onChange:e=>g(e.target.value),onKeyDown:P,spellCheck:!1,value:h})]}),!ie&&Q.jsxs(uz,{children:[Q.jsx(dz,{children:a(`authentication`)}),Q.jsx(dn,{onChange:e=>b(e===`key`?`key`:`password`),options:az.map(e=>({value:e.value,label:a(e.label)})),value:y,width:236,zIndex:3700})]}),!ie&&y===`key`&&Q.jsxs(Q.Fragment,{children:[Q.jsxs(uz,{children:[Q.jsx(dz,{children:a(`private_key_path`)}),Q.jsxs(mz,{children:[Q.jsx(dn,{onChange:e=>S(e),options:F,value:x,width:236,zIndex:3700}),Q.jsx(yz,{disabled:k,onClick:()=>void de(),type:`button`,children:a(`add_key`)})]})]}),N?Q.jsx(hz,{children:a(`ssh_public_key_selected`)}):oe?Q.jsx(hz,{children:a(`ssh_key_missing`)}):ae?Q.jsx(gz,{children:ae.path}):se?Q.jsx(gz,{children:a(`ssh_existing_key_path`,{path:e?.keyPath??``})}):Q.jsx(gz,{children:a(`private_key_help`)})]}),Q.jsxs(uz,{children:[Q.jsx(dz,{children:a(`default_remote_folder`)}),Q.jsx(fz,{onChange:e=>E(e.target.value),onKeyDown:P,placeholder:a(`default_remote_folder_hint`),spellCheck:!1,value:T})]}),Q.jsxs(_z,{children:[Q.jsx(vz,{disabled:D,onClick:r,type:`button`,children:a(`cancel`)}),Q.jsx(bz,{disabled:!le,onClick:()=>void ue(),type:`button`,children:a(`save`)})]})]})}),document.body)}var cz=V(iv)`
    width: min(510px, 100%);
    padding: 18px;
`,lz=V(av)`
    margin: 0 0 18px;
`,uz=V.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,dz=V.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,fz=V(e)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,pz=V(fz)`
    flex: 0 0 110px;
`,mz=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 0;
`,hz=V.div`
    margin: -8px 0 12px 124px;
    color: #fca5a5;
    font-size: 10px;
    line-height: 1.45;
`,gz=V.div`
    margin: -8px 0 12px 124px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.45;
`,_z=V(ov)`
    margin-top: 20px;
`,vz=V(ar)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,yz=V(vz)`
    flex-shrink: 0;
`,bz=V(wn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,xz=V(SL)`
    flex: 1;
    overflow: hidden;

    strong {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`,Sz=V(eR)`
    width: 100%;
`,Cz=V.div`
    margin-top: 8px;
`,wz=V.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    margin-left: auto;
`,Tz=V.button`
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
`,Ez=V(di)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$state:e})=>e===`connected`?`rgba(var(--accent-rgb), 0.14)`:e===`busy`?`rgba(251, 191, 36, 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$state:e})=>e===`connected`?`var(--accent-primary)`:e===`busy`?`#fcd34d`:`var(--text-muted)`};
`;function eB({keys:e,onCancel:t,onSave:n}){let r=W(),i=q.useRef(null),[a,o]=q.useState(()=>e.map(e=>({...e}))),[s,c]=q.useState(!1);sv({onCancel:()=>{s||t()},initialFocus:i,stopOtherKeys:!1});let l=async()=>{let e=await g1();if(!e)return;if(tz(e)){await $(r(`ssh_public_key_selected`));return}let t=e.trim(),n=rz(t);a.some(e=>rz(e.path)===n)||o(e=>[...e,{id:ez(`key`),name:nz(t),path:t}])},u=(e,t)=>{o(n=>n.map(n=>n.id===e?{...n,name:t}:n))},d=e=>{o(t=>t.filter(t=>t.id!==e))},f=async()=>{if(!s){c(!0);try{await n(a.map(e=>({...e,name:e.name.trim()||nz(e.path)})))}catch{}finally{c(!1)}}};return u0.createPortal(Q.jsx(rv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!s&&t()},children:Q.jsxs(tB,{"aria-modal":`true`,role:`dialog`,children:[Q.jsx(nB,{children:r(`manage_ssh_keys`)}),Q.jsx(rB,{children:r(`ssh_keys_note`)}),a.length===0?Q.jsx(iB,{children:r(`no_ssh_keys_yet`)}):Q.jsx(aB,{children:a.map(e=>Q.jsxs(oB,{children:[Q.jsx(sB,{"aria-label":r(`name`),onChange:t=>u(e.id,t.target.value),spellCheck:!1,value:e.name}),Q.jsx(cB,{title:e.path,children:e.path}),Q.jsx(lB,{onClick:()=>d(e.id),title:r(`remove`),type:`button`,children:Q.jsx(_n,{size:10})})]},e.id))}),Q.jsx(uB,{children:Q.jsxs(ar,{onClick:()=>void l(),type:`button`,children:[Q.jsx(ao,{size:12}),r(`add_key`)]})}),Q.jsxs(dB,{children:[Q.jsx(fB,{disabled:s,onClick:t,type:`button`,children:r(`cancel`)}),Q.jsx(pB,{disabled:s,onClick:()=>void f(),ref:i,type:`button`,children:r(`save`)})]})]})}),document.body)}var tB=V(iv)`
    width: min(580px, 100%);
    padding: 18px;
`,nB=V(av)`
    margin: 0 0 8px;
`,rB=V.p`
    margin: 0 0 14px;
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,iB=V.p`
    margin: 0 0 6px;
    padding: 14px 12px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    color: var(--text-secondary);
    font-size: 11px;
    line-height: 1.5;
`,aB=V.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-height: 260px;
    overflow-y: auto;
`,oB=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,sB=V(e)`
    flex: 0 0 150px;
    height: 28px;
    padding: 0 7px;
    font-size: 11px;
`,cB=V.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lB=V.button`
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
`,uB=V.div`
    margin-top: 10px;
`,dB=V(ov)`
    margin-top: 16px;
`,fB=V(ar)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;
`,pB=V(wn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;
`,mB=q.createContext(null);function hB(){let e=q.useContext(mB);if(!e)throw Error(`Sidebar panel components must be rendered inside Sidebar.`);return e}var gB=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function _B(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{gB(t)&&e(t)}}}function vB(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}var yB=V.aside`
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

    &:not(:hover):not(:focus-within) ${()=>tV} {
        display: none;
    }

    &:hover ${()=>eV},
    &:focus-within ${()=>eV} {
        opacity: 1;
    }
`,bB=V.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,xB=V(bB)`
    margin-top: auto;
`,SB=V.div`
    display: flex;
    flex-direction: column;
`,CB=V.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${yB}:hover ${SB}:hover > &,
    ${yB}:focus-within ${SB}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,wB=V.div`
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
`,TB=V.button`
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
`,EB=V.span`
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
`,eV=V.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tV=V.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,nV=V.span`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,rV=V.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,iV=V.span`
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
`,aV=V(eV)`
    flex: 1;
`,oV=V.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,sV=V.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cV=V.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    opacity: 0.85;
    transition: color 130ms ease;
`,lV=V(tV)`
    color: inherit;
    opacity: 0.78;
`;function uV({children:e}){return Q.jsx(TB,{as:`div`,$active:!1,children:Q.jsx(eV,{children:e})})}function dV({path:e,name:t,isDirectory:n=!1,active:r=!1,trackActive:i=!1,label:a,icon:o,title:s,onActivate:c,onPathMenu:l}){let u=m_(),d=h_(u,e),f=o??(d&&u.useIcons?Q.jsx(t8,{place:d}):Q.jsx(e5,{isDirectory:n,name:t,path:e,size:18}));return Q.jsxs(TB,{$active:r,"data-sidebar-active":i&&r?`true`:void 0,onClick:c,..._B(l),title:s??e,type:`button`,children:[f,Q.jsx(eV,{children:a??(d?.name||t)})]})}function fV({drive:e,active:t,trackActive:n=!1,showUsage:r=!1,onActivate:i,onPathMenu:a}){let o=EI(e),s=o&&e.totalSize>0?1-e.freeSpace/e.totalSize:0,c=Math.round(Math.min(Math.max(s,0),1)*100),l=te(s),u=r&&o;return Q.jsxs(TB,{$active:t,"data-sidebar-active":n&&t?`true`:void 0,onClick:i,..._B(a),title:e.name,type:`button`,children:[u&&Q.jsx(nV,{"aria-hidden":`true`,children:Q.jsx(rV,{style:{width:`${c}%`,background:l}})}),Q.jsxs(iV,{children:[Q.jsx(tL,{drive:e}),Q.jsxs(aV,{children:[Q.jsxs(oV,{children:[Q.jsx(sV,{children:Ta(e)}),u&&Q.jsxs(cV,{$ink:on(s),children:[c,`%`]})]}),Q.jsx(lV,{children:u?`${xt(e.freeSpace)} free`:eL(e)})]})]})]})}var pV=10,mV=40;function hV({panel:e}){let{drives:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=hB();return Q.jsx(Q.Fragment,{children:t.filter(t=>t.kind===e.kind).map(e=>Q.jsx(fV,{drive:e,active:r&&Tt(n,e.name),trackActive:!0,onActivate:t=>i(e.name,wg(t)),onPathMenu:t=>a(t,e.name,!0,{favorite:!1,onOpen:()=>i(e.name,!1),onOpenInNewTab:()=>i(e.name,!0)})},e.name))})}var gV={quick:{icon:fa,overviewBody:function({panel:e}){let t=W(),{places:n,editing:r,settings:i,selectedPath:a,readOnly:o,pickCard:s,onOpen:c,openCardMenu:l,setIconEditor:u,isPlaceIconOpen:d,setPlaceIcon:f,placeRename:p,setPlaceRename:m,renamePlaceName:h,placeDrop:g,addPlace:_,removePlace:v}=oL(),y=xb(e,n,i),b=(n,r)=>l(n,r,!0,o?void 0:[{label:t(`remove_from_quick_access`),icon:Q.jsx(_n,{size:14}),onSelect:()=>void v(e,r)}]);return!r&&y.length===0?Q.jsx(dR,{children:t(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?Q.jsxs(yL,{children:[y.map(n=>Q.jsxs(bL,{$plain:r,$selected:a===n.path,...g(e,n.path),onClick:e=>{!r&&!s(n.path,!0)&&c(n.path,wg(e))},onDoubleClick:()=>!r&&c(n.path,!1),onContextMenu:e=>fR({editing:r})&&b(e,n.path),title:n.path,children:[r&&Q.jsx(lR,{onClick:t=>{t.stopPropagation(),v(e,n.path)},title:t(`remove_from_quick_access`),type:`button`,children:Q.jsx(_n,{size:11})}),Q.jsxs(sR,{children:[r?Q.jsx(cR,{onClick:e=>{e.stopPropagation(),u(d(n.path)?null:{kind:`place`,id:n.path})},onPointerDown:e=>e.stopPropagation(),title:t(`change_icon`),type:`button`,children:Q.jsx(xL,{children:Q.jsx(t8,{place:n})})}):Q.jsx(xL,{children:Q.jsx(t8,{place:n})}),d(n.path)&&Q.jsx(aA,{onPick:e=>void f(n.path,e),value:i?.placeIcons?.[n.path]??n.icon})]}),Q.jsxs(SL,{children:[p?.path===n.path?Q.jsx(`strong`,{children:Q.jsx(nL,{onCancel:()=>m(null),onChange:e=>m({path:n.path,name:e}),onCommit:()=>void h(n.path,p?.name??``),value:p?.name??``})}):Q.jsxs(`strong`,{children:[n.name,r&&Q.jsx(uR,{onClick:e=>{e.stopPropagation(),u(null),m({path:n.path,name:n.name})},title:t(`rename_folder`),type:`button`,children:Q.jsx(k,{size:11})})]}),Q.jsx(CL,{children:n.path})]})]},n.path)),r&&Q.jsxs(eR,{onClick:()=>void _(e),title:t(`pin_a_folder_here`),type:`button`,children:[Q.jsx(xL,{children:Q.jsx(ao,{size:15})}),Q.jsxs(SL,{children:[Q.jsx(`strong`,{children:t(`add_folder`)}),Q.jsx(CL,{children:t(`pin_a_directory_here`)})]})]})]}):Q.jsxs(wL,{children:[y.map(n=>Q.jsxs(TL,{$selected:a===n.path,...g(e,n.path),onClick:e=>{!r&&!s(n.path,!0)&&c(n.path,wg(e))},onDoubleClick:()=>!r&&c(n.path,!1),onContextMenu:e=>fR({editing:r})&&b(e,n.path),title:n.path,type:`button`,children:[Q.jsxs(sR,{children:[r?Q.jsx(cR,{onClick:e=>{e.stopPropagation(),u(d(n.path)?null:{kind:`place`,id:n.path})},onPointerDown:e=>e.stopPropagation(),title:t(`change_icon`),type:`button`,children:Q.jsx(t8,{place:n,size:15})}):Q.jsx(t8,{place:n,size:15}),d(n.path)&&Q.jsx(aA,{onPick:e=>void f(n.path,e),value:i?.placeIcons?.[n.path]??n.icon})]}),Q.jsxs(EL,{children:[p?.path===n.path?Q.jsx(`strong`,{children:Q.jsx(nL,{onCancel:()=>m(null),onChange:e=>m({path:n.path,name:e}),onCommit:()=>void h(n.path,p?.name??``),value:p?.name??``})}):Q.jsxs(`strong`,{children:[n.name,r&&Q.jsx(uR,{onClick:e=>{e.stopPropagation(),u(null),m({path:n.path,name:n.name})},title:t(`rename_folder`),type:`button`,children:Q.jsx(k,{size:11})})]}),Q.jsx(CL,{children:n.path})]}),r&&Q.jsx(lR,{$inline:!0,onClick:t=>{t.stopPropagation(),v(e,n.path)},title:t(`remove_from_quick_access`),type:`button`,children:Q.jsx(_n,{size:11})})]},n.path)),r&&Q.jsxs(eR,{$row:!0,onClick:()=>void _(e),title:t(`pin_a_folder_here`),type:`button`,children:[Q.jsx(ao,{size:15}),Q.jsxs(EL,{children:[Q.jsx(`strong`,{children:t(`add_folder`)}),Q.jsx(CL,{children:t(`pin_a_directory_here`)})]})]})]})},sidebarBody:function({panel:e}){let{places:t,settings:n,currentPath:r,showFiles:i,onNavigate:a,openPathMenu:o,removeQuickPlace:s,onSettingsChanged:c}=hB();return Q.jsx(Q.Fragment,{children:xb(e,t,n).map(t=>{let n=i&&Tt(r,t.path);return Q.jsx(dV,{path:t.path,name:t.name,label:t.name,icon:Q.jsx(t8,{place:t}),isDirectory:!0,active:n,trackActive:!0,onActivate:e=>a(t.path,wg(e)),onPathMenu:n=>o(n,t.path,!0,{onOpen:()=>a(t.path,!1),onOpenInNewTab:()=>a(t.path,!0),remove:c?{label:`remove_from_quick_access`,onSelect:()=>s(e,t.path)}:void 0})},t.path)})})}},recent:{icon:ne,overviewBody:function({panel:e}){let t=W(),n=m_(),{recent:r,recentLimit:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c}=oL();if(r.length===0)return Q.jsx(dR,{children:t(`files_and_folders_you_open_show_up_here`)});let l=r.slice(0,i);return e.view===`grid`?Q.jsx(yL,{children:l.map(e=>{let t=h_(n,e.path);return Q.jsxs(bL,{$plain:!1,$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,wg(t)):fd(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):fd(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,children:[Q.jsx(xL,{children:t&&n.useIcons?Q.jsx(t8,{place:t,size:18}):Q.jsx(e5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),Q.jsxs(SL,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(CL,{children:e.path})]})]},e.path)})}):Q.jsx(wL,{children:l.map(e=>{let t=h_(n,e.path);return Q.jsxs(TL,{$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,wg(t)):fd(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):fd(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?Q.jsx(t8,{place:t,size:15}):Q.jsx(e5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),Q.jsxs(EL,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(CL,{children:e.path})]})]},e.path)})})},overviewActions:function(){let e=W(),{onRecentCleared:t}=oL();return Q.jsx(cL,{onClick:()=>void Sf().then(t),title:e(`clear`),type:`button`,children:e(`clear`)})},sidebarBody:function(){let{recent:e,recentLimit:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=hB();return Q.jsx(Q.Fragment,{children:e.slice(0,t).map(e=>{let t=r&&Tt(n,e.path);return Q.jsx(dV,{path:e.path,name:e.name,isDirectory:e.isDirectory,active:t,onActivate:t=>e.isDirectory?i(e.path,wg(t)):void fd(e.path),onPathMenu:t=>a(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?i(e.path,!1):void fd(e.path),onOpenInNewTab:e.isDirectory?()=>i(e.path,!0):void 0})},e.path)})})}},frequent:{icon:Ti,overviewBody:function({panel:e}){let t=W(),n=m_(),{historyVersion:r,selectCards:i,onOpen:a,onSelectionChange:o,openCardMenu:s}=oL(),[c,l]=q.useState(null),[u,d]=q.useState(null),f=e=>i?(d(e),o?.([e]),!0):!1;if(q.useEffect(()=>{bf().then(l,()=>l([]))},[r]),!c)return Q.jsx(dR,{children:t(`reading`)});if(c.length===0)return Q.jsx(dR,{children:t(`folders_you_open_often_show_up_here`)});let p=e=>tn(t,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),m=(e,t)=>{f(e.path)||(e.isDirectory?a(e.path,t):fd(e.path))};return e.view===`grid`?Q.jsx(yL,{children:c.map(e=>{let t=h_(n,e.path);return Q.jsxs(bL,{$plain:!1,$selected:u===e.path,onClick:t=>m(e,wg(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):fd(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,children:[Q.jsx(xL,{children:t&&n.useIcons?Q.jsx(t8,{place:t,size:18}):Q.jsx(e5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),Q.jsxs(SL,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(CL,{children:p(e)})]})]},e.path)})}):Q.jsx(wL,{children:c.map(e=>{let t=h_(n,e.path);return Q.jsxs(TL,{$selected:u===e.path,onClick:t=>m(e,wg(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):fd(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?Q.jsx(t8,{place:t,size:15}):Q.jsx(e5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),Q.jsxs(EL,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(CL,{children:p(e)})]})]},e.path)})})},overviewActions:function(){let e=W(),{onHistoryChanged:t}=oL();return Q.jsx(cL,{onClick:()=>void Cf().then(()=>t?.()),title:e(`clear_the_frequent_list`),type:`button`,children:e(`clear`)})},sidebarBody:function(){let e=W(),{historyVersion:t,onNavigate:n,openPathMenu:r}=hB(),[i,a]=q.useState(null);return q.useEffect(()=>{bf().then(a,()=>a([]))},[t]),Q.jsx(Q.Fragment,{children:(i??[]).slice(0,15).map(t=>Q.jsx(dV,{path:t.path,name:t.name,isDirectory:t.isDirectory,title:tn(e,t.count,`k_1_visit_path`,`count_visits_path`,{path:t.path}),onActivate:e=>t.isDirectory?n(t.path,wg(e)):void fd(t.path),onPathMenu:e=>r(e,t.path,t.isDirectory,{onOpen:()=>t.isDirectory?n(t.path,!1):void fd(t.path),onOpenInNewTab:t.isDirectory?()=>n(t.path,!0):void 0})},t.path))})}},drives:{icon:Cr,overviewBody:function({panel:e}){let t=W(),{drives:n,editing:r,platform:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c,driveRename:l,setDriveRename:u,startDriveRename:d,applyDriveRename:f}=oL();if(n.length===0)return Q.jsx(dR,{children:t(`no_drives_are_available`)});let p=i===`windows`,m=n.map(n=>{let i=EI(n),m=i&&n.totalSize>0?1-n.freeSpace/n.totalSize:0,h=Math.round(Math.min(Math.max(m,0),1)*100),g=te(m),_=i?Q.jsx(tR,{"aria-hidden":`true`,children:Q.jsx(nR,{style:{width:`${h}%`,background:g}})}):null,v=l?.drive.name===n.name,y=v?Q.jsx(nL,{maxLength:32,onCancel:()=>u(null),onChange:e=>u({drive:n,label:e}),onCommit:()=>void f(),value:l?.label??``}):Q.jsx(Q.Fragment,{children:Ta(n)}),b=!v&&r&&p&&i&&Q.jsx(uR,{onClick:e=>{e.stopPropagation(),d(n)},title:t(`rename_volume`),type:`button`,children:Q.jsx(k,{size:11})}),x=i?Q.jsx(aR,{children:t(`free_free_of_total`,{free:xt(n.freeSpace),total:xt(n.totalSize)})}):Q.jsx(aR,{children:eL(n)});return e.view===`grid`?Q.jsxs(bL,{$plain:!1,$selected:a===n.name,onClick:e=>{!v&&o(n.name,!0)||v||s(n.name,wg(e))},onDoubleClick:()=>!v&&s(n.name,!1),onContextMenu:e=>!v&&c(e,n.name,!0),title:n.name,children:[_,Q.jsxs(rR,{children:[Q.jsx(xL,{children:Q.jsx(tL,{drive:n,size:18})}),Q.jsxs(SL,{children:[Q.jsxs(`strong`,{children:[y,v&&er(n),b]}),x]}),i&&Q.jsxs(iR,{$ink:on(m),children:[h,`%`]})]})]},n.name):Q.jsxs(TL,{as:v?`div`:`button`,$selected:a===n.name,onClick:v?void 0:e=>{o(n.name,!0)||s(n.name,wg(e))},onDoubleClick:v?void 0:()=>s(n.name,!1),onContextMenu:v?void 0:e=>c(e,n.name,!0),title:n.name,type:v?void 0:`button`,children:[_,Q.jsxs(rR,{children:[Q.jsx(tL,{drive:n,size:18}),Q.jsxs(EL,{children:[Q.jsxs(`strong`,{children:[y,v&&er(n),b]}),x]}),i&&Q.jsxs(iR,{$ink:on(m),children:[h,`%`]})]})]},n.name)});return e.view===`grid`?Q.jsx(yL,{children:m}):Q.jsx(wL,{children:m})},sidebarBody:function(){let{drives:e,currentPath:t,showFiles:n,onNavigate:r,openPathMenu:i}=hB();return Q.jsx(Q.Fragment,{children:e.map(e=>Q.jsx(fV,{drive:e,active:n&&Tt(t,e.name),showUsage:!0,onActivate:t=>r(e.name,wg(t)),onPathMenu:t=>i(t,e.name,!0,{favorite:!1,onOpen:()=>r(e.name,!1),onOpenInNewTab:()=>r(e.name,!0)})},e.name))})}},folder:{icon:fa,overviewBody:function({panel:e}){let{homePath:t,settings:n,panelSizes:r,visibilityVersion:i,openCardMenu:a,onOpen:o,onPick:s,onSelectionChange:c}=oL(),l=r[e.id]??wb();return Q.jsx(_R,{gridSize:l.gridSize,iconSize:l.iconSize,mode:e.view,onContextMenu:a,onOpen:o,onPick:s,onSelectionChange:c,path:e.path??t,showCheckboxes:n?.showCheckboxes??du().showCheckboxes,visibilityVersion:i})},overviewActions:function({panel:e}){let t=W(),{homePath:n,onOpen:r}=oL();return Q.jsx(cL,{onClick:()=>r(e.path??n),title:t(`open_folder`),type:`button`,children:t(`open`)})},sidebarBody:function({panel:e}){let{homePath:t,onNavigate:n,openPathMenu:r}=hB(),i=e.path||t,[a,o]=q.useState(null);q.useEffect(()=>{i&&(o(null),Sd(i,!1).then(o,()=>o(null)))},[i]),q.useEffect(()=>{if(i&&R.available)return Si(`fs.changed`,e=>{typeof e?.path==`string`&&Tt(e.path,i)&&Sd(i,!1,!1,0,void 0,void 0,!0).then(o,()=>void 0)})},[i]);let s=a?.entries??[],c=s.filter(e=>e.isDirectory).slice(0,pV),l=s.filter(e=>!e.isDirectory).slice(0,mV),u=e=>{let t=()=>e.isDirectory?n(e.fullPath,!1):void fd(e.fullPath);return Q.jsx(dV,{path:e.fullPath,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.fullPath,wg(t)):void fd(e.fullPath),onPathMenu:i=>r(i,e.fullPath,e.isDirectory,{onOpen:t,onOpenInNewTab:e.isDirectory?()=>n(e.fullPath,!0):void 0})},e.fullPath)};return Q.jsxs(Q.Fragment,{children:[c.map(u),l.map(u)]})}},share:{icon:wt,overviewBody:function(){let e=W(),{onOpen:t,platform:n}=oL(),[r,i]=q.useState([]),[a,o]=q.useState(null),[s,c]=q.useState(``),[l,u]=q.useState(null);q.useEffect(()=>{if(R.available)return u7().then(i,()=>void 0),R.on(e=>{e.type===`share.peers`&&l7().then(i,()=>void 0)})},[]);let d=async e=>{o(e.id);try{await d7(e.host,e.port)}finally{o(null)}},f=async()=>{let e=s.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){o(`manual`);try{await d7(n,r)}finally{o(null)}}};return Q.jsxs(Q.Fragment,{children:[Q.jsxs(vR,{children:[Q.jsxs(yR,{children:[Q.jsx(bR,{onChange:e=>c(e.target.value),onKeyDown:e=>{e.key===`Enter`&&f()},placeholder:e(`address_e_g_192_168_1_20_45701`),value:s}),Q.jsx(TR,{disabled:a!==null||!s.includes(`:`),onClick:()=>void f(),type:`button`,children:e(a===`manual`?`pairing`:`pair_by_address`)})]}),r.length===0&&Q.jsx(dR,{children:e(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),r.map(n=>Q.jsxs(xR,{children:[Q.jsxs(SR,{children:[Q.jsx(wt,{size:14}),Q.jsx(CR,{title:n.host,children:n.name}),Q.jsx(wR,{$online:n.online,filled:!0,padding:`1px 7px`,size:9.5,children:n.paired?n.online?e(`paired`):e(`offline`):e(`not_paired`)}),!n.paired&&n.online&&Q.jsx(TR,{disabled:a===n.id,onClick:()=>void d(n),type:`button`,children:a===n.id?e(`pairing`):e(`pair`)})]}),n.paired&&n.shares.length===0&&Q.jsx(CL,{children:e(`no_folders_are_shared_with_the_app_on_this_device`)}),n.shares.map(e=>Q.jsxs(TL,{onClick:r=>t(lt(n.id,e.id),wg(r)),onContextMenu:t=>{t.preventDefault(),t.stopPropagation(),u({x:t.clientX,y:t.clientY,location:lt(n.id,e.id)})},title:`${n.name} · ${e.name}`,type:`button`,children:[Q.jsx(wt,{size:14}),Q.jsxs(EL,{children:[Q.jsx(`strong`,{children:e.name}),Q.jsx(CL,{children:n.name})]}),Q.jsx(yr,{size:12})]},e.id))]},n.id))]}),l&&Q.jsx(d0,{items:pR(e,{path:l.location,isDirectory:!0,local:!1,platform:n,onOpen:()=>t(l.location,!1),onOpenInNewTab:()=>t(l.location,!0)}),onClose:()=>u(null),x:l.x,y:l.y})]})},sidebarBody:function(){let e=W(),{onNavigate:t,openPathMenu:n}=hB(),[r,i]=q.useState(null);q.useEffect(()=>{l7().then(i,()=>i([]))},[]),q.useEffect(()=>R.on(e=>{e.type===`share.peers`&&l7().then(i,()=>void 0)}),[]);let a=(r??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return a.length===0?Q.jsx(uV,{children:e(`nothing_is_shared_yet`)}):Q.jsx(Q.Fragment,{children:a.map(({peer:e,share:r})=>Q.jsxs(TB,{$active:!1,onClick:n=>t(lt(e.id,r.id),wg(n)),..._B(i=>n(i,lt(e.id,r.id),!0,{local:!1,favorite:!1,onOpen:()=>t(lt(e.id,r.id),!1),onOpenInNewTab:()=>t(lt(e.id,r.id),!0)})),title:`${e.name} · ${r.name}`,type:`button`,children:[Q.jsx(wt,{size:16}),Q.jsxs(eV,{children:[r.name,Q.jsx(tV,{children:e.name})]})]},`${e.id}:${r.id}`))})}},favorites:{icon:yn,overviewBody:function({panel:e}){let t=W(),n=m_(),{settings:r,save:i,editing:a,selectedPath:o,pickCard:s,onOpen:c,openCardMenu:l}=oL(),u=r?.favorites??[],d=async e=>{await i({favorites:u.filter(t=>t.path!==e)})},f=async(e,t)=>{e&&!u.some(t=>Tt(t.path,e))&&await i({favorites:[...u,{path:e,name:ro(e)||e,isDirectory:t}]})},p=(e,t,n)=>{a||s(t,n)||(n?c(t,wg(e)):fd(t))},m=a?Q.jsxs(Q.Fragment,{children:[Q.jsxs(eR,{$row:e.view===`list`,onClick:()=>void g1().then(e=>f(e,!1)),title:t(`pin_any_file_here`),type:`button`,children:[e.view===`list`?Q.jsx(ao,{size:15}):Q.jsx(xL,{children:Q.jsx(ao,{size:15})}),e.view===`list`?Q.jsxs(EL,{children:[Q.jsx(`strong`,{children:t(`add_file`)}),Q.jsx(CL,{children:t(`pin_any_file_here`)})]}):Q.jsxs(SL,{children:[Q.jsx(`strong`,{children:t(`add_file`)}),Q.jsx(CL,{children:t(`pin_any_file_here`)})]})]}),Q.jsxs(eR,{$row:e.view===`list`,onClick:()=>void h1().then(e=>f(e,!0)),title:t(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?Q.jsx(ao,{size:15}):Q.jsx(xL,{children:Q.jsx(ao,{size:15})}),e.view===`list`?Q.jsxs(EL,{children:[Q.jsx(`strong`,{children:t(`add_folder`)}),Q.jsx(CL,{children:t(`pin_any_folder_here`)})]}):Q.jsxs(SL,{children:[Q.jsx(`strong`,{children:t(`add_folder`)}),Q.jsx(CL,{children:t(`pin_any_folder_here`)})]})]})]}):null;return u.length===0&&!a?Q.jsx(dR,{children:t(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?Q.jsxs(yL,{children:[u.map(e=>{let r=h_(n,e.path);return Q.jsxs(bL,{$plain:a,$selected:o===e.path,onClick:t=>p(t,e.path,e.isDirectory),onDoubleClick:()=>!a&&c(e.path,!1),onContextMenu:t=>fR({editing:a})&&l(t,e.path,e.isDirectory),title:e.path,children:[a&&Q.jsx(lR,{onClick:t=>{t.stopPropagation(),d(e.path)},title:t(`remove_from_favorites`),type:`button`,children:Q.jsx(_n,{size:11})}),Q.jsx(xL,{children:r&&n.useIcons?Q.jsx(t8,{place:r,size:18}):Q.jsx(e5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),Q.jsxs(SL,{children:[Q.jsx(`strong`,{children:r?.name||e.name}),Q.jsx(CL,{children:e.path})]})]},e.path)}),m]}):Q.jsxs(wL,{children:[u.map(e=>{let r=h_(n,e.path);return Q.jsxs(TL,{$selected:o===e.path,onClick:t=>p(t,e.path,e.isDirectory),onDoubleClick:()=>!a&&c(e.path,!1),onContextMenu:t=>fR({editing:a})&&l(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[r&&n.useIcons?Q.jsx(t8,{place:r,size:15}):Q.jsx(e5,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),Q.jsxs(EL,{children:[Q.jsx(`strong`,{children:r?.name||e.name}),Q.jsx(CL,{children:e.path})]}),a&&Q.jsx(lR,{$inline:!0,onClick:t=>{t.stopPropagation(),d(e.path)},title:t(`remove_from_favorites`),type:`button`,children:Q.jsx(_n,{size:11})})]},e.path)}),m]})},sidebarBody:function(){let e=W(),{settings:t,onNavigate:n,openPathMenu:r}=hB(),i=t?.favorites??[];return i.length===0?Q.jsx(uV,{children:e(`no_favorites_yet`)}):Q.jsx(Q.Fragment,{children:i.map(e=>Q.jsx(dV,{path:e.path,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.path,wg(t)):void fd(e.path),onPathMenu:t=>r(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?n(e.path,!1):void fd(e.path),onOpenInNewTab:e.isDirectory?()=>n(e.path,!0):void 0})},e.path))})}},network:{icon:yr,overviewBody:ER,sidebarBody:hV},cloud:{icon:ea,overviewBody:ER,sidebarBody:hV},wsl:{icon:hn,overviewBody:ER,sidebarBody:hV},ssh:{icon:hn,overviewBody:function({panel:e}){let t=W(),{settings:n,save:r,editing:i,onOpen:a}=oL(),o=n?.sshConnections??[],[s,c]=q.useState([]),[l,u]=q.useState(null),[d,f]=q.useState(null),[p,m]=q.useState(null),[h,g]=q.useState(null),_=q.useCallback(()=>{R.available&&E7().then(c,()=>void 0)},[]);q.useEffect(()=>{if(R.available)return _(),R.on(e=>{e.type===`ssh.changed`&&_()})},[_]);let v=new Map(s.map(e=>[e.id,e])),y=async(e,n)=>{if(!(i||l!==null)){u(e.id);try{let r=await nF(e,t);r&&(_(),a(r,n))}finally{u(null)}}},b=async e=>{try{c(await t9(e.id))}catch{_()}},x=async e=>{try{c(await n9(e.id))}catch{_()}},S=async e=>{let t=n?.sshConnections??[],i=t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?e:t):[...t,e];await r({sshConnections:i}),m(null)},C=async e=>{let t=iz(n?.sshConnections??[],n?.sshKeys??[],e);await r(t?{sshKeys:e,sshConnections:t}:{sshKeys:e})},w=async()=>{let e=h;if(!e)return;g(null);let t=(n?.sshConnections??[]).filter(t=>t.id!==e.id);try{await r({sshConnections:t})}catch{return}v.get(e.id)?.connected&&t9(e.id).then(c,()=>_())},T=(e,t)=>{i||(e.preventDefault(),e.stopPropagation(),f({x:e.clientX,y:e.clientY,connection:t}))},E=e=>Q.jsxs(wz,{children:[Q.jsx(Tz,{onClick:t=>{t.stopPropagation(),m({connection:e})},title:t(`edit`),type:`button`,children:Q.jsx(k,{size:11})}),Q.jsx(Tz,{$danger:!0,onClick:t=>{t.stopPropagation(),g(e)},title:t(`delete`),type:`button`,children:Q.jsx(_n,{size:11})})]}),D=e=>{let n=l===e.id?`busy`:v.get(e.id)?.connected?`connected`:`disconnected`;return Q.jsx(Ez,{$state:n,filled:!0,padding:`1px 7px`,size:9.5,children:t(n===`busy`?`connecting`:n===`connected`?`connected`:`disconnected`)})},O=Q.jsxs(Sz,{$row:e.view===`list`,onClick:()=>m({connection:null}),title:t(`add_connection`),type:`button`,children:[e.view===`list`?Q.jsx(ao,{size:15}):Q.jsx(xL,{children:Q.jsx(ao,{size:15})}),e.view===`list`?Q.jsx(EL,{children:Q.jsx(`strong`,{children:t(`add_connection`)})}):Q.jsx(SL,{children:Q.jsx(`strong`,{children:t(`add_connection`)})})]}),A=[];if(d){let e=d.connection,n=v.get(e.id)?.connected??!1;A.push({label:t(`connect`),onSelect:()=>void y(e,!1),disabled:l!==null}),n&&A.push({label:t(`disconnect`),onSelect:()=>void b(e)}),A.push({label:t(`edit`),onSelect:()=>m({connection:e}),separatorBefore:!0},{label:t(`forget_host_key`),onSelect:()=>void x(e)},{label:t(`delete`),onSelect:()=>g(e),danger:!0,separatorBefore:!0})}let ee=Q.jsxs(Q.Fragment,{children:[p&&Q.jsx(sz,{connection:p.connection,keys:n?.sshKeys??[],onSaveKeys:C,onCancel:()=>m(null),onSave:S},p.connection?.id??`new`),Q.jsx(ey,{confirmLabel:t(`delete`),danger:!0,message:h?t(`delete_connection_question`,{name:EP(h)}):``,onCancel:()=>g(null),onConfirm:()=>void w(),open:h!==null,title:t(`delete_connection`)}),d&&Q.jsx(d0,{items:A,onClose:()=>f(null),x:d.x,y:d.y})]});return o.length===0?Q.jsxs(Q.Fragment,{children:[Q.jsx(dR,{children:t(`no_ssh_connections_yet`)}),Q.jsx(Cz,{children:O}),ee]}):e.view===`grid`?Q.jsxs(Q.Fragment,{children:[Q.jsxs(yL,{children:[o.map(e=>{let t=EP(e),n=TP(e);return Q.jsx(bL,{$plain:i,onClick:t=>{i||y(e,wg(t))},onContextMenu:t=>{i||T(t,e)},title:n,children:Q.jsxs(rR,{children:[Q.jsx(xL,{children:Q.jsx(hn,{size:18})}),Q.jsxs(xz,{children:[Q.jsx(`strong`,{children:t}),Q.jsx(aR,{children:n})]}),i?E(e):D(e)]})},e.id)}),i&&O]}),ee]}):Q.jsxs(Q.Fragment,{children:[Q.jsxs(wL,{children:[o.map(e=>{let t=EP(e),n=TP(e);return Q.jsxs(TL,{onClick:t=>{i||y(e,wg(t))},onContextMenu:t=>{i||T(t,e)},title:n,type:`button`,children:[Q.jsx(hn,{size:15}),Q.jsxs(EL,{children:[Q.jsx(`strong`,{children:t}),Q.jsx(CL,{children:n})]}),i?E(e):D(e)]},e.id)}),i&&O]}),ee]})},overviewActions:function(){let e=W(),{settings:t,save:n}=oL(),[r,i]=q.useState(!1),[a,o]=q.useState(!1),s=async e=>{t&&(await n({sshConnections:[...t.sshConnections??[],e]}),i(!1))},c=async e=>{if(!t)return;let r=iz(t.sshConnections??[],t.sshKeys??[],e);await n(r?{sshKeys:e,sshConnections:r}:{sshKeys:e})};return Q.jsxs(Q.Fragment,{children:[Q.jsx(cL,{onClick:()=>o(!0),title:e(`manage_ssh_keys`),type:`button`,children:e(`manage_ssh_keys`)}),Q.jsx(cL,{onClick:()=>i(!0),title:e(`add_connection`),type:`button`,children:e(`add_connection`)}),r&&Q.jsx(sz,{connection:null,keys:t?.sshKeys??[],onSaveKeys:c,onCancel:()=>i(!1),onSave:s}),a&&Q.jsx(eB,{keys:t?.sshKeys??[],onCancel:()=>o(!1),onSave:async e=>{await c(e),o(!1)}})]})},sidebarBody:function(){let e=W(),{settings:t,onNavigate:n}=hB(),[r,i]=q.useState(null),a=t?.sshConnections??[];if(a.length===0)return Q.jsx(uV,{children:e(`no_ssh_connections_yet`)});let o=async(t,a)=>{if(r===null){i(t.id);try{let r=await nF(t,e);r&&n(r,a)}finally{i(null)}}};return Q.jsx(Q.Fragment,{children:a.map(t=>{let n=EP(t),i=TP(t);return Q.jsxs(TB,{$active:!1,onClick:e=>void o(t,wg(e)),title:`${n} · ${i}`,type:`button`,children:[Q.jsx(hn,{size:16}),Q.jsxs(eV,{children:[n,Q.jsx(tV,{children:r===t.id?e(`connecting`):i})]})]},t.id)})})}}},_V=Object.fromEntries(hI.map(e=>[e,{kind:e,...pI[e],...gV[e]}]));function vV(e){return _V[e]??_V.folder}vI.map(e=>_V[e]);function yV(e){return function(e){return vI.filter(t=>yI(t,e))}(e).map(e=>_V[e])}function bV({panel:e,size:t=16}){let n=xs(e.icon?.startsWith(`file:`)?e.icon.slice(5):null);if(n)return Q.jsx(`img`,{alt:``,src:n,style:{width:t,height:t,objectFit:`contain`}});let r=e.icon?_b[e.icon]:void 0;if(r)return Q.jsx(Q.Fragment,{children:r(t)});let i=vV(e.kind).icon;return Q.jsx(i,{size:t})}function xV(e,t,n,r){if(t.id===`quick`){let t=e.quickAccess??r,i=t.filter(e=>!Tt(e,n));return i.length===t.length?e:{...e,quickAccess:i}}let i=e.panelPlaces?.[t.id]??t.places??[],a=i.filter(e=>!Tt(e,n));return a.length===i.length?e:{...e,panelPlaces:{...e.panelPlaces,[t.id]:a}}}function SV({places:e,drives:n,recent:r,recentLimit:i,currentPath:a,activeKind:o,homePath:s=``,version:c=0,historyVersion:l=0,hiddenViews:u=[],hiddenPanels:d=[],asideRef:f,platform:p,favoritePaths:m=[],onAddFavorite:h,onRemoveFavorite:g,onSettingsChanged:_,onNavigate:v,onOpenView:y}){let[b,x]=q.useState([]),[S,C]=q.useState(null),w=W(),[T,E]=q.useState(null),D=q.useRef(null),O=q.useRef(0),k=q.useRef(Promise.resolve()),A=q.useMemo(()=>new Set(m.map(ge)),[m]);q.useEffect(()=>{let e=!0,t=O.current;return fu().then(n=>{e&&O.current===t&&(D.current=n,E(n),x(wI(n,s,p).filter(e=>e.pinned)))},()=>{e&&O.current===t&&(D.current=null,E(null),x([]))}),()=>{e=!1}},[c,s,p]),q.useEffect(()=>{if(!R.available)return;let e=b.filter(e=>e.kind===`folder`).map(e=>e.path||s).filter(e=>e.length>0);return R.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>R.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[b,s]);let ee=o===`files`,j=(e,t)=>{C({...vB(e),items:t})},M=(e,t)=>{j(e,function(e,t,n){return[{label:e(`open`),icon:Q.jsx(le,{size:14}),onSelect:t},{label:e(`open_in_new_tab`),icon:Q.jsx(ao,{size:14}),onSelect:n}]}(w,()=>y(t,!1),()=>y(t,!0)))},te=(e,t,n,r)=>{let i=A.has(ge(t)),a=r.favorite!==!1&&(i?g:h)?{active:i,onSelect:()=>i?g?.([t]):h?.([t])}:void 0;j(e,pR(w,{path:t,isDirectory:n,local:r.local,platform:p,onOpen:r.onOpen,onOpenInNewTab:r.onOpenInNewTab,favorite:a,remove:r.remove}))},re=e=>{O.current+=1,D.current=e,E(e),x(wI(e,s,p).filter(e=>e.pinned))},ie=async()=>{try{re(await fu())}catch{}},ae=(t,n)=>{k.current=k.current.then(async()=>{let r=D.current;if(!r)return;let i=xV(r,t,n,e.map(e=>e.path));if(i!==r){try{re(await Su(i))}catch{await ie();return}_?.()}}).catch(()=>void 0)},oe=e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},se={places:e,drives:n,recent:r,recentLimit:i,settings:T,homePath:s,currentPath:a,showFiles:ee,historyVersion:l,onNavigate:v,openPathMenu:te,removeQuickPlace:ae,onSettingsChanged:_};return Q.jsxs(Q.Fragment,{children:[Q.jsxs(yB,{ref:f,"data-scrollbar":`none`,onKeyDown:oe,children:[Q.jsxs(bB,{children:[!u.includes(`home`)&&Q.jsxs(TB,{$active:o===`home`,"data-sidebar-active":o===`home`?`true`:void 0,onClick:e=>y(`home`,wg(e)),..._B(e=>M(e,`home`)),title:w(`overview`),type:`button`,children:[Q.jsx(ii,{}),Q.jsx(eV,{children:w(`overview`)})]}),!u.includes(`recycle`)&&Q.jsxs(TB,{$active:o===`recycle`,"data-sidebar-active":o===`recycle`?`true`:void 0,onClick:e=>y(`recycle`,wg(e)),..._B(e=>M(e,`recycle`)),title:w(`recycle_bin`),type:`button`,children:[Q.jsx(t,{}),Q.jsx(eV,{children:w(`recycle_bin`)})]}),!u.includes(`gallery`)&&Q.jsxs(TB,{$active:o===`gallery`,"data-sidebar-active":o===`gallery`?`true`:void 0,onClick:e=>y(`gallery`,wg(e)),..._B(e=>M(e,`gallery`)),title:w(`gallery`),type:`button`,children:[Q.jsx(wa,{}),Q.jsx(eV,{children:w(`gallery`)})]}),!u.includes(`history`)&&Q.jsxs(TB,{$active:o===`history`,"data-sidebar-active":o===`history`?`true`:void 0,onClick:e=>y(`history`,wg(e)),..._B(e=>M(e,`history`)),title:w(`history`),type:`button`,children:[Q.jsx(ne,{}),Q.jsx(eV,{children:w(`history`)})]})]}),Q.jsx(mB.Provider,{value:se,children:b.filter(e=>!d.includes(e.kind)).map(e=>{let t=vV(e.kind).sidebarBody;return Q.jsxs(SB,{children:[Q.jsxs(TB,{as:`div`,$active:!1,children:[Q.jsx(EB,{children:Q.jsx(bV,{panel:e,size:16})}),Q.jsx(eV,{children:w(e.title)})]}),Q.jsx(CB,{children:Q.jsx(wB,{"data-scrollbar":`none`,children:Q.jsx(t,{panel:e})})})]},e.id)})}),!u.includes(`settings`)&&Q.jsx(xB,{children:Q.jsxs(TB,{$active:o===`settings`,"data-sidebar-active":o===`settings`?`true`:void 0,onClick:e=>y(`settings`,wg(e)),..._B(e=>M(e,`settings`)),title:w(`settings`),type:`button`,children:[Q.jsx(xi,{}),Q.jsx(eV,{children:w(`settings`)})]})})]}),S&&Q.jsx(d0,{items:S.items,onClose:()=>C(null),x:S.x,y:S.y})]})}function CV({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=W(),o=_O(),s=q.useRef(null),c=r;return xn(s,()=>c(!1),{enabled:n}),Q.jsxs(wV,{ref:s,children:[Q.jsx(hr,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:Q.jsx(pe,{size:15})}),n&&Q.jsxs(fi,{$maxHeight:`440px`,$width:`390px`,children:[Q.jsxs(bi,{children:[Q.jsxs(_r,{children:[Q.jsx(pe,{size:12}),a(`recently_closed_tabs`)]}),Q.jsx(fr,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:Q.jsx(_n,{size:10})})]}),e.length===0?Q.jsx(nH,{children:a(`no_recently_closed_tabs`)}):Q.jsx(or,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=pO(n);return Q.jsxs(TV,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[Q.jsx(hO,{location:n}),Q.jsxs(EV,{children:[Q.jsx(eH,{children:o(n)}),Q.jsx(tH,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var wV=V.div`
    position: relative;
    display: flex;
`,TV=V.button`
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
`,EV=V.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,eH=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tH=V.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nH=V.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function rH({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=W(),l=q.useRef(null),u=s;return xn(l,()=>u(!1),{enabled:o}),Q.jsxs(aH,{ref:l,children:[Q.jsx(hr,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:Q.jsx(B,{size:15})}),o&&Q.jsxs(fi,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[Q.jsxs(bi,{children:[Q.jsxs(_r,{children:[Q.jsx(B,{size:12}),c(`all_tabs`)]}),Q.jsx(fr,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:Q.jsx(_n,{size:10})})]}),Q.jsxs(or,{children:[Q.jsx(oH,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return Q.jsxs(sH,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[Q.jsx(cH,{children:Q.jsx(iH,{tab:e})}),Q.jsxs(lH,{children:[Q.jsxs(uH,{children:[e.pinned&&Q.jsx(dH,{children:Q.jsx(he,{size:9})}),e.title]}),Q.jsxs(pH,{children:[n&&Q.jsxs(mH,{children:[Q.jsx(hH,{$color:n.color}),n.name]}),Q.jsx(fH,{children:e.path})]})]})]},e.id)}),Q.jsx(oH,{children:c(`saved_groups`)}),n.length===0?Q.jsx(_H,{children:c(`no_closed_groups`)}):n.map((e,t)=>Q.jsxs(sH,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[Q.jsx(cH,{children:Q.jsx(gH,{$color:e.color})}),Q.jsxs(lH,{children:[Q.jsx(uH,{children:e.name}),Q.jsx(fH,{children:tn(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),Q.jsxs(vH,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[Q.jsx(ne,{size:14}),c(`history`)]})]})]})}function iH({tab:e}){switch(e.kind){case`home`:return Q.jsx(no,{size:13});case`settings`:return Q.jsx(xi,{size:13});case`recycle`:return Q.jsx(t,{size:13});case`gallery`:return Q.jsx(wa,{size:13});case`history`:return Q.jsx(ne,{size:13});default:return e.archive?Q.jsx(ot,{size:13}):Q.jsx(fa,{size:13})}}var aH=V.div`
    position: relative;
    display: flex;
`,oH=V.span`
    padding: 9px 12px 5px;
    ${br}
    font-size: 9px;
`,sH=V.button`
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
`,cH=V.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,lH=V.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,uH=V.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dH=V.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,fH=V.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pH=V.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,mH=V.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,hH=V.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,gH=V.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,_H=V.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,vH=V.button`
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
`,yH=V.span`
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
`;function bH({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=W(),s=q.useRef(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return xn(s,()=>i(!1),{enabled:r}),Q.jsxs(SH,{ref:s,children:[Q.jsxs(CH,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?tn(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[Q.jsx(ue,{size:13}),l>0&&Q.jsx(yH,{children:l>9?`9+`:l})]}),r&&Q.jsxs(fi,{$maxHeight:`396px`,$width:`348px`,children:[Q.jsxs(wH,{children:[Q.jsxs(_r,{children:[Q.jsx(ue,{size:12}),o(`status_center`)]}),Q.jsxs(TH,{children:[Q.jsx(EH,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),Q.jsx(fr,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:Q.jsx(_n,{size:10})})]})]}),e.length===0?Q.jsx(eU,{children:o(`no_operations_yet`)}):Q.jsx(or,{$padding:`4px`,children:e.map(e=>Q.jsx(xH,{onCancel:n,task:e},e.id))})]})]})}function xH({task:e,onCancel:t}){let n=W(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return Q.jsxs(tU,{children:[Q.jsxs(nU,{children:[Q.jsx(rU,{$state:e.state,children:e.state===`done`?Q.jsx(Et,{size:10}):e.state===`failed`?Q.jsx(_n,{size:10}):Q.jsx(Ci,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),Q.jsx(iU,{title:e.label,children:e.label}),s&&Q.jsx(aU,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&Q.jsxs(aU,{children:[xt(e.bytesDone),` / `,xt(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&Q.jsxs(aU,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&Q.jsx(oU,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:Q.jsx(_n,{size:9})})]}),o&&Q.jsx(sU,{children:Q.jsx(cU,{$percent:a,$indeterminate:r===0})}),e.error&&Q.jsx(lU,{children:e.error})]})}var SH=V.div`
    position: relative;
    display: flex;
`,CH=V(hr)`
    position: relative;
`,wH=V(bi)`
    gap: 10px;
`,TH=V.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,EH=V.button`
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
`,eU=V.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,tU=V.div`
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
`,nU=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,rU=V.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,iU=V.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,aU=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,oU=V.button`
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
`,sU=V.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,cU=V.div`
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
`,lU=V.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function uU(){if(!R.available)return[];try{return(await Tu.readBlock(`/history`)).rows.map(e=>{let t=fU(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await R.request(`fs.history.list`)).entries}}async function dU(e){return R.available?(await R.request(`fs.history.undoTo`,{id:e})).ok:!1}function fU(e){return typeof e==`string`?e:``}function pU({open:e,onOpenChange:t,shortcut:n=``}){let r=W(),[i,a]=q.useState([]),[o,s]=q.useState(!1),c=q.useRef(null),l=t,u=()=>void uU().then(a,()=>a([]));q.useEffect(()=>{if(!e)return;let t=()=>{document.hidden||u()};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[e]),xn(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await dU(e),u()}finally{s(!1)}};return Q.jsxs(gU,{ref:c,children:[Q.jsx(hr,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:Q.jsx(ne,{size:14})}),e&&Q.jsxs(fi,{$maxHeight:`440px`,$width:`390px`,children:[Q.jsxs(bi,{children:[Q.jsxs(_r,{children:[Q.jsx(ne,{size:12}),r(`history`)]}),Q.jsx(fr,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:Q.jsx(_n,{size:10})})]}),i.length===0?Q.jsx(wU,{children:r(`no_operations_yet`)}):Q.jsx(or,{children:i.map(e=>Q.jsxs(_U,{children:[Q.jsxs(vU,{children:[Q.jsxs(yU,{children:[Q.jsx(hU,{label:e.label}),mU(r,e.label)]}),Q.jsx(bU,{children:T(e.at)})]}),e.paths.length>0&&Q.jsxs(xU,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),Q.jsx(SU,{children:Q.jsx(CU,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function mU(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function hU({label:e}){return e.startsWith(`delete`)?Q.jsx(t,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?Q.jsx(un,{size:13}):e.startsWith(`rename`)?Q.jsx(k,{size:13}):e.startsWith(`compress`)?Q.jsx(ot,{size:13}):e.startsWith(`new`)?Q.jsx(ao,{size:13}):Q.jsx(le,{size:13})}var gU=V.div`
    position: relative;
    display: flex;
`,_U=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,vU=V.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,yU=V.span`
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
`,bU=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,xU=V.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,SU=V.div`
    display: flex;
    justify-content: flex-end;
`,CU=V(oa)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,wU=V.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,TU=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(TU||{}),EU=[0,1],eW=[1,0],tW=[2,3],nW=[3,2],rW={L:EU,M:eW,Q:tW,H:nW},iW=/^\d*$/,aW=/^[A-Z0-9 $%*+./:-]*$/,oW=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,sW=1,cW=40,lW=3,uW=3,dW=40,fW=10,pW=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],mW=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],hW=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<sW||e>cW)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,TU.Timing),this.setFunctionModule(e,6,e%2==0,TU.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,_W(r,e));this.setFunctionModule(8,7,_W(r,6)),this.setFunctionModule(8,8,_W(r,7)),this.setFunctionModule(7,8,_W(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,_W(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,_W(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,_W(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=_W(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,TU.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,TU.Alignment)}setFunctionModule(e,t,n,r=TU.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==iG(t,n))throw RangeError(`Invalid argument`);let r=mW[n[0]][t],i=pW[n[0]][t],a=Math.floor(rG(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=aG(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=oG(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(rG(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=_W(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?++r===5?e+=lW:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*dW),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*dW}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?++r===5?e+=lW:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*dW),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*dW}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=uW)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*fW}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function gW(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function _W(e,t){return!!(e>>>t&1)}var vW=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},yW=[1,10,12,14],bW=[2,9,11,13],xW=[4,8,16,16];function SW(e,t){return e[Math.floor((t+7)/17)+1]}function CW(e){let t=[];for(let n of e)gW(n,8,t);return new vW(xW,e.length,t)}function wW(e){if(!EW(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);gW(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new vW(yW,e.length,t)}function TW(e){if(!eG(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=oW.indexOf(e.charAt(n))*45;r+=oW.indexOf(e.charAt(n+1)),gW(r,11,t)}return n<e.length&&gW(oW.indexOf(e.charAt(n)),6,t),new vW(bW,e.length,t)}function EW(e){return iW.test(e)}function eG(e){return aW.test(e)}function tG(e,t){let n=0;for(let r of e){let e=SW(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function nG(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function rG(e){if(e<sW||e>cW)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function iG(e,t){return Math.floor(rG(e)/8)-pW[t[0]][e]*mW[t[0]][e]}function aG(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=sG(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=sG(n,2)}return t}function oG(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=sG(t,e))}return n}function sG(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function cG(e,t,n=1,r=40,i=-1,a=!0){if(!(sW<=n&&n<=r&&r<=cW)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=iG(o,t)*8,i=tG(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[eW,tW,nW])a&&s<=iG(o,e)*8&&(t=e);let c=[];for(let t of e){gW(t.mode[0],4,c),gW(t.numChars,SW(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=iG(o,t)*8;gW(0,Math.min(4,l-c.length),c),gW(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)gW(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new hW(o,t,u,i)}function lG(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?e===``?[]:EW(e)?[wW(e)]:eG(e)?[TW(e)]:[CW(nG(e))]:Array.isArray(e)?[CW(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=cG(c,rW[n],i,a,o,r),u=uG({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function uG(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=TU.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function dG(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function fG(e,t={}){let n=lG(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${dG(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${dG(a)}" d="${l.join(``)}"/>`,c+=`</svg>`}function pG({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=W(),[a,o]=q.useState(null),[s,c]=q.useState(!1),l=q.useRef(null),u=n;q.useEffect(()=>{let e=()=>{document.hidden||a7().then(o,()=>void 0)};e();let n=window.setInterval(e,t?2500:5e3);return document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(n),document.removeEventListener(`visibilitychange`,e)}},[t]),xn(l,()=>u(!1),{enabled:t});let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>Tt(t.path,e))??!1;return Q.jsxs(mG,{ref:l,children:[Q.jsxs(hG,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[Q.jsx(wt,{size:15}),a&&a.shares.length>0&&Q.jsx(yH,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&Q.jsxs(fi,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[Q.jsxs(bi,{children:[Q.jsxs(_r,{children:[Q.jsx(an,{size:12}),i(`share`)]}),Q.jsx(fr,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:Q.jsx(_n,{size:10})})]}),Q.jsxs(or,{$gap:`6px`,$padding:`10px 12px 14px`,children:[Q.jsxs(gG,{children:[Q.jsx(et,{size:15}),Q.jsxs(`span`,{children:[Q.jsx(`strong`,{children:a?.deviceName||i(`this_device`)}),Q.jsx(xG,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&Q.jsx(SG,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>Q.jsxs(CG,{children:[Q.jsxs(wG,{children:[Q.jsx(TG,{title:e.path,children:e.name}),Q.jsx(eK,{disabled:s,onClick:()=>void d(()=>s7(e.id)),title:i(`stop_sharing`),type:`button`,children:Q.jsx(_n,{size:10})})]}),Q.jsx(EG,{title:e.path,children:e.path}),Q.jsxs(tK,{children:[Q.jsxs(nK,{$active:e.mode===`client`,onClick:()=>void d(()=>c7(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[Q.jsx(et,{size:11}),i(`app`)]}),Q.jsxs(nK,{$active:e.mode===`web`,onClick:()=>void d(()=>c7(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[Q.jsx(yr,{size:11}),i(`web`)]})]})]},e.id)),Q.jsxs(rK,{disabled:s||e.length===0||f,onClick:()=>void d(()=>o7(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[Q.jsx(ao,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&Q.jsxs(iK,{children:[Q.jsxs(aK,{children:[Q.jsx(yr,{size:12}),i(`browser_access`)]}),Q.jsxs(vG,{children:[Q.jsx(yG,{children:a.urls.map(e=>Q.jsx(oK,{onClick:()=>void vr(e),type:`button`,children:e},e))}),a.preferredUrl&&Q.jsx(_G,{value:a.preferredUrl})]}),Q.jsx(xG,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var mG=V.div`
    position: relative;
    display: flex;
`,hG=V(hr)`
    position: relative;
`,gG=V.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${va}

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
`;function _G({value:e}){let t=W(),n=q.useMemo(()=>fG(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return Q.jsx(bG,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var vG=V.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,yG=V.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,bG=V.div`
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
`,xG=V.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,SG=V.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,CG=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${va}
`,wG=V.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,TG=V.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,EG=V.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,eK=V.button`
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
`,tK=V.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,nK=V.button`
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
`,rK=V.button`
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
`,iK=V.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,aK=V.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,oK=V.button`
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
`,sK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:Q.jsx(`path`,{d:`M6.5 2 3.5 5l3 3`})}),cK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:Q.jsx(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),lK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:Q.jsx(`path`,{d:`m2 2 6 6M8 2 2 8`})}),uK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:Q.jsx(`path`,{d:`M2 5h6`})}),dK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:Q.jsx(`rect`,{height:6,width:6,x:2,y:2})}),fK=e=>Q.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[Q.jsx(`rect`,{height:6,width:6,x:3,y:1}),Q.jsx(`rect`,{height:6,width:6,x:1,y:3})]});function pK({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:s,onReorder:c,onTransferToTab:l,viewMenu:u,tasks:d,onClearTasks:f,onCancelTask:p,activityOpen:m,onActivityOpenChange:h,panel:g,onPanelChange:_,trayCount:v,trayVisible:y,onToggleTray:b,split:x,canSplit:S,onToggleSplit:C,details:w,canDetails:T,onToggleDetails:E,shortcuts:D,currentFolder:O,groups:k=[],selectedTabs:A,onToggleGroup:ee,onTabContextMenu:j,onGroupContextMenu:te,onTabSelect:ne,onReorderGroup:re,onReorderToEnd:ie,onReorderGroupToEnd:ae,savedGroups:oe=[],onRestoreSavedGroup:se,onOpenHistory:ce}){let N=W(),le=Sn(),ue=yi(),[P,de]=q.useState({left:!1,right:!1}),[F,fe]=q.useState(null),[I,pe]=q.useState(null),[me,he]=q.useState(null),[ge,_e]=q.useState(null),[ve,ye]=q.useState(`before`),[xe,Se]=q.useState(null),[Ce,we]=q.useState(null),Te=q.useRef(null),Ee=q.useRef(null),tt=q.useRef(null),nt=e.find(e=>e.id===t)?.kind,rt=nt===`files`||nt===`recycle`||nt===`gallery`,it=q.useCallback(()=>{let e=Ee.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;de(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);q.useEffect(()=>{it();let e=Ee.current;if(!e)return;let t=new ResizeObserver(it);return t.observe(e),()=>t.disconnect()},[it,e.length]),q.useEffect(()=>()=>{Te.current&&window.clearTimeout(Te.current.timer)},[]),q.useEffect(()=>{tt.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let at=e=>Ee.current?.scrollBy({left:e,behavior:`smooth`}),L=()=>{Te.current&&window.clearTimeout(Te.current.timer),Te.current=null,_e(null)},ot=q.useRef(void 0),st=()=>{window.clearTimeout(ot.current),ot.current=void 0,he(null)},ct=()=>{xe||(window.clearTimeout(ot.current),ot.current=window.setTimeout(()=>he(null),160))},lt=()=>{window.clearTimeout(ot.current),ot.current=void 0},ut=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();he({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};q.useEffect(()=>()=>window.clearTimeout(ot.current),[]),q.useEffect(()=>{me&&!k.find(e=>e.id===me.id)?.collapsed&&he(null)},[k,me]);let dt=e=>e.groupId?k.find(t=>t.id===e.groupId):void 0,ft=[],pt=new Map;for(let n of e){let e=dt(n);if(!e){ft.push({kind:`tab`,tab:n});continue}let r=pt.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},pt.set(e.id,r),ft.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let mt=e=>Q.jsxs(rq,{$active:e.id===t,$dragging:F===e.id,$dropTarget:ge===e.id,$dropAfter:ve===`after`,$pinned:!!e.pinned,$selected:A?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!i5(t.dataTransfer)||!mK(e)||(t.preventDefault(),Te.current?.id===e.id))return;L(),_e(e.id);let n=window.setTimeout(()=>{i(e.id),Te.current=null},500);Te.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Te.current?.id===e.id||ge===e.id)&&L()},onDragEnd:()=>{fe(null),L()},onDragOver:t=>{if(I||F){if(e.id!==F&&e.groupId!==I){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(ge!==e.id||ve!==r)&&(_e(e.id),ye(r))}t.preventDefault()}else i5(t.dataTransfer)&&mK(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>fe(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(I)re?.(I,e.id,r),pe(null);else if(F)c(F,e.id,r,e.groupId??null);else if(mK(e)&&i5(t.dataTransfer)){let{paths:n,move:r}=s5(t);n.length>0&&(i(e.id),l(n,e.path,!t.ctrlKey&&r))}fe(null),L()},onClick:t=>{ne?ne(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),j?.(e.id,t.clientX,t.clientY)},ref:e.id===t?tt:void 0,title:e.path||e.title,type:`button`,children:[Q.jsx(hK,{tab:e}),!e.pinned&&Q.jsx(iq,{children:e.title}),!e.pinned&&e.partner&&Q.jsxs(Q.Fragment,{children:[Q.jsx(aq,{children:`|`}),Q.jsx(gK,{place:e.partner.place}),Q.jsx(iq,{children:e.partner.title})]}),!e.pinned&&Q.jsx(oq,{"data-shortcut":e_(D.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:N(`close_tab`),children:Q.jsx(lK,{})})]},e.id),ht={onDragOver:e=>{(F||I)&&e.preventDefault()},onDrop:e=>{(F||I)&&(e.preventDefault(),I?(ae?.(I),pe(null)):F&&(ie?.(F),fe(null),L()))}};return Q.jsxs(_K,{children:[Q.jsx(vK,{children:Q.jsx(et,{size:20})}),Q.jsxs(yK,{children:[P.left&&Q.jsx(nq,{onClick:()=>at(-180),title:N(`scroll_tabs_left`),type:`button`,children:Q.jsx(sK,{})}),Q.jsx(bK,{"data-scrollbar":`none`,onScroll:it,onWheel:e=>{let t=Ee.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:Ee,children:ft.map(t=>t.kind===`group`?Q.jsxs(xK,{$color:t.group.color,children:[Q.jsxs(SK,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{st(),ee?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),st(),te?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>pe(null),onDragOver:e=>{(I&&I!==t.group.id||F)&&e.preventDefault()},onDragStart:e=>{pe(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(I){if(I===t.group.id)return;n.preventDefault(),o&&re?.(I,o.id,a),pe(null)}else F&&!r.some(e=>e.id===F)&&(n.preventDefault(),o&&c(F,o.id,a,t.group.id),fe(null))},onPointerEnter:e=>ut(t.group,e.currentTarget),onPointerLeave:ct,title:t.group.collapsed?N(`expand_group`):N(`collapse_group`),type:`button`,children:[Q.jsx(CK,{style:{background:t.group.color}}),Q.jsx(wK,{children:t.group.name}),Q.jsx(TK,{children:t.group.count}),Q.jsx(EK,{$collapsed:t.group.collapsed,children:Q.jsx(cK,{})})]}),t.tabs.map(mt)]},`group-${t.group.id}`):mt(t.tab))}),P.right&&Q.jsx(nq,{onClick:()=>at(180),title:N(`scroll_tabs_right`),type:`button`,children:Q.jsx(cK,{})}),Q.jsx(cq,{"data-shortcut":e_(D.newTab),onClick:s,title:N(`new_tab`),type:`button`,children:Q.jsx(ao,{size:13})}),Q.jsx(sq,{...ht})]}),me&&(()=>{let t=k.find(e=>e.id===me.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:u0.createPortal(Q.jsx(eq,{onPointerEnter:lt,onPointerLeave:ct,style:{left:me.left,top:me.top},children:n.map(e=>Q.jsxs(tq,{$drop:Ce?.id===e.id?Ce.after?`after`:`before`:null,$dragging:xe===e.id,draggable:!0,onClick:()=>{st(),i(e.id)},onDragEnd:()=>{Se(null),we(null)},onDragOver:t=>{if(!xe||xe===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(Ce?.id!==e.id||Ce.after!==r)&&we({id:e.id,after:r}),lt()},onDragStart:t=>{Se(e.id),t.dataTransfer.effectAllowed=`move`,lt()},onDrop:n=>{if(!xe||xe===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();c(xe,e.id,n.clientY>r.top+r.height/2,t.id),Se(null),we(null),lt()},type:`button`,children:[Q.jsx(hK,{tab:e}),Q.jsx(`span`,{children:e.title})]},e.id))}),document.body)})(),Q.jsx(lq,{...ue,...ht}),Q.jsxs(uq,{children:[Q.jsx(fq,{$active:x,"data-shortcut":e_(D.splitView),disabled:!S,onClick:C,title:N(x?`close_split_view`:`split_view`),type:`button`,children:Q.jsx(M,{size:15})}),Q.jsx(fq,{$active:w,"data-shortcut":e_(D.detailsPanel),disabled:!T,onClick:E,title:N(w?`hide_details_panel`:`show_details_panel`),type:`button`,children:Q.jsx(be,{size:15})}),Q.jsxs(dq,{$active:y,"data-shortcut":e_(D.fileTray),onClick:b,title:N(y?`hide_file_tray`:`show_file_tray`),type:`button`,children:[Q.jsx(o,{size:14}),v>0&&Q.jsx(yH,{children:v>9?`9+`:v})]}),Q.jsx(rH,{tabs:e,groups:k,savedGroups:oe,onSelect:e=>i(e),onRestoreGroup:e=>se?.(e),onOpenHistory:e=>ce?.(e),open:g===`tabs`,onOpenChange:e=>_(e?`tabs`:null)}),Q.jsx(CV,{onRestore:r,tabs:n,open:g===`closedTabs`,onOpenChange:e=>_(e?`closedTabs`:null),shortcut:e_(D.closedTabsPanel)}),Q.jsx(pU,{open:g===`history`,onOpenChange:e=>_(e?`history`:null),shortcut:e_(D.historyPanel)}),Q.jsx(pG,{currentFolder:O,open:g===`share`,onOpenChange:e=>_(e?`share`:null),shortcut:e_(D.sharePanel)}),Q.jsx(bH,{tasks:d,onClear:f,onCancel:p,open:m,onOpenChange:h,shortcut:e_(D.statusCenter)}),Q.jsx(hi,{...u,disabled:!rt,open:g===`view`,onOpenChange:e=>_(e?`view`:null),shortcut:e_(D.viewMenu)}),Q.jsx(pq,{onClick:le.minimize,title:N(`minimize`),type:`button`,children:Q.jsx(uK,{})}),Q.jsx(pq,{onClick:le.toggleMaximize,title:le.maximized?N(`restore`):N(`maximize`),type:`button`,children:le.maximized?Q.jsx(fK,{}):Q.jsx(dK,{})}),Q.jsx(mq,{onClick:le.close,title:N(`close`),type:`button`,children:Q.jsx(lK,{})})]})]})}function mK(e){return e.kind===`files`&&(!s(e.path)||N(e.path))}function hK({tab:e}){switch(e.kind){case`home`:return Q.jsx(no,{size:13});case`settings`:return Q.jsx(xi,{size:13});case`recycle`:return Q.jsx(t,{size:13});default:return e.archive?Q.jsx(ot,{size:13}):Q.jsx(gK,{place:e.place})}}function gK({place:e}){return e?Q.jsx(t8,{place:e,size:13}):Q.jsx(fa,{size:13})}var _K=V.header`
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
`,vK=V.span`
    display: grid;
    place-items: center;
    align-self: center;
    width: 20px;
    height: 20px;
    margin-left: 12px;
    flex-shrink: 0;
`,yK=V.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,bK=V.div`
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
`,xK=V.div`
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
`,SK=V.button`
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
`,CK=V.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,wK=V.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,TK=V.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,EK=V.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,eq=V.div`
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
    ${Sa}
`,tq=V.button`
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
`,nq=V.button`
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
`,rq=V.button`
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
`,iq=V.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,aq=V.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,oq=V.span`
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
`,sq=V.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,cq=V.button`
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
`,lq=V.div`
    flex: 1;
    min-width: 28px;
`,uq=V.div`
    display: flex;
    flex-shrink: 0;
`,dq=V.button`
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
`,fq=V.button`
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
`,pq=V.button`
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
`,mq=V(pq)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function hq(){let[e,t]=q.useState(null),n=q.useRef(null),r=q.useRef(void 0);return q.useEffect(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?u0.createPortal(Q.jsx(gq,{tooltip:e}),document.body):null}function gq({tooltip:e}){let t=q.useRef(null),[n,r]=q.useState(()=>Math.max(8,e.center-120)),[i,a]=q.useState(()=>e.bottom+6);return q.useLayoutEffect(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),Q.jsxs(_q,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[Q.jsx(vq,{children:e.text}),e.shortcut&&Q.jsx(yq,{children:e.shortcut})]})}var _q=V.div`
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
`,vq=V.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,yq=V.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,bq=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function xq(e){return`"${e.replaceAll(`"`,``)}"`}function Sq(e){let t=document.documentElement.style;for(let n of bq){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${xq(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Cq(){return R.available?(await R.request(`app.fonts`)).fonts??[]:[]}var wq=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],Tq=`yafm.recycle.columns`,Eq=`yafm.recycle.preview`,eJ=`yafm.recycle.mode`,tJ=`yafm.recycle.gridSize`,nJ=`yafm.recycle.iconSize`;function rJ(){let e=f1(Tq),t=wq.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function iJ(){return f1(Eq)??!0}function aJ(){let e=f1(eJ);return e===`list`||e===`grid`||e===`auto`?e:`auto`}function oJ(){return u1(tJ,148)}function sJ(){return u1(nJ,18)}function cJ(e,t,n=t){return e===`orphans`?[]:e===`all`?t.filter(e=>!e.isOrphan):n.filter(e=>!e.isOrphan&&e.removable)}function lJ(e){return e.filter(e=>e.isOrphan)}function uJ({deviceName:e,code:t,onAccept:n,onReject:r}){let i=W(),a=q.useRef(null);return sv({onCancel:r,onConfirm:n,initialFocus:a}),u0.createPortal(Q.jsx(rv,{$zIndex:4500,children:Q.jsxs(dJ,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsxs(fJ,{children:[Q.jsx(wt,{size:15}),i(`pair_for_sharing`)]}),Q.jsx(pJ,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),Q.jsx(mJ,{children:t}),Q.jsx(hJ,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),Q.jsxs(gJ,{children:[Q.jsx(wr,{onClick:r,type:`button`,children:i(`reject`)}),Q.jsx(_J,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var dJ=V(iv)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,fJ=V(av)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,pJ=V.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,mJ=V.div`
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
`,hJ=V.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,gJ=V(ov)`
    margin-top: 4px;
`,_J=V(wn)`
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
`;function vJ(e){if(!e)return null;let t=e.trim().replace(/\//g,`\\`);if(!t.startsWith(`\\\\`))return null;let n=t.slice(2),r=n.indexOf(`\\`),i=(r<0?n:n.slice(0,r)).toLowerCase();if(i!==`wsl.localhost`&&i!==`wsl$`)return null;if(r<0)return``;let a=n.slice(r+1),o=a.indexOf(`\\`);return(o<0?a:a.slice(0,o)).trim()}function yJ(e){return vJ(e)!==null}function bJ(e,t){let n=vJ(e);if(n===null)return!0;let r=t.map(e=>e.trim()).filter(e=>e.length>0);if(n.length===0)return r.length>0;let i=n.toLowerCase();return r.some(e=>e.toLowerCase()===i)}async function xJ(){return R.available?(await R.request(`fs.wsl.distros`)).distros??[]:[]}var SJ=new Map,CJ=new Map;function wJ(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function TJ(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function EJ(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=wJ(e,t);if(r.length===0)return;let i=SJ.get(n);i||(i=new Map,SJ.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?(i.delete(r),i.size===0&&SJ.delete(n)):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function eY(e){let t=`${e} `;for(let n of SJ.keys())(n===e||n.startsWith(t))&&(SJ.delete(n),CJ.set(n,(CJ.get(n)??0)+1));CJ.set(e,(CJ.get(e)??0)+1)}function tY(e,t){let n=SJ.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=CJ.get(t)??0,a=new Set,o=Date.now()+15e3,s=!1,c=()=>{s=!0;for(let e of a)window.clearTimeout(e);a.clear(),e.removeEventListener(`wheel`,c,!0),e.removeEventListener(`pointerdown`,c,!0),e.removeEventListener(`touchstart`,c,!0),e.removeEventListener(`keydown`,c,!0)},l=()=>{if(s)return;if((CJ.get(t)??0)!==i){c();return}let n=!1;for(let[t,i]of r){let r=TJ(e,t);if(!r){n=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(n=!0)}if(n&&Date.now()<o){let e=window.setTimeout(()=>{a.delete(e),l()},250);a.add(e)}};return e.addEventListener(`wheel`,c,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,c,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,c,{capture:!0,passive:!0}),e.addEventListener(`keydown`,c,!0),l(),c}var nY=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function rY(e){return e?e instanceof HTMLInputElement?!nY.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function iY(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(rY(t))return t;return null}function aY(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function oY(){let e=W(),[t,n]=q.useState(null);if(q.useEffect(()=>{let e=e=>{if(e.defaultPrevented)return;let t=iY(e.target)??iY(document.activeElement),r=t?aY(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:Q.jsx(ut,{size:14}),disabled:!t.cuttable,onSelect:()=>{r0(t.text),r&&(r.focus(),document.execCommand(`delete`))}},{label:e(`copy`),icon:Q.jsx(un,{size:14}),disabled:!i,onSelect:()=>void r0(t.text)},{label:e(`paste`),icon:Q.jsx(Te,{size:14}),onSelect:()=>void tm().then(e=>{r&&e&&function(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}(r,e)})}]:[{label:e(`copy`),icon:Q.jsx(un,{size:14}),onSelect:()=>void r0(t.text)}];return Q.jsx(d0,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var sY=V.button`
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
`,cY=V.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,lY=q.lazy(()=>y3(()=>import(`./OverviewView-CO4thPDc.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([16,17,18,19]))),uY=q.lazy(()=>y3(()=>import(`./SettingsView-dXtl653C.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([20,17,18,19]))),dY=q.lazy(()=>y3(()=>import(`./GalleryView-CF2jC7Is.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([21,17,18]))),fY=q.lazy(()=>y3(()=>import(`./RecycleView-BrVZpXsK.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([22,17,18,19]))),pY=q.lazy(()=>y3(()=>import(`./HistoryView-CrRWxN8u.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([23,17,18,19]))),mY=0,hY=new Set;function gY(e){hY.add(e),R.send({type:`app.navigate.done`,payload:{path:e}})}var _Y=20,vY=5e3,yY=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],bY=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function xY(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var SY=1e3,CY=2e4,wY=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function TY(e){return e.history[e.index]??fO(`home`)}function EY(e){return pO(TY(e))??`files`}function eX(e){let t=TY(e);return pO(t)?``:e.listing?.path||t}function tX(e,t){return!t||!/^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(t)||t.split(/[\\/]/).includes(`..`)?!0:Tt(e.path,t)}function nX(e){if(EY(e)!==`files`)return null;let t=e.listing?.parent;if(t)return t;let n=eX(e);return n?pt(n):null}function rX(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||EY(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function iX(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||ad().iconSize,gridSize:e.view?.gridSize||t.gridSize||ad().gridSize,sort:e.view?.sort??ad().sort,sortDescending:e.view?.sortDescending??ad().sortDescending,columns:t.columns??ad().columns??[],showListCategories:t.showListCategories??!1,showGridCategories:t.showGridCategories??!0}}function aX(e=fO(`home`)){return mY+=1,{id:`tab-${mY}`,listing:null,loading:!pO(e),error:null,history:[e],index:0,fresh:!0,view:null}}function oX(e){let t=ro(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function sX(e){return s(e)?bo(e):void 0}function cX(e,t){return e.fullPath===t.fullPath&&e.isDirectory===t.isDirectory&&e.size===t.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem&&e.linkCount===t.linkCount&&e.iconSource===t.iconSource&&e.linkTarget===t.linkTarget&&e.linkValid===t.linkValid&&e.isEncrypted===t.isEncrypted}function lX(e,t,n){if(!e||!Tt(e.path,t.path)||e.entries.length<=t.entries.length||e.view?.sort!==t.view?.sort||e.view?.sortDescending!==t.view?.sortDescending)return t;let r=new Set(t.entries.map(e=>ge(e.fullPath))),i=e.entries.length-1;for(;i>=0&&!r.has(ge(e.entries[i].fullPath));)i--;if(i<0)return t;let a=new Map;for(let t=0;t<=i&&a.size<r.size;t++){let n=e.entries[t],i=ge(n.fullPath);r.has(i)&&a.set(i,n)}let o=[],s=!1;for(let e of t.entries){let t=a.get(ge(e.fullPath));if(!t){o.push(e);continue}let n=cX(t,e);o.push(n?t:e),n||(s=!0)}let c=[...o,...e.entries.slice(i+1)];c.length>t.total&&(c.length=Math.max(t.total,0));let l=c.length===e.entries.length&&c.every((t,n)=>t===e.entries[n]);return{...t,entries:l?e.entries:c,signature:l?e.signature:e.signature+1,ordered:s&&(n.sort===`modified`||n.sort===`created`)?!1:t.ordered,folderSizes:{...e.folderSizes,...t.folderSizes},counts:{...e.counts,...t.counts}}}function uX(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function dX(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function fX(e){let[t,n]=q.useState(null),[r,i]=q.useState(10);return q.useLayoutEffect(()=>{let n=e.current;if(!n||!t){i(10);return}let r=0,a=new Set,o=()=>{let e=n.getBoundingClientRect(),r=t.getBoundingClientRect();if(r.width<=0||r.height<=0)return;let a=Array.from(n.querySelectorAll(`[data-preview-strip]`),e=>e.getBoundingClientRect()),o=bF(e,r.width,r.height,a);i(e=>e===o?e:o)},s=()=>{r===0&&(r=requestAnimationFrame(()=>{r=0,o()}))},c=typeof ResizeObserver>`u`?null:new ResizeObserver(s);c?.observe(n),c?.observe(t);let l=()=>{let e=new Set(n.querySelectorAll(`[data-preview-strip]`)),t=!1;for(let n of a)e.has(n)||(c?.unobserve(n),a.delete(n),t=!0);for(let n of e)a.has(n)||(c?.observe(n),a.add(n),t=!0);t&&s()},u=typeof MutationObserver>`u`?null:new MutationObserver(l);return u?.observe(n,{childList:!0,subtree:!0}),window.addEventListener(`resize`,s),l(),o(),()=>{cancelAnimationFrame(r),u?.disconnect(),c?.disconnect(),window.removeEventListener(`resize`,s)}},[e,t]),{setCard:n,bottom:r}}function pX(){let e=W(),r=sp(),[i,a]=q.useState(()=>[aX()]),[c,l]=q.useState(()=>i[0].id),[u,f]=q.useState(()=>new Set([i[0].id])),p=q.useRef(i[0].id),[m,h]=q.useState([]),[g,_]=q.useState([]),[v,y]=q.useState(null),[b,S]=q.useState(null),[C,T]=q.useState(null),[E,D]=q.useState(()=>{let e=u1(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[O,A]=q.useState(!1),[j,M]=q.useState(!1),[te,re]=q.useState(!1),oe=q.useRef(null),se=q.useRef(null),[ce,N]=q.useState(()=>r?.places?.places??[]),[ue,P]=q.useState(()=>r?.drives?.drives??[]),[de,F]=q.useState(()=>r?.info&&r.info.platform!==`web`?r.info:null),[fe,pe]=q.useState(()=>r?.update??null),[me,ve]=q.useState(null),ye=xF(),be=function(){let[e,t]=q.useState(mm);return q.useEffect(()=>(hm.add(t),()=>{hm.delete(t)}),[]),e}(),[Se,Ce]=q.useState(null);q.useEffect(()=>(Cm(e=>Ce(e)),()=>Cm(null)),[]),q.useEffect(()=>{if(!Se)return;let t=null,n=!0;return lg(Se.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:ug(e)},()=>void 0),()=>{n=!1,ug(t)}},[Se]);let[we,Te]=q.useState(r_),[Ee,et]=q.useState(0),[tt,nt]=q.useState(0),[rt,it]=q.useState(0),[at,L]=q.useState(null),st=q.useRef(0),[ct,lt]=q.useState(r_),[ut,dt]=q.useState(0),[ft,mt]=q.useState(0),[ht,gt]=q.useState(0),[vt,yt]=q.useState(0),St=q.useRef(vt);St.current=vt;let[Ct,wt]=q.useState(()=>r?.recent?.entries??[]),[Et,en]=q.useState(10),[z,nn]=q.useState(null),rn=gi(aa(z?.themeMode)),an=q.useMemo(()=>(z?.favorites??[]).map(e=>ge(e.path)),[z?.favorites]),[on,cn]=q.useState(0),[B,pn]=q.useState(()=>gg()),[mn,hn]=q.useState(0),[gn,vn]=q.useState(0),[yn,xn]=q.useState(0),[Sn,wn]=q.useState(null),Tn=q.useRef(null),[,En]=q.useState(0),[er,tr]=q.useState(!0),[nr,rr]=q.useState(()=>{let e=u1(`yafm.preview.width`,320);return e>=220?e:320}),[ir,ar]=q.useState(null),[or,sr]=q.useState(null),[cr,lr]=q.useState({kind:null,info:null}),[ur,dr]=q.useState(`primary`),[fr,pr]=q.useState(null),[mr,hr]=q.useState(null),[_r,vr]=q.useState(null),[br,xr]=q.useState(null),[Cr,wr]=q.useState(null),[Tr,Er]=q.useState(null),[ni,ri]=q.useState({primary:0,secondary:0}),[V,ai]=q.useState({primary:null,secondary:null}),[oi,si]=q.useState(null),[li,ui]=q.useState([]),[di,fi]=q.useState({}),[pi,H]=q.useState(!1),[mi,hi]=q.useState(null),_i=q.useRef(null),[vi,yi]=q.useState(null),[U,bi]=q.useState(null),Ci=q.useRef([]),wi=q.useRef([]),[Ti,Ei]=q.useState([]),[ea,ta]=q.useState([]),[na,ra]=q.useState(!1),[ia,oa]=q.useState(rJ),[sa,ca]=q.useState(iJ),[la,ua]=q.useState(aJ),[da,fa]=q.useState(oJ),[ma,ha]=q.useState(sJ),ga=q.useCallback(e=>{oa(e),function(e){p1(Tq,e)}(e)},[]),va=q.useCallback(e=>{ca(e),function(e){p1(Eq,e)}(e)},[]),ya=q.useCallback(e=>{e.mode&&(ua(e.mode),function(e){p1(eJ,e)}(e.mode)),e.gridSize!==void 0&&(fa(e.gridSize),function(e){d1(tJ,e)}(e.gridSize)),e.iconSize!==void 0&&(ha(e.iconSize),function(e){d1(nJ,e)}(e.iconSize))},[]),ba=q.useMemo(()=>na?new Set(ea.map(e=>e.path)):new Set,[ea,na]),[Sa,Ca]=q.useState(!1),[Ta,Ea]=q.useState([]),[eo,to]=q.useState(null),no=q.useRef(0),io=q.useCallback(()=>{Ca(!0)},[]),G=i.find(e=>e.id===c)??i[0],K=EY(G),oo=TY(G);q.useEffect(()=>{R.available&&xO(Sa,{items:Ta,clipboardItems:ea,clipboardMove:na,currentDirectory:K===`files`?oo:``}).catch(()=>void 0)},[Sa,Ta,ea,na,K,oo]),q.useEffect(()=>{if(!R.available)return;let e=0,t=()=>{window.clearTimeout(e),e=window.setTimeout(()=>{(async()=>{await SO();let e=await CO();e!==null&&Ca(e)})()},300)};return window.addEventListener(`focus`,t),()=>{window.removeEventListener(`focus`,t),window.clearTimeout(e)}},[]);let so=eX(G),co=K===`files`?G.listing?.parent??pt(so):null,uo=G.splitWith?i.find(e=>e.id===G.splitWith):void 0,fo=K===`files`&&uo!==void 0,go=O||j,vo=uo?eX(uo):``,yo=uo?uo.listing?.parent??pt(vo):null,J=fo&&uo&&ur===`secondary`?uo:G,To=z?.defaultView??ad(),Eo=iX(J,To),es=q.useRef(To);es.current=To,q.useEffect(()=>{Cn(z?.accentColor,z?.secondaryColor,rn)},[z?.accentColor,z?.secondaryColor,rn]),q.useEffect(()=>{Sq(z?.fonts)},[z?.fonts]),q.useEffect(()=>{z&&!(z.archivePasswordAutoDecrypt??du().archivePasswordAutoDecrypt)&&_o.clear()},[z?.archivePasswordAutoDecrypt]),q.useEffect(()=>{bn(z?.timeFormat,z?.timeFormatPattern),gr(z?.relativeTime,z?.relativeTimeWindowMinutes)},[z?.timeFormat,z?.timeFormatPattern,z?.relativeTime,z?.relativeTimeWindowMinutes]),q.useEffect(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!z?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[z?.backgroundSource]),q.useEffect(()=>(lo(e=>new Promise(t=>{to({id:++no.current,prompt:e,resolve:t})})),()=>lo(null)),[]),q.useEffect(()=>{dr(`primary`)},[c]),q.useEffect(()=>{lt(r_),mt(0),gt(0)},[K]),q.useEffect(()=>{mt(0)},[ct.query,ct.matchCase,ct.regex]),q.useEffect(()=>{mt(e=>ht===0?0:Math.min(e,ht-1))},[ht]);let ts=Eo.columns.includes(`linkCount`),ns=q.useRef(ts);ns.current=ts;let rs=q.useMemo(()=>{let e={},t=wI(z,``,de?.platform),n={};for(let[e,t]of Object.entries(z?.placeNames??{}))n[ge(e)]=t;for(let t of ce)e[ge(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=ge(t),i=ce.find(e=>ge(e.path)===r);e[r]={name:n[r]??i?.name??(ro(t)||t),path:t,kind:`folder`,icon:i?.icon??z?.placeIcons?.[t]??null}}return e},[ce,z,de?.platform]),is=aO(),as=sO(),os=q.useMemo(()=>({places:rs,useIcons:z?.systemIcons===!1}),[rs,z?.systemIcons]),ss=z?.defaultView?.showImages??ad().showImages,cs=z?.defaultView?.imageStripHeight??ad().imageStripHeight,ls=z?.defaultView?.showListCategories??ad().showListCategories,us=z?.defaultView?.showGridCategories??ad().showGridCategories,ds=z?.defaultView?.listPreviews??ad().listPreviews??!0,ps=K===`home`?Q.jsx(ii,{size:13}):K===`settings`?Q.jsx(xi,{size:13}):K===`recycle`?Q.jsx(t,{size:13}):K===`gallery`?Q.jsx(wa,{size:13}):K===`history`?Q.jsx(ne,{size:13}):void 0,hs=we.open&&we.query.length>0,gs=q.useDeferredValue(we),_s=J.listing,[vs,ys]=q.useState(!1),[bs,xs]=q.useState(null),Ss=q.useRef(null),Cs=q.useRef(0),ws=q.useRef(``),Ts=q.useRef(null),Es=q.useRef(0),ec=q.useRef(null),tc=q.useRef(null),nc=hs&&(_s?.entries.length??0)>1500&&!vs&&lS(),Y=q.useMemo(()=>{if(!nc||!_s)return null;let e=[_s.path,_s.signature,os],t=ec.current,n=t!==null&&e.length===t.shape.length&&e.every((e,n)=>e===t.shape[n]),r=t!==null&&n&&t.entries.length<=_s.entries.length&&(t.entries.length===0||t.entries[0]===_s.entries[0]&&t.entries[t.entries.length-1]===_s.entries[t.entries.length-1]);if(t&&r)return _s.entries.length>t.entries.length&&function(e,t,n,r,i){for(let a=n;a<r;a++)e.push(nS(t[a],i))}(t.labels,_s.entries,t.entries.length,_s.entries.length,os),t.entries=_s.entries,{labels:t.labels,generation:t.generation,count:_s.entries.length};let i=iS(_s.entries,os),a=++Es.current;return ec.current={shape:e,entries:_s.entries,labels:i,generation:a},{labels:i,generation:a,count:_s.entries.length}},[nc,_s?.entries,_s?.path,_s?.signature,os]),rc=q.useMemo(()=>({searching:!0,query:{query:gs.query,matchCase:gs.matchCase,regex:gs.regex},mode:`dim`,sort:`name`,descending:!1,ordered:!1,matchOnly:!0}),[gs.query,gs.matchCase,gs.regex]),ic=q.useMemo(()=>w9(rc),[rc]),ac=q.useRef(Y);ac.current=Y,q.useEffect(()=>{if(!nc||Ss.current)return;let e=fS(e=>{e.generation===ac.current?.generation&&e.request===Cs.current&&xs({generation:e.generation,request:e.request,specKey:ws.current,matched:e.matched})},()=>ys(!0));e?(Ss.current=e,Ts.current=null,xs(null)):ys(!0)},[nc]),q.useEffect(()=>{let e=Ss.current;if(!nc||!e||!Y)return;let t=Ts.current;!t||t.generation!==Y.generation?(e.snapshot(Y.generation,{labels:Y.labels}),Ts.current={generation:Y.generation,length:Y.count}):t.length<Y.count?(e.append(Y.generation,{labels:Y.labels.slice(t.length,Y.count)}),Ts.current={generation:Y.generation,length:Y.count}):t.length>Y.count&&(e.snapshot(Y.generation,{labels:Y.labels}),Ts.current={generation:Y.generation,length:Y.count})},[nc,Y?.generation,Y?.count]),q.useEffect(()=>{let e=Ss.current;if(!nc||!e||!Y)return;let t=++Cs.current;ws.current=ic,e.query(Y.generation,t,rc)},[nc,Y?.generation,Y?.count,rc,ic]),q.useEffect(()=>()=>{Ss.current?.dispose(),Ss.current=null,Ts.current=null},[]),q.useEffect(()=>{hs||(tc.current=null)},[hs]);let oc=q.useMemo(()=>{if(!hs||!_s)return[];let e=_s.entries;if(nc){let t=Y,n=bs;if(t&&n&&n.generation===t.generation&&n.specKey===ic&&n.matched.length===e.length){let r=[];for(let t=0;t<e.length;t++)n.matched[t]===1&&r.push(e[t].fullPath);return tc.current={entries:e,generation:t.generation,hits:r},r}let r=tc.current;return r!==null&&Y!==null&&r.generation===Y.generation&&r.entries.length<=e.length&&(r.entries===e||r.entries.length===0||r.entries[0]===e[0]&&r.entries[r.entries.length-1]===e[r.entries.length-1])&&r?r.hits:[]}let t={query:gs.query,matchCase:gs.matchCase,regex:gs.regex},n=[];for(let r of e)b9(nS(r,os),t)&&n.push(r.fullPath);return n},[hs,gs,_s,os,nc,Y,ic,bs]);q.useEffect(()=>{et(0)},[we.query,we.matchCase,we.regex,J.listing?.path]);let sc=oc.length===0?-1:Math.min(Ee,oc.length-1);q.useEffect(()=>{f(e=>e.has(c)?e:new Set([c]))},[c]);let cc=q.useRef(null),lc=fX(cc),uc=TY(J),dc=function(e,t){return`${e} ${t}`}(J.id,uc),fc=q.useRef({key:dc,ready:!J.loading});fc.current={key:dc,ready:!J.loading},q.useEffect(()=>{let e=cc.current;if(!e)return;let t=t=>{fc.current.ready&&EJ(e,t.target,fc.current.key)};return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let pc=q.useRef(null);q.useEffect(()=>{let e=pc.current;pc.current={tab:J.id,key:dc},e&&e.tab===J.id&&e.key!==dc&&eY(e.key)},[J.id,dc]),q.useEffect(()=>{let e=cc.current;if(e)return tY(e,dc)},[dc]);let mc=q.useCallback(()=>{Te(e=>({...e,open:!1,query:``})),et(0)},[]),hc=q.useCallback(()=>{Te(e=>({...e,open:!0})),nt(e=>e+1)},[]),gc=q.useCallback(()=>{lt(e=>({...e,open:!0})),dt(e=>e+1)},[]),_c=q.useCallback(()=>{lt(r_),mt(0),gt(0)},[]),vc=q.useCallback(e=>{mt(t=>ht===0?0:(Math.min(t,ht-1)+e+ht)%ht)},[ht]),yc=q.useCallback(e=>{Te(t=>({...t,open:!0,query:t.open?t.query+e:e})),nt(e=>e+1)},[]),bc=q.useCallback(e=>{et(t=>oc.length===0?0:(Math.min(t,oc.length-1)+e+oc.length)%oc.length)},[oc.length]),X=q.useRef({tabs:i,activeId:c,activePane:ur});X.current={tabs:i,activeId:c,activePane:ur};let xc=q.useRef(z);xc.current=z;let Sc=q.useRef(!1),Cc=q.useRef([]),wc=q.useRef(!1),Tc=q.useCallback((e,t)=>{a(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Ec=q.useRef(new Map),el=q.useRef(new Set),il=q.useCallback(e=>{let t=(Ec.current.get(e)??0)+1;return Ec.current.set(e,t),el.current.delete(e),()=>Ec.current.get(e)===t},[]),al=q.useRef(new Map),ol=q.useRef(new Map),sl=q.useRef(new Map),cl=q.useCallback((e,t)=>{let n=sl.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),ll=q.useCallback(e=>{let t=al.current.get(e.path),n=ol.current.get(e.path),r=cl(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[cl]),ul=q.useCallback((e,t)=>{R.available&&t&&!ln(t)&&!I(t)&&e===rX(X.current)&&R.send({type:`fs.focus`,payload:{path:t}})},[]),dl=q.useCallback(e=>{!e||ln(e)||I(e)||xf(e).catch(()=>void 0)},[]),fl=q.useCallback(async(e,t,n)=>{if(!(t&&(ln(t)||I(t)||s(t))))try{let r=(await of(t,ns.current)).listing;if(!n()||!r||!tX(r,t))return;Tc(e,e=>{if(!e.loading)return{};let n=e.history[e.index];return t&&n!==void 0&&!pO(n)&&!Tt(n,t)?{}:{listing:ll({...r,total:r.entries.length,signature:0}),view:r.view??null}})}catch{}},[Tc,ll]),pl=q.useRef(new Map),ml=q.useCallback(async(e,t,n=!1,r)=>{let i=tl(t??``),a=il(e);mc(),ul(e,t);let o=!n||!X.current.tabs.find(t=>t.id===e)?.listing,s=!n&&t!==void 0;Tc(e,e=>{if(!s)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&Tt(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{o&&fl(e,t,a);let c=t&&ln(t)?await m7(t,n?X.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):t&&I(t)?await r9(t,n?X.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await Sd(t,!0,ns.current,St.current,t?r?.password??sX(t):void 0,e,n,i);if(!a())return;if(r&&So(c)&&wo(r.archive,r.password).catch(()=>void 0),c.unchanged){Tc(e,()=>({loading:!1})),n||dl(c.path);return}if(nl(i,c.path,c.total),rl(i,c.path,c.entries.length,c.total),!tX(c,t))throw Error(`The listing answered for another folder.`);Tc(e,e=>({listing:ll(n&&e.listing?lX(e.listing,c,iX(e,es.current)):c),view:c.view??null,loading:!1,error:null,fresh:!1,history:s?e.history.map((t,n)=>n===e.index?c.path:t):e.history,index:e.index})),n||dl(c.path)}catch(i){if(!a())return;let o=X.current.tabs.find(t=>t.id===e),s=t&&t.length>0?t:o?eX(o):``,c=pt(s),l=_t(i);if(s&&!ln(s)&&!I(s)&&mo(po(i))){let o=_a(s),c=po(i),l=bo(o);l&&xo(o);let u=await x1(o,!!l||ho(c)||!!r);if(!a())return;if(u){Z(e,t,n,{archive:o,password:u});return}}Tc(e,e=>({listing:{path:s,parent:c,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:l,history:n?e.history:e.history.map((t,n)=>n===e.index&&s||t),index:e.index}))}},[il,Tc,dl,ul,mc,fl,ll]),Z=q.useCallback((e,t,n=!1,r)=>{let i=ml(e,t,n,r).finally(()=>{pl.current.get(e)===i&&pl.current.delete(e)});return pl.current.set(e,i),i},[ml]),hl=q.useRef(new Set),gl=q.useRef(new Set),_l=q.useRef(new Map),vl=q.useRef(0);q.useEffect(()=>{if(_l.current.size!==0)for(let[e,t]of[..._l.current]){let n=i.find(e=>e.id===t.id)?.listing;if((Ec.current.get(t.id)??0)!==t.token||!n||!Tt(n.path,t.path)||n.signature!==t.signature||(n.view?.sort??`name`)!==t.sort||(n.view?.sortDescending??!1)!==t.descending){_l.current.delete(e),t.settle(!1);continue}let r=t.offset+t.count;n.entries.length===r&&n.entries[r-1]===t.lastEntry?(_l.current.delete(e),t.settle(!0)):n.entries.length!==t.offset&&(_l.current.delete(e),t.settle(!1))}},[i]);let yl=(e,t,n,r,i)=>`${e} ${t} ${ge(n)} ${r} ${+!!i}`,bl=q.useCallback((e,t,n)=>el.current.has(e)?dp(t,n):t,[]),xl=q.useCallback(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||EY(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0))return;let i=Ec.current.get(e)??0,a=n.view?.sort??`name`,o=n.view?.sortDescending??!1,s=yl(e,i,n.path,a,o);if(gl.current.has(s))return;let c=`${s} ${r}`;if(hl.current.add(c))try{let s=await wd(n.path,r,a,o);q.startTransition(()=>{Tc(e,c=>{let l=c.listing;if((Ec.current.get(e)??0)!==i||!l||!Tt(l.path,n.path)||l.entries.length!==r||l.signature!==n.signature||(l.view?.sort??`name`)!==a||(l.view?.sortDescending??!1)!==o||(l.total??0)!==(n.total??0))return{};let u=[...l.entries,...cl(l.path,s.entries)],d=s.total,f=bl(e,u,iX(t,To));return d>0&&f.length>=d&&el.current.delete(e),{listing:{...l,entries:f,total:d}}})})}catch{}finally{hl.current.delete(c)}},[cl,Tc,bl,To]),Sl=q.useCallback(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||EY(t)!==`files`||!n||n.entries.length>=(n.total??0))return;let r=Ec.current.get(e)??0,i=n.view?.sort??`name`,a=n.view?.sortDescending??!1,o=yl(e,r,n.path,i,a);if(gl.current.add(o))try{let t=n.entries.length,o=n.total??0,s=0;for(;t<o;){if((Ec.current.get(e)??0)!==r)return;let c=X.current.tabs.find(t=>t.id===e)?.listing;if(!c||!Tt(c.path,n.path)||c.signature!==n.signature||(c.view?.sort??`name`)!==i||(c.view?.sortDescending??!1)!==a)return;let l=await wd(n.path,t,i,a,void 0,Math.min(SY,Math.max(o-t,1)));if((Ec.current.get(e)??0)!==r)return;if(l.entries.length===0)break;let u=cl(n.path,l.entries),d=t,f=l.total,p=++vl.current;if(!await new Promise(t=>{_l.current.set(p,{id:e,token:r,path:n.path,signature:n.signature,sort:i,descending:a,offset:d,count:u.length,lastEntry:u[u.length-1],settle:t}),q.startTransition(()=>{Tc(e,t=>{let o=t.listing;return(Ec.current.get(e)??0)!==r||!o||!Tt(o.path,n.path)||o.entries.length!==d||o.signature!==n.signature||(o.view?.sort??`name`)!==i||(o.view?.sortDescending??!1)!==a?{}:{listing:{...o,entries:[...o.entries,...u],total:f}}})})}))return;s+=u.length,t+=u.length,o=f}if(s===0)return;el.current.delete(e)}catch{}finally{gl.current.delete(o)}},[cl,Tc]),Cl=q.useCallback(async e=>{await Sl(e)},[Sl]),wl=J.id,Tl=EY(J),tu=J.listing?.entries.length??0,nu=J.listing?.total??0;q.useEffect(()=>{we.open&&we.query.length!==0&&(Tl!==`files`||tu>=nu||Sl(wl))},[we.open,we.query,wl,Tl,tu,nu,Sl]),q.useEffect(()=>{if(_p(Eo.mode,J.listing?.entries)!==`grid`||Tl!==`files`||tu>=nu||nu>CY||ln(J.listing?.path??``)||I(J.listing?.path??``))return;let e=window.setTimeout(()=>void Sl(wl),300);return()=>window.clearTimeout(e)},[Eo.mode,J.listing?.entries,wl,Tl,tu,nu,Sl,J.listing?.path]);let ru=q.useCallback((e,t)=>{let n=mO(t);n&&(pO(n)?(mc(),il(e),Tc(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Z(e,n))},[il,Z,Tc,mc]),iu=q.useCallback(async(e,t,n,r)=>{let i=tl(t);if(mc(),pO(t)){il(e),Tc(e,()=>({index:n,listing:null,loading:!1,error:null,fresh:!1}));return}let a=il(e);ul(e,t),Tc(e,()=>({index:n,listing:null,loading:!0,error:null,fresh:!1}));try{!ln(t)&&!I(t)&&fl(e,t,a);let o=ln(t)?await m7(t):I(t)?await r9(t):await Sd(t,!0,ns.current,St.current,r?.password??sX(t),e,!1,i);if(!a())return;if(r&&So(o)&&wo(r.archive,r.password).catch(()=>void 0),dl(o.path),o.unchanged){Tc(e,()=>({loading:!1}));return}if(nl(i,o.path,o.total),rl(i,o.path,o.entries.length,o.total),!tX(o,t))throw Error(`The listing answered for another folder.`);Tc(e,e=>({listing:ll(o),view:o.view??null,loading:!1,error:null,history:e.history.map((e,t)=>t===n?o.path:e),index:n}))}catch(i){if(!a())return;let o=_t(i);if(!ln(t)&&!I(t)&&mo(po(i))){let o=_a(t),s=po(i),c=bo(o);c&&xo(o);let l=await x1(o,!!c||ho(s)||!!r);if(!a())return;if(l){iu(e,t,n,{archive:o,password:l});return}}Tc(e,e=>({listing:{path:t,parent:pt(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:o,history:e.history.map((e,r)=>r===n?t:e),index:n}))}},[il,Tc,dl,ul,mc,fl,ll]),au=q.useCallback((e,t=!0,n=!0)=>{let{tabs:r,activeId:i}=X.current,o=(n?r.find(e=>e.id===i&&!e.hidden):void 0)?.group,s={...aX(e??fO(`home`)),group:o};return a(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&l(s.id),e&&!pO(e)&&Z(s.id,e),s.id},[Z]),ou=q.useCallback(e=>{for(let t of X.current.tabs)EY(t)===`files`&&Tt(eX(t),e)&&Z(t.id,e,!0)},[Z]),su=q.useCallback((e,t)=>{let n=ro(t);for(let r of X.current.tabs)r.listing?.entries.some(t=>Tt(t.fullPath,e))&&Tc(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>Tt(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[Tc]),cu=q.useRef(new Map);q.useLayoutEffect(()=>{let e=new Map;for(let t of i){let n=t.listing?.path??t.history[t.index]??``;if(n&&!I(n)&&s(n)){let t=_a(n);e.set(ge(t),t)}}let t=[...cu.current].filter(([t])=>!e.has(t)).map(([,e])=>e);cu.current=e,t.length>0&&(xa(t),nf(t),En(e=>e+1))},[i]);let lu=q.useCallback((e,t=!1)=>{t?au(fO(e)):ru(X.current.activeId,fO(e))},[au,ru]),uu=q.useCallback(()=>{let e=_i.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),pu=q.useCallback(e=>{let{tabs:t,activeId:n}=X.current,r=new Set(e);for(let e of t)r.has(e.id)&&e.splitWith&&r.add(e.splitWith);let i=t.filter(e=>r.has(e.id));if(i.length===0)return;let o=!1;for(let e of i)e.hidden||(o=!0,wi.current.push(TY(e)),wi.current.length>_Y&&wi.current.shift());o&&Ei([...wi.current]);let s=t.filter(e=>!r.has(e.id));if(s.length===0){let e=aX();a([e]),l(e.id);return}let c=Math.max(t.findIndex(t=>t.id===e[0]),0);a(s),r.has(n)&&l(s[Math.min(c,s.length-1)].id)},[]),mu=q.useCallback(e=>pu([e]),[pu]),hu=q.useCallback(()=>{let e=wi.current.pop();if(!e)return;Ei([...wi.current]);let t={...aX(e),fresh:!1};a(e=>[...e,t]),l(t.id),EY(t)===`files`&&Z(t.id,eX(t))},[Z]),gu=q.useCallback(e=>{let t=wi.current,n=t[e];if(!n)return;t.splice(e,1),Ei([...t]);let r={...aX(n),fresh:!1};a(e=>[...e,r]),l(r.id),EY(r)===`files`&&Z(r.id,eX(r))},[Z]),_u=q.useCallback(e=>{let t=X.current.tabs.find(t=>t.id===e);if(!t)return;let n={...aX(TY(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};a(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),l(n.id),EY(n)===`files`&&Z(n.id,eX(n),!0)},[Z]),vu=(e,t)=>{if(t.ctrlKey||t.metaKey)f(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),p.current=e;else{if(t.shiftKey&&p.current){let t=X.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(p.current),r=t.indexOf(e);if(n>=0&&r>=0){f(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),l(e);return}}f(new Set([e])),p.current=e,l(e)}},yu=q.useCallback((e,t)=>{a(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),bu=(t,n)=>{let r={id:xY(),name:t.trim()||e(`group`),color:n??yY[m.length%yY.length],collapsed:!1};return h(e=>[...e,r]),r},xu=(e,t)=>{a(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},wu=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Tu=(e,t)=>h(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Eu=e=>{h(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},ed=e=>{h(t=>t.filter(t=>t.id!==e)),a(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},rd=e=>{let t=X.current.tabs.filter(t=>t.group===e);h(t=>t.filter(t=>t.id!==e)),t.length>0&&pu(t.map(e=>e.id))},id=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let r={id:xY(),name:t.name,color:t.color,collapsed:!1},i=n.map(e=>({...aX(TY(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:r.id}));h(e=>[...e,r]),a(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...i),r}),l(i[0].id);for(let e of i)EY(e)===`files`&&Z(e.id,eX(e),!0)},od=e=>{let t=m.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(_(e=>[...e,{name:t.name,color:t.color,tabs:n.map(TY)}]),h(t=>t.filter(t=>t.id!==e)),pu(n.map(e=>e.id)))},sd=e=>{let t=g[e];if(!t)return;let n={id:xY(),name:t.name,color:t.color,collapsed:!1},r=t.tabs.map(e=>({...aX(e),fresh:!1,group:n.id}));if(r.length!==0){h(e=>[...e,n]),a(e=>[...e,...r]),_(t=>t.filter((t,n)=>n!==e)),l(r[0].id);for(let e of r){if(EY(e)!==`files`)continue;let t=eX(e);Z(e.id,t,!0),pO(t)||dl(t)}}},cd=(e,t)=>{if(!g[e]||t.length===0)return;let n=new Set(t),r=X.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(TY);r.length!==0&&(_(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),pu(t))},ld=e=>{let t={...aX(),group:e};a(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),h(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),l(t.id)},ud=(e,t,n=!1)=>{a(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},dd=e=>{a(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},md=e=>{a(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},hd=(e,t)=>{let n=b;S(null),n&&(n.kind===`rename-group`?wu(n.group,e):xu(n.tabs,bu(e,t).id))},gd=t=>{let n=i.filter(e=>!e.hidden),r=n.find(e=>e.id===t);if(!r)return[];let a=n.filter(e=>u.has(e.id)).map(e=>e.id),s=a.includes(t)&&a.length>1?a:[t],c=s.length>1,l=s.every(e=>n.find(t=>t.id===e)?.pinned),d=s.filter(e=>n.find(t=>t.id===e)?.group),f=[{label:e(`new_group`),icon:Q.jsx(ao,{size:14}),onSelect:()=>S({kind:`new-group`,tabs:s})},...m.map(e=>({label:e.name,icon:Q.jsx(gX,{style:{background:e.color}}),checked:s.every(t=>n.find(e=>e.id===t)?.group===e.id),onSelect:()=>xu(s,e.id)}))];d.length>0&&f.push({label:e(`remove_from_group`),icon:Q.jsx(_n,{size:14}),separatorBefore:!0,onSelect:()=>xu(s,null)}),g.forEach((t,n)=>{f.push({label:`${t.name} (${t.tabs.length})`,icon:Q.jsx(_X,{$color:t.color}),onSelect:()=>cd(n,s),...n===0?{group:e(`saved_groups`)}:{}})});let p=[];return c||p.push({label:e(`duplicate`),icon:Q.jsx(un,{size:14}),onSelect:()=>_u(r.id)}),p.push({label:c?`${e(l?`unpin_tabs`:`pin_tabs`)} (${s.length})`:r.pinned?e(`unpin_tab`):e(`pin_tab`),icon:Q.jsx(he,{size:14}),onSelect:()=>yu(s,!l)}),p.push({label:e(`group`),icon:Q.jsx(o,{size:16}),children:f,onSelect:()=>void 0}),p.push({label:c?`${e(`close_tabs`)} (${s.length})`:e(`close_tab`),icon:Q.jsx(_n,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of s)mu(e)}}),p},_d=(e,t,n)=>{u.has(e)||(f(new Set([e])),p.current=e),y({x:t,y:n,tab:e})},vd=n=>{let r=m.find(e=>e.id===n);return r?[{label:e(`new_tab_in_group`),icon:Q.jsx(ao,{size:14}),onSelect:()=>ld(r.id)},{label:e(`duplicate_group`),icon:Q.jsx(un,{size:14}),onSelect:()=>id(r.id)},{label:e(`save_group`),icon:Q.jsx(ot,{size:14}),onSelect:()=>od(r.id)},{label:e(`rename_group`),icon:Q.jsx(k,{size:14}),separatorBefore:!0,onSelect:()=>S({kind:`rename-group`,group:r.id,value:r.name})},{label:r.collapsed?e(`expand_group`):e(`collapse_group`),icon:Q.jsx(sn,{size:12}),onSelect:()=>Eu(r.id)},{label:e(`color`),icon:Q.jsx(ei,{size:16}),children:yY.map((t,n)=>({label:e(bY[n]),icon:Q.jsx(gX,{style:{background:t}}),checked:r.color===t,onSelect:()=>Tu(r.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:Q.jsx(_n,{size:14}),separatorBefore:!0,onSelect:()=>ed(r.id)},{label:e(`delete_group`),icon:Q.jsx(t,{size:14}),danger:!0,onSelect:()=>rd(r.id)}]:[]},bd=q.useCallback((e,t=!1)=>{t?au(e):ru(rX(X.current),e??fO(`home`))},[ru,au]),xd=q.useCallback(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;l(r[i].id)},[]),Cd=q.useCallback((e,t)=>{X.current.tabs.find(t=>t.id===e)?.splitWith===t&&(a(e=>e.filter(e=>e.id!==t)),Tc(e,()=>({splitWith:void 0})),dr(`primary`))},[Tc]),lf=q.useCallback(()=>{oe.current!==null&&window.clearTimeout(oe.current),oe.current=null,se.current=null,M(!1)},[]),uf=q.useCallback(()=>{let e=se.current;lf(),e&&Cd(e.hostId,e.paneId)},[lf,Cd]);q.useEffect(()=>()=>{oe.current!==null&&window.clearTimeout(oe.current),oe.current=null,se.current=null},[]),q.useEffect(()=>{if(!O)return;let e=0,t=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>A(!1))});return()=>{cancelAnimationFrame(t),cancelAnimationFrame(e)}},[O]);let df=q.useCallback(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||EY(n)!==`files`)return;if(se.current?.hostId===t){lf(),A(!0);return}se.current&&uf();let r=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(r){if(x()){Cd(t,r.id);return}se.current={hostId:t,paneId:r.id},M(!0),oe.current=window.setTimeout(()=>{oe.current=null,se.current=null,Cd(t,r.id),M(!1)},200);return}let i=eX(n),o={...aX(i),hidden:!0};M(!1),A(!x()),a(e=>[...e,o]),Tc(t,()=>({splitWith:o.id})),Z(o.id,i),dr(`primary`)},[lf,uf,Z,Tc,Cd]),ff=q.useCallback(e=>{rr(e)},[]),pf=q.useCallback(e=>{d1(`yafm.preview.width`,e)},[]),mf=q.useCallback((e,t,n)=>lr(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),hf=q.useCallback((e,t)=>mf(`gallery`,e,t),[mf]),gf=q.useCallback((e,t)=>mf(`recycle`,e,t),[mf]),_f=q.useCallback(e=>bi({tabId:c,kind:K,text:e}),[c,K]),vf=fo?ur===`secondary`?or??ir:ir??or:ir,bf=fo&&ur===`secondary`?ni.secondary:ni.primary,Sf=K===`files`?vf:cr.kind===K?cr.info:null,Cf=K===`files`?bf>1?tn(e,bf,`k_1_item_selected`,`count_items_selected`):void 0:cr.kind===K?cr.note:void 0,ep=q.useMemo(()=>K===`files`&&G.listing?function(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return tn(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:xt(n)})}(e,G.listing):U?.tabId===c&&U.kind===K?U.text:``,[K,G.listing,c,e,U]),tp=K===`files`?G.listing?.git??null:null,np=de&&de.platform!==`web`?de:null,rp=!np&&!R.available,ip=q.useRef(null),ap=e=>{e.preventDefault();let t=ip.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1);re(!0);let r=0,i=-1,a=!1,o=()=>{r=0,i>=0&&D(i)},s=e=>{i=Math.min(Math.max((e.clientX-t.left)/n,.2),.8),a=!0,r===0&&(r=requestAnimationFrame(o))},c=()=>{window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),r!==0&&(cancelAnimationFrame(r),r=0),a&&i>=0&&(D(i),d1(`yafm.split.ratio`,i)),re(!1)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)},op=(e,t,n)=>{t&&pr({x:e.clientX,y:e.clientY,directory:t,refresh:n})},cp=q.useCallback((e,t)=>{ri(n=>n[e]===t?n:{...n,[e]:t})},[]),lp=q.useCallback(e=>cp(`primary`,e),[cp]),fp=q.useCallback(e=>cp(`secondary`,e),[cp]);q.useEffect(()=>{K!==`files`&&ri(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[K]);let pp=(e,t)=>{ni[e]!==0&&ai(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},mp=async(e,t=!1)=>{let n=fr;if(pr(null),!n)return;let r=e===null?await uh(n.directory,t):await mh(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;mc(),si(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},hp=q.useCallback(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===rX(X.current));if(!t||t.index<=0)return;let n=t.history[t.index-1];n!==void 0&&iu(t.id,n,t.index-1)},[iu]),gp=q.useCallback(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===rX(X.current));if(!t||t.index>=t.history.length-1)return;let n=t.history[t.index+1];n!==void 0&&iu(t.id,n,t.index+1)},[iu]),vp=q.useCallback(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===rX(X.current)),n=t?nX(t):null;n&&bd(n)},[bd]),yp=q.useRef(null),bp=q.useCallback(()=>{for(let e of X.current.tabs)e.listing&&Z(e.id,e.listing.path,!0)},[Z]),xp=q.useCallback(e=>{wn(e),nn(t=>t&&{...t,showHidden:e.showHidden}),xn(e=>e+1),bp()},[bp]),Cp=q.useCallback(e=>{R.available&&Ef(e).then(xp,()=>void 0)},[xp]),wp=q.useCallback(()=>{R.available&&wf().then(wn,()=>wn(null))},[]),Tp=q.useCallback(e=>{e.length!==0&&(Ea(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),io())},[io]),Ep=q.useCallback(async e=>{let t=await oh(e);t.length!==0&&Tp(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Tp]),em=q.useCallback(e=>{let t=new Set(e);Ea(e=>e.filter(e=>!t.has(e.path)))},[]),tm=q.useCallback(async e=>{let t=xc.current;if(!t)return;let n=await oh(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>ge(e.path))),i=n.filter(e=>!r.has(ge(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};nn(a),await Su(a),hn(e=>e+1)},[]),nm=q.useCallback(async e=>{let t=xc.current;if(!t)return;let n=new Set(e.map(ge)),r=(t.favorites??[]).filter(e=>!n.has(ge(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};nn(i),await Su(i),hn(e=>e+1)},[]),rm=q.useCallback(()=>Ea([]),[]),im=q.useRef(-1),am=q.useCallback(e=>{ta(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),ra(e.move),e.entries.length>0&&io()},[io]),om=q.useCallback(async()=>{if(R.available)try{let e=await th();im.current=e.sequence,am(e)}catch{}},[am]),sm=q.useCallback(async e=>{e.length!==0&&await Em(e,!1)&&await om()},[om]),cm=q.useRef(Ta);cm.current=Ta;let lm=q.useRef(Sa);lm.current=Sa;let um=q.useRef(!1);q.useEffect(()=>{let e=z?.trayAutoShow??du().trayAutoShow,t=t=>{e&&i5(t)&&(lm.current||(um.current=!0),io())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{um.current&&window.setTimeout(()=>{um.current&&cm.current.length===0&&Ca(!1),um.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),window.addEventListener(n5,i),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),window.removeEventListener(n5,i),document.removeEventListener(`dragleave`,s)}},[io,z?.trayAutoShow]),q.useEffect(()=>{let e=e=>{let t=e.dataTransfer;t&&(e.type===`drop`||i5(t))&&e.preventDefault()};return window.addEventListener(`dragenter`,e),window.addEventListener(`dragover`,e),window.addEventListener(`drop`,e),()=>{window.removeEventListener(`dragenter`,e),window.removeEventListener(`dragover`,e),window.removeEventListener(`drop`,e)}},[]);let dm=q.useCallback(async()=>{let e=cm.current;if(e.length>0){let t=await oh(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Ea(e=>e.filter(e=>n.has(e.path)))}await om()},[om]),fm=q.useCallback(()=>{dm(),xn(e=>e+1),bp()},[dm,bp]),pm=q.useCallback(()=>{um.current=!1,Sa?Ca(!1):io()},[io,Sa]),gm=q.useCallback(async(t,n,r)=>{let i=await nh(t,n,r);if(i.cancelled)return;if(!i.ok){$(i.error??e(`the_files_could_not_be_transferred`));return}r&&em(t),xn(e=>e+1),bp(),om();let{tabs:a,activeId:o,activePane:s}=X.current,c=a.find(e=>e.id===rX({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&Tt(eX(c),n)&&(st.current+=1,L({directory:n,paths:i.created,token:st.current}))},[bp,om,em]);q.useEffect(()=>{if(R.available)return Si(`tray.action`,e=>{switch(e.type){case`close`:um.current=!1,Ca(!1);break;case`add`:Ep(e.paths??[]);break;case`remove`:em(e.paths??[]);break;case`clear`:rm();break;case`copy`:sm(e.paths??[]);break;case`drag-active`:um.current=!1;break;case`transfer`:{let t=e.paths??[],n=e.target??``;t.length>0&&n&&gm(t,n,e.move!==!1)}}})},[Ep,em,rm,sm,gm]),q.useEffect(()=>{if(!R.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await og(),t=n&&e.some(e=>{let t=Ci.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Ci.current=e,ui(e),t&&H(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),R.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let _m=q.useCallback(()=>{sg().then(()=>og().then(e=>{Ci.current=e,ui(e)},()=>void 0))},[]),vm=q.useCallback(e=>{cg(e)},[]);q.useEffect(()=>{if(!R.available)return;let e=()=>{dg().then(fi,()=>void 0)};return e(),Si(`fs.busy.changed`,t=>{t?.entries?fi(fg(t.entries)):e()})},[]),q.useEffect(()=>{if(!R.available)return;let e=!0,t=async()=>{if(!(document.hidden||!document.hasFocus()&&!lm.current))try{let t=await th();if(!e||t.sequence===im.current)return;im.current=t.sequence,am(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[am]);let ym=q.useCallback(async e=>{let t=e?await Ch():await wh();t.ok?(xn(e=>e+1),bp()):t.error&&!t.error.startsWith(`Nothing to`)&&$(t.error)},[bp]),bm=q.useRef(ts);q.useEffect(()=>{bm.current!==ts&&(bm.current=ts,bp())},[ts,bp]);let xm=q.useCallback((e,t,n=!1)=>{let{tabs:r}=X.current,i=r.find(t=>t.id===e);if(!i||EY(i)!==`files`)return Promise.resolve();let a=eX(i),o=xc.current?.defaultView??ad(),s={mode:i.view?.mode??o.mode,iconSize:i.view?.iconSize||o.iconSize||ad().iconSize,gridSize:i.view?.gridSize||o.gridSize||ad().gridSize,sort:i.view?.sort??ad().sort,sortDescending:i.view?.sortDescending??ad().sortDescending,...t};return Tc(e,()=>({view:s})),yp.current!==null&&(window.clearTimeout(yp.current),yp.current=null),n?rf(a,s).then(()=>void 0):(yp.current=window.setTimeout(()=>{yp.current=null,rf(a,s)},250),Promise.resolve())},[Tc]),Sm=q.useCallback(e=>{xm(rX(X.current),e)},[xm]),wm=q.useCallback(e=>{let t=xc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ad(),columns:e}};nn(n),Su(n)},[]),Tm=q.useCallback(e=>{let t=xc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ad(),showImages:e}};nn(n),Su(n)},[]),eh=q.useCallback(e=>{let t=xc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ad(),listPreviews:e}};nn(n),Su(n)},[]),ih=q.useCallback(e=>{let t=xc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ad(),showListCategories:e}};nn(n),Su(n)},[]),ah=q.useCallback(e=>{let t=xc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ad(),showGridCategories:e}};nn(n),Su(n)},[]),lh=q.useCallback(e=>{let t=xc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ad(),imageStripHeight:e}};nn(n),Su(n)},[]),dh=q.useCallback(e=>{let t=xc.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??ad(),gridSize:e.gridSize}};nn(n),Su(n)},[]),fh=q.useCallback((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||EY(i)!==`files`||!i.listing)return;let a=eX(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Tc(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),af(a,t,n,r)},[Tc]),ph=q.useCallback((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=iX(n,xc.current?.defaultView??ad());xm(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending},!0).catch(()=>void 0).then(()=>Z(e,eX(n),!0))},[xm,Z]),hh=q.useCallback((e,t,n=!1,r)=>{a(i=>{let a=i.findIndex(t=>t.id===e);if(a<0||e===t)return i;let o=r===void 0?i[a]:{...i[a],group:r??void 0,pinned:!r&&i[a].pinned},s=i.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?i:(s.splice(n?c+1:c,0,o),s)})},[]),gh=q.useCallback(()=>{sf().then(N,()=>N([]))},[]),_h=q.useCallback(async e=>{_(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(mO),n=t.some(e=>e!==null&&yJ(e))?await xJ().catch(()=>[]):[],r=t.map(e=>e!==null&&(!yJ(e)||bJ(e,n))?e:null);if(!r.some(e=>e!==null))return!1;let i=new Set(e.pinnedTabs??[]),o=r.map((t,n)=>t!==null&&(e.restoreTabs||i.has(n)));if(!o.some(Boolean))return!1;let s=r.map((e,t)=>t).filter(e=>o[e]),c=s.map(e=>({...aX(r[e]),fresh:!1,pinned:i.has(e)})),u=new Map(s.map((e,t)=>[e,t])),d=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>u.get(e)).filter(e=>e!==void 0&&!c[e].pinned);if(e.length!==0){d.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)c[n]={...c[n],group:t.id}}}a(c),h(d);let f=Math.min(Math.max(u.get(e.activeTab??0)??0,0),c.length-1),p=c[f].group;if(p&&d.some(e=>e.id===p&&e.collapsed)){let e=c.findIndex(e=>!e.group||!d.some(t=>t.id===e.group&&t.collapsed));e>=0&&(f=e)}l(c[f].id);let m=c[f];return(EY(m)===`files`?Z(m.id,eX(m),!0):Promise.resolve()).then(()=>{for(let e of c)e!==m&&EY(e)===`files`&&Z(e.id,eX(e),!0)}),!0},[Z]),vh=q.useCallback(e=>{let t=Cc.current;if(Cc.current=[],t.length===0)return;let n=t.filter(e=>!hY.has(e));for(let e of t)n.includes(e)||gY(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){ru(r[0].id,n[0]),gY(n[0]);for(let e of n.slice(1))au(e,!0,!1),gY(e);return}let i=n.map(e=>{let t=au(e,!0,!1);return gY(e),t}).at(-1);i&&setTimeout(()=>l(i),0)},[au,ru]),yh=q.useCallback(()=>{fu().then(e=>{nn(e),en(e.recentLimit),wp();let t=`${e.showHidden??``}|${e.hideDotfiles??``}`;Tn.current!==null&&Tn.current!==t&&(xn(e=>e+1),bp()),Tn.current=t;let n=bg(e.shortcuts);pn(n),function(e){Cg=e.trim()}(Sg(n,`openInNewTab`)),hn(e=>e+1),Sc.current||(Sc.current=!0,_h(e).then(e=>vh(e),()=>vh(!1)))},()=>{en(10),Sc.current=!0,vh(!1)})},[vh,bp,wp,_h]),bh=q.useCallback(()=>{yf().then(wt,()=>wt([]))},[]);q.useEffect(()=>Si(`history.changed`,()=>{bh(),cn(e=>e+1)}),[bh]);let xh=q.useCallback(()=>{cf().then(P,()=>P([]))},[]);q.useEffect(()=>{if(R.available)return R.on(e=>{e.type===`fs.drives.changed`&&xh()})},[xh]);let Sh=i.filter(e=>!e.hidden),Th=Sh.map(TY),Eh=Math.max(Sh.findIndex(e=>e.id===c),0),eg=Sh.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),tg=m.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Sh.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),ng=JSON.stringify([Th,Eh,eg,tg,g]);q.useEffect(()=>{if(!z)return;let e=(z.pinnedTabs?.length??0)>0||(z.tabGroups?.length??0)>0||(z.savedTabGroups?.length??0)>0;if(!z.restoreTabs&&!e&&eg.length===0&&tg.length===0&&g.length===0)return;let t=setTimeout(()=>void Cu(Th,Eh,eg,tg,g),700);return()=>clearTimeout(t)},[ng,z?.restoreTabs]),q.useEffect(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&EY(n)===`files`&&Z(n.id,eX(n),!0);let r=sp();r?.places||gh(),yh(),r?.drives||xh()},[Z,gh,yh,xh]),q.useEffect(()=>{let e=sp()?.info;if(e&&e.platform!==`web`)return;let t=!0,n,r=e=>{Sp().then(i=>{t&&(i.platform===`web`?(F(e=>e&&e.platform!==`web`?e:i),n=window.setTimeout(()=>r(e+1),vY)):F(i))},()=>{if(!t)return;let i=Math.min(300*2**Math.min(e,4),vY);n=window.setTimeout(()=>r(e+1),i)})};return r(0),()=>{t=!1,n!==void 0&&window.clearTimeout(n)}},[]),q.useEffect(()=>{if(sp()||ci().then(pe,()=>pe(null)),R.available)return Si(`update.checked`,()=>{ci().then(pe,()=>pe(null))})},[]),q.useEffect(()=>{if(!R.available)return;let t=Si(`share.pair.request`,e=>{e.requestId&&e.code&&T({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Si(`share.pair.code`,t=>{t.code&&$(e(`pairing_code_code`,{code:t.code}))}),r=Si(`share.pair.result`,t=>{t.ok===!1&&$(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),q.useEffect(()=>{let e=setInterval(()=>{document.hidden||xh()},3e4);return()=>clearInterval(e)},[xh]),q.useEffect(()=>{if(K===`home`){if(wc.current)bh(),xh();else{wc.current=!0;let e=sp();e?.recent?.entries||bh(),e?.drives?.drives||xh()}}},[K,G.id,bh,xh]),q.useEffect(()=>{if(R.available)return Si(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;eu(t).then(e=>{Object.keys(e).length!==0&&(dX(sl.current,t,e),a(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),q.useEffect(()=>{if(!R.available)return;let e=R.on(e=>{e.type===`app.resume`&&(pa(),window.setTimeout(()=>R.send({type:`app.ready`}),200))});return R.send({type:`app.ready`}),e},[]),q.useEffect(()=>{if(R.available)return Si(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=X.current,r=e.startup===!0;r&&hY.has(t)?gY(t):r&&!Sc.current?Cc.current.includes(t)||Cc.current.push(t):(r&&n.length===1&&n[0].fresh?ru(n[0].id,t):pO(t)?ru(rX(X.current),t):au(t,!0,!1),r&&gY(t))})},[ru,au]),q.useEffect(()=>{if(R.available)return Si(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;El(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(uX(al.current,t,e),a(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(uX(ol.current,t,n),a(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),q.useEffect(()=>{let e=e=>{if(n_(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),hp();return}if(e.key===`BrowserForward`){e.preventDefault(),gp();return}if(e.key===`Escape`&&we.open){e.preventDefault(),mc();return}let t=Tg(e);if(xg(B,`closeTab`,t)&&(e.preventDefault(),mu(rX(X.current))),xg(B,`newTab`,t)&&(e.preventDefault(),au()),xg(B,`reopenTab`,t)&&(e.preventDefault(),hu()),xg(B,`goBack`,t)&&(e.preventDefault(),hp()),xg(B,`goForward`,t)&&(e.preventDefault(),gp()),xg(B,`goUp`,t)&&(e.preventDefault(),vp()),xg(B,`find`,t)&&(e.preventDefault(),K===`files`?hc():gc()),xg(B,`location`,t)&&(e.preventDefault(),vn(e=>e+1)),xg(B,`home`,t)){e.preventDefault();let t=ce.find(e=>e.kind===`home`)?.path;t&&bd(t)}xg(B,`iconsView`,t)&&(e.preventDefault(),K===`files`&&Sm({mode:`grid`})),xg(B,`detailsView`,t)&&(e.preventDefault(),K===`files`&&Sm({mode:`list`})),xg(B,`nextTab`,t)&&(e.preventDefault(),xd(1)),xg(B,`previousTab`,t)&&(e.preventDefault(),xd(-1)),xg(B,`hidden`,t)&&(e.preventDefault(),Tf().then(xp,()=>void 0)),xg(B,`undo`,t)&&(e.preventDefault(),ym(!0)),xg(B,`redo`,t)&&(e.preventDefault(),ym(!1)),xg(B,`statusCenter`,t)&&(e.preventDefault(),hi(null),H(e=>!e)),xg(B,`historyPanel`,t)&&(e.preventDefault(),H(!1),hi(e=>e===`history`?null:`history`)),xg(B,`sharePanel`,t)&&(e.preventDefault(),H(!1),hi(e=>e===`share`?null:`share`)),xg(B,`closedTabsPanel`,t)&&(e.preventDefault(),H(!1),hi(e=>e===`closedTabs`?null:`closedTabs`)),xg(B,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(H(!1),hi(e=>e===`view`?null:`view`))),xg(B,`fileTray`,t)&&(e.preventDefault(),pm()),xg(B,`detailsPanel`,t)&&(e.preventDefault(),K===`files`||K===`recycle`||K===`gallery`)&&tr(e=>!e),xg(B,`overview`,t)&&(e.preventDefault(),hi(null),H(!1),lu(`home`)),xg(B,`recycleBin`,t)&&(e.preventDefault(),hi(null),H(!1),lu(`recycle`)),xg(B,`gallery`,t)&&(e.preventDefault(),hi(null),H(!1),lu(`gallery`)),xg(B,`settings`,t)&&(e.preventDefault(),hi(null),H(!1),lu(`settings`)),xg(B,`sidebar`,t)&&(e.preventDefault(),uu()),xg(B,`splitView`,t)?(e.preventDefault(),df()):Object.keys(B).some(e=>e!==`openInNewTab`&&xg(B,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),yc(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[B,K,we.open,mu,hu,au,hp,gp,vp,hc,gc,mc,yc,Sm,xd,bd,ce,bp,ym,df,lu,uu,pm,xp]),q.useEffect(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),hp()):(e.button===4||e.button===9)&&(e.preventDefault(),gp())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[hp,gp]),q.useEffect(()=>{if(R.available)return Si(`app.navigation`,e=>{switch(e?.direction){case`back`:hp();break;case`forward`:gp()}})},[hp,gp]);let rg=q.useMemo(()=>{let e=new Set;for(let t of i){if(EY(t)!==`files`)continue;let n=eX(t);if(!(!n||ln(n)||I(n))){if(s(n)){let t=pt(_a(n));t&&e.add(t)}else e.add(n)}}return[...e]},[i]),ig=rg.join(`\0`);q.useEffect(()=>{if(!R.available)return;let e=()=>R.send({type:`fs.watch`,payload:{paths:rg,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[ig,c]);let pg=EY(J)===`files`?eX(J):``,mg=ln(pg)||I(pg)?``:pg;q.useEffect(()=>{R.available&&R.send({type:`fs.focus`,payload:{path:mg||null}})},[mg]);let hg=q.useCallback(e=>{if(EY(e)!==`files`||e.loading)return;let t=eX(e);t&&Z(e.id,t,!0)},[Z]),_g=q.useCallback(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&hg(n)},[hg]),vg=q.useCallback(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(n&&(hg(n),n.splitWith)){let t=e.find(e=>e.id===n.splitWith);t&&hg(t)}},[hg]),yg=q.useRef(new Map),Eg=q.useRef(0),t_=q.useRef(c);q.useEffect(()=>{if(t_.current===c)return;t_.current=c;let e=Date.now();e-(yg.current.get(c)??0)<1e3||(yg.current.set(c,e),_g())},[c,_g]),q.useEffect(()=>{if(!R.available)return;let e=()=>{if(document.visibilityState!==`visible`)return;let e=Date.now();e-Eg.current<500||(Eg.current=e,vg())};return document.addEventListener(`visibilitychange`,e),window.addEventListener(`focus`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`focus`,e)}},[vg]),q.useEffect(()=>{if(!R.available)return;let e=e=>{if(document.hidden)return;let{tabs:t,activeId:n}=X.current;for(let r of t){if(EY(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=eX(r);t&&(ln(t)||I(t))&&Z(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Z]);let i_=q.useCallback((e,t)=>{let n=!0;for(let r of X.current.tabs){let i=r.listing;if(EY(r)!==`files`||!i||!Tt(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>Tt(t.fullPath,e.path)))){n=!1;continue}let a=iX(r,To);Tc(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>Tt(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(up(i,l,a),0,l),(n.total??0)>i.length&&el.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[Tc,To]);q.useEffect(()=>{if(R.available)return Si(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&i_(t,e.entries))return;let n=X.current.tabs.filter(e=>EY(e)===`files`&&Tt(eX(e),t)),r=X.current.tabs.filter(e=>{let n=eX(e);return EY(e)===`files`&&n.length>0&&s(n)&&Tt(_a(n),t)});if(n.length!==0||r.length!==0){ms(t);for(let e of r){let n=X.current.tabs.find(t=>t.id===e.id),r=n?eX(n):``;n&&EY(n)===`files`&&!n.loading&&s(r)&&Tt(_a(r),t)&&Z(e.id,r,!0)}n.length!==0&&(yd(t),Sd(t,!0,ts,0,void 0,void 0,!0).then(e=>{let t=async t=>{let n=pl.current.get(t);n&&await n;let r=X.current.tabs.find(e=>e.id===t);r&&EY(r)===`files`&&r.listing&&Tt(r.listing.path,e.path)&&Tc(t,()=>({listing:ll(lX(r.listing,e,iX(r,To)))}))};for(let e of n)t(e.id)},()=>void 0))}})},[ts,Z,Tc,i_,To,ll]);let a_=G.index>0,o_=G.index<G.history.length-1,s_=(e,t)=>{let n=iX(e,To),r=e.listing?.archive??null,i=r?.isArchive===!0,a=i&&r?.writable===!0;return Q.jsx(eC,{platform:de?.platform,busyPaths:di,confirmDelete:z?.confirmDelete??du().confirmDelete,cutPaths:ba,previewVideoAudio:z?.previewVideoAudio??du().previewVideoAudio,previewVideoAutoplay:z?.previewVideoAutoplay??du().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?ar:sr,onActivate:()=>dr(t?`primary`:`secondary`),enableShortcuts:!fo||(t?ur===`primary`:ur===`secondary`),error:e.error,find:e.id===J.id?{...we,currentPath:sc<0?null:oc[sc]}:void 0,selectMatchesToken:e.id===J.id?rt:0,selectRequest:e.id===J.id?at:null,imageStripHeight:cs,listing:e.listing,loading:e.loading,onImageStripHeight:lh,readOnly:i&&!a||ln(e.listing?.path??``)||I(e.listing?.path??``),onOpen:(t,n)=>{n?au(t):Z(e.id,t)},onOpenFile:(t,n)=>{ln(t)?g7(t).catch(e=>void $(_t(e))):I(t)?a9(t).catch(e=>void $(_t(e))):ti(t)?(async()=>{xe(t)||await pd(t)?n?au(t):await Z(e.id,t):fd(t)})():s(t)?(async()=>{let e=await tf(t,St.current,sX(t));if(!e.path&&mo(e.errorStatus)){let n=_a(t),r=bo(n);r&&xo(n);let i=await x1(n,!!r);i&&(e=await tf(t,St.current,i),function(e){return typeof e==`string`&&e.length>0}(e.path)&&wo(n,i).catch(()=>void 0))}e.path?fd(e.path):e.error&&$(e.error)})():fd(t)},onRefresh:()=>{let t=e.listing?.path;t&&ou(t)},onLoadMore:()=>void xl(e.id),onLoadRest:()=>void Sl(e.id),onEnsureComplete:()=>void Cl(e.id),onRename:su,onSelectionCountChange:t?lp:fp,onSetTags:(t,n,r)=>fh(e.id,t,n,r),selectionMenuRequest:t?V.primary:V.secondary,onSort:t=>ph(e.id,t),showSortControls:!0,onPaste:fm,onClipboardChanged:()=>void om(),onTransfer:gm,onAddToTray:e=>void Ep(e),onAddFavorite:e=>void tm(e),onRemoveFavorite:e=>void nm(e),favoritePaths:an,onExtractArchive:(e,t)=>void T_(e,t),onExtractArchiveEntries:(e,t)=>void S_(e,t),onOpenAsArchive:e=>void t1(e),onAddToStartMenu:(e,t,n)=>void e1(e,t,n),openOnSingleClick:z?.openOnSingleClick??du().openOnSingleClick,pendingRename:oi&&t===(ur===`primary`)&&Tt(oi.directory,e.listing?.path??``)?oi.path:null,pendingRenameToken:oi?.token??0,refreshToken:yn,shortcuts:B,showCheckboxes:z?.showCheckboxes??du().showCheckboxes,showImages:ss,listPreviews:ds,view:n})},c_=we.open&&Q.jsx(pF,{current:sc,focusToken:tt,matchCase:we.matchCase,mode:we.mode,onClose:mc,onMatchCase:()=>Te(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Te(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>bc(1),onPrevious:()=>bc(-1),onQuery:e=>Te(t=>({...t,query:e})),onRegex:()=>Te(e=>({...e,regex:!e.regex})),query:we.query,regex:we.regex,total:oc.length,onSelectMatches:oc.length>0?()=>it(e=>e+1):void 0}),l_=td(K===`files`?G.listing:null),u_=td(uo?uo.listing:null),d_=l_.archived,f_=l_.writable,m_=l_.encrypted,__=l_.actionsVisible,v_=l_.extractable,y_=l_.encodable,b_=l_.supportsInPlace,x_=async(e,t,n)=>{let r=_a(e),i=await Ed(r,t,St.current,sX(r),n.deleteAfter,n);if(!i.ok&&mo(i.errorStatus)){let e=bo(r);e&&xo(r);let a=await x1(r,!!e||ho(i.errorStatus));a&&(i=await Ed(r,t,St.current,a,n.deleteAfter,n),Co(i.ok,i.written)&&wo(r,a).catch(()=>void 0))}return i.cancelled?{error:null,nested:[]}:{error:i.ok?null:i.error??``,nested:i.ok?i.nestedSkipped??[]:[]}},S_=async(t,n)=>{if(t.length===0)return;let r=_a(t[0]),i=pt(r),a=n===`here`?i:await h1(i??void 0);if(!a)return;let o=await ef(t,a,St.current,sX(r));if(!o.ok&&mo(o.errorStatus)){let e=bo(r);e&&xo(r);let n=await x1(r,!!e||ho(o.errorStatus));n&&(o=await ef(t,a,St.current,n),Co(o.ok,o.written)&&wo(r,n).catch(()=>void 0))}if(o.cancelled)return;if(!o.ok){$(o.error??e(`could_not_extract_the_archive`));return}fs(),ou(a);let s=pt(a);s&&ou(s)},C_=async(e,t)=>{let n=pt(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t;if(Tt(e,so))t=G.listing?.entries??[];else{let n=async t=>await Sd(e,!1,!1,St.current,t);try{t=(await n(sX(e))).entries}catch(r){let i=po(r);if(!mo(i))throw r;let a=bo(e);a&&xo(e);let o=await x1(e,!!a||ho(i));if(!o)return null;try{let r=await n(o);t=r.entries,So(r)&&wo(e,o).catch(()=>void 0)}catch(e){return $(_t(e)),null}}}r=!(t.length===1&&t[0].isDirectory)}let i=d(n);return r?`${n.replace(/[\\/]+$/,``)}${i}${oX(e)}`:n},w_=async(t,n)=>{let r=[],i=[];for(let{archive:e,target:a}of t){let o=await x_(e,a,n);i.push(...o.nested),o.error!==null&&r.push(o.error.length>0&&t.length>1?`${ro(e)}: ${o.error}`:o.error)}fs();for(let e of new Set([...t.map(e=>e.target),so]))ou(e);let a=[];if(r.length>0&&a.push(`${e(`could_not_extract_the_archive`)}
${r.join(`
`)}`),i.length>0&&a.push(`${e(`some_inner_archives_were_not_extracted`)}
${i.join(`
`)}`),a.length>0&&$(a.join(`

`)),r.length>0)return;let o=n.deleteAfter&&s(so)?t.find(e=>Tt(_a(so),e.archive)):void 0;if(o){let e=pt(o.archive)??so;Tc(G.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Z(G.id,e,!0)}},T_=async(e,t)=>{let n=e.map(_a);if(n.length===0)return;let r=await nd([...new Set(n)]),i=n.map((t,n)=>({archive:t,path:e[n]})).filter(({archive:e})=>{let t=r[e];return t?.isArchive===!0&&t.supportsExtraction===!0});if(i.length===0)return;let a=i.map(({path:e})=>e),o=i.map(({archive:e})=>e),s=o.every(e=>r[e]?.supportsInPlace===!0),c={deleteAfter:t.deleteAfter??!1,inPlace:(t.inPlace??!1)&&s,nested:t.nested};if(t.base===`choose`){let e=await C_(o[0],`here`);if(!e)return;vr({paths:a,destination:e,count:o.length,deleteAfter:c.deleteAfter&&s,inPlace:c.inPlace,nested:c.nested??z?.extractNestedArchives??!1,supportsInPlace:s,extractable:!0});return}let l=[];for(let e of o){let n=await C_(e,t.base);n&&l.push({archive:e,target:n})}await w_(l,c)},E_=async(e,t)=>{await T_([e],t)},e1=async(t,n,r)=>{if(de?.platform!==`windows`)return;let i=await rh(t,n,r);i.ok?r&&!i.pinned&&$(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):$(i.error??e(`could_not_add_the_shortcut`))},t1=async t=>{if(!await Td(t)){$(e(`this_file_could_not_be_opened_as_an_archive`));return}let n=X.current.tabs.find(e=>e.id===X.current.activeId)??X.current.tabs[0];n?(ae(t),Z(n.id,t)):nf([t])},n1=async e=>{v_&&await E_(so,e)},r1=async()=>{v_&&await E_(so,{base:`choose`})},i1=e=>{if(!d_||!y_)return;let t=Number(e);yt(t),St.current=t,Z(G.id,so,!0)},a1=K===`home`&&!!z?.overviewBanner,o1=Q.jsxs(bX,{children:[Q.jsx(SX,{"data-shortcut":e_(B.goBack),disabled:!a_,onClick:e=>{G.index>0&&wg(e)?au(G.history[G.index-1]):hp()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),xr({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:Q.jsx(ee,{})}),Q.jsx(SX,{"data-shortcut":e_(B.goForward),disabled:!o_,onClick:e=>{G.index<G.history.length-1&&wg(e)?au(G.history[G.index+1]):gp()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),xr({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:Q.jsx(le,{})}),Q.jsx(SX,{"data-shortcut":e_(B.goUp),disabled:K!==`files`||!co,onClick:e=>{co&&(wg(e)?au(co):bd(co))},title:e(`up_one_level`),type:`button`,children:Q.jsx(_e,{})}),Q.jsx(SF,{focusToken:gn,icon:ps,label:K===`files`?void 0:e(cO[K]),onContextMenu:K===`files`?(e,t,n)=>wr({x:t,y:n,path:e}):void 0,onNavigate:bd,path:K===`files`?so:oo}),K===`files`&&(!d_||f_)&&Q.jsx(SX,{onClick:e=>op(e,so,()=>void Z(G.id,so,!0)),title:e(`new_folder_or_file`),type:`button`,children:Q.jsx(ao,{})}),Q.jsx(SX,{"data-shortcut":e_(B.find),onClick:()=>K===`files`?hc():gc(),title:e(`search`),type:`button`,children:Q.jsx(ie,{})}),K===`files`&&ni.primary>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(cY,{}),Q.jsx(SX,{onClick:e=>pp(`primary`,e),title:e(`selection_menu`),type:`button`,children:Q.jsx(w,{})})]}),Q.jsx(`span`,{ref:yi,style:{display:`contents`}}),d_&&__&&Q.jsxs(CX,{children:[Q.jsx(cY,{}),m_&&Q.jsxs(wX,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[Q.jsx(bt,{size:12}),e(`encrypted`)]}),v_&&Q.jsx(SX,{onClick:()=>void r1(),onContextMenu:e=>{e.preventDefault(),hr({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:Q.jsx(ot,{})}),y_&&Q.jsx(dn,{icon:Q.jsx(yr,{size:15}),onChange:i1,options:wY.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(wY.find(e=>e.value===String(vt))?.label??`auto`)}`,value:String(vt)})]})]}),s1=ct.open?{...ct,index:ft}:null,c1=t=>{let r=pO(t);return r?e(cO[r]):n(t,is)??fn(t,as)??g_(os,t,gO(t)||e(`files`))},l1=q.useMemo(()=>({columns:ia,gridSize:da,iconSize:ma,mode:la,sort:`name`,sortDescending:!1}),[ia,da,ma,la]),f1=q.useMemo(()=>({...Eo,columns:[],mode:`grid`}),[Eo]),m1=Sn?.showHidden??z?.showHidden??!1,g1=Sn?.dotfilesHidden??(de?.platform===`linux`||de?.platform===`windows`&&(z?.hideDotfiles??du().hideDotfiles)),_1=q.useMemo(()=>[{id:`hidden`,label:e(`show_hidden_files`),checked:m1,onChange:Cp}],[m1,Cp,e]),v1=q.useMemo(()=>K===`recycle`?{autoMode:!0,columnList:wq,columns:ia,defaults:ad(),global:!1,onChange:ya,onColumns:ga,onShowGridCategories:ah,onShowImages:va,onShowListCategories:ih,onShowListPreviews:eh,resetSizes:{iconSize:18},resetWidths:!1,showGridCategories:us,showImages:sa,showListCategories:ls,showListPreviews:ds,toggles:_1,togglesTitle:`display`,view:l1}:K===`gallery`?{columnsPanel:!1,defaults:ad(),listIconSize:!1,modeSwitch:!1,onChange:dh,toggles:_1,togglesTitle:`display`,view:f1}:{autoMode:!0,defaults:ad(),onChange:Sm,onColumns:wm,onShowGridCategories:ah,onShowImages:Tm,onShowListCategories:ih,onShowListPreviews:eh,showGridCategories:us,showImages:ss,showListCategories:ls,showListPreviews:ds,toggles:_1,togglesTitle:`display`,view:Eo},[K,ia,sa,l1,ga,va,ya,f1,dh,Eo,Sm,wm,ss,ls,us,ds,Tm,eh,ih,ah,_1]);return Q.jsx(p_,{value:os,children:Q.jsxs(mX,{$rounded:ye,children:[Q.jsx(mk,{settings:z,theme:rn}),Q.jsx(pK,{activeId:G.id,closedTabs:Ti,groups:m.map(e=>({...e,count:Sh.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:mu,onGroupContextMenu:(e,t,n)=>y({x:t,y:n,group:e}),onNewTab:()=>au(),onReorder:hh,onReorderGroup:ud,onReorderGroupToEnd:md,onReorderToEnd:dd,savedGroups:g.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:sd,onOpenHistory:e=>lu(`history`,e),onRestoreClosed:gu,onTabContextMenu:_d,onTabSelect:vu,onToggleGroup:Eu,onTransferToTab:gm,onSelect:l,viewMenu:v1,tasks:li,onClearTasks:_m,onCancelTask:vm,activityOpen:pi,onActivityOpenChange:H,panel:mi,onPanelChange:hi,trayCount:Ta.length+ea.length,trayVisible:Sa,onToggleTray:pm,split:fo,canSplit:K===`files`,onToggleSplit:df,details:er,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>tr(e=>!e),currentFolder:K===`files`&&!ln(so)&&!I(so)?so:``,shortcuts:B,tabs:i.filter(e=>!e.hidden).map(t=>{let r=EY(t),a=eX(t),o=t.splitWith?i.find(e=>e.id===t.splitWith):void 0,s=o?eX(o):``;return{id:t.id,kind:r,path:o?`${a}  |  ${s}`:a,place:r===`files`?h_(os,a):void 0,archive:r===`files`&&t.listing?.archive?.isArchive===!0,split:!!o,pinned:t.pinned,groupId:t.group,title:r===`files`?n(a,is)??fn(a,as)??g_(os,a,ro(a)||e(`files`)):e(cO[r]),partner:o?{title:n(s,is)??fn(s,as)??g_(os,s,ro(s)||e(`files`)),place:h_(os,s)}:void 0}})}),Q.jsxs(hX,{children:[Q.jsx(SV,{activeKind:K,asideRef:_i,currentPath:K===`files`?oo:``,drives:ue,favoritePaths:an,historyVersion:on,onAddFavorite:e=>void tm(e),onNavigate:bd,onOpenView:lu,onRemoveFavorite:e=>void nm(e),onSettingsChanged:()=>{gh(),yh()},platform:de?.platform,homePath:ce.find(e=>e.kind===`home`)?.path??``,places:ce,recent:Ct,recentLimit:Et,version:mn}),Q.jsxs(vX,{ref:cc,children:[Q.jsxs(rZ,{children:[Q.jsxs(iZ,{children:[K!==`files`&&(a1?Q.jsx(xX,{children:o1}):o1),Q.jsx(yX,{children:Q.jsxs(q.Suspense,{fallback:null,children:[K!==`files`&&ct.open&&Q.jsx(pF,{current:ft,focusToken:ut,matchCase:ct.matchCase,mode:ct.mode,onClose:_c,onMatchCase:()=>lt(e=>({...e,matchCase:!e.matchCase})),onMode:()=>lt(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>vc(1),onPrevious:()=>vc(-1),onQuery:e=>lt(t=>({...t,query:e})),onRegex:()=>lt(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:ct.query,regex:ct.regex,total:ht,onSelectMatches:K===`gallery`||K===`recycle`?()=>it(e=>e+1):void 0}),K===`files`?fo&&uo?Q.jsxs(EX,{ref:ip,children:[Q.jsxs(eZ,{$eased:!te,style:{flex:go?1:E},children:[Q.jsxs(TX,{$active:ur===`primary`,onPointerDown:()=>dr(`primary`),children:[Q.jsx(SX,{"data-shortcut":e_(B.goBack),disabled:!a_,onClick:e=>{let t=G.index-1;t<0||(wg(e)?au(G.history[t]):iu(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),xr({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:Q.jsx(ee,{})}),Q.jsx(SX,{"data-shortcut":e_(B.goForward),disabled:!o_,onClick:e=>{let t=G.index+1;t>=G.history.length||(wg(e)?au(G.history[t]):iu(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),xr({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:Q.jsx(le,{})}),Q.jsx(SX,{"data-shortcut":e_(B.goUp),disabled:!co,onClick:e=>{co&&(wg(e)?au(co):Z(G.id,co))},title:e(`up_one_level`),type:`button`,children:Q.jsx(_e,{})}),Q.jsx(SF,{focusToken:ur===`primary`?gn:void 0,onContextMenu:(e,t,n)=>wr({x:t,y:n,path:e}),onNavigate:(e,t)=>t?au(e):void Z(G.id,e),path:so}),Q.jsx(SX,{onClick:e=>op(e,so,()=>void Z(G.id,so,!0)),title:e(`new_folder_or_file`),type:`button`,children:Q.jsx(ao,{})}),Q.jsx(SX,{"data-shortcut":e_(B.find),onClick:hc,title:e(`search`),type:`button`,children:Q.jsx(ie,{})}),ni.primary>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(cY,{}),Q.jsx(SX,{onClick:e=>pp(`primary`,e),title:e(`selection_menu`),type:`button`,children:Q.jsx(w,{})})]})]}),s_(G,!0),ur===`primary`&&c_]}),Q.jsx(tZ,{$closing:j,onDoubleClick:()=>D(.5),onPointerDown:ap,title:e(`drag_to_resize_double_click_to_reset`)}),Q.jsxs(eZ,{$eased:!te,$folded:go,style:{flex:go?0:1-E},children:[Q.jsxs(TX,{$active:ur===`secondary`,onPointerDown:()=>dr(`secondary`),children:[Q.jsx(SX,{"data-shortcut":e_(B.goBack),disabled:uo.index<=0,onClick:e=>{let t=uo.index-1;t<0||(wg(e)?au(uo.history[t]):iu(uo.id,uo.history[t],t))},onContextMenu:e=>{uo.index<=0||(e.preventDefault(),xr({x:e.clientX,y:e.clientY,tab:uo,direction:`back`}))},title:e(`back`),type:`button`,children:Q.jsx(ee,{})}),Q.jsx(SX,{"data-shortcut":e_(B.goForward),disabled:uo.index>=uo.history.length-1,onClick:e=>{let t=uo.index+1;t>=uo.history.length||(wg(e)?au(uo.history[t]):iu(uo.id,uo.history[t],t))},onContextMenu:e=>{uo.index>=uo.history.length-1||(e.preventDefault(),xr({x:e.clientX,y:e.clientY,tab:uo,direction:`forward`}))},title:e(`forward`),type:`button`,children:Q.jsx(le,{})}),Q.jsx(SX,{"data-shortcut":e_(B.goUp),disabled:!yo,onClick:e=>{yo&&(wg(e)?au(yo):Z(uo.id,yo))},title:e(`up_one_level`),type:`button`,children:Q.jsx(_e,{})}),Q.jsx(SF,{focusToken:ur===`secondary`?gn:void 0,onContextMenu:(e,t,n)=>wr({x:t,y:n,path:e}),onNavigate:(e,t)=>t?au(e):void Z(uo.id,e),path:vo}),(!u_.archived||u_.writable)&&Q.jsx(SX,{onClick:e=>op(e,vo,()=>void Z(uo.id,vo,!0)),title:e(`new_folder_or_file`),type:`button`,children:Q.jsx(ao,{})}),Q.jsx(SX,{"data-shortcut":e_(B.find),onClick:hc,title:e(`search`),type:`button`,children:Q.jsx(ie,{})}),ni.secondary>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(cY,{}),Q.jsx(SX,{onClick:e=>pp(`secondary`,e),title:e(`selection_menu`),type:`button`,children:Q.jsx(w,{})})]})]}),s_(uo,!1),ur===`secondary`&&c_]})]}):Q.jsxs(Q.Fragment,{children:[o1,Q.jsxs(nZ,{children:[s_(G,!0),c_]})]}):K===`home`?Q.jsx(lY,{platform:de?.platform,drives:ue,find:s1,historyVersion:on,onSearchMatches:gt,homePath:ce.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:xh,onHistoryChanged:()=>cn(e=>e+1),onAddToTray:e=>void Ep(e),onAddFavorite:e=>void tm(e),onRemoveFavorite:e=>void nm(e),favoritePaths:an,onExtractArchive:(e,t)=>void T_(e,t),onOpenAsArchive:e=>void t1(e),onAddToStartMenu:(e,t,n)=>void e1(e,t,n),settingsVersion:mn,theme:rn,onOpen:bd,onLayoutChanged:yh,onPlacesChanged:N,onRecentCleared:bh,places:ce,recent:Ct,recentLimit:Et,visibilityVersion:yn}):K===`settings`?Q.jsx(uY,{appInfo:de,find:s1,focusSection:me,onSearchMatches:gt,onSettingsChanged:yh}):K===`gallery`?Q.jsx(dY,{platform:de?.platform,toolbarSlot:vi,onStatusChange:_f,confirmDelete:z?.confirmDelete??du().confirmDelete,find:s1,onSearchMatches:gt,openOnSingleClick:z?.openOnSingleClick??du().openOnSingleClick,onAddToTray:e=>void Ep(e),onAddFavorite:e=>void tm(e),onRemoveFavorite:e=>void nm(e),favoritePaths:an,onExtractArchive:(e,t)=>void T_(e,t),onOpenAsArchive:e=>void t1(e),onAddToStartMenu:(e,t,n)=>void e1(e,t,n),shortcuts:B,showCheckboxes:z?.showCheckboxes??du().showCheckboxes,selectMatchesToken:rt,onPreviewChange:hf,visibilityVersion:yn,view:Eo}):K===`history`?Q.jsx(pY,{find:s1,onOpen:(e,t)=>t?au(e):bd(e),onSearchMatches:gt,onStatusChange:_f,toolbarSlot:vi}):Q.jsx(fY,{find:s1,toolbarSlot:vi,columns:ia,gridSize:da,iconSize:ma,listPreviews:ds,imageStripHeight:cs,mode:la,onImageStripHeight:lh,onStatusChange:_f,onOpenLocation:bd,onShowDetails:()=>tr(!0),platform:de?.platform,selectMatchesToken:rt,showPreview:sa,onPreviewChange:gf,showHidden:m1,dotfilesHidden:g1,showListCategories:ls,showGridCategories:us})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&Q.jsx(b6,{emptyNote:e(`nothing_selected`),info:Sf,onWidth:ff,onWidthCommit:pf,open:er,platform:de?.platform,selectionNote:Cf,videoAudio:z?.previewVideoAudio??du().previewVideoAudio,videoAutoplay:z?.previewVideoAutoplay??du().previewVideoAutoplay,width:nr})]}),Q.jsx(aZ,{style:{bottom:lc.bottom},children:(ep||np||rp||tp)&&Q.jsxs(oZ,{$right:!0,ref:lc.setCard,children:[ep&&Q.jsx(sZ,{title:ep,children:ep}),!rp&&Q.jsx(cD,{}),tp&&Q.jsx(wT,{git:tp}),np?Q.jsxs(Q.Fragment,{children:[Q.jsxs(`span`,{children:[`v`,np.version,` · `,np.platform]}),np.debug&&Q.jsx(uZ,{children:`debug`}),fe?.available&&Q.jsxs(cZ,{onClick:e=>{ve(`updates`),lu(`settings`,wg(e))},title:e(`version_version_is_available`,{version:fe.latest}),type:`button`,children:[Q.jsx(lZ,{}),e(`update_available`)]})]}):rp?Q.jsx(`span`,{children:e(`browser_preview`)}):null]})})]})]}),fr&&Q.jsx(ev,{creationOnly:!0,directory:fr.directory,menu:{x:fr.x,y:fr.y,paths:[],background:!0},onClose:()=>pr(null),onCreateFile:e=>void mp(e),onCreateFolder:e=>void mp(null,e),platform:de?.platform,shortcuts:B}),Cr&&Q.jsx(ev,{allowCompression:!0,directory:pt(Cr.path)??Cr.path,archiveCapabilities:G.listing?.archive,menu:{x:Cr.x,y:Cr.y,paths:[Cr.path]},onAddToTray:e=>void Ep(e),onAddFavorite:e=>void tm(e),onRemoveFavorite:e=>void nm(e),favoritePaths:an,onExtractArchive:(e,t)=>void T_(e,t),onExtractArchiveEntries:(e,t)=>void S_(e,t),onOpenAsArchive:e=>void t1(e),onAddToStartMenu:(e,t,n)=>void e1(e,t,n),onArchiveCreated:e=>{e&&ou(pt(Cr.path)??Cr.path)},onClose:()=>wr(null),onCompressTo:(e,t)=>Er({paths:e,name:t}),onCopy:(e,t)=>void Em(e,t),onDelete:e=>void ch(e,!1).then(()=>ou(pt(Cr.path)??Cr.path)),onOpen:(e,t)=>t?au(e):void Z(G.id,e),onOpenFile:e=>void fd(e),onPaste:e=>void sh(e).then(t=>{t.ok&&ou(e)}),onRefresh:()=>ou(Cr.path),platform:de?.platform,shortcuts:B,target:{path:Cr.path,isDirectory:!0}}),Tr&&Q.jsx(mv,{initialDirectory:pt(Cr?.path??so)??so,initialName:Tr.name,onCancel:()=>Er(null),onCompress:async e=>{let t=await ag(Tr.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&$(t.error),t.ok)}}),br&&Q.jsx(d0,{items:[{label:c1(br.tab.history[br.tab.index]??``),icon:Q.jsx(hO,{location:br.tab.history[br.tab.index]??``}),tooltip:br.tab.history[br.tab.index]??``,disabled:!0,onSelect:()=>void 0},...br.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>br.direction===`back`?e<br.tab.index:e>br.tab.index).sort((e,t)=>br.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:c1(e),icon:Q.jsx(hO,{location:e}),tooltip:e,onSelect:()=>{let n=br.tab;xr(null),iu(n.id,e,t)}}))],onClose:()=>xr(null),x:br.x,y:br.y}),v&&`tab`in v&&Q.jsx(d0,{items:gd(v.tab),onClose:()=>y(null),x:v.x,y:v.y}),v&&`group`in v&&Q.jsx(d0,{items:vd(v.group),onClose:()=>y(null),x:v.x,y:v.y}),b&&Q.jsx(ry,{colors:b.kind===`new-group`?yY.map((t,n)=>({value:t,label:e(bY[n])})):void 0,confirmLabel:e(`ok`),initial:b.kind===`rename-group`?b.value:e(`group`),initialColor:b.kind===`new-group`?yY[m.length%yY.length]:void 0,onCancel:()=>S(null),onConfirm:hd,title:b.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),Q.jsx(oY,{}),mr&&Q.jsx(d0,{items:[{label:e(`extract_here`),onSelect:()=>void n1({base:`here`})},...b_?[{label:e(`extract_here_and_free_the_archive_s_space`),onSelect:()=>void n1({base:`here`,deleteAfter:!0,inPlace:!0})}]:[],{label:e(`extract_here_and_unpack_the_inner_archives`),onSelect:()=>void n1({base:`here`,nested:!0})},...b_?[{label:e(`extract_here_free_the_space_and_unpack_the_inner_archives`),onSelect:()=>void n1({base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})}]:[],{label:e(`extract_to_a_folder_named_after_the_archive`),separatorBefore:!0,onSelect:()=>void n1({base:`named`})},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void n1({base:`auto`})},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void n1({base:`here`,deleteAfter:!0})},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void n1({base:`named`,deleteAfter:!0})},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void n1({base:`auto`,deleteAfter:!0})},{label:e(`extract_to`),separatorBefore:!0,onSelect:()=>void n1({base:`choose`})}],onClose:()=>hr(null),x:mr.x,y:mr.y}),_r&&Q.jsx(tk,{count:_r.count,destination:_r.destination,extractable:_r.extractable,inPlace:_r.inPlace||_r.deleteAfter,inPlaceAvailable:_r.supportsInPlace,nested:_r.nested,onCancel:()=>vr(null),onExtract:e=>{let t=_r.paths;vr(null),w_(t.map(t=>({archive:_a(t),target:e.destination})),{deleteAfter:e.deleteAfter,inPlace:e.inPlace,nested:e.nested})}}),eo&&Q.jsx(hk,{action:eo.prompt.action,delaySeconds:eo.prompt.delaySeconds,hits:eo.prompt.hits,onCancel:()=>{eo.resolve(!1),to(null)},onConfirm:()=>{eo.resolve(!0),to(null)},permanent:eo.prompt.permanent},eo.id),Q.jsx(nA,{}),Q.jsx(sP,{}),Q.jsx(rF,{}),Q.jsx(oP,{}),be&&Q.jsx(lA,{request:be}),Se&&Q.jsx(rN,{conflicts:Se.conflicts,move:Se.move,defaultAction:z?.conflictDefaultAction??du().conflictDefaultAction,remember:z?.conflictRememberChoice??du().conflictRememberChoice,onResolve:e=>{Se.resolve(e),Ce(null)}}),C&&Q.jsx(uJ,{code:C.code,deviceName:C.deviceName,onAccept:()=>{f7(C.requestId,!0),T(null)},onReject:()=>{f7(C.requestId,!1),T(null)}}),Q.jsx(hq,{}),Q.jsx(Sr,{})]})})}var mX=V.div`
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
`,hX=V.div`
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
`,gX=V.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,_X=V.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,vX=V.main`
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
`,yX=V.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${St}
`,bX=V.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${vt}
`,xX=V.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,SX=sY,CX=V.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,wX=V.span`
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
`,TX=V.div`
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
`,EX=V.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,eZ=V.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    /* The halves grow into the stored ratio instead of snapping, and the right pane comes with
       them. A divider drag writes that ratio on every pointermove, so its easing is off then: an
       eased width cannot follow the pointer. */
    ${({$eased:e})=>e&&Se}
    ${({$folded:e})=>e&&oi}
`,tZ=V.div`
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
        ${({$closing:e})=>e?ni:c}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,nZ=V.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,rZ=V.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,iZ=V.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,aZ=V.div`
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
`,oZ=V.div`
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
`,sZ=V.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cZ=V.button`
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
`,lZ=V.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,uZ=V.span`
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
`,dZ=null,fZ=null,pZ=void 0;function mZ(e,t){e&&typeof e.locale==`string`&&e.strings&&(dZ=e,Array.isArray(e.available)&&(fZ=e.available),pZ=t===void 0?void 0:t||null,typeof document<`u`&&(document.documentElement.lang=e.locale))}function hZ(){return fZ}function gZ(e){return typeof e==`string`&&e.length>0?e:null}function _Z({children:e}){let[t,n]=q.useState(()=>to(dZ?.strings??{})),[r,i]=q.useState(()=>dZ?.locale??`en`);return q.useEffect(()=>{let e=!1,t=0,r=e=>{e&&typeof e.locale==`string`&&e.strings&&(dZ=e,Array.isArray(e.available)&&(fZ=e.available),i(e.locale),n(()=>to(e.strings)))},a=async()=>{let n=++t;try{let i=await En();if(e||n!==t)return;if(r(i),pZ===void 0){let e=au();e&&(pZ=gZ(e.language))}}catch{}};if(pZ===void 0){let e=au();e&&(pZ=gZ(e.language))}dZ||a();let o=e=>{pZ===void 0?pZ=e:e!==pZ&&(pZ=e,a())},s=ou(()=>{o(gZ(au()?.language))}),c=R.available?R.on(e=>{if(e.type!==`settings.changed`)return;let t=e.data;typeof t==`object`&&t&&o(gZ(t.language))}):()=>void 0;return()=>{e=!0,t++,s(),c()}},[]),q.useEffect(()=>{document.documentElement.lang=r},[r]),Q.jsx(ha.Provider,{value:t,children:Q.jsx(vn.Provider,{value:r,children:e})})}document.documentElement.dataset.theme=ca()?`dark`:`light`;var vZ=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,vZ),sa(),ir(),ma(),window.addEventListener(`pagehide`,l1),function(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&r1.set(e,t)}catch{}}();var yZ=document.getElementById(`root`),bZ=new URLSearchParams(window.location.search),xZ=bZ.get(`picker`),SZ=bZ.get(`tray`)===`1`,CZ=SZ&&bZ.get(`trayBlur`)===`1`;SZ&&(document.documentElement.classList.add(`tray-window`),CZ&&document.documentElement.classList.add(`tray-blur`));var wZ=xZ===`folder`||xZ===`file`||xZ===`save`?q.lazy(()=>y3(()=>import(`./PickerWindow-DVtrjXBq.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([24,17,18,21,16,19]))):null,TZ=SZ?q.lazy(()=>y3(()=>import(`./TrayWindow-BJIvyqMg.js`).then(e=>({default:e.TrayWindow})),__vite__mapDeps([25,17,18]))):null,EZ=wZ===null?Promise.resolve(null):async function(){return R.available?await R.request(`picker.request`,void 0,5e3):null}().catch(()=>null),eQ=300,tQ=Symbol(`bootstrap-timeout`);function nQ(e){if(!e)return null;try{return e.info&&e.info.perf===!0&&Ec(),e.defaults&&cu(e.defaults),e.settings&&e.defaults&&lu(e.settings,e.defaults),e.info&&xp(e.info),e.i18n&&mZ(e.i18n,e.settings?e.settings.language:void 0),e.tray&&lm(e.tray),e.startup&&cm(e.startup),e}catch{return null}}if(yZ){let e=e=>{so.createRoot(yZ).render(Q.jsx(q.StrictMode,{children:Q.jsx(_Z,{children:TZ===null?wZ===null?Q.jsx(pX,{}):Q.jsx(q.Suspense,{fallback:null,children:Q.jsx(wZ,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:xZ===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:xZ===`save`})}):Q.jsx(q.Suspense,{fallback:null,children:Q.jsx(TZ,{})})})}))},t=new Promise(e=>{let t=!1,n=n=>{t||(t=!0,window.clearTimeout(r),e(n))},r=window.setTimeout(()=>n(tQ),eQ);wZ===null?op().then(e=>n(e),()=>n(null)):n(null)}).then(e=>e===tQ?uu().catch(()=>null):nQ(e)?.defaults??uu().catch(()=>null));Promise.all([t,EZ]).then(([t,n])=>{t!==null&&(hg(t.shortcuts),bn(t.timeFormat,t.timeFormatPattern)),e(n)})}export{g9 as $,J as $n,uh as $t,EI as A,mf as An,T0 as At,aA as B,Su as Bn,i_ as Bt,fL as C,yf as Cn,ey as Ct,vL as D,vf as Dn,ev as Dt,_L as E,fd as En,av as Et,SF as F,_u as Fn,h1 as Ft,ek as G,pc as Gn,Eg as Gt,hk as H,xu as Hn,a_ as Ht,xF as I,mu as In,f1 as It,hO as J,ys as Jn,vg as Jt,EO as K,fs as Kn,bg as Kt,pF as L,uu as Ln,p1 as Lt,xI as M,gf as Mn,r0 as Mt,bI as N,du as Nn,$ as Nt,aL as O,df as On,C0 as Ot,yI as P,yu as Pn,g1 as Pt,_9 as Q,Eo as Qn,mh as Qt,oP as R,fu as Rn,b_ as Rt,dL as S,sf as Sn,y3 as St,pL as T,_f as Tn,rv as Tt,mk as U,Tl as Un,Tg as Ut,nA as V,vu as Vn,d_ as Vt,TO as W,El as Wn,gg as Wt,pO as X,uc as Xn,Em as Xt,_O as Y,xs as Yn,yg as Yt,eC as Z,lc as Zn,oh as Zt,hL as _,hf as _n,p8 as _t,cJ as a,um as an,_7 as at,cR as b,Sd as bn,Eb as bt,Cq as c,em as cn,x7 as ct,yV as d,fm as dn,S7 as dt,gh as en,es as er,v9 as et,vV as f,Tp as fn,T7 as ft,gL as g,ad as gn,x8 as gt,mL as h,od as hn,mx as ht,lJ as i,rm as in,b7 as it,wI as j,Ef as jn,d0 as jt,oL as k,dd as kn,w0 as kt,SV as l,Ep as ln,C7 as lt,cL as m,hp as mn,p5 as mt,sY as n,Sp as nn,lo as nr,p9 as nt,bq as o,dm as on,w7 as ot,lL as p,_p as pn,p7 as pt,wO as q,ws as qn,_g as qt,cY as r,wp as rn,h9 as rt,Sq as s,pm as sn,v7 as st,hZ as t,nm as tn,To as tr,l9 as tt,bV as u,im as un,y7 as ut,sR as v,pf as vn,wb as vt,oR as w,uf as wn,ov as wt,uL as x,cf as xn,pb as xt,sL as y,wf as yn,Tb as yt,rN as z,bu as zn,r_ as zt};