const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-BJSXENdk.js","assets/three.core-BzjGPUsE.js","assets/BufferGeometryUtils-drg4co32.js","assets/OBJLoader-CqbBIraH.js","assets/MTLLoader-Bmet7mEK.js","assets/STLLoader-ldIB5J5u.js","assets/PLYLoader-D25IDDxA.js","assets/FBXLoader-DUXpTw-S.js","assets/fflate.module-BmF1JoPm.js","assets/ColladaLoader-D4m_o5ib.js","assets/TDSLoader-mFT7UyjA.js","assets/3MFLoader-CE2Vjc3O.js","assets/AMFLoader-CfYyaB_6.js","assets/USDLoader-CUC1XwLN.js","assets/three.module-R68DIqgh.js","assets/OrbitControls-wkBax07l.js","assets/OverviewView-BtUJNb0w.js","assets/scrollbars-C0UqbDr_.js","assets/scrollbars-CVtdg9be.css","assets/textSearch-BCpQCZC5.js","assets/SettingsView-DhOVJdnD.js","assets/GalleryView-CaAF1siQ.js","assets/RecycleView-DBRh8Uy4.js","assets/HistoryView-XdeyNOix.js","assets/PickerWindow-ByFWvmLx.js","assets/TrayWindow-D8LTg6Nf.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,$t as n,A as r,Ai as i,An as a,Ar as o,At as s,B as c,Bn as l,Br as u,Bt as d,C as f,Ci as p,Cn as m,Cr as h,Ct as g,D as _,Di as v,Dn as y,Dt as b,E as x,En as S,Er as C,Et as w,F as T,Fn as E,Fr as D,Ft as O,G as k,Gn as ee,Gr as A,Gt as j,H as M,Hn as te,Hr as N,Ht as ne,I as re,In as ie,Ir as P,It as ae,Jn as oe,Jr as se,Jt as F,K as ce,Kn as I,Kr as le,Kt as L,L as ue,Ln as de,Lr as fe,Lt as pe,M as me,Mi as he,Mn as ge,Mr as _e,Mt as ve,N as ye,Nn as be,Nt as xe,O as Se,Oi as R,On as Ce,Or as we,Ot as Te,P as Ee,Pi as z,Pn as et,Pr as tt,Pt as nt,Q as rt,Qn as B,Qr as it,Qt as at,R as ot,Rn as st,Rr as ct,Rt as lt,S as ut,Si as dt,Sr as ft,St as pt,T as mt,Ti as ht,Tn as gt,Tr as _t,Tt as vt,U as yt,Un as bt,Ur as xt,Ut as St,V,Vn as Ct,Vr as wt,Vt as Tt,W as Et,Wn as en,Wr as tn,Wt as nn,X as H,Xr as rn,Xt as an,Y as on,Yn as sn,Yr as cn,Yt as ln,Z as un,Zn as dn,Zr as fn,Zt as pn,_ as mn,_i as hn,_n as gn,_r as _n,_t as vn,ai as yn,ar as bn,at as xn,b as Sn,bi as U,br as Cn,bt as wn,c as Tn,ci as En,cn as er,cr as tr,ct as nr,d as rr,dn as ir,dt as ar,ei as or,en as sr,et as cr,f as lr,fn as ur,fr as dr,ft as fr,g as pr,gi as mr,gr as hr,h as gr,hn as _r,hr as vr,ht as yr,i as br,ii as xr,in as Sr,it as Cr,j as wr,ji as Tr,jn as Er,jr as ei,jt as ti,k as ni,ki as ri,kn as ii,kr as ai,kt as oi,l as si,ln as ci,lr as li,lt as ui,m as W,mi as di,mn as fi,mt as pi,n as mi,ni as hi,nn as gi,nr as _i,on as vi,p as yi,pn as bi,pr as xi,pt as Si,q as Ci,qn as wi,qr as Ti,qt as Ei,ri as ea,rn as ta,rt as na,sn as ra,sr as ia,st as aa,t as oa,ti as sa,tn as ca,tr as la,tt as ua,un as da,ur as fa,v as pa,vi as ma,vn as ha,vr as ga,vt as _a,w as va,wi as G,wr as ya,wt as ba,x as xa,xi as Sa,xn as Ca,xr as wa,xt as Ta,yi as Ea,yn as eo,yr as to,yt as K,z as q,zn as no,zr as ro,zt as io}from"./scrollbars-C0UqbDr_.js";var J=z(he(),1);he();var ao=i(),oo=null;function so(e){oo=e}function co(e){return oo?oo(e):Promise.resolve(!1)}var lo=class extends Error{status;constructor(e,t){super(e),this.status=t,this.name=`ArchiveFailure`}};function uo(e){return e instanceof lo?e.status:null}function fo(e){return e===`PasswordRequired`||e===`WrongPassword`}function po(e){return e===`WrongPassword`}var mo={passwords:[],archives:[]},ho=new Map;function go(e){return P(ai(e)?_n(e):e)}function _o(e){return ai(e)?_n(e):e}function vo(e){return ho.get(go(e))}function yo(e){ho.delete(go(e))}function bo(e){return e?.passwordVerified===!0}function xo(e,t){return e&&t>0}async function So(){return G.available?await G.request(`archive.password.state`):mo}async function Co(e,t){let n=_o(e);return function(e,t){ho.set(go(e),t)}(n,t),G.available?await G.request(`archive.password.remember`,{path:n,password:t}):mo}async function wo(e,t){let n=_o(e);return t||yo(n),G.available?await G.request(`archive.password.auto`,{path:n,autoDecrypt:t}):mo}async function To(e){let t=_o(e);return yo(t),G.available?await G.request(`archive.password.forget`,{path:t}):mo}async function Eo(e){for(let[t,n]of[...ho])n===e&&ho.delete(t);return G.available?await G.request(`archive.password.remove`,{password:e}):mo}var es=new Map,ts=new Map,ns=new Map,rs=2e4,is=new Set,as=4096,os=0;function ss(e,t,n){for(e.delete(t),e.set(t,n);e.size>as;){let t=e.keys().next().value;if(t===void 0)break;e.delete(t)}}function cs(e,t){let n=e.get(t);if(n!==void 0)return e.delete(t),e.set(t,n),n}function ls(e){let t=ns.get(e)??0;return t>Date.now()?t:(ns.delete(e),0)}function us(e,t=rs){for(ns.set(e,Date.now()+t);ns.size>as;){let e=ns.keys().next().value;if(e===void 0)break;ns.delete(e)}}function ds(){es.clear(),ts.clear(),ns.clear(),os+=1,is.forEach(e=>e())}function fs(e,t){let n=e.toLowerCase(),r=t.toLowerCase().replace(/[\\/]+$/,``);return n.includes(`:${r}\\`)||n.includes(`:${r}/`)||n.endsWith(`:${r}`)}function ps(e){if(!e)return;let t=!1,n=[es,ns];for(let r of n)for(let n of r.keys())fs(n,e)&&(r.delete(n),t=!0);t&&(os+=1,is.forEach(e=>e()))}function ms(){let[e,t]=J.useState(os);return J.useEffect(()=>{let e=()=>t(os);return is.add(e),()=>{is.delete(e)}},[]),e}var hs=new Set(`.lnk,.url,.website,.pif,.scf,.application,.appref-ms,.exe,.com,.scr,.cpl,.msi,.msp,.mst,.ico,.appx,.appxbundle,.msix,.msixbundle,.appinstaller,.gadget,.settingcontent-ms,.library-ms,.searchconnector-ms,.wsc,.contact,.diagcpl,.diagpkg,.diagcab,.theme,.themepack`.split(`,`));function gs(e){return hs.has(ft(e))}var _s=new Map;function vs(e,t,n=!1){let r=ms(),i=e===null?``:function(e,t,n){let r=n?`1`:`0`;return t?`d:${r}:${e}`:gs(e)?`f:${r}:${e}`:`f:${r}:${ft(e)}`}(e,t,n),[a,o]=J.useState(()=>es.get(i)??null);return J.useEffect(()=>{if(e===null||A(e)){o(null);return}if(!G.available)return;let r=cs(es,i);if(r!==void 0){o(r);return}if(ls(i)>0){o(null);return}let a=!0,s=_s.get(i);return s||(s=(async()=>{let r=()=>G.request(`fs.icon`,{path:e,directory:t,large:n}).then(e=>e.dataUrl??null),a=null,o=!1;try{a=await r()}catch{o=!0}return!o&&a===null&&(await new Promise(e=>window.setTimeout(e,600)),a=await r().catch(()=>null)),a?(ss(es,i,a),ns.delete(i),a):(us(i),null)})().finally(()=>_s.delete(i)),_s.set(i,s)),s.then(e=>{a&&o(e)}),()=>{a=!1}},[i,e,t,n,r]),e!==null&&A(e)?null:a}function ys(e){let[t,n]=J.useState(e);return J.useEffect(()=>{if(!e||A(e)){n(null);return}if(!ai(e)){n(e);return}let t=!0;return ef(e,0,vo(e)).then(e=>{t&&n(e.path??null)},()=>{t&&n(null)}),()=>{t=!1}},[e]),e!==null&&A(e)?null:t}function bs(e){let t=ms(),[n,r]=J.useState(()=>e?ts.get(e)??null:null);return J.useEffect(()=>{if(!e||!G.available){r(null);return}let t=cs(ts,e);if(t!==void 0){r(t);return}if(ls(`file:${e}`)>0){r(null);return}let n=!0;return G.request(`fs.iconFile`,{path:e}).then(t=>{t.dataUrl?ss(ts,e,t.dataUrl):us(`file:${e}`),n&&r(t.dataUrl??null)},()=>{us(`file:${e}`,5e3),n&&r(null)}),()=>{n=!1}},[e,t]),n}var xs=null,Ss=null;function Cs(){return typeof location<`u`&&location.protocol===`yafm:`?Promise.resolve(`${location.origin}/data`):xs===null?G.available?Ss??=G.request(`app.thumbnails`).then(e=>xs=e.base??``,()=>(xs=``,``)):Promise.resolve(``):Promise.resolve(xs)}var ws=3,Ts=6,Es=2048,Y=new Map,ec=new Map,tc=[],nc=0;fa(()=>{li()&&ic()});function rc(e){for(Y.delete(e),Y.set(e,!0);Y.size>Es;){let e=Y.keys().next().value;if(e===void 0)break;Y.delete(e)}}function ic(){if(li())for(;nc<Ts&&tc.length>0;){let e=0;for(let t=1;t<tc.length;t++)tc[t].priority<tc[e].priority&&(e=t);ac(tc.splice(e,1)[0])}}function ac(e){let t=new Image;e.image=t,e.started=!0,nc+=1;let n=t=>{if(!e.settled&&(e.settled=!0,e.image=null,ec.delete(e.url),--nc,ic(),t)){rc(e.url);for(let t of e.waiters)t()}};t.decoding=`async`,t.onload=()=>{typeof t.decode==`function`?t.decode().then(()=>n(!0),()=>n(t.naturalWidth>0)):n(!0)},t.onerror=()=>n(!1),t.src=e.url}function oc(e){if(e.settled)return;if(e.settled=!0,ec.delete(e.url),!e.started){let t=tc.indexOf(e);t>=0&&tc.splice(t,1);return}let t=e.image;e.image=null,t&&(t.onload=null,t.onerror=null,t.src=``),--nc,ic()}function sc(e,t,n){if(Y.has(e))return rc(e),()=>{};let r=ec.get(e);return r?t<r.priority&&(r.priority=t):(r={url:e,priority:t,image:null,waiters:new Set,started:!1,settled:!1,cancel:0},ec.set(e,r),tc.push(r)),r.cancel!==0&&(window.clearTimeout(r.cancel),r.cancel=0),r.waiters.add(n),ic(),()=>{!r.waiters.delete(n)||r.waiters.size>0||r.settled||(r.cancel=window.setTimeout(()=>{r.cancel=0,r.waiters.size===0&&oc(r)},0))}}function cc(e,t=128,n=0,r=0){let[i,a]=J.useState(xs);J.useEffect(()=>{if(!e||A(e)||i!==null)return;let t=!0;return Cs().then(e=>{t&&a(e)}),()=>{t=!1}},[e,i]);let o=!e||A(e)||!i?null:function(e,t,n,r){return`${e}/thumb?path=${encodeURIComponent(t)}&size=${n}&v=${r}-${ws}`}(i,e,t,n),[s,c]=J.useState(null);return J.useEffect(()=>{if(!o)c(null);else return sc(o,r,()=>c(o))},[o,r]),o&&(Y.has(o)||s===o)?o:null}function lc(e,t=0,n=``){let[r,i]=J.useState(xs);if(J.useEffect(()=>{if(!e||A(e)||r!==null)return;let t=!0;return Cs().then(e=>{t&&i(e)}),()=>{t=!1}},[e,r]),!e||A(e)||!r)return null;let a=n?`&ext=${encodeURIComponent(n)}`:``;return`${r}/media?path=${encodeURIComponent(e)}&v=${t}${a}`}function uc(e,t=0){let[n,r]=J.useState(xs);return J.useEffect(()=>{if(!e||A(e)||n!==null)return;let t=!0;return Cs().then(e=>{t&&r(e)}),()=>{t=!1}},[e,n]),!e||A(e)||!n?null:`${n}/pdf?path=${encodeURIComponent(e)}&v=${t}`}function dc(e){let t=new DataView(e),n=new TextDecoder,r=0,i=e=>{if(e<24)return e;switch(e){case 24:return t.getUint8(r++);case 25:{let e=t.getUint16(r);return r+=2,e}case 26:{let e=t.getUint32(r);return r+=4,e}case 27:{let e=t.getUint32(r),n=t.getUint32(r+4);return r+=8,e*4294967296+n}default:throw Error(`Unsupported CBOR length (${e}).`)}},a=e=>{let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*2**-14*(r/1024):n===31?r===0?t*(1/0):NaN:t*2**(n-15)*(1+r/1024)},o=()=>{if(r>=t.byteLength)throw Error(`Truncated CBOR body.`);let s=t.getUint8(r++),c=s>>5,l=s&31;switch(c){case 0:return i(l);case 1:return-1-i(l);case 2:{let t=i(l),n=new Uint8Array(e,r,t);return r+=t,n}case 3:{let t=i(l),a=n.decode(new Uint8Array(e,r,t));return r+=t,a}case 4:{let e=i(l),t=Array(e);for(let n=0;n<e;n++)t[n]=o();return t}case 5:{let e=i(l),t={};for(let n=0;n<e;n++){let e=o();t[String(e)]=o()}return t}case 6:return i(l),o();case 7:switch(l){case 20:return!1;case 21:return!0;case 22:return null;case 23:return;case 25:{let e=t.getUint16(r);return r+=2,a(e)}case 26:{let e=t.getFloat32(r);return r+=4,e}case 27:{let e=t.getFloat64(r);return r+=8,e}}}throw Error(`Unsupported CBOR value (${c}/${l}).`)};return o()}async function fc(e){return(e.headers.get(`content-type`)??``).includes(`cbor`)?dc(await e.arrayBuffer()):await e.json()}var pc=()=>typeof performance<`u`?performance.now():Date.now(),mc=function(){if(typeof window>`u`)return!1;try{let e=new URLSearchParams(window.location?.search??``).get(`yafmPerf`);if(e===`1`||e===`true`)return!0}catch{}try{if(typeof localStorage<`u`&&localStorage.getItem(`yafmPerf`)===`1`)return!0}catch{}return window.__yafmPerfEnabled===!0}(),hc=new Map,gc=[],_c={origin:pc(),bootstrapStartedAt:0,firstMetaLogged:!1,firstPageLogged:!1,firstPaintLogged:!1},vc=new Map,X=16,yc=64;function bc(e){return Math.round(e*10)/10}function xc(e){return e.replace(/\//g,`\\`).toLowerCase()}function Sc(e){let t=pc();return hc.set(e,t),typeof performance<`u`&&typeof performance.mark==`function`&&performance.mark(`yafm.${e}`),t}function Cc(e,t){for(gc.push({kind:e,at:bc(pc()-_c.origin),...t});gc.length>yc;)gc.shift();ht.info(`perf.${e}`,t)}function wc(e){for(e.path&&vc.set(xc(e.path),e);vc.size>X;){let e=vc.keys().next().value;if(e===void 0)break;vc.delete(e)}}typeof window<`u`&&(window.__yafmPerf={get enabled(){return mc},get marks(){return hc},get records(){return gc},get folderTraces(){return vc},setEnabled(e){mc=e},mark(e){mc&&Sc(e)},measure(e,t,n){if(!mc)return 0;let r=hc.get(t),i=n?hc.get(n):pc();if(r===void 0||i===void 0)return 0;if(typeof performance<`u`&&typeof performance.measure==`function`)try{n&&hc.has(n)?performance.measure(`yafm.${e}`,`yafm.${t}`,`yafm.${n}`):performance.measure(`yafm.${e}`,`yafm.${t}`)}catch{}return bc(i-r)}});function Tc(){mc=!0}function Ec(e){mc&&Cc(`startup.bootstrap`,{ms:bc(Sc(`startup.bootstrap.done`)-(_c.bootstrapStartedAt||_c.origin)),ok:e})}function el(e){if(!mc)return;let t=pc(),n={path:e,startedAt:t,metaAt:0,pageAt:0,paintedAt:0,total:0,rows:0,startup:t-_c.origin<1e4,logged:!1};return wc(n),n}function tl(e,t,n){mc&&e&&(t&&e.path!==t?(e.path=t,wc(e)):t&&wc(e),(n>0||e.total===0)&&(e.total=n),e.metaAt||(e.metaAt=pc(),Sc(`folder.meta`),e.startup&&!_c.firstMetaLogged&&(_c.firstMetaLogged=!0,Cc(`startup.listing.meta`,{path:e.path||t,total:e.total,sinceStartMs:bc(e.metaAt-_c.origin),fromOpenMs:bc(e.metaAt-e.startedAt)}))))}function nl(e,t,n,r){mc&&e&&(t&&e.path!==t?(e.path=t,wc(e)):t&&wc(e),e.pageAt?e.total=r:(e.pageAt=pc(),e.rows=n,e.total=r,Sc(`folder.page`),e.startup&&!_c.firstPageLogged&&(_c.firstPageLogged=!0,Cc(`startup.listing.page`,{path:e.path||t,rows:n,total:r,sinceStartMs:bc(e.pageAt-_c.origin),metaToPageMs:bc(e.pageAt-(e.metaAt||e.startedAt))}))))}function rl(e,t,n){if(!mc)return;let r=xc(e),i=vc.get(r);if(!i||i.logged||!i.metaAt||!i.pageAt)return;let a=Sc(`folder.paint`);i.paintedAt=a,i.rows=t,n!==void 0&&(i.total=n),i.logged=!0,Cc(`folder.open`,{path:i.path||e,rows:i.rows,total:i.total,navToMetaMs:bc(i.metaAt-i.startedAt),metaToPageMs:bc(i.pageAt-i.metaAt),pageToPaintMs:bc(a-i.pageAt),totalMs:bc(a-i.startedAt)}),i.startup&&!_c.firstPaintLogged&&(_c.firstPaintLogged=!0,Cc(`startup.firstPaint`,{path:i.path||e,rows:i.rows,total:i.total,sinceStartMs:bc(a-_c.origin),pageToPaintMs:bc(a-i.pageAt)})),vc.delete(r)}var il=0x54534c50,al=1,ol=32,sl=65535,cl=1,ll=2,ul=4,dl=8,fl=16,Z=new Map,pl=64;function ml(e){return P(e)}function hl(e,t,n){for(Z.delete(e),Z.set(e,{etag:t,page:n,pathKey:ml(n.path)});Z.size>pl;){let e=Z.keys().next().value;if(e===void 0)break;Z.delete(e)}}function gl(e){let t=ml(e);if(!t){Z.clear();return}let n=t.startsWith(`/`)?`/`:`\\`,r=t.endsWith(n)?t:`${t}${n}`;for(let[e,n]of Z)(n.pathKey===t||n.pathKey.startsWith(r))&&Z.delete(e)}function _l(e){if(!e)return null;let t=Number.parseInt(e.replaceAll(`"`,``),16);return Number.isFinite(t)?t:null}async function vl(e,t={}){let n=await Cs();if(!n)throw Error(`The data server is not running.`);let r=new URLSearchParams({path:e,from:String(t.from??0),count:String(t.count??400)});t.sort&&r.set(`sort`,t.sort),t.descending&&r.set(`dir`,`desc`);let i=`${e} ${t.sort??`name`} ${+!!t.descending} ${t.from??0} ${t.count??400}`,a=Z.get(i),o=await fetch(`${n}/list?${r}`,{cache:`no-cache`,signal:t.signal,headers:a?.etag?{"If-None-Match":a.etag}:void 0});if(o.status===304&&a)return xl(t.signal),nl(t.trace,a.page.path,a.page.entries.length,a.page.total),a.page;if(!o.ok)throw Error(`The listing failed (${o.status}).`);let s=Number(o.headers.get(`x-listing-total`)??0),c=_l(o.headers.get(`x-listing-signature`))??_l(o.headers.get(`etag`))??0,l=await Cl(await o.arrayBuffer(),s,c,t.signal);if(l.path&&function(e){return/^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(e)}(e)&&!e.split(/[\\/]/).includes(`..`)&&!N(l.path,e))throw Error(`The listing answered for another folder.`);let u=o.headers.get(`etag`)??``;return u&&hl(i,u,l),nl(t.trace,l.path,l.entries.length,l.total),l}function yl(e){let t=new DataView(e);if(e.byteLength<ol||t.getUint32(0,!0)!==il)throw Error(`Not a listing block.`);if(t.getUint16(4,!0)!==al)throw Error(`This build cannot read that listing version.`);let n=t.getUint32(8,!0),r=t.getUint32(12,!0),i=t.getUint32(16,!0),a=t.getUint32(20,!0),o=t.getUint32(24,!0),s=!!(t.getUint16(6,!0)&1),c=ol,l=(t,r)=>{let i=new t(e,c,n);return c+=r*n,i},u=l(Float64Array,8),d=l(Float64Array,8),f=l(Float64Array,8),p=l(Uint32Array,4),m=l(Uint16Array,2),h=l(Uint16Array,2),g=l(Uint16Array,2),_=l(Uint8Array,1),v=l(Uint8Array,1),y=[];for(let e=0;e<a;e++)y.push({offset:t.getUint32(c,!0),length:t.getUint16(c+4,!0)}),c+=6;let b=new Map;for(let e=0;e<o;e++)b.set(t.getUint32(c,!0),{offset:t.getUint32(c+4,!0),length:t.getUint16(c+8,!0)}),c+=10;let x=new Uint8Array(e,c,r),S=new TextDecoder,C=(e,t)=>S.decode(x.subarray(e,e+t)),w=C(0,i);return{count:n,absolute:s,size:u,modified:d,created:f,nameOffset:p,nameLength:m,iconIndex:h,linkIndex:g,flags:_,linkCount:v,links:b,pool:x,decoder:S,path:w,separator:ro(w),iconValues:y.map(e=>C(e.offset,e.length))}}function bl(e,t,n,r){let{absolute:i,size:a,modified:o,created:s,nameOffset:c,nameLength:l,iconIndex:u,linkIndex:d,flags:f,linkCount:p,links:m,decoder:h,pool:g,path:_,separator:v,iconValues:y}=e;for(let e=n;e<r;e++){let n=f[e],r=h.decode(g.subarray(c[e],c[e]+l[e])),b=d[e]===sl?void 0:m.get(e),x=i?r:_.endsWith(v)?_+r:_+v+r,S=i?ga(r):r;t[e]={name:S,fullPath:x,isDirectory:(n&cl)!==0,size:a[e],modified:o[e],isHidden:(n&ll)!==0,isSystem:(n&ul)!==0,iconSource:u[e]===sl?null:y[u[e]]??null,created:s[e],linkTarget:b?h.decode(g.subarray(b.offset,b.offset+b.length)):null,linkValid:d[e]===sl?null:(n&fl)!==0,linkCount:p[e],isEncrypted:(n&dl)!==0||null}}}function xl(e){if(e?.aborted)throw new DOMException(`The request was superseded.`,`AbortError`)}async function Sl(){let e=globalThis.scheduler;e?.yield?await e.yield():await new Promise(e=>setTimeout(e,0))}async function Cl(e,t,n,r){xl(r);let i=yl(e),a=Array(i.count);if(i.count<=512)return bl(i,a,0,i.count),xl(r),{path:i.path,signature:n,total:t,entries:a};for(let e=0;e<i.count;e+=512){xl(r);let t=Math.min(e+512,i.count);bl(i,a,e,t),t<i.count&&await Sl()}return xl(r),{path:i.path,signature:n,total:t,entries:a}}async function wl(e,t,n=!1,r){let i=await Cs();if(!i)throw Error(`The data server is not running.`);let a=new URLSearchParams({offset:String(e),count:String(t)});n&&a.set(`refresh`,`1`);let o=await fetch(`${i}/gallery?${a}`,{cache:`no-cache`,signal:r});if(!o.ok)throw Error(`The gallery failed (${o.status}).`);let s=Number(o.headers.get(`x-listing-total`)??0);return{entries:(await Cl(await o.arrayBuffer(),s,0,r)).entries.map(e=>({path:e.fullPath,name:e.name,modified:e.modified,size:e.size})),total:s}}async function Tl(e){let t=await Cs();if(!t)return{sizes:{},counts:{}};let n=await fetch(`${t}/measure?path=${encodeURIComponent(e)}`,{cache:`no-cache`});if(!n.ok)throw Error(`The measurement failed (${n.status}).`);let r=await fc(n);return{sizes:r.sizes??{},counts:r.counts??{}}}async function El(e){let t=await Cs();if(!t)return{};let n=await fetch(`${t}/encrypted?path=${encodeURIComponent(e)}`,{cache:`no-cache`});if(!n.ok)throw Error(`The encryption check failed (${n.status}).`);return(await fc(n)).encrypted??{}}var eu=null,tu=null,nu=null,ru=new Set;function iu(){return nu}function au(e){return ru.add(e),()=>{ru.delete(e)}}function ou(e){nu=e;for(let e of ru)e();return e}function su(e){eu=e}function cu(e,t){if(!e)return null;eu=t;let n=fu(e,t);return ou(n),tu=n,n}async function lu(){if(!G.available)throw Error(`Settings need the host.`);return eu??=await hi()}function uu(){if(!eu)throw Error(`The settings defaults have not been loaded yet.`);return eu}async function du(){if(tu){let e=tu;return tu=null,e}let e=await lu();return ou(fu(await G.request(`settings.get`),e))}function fu(e,t){let n=Object.fromEntries(Object.entries(e??{}).filter(([,e])=>e!=null)),r={...t,...n};return r.defaultView=e?.defaultView?{...t.defaultView??{},...e.defaultView}:t.defaultView,r.themeMode=ia(r.themeMode),r}async function pu(){return G.available?(await lu()).protectedPaths:[]}var mu={registered:!1,pathMatches:!1,registeredPath:null},hu={registered:!1,pathMatches:!1,registeredPath:null};async function gu(){return G.available?await G.request(`app.defaultManager.status`):hu}async function _u(e){return G.available?await G.request(`app.defaultManager.set`,{enabled:e}):hu}async function vu(){return G.available?await G.request(`app.archive.status`):mu}async function yu(){return G.available?await G.request(`app.archive.register`):mu}async function bu(){return G.available?await G.request(`app.archive.unregister`):mu}async function xu(e){if(!G.available)return ou(e);let t=await G.request(`settings.save`,e),n=Object.fromEntries(Object.entries(t??{}).filter(([,e])=>e!=null));return ou({...e,...n})}async function Su(e,t,n,r,i){G.available&&await G.request(`app.tabs.set`,{tabs:e,active:t,pinned:n,groups:r,savedGroups:i})}async function Cu(e,t,n){return G.available?(await G.request(`fs.icon.set`,{directory:e,name:t,source:n})).ok:!1}var wu=new dt({baseMessage:`app.data`}),Tu={isArchive:!1,format:null,writable:!1,supportsEncoding:!1,supportsExtraction:!1,supportsInPlace:!1};function Eu(e){return{isArchive:e?.isArchive===!0,format:typeof e?.format==`string`?e.format:null,writable:e?.writable===!0,supportsEncoding:e?.supportsEncoding===!0,supportsExtraction:e?.supportsExtraction===!0,supportsInPlace:e?.supportsInPlace===!0}}function ed(e){let t=e?.archive,n=t?.isArchive===!0,r=n&&t?.supportsExtraction===!0,i=n&&t?.supportsEncoding===!0,a=n&&e?.archiveEncrypted===!0;return{archived:n,writable:n&&t?.writable===!0,encrypted:a,extractable:r,encodable:i,supportsInPlace:r&&t?.supportsInPlace===!0,actionsVisible:r}}async function td(e){let t=[...new Set(e.filter(e=>e.length>0))],n=()=>Object.fromEntries(t.map(e=>[e,{...Tu}]));if(t.length===0)return{};if(!G.available)return n();let r=new Map(t.map(e=>[P(e),e]));try{let e=await G.request(`fs.archive.capabilities`,{paths:t}),i=n();for(let t of e.entries??[]){if(typeof t?.path!=`string`||t.path.length===0)continue;let e=i[t.path]===void 0?r.get(P(t.path))??t.path:t.path;i[e]=Eu(t)}return i}catch{return n()}}function nd(e,t){if(!e)return;if(e[t])return e[t];let n=P(t);for(let[t,r]of Object.entries(e))if(r&&P(t)===n)return r}function rd(e,t,n){let r=e?.isArchive===!0,i=r?[]:t.filter(e=>{if(e.isDirectory)return!1;let t=nd(n,e.path);return t?.isArchive===!0&&t.supportsExtraction===!0}).map(e=>e.path);return{archiveView:r,writable:!r||e?.writable===!0,extractPaths:i,supportsInPlace:i.length>0&&i.every(e=>nd(n,e)?.supportsInPlace===!0)}}function id(){return uu().defaultView}function ad(){let e=id();return{mode:e.mode,iconSize:e.iconSize,gridSize:e.gridSize,sort:e.sort,sortDescending:e.sortDescending}}async function od(){try{let e=await Cs();if(!e)return null;let t=await fetch(`${e}/live`,{cache:`no-store`});if(!t.ok)return null;let n=await t.json();return typeof n.url==`string`&&n.url.length>0?n.url:null}catch{return null}}function sd(e){return e.replace(/\/+$/,``)}async function cd(e,t){try{let n=await fetch(`${sd(e)}/info?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?await n.json():null}catch{return null}}function ld(e,t,n=0,r=960,i=540){let a=Number.isFinite(n)?Math.max(0,Math.round(n)):0,o=Number.isFinite(r)?Math.max(1,Math.round(r)):960,s=Number.isFinite(i)?Math.max(1,Math.round(i)):540;return`${sd(e)}/video?path=${encodeURIComponent(t)}&start=${a}&w=${o}&h=${s}`}async function ud(e,t){return G.available?await G.request(`fs.drive.rename`,{root:e,label:t}):{ok:!1,needsAdmin:!1,error:`Volume labels need the desktop app.`}}async function dd(e){return G.available?(await G.request(`fs.open`,{path:e})).ok:!1}async function fd(e){if(!G.available)return!1;try{return(await G.request(`fs.assoc.default`,{path:e}))?.ok===!0}catch{return!1}}async function pd(e,t=!0,n=!1,r=0,i,a,o=!1){return await G.request(`fs.list.meta`,{path:e??null,sizes:t,includeLinks:n,codePage:r,password:i,id:a??null,refresh:o})}async function md(e,t,n,r,i,a,o,s){if(e&&ai(e)){let c=await G.request(`fs.list`,{path:e,sizes:t,includeLinks:n,codePage:r,password:i,id:a??null,refresh:o});if(c.errorStatus)throw new lo(c.error??``,c.errorStatus);return tl(s,c.path,c.total),nl(s,c.path,c.entries.length,c.total),c}let c=await pd(e,t,n,r,i,a,o);tl(s,c.path,c.total);let l=await vl(c.path,{count:400,sort:c.view?.sort??`name`,descending:c.view?.sortDescending??!1,trace:s});return{...c,entries:l.entries,ordered:!0}}var hd=new Map,gd=500,_d=`\0sizes`;function vd(e){let t=P(e),n=`${t} `,r=/^[a-z]:$/.test(t)||t.length===0||t===`/`?``:`${t}${t.startsWith(`/`)?`/`:`\\`}`;for(let e of hd.keys())(e.startsWith(n)||r.length>0&&e.startsWith(r))&&hd.delete(e);gl(e)}function yd(e,t){return!t||!/^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(t)||t.split(/[\\/]/).includes(`..`)?!0:P(e)===P(t)}function bd(e){for(let[t,n]of hd)!n.running&&e-n.at>gd&&hd.delete(t)}async function xd(e,t=!0,n=!1,r=0,i,a,o=!1,s){let c=function(e,t,n,r){return`${P(e??``)} ${+!!t} ${n} ${r??``}`}(e,n,r,i),l=c+_d,u=t?[l]:[l,c],d=t?l:c;for(let c=0;c<2;c++){bd(Date.now());let l=null;if(!o)for(let e of u){let t=hd.get(e);if(t){l=t;break}}if(l)try{let t=await l.promise;if(yd(t.path,e))return tl(s,t.path,t.total),nl(s,t.path,t.entries.length,t.total),t;for(let e of u)hd.get(e)===l&&hd.delete(e);if(c===0)continue;throw Error(`The listing answered for another folder.`)}catch(e){for(let e of u)hd.get(e)===l&&hd.delete(e);if(c===0)continue;throw e}let f={promise:md(e,t,n,r,i,a,o,s),at:0,running:!0};hd.set(d,f);try{let t=await f.promise;if(!yd(t.path,e))throw hd.get(d)===f&&hd.delete(d),Error(`The listing answered for another folder.`);return f.running=!1,f.at=Date.now(),t}catch(e){throw hd.get(d)===f&&hd.delete(d),e}}throw Error(`The folder could not be read.`)}async function Sd(e,t){if(!G.available)return[];if(t?.aborted)throw new DOMException(`The request was superseded.`,`AbortError`);let n=await G.request(`fs.list.names`,{path:e});if(t?.aborted)throw new DOMException(`The request was superseded.`,`AbortError`);return n.names??[]}async function Cd(e,t,n,r,i,a=400){let o=await vl(e,{from:t,count:a,sort:n,descending:r,signal:i});return{entries:o.entries,total:o.total}}async function wd(e){return G.available?(await G.request(`fs.archive.force`,{path:e})).ok:!1}async function Td(e,t,n=0,r,i=!1,a){let o=await G.request(`fs.archive.extract`,{path:e,target:t,codePage:n,password:r,deleteAfter:i,...a});for(let s=0;s<2&&o.required&&o.token&&o.protected?.length;s++){if(!await co({hits:o.protected,delaySeconds:o.delaySeconds??5,action:`write`}))return{ok:!1,error:null,cancelled:!0,written:0,errorStatus:null};o=await G.request(`fs.archive.extract`,{path:e,target:t,codePage:n,password:r,deleteAfter:i,...a,confirm:o.token})}return{ok:o.ok,error:o.error,cancelled:o.cancelled===!0,nestedSkipped:o.nestedSkipped??[],nestedExtracted:o.nestedExtracted??0,written:o.written??0,errorStatus:o.errorStatus??null}}async function Ed(e,t,n=0,r){let i=await G.request(`fs.archive.extractEntries`,{paths:e,target:t,codePage:n,password:r});for(let a=0;a<2&&i.required&&i.token&&i.protected?.length;a++){if(!await co({hits:i.protected,delaySeconds:i.delaySeconds??5,action:`write`}))return{ok:!1,error:null,cancelled:!0,written:0,errorStatus:null};i=await G.request(`fs.archive.extractEntries`,{paths:e,target:t,codePage:n,password:r,confirm:i.token})}return{ok:i.ok,error:i.error,cancelled:i.cancelled===!0,written:i.written??0,errorStatus:i.errorStatus??null}}async function ef(e,t=0,n){let r=await G.request(`fs.archive.extractEntry`,{path:e,codePage:t,password:n});return{path:r.path,error:r.error,errorStatus:r.errorStatus??null}}async function tf(e){G.available&&e.length!==0&&await G.request(`fs.archive.release`,{paths:e})}async function nf(e,t){return G.available?(await G.request(`fs.view.set`,{directory:e,view:t})).ok:!1}async function rf(e,t,n,r){return G.available?(await G.request(`fs.tags.set`,{directory:e,name:t,tags:n,colors:r??null})).ok:!1}async function af(e,t=!1){return G.available?await G.request(`fs.list.cached`,{path:e??null,includeLinks:t}):{cached:!1,listing:null}}async function of(){return(await G.request(`fs.places`)).places}async function sf(){return(await G.request(`fs.drives`)).drives}var cf=new Map;async function lf(e=`current`){let t=e,n=cf.get(t),r=await Cs();if(r)try{let i=await fetch(`${r}/recycle?mode=${encodeURIComponent(e)}`,{cache:`no-cache`,headers:n?.etag?{"If-None-Match":n.etag}:void 0});if(i.status===304&&n)return n.entries;if(i.ok){let e=p(await i.arrayBuffer()).rows.map(e=>({id:String(e.id),name:String(e.name),originalPath:String(e.originalPath),size:Number(e.size),deleted:Number(e.deleted),isDirectory:Number(e.isDirectory)!==0,isOrphan:Number(e.isOrphan)!==0,hasContent:Number(e.hasContent)!==0,owner:typeof e.owner==`string`&&e.owner.length>0?e.owner:null,ownerName:typeof e.ownerName==`string`&&e.ownerName.length>0?e.ownerName:null,removable:Number(e.removable)!==0,contentPath:String(e.contentPath),isHidden:Number(e.isHidden)!==0}));return cf.set(t,{etag:i.headers.get(`etag`)??``,entries:e}),e}}catch{}return(await G.request(`fs.recycle`,{includeOrphans:e===`orphans`,mode:e})).entries}async function uf(){return G.available?(await G.request(`fs.recycle.watch`)).watching===!0:!1}async function df(e,t,n){let r=n;for(let n=0;n<2&&r.required&&r.token&&r.protected?.length;n++){if(!await co({hits:r.protected,delaySeconds:r.delaySeconds??5,action:`delete`,permanent:!0}))return{...r,ok:!1,cancelled:!0};r=await G.request(e,{...t,confirm:r.token})}return r}async function ff(e=!1,t){let n=t?{ids:t}:{includeOrphans:e};return await df(`fs.recycle.empty`,n,await G.request(`fs.recycle.empty`,n))}async function pf(e){return!G.available||e.length===0?{ok:!1,done:0}:await G.request(`fs.recycle.restoreMany`,{ids:e})}async function mf(e){if(!G.available||e.length===0)return{ok:!1,done:0};let t=await G.request(`fs.recycle.deleteMany`,{ids:e}),n=await df(`fs.recycle.deleteMany`,{ids:e},t);return{ok:n.ok,done:n.done??0,cancelled:n.cancelled}}async function hf(e){G.available&&e&&await G.request(`fs.recycle.properties`,{id:e})}async function gf(e=`orphans`){if(!G.available)return{entries:[],cancelled:!0,failed:!1};let t=await G.request(`fs.recycle.admin.list`,{mode:e});return{entries:t.entries??[],cancelled:t.cancelled,failed:t.failed}}async function _f(e){let t={ids:e,orphanPurge:!0};return await df(`fs.recycle.empty`,t,await G.request(`fs.recycle.empty`,t))}async function vf(){return G.available?(await G.request(`fs.recent`)).entries:[]}async function yf(){return G.available?(await G.request(`fs.frequent`)).entries:[]}async function bf(e){G.available&&await G.request(`fs.history.record`,{path:e})}async function xf(){await G.request(`fs.recent.clear`)}async function Sf(){await G.request(`fs.frequent.clear`)}async function Cf(){return await G.request(`fs.visibility`)}async function wf(){return await G.request(`fs.hidden.toggle`)}async function Tf(e){return await G.request(`fs.hidden.set`,{show:e})}async function Ef(){return G.available?await G.request(`app.background.tasks`):{indexing:[],encryption:[],focused:[],backlog:[],running:[],recent:[]}}var ep=6e3,tp=null,np=null;function rp(e){return typeof e==`object`&&!!e}function ip(e){if(!rp(e))return null;let t={},n=!1;return rp(e.info)&&(t.info=e.info,n=!0),rp(e.settings)&&(t.settings=e.settings,n=!0),rp(e.defaults)&&(t.defaults=e.defaults,n=!0),rp(e.i18n)&&typeof e.i18n.locale==`string`&&rp(e.i18n.strings)&&(t.i18n=e.i18n,n=!0),rp(e.tray)&&typeof e.tray.available==`boolean`&&(t.tray=e.tray,n=!0),rp(e.startup)&&typeof e.startup.mode==`string`&&(t.startup=e.startup,n=!0),`update`in e&&(t.update=rp(e.update)?e.update:null,n=!0),rp(e.places)&&Array.isArray(e.places.places)&&(t.places=e.places,n=!0),rp(e.drives)&&Array.isArray(e.drives.drives)&&(t.drives=e.drives,n=!0),rp(e.recent)&&Array.isArray(e.recent.entries)&&(t.recent=e.recent,n=!0),n?t:null}function ap(){return tp??=(async()=>{if(mc&&(_c.bootstrapStartedAt=Sc(`startup.bootstrap.start`)),!G.available)return np=null,Ec(!1),null;try{let e=ip(await G.request(`app.bootstrap`,void 0,ep));return np=e,Ec(e!==null),e}catch{return np=null,Ec(!1),null}})()}function op(){return np}function sp(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function cp(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?sp(ft(e.name),ft(t.name)):sp(e.name,t.name);return i===0&&n!==`name`&&(i=sp(e.name,t.name)),r?-i:i}function lp(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;cp(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}var up=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`model`,label:`models`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],dp={image:new Set(`.jpg,.jpeg,.png,.gif,.webp,.bmp,.avif,.heic,.heif,.tif,.tiff,.svg,.svgz,.ico,.cur,.tga,.dds,.hdr,.exr,.pcx,.dib,.jxl,.jpe,.jfif,.apng,.qoi,.pnm,.pbm,.pgm,.ppm,.pam,.ff`.split(`,`)),video:new Set(`.mp4,.m4v,.mov,.wmv,.avi,.mkv,.webm,.mpg,.mpeg,.3gp,.3g2,.ts,.m2ts,.mts,.flv,.ogv,.asf,.vob,.rm,.rmvb,.f4v,.mxf,.nut,.dv,.m1v,.m2v,.mpv,.divx,.xvid`.split(`,`)),model:new Set([`.stl`,`.obj`,`.ply`,`.gltf`,`.glb`,`.3mf`,`.fbx`,`.dae`,`.3ds`,`.off`,`.amf`,`.vrm`,`.usdz`,`.blend`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function fp(e){let t=ft(e);for(let{kind:e}of up)if(dp[e].has(t))return e;return null}function pp(e){return fp(e)!==null}function mp(e){let t=fp(e);return t===`image`||t===`video`}function hp(e,t){if(e===`grid`)return`grid`;if(e===`list`||!t||t.length===0)return`list`;let n=0,r=0;for(let e of t)e.isDirectory||(n+=1,mp(e.name)&&(r+=1));return n>0&&r/n>=.8?`grid`:`list`}var gp=4e3,_p=null,vp=null;function yp(e){e.platform!==`web`&&(_p=e,vp=Promise.resolve(e))}async function bp(){return G.available?_p||await(vp??=G.request(`app.info`,void 0,gp).then(e=>e.platform===`web`?(vp=null,e):(_p=e,e),e=>{throw vp=null,e})):{version:`dev`,platform:`web`,logDirectory:``,rounded:!1,debug:!1}}var xp={managed:0,private:0,workingSet:0,available:0};async function Sp(){return G.available?await G.request(`app.memory`):xp}async function Cp(){return G.available?await G.request(`app.memory.trim`):xp}async function wp(){return G.available?(await G.request(`app.memory.webview`)).ok===!0:!1}async function Tp(){G.available&&await G.request(`app.openCrashDumps`)}async function Ep(){return G.available?(await G.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var em={registered:!1,pathMatches:!1,registeredPath:null};async function tm(){return G.available?await G.request(`app.scheme`):em}async function nm(e){return G.available?await G.request(`app.scheme.set`,{enabled:e}):em}var rm={supported:!1,mode:`none`,active:!1,error:null},im=null,am=null;function om(e){im=e}function sm(e){am=e}async function cm(){if(!G.available)return rm;if(im){let e=im;return im=null,e}return await G.request(`app.startup`)}async function lm(){if(!G.available)return{available:!1};if(am){let e=am;return am=null,e}return await G.request(`app.tray`)}async function um(e){return G.available?await G.request(`app.startup.set`,{mode:e}):rm}function dm(e){return dr(`app.tray.changed`,e)}var fm=null,pm=new Set;function mm(){fm=null,pm.forEach(e=>e(null))}async function hm(e){return G.available?(await G.request(`fs.operation.properties.info`,{paths:[e]}))?.[0]??null:null}async function gm(e){return G.available?await G.request(`fs.operation.properties.hash`,{path:e}):null}async function _m(e){return G.available?await G.request(`fs.operation.properties.edit`,e):{ok:!1,error:null}}async function vm(e){return G.available?await G.request(`fs.operation.properties.details`,{path:e}):null}async function ym(e){return G.available?(await G.request(`fs.operation.properties.details.set`,e))?.ok!==!1:!1}var bm=null;function xm(e){bm=e}function Sm(e,t){return e.length===0||!bm?Promise.resolve([]):new Promise(n=>bm?.({conflicts:e,move:t,resolve:n}))}function Cm(e){let t=new Set(e.map(e=>vo(e)).filter(e=>!!e));return t.size===1?[...t][0]:void 0}async function wm(e,t=!1){return!G.available||e.length===0?!1:(await G.request(t?`fs.clipboard.cut`:`fs.clipboard.copy`,{paths:e})).ok}async function Tm(){return G.available?(await G.request(`fs.clipboard.hasFiles`)).hasFiles:!1}async function Em(){return G.available?await G.request(`fs.clipboard.files`):{entries:[],move:!1,sequence:0}}async function eh(e,t,n,r){if(!G.available||e.length===0)return{ok:!1,error:`nothing_to_transfer`,created:[]};if(!r){let i=await nh(e,t,n);if(i.length>0){let e=await Sm(i,n);if(e===null)return{ok:!1,error:null,created:[],cancelled:!0};r=e}}let i=vo(t)??Cm(e);return await rh({action:n?`move`:`write`},a=>G.request(`fs.operation.transfer`,{paths:e,target:t,move:n,decisions:r??null,confirm:a,password:i}),e=>({ok:e.ok,error:e.error,created:e.created,cancelled:e.cancelled===!0}),()=>({ok:!1,error:null,created:[],cancelled:!0}))}async function th(e,t,n){return G.available?await G.request(`fs.shell.startMenu`,{path:e,scope:t,pin:n}):{ok:!1,path:null,pinned:!1,error:null}}async function nh(e,t,n){if(!G.available||e.length===0)return[];let r=vo(t)??Cm(e);return(await G.request(`fs.operation.transfer.conflicts`,{paths:e,target:t,move:n,password:r})).conflicts??[]}async function rh(e,t,n,r){let i=await t();for(let n=0;n<2&&i.required&&i.token&&i.protected?.length;n++){if(!await co({hits:i.protected,delaySeconds:i.delaySeconds??5,action:e.action,permanent:e.permanent}))return r();i=await t(i.token)}return n(i)}async function ih(e){return!G.available||e.length===0?[]:(await G.request(`fs.paths.info`,{paths:e})).entries}async function ah(e,t=!1,n){if(!G.available)return{ok:!1,created:[]};if(!n){let t=await Em(),r=t.entries.filter(e=>e.exists).map(e=>e.path);if(r.length>0){let i=await nh(r,e,t.move);if(i.length>0){let e=await Sm(i,t.move);if(e===null)return{ok:!1,created:[],cancelled:!0};n=e}}}return await rh({action:t?`move`:`write`},t=>G.request(`fs.clipboard.paste`,{directory:e,decisions:n??null,confirm:t,password:vo(e)}),e=>({ok:e.ok,created:e.created??[],cancelled:e.cancelled===!0}),()=>({ok:!1,created:[],cancelled:!0}))}async function oh(e,t=!1,n=!1){if(!G.available||e.length===0)return{ok:!1,error:null};let r=Cm(e),i=await G.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,password:r}),a=!1;for(let o=0;o<2&&i.required&&i.token&&i.protected?.length;o++){if(!await co({hits:i.protected,delaySeconds:i.delaySeconds??5,action:`delete`,permanent:t})){a=!0;break}i=await G.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,confirm:i.token,password:r})}return a?{...i,ok:!1,cancelled:!0}:i}async function sh(e,t){return G.available?await rh({action:`rename`},n=>G.request(`fs.operation.rename`,{path:e,name:t,confirm:n,password:vo(e)}),e=>({ok:e.ok,path:e.path,error:e.error}),()=>({ok:!1,path:null,error:null,cancelled:!0})):{ok:!1,path:null,error:`Renaming needs the desktop app.`}}async function ch(e,t=!1){return G.available?await G.request(`fs.operation.newFolder`,{directory:e,caseSensitive:t,password:vo(e)}):{ok:!1,path:null,error:`Creating folders needs the desktop app.`}}async function lh(e){if(!G.available)return null;let t=await G.request(`fs.caseSensitive.get`,{path:e});return t.ok?t.enabled:null}async function uh(e,t){return G.available?await G.request(`fs.caseSensitive.set`,{path:e,enabled:t}):{ok:!1,enabled:t,error:`Case-sensitive folders need the desktop app.`}}async function dh(e,t,n){return G.available?await G.request(`fs.link.create`,{kind:e,source:t,link:n}):{ok:!1,link:null,error:`Creating links needs the desktop app.`}}async function fh(e,t){return G.available?await G.request(`fs.operation.newFile`,{directory:e,extension:t,password:vo(e)}):{ok:!1,path:null,error:`Creating files needs the desktop app.`}}async function ph(e,t){return G.available?await G.request(`fs.operation.shortcut`,{target:e,directory:t??null,password:vo(e)??(t?vo(t):void 0)}):{ok:!1,path:null,error:`Creating shortcuts needs the desktop app.`}}async function mh(e){if(!G.available||e.length===0)return;let t=await G.request(`fs.operation.properties`,{paths:e});!t.system&&t.items?.length&&function(e){fm=e,pm.forEach(e=>e(fm))}({items:t.items,canUseSystemSheet:!!t.canUseSystemSheet})}async function hh(e){G.available&&e.length!==0&&await G.request(`fs.operation.systemProperties`,{paths:e})}async function gh(e){return!G.available||e.length===0?{ok:!1,error:null}:await G.request(`fs.share`,{paths:e})}async function _h(e){G.available&&await G.request(`fs.operation.openWith`,{path:e})}async function vh(e){G.available&&await G.request(`fs.operation.terminal`,{path:e})}async function yh(e){return G.available?await G.request(`fs.openWith.programs`,{path:e}):{recommended:[],other:[]}}async function bh(e,t){return G.available?(await G.request(`fs.openWith.program`,{filePath:e,programPath:t})).ok:!1}async function xh(){return G.available?await G.request(`fs.history.undo`):{ok:!1,error:`Undo needs the desktop app.`,paths:[]}}async function Sh(){return G.available?await G.request(`fs.history.redo`):{ok:!1,error:`Redo needs the desktop app.`,paths:[]}}async function Ch(e){G.available&&await G.request(`fs.operation.showInExplorer`,{path:e})}var wh=6e4,Th=8,Eh=new Map;function eg(e){if(!G.available||e.length===0)return null;let t=e.join(`
`),n=Eh.get(t);return n?Date.now()-n.at>wh?(Eh.delete(t),null):n.value:null}async function tg(e){if(!G.available||e.length===0)return{verbs:[],covered:0,total:0};let t=await G.request(`shell.verbs`,{paths:e});return Eh.size>=Th&&Eh.clear(),Eh.set(e.join(`
`),{at:Date.now(),value:t}),t}async function ng(e,t,n){G.available&&e.length!==0&&(Eh.clear(),await G.request(`shell.invoke`,{paths:e,verb:t,offset:n}))}async function rg(e,t){return!G.available||e.length===0?{ok:!1,path:null,error:`Compressing needs the desktop app.`}:await G.request(`fs.operation.compress`,{...t,paths:e})}async function ig(){return G.available?(await G.request(`app.tasks`)).tasks:[]}async function ag(){G.available&&await G.request(`app.tasks.clear`)}async function og(e){return G.available?(await G.request(`app.tasks.cancel`,{id:e})).ok:!1}async function sg(e,t){return G.available?(await G.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function cg(e,t=null){G.available&&e&&await G.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function lg(){return G.available?ug((await G.request(`fs.busy`)).entries??[]):{}}function ug(e){let t={};for(let n of e)t[P(n.path)]=n.kind;return t}function dg(e,t){let n=P(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=fe(n);if(r===null)return null;n=P(r)}return null}var fg={};function pg(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=hg(r);fg=t,xg=bg(fg,`openInNewTab`)}function mg(){return{...fg}}function hg(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function gg(e){return e.join(`|`)}function _g(e){let t={};for(let[n,r]of Object.entries(e))t[n]=gg(r);return t}function vg(e){let t={...fg};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=hg(r));return t}function yg(e,t,n){return e[t]?.includes(n)??!1}function bg(e,t){return e[t]?.[0]??``}var xg=``;function Sg(e){let t=xg.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Cg(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function wg(e){return e.split(`+`).filter(Boolean).map(e=>Eg[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function Tg(e){return(e??[]).filter(Boolean).map(wg).join(` / `)}var Eg={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function e_(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var t_={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},n_={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function r_(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=function(e){return e.query!==i_&&(i_=e.query,a_=e.query.toLowerCase()),a_}(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=c_(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var i_=`\0`,a_=``,o_=`\0`,s_=null;function c_(e){let t=`${e.matchCase?`1`:`0`} ${e.query}`;if(t===o_)return s_;o_=t;try{s_=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{s_=null}return s_}function l_(e,t){return r_(e,t)!==null}var u_=J.createContext({places:{},useIcons:!1}),d_=u_.Provider;function f_(){return J.useContext(u_)}function p_(e,t){return e.places[P(t)]}function m_(e,t,n){return p_(e,t)?.name||n}var Q=Sa(),h_={file:ci,folder:da,text:B,code:F,image:Ca,model:y,video:la,audio:lt,archive:nt,pdf:et,executable:vi,font:ir,database:n,config:ln,spreadsheet:I,presentation:l,document:ca},g_={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".stl":`model`,".obj":`model`,".ply":`model`,".gltf":`model`,".glb":`model`,".3mf":`model`,".fbx":`model`,".dae":`model`,".3ds":`model`,".off":`model`,".amf":`model`,".vrm":`model`,".usdz":`model`,".blend":`model`,".bmp":`image`,".svg":`image`,".ico":`image`,".cur":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function __(e){return g_[ft(e)]??`file`}function v_({name:e,size:t}){let n=h_[e??`file`]??ci;return Q.jsx(n,{size:t})}var y_={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function b_(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=ft(e),o=r(y_[__(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var x_=Date.now(),S_=new Set,C_=null,w_=()=>{if(li()){x_=Date.now();for(let e of S_)e()}};fa(e=>{e&&w_()});function T_(e){return S_.add(e),C_===null&&(C_=window.setInterval(w_,1e3)),()=>{S_.delete(e),S_.size===0&&C_!==null&&(window.clearInterval(C_),C_=null)}}function E_(){return x_}function e1({value:e}){let t=J.useSyncExternalStore(T_,E_);return Q.jsx(Q.Fragment,{children:we(e,t)})}var t1=new Map,n1=new Map,r1=0;function i1(e){let t=t1.get(e);return t===void 0?G.available?null:localStorage.getItem(e):t}function a1(e,t){t1.set(e,t),n1.set(e,t),window.clearTimeout(r1),r1=window.setTimeout(o1,200)}function o1(){if(r1=0,n1.size===0)return;let e=Object.fromEntries(n1);if(n1.clear(),!G.available)try{for(let[t,n]of Object.entries(e))localStorage.setItem(t,n)}catch{}else G.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function s1(){window.clearTimeout(r1),o1()}function c1(e,t){let n=i1(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function l1(e,t){a1(e,String(t))}function u1(e){try{return JSON.parse(i1(e)??`null`)}catch{return null}}function d1(e,t){a1(e,JSON.stringify(t))}async function f1(e,t,n){return G.available?(await G.request(`pick.open`,{mode:e,extensions:t,initial:n},0x7fffffff))?.paths[0]??null:null}function p1(e){return f1(`folder`,[],e??``)}function m1(e){return f1(`file`,e??[],``)}var h1=null,g1=null;function _1(e){h1=e}function $(e){return h1?h1(e):Promise.resolve()}function v1(e){g1=e}function y1(e,t=!1){return g1?g1(e,t):Promise.resolve(null)}async function b1(e,t){if(!G.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await G.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:wa(e)}}}async function x1(e,t=0,n=50){if(!G.available)throw Error(`Git is unavailable in the browser preview.`);return await G.request(`git.log`,{path:e,skip:t,limit:n})}async function S1(e,t){if(!G.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await G.request(e,t)}catch(e){return{ok:!1,message:wa(e)}}}async function C1(e){return await S1(`git.fetch`,{path:e})}async function w1(e){return await S1(`git.pull`,{path:e})}async function T1(e){return await S1(`git.push`,{path:e})}async function E1(e,t,n){return await S1(`git.commit`,{path:e,message:t,paths:n})}var e0=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}];async function t0(e){await navigator.clipboard.writeText(e).catch(()=>void 0)}var n0=null,r0=0,i0=new Set;function a0(e){return i0.add(e),()=>i0.delete(e)}function o0(){return r0}function s0(e){n0=e,function(){r0+=1;for(let e of i0)e()}()}var c0=Tr();function l0({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=J.useState([]),s=J.useRef(void 0);if(vn(null,i,{escape:!0,keep:[`[data-yafm-menu]`],resize:!0,scroll:!0,capture:!0}),J.useEffect(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push(Q.jsx(y0,{},`group-rule-${i}`)),n.push(Q.jsx(v0,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push(Q.jsx(y0,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push(Q.jsxs(h0,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[Q.jsx(g0,{children:e.loading?Q.jsx(Si,{duration:700,head:`var(--accent-primary)`,size:10,track:`var(--border-color-hover)`,width:1}):e.icon}),Q.jsx(_0,{children:e.label}),a?Q.jsx(nn,{size:12}):e.checked&&Q.jsx(St,{size:12})]},`${e.label}-${i}`))}),n};return c0.createPortal(Q.jsxs(Q.Fragment,{children:[Q.jsxs(u0,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(d0,{children:r.map((e,t)=>Q.jsxs(f0,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[Q.jsx(p0,{children:e.icon}),Q.jsx(m0,{children:e.label})]},`${e.label}-${t}`))}),Q.jsx(y0,{})]}),m(n,0)]}),a.map((e,t)=>Q.jsx(u0,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var u0=R.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${wn}
    ${ba}
    transform-origin: top left;
`,d0=R.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,f0=R.button`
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
`,p0=R.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,m0=R.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,h0=R.button`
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
`,g0=R.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,_0=R.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,v0=R.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,y0=R.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,b0=[{id:`new`,label:`new`,scope:`folder`,submenu:!0,icon:Q.jsx(no,{size:14})},{id:`open`,label:`open`,scope:`file`,icon:Q.jsx(ae,{size:14})},{id:`open_in_new_tab`,label:`open_in_new_tab`,scope:`both`,icon:Q.jsx(no,{size:14})},{id:`paste_into_folder`,label:`paste_into_folder`,scope:`file`,icon:Q.jsx(be,{size:14})},{id:`open_in_terminal`,label:`open_in_terminal`,scope:`both`,icon:Q.jsx(dn,{size:14})},{id:`open_as_archive`,label:`open_as_archive`,scope:`file`,icon:Q.jsx(nt,{size:14})},{id:`git`,label:`git`,scope:`both`,submenu:!0,icon:Q.jsx(fi,{size:14})},{id:`extract_archive`,label:`extract_archive`,scope:`file`,submenu:!0,icon:Q.jsx(nt,{size:14})},{id:`add_to_start_menu`,label:`add_to_start_menu`,scope:`file`,submenu:!0,windowsOnly:!0,icon:Q.jsx(wi,{size:14})},{id:`open_with_2`,label:`open_with_2`,scope:`file`,submenu:!0,windowsOnly:!0,icon:Q.jsx(vi,{size:14})},{id:`share`,label:`share`,scope:`file`,windowsOnly:!0,icon:Q.jsx(en,{size:14})},{id:`compress`,label:`compress`,scope:`file`,submenu:!0,icon:Q.jsx(nt,{size:14})},{id:`create_link`,label:`create_link`,scope:`both`,submenu:!0,icon:Q.jsx(en,{size:14})},{id:`create_shortcut`,label:`create_shortcut`,scope:`file`,windowsOnly:!0,icon:Q.jsx(en,{size:14})},{id:`case_sensitive_names`,label:`case_sensitive_names`,scope:`both`,windowsOnly:!0,icon:Q.jsx(ne,{size:14})},{id:`copy_as_path`,label:`copy_as_path`,scope:`both`,icon:Q.jsx(an,{size:14})},{id:`add_to_file_tray`,label:`add_to_file_tray`,scope:`both`,icon:Q.jsx(a,{size:14})},{id:`add_to_favorites`,label:`add_to_favorites`,scope:`both`,icon:Q.jsx(gn,{size:14})},{id:`show_in_explorer`,label:`show_in_explorer`,labelWithoutExplorer:`show_in_file_manager`,scope:`both`,icon:Q.jsx(da,{size:14})},{id:`more_actions`,label:`more_actions`,scope:`both`,submenu:!0,windowsOnly:!0,icon:Q.jsx(vi,{size:14})}],x0=[{id:`both`,label:`general`},{id:`file`,label:`items`},{id:`folder`,label:`folder`}];function S0(e){return b0.filter(t=>e||!t.windowsOnly)}function C0(e,t){return!t&&e.labelWithoutExplorer?e.labelWithoutExplorer:e.label}function w0(e,t){return e.flatMap(e=>{if(e.id&&t.has(e.id))return[];if(!e.children?.length)return[e];let n=w0(e.children,t);return n.length>0?[{...e,children:n}]:[]})}function T0({menu:e,directory:n,archiveCapabilities:r,target:i,targets:o,shortcuts:s,canPaste:c=!1,onClose:l,onOpen:u,onOpenFile:d,onSelectEntry:f,onOpenExternally:p,onRename:m,onDelete:h,onCopy:g,onPaste:_,onCreateFolder:v,onCreateFile:y,creationOnly:b=!1,onRefresh:x,onAddToTray:S,onAddFavorite:C,onRemoveFavorite:w,favoritePaths:T,onExtractArchive:D,onExtractArchiveEntries:O,onOpenAsArchive:k,onAddToStartMenu:ee,allowCompression:A=!1,platform:j,onCompressTo:M,onArchiveCreated:te,gitEntries:N,gitRepository:re,onGitChanged:ie,onGitCommit:oe,extraItems:se}){let F=U(),ce=(J.useSyncExternalStore(a0,o0,o0),n0),I=r?.isArchive===!0,le=new Set(J.useSyncExternalStore(au,iu)?.contextMenuHidden??[]),L=j===`windows`,[ue,fe]=J.useState({verbs:[],covered:0,total:0,loading:!1}),[pe,me]=J.useState({recommended:[],other:[],loading:!1}),[he,ge]=J.useState(null),[_e,ve]=J.useState({}),ye=J.useRef(0),xe=J.useRef(0),Se=J.useRef(0),R=e?.paths.length===1,Ce=e?.background?n?[n]:[]:e?.paths??[],we=e?.background?n||null:R&&i?.isDirectory?i.path:null,Te=e&&!e.background?o??(i?[i]:e.paths.map(e=>({path:e,isDirectory:!1}))):[],Ee=[...new Set(Te.filter(e=>!e.isDirectory).map(e=>e.path))].join(`\0`);if(J.useEffect(()=>{let t=++Se.current;if(ve({}),!e||Ee.length===0)return;let n=!0;return td(Ee.split(`\0`)).then(e=>{n&&Se.current===t&&ve(e)},()=>{n&&Se.current===t&&ve({})}),()=>{n=!1}},[e,Ee]),J.useEffect(()=>{if(!e){fe({verbs:[],covered:0,total:0,loading:!1}),me({recommended:[],other:[],loading:!1});return}let t=++ye.current,n=L&&!I?eg(Ce):null;fe(n?{...n,loading:!1}:{verbs:[],covered:0,total:0,loading:L&&Ce.length>0&&!I}),!n&&L&&Ce.length>0&&!I&&tg(Ce).then(e=>{ye.current===t&&fe({...e,loading:!1})},()=>{ye.current===t&&fe({verbs:[],covered:0,total:0,loading:!1})});let r=++xe.current;!I&&R&&i&&!i.isDirectory&&L?(me({recommended:[],other:[],loading:!0}),yh(i.path).then(e=>{xe.current===r&&me({...e,loading:!1})},()=>{xe.current===r&&me({recommended:[],other:[],loading:!1})})):me({recommended:[],other:[],loading:!1})},[e,R,i?.path,i?.isDirectory,Ce.length,I,L]),J.useEffect(()=>{if(!e||I||!L||!we){ge(null);return}let t=!0;return lh(we).then(e=>{t&&ge(e)},()=>{t&&ge(null)}),()=>{t=!1}},[e,we,I,L]),!e)return null;let z=[],et=[],tt=()=>b||f?z:w0(z,le),rt=new Set((T??[]).map(P)),B=e.background?n?[n]:[]:e.paths,it=B.length>0&&B.every(e=>rt.has(P(e))),{writable:ot,extractPaths:st,supportsInPlace:ct}=rd(r,Te,_e),lt=()=>i?ut(i.path,i.isDirectory):`Archive`,ut=(e,t)=>{let n=ga(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},dt=async(e,t=lt())=>{let r=await rg(e,{directory:n,name:t,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?te?.(r.path,!0):$(r.error??F(`could_not_create_the_archive`)))},ft=e=>t0(e.join(`
`)),pt=new Map(Object.entries(N??{}).map(([e,t])=>[e.toLowerCase(),t])),mt=e=>pt.get(ga(e).toLowerCase())??null,ht=async(e,t)=>{let n=await b1(e,t);n.ok?ie?.():$(n.error??F(`git_index_change_failed`))},gt=async e=>{let t=await e;t.ok?ie?.():$(t.message??F(`git_operation_failed`))},_t=e=>{let t=[],r=[];for(let n of e){let e=mt(n);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(n),e!==`??`&&e[0]!==`.`&&t.push(n))}let i=[{label:F(`git_commit`),icon:Q.jsx(fi,{size:14}),onSelect:()=>oe?.(e)},{label:F(`git_fetch`),icon:Q.jsx(fi,{size:14}),separatorBefore:!0,onSelect:()=>void gt(C1(n))},{label:F(`git_pull`),icon:Q.jsx(fi,{size:14}),onSelect:()=>void gt(w1(n))},{label:F(`git_push`),icon:Q.jsx(fi,{size:14}),onSelect:()=>void gt(T1(n))}];return r.length>0&&i.push({label:F(`git_stage`),icon:Q.jsx(fi,{size:14}),separatorBefore:!0,onSelect:()=>void ht(r,!1)}),t.length>0&&i.push({label:F(`git_unstage`),icon:Q.jsx(fi,{size:14}),separatorBefore:r.length===0,onSelect:()=>void ht(t,!0)}),i},vt=async()=>{if(!we||he===null)return;let e=await uh(we,!he);e.ok?(ge(e.enabled),x?.()):$(e.error??F(`could_not_change_the_case_sensitivity`))},yt=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=ro(n),s=e=>`${a}${o}${e}`,c=await dh(e,t,s(r));if(!i&&!c.ok&&/exist/i.test(c.error??``))for(let n=1;n<=9&&!(c=await dh(e,t,s(ev(r,n)))).ok&&/exist/i.test(c.error??``);n++);c.ok?x?.():$(c.error??F(`could_not_create_the_link`))},bt=async e=>{if(!i)return;let t=await p1(n);t&&await yt(e,i.path,t,ga(i.path),e.endsWith(`-copy`))},xt=async e=>{let t=ce?.paths??[];for(let r of t){let t=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(t===`hard`&&r.isDirectory)continue;let i=t===`smart-copy`||t===`smart-mirror`||t===`multi-version-smart-copy`||t===`hard-copy`||t===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=P(a)===P(n);await yt(t,r.path,n,ga(r.path),i&&!o)}},V=async e=>{let t=null;for(let n of e)t??=(await ph(n)).error;t?$(t):x?.()},Ct=async e=>{let t=e===`file`?await m1():await p1();if(!t)return;let r=await ph(t,n);r.ok?x?.():$(r.error??F(`could_not_create_the_shortcut`))},wt=async()=>{let t=(await ih(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&s0({paths:t})},Tt=()=>{let e=ce?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:F(`cancel_selected_link`),icon:Q.jsx(pn,{size:14}),onSelect:()=>s0(null)},...t?[{label:F(`hard_link`),icon:Q.jsx(ci,{size:14}),separatorBefore:!0,onSelect:()=>void xt(`hard`)}]:[],{label:F(`symbolic_link`),icon:Q.jsx(ci,{size:14}),separatorBefore:!t,onSelect:()=>void xt(`symbolic-file`)},...n?[...L?[{label:F(`directory_junction`),icon:Q.jsx(da,{size:14}),onSelect:()=>void xt(`junction`)}]:[],{label:F(`smart_copy`),icon:Q.jsx(an,{size:14}),separatorBefore:!0,onSelect:()=>void xt(`smart-copy`)},{label:F(`smart_mirror`),icon:Q.jsx(an,{size:14}),onSelect:()=>void xt(`smart-mirror`)},{label:F(`multi_version_smart_copy`),icon:Q.jsx(an,{size:14}),onSelect:()=>void xt(`multi-version-smart-copy`)},{label:F(`hardlink_copy`),icon:Q.jsx(an,{size:14}),separatorBefore:!0,onSelect:()=>void xt(`hard-copy`)},{label:F(`symbolic_link_copy`),icon:Q.jsx(an,{size:14}),onSelect:()=>void xt(`symbolic-copy`)}]:[]]};if(e.background){if(ot&&v&&et.push({label:F(`new_folder`),icon:Q.jsx(no,{size:16}),shortcut:Tg(s.newFolder),onSelect:v}),ot&&(y||v)){let e=[];v&&(e.push({label:F(`folder`),icon:Q.jsx(da,{size:14}),onSelect:()=>v(!1)}),!I&&L&&e.push({label:F(`case_sensitive_folder`),icon:Q.jsx(ne,{size:14}),onSelect:()=>v(!0)})),y&&e.push(...e0.map((e,t)=>({label:`${F(e.label)} (${e.extension})`,icon:Q.jsx(ci,{size:14}),separatorBefore:t===0,onSelect:()=>y(e.extension)}))),!I&&L&&e.push({label:F(`shortcut_to_a_file`),icon:Q.jsx(en,{size:14}),separatorBefore:!0,onSelect:()=>void Ct(`file`)},{label:F(`shortcut_to_a_folder`),icon:Q.jsx(da,{size:14}),onSelect:()=>void Ct(`folder`)}),z.push({id:`new`,label:F(`new`),icon:Q.jsx(no,{size:14}),children:e,onSelect:()=>void 0})}if(I||z.push({id:`create_link`,label:F(`create_link`),icon:Q.jsx(en,{size:14}),disabled:!ce,children:Tt(),onSelect:()=>void 0}),b)return Q.jsx(l0,{items:tt(),onClose:l,quick:et,x:e.x,y:e.y});!I&&u&&z.push({id:`open_in_new_tab`,label:F(`open_in_new_tab`),icon:Q.jsx(no,{size:14}),onSelect:()=>u(n,!0)}),z.push({id:`copy_as_path`,label:F(`copy_as_path`),icon:Q.jsx(an,{size:14}),onSelect:()=>void ft([n])}),S&&z.push({id:`add_to_file_tray`,label:F(`add_to_file_tray`),icon:Q.jsx(a,{size:14}),onSelect:()=>S([n])}),!I&&(it?w:C)&&z.push({id:`add_to_favorites`,label:F(it?`remove_from_favorites`:`add_to_favorites`),icon:it?Q.jsx(ha,{size:14}):Q.jsx(gn,{size:14}),onSelect:()=>it?w?.([n]):C?.([n])}),!I&&L&&he!==null&&z.push({id:`case_sensitive_names`,label:F(`case_sensitive_names`),icon:Q.jsx(ne,{size:14}),checked:he,onSelect:()=>void vt()}),!I&&ie&&re&&z.push({id:`git`,label:F(`git`),icon:Q.jsx(fi,{size:14}),separatorBefore:!0,children:_t([]),onSelect:()=>void 0}),!I&&A&&(z.push({id:`open_in_terminal`,label:F(`open_in_terminal`),icon:Q.jsx(dn,{size:14}),onSelect:()=>void vh(n)}),z.push({id:`show_in_explorer`,label:F(L?`show_in_explorer`:`show_in_file_manager`),icon:Q.jsx(da,{size:14}),separatorBefore:!0,onSelect:()=>void Ch(n)})),ot&&_&&et.push({label:F(`paste`),icon:Q.jsx(be,{size:16}),disabled:!c,shortcut:Tg(s.paste),onSelect:()=>_(n)}),I||et.push({label:F(`properties`),icon:Q.jsx(bi,{size:16}),shortcut:Tg(s.properties),onSelect:()=>void mh([n])})}else{if(f&&z.push({label:F(`choose`),icon:Q.jsx(St,{size:14}),onSelect:()=>{f(i?e.paths.length>1?[...e.paths]:[i.path]:[...e.paths])}}),u&&z.push({id:`open`,label:F(`open`),icon:Q.jsx(ae,{size:14}),onSelect:()=>{i?.isDirectory?u(i.path):i&&(p??d)?.(i.path)}}),i?.isDirectory&&(u&&z.push({id:`open_in_new_tab`,label:F(`open_in_new_tab`),icon:Q.jsx(no,{size:14}),onSelect:()=>u(i.path,!0)}),ot&&_&&z.push({id:`paste_into_folder`,label:F(`paste_into_folder`),icon:Q.jsx(be,{size:14}),disabled:!c,onSelect:()=>_(i.path)}),I||z.push({id:`open_in_terminal`,label:F(`open_in_terminal`),icon:Q.jsx(dn,{size:14}),onSelect:()=>void vh(i.path)})),!I&&R&&i&&!i.isDirectory&&k&&z.push({id:`open_as_archive`,label:F(`open_as_archive`),icon:Q.jsx(nt,{size:14}),onSelect:()=>k(i.path)}),!I&&ie&&re&&z.push({id:`git`,label:F(`git`),icon:Q.jsx(fi,{size:14}),separatorBefore:!0,children:_t(e.paths),onSelect:()=>void 0}),!I&&st.length>0&&D&&z.push({id:`extract_archive`,label:F(`extract_archive`),icon:Q.jsx(nt,{size:14}),separatorBefore:!0,children:[{label:F(`extract_here`),icon:Q.jsx(nt,{size:14}),onSelect:()=>D(st,{base:`here`})},...ct?[{label:F(`extract_here_and_free_the_archive_s_space`),icon:Q.jsx(nt,{size:14}),onSelect:()=>D(st,{base:`here`,deleteAfter:!0,inPlace:!0})}]:[],{label:F(`extract_here_and_unpack_the_inner_archives`),icon:Q.jsx(nt,{size:14}),onSelect:()=>D(st,{base:`here`,nested:!0})},...ct?[{label:F(`extract_here_free_the_space_and_unpack_the_inner_archives`),icon:Q.jsx(nt,{size:14}),onSelect:()=>D(st,{base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})}]:[],{label:F(`extract_to_a_folder_named_after_the_archive`),icon:Q.jsx(nt,{size:14}),separatorBefore:!0,onSelect:()=>D(st,{base:`named`})},{label:F(`auto_extract_to_the_current_folder`),icon:Q.jsx(nt,{size:14}),onSelect:()=>D(st,{base:`auto`})},{label:F(`extract_here_and_delete`),icon:Q.jsx(nt,{size:14}),separatorBefore:!0,onSelect:()=>D(st,{base:`here`,deleteAfter:!0})},{label:F(`extract_to_a_folder_and_delete_archive`),icon:Q.jsx(nt,{size:14}),onSelect:()=>D(st,{base:`named`,deleteAfter:!0})},{label:F(`auto_extract_and_delete_archive`),icon:Q.jsx(nt,{size:14}),onSelect:()=>D(st,{base:`auto`,deleteAfter:!0})},{label:F(`extract_to`),icon:Q.jsx(da,{size:14}),separatorBefore:!0,onSelect:()=>D(st,{base:`choose`})}],onSelect:()=>void 0}),I&&e.paths.length>0&&O&&z.push({id:`extract_archive`,label:F(`extract`),icon:Q.jsx(nt,{size:14}),separatorBefore:!0,children:[{label:F(`extract_here`),icon:Q.jsx(nt,{size:14}),onSelect:()=>O(e.paths,`here`)},{label:F(`extract_to`),icon:Q.jsx(da,{size:14}),onSelect:()=>O(e.paths,`choose`)}],onSelect:()=>void 0}),L&&!I&&R&&i&&ee&&z.push({id:`add_to_start_menu`,label:F(`add_to_start_menu`),icon:Q.jsx(wi,{size:14}),separatorBefore:!0,children:[{label:F(`add_to_user_start_menu`),icon:Q.jsx(wi,{size:14}),onSelect:()=>ee(i.path,`user`,!1)},{label:F(`pin_to_user_start_menu`),icon:Q.jsx(de,{size:14}),onSelect:()=>ee(i.path,`user`,!0)},{label:F(`add_to_global_start_menu`),icon:Q.jsx(_r,{size:14}),separatorBefore:!0,onSelect:()=>ee(i.path,`machine`,!1)},{label:F(`pin_to_global_start_menu`),icon:Q.jsx(de,{size:14}),onSelect:()=>ee(i.path,`machine`,!0)}],onSelect:()=>void 0}),!I&&L&&R&&i&&!i.isDirectory){let e=[];if(pe.loading)e.push({label:F(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of pe.recommended)e.push({label:t.name,group:F(`suggested_apps`),icon:t.icon?Q.jsx(`img`,{alt:``,height:14,src:t.icon,width:14}):Q.jsx(vi,{size:14}),onSelect:()=>void bh(i.path,t.path).then(e=>{e||_h(i.path)})});for(let t of pe.other)e.push({label:t.name,group:F(`other_apps`),icon:t.icon?Q.jsx(`img`,{alt:``,height:14,src:t.icon,width:14}):Q.jsx(vi,{size:14}),onSelect:()=>void bh(i.path,t.path).then(e=>{e||_h(i.path)})})}e.push({label:F(`choose_another_app`),icon:Q.jsx(vi,{size:14}),separatorBefore:!0,onSelect:()=>void _h(i.path)}),z.push({id:`open_with_2`,label:F(`open_with_2`),icon:Q.jsx(vi,{size:14}),children:e,onSelect:()=>void _h(i.path)})}if(!I&&L&&e.paths.length>0&&z.push({id:`share`,label:F(`share`),icon:Q.jsx(en,{size:14}),separatorBefore:!0,onSelect:()=>void gh(e.paths).then(e=>{e.ok||$(e.error??F(`could_not_open_the_share_sheet`))})}),I||z.push({id:`compress`,label:F(`compress`),icon:Q.jsx(nt,{size:14}),separatorBefore:!0,children:[{label:F(`compress_to_zip`),icon:Q.jsx(nt,{size:14}),onSelect:()=>void dt(e.paths)},{label:F(`compress_to`),icon:Q.jsx(nt,{size:14}),onSelect:()=>M?.(e.paths,lt())}],onSelect:()=>void 0}),!I&&(e?.paths.length??0)>0){let e=[{label:F(`select_link_source`),icon:Q.jsx(en,{size:14}),onSelect:()=>void wt()},...ce?[{label:F(`cancel_selected_link`),icon:Q.jsx(pn,{size:14}),onSelect:()=>s0(null)}]:[],...R&&i?i.isDirectory?[{label:F(`symbolic_link`),icon:Q.jsx(da,{size:14}),separatorBefore:!0,onSelect:()=>void bt(`symbolic-folder`)},...L?[{label:F(`directory_junction`),icon:Q.jsx(da,{size:14}),onSelect:()=>void bt(`junction`)}]:[],{label:F(`smart_copy`),icon:Q.jsx(an,{size:14}),separatorBefore:!0,onSelect:()=>void bt(`smart-copy`)},{label:F(`smart_mirror`),icon:Q.jsx(an,{size:14}),onSelect:()=>void bt(`smart-mirror`)},{label:F(`multi_version_smart_copy`),icon:Q.jsx(an,{size:14}),onSelect:()=>void bt(`multi-version-smart-copy`)},{label:F(`hardlink_copy`),icon:Q.jsx(an,{size:14}),separatorBefore:!0,onSelect:()=>void bt(`hard-copy`)},{label:F(`symbolic_link_copy`),icon:Q.jsx(an,{size:14}),onSelect:()=>void bt(`symbolic-copy`)}]:[{label:F(`symbolic_link`),icon:Q.jsx(ci,{size:14}),separatorBefore:!0,onSelect:()=>void bt(`symbolic-file`)},{label:F(`hard_link`),icon:Q.jsx(ci,{size:14}),onSelect:()=>void bt(`hard`)}]:[]];z.push({id:`create_link`,label:F(`create_link`),icon:Q.jsx(en,{size:14}),children:e,onSelect:()=>void 0})}!I&&L&&e.paths.length>0&&z.push({id:`create_shortcut`,label:F(`create_shortcut`),icon:Q.jsx(en,{size:14}),onSelect:()=>void V(e.paths)}),!I&&L&&i?.isDirectory&&he!==null&&z.push({id:`case_sensitive_names`,label:F(`case_sensitive_names`),icon:Q.jsx(ne,{size:14}),checked:he,onSelect:()=>void vt()}),z.push({id:`copy_as_path`,label:F(`copy_as_path`),icon:Q.jsx(an,{size:14}),onSelect:()=>void ft(e.paths)}),S&&z.push({id:`add_to_file_tray`,label:F(`add_to_file_tray`),icon:Q.jsx(a,{size:14}),onSelect:()=>S(e.paths)}),!I&&(it?w:C)&&z.push({id:`add_to_favorites`,label:F(it?`remove_from_favorites`:`add_to_favorites`),icon:it?Q.jsx(ha,{size:14}):Q.jsx(gn,{size:14}),onSelect:()=>it?w?.(B):C?.(B)}),se?.length&&z.push(...se),I||z.push({id:`show_in_explorer`,label:F(L?`show_in_explorer`:`show_in_file_manager`),icon:Q.jsx(da,{size:14}),separatorBefore:!0,onSelect:()=>void Ch(B[0])}),g&&(ot&&et.push({label:F(`cut`),icon:Q.jsx(at,{size:16}),shortcut:Tg(s.cut),onSelect:()=>g(e.paths,!0)}),et.push({label:F(`copy`),icon:Q.jsx(an,{size:16}),shortcut:Tg(s.copy),onSelect:()=>g(e.paths,!1)})),ot&&R&&i&&m&&et.push({label:F(`rename`),icon:Q.jsx(E,{size:16}),shortcut:Tg(s.rename),onSelect:()=>m(i.path)}),ot&&h&&et.push({label:F(`delete`),icon:Q.jsx(t,{size:16}),danger:!0,shortcut:Tg(s.delete),onSelect:()=>h(e.paths)}),I||et.push({label:F(`properties`),icon:Q.jsx(bi,{size:16}),shortcut:Tg(s.properties),onSelect:()=>void mh(e.paths)})}if(L&&ue.loading)z.push({id:`more_actions`,label:F(`more_actions`),icon:Q.jsx(vi,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(L&&ue.verbs.length>0){let e={items:[],children:new Map};for(let t of ue.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:Q.jsx(E0,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void ng(Ce,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:Q.jsx(E0,{source:t(r)}),children:n(r),onSelect:()=>void 0}))],r=ue.total>ue.covered?` (${ue.covered}/${ue.total})`:``;z.push({id:`more_actions`,label:`${F(`more_actions`)}${r}`,icon:Q.jsx(vi,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return Q.jsx(l0,{items:tt(),onClose:l,quick:et,x:e.x,y:e.y})}function E0({source:e}){if(!e)return null;if(e.startsWith(`data:`))return Q.jsx(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return Q.jsx(ae,{size:14});case`document`:return Q.jsx(ca,{size:14});case`cut`:return Q.jsx(at,{size:14});case`copy`:return Q.jsx(an,{size:14});case`paste`:return Q.jsx(be,{size:14});case`trash`:return Q.jsx(t,{size:14});case`pencil`:return Q.jsx(E,{size:14});case`gear`:return Q.jsx(bi,{size:14});case`star`:return Q.jsx(wi,{size:14});case`pin`:return Q.jsx(de,{size:14});case`executable`:return Q.jsx(vi,{size:14});case`share`:return Q.jsx(en,{size:14});case`arrow`:return Q.jsx(ae,{size:14});default:return Q.jsx(xe,{size:14})}}function ev(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var tv=R.div`
    ${K}
    z-index: ${({$zIndex:e})=>e};
    display: grid;
    place-items: center;
    padding: 24px;
`,nv=R.div`
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${w}
`,rv=R.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,iv=R.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`;function av({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=J.useRef(e);a.current=e;let o=J.useRef(t);o.current=t;let s=t!==void 0;J.useEffect(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var ov=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],sv=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],cv=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],lv=cv.filter(e=>e.value===`none`||e.value===`aes256`),uv=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],dv=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function fv({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=U(),a=J.useRef(null),[o,s]=J.useState(e),[c,l]=J.useState(t),[u,d]=J.useState(`zip`),[f,p]=J.useState(`5`),[m,h]=J.useState(`default`),[g,_]=J.useState(`none`),[v,y]=J.useState(``),[b,x]=J.useState(!1),[S,C]=J.useState(`0`),[w,T]=J.useState(!1);av({onCancel:n,initialFocus:a}),J.useEffect(()=>{a.current?.select()},[]);let E=ov.find(e=>e.value===u)??ov[0],D=u===`zip`||u===`zipx`,O=D||u===`7z`,k=u===`7z`?lv:cv,ee=O&&g!==`none`,A=u===`7z`&&g!==`none`,j=u===`zip`||u===`7z`,M=async()=>{if(w||!c.trim()||!o||ee&&v.length===0)return;T(!0);let e=r({directory:o,name:c.trim(),format:u,level:E.level?Number(f):0,method:D?m:null,encryption:O?g:`none`,password:ee?v:void 0,encryptHeader:A&&b,splitSize:j?Number(S):0});n(),await e};return c0.createPortal(Q.jsx(tv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!w&&n()},children:Q.jsxs(pv,{"aria-modal":`true`,role:`dialog`,children:[Q.jsx(mv,{children:i(`compress_to`)}),Q.jsxs(hv,{children:[Q.jsx(gv,{children:i(`archive_name`)}),Q.jsx(_v,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&M()}}),Q.jsx(yv,{children:E.extension})]}),Q.jsxs(hv,{children:[Q.jsx(gv,{children:i(`format`)}),Q.jsx(on,{onChange:e=>{let t=e;d(t),t!==`7z`&&x(!1),t!==`zip`&&t!==`zipx`&&t!==`7z`?(_(`none`),y(``)):t===`7z`&&g!==`none`&&g!==`aes256`&&_(`aes256`)},options:ov.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),Q.jsxs(hv,{children:[Q.jsx(gv,{children:i(`method`)}),Q.jsx(on,{disabled:!D,onChange:h,options:sv.map(e=>({...e,label:i(e.label)})),value:D?m:`default`,width:236,zIndex:3700})]}),Q.jsxs(hv,{children:[Q.jsx(gv,{children:i(`encryption`)}),Q.jsx(on,{disabled:!O,onChange:e=>{_(e),e===`none`&&(y(``),x(!1))},options:k.map(e=>({...e,label:i(e.label)})),value:O?g:`none`,width:236,zIndex:3700})]}),ee&&Q.jsxs(hv,{children:[Q.jsx(gv,{children:i(`password`)}),Q.jsx(_v,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),A&&Q.jsxs(hv,{children:[Q.jsx(gv,{}),Q.jsxs(vv,{children:[Q.jsx(`input`,{checked:b,onChange:e=>x(e.target.checked),type:`checkbox`}),Q.jsx(`span`,{children:i(`encrypt_file_names`)})]})]}),Q.jsxs(hv,{children:[Q.jsx(gv,{children:i(`split_volumes`)}),Q.jsx(on,{disabled:!j,onChange:C,options:uv.map(e=>({...e,label:i(e.label)})),value:j?S:`0`,width:236,zIndex:3700})]}),Q.jsxs(hv,{children:[Q.jsx(gv,{children:i(`compression_level`)}),Q.jsx(on,{disabled:!E.level,onChange:p,options:dv.map(e=>({...e,label:i(e.label)})),value:E.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),Q.jsxs(hv,{$stack:!0,children:[Q.jsx(gv,{children:i(`destination`)}),Q.jsxs(bv,{children:[Q.jsx(xv,{title:o,children:o}),Q.jsx(Cv,{disabled:w,onClick:()=>void p1(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),Q.jsxs(Sv,{children:[Q.jsx(Cv,{disabled:w,onClick:n,type:`button`,children:i(`cancel`)}),Q.jsx(wv,{disabled:w||!c.trim()||ee&&v.length===0,onClick:()=>void M(),type:`button`,children:i(w?`compressing`:`compress`)})]})]})}),document.body)}var pv=R(nv)`
    width: min(490px, 100%);
    padding: 18px;
`,mv=R(rv)`
    margin: 0 0 18px;
`,hv=R.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,gv=R.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,_v=R(e)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,vv=R.label`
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
`,yv=R.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,bv=R.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,xv=R.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sv=R(iv)`
    margin-top: 20px;
`,Cv=R(nr)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,wv=R(xn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function Tv({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=U(),c=J.useRef(null);if(av({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?na:nr;return c0.createPortal(Q.jsx(tv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:Q.jsxs(Ev,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsx(rv,{children:t}),Q.jsx(ey,{children:n}),Q.jsxs(iv,{children:[Q.jsx(nr,{onClick:o,type:`button`,children:s(`cancel`)}),Q.jsx(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var Ev=R(nv)`
    width: min(420px, 100%);
`,ey=R.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function ty({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=U(),[c,l]=J.useState(t),[u,d]=J.useState(i??r?.[0]?.value),f=J.useRef(null);av({onCancel:a,initialFocus:f,stopOtherKeys:!1}),J.useEffect(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return c0.createPortal(Q.jsx(tv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:Q.jsxs(ny,{"aria-modal":`true`,role:`dialog`,children:[Q.jsx(ry,{as:`h3`,children:e}),Q.jsx(iy,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&Q.jsx(ay,{children:r.map(e=>Q.jsx(oy,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),Q.jsxs(sy,{children:[Q.jsx(Cr,{onClick:a,type:`button`,children:s(`cancel`)}),Q.jsx(cy,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var ny=R(nv)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,ry=R(rv)`
    margin-bottom: 14px;
    font-size: 13px;
`,iy=R(un)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,ay=R.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,oy=R.button`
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
`,sy=R(iv)`
    margin-top: 18px;
`,cy=R(xn)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function ly({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=U(),o=J.useRef(null);return av({onCancel:r,initialFocus:o}),c0.createPortal(Q.jsx(tv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:Q.jsxs(dy,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsx(rv,{children:a(`the_program_is_running`)}),Q.jsx(fy,{children:t}),Q.jsx(py,{children:e.map(e=>Q.jsx(uy,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),Q.jsxs(iv,{children:[Q.jsx(nr,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&Q.jsx(na,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function uy({program:e,title:t}){let n=vs(e.path,!1,!0);return Q.jsxs(my,{title:e.path,children:[Q.jsx(hy,{children:n?Q.jsx(gy,{alt:``,src:n}):Q.jsx(_y,{})}),Q.jsxs(vy,{children:[Q.jsx(yy,{children:e.name}),Q.jsx(by,{children:t})]})]})}var dy=R(nv)`
    width: min(520px, 100%);
`,fy=R.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,py=R.div`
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
`,my=R.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,hy=R.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,gy=R.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,_y=R.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,vy=R.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,yy=R.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,by=R.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;async function xy(e){return G.available?await G.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function Sy(e){return G.available?await G.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var Cy=4,wy=1024,Ty=new Map,Ey=new Map,e2=[],t2=0;fa(()=>{li()&&i2()});function n2(e){if(!Ty.has(e))return;let t=Ty.get(e)??null;return Ty.delete(e),Ty.set(e,t),t}function r2(e,t){for(Ty.delete(e),Ty.set(e,t);Ty.size>wy;){let e=Ty.keys().next().value;if(e===void 0)break;Ty.delete(e)}}function i2(){if(li())for(;t2<Cy&&e2.length>0;){let e=0;for(let t=1;t<e2.length;t++)e2[t].priority<e2[e].priority&&(e=t);a2(e2.splice(e,1)[0])}}function a2(e){e.started=!0,t2+=1,Sy(e.path).then(t=>{let n=t.error==null?typeof t.text==`string`&&t.text.length>0?{cache:!0,text:t.text}:{cache:!0,text:null}:{cache:!1,text:null};n.cache&&r2(e.key,n.text),o2(e,n.text)},()=>o2(e,null))}function o2(e,t){if(!e.settled){e.settled=!0,Ey.get(e.key)===e&&Ey.delete(e.key),--t2,i2();for(let n of e.waiters)n(t)}}function s2(e){if(e.settled||e.started)return;e.settled=!0,Ey.delete(e.key);let t=e2.indexOf(e);t>=0&&e2.splice(t,1)}function c2(e,t,n,r){let i=n2(e);if(i!==void 0)return r(i),()=>{};let a=Ey.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},Ey.set(e,a),e2.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),i2(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&s2(a)},0))}}function l2(e,t=0,n=0){let r=e?function(e,t){return`${t} ${e}`}(e,t):null,[i,a]=J.useState(null);if(J.useEffect(()=>{if(!r||!e){a(null);return}let t=n2(r);if(t!==void 0)a({key:r,text:t});else return a(null),c2(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=n2(r);return o===void 0?null:o}function u2(e){return Number.isFinite(e)&&e>0?e:0}function d2(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function f2(e,t){e.volume=t,e.muted=t<=0}function p2(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=u2(t);return r>0?Math.min(n,r):n}var m2=.05;function h2(e,t,n,r){let i=u2(r);return e||t&&i>0&&n>=i-m2?`replay`:t?`play`:`pause`}function g2(e,t,n,r){return h2(e,t,n,r)}var _2=`yafm.preview.volume`,v2=`yafm.preview.volume.audible`,y2=null,b2=null,x2=new Set;function S2(){return y2??=d2(c1(_2,1))}function C2(){if(b2===null){let e=S2(),t=e>0?e:d2(c1(v2,1));b2=t>0?t:1}return b2}function w2(e){let t=d2(e),n=t!==S2();if(t>0&&t!==C2()&&(b2=t,l1(v2,t)),n){y2=t,l1(_2,t);for(let e of x2)e()}}function T2(e){return x2.add(e),()=>{x2.delete(e)}}function E2(){return J.useSyncExternalStore(T2,S2,S2)}function e4(e,t,n){let r=E2(),[i,a]=J.useState(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;J.useEffect(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{w2(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:C2())}}var t4={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function n4(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var r4=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??t4,this.durationMs=n.durationMs??160,this.level=n4(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=n4(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=n4(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},i4=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new r4(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=d2(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=d2(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),f2(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken,r;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),f2(e,0));try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),f2(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||f2(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),f2(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function a4(e,t,n,r=!0){let i=J.useRef(null);i.current??=new i4;let a=i.current;return J.useLayoutEffect(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),J.useEffect(()=>()=>a.dispose(),[a]),a}function o4({size:e=16,...t}){return Q.jsxs(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[Q.jsx(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),Q.jsx(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),Q.jsx(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function s4({size:e=16,...t}){return Q.jsxs(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[Q.jsx(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),Q.jsx(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function c4(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var l4=R.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,u4=R(l4)`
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
`,d4=R.button`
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
`,f4=R.div`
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
`,p4=R.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,m4=R.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,h4=R.button`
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
`,g4=R.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function _4({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return Q.jsxs(g4,{"data-media-volume":``,onClick:s1,onKeyUp:s1,onPointerUp:s1,children:[Q.jsx(h4,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?Q.jsx(s4,{size:15}):Q.jsx(o4,{size:15})}),Q.jsx(cr,{$fill:ua(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var v4=R.div`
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
`,y4=R.span`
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
`;function b4({src:e,autoplay:t}){let n=U(),r=J.useRef(null),i=J.useRef(!1),[a,o]=J.useState(!1),[s,c]=J.useState(!1),[l,u]=J.useState(0),[d,f]=J.useState(0),[p,m]=J.useState(!1),{volume:h,changeVolume:g,toggleMute:_}=function(){let e=E2();return{volume:e,changeVolume:e=>w2(e),toggleMute:()=>w2(e>0?0:C2())}}(),v=a4(r,h,e,!p);J.useEffect(()=>{i.current=!1,o(!1),c(!1),u(0),f(0),m(!1)},[e]);let y=()=>{let e=r.current;if(!e)return;let t=v.isPausing()?`play`:h2(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(o(!1),v.pause(e)):(t===`replay`&&(e.currentTime=0,f(0)),o(!0),v.play(e,()=>{r.current===e&&o(!1)}))};return p?Q.jsxs(v4,{children:[Q.jsx(S4,{"aria-hidden":!0,children:Q.jsx(Ce,{size:76})}),Q.jsx(y4,{children:n(`cannot_play_this_format_here`)})]}):Q.jsxs(x4,{onClick:y,onPointerEnter:()=>c(!0),onPointerLeave:()=>c(!1),children:[Q.jsx(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;o(!0),v.play(n,()=>{r.current===n&&o(!1)})},onDurationChange:e=>u(u2(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;v.handleEnded(t),o(!1),f(u2(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(o(!1),m(!0))},onLoadedMetadata:e=>{u(u2(e.currentTarget.duration)),f(e.currentTarget.currentTime)},onPause:e=>{v.handlePause(e.currentTarget),o(!1)},onPlay:e=>{v.handlePlay(e.currentTarget),o(!0)},onSeeked:e=>{f(e.currentTarget.currentTime),o(!e.currentTarget.paused&&!v.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||f(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),Q.jsx(S4,{"aria-hidden":!0,children:Q.jsx(Ce,{size:76})}),!a&&Q.jsx(d4,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),y()},title:n(`play`),type:`button`,children:Q.jsx(st,{size:28})}),Q.jsxs(f4,{$visible:s,onClick:e=>e.stopPropagation(),children:[Q.jsxs(p4,{children:[Q.jsx(`span`,{children:c4(d)}),Q.jsx(`span`,{children:c4(l)})]}),Q.jsxs(m4,{children:[Q.jsx(cr,{$fill:ua(d,0,l),"aria-label":n(`seek`),max:l,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=p2(Number(e.target.value),u2(t.duration));t.currentTime=n,f(n)},step:.1,type:`range`,value:Math.min(d,l)}),Q.jsx(_4,{muteLabel:n(`mute`),onToggleMute:_,onVolumeChange:g,unmuteLabel:n(`unmute`),volume:h,volumeLabel:n(`volume`)})]})]})]})}var x4=R(l4)`
    cursor: pointer;
`,S4=R.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,C4=960,w4=540;function T4({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=U(),[a,o]=J.useState(`connecting`),[s,c]=J.useState(!1),[l,u]=J.useState(!1),[d,f]=J.useState(0),[p,m]=J.useState(0),[h,g]=J.useState(null),[_,v]=J.useState(null),{volume:y,changeVolume:b,toggleMute:x}=e4(n,r,e),S=J.useRef(null),C=J.useRef(null),w=J.useRef(null),T=J.useRef(null),E=J.useRef(_),D=J.useRef(0),O=J.useRef(r),k=J.useRef(a),ee=J.useRef(!1),A=J.useRef(!1),j=J.useRef(!1),M=J.useRef(!1),te=J.useRef(!0),N=J.useRef(0);E.current=_,O.current=r,k.current=a;let ne=e=>{let t=E.current?.key;c(!0);let n=()=>{E.current?.key===t&&C.current===e&&(j.current=!1,c(!1))};try{e.play().catch(n)}catch{n()}},re=()=>{ee.current||(ee.current=!0,j.current=!1,M.current=!1,c(!1),o(`error`))},ie=(t,n)=>{let r=T.current;if(!r)return;let i=D.current,a=p2(t,i);if(i>0&&a>=i){A.current=!0,j.current=!1,M.current=!1,C.current?.pause(),c(!1),m(i);return}let o=function(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}(a*1e3,i*1e3);w.current=null,g(null),A.current=!1,M.current=!1,j.current=n,c(n),m(a),v({key:++N.current,url:ld(r,e,o,C4,w4),offsetSeconds:o/1e3})};J.useEffect(()=>{let t=!0;return o(`connecting`),c(!1),u(!1),f(0),m(0),g(null),v(null),ee.current=!1,w.current=null,A.current=!1,j.current=!1,M.current=!1,te.current=!0,T.current=null,D.current=0,E.current=null,(async()=>{let n=await od();if(!t)return;if(!n){re();return}let r=await cd(n,e);if(!t)return;if(!r){re();return}T.current=n;let i=u2(r.durationMs/1e3);D.current=i,f(i),v({key:++N.current,url:ld(n,e,0,C4,w4),offsetSeconds:0})})(),()=>{t=!1}},[e]),J.useEffect(()=>fa(e=>{let t=C.current;t&&(e?M.current&&(M.current=!1,!A.current&&k.current===`ready`&&t.paused&&ne(t)):t.paused||(M.current=!0,t.pause()))}),[]),J.useEffect(()=>{let e=C.current;e&&f2(e,y)},[y,_?.key]);let P=()=>{if(a!==`ready`)return;let e=C.current;if(!e)return;let t=E.current?.offsetSeconds??0,n=g2(A.current,e.paused,t+e.currentTime,D.current);n===`replay`?ie(0,!0):n===`pause`?(j.current=!1,M.current=!1,e.pause(),c(!1)):ne(e)},ae=(e,t)=>{if(e!==C.current||E.current?.key!==t.key)return;if(D.current<=0){let t=u2(e.duration);t>0&&(D.current=t,f(t))}o(`ready`),m(t.offsetSeconds);let n=te.current;te.current=!1;let r=(n?O.current:j.current)&&li();j.current=!1,r&&ne(e)},oe=e=>{e===C.current&&(A.current=!0,j.current=!1,M.current=!1,c(!1),m(D.current))},se=e=>{let t=p2(e,D.current);w.current=t,g(t)},F=()=>{let e=w.current;e!==null&&(w.current=null,g(null),ie(e,(s||j.current)&&!A.current))},ce=e=>{e===C.current&&e.error?.code!==1&&re()};return a===`error`?Q.jsxs(v4,{children:[t?Q.jsx(`img`,{alt:``,src:t}):Q.jsx(ci,{size:64}),Q.jsx(y4,{children:i(`cannot_play_this_format_here`)})]}):Q.jsxs(u4,{onClick:P,onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),ref:S,children:[a!==`ready`&&(t?Q.jsx(v4,{children:Q.jsx(`img`,{alt:``,src:t})}):Q.jsx(ci,{size:64})),_&&Q.jsx(`video`,{controls:!1,onDurationChange:e=>{if(D.current>0)return;let t=u2(e.currentTarget.duration);t>0&&(D.current=t,f(t))},onEnded:e=>oe(e.currentTarget),onError:e=>ce(e.currentTarget),onLoadedMetadata:e=>ae(e.currentTarget,_),onPause:e=>{e.currentTarget===C.current&&!A.current&&c(!1)},onPlay:e=>{e.currentTarget===C.current&&c(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==C.current||A.current)return;let n=D.current,r=_.offsetSeconds+t.currentTime;m(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:t??void 0,preload:`auto`,ref:C,src:_.url},_.key),a===`connecting`&&Q.jsx(y4,{children:i(`loading`)}),a===`ready`&&Q.jsxs(Q.Fragment,{children:[Q.jsx(d4,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),P()},title:i(`play`),type:`button`,children:Q.jsx(st,{size:28})}),Q.jsxs(f4,{$visible:l,onClick:e=>e.stopPropagation(),children:[Q.jsxs(p4,{children:[Q.jsx(`span`,{children:c4(p)}),Q.jsx(`span`,{children:c4(d)})]}),Q.jsxs(m4,{children:[Q.jsx(cr,{$fill:ua(h??p,0,d||0),"aria-label":i(`seek`),max:d||0,min:0,onBlur:F,onChange:e=>se(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&F()},onPointerCancel:F,onPointerUp:F,step:.1,type:`range`,value:Math.min(h??p,d||0)}),Q.jsx(_4,{muteLabel:i(`mute`),onToggleMute:x,onVolumeChange:b,unmuteLabel:i(`unmute`),volume:y,volumeLabel:i(`volume`)})]})]})]})]})}function E4(e){return e.replace(/\/+$/,``)}function e3(e,t,n){return`${E4(e)}/model?path=${encodeURIComponent(t)}`+(n?`&format=${n}`:``)}function t3(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e&&e!==`.`&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function n3(e,t,n){return`${E4(e)}/model?path=${encodeURIComponent(t)}&resource=${encodeURIComponent(t3(n))}`}function r3(e,t,n){if(!n||/^(?:data|blob):/i.test(n))return n;let r=E4(e),i=r?`${r}/`:``,a=n=>{if(n===`model`||n.startsWith(`model?`)||n.startsWith(`model/`))return null;let r=n.split(/[?#]/,1)[0];if(!r)return null;let i=t3(r);return i?n3(e,t,i):null};if(/^[a-z][a-z0-9+.-]*:/i.test(n)||n.startsWith(`//`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return n}if(n.startsWith(`/`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return!r&&!n.startsWith(`/model?`)&&!n.startsWith(`/data/`)?a(n.slice(1))??n:n}return n3(e,t,n)}function i3(e){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0}function a3(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return{format:typeof t.format==`string`?t.format:``,meshes:i3(t.meshes),vertices:i3(t.vertices),triangles:i3(t.triangles),materials:i3(t.materials),animations:i3(t.animations),width:i3(t.width),height:i3(t.height),depth:i3(t.depth)}}async function o3(e,t){try{let n=await fetch(`${E4(e)}/modelinfo?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?a3(await n.json()):null}catch{return null}}async function s3(e){try{return await o3(await Cs(),e)}catch{return null}}var c3=`modulepreload`,l3=function(e){return`/`+e},u3={},d3={},f3=function(e){return e.pathname.endsWith(`.css`)},p3=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},m3=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=l3(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=f3(i);return p3(u3,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?d3[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:c3,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete d3[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(d3[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function h3(e){let t=new Set;e.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let r=n.material;Array.isArray(r)?r.forEach(e=>t.add(e)):r&&t.add(r)});for(let e of t){for(let t of Object.values(e)){let e=t;e&&typeof e==`object`&&e.isTexture&&e.dispose()}e.dispose()}}function g3(e,t=!1){return new e.MeshStandardMaterial({color:t?0xffffff:0xaab8c8,metalness:.22,roughness:.58,vertexColors:t,side:e.DoubleSide})}function _3(e,t){if(!t)return e;let n=e,r=n.parse;return n.parse=function(...e){return t(),r.apply(this,e)},e}async function v3(e,t,n,r,i,a,o={}){let{onProgress:s,onParseStart:c}=o;switch(t){case`.glb`:case`.gltf`:case`.vrm`:case`.blend`:{let{GLTFLoader:e}=await m3(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-BJSXENdk.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]));return(await _3(new e(n),c).loadAsync(a,s)).scene}case`.obj`:{let{OBJLoader:e}=await m3(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-CqbBIraH.js`);return{OBJLoader:e}},__vite__mapDeps([3,1])),t=_3(new e(n),c),o=`${ga(i).replace(/\.[^.]+$/,``)}.mtl`;try{let{MTLLoader:e}=await m3(async()=>{let{MTLLoader:e}=await import(`./MTLLoader-Bmet7mEK.js`);return{MTLLoader:e}},__vite__mapDeps([4,1])),a=await new e(n).loadAsync(n3(r,i,o));a.preload(),t.setMaterials(a)}catch{}return await t.loadAsync(a,s)}case`.stl`:{let{STLLoader:t}=await m3(async()=>{let{STLLoader:e}=await import(`./STLLoader-ldIB5J5u.js`);return{STLLoader:e}},__vite__mapDeps([5,1])),r=await _3(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,g3(e))}case`.ply`:{let{PLYLoader:t}=await m3(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-D25IDDxA.js`);return{PLYLoader:e}},__vite__mapDeps([6,1])),r=await _3(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,g3(e,!!r.attributes.color))}case`.fbx`:{let{FBXLoader:e}=await m3(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-DUXpTw-S.js`);return{FBXLoader:e}},__vite__mapDeps([7,1,8]));return await _3(new e(n),c).loadAsync(a,s)}case`.dae`:{let{ColladaLoader:e}=await m3(async()=>{let{ColladaLoader:e}=await import(`./ColladaLoader-D4m_o5ib.js`);return{ColladaLoader:e}},__vite__mapDeps([9,1])),t=await _3(new e(n),c).loadAsync(a,s);if(!t?.scene)throw Error(`The COLLADA file has no scene`);return t.scene}case`.3ds`:{let{TDSLoader:e}=await m3(async()=>{let{TDSLoader:e}=await import(`./TDSLoader-mFT7UyjA.js`);return{TDSLoader:e}},__vite__mapDeps([10,1]));return await _3(new e(n),c).loadAsync(a,s)}case`.3mf`:{let{ThreeMFLoader:e}=await m3(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-CE2Vjc3O.js`);return{ThreeMFLoader:e}},__vite__mapDeps([11,1,8,2]));return await _3(new e(n),c).loadAsync(a,s)}case`.amf`:{let{AMFLoader:e}=await m3(async()=>{let{AMFLoader:e}=await import(`./AMFLoader-CfYyaB_6.js`);return{AMFLoader:e}},__vite__mapDeps([12,1,8]));return await _3(new e(n),c).loadAsync(a,s)}case`.usdz`:{let{USDLoader:e}=await m3(async()=>{let{USDLoader:e}=await import(`./USDLoader-CUC1XwLN.js`);return{USDLoader:e}},__vite__mapDeps([13,1,8]));return await _3(new e(n),c).loadAsync(a,s)}default:throw Error(`No 3D loader for ${t||`this format`}`)}}var y3={position:`absolute`,inset:0};function b3({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s}){let c=J.useRef(null);return J.useEffect(()=>{let r=!1,l=!1,u=()=>{};a({stage:`download`,loaded:0,total:0});let d=()=>{r||(t.current=null,s())};return(async()=>{try{let s=await Cs(),f=e3(s,n,i?`glb`:void 0);if(r)return;let p=e.current,m=c.current;if(!p||!m)return;let h=await m3(()=>import(`./three.module-R68DIqgh.js`),__vite__mapDeps([14,1])),{OrbitControls:g}=await m3(async()=>{let{OrbitControls:e}=await import(`./OrbitControls-wkBax07l.js`);return{OrbitControls:e}},__vite__mapDeps([15,1]));if(r)return;let _;try{_=new h.WebGLRenderer({canvas:m,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{d();return}_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.outputColorSpace=h.SRGBColorSpace,_.toneMapping=h.ACESFilmicToneMapping,_.toneMappingExposure=1.05,_.setClearColor(0,0),_.setSize(Math.max(1,p.clientWidth),Math.max(1,p.clientHeight),!1);let v=new h.Scene,y=new h.PerspectiveCamera(38,1,.01,1e3),b=new h.HemisphereLight(0xffffff,3489874,1.6),x=new h.DirectionalLight(0xffffff,2.4);x.position.set(4,6,5);let S=new h.DirectionalLight(0xa9c6ff,.9);S.position.set(-5,-2,-4),v.add(b,x,S);let C=new g(y,m);C.enableDamping=!0,C.dampingFactor=.08,C.enablePan=!1,C.rotateSpeed=.85,C.zoomSpeed=.9,C.touches.ONE=h.TOUCH.ROTATE,C.touches.TWO=h.TOUCH.DOLLY_ROTATE;let w=null,T=null,E=0,D=!1,O=!1,k=new h.Vector3(0,0,5),ee=()=>{if(E=0,r||l)return;let e=C.update();_.render(v,y),(D||e)&&A()},A=()=>{r||l||E!==0||(E=requestAnimationFrame(ee))},j=()=>{D=!0,A()},M=()=>{D=!1,A()},te=()=>{y.position.copy(k),C.target.set(0,0,0),C.update(),A()},N=e=>{let t=new h.Box3().setFromObject(e);if(t.isEmpty())throw Error(`The model has no visible geometry`);let n=t.getSize(new h.Vector3),r=t.getCenter(new h.Vector3);e.position.sub(r);let i=Math.max(n.length()/2,Math.max(n.x,n.y,n.z)*.5,1e-4),a=Math.max(1,p.clientWidth)/Math.max(1,p.clientHeight),o=h.MathUtils.degToRad(y.fov/2),s=i/Math.sin(o)*(a<1?1/a:1)*1.18;y.aspect=a,y.near=Math.max(s/2e3,i*5e-4,1e-4),y.far=s+i*12,y.updateProjectionMatrix(),k.set(1,.68,1).normalize().multiplyScalar(s),y.position.copy(k),y.lookAt(0,0,0),C.target.set(0,0,0),C.minDistance=i*.05,C.maxDistance=s*12,C.update(),O=!0,A()},ne=()=>{let e=Math.max(1,p.clientWidth),t=Math.max(1,p.clientHeight);_.setSize(e,t,!1),O&&(y.aspect=e/t,y.updateProjectionMatrix(),A())},re=e=>{e.preventDefault(),d(),u()};u=()=>{l||(l=!0,E!==0&&cancelAnimationFrame(E),E=0,T?.disconnect(),T=null,m.removeEventListener(`webglcontextlost`,re),C.removeEventListener(`change`,A),C.removeEventListener(`start`,j),C.removeEventListener(`end`,M),C.dispose(),w&&=(v.remove(w),h3(w),null),_.dispose())},T=new ResizeObserver(ne),T.observe(p),m.addEventListener(`webglcontextlost`,re),C.addEventListener(`change`,A),C.addEventListener(`start`,j),C.addEventListener(`end`,M),t.current=te;let ie=new h.LoadingManager;ie.setURLModifier(e=>r3(s,n,e));let P=await v3(h,ft(n),ie,s,n,f,{onProgress:e=>a({stage:`download`,loaded:Number(e.loaded)||0,total:Number(e.total)||0}),onParseStart:()=>a({stage:`parse`,loaded:0,total:0})});if(r){h3(P);return}let ae=g3(h),oe=!1;if(P.traverse(e=>{if(!e.isMesh)return;let t=e;t.material&&(!Array.isArray(t.material)||t.material.length>0)||(t.material=ae,oe=!0)}),oe||ae.dispose(),v.add(P),w=P,N(P),r)return;o(),A()}catch{u(),d()}})(),()=>{r=!0,t.current=null,u()}},[n,r,i,e,t,a,o,s]),Q.jsx(`div`,{style:y3,children:Q.jsx(`canvas`,{"aria-label":`3D model preview`,ref:c})})}var x3={position:`absolute`,inset:0};function S3({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s,onUnsupported:c}){let l=J.useRef(null);return J.useEffect(()=>{let r=!1,u=!1,d=null,f=null,p=null,m=null,h=null,g=null,_=null,v=null,y=!1,b=!1,x=0,S=!1,C=[0,0,5],w=[0,0,0],T=null;function E(){u||(u=!0,r=!0,x!==0&&cancelAnimationFrame(x),x=0,p?.disconnect(),p=null,g&&=(g(),null),m=null,h=null,d&&=(d.onmessage=null,d.onerror=null,d.onmessageerror=null,d.terminate(),null),f?.remove(),f=null,t.current===T&&(t.current=null),T=null)}function D(){if(r||y||!v||!_||!f)return;y=!0;let n=v,{THREE:i,OrbitControls:a}=_,o=e.current,s=Math.max(1,o?.clientWidth??1),c=Math.max(1,o?.clientHeight??1),l=new i.PerspectiveCamera(n.fov,s/c,n.near,n.far);l.position.fromArray(n.position),l.lookAt(new i.Vector3().fromArray(n.target)),h=l;let u=new a(l,f);u.enableDamping=!0,u.dampingFactor=.08,u.enablePan=!1,u.rotateSpeed=.85,u.zoomSpeed=.9,u.touches.ONE=i.TOUCH.ROTATE,u.touches.TWO=i.TOUCH.DOLLY_ROTATE,u.minDistance=n.minDistance,u.maxDistance=n.maxDistance,u.target.fromArray(n.target),u.update(),m=u,C=n.position,w=n.target;function p(){h&&!r&&d?.postMessage({type:`camera`,position:[h.position.x,h.position.y,h.position.z],quaternion:[h.quaternion.x,h.quaternion.y,h.quaternion.z,h.quaternion.w]})}function b(){r||x!==0||(x=requestAnimationFrame(E))}function E(){if(x=0,r||!m)return;let e=m.update();p(),(S||e)&&b()}let D=()=>{S=!0,b()},O=()=>{S=!1,b()};u.addEventListener(`change`,b),u.addEventListener(`start`,D),u.addEventListener(`end`,O),g=()=>{u.removeEventListener(`change`,b),u.removeEventListener(`start`,D),u.removeEventListener(`end`,O),u.dispose()},T=()=>{h&&m&&(h.position.fromArray(C),m.target.fromArray(w),m.update(),b())},t.current=T,p()}function O(e){if(r)return;b=!0;let t=e.data;switch(t.type){case`progress`:a(t.progress);break;case`fit`:v=t.fit,D();break;case`ready`:o();break;case`failed`:s(),E();break;case`unsupported`:c(),E()}}function k(){r||(b?s():c(),E())}return(async()=>{try{let t=await Cs();if(r)return;let a=e.current,o=l.current;if(!a||!o)return;let s=document.createElement(`canvas`);if(s.setAttribute(`aria-label`,`3D model preview`),o.appendChild(s),f=s,typeof s.transferControlToOffscreen!=`function`){c(),E();return}let u=s.transferControlToOffscreen();d=new Worker(new URL(`/assets/Viewer.worker-BIjzhhYd.js`,``+import.meta.url),{type:`module`}),d.onmessage=O,d.onerror=k,d.onmessageerror=k,d.postMessage({type:`init`,canvas:u,base:t,path:n,isBlend:i,width:Math.max(1,a.clientWidth),height:Math.max(1,a.clientHeight),dpr:Math.min(window.devicePixelRatio||1,2)},[u]),p=new ResizeObserver(()=>{if(r)return;let e=Math.max(1,a.clientWidth),t=Math.max(1,a.clientHeight);d?.postMessage({type:`resize`,width:e,height:t,dpr:Math.min(window.devicePixelRatio||1,2)}),h&&(h.aspect=e/t,h.updateProjectionMatrix())}),p.observe(a);let[m,g]=await Promise.all([m3(()=>import(`./three.module-R68DIqgh.js`),__vite__mapDeps([14,1])),m3(()=>import(`./OrbitControls-wkBax07l.js`),__vite__mapDeps([15,1]))]);if(r)return;_={THREE:m,OrbitControls:g.OrbitControls},D()}catch{k()}})(),E},[n,r,i,e,t,a,o,s,c]),Q.jsx(`div`,{ref:l,style:x3})}function C3(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e))}function w3(e){return(e>=100?e.toFixed(0):e>=1?e.toFixed(3):e.toPrecision(2)).replace(/\.?0+(?=$|e)/,``)}function T3(e){let t=[];return e.format&&t.push(e.format.toUpperCase()),e.triangles>0?t.push(`${C3(e.triangles)} tris`):e.vertices>0&&t.push(`${C3(e.vertices)} verts`),e.meshes===1?t.push(`1 mesh`):e.meshes>1&&t.push(`${e.meshes} meshes`),e.materials>0&&t.push(`${e.materials} mat${e.materials===1?``:`s`}`),(e.width>0||e.height>0||e.depth>0)&&t.push(`${w3(e.width)} × ${w3(e.height)} × ${w3(e.depth)}`),t}function E3({path:e,poster:t,version:n=0,className:r}){var i;let a=U(),o=ft(e)===`.blend`,s=J.useRef(null),c=J.useRef(null),[l,u]=J.useState(()=>typeof Worker<`u`&&typeof OffscreenCanvas<`u`&&typeof HTMLCanvasElement<`u`&&`transferControlToOffscreen`in HTMLCanvasElement.prototype?`worker`:`local`),[d,f]=J.useState(!1),[p,m]=J.useState(!1),[h,g]=J.useState({stage:`download`,loaded:0,total:0}),[_,v]=J.useState(null);J.useEffect(()=>{let t=!0;return v(null),s3(e).then(e=>{t&&v(e)}),()=>{t=!1}},[e,n]),J.useEffect(()=>{f(!1),m(!1),g({stage:`download`,loaded:0,total:0}),c.current=null},[e,n,o,l]);let b=J.useCallback(e=>g(e),[]),x=J.useCallback(()=>f(!0),[]),S=J.useCallback(()=>{f(!1),m(!0)},[]),C=J.useCallback(()=>u(`local`),[]),w=(d||o)&&_?T3(_):[],T=(i=h).stage!==`download`||i.total<=0?null:Math.round(Math.min(Math.max(i.loaded/i.total,0),1)*100);return Q.jsxs(t6,{className:r,onDoubleClick:()=>c.current?.(),ref:s,children:[l===`worker`?Q.jsx(S3,{hostRef:s,resetRef:c,path:e,version:n,isBlend:o,onProgress:b,onReady:x,onFailed:S,onUnsupported:C}):Q.jsx(b3,{hostRef:s,resetRef:c,path:e,version:n,isBlend:o,onProgress:b,onReady:x,onFailed:S}),!d&&(t?Q.jsx(n6,{alt:``,decoding:`async`,draggable:!1,src:t}):Q.jsx(r6,{$failed:p,children:Q.jsx(y,{size:56})})),!d&&!p&&Q.jsxs(i6,{"aria-label":a(`loading`),"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":T??void 0,role:`progressbar`,children:[Q.jsxs(a6,{children:[Q.jsx(`span`,{children:a(`loading`)}),T!==null&&Q.jsxs(o6,{children:[T,`%`]})]}),Q.jsx(s6,{children:T===null?Q.jsx(l6,{}):Q.jsx(c6,{$percent:T})})]}),w.length>0&&Q.jsx(u6,{$raised:!d,children:w.map(e=>Q.jsx(`span`,{children:e},e))})]})}var e6=v`
    from {
        transform: translateX(-110%);
    }
    to {
        transform: translateX(310%);
    }
`,t6=R.div`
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
`,n6=R.img`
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
`,r6=R.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed:e})=>e?.55:.45};
    pointer-events: none;
`,i6=R.div`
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
`,a6=R.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
`,o6=R.span`
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-variant-numeric: tabular-nums;
`,s6=R.span`
    display: block;
    height: 4px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
`,c6=R.span`
    display: block;
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    transition: width 120ms linear;
`,l6=R.span`
    display: block;
    width: 34%;
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    animation: ${e6} 1.1s ease-in-out infinite;
`,u6=R.div`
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
`,d6=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),f6=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),p6=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function m6({info:e,width:t,onWidth:n,onWidthCommit:r,open:i=!0,platform:a,videoAudio:o,videoAutoplay:s,selectionNote:c,emptyNote:l}){let u=U(),d=J.useSyncExternalStore(au,iu,iu)?.previewAudioAutoplay??!1,[f,p]=J.useState(null),[m,h]=J.useState(!1),g=a===`windows`||a===`linux`,[_,v]=J.useState(!1),[y,b]=J.useState(!1),[x,S]=J.useState(0),[C,w]=J.useState(0),[T,E]=J.useState(null),[D,O]=J.useState(!1),k=J.useRef(null),ee=J.useRef(null),j=J.useRef(null),M=J.useRef(null),te=J.useRef(n);te.current=n;let N=J.useRef(r);N.current=r;let[ne,re]=J.useState(()=>{let e=c1(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});J.useEffect(()=>()=>{j.current?.frame&&cancelAnimationFrame(j.current.frame),M.current?.frame&&cancelAnimationFrame(M.current.frame),j.current=null,M.current=null},[]);let ie=i?e?.path??null:null,P=ie&&!A(ie)?ie:null,ae=ys(P),oe=P?ai(P)?ae:P:null,se=e?function(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}(e.name):``,F=!!e&&!e.isDirectory&&d6.has(se),ce=!!e&&!e.isDirectory&&f6.has(se),I=!!e&&!e.isDirectory&&p6.has(se),le=!!e&&!e.isDirectory&&fp(e.name)===`model`,L=!!e&&!e.isDirectory&&se===`pdf`,ue=!!e&&!e.isDirectory&&!F&&!ce&&!I&&!le&&!L,de=T?.path===oe?T.preview:null,fe=de?.text!=null,pe=cc(F?oe:null,512,e?.modified??0),me=cc(I?oe:null,1024,e?.modified??0),he=cc(le?oe:null,1024,e?.modified??0),ge=lc(F||ce?oe:null,e?.modified??0,se),_e=uc(L?oe:null,e?.modified??0),ve=vs(!F&&!ce&&!I&&!le&&!L&&!fe?oe:null,e?.isDirectory??!1,!0),ye=Math.max(40,Math.min(ne-56,160)),{volume:be,changeVolume:xe,toggleMute:Se}=e4(o,s,ge),R=a4(k,be,ge,!!(F&&ge&&!m&&f!==ge));if(J.useEffect(()=>{p(null),h(!1),v(!1),b(!1),S(0),w(0)},[ge]),J.useEffect(()=>{p(null),h(!1),O(!1)},[ie,o,a]),J.useEffect(()=>{if(!oe||!ue){E(null);return}let e=!0;return E(null),xy(oe).then(t=>{e&&E({path:oe,preview:t})},()=>{e&&E({path:oe,preview:{text:null,truncated:!1,error:u(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[oe,ue]),!e&&!l)return null;let Ce=()=>{n(320),r?.(320)},we=e=>{let n=ee.current?.getBoundingClientRect().width??t;j.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Te=e=>{let t=j.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,te.current(t.latest))})))},Ee=e=>{let t=j.current;j.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,te.current(t.latest)),t.moved&&N.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},z=e=>{M.current={y:e.clientY,height:ne,latest:ne,applied:ne,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},et=e=>{let t=M.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,re(t.latest))})))},tt=e=>{let t=M.current;M.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,re(t.latest)),t.moved&&l1(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return Q.jsxs(h6,{$open:i,children:[i&&Q.jsx(g6,{onPointerDown:we,onPointerMove:Te,onPointerUp:Ee,onDoubleClick:Ce,title:u(`drag_to_resize_double_click_to_reset`)}),Q.jsx(_6,{$open:i,ref:ee,style:{width:i?t:0},children:Q.jsxs(v6,{children:[Q.jsx(da,{size:56}),Q.jsx(`span`,{children:l})]})})]});let nt=()=>{let e=k.current;if(!e)return;let t=R.isPausing()?`play`:g2(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(v(!1),R.pause(e)):(t===`replay`&&(e.currentTime=0,w(0)),v(!0),R.play(e,()=>{k.current===e&&v(!1)}))};return Q.jsxs(h6,{$open:i,children:[i&&Q.jsx(g6,{onPointerDown:we,onPointerMove:Te,onPointerUp:Ee,onDoubleClick:Ce,title:u(`drag_to_resize_double_click_to_reset`)}),Q.jsxs(_6,{$open:i,ref:ee,style:{width:i?t:0},children:[Q.jsx(y6,{style:{height:ne},children:F?ge?m?pe?Q.jsx(`img`,{alt:``,src:pe}):Q.jsx(ci,{size:64}):f===ge?Q.jsx(T4,{path:oe,poster:pe,videoAudio:o,videoAutoplay:s},ge):Q.jsxs(u4,{onPointerEnter:()=>b(!0),onPointerLeave:()=>b(!1),children:[Q.jsx(`video`,{autoPlay:s,controls:!1,onClick:nt,onDurationChange:e=>S(u2(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;R.handleEnded(t),v(!1),w(u2(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(R.handleEnded(e.currentTarget),v(!1),g?p(ge):h(!0))},onLoadedMetadata:e=>{S(u2(e.currentTarget.duration)),w(e.currentTarget.currentTime)},onPause:e=>{R.handlePause(e.currentTarget),v(!1)},onPlay:e=>{R.handlePlay(e.currentTarget),v(!0)},onSeeked:e=>{w(e.currentTarget.currentTime),v(!e.currentTarget.paused&&!R.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||w(e.currentTarget.currentTime)},playsInline:!0,poster:pe??void 0,preload:`metadata`,ref:k,src:ge},ge),Q.jsx(d4,{$play:!0,$visible:!_,onClick:nt,title:u(`play`),type:`button`,children:Q.jsx(st,{size:28})}),Q.jsxs(f4,{$visible:y,onClick:e=>e.stopPropagation(),children:[Q.jsxs(p4,{children:[Q.jsx(`span`,{children:c4(C)}),Q.jsx(`span`,{children:c4(x)})]}),Q.jsxs(m4,{children:[Q.jsx(cr,{$fill:ua(C,0,x||0),"aria-label":u(`seek`),max:x||0,min:0,onChange:e=>{let t=k.current;if(!t)return;let n=p2(Number(e.target.value),u2(t.duration));t.currentTime=n,w(n)},step:.1,type:`range`,value:Math.min(C,x||0)}),Q.jsx(_4,{muteLabel:u(`mute`),onToggleMute:Se,onVolumeChange:xe,unmuteLabel:u(`unmute`),volume:be,volumeLabel:u(`volume`)})]})]})]}):pe?Q.jsx(`img`,{alt:``,src:pe}):Q.jsx(ci,{size:64}):ce?ge?Q.jsx(b4,{autoplay:d,src:ge}):Q.jsx(ci,{size:64}):le?oe?Q.jsx(E3,{path:oe,poster:he,version:e.modified},oe):Q.jsx(v_,{name:__(e.name),size:ye}):I&&me?Q.jsx(b6,{children:Q.jsx(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:me})}):L&&_e&&!D?Q.jsx(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>O(!0),src:_e}):L?Q.jsx(ci,{size:64}):ue&&de?.text!=null?Q.jsxs(S6,{children:[Q.jsx(C6,{children:de.text}),de.truncated&&Q.jsx(w6,{children:u(`showing_the_first_256_kb`)})]}):ve?Q.jsx(`img`,{alt:``,height:ye,src:ve,width:ye}):e.isDirectory?Q.jsx(da,{size:ye}):Q.jsx(v_,{name:__(e.name),size:ye})}),Q.jsx(x6,{onDoubleClick:()=>{re(210),l1(`yafm.preview.media.height`,210)},onPointerDown:z,onPointerMove:et,onPointerUp:tt,title:u(`drag_to_resize_double_click_to_reset`)}),Q.jsxs(T6,{children:[Q.jsx(E6,{title:e.path,children:e.name}),c&&Q.jsx(eb,{children:c}),Q.jsx(tb,{children:e.fields.map(e=>Q.jsxs(nb,{children:[Q.jsx(rb,{children:e.label}),Q.jsx(ib,{title:e.value,children:e.time===void 0?e.value:Q.jsx(e1,{value:e.time})})]},e.label))})]})]})]})}var h6=R.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,g6=R.div`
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
`,_6=R.aside`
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
`,v6=R.div`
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
`,y6=R.div`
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
`,b6=R.div`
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
`,x6=R.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,S6=R.div`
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
`,C6=R.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,w6=R.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,T6=R.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,E6=R.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,eb=R.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,tb=R.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,nb=R.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,rb=R.span`
    color: var(--text-muted);
`,ib=R.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;function ab({sort:e,descending:t,options:n,onChange:r,onToggle:i}){let a=U();return Q.jsxs(ob,{onClick:e=>e.stopPropagation(),children:[Q.jsx(sb,{children:a(`sort_by`)}),Q.jsx(on,{onChange:t=>{t!==e&&r(t)},options:n.map(e=>({value:e.id,label:a(e.label)})),value:e,width:148}),Q.jsxs(cb,{"aria-label":a(t?`descending`:`ascending`),onClick:i,title:a(t?`descending`:`ascending`),type:`button`,children:[Q.jsx(pe,{size:12,style:{transform:t?`rotate(180deg)`:void 0}}),a(t?`descending`:`ascending`)]})]})}var ob=R.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 6px;
    margin-left: auto;
    min-width: 0;
`,sb=R.span`
    color: var(--text-muted);
    font-size: 11px;
`,cb=R.button`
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
`,lb=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function ub(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}var db={folder:e=>Q.jsx(da,{size:e}),home:e=>Q.jsx(eo,{size:e}),desktop:e=>Q.jsx(sr,{size:e}),documents:e=>Q.jsx(gi,{size:e}),downloads:e=>Q.jsx(ta,{size:e}),pictures:e=>Q.jsx(ie,{size:e}),music:e=>Q.jsx(Ce,{size:e}),videos:e=>Q.jsx(_i,{size:e}),drive:e=>Q.jsx(Sr,{size:e}),image:e=>Q.jsx(Ca,{size:e}),video:e=>Q.jsx(la,{size:e}),audio:e=>Q.jsx(lt,{size:e}),text:e=>Q.jsx(B,{size:e}),code:e=>Q.jsx(F,{size:e}),clock:e=>Q.jsx(j,{size:e}),star:e=>Q.jsx(wi,{size:e}),file:e=>Q.jsx(ci,{size:e}),archive:e=>Q.jsx(nt,{size:e}),pdf:e=>Q.jsx(et,{size:e}),executable:e=>Q.jsx(vi,{size:e}),font:e=>Q.jsx(ir,{size:e}),database:e=>Q.jsx(n,{size:e}),config:e=>Q.jsx(ln,{size:e}),spreadsheet:e=>Q.jsx(I,{size:e}),presentation:e=>Q.jsx(l,{size:e}),document:e=>Q.jsx(ca,{size:e}),app:e=>Q.jsx(xe,{size:e}),gear:e=>Q.jsx(bi,{size:e}),pin:e=>Q.jsx(de,{size:e}),trash:e=>Q.jsx(t,{size:e}),overview:e=>Q.jsx(ii,{size:e}),book:e=>Q.jsx(io,{size:e}),briefcase:e=>Q.jsx(d,{size:e}),cloud:e=>Q.jsx(Ei,{size:e}),gamepad:e=>Q.jsx(ur,{size:e}),camera:e=>Q.jsx(Tt,{size:e}),terminal:e=>Q.jsx(dn,{size:e}),server:e=>Q.jsx(bt,{size:e}),package:e=>Q.jsx(a,{size:e}),globe:e=>Q.jsx(_r,{size:e}),heart:e=>Q.jsx(gn,{size:e}),share:e=>Q.jsx(bt,{size:e}),favorites:e=>Q.jsx(gn,{size:e}),network:e=>Q.jsx(_r,{size:e}),wsl:e=>Q.jsx(dn,{size:e}),ssh:e=>Q.jsx(dn,{size:e})},fb=`home`;function pb(e){return e.split(`:`)[0]===fb}function mb(e){return e.startsWith(`folder:`)||pb(e)?`folder`:e.split(`:`)[0]}function hb(e,t,n){return e.id===`quick`?t:(e.places??[]).map(e=>{let r=t.find(t=>N(t.path,e));return{name:n?.placeNames?.[e]??r?.name??(ga(e)||e),path:e,kind:`folder`,icon:r?.icon??n?.placeIcons?.[e]??null}})}var gb=`yafm.overview.sizes`,_b=120;function vb(){return{iconSize:id().iconSize,gridSize:_b}}function yb(){let e=u1(gb),t=vb(),n={};for(let[r,i]of Object.entries(e??{}))n[r]={iconSize:xb(i?.iconSize,t.iconSize),gridSize:xb(i?.gridSize,t.gridSize)};return n}function bb(e){d1(gb,e)}function xb(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function Sb({place:e,size:t=18}){let n=bs(e.icon?.startsWith(`file:`)?e.icon.slice(5):null);return n?Q.jsx(`img`,{alt:``,height:t,src:n,style:{objectFit:`contain`},width:t}):e.icon&&db[e.icon]?Q.jsx(Q.Fragment,{children:db[e.icon](t)}):Q.jsx(da,{size:t})}var Cb=`yafm.colors.saved`,wb=`yafm.colors.history`,Tb=24,Eb=16,e8=0,t8=new Set;function n8(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function r8(e,t){let n=u1(e),r=new Set,i=[];for(let e of n??[]){let n=n8(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function i8(){return r8(Cb,Tb)}function a8(){return r8(wb,Eb)}function o8(){e8+=1;for(let e of t8)e()}function s8(e){let t=n8(e);t&&(d1(wb,[t,...a8().filter(e=>e!==t)].slice(0,Eb)),o8())}function c8(e){let t=n8(e);t&&(d1(Cb,[t,...i8().filter(e=>e!==t)].slice(0,Tb)),o8())}function l8(e){let t=n8(e);t&&(d1(Cb,i8().filter(e=>e!==t)),o8())}function u8(e){return t8.add(e),()=>{t8.delete(e)}}function d8(e){let t=n8(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function f8({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function p8({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function m8({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function h8({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=U(),s=J.useRef(null),c=J.useRef(null),l=J.useRef(null),u=J.useRef(!1),d=J.useRef(!1),[f,p]=J.useState(!1),[m,h]=J.useState(null),g=d8(e)??{r:0,g:0,b:0},[_,v]=J.useState(()=>p8(g)),[y,b]=J.useState(e),{saved:x,history:S}=function(){let e=J.useSyncExternalStore(u8,()=>e8);return J.useMemo(()=>({saved:i8(),history:a8()}),[e])}(),C=f8(m8(_)),w=m8(_),[T,E]=J.useState(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=J.useRef(C);D.current=C;let O=J.useCallback(()=>{p(!1),d.current&&=(s8(D.current),!1)},[]),k=e=>{v(e);let n=f8(m8(e));b(n),d.current=!0,t(n)},ee=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||k(p8({...w,[e]:n}))},A=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));J.useEffect(()=>{if(f)return;let t=d8(e);t&&(v(p8(t)),b(e))},[e,f]),J.useEffect(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),J.useLayoutEffect(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),J.useEffect(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||O()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),O())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,O),window.addEventListener(`resize`,O),document.addEventListener(`scroll`,O,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,O),window.removeEventListener(`resize`,O),document.removeEventListener(`scroll`,O,!0)}},[f,O]);let j=()=>{if(n)return;if(f){O();return}let t=d8(e);t&&(v(p8(t)),b(e)),p(!0)},M=J.useRef(0),te=J.useRef(null),N=J.useRef(k);N.current=k;let ne=(e,t,n)=>{let r=l.current?.getBoundingClientRect();if(!r)return;let i=Math.max(0,Math.min(1,(e-r.left)/r.width)),a=1-Math.max(0,Math.min(1,(t-r.top)/r.height));N.current({h:n,s:i,v:a})},re=e=>{te.current={x:e.clientX,y:e.clientY,h:_.h},M.current===0&&(M.current=requestAnimationFrame(()=>{M.current=0;let e=te.current;te.current=null,e&&ne(e.x,e.y,e.h)}))},ie=()=>{M.current!==0&&(cancelAnimationFrame(M.current),M.current=0);let e=te.current;te.current=null,e&&ne(e.x,e.y,e.h)};J.useEffect(()=>()=>{M.current!==0&&cancelAnimationFrame(M.current),M.current=0,te.current=null},[]);let P=e=>{let n=d8(e);n&&(v(p8(n)),b(e),D.current=e,d.current=!1,t(e),s8(e),p(!1))},ae=n8(e)??C;return Q.jsxs(Q.Fragment,{children:[Q.jsx(g8,{$variant:a,"aria-label":i??r,disabled:n,onClick:j,ref:s,title:r,type:`button`,children:Q.jsx(_8,{$color:ae})}),f&&m&&c0.createPortal(Q.jsxs(v8,{ref:c,style:{top:m.top,left:m.left},children:[Q.jsx(y8,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,re(e)},onPointerMove:e=>{u.current&&re(e)},onPointerUp:e=>{u.current=!1,ie(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},onPointerCancel:e=>{u.current=!1,ie(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:Q.jsx(b8,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:ae}})}),Q.jsx(x8,{$fill:ua(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>k({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),Q.jsxs(S8,{children:[Q.jsx(C8,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=n8(n),i=r?d8(r):null;i&&(v(p8(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),Q.jsx(tx,{onClick:()=>c8(C),title:o(`save_color`),type:`button`,children:Q.jsx(no,{size:11})})]}),Q.jsx(w8,{children:[`r`,`g`,`b`].map(e=>Q.jsxs(T8,{children:[Q.jsx(E8,{children:e.toUpperCase()}),Q.jsx(ex,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>A(e),onChange:t=>ee(e,t.target.value),value:T[e]})]},e))}),x.length>0&&Q.jsxs(nx,{children:[Q.jsx(rx,{children:o(`saved_colors`)}),Q.jsx(ix,{children:x.map(e=>Q.jsxs(ax,{children:[Q.jsx(ox,{$color:e,onClick:()=>P(e),title:e,type:`button`}),Q.jsx(sx,{onClick:t=>{t.stopPropagation(),l8(e)},title:o(`remove_saved_color`),type:`button`,children:Q.jsx(pn,{size:8})})]},e))})]}),S.length>0&&Q.jsxs(nx,{children:[Q.jsx(rx,{children:o(`color_history`)}),Q.jsx(ix,{children:S.map(e=>Q.jsx(ox,{$color:e,onClick:()=>P(e),title:e,type:`button`},e))})]})]}),document.body)]})}var g8=R.button`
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
`,_8=R.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,v8=R.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${wn}
    ${w}
`,y8=R.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,b8=R.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,x8=R(cr)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,S8=R.div`
    display: flex;
    gap: 5px;
`,C8=R(e)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,w8=R.div`
    display: flex;
    gap: 5px;
`,T8=R.label`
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
`,E8=R.span`
    color: var(--text-muted);
    font-size: 9px;
`,ex=R.input`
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
`,tx=R.button`    display: grid;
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
`,nx=R.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,rx=R.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,ix=R.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,ax=R.div`
    position: relative;
`,ox=R.button`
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
`,sx=R.button`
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

    ${ax}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,cx=`#64748b`;function lx(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function ux({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=U(),[c,l]=J.useState(``),[u,d]=J.useState(`#2dd4bf`),f=J.useRef(null);vn(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return c0.createPortal(Q.jsxs(dx,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[Q.jsxs(fx,{children:[Q.jsx(`span`,{children:s(`tags`)}),Q.jsx(px,{onClick:o,title:s(`close`),type:`button`,children:Q.jsx(pn,{size:11})})]}),Q.jsxs(mx,{children:[p.length===0&&Q.jsx(_x,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return Q.jsxs(hx,{children:[Q.jsx(h8,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),Q.jsxs(gx,{$color:t,$ink:lx(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&Q.jsx(St,{size:11}),Q.jsx(`span`,{children:e})]})]},e)})]}),Q.jsxs(vx,{children:[Q.jsx(h8,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),Q.jsx(yx,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),Q.jsx(bx,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var dx=R.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${w}
`,fx=R.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,px=R.button`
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
`,mx=R.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,hx=R.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,gx=R.button`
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
`,_x=R.span`
    font-size: 11px;
    color: var(--text-muted);
`,vx=R.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,yx=R(e)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,bx=R.button`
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
`;function xx({path:e,name:t,isDirectory:n,size:r=18}){let i=vs(e,n);return i?Q.jsx(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?Q.jsx(da,{size:r}):Q.jsx(v_,{name:__(t),size:r})}var Sx=`application/x-yafm-paths`,Cx=`yafm.path-drag-end`,wx=[Sx,`text/uri-list`,`text/plain`,`files`];function Tx(e){return e?(e.files?.length??0)>0?!0:e.types?.some(e=>wx.includes(e.toLowerCase()))??!1:!1}function Ex(e){if(!e)return[];let t=[];for(let n of e.matchAll(/href\s*=\s*(["'])(.*?)\1/gi)){let e=r5(e5(n[2]));e!==null&&!t.includes(e)&&t.push(e)}return t}function e5(e){return e.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi,(e,t)=>{let n=t.toLowerCase();return n===`amp`?`&`:n===`lt`?`<`:n===`gt`?`>`:n===`quot`?`"`:n===`apos`?`'`:n.startsWith(`#x`)?String.fromCodePoint(Number.parseInt(n.slice(2),16)):n.startsWith(`#`)?String.fromCodePoint(Number.parseInt(n.slice(1),10)):e})}function t5(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Sx);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(r5).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}let i=Ex(t.getData(`text/html`));if(i.length>0)return{paths:i,move:!0};let a=[...t.files??[]].map(e=>e.path).filter(e=>typeof e==`string`&&e.length>0);if(a.length>0)return{paths:a,move:!0};let o=t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim());return{paths:o.filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!o.includes(`#yafm:copy`)}}var n5=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function r5(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return n5?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function i5(e){let t=ro(e)===`\\`,n=t?e.replace(/\\/g,`/`):e,r=n.split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`);return/^[a-zA-Z]:/.test(n)?`file:///${r}`:t&&n.startsWith(`//`)?`file:${r}`:`file:///${r.replace(/^\/+/,``)}`}function a5(e,t,n=!0){e.dataTransfer.setData(Sx,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`text/uri-list`,t.map(i5).join(`\r
`))}function o5(e,t,n=!0,r){if(!n5){a5(e,t,n);return}e.dataTransfer.setData(Sx,JSON.stringify({paths:t,move:n})),e.preventDefault();let i=r?.getBoundingClientRect(),a=i&&i.width>0&&i.height>0?{left:i.left,top:i.top,width:i.width,height:i.height,offsetX:(e.clientX??i.left+i.width/2)-i.left,offsetY:(e.clientY??i.top+i.height/2)-i.top,scale:window.devicePixelRatio||1}:void 0;G.request(`fs.drag.start`,{paths:[...t],move:n,dragImage:a},6e5).catch(()=>void 0).finally(()=>window.dispatchEvent(new Event(Cx)))}function s5({items:e,clipboardItems:t,clipboardMove:n,currentDirectory:r,onAdd:i,onRemove:o,onClear:s,onClose:c,onCopyToClipboard:l,onTransfer:u,onDragActive:d}){let f=U(),p=yn(),[m,h]=J.useState(()=>new Set),g=J.useRef(!1),_=J.useMemo(()=>e.filter(e=>m.has(e.path)),[e,m]),v=J.useMemo(()=>t.filter(e=>m.has(e.path)),[t,m]),y=J.useRef(null);J.useEffect(()=>{let e=e=>{let t=e.dataTransfer;t&&(e.preventDefault(),t.dropEffect=Tx(t)?`copy`:`none`,g.current||(g.current=!0,d?.()))},t=()=>{g.current=!1},n=e=>{if(t(),!e.dataTransfer)return;e.preventDefault();let{paths:n}=t5(e);n.length>0&&i(n)};return window.addEventListener(`dragenter`,e,!0),window.addEventListener(`dragover`,e,!0),window.addEventListener(`drop`,n,!0),window.addEventListener(`dragend`,t,!0),()=>{window.removeEventListener(`dragenter`,e,!0),window.removeEventListener(`dragover`,e,!0),window.removeEventListener(`drop`,n,!0),window.removeEventListener(`dragend`,t,!0)}},[i,d]),J.useEffect(()=>{h(n=>{let r=new Set([...e,...t].map(e=>e.path)),i=new Set([...n].filter(e=>r.has(e)));return i.size===n.size?n:i})},[e,t]);let b=new Set([...e,...t].map(e=>e.path)),x=b.size>0&&[...b].every(e=>m.has(e)),S=b.size,C=e=>{h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},w=()=>{h(x?new Set:b)},T=()=>{let e=_.map(e=>e.path);e.length!==0&&(o(e),h(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},E=()=>{let e=_.map(e=>e.path);e.length!==0&&l(e)},D=()=>{let e=new Map;for(let t of _)e.set(t.path,!0);for(let t of v)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),i=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&u(t,r,!0),i.length>0&&u(i,r,!1),h(new Set)},O=(e,t)=>{let n=m.has(e.path);return Q.jsxs(v5,{$checked:n,draggable:!0,onClick:()=>C(e.path),onDragStart:r=>{o5(r,n&&m.size>0?[...new Set([..._,...v].map(e=>e.path))]:[e.path],t,r.currentTarget)},title:e.path,children:[Q.jsx(y5,{$checked:n,onClick:t=>{t.stopPropagation(),C(e.path)},type:`button`,children:n&&Q.jsx(St,{size:8})}),Q.jsx(xx,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),Q.jsxs(b5,{children:[Q.jsx(x5,{children:e.name}),Q.jsx(S5,{children:ct(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)};return Q.jsxs(c5,{"data-tray":`true`,ref:y,children:[Q.jsxs(l5,{onMouseDown:p.onMouseDown,children:[Q.jsxs(u5,{children:[Q.jsx(a,{size:12}),f(`tray`),Q.jsx(ui,{filled:!0,padding:`0 5px`,tone:`count`,children:S})]}),Q.jsxs(d5,{onMouseDown:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[Q.jsx(f5,{onClick:w,title:f(x?`select_none`:`select_all`),type:`button`,children:f(x?`none`:`all`)}),Q.jsx(f5,{onClick:s,title:f(`remove_everything_from_the_tray`),type:`button`,children:f(`clear`)}),Q.jsx(p5,{onClick:c,title:f(`hide_the_tray`),type:`button`,children:Q.jsx(pn,{size:10})})]})]}),Q.jsxs(m5,{children:[Q.jsxs(g5,{children:[f(`in_this_app`),Q.jsx(ui,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&Q.jsx(h5,{children:f(`drag_files_or_folders_here`)}),e.map(e=>O(e,!0)),t.length>0&&Q.jsxs(Q.Fragment,{children:[Q.jsxs(g5,{$clipboard:!0,children:[f(`clipboard`),Q.jsx(ui,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&Q.jsx(_5,{children:f(`cut`)})]}),t.map(e=>O(e,n))]})]}),Q.jsxs(C5,{children:[Q.jsx(w5,{$plain:!0,disabled:_.length===0,onClick:E,title:f(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:f(`to_clipboard`)}),Q.jsx(w5,{disabled:m.size===0||!r,onClick:D,type:`button`,children:f(`move_here`)}),Q.jsx(w5,{$danger:!0,disabled:_.length===0,onClick:T,type:`button`,children:f(`remove`)})]})]})}var c5=R.div`
    position: relative;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${wn}
    ${w}
    overflow: hidden;
    user-select: none;
    -webkit-user-select: none;
`,l5=R.div`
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
`,u5=R.span`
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
`,d5=R.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,f5=R.button`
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
`,p5=R.button`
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
`,m5=R.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,h5=R.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,g5=R.div`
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
`,_5=R.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,v5=R.div`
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
`,y5=R.button`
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
`,b5=R.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,x5=R.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,S5=R.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,C5=R.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,w5=R.button`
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
`,T5={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function E5(){return G.available?await G.request(`share.list`):T5}async function e7(e,t){return G.available?await G.request(`share.add`,{path:e,mode:t}):T5}async function t7(e){return G.available?await G.request(`share.remove`,{id:e}):T5}async function n7(e,t){return G.available?await G.request(`share.mode`,{id:e,mode:t}):T5}async function r7(){return G.available?(await G.request(`share.peers`)).peers??[]:[]}async function i7(){return G.available?(await G.request(`share.peers.refresh`)).peers??[]:[]}async function a7(e,t){G.available&&await G.request(`share.pair.start`,{host:e,port:t})}async function o7(e,t){G.available&&await G.request(`share.pair.respond`,{requestId:e,accept:t})}async function s7(e,t){G.available&&await G.request(`share.port`,{mode:t,port:e})}async function c7(e,t=0){let n=rn(e);if(!n||!G.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await G.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:fn(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:fn(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function l7(e){let t=rn(e);if(!t||!G.available)throw Error(`This shared file is only available in the desktop app.`);let n=await G.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function u7(e){await dd(await l7(e))}async function d7(){return G.available?await G.request(`share.certificate`):null}async function f7(e,t){return await G.request(`share.certificate.import`,{path:e,password:t})}async function p7(){return await G.request(`share.certificate.reset`)}async function m7(){return G.available?(await G.request(`share.devices.clear`)).devices??[]:[]}async function h7(){return G.available?(await G.request(`share.devices.list`)).devices??[]:[]}async function g7(e,t,n){return G.available?(await G.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function _7(e){return G.available?(await G.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function v7(){return G.available?(await G.request(`share.access.status`)).hasPassword:!1}async function y7(e){return G.available?(await G.request(`share.access.password`,{password:e})).hasPassword:!1}async function b7(){return G.available?(await G.request(`ssh.status`)).connections??[]:[]}async function x7(e,t={}){return G.available?await G.request(`ssh.connect`,{connectionId:e,password:t.password??null,passphrase:t.passphrase??null,trustHostKey:t.trustHostKey??!1,hostKeyFingerprint:t.hostKeyFingerprint??null}):{ok:!1,errorCode:`unavailable`,error:`SSH needs the desktop app.`}}async function S7(e){return G.available?(await G.request(`ssh.disconnect`,{connectionId:e})).connections??[]:[]}async function C7(e){return G.available?(await G.request(`ssh.hostkey.forget`,{connectionId:e})).connections??[]:[]}async function w7(e,t=0){let n=le(e);if(!n||!G.available)throw Error(`This SSH folder is only available in the desktop app.`);let r=await G.request(`ssh.browse`,{connectionId:n.connectionId,path:n.path,since:t});if(!r.ok)throw Error(r.error??`The SSH folder could not be read.`);let i=r.entries??[];return{path:r.location??e,parent:r.parent||null,total:i.length,signature:r.signature??0,unchanged:r.unchanged??!1,entries:i,folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function T7(e){let t=le(e);if(!t||!G.available)throw Error(`This SSH file is only available in the desktop app.`);let n=await G.request(`ssh.download`,{connectionId:t.connectionId,path:t.path});if(!n.ok||!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function E7(e){await dd(await T7(e))}var e9=new Map,t9=new Set,n9=0;function r9(e,t){t?e9.set(e,t):e9.delete(e),function(){n9+=1;for(let e of t9)e()}()}function i9(e,t,n){e9.get(e)?.(t,n)}function a9(e){return t9.add(e),()=>t9.delete(e)}function o9(){return n9}function s9(e){return J.useSyncExternalStore(a9,o9,o9),{available:function(e){return e9.has(e)}(e),open:(t,n)=>i9(e,t,n)}}function c9(e){return[...e9.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function l9(e){return J.useSyncExternalStore(a9,o9,o9),{available:c9(e).length>0,open:(t,n)=>{let r=c9(e).at(-1);r&&i9(r,t,n)}}}var u9=up.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.isDirectory&&fp(t.name)===e})),d9=[{id:`folders`,label:`folders`,match:e=>e.isDirectory},...u9.filter(e=>e.id===`image`||e.id===`video`||e.id===`model`),{id:`files`,label:`other_files`,match:()=>!0}];function f9(e,t,n){let r=t.map(e=>({id:e.id,label:e.label,items:[]}));for(let i of e){let e=n(i),a=t.findIndex(t=>t.match(e));a>=0&&r[a].items.push(i)}return r.filter(e=>e.items.length>0)}var p9=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function m9(e,t){return l_(e,t)}function h9(e,t){return!!e&&(t===`modified`||t===`created`)}function g9(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function _9(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:p9.compare(String(t),String(r));return i?-a:a}function v9(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function y9(e){return{labels:e.labels,fields:{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}}function b9(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function x9(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!m9(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(h9(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=g9(t,o,n.sort));s.sort((t,r)=>_9(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function S9(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!m9(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(h9(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=g9(t,r,i.sort)}for(let e of l)d[e]=g9(t,e,i.sort);l.sort((e,t)=>_9(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];_9(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function C9(e,t){return e.isDirectory?m_(t,e.fullPath,e.name):e.name}function w9(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?m_(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?b_(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function T9(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=C9(e[r],t);return n}var E9=null,eS=!1,tS=1,nS=new Map;function rS(){return!eS&&typeof Worker<`u`}function iS(){eS=!0;let e=E9;if(E9=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...nS.values()];nS.clear();for(let e of t)e.onFailed()}function aS(){if(E9)return E9;if(eS||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-CElKNSAu.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=nS.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(nS.delete(t.client),n.onFailed()))},e.onerror=()=>iS(),e.onmessageerror=()=>iS(),E9=e,e}catch{return eS=!0,null}}function oS(e,t){if(!aS())return null;let n=tS++;nS.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{E9?.postMessage(e)}catch{iS()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,nS.delete(n),E9)){let e={type:`dispose`,client:n};try{E9.postMessage(e)}catch{}}}}}var sS=200,cS=3e3,lS=new Set,uS={},dS=`yafm.columnWidths`,fS=64,pS=720,mS=160,hS=30,gS=32,_S=[{id:`name`,label:`name`},...pa.filter(e=>e.id!==`linkTarget`).map(e=>({id:e.id,label:e.label}))];function vS(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function yS(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=vS(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function bS(e,t,n,r,i,a,o=0){let s=Math.max(1,Number.isFinite(a)?a:0),c=Number.isFinite(i)?Math.max(0,Math.floor(i)):0,l=e=>e<=0?0:e<n.length?n[e]:r+(e-n.length)*s,u=l(c),d=Math.max(1,Number.isFinite(t)?t:0),f=Math.min(Math.max(0,Number.isFinite(e)?e:0),Math.max(0,u+Math.max(0,o)-d)),p=e=>{let t=0,n=c;for(;t<n;){let r=t+n>>1;l(r)<e?t=r+1:n=r}return t},m=c===0?0:Math.max(0,p(f)-4);return{top:f,start:m,end:c===0?0:Math.min(c,Math.max(m,p(f+d+s*4)))}}function xS(e){return(e.target instanceof Element?e.target.closest(`[data-path]`):null)||(typeof document.elementFromPoint==`function`?document.elementFromPoint(e.clientX,e.clientY)?.closest(`[data-path]`)??null:null)}function SS({listing:e,loading:t,error:n,find:i=n_,view:a,showImages:o,imageStripHeight:s=190,onImageStripHeight:c,onSort:l,showSortControls:d=!1,onSetTags:p,onOpen:m,onOpenFile:h,onSelectEntry:g,onOpenExternally:_,showCheckboxes:v=!0,openOnSingleClick:y=!1,shortcuts:b=mg(),enableShortcuts:x=!0,refreshToken:S=0,onRefresh:w,onRename:E,onClipboardChanged:D,cutPaths:O=lS,onTransfer:k,onAddToTray:ee,platform:j,onAddFavorite:M,onRemoveFavorite:te,favoritePaths:ne,onExtractArchive:re,onExtractArchiveEntries:ie,onOpenAsArchive:P,onAddToStartMenu:ae,onPaste:oe,confirmDelete:se=!1,previewVideoAudio:F=!1,previewVideoAutoplay:I=!0,showDetails:le=!0,onPreviewInfo:L,onActivate:ue,groupOf:de,onGridScroll:fe,gridFooter:pe,allowBackgroundMenu:he=!0,readOnly:ge=!1,onSelectionChange:_e,onSelectionCountChange:ve,selectionMenuRequest:be,selectionMenuId:xe,singleSelect:R=!1,pendingRename:Ce=null,pendingRenameToken:we=0,selectMatchesToken:Te=0,selectRequest:z=null,onLoadMore:et,onLoadRest:tt,onEnsureComplete:nt,busyPaths:rt=uS}){let B=U(),it=f_(),at=J.useRef(null),ot=J.useRef(null),st=J.useRef(null),ct=J.useRef(0),lt=J.useRef(null),dt=J.useRef(null),ft=J.useRef(0),pt=J.useRef(null),[mt,ht]=J.useState(()=>({top:0,height:640,path:e?.path??``})),gt=J.useCallback(()=>{ft.current!==0&&(cancelAnimationFrame(ft.current),ft.current=0),pt.current=null},[]),_t=J.useRef(null),vt=J.useRef(e?.path??``);vt.current=e?.path??``;let yt=J.useRef(!1),bt=J.useRef(!1),xt=J.useRef(null),V=J.useRef(null),[Ct,wt]=J.useState(null),Tt=ce(s,c),[en,tn]=J.useState(sS),[nn,H]=J.useState(()=>new Set),[rn,an]=J.useState(()=>u1(dS)??{}),on=J.useRef(nn),sn=J.useRef([]);on.current=nn,J.useEffect(()=>_e?.([...nn]),[nn,_e]),J.useEffect(()=>ve?.(nn.size),[nn,ve]),J.useEffect(()=>{let e=be;if(!e||e.token===dn.current)return;dn.current=e.token;let t=[...on.current].filter(e=>!dg(rt,e));t.length!==0&&(un({x:e.x,y:e.y,paths:t,background:!1}),Tm().then(nr,()=>nr(!1)))},[rt,be]);let[ln,un]=J.useState(null),dn=J.useRef(0),[fn,pn]=J.useState(null),[hn,gn]=J.useState(null),[_n,vn]=J.useState(null),[yn,bn]=J.useState(null),xn=J.useRef(yn);xn.current=yn;let Sn=J.useRef(0),Cn=J.useRef(ue);Cn.current=ue;let[wn,Tn]=J.useState(()=>{let e=c1(`yafm.preview.width`,320);return e>=220?e:320}),En=J.useCallback(e=>{Tn(e)},[]),er=J.useCallback(e=>{l1(`yafm.preview.width`,e)},[]),[tr,nr]=J.useState(!1),rr=J.useCallback((e,t)=>{let n=[...on.current];n.length!==0&&(un({x:e,y:t,paths:n,background:!1}),Tm().then(nr,()=>nr(!1)))},[]);J.useEffect(()=>{if(xe)return r9(xe,nn.size>0?rr:null),()=>r9(xe,null)},[xe,nn,rr]),J.useEffect(()=>{H(new Set),bn(null),un(null),_t.current=null},[e?.path]),J.useEffect(()=>{H(new Set),bn(null),_t.current=null},[S]);let ir=i.query.length>0,ar=J.useMemo(()=>pa.filter(e=>a.columns?.includes(e.id)),[a.columns]),or=a.columns?.includes(`linkTarget`)??!1,sr=J.useCallback(e=>Math.min(pS,Math.max(fS,rn[e.id]??e.width)),[rn]),cr=J.useMemo(()=>`minmax(160px, 1fr) ${ar.map(e=>`${sr(e)}px`).join(` `)}`.trim(),[ar,sr]),lr=J.useRef(null),ur=J.useRef(null),dr=()=>Math.floor(ur.current?.getBoundingClientRect().width??mS),fr=e=>{let t=ar[0];t&&(e.preventDefault(),e.stopPropagation(),lr.current={left:{id:t.id,start:sr(t)},startX:e.clientX,nameStart:dr()})},pr=(e,t)=>{let n=ar[t],r=ar[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),lr.current={left:{id:n.id,start:sr(n)},right:{id:r.id,start:sr(r)},startX:e.clientX,nameStart:0})},mr=e=>an(t=>{let n={...t};return delete n[e],d1(dS,n),n});J.useEffect(()=>{let e=0,t=0,n=()=>{e=0;let n=lr.current;if(!n)return;let r=t-n.startX;an(e=>{if(!n.right){let t=Math.max(0,n.nameStart-mS),i=Math.min(Math.min(pS,n.left.start+t),Math.max(fS,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(pS,Math.max(fS,n.left.start+r)),a=Math.min(Math.min(pS,t-fS),Math.max(Math.max(fS,t-pS),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{lr.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{lr.current&&(e!==0&&(cancelAnimationFrame(e),n()),lr.current=null,an(e=>(d1(dS,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),J.useEffect(()=>{let e=()=>an(()=>(d1(dS,{}),{}));return window.addEventListener(mn,e),()=>window.removeEventListener(mn,e)},[]);let hr=J.useMemo(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),gr=i?.mode??`dim`,_r=J.useDeferredValue(hr),vr=J.useMemo(()=>({searching:ir,query:_r,mode:gr,sort:a.sort,descending:a.sortDescending,ordered:e?.ordered??!1}),[ir,_r,gr,a.sort,a.sortDescending,e?.ordered]),yr=J.useMemo(()=>v9(vr),[vr]),[br,xr]=J.useState(!1),[Sr,Cr]=J.useState(null),wr=J.useRef(null),Tr=J.useRef(0),Er=J.useRef(``),ei=J.useRef(null),ti=J.useRef(0),ni=J.useRef(null),ri=(e?.entries.length??0)>1500&&!br&&rS(),ii=J.useMemo(()=>{if(!e)return null;let t=a.sort===`type`,n=[e.path,e.signature,e.tags,e.folderSizes,e.counts,it,B],r=ni.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=e.entries.length&&(r.entries.length===0||r.entries[0]===e.entries[0]&&r.entries[r.entries.length-1]===e.entries[r.entries.length-1]);if(r&&o&&(!t||r.types))return e.entries.length>r.entries.length&&w9(r.data,e.entries,r.entries.length,e.entries.length,e,it,B,r.types),r.entries=e.entries,{data:r.data,generation:r.generation,count:e.entries.length,types:r.types};let s=t||(r?.types??!1),c=function(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return w9(a,e,0,e.length,t,n,r,i),a}(e.entries,e,it,B,s),l=++ti.current;return ni.current={shape:n,entries:e.entries,data:c,generation:l,types:s},{data:c,generation:l,count:e.entries.length,types:s}},[e?.entries,e?.path,e?.signature,e?.tags,e?.folderSizes,e?.counts,a.sort===`type`,it,B]),ai=J.useRef(ii);ai.current=ii,J.useEffect(()=>{if(!ri||wr.current)return;let e=oS(e=>{e.generation===ai.current?.generation&&e.request===Tr.current&&Cr({...e,specKey:Er.current})},()=>xr(!0));e?(wr.current=e,ei.current=null,Cr(null)):xr(!0)},[ri]),J.useEffect(()=>{let e=wr.current;if(!ri||!e||!ii)return;let t=ei.current;!t||t.generation!==ii.generation?(e.snapshot(ii.generation,y9(ii.data)),ei.current={generation:ii.generation,length:ii.count}):t.length<ii.count?(e.append(ii.generation,b9(ii.data,t.length,ii.count)),ei.current={generation:ii.generation,length:ii.count}):t.length>ii.count&&(e.snapshot(ii.generation,y9(ii.data)),ei.current={generation:ii.generation,length:ii.count})},[ri,ii?.generation,ii?.count]),J.useEffect(()=>{let e=wr.current;if(!ri||!e||!ii)return;let t=++Tr.current;Er.current=yr,e.query(ii.generation,t,vr)},[ri,ii?.generation,ii?.count,vr,yr]),J.useEffect(()=>()=>{wr.current?.dispose(),wr.current=null,ei.current=null},[]);let oi=J.useRef(null),si=J.useMemo(()=>{if(!ii||ri)return null;let e=oi.current,t=ii.data;if(e&&e.generation===ii.generation&&e.specKey===yr&&e.matched.length<=ii.count){if(e.matched.length<ii.count){let n=S9(t.labels,t,e,e.matched.length,vr);return oi.current={generation:ii.generation,specKey:yr,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=x9(t.labels,t,vr);return oi.current={generation:ii.generation,specKey:yr,order:n.order,matched:n.matched},n},[ii,ri,vr,yr]),ci=ri&&!(Sr&&ii&&Sr.generation===ii.generation&&Sr.specKey===yr&&Sr.matched.length===ii.count),li=J.useRef(null),ui=J.useRef(!1),W=J.useMemo(()=>{if(!e||!ii)return ui.current=!1,[];let t=Sr,n=ri&&t!==null&&t.generation===ii.generation&&t.specKey===yr&&t.matched.length===ii.count,r=[e.path,e.signature,e.tags,e.git,e.repositories,it,O,vr.searching,vr.query],i=li.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(ri&&!n){let t=i!==null&&a&&i.path===e.path&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries===e.entries||i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]);return ui.current=!t,t&&i?i.rows:[]}let o=ri?t===null?null:{order:t.order,matched:t.matched}:si;if(!o)return ui.current=!1,[];ui.current=!1;let s=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=e.repositories?new Set(e.repositories):null,l=(t,n)=>{let r=t.isDirectory?p_(it,t.fullPath):void 0,i=r?.name||t.name;return{key:function(e,t){return`${e} ${t}`}(e.path,n),entry:t,place:r,label:i,ranges:vr.searching&&o.matched[n]===1?r_(i,vr.query):null,tags:e.tags[t.name]??[],git:s?.get(t.name.toLowerCase())??null,repository:t.isDirectory&&(c?.has(t.name)??!1),cut:O.has(t.fullPath)}},u=i!==null&&a&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(e.entries.length),f=[];for(let t=0;t<o.order.length;t++){let n=o.order[t],r=e.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return li.current={shape:r,entries:e.entries,path:e.path,byIndex:d,rows:f},f},[e?.entries,e?.tags,e?.path,e?.signature,e?.git,e?.repositories,it,O,vr,yr,ii,ri,Sr,si]),di=ui.current,fi=t&&!e||di;sn.current=W;let pi=J.useMemo(()=>hp(a.mode,e?.entries),[a.mode,e?.entries]),mi=pi===`grid`;J.useEffect(()=>{if(!mc||!e||t||e.entries.length>0&&W.length===0)return;let n=!1,r=requestAnimationFrame(()=>{n||rl(e.path,W.length,e.total)});return()=>{n=!0,cancelAnimationFrame(r)}},[e?.path,e?.entries,e?.entries.length,e?.total,t,W.length]),J.useEffect(()=>{Te!==0&&H(new Set(sn.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Te]);let hi=Math.max(40,a.iconSize+20),gi=pi===`list`&&a.showListCategories===!0,_i=J.useMemo(()=>{if(!gi)return null;let e=f9(W,d9,e=>e.entry),t=[],n=[],r=new Map,i=0;for(let a of e){n.push(i),t.push({kind:`header`,key:`header:${a.id}`,label:a.label,items:a.items}),i+=gS;for(let e of a.items)n.push(i),t.push({kind:`row`,key:`row:${e.key}`,row:e}),r.set(e,i),i+=hi}return{items:t,offsets:n,rowTops:r,totalHeight:i}},[gi,W,hi]),vi=(et!==void 0||tt!==void 0)&&!ir,yi=e?.total,bi=typeof yi==`number`&&Number.isFinite(yi)?Math.max(0,Math.floor(yi)):0,xi=vi?Math.max(W.length,bi):W.length,Si=e?.path??``,wi=mt.path===Si?mt.top:0,Ti=_i?Math.max(0,xi-W.length):0,Ei=_i?_i.items.length+Ti:xi,ea=Math.max(0,(_i?_i.totalHeight+Ti*hi:xi*hi)+hS-Math.max(1,mt.height)),ta=_i?bS(wi,mt.height,_i.offsets,_i.totalHeight,Ei,hi,hS):yS(wi,mt.height,hi,xi,W.length,hS),na=ta.start,ra=ta.end,ia=_i?Math.min(ra,_i.items.length):ta.loadedEnd,aa=J.useMemo(()=>_i?[]:W.slice(Math.min(na,W.length),ia),[_i,W,na,ia]),oa=J.useCallback(e=>_i?e<_i.items.length?_i.offsets[e]:_i.totalHeight+(e-_i.items.length)*hi:e*hi,[_i,hi]),sa=_i?0:ta.pending,ca=_i?_i.items.length:W.length;J.useEffect(()=>{ci||W.length===0||Ei<=ca||(na>=ca?tt?tt():et?.():ra>=ca&&et?.())},[et,tt,W.length,Ei,ca,na,ra,ci]),J.useEffect(()=>{gt();let e=dt.current;if(!e||pi!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),ht({top:0,height:e.clientHeight,path:vt.current});let t=()=>ht(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[pi,gt]),J.useLayoutEffect(()=>{let e=mt.path!==Si,t=e?0:Math.min(Math.max(0,mt.top),ea);(e||t!==mt.top)&&(gt(),ht(e=>{let t=e.path===Si?Math.min(Math.max(0,e.top),ea):0;return e.path===Si&&e.top===t?e:{...e,top:t,path:Si}}));let n=dt.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>ea+1&&n.scrollTo({top:ea,behavior:`instant`}))},[Si,mt.path,mt.top,ea,gt]),J.useEffect(()=>{if(i.currentPath){if(pi===`list`){let e=W.find(e=>e.entry.fullPath===i.currentPath),t=dt.current;if(!e||!t)return;let n=_i?.rowTops.get(e)??W.indexOf(e)*hi;(n<t.scrollTop||n+hi>t.scrollTop+t.clientHeight)&&xa(t,Math.max(0,n-t.clientHeight/2))}else at.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,pi,_i,W,hi]);let[la,ua]=J.useState({section:0,line:0}),[da,fa]=J.useState({columns:0,header:44,gap:10,margin:22}),ma=J.useRef(null),ha=J.useMemo(()=>{if(!mi)return[];if(!de)return a.showGridCategories===!1?W.length>0?[{id:`all`,label:``,items:W,headerShown:!1}]:[]:f9(W,d9,e=>e.entry);let e=[];for(let t of W){let n=de(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[W,mi,de,a.showGridCategories]);J.useLayoutEffect(()=>{let e=xt.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:da.margin;fa(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,_a]=J.useState(0);J.useEffect(()=>{let e=xt.current;if(!e||pi!==`grid`)return;let t=new ResizeObserver(()=>_a(e=>e+1));return t.observe(e),()=>t.disconnect()},[pi]);let va=J.useMemo(()=>{let e=a.gridSize,t=Math.max(1,da.columns),{header:n,gap:r,margin:i}=da,o=0;return{items:ha.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u=a.headerShown===!1?0:n,d={section:a,start:o,height:u+l};return o=d.start+d.height+(s===ha.length-1?0:i),d}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[ha,da,a.gridSize]),G=J.useMemo(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=va;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(la.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(la.line,0),l-1),d=c.section.headerShown===!1?0:i,f=c.start+(u>0?d+u*(n+r):0),p=[],m=320,h=0;for(let o=s;o<e.length&&m>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,m);if(d<=0)continue;let f=c.section.headerShown!==!1&&!(o===s&&u>0),g=Math.ceil(d/t);p.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:f}),h+=(f?i:0)+g*n+(g-1)*r,p.length>1&&(h+=a),m-=d}return{parts:p,top:f,height:h,total:o}},[va,la]),ba=J.useRef(null);J.useLayoutEffect(()=>{let e=xt.current,t=ma.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=dC(va,Math.max(0,r-e.clientHeight/2));ua(e=>e.section===i.section&&e.line===i.line?e:i)},[va.columns,va.tile,va.header,va.gap,va.margin]),J.useLayoutEffect(()=>{let e=ba.current,t=xt.current,n=ma.current;if(ba.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[la]);let Sa=J.useRef(0),Ca=J.useCallback(e=>{Sa.current===0&&(Sa.current=requestAnimationFrame(()=>{Sa.current=0;let t=ma.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=G;if(r<a-2||r+i*1.5>a+o){let e=dC(va,Math.max(0,r-i));ua(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&et?.()}))},[va,G,et]);J.useEffect(()=>()=>{gt(),Sa.current!==0&&cancelAnimationFrame(Sa.current)},[gt]);let wa=J.useCallback(e=>{for(let t=0;t<va.items.length;t++){let n=va.items[t].section.items.findIndex(t=>N(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/va.columns),i=va.items[t].start+(r>0?va.header+r*(va.tile+va.gap):0);return ba.current={top:i},ua({section:t,line:r}),!0}return!1},[va]),Ta=J.useCallback(e=>{let t=e.filter(e=>W.some(t=>N(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=W.find(e=>N(e.entry.fullPath,n)),i=r?W.indexOf(r):-1,a=r&&_i?.rowTops.get(r)!==void 0?_i.rowTops.get(r):i*hi;return H(new Set(t)),_t.current=n,pi===`list`&&dt.current&&i>=0?dt.current.scrollTo({top:Math.max(0,a-dt.current.clientHeight/2),behavior:`instant`}):wa(n),!0},[_i,W,hi,pi,wa]);J.useEffect(()=>{let e=ot.current;e&&e.length!==0&&Ta(e)&&(ot.current=null)},[Ta]);let Ea=J.useRef(0);J.useEffect(()=>{z&&N(z.directory,e?.path??``)&&z.token!==Ea.current&&Ta(z.paths)&&(Ea.current=z.token)},[z,e?.path,Ta]),J.useEffect(()=>{ba.current=null,ua({section:0,line:0}),xt.current&&xt.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),J.useEffect(()=>{la.section<ha.length||(ba.current=null,ua({section:0,line:0}),xt.current&&xt.current.scrollTo({top:0,behavior:`instant`}))},[ha.length,la.section]),J.useEffect(()=>{i.currentPath&&pi===`grid`&&wa(i.currentPath)},[i.currentPath,wa,pi]);let eo=A(e?.path??``),to=J.useMemo(()=>!eo&&W.some(e=>!e.entry.isDirectory&&pp(e.entry.name)),[eo,W]),K=Ci(o&&pi===`list`&&to),q=J.useMemo(()=>!eo&&(o||K.mounted)?W.filter(e=>!e.entry.isDirectory&&pp(e.entry.name)):[],[eo,W,o,K.mounted]),no=q.length,ro=J.useMemo(()=>q.map(e=>e.entry.fullPath),[q]),io=J.useMemo(()=>q.slice(0,en),[q,en]),ao=J.useMemo(()=>o||K.mounted?f9(io,u9,e=>e.entry):[],[io,o,K.mounted]),oo=J.useMemo(()=>ao.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[ao]),so=ro.filter(e=>nn.has(e)).length,co=ro.length>0&&so===ro.length,lo=so>0&&!co;J.useEffect(()=>{tn(sS),st.current=null,window.clearTimeout(ct.current)},[e?.path]),J.useEffect(()=>{o&&pi===`list`||(yt.current=!1)},[o,pi]);let uo=J.useMemo(()=>W.map(e=>e.entry.fullPath),[W]),fo=J.useMemo(()=>mi?ha.flatMap(e=>e.items.map(e=>e.entry.fullPath)):_i?_i.items.flatMap(e=>e.kind===`row`?[e.row.entry.fullPath]:[]):uo,[uo,mi,ha,_i]),po=J.useMemo(()=>[...new Set(uo)],[uo]),mo=po.length>0&&po.every(e=>nn.has(e)),ho=nn.size>0&&!mo,go=!nt||ir||(e?.entries.length??0)>=(e?.total??0),_o=e=>{if(R)return;if(!go){st.current=e,nt?.(),window.clearTimeout(ct.current),ct.current=window.setTimeout(()=>{st.current&&(st.current=null,H(new Set(sn.current.map(e=>e.entry.fullPath))))},cS);return}let t=e===`rows`?uo:ro;window.clearTimeout(ct.current),st.current=null,H(new Set(t)),_t.current=t[0]??null};J.useEffect(()=>{let e=st.current;if(!e||!go)return;window.clearTimeout(ct.current),st.current=null;let t=e===`rows`?W.map(e=>e.entry.fullPath):ro;H(new Set(t)),_t.current=t[0]??null},[ro,W,go]);let vo=()=>{R||(mo?Eo():_o(`rows`))},yo=J.useCallback((e,t)=>{R||e.length===0||(H(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(_t.current=e[0]??null))},[R]),bo=e?.path??``,xo=e?.archive?.isArchive===!0,So=J.useCallback((e,t)=>{if(R){_t.current=t,H(new Set([t]));return}let n=e.ctrlKey||e.metaKey;H(r=>{if(e.shiftKey&&_t.current!==null){let e=uo.indexOf(_t.current),i=uo.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(uo[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),_t.current=t,e}return _t.current=t,new Set([t])})},[uo,R]),Co=J.useCallback((e,t)=>{bt.current=!1,So(e,t)},[So]),wo=J.useCallback((e,t)=>{bt.current=!0,So(e,t)},[So]),To=J.useCallback(e=>{R?(_t.current=e,H(new Set([e]))):(_t.current=e,H(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[R]),Eo=J.useCallback(()=>{_t.current=null,bt.current=!1,st.current=null,window.clearTimeout(ct.current),H(new Set)},[]);J.useEffect(()=>{if(we===0||!Ce||Sn.current===we||!e?.entries.some(e=>e.fullPath===Ce))return;Sn.current=we,_t.current=Ce,H(new Set([Ce])),bn({path:Ce,value:ga(Ce)});let t=W.findIndex(e=>e.entry.fullPath===Ce),n=dt.current;if(!(t<0||!n)){if(pi===`list`){let e=_i?.rowTops.get(W[t])??t*hi;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Ce)}"]`)?.scrollIntoView({block:`nearest`})})}},[dt,pi,_i,e,Ce,we,hi,W]),J.useEffect(()=>{if(!yn)return;let e=W.findIndex(e=>e.entry.fullPath===yn.path),t=dt.current;if(!(e<0||!t)){if(pi===`list`){let n=_i?.rowTops.get(W[e])??e*hi;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(yn.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[dt,pi,_i,yn,hi,W]);let es=J.useCallback(()=>un(null),[]),ts=J.useCallback((e,t)=>{dg(rt,e.fullPath)||(e.isDirectory?m(e.fullPath,Sg(t)):h?.(e.fullPath,Sg(t)))},[rt,m,h]),ns=J.useCallback((e,t,n)=>{dg(rt,e.fullPath)||wt({entry:e,x:t,y:n})},[rt]),rs=J.useRef(null),is=J.useCallback(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=nn.has(n)?[...nn]:[n];r.some(e=>dg(rt,e))?e.preventDefault():o5(e,r,!0,t)},[rt,nn]),as=J.useCallback(e=>{if(!Tx(e.dataTransfer))return;e.preventDefault();let t=xS(e);rs.current=t?.dataset.directory===`true`?t.dataset.path??bo:bo,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[bo]),os=J.useCallback(e=>{if(ge)return;let{paths:t,move:n}=t5(e),r=rs.current===null?xS(e):null,i=rs.current??(r?.dataset.directory===`true`?r.dataset.path??bo:bo);rs.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,i,!e.ctrlKey&&n))},[bo,k,ge]),ss=J.useCallback((e,t)=>{if(e.preventDefault(),e.stopPropagation(),ge&&!xo||dg(rt,t??bo)||!t&&!he||t&&dg(rt,t))return;let n=on.current;t&&!n.has(t)&&H(new Set([t])),t&&(_t.current=t);let r=t?n.has(t)?[...n]:[t]:[];un({x:e.clientX,y:e.clientY,paths:r,background:!t}),Tm().then(nr,()=>nr(!1))},[he,xo,rt,bo,ge]),cs=J.useCallback(()=>w?.(),[w]),ls=(e,t)=>{_t.current=e,H(new Set([e])),t&&bn({path:e,value:ga(e)}),cs()},us=fn&&Q.jsx(fv,{initialDirectory:bo,initialName:fn.name,onCancel:()=>pn(null),onCompress:async e=>{let t=await rg(fn.paths,e);return t.cancelled?!0:!t.ok||!t.path?($(t.error??B(`could_not_create_the_archive`)),!1):(ls(t.path,!1),!0)}}),ds=hn&&Q.jsx(ty,{confirmLabel:B(`git_commit`),initial:``,onCancel:()=>gn(null),onConfirm:e=>{let t=hn;gn(null),E1(bo,e,t).then(e=>{e.ok?cs():$(e.message??B(`git_operation_failed`))})},title:B(`git_commit_message`)}),fs=async(e,t=!1)=>{let n=e.filter(e=>!dg(rt,e));if(n.length===0)return;let r=t;if(e.some(e=>cn(e)||A(e))){let t=[];for(let n of e){let e=cn(n),r=A(n);if(!e&&!r)t.push(n);else{if(sn.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){$(B(r?`the_file_could_not_be_copied`:`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(e?await l7(n):await T7(n))}catch(e){$(e instanceof Error?e.message:B(`the_file_could_not_be_copied`));return}}}n=t,r=!1}await wm(n,r)&&(nr(!0),D?.())},ps=async e=>{if(!e||dg(rt,e))return;let t=await ah(e);t.cancelled||(t.ok?(ot.current=t.created,cs(),oe?.()):$(B(`nothing_on_the_clipboard_could_be_pasted_here`)))},ms=async(e,t=!1)=>{if(!bo)return;let n=e===null?await ch(bo,t):await fh(bo,e);!n.ok||n.path===null?$(n.error??B(`could_not_create_the_item`)):(_t.current=n.path,H(new Set([n.path])),bn({path:n.path,value:ga(n.path)}),cs())},hs=e=>{dg(rt,e.fullPath)||(H(new Set([e.fullPath])),_t.current=e.fullPath,bn({path:e.fullPath,value:e.name}))},gs=J.useCallback(e=>bn(t=>t&&{...t,value:e}),[]),_s=J.useCallback(()=>bn(null),[]),vs=J.useCallback(async()=>{let e=xn.current;if(bn(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=sn.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||dg(rt,e.path))return;let r=await sh(e.path,t);r.ok?(Eo(),r.path&&E?.(e.path,r.path),cs(),window.setTimeout(()=>cs(),250)):$(r.error??B(`could_not_rename_the_entry`))},[rt,Eo,E,cs,B]),ys=async(e,t=!1)=>{let n=e.filter(e=>!dg(rt,e));if(n.length===0||(t||se)&&!await bs(n,t))return;let r=t,i=await oh(n,r);if(!i.ok&&i.needsPermanent){if(!await bs(n,!0))return;r=!0,i=await oh(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await xs(n,r,i.running??[],!1))return;i=await oh(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await xs(n,r,i.running??[],!0);else if(i.ok)Eo(),cs();else{if(i.cancelled){cs();return}$(i.error??B(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},bs=J.useCallback((e,t)=>new Promise(n=>vn({paths:e,permanent:t,resolve:n})),[]),xs=J.useCallback((e,t,n,r)=>new Promise(i=>vn({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Ss=J.useCallback(e=>{vn(t=>(t?.resolve(e),null))},[]),Cs=J.useCallback(()=>bt.current&&V.current!==null,[]),ws=J.useCallback(()=>Cs()?oo:fo,[Cs,oo,fo]),Ts=J.useCallback(e=>{let t=Cs(),n=t?V.current:pi===`grid`?xt.current:dt.current;if(!n||!t&&pi===`list`&&(e===`left`||e===`right`))return;let r=ws();if(r.length===0)return;let i=_t.current&&r.includes(_t.current)?_t.current:nn.size===1?[...nn][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,s=i?r.indexOf(i):-1,c=e===`left`?-1:1,l;(l=o?e===`left`||e===`right`?r[((s<0?c>0?-1:0:s)+c+r.length)%r.length]:wS(a,o.getBoundingClientRect(),e)?.dataset.path??(s>=0?r[s+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0])&&(H(new Set([l])),_t.current=l,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(l)}"]`)?.scrollIntoView({block:`nearest`})}))},[ws,nn,Cs,pi]);J.useEffect(()=>{if(!x||ln)return;let e=e=>{if(e_(e.target))return;Cn.current?.();let t=Cg(e),n=[...nn],r=n.length===1?W.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Ts(t.slice(5));else if(t===`home`||t===`end`){let n=ws();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];H(new Set([r])),_t.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else yg(b,`copy`,t)&&i(()=>{n.length>0&&fs(n)}),!ge&&yg(b,`duplicate`,t)&&i(()=>{n.length!==0&&bo&&eh(n,bo,!1).then(e=>{e.ok&&(e.created.length>0&&H(new Set(e.created)),cs())})}),!ge&&yg(b,`cut`,t)&&i(()=>{n.length>0&&fs(n,!0)}),!ge&&yg(b,`paste`,t)&&i(()=>void ps(bo)),!ge&&yg(b,`delete`,t)&&i(()=>{n.length>0&&ys(n)}),!ge&&yg(b,`deletePermanently`,t)&&i(()=>{n.length>0&&ys(n,!0)}),yg(b,`selectAll`,t)&&i(()=>{_o(yt.current&&o&&ro.length>0?`previews`:`rows`)}),yg(b,`invertSelection`,t)&&i(()=>{H(new Set(uo.filter(e=>!nn.has(e)))),_t.current=uo[0]??null}),!ge&&yg(b,`rename`,t)&&r&&i(()=>void hs(r)),yg(b,`open`,t)&&r&&!dg(rt,r.fullPath)&&i(()=>{r.isDirectory?m(r.fullPath):h?.(r.fullPath)}),!ge&&yg(b,`newFolder`,t)&&i(()=>void ms(null)),!ge&&yg(b,`terminal`,t)&&i(()=>void vh(bo)),!ge&&yg(b,`properties`,t)&&i(()=>void mh(n.length>0?n:bo?[bo]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[uo,rt,fs,ms,bo,x,ln,m,h,ws,ps,ro,ge,ys,hs,W,nn,b,o,Ts]);let Es=_n?.running?Q.jsx(ly,{confirmLabel:_n.permanent?B(`delete`):B(`move`),message:_n.blocked?B(`programs_are_using_target_close_them_and_try_again`,{programs:pC(_n.programs),target:_n.paths.length===1?B(`this_item`):B(`count_items`,{count:_n.paths.length})}):B(`programs_are_using_target_continue`,{programs:pC(_n.programs),target:_n.paths.length===1?B(`this_item`):B(`count_items`,{count:_n.paths.length})}),onCancel:()=>Ss(!1),onConfirm:_n.blocked?void 0:()=>Ss(!0),programs:_n.programs??[]}):_n?Q.jsx(Tv,{confirmLabel:_n.permanent?B(`delete`):B(`move`),danger:_n.permanent,message:_n.permanent?B(`permanently_delete_target_this_cannot_be_undone`,{target:_n.paths.length===1?B(`this_item`):B(`count_items`,{count:_n.paths.length})}):B(`move_target_to_the_recycle_bin`,{target:_n.paths.length===1?B(`this_item`):B(`count_items`,{count:_n.paths.length})}),onCancel:()=>Ss(!1),onConfirm:()=>Ss(!0),open:!0,title:_n.permanent?B(`delete_permanently`):B(`move_to_the_recycle_bin`)}):null,Y=J.useMemo(()=>{if(!e||nn.size===0)return null;let t=uo.find(e=>nn.has(e));return t?W.find(e=>e.entry.fullPath===t)?.entry??null:null},[uo,e,W,nn]),ec=J.useMemo(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:ga(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:B(`type`),value:B(`folder`)},{label:B(`location`),value:e.parent??`—`},{label:B(`path`),value:e.path},{label:B(`size`),value:ya(t)},{label:B(`items`),value:u(B,n,`k_1_item`,`count_items`)},{label:B(`modified`),value:`—`},{label:B(`created`),value:`—`},{label:B(`attributes`),value:`—`}]}},[e,B]),tc=J.useMemo(()=>{if(!Y||!e)return null;let t=Y.isDirectory?e.folderSizes[Y.name]:void 0,n=e.tags[Y.name]??[],r=Y.name.lastIndexOf(`.`),i=r>0&&r<Y.name.length-1?Y.name.slice(r+1).toUpperCase():`—`;return{name:Y.name,path:Y.fullPath,isDirectory:Y.isDirectory,size:Y.size,modified:Y.modified,created:Y.created,fields:[{label:B(`type`),value:b_(Y.name,Y.isDirectory,Y.linkTarget,B)},...Y.isDirectory&&e.repositories?.includes(Y.name)?[{label:B(`git`),value:B(`git_repository`)}]:[],...Y.isEncrypted?[{label:B(`encryption`),value:B(`password_required`)}]:[],{label:B(`extension`),value:Y.isDirectory?`—`:i},{label:B(`location`),value:e.path},{label:B(`full_path`),value:Y.fullPath},{label:B(`size`),value:Y.isDirectory?t===void 0?`—`:ya(t):ya(Y.size)},...Y.isDirectory?[{label:B(`items`),value:`${e.counts[Y.name]??`—`}`}]:[],{label:B(`modified`),value:C(Y.modified),time:Y.modified},{label:B(`created`),value:C(Y.created),time:Y.created},{label:B(`link_status`),value:Y.linkTarget==null?Y.linkCount>1?B(`hard_link`):`—`:Y.linkValid?`ok`:B(`broken`)},...Y.linkTarget?[{label:B(`target`),value:Y.linkTarget}]:[],...Y.linkCount>1?[{label:B(`links`),value:String(Y.linkCount)}]:[],{label:B(`attributes`),value:[Y.isHidden?B(`hidden`):``,Y.isSystem?B(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:B(`tags`),value:n.join(`, `)}]:[]]}},[e,Y,B]),nc=ln?.paths.length===1?ln.paths[0]:null,rc=nc?W.find(e=>e.entry.fullPath===nc)?.entry:void 0,ic=rc?{path:rc.fullPath,isDirectory:rc.isDirectory}:null,ac=J.useMemo(()=>{let e=new Map(W.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(ln?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[ln,W]),oc=tc??ec,sc=J.useRef(L);sc.current=L,J.useEffect(()=>{sc.current?.(oc)},[L,oc]);let cc=le&&oc&&Q.jsx(m6,{info:oc,onWidth:En,onWidthCommit:er,platform:j,selectionNote:nn.size>1?u(B,nn.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:F,videoAutoplay:I,width:wn}),lc=t=>{let n=t.entry.fullPath;return Q.jsx(CC,{busy:dg(rt,n),current:ir&&n===i.currentPath,dim:ir&&t.ranges===null,height:hi,iconSize:a.iconSize,innerRef:at,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:ss,onOpen:ts,onRenameCancel:_s,onRenameChange:gs,onRenameCommit:vs,onSelect:Co,onTagEdit:ns,onToggle:To,openOnSingleClick:y,renaming:yn?.path===n?{value:yn.value}:null,row:t,selected:nn.has(n),showCheckboxes:v,showTarget:or,template:cr,visible:ar},`row:${t.key}`)};return n&&!e?Q.jsx(dT,{children:Q.jsx(eC,{error:n,t:B})}):!e&&!t?Q.jsx(lT,{children:Q.jsx(uT,{children:B(`nothing_selected`)})}):pi===`grid`?Q.jsxs(iw,{onPointerDown:ue,children:[Q.jsxs(aw,{children:[Q.jsxs(f,{ref:xt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Eo()},onContextMenu:e=>ss(e),onDragOver:as,onDragStart:is,onDrop:os,onScroll:e=>{let t=e.currentTarget;fe?.(t),Ca(t)},children:[W.length>0&&(v||d)&&Q.jsxs(Se,{children:[v&&Q.jsxs(Q.Fragment,{children:[Q.jsx(r,{$checked:!R&&mo,$partial:!R&&ho,"aria-label":B(mo?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),vo()},title:B(mo?`select_none`:`select_all`),type:`button`,children:mo?Q.jsx(St,{size:10}):ho?Q.jsx(ut,{}):null}),Q.jsx(`span`,{children:B(mo?`select_none`:`select_all`)})]}),d&&Q.jsx(ab,{descending:a.sortDescending,onChange:l,onToggle:()=>l(a.sort),options:_S,sort:a.sort})]}),fi?Q.jsx(Et,{$size:a.gridSize,children:Q.jsx(vC,{size:a.gridSize})}):Q.jsxs(`div`,{ref:ma,children:[Q.jsx(lw,{"aria-hidden":`true`,style:{height:G.top}}),Q.jsx(xC,{busyPaths:rt,counts:e?.counts,currentPath:ir?i.currentPath:null,groups:G.parts,gridSize:a.gridSize,innerRef:at,onContextMenu:ss,onOpen:m,onOpenFile:h,onRenameCancel:_s,onRenameChange:gs,onRenameCommit:vs,onSelect:Co,onToggle:To,onTogglePaths:R?void 0:yo,openOnSingleClick:y,renaming:yn,searching:ir,selected:nn,showCheckboxes:v,showTarget:or,textTiles:!de&&!eo}),Q.jsx(lw,{"aria-hidden":`true`,style:{height:Math.max(0,G.total-G.top-G.height)}})]}),!t&&!di&&e&&W.length===0&&(n?Q.jsx(dT,{children:Q.jsx(eC,{error:n,t:B})}):Q.jsx(cT,{children:Q.jsx(uT,{children:ir&&i.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`)})})),pe]}),ln&&Q.jsx(T0,{canPaste:tr,directory:bo,archiveCapabilities:e?.archive,platform:j,allowCompression:!0,menu:ln,onAddToTray:ee,onAddFavorite:M,onRemoveFavorite:te,favoritePaths:ne,onExtractArchive:re,onExtractArchiveEntries:ie,onOpenAsArchive:P,onAddToStartMenu:ae,onArchiveCreated:ls,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:cs,onGitCommit:gn,onClose:es,onCompressTo:(e,t)=>pn({paths:e,name:t}),onCopy:fs,onCreateFile:e=>void ms(e),onCreateFolder:e=>void ms(null,e),onDelete:ys,onOpen:m,onOpenFile:h,onPaste:ps,onRefresh:cs,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&hs(t)},shortcuts:b,target:ic,targets:ac}),us,ds,Es]}),cc]}):Q.jsxs(iw,{onPointerDown:ue,children:[Q.jsxs(aw,{children:[Q.jsxs(ow,{"data-scrollbar":`none`,onScroll:e=>{dt.current&&dt.current.scrollLeft!==e.currentTarget.scrollLeft&&(dt.current.scrollLeft=e.currentTarget.scrollLeft)},ref:lt,style:{gridTemplateColumns:cr},children:[Q.jsxs(EC,{ref:ur,children:[v&&Q.jsx(r,{$checked:!R&&mo,$partial:!R&&ho,"aria-label":B(mo?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),vo()},title:B(mo?`select_none`:`select_all`),type:`button`,children:mo?Q.jsx(St,{size:10}):ho?Q.jsx(ut,{}):null}),Q.jsxs(sw,{onClick:()=>l(`name`),type:`button`,children:[B(`name`),CS(a,`name`)]}),Q.jsx(tw,{"aria-label":B(`resize_column`),onDoubleClick:()=>ar[0]&&mr(ar[0].id),onPointerDown:fr,role:`separator`})]}),ar.map((e,t)=>Q.jsxs(ew,{children:[Q.jsxs(sw,{onClick:()=>l(e.id),type:`button`,children:[B(e.label),CS(a,e.id)]}),t<ar.length-1&&Q.jsx(tw,{"aria-label":B(`resize_column`),onDoubleClick:()=>mr(e.id),onPointerDown:e=>pr(e,t),role:`separator`})]},e.id))]}),Q.jsxs(cw,{onClick:e=>{e.target===e.currentTarget&&Eo()},onContextMenu:e=>ss(e),onDragOver:as,onDragStart:is,onDrop:os,onScroll:e=>{let t=e.currentTarget;lt.current&&lt.current.scrollLeft!==t.scrollLeft&&(lt.current.scrollLeft=t.scrollLeft),pt.current=t,ft.current===0&&(ft.current=requestAnimationFrame(()=>{ft.current=0;let e=pt.current;if(!e||e!==dt.current)return;let t=vt.current;ht(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:dt,children:[fi?Q.jsx(gC,{template:cr,columns:ar.length}):Q.jsxs(Q.Fragment,{children:[na>0&&Q.jsx(`div`,{style:{height:_i?oa(na):na*hi}}),_i?Array.from({length:Math.max(0,ra-na)},(e,t)=>{let n=na+t,r=_i.items[n];return r?r.kind===`header`?Q.jsx(bC,{items:r.items,label:r.label,onTogglePaths:R?void 0:yo,selected:nn,showCheckboxes:v},r.key):lc(r.row):Q.jsx(_C,{height:hi},`pending:${n}`)}):aa.map(lc),sa>0&&Array.from({length:sa},(e,t)=>Q.jsx(_C,{height:hi},`pending:${t}`)),ra<Ei&&Q.jsx(`div`,{style:{height:_i?oa(Ei)-oa(ra):(xi-ra)*hi}})]}),!t&&!di&&e&&W.length===0&&(n?Q.jsx(dT,{children:Q.jsx(eC,{error:n,t:B})}):Q.jsx(lT,{children:Q.jsx(uT,{children:ir&&i.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`)})}))]}),K.mounted&&q.length>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(me,{$open:K.expanded,onDoubleClick:Tt.reset,onPointerDown:Tt.onPointerDown,onPointerMove:Tt.onPointerMove,onPointerUp:Tt.onPointerUp,title:B(`drag_to_resize_double_click_to_reset`)}),Q.jsxs(ye,{$dragging:Tt.dragging,$open:K.expanded,"data-preview-strip":``,"data-strip-dragging":Tt.dragging?``:void 0,"data-strip-motion":K.animating?``:void 0,onPointerEnter:()=>{yt.current=!0},onPointerLeave:()=>{yt.current=!1},onTransitionEnd:K.onTransitionEnd,style:{height:K.expanded?Tt.height:0},children:[Q.jsxs(T,{children:[v&&!R&&ro.length>0&&Q.jsx(r,{$checked:co,$partial:lo,"aria-label":B(co?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),co?(st.current=null,yo(ro,!1)):_o(`previews`)},title:B(co?`select_none`:`select_all`),type:`button`,children:co?Q.jsx(St,{size:10}):lo?Q.jsx(ut,{}):null}),B(`preview`),Q.jsx(Ee,{children:no>en?`${io.length} / ${no}`:no})]}),Q.jsx(f,{ref:V,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Eo()},onContextMenu:e=>ss(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||tn(e=>e<no?Math.min(no,e+sS):e)},children:Q.jsx(xC,{busyPaths:rt,counts:e?.counts,currentPath:ir?i.currentPath:null,groups:ao,gridSize:a.gridSize,onContextMenu:ss,onOpen:m,onOpenFile:h,onSelect:wo,onToggle:To,onTogglePaths:R?void 0:yo,openOnSingleClick:y,searching:ir,selected:nn,showCheckboxes:v,showTarget:or,textTiles:!1})})]})]}),Ct&&e&&Q.jsx(ux,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>p?.(Ct.entry.name,e,t),onClose:()=>wt(null),tags:e.tags[Ct.entry.name]??[],x:Ct.x,y:Ct.y}),ln&&Q.jsx(T0,{canPaste:tr,directory:bo,archiveCapabilities:e?.archive,platform:j,allowCompression:!0,menu:ln,onAddToTray:ee,onAddFavorite:M,onRemoveFavorite:te,favoritePaths:ne,onExtractArchive:re,onExtractArchiveEntries:ie,onOpenAsArchive:P,onAddToStartMenu:ae,onArchiveCreated:ls,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:cs,onGitCommit:gn,onClose:es,onCompressTo:(e,t)=>pn({paths:e,name:t}),onCopy:fs,onCreateFile:e=>void ms(e),onCreateFolder:e=>void ms(null,e),onDelete:ys,onOpen:m,onOpenExternally:_,onOpenFile:h,onSelectEntry:g,onPaste:ps,onRefresh:cs,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&hs(t)},shortcuts:b,target:ic,targets:ac}),us,ds,Es]}),cc]})}function CS(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function wS(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function TS(e,t){return e(t===`extract`?`extracting_in_place`:t===`move`?`moving`:`deleting`)}function ES(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);if(t===`extract`)return e(`this_archive_is_being_extracted_in_place_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function eC({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return Q.jsxs(fT,{role:`alert`,children:[Q.jsx(pT,{children:t(`could_not_open_this_folder`)}),Q.jsx(mT,{children:n.trim()}),i.length>0&&Q.jsx(hT,{children:i})]})}function tC(e,t,n,r,i){switch(e){case`type`:return b_(t.name,t.isDirectory,t.linkTarget,i);case`size`:return mC(t,n);case`modified`:return C(t.modified);case`created`:return C(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function nC(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function rC(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(nC(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function iC(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function aC(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function oC(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(nC(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${aC(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${aC(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function sC(e,t){return`${e(`git_changes_inside`)}
${oC(e,t)}`}function cC({name:e,ranges:t}){if(!t||t.length===0)return Q.jsx(Q.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push(Q.jsx(sT,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),Q.jsx(Q.Fragment,{children:n})}var lC=new Map;function uC(e){let t=lC.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},lC.set(e,t)}return t}function dC(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function fC(e,t,n){let r=uC(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function pC(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function mC(e,t){if(!e.isDirectory)return ya(e.size);let n=t[e.name];return n===void 0?`—`:ya(n)}function hC({entry:e,size:t=18}){let n=U(),r=J.useRef(null),[i,a]=J.useState(!1),o=t>32||gs(e.fullPath)?`0px`:`250px`;J.useEffect(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return function(e,t,n){return fC(e,e=>{e&&t()},n)}(e,()=>a(!0),o)}},[i,o]);let s=vs(i?e.fullPath:null,e.isDirectory,t>32),c=bs(e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null);return Q.jsxs(wC,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?Q.jsx(v_,{name:e.iconSource.slice(5),size:t}):c?Q.jsx(`img`,{alt:``,height:t,src:c,width:t}):s?Q.jsx(`img`,{alt:``,height:t,src:s,width:t}):e.isDirectory?Q.jsx(da,{size:t}):Q.jsx(v_,{name:__(e.name),size:t}),e.isEncrypted&&Q.jsx(TC,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:Q.jsx(gt,{size:Math.max(8,Math.round(t*.52))})})]})}function gC({template:e,columns:t}){return Q.jsx(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>Q.jsxs(uw,{style:{gridTemplateColumns:e},children:[Q.jsxs(hw,{children:[Q.jsx(fw,{style:{flexShrink:0,height:18,width:18}}),Q.jsx(fw,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>Q.jsx(fw,{style:{width:t%2==0?44:92}},t))]},r))})}function _C({height:e}){return Q.jsxs(dw,{style:{height:e},children:[Q.jsx(fw,{style:{flexShrink:0,height:18,width:18}}),Q.jsx(fw,{style:{width:`34%`}})]})}function vC({size:e}){return Q.jsx(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>Q.jsxs(re,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[Q.jsx(q,{children:Q.jsx(fw,{style:{height:e,width:e}})}),Q.jsx(ue,{children:Q.jsx(fw,{style:{height:9,width:`${t}%`}})})]},n))})}var yC=J.memo(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:l,showCheckboxes:u,openOnSingleClick:d,textTiles:f,renaming:p,onRenameChange:h,onRenameCommit:g,onRenameCancel:_,onSelect:v,onToggle:y,onContextMenu:b,onOpen:x,onOpenFile:S}){let C=U(),w=f_(),T=!A(e.entry.fullPath)&&!e.entry.isDirectory&&pp(e.entry.name),E=f&&!e.entry.isDirectory&&!T&&!t&&!p&&function(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||lb.has(e.slice(t+1).toLowerCase())}(e.entry.name),D=T||E,O=J.useRef(null),[k,ee]=J.useState(!1),[j,te]=J.useState(!1);J.useEffect(()=>{let e=O.current;if(!e)return;if(!(`IntersectionObserver`in window)){ee(!0),te(D);return}let t=fC(e,ee,`300px`),n=D?fC(e,te,`0px`):null;return D||te(!1),()=>{t(),n?.()}},[D]);let N=cc(T&&k?e.entry.fullPath:null,192,e.entry.modified,+!j),ne=l2(E&&k?e.entry.fullPath:null,e.entry.modified,+!j),ie=ne?ub(ne):``,[P,ae]=J.useState(null),[oe,se]=J.useState(null);J.useEffect(()=>{k||(ae(null),se(null))},[k]);let F=T?N:null,ce=F!==null&&P!==F&&oe===F,I=e.entry.fullPath,le=n=>{t||(e.entry.isDirectory?x(I,Sg(n)):S?.(I,Sg(n)))};return Q.jsxs(re,{$busy:t!==null,$current:n,$dim:r,$image:ce,$selected:l,onClick:e=>{v(e,I),d&&le(e)},onContextMenu:e=>b(e,I),onDoubleClick:e=>{d||le(e)},ref:e=>{O.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":I,draggable:!p&&!t,children:[u&&Q.jsx(nw,{$checked:l,onClick:e=>{e.stopPropagation(),y(I)},onDoubleClick:e=>e.stopPropagation(),title:C(l?`deselect`:`select`),type:`button`,children:l&&Q.jsx(St,{size:10})}),Q.jsxs(q,{children:[F!==null&&P!==F&&Q.jsx(M,{$shown:ce,alt:``,decoding:`async`,onError:()=>ae(F),onLoad:()=>se(F),src:F}),!ce&&ie.length>0&&Q.jsx(yt,{children:ie}),!ce&&ie.length===0&&Q.jsx(ot,{children:e.place&&w.useIcons?Q.jsx(Sb,{place:e.place,size:i}):Q.jsx(hC,{entry:e.entry,size:i})}),e.git&&Q.jsx(Sw,{code:e.git,mark:!0,title:e.entry.isDirectory?sC(C,e.git):oC(C,e.git)}),e.repository&&Q.jsx(vw,{title:C(`git_repository`),children:Q.jsx(fi,{size:9})})]}),Q.jsxs(rw,{children:[p?Q.jsx(SC,{onCancel:()=>_?.(),onChange:e=>h?.(e),onCommit:()=>g?.(),value:p.value}):Q.jsx(V,{$broken:e.entry.linkValid===!1,children:Q.jsx(cC,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&Q.jsxs(ar,{tone:`amber`,title:C(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[Q.jsx(gt,{size:9}),C(`encrypted`)]}),t&&Q.jsxs(ar,{gap:4,tone:`danger`,title:ES(C,t),children:[Q.jsx(_w,{}),TS(C,t)]}),Q.jsx(ni,{enabled:k,path:I}),e.cut&&Q.jsxs(Ew,{tone:`accent`,title:C(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[Q.jsx(at,{size:9}),C(`cut`)]}),Q.jsx(c,{children:e.entry.isDirectory?a===void 0?b_(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C):C(`type_count_items`,{type:b_(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),count:a}):C(`type_size`,{type:b_(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),size:ya(e.entry.size)})}),o&&e.entry.linkTarget&&Q.jsxs(tT,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[Q.jsx(m,{size:9}),Q.jsx(`span`,{children:e.entry.linkTarget})]})]})]})});function bC({label:e,items:t,selected:n,showCheckboxes:i,onTogglePaths:a}){let o=U(),s=t.map(e=>e.entry.fullPath),c=s.length>0&&s.every(e=>n.has(e)),l=!c&&s.some(e=>n.has(e));return Q.jsxs(pw,{children:[i&&a&&s.length>0&&Q.jsx(r,{$checked:c,$partial:l,"aria-label":o(c?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),a(s,!c)},title:o(c?`select_none`:`select_all`),type:`button`,children:c?Q.jsx(St,{size:10}):l?Q.jsx(ut,{}):null}),o(e),Q.jsx(va,{children:s.length}),Q.jsx(x,{})]})}function xC({busyPaths:e,groups:t,gridSize:n,counts:i,showTarget:a,searching:o,currentPath:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,textTiles:f,renaming:p,onSelect:m,onToggle:h,onTogglePaths:g,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=U();return Q.jsx(Q.Fragment,{children:t.map(t=>{let E=t.items.map(e=>e.entry.fullPath),D=E.filter(e=>l.has(e)).length,O=E.length>0&&D===E.length,ee=D>0&&!O,A=t.total!==void 0&&t.items.length<t.total;return Q.jsxs(_,{children:[t.headerShown!==!1&&Q.jsxs(mt,{children:[u&&g&&!A&&E.length>0&&Q.jsx(r,{$checked:O,$partial:ee,"aria-label":T(O?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),g(E,!O)},title:T(O?`select_none`:`select_all`),type:`button`,children:O?Q.jsx(St,{size:10}):ee?Q.jsx(ut,{}):null}),T(t.label),Q.jsx(va,{children:t.total??t.items.length}),Q.jsx(x,{})]}),Q.jsx(Et,{$size:n,children:t.items.map(t=>Q.jsx(yC,{busy:dg(e,t.entry.fullPath),current:o&&t.entry.fullPath===s,dim:o&&t.ranges===null,iconSize:k(n),innerRef:c,itemCount:i?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:m,onToggle:h,openOnSingleClick:d,onRenameCancel:w,onRenameChange:S,onRenameCommit:C,renaming:p?.path===t.entry.fullPath?p:null,row:t,selected:l.has(t.entry.fullPath),showCheckboxes:u,showTarget:a,textTiles:f},t.key))})]},t.id)})})}function SC({value:e,onChange:t,onCommit:n,onCancel:r}){let i=J.useRef(null);return J.useEffect(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),Q.jsx(eT,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var CC=J.memo(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:h,innerRef:g,renaming:_,onSelect:v,onToggle:y,onContextMenu:b,onOpen:x,onTagEdit:S,onRenameChange:C,onRenameCommit:w,onRenameCancel:T}){let E=U(),D=f_(),O=e.entry.fullPath,k=J.useRef(null),[ee,A]=J.useState(!1);J.useEffect(()=>{let e=k.current;if(e){if(!(`IntersectionObserver`in window))A(!0);else return fC(e,A,`300px`)}},[]);let j=J.useCallback(e=>{k.current=e,n&&g&&(g.current=e)},[n,g]);return Q.jsxs(mw,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{v(n,O),s&&!t&&x(e.entry,n)},onContextMenu:e=>b(e,O),onDoubleClick:n=>{!s&&!t&&x(e.entry,n)},ref:j,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":O,draggable:!_&&!t,children:[Q.jsxs(hw,{children:[a&&Q.jsx(wr,{$checked:i,onClick:e=>{e.stopPropagation(),y(O)},onDoubleClick:e=>e.stopPropagation(),title:E(i?`deselect`:`select`),type:`button`,children:i&&Q.jsx(St,{size:10})}),e.place&&D.useIcons?Q.jsx(wC,{children:Q.jsx(Sb,{place:e.place,size:c})}):Q.jsx(hC,{entry:e.entry,size:c}),_?Q.jsx(SC,{onCancel:T,onChange:C,onCommit:w,value:_.value}):Q.jsx(gw,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:Q.jsx(cC,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&Q.jsxs(ar,{tone:`amber`,title:E(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[Q.jsx(gt,{size:9}),E(`encrypted`)]}),t&&Q.jsxs(ar,{gap:4,tone:`danger`,title:ES(E,t),children:[Q.jsx(_w,{}),TS(E,t)]}),Q.jsx(ni,{enabled:ee,path:O}),e.git&&Q.jsx(Sw,{code:e.git,title:e.entry.isDirectory?sC(E,e.git):oC(E,e.git)}),e.repository&&Q.jsxs(ar,{tone:`violet`,title:E(`git_repository`),children:[Q.jsx(fi,{size:9}),E(`git`)]}),e.cut&&Q.jsxs(Ew,{tone:`accent`,title:E(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[Q.jsx(at,{size:9}),E(`cut`)]}),o&&e.entry.linkTarget&&Q.jsxs(tT,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[Q.jsx(m,{size:9}),Q.jsx(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>Q.jsx(nT,{children:t.id===`tags`?Q.jsx(rT,{onClick:t=>{t.stopPropagation(),S(e.entry,t.clientX,t.clientY)},title:E(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map((e,t)=>{let n=h?.[e]??`#64748b`;return Q.jsx(iT,{$color:n,$ink:lx(n),children:e},`${e}:${t}`)}):Q.jsx(aT,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?Q.jsx(oT,{children:E(`broken`)}):t.id===`modified`?Q.jsx(e1,{value:e.entry.modified}):t.id===`created`?Q.jsx(e1,{value:e.entry.created}):tC(t.id,e.entry,f,p,E)},t.id))]})}),wC=R.span`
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
`,TC=R.span`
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
`,EC=R.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,ew=R.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,tw=R.span`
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
`,nw=R(wr)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,rw=R(ue)`
    user-select: none;
`,iw=R.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,aw=R.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,ow=R.div`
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
`,sw=R.button`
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
`,cw=R.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,lw=R.div`
    flex: none;
`,uw=R.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,dw=R.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,fw=R.span`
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
`,pw=R(mt)`
    height: ${gS}px;
    margin: 0;
    padding: 0 12px;
    box-sizing: border-box;
    flex-shrink: 0;
`,mw=R.div`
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
`,hw=R.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,gw=R.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function _w(){return Q.jsx(Si,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var vw=R.span`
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
`;function yw(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function bw(e){return`color-mix(in srgb, ${yw(e)} 62%, var(--text-primary))`}function xw(e,t){return`color-mix(in srgb, ${yw(e)} ${t}%, transparent)`}function Sw({code:e,title:t,mark:n=!1}){let r=n?Tw:ww;return Q.jsx(Cw,{$mark:n,title:t,children:rC(e).map(t=>Q.jsx(r,{$tone:iC(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Cw=R.span`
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
`,ww=R.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>xw(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>xw(e,12)};
    color: ${({$tone:e})=>bw(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Tw=R.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>xw(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>xw(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>bw(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Ew=R(ar)`
    opacity: 0.85;
`,eT=R.input`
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
`,tT=R.span`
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
`,nT=R.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,rT=R.button`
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
`,iT=R.span`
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
`,aT=R.span`
    color: var(--text-muted);
    font-size: 11px;
`,oT=R.span`
    color: #fca5a5;
`,sT=R.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,cT=R.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,lT=R.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,uT=R.p`
    font-size: 13px;
    color: var(--text-muted);
`,dT=R.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,fT=R.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    ${wn}
    width: fit-content;
    max-width: min(560px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 22px 20px;
    border-color: rgba(248, 113, 113, 0.28);
    text-align: center;
    cursor: text;
    user-select: text;
`,pT=R.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,mT=R.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,hT=R.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`,gT=50,_T=160;function vT({git:e}){let t=U(),n=J.useRef(null),r=J.useRef(null),i=J.useRef(0),a=J.useRef(!1),[o,s]=J.useState(!1),[c,l]=J.useState(null),[d,f]=J.useState([]),[p,m]=J.useState(!1),[h,g]=J.useState(!1),[_,v]=J.useState(null),y=e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`,b=e.detached?t(`git_detached`):e.branch||t(`git`),x=J.useCallback(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;g(!0),v(null);try{let t=await x1(e,n,gT);if(o!==i.current)return;f(e=>r?t.commits:[...e,...t.commits]),m(t.hasMore)}catch(e){o===i.current&&v(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,g(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),f([]),m(!1),a.current=!1,x(e.root,0,!0))},C=J.useCallback(()=>s(!1),[]),w=J.useCallback(()=>{p&&!a.current&&x(e.root,d.length,!1)},[d.length,e.root,p,x]);vn(n,C,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),J.useEffect(()=>{s(!1)},[e.root]),J.useEffect(()=>{let e=r.current;o&&e&&p&&!h&&e.scrollHeight<=e.clientHeight+4&&w()},[o,d.length,p,h,w]);let T=y===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(y===`synced`?`git_synced`:`git_no_upstream`);return Q.jsxs(Q.Fragment,{children:[Q.jsxs(wT,{$open:o,$state:y,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[b,T,e.changed>0?u(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[Q.jsx(fi,{size:11}),Q.jsx(TT,{children:b}),y===`synced`&&Q.jsx(eE,{$state:`synced`,title:t(`git_synced`),children:Q.jsx(St,{size:9})}),y===`pending`&&Q.jsxs(Q.Fragment,{children:[e.ahead>0&&Q.jsxs(eE,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&Q.jsxs(eE,{$state:`pending`,children:[`↓`,e.behind]})]}),y===`local`&&Q.jsx(ET,{title:t(`git_no_upstream`)}),e.changed>0&&Q.jsx(tE,{children:e.changed})]}),o&&c&&c0.createPortal(Q.jsxs(nE,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[Q.jsxs(rE,{children:[Q.jsxs(gr,{children:[Q.jsx(fi,{size:12}),t(`git`)]}),Q.jsx(lr,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:Q.jsx(pn,{size:10})})]}),Q.jsx(iE,{title:e.root,children:e.root}),Q.jsxs(aE,{children:[Q.jsxs(oE,{title:b,children:[Q.jsx(fi,{size:10}),b]}),e.upstream&&Q.jsxs(sE,{children:[`→ `,e.upstream]}),Q.jsxs(cE,{$state:y,children:[y===`synced`&&Q.jsx(St,{size:9}),T]})]}),e.changed>0&&Q.jsxs(lE,{children:[Q.jsx(uE,{}),u(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),Q.jsxs(dE,{children:[t(`commits`),d.length>0&&Q.jsxs(fE,{children:[d.length,p?`+`:``]})]}),Q.jsxs(pE,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-_T&&w()},ref:r,children:[d.length===0&&!_&&Q.jsx(CE,{children:t(h?`git_loading_commits`:`no_commits_yet`)}),d.map(e=>Q.jsx(yT,{commit:e},e.hash)),h&&d.length>0&&Q.jsx(EE,{children:t(`git_loading_commits`)}),_&&Q.jsxs(wE,{children:[Q.jsx(`span`,{children:_}),Q.jsx(TE,{onClick:()=>void x(e.root,d.length,d.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function yT({commit:e}){let t=(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean),n=t.slice(0,2);return Q.jsxs(mE,{children:[Q.jsxs(hE,{children:[Q.jsx(gE,{title:e.hash,children:e.short}),Q.jsx(_E,{title:e.subject,children:e.subject})]}),Q.jsxs(vE,{children:[Q.jsx(`span`,{children:e.author}),Q.jsx(yE,{children:`·`}),Q.jsx(e1,{value:Date.parse(e.date)}),n.length>0&&Q.jsxs(bE,{children:[n.map(e=>Q.jsx(xE,{title:e,children:e},e)),t.length>n.length&&Q.jsxs(SE,{children:[`+`,t.length-n.length]})]})]})]})}function bT(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function xT(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var ST=`#58c982`,CT=`#e7b341`,wT=R.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?xT(ST,50):xT(CT,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?xT(ST,10):xT(CT,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>bT(e===`synced`?ST:CT)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?xT(ST,70):xT(CT,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,TT=R.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ET=R.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${bT(CT)};
`,eE=R.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>bT(e===`synced`?ST:CT)};
`,tE=R.span`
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
`,nE=R(W)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,rE=R(yi)`
    gap: 10px;
    padding: 10px 12px;
`,iE=R.div`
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
`,aE=R.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,oE=R.span`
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
`,sE=R.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cE=R.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?xT(ST,50):xT(CT,55)};
    background: ${({$state:e})=>e===`synced`?xT(ST,10):xT(CT,12)};
    color: ${({$state:e})=>bT(e===`synced`?ST:CT)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,lE=R.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,uE=R.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,dE=R.div`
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
`,fE=R.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,pE=R(rr)`
    flex: 1;
    padding: 0 6px;
`,mE=R.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,hE=R.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,gE=R.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,_E=R.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vE=R.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,yE=R.span`
    opacity: 0.6;
`,bE=R.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,xE=R.span`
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
`,SE=R.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,CE=R.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,wE=R.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,TE=R.button`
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
`,EE=R.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,eD=1500,tD=40;function nD(){let e=U(),t=J.useRef(null),[n,r]=J.useState(null),[i,a]=J.useState(!1),[o,s]=J.useState(null);J.useEffect(()=>{let e=!0,t=()=>{document.hidden||Ef().then(t=>{e&&r(t)},()=>{e&&r(null)})};t();let n=window.setInterval(t,eD);return document.addEventListener(`visibilitychange`,t),()=>{e=!1,window.clearInterval(n),document.removeEventListener(`visibilitychange`,t)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;J.useEffect(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=J.useCallback(()=>a(!1),[]);return vn(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:Q.jsxs(Q.Fragment,{children:[Q.jsxs(oD,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[Q.jsx(sD,{$busy:f.length>0,children:Q.jsx(oe,{size:11})}),Q.jsx(cD,{children:h>9?`9+`:h})]}),i&&o&&c0.createPortal(Q.jsxs(lD,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[Q.jsxs(yi,{children:[Q.jsxs(gr,{children:[Q.jsx(oe,{size:12}),e(`background_tasks`),Q.jsx(ui,{filled:!0,tone:`count`,children:h})]}),Q.jsx(lr,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:Q.jsx(pn,{size:10})})]}),Q.jsxs(rr,{$gap:`8px`,$padding:`10px 12px 12px`,children:[Q.jsx(rD,{busy:!0,glyph:Q.jsx(mD,{}),label:e(`walking_now`),paths:f,tone:`active`}),Q.jsx(rD,{glyph:Q.jsx(da,{size:11}),label:e(`this_folder_queue`),paths:u}),Q.jsx(rD,{glyph:Q.jsx(da,{size:11}),label:e(`other_folders_queue`),paths:d}),Q.jsx(rD,{glyph:Q.jsx(oe,{size:11}),label:e(`encryption`),paths:l}),m===0&&Q.jsx(rD,{glyph:Q.jsx(j,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&Q.jsx(yD,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function rD({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:Q.jsxs(uD,{children:[Q.jsxs(dD,{children:[Q.jsxs(fD,{$active:r===`active`,children:[n,e]}),Q.jsx(pD,{filled:!0,tone:r===`muted`?`muted`:`count`,children:t.length})]}),t.slice(0,tD).map(e=>Q.jsx(iD,{busy:i,path:e},e)),t.length>tD&&Q.jsxs(vD,{children:[`+`,t.length-tD]})]})}function iD({path:e,busy:t=!1}){let{name:n,parent:r}=function(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}(e);return Q.jsxs(hD,{$busy:t,title:e,children:[Q.jsx(gD,{children:n}),r&&Q.jsx(_D,{children:r})]})}var aD=v`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,oD=R.button`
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
`,sD=R.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,cD=R.span`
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
`,lD=R(W)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
`,uD=R.section`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 9px 10px;
    ${_a}
`,dD=R.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,fD=R(fr)`
    display: flex;
    align-items: center;
    gap: 6px;
    ${({$active:e})=>e&&`color: var(--accent-primary);`}

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,pD=R(ui)`
    margin-left: auto;
`,mD=R.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${aD} 1.35s ease-in-out infinite;
`,hD=R.div`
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
`,gD=R.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_D=R.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vD=R.span`
    padding: 4px 6px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,yD=R.p`
    padding: 18px 10px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,bD={},xD=!1,SD=new Set;async function CD(){let e=await r7(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};bD=t;for(let e of SD)e()}function wD(e){return xD||(xD=!0,CD().catch(()=>void 0),G.on(e=>{e.type===`share.peers`&&CD().catch(()=>void 0)})),SD.add(e),()=>{SD.delete(e)}}var TD=()=>bD;function ED(){return J.useSyncExternalStore(wD,TD)}var eO=[];function tO(){return J.useSyncExternalStore(au,iu,iu)?.sshConnections??eO}var nO={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},rO=`yafm://`,iO={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function aO(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)&&!t.startsWith(`yafm://ssh/`)}function oO(e){return`${rO}${e===`home`?`overview`:e}`}function sO(e){return aO(e)?iO[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function cO(e){let t=e.trim();if(t.length===0)return null;if(!aO(t))return t;let n=iO[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?oO(n):null}function lO({location:e,size:n=13}){switch(sO(e)){case`home`:return Q.jsx(eo,{size:n});case`settings`:return Q.jsx(bi,{size:n});case`recycle`:return Q.jsx(t,{size:n});case`gallery`:return Q.jsx(da,{size:n});default:return A(e)?Q.jsx(dn,{size:n}):ai(e)?Q.jsx(nt,{size:n}):Q.jsx(da,{size:n})}}function uO(e){return ga(e)}function dO(){let e=U(),t=ED(),n=tO();return r=>{let i=sO(r);return i?e(nO[i]):it(r,t)??se(r,n)??uO(r)}}var fO=null,pO=!1,mO=Promise.resolve();function hO(e,t){return G.available?(fO={visible:e,state:t},pO?mO:(pO=!0,mO=(async()=>{try{for(;fO;){let e=fO;fO=null;try{await G.request(`tray.sync`,e)}catch{}}}finally{pO=!1}})())):Promise.resolve()}function gO(){return mO}async function _O(){if(!G.available)return null;try{let e=await G.request(`tray.visible`);return typeof e?.ok==`boolean`?e.ok:null}catch{return null}}async function vO(){G.available&&await G.request(`tray.ready`)}function yO(e){return G.available?G.on(t=>{let n=t;n.type===`tray.state`&&n.data!==null&&typeof n.data==`object`&&e(n.data)}):()=>void 0}async function bO(e){G.available&&await G.request(`tray.action`,e)}async function xO(e){G.available&&await G.request(`tray.resize`,{height:e})}function SO({destination:e,count:t,extractable:n=!0,inPlace:r,inPlaceAvailable:i=!1,nested:a,onCancel:o,onExtract:s}){let c=U(),l=J.useRef(null),[u,d]=J.useState(e),f=n&&i,[p,m]=J.useState(f&&r),[h,g]=J.useState(n&&a);av({onCancel:o,initialFocus:l,stopOtherKeys:!1}),J.useEffect(()=>{l.current?.select()},[]);let _=u.trim(),v=()=>{n&&_.length!==0&&s({destination:_,deleteAfter:f&&p,inPlace:f&&p,nested:n&&h})};return c0.createPortal(Q.jsx(tv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:Q.jsxs(CO,{role:`dialog`,"aria-modal":`true`,children:[Q.jsx(rv,{children:c(`extract_archive`)}),t>1&&Q.jsx(ik,{children:c(`the_destination_is_used_for_every_selected_archive`)}),Q.jsxs(wO,{children:[Q.jsx(TO,{children:c(`destination`)}),Q.jsxs(EO,{children:[Q.jsx(ek,{onChange:e=>d(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),v())},ref:l,spellCheck:!1,value:u}),Q.jsx(ok,{onClick:()=>void p1(_).then(e=>{e&&d(e)}),type:`button`,children:c(`choose_folder`)})]})]}),f&&Q.jsxs(tk,{children:[Q.jsx(`input`,{checked:p,onChange:e=>m(e.target.checked),type:`checkbox`}),Q.jsxs(nk,{children:[Q.jsx(`span`,{children:c(`free_the_archive_s_space_while_extracting`)}),Q.jsx(rk,{children:c(`the_archive_is_removed_and_only_zip_and_plain_tar_on_the_same_drive_can_give_its_space_up_while_extracting_anything_else_is_extracted_and_then_deleted`)})]})]}),n&&Q.jsxs(tk,{children:[Q.jsx(`input`,{checked:h,onChange:e=>g(e.target.checked),type:`checkbox`}),Q.jsxs(nk,{children:[Q.jsx(`span`,{children:c(`also_unpack_the_archives_inside`)}),Q.jsx(rk,{children:c(`unpacks_the_archives_that_came_out_of_this_one_each_into_a_folder_beside_itself_one_level_only`)})]})]}),Q.jsxs(ak,{children:[Q.jsx(ok,{onClick:o,type:`button`,children:c(`cancel`)}),Q.jsx(sk,{disabled:!n||_.length===0,onClick:v,type:`button`,children:c(`extract`)})]})]})}),document.body)}var CO=R(nv)`
    width: min(520px, 100%);
    padding: 18px;
`,wO=R.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,TO=R.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,EO=R.div`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 8px;
`,ek=R(un)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,tk=R.label`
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
`,nk=R.span`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
`,rk=R.span`
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,ik=R.p`
    margin: 0 0 12px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,ak=R(iv)`
    margin-top: 18px;
`,ok=R(nr)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,sk=R(xn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function ck({settings:e,theme:t,bounds:n=null}){let r=e?.backgroundSource??null,i=r?.startsWith(`url:`)?r.slice(4):_e(r)?r:null,a=r?.startsWith(`file:`)?r.slice(5):null,o=lc(a),s=r?.startsWith(`builtin:`)?Tn(r,t):i??o,c=i===null?a===null?r!==null&&si(r):tt(a):tt(i.split(/[?#]/)[0]);if(!r||!s)return null;let l=e?.backgroundBlur??uu().backgroundBlur,u=e?.backgroundSaturation??uu().backgroundSaturation,d=e?.backgroundBrightness??uu().backgroundBrightness;return Q.jsx(br,{blur:l,bounds:n,brightness:d,saturation:u,url:s,video:c})}function lk({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=U(),s=J.useRef(null),[c,l]=J.useState(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return av({onCancel:i,initialFocus:s}),J.useEffect(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),c0.createPortal(Q.jsx(tv,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:Q.jsxs(pk,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsx(rv,{children:o(`protected_folder`)}),Q.jsx(mk,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),Q.jsx(hk,{children:t.map(e=>Q.jsxs(gk,{children:[Q.jsx(_k,{children:e.path}),Q.jsx(vk,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),Q.jsx(yk,{children:uk(o,u,r??!1)}),Q.jsx(bk,{children:dk(o,u)}),Q.jsx(xk,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),Q.jsxs(iv,{children:[Q.jsx(nr,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),Q.jsx(Sk,{disabled:c>0,onClick:a,type:`button`,children:c>0?fk(o,u,c):fk(o,u,0)})]})]})}),document.body)}function uk(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function dk(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function fk(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var pk=R(nv)`
    width: min(560px, 100%);
`,mk=R.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,hk=R.div`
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
`,gk=R.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,_k=R.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,vk=R.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,yk=R.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,bk=R.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,xk=R.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Sk=R(na)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function Ck(){let e=U(),[t,n]=J.useState(null),r=J.useRef(null),i=J.useRef(null);J.useEffect(()=>(_1(e=>new Promise(t=>{r.current=t,n(e)})),()=>_1(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return av({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:c0.createPortal(Q.jsx(tv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:Q.jsxs(wk,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsx(rv,{children:e(`notice`)}),Q.jsx(Tk,{children:t}),Q.jsx(iv,{children:Q.jsx(nr,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var wk=R(nv)`
    width: min(440px, 100%);
`,Tk=R.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function Ek({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=U(),a=J.useRef(null),o=J.useRef(null),[s,c]=J.useState(null);return J.useLayoutEffect(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),J.useLayoutEffect(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),J.useEffect(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),Q.jsxs(Q.Fragment,{children:[Q.jsx(`span`,{ref:a,style:{display:`none`}}),s&&c0.createPortal(Q.jsxs(eA,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(db).map(n=>Q.jsx(tA,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:db[n](16)},n)),Q.jsx(tA,{onClick:async()=>{let e=await m1(xi);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:Q.jsx(no,{size:13})}),r&&Q.jsx(tA,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:Q.jsx(pn,{size:12})})]}),document.body)]})}var eA=R.div`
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
    ${ba}
    transform-origin: top left;
`,tA=R.button`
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
`,nA=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function rA({request:e}){let t=U(),n=J.useRef(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=J.useState(`general`),[s,c]=J.useState(e.items[0]),[l,u]=J.useState(s.name),[d,f]=J.useState(fA(s,`ReadOnly`)),[p,m]=J.useState(fA(s,`Hidden`)),[h,g]=J.useState(fA(s,`Archive`)),[_,v]=J.useState(s.unixModeValue??0),[y,b]=J.useState(!1),[x,S]=J.useState(null),[C,w]=J.useState(null),[T,E]=J.useState(!1),D=J.useRef(!1),[O,k]=J.useState(null),[ee,A]=J.useState(0),[j,M]=J.useState(``),[te,N]=J.useState([]),[ne,re]=J.useState({}),[ie,P]=J.useState(!1),[ae,oe]=J.useState(!1),[se,F]=J.useState(!1),ce=J.useRef(!1),I=r&&!s.error,le=r&&!s.directory&&!s.error,L=I&&l.trim()!==s.name,ue=I&&i&&(d!==fA(s,`ReadOnly`)||p!==fA(s,`Hidden`)||!s.directory&&h!==fA(s,`Archive`)),de=I&&!i&&_!==(s.unixModeValue??0),fe=I&&!i&&(de||ie&&s.directory),pe=O!==null&&!function(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}(te,O.tags),me=O!==null&&ee!==O.rating,he=O!==null&&j!==(O.comment??``),ge=O!==null&&!function(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}(ne,O.colors),_e=pe||me||he||ge,ve=L||ue||fe||_e,ye=e=>{c(e),u(e.name),f(fA(e,`ReadOnly`)),m(fA(e,`Hidden`)),g(fA(e,`Archive`)),v(e.unixModeValue??0)},be=async()=>{if(!ve||y)return!0;b(!0),S(null);try{let e=s.path;if(L){let n=await sh(e,l.trim());if(!n.ok)return S(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(ue||fe){let n=await _m({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?h:void 0,unixMode:i?void 0:_,recursive:!i&&s.directory?ie:void 0});if(!n.ok)return S(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(ye(n.info),e=n.info.path)}if(_e){if(!await ym({path:e,tags:pe?te:void 0,rating:me?ee:void 0,comment:he?j:void 0,colors:ge?ne:void 0}))return S(t(`could_not_change_the_properties`)),!1;k({tags:[...te],rating:ee,comment:j.length>0?j:null,editable:!0,allTags:(O?.allTags??[]).map(e=>({...e,color:ne[e.name]??e.color})),colors:{...ne}})}if(L&&!ue&&!de){let t=await hm(e);t&&ye(t)}return!0}finally{b(!1)}},xe=()=>mm(),Se=async()=>{await be()&&xe()};J.useEffect(()=>{a===`hashes`&&!D.current&&le&&(D.current=!0,E(!0),gm(s.path).then(e=>w(e),()=>w({items:[]})).finally(()=>E(!1)))},[a,le,s.path]),J.useEffect(()=>{a===`details`&&!ce.current&&r&&(ce.current=!0,vm(s.path).then(e=>{e&&(k(e),A(e.rating),M(e.comment??``),N(e.tags),re(e.colors))},()=>void 0))},[a,r,s.path]);let R=async()=>{let e=await hm(s.path);e&&ye(e)},Ce=async e=>{if(F(!1),!I)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=ga(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Cu(n,r,i)?(c(e=>({...e,iconSource:i})),ds()):S(t(`could_not_change_the_properties`))};return av({onCancel:mm,initialFocus:n}),c0.createPortal(Q.jsx(tv,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&xe()},children:Q.jsxs(mA,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[Q.jsx(hA,{children:r?Q.jsxs(Q.Fragment,{children:[Q.jsx(_A,{disabled:!I,onClick:()=>F(e=>!e),title:I?t(`change_icon`):void 0,type:`button`,children:Q.jsx(dA,{info:s})}),se&&Q.jsx(Ek,{allowDefault:!0,onClose:()=>F(!1),onPick:e=>void Ce(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),Q.jsxs(vA,{children:[Q.jsx(bA,{"aria-label":t(`name`),disabled:!I,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Se()},spellCheck:!1,value:l}),Q.jsx(xA,{children:b_(s.name,s.directory,s.linkTarget,t)})]})]}):Q.jsxs(Q.Fragment,{children:[Q.jsx(_A,{children:Q.jsx(da,{size:30})}),Q.jsxs(vA,{children:[Q.jsx(yA,{children:t(`count_items`,{count:e.items.length})}),Q.jsx(xA,{children:t(`selection`)})]})]})}),Q.jsx(SA,{}),r&&Q.jsxs(CA,{role:`tablist`,children:[Q.jsx(wA,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),Q.jsx(wA,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),le&&Q.jsx(wA,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&Q.jsx(wA,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),Q.jsxs(TA,{children:[r?s.error?Q.jsx(gM,{children:s.error}):a===`general`?Q.jsx(iA,{info:s,readOnly:d,hidden:p,archive:h,windows:i,editable:I,onRefresh:()=>void R(),onReadOnly:f,onHidden:m,onArchive:g}):a===`details`?Q.jsx(aA,{info:s,editable:I&&O!==null,allTags:O?.allTags??[],tags:te,colors:ne,rating:ee,comment:j,onTags:N,onColors:re,onRating:A,onComment:M}):a===`hashes`?Q.jsx(oA,{hashes:C,hashing:T}):Q.jsx(sA,{info:s,mode:_,recursive:ie,advanced:ae,onAdvanced:oe,onRecursive:P,onChange:v}):Q.jsx(fM,{children:e.items.map(e=>Q.jsxs(pM,{children:[Q.jsx(mM,{title:e.path,children:e.name}),Q.jsx(hM,{children:e.error?e.error:e.directory?t(`folder`):ya(e.size)})]},e.path))}),x&&Q.jsx(gM,{children:x})]}),Q.jsx(SA,{}),Q.jsxs(_M,{children:[i&&Q.jsx(yM,{onClick:()=>void hh(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),Q.jsx(vM,{}),Q.jsx(bM,{disabled:y,onClick:()=>void Se(),ref:n,type:`button`,children:t(`ok`)}),Q.jsx(bM,{disabled:y,onClick:xe,type:`button`,children:t(`cancel`)}),Q.jsx(bM,{disabled:y||!ve,onClick:()=>void be(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function iA({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:l}){let u=U(),d=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),f=Math.max(0,e.volumeTotal-e.volumeFree),p=e.volumeTotal>0?f/e.volumeTotal:0;return Q.jsxs(ej,{children:[Q.jsxs(tj,{children:[Q.jsx(nj,{children:u(`general`)}),Q.jsx(rj,{onClick:o,title:u(`refresh`),type:`button`,children:Q.jsx(Ct,{size:12})})]}),Q.jsxs(EA,{children:[Q.jsx(lA,{label:u(`type`),value:b_(e.name,e.directory,e.linkTarget,u)}),Q.jsx(lA,{label:u(`location`),value:d,wrap:!0}),Q.jsx(lA,{label:u(`size`),value:e.size>0?u(`bytes_in_parentheses`,{size:ya(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&Q.jsx(lA,{label:u(`items`),value:u(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&Q.jsx(lA,{label:u(`size_on_disk`),value:ya(e.sizeOnDisk)}),e.fileSystem&&Q.jsx(lA,{label:u(`filesystem`),value:e.fileSystem}),e.mountPoint&&Q.jsx(lA,{label:u(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&Q.jsx(lA,{label:u(`mount_source`),value:e.mountSource,wrap:!0}),i?Q.jsx(lA,{label:u(`attributes`),value:Q.jsxs(tM,{children:[Q.jsx(uA,{checked:t,disabled:!a,label:u(`read_only`),onChange:s}),Q.jsx(uA,{checked:n,disabled:!a,label:u(`hidden`),onChange:c}),!e.directory&&Q.jsx(uA,{checked:r,disabled:!a,label:u(`archive`),onChange:l})]})}):Q.jsx(lA,{label:u(`attributes`),value:e.attributes.map(e=>pA(u,e)).join(`, `)||`—`}),Q.jsx(lA,{label:u(`created`),value:Q.jsx(cA,{value:e.created})}),Q.jsx(lA,{label:u(`modified`),value:Q.jsx(cA,{value:e.modified})}),Q.jsx(lA,{label:u(`accessed`),value:Q.jsx(cA,{value:e.accessed})})]}),e.volumeTotal>0&&Q.jsxs(aj,{children:[Q.jsxs(oj,{children:[Q.jsx(`span`,{children:u(`free_space`)}),Q.jsxs(`span`,{children:[ya(e.volumeFree),` / `,ya(e.volumeTotal)]})]}),Q.jsx(pi,{height:6,radius:3,ratio:Math.round(p*100)/100,tone:tn(p),track:`var(--bg-input)`}),Q.jsxs(sj,{children:[Math.round((1-p)*100),`%`]})]})]})}function aA({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=U(),[f,p]=J.useState(``),[m,h]=J.useState(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return Q.jsxs(ej,{children:[Q.jsx(tj,{children:Q.jsx(nj,{children:d(`details`)})}),Q.jsxs(EA,{children:[Q.jsx(lA,{label:d(`type`),value:b_(e.name,e.directory,e.linkTarget,d)}),Q.jsx(lA,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&Q.jsx(lA,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&Q.jsx(lA,{label:d(`permissions`),value:Q.jsx(rM,{children:e.unixMode})})]}),Q.jsxs(cj,{children:[Q.jsx(lj,{children:d(`tags`)}),_.length>0&&Q.jsx(dj,{children:_.map(e=>{let n=g(e),i=r.includes(e);return Q.jsxs(fj,{children:[Q.jsx(h8,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),Q.jsxs(pj,{$color:n,$ink:lx(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&Q.jsx(St,{size:10}),Q.jsx(`span`,{children:e})]})]},e)})}),Q.jsxs(uj,{children:[Q.jsx(h8,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),Q.jsx(mj,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),Q.jsxs(hj,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[Q.jsx(no,{size:11}),d(`add`)]})]})]}),Q.jsxs(cj,{children:[Q.jsx(lj,{children:d(`rating`)}),Q.jsx(gj,{children:[1,2,3,4,5].map(e=>Q.jsx(_j,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:Q.jsx(wi,{size:16})},e))})]}),Q.jsxs(cj,{children:[Q.jsx(lj,{children:d(`comment`)}),Q.jsx(vj,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function oA({hashes:e,hashing:t}){let n=U(),[r,i]=J.useState(``);if(t||!e)return Q.jsxs(iM,{children:[n(`calculating`),`…`]});if(e.error)return Q.jsx(gM,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return Q.jsxs(`div`,{children:[Q.jsx(EA,{children:a.map(e=>Q.jsx(lA,{label:e.name,value:Q.jsxs(aM,{children:[Q.jsx(oM,{children:e.value}),Q.jsx(sM,{onClick:()=>void t0(e.value),title:n(`copy`),type:`button`,children:Q.jsx(an,{size:11})})]}),wrap:!0},e.name))}),Q.jsxs(cM,{children:[Q.jsx(lM,{children:n(`paste_a_hash_to_compare`)}),Q.jsx(uM,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&Q.jsx(dM,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function sA({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=U(),c=J.useMemo(()=>nA.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>nA.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=nA.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return Q.jsxs(ej,{children:[Q.jsx(tj,{children:Q.jsx(nj,{children:s(`permissions`)})}),Q.jsxs(EA,{children:[Q.jsx(lA,{label:s(`permissions`),value:Q.jsx(rM,{children:c})}),e.owner&&Q.jsx(lA,{label:s(`owner`),value:e.owner}),e.group&&Q.jsx(lA,{label:s(`group`),value:e.group})]}),Q.jsxs(cj,{children:[Q.jsx(lj,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>Q.jsxs(yj,{children:[Q.jsx(bj,{children:s(e)}),Q.jsx(xj,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>Q.jsx(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),Q.jsxs(cj,{children:[Q.jsxs(Sj,{onClick:()=>i(!r),type:`button`,children:[Q.jsx(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&Q.jsxs(Cj,{children:[Q.jsx(Tj,{}),Q.jsx(Tj,{children:s(`read`)}),Q.jsx(Tj,{children:s(`write`)}),Q.jsx(Tj,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>Q.jsxs(wj,{children:[Q.jsx(Tj,{children:s(e)}),nA.filter(t=>t.group===e).map(e=>Q.jsx(Tj,{children:Q.jsx(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&Q.jsx(cj,{children:Q.jsx(uA,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function cA({value:e}){let t=J.useSyncExternalStore(T_,E_),n=C(e),r=we(e,t);return Q.jsxs(`span`,{children:[n,r!==n&&Q.jsxs(ij,{children:[` · `,r]})]})}function lA({label:e,value:t,wrap:n=!1}){return Q.jsxs(Q.Fragment,{children:[Q.jsx(Ej,{children:e}),Q.jsx(eM,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function uA({checked:e,disabled:t=!1,label:n,onChange:r}){return Q.jsxs(nM,{$disabled:t,children:[Q.jsx(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function dA({info:e}){let t=e.iconSource,n=bs(t?.startsWith(`file:`)?t.slice(5):null),r=vs(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?Q.jsx(v_,{name:t.slice(5),size:30}):n?Q.jsx(gA,{alt:``,src:n}):r?Q.jsx(gA,{alt:``,src:r}):e.directory?Q.jsx(da,{size:30}):Q.jsx(ci,{size:30})}function fA(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function pA(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var mA=R(nv)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,hA=R.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,gA=R.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,_A=R.button`    display: grid;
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
`,vA=R.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,yA=R.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bA=R(e)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,xA=R.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,SA=R.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,CA=R.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,wA=R.button`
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
`,TA=R.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,EA=R.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,ej=R.div`
    display: flex;
    flex-direction: column;
`,tj=R.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,nj=R.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,rj=R.button`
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
`,ij=R.span`
    color: var(--text-muted);
`,aj=R.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,oj=R.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,sj=R.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,cj=R.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,lj=R.div`
    color: var(--text-muted);
    font-size: 11px;
`,uj=R.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,dj=R.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,fj=R.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,pj=R.button`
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
`,mj=R(e)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,hj=R(aa)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,gj=R.div`
    display: flex;
    gap: 2px;
`,_j=R.button`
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
`,vj=R.textarea`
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
`,yj=R.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,bj=R.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,xj=R.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Sj=R.button`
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
`,Cj=R.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,wj=R.div`
    display: contents;
`,Tj=R.div`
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
`,Ej=R.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,eM=R.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,tM=R.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,nM=R.label`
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
`,rM=R.span`
    font-family: var(--font-mono);
`,iM=R.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,aM=R.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,oM=R.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,sM=R.button`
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
`,cM=R.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,lM=R.span`
    color: var(--text-muted);
    font-size: 11px;
`,uM=R(e)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,dM=R.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,fM=R.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,pM=R.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,mM=R.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hM=R.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,gM=R.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,_M=R(iv)`
    align-items: center;
    padding: 10px 14px;
`,vM=R.div`
    flex: 1;
`,yM=R.button`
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
`,bM=R(nr)`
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
`,xM=`yafm.conflicts.last`;function SM(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function CM({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=U(),c=(r?SM(u1(xM)):null)??SM(n),[l,u]=J.useState(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=J.useRef(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return av({onCancel:()=>i(null),initialFocus:d}),c0.createPortal(Q.jsx(tv,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:Q.jsxs(TM,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[Q.jsxs(EM,{children:[Q.jsx(eN,{children:a??s(`copy_conflicts`)}),Q.jsx(tN,{children:o??Q.jsxs(Q.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&Q.jsxs(sN,{children:[Q.jsx(cN,{children:s(`apply_to_all`)}),Q.jsx(_N,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),Q.jsx(_N,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),Q.jsx(_N,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),Q.jsx(nN,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return Q.jsxs(rN,{children:[Q.jsxs(iN,{children:[Q.jsxs(aN,{title:e.source,children:[Q.jsx(wM,{directory:e.directory,path:e.source}),Q.jsx(lN,{children:e.name})]}),Q.jsx(oN,{children:`→`}),Q.jsxs(aN,{title:e.destination,children:[Q.jsx(wM,{directory:e.directory,path:e.destination}),Q.jsx(lN,{children:e.name})]}),e.samePath?Q.jsx(dN,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?Q.jsx(uN,{$older:!1,$newer:!1}):Q.jsx(uN,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),Q.jsxs(fN,{children:[Q.jsx(`span`,{}),Q.jsx(pN,{children:s(`source`)}),Q.jsx(pN,{children:s(`destination`)}),Q.jsxs(mN,{children:[s(`modified`),n&&Q.jsxs(Q.Fragment,{children:[` · `,s(`same_time`)]})]}),Q.jsx(hN,{$new:a,children:C(e.sourceModified)}),Q.jsx(hN,{$new:i,children:e.targetModified>0?C(e.targetModified):`—`}),Q.jsxs(mN,{children:[s(`created`),r&&Q.jsxs(Q.Fragment,{children:[` · `,s(`same_time`)]})]}),Q.jsx(hN,{$new:o,children:C(e.sourceCreated)}),Q.jsx(hN,{$new:c,children:e.targetCreated>0?C(e.targetCreated):`—`}),!e.directory&&Q.jsxs(Q.Fragment,{children:[Q.jsx(mN,{children:s(`size`)}),Q.jsx(hN,{$new:e.sourceSize>e.targetSize,children:ya(e.sourceSize)}),Q.jsx(hN,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?ya(e.targetSize):`—`})]})]}),Q.jsxs(gN,{children:[Q.jsx(_N,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),Q.jsx(_N,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),Q.jsx(_N,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&Q.jsxs(vN,{children:[Q.jsx(yN,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),Q.jsx(bN,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&Q.jsx(dN,{children:s(`replace_the_whole_folder`)})]},e.source)})}),Q.jsxs(xN,{children:[Q.jsx(SN,{}),Q.jsx(CN,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),Q.jsx(wN,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];d1(xM,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function wM({path:e,directory:t}){let n=vs(e??null,t);return n?Q.jsx(`img`,{alt:``,height:22,src:n,width:22}):t?Q.jsx(da,{size:22}):Q.jsx(ci,{size:22})}var TM=R(nv)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,EM=R.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,eN=R.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,tN=R.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,nN=R.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,rN=R.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,iN=R.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,aN=R.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,oN=R.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,sN=R.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,cN=R.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,lN=R.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,uN=R.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,dN=R.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,fN=R.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,pN=R.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,mN=R.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,hN=R.span`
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
`,gN=R.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,_N=R.button`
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
`,vN=R.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,yN=R(e)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,bN=R(aa)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,xN=R(iv)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,SN=R.div`
    flex: 1;
`,CN=R(nr)`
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
`,wN=R(CN)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function TN(){let e=U(),[t,n]=J.useState(null);J.useEffect(()=>dr(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&G.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return Q.jsx(Tv,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function EN(){let e=U(),[t,n]=J.useState(null),[r,i]=J.useState(``),[a,o]=J.useState([]),s=J.useRef(null),c=J.useRef(null),l=J.useRef(0);J.useEffect(()=>(v1((e,t)=>new Promise(r=>{let a=++l.current;s.current=r,i(``),o([]),n({archive:e,wrong:t}),So().then(e=>{l.current===a&&o(e.passwords)},()=>void 0)})),()=>v1(null)),[]);let u=e=>{l.current++;let t=s.current;s.current=null,n(null),o([]),t?.(e)};if(av({onCancel:()=>u(null),initialFocus:c,open:t!==null,stopOtherKeys:!1}),!t)return null;let d=()=>{r.length>0&&u(r)};return c0.createPortal(Q.jsx(tv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&u(null)},children:Q.jsxs(eP,{role:`dialog`,"aria-modal":`true`,children:[Q.jsx(rv,{children:e(`archive_password`)}),Q.jsx(tP,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),Q.jsx(nP,{title:t.archive,children:t.archive}),Q.jsx(rP,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),d()):e.key===`Escape`&&(e.preventDefault(),u(null))},ref:c,spellCheck:!1,type:`password`,value:r}),a.length>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(iP,{children:e(`saved_passwords_click_to_fill`)}),Q.jsx(aP,{children:a.map(t=>Q.jsxs(oP,{"aria-label":e(`fill_saved_password`),onClick:()=>{i(t.password),c.current?.focus()},title:t.password,type:`button`,children:[Q.jsx(gt,{size:11}),Q.jsxs(sP,{children:[Q.jsx(cP,{children:Array.from(t.password)[0]??``}),Q.jsx(lP,{children:`•`.repeat(8)})]})]},t.password))})]}),Q.jsxs(uP,{children:[Q.jsx(nr,{onClick:()=>u(null),type:`button`,children:e(`cancel`)}),Q.jsx(xn,{disabled:r.length===0,onClick:d,type:`button`,children:e(`ok`)})]})]})}),document.body)}var eP=R(nv)`
    width: min(430px, 100%);
`,tP=R.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,nP=R.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rP=R(un)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,iP=R.div`
    margin: 12px 0 6px;
    color: var(--text-muted);
    font-size: 10px;
`,aP=R.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 112px;
    overflow: auto;
`,oP=R.button`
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
`,sP=R.span`
    display: inline-flex;
    align-items: baseline;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,cP=R.span`
    color: var(--text-primary);
`,lP=R.span`
    color: var(--text-muted);
    letter-spacing: 0.08em;
`,uP=R(iv)`
    margin-top: 16px;
`,dP=null,fP=null;function pP(e){dP=e}function mP(e){fP=e}function hP(e){return dP?dP(e):Promise.resolve(null)}function gP(e){return fP?fP(e):Promise.resolve(!1)}function _P(e){let t=e.host?.trim()??``,n=e.username?.trim()??``;return`${n?`${n}@${t}`:t}${e.port&&e.port!==22?`:${e.port}`:``}`}function vP(e){return e.name?.trim()||_P(e)}var yP={authentication_failed:`Authentication failed. Check the username and password and try again.`,invalid_passphrase:`The passphrase did not unlock the private key. Try again.`,host_key_changed_message:`The host key for {host}:{port} has changed.
New key ({algorithm}): {fingerprint}
Previously trusted: {expected}
Forget the saved host key from the connection menu before connecting again.`,ssh_key_error:`The private key file could not be read: {error}`,ssh_public_key_selected:`That is a public key (.pub). Choose the matching private key without the .pub extension; the public key belongs on the server in ~/.ssh/authorized_keys.`,ssh_system_failed:`System SSH could not connect: {error}`,ssh_connection_failed:`Could not connect to the SSH server: {error}`,ssh_connection_not_found:`That SSH connection no longer exists.`,ssh_unavailable:`SSH connections need the desktop app.`,ssh_invalid_connection:`The SSH connection settings are not valid: {error}`},bP=((e,t)=>function(e,t){return t?e.replace(/\{(\w+)\}/g,(e,n)=>t[n]===void 0?e:String(t[n])):e}(yP[e]??e,t));async function xP(e,t=bP){let n=t,r=function(e){let t=e.name?.trim(),n=_P(e);return t?`${t} (${n})`:n}(e),i=e.auth===`key`;if(e.client===`system`){try{let t=await x7(e.id,{});if(t.ok)return t.location??null;await $(n(`ssh_system_failed`,{error:t.error?.trim()||t.errorCode||`unknown error`}))}catch(e){await $(n(`ssh_system_failed`,{error:e instanceof Error?e.message:String(e)}))}return null}let a,o,s,c,l=!1,u;for(;;){let t={},d;i?o!==void 0&&(t.passphrase=o):a!==void 0&&(t.password=a),l&&u&&(t.trustHostKey=!0,t.hostKeyFingerprint=u);try{d=await x7(e.id,t)}catch(e){return await $(n(`ssh_connection_failed`,{error:e instanceof Error?e.message:String(e)})),null}if(d.ok)return d.location??null;let f=d.errorCode??``;switch(f){case`password_required`:{let e=await hP({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`auth_failed`:{if(i)return await $(n(`authentication_failed`)),null;a=void 0,s=n(`authentication_failed`);let e=await hP({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`passphrase_required`:{let e=await hP({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`invalid_passphrase`:{o=void 0,c=n(`invalid_passphrase`);let e=await hP({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`host_key_unknown`:{let t=d.hostKeyAlgorithm??``,n=d.hostKeyFingerprint??``;if(!await gP({connectionLabel:r,host:e.host,port:e.port,algorithm:t,fingerprint:n}))return null;l=!0,u=n;break}case`host_key_changed`:return await $(n(`host_key_changed_message`,{host:e.host,port:e.port,algorithm:d.hostKeyAlgorithm??``,fingerprint:d.hostKeyFingerprint??``,expected:d.expectedHostKeyFingerprint??``})),null;case`key_error`:return await $(n(`ssh_key_error`,{error:d.error?.trim()||f})),null;case`public_key_selected`:return await $(n(`ssh_public_key_selected`)),null;case`connection_failed`:return await $(n(`ssh_connection_failed`,{error:d.error?.trim()||f})),null;case`not_found`:return await $(n(`ssh_connection_not_found`)),null;case`unavailable`:return await $(n(`ssh_unavailable`)),null;case`invalid`:return await $(n(`ssh_invalid_connection`,{error:d.error?.trim()||f})),null;default:return await $(d.error?.trim()||n(`ssh_connection_failed`,{error:f})),null}}}function SP(){let e=U(),[t,n]=J.useState(null),[r,i]=J.useState(null),[a,o]=J.useState(``),s=J.useRef(null),c=J.useRef(null),l=J.useRef(null),u=J.useRef(null);J.useEffect(()=>(pP(e=>new Promise(t=>{s.current=t,o(``),n(e)})),mP(e=>new Promise(t=>{c.current=t,i(e)})),()=>{pP(null),mP(null)}),[]);let d=e=>{let t=s.current;s.current=null,n(null),o(``),t?.(e)},f=e=>{let t=c.current;c.current=null,i(null),t?.(e)};if(av({onCancel:()=>d(null),initialFocus:l,open:t!==null,stopOtherKeys:!1}),av({onCancel:()=>f(!1),initialFocus:u,open:r!==null}),t){let n=()=>{a.length>0&&d(a)},r=t.kind===`password`;return c0.createPortal(Q.jsx(tv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&d(null)},children:Q.jsxs(CP,{role:`dialog`,"aria-modal":`true`,children:[Q.jsx(rv,{children:e(r?`password_prompt`:`passphrase_prompt`)}),Q.jsx(wP,{$error:!!t.error,children:t.error??e(r?`password_prompt_message`:`passphrase_prompt_message`)}),Q.jsx(TP,{title:t.connectionLabel,children:t.connectionLabel}),Q.jsx(EP,{onChange:e=>o(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),d(null))},ref:l,spellCheck:!1,type:`password`,value:a}),Q.jsxs(iF,{children:[Q.jsx(nr,{onClick:()=>d(null),type:`button`,children:e(`cancel`)}),Q.jsx(xn,{disabled:a.length===0,onClick:n,type:`button`,children:e(`ok`)})]})]})}),document.body)}return r?c0.createPortal(Q.jsx(tv,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&f(!1)},children:Q.jsxs(CP,{role:`dialog`,"aria-modal":`true`,children:[Q.jsx(rv,{children:e(`host_key_title`)}),Q.jsx(wP,{children:e(`host_key_message`,{host:r.host,port:r.port})}),Q.jsx(TP,{title:r.connectionLabel,children:r.connectionLabel}),Q.jsxs(eF,{children:[Q.jsx(tF,{children:e(`host_key_algorithm`)}),Q.jsx(nF,{children:r.algorithm}),Q.jsx(tF,{children:e(`host_key_fingerprint`)}),Q.jsx(rF,{children:r.fingerprint})]}),Q.jsxs(iF,{children:[Q.jsx(nr,{onClick:()=>f(!1),type:`button`,children:e(`cancel`)}),Q.jsx(xn,{onClick:()=>f(!0),ref:u,type:`button`,children:e(`trust_and_connect`)})]})]})}),document.body):null}var CP=R(nv)`
    width: min(460px, 100%);
`,wP=R.p`
    margin: 0 0 8px;
    color: ${({$error:e})=>e?`#fca5a5`:`var(--text-secondary)`};
    font-size: 12px;
    line-height: 1.55;
`,TP=R.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,EP=R(un)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,eF=R.div`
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
`,tF=R.span`
    color: var(--text-muted);
`,nF=R.span`
    color: var(--text-primary);
    font-family: var(--font-mono);
    overflow-wrap: anywhere;
`,rF=R(nF)`
    font-size: 10px;
    line-height: 1.5;
`,iF=R(iv)`
    margin-top: 16px;
`;function aF({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=U(),v=J.useRef(null),y=c??_(`search_this_folder`);J.useEffect(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return Q.jsxs(oF,{children:[Q.jsx(te,{}),Q.jsx(sF,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&Q.jsxs(Q.Fragment,{children:[Q.jsx(cF,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&Q.jsx(lF,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:Q.jsx(St,{size:12})}),Q.jsx(lF,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:Q.jsx(nn,{size:12})}),Q.jsx(lF,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:Q.jsx(nn,{size:12})})]}),Q.jsx(uF,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),Q.jsx(uF,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&Q.jsx(dF,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?Q.jsx(er,{size:12}):Q.jsx(ra,{size:12})}),Q.jsx(lF,{onClick:h,title:_(`close_search_esc`),type:`button`,children:Q.jsx(pn,{size:12})})]})}var oF=R.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${wn}
    color: var(--text-muted);
    ${Te}
`,sF=R.input`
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
`,cF=R.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,lF=R.button`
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
`,uF=R.button`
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
`,dF=R(uF)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function fF(e,t,n,r){if(t<=0||n<=0)return 10;let i=e.right-12,a=e.bottom-10,o=i-t,s=a-n,c=10;for(let t of r)t.right<=t.left||t.bottom<=t.top||o<t.right&&i>t.left&&s<t.bottom&&a>t.top&&(c=Math.max(c,e.bottom-t.top+8));return c}function pF(){let[e,t]=J.useState(!1),[n,r]=J.useState(!1);return J.useEffect(()=>{if(!G.available)return;let e=!1;bp().then(n=>{e||t(n.rounded===!0)},()=>void 0);let n=G.on(e=>{let t=e;t.type===`window.state`&&typeof t.data?.maximized==`boolean`&&r(t.data.maximized)});return()=>{e=!0,n()}},[]),J.useEffect(()=>{document.documentElement.classList.toggle(`window-rounded`,e)},[e]),e&&!n}function mF({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=U(),s=f_(),[c,l]=J.useState(!1),[u,d]=J.useState(``),[f,p]=J.useState([]),[m,h]=J.useState(0),[g,_]=J.useState(null),[v,y]=J.useState(null),b=ED(),x=tO(),S=J.useRef(null),C=J.useRef(null),w=J.useRef(0),T=rn(e),E=T?b[`${T.deviceId}/${T.shareId}`]??null:null,D=le(e),O=D?x.find(e=>e.id===D.connectionId)?.name??null:null;J.useEffect(()=>{c||d(_F(e))},[e,c]),J.useEffect(()=>{r&&r!==w.current&&(w.current=r,d(_F(e)),l(!0))},[r,e]),J.useEffect(()=>{c&&S.current?.select()},[c]),J.useEffect(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let k=()=>{d(_F(e)),l(!0)},ee=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};J.useEffect(()=>{if(!c){p([]);return}let e=bF(u);if(!e){p([]);return}let t=new AbortController,n=window.setTimeout(()=>{Sd(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));p(i),h(0)},()=>{t.signal.aborted||p([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[u,c]);let j=(e,t=!1)=>{l(!1),i(e.path,t)};if(J.useLayoutEffect(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return Q.jsxs(EF,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[Q.jsxs(rI,{children:[Q.jsx(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${_F(t.path)}/`)}else e.key===`Enter`?f.length>0?j(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):ee(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),Q.jsx(H,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:Q.jsx(pn,{size:12})}),Q.jsx(H,{$apply:!0,onClick:ee,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:Q.jsx(St,{size:14})})]}),f.length>0&&g&&c0.createPortal(Q.jsx(eI,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>Q.jsxs(tI,{$active:t===m,onClick:t=>j(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[Q.jsx(xx,{isDirectory:!0,name:e.name,path:e.path,size:14}),Q.jsx(nI,{children:e.name})]},e.path))}),document.body)]});let M=t?[{label:t,path:e,icon:n}]:hF(e,E)??gF(e,O)??yF(e,s.places);return Q.jsxs(Q.Fragment,{children:[Q.jsx(xF,{onClick:k,title:o(`click_to_type_a_path`),children:M.map((t,n)=>Q.jsxs(SF,{$last:n===M.length-1,children:[n>0&&Q.jsx(wF,{children:Q.jsx(nn,{size:9})}),Q.jsxs(TF,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a&&!A(t.path)?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?Q.jsx(CF,{children:Q.jsx(Sb,{place:t.place,size:13})}):t.icon&&Q.jsx(CF,{children:t.icon}),t.label]})]},t.path))}),v&&Q.jsx(l0,{items:[{label:o(`open`),icon:Q.jsx(ae,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:Q.jsx(no,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:Q.jsx(an,{size:14}),separatorBefore:!0,onSelect:()=>void t0(v.path)},...!aO(v.path)&&!A(v.path)?[{label:o(`properties`),icon:Q.jsx(bi,{size:14}),onSelect:()=>void mh([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function hF(e,t){let n=rn(e);if(!n)return null;let r=fn(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:Q.jsx(bt,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function gF(e,t){let n=le(e);if(!n)return null;let r=Ti(n.connectionId),i=[{label:t??n.connectionId,path:r,icon:Q.jsx(dn,{size:13})}],a=n.path.split(`/`).filter(Boolean);for(let e=0;e<a.length;e++){let t=`/${a.slice(0,e+1).join(`/`)}`;i.push({label:a[e],path:Ti(n.connectionId,t)})}return i}function _F(e){return ro(e)===`\\`?e.replace(/\\/g,`/`):e}function vF(e){let t=ro(e),n=t===`/`?e.split(`/`).filter(e=>e.length>0):e.split(/[\\/]/).filter(e=>e.length>0),r=[];if(t===`/`){let t=e.startsWith(`/`);t&&r.push({label:`/`,path:`/`});let i=t?`/`:``;for(let e of n)i=i===`/`?`/${e}`:i.length===0?e:`${i}/${e}`,r.push({label:e,path:i});return r}let i=``;return n.forEach((e,t)=>{i=t===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`,r.push({label:e,path:i})}),r}function yF(e,t){let n=vF(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>N(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function bF(e){if(aO(e)||cn(e)||A(e))return null;let t=ro(e)===`/`?e.lastIndexOf(`/`):Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var xF=R.div`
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
`,SF=R.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,CF=R.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,wF=R.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,TF=R.button`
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
`,EF=R.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,eI=R.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${wn}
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
`,tI=R.button`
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
`,nI=R.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rI=R(rt)`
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
`,iI={quick:{title:`quick_access`,addOrder:0,defaultOrder:0,defaultView:`grid`,addable:!0,defaultPinned:!0},recent:{title:`recent`,addOrder:1,defaultOrder:2,addable:!0,defaultPinned:!0},frequent:{title:`frequent`,addOrder:2,defaultOrder:1,addable:!0,defaultPinned:!0},drives:{title:`drives`,addLabel:`this_pc`,addOrder:3,defaultOrder:3,addable:!0,defaultPinned:!0},folder:{title:`folder_2`,addOrder:6,addable:!0,defaultPinned:!1,selfFramed:!0,resizable:!0},share:{title:`shared`,addOrder:4,defaultOrder:8,addable:!0,defaultPinned:!1},favorites:{title:`favorites`,addOrder:5,defaultOrder:9,addable:!0,defaultPinned:!1},network:{title:`network`,addOrder:7,defaultOrder:4,addable:!0,defaultPinned:!1},cloud:{title:`cloud`,addOrder:8,defaultOrder:5,addable:!0,defaultPinned:!1},wsl:{title:`wsl`,addOrder:9,defaultOrder:6,platforms:[`windows`],addable:!0,defaultPinned:!1},ssh:{title:`ssh`,addOrder:10,defaultOrder:7,addable:!0,defaultPinned:!1}},aI=iI;function oI(e){return aI[e]??aI.folder}var sI=Object.keys(iI),cI=sI.filter(e=>aI[e].defaultOrder!==void 0).sort((e,t)=>(aI[e].defaultOrder??0)-(aI[t].defaultOrder??0));Object.fromEntries(sI.map(e=>[e,aI[e].title]));var lI=cI.filter(e=>aI[e].defaultPinned),uI=sI.filter(e=>aI[e].addable).sort((e,t)=>(aI[e].addOrder??2**53-1)-(aI[t].addOrder??2**53-1));function dI(e,t){let n=aI[e].platforms;if(!n||t===void 0)return!0;let r=t.toLowerCase();return n.some(e=>e===r)}function fI(e){return sI.filter(t=>dI(t,e))}function pI(e){return cI.filter(t=>dI(t,e))}var mI=[`quick`,`recent`,`frequent`,`drives`,`folder`,`share`,`favorites`];function hI(e,t,n){let r=pI(n),i=function(e){let t=e&&e.length>0?e:mI;return new Set(t.map(e=>mb(e)))}(t),a=r.filter(e=>!i.has(e));if(a.length===0)return[...e];let o=[...e],s=new Set(o.map(e=>mb(e))),c=new Map(r.map((e,t)=>[e,t]));for(let e of a){if(s.has(e))continue;let t=c.get(e)??r.length,n=o.findIndex(e=>{let n=c.get(mb(e));return n!==void 0&&n>t});o.splice(n<0?o.length:n,0,e),s.add(e)}return o}function gI(e,t=``,n){let r=e?.overviewPanels,i=e?.overviewHidden??[],a=r==null?pI(n):hI(r,e?.overviewPanelCatalog,n),o=[...new Set(a)].filter(e=>!i.includes(e)&&function(e){return e.startsWith(`folder:`)||pb(e)?!0:sI.some(t=>t!==`folder`&&(e===t||e.startsWith(`${t}:`)))}(e)&&dI(mb(e),n)),s=e?.overviewTitles??{},c=e?.overviewViews??{},l=e?.overviewIcons??{},u=e?.overviewPinned??function(e){return lI.filter(t=>dI(t,e))}(n);return o.map(n=>{let r=mb(n),i=oI(r);return{id:n,kind:r,path:r===`folder`?pb(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:s[n]??function(e,t){return pb(e)?`home`:t===`folder`?ga(e.slice(7))||e:`${oI(t).title}${function(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}(e)}`}(n,r),view:c[n]===`grid`?`grid`:c[n]===`list`?`list`:i.defaultView??`list`,icon:l[n],pinned:u.includes(n)}})}var _I={onedrive:`OneDrive`,"google-drive":`Google Drive`,dropbox:`Dropbox`,icloud:`iCloud Drive`,nextcloud:`Nextcloud`,owncloud:`ownCloud`,pcloud:`pCloud`,mega:`MEGA`,box:`Box`,wsl:`WSL`,smb:`SMB`,nfs:`NFS`,ssh:`SSH`,webdav:`WebDAV`,afp:`AFP`,seafile:`Seafile`,"synology-drive":`Synology Drive`,"proton-drive":`Proton Drive`,filen:`Filen`,kdrive:`kDrive`,jottacloud:`Jottacloud`,"yandex-disk":`Yandex Disk`,koofr:`Koofr`};function vI(e){return!e.kind||e.kind===`volume`}function yI(e){return e.provider&&_I[e.provider]?_I[e.provider]:e.format?e.format.toUpperCase():e.kind===`wsl`?`WSL`:e.kind===`cloud`?`Cloud`:e.kind===`network`?`Network`:``}function bI({drive:e,size:t=18}){return e.kind===`cloud`?Q.jsx(Ei,{size:t}):e.kind===`wsl`?Q.jsx(dn,{size:t}):e.kind===`network`?Q.jsx(bt,{size:t}):Q.jsx(Sr,{size:t})}function xI({value:e,onChange:t,onCommit:n,onCancel:r,maxLength:i=120}){let a=U();return Q.jsxs(SI,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[Q.jsx(`input`,{autoFocus:!0,maxLength:i,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&r()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),Q.jsx(CI,{onClick:r,title:a(`cancel`),type:`button`,children:Q.jsx(pn,{size:11})}),Q.jsx(CI,{$apply:!0,onClick:n,title:a(`rename_volume`),type:`button`,children:Q.jsx(St,{size:12})})]})}var SI=R.span`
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
`,CI=R.button`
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
`,wI=J.createContext(null);function TI(){let e=J.useContext(wI);if(!e)throw Error(`Overview panel components must be rendered inside OverviewView.`);return e}var EI=R.button`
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
`,eL=R.button`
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
`,tL=R.div`
    position: relative;
    display: inline-flex;
`,nL=R.div`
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
`,rL=R.button`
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
`,iL=R.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,aL=R.section`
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
`,oL=R.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    /* Headers without a trailing action are shorter than one with a clear/open button, which
       would move their panel bodies a few pixels up. Keep every head one height so each row's
       panel cards start on the same line. */
    min-height: 26px;
`,sL=R.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,cL=R.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,lL=R.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,uL=R.input`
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
`,dL=R.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,fL=R.div`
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
`,pL=R.span`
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
`,mL=R.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,hL=R.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,gL=R.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,_L=R.button`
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
`,vL=R.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,yL=R.button`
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
`,bL=R.span`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,xL=R.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,SL=R.span`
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
`,CL=R.span`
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
`,wL=R(hL)`
    color: inherit;
    opacity: 0.8;
`,TL=R.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,EL=R.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,eR=R.button`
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
`,tR=R.button`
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
`,nR=R.button`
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
`,rR=R.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`;function iR({editing:e=!1,renaming:t=!1}={}){return!e&&!t}function aR(e,t){let n=t.local??!0,r=[{label:e(`open`),icon:Q.jsx(ae,{size:14}),onSelect:t.onOpen}];return t.onOpenInNewTab&&r.push({label:e(`open_in_new_tab`),icon:Q.jsx(no,{size:14}),onSelect:t.onOpenInNewTab}),n&&(r.push({label:e(`copy_as_path`),icon:Q.jsx(an,{size:14}),separatorBefore:!0,onSelect:()=>void t0(t.path)}),t.isDirectory&&r.push({label:e(`open_in_terminal`),icon:Q.jsx(dn,{size:14}),onSelect:()=>void vh(t.path)}),t.favorite&&r.push({label:e(t.favorite.active?`remove_from_favorites`:`add_to_favorites`),icon:t.favorite.active?Q.jsx(ha,{size:14}):Q.jsx(gn,{size:14}),onSelect:t.favorite.onSelect})),t.remove&&r.push({label:e(t.remove.label),icon:Q.jsx(pn,{size:14}),onSelect:t.remove.onSelect}),n&&r.push({label:e(t.platform===`windows`?`show_in_explorer`:`show_in_file_manager`),icon:Q.jsx(da,{size:14}),separatorBefore:!0,onSelect:()=>void Ch(t.path)},{label:e(`properties`),icon:Q.jsx(bi,{size:14}),onSelect:()=>void mh([t.path])}),r}var oR=R(f)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,sR=R(wr)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,cR=R(ue)`
    user-select: none;
`;function lR({path:e,mode:t,iconSize:n,gridSize:i,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:l,showCheckboxes:u,visibilityVersion:d}){let f=U(),[p,m]=J.useState(null),[h,g]=J.useState(()=>new Set),v=J.useRef(null),y=f_();J.useEffect(()=>{e&&(m(null),xd(e).then(m,()=>m(null)))},[e,d]),J.useEffect(()=>{if(G.available)return dr(`fs.changed`,t=>{typeof t?.path==`string`&&N(t.path,e)&&xd(e,!1,!1,0,void 0,void 0,!0).then(m,()=>void 0)})},[e]),J.useEffect(()=>g(new Set),[e]);let b=J.useMemo(()=>p?f9(p.entries,d9,e=>e):[],[p]),S=J.useMemo(()=>b.flatMap(e=>e.items.map(e=>e.fullPath)),[b]);if(J.useEffect(()=>l?.([...h]),[h,l]),!p)return Q.jsx(rR,{children:f(`reading`)});let C=S.length>0&&h.size>=S.length,w=h.size>0&&!C,T=Math.max(34,n+14),E=(e,t)=>{let n=e.ctrlKey||e.metaKey;g(r=>{if(e.shiftKey&&v.current!==null){let e=S.indexOf(v.current),i=S.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(S[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),v.current=t,e}return v.current=t,new Set([t])})},D=e=>{v.current=e,g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=(e,t)=>{g(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},ee=()=>{C?g(new Set):(v.current=S[0]??null,g(new Set(S)))},A=(e,t)=>{t.isDirectory?a(t.fullPath,Sg(e)):s?s(t.fullPath):dd(t.fullPath)},j=e=>{let t=b_(e.name,e.isDirectory,null,f);if(!e.isDirectory)return f(`type_size`,{type:t,size:ya(e.size)});let n=p.counts[e.name];return n===void 0?t:f(`type_count_items`,{type:t,count:n})},M=e=>{let t=p_(y,e.fullPath),n=h.has(e.fullPath);return Q.jsxs(re,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:n,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>E(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>A(t,e),title:e.name,children:[u&&Q.jsx(sR,{$checked:n,onClick:t=>{t.stopPropagation(),D(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:f(n?`deselect`:`select`),type:`button`,children:n&&Q.jsx(St,{size:10})}),Q.jsx(q,{children:Q.jsx(ot,{children:t&&y.useIcons?Q.jsx(Sb,{place:t,size:k(i)}):Q.jsx(xx,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:k(i)})})}),Q.jsxs(cR,{children:[Q.jsx(V,{children:t?.name||e.name}),Q.jsx(c,{children:j(e)})]})]},e.fullPath)},te=e=>{let t=p_(y,e.fullPath),r=h.has(e.fullPath);return Q.jsxs(_L,{as:`div`,$height:T,$selected:r,"data-path":e.fullPath,onClick:t=>E(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>A(t,e),title:e.name,children:[u&&Q.jsx(wr,{$checked:r,onClick:t=>{t.stopPropagation(),D(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:f(r?`deselect`:`select`),type:`button`,children:r&&Q.jsx(St,{size:10})}),t&&y.useIcons?Q.jsx(Sb,{place:t,size:n}):Q.jsx(xx,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:n}),Q.jsxs(vL,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(hL,{children:j(e)})]})]},e.fullPath)};return Q.jsx(oR,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||g(new Set)},children:p.entries.length===0?Q.jsx(rR,{children:f(`this_folder_is_empty`)}):Q.jsxs(Q.Fragment,{children:[u&&Q.jsxs(Se,{children:[Q.jsx(r,{$checked:C,$partial:w,"aria-label":f(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),ee()},title:f(C?`select_none`:`select_all`),type:`button`,children:C?Q.jsx(St,{size:10}):w?Q.jsx(ut,{}):null}),Q.jsx(`span`,{children:f(C?`select_none`:`select_all`)})]}),b.map(e=>{let n=e.items.map(e=>e.fullPath),a=n.filter(e=>h.has(e)).length,o=n.length>0&&a===n.length;return Q.jsxs(_,{children:[Q.jsxs(mt,{children:[u&&Q.jsx(r,{$checked:o,$partial:a>0&&!o,"aria-label":f(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),O(n,!o)},title:f(o?`select_none`:`select_all`),type:`button`,children:o?Q.jsx(St,{size:10}):a>0?Q.jsx(ut,{}):null}),f(e.label),Q.jsx(va,{children:e.items.length}),Q.jsx(x,{})]}),t===`grid`?Q.jsx(Et,{$size:i,children:e.items.map(M)}):Q.jsx(gL,{children:e.items.map(te)})]},e.id)})]})})}var uR=R.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,dR=R.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,fR=R.input`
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
`,pR=R.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${_a}
`,mR=R.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,hR=R.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gR=R(ui)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,_R=R.button`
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
`;function vR({panel:e}){let t=U(),{drives:n,selectedPath:r,pickCard:i,onOpen:a,openCardMenu:o}=TI(),s=e.kind,c=n.filter(e=>e.kind===s);return c.length===0?Q.jsx(rR,{children:t(s===`network`?`no_network_locations_are_available`:s===`cloud`?`no_cloud_locations_are_available`:`no_wsl_distributions_are_available`)}):e.view===`grid`?Q.jsx(dL,{children:c.map(e=>Q.jsx(fL,{$plain:!1,$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,Sg(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,children:Q.jsxs(SL,{children:[Q.jsx(pL,{children:Q.jsx(bI,{drive:e,size:18})}),Q.jsxs(mL,{children:[Q.jsx(`strong`,{children:Cn(e)}),Q.jsx(wL,{children:yI(e)})]})]})},e.name))}):Q.jsx(gL,{children:c.map(e=>Q.jsx(_L,{$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,Sg(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,type:`button`,children:Q.jsxs(SL,{children:[Q.jsx(bI,{drive:e,size:18}),Q.jsxs(vL,{children:[Q.jsx(`strong`,{children:Cn(e)}),Q.jsx(wL,{children:yI(e)})]})]})},e.name))})}function yR(e){try{let e=globalThis.crypto?.randomUUID?.();if(e)return e}catch{}return`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function bR(e){return e.trim().toLowerCase().endsWith(`.pub`)}function xR(e){let t=e.trim().replace(/[\\/]+$/,``);return t.split(/[\\/]/).filter(Boolean).at(-1)??t}function SR(e){let t=e.trim().replace(/[\\/]+$/,``);return/^[a-zA-Z]:[\\/]/.test(t)||t.startsWith(`\\\\`)||t.startsWith(`//`)?t.replace(/\//g,`\\`).toLowerCase():t}function CR(e,t,n){let r=new Set(n.map(e=>e.id)),i=new Map(t.filter(e=>!r.has(e.id)).map(e=>[e.id,e.path]));if(i.size===0)return null;let a=!1,o=e.map(e=>!e.keyId||!i.has(e.keyId)?e:(a=!0,{...e,keyId:null,keyPath:i.get(e.keyId)??e.keyPath}));return a?o:null}var wR=[{value:`password`,label:`authentication_password`},{value:`key`,label:`authentication_private_key`}],TR=[{value:`builtin`,label:`ssh_client_builtin`},{value:`system`,label:`ssh_client_system`}];function ER({connection:e,keys:t,onSaveKeys:n,onCancel:r,onSave:i}){let a=U(),o=J.useRef(null),s=J.useRef(e?.id??yR(`ssh`)),c=`__legacy__`,[l,u]=J.useState(e?.name??``),[d,f]=J.useState(e?.host??``),[p,m]=J.useState(String(e?.port??22)),[h,g]=J.useState(e?.username??``),[_,v]=J.useState(e?.client===`system`?`system`:`builtin`),[y,b]=J.useState(e?.auth===`key`?`key`:`password`),[x,S]=J.useState(()=>e?.keyId??(e?.keyPath?c:``)),[C,w]=J.useState(()=>[...t]),[T,E]=J.useState(e?.defaultPath??``),[D,O]=J.useState(!1),[k,ee]=J.useState(!1),A=t.map(e=>`${e.id} ${e.name} ${e.path}`).join(``);J.useEffect(()=>{w([...t])},[A]),av({onCancel:()=>{D||r()},initialFocus:o,stopOtherKeys:!1});let j=d.trim(),M=h.trim(),te=p.trim(),N=/^\d+$/.test(te)?Number(te):NaN,ne=Number.isInteger(N)&&N>=1&&N<=65535,re=_===`system`,ie=C.find(e=>e.id===x),P=!re&&y===`key`&&x.length>0&&x!==c&&!ie,ae=x===c&&!!e?.keyPath,oe=ie?.path??(ae?e?.keyPath??``:``),se=!re&&y===`key`&&bR(oe),F=j.length>0&&(re||M.length>0)&&ne&&!se&&!P&&!k&&!D,ce=async()=>{if(!F)return;let t=T.trim(),n={id:s.current,name:l.trim()||(M?`${M}@${j}`:j),host:j,port:N,username:M,auth:y,keyPath:y===`key`&&ae&&e?.keyPath?.trim()||null,keyId:y===`key`&&ie?ie.id:null,defaultPath:t||null,client:_};O(!0);try{await i(n)}catch{}finally{O(!1)}},I=e=>{e.key===`Enter`&&(e.preventDefault(),ce())},le=async()=>{let r=await m1();if(!r)return;if(bR(r)){await $(a(`ssh_public_key_selected`));return}let i=r.trim(),o=SR(i),s=C.find(e=>SR(e.path)===o);if(s){S(s.id);return}let l={id:yR(`key`),name:xR(i),path:i},u=[...C,l];w(u),S(l.id),ee(!0);try{await n(u)}catch{w([...t]),S(e?.keyId??(e?.keyPath?c:``))}finally{ee(!1)}},L=[{value:``,label:a(`ssh_key_automatic`)},...e?.keyPath&&!e.keyId?[{value:c,label:xR(e.keyPath),title:e.keyPath}]:[],...P?[{value:x,label:a(`ssh_key_missing`)}]:[],...C.map(e=>({value:e.id,label:e.name||xR(e.path),title:e.path}))];return c0.createPortal(Q.jsx(tv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!D&&r()},children:Q.jsxs(ez,{"aria-modal":`true`,role:`dialog`,children:[Q.jsx(tz,{children:a(e?`edit_connection`:`add_connection`)}),Q.jsxs(nz,{children:[Q.jsx(rz,{children:a(`name`)}),Q.jsx(iz,{onChange:e=>u(e.target.value),onKeyDown:I,value:l})]}),Q.jsxs(nz,{children:[Q.jsx(rz,{children:a(`ssh_client`)}),Q.jsx(on,{onChange:e=>v(e===`system`?`system`:`builtin`),options:TR.map(e=>({value:e.value,label:a(e.label)})),value:_,width:236,zIndex:3700})]}),re&&Q.jsx(cz,{children:a(`ssh_system_help`)}),Q.jsxs(nz,{children:[Q.jsx(rz,{children:a(`host`)}),Q.jsx(iz,{onChange:e=>f(e.target.value),onKeyDown:I,ref:o,spellCheck:!1,value:d})]}),Q.jsxs(nz,{children:[Q.jsx(rz,{children:a(`port`)}),Q.jsx(az,{inputMode:`numeric`,onChange:e=>m(e.target.value),onKeyDown:I,value:p})]}),!ne&&Q.jsx(sz,{children:a(`port_invalid`)}),Q.jsxs(nz,{children:[Q.jsx(rz,{children:a(`username`)}),Q.jsx(iz,{onChange:e=>g(e.target.value),onKeyDown:I,spellCheck:!1,value:h})]}),!re&&Q.jsxs(nz,{children:[Q.jsx(rz,{children:a(`authentication`)}),Q.jsx(on,{onChange:e=>b(e===`key`?`key`:`password`),options:wR.map(e=>({value:e.value,label:a(e.label)})),value:y,width:236,zIndex:3700})]}),!re&&y===`key`&&Q.jsxs(Q.Fragment,{children:[Q.jsxs(nz,{children:[Q.jsx(rz,{children:a(`private_key_path`)}),Q.jsxs(oz,{children:[Q.jsx(on,{onChange:e=>S(e),options:L,value:x,width:236,zIndex:3700}),Q.jsx(dz,{disabled:k,onClick:()=>void le(),type:`button`,children:a(`add_key`)})]})]}),se?Q.jsx(sz,{children:a(`ssh_public_key_selected`)}):P?Q.jsx(sz,{children:a(`ssh_key_missing`)}):ie?Q.jsx(cz,{children:ie.path}):ae?Q.jsx(cz,{children:a(`ssh_existing_key_path`,{path:e?.keyPath??``})}):Q.jsx(cz,{children:a(`private_key_help`)})]}),Q.jsxs(nz,{children:[Q.jsx(rz,{children:a(`default_remote_folder`)}),Q.jsx(iz,{onChange:e=>E(e.target.value),onKeyDown:I,placeholder:a(`default_remote_folder_hint`),spellCheck:!1,value:T})]}),Q.jsxs(lz,{children:[Q.jsx(uz,{disabled:D,onClick:r,type:`button`,children:a(`cancel`)}),Q.jsx(fz,{disabled:!F,onClick:()=>void ce(),type:`button`,children:a(`save`)})]})]})}),document.body)}var ez=R(nv)`
    width: min(510px, 100%);
    padding: 18px;
`,tz=R(rv)`
    margin: 0 0 18px;
`,nz=R.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,rz=R.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,iz=R(e)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,az=R(iz)`
    flex: 0 0 110px;
`,oz=R.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 0;
`,sz=R.div`
    margin: -8px 0 12px 124px;
    color: #fca5a5;
    font-size: 10px;
    line-height: 1.45;
`,cz=R.div`
    margin: -8px 0 12px 124px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.45;
`,lz=R(iv)`
    margin-top: 20px;
`,uz=R(nr)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,dz=R(uz)`
    flex-shrink: 0;
`,fz=R(xn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,pz=R(mL)`
    flex: 1;
    overflow: hidden;

    strong {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`,mz=R(yL)`
    width: 100%;
`,hz=R.div`
    margin-top: 8px;
`,gz=R.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    margin-left: auto;
`,_z=R.button`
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
`,vz=R(ui)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$state:e})=>e===`connected`?`rgba(var(--accent-rgb), 0.14)`:e===`busy`?`rgba(251, 191, 36, 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$state:e})=>e===`connected`?`var(--accent-primary)`:e===`busy`?`#fcd34d`:`var(--text-muted)`};
`;function yz({keys:e,onCancel:t,onSave:n}){let r=U(),i=J.useRef(null),[a,o]=J.useState(()=>e.map(e=>({...e}))),[s,c]=J.useState(!1);av({onCancel:()=>{s||t()},initialFocus:i,stopOtherKeys:!1});let l=async()=>{let e=await m1();if(!e)return;if(bR(e)){await $(r(`ssh_public_key_selected`));return}let t=e.trim(),n=SR(t);a.some(e=>SR(e.path)===n)||o(e=>[...e,{id:yR(`key`),name:xR(t),path:t}])},u=(e,t)=>{o(n=>n.map(n=>n.id===e?{...n,name:t}:n))},d=e=>{o(t=>t.filter(t=>t.id!==e))},f=async()=>{if(!s){c(!0);try{await n(a.map(e=>({...e,name:e.name.trim()||xR(e.path)})))}catch{}finally{c(!1)}}};return c0.createPortal(Q.jsx(tv,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!s&&t()},children:Q.jsxs(bz,{"aria-modal":`true`,role:`dialog`,children:[Q.jsx(xz,{children:r(`manage_ssh_keys`)}),Q.jsx(Sz,{children:r(`ssh_keys_note`)}),a.length===0?Q.jsx(Cz,{children:r(`no_ssh_keys_yet`)}):Q.jsx(wz,{children:a.map(e=>Q.jsxs(Tz,{children:[Q.jsx(Ez,{"aria-label":r(`name`),onChange:t=>u(e.id,t.target.value),spellCheck:!1,value:e.name}),Q.jsx(eB,{title:e.path,children:e.path}),Q.jsx(tB,{onClick:()=>d(e.id),title:r(`remove`),type:`button`,children:Q.jsx(pn,{size:10})})]},e.id))}),Q.jsx(nB,{children:Q.jsxs(nr,{onClick:()=>void l(),type:`button`,children:[Q.jsx(no,{size:12}),r(`add_key`)]})}),Q.jsxs(rB,{children:[Q.jsx(iB,{disabled:s,onClick:t,type:`button`,children:r(`cancel`)}),Q.jsx(aB,{disabled:s,onClick:()=>void f(),ref:i,type:`button`,children:r(`save`)})]})]})}),document.body)}var bz=R(nv)`
    width: min(580px, 100%);
    padding: 18px;
`,xz=R(rv)`
    margin: 0 0 8px;
`,Sz=R.p`
    margin: 0 0 14px;
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Cz=R.p`
    margin: 0 0 6px;
    padding: 14px 12px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    color: var(--text-secondary);
    font-size: 11px;
    line-height: 1.5;
`,wz=R.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-height: 260px;
    overflow-y: auto;
`,Tz=R.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Ez=R(e)`
    flex: 0 0 150px;
    height: 28px;
    padding: 0 7px;
    font-size: 11px;
`,eB=R.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tB=R.button`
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
`,nB=R.div`
    margin-top: 10px;
`,rB=R(iv)`
    margin-top: 16px;
`,iB=R(nr)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;
`,aB=R(xn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;
`,oB=J.createContext(null);function sB(){let e=J.useContext(oB);if(!e)throw Error(`Sidebar panel components must be rendered inside Sidebar.`);return e}var cB=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function lB(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{cB(t)&&e(t)}}}function uB(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}var dB=R.aside`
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

    &:not(:hover):not(:focus-within) ${()=>bB} {
        display: none;
    }

    &:hover ${()=>yB},
    &:focus-within ${()=>yB} {
        opacity: 1;
    }
`,fB=R.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,pB=R(fB)`
    margin-top: auto;
`,mB=R.div`
    display: flex;
    flex-direction: column;
`,hB=R.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${dB}:hover ${mB}:hover > &,
    ${dB}:focus-within ${mB}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,gB=R.div`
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
`,_B=R.button`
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
`,vB=R.span`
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
`,yB=R.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bB=R.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,xB=R.span`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,SB=R.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,CB=R.span`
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
`,wB=R(yB)`
    flex: 1;
`,TB=R.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,EB=R.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,eV=R.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    opacity: 0.85;
    transition: color 130ms ease;
`,tV=R(bB)`
    color: inherit;
    opacity: 0.78;
`;function nV({children:e}){return Q.jsx(_B,{as:`div`,$active:!1,children:Q.jsx(yB,{children:e})})}function rV({path:e,name:t,isDirectory:n=!1,active:r=!1,trackActive:i=!1,label:a,icon:o,title:s,onActivate:c,onPathMenu:l}){let u=f_(),d=p_(u,e),f=o??(d&&u.useIcons?Q.jsx(Sb,{place:d}):Q.jsx(xx,{isDirectory:n,name:t,path:e,size:18}));return Q.jsxs(_B,{$active:r,"data-sidebar-active":i&&r?`true`:void 0,onClick:c,...lB(l),title:s??e,type:`button`,children:[f,Q.jsx(yB,{children:a??(d?.name||t)})]})}function iV({drive:e,active:t,trackActive:n=!1,showUsage:r=!1,onActivate:i,onPathMenu:a}){let o=vI(e),s=o&&e.totalSize>0?1-e.freeSpace/e.totalSize:0,c=Math.round(Math.min(Math.max(s,0),1)*100),l=tn(s),u=r&&o;return Q.jsxs(_B,{$active:t,"data-sidebar-active":n&&t?`true`:void 0,onClick:i,...lB(a),title:e.name,type:`button`,children:[u&&Q.jsx(xB,{"aria-hidden":`true`,children:Q.jsx(SB,{style:{width:`${c}%`,background:l}})}),Q.jsxs(CB,{children:[Q.jsx(bI,{drive:e}),Q.jsxs(wB,{children:[Q.jsxs(TB,{children:[Q.jsx(EB,{children:Cn(e)}),u&&Q.jsxs(eV,{$ink:xt(s),children:[c,`%`]})]}),Q.jsx(tV,{children:u?`${ya(e.freeSpace)} free`:yI(e)})]})]})]})}var aV=10,oV=40;function sV({panel:e}){let{drives:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=sB();return Q.jsx(Q.Fragment,{children:t.filter(t=>t.kind===e.kind).map(e=>Q.jsx(iV,{drive:e,active:r&&N(n,e.name),trackActive:!0,onActivate:t=>i(e.name,Sg(t)),onPathMenu:t=>a(t,e.name,!0,{favorite:!1,onOpen:()=>i(e.name,!1),onOpenInNewTab:()=>i(e.name,!0)})},e.name))})}var cV={quick:{icon:da,overviewBody:function({panel:e}){let t=U(),{places:n,editing:r,settings:i,selectedPath:a,readOnly:o,pickCard:s,onOpen:c,openCardMenu:l,setIconEditor:u,isPlaceIconOpen:d,setPlaceIcon:f,placeRename:p,setPlaceRename:m,renamePlaceName:h,placeDrop:g,addPlace:_,removePlace:v}=TI(),y=hb(e,n,i),b=(n,r)=>l(n,r,!0,o?void 0:[{label:t(`remove_from_quick_access`),icon:Q.jsx(pn,{size:14}),onSelect:()=>void v(e,r)}]);return!r&&y.length===0?Q.jsx(rR,{children:t(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?Q.jsxs(dL,{children:[y.map(n=>Q.jsxs(fL,{$plain:r,$selected:a===n.path,...g(e,n.path),onClick:e=>{!r&&!s(n.path,!0)&&c(n.path,Sg(e))},onDoubleClick:()=>!r&&c(n.path,!1),onContextMenu:e=>iR({editing:r})&&b(e,n.path),title:n.path,children:[r&&Q.jsx(tR,{onClick:t=>{t.stopPropagation(),v(e,n.path)},title:t(`remove_from_quick_access`),type:`button`,children:Q.jsx(pn,{size:11})}),Q.jsxs(EL,{children:[r?Q.jsx(eR,{onClick:e=>{e.stopPropagation(),u(d(n.path)?null:{kind:`place`,id:n.path})},onPointerDown:e=>e.stopPropagation(),title:t(`change_icon`),type:`button`,children:Q.jsx(pL,{children:Q.jsx(Sb,{place:n})})}):Q.jsx(pL,{children:Q.jsx(Sb,{place:n})}),d(n.path)&&Q.jsx(Ek,{onPick:e=>void f(n.path,e),value:i?.placeIcons?.[n.path]??n.icon})]}),Q.jsxs(mL,{children:[p?.path===n.path?Q.jsx(`strong`,{children:Q.jsx(xI,{onCancel:()=>m(null),onChange:e=>m({path:n.path,name:e}),onCommit:()=>void h(n.path,p?.name??``),value:p?.name??``})}):Q.jsxs(`strong`,{children:[n.name,r&&Q.jsx(nR,{onClick:e=>{e.stopPropagation(),u(null),m({path:n.path,name:n.name})},title:t(`rename_folder`),type:`button`,children:Q.jsx(E,{size:11})})]}),Q.jsx(hL,{children:n.path})]})]},n.path)),r&&Q.jsxs(yL,{onClick:()=>void _(e),title:t(`pin_a_folder_here`),type:`button`,children:[Q.jsx(pL,{children:Q.jsx(no,{size:15})}),Q.jsxs(mL,{children:[Q.jsx(`strong`,{children:t(`add_folder`)}),Q.jsx(hL,{children:t(`pin_a_directory_here`)})]})]})]}):Q.jsxs(gL,{children:[y.map(n=>Q.jsxs(_L,{$selected:a===n.path,...g(e,n.path),onClick:e=>{!r&&!s(n.path,!0)&&c(n.path,Sg(e))},onDoubleClick:()=>!r&&c(n.path,!1),onContextMenu:e=>iR({editing:r})&&b(e,n.path),title:n.path,type:`button`,children:[Q.jsxs(EL,{children:[r?Q.jsx(eR,{onClick:e=>{e.stopPropagation(),u(d(n.path)?null:{kind:`place`,id:n.path})},onPointerDown:e=>e.stopPropagation(),title:t(`change_icon`),type:`button`,children:Q.jsx(Sb,{place:n,size:15})}):Q.jsx(Sb,{place:n,size:15}),d(n.path)&&Q.jsx(Ek,{onPick:e=>void f(n.path,e),value:i?.placeIcons?.[n.path]??n.icon})]}),Q.jsxs(vL,{children:[p?.path===n.path?Q.jsx(`strong`,{children:Q.jsx(xI,{onCancel:()=>m(null),onChange:e=>m({path:n.path,name:e}),onCommit:()=>void h(n.path,p?.name??``),value:p?.name??``})}):Q.jsxs(`strong`,{children:[n.name,r&&Q.jsx(nR,{onClick:e=>{e.stopPropagation(),u(null),m({path:n.path,name:n.name})},title:t(`rename_folder`),type:`button`,children:Q.jsx(E,{size:11})})]}),Q.jsx(hL,{children:n.path})]}),r&&Q.jsx(tR,{$inline:!0,onClick:t=>{t.stopPropagation(),v(e,n.path)},title:t(`remove_from_quick_access`),type:`button`,children:Q.jsx(pn,{size:11})})]},n.path)),r&&Q.jsxs(yL,{$row:!0,onClick:()=>void _(e),title:t(`pin_a_folder_here`),type:`button`,children:[Q.jsx(no,{size:15}),Q.jsxs(vL,{children:[Q.jsx(`strong`,{children:t(`add_folder`)}),Q.jsx(hL,{children:t(`pin_a_directory_here`)})]})]})]})},sidebarBody:function({panel:e}){let{places:t,settings:n,currentPath:r,showFiles:i,onNavigate:a,openPathMenu:o,removeQuickPlace:s,onSettingsChanged:c}=sB();return Q.jsx(Q.Fragment,{children:hb(e,t,n).map(t=>{let n=i&&N(r,t.path);return Q.jsx(rV,{path:t.path,name:t.name,label:t.name,icon:Q.jsx(Sb,{place:t}),isDirectory:!0,active:n,trackActive:!0,onActivate:e=>a(t.path,Sg(e)),onPathMenu:n=>o(n,t.path,!0,{onOpen:()=>a(t.path,!1),onOpenInNewTab:()=>a(t.path,!0),remove:c?{label:`remove_from_quick_access`,onSelect:()=>s(e,t.path)}:void 0})},t.path)})})}},recent:{icon:j,overviewBody:function({panel:e}){let t=U(),n=f_(),{recent:r,recentLimit:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c}=TI();if(r.length===0)return Q.jsx(rR,{children:t(`files_and_folders_you_open_show_up_here`)});let l=r.slice(0,i);return e.view===`grid`?Q.jsx(dL,{children:l.map(e=>{let t=p_(n,e.path);return Q.jsxs(fL,{$plain:!1,$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,Sg(t)):dd(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):dd(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,children:[Q.jsx(pL,{children:t&&n.useIcons?Q.jsx(Sb,{place:t,size:18}):Q.jsx(xx,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),Q.jsxs(mL,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(hL,{children:e.path})]})]},e.path)})}):Q.jsx(gL,{children:l.map(e=>{let t=p_(n,e.path);return Q.jsxs(_L,{$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,Sg(t)):dd(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):dd(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?Q.jsx(Sb,{place:t,size:15}):Q.jsx(xx,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),Q.jsxs(vL,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(hL,{children:e.path})]})]},e.path)})})},overviewActions:function(){let e=U(),{onRecentCleared:t}=TI();return Q.jsx(eL,{onClick:()=>void xf().then(t),title:e(`clear`),type:`button`,children:e(`clear`)})},sidebarBody:function(){let{recent:e,recentLimit:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=sB();return Q.jsx(Q.Fragment,{children:e.slice(0,t).map(e=>{let t=r&&N(n,e.path);return Q.jsx(rV,{path:e.path,name:e.name,isDirectory:e.isDirectory,active:t,onActivate:t=>e.isDirectory?i(e.path,Sg(t)):void dd(e.path),onPathMenu:t=>a(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?i(e.path,!1):void dd(e.path),onOpenInNewTab:e.isDirectory?()=>i(e.path,!0):void 0})},e.path)})})}},frequent:{icon:wi,overviewBody:function({panel:e}){let t=U(),n=f_(),{historyVersion:r,selectCards:i,onOpen:a,onSelectionChange:o,openCardMenu:s}=TI(),[c,l]=J.useState(null),[d,f]=J.useState(null),p=e=>i?(f(e),o?.([e]),!0):!1;if(J.useEffect(()=>{yf().then(l,()=>l([]))},[r]),!c)return Q.jsx(rR,{children:t(`reading`)});if(c.length===0)return Q.jsx(rR,{children:t(`folders_you_open_often_show_up_here`)});let m=e=>u(t,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),h=(e,t)=>{p(e.path)||(e.isDirectory?a(e.path,t):dd(e.path))};return e.view===`grid`?Q.jsx(dL,{children:c.map(e=>{let t=p_(n,e.path);return Q.jsxs(fL,{$plain:!1,$selected:d===e.path,onClick:t=>h(e,Sg(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):dd(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,children:[Q.jsx(pL,{children:t&&n.useIcons?Q.jsx(Sb,{place:t,size:18}):Q.jsx(xx,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),Q.jsxs(mL,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(hL,{children:m(e)})]})]},e.path)})}):Q.jsx(gL,{children:c.map(e=>{let t=p_(n,e.path);return Q.jsxs(_L,{$selected:d===e.path,onClick:t=>h(e,Sg(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):dd(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?Q.jsx(Sb,{place:t,size:15}):Q.jsx(xx,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),Q.jsxs(vL,{children:[Q.jsx(`strong`,{children:t?.name||e.name}),Q.jsx(hL,{children:m(e)})]})]},e.path)})})},overviewActions:function(){let e=U(),{onHistoryChanged:t}=TI();return Q.jsx(eL,{onClick:()=>void Sf().then(()=>t?.()),title:e(`clear_the_frequent_list`),type:`button`,children:e(`clear`)})},sidebarBody:function(){let e=U(),{historyVersion:t,onNavigate:n,openPathMenu:r}=sB(),[i,a]=J.useState(null);return J.useEffect(()=>{yf().then(a,()=>a([]))},[t]),Q.jsx(Q.Fragment,{children:(i??[]).slice(0,15).map(t=>Q.jsx(rV,{path:t.path,name:t.name,isDirectory:t.isDirectory,title:u(e,t.count,`k_1_visit_path`,`count_visits_path`,{path:t.path}),onActivate:e=>t.isDirectory?n(t.path,Sg(e)):void dd(t.path),onPathMenu:e=>r(e,t.path,t.isDirectory,{onOpen:()=>t.isDirectory?n(t.path,!1):void dd(t.path),onOpenInNewTab:t.isDirectory?()=>n(t.path,!0):void 0})},t.path))})}},drives:{icon:Sr,overviewBody:function({panel:e}){let t=U(),{drives:n,editing:r,platform:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c,driveRename:l,setDriveRename:u,startDriveRename:d,applyDriveRename:f}=TI();if(n.length===0)return Q.jsx(rR,{children:t(`no_drives_are_available`)});let p=i===`windows`,m=n.map(n=>{let i=vI(n),m=i&&n.totalSize>0?1-n.freeSpace/n.totalSize:0,h=Math.round(Math.min(Math.max(m,0),1)*100),g=tn(m),_=i?Q.jsx(bL,{"aria-hidden":`true`,children:Q.jsx(xL,{style:{width:`${h}%`,background:g}})}):null,v=l?.drive.name===n.name,y=v?Q.jsx(xI,{maxLength:32,onCancel:()=>u(null),onChange:e=>u({drive:n,label:e}),onCommit:()=>void f(),value:l?.label??``}):Q.jsx(Q.Fragment,{children:Cn(n)}),b=!v&&r&&p&&i&&Q.jsx(nR,{onClick:e=>{e.stopPropagation(),d(n)},title:t(`rename_volume`),type:`button`,children:Q.jsx(E,{size:11})}),x=i?Q.jsx(wL,{children:t(`free_free_of_total`,{free:ya(n.freeSpace),total:ya(n.totalSize)})}):Q.jsx(wL,{children:yI(n)});return e.view===`grid`?Q.jsxs(fL,{$plain:!1,$selected:a===n.name,onClick:e=>{!v&&o(n.name,!0)||v||s(n.name,Sg(e))},onDoubleClick:()=>!v&&s(n.name,!1),onContextMenu:e=>!v&&c(e,n.name,!0),title:n.name,children:[_,Q.jsxs(SL,{children:[Q.jsx(pL,{children:Q.jsx(bI,{drive:n,size:18})}),Q.jsxs(mL,{children:[Q.jsxs(`strong`,{children:[y,v&&to(n),b]}),x]}),i&&Q.jsxs(CL,{$ink:xt(m),children:[h,`%`]})]})]},n.name):Q.jsxs(_L,{as:v?`div`:`button`,$selected:a===n.name,onClick:v?void 0:e=>{o(n.name,!0)||s(n.name,Sg(e))},onDoubleClick:v?void 0:()=>s(n.name,!1),onContextMenu:v?void 0:e=>c(e,n.name,!0),title:n.name,type:v?void 0:`button`,children:[_,Q.jsxs(SL,{children:[Q.jsx(bI,{drive:n,size:18}),Q.jsxs(vL,{children:[Q.jsxs(`strong`,{children:[y,v&&to(n),b]}),x]}),i&&Q.jsxs(CL,{$ink:xt(m),children:[h,`%`]})]})]},n.name)});return e.view===`grid`?Q.jsx(dL,{children:m}):Q.jsx(gL,{children:m})},sidebarBody:function(){let{drives:e,currentPath:t,showFiles:n,onNavigate:r,openPathMenu:i}=sB();return Q.jsx(Q.Fragment,{children:e.map(e=>Q.jsx(iV,{drive:e,active:n&&N(t,e.name),showUsage:!0,onActivate:t=>r(e.name,Sg(t)),onPathMenu:t=>i(t,e.name,!0,{favorite:!1,onOpen:()=>r(e.name,!1),onOpenInNewTab:()=>r(e.name,!0)})},e.name))})}},folder:{icon:da,overviewBody:function({panel:e}){let{homePath:t,settings:n,panelSizes:r,visibilityVersion:i,openCardMenu:a,onOpen:o,onPick:s,onSelectionChange:c}=TI(),l=r[e.id]??vb();return Q.jsx(lR,{gridSize:l.gridSize,iconSize:l.iconSize,mode:e.view,onContextMenu:a,onOpen:o,onPick:s,onSelectionChange:c,path:e.path??t,showCheckboxes:n?.showCheckboxes??uu().showCheckboxes,visibilityVersion:i})},overviewActions:function({panel:e}){let t=U(),{homePath:n,onOpen:r}=TI();return Q.jsx(eL,{onClick:()=>r(e.path??n),title:t(`open_folder`),type:`button`,children:t(`open`)})},sidebarBody:function({panel:e}){let{homePath:t,onNavigate:n,openPathMenu:r}=sB(),i=e.path||t,[a,o]=J.useState(null);J.useEffect(()=>{i&&(o(null),xd(i,!1).then(o,()=>o(null)))},[i]),J.useEffect(()=>{if(i&&G.available)return dr(`fs.changed`,e=>{typeof e?.path==`string`&&N(e.path,i)&&xd(i,!1,!1,0,void 0,void 0,!0).then(o,()=>void 0)})},[i]);let s=a?.entries??[],c=s.filter(e=>e.isDirectory).slice(0,aV),l=s.filter(e=>!e.isDirectory).slice(0,oV),u=e=>{let t=()=>e.isDirectory?n(e.fullPath,!1):void dd(e.fullPath);return Q.jsx(rV,{path:e.fullPath,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.fullPath,Sg(t)):void dd(e.fullPath),onPathMenu:i=>r(i,e.fullPath,e.isDirectory,{onOpen:t,onOpenInNewTab:e.isDirectory?()=>n(e.fullPath,!0):void 0})},e.fullPath)};return Q.jsxs(Q.Fragment,{children:[c.map(u),l.map(u)]})}},share:{icon:bt,overviewBody:function(){let e=U(),{onOpen:t,platform:n}=TI(),[r,i]=J.useState([]),[a,o]=J.useState(null),[s,c]=J.useState(``),[l,u]=J.useState(null);J.useEffect(()=>{if(G.available)return i7().then(i,()=>void 0),G.on(e=>{e.type===`share.peers`&&r7().then(i,()=>void 0)})},[]);let d=async e=>{o(e.id);try{await a7(e.host,e.port)}finally{o(null)}},f=async()=>{let e=s.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){o(`manual`);try{await a7(n,r)}finally{o(null)}}};return Q.jsxs(Q.Fragment,{children:[Q.jsxs(uR,{children:[Q.jsxs(dR,{children:[Q.jsx(fR,{onChange:e=>c(e.target.value),onKeyDown:e=>{e.key===`Enter`&&f()},placeholder:e(`address_e_g_192_168_1_20_45701`),value:s}),Q.jsx(_R,{disabled:a!==null||!s.includes(`:`),onClick:()=>void f(),type:`button`,children:e(a===`manual`?`pairing`:`pair_by_address`)})]}),r.length===0&&Q.jsx(rR,{children:e(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),r.map(n=>Q.jsxs(pR,{children:[Q.jsxs(mR,{children:[Q.jsx(bt,{size:14}),Q.jsx(hR,{title:n.host,children:n.name}),Q.jsx(gR,{$online:n.online,filled:!0,padding:`1px 7px`,size:9.5,children:n.paired?n.online?e(`paired`):e(`offline`):e(`not_paired`)}),!n.paired&&n.online&&Q.jsx(_R,{disabled:a===n.id,onClick:()=>void d(n),type:`button`,children:a===n.id?e(`pairing`):e(`pair`)})]}),n.paired&&n.shares.length===0&&Q.jsx(hL,{children:e(`no_folders_are_shared_with_the_app_on_this_device`)}),n.shares.map(e=>Q.jsxs(_L,{onClick:r=>t(fn(n.id,e.id),Sg(r)),onContextMenu:t=>{t.preventDefault(),t.stopPropagation(),u({x:t.clientX,y:t.clientY,location:fn(n.id,e.id)})},title:`${n.name} · ${e.name}`,type:`button`,children:[Q.jsx(bt,{size:14}),Q.jsxs(vL,{children:[Q.jsx(`strong`,{children:e.name}),Q.jsx(hL,{children:n.name})]}),Q.jsx(_r,{size:12})]},e.id))]},n.id))]}),l&&Q.jsx(l0,{items:aR(e,{path:l.location,isDirectory:!0,local:!1,platform:n,onOpen:()=>t(l.location,!1),onOpenInNewTab:()=>t(l.location,!0)}),onClose:()=>u(null),x:l.x,y:l.y})]})},sidebarBody:function(){let e=U(),{onNavigate:t,openPathMenu:n}=sB(),[r,i]=J.useState(null);J.useEffect(()=>{r7().then(i,()=>i([]))},[]),J.useEffect(()=>G.on(e=>{e.type===`share.peers`&&r7().then(i,()=>void 0)}),[]);let a=(r??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return a.length===0?Q.jsx(nV,{children:e(`nothing_is_shared_yet`)}):Q.jsx(Q.Fragment,{children:a.map(({peer:e,share:r})=>Q.jsxs(_B,{$active:!1,onClick:n=>t(fn(e.id,r.id),Sg(n)),...lB(i=>n(i,fn(e.id,r.id),!0,{local:!1,favorite:!1,onOpen:()=>t(fn(e.id,r.id),!1),onOpenInNewTab:()=>t(fn(e.id,r.id),!0)})),title:`${e.name} · ${r.name}`,type:`button`,children:[Q.jsx(bt,{size:16}),Q.jsxs(yB,{children:[r.name,Q.jsx(bB,{children:e.name})]})]},`${e.id}:${r.id}`))})}},favorites:{icon:gn,overviewBody:function({panel:e}){let t=U(),n=f_(),{settings:r,save:i,editing:a,selectedPath:o,pickCard:s,onOpen:c,openCardMenu:l}=TI(),u=r?.favorites??[],d=async e=>{await i({favorites:u.filter(t=>t.path!==e)})},f=async(e,t)=>{e&&!u.some(t=>N(t.path,e))&&await i({favorites:[...u,{path:e,name:ga(e)||e,isDirectory:t}]})},p=(e,t,n)=>{a||s(t,n)||(n?c(t,Sg(e)):dd(t))},m=a?Q.jsxs(Q.Fragment,{children:[Q.jsxs(yL,{$row:e.view===`list`,onClick:()=>void m1().then(e=>f(e,!1)),title:t(`pin_any_file_here`),type:`button`,children:[e.view===`list`?Q.jsx(no,{size:15}):Q.jsx(pL,{children:Q.jsx(no,{size:15})}),e.view===`list`?Q.jsxs(vL,{children:[Q.jsx(`strong`,{children:t(`add_file`)}),Q.jsx(hL,{children:t(`pin_any_file_here`)})]}):Q.jsxs(mL,{children:[Q.jsx(`strong`,{children:t(`add_file`)}),Q.jsx(hL,{children:t(`pin_any_file_here`)})]})]}),Q.jsxs(yL,{$row:e.view===`list`,onClick:()=>void p1().then(e=>f(e,!0)),title:t(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?Q.jsx(no,{size:15}):Q.jsx(pL,{children:Q.jsx(no,{size:15})}),e.view===`list`?Q.jsxs(vL,{children:[Q.jsx(`strong`,{children:t(`add_folder`)}),Q.jsx(hL,{children:t(`pin_any_folder_here`)})]}):Q.jsxs(mL,{children:[Q.jsx(`strong`,{children:t(`add_folder`)}),Q.jsx(hL,{children:t(`pin_any_folder_here`)})]})]})]}):null;return u.length===0&&!a?Q.jsx(rR,{children:t(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?Q.jsxs(dL,{children:[u.map(e=>{let r=p_(n,e.path);return Q.jsxs(fL,{$plain:a,$selected:o===e.path,onClick:t=>p(t,e.path,e.isDirectory),onDoubleClick:()=>!a&&c(e.path,!1),onContextMenu:t=>iR({editing:a})&&l(t,e.path,e.isDirectory),title:e.path,children:[a&&Q.jsx(tR,{onClick:t=>{t.stopPropagation(),d(e.path)},title:t(`remove_from_favorites`),type:`button`,children:Q.jsx(pn,{size:11})}),Q.jsx(pL,{children:r&&n.useIcons?Q.jsx(Sb,{place:r,size:18}):Q.jsx(xx,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),Q.jsxs(mL,{children:[Q.jsx(`strong`,{children:r?.name||e.name}),Q.jsx(hL,{children:e.path})]})]},e.path)}),m]}):Q.jsxs(gL,{children:[u.map(e=>{let r=p_(n,e.path);return Q.jsxs(_L,{$selected:o===e.path,onClick:t=>p(t,e.path,e.isDirectory),onDoubleClick:()=>!a&&c(e.path,!1),onContextMenu:t=>iR({editing:a})&&l(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[r&&n.useIcons?Q.jsx(Sb,{place:r,size:15}):Q.jsx(xx,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),Q.jsxs(vL,{children:[Q.jsx(`strong`,{children:r?.name||e.name}),Q.jsx(hL,{children:e.path})]}),a&&Q.jsx(tR,{$inline:!0,onClick:t=>{t.stopPropagation(),d(e.path)},title:t(`remove_from_favorites`),type:`button`,children:Q.jsx(pn,{size:11})})]},e.path)}),m]})},sidebarBody:function(){let e=U(),{settings:t,onNavigate:n,openPathMenu:r}=sB(),i=t?.favorites??[];return i.length===0?Q.jsx(nV,{children:e(`no_favorites_yet`)}):Q.jsx(Q.Fragment,{children:i.map(e=>Q.jsx(rV,{path:e.path,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.path,Sg(t)):void dd(e.path),onPathMenu:t=>r(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?n(e.path,!1):void dd(e.path),onOpenInNewTab:e.isDirectory?()=>n(e.path,!0):void 0})},e.path))})}},network:{icon:_r,overviewBody:vR,sidebarBody:sV},cloud:{icon:Ei,overviewBody:vR,sidebarBody:sV},wsl:{icon:dn,overviewBody:vR,sidebarBody:sV},ssh:{icon:dn,overviewBody:function({panel:e}){let t=U(),{settings:n,save:r,editing:i,onOpen:a}=TI(),o=n?.sshConnections??[],[s,c]=J.useState([]),[l,u]=J.useState(null),[d,f]=J.useState(null),[p,m]=J.useState(null),[h,g]=J.useState(null),_=J.useCallback(()=>{G.available&&b7().then(c,()=>void 0)},[]);J.useEffect(()=>{if(G.available)return _(),G.on(e=>{e.type===`ssh.changed`&&_()})},[_]);let v=new Map(s.map(e=>[e.id,e])),y=async(e,n)=>{if(!(i||l!==null)){u(e.id);try{let r=await xP(e,t);r&&(_(),a(r,n))}finally{u(null)}}},b=async e=>{try{c(await S7(e.id))}catch{_()}},x=async e=>{try{c(await C7(e.id))}catch{_()}},S=async e=>{let t=n?.sshConnections??[],i=t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?e:t):[...t,e];await r({sshConnections:i}),m(null)},C=async e=>{let t=CR(n?.sshConnections??[],n?.sshKeys??[],e);await r(t?{sshKeys:e,sshConnections:t}:{sshKeys:e})},w=async()=>{let e=h;if(!e)return;g(null);let t=(n?.sshConnections??[]).filter(t=>t.id!==e.id);try{await r({sshConnections:t})}catch{return}v.get(e.id)?.connected&&S7(e.id).then(c,()=>_())},T=(e,t)=>{i||(e.preventDefault(),e.stopPropagation(),f({x:e.clientX,y:e.clientY,connection:t}))},D=e=>Q.jsxs(gz,{children:[Q.jsx(_z,{onClick:t=>{t.stopPropagation(),m({connection:e})},title:t(`edit`),type:`button`,children:Q.jsx(E,{size:11})}),Q.jsx(_z,{$danger:!0,onClick:t=>{t.stopPropagation(),g(e)},title:t(`delete`),type:`button`,children:Q.jsx(pn,{size:11})})]}),O=e=>{let n=l===e.id?`busy`:v.get(e.id)?.connected?`connected`:`disconnected`;return Q.jsx(vz,{$state:n,filled:!0,padding:`1px 7px`,size:9.5,children:t(n===`busy`?`connecting`:n===`connected`?`connected`:`disconnected`)})},k=Q.jsxs(mz,{$row:e.view===`list`,onClick:()=>m({connection:null}),title:t(`add_connection`),type:`button`,children:[e.view===`list`?Q.jsx(no,{size:15}):Q.jsx(pL,{children:Q.jsx(no,{size:15})}),e.view===`list`?Q.jsx(vL,{children:Q.jsx(`strong`,{children:t(`add_connection`)})}):Q.jsx(mL,{children:Q.jsx(`strong`,{children:t(`add_connection`)})})]}),ee=[];if(d){let e=d.connection,n=v.get(e.id)?.connected??!1;ee.push({label:t(`connect`),onSelect:()=>void y(e,!1),disabled:l!==null}),n&&ee.push({label:t(`disconnect`),onSelect:()=>void b(e)}),ee.push({label:t(`edit`),onSelect:()=>m({connection:e}),separatorBefore:!0},{label:t(`forget_host_key`),onSelect:()=>void x(e)},{label:t(`delete`),onSelect:()=>g(e),danger:!0,separatorBefore:!0})}let A=Q.jsxs(Q.Fragment,{children:[p&&Q.jsx(ER,{connection:p.connection,keys:n?.sshKeys??[],onSaveKeys:C,onCancel:()=>m(null),onSave:S},p.connection?.id??`new`),Q.jsx(Tv,{confirmLabel:t(`delete`),danger:!0,message:h?t(`delete_connection_question`,{name:vP(h)}):``,onCancel:()=>g(null),onConfirm:()=>void w(),open:h!==null,title:t(`delete_connection`)}),d&&Q.jsx(l0,{items:ee,onClose:()=>f(null),x:d.x,y:d.y})]});return o.length===0?Q.jsxs(Q.Fragment,{children:[Q.jsx(rR,{children:t(`no_ssh_connections_yet`)}),Q.jsx(hz,{children:k}),A]}):e.view===`grid`?Q.jsxs(Q.Fragment,{children:[Q.jsxs(dL,{children:[o.map(e=>{let t=vP(e),n=_P(e);return Q.jsx(fL,{$plain:i,onClick:t=>{i||y(e,Sg(t))},onContextMenu:t=>{i||T(t,e)},title:n,children:Q.jsxs(SL,{children:[Q.jsx(pL,{children:Q.jsx(dn,{size:18})}),Q.jsxs(pz,{children:[Q.jsx(`strong`,{children:t}),Q.jsx(wL,{children:n})]}),i?D(e):O(e)]})},e.id)}),i&&k]}),A]}):Q.jsxs(Q.Fragment,{children:[Q.jsxs(gL,{children:[o.map(e=>{let t=vP(e),n=_P(e);return Q.jsxs(_L,{onClick:t=>{i||y(e,Sg(t))},onContextMenu:t=>{i||T(t,e)},title:n,type:`button`,children:[Q.jsx(dn,{size:15}),Q.jsxs(vL,{children:[Q.jsx(`strong`,{children:t}),Q.jsx(hL,{children:n})]}),i?D(e):O(e)]},e.id)}),i&&k]}),A]})},overviewActions:function(){let e=U(),{settings:t,save:n}=TI(),[r,i]=J.useState(!1),[a,o]=J.useState(!1),s=async e=>{t&&(await n({sshConnections:[...t.sshConnections??[],e]}),i(!1))},c=async e=>{if(!t)return;let r=CR(t.sshConnections??[],t.sshKeys??[],e);await n(r?{sshKeys:e,sshConnections:r}:{sshKeys:e})};return Q.jsxs(Q.Fragment,{children:[Q.jsx(eL,{onClick:()=>o(!0),title:e(`manage_ssh_keys`),type:`button`,children:e(`manage_ssh_keys`)}),Q.jsx(eL,{onClick:()=>i(!0),title:e(`add_connection`),type:`button`,children:e(`add_connection`)}),r&&Q.jsx(ER,{connection:null,keys:t?.sshKeys??[],onSaveKeys:c,onCancel:()=>i(!1),onSave:s}),a&&Q.jsx(yz,{keys:t?.sshKeys??[],onCancel:()=>o(!1),onSave:async e=>{await c(e),o(!1)}})]})},sidebarBody:function(){let e=U(),{settings:t,onNavigate:n}=sB(),[r,i]=J.useState(null),a=t?.sshConnections??[];if(a.length===0)return Q.jsx(nV,{children:e(`no_ssh_connections_yet`)});let o=async(t,a)=>{if(r===null){i(t.id);try{let r=await xP(t,e);r&&n(r,a)}finally{i(null)}}};return Q.jsx(Q.Fragment,{children:a.map(t=>{let n=vP(t),i=_P(t);return Q.jsxs(_B,{$active:!1,onClick:e=>void o(t,Sg(e)),title:`${n} · ${i}`,type:`button`,children:[Q.jsx(dn,{size:16}),Q.jsxs(yB,{children:[n,Q.jsx(bB,{children:r===t.id?e(`connecting`):i})]})]},t.id)})})}}},lV=Object.fromEntries(sI.map(e=>[e,{kind:e,...aI[e],...cV[e]}]));function uV(e){return lV[e]??lV.folder}uI.map(e=>lV[e]);function dV(e){return function(e){return uI.filter(t=>dI(t,e))}(e).map(e=>lV[e])}function fV({panel:e,size:t=16}){let n=bs(e.icon?.startsWith(`file:`)?e.icon.slice(5):null);if(n)return Q.jsx(`img`,{alt:``,src:n,style:{width:t,height:t,objectFit:`contain`}});let r=e.icon?db[e.icon]:void 0;if(r)return Q.jsx(Q.Fragment,{children:r(t)});let i=uV(e.kind).icon;return Q.jsx(i,{size:t})}function pV(e,t,n,r){if(t.id===`quick`){let t=e.quickAccess??r,i=t.filter(e=>!N(e,n));return i.length===t.length?e:{...e,quickAccess:i}}let i=e.panelPlaces?.[t.id]??t.places??[],a=i.filter(e=>!N(e,n));return a.length===i.length?e:{...e,panelPlaces:{...e.panelPlaces,[t.id]:a}}}function mV({places:e,drives:n,recent:r,recentLimit:i,currentPath:a,activeKind:o,homePath:s=``,version:c=0,historyVersion:l=0,hiddenViews:u=[],hiddenPanels:d=[],asideRef:f,platform:p,favoritePaths:m=[],onAddFavorite:h,onRemoveFavorite:g,onSettingsChanged:_,onNavigate:v,onOpenView:y}){let[b,x]=J.useState([]),[S,C]=J.useState(null),w=U(),[T,E]=J.useState(null),D=J.useRef(null),O=J.useRef(0),k=J.useRef(Promise.resolve()),ee=J.useMemo(()=>new Set(m.map(P)),[m]);J.useEffect(()=>{let e=!0,t=O.current;return du().then(n=>{e&&O.current===t&&(D.current=n,E(n),x(gI(n,s,p).filter(e=>e.pinned)))},()=>{e&&O.current===t&&(D.current=null,E(null),x([]))}),()=>{e=!1}},[c,s,p]),J.useEffect(()=>{if(!G.available)return;let e=b.filter(e=>e.kind===`folder`).map(e=>e.path||s).filter(e=>e.length>0);return G.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>G.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[b,s]);let A=o===`files`,M=(e,t)=>{C({...uB(e),items:t})},te=(e,t)=>{M(e,function(e,t,n){return[{label:e(`open`),icon:Q.jsx(ae,{size:14}),onSelect:t},{label:e(`open_in_new_tab`),icon:Q.jsx(no,{size:14}),onSelect:n}]}(w,()=>y(t,!1),()=>y(t,!0)))},N=(e,t,n,r)=>{let i=ee.has(P(t)),a=r.favorite!==!1&&(i?g:h)?{active:i,onSelect:()=>i?g?.([t]):h?.([t])}:void 0;M(e,aR(w,{path:t,isDirectory:n,local:r.local,platform:p,onOpen:r.onOpen,onOpenInNewTab:r.onOpenInNewTab,favorite:a,remove:r.remove}))},ne=e=>{O.current+=1,D.current=e,E(e),x(gI(e,s,p).filter(e=>e.pinned))},re=async()=>{try{ne(await du())}catch{}},ie=(t,n)=>{k.current=k.current.then(async()=>{let r=D.current;if(!r)return;let i=pV(r,t,n,e.map(e=>e.path));if(i!==r){try{ne(await xu(i))}catch{await re();return}_?.()}}).catch(()=>void 0)},oe=e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},se={places:e,drives:n,recent:r,recentLimit:i,settings:T,homePath:s,currentPath:a,showFiles:A,historyVersion:l,onNavigate:v,openPathMenu:N,removeQuickPlace:ie,onSettingsChanged:_};return Q.jsxs(Q.Fragment,{children:[Q.jsxs(dB,{ref:f,"data-scrollbar":`none`,onKeyDown:oe,children:[Q.jsxs(fB,{children:[!u.includes(`home`)&&Q.jsxs(_B,{$active:o===`home`,"data-sidebar-active":o===`home`?`true`:void 0,onClick:e=>y(`home`,Sg(e)),...lB(e=>te(e,`home`)),title:w(`overview`),type:`button`,children:[Q.jsx(ii,{}),Q.jsx(yB,{children:w(`overview`)})]}),!u.includes(`recycle`)&&Q.jsxs(_B,{$active:o===`recycle`,"data-sidebar-active":o===`recycle`?`true`:void 0,onClick:e=>y(`recycle`,Sg(e)),...lB(e=>te(e,`recycle`)),title:w(`recycle_bin`),type:`button`,children:[Q.jsx(t,{}),Q.jsx(yB,{children:w(`recycle_bin`)})]}),!u.includes(`gallery`)&&Q.jsxs(_B,{$active:o===`gallery`,"data-sidebar-active":o===`gallery`?`true`:void 0,onClick:e=>y(`gallery`,Sg(e)),...lB(e=>te(e,`gallery`)),title:w(`gallery`),type:`button`,children:[Q.jsx(Ca,{}),Q.jsx(yB,{children:w(`gallery`)})]}),!u.includes(`history`)&&Q.jsxs(_B,{$active:o===`history`,"data-sidebar-active":o===`history`?`true`:void 0,onClick:e=>y(`history`,Sg(e)),...lB(e=>te(e,`history`)),title:w(`history`),type:`button`,children:[Q.jsx(j,{}),Q.jsx(yB,{children:w(`history`)})]})]}),Q.jsx(oB.Provider,{value:se,children:b.filter(e=>!d.includes(e.kind)).map(e=>{let t=uV(e.kind).sidebarBody;return Q.jsxs(mB,{children:[Q.jsxs(_B,{as:`div`,$active:!1,children:[Q.jsx(vB,{children:Q.jsx(fV,{panel:e,size:16})}),Q.jsx(yB,{children:w(e.title)})]}),Q.jsx(hB,{children:Q.jsx(gB,{"data-scrollbar":`none`,children:Q.jsx(t,{panel:e})})})]},e.id)})}),!u.includes(`settings`)&&Q.jsx(pB,{children:Q.jsxs(_B,{$active:o===`settings`,"data-sidebar-active":o===`settings`?`true`:void 0,onClick:e=>y(`settings`,Sg(e)),...lB(e=>te(e,`settings`)),title:w(`settings`),type:`button`,children:[Q.jsx(bi,{}),Q.jsx(yB,{children:w(`settings`)})]})})]}),S&&Q.jsx(l0,{items:S.items,onClose:()=>C(null),x:S.x,y:S.y})]})}function hV({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=U(),o=dO(),s=J.useRef(null),c=r;return vn(s,()=>c(!1),{enabled:n}),Q.jsxs(gV,{ref:s,children:[Q.jsx(pr,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:Q.jsx(L,{size:15})}),n&&Q.jsxs(W,{$maxHeight:`440px`,$width:`390px`,children:[Q.jsxs(yi,{children:[Q.jsxs(gr,{children:[Q.jsx(L,{size:12}),a(`recently_closed_tabs`)]}),Q.jsx(lr,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:Q.jsx(pn,{size:10})})]}),e.length===0?Q.jsx(xV,{children:a(`no_recently_closed_tabs`)}):Q.jsx(rr,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=sO(n);return Q.jsxs(_V,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[Q.jsx(lO,{location:n}),Q.jsxs(vV,{children:[Q.jsx(yV,{children:o(n)}),Q.jsx(bV,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var gV=R.div`
    position: relative;
    display: flex;
`,_V=R.button`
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
`,vV=R.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,yV=R.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bV=R.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xV=R.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function SV({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=U(),l=J.useRef(null),d=s;return vn(l,()=>d(!1),{enabled:o}),Q.jsxs(wV,{ref:l,children:[Q.jsx(pr,{$active:o,onClick:()=>d(!o),title:c(`all_tabs`),type:`button`,children:Q.jsx(sn,{size:15})}),o&&Q.jsxs(W,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[Q.jsxs(yi,{children:[Q.jsxs(gr,{children:[Q.jsx(sn,{size:12}),c(`all_tabs`)]}),Q.jsx(lr,{onClick:()=>d(!1),title:c(`close`),type:`button`,children:Q.jsx(pn,{size:10})})]}),Q.jsxs(rr,{children:[Q.jsx(TV,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return Q.jsxs(EV,{onClick:()=>{d(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[Q.jsx(eH,{children:Q.jsx(CV,{tab:e})}),Q.jsxs(tH,{children:[Q.jsxs(nH,{children:[e.pinned&&Q.jsx(rH,{children:Q.jsx(de,{size:9})}),e.title]}),Q.jsxs(aH,{children:[n&&Q.jsxs(oH,{children:[Q.jsx(sH,{$color:n.color}),n.name]}),Q.jsx(iH,{children:e.path})]})]})]},e.id)}),Q.jsx(TV,{children:c(`saved_groups`)}),n.length===0?Q.jsx(lH,{children:c(`no_closed_groups`)}):n.map((e,t)=>Q.jsxs(EV,{onClick:()=>{d(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[Q.jsx(eH,{children:Q.jsx(cH,{$color:e.color})}),Q.jsxs(tH,{children:[Q.jsx(nH,{children:e.name}),Q.jsx(iH,{children:u(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),Q.jsxs(uH,{onClick:e=>{d(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[Q.jsx(j,{size:14}),c(`history`)]})]})]})}function CV({tab:e}){switch(e.kind){case`home`:return Q.jsx(eo,{size:13});case`settings`:return Q.jsx(bi,{size:13});case`recycle`:return Q.jsx(t,{size:13});case`gallery`:return Q.jsx(Ca,{size:13});case`history`:return Q.jsx(j,{size:13});default:return e.archive?Q.jsx(nt,{size:13}):Q.jsx(da,{size:13})}}var wV=R.div`
    position: relative;
    display: flex;
`,TV=R.span`
    padding: 9px 12px 5px;
    ${yr}
    font-size: 9px;
`,EV=R.button`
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
`,eH=R.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,tH=R.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,nH=R.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rH=R.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,iH=R.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,aH=R.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,oH=R.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,sH=R.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,cH=R.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,lH=R.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,uH=R.button`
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
`,dH=R.span`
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
`;function fH({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=U(),s=J.useRef(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return vn(s,()=>i(!1),{enabled:r}),Q.jsxs(mH,{ref:s,children:[Q.jsxs(hH,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?u(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[Q.jsx(oe,{size:13}),l>0&&Q.jsx(dH,{children:l>9?`9+`:l})]}),r&&Q.jsxs(W,{$maxHeight:`396px`,$width:`348px`,children:[Q.jsxs(gH,{children:[Q.jsxs(gr,{children:[Q.jsx(oe,{size:12}),o(`status_center`)]}),Q.jsxs(_H,{children:[Q.jsx(vH,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),Q.jsx(lr,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:Q.jsx(pn,{size:10})})]})]}),e.length===0?Q.jsx(yH,{children:o(`no_operations_yet`)}):Q.jsx(rr,{$padding:`4px`,children:e.map(e=>Q.jsx(pH,{onCancel:n,task:e},e.id))})]})]})}function pH({task:e,onCancel:t}){let n=U(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return Q.jsxs(bH,{children:[Q.jsxs(xH,{children:[Q.jsx(SH,{$state:e.state,children:e.state===`done`?Q.jsx(St,{size:10}):e.state===`failed`?Q.jsx(pn,{size:10}):Q.jsx(Si,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),Q.jsx(CH,{title:e.label,children:e.label}),s&&Q.jsx(wH,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&Q.jsxs(wH,{children:[ya(e.bytesDone),` / `,ya(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&Q.jsxs(wH,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&Q.jsx(TH,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:Q.jsx(pn,{size:9})})]}),o&&Q.jsx(EH,{children:Q.jsx(eU,{$percent:a,$indeterminate:r===0})}),e.error&&Q.jsx(tU,{children:e.error})]})}var mH=R.div`
    position: relative;
    display: flex;
`,hH=R(pr)`
    position: relative;
`,gH=R(yi)`
    gap: 10px;
`,_H=R.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,vH=R.button`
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
`,yH=R.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,bH=R.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${g}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,xH=R.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,SH=R.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,CH=R.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wH=R.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,TH=R.button`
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
`,EH=R.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,eU=R.div`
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
`,tU=R.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function nU(){if(!G.available)return[];try{return(await wu.readBlock(`/history`)).rows.map(e=>{let t=iU(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await G.request(`fs.history.list`)).entries}}async function rU(e){return G.available?(await G.request(`fs.history.undoTo`,{id:e})).ok:!1}function iU(e){return typeof e==`string`?e:``}function aU({open:e,onOpenChange:t,shortcut:n=``}){let r=U(),[i,a]=J.useState([]),[o,s]=J.useState(!1),c=J.useRef(null),l=t,u=()=>void nU().then(a,()=>a([]));J.useEffect(()=>{if(!e)return;let t=()=>{document.hidden||u()};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[e]),vn(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await rU(e),u()}finally{s(!1)}};return Q.jsxs(cU,{ref:c,children:[Q.jsx(pr,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:Q.jsx(j,{size:14})}),e&&Q.jsxs(W,{$maxHeight:`440px`,$width:`390px`,children:[Q.jsxs(yi,{children:[Q.jsxs(gr,{children:[Q.jsx(j,{size:12}),r(`history`)]}),Q.jsx(lr,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:Q.jsx(pn,{size:10})})]}),i.length===0?Q.jsx(gU,{children:r(`no_operations_yet`)}):Q.jsx(rr,{children:i.map(e=>Q.jsxs(lU,{children:[Q.jsxs(uU,{children:[Q.jsxs(dU,{children:[Q.jsx(sU,{label:e.label}),oU(r,e.label)]}),Q.jsx(fU,{children:_t(e.at)})]}),e.paths.length>0&&Q.jsxs(pU,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),Q.jsx(mU,{children:Q.jsx(hU,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function oU(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function sU({label:e}){return e.startsWith(`delete`)?Q.jsx(t,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?Q.jsx(an,{size:13}):e.startsWith(`rename`)?Q.jsx(E,{size:13}):e.startsWith(`compress`)?Q.jsx(nt,{size:13}):e.startsWith(`new`)?Q.jsx(no,{size:13}):Q.jsx(ae,{size:13})}var cU=R.div`
    position: relative;
    display: flex;
`,lU=R.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,uU=R.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,dU=R.span`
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
`,fU=R.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,pU=R.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mU=R.div`
    display: flex;
    justify-content: flex-end;
`,hU=R(aa)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,gU=R.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,_U=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(_U||{}),vU=[0,1],yU=[1,0],bU=[2,3],xU=[3,2],SU={L:vU,M:yU,Q:bU,H:xU},CU=/^\d*$/,wU=/^[A-Z0-9 $%*+./:-]*$/,TU=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,EU=1,eW=40,tW=3,nW=3,rW=40,iW=10,aW=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],oW=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],sW=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<EU||e>eW)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,_U.Timing),this.setFunctionModule(e,6,e%2==0,_U.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,lW(r,e));this.setFunctionModule(8,7,lW(r,6)),this.setFunctionModule(8,8,lW(r,7)),this.setFunctionModule(7,8,lW(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,lW(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,lW(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,lW(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=lW(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,_U.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,_U.Alignment)}setFunctionModule(e,t,n,r=_U.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==CW(t,n))throw RangeError(`Invalid argument`);let r=oW[n[0]][t],i=aW[n[0]][t],a=Math.floor(SW(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=wW(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=TW(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(SW(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=lW(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?++r===5?e+=tW:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*rW),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*rW}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?++r===5?e+=tW:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*rW),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*rW}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=nW)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*iW}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function cW(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function lW(e,t){return!!(e>>>t&1)}var uW=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},dW=[1,10,12,14],fW=[2,9,11,13],pW=[4,8,16,16];function mW(e,t){return e[Math.floor((t+7)/17)+1]}function hW(e){let t=[];for(let n of e)cW(n,8,t);return new uW(pW,e.length,t)}function gW(e){if(!vW(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);cW(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new uW(dW,e.length,t)}function _W(e){if(!yW(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=TU.indexOf(e.charAt(n))*45;r+=TU.indexOf(e.charAt(n+1)),cW(r,11,t)}return n<e.length&&cW(TU.indexOf(e.charAt(n)),6,t),new uW(fW,e.length,t)}function vW(e){return CU.test(e)}function yW(e){return wU.test(e)}function bW(e,t){let n=0;for(let r of e){let e=mW(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function xW(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function SW(e){if(e<EU||e>eW)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function CW(e,t){return Math.floor(SW(e)/8)-aW[t[0]][e]*oW[t[0]][e]}function wW(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=EW(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=EW(n,2)}return t}function TW(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=EW(t,e))}return n}function EW(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function eG(e,t,n=1,r=40,i=-1,a=!0){if(!(EU<=n&&n<=r&&r<=eW)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=CW(o,t)*8,i=bW(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[yU,bU,xU])a&&s<=CW(o,e)*8&&(t=e);let c=[];for(let t of e){cW(t.mode[0],4,c),cW(t.numChars,mW(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=CW(o,t)*8;cW(0,Math.min(4,l-c.length),c),cW(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)cW(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new sW(o,t,u,i)}function tG(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?e===``?[]:vW(e)?[gW(e)]:yW(e)?[_W(e)]:[hW(xW(e))]:Array.isArray(e)?[hW(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=eG(c,SU[n],i,a,o,r),u=nG({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function nG(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=_U.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function rG(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function iG(e,t={}){let n=tG(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${rG(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${rG(a)}" d="${l.join(``)}"/>`,c+=`</svg>`}function aG({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=U(),[a,o]=J.useState(null),[s,c]=J.useState(!1),l=J.useRef(null),u=n;J.useEffect(()=>{let e=()=>{document.hidden||E5().then(o,()=>void 0)};e();let n=window.setInterval(e,t?2500:5e3);return document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(n),document.removeEventListener(`visibilitychange`,e)}},[t]),vn(l,()=>u(!1),{enabled:t});let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>N(t.path,e))??!1;return Q.jsxs(oG,{ref:l,children:[Q.jsxs(sG,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[Q.jsx(bt,{size:15}),a&&a.shares.length>0&&Q.jsx(dH,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&Q.jsxs(W,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[Q.jsxs(yi,{children:[Q.jsxs(gr,{children:[Q.jsx(en,{size:12}),i(`share`)]}),Q.jsx(lr,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:Q.jsx(pn,{size:10})})]}),Q.jsxs(rr,{$gap:`6px`,$padding:`10px 12px 14px`,children:[Q.jsxs(cG,{children:[Q.jsx(xe,{size:15}),Q.jsxs(`span`,{children:[Q.jsx(`strong`,{children:a?.deviceName||i(`this_device`)}),Q.jsx(pG,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&Q.jsx(mG,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>Q.jsxs(hG,{children:[Q.jsxs(gG,{children:[Q.jsx(_G,{title:e.path,children:e.name}),Q.jsx(yG,{disabled:s,onClick:()=>void d(()=>t7(e.id)),title:i(`stop_sharing`),type:`button`,children:Q.jsx(pn,{size:10})})]}),Q.jsx(vG,{title:e.path,children:e.path}),Q.jsxs(bG,{children:[Q.jsxs(xG,{$active:e.mode===`client`,onClick:()=>void d(()=>n7(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[Q.jsx(xe,{size:11}),i(`app`)]}),Q.jsxs(xG,{$active:e.mode===`web`,onClick:()=>void d(()=>n7(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[Q.jsx(_r,{size:11}),i(`web`)]})]})]},e.id)),Q.jsxs(SG,{disabled:s||e.length===0||f,onClick:()=>void d(()=>e7(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[Q.jsx(no,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&Q.jsxs(CG,{children:[Q.jsxs(wG,{children:[Q.jsx(_r,{size:12}),i(`browser_access`)]}),Q.jsxs(uG,{children:[Q.jsx(dG,{children:a.urls.map(e=>Q.jsx(TG,{onClick:()=>void di(e),type:`button`,children:e},e))}),a.preferredUrl&&Q.jsx(lG,{value:a.preferredUrl})]}),Q.jsx(pG,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var oG=R.div`
    position: relative;
    display: flex;
`,sG=R(pr)`
    position: relative;
`,cG=R.div`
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
`;function lG({value:e}){let t=U(),n=J.useMemo(()=>iG(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return Q.jsx(fG,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var uG=R.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,dG=R.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,fG=R.div`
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
`,pG=R.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,mG=R.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,hG=R.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${_a}
`,gG=R.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,_G=R.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vG=R.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yG=R.button`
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
`,bG=R.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,xG=R.button`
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
`,SG=R.button`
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
`,CG=R.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,wG=R.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,TG=R.button`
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
`,EG=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:Q.jsx(`path`,{d:`M6.5 2 3.5 5l3 3`})}),eK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:Q.jsx(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),tK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:Q.jsx(`path`,{d:`m2 2 6 6M8 2 2 8`})}),nK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:Q.jsx(`path`,{d:`M2 5h6`})}),rK=e=>Q.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:Q.jsx(`rect`,{height:6,width:6,x:2,y:2})}),iK=e=>Q.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[Q.jsx(`rect`,{height:6,width:6,x:3,y:1}),Q.jsx(`rect`,{height:6,width:6,x:1,y:3})]});function aK({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:o,onNewTab:s,onReorder:c,onTransferToTab:l,viewMenu:u,tasks:d,onClearTasks:f,onCancelTask:p,activityOpen:m,onActivityOpenChange:h,panel:g,onPanelChange:_,trayCount:v,trayVisible:y,onToggleTray:b,split:x,canSplit:S,onToggleSplit:C,details:w,canDetails:T,onToggleDetails:E,shortcuts:D,currentFolder:O,groups:k=[],selectedTabs:A,onToggleGroup:j,onTabContextMenu:M,onGroupContextMenu:te,onTabSelect:N,onReorderGroup:ne,onReorderToEnd:re,onReorderGroupToEnd:ie,savedGroups:P=[],onRestoreSavedGroup:ae,onOpenHistory:oe}){let se=U(),F=xr(),ce=yn(),[I,le]=J.useState({left:!1,right:!1}),[L,ue]=J.useState(null),[de,fe]=J.useState(null),[pe,me]=J.useState(null),[he,_e]=J.useState(null),[ve,ye]=J.useState(`before`),[be,Se]=J.useState(null),[R,Ce]=J.useState(null),we=J.useRef(null),Te=J.useRef(null),Ee=J.useRef(null),z=e.find(e=>e.id===t)?.kind,et=z===`files`||z===`recycle`||z===`gallery`,tt=J.useCallback(()=>{let e=Te.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;le(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);J.useEffect(()=>{tt();let e=Te.current;if(!e)return;let t=new ResizeObserver(tt);return t.observe(e),()=>t.disconnect()},[tt,e.length]),J.useEffect(()=>()=>{we.current&&window.clearTimeout(we.current.timer)},[]),J.useEffect(()=>{Ee.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let nt=e=>Te.current?.scrollBy({left:e,behavior:`smooth`}),rt=()=>{we.current&&window.clearTimeout(we.current.timer),we.current=null,_e(null)},B=J.useRef(void 0),it=()=>{window.clearTimeout(B.current),B.current=void 0,me(null)},at=()=>{be||(window.clearTimeout(B.current),B.current=window.setTimeout(()=>me(null),160))},ot=()=>{window.clearTimeout(B.current),B.current=void 0},st=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();me({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};J.useEffect(()=>()=>window.clearTimeout(B.current),[]),J.useEffect(()=>{pe&&!k.find(e=>e.id===pe.id)?.collapsed&&me(null)},[k,pe]);let ct=e=>e.groupId?k.find(t=>t.id===e.groupId):void 0,lt=[],ut=new Map;for(let n of e){let e=ct(n);if(!e){lt.push({kind:`tab`,tab:n});continue}let r=ut.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},ut.set(e.id,r),lt.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let dt=e=>Q.jsxs(SK,{$active:e.id===t,$dragging:L===e.id,$dropTarget:he===e.id,$dropAfter:ve===`after`,$pinned:!!e.pinned,$selected:A?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Tx(t.dataTransfer)||!oK(e)||(t.preventDefault(),we.current?.id===e.id))return;rt(),_e(e.id);let n=window.setTimeout(()=>{i(e.id),we.current=null},500);we.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(we.current?.id===e.id||he===e.id)&&rt()},onDragEnd:()=>{ue(null),rt()},onDragOver:t=>{if(de||L){if(e.id!==L&&e.groupId!==de){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(he!==e.id||ve!==r)&&(_e(e.id),ye(r))}t.preventDefault()}else Tx(t.dataTransfer)&&oK(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>ue(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(de)ne?.(de,e.id,r),fe(null);else if(L)c(L,e.id,r,e.groupId??null);else if(oK(e)&&Tx(t.dataTransfer)){let{paths:n,move:r}=t5(t);n.length>0&&(i(e.id),l(n,e.path,!t.ctrlKey&&r))}ue(null),rt()},onClick:t=>{N?N(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),M?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Ee:void 0,title:e.path||e.title,type:`button`,children:[Q.jsx(sK,{tab:e}),!e.pinned&&Q.jsx(CK,{children:e.title}),!e.pinned&&e.partner&&Q.jsxs(Q.Fragment,{children:[Q.jsx(wK,{children:`|`}),Q.jsx(cK,{place:e.partner.place}),Q.jsx(CK,{children:e.partner.title})]}),!e.pinned&&Q.jsx(TK,{"data-shortcut":Tg(D.closeTab),onClick:t=>{t.stopPropagation(),o(e.id)},title:se(`close_tab`),children:Q.jsx(tK,{})})]},e.id),ft={onDragOver:e=>{(L||de)&&e.preventDefault()},onDrop:e=>{(L||de)&&(e.preventDefault(),de?(ie?.(de),fe(null)):L&&(re?.(L),ue(null),rt()))}};return Q.jsxs(lK,{children:[Q.jsx(uK,{children:Q.jsx(xe,{size:20})}),Q.jsxs(dK,{children:[I.left&&Q.jsx(xK,{onClick:()=>nt(-180),title:se(`scroll_tabs_left`),type:`button`,children:Q.jsx(EG,{})}),Q.jsx(fK,{"data-scrollbar":`none`,onScroll:tt,onWheel:e=>{let t=Te.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:Te,children:lt.map(t=>t.kind===`group`?Q.jsxs(pK,{$color:t.group.color,children:[Q.jsxs(mK,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{it(),j?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),it(),te?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>fe(null),onDragOver:e=>{(de&&de!==t.group.id||L)&&e.preventDefault()},onDragStart:e=>{fe(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(de){if(de===t.group.id)return;n.preventDefault(),o&&ne?.(de,o.id,a),fe(null)}else L&&!r.some(e=>e.id===L)&&(n.preventDefault(),o&&c(L,o.id,a,t.group.id),ue(null))},onPointerEnter:e=>st(t.group,e.currentTarget),onPointerLeave:at,title:t.group.collapsed?se(`expand_group`):se(`collapse_group`),type:`button`,children:[Q.jsx(hK,{style:{background:t.group.color}}),Q.jsx(gK,{children:t.group.name}),Q.jsx(_K,{children:t.group.count}),Q.jsx(vK,{$collapsed:t.group.collapsed,children:Q.jsx(eK,{})})]}),t.tabs.map(dt)]},`group-${t.group.id}`):dt(t.tab))}),I.right&&Q.jsx(xK,{onClick:()=>nt(180),title:se(`scroll_tabs_right`),type:`button`,children:Q.jsx(eK,{})}),Q.jsx(eq,{"data-shortcut":Tg(D.newTab),onClick:s,title:se(`new_tab`),type:`button`,children:Q.jsx(no,{size:13})}),Q.jsx(EK,{...ft})]}),pe&&(()=>{let t=k.find(e=>e.id===pe.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:c0.createPortal(Q.jsx(yK,{onPointerEnter:ot,onPointerLeave:at,style:{left:pe.left,top:pe.top},children:n.map(e=>Q.jsxs(bK,{$drop:R?.id===e.id?R.after?`after`:`before`:null,$dragging:be===e.id,draggable:!0,onClick:()=>{it(),i(e.id)},onDragEnd:()=>{Se(null),Ce(null)},onDragOver:t=>{if(!be||be===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(R?.id!==e.id||R.after!==r)&&Ce({id:e.id,after:r}),ot()},onDragStart:t=>{Se(e.id),t.dataTransfer.effectAllowed=`move`,ot()},onDrop:n=>{if(!be||be===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();c(be,e.id,n.clientY>r.top+r.height/2,t.id),Se(null),Ce(null),ot()},type:`button`,children:[Q.jsx(sK,{tab:e}),Q.jsx(`span`,{children:e.title})]},e.id))}),document.body)})(),Q.jsx(tq,{...ce,...ft}),Q.jsxs(nq,{children:[Q.jsx(iq,{$active:x,"data-shortcut":Tg(D.splitView),disabled:!S,onClick:C,title:se(x?`close_split_view`:`split_view`),type:`button`,children:Q.jsx(ee,{size:15})}),Q.jsx(iq,{$active:w,"data-shortcut":Tg(D.detailsPanel),disabled:!T,onClick:E,title:se(w?`hide_details_panel`:`show_details_panel`),type:`button`,children:Q.jsx(ge,{size:15})}),Q.jsxs(rq,{$active:y,"data-shortcut":Tg(D.fileTray),onClick:b,title:se(y?`hide_file_tray`:`show_file_tray`),type:`button`,children:[Q.jsx(a,{size:14}),v>0&&Q.jsx(dH,{children:v>9?`9+`:v})]}),Q.jsx(SV,{tabs:e,groups:k,savedGroups:P,onSelect:e=>i(e),onRestoreGroup:e=>ae?.(e),onOpenHistory:e=>oe?.(e),open:g===`tabs`,onOpenChange:e=>_(e?`tabs`:null)}),Q.jsx(hV,{onRestore:r,tabs:n,open:g===`closedTabs`,onOpenChange:e=>_(e?`closedTabs`:null),shortcut:Tg(D.closedTabsPanel)}),Q.jsx(aU,{open:g===`history`,onOpenChange:e=>_(e?`history`:null),shortcut:Tg(D.historyPanel)}),Q.jsx(aG,{currentFolder:O,open:g===`share`,onOpenChange:e=>_(e?`share`:null),shortcut:Tg(D.sharePanel)}),Q.jsx(fH,{tasks:d,onClear:f,onCancel:p,open:m,onOpenChange:h,shortcut:Tg(D.statusCenter)}),Q.jsx(mi,{...u,disabled:!et,open:g===`view`,onOpenChange:e=>_(e?`view`:null),shortcut:Tg(D.viewMenu)}),Q.jsx(aq,{onClick:F.minimize,title:se(`minimize`),type:`button`,children:Q.jsx(nK,{})}),Q.jsx(aq,{onClick:F.toggleMaximize,title:F.maximized?se(`restore`):se(`maximize`),type:`button`,children:F.maximized?Q.jsx(iK,{}):Q.jsx(rK,{})}),Q.jsx(oq,{onClick:F.close,title:se(`close`),type:`button`,children:Q.jsx(tK,{})})]})]})}function oK(e){return e.kind===`files`&&(!ai(e.path)||D(e.path))}function sK({tab:e}){switch(e.kind){case`home`:return Q.jsx(eo,{size:13});case`settings`:return Q.jsx(bi,{size:13});case`recycle`:return Q.jsx(t,{size:13});default:return e.archive?Q.jsx(nt,{size:13}):Q.jsx(cK,{place:e.place})}}function cK({place:e}){return e?Q.jsx(Sb,{place:e,size:13}):Q.jsx(da,{size:13})}var lK=R.header`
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
`,uK=R.span`
    display: grid;
    place-items: center;
    align-self: center;
    width: 20px;
    height: 20px;
    margin-left: 12px;
    flex-shrink: 0;
`,dK=R.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,fK=R.div`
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
`,pK=R.div`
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
`,mK=R.button`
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
`,hK=R.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,gK=R.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_K=R.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,vK=R.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,yK=R.div`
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
    ${ba}
`,bK=R.button`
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
`,xK=R.button`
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
`,SK=R.button`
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
`,CK=R.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wK=R.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,TK=R.span`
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
`,EK=R.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,eq=R.button`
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
`,tq=R.div`
    flex: 1;
    min-width: 28px;
`,nq=R.div`
    display: flex;
    flex-shrink: 0;
`,rq=R.button`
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
`,iq=R.button`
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
`,aq=R.button`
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
`,oq=R(aq)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function sq(){let[e,t]=J.useState(null),n=J.useRef(null),r=J.useRef(void 0);return J.useEffect(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?c0.createPortal(Q.jsx(cq,{tooltip:e}),document.body):null}function cq({tooltip:e}){let t=J.useRef(null),[n,r]=J.useState(()=>Math.max(8,e.center-120)),[i,a]=J.useState(()=>e.bottom+6);return J.useLayoutEffect(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),Q.jsxs(lq,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[Q.jsx(uq,{children:e.text}),e.shortcut&&Q.jsx(dq,{children:e.shortcut})]})}var lq=R.div`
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
    ${g}
`,uq=R.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,dq=R.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,fq=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function pq(e){return`"${e.replaceAll(`"`,``)}"`}function mq(e){let t=document.documentElement.style;for(let n of fq){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${pq(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function hq(){return G.available?(await G.request(`app.fonts`)).fonts??[]:[]}var gq=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],_q=`yafm.recycle.columns`,vq=`yafm.recycle.preview`,yq=`yafm.recycle.mode`,bq=`yafm.recycle.gridSize`,xq=`yafm.recycle.iconSize`;function Sq(){let e=u1(_q),t=gq.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function Cq(){return u1(vq)??!0}function wq(){let e=u1(yq);return e===`list`||e===`grid`||e===`auto`?e:`auto`}function Tq(){return c1(bq,148)}function Eq(){return c1(xq,18)}function eJ(e,t,n=t){return e===`orphans`?[]:e===`all`?t.filter(e=>!e.isOrphan):n.filter(e=>!e.isOrphan&&e.removable)}function tJ(e){return e.filter(e=>e.isOrphan)}function nJ({deviceName:e,code:t,onAccept:n,onReject:r}){let i=U(),a=J.useRef(null);return av({onCancel:r,onConfirm:n,initialFocus:a}),c0.createPortal(Q.jsx(tv,{$zIndex:4500,children:Q.jsxs(rJ,{role:`alertdialog`,"aria-modal":`true`,children:[Q.jsxs(iJ,{children:[Q.jsx(bt,{size:15}),i(`pair_for_sharing`)]}),Q.jsx(aJ,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),Q.jsx(oJ,{children:t}),Q.jsx(sJ,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),Q.jsxs(cJ,{children:[Q.jsx(Cr,{onClick:r,type:`button`,children:i(`reject`)}),Q.jsx(lJ,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var rJ=R(nv)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,iJ=R(rv)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,aJ=R.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,oJ=R.div`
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
`,sJ=R.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,cJ=R(iv)`
    margin-top: 4px;
`,lJ=R(xn)`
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
`;function uJ(e){if(!e)return null;let t=e.trim().replace(/\//g,`\\`);if(!t.startsWith(`\\\\`))return null;let n=t.slice(2),r=n.indexOf(`\\`),i=(r<0?n:n.slice(0,r)).toLowerCase();if(i!==`wsl.localhost`&&i!==`wsl$`)return null;if(r<0)return``;let a=n.slice(r+1),o=a.indexOf(`\\`);return(o<0?a:a.slice(0,o)).trim()}function dJ(e){return uJ(e)!==null}function fJ(e,t){let n=uJ(e);if(n===null)return!0;let r=t.map(e=>e.trim()).filter(e=>e.length>0);if(n.length===0)return r.length>0;let i=n.toLowerCase();return r.some(e=>e.toLowerCase()===i)}async function pJ(){return G.available?(await G.request(`fs.wsl.distros`)).distros??[]:[]}var mJ=new Map,hJ=new Map;function gJ(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function _J(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function vJ(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=gJ(e,t);if(r.length===0)return;let i=mJ.get(n);i||(i=new Map,mJ.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?(i.delete(r),i.size===0&&mJ.delete(n)):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function yJ(e){let t=`${e} `;for(let n of mJ.keys())(n===e||n.startsWith(t))&&(mJ.delete(n),hJ.set(n,(hJ.get(n)??0)+1));hJ.set(e,(hJ.get(e)??0)+1)}function bJ(e,t){let n=mJ.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=hJ.get(t)??0,a=new Set,o=Date.now()+15e3,s=!1,c=()=>{s=!0;for(let e of a)window.clearTimeout(e);a.clear(),e.removeEventListener(`wheel`,c,!0),e.removeEventListener(`pointerdown`,c,!0),e.removeEventListener(`touchstart`,c,!0),e.removeEventListener(`keydown`,c,!0)},l=()=>{if(s)return;if((hJ.get(t)??0)!==i){c();return}let n=!1;for(let[t,i]of r){let r=_J(e,t);if(!r){n=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(n=!0)}if(n&&Date.now()<o){let e=window.setTimeout(()=>{a.delete(e),l()},250);a.add(e)}};return e.addEventListener(`wheel`,c,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,c,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,c,{capture:!0,passive:!0}),e.addEventListener(`keydown`,c,!0),l(),c}var xJ=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function SJ(e){return e?e instanceof HTMLInputElement?!xJ.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function CJ(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(SJ(t))return t;return null}function wJ(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function TJ(){let e=U(),[t,n]=J.useState(null);if(J.useEffect(()=>{let e=e=>{if(e.defaultPrevented)return;let t=CJ(e.target)??CJ(document.activeElement),r=t?wJ(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:Q.jsx(at,{size:14}),disabled:!t.cuttable,onSelect:()=>{t0(t.text),r&&(r.focus(),document.execCommand(`delete`))}},{label:e(`copy`),icon:Q.jsx(an,{size:14}),disabled:!i,onSelect:()=>void t0(t.text)},{label:e(`paste`),icon:Q.jsx(be,{size:14}),onSelect:()=>void Ep().then(e=>{r&&e&&function(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}(r,e)})}]:[{label:e(`copy`),icon:Q.jsx(an,{size:14}),onSelect:()=>void t0(t.text)}];return Q.jsx(l0,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var EJ=R.button`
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
`,eY=R.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,tY=J.lazy(()=>m3(()=>import(`./OverviewView-BtUJNb0w.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([16,17,18,19]))),nY=J.lazy(()=>m3(()=>import(`./SettingsView-DhOVJdnD.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([20,17,18,19]))),rY=J.lazy(()=>m3(()=>import(`./GalleryView-CaAF1siQ.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([21,17,18]))),iY=J.lazy(()=>m3(()=>import(`./RecycleView-DBRh8Uy4.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([22,17,18,19]))),aY=J.lazy(()=>m3(()=>import(`./HistoryView-XdeyNOix.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([23,17,18]))),oY=0,sY=new Set;function cY(e){sY.add(e),G.send({type:`app.navigate.done`,payload:{path:e}})}var lY=20,uY=5e3,dY=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],fY=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function pY(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var mY=1e3,hY=2e4,gY=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function _Y(e){return e.history[e.index]??oO(`home`)}function vY(e){return sO(_Y(e))??`files`}function yY(e){let t=_Y(e);return sO(t)?``:e.listing?.path||t}function bY(e,t){return!t||!/^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(t)||t.split(/[\\/]/).includes(`..`)?!0:N(e.path,t)}function xY(e){if(vY(e)!==`files`)return null;let t=e.listing?.parent;if(t)return t;let n=yY(e);return n?fe(n):null}function SY(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||vY(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function CY(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||id().iconSize,gridSize:e.view?.gridSize||t.gridSize||id().gridSize,sort:e.view?.sort??id().sort,sortDescending:e.view?.sortDescending??id().sortDescending,columns:t.columns??id().columns??[],showListCategories:t.showListCategories??!1,showGridCategories:t.showGridCategories??!0}}function wY(e=oO(`home`)){return oY+=1,{id:`tab-${oY}`,listing:null,loading:!sO(e),error:null,history:[e],index:0,fresh:!0,view:null}}function TY(e){let t=ga(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function EY(e){return ai(e)?vo(e):void 0}function eX(e,t){return e.fullPath===t.fullPath&&e.isDirectory===t.isDirectory&&e.size===t.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem&&e.linkCount===t.linkCount&&e.iconSource===t.iconSource&&e.linkTarget===t.linkTarget&&e.linkValid===t.linkValid&&e.isEncrypted===t.isEncrypted}function tX(e,t,n){if(!e||!N(e.path,t.path)||e.entries.length<=t.entries.length||e.view?.sort!==t.view?.sort||e.view?.sortDescending!==t.view?.sortDescending)return t;let r=new Set(t.entries.map(e=>P(e.fullPath))),i=e.entries.length-1;for(;i>=0&&!r.has(P(e.entries[i].fullPath));)i--;if(i<0)return t;let a=new Map;for(let t=0;t<=i&&a.size<r.size;t++){let n=e.entries[t],i=P(n.fullPath);r.has(i)&&a.set(i,n)}let o=[],s=!1;for(let e of t.entries){let t=a.get(P(e.fullPath));if(!t){o.push(e);continue}let n=eX(t,e);o.push(n?t:e),n||(s=!0)}let c=[...o,...e.entries.slice(i+1)];c.length>t.total&&(c.length=Math.max(t.total,0));let l=c.length===e.entries.length&&c.every((t,n)=>t===e.entries[n]);return{...t,entries:l?e.entries:c,signature:l?e.signature:e.signature+1,ordered:s&&(n.sort===`modified`||n.sort===`created`)?!1:t.ordered,folderSizes:{...e.folderSizes,...t.folderSizes},counts:{...e.counts,...t.counts}}}function nX(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function rX(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function iX(e){let[t,n]=J.useState(null),[r,i]=J.useState(10);return J.useLayoutEffect(()=>{let n=e.current;if(!n||!t){i(10);return}let r=0,a=new Set,o=()=>{let e=n.getBoundingClientRect(),r=t.getBoundingClientRect();if(r.width<=0||r.height<=0)return;let a=Array.from(n.querySelectorAll(`[data-preview-strip]`),e=>e.getBoundingClientRect()),o=fF(e,r.width,r.height,a);i(e=>e===o?e:o)},s=()=>{r===0&&(r=requestAnimationFrame(()=>{r=0,o()}))},c=typeof ResizeObserver>`u`?null:new ResizeObserver(s);c?.observe(n),c?.observe(t);let l=()=>{let e=new Set(n.querySelectorAll(`[data-preview-strip]`)),t=!1;for(let n of a)e.has(n)||(c?.unobserve(n),a.delete(n),t=!0);for(let n of e)a.has(n)||(c?.observe(n),a.add(n),t=!0);t&&s()},u=typeof MutationObserver>`u`?null:new MutationObserver(l);return u?.observe(n,{childList:!0,subtree:!0}),window.addEventListener(`resize`,s),l(),o(),()=>{cancelAnimationFrame(r),u?.disconnect(),c?.disconnect(),window.removeEventListener(`resize`,s)}},[e,t]),{setCard:n,bottom:r}}function aX(){let e=U(),n=op(),[r,i]=J.useState(()=>[wY()]),[s,c]=J.useState(()=>r[0].id),[l,d]=J.useState(()=>new Set([r[0].id])),f=J.useRef(r[0].id),[p,m]=J.useState([]),[g,_]=J.useState([]),[v,y]=J.useState(null),[x,C]=J.useState(null),[w,T]=J.useState(null),[D,k]=J.useState(()=>{let e=c1(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[ee,M]=J.useState(!1),[ne,re]=J.useState(!1),[ie,oe]=J.useState(!1),F=J.useRef(null),ce=J.useRef(null),[I,le]=J.useState(()=>n?.places?.places??[]),[L,ue]=J.useState(()=>n?.drives?.drives??[]),[me,he]=J.useState(()=>n?.info&&n.info.platform!==`web`?n.info:null),[ge,_e]=J.useState(()=>n?.update??null),[ve,ye]=J.useState(null),be=pF(),xe=function(){let[e,t]=J.useState(fm);return J.useEffect(()=>(pm.add(t),()=>{pm.delete(t)}),[]),e}(),[Se,R]=J.useState(null);J.useEffect(()=>(xm(e=>R(e)),()=>xm(null)),[]),J.useEffect(()=>{if(!Se)return;let t=null,n=!0;return sg(Se.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:cg(e)},()=>void 0),()=>{n=!1,cg(t)}},[Se]);let[Ce,we]=J.useState(t_),[Te,Ee]=J.useState(0),[z,et]=J.useState(0),[tt,rt]=J.useState(0),[B,at]=J.useState(null),ot=J.useRef(0),[st,ct]=J.useState(t_),[lt,ut]=J.useState(0),[dt,ft]=J.useState(0),[pt,mt]=J.useState(0),[ht,_t]=J.useState(0),vt=J.useRef(ht);vt.current=ht;let[yt,bt]=J.useState(()=>n?.recent?.entries??[]),[xt,St]=J.useState(10),[V,Ct]=J.useState(null),Tt=sa(ia(V?.themeMode)),Et=J.useMemo(()=>(V?.favorites??[]).map(e=>P(e.path)),[V?.favorites]),[en,tn]=J.useState(0),[H,rn]=J.useState(()=>mg()),[sn,ln]=J.useState(0),[un,dn]=J.useState(0),[fn,mn]=J.useState(0),[hn,gn]=J.useState(null),vn=J.useRef(null),[,yn]=J.useState(0),[xn,Sn]=J.useState(!0),[Cn,wn]=J.useState(()=>{let e=c1(`yafm.preview.width`,320);return e>=220?e:320}),[Tn,er]=J.useState(null),[tr,nr]=J.useState(null),[rr,ir]=J.useState({kind:null,info:null}),[ar,or]=J.useState(`primary`),[sr,cr]=J.useState(null),[lr,ur]=J.useState(null),[fr,pr]=J.useState(null),[mr,gr]=J.useState(null),[yr,br]=J.useState(null),[xr,Sr]=J.useState(null),[Cr,wr]=J.useState({primary:0,secondary:0}),[Tr,ti]=J.useState({primary:null,secondary:null}),[ni,ri]=J.useState(null),[oi,si]=J.useState([]),[ci,li]=J.useState({}),[ui,W]=J.useState(!1),[di,fi]=J.useState(null),pi=J.useRef(null),[mi,hi]=J.useState(null),[gi,_i]=J.useState(null),vi=J.useRef([]),yi=J.useRef([]),[xi,Si]=J.useState([]),[Ci,wi]=J.useState([]),[Ti,Ei]=J.useState(!1),[ta,na]=J.useState(Sq),[ra,aa]=J.useState(Cq),[oa,ca]=J.useState(wq),[la,ua]=J.useState(Tq),[da,fa]=J.useState(Eq),pa=J.useCallback(e=>{na(e),function(e){d1(_q,e)}(e)},[]),ma=J.useCallback(e=>{aa(e),function(e){d1(vq,e)}(e)},[]),ha=J.useCallback(e=>{e.mode&&(ca(e.mode),function(e){d1(yq,e)}(e.mode)),e.gridSize!==void 0&&(ua(e.gridSize),function(e){l1(bq,e)}(e.gridSize)),e.iconSize!==void 0&&(fa(e.iconSize),function(e){l1(xq,e)}(e.iconSize))},[]),_a=J.useMemo(()=>Ti?new Set(Ci.map(e=>e.path)):new Set,[Ci,Ti]),[va,ba]=J.useState(!1),[xa,Sa]=J.useState([]),[Ta,Ea]=J.useState(null),eo=J.useRef(0),to=J.useCallback(()=>{ba(!0)},[]),K=r.find(e=>e.id===s)??r[0],q=vY(K),io=_Y(K);J.useEffect(()=>{G.available&&hO(va,{items:xa,clipboardItems:Ci,clipboardMove:Ti,currentDirectory:q===`files`?io:``}).catch(()=>void 0)},[va,xa,Ci,Ti,q,io]),J.useEffect(()=>{if(!G.available)return;let e=0,t=()=>{window.clearTimeout(e),e=window.setTimeout(()=>{(async()=>{await gO();let e=await _O();e!==null&&ba(e)})()},300)};return window.addEventListener(`focus`,t),()=>{window.removeEventListener(`focus`,t),window.clearTimeout(e)}},[]);let ao=yY(K),oo=q===`files`?K.listing?.parent??fe(ao):null,co=K.splitWith?r.find(e=>e.id===K.splitWith):void 0,lo=q===`files`&&co!==void 0,mo=ee||ne,go=co?yY(co):``,_o=co?co.listing?.parent??fe(go):null,So=lo&&co&&ar===`secondary`?co:K,wo=V?.defaultView??id(),To=CY(So,wo),Eo=J.useRef(wo);Eo.current=wo,J.useEffect(()=>{bn(V?.accentColor,V?.secondaryColor,Tt)},[V?.accentColor,V?.secondaryColor,Tt]),J.useEffect(()=>{mq(V?.fonts)},[V?.fonts]),J.useEffect(()=>{V&&!(V.archivePasswordAutoDecrypt??uu().archivePasswordAutoDecrypt)&&ho.clear()},[V?.archivePasswordAutoDecrypt]),J.useEffect(()=>{hr(V?.timeFormat,V?.timeFormatPattern),vr(V?.relativeTime,V?.relativeTimeWindowMinutes)},[V?.timeFormat,V?.timeFormatPattern,V?.relativeTime,V?.relativeTimeWindowMinutes]),J.useEffect(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!V?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[V?.backgroundSource]),J.useEffect(()=>(so(e=>new Promise(t=>{Ea({id:++eo.current,prompt:e,resolve:t})})),()=>so(null)),[]),J.useEffect(()=>{or(`primary`)},[s]),J.useEffect(()=>{ct(t_),ft(0),mt(0)},[q]),J.useEffect(()=>{ft(0)},[st.query,st.matchCase,st.regex]),J.useEffect(()=>{ft(e=>pt===0?0:Math.min(e,pt-1))},[pt]);let es=To.columns.includes(`linkCount`),ts=J.useRef(es);ts.current=es;let ns=J.useMemo(()=>{let e={},t=gI(V,``,me?.platform),n={};for(let[e,t]of Object.entries(V?.placeNames??{}))n[P(e)]=t;for(let t of I)e[P(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=P(t),i=I.find(e=>P(e.path)===r);e[r]={name:n[r]??i?.name??(ga(t)||t),path:t,kind:`folder`,icon:i?.icon??V?.placeIcons?.[t]??null}}return e},[I,V,me?.platform]),rs=ED(),is=tO(),as=J.useMemo(()=>({places:ns,useIcons:V?.systemIcons===!1}),[ns,V?.systemIcons]),os=V?.defaultView?.showImages??id().showImages,ss=V?.defaultView?.imageStripHeight??id().imageStripHeight,cs=V?.defaultView?.showListCategories??id().showListCategories,ls=V?.defaultView?.showGridCategories??id().showGridCategories,us=q===`home`?Q.jsx(ii,{size:13}):q===`settings`?Q.jsx(bi,{size:13}):q===`recycle`?Q.jsx(t,{size:13}):q===`gallery`?Q.jsx(Ca,{size:13}):q===`history`?Q.jsx(j,{size:13}):void 0,fs=Ce.open&&Ce.query.length>0,ms=J.useDeferredValue(Ce),hs=So.listing,[gs,_s]=J.useState(!1),[vs,ys]=J.useState(null),bs=J.useRef(null),xs=J.useRef(0),Ss=J.useRef(``),Cs=J.useRef(null),ws=J.useRef(0),Ts=J.useRef(null),Es=J.useRef(null),Y=fs&&(hs?.entries.length??0)>1500&&!gs&&rS(),ec=J.useMemo(()=>{if(!Y||!hs)return null;let e=[hs.path,hs.signature,as],t=Ts.current,n=t!==null&&e.length===t.shape.length&&e.every((e,n)=>e===t.shape[n]),r=t!==null&&n&&t.entries.length<=hs.entries.length&&(t.entries.length===0||t.entries[0]===hs.entries[0]&&t.entries[t.entries.length-1]===hs.entries[t.entries.length-1]);if(t&&r)return hs.entries.length>t.entries.length&&function(e,t,n,r,i){for(let a=n;a<r;a++)e.push(C9(t[a],i))}(t.labels,hs.entries,t.entries.length,hs.entries.length,as),t.entries=hs.entries,{labels:t.labels,generation:t.generation,count:hs.entries.length};let i=T9(hs.entries,as),a=++ws.current;return Ts.current={shape:e,entries:hs.entries,labels:i,generation:a},{labels:i,generation:a,count:hs.entries.length}},[Y,hs?.entries,hs?.path,hs?.signature,as]),tc=J.useMemo(()=>({searching:!0,query:{query:ms.query,matchCase:ms.matchCase,regex:ms.regex},mode:`dim`,sort:`name`,descending:!1,ordered:!1,matchOnly:!0}),[ms.query,ms.matchCase,ms.regex]),nc=J.useMemo(()=>v9(tc),[tc]),rc=J.useRef(ec);rc.current=ec,J.useEffect(()=>{if(!Y||bs.current)return;let e=oS(e=>{e.generation===rc.current?.generation&&e.request===xs.current&&ys({generation:e.generation,request:e.request,specKey:Ss.current,matched:e.matched})},()=>_s(!0));e?(bs.current=e,Cs.current=null,ys(null)):_s(!0)},[Y]),J.useEffect(()=>{let e=bs.current;if(!Y||!e||!ec)return;let t=Cs.current;!t||t.generation!==ec.generation?(e.snapshot(ec.generation,{labels:ec.labels}),Cs.current={generation:ec.generation,length:ec.count}):t.length<ec.count?(e.append(ec.generation,{labels:ec.labels.slice(t.length,ec.count)}),Cs.current={generation:ec.generation,length:ec.count}):t.length>ec.count&&(e.snapshot(ec.generation,{labels:ec.labels}),Cs.current={generation:ec.generation,length:ec.count})},[Y,ec?.generation,ec?.count]),J.useEffect(()=>{let e=bs.current;if(!Y||!e||!ec)return;let t=++xs.current;Ss.current=nc,e.query(ec.generation,t,tc)},[Y,ec?.generation,ec?.count,tc,nc]),J.useEffect(()=>()=>{bs.current?.dispose(),bs.current=null,Cs.current=null},[]),J.useEffect(()=>{fs||(Es.current=null)},[fs]);let ic=J.useMemo(()=>{if(!fs||!hs)return[];let e=hs.entries;if(Y){let t=ec,n=vs;if(t&&n&&n.generation===t.generation&&n.specKey===nc&&n.matched.length===e.length){let r=[];for(let t=0;t<e.length;t++)n.matched[t]===1&&r.push(e[t].fullPath);return Es.current={entries:e,generation:t.generation,hits:r},r}let r=Es.current;return r!==null&&ec!==null&&r.generation===ec.generation&&r.entries.length<=e.length&&(r.entries===e||r.entries.length===0||r.entries[0]===e[0]&&r.entries[r.entries.length-1]===e[r.entries.length-1])&&r?r.hits:[]}let t={query:ms.query,matchCase:ms.matchCase,regex:ms.regex},n=[];for(let r of e)m9(C9(r,as),t)&&n.push(r.fullPath);return n},[fs,ms,hs,as,Y,ec,nc,vs]);J.useEffect(()=>{Ee(0)},[Ce.query,Ce.matchCase,Ce.regex,So.listing?.path]);let ac=ic.length===0?-1:Math.min(Te,ic.length-1);J.useEffect(()=>{d(e=>e.has(s)?e:new Set([s]))},[s]);let oc=J.useRef(null),sc=iX(oc),cc=_Y(So),lc=function(e,t){return`${e} ${t}`}(So.id,cc),uc=J.useRef({key:lc,ready:!So.loading});uc.current={key:lc,ready:!So.loading},J.useEffect(()=>{let e=oc.current;if(!e)return;let t=t=>{uc.current.ready&&vJ(e,t.target,uc.current.key)};return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let dc=J.useRef(null);J.useEffect(()=>{let e=dc.current;dc.current={tab:So.id,key:lc},e&&e.tab===So.id&&e.key!==lc&&yJ(e.key)},[So.id,lc]),J.useEffect(()=>{let e=oc.current;if(e)return bJ(e,lc)},[lc]);let fc=J.useCallback(()=>{we(e=>({...e,open:!1,query:``})),Ee(0)},[]),pc=J.useCallback(()=>{we(e=>({...e,open:!0})),et(e=>e+1)},[]),mc=J.useCallback(()=>{ct(e=>({...e,open:!0})),ut(e=>e+1)},[]),hc=J.useCallback(()=>{ct(t_),ft(0),mt(0)},[]),gc=J.useCallback(e=>{ft(t=>pt===0?0:(Math.min(t,pt-1)+e+pt)%pt)},[pt]),_c=J.useCallback(e=>{we(t=>({...t,open:!0,query:t.open?t.query+e:e})),et(e=>e+1)},[]),vc=J.useCallback(e=>{Ee(t=>ic.length===0?0:(Math.min(t,ic.length-1)+e+ic.length)%ic.length)},[ic.length]),X=J.useRef({tabs:r,activeId:s,activePane:ar});X.current={tabs:r,activeId:s,activePane:ar};let yc=J.useRef(V);yc.current=V;let bc=J.useRef(!1),xc=J.useRef([]),Sc=J.useRef(!1),Cc=J.useCallback((e,t)=>{i(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),wc=J.useRef(new Map),Tc=J.useRef(new Set),Ec=J.useCallback(e=>{let t=(wc.current.get(e)??0)+1;return wc.current.set(e,t),Tc.current.delete(e),()=>wc.current.get(e)===t},[]),rl=J.useRef(new Map),il=J.useRef(new Map),al=J.useRef(new Map),ol=J.useCallback((e,t)=>{let n=al.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),sl=J.useCallback(e=>{let t=rl.current.get(e.path),n=il.current.get(e.path),r=ol(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[ol]),cl=J.useCallback((e,t)=>{G.available&&t&&!cn(t)&&!A(t)&&e===SY(X.current)&&G.send({type:`fs.focus`,payload:{path:t}})},[]),ll=J.useCallback(e=>{!e||cn(e)||A(e)||bf(e).catch(()=>void 0)},[]),ul=J.useCallback(async(e,t,n)=>{if(!(t&&(cn(t)||A(t)||ai(t))))try{let r=(await af(t,ts.current)).listing;if(!n()||!r||!bY(r,t))return;Cc(e,e=>{if(!e.loading)return{};let n=e.history[e.index];return t&&n!==void 0&&!sO(n)&&!N(n,t)?{}:{listing:sl({...r,total:r.entries.length,signature:0}),view:r.view??null}})}catch{}},[Cc,sl]),dl=J.useRef(new Map),fl=J.useCallback(async(e,t,n=!1,r)=>{let i=el(t??``),a=Ec(e);fc(),cl(e,t);let o=!n||!X.current.tabs.find(t=>t.id===e)?.listing,s=!n&&t!==void 0;Cc(e,e=>{if(!s)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&N(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{o&&ul(e,t,a);let c=t&&cn(t)?await c7(t,n?X.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):t&&A(t)?await w7(t,n?X.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await xd(t,!0,ts.current,vt.current,t?r?.password??EY(t):void 0,e,n,i);if(!a())return;if(r&&bo(c)&&Co(r.archive,r.password).catch(()=>void 0),c.unchanged){Cc(e,()=>({loading:!1})),n||ll(c.path);return}if(tl(i,c.path,c.total),nl(i,c.path,c.entries.length,c.total),!bY(c,t))throw Error(`The listing answered for another folder.`);Cc(e,e=>({listing:sl(n&&e.listing?tX(e.listing,c,CY(e,Eo.current)):c),view:c.view??null,loading:!1,error:null,fresh:!1,history:s?e.history.map((t,n)=>n===e.index?c.path:t):e.history,index:e.index})),n||ll(c.path)}catch(i){if(!a())return;let o=X.current.tabs.find(t=>t.id===e),s=t&&t.length>0?t:o?yY(o):``,c=fe(s),l=wa(i);if(s&&!cn(s)&&!A(s)&&fo(uo(i))){let o=_n(s),c=uo(i),l=vo(o);l&&yo(o);let u=await y1(o,!!l||po(c)||!!r);if(!a())return;if(u){Z(e,t,n,{archive:o,password:u});return}}Cc(e,e=>({listing:{path:s,parent:c,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:l,history:n?e.history:e.history.map((t,n)=>n===e.index&&s||t),index:e.index}))}},[Ec,Cc,ll,cl,fc,ul,sl]),Z=J.useCallback((e,t,n=!1,r)=>{let i=fl(e,t,n,r).finally(()=>{dl.current.get(e)===i&&dl.current.delete(e)});return dl.current.set(e,i),i},[fl]),pl=J.useRef(new Set),ml=J.useRef(new Set),hl=J.useRef(new Map),gl=J.useRef(0);J.useEffect(()=>{if(hl.current.size!==0)for(let[e,t]of[...hl.current]){let n=r.find(e=>e.id===t.id)?.listing;if((wc.current.get(t.id)??0)!==t.token||!n||!N(n.path,t.path)||n.signature!==t.signature||(n.view?.sort??`name`)!==t.sort||(n.view?.sortDescending??!1)!==t.descending){hl.current.delete(e),t.settle(!1);continue}let i=t.offset+t.count;n.entries.length===i&&n.entries[i-1]===t.lastEntry?(hl.current.delete(e),t.settle(!0)):n.entries.length!==t.offset&&(hl.current.delete(e),t.settle(!1))}},[r]);let _l=(e,t,n,r,i)=>`${e} ${t} ${P(n)} ${r} ${+!!i}`,vl=J.useCallback((e,t,n)=>Tc.current.has(e)?function(e,t){return[...e].sort((e,n)=>cp(e,n,t.sort,t.sortDescending))}(t,n):t,[]),yl=J.useCallback(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||vY(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0))return;let i=wc.current.get(e)??0,a=n.view?.sort??`name`,o=n.view?.sortDescending??!1,s=_l(e,i,n.path,a,o);if(ml.current.has(s))return;let c=`${s} ${r}`;if(pl.current.add(c))try{let s=await Cd(n.path,r,a,o);J.startTransition(()=>{Cc(e,c=>{let l=c.listing;if((wc.current.get(e)??0)!==i||!l||!N(l.path,n.path)||l.entries.length!==r||l.signature!==n.signature||(l.view?.sort??`name`)!==a||(l.view?.sortDescending??!1)!==o||(l.total??0)!==(n.total??0))return{};let u=[...l.entries,...ol(l.path,s.entries)],d=s.total,f=vl(e,u,CY(t,wo));return d>0&&f.length>=d&&Tc.current.delete(e),{listing:{...l,entries:f,total:d}}})})}catch{}finally{pl.current.delete(c)}},[ol,Cc,vl,wo]),bl=J.useCallback(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||vY(t)!==`files`||!n||n.entries.length>=(n.total??0))return;let r=wc.current.get(e)??0,i=n.view?.sort??`name`,a=n.view?.sortDescending??!1,o=_l(e,r,n.path,i,a);if(ml.current.add(o))try{let t=n.entries.length,o=n.total??0,s=0;for(;t<o;){if((wc.current.get(e)??0)!==r)return;let c=X.current.tabs.find(t=>t.id===e)?.listing;if(!c||!N(c.path,n.path)||c.signature!==n.signature||(c.view?.sort??`name`)!==i||(c.view?.sortDescending??!1)!==a)return;let l=await Cd(n.path,t,i,a,void 0,Math.min(mY,Math.max(o-t,1)));if((wc.current.get(e)??0)!==r)return;if(l.entries.length===0)break;let u=ol(n.path,l.entries),d=t,f=l.total,p=++gl.current;if(!await new Promise(t=>{hl.current.set(p,{id:e,token:r,path:n.path,signature:n.signature,sort:i,descending:a,offset:d,count:u.length,lastEntry:u[u.length-1],settle:t}),J.startTransition(()=>{Cc(e,t=>{let o=t.listing;return(wc.current.get(e)??0)!==r||!o||!N(o.path,n.path)||o.entries.length!==d||o.signature!==n.signature||(o.view?.sort??`name`)!==i||(o.view?.sortDescending??!1)!==a?{}:{listing:{...o,entries:[...o.entries,...u],total:f}}})})}))return;s+=u.length,t+=u.length,o=f}if(s===0)return;Tc.current.delete(e)}catch{}finally{ml.current.delete(o)}},[ol,Cc]),xl=J.useCallback(async e=>{await bl(e)},[bl]),Sl=So.id,Cl=vY(So),wl=So.listing?.entries.length??0,eu=So.listing?.total??0;J.useEffect(()=>{Ce.open&&Ce.query.length!==0&&(Cl!==`files`||wl>=eu||bl(Sl))},[Ce.open,Ce.query,Sl,Cl,wl,eu,bl]),J.useEffect(()=>{if(hp(To.mode,So.listing?.entries)!==`grid`||Cl!==`files`||wl>=eu||eu>hY||cn(So.listing?.path??``)||A(So.listing?.path??``))return;let e=window.setTimeout(()=>void bl(Sl),300);return()=>window.clearTimeout(e)},[To.mode,So.listing?.entries,Sl,Cl,wl,eu,bl,So.listing?.path]);let tu=J.useCallback((e,t)=>{let n=cO(t);n&&(sO(n)?(fc(),Ec(e),Cc(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Z(e,n))},[Ec,Z,Cc,fc]),nu=J.useCallback(async(e,t,n,r)=>{let i=el(t);if(fc(),sO(t)){Ec(e),Cc(e,()=>({index:n,listing:null,loading:!1,error:null,fresh:!1}));return}let a=Ec(e);cl(e,t),Cc(e,()=>({index:n,listing:null,loading:!0,error:null,fresh:!1}));try{!cn(t)&&!A(t)&&ul(e,t,a);let o=cn(t)?await c7(t):A(t)?await w7(t):await xd(t,!0,ts.current,vt.current,r?.password??EY(t),e,!1,i);if(!a())return;if(r&&bo(o)&&Co(r.archive,r.password).catch(()=>void 0),ll(o.path),o.unchanged){Cc(e,()=>({loading:!1}));return}if(tl(i,o.path,o.total),nl(i,o.path,o.entries.length,o.total),!bY(o,t))throw Error(`The listing answered for another folder.`);Cc(e,e=>({listing:sl(o),view:o.view??null,loading:!1,error:null,history:e.history.map((e,t)=>t===n?o.path:e),index:n}))}catch(i){if(!a())return;let o=wa(i);if(!cn(t)&&!A(t)&&fo(uo(i))){let o=_n(t),s=uo(i),c=vo(o);c&&yo(o);let l=await y1(o,!!c||po(s)||!!r);if(!a())return;if(l){nu(e,t,n,{archive:o,password:l});return}}Cc(e,e=>({listing:{path:t,parent:fe(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:o,history:e.history.map((e,r)=>r===n?t:e),index:n}))}},[Ec,Cc,ll,cl,fc,ul,sl]),ru=J.useCallback((e,t=!0,n=!0)=>{let{tabs:r,activeId:a}=X.current,o=(n?r.find(e=>e.id===a&&!e.hidden):void 0)?.group,s={...wY(e??oO(`home`)),group:o};return i(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&c(s.id),e&&!sO(e)&&Z(s.id,e),s.id},[Z]),iu=J.useCallback(e=>{for(let t of X.current.tabs)vY(t)===`files`&&N(yY(t),e)&&Z(t.id,e,!0)},[Z]),au=J.useCallback((e,t)=>{let n=ga(t);for(let r of X.current.tabs)r.listing?.entries.some(t=>N(t.fullPath,e))&&Cc(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>N(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[Cc]),ou=J.useRef(new Map);J.useLayoutEffect(()=>{let e=new Map;for(let t of r){let n=t.listing?.path??t.history[t.index]??``;if(n&&!A(n)&&ai(n)){let t=_n(n);e.set(P(t),t)}}let t=[...ou.current].filter(([t])=>!e.has(t)).map(([,e])=>e);ou.current=e,t.length>0&&(h(t),tf(t),yn(e=>e+1))},[r]);let su=J.useCallback((e,t=!1)=>{t?ru(oO(e)):tu(X.current.activeId,oO(e))},[ru,tu]),cu=J.useCallback(()=>{let e=pi.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),lu=J.useCallback(e=>{let{tabs:t,activeId:n}=X.current,r=new Set(e);for(let e of t)r.has(e.id)&&e.splitWith&&r.add(e.splitWith);let a=t.filter(e=>r.has(e.id));if(a.length===0)return;let o=!1;for(let e of a)e.hidden||(o=!0,yi.current.push(_Y(e)),yi.current.length>lY&&yi.current.shift());o&&Si([...yi.current]);let s=t.filter(e=>!r.has(e.id));if(s.length===0){let e=wY();i([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);i(s),r.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),fu=J.useCallback(e=>lu([e]),[lu]),pu=J.useCallback(()=>{let e=yi.current.pop();if(!e)return;Si([...yi.current]);let t={...wY(e),fresh:!1};i(e=>[...e,t]),c(t.id),vY(t)===`files`&&Z(t.id,yY(t))},[Z]),mu=J.useCallback(e=>{let t=yi.current,n=t[e];if(!n)return;t.splice(e,1),Si([...t]);let r={...wY(n),fresh:!1};i(e=>[...e,r]),c(r.id),vY(r)===`files`&&Z(r.id,yY(r))},[Z]),hu=J.useCallback(e=>{let t=X.current.tabs.find(t=>t.id===e);if(!t)return;let n={...wY(_Y(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};i(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),vY(n)===`files`&&Z(n.id,yY(n),!0)},[Z]),gu=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=X.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}d(new Set([e])),f.current=e,c(e)}},_u=J.useCallback((e,t)=>{i(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),vu=(t,n)=>{let r={id:pY(),name:t.trim()||e(`group`),color:n??dY[p.length%dY.length],collapsed:!1};return m(e=>[...e,r]),r},yu=(e,t)=>{i(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},bu=(e,t)=>m(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Cu=(e,t)=>m(n=>n.map(n=>n.id===e?{...n,color:t}:n)),wu=e=>{m(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Tu=e=>{m(t=>t.filter(t=>t.id!==e)),i(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Eu=e=>{let t=X.current.tabs.filter(t=>t.group===e);m(t=>t.filter(t=>t.id!==e)),t.length>0&&lu(t.map(e=>e.id))},nd=e=>{let t=p.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let r={id:pY(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...wY(_Y(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:r.id}));m(e=>[...e,r]),i(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),c(a[0].id);for(let e of a)vY(e)===`files`&&Z(e.id,yY(e),!0)},rd=e=>{let t=p.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(_(e=>[...e,{name:t.name,color:t.color,tabs:n.map(_Y)}]),m(t=>t.filter(t=>t.id!==e)),lu(n.map(e=>e.id)))},ad=e=>{let t=g[e];if(!t)return;let n={id:pY(),name:t.name,color:t.color,collapsed:!1},r=t.tabs.map(e=>({...wY(e),fresh:!1,group:n.id}));if(r.length!==0){m(e=>[...e,n]),i(e=>[...e,...r]),_(t=>t.filter((t,n)=>n!==e)),c(r[0].id);for(let e of r){if(vY(e)!==`files`)continue;let t=yY(e);Z(e.id,t,!0),sO(t)||ll(t)}}},od=(e,t)=>{if(!g[e]||t.length===0)return;let n=new Set(t),r=X.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(_Y);r.length!==0&&(_(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),lu(t))},sd=e=>{let t={...wY(),group:e};i(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),m(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},cd=(e,t,n=!1)=>{i(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},ld=e=>{i(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},ud=e=>{i(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},pd=(e,t)=>{let n=x;C(null),n&&(n.kind===`rename-group`?bu(n.group,e):yu(n.tabs,vu(e,t).id))},md=t=>{let n=r.filter(e=>!e.hidden),i=n.find(e=>e.id===t);if(!i)return[];let o=n.filter(e=>l.has(e.id)).map(e=>e.id),s=o.includes(t)&&o.length>1?o:[t],c=s.length>1,u=s.every(e=>n.find(t=>t.id===e)?.pinned),d=s.filter(e=>n.find(t=>t.id===e)?.group),f=[{label:e(`new_group`),icon:Q.jsx(no,{size:14}),onSelect:()=>C({kind:`new-group`,tabs:s})},...p.map(e=>({label:e.name,icon:Q.jsx(cX,{style:{background:e.color}}),checked:s.every(t=>n.find(e=>e.id===t)?.group===e.id),onSelect:()=>yu(s,e.id)}))];d.length>0&&f.push({label:e(`remove_from_group`),icon:Q.jsx(pn,{size:14}),separatorBefore:!0,onSelect:()=>yu(s,null)}),g.forEach((t,n)=>{f.push({label:`${t.name} (${t.tabs.length})`,icon:Q.jsx(lX,{$color:t.color}),onSelect:()=>od(n,s),...n===0?{group:e(`saved_groups`)}:{}})});let m=[];return c||m.push({label:e(`duplicate`),icon:Q.jsx(an,{size:14}),onSelect:()=>hu(i.id)}),m.push({label:c?`${e(u?`unpin_tabs`:`pin_tabs`)} (${s.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:Q.jsx(de,{size:14}),onSelect:()=>_u(s,!u)}),m.push({label:e(`group`),icon:Q.jsx(a,{size:16}),children:f,onSelect:()=>void 0}),m.push({label:c?`${e(`close_tabs`)} (${s.length})`:e(`close_tab`),icon:Q.jsx(pn,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of s)fu(e)}}),m},hd=(e,t,n)=>{l.has(e)||(d(new Set([e])),f.current=e),y({x:t,y:n,tab:e})},gd=n=>{let r=p.find(e=>e.id===n);return r?[{label:e(`new_tab_in_group`),icon:Q.jsx(no,{size:14}),onSelect:()=>sd(r.id)},{label:e(`duplicate_group`),icon:Q.jsx(an,{size:14}),onSelect:()=>nd(r.id)},{label:e(`save_group`),icon:Q.jsx(nt,{size:14}),onSelect:()=>rd(r.id)},{label:e(`rename_group`),icon:Q.jsx(E,{size:14}),separatorBefore:!0,onSelect:()=>C({kind:`rename-group`,group:r.id,value:r.name})},{label:r.collapsed?e(`expand_group`):e(`collapse_group`),icon:Q.jsx(nn,{size:12}),onSelect:()=>wu(r.id)},{label:e(`color`),icon:Q.jsx(Er,{size:16}),children:dY.map((t,n)=>({label:e(fY[n]),icon:Q.jsx(cX,{style:{background:t}}),checked:r.color===t,onSelect:()=>Cu(r.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:Q.jsx(pn,{size:14}),separatorBefore:!0,onSelect:()=>Tu(r.id)},{label:e(`delete_group`),icon:Q.jsx(t,{size:14}),danger:!0,onSelect:()=>Eu(r.id)}]:[]},_d=J.useCallback((e,t=!1)=>{t?ru(e):tu(SY(X.current),e??oO(`home`))},[tu,ru]),yd=J.useCallback(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),bd=J.useCallback((e,t)=>{X.current.tabs.find(t=>t.id===e)?.splitWith===t&&(i(e=>e.filter(e=>e.id!==t)),Cc(e,()=>({splitWith:void 0})),or(`primary`))},[Cc]),Sd=J.useCallback(()=>{F.current!==null&&window.clearTimeout(F.current),F.current=null,ce.current=null,re(!1)},[]),cf=J.useCallback(()=>{let e=ce.current;Sd(),e&&bd(e.hostId,e.paneId)},[Sd,bd]);J.useEffect(()=>()=>{F.current!==null&&window.clearTimeout(F.current),F.current=null,ce.current=null},[]),J.useEffect(()=>{if(!ee)return;let e=0,t=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>M(!1))});return()=>{cancelAnimationFrame(t),cancelAnimationFrame(e)}},[ee]);let lf=J.useCallback(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||vY(n)!==`files`)return;if(ce.current?.hostId===t){Sd(),M(!0);return}ce.current&&cf();let r=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(r){if(b()){bd(t,r.id);return}ce.current={hostId:t,paneId:r.id},re(!0),F.current=window.setTimeout(()=>{F.current=null,ce.current=null,bd(t,r.id),re(!1)},200);return}let a=yY(n),o={...wY(a),hidden:!0};re(!1),M(!b()),i(e=>[...e,o]),Cc(t,()=>({splitWith:o.id})),Z(o.id,a),or(`primary`)},[Sd,cf,Z,Cc,bd]),uf=J.useCallback(e=>{wn(e)},[]),df=J.useCallback(e=>{l1(`yafm.preview.width`,e)},[]),ff=J.useCallback((e,t,n)=>ir(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),pf=J.useCallback((e,t)=>ff(`gallery`,e,t),[ff]),mf=J.useCallback((e,t)=>ff(`recycle`,e,t),[ff]),hf=J.useCallback(e=>_i({tabId:s,kind:q,text:e}),[s,q]),gf=lo?ar===`secondary`?tr??Tn:Tn??tr:Tn,_f=lo&&ar===`secondary`?Cr.secondary:Cr.primary,yf=q===`files`?gf:rr.kind===q?rr.info:null,xf=q===`files`?_f>1?u(e,_f,`k_1_item_selected`,`count_items_selected`):void 0:rr.kind===q?rr.note:void 0,Sf=J.useMemo(()=>q===`files`&&K.listing?function(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return u(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:ya(n)})}(e,K.listing):gi?.tabId===s&&gi.kind===q?gi.text:``,[q,K.listing,s,e,gi]),Ef=q===`files`?K.listing?.git??null:null,ep=me&&me.platform!==`web`?me:null,tp=!ep&&!G.available,np=J.useRef(null),rp=e=>{e.preventDefault();let t=np.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1);oe(!0);let r=0,i=-1,a=!1,o=()=>{r=0,i>=0&&k(i)},s=e=>{i=Math.min(Math.max((e.clientX-t.left)/n,.2),.8),a=!0,r===0&&(r=requestAnimationFrame(o))},c=()=>{window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),r!==0&&(cancelAnimationFrame(r),r=0),a&&i>=0&&(k(i),l1(`yafm.split.ratio`,i)),oe(!1)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)},ip=(e,t,n)=>{t&&cr({x:e.clientX,y:e.clientY,directory:t,refresh:n})},ap=J.useCallback((e,t)=>{wr(n=>n[e]===t?n:{...n,[e]:t})},[]),sp=J.useCallback(e=>ap(`primary`,e),[ap]),up=J.useCallback(e=>ap(`secondary`,e),[ap]);J.useEffect(()=>{q!==`files`&&wr(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[q]);let dp=(e,t)=>{Cr[e]!==0&&ti(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},fp=async(e,t=!1)=>{let n=sr;if(cr(null),!n)return;let r=e===null?await ch(n.directory,t):await fh(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;fc(),ri(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},pp=J.useCallback(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===SY(X.current));if(!t||t.index<=0)return;let n=t.history[t.index-1];n!==void 0&&nu(t.id,n,t.index-1)},[nu]),mp=J.useCallback(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===SY(X.current));if(!t||t.index>=t.history.length-1)return;let n=t.history[t.index+1];n!==void 0&&nu(t.id,n,t.index+1)},[nu]),gp=J.useCallback(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===SY(X.current)),n=t?xY(t):null;n&&_d(n)},[_d]),_p=J.useRef(null),vp=J.useCallback(()=>{for(let e of X.current.tabs)e.listing&&Z(e.id,e.listing.path,!0)},[Z]),yp=J.useCallback(e=>{gn(e),Ct(t=>t&&{...t,showHidden:e.showHidden}),mn(e=>e+1),vp()},[vp]),xp=J.useCallback(e=>{G.available&&Tf(e).then(yp,()=>void 0)},[yp]),Sp=J.useCallback(()=>{G.available&&Cf().then(gn,()=>gn(null))},[]),Cp=J.useCallback(e=>{e.length!==0&&(Sa(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),to())},[to]),wp=J.useCallback(async e=>{let t=await ih(e);t.length!==0&&Cp(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Cp]),Tp=J.useCallback(e=>{let t=new Set(e);Sa(e=>e.filter(e=>!t.has(e.path)))},[]),Ep=J.useCallback(async e=>{let t=yc.current;if(!t)return;let n=await ih(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>P(e.path))),i=n.filter(e=>!r.has(P(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};Ct(a),await xu(a),ln(e=>e+1)},[]),em=J.useCallback(async e=>{let t=yc.current;if(!t)return;let n=new Set(e.map(P)),r=(t.favorites??[]).filter(e=>!n.has(P(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};Ct(i),await xu(i),ln(e=>e+1)},[]),tm=J.useCallback(()=>Sa([]),[]),nm=J.useRef(-1),rm=J.useCallback(e=>{wi(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Ei(e.move),e.entries.length>0&&to()},[to]),im=J.useCallback(async()=>{if(G.available)try{let e=await Em();nm.current=e.sequence,rm(e)}catch{}},[rm]),am=J.useCallback(async e=>{e.length!==0&&await wm(e,!1)&&await im()},[im]),om=J.useRef(xa);om.current=xa;let sm=J.useRef(va);sm.current=va;let cm=J.useRef(!1);J.useEffect(()=>{let e=V?.trayAutoShow??uu().trayAutoShow,t=t=>{e&&Tx(t)&&(sm.current||(cm.current=!0),to())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{cm.current&&window.setTimeout(()=>{cm.current&&om.current.length===0&&ba(!1),cm.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),window.addEventListener(Cx,i),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),window.removeEventListener(Cx,i),document.removeEventListener(`dragleave`,s)}},[to,V?.trayAutoShow]),J.useEffect(()=>{let e=e=>{let t=e.dataTransfer;t&&(e.type===`drop`||Tx(t))&&e.preventDefault()};return window.addEventListener(`dragenter`,e),window.addEventListener(`dragover`,e),window.addEventListener(`drop`,e),()=>{window.removeEventListener(`dragenter`,e),window.removeEventListener(`dragover`,e),window.removeEventListener(`drop`,e)}},[]);let lm=J.useCallback(async()=>{let e=om.current;if(e.length>0){let t=await ih(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Sa(e=>e.filter(e=>n.has(e.path)))}await im()},[im]),um=J.useCallback(()=>{lm(),mn(e=>e+1),vp()},[lm,vp]),dm=J.useCallback(()=>{cm.current=!1,va?ba(!1):to()},[to,va]),mm=J.useCallback(async(t,n,r)=>{let i=await eh(t,n,r);if(i.cancelled)return;if(!i.ok){$(i.error??e(`the_files_could_not_be_transferred`));return}r&&Tp(t),mn(e=>e+1),vp(),im();let{tabs:a,activeId:o,activePane:s}=X.current,c=a.find(e=>e.id===SY({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&N(yY(c),n)&&(ot.current+=1,at({directory:n,paths:i.created,token:ot.current}))},[vp,im,Tp]);J.useEffect(()=>{if(G.available)return dr(`tray.action`,e=>{switch(e.type){case`close`:cm.current=!1,ba(!1);break;case`add`:wp(e.paths??[]);break;case`remove`:Tp(e.paths??[]);break;case`clear`:tm();break;case`copy`:am(e.paths??[]);break;case`drag-active`:cm.current=!1;break;case`transfer`:{let t=e.paths??[],n=e.target??``;t.length>0&&n&&mm(t,n,e.move!==!1)}}})},[wp,Tp,tm,am,mm]),J.useEffect(()=>{if(!G.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await ig(),t=n&&e.some(e=>{let t=vi.current.find(t=>t.id===e.id);return!t||t.state!==e.state});vi.current=e,si(e),t&&W(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),G.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let hm=J.useCallback(()=>{ag().then(()=>ig().then(e=>{vi.current=e,si(e)},()=>void 0))},[]),gm=J.useCallback(e=>{og(e)},[]);J.useEffect(()=>{if(!G.available)return;let e=()=>{lg().then(li,()=>void 0)};return e(),dr(`fs.busy.changed`,t=>{t?.entries?li(ug(t.entries)):e()})},[]),J.useEffect(()=>{if(!G.available)return;let e=!0,t=async()=>{if(!(document.hidden||!document.hasFocus()&&!sm.current))try{let t=await Em();if(!e||t.sequence===nm.current)return;nm.current=t.sequence,rm(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[rm]);let _m=J.useCallback(async e=>{let t=e?await xh():await Sh();t.ok?(mn(e=>e+1),vp()):t.error&&!t.error.startsWith(`Nothing to`)&&$(t.error)},[vp]),vm=J.useRef(es);J.useEffect(()=>{vm.current!==es&&(vm.current=es,vp())},[es,vp]);let ym=J.useCallback((e,t,n=!1)=>{let{tabs:r}=X.current,i=r.find(t=>t.id===e);if(!i||vY(i)!==`files`)return Promise.resolve();let a=yY(i),o=yc.current?.defaultView??id(),s={mode:i.view?.mode??o.mode,iconSize:i.view?.iconSize||o.iconSize||id().iconSize,gridSize:i.view?.gridSize||o.gridSize||id().gridSize,sort:i.view?.sort??id().sort,sortDescending:i.view?.sortDescending??id().sortDescending,...t};return Cc(e,()=>({view:s})),_p.current!==null&&(window.clearTimeout(_p.current),_p.current=null),n?nf(a,s).then(()=>void 0):(_p.current=window.setTimeout(()=>{_p.current=null,nf(a,s)},250),Promise.resolve())},[Cc]),bm=J.useCallback(e=>{ym(SY(X.current),e)},[ym]),Sm=J.useCallback(e=>{let t=yc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??id(),columns:e}};Ct(n),xu(n)},[]),Cm=J.useCallback(e=>{let t=yc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??id(),showImages:e}};Ct(n),xu(n)},[]),Tm=J.useCallback(e=>{let t=yc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??id(),showListCategories:e}};Ct(n),xu(n)},[]),nh=J.useCallback(e=>{let t=yc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??id(),showGridCategories:e}};Ct(n),xu(n)},[]),rh=J.useCallback(e=>{let t=yc.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??id(),imageStripHeight:e}};Ct(n),xu(n)},[]),sh=J.useCallback(e=>{let t=yc.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??id(),gridSize:e.gridSize}};Ct(n),xu(n)},[]),lh=J.useCallback((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||vY(i)!==`files`||!i.listing)return;let a=yY(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Cc(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),rf(a,t,n,r)},[Cc]),uh=J.useCallback((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=CY(n,yc.current?.defaultView??id());ym(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending},!0).catch(()=>void 0).then(()=>Z(e,yY(n),!0))},[ym,Z]),dh=J.useCallback((e,t,n=!1,r)=>{i(i=>{let a=i.findIndex(t=>t.id===e);if(a<0||e===t)return i;let o=r===void 0?i[a]:{...i[a],group:r??void 0,pinned:!r&&i[a].pinned},s=i.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?i:(s.splice(n?c+1:c,0,o),s)})},[]),ph=J.useCallback(()=>{of().then(le,()=>le([]))},[]),mh=J.useCallback(async e=>{_(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(cO),n=t.some(e=>e!==null&&dJ(e))?await pJ().catch(()=>[]):[],r=t.map(e=>e!==null&&(!dJ(e)||fJ(e,n))?e:null);if(!r.some(e=>e!==null))return!1;let a=new Set(e.pinnedTabs??[]),o=r.map((t,n)=>t!==null&&(e.restoreTabs||a.has(n)));if(!o.some(Boolean))return!1;let s=r.map((e,t)=>t).filter(e=>o[e]),l=s.map(e=>({...wY(r[e]),fresh:!1,pinned:a.has(e)})),u=new Map(s.map((e,t)=>[e,t])),d=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>u.get(e)).filter(e=>e!==void 0&&!l[e].pinned);if(e.length!==0){d.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)l[n]={...l[n],group:t.id}}}i(l),m(d);let f=Math.min(Math.max(u.get(e.activeTab??0)??0,0),l.length-1),p=l[f].group;if(p&&d.some(e=>e.id===p&&e.collapsed)){let e=l.findIndex(e=>!e.group||!d.some(t=>t.id===e.group&&t.collapsed));e>=0&&(f=e)}c(l[f].id);let h=l[f];return(vY(h)===`files`?Z(h.id,yY(h),!0):Promise.resolve()).then(()=>{for(let e of l)e!==h&&vY(e)===`files`&&Z(e.id,yY(e),!0)}),!0},[Z]),hh=J.useCallback(e=>{let t=xc.current;if(xc.current=[],t.length===0)return;let n=t.filter(e=>!sY.has(e));for(let e of t)n.includes(e)||cY(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){tu(r[0].id,n[0]),cY(n[0]);for(let e of n.slice(1))ru(e,!0,!1),cY(e);return}let i=n.map(e=>{let t=ru(e,!0,!1);return cY(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[ru,tu]),gh=J.useCallback(()=>{du().then(e=>{Ct(e),St(e.recentLimit),Sp();let t=`${e.showHidden??``}|${e.hideDotfiles??``}`;vn.current!==null&&vn.current!==t&&(mn(e=>e+1),vp()),vn.current=t;let n=vg(e.shortcuts);rn(n),function(e){xg=e.trim()}(bg(n,`openInNewTab`)),ln(e=>e+1),bc.current||(bc.current=!0,mh(e).then(e=>hh(e),()=>hh(!1)))},()=>{St(10),bc.current=!0,hh(!1)})},[hh,vp,Sp,mh]),_h=J.useCallback(()=>{vf().then(bt,()=>bt([]))},[]);J.useEffect(()=>dr(`history.changed`,()=>{_h(),tn(e=>e+1)}),[_h]);let vh=J.useCallback(()=>{sf().then(ue,()=>ue([]))},[]);J.useEffect(()=>{if(G.available)return G.on(e=>{e.type===`fs.drives.changed`&&vh()})},[vh]);let yh=r.filter(e=>!e.hidden),bh=yh.map(_Y),Ch=Math.max(yh.findIndex(e=>e.id===s),0),wh=yh.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Th=p.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:yh.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),Eh=JSON.stringify([bh,Ch,wh,Th,g]);J.useEffect(()=>{if(!V)return;let e=(V.pinnedTabs?.length??0)>0||(V.tabGroups?.length??0)>0||(V.savedTabGroups?.length??0)>0;if(!V.restoreTabs&&!e&&wh.length===0&&Th.length===0&&g.length===0)return;let t=setTimeout(()=>void Su(bh,Ch,wh,Th,g),700);return()=>clearTimeout(t)},[Eh,V?.restoreTabs]),J.useEffect(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&vY(n)===`files`&&Z(n.id,yY(n),!0);let r=op();r?.places||ph(),gh(),r?.drives||vh()},[Z,ph,gh,vh]),J.useEffect(()=>{let e=op()?.info;if(e&&e.platform!==`web`)return;let t=!0,n,r=e=>{bp().then(i=>{t&&(i.platform===`web`?(he(e=>e&&e.platform!==`web`?e:i),n=window.setTimeout(()=>r(e+1),uY)):he(i))},()=>{if(!t)return;let i=Math.min(300*2**Math.min(e,4),uY);n=window.setTimeout(()=>r(e+1),i)})};return r(0),()=>{t=!1,n!==void 0&&window.clearTimeout(n)}},[]),J.useEffect(()=>{if(op()||En().then(_e,()=>_e(null)),G.available)return dr(`update.checked`,()=>{En().then(_e,()=>_e(null))})},[]),J.useEffect(()=>{if(!G.available)return;let t=dr(`share.pair.request`,e=>{e.requestId&&e.code&&T({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=dr(`share.pair.code`,t=>{t.code&&$(e(`pairing_code_code`,{code:t.code}))}),r=dr(`share.pair.result`,t=>{t.ok===!1&&$(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),J.useEffect(()=>{let e=setInterval(()=>{document.hidden||vh()},3e4);return()=>clearInterval(e)},[vh]),J.useEffect(()=>{if(q===`home`){if(Sc.current)_h(),vh();else{Sc.current=!0;let e=op();e?.recent?.entries||_h(),e?.drives?.drives||vh()}}},[q,K.id,_h,vh]),J.useEffect(()=>{if(G.available)return dr(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;El(t).then(e=>{Object.keys(e).length!==0&&(rX(al.current,t,e),i(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),J.useEffect(()=>{if(!G.available)return;let e=G.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>G.send({type:`app.ready`}),200)});return G.send({type:`app.ready`}),e},[]),J.useEffect(()=>{if(G.available)return dr(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=X.current,r=e.startup===!0;r&&sY.has(t)?cY(t):r&&!bc.current?xc.current.includes(t)||xc.current.push(t):(r&&n.length===1&&n[0].fresh?tu(n[0].id,t):sO(t)?tu(SY(X.current),t):ru(t,!0,!1),r&&cY(t))})},[tu,ru]),J.useEffect(()=>{if(G.available)return dr(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Tl(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(nX(rl.current,t,e),i(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(nX(il.current,t,n),i(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),J.useEffect(()=>{let e=e=>{if(e_(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),pp();return}if(e.key===`BrowserForward`){e.preventDefault(),mp();return}if(e.key===`Escape`&&Ce.open){e.preventDefault(),fc();return}let t=Cg(e);if(yg(H,`closeTab`,t)&&(e.preventDefault(),fu(SY(X.current))),yg(H,`newTab`,t)&&(e.preventDefault(),ru()),yg(H,`reopenTab`,t)&&(e.preventDefault(),pu()),yg(H,`goBack`,t)&&(e.preventDefault(),pp()),yg(H,`goForward`,t)&&(e.preventDefault(),mp()),yg(H,`goUp`,t)&&(e.preventDefault(),gp()),yg(H,`find`,t)&&(e.preventDefault(),q===`files`?pc():mc()),yg(H,`location`,t)&&(e.preventDefault(),dn(e=>e+1)),yg(H,`home`,t)){e.preventDefault();let t=I.find(e=>e.kind===`home`)?.path;t&&_d(t)}yg(H,`iconsView`,t)&&(e.preventDefault(),q===`files`&&bm({mode:`grid`})),yg(H,`detailsView`,t)&&(e.preventDefault(),q===`files`&&bm({mode:`list`})),yg(H,`nextTab`,t)&&(e.preventDefault(),yd(1)),yg(H,`previousTab`,t)&&(e.preventDefault(),yd(-1)),yg(H,`hidden`,t)&&(e.preventDefault(),wf().then(yp,()=>void 0)),yg(H,`undo`,t)&&(e.preventDefault(),_m(!0)),yg(H,`redo`,t)&&(e.preventDefault(),_m(!1)),yg(H,`statusCenter`,t)&&(e.preventDefault(),fi(null),W(e=>!e)),yg(H,`historyPanel`,t)&&(e.preventDefault(),W(!1),fi(e=>e===`history`?null:`history`)),yg(H,`sharePanel`,t)&&(e.preventDefault(),W(!1),fi(e=>e===`share`?null:`share`)),yg(H,`closedTabsPanel`,t)&&(e.preventDefault(),W(!1),fi(e=>e===`closedTabs`?null:`closedTabs`)),yg(H,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(W(!1),fi(e=>e===`view`?null:`view`))),yg(H,`fileTray`,t)&&(e.preventDefault(),dm()),yg(H,`detailsPanel`,t)&&(e.preventDefault(),q===`files`||q===`recycle`||q===`gallery`)&&Sn(e=>!e),yg(H,`overview`,t)&&(e.preventDefault(),fi(null),W(!1),su(`home`)),yg(H,`recycleBin`,t)&&(e.preventDefault(),fi(null),W(!1),su(`recycle`)),yg(H,`gallery`,t)&&(e.preventDefault(),fi(null),W(!1),su(`gallery`)),yg(H,`settings`,t)&&(e.preventDefault(),fi(null),W(!1),su(`settings`)),yg(H,`sidebar`,t)&&(e.preventDefault(),cu()),yg(H,`splitView`,t)?(e.preventDefault(),lf()):Object.keys(H).some(e=>e!==`openInNewTab`&&yg(H,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),_c(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[H,q,Ce.open,fu,pu,ru,pp,mp,gp,pc,mc,fc,_c,bm,yd,_d,I,vp,_m,lf,su,cu,dm,yp]),J.useEffect(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),pp()):(e.button===4||e.button===9)&&(e.preventDefault(),mp())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[pp,mp]),J.useEffect(()=>{if(G.available)return dr(`app.navigation`,e=>{switch(e?.direction){case`back`:pp();break;case`forward`:mp()}})},[pp,mp]);let eg=J.useMemo(()=>{let e=new Set;for(let t of r){if(vY(t)!==`files`)continue;let n=yY(t);if(!(!n||cn(n)||A(n))){if(ai(n)){let t=fe(_n(n));t&&e.add(t)}else e.add(n)}}return[...e]},[r]),tg=eg.join(`\0`);J.useEffect(()=>{if(!G.available)return;let e=()=>G.send({type:`fs.watch`,payload:{paths:eg,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[tg,s]);let ng=vY(So)===`files`?yY(So):``,dg=cn(ng)||A(ng)?``:ng;J.useEffect(()=>{G.available&&G.send({type:`fs.focus`,payload:{path:dg||null}})},[dg]);let fg=J.useCallback(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||vY(n)!==`files`||n.loading)return;let r=yY(n);r&&Z(n.id,r,!0)},[Z]),pg=J.useRef(new Map),hg=J.useRef(s);J.useEffect(()=>{if(hg.current===s)return;hg.current=s;let e=Date.now();e-(pg.current.get(s)??0)<1e3||(pg.current.set(s,e),fg())},[s,fg]),J.useEffect(()=>{if(!G.available)return;let e=()=>{document.visibilityState===`visible`&&fg()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[fg]),J.useEffect(()=>{if(!G.available)return;let e=e=>{if(document.hidden)return;let{tabs:t,activeId:n}=X.current;for(let r of t){if(vY(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=yY(r);t&&(cn(t)||A(t))&&Z(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Z]);let gg=J.useCallback((e,t)=>{let n=!0;for(let r of X.current.tabs){let i=r.listing;if(vY(r)!==`files`||!i||!N(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>N(t.fullPath,e.path)))){n=!1;continue}let a=CY(r,wo);Cc(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>N(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(lp(i,l,a),0,l),(n.total??0)>i.length&&Tc.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[Cc,wo]);J.useEffect(()=>{if(G.available)return dr(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&gg(t,e.entries))return;let n=X.current.tabs.filter(e=>vY(e)===`files`&&N(yY(e),t)),r=X.current.tabs.filter(e=>{let n=yY(e);return vY(e)===`files`&&n.length>0&&ai(n)&&N(_n(n),t)});if(n.length!==0||r.length!==0){ps(t);for(let e of r){let n=X.current.tabs.find(t=>t.id===e.id),r=n?yY(n):``;n&&vY(n)===`files`&&!n.loading&&ai(r)&&N(_n(r),t)&&Z(e.id,r,!0)}n.length!==0&&(vd(t),xd(t,!0,es,0,void 0,void 0,!0).then(e=>{let t=async t=>{let n=dl.current.get(t);n&&await n;let r=X.current.tabs.find(e=>e.id===t);r&&vY(r)===`files`&&r.listing&&N(r.listing.path,e.path)&&Cc(t,()=>({listing:sl(tX(r.listing,e,CY(r,wo)))}))};for(let e of n)t(e.id)},()=>void 0))}})},[es,Z,Cc,gg,wo,sl]);let _g=K.index>0,wg=K.index<K.history.length-1,Eg=(e,t)=>{let n=CY(e,wo),r=e.listing?.archive??null,i=r?.isArchive===!0,a=i&&r?.writable===!0;return Q.jsx(SS,{platform:me?.platform,busyPaths:ci,confirmDelete:V?.confirmDelete??uu().confirmDelete,cutPaths:_a,previewVideoAudio:V?.previewVideoAudio??uu().previewVideoAudio,previewVideoAutoplay:V?.previewVideoAutoplay??uu().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?er:nr,onActivate:()=>or(t?`primary`:`secondary`),enableShortcuts:!lo||(t?ar===`primary`:ar===`secondary`),error:e.error,find:e.id===So.id?{...Ce,currentPath:ac<0?null:ic[ac]}:void 0,selectMatchesToken:e.id===So.id?tt:0,selectRequest:e.id===So.id?B:null,imageStripHeight:ss,listing:e.listing,loading:e.loading,onImageStripHeight:rh,readOnly:i&&!a||cn(e.listing?.path??``)||A(e.listing?.path??``),onOpen:(t,n)=>{n?ru(t):Z(e.id,t)},onOpenFile:(t,n)=>{cn(t)?u7(t).catch(e=>void $(wa(e))):A(t)?E7(t).catch(e=>void $(wa(e))):o(t)?(async()=>{ei(t)||await fd(t)?n?ru(t):await Z(e.id,t):dd(t)})():ai(t)?(async()=>{let e=await ef(t,vt.current,EY(t));if(!e.path&&fo(e.errorStatus)){let n=_n(t),r=vo(n);r&&yo(n);let i=await y1(n,!!r);i&&(e=await ef(t,vt.current,i),function(e){return typeof e==`string`&&e.length>0}(e.path)&&Co(n,i).catch(()=>void 0))}e.path?dd(e.path):e.error&&$(e.error)})():dd(t)},onRefresh:()=>{let t=e.listing?.path;t&&iu(t)},onLoadMore:()=>void yl(e.id),onLoadRest:()=>void bl(e.id),onEnsureComplete:()=>void xl(e.id),onRename:au,onSelectionCountChange:t?sp:up,onSetTags:(t,n,r)=>lh(e.id,t,n,r),selectionMenuRequest:t?Tr.primary:Tr.secondary,onSort:t=>uh(e.id,t),showSortControls:!0,onPaste:um,onClipboardChanged:()=>void im(),onTransfer:mm,onAddToTray:e=>void wp(e),onAddFavorite:e=>void Ep(e),onRemoveFavorite:e=>void em(e),favoritePaths:Et,onExtractArchive:(e,t)=>void y_(e,t),onExtractArchiveEntries:(e,t)=>void g_(e,t),onOpenAsArchive:e=>void S_(e),onAddToStartMenu:(e,t,n)=>void x_(e,t,n),openOnSingleClick:V?.openOnSingleClick??uu().openOnSingleClick,pendingRename:ni&&t===(ar===`primary`)&&N(ni.directory,e.listing?.path??``)?ni.path:null,pendingRenameToken:ni?.token??0,refreshToken:fn,shortcuts:H,showCheckboxes:V?.showCheckboxes??uu().showCheckboxes,showImages:os,view:n})},n_=Ce.open&&Q.jsx(aF,{current:ac,focusToken:z,matchCase:Ce.matchCase,mode:Ce.mode,onClose:fc,onMatchCase:()=>we(e=>({...e,matchCase:!e.matchCase})),onMode:()=>we(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>vc(1),onPrevious:()=>vc(-1),onQuery:e=>we(t=>({...t,query:e})),onRegex:()=>we(e=>({...e,regex:!e.regex})),query:Ce.query,regex:Ce.regex,total:ic.length,onSelectMatches:ic.length>0?()=>rt(e=>e+1):void 0}),r_=ed(q===`files`?K.listing:null),i_=ed(co?co.listing:null),a_=r_.archived,o_=r_.writable,s_=r_.encrypted,c_=r_.actionsVisible,l_=r_.extractable,u_=r_.encodable,f_=r_.supportsInPlace,h_=async(e,t,n)=>{let r=_n(e),i=await Td(r,t,vt.current,EY(r),n.deleteAfter,n);if(!i.ok&&fo(i.errorStatus)){let e=vo(r);e&&yo(r);let a=await y1(r,!!e||po(i.errorStatus));a&&(i=await Td(r,t,vt.current,a,n.deleteAfter,n),xo(i.ok,i.written)&&Co(r,a).catch(()=>void 0))}return i.cancelled?{error:null,nested:[]}:{error:i.ok?null:i.error??``,nested:i.ok?i.nestedSkipped??[]:[]}},g_=async(t,n)=>{if(t.length===0)return;let r=_n(t[0]),i=fe(r),a=n===`here`?i:await p1(i??void 0);if(!a)return;let o=await Ed(t,a,vt.current,EY(r));if(!o.ok&&fo(o.errorStatus)){let e=vo(r);e&&yo(r);let n=await y1(r,!!e||po(o.errorStatus));n&&(o=await Ed(t,a,vt.current,n),xo(o.ok,o.written)&&Co(r,n).catch(()=>void 0))}if(o.cancelled)return;if(!o.ok){$(o.error??e(`could_not_extract_the_archive`));return}ds(),iu(a);let s=fe(a);s&&iu(s)},__=async(e,t)=>{let n=fe(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t;if(N(e,ao))t=K.listing?.entries??[];else{let n=async t=>await xd(e,!1,!1,vt.current,t);try{t=(await n(EY(e))).entries}catch(r){let i=uo(r);if(!fo(i))throw r;let a=vo(e);a&&yo(e);let o=await y1(e,!!a||po(i));if(!o)return null;try{let r=await n(o);t=r.entries,bo(r)&&Co(e,o).catch(()=>void 0)}catch(e){return $(wa(e)),null}}}r=!(t.length===1&&t[0].isDirectory)}let i=ro(n);return r?`${n.replace(/[\\/]+$/,``)}${i}${TY(e)}`:n},v_=async(t,n)=>{let r=[],i=[];for(let{archive:e,target:a}of t){let o=await h_(e,a,n);i.push(...o.nested),o.error!==null&&r.push(o.error.length>0&&t.length>1?`${ga(e)}: ${o.error}`:o.error)}ds();for(let e of new Set([...t.map(e=>e.target),ao]))iu(e);let a=[];if(r.length>0&&a.push(`${e(`could_not_extract_the_archive`)}
${r.join(`
`)}`),i.length>0&&a.push(`${e(`some_inner_archives_were_not_extracted`)}
${i.join(`
`)}`),a.length>0&&$(a.join(`

`)),r.length>0)return;let o=n.deleteAfter&&ai(ao)?t.find(e=>N(_n(ao),e.archive)):void 0;if(o){let e=fe(o.archive)??ao;Cc(K.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Z(K.id,e,!0)}},y_=async(e,t)=>{let n=e.map(_n);if(n.length===0)return;let r=await td([...new Set(n)]),i=n.map((t,n)=>({archive:t,path:e[n]})).filter(({archive:e})=>{let t=r[e];return t?.isArchive===!0&&t.supportsExtraction===!0});if(i.length===0)return;let a=i.map(({path:e})=>e),o=i.map(({archive:e})=>e),s=o.every(e=>r[e]?.supportsInPlace===!0),c={deleteAfter:t.deleteAfter??!1,inPlace:(t.inPlace??!1)&&s,nested:t.nested};if(t.base===`choose`){let e=await __(o[0],`here`);if(!e)return;pr({paths:a,destination:e,count:o.length,deleteAfter:c.deleteAfter&&s,inPlace:c.inPlace,nested:c.nested??V?.extractNestedArchives??!1,supportsInPlace:s,extractable:!0});return}let l=[];for(let e of o){let n=await __(e,t.base);n&&l.push({archive:e,target:n})}await v_(l,c)},b_=async(e,t)=>{await y_([e],t)},x_=async(t,n,r)=>{if(me?.platform!==`windows`)return;let i=await th(t,n,r);i.ok?r&&!i.pinned&&$(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):$(i.error??e(`could_not_add_the_shortcut`))},S_=async t=>{if(!await wd(t)){$(e(`this_file_could_not_be_opened_as_an_archive`));return}let n=X.current.tabs.find(e=>e.id===X.current.activeId)??X.current.tabs[0];n?(wt(t),Z(n.id,t)):tf([t])},C_=async e=>{l_&&await b_(ao,e)},w_=async()=>{l_&&await b_(ao,{base:`choose`})},T_=e=>{if(!a_||!u_)return;let t=Number(e);_t(t),vt.current=t,Z(K.id,ao,!0)},E_=q===`home`&&!!V?.overviewBanner,e1=Q.jsxs(fX,{children:[Q.jsx(mX,{"data-shortcut":Tg(H.goBack),disabled:!_g,onClick:e=>{K.index>0&&Sg(e)?ru(K.history[K.index-1]):pp()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),gr({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:Q.jsx(O,{})}),Q.jsx(mX,{"data-shortcut":Tg(H.goForward),disabled:!wg,onClick:e=>{K.index<K.history.length-1&&Sg(e)?ru(K.history[K.index+1]):mp()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),gr({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:Q.jsx(ae,{})}),Q.jsx(mX,{"data-shortcut":Tg(H.goUp),disabled:q!==`files`||!oo,onClick:e=>{oo&&(Sg(e)?ru(oo):_d(oo))},title:e(`up_one_level`),type:`button`,children:Q.jsx(pe,{})}),Q.jsx(mF,{focusToken:un,icon:us,label:q===`files`?void 0:e(nO[q]),onContextMenu:q===`files`?(e,t,n)=>br({x:t,y:n,path:e}):void 0,onNavigate:_d,path:q===`files`?ao:io}),q===`files`&&(!a_||o_)&&Q.jsx(mX,{onClick:e=>ip(e,ao,()=>void Z(K.id,ao,!0)),title:e(`new_folder_or_file`),type:`button`,children:Q.jsx(no,{})}),Q.jsx(mX,{"data-shortcut":Tg(H.find),onClick:()=>q===`files`?pc():mc(),title:e(`search`),type:`button`,children:Q.jsx(te,{})}),q===`files`&&Cr.primary>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(eY,{}),Q.jsx(mX,{onClick:e=>dp(`primary`,e),title:e(`selection_menu`),type:`button`,children:Q.jsx(S,{})})]}),Q.jsx(`span`,{ref:hi,style:{display:`contents`}}),a_&&c_&&Q.jsxs(hX,{children:[Q.jsx(eY,{}),s_&&Q.jsxs(gX,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[Q.jsx(gt,{size:12}),e(`encrypted`)]}),l_&&Q.jsx(mX,{onClick:()=>void w_(),onContextMenu:e=>{e.preventDefault(),ur({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:Q.jsx(nt,{})}),u_&&Q.jsx(on,{icon:Q.jsx(_r,{size:15}),onChange:T_,options:gY.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(gY.find(e=>e.value===String(ht))?.label??`auto`)}`,value:String(ht)})]})]}),t1=st.open?{...st,index:dt}:null,n1=t=>{let n=sO(t);return n?e(nO[n]):it(t,rs)??se(t,is)??m_(as,t,uO(t)||e(`files`))},r1=J.useMemo(()=>({columns:ta,gridSize:la,iconSize:da,mode:oa,sort:`name`,sortDescending:!1}),[ta,la,da,oa]),i1=J.useMemo(()=>({...To,columns:[],mode:`grid`}),[To]),a1=hn?.showHidden??V?.showHidden??!1,o1=hn?.dotfilesHidden??(me?.platform===`linux`||me?.platform===`windows`&&(V?.hideDotfiles??uu().hideDotfiles)),s1=J.useMemo(()=>[{id:`hidden`,label:e(`show_hidden_files`),checked:a1,onChange:xp}],[a1,xp,e]),u1=J.useMemo(()=>q===`recycle`?{autoMode:!0,columnList:gq,columns:ta,defaults:id(),global:!1,onChange:ha,onColumns:pa,onShowGridCategories:nh,onShowImages:ma,onShowListCategories:Tm,resetSizes:{iconSize:18},resetWidths:!1,showGridCategories:ls,showImages:ra,showListCategories:cs,toggles:s1,togglesTitle:`display`,view:r1}:q===`gallery`?{columnsPanel:!1,defaults:id(),listIconSize:!1,modeSwitch:!1,onChange:sh,toggles:s1,togglesTitle:`display`,view:i1}:{autoMode:!0,defaults:id(),onChange:bm,onColumns:Sm,onShowGridCategories:nh,onShowImages:Cm,onShowListCategories:Tm,showGridCategories:ls,showImages:os,showListCategories:cs,toggles:s1,togglesTitle:`display`,view:To},[q,ta,ra,r1,pa,ma,ha,i1,sh,To,bm,Sm,os,cs,ls,Cm,Tm,nh,s1]);return Q.jsx(d_,{value:as,children:Q.jsxs(oX,{$rounded:be,children:[Q.jsx(ck,{settings:V,theme:Tt}),Q.jsx(aK,{activeId:K.id,closedTabs:xi,groups:p.map(e=>({...e,count:yh.filter(t=>t.group===e.id).length})),selectedTabs:l,onClose:fu,onGroupContextMenu:(e,t,n)=>y({x:t,y:n,group:e}),onNewTab:()=>ru(),onReorder:dh,onReorderGroup:cd,onReorderGroupToEnd:ud,onReorderToEnd:ld,savedGroups:g.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:ad,onOpenHistory:e=>su(`history`,e),onRestoreClosed:mu,onTabContextMenu:hd,onTabSelect:gu,onToggleGroup:wu,onTransferToTab:mm,onSelect:c,viewMenu:u1,tasks:oi,onClearTasks:hm,onCancelTask:gm,activityOpen:ui,onActivityOpenChange:W,panel:di,onPanelChange:fi,trayCount:xa.length+Ci.length,trayVisible:va,onToggleTray:dm,split:lo,canSplit:q===`files`,onToggleSplit:lf,details:xn,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>Sn(e=>!e),currentFolder:q===`files`&&!cn(ao)&&!A(ao)?ao:``,shortcuts:H,tabs:r.filter(e=>!e.hidden).map(t=>{let n=vY(t),i=yY(t),a=t.splitWith?r.find(e=>e.id===t.splitWith):void 0,o=a?yY(a):``;return{id:t.id,kind:n,path:a?`${i}  |  ${o}`:i,place:n===`files`?p_(as,i):void 0,archive:n===`files`&&t.listing?.archive?.isArchive===!0,split:!!a,pinned:t.pinned,groupId:t.group,title:n===`files`?it(i,rs)??se(i,is)??m_(as,i,ga(i)||e(`files`)):e(nO[n]),partner:a?{title:it(o,rs)??se(o,is)??m_(as,o,ga(o)||e(`files`)),place:p_(as,o)}:void 0}})}),Q.jsxs(sX,{children:[Q.jsx(mV,{activeKind:q,asideRef:pi,currentPath:q===`files`?io:``,drives:L,favoritePaths:Et,historyVersion:en,onAddFavorite:e=>void Ep(e),onNavigate:_d,onOpenView:su,onRemoveFavorite:e=>void em(e),onSettingsChanged:()=>{ph(),gh()},platform:me?.platform,homePath:I.find(e=>e.kind===`home`)?.path??``,places:I,recent:yt,recentLimit:xt,version:sn}),Q.jsxs(uX,{ref:oc,children:[Q.jsxs(SX,{children:[Q.jsxs(CX,{children:[q!==`files`&&(E_?Q.jsx(pX,{children:e1}):e1),Q.jsx(dX,{children:Q.jsxs(J.Suspense,{fallback:null,children:[q!==`files`&&st.open&&Q.jsx(aF,{current:dt,focusToken:lt,matchCase:st.matchCase,mode:st.mode,onClose:hc,onMatchCase:()=>ct(e=>({...e,matchCase:!e.matchCase})),onMode:()=>ct(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>gc(1),onPrevious:()=>gc(-1),onQuery:e=>ct(t=>({...t,query:e})),onRegex:()=>ct(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:st.query,regex:st.regex,total:pt,onSelectMatches:q===`gallery`||q===`recycle`?()=>rt(e=>e+1):void 0}),q===`files`?lo&&co?Q.jsxs(vX,{ref:np,children:[Q.jsxs(yX,{$eased:!ie,style:{flex:mo?1:D},children:[Q.jsxs(_X,{$active:ar===`primary`,onPointerDown:()=>or(`primary`),children:[Q.jsx(mX,{"data-shortcut":Tg(H.goBack),disabled:!_g,onClick:e=>{let t=K.index-1;t<0||(Sg(e)?ru(K.history[t]):nu(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),gr({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:Q.jsx(O,{})}),Q.jsx(mX,{"data-shortcut":Tg(H.goForward),disabled:!wg,onClick:e=>{let t=K.index+1;t>=K.history.length||(Sg(e)?ru(K.history[t]):nu(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),gr({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:Q.jsx(ae,{})}),Q.jsx(mX,{"data-shortcut":Tg(H.goUp),disabled:!oo,onClick:e=>{oo&&(Sg(e)?ru(oo):Z(K.id,oo))},title:e(`up_one_level`),type:`button`,children:Q.jsx(pe,{})}),Q.jsx(mF,{focusToken:ar===`primary`?un:void 0,onContextMenu:(e,t,n)=>br({x:t,y:n,path:e}),onNavigate:(e,t)=>t?ru(e):void Z(K.id,e),path:ao}),Q.jsx(mX,{onClick:e=>ip(e,ao,()=>void Z(K.id,ao,!0)),title:e(`new_folder_or_file`),type:`button`,children:Q.jsx(no,{})}),Q.jsx(mX,{"data-shortcut":Tg(H.find),onClick:pc,title:e(`search`),type:`button`,children:Q.jsx(te,{})}),Cr.primary>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(eY,{}),Q.jsx(mX,{onClick:e=>dp(`primary`,e),title:e(`selection_menu`),type:`button`,children:Q.jsx(S,{})})]})]}),Eg(K,!0),ar===`primary`&&n_]}),Q.jsx(bX,{$closing:ne,onDoubleClick:()=>k(.5),onPointerDown:rp,title:e(`drag_to_resize_double_click_to_reset`)}),Q.jsxs(yX,{$eased:!ie,$folded:mo,style:{flex:mo?0:1-D},children:[Q.jsxs(_X,{$active:ar===`secondary`,onPointerDown:()=>or(`secondary`),children:[Q.jsx(mX,{"data-shortcut":Tg(H.goBack),disabled:co.index<=0,onClick:e=>{let t=co.index-1;t<0||(Sg(e)?ru(co.history[t]):nu(co.id,co.history[t],t))},onContextMenu:e=>{co.index<=0||(e.preventDefault(),gr({x:e.clientX,y:e.clientY,tab:co,direction:`back`}))},title:e(`back`),type:`button`,children:Q.jsx(O,{})}),Q.jsx(mX,{"data-shortcut":Tg(H.goForward),disabled:co.index>=co.history.length-1,onClick:e=>{let t=co.index+1;t>=co.history.length||(Sg(e)?ru(co.history[t]):nu(co.id,co.history[t],t))},onContextMenu:e=>{co.index>=co.history.length-1||(e.preventDefault(),gr({x:e.clientX,y:e.clientY,tab:co,direction:`forward`}))},title:e(`forward`),type:`button`,children:Q.jsx(ae,{})}),Q.jsx(mX,{"data-shortcut":Tg(H.goUp),disabled:!_o,onClick:e=>{_o&&(Sg(e)?ru(_o):Z(co.id,_o))},title:e(`up_one_level`),type:`button`,children:Q.jsx(pe,{})}),Q.jsx(mF,{focusToken:ar===`secondary`?un:void 0,onContextMenu:(e,t,n)=>br({x:t,y:n,path:e}),onNavigate:(e,t)=>t?ru(e):void Z(co.id,e),path:go}),(!i_.archived||i_.writable)&&Q.jsx(mX,{onClick:e=>ip(e,go,()=>void Z(co.id,go,!0)),title:e(`new_folder_or_file`),type:`button`,children:Q.jsx(no,{})}),Q.jsx(mX,{"data-shortcut":Tg(H.find),onClick:pc,title:e(`search`),type:`button`,children:Q.jsx(te,{})}),Cr.secondary>0&&Q.jsxs(Q.Fragment,{children:[Q.jsx(eY,{}),Q.jsx(mX,{onClick:e=>dp(`secondary`,e),title:e(`selection_menu`),type:`button`,children:Q.jsx(S,{})})]})]}),Eg(co,!1),ar===`secondary`&&n_]})]}):Q.jsxs(Q.Fragment,{children:[e1,Q.jsxs(xX,{children:[Eg(K,!0),n_]})]}):q===`home`?Q.jsx(tY,{platform:me?.platform,drives:L,find:t1,historyVersion:en,onSearchMatches:mt,homePath:I.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:vh,onHistoryChanged:()=>tn(e=>e+1),onAddToTray:e=>void wp(e),onAddFavorite:e=>void Ep(e),onRemoveFavorite:e=>void em(e),favoritePaths:Et,onExtractArchive:(e,t)=>void y_(e,t),onOpenAsArchive:e=>void S_(e),onAddToStartMenu:(e,t,n)=>void x_(e,t,n),settingsVersion:sn,theme:Tt,onOpen:_d,onLayoutChanged:gh,onPlacesChanged:le,onRecentCleared:_h,places:I,recent:yt,recentLimit:xt,visibilityVersion:fn}):q===`settings`?Q.jsx(nY,{appInfo:me,find:t1,focusSection:ve,onSearchMatches:mt,onSettingsChanged:gh}):q===`gallery`?Q.jsx(rY,{platform:me?.platform,toolbarSlot:mi,onStatusChange:hf,confirmDelete:V?.confirmDelete??uu().confirmDelete,find:t1,onSearchMatches:mt,openOnSingleClick:V?.openOnSingleClick??uu().openOnSingleClick,onAddToTray:e=>void wp(e),onAddFavorite:e=>void Ep(e),onRemoveFavorite:e=>void em(e),favoritePaths:Et,onExtractArchive:(e,t)=>void y_(e,t),onOpenAsArchive:e=>void S_(e),onAddToStartMenu:(e,t,n)=>void x_(e,t,n),shortcuts:H,showCheckboxes:V?.showCheckboxes??uu().showCheckboxes,selectMatchesToken:tt,onPreviewChange:pf,visibilityVersion:fn,view:To}):q===`history`?Q.jsx(aY,{onOpen:(e,t)=>t?ru(e):_d(e),onStatusChange:hf,toolbarSlot:mi}):Q.jsx(iY,{find:t1,toolbarSlot:mi,columns:ta,gridSize:la,iconSize:da,imageStripHeight:ss,mode:oa,onImageStripHeight:rh,onStatusChange:hf,onOpenLocation:_d,onShowDetails:()=>Sn(!0),platform:me?.platform,selectMatchesToken:tt,showPreview:ra,onPreviewChange:mf,showHidden:a1,dotfilesHidden:o1,showListCategories:cs,showGridCategories:ls})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&Q.jsx(m6,{emptyNote:e(`nothing_selected`),info:yf,onWidth:uf,onWidthCommit:df,open:xn,platform:me?.platform,selectionNote:xf,videoAudio:V?.previewVideoAudio??uu().previewVideoAudio,videoAutoplay:V?.previewVideoAutoplay??uu().previewVideoAutoplay,width:Cn})]}),Q.jsx(wX,{style:{bottom:sc.bottom},children:(Sf||ep||tp||Ef)&&Q.jsxs(TX,{$right:!0,ref:sc.setCard,children:[Sf&&Q.jsx(EX,{title:Sf,children:Sf}),!tp&&Q.jsx(nD,{}),Ef&&Q.jsx(vT,{git:Ef}),ep?Q.jsxs(Q.Fragment,{children:[Q.jsxs(`span`,{children:[`v`,ep.version,` · `,ep.platform]}),ep.debug&&Q.jsx(nZ,{children:`debug`}),ge?.available&&Q.jsxs(eZ,{onClick:e=>{ye(`updates`),su(`settings`,Sg(e))},title:e(`version_version_is_available`,{version:ge.latest}),type:`button`,children:[Q.jsx(tZ,{}),e(`update_available`)]})]}):tp?Q.jsx(`span`,{children:e(`browser_preview`)}):null]})})]})]}),sr&&Q.jsx(T0,{creationOnly:!0,directory:sr.directory,menu:{x:sr.x,y:sr.y,paths:[],background:!0},onClose:()=>cr(null),onCreateFile:e=>void fp(e),onCreateFolder:e=>void fp(null,e),platform:me?.platform,shortcuts:H}),yr&&Q.jsx(T0,{allowCompression:!0,directory:fe(yr.path)??yr.path,archiveCapabilities:K.listing?.archive,menu:{x:yr.x,y:yr.y,paths:[yr.path]},onAddToTray:e=>void wp(e),onAddFavorite:e=>void Ep(e),onRemoveFavorite:e=>void em(e),favoritePaths:Et,onExtractArchive:(e,t)=>void y_(e,t),onExtractArchiveEntries:(e,t)=>void g_(e,t),onOpenAsArchive:e=>void S_(e),onAddToStartMenu:(e,t,n)=>void x_(e,t,n),onArchiveCreated:e=>{e&&iu(fe(yr.path)??yr.path)},onClose:()=>br(null),onCompressTo:(e,t)=>Sr({paths:e,name:t}),onCopy:(e,t)=>void wm(e,t),onDelete:e=>void oh(e,!1).then(()=>iu(fe(yr.path)??yr.path)),onOpen:(e,t)=>t?ru(e):void Z(K.id,e),onOpenFile:e=>void dd(e),onPaste:e=>void ah(e).then(t=>{t.ok&&iu(e)}),onRefresh:()=>iu(yr.path),platform:me?.platform,shortcuts:H,target:{path:yr.path,isDirectory:!0}}),xr&&Q.jsx(fv,{initialDirectory:fe(yr?.path??ao)??ao,initialName:xr.name,onCancel:()=>Sr(null),onCompress:async e=>{let t=await rg(xr.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&$(t.error),t.ok)}}),mr&&Q.jsx(l0,{items:[{label:n1(mr.tab.history[mr.tab.index]??``),icon:Q.jsx(lO,{location:mr.tab.history[mr.tab.index]??``}),tooltip:mr.tab.history[mr.tab.index]??``,disabled:!0,onSelect:()=>void 0},...mr.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>mr.direction===`back`?e<mr.tab.index:e>mr.tab.index).sort((e,t)=>mr.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:n1(e),icon:Q.jsx(lO,{location:e}),tooltip:e,onSelect:()=>{let n=mr.tab;gr(null),nu(n.id,e,t)}}))],onClose:()=>gr(null),x:mr.x,y:mr.y}),v&&`tab`in v&&Q.jsx(l0,{items:md(v.tab),onClose:()=>y(null),x:v.x,y:v.y}),v&&`group`in v&&Q.jsx(l0,{items:gd(v.group),onClose:()=>y(null),x:v.x,y:v.y}),x&&Q.jsx(ty,{colors:x.kind===`new-group`?dY.map((t,n)=>({value:t,label:e(fY[n])})):void 0,confirmLabel:e(`ok`),initial:x.kind===`rename-group`?x.value:e(`group`),initialColor:x.kind===`new-group`?dY[p.length%dY.length]:void 0,onCancel:()=>C(null),onConfirm:pd,title:x.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),Q.jsx(TJ,{}),lr&&Q.jsx(l0,{items:[{label:e(`extract_here`),onSelect:()=>void C_({base:`here`})},...f_?[{label:e(`extract_here_and_free_the_archive_s_space`),onSelect:()=>void C_({base:`here`,deleteAfter:!0,inPlace:!0})}]:[],{label:e(`extract_here_and_unpack_the_inner_archives`),onSelect:()=>void C_({base:`here`,nested:!0})},...f_?[{label:e(`extract_here_free_the_space_and_unpack_the_inner_archives`),onSelect:()=>void C_({base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})}]:[],{label:e(`extract_to_a_folder_named_after_the_archive`),separatorBefore:!0,onSelect:()=>void C_({base:`named`})},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void C_({base:`auto`})},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void C_({base:`here`,deleteAfter:!0})},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void C_({base:`named`,deleteAfter:!0})},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void C_({base:`auto`,deleteAfter:!0})},{label:e(`extract_to`),separatorBefore:!0,onSelect:()=>void C_({base:`choose`})}],onClose:()=>ur(null),x:lr.x,y:lr.y}),fr&&Q.jsx(SO,{count:fr.count,destination:fr.destination,extractable:fr.extractable,inPlace:fr.inPlace||fr.deleteAfter,inPlaceAvailable:fr.supportsInPlace,nested:fr.nested,onCancel:()=>pr(null),onExtract:e=>{let t=fr.paths;pr(null),v_(t.map(t=>({archive:_n(t),target:e.destination})),{deleteAfter:e.deleteAfter,inPlace:e.inPlace,nested:e.nested})}}),Ta&&Q.jsx(lk,{action:Ta.prompt.action,delaySeconds:Ta.prompt.delaySeconds,hits:Ta.prompt.hits,onCancel:()=>{Ta.resolve(!1),Ea(null)},onConfirm:()=>{Ta.resolve(!0),Ea(null)},permanent:Ta.prompt.permanent},Ta.id),Q.jsx(Ck,{}),Q.jsx(EN,{}),Q.jsx(SP,{}),Q.jsx(TN,{}),xe&&Q.jsx(rA,{request:xe}),Se&&Q.jsx(CM,{conflicts:Se.conflicts,move:Se.move,defaultAction:V?.conflictDefaultAction??uu().conflictDefaultAction,remember:V?.conflictRememberChoice??uu().conflictRememberChoice,onResolve:e=>{Se.resolve(e),R(null)}}),w&&Q.jsx(nJ,{code:w.code,deviceName:w.deviceName,onAccept:()=>{o7(w.requestId,!0),T(null)},onReject:()=>{o7(w.requestId,!1),T(null)}}),Q.jsx(sq,{}),Q.jsx(ea,{})]})})}var oX=R.div`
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
`,sX=R.div`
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
`,cX=R.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,lX=R.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,uX=R.main`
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
`,dX=R.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${vt}
`,fX=R.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${pt}
`,pX=R.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,mX=EJ,hX=R.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,gX=R.span`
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
`,_X=R.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${pt}
    transition: background 140ms ease;

    /* The two panes used to be tinted the other way round: the pane being operated on was the light
       one. The colours themselves were right, so they are only swapped now - the idle pane carries
       the soft accent tint and the pane that owns the keyboard keeps the surface's own, solid
       colour. Nothing new enters the palette. */
    ${({$active:e})=>!e&&ri`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,vX=R.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,yX=R.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    /* The halves grow into the stored ratio instead of snapping, and the right pane comes with
       them. A divider drag writes that ratio on every pointermove, so its easing is off then: an
       eased width cannot follow the pointer. */
    ${({$eased:e})=>e&&ve}
    ${({$folded:e})=>e&&oi}
`,bX=R.div`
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
        ${({$closing:e})=>e?ti:s}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,xX=R.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,SX=R.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,CX=R.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,wX=R.div`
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
`,TX=R.div`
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

    ${({$right:e})=>e&&ri`
        flex-shrink: 0;
        max-width: 100%;
        margin-left: auto;
    `}
`,EX=R.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,eZ=R.button`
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
`,tZ=R.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,nZ=R.span`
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
`,rZ=null,iZ=null,aZ=void 0;function oZ(e,t){e&&typeof e.locale==`string`&&e.strings&&(rZ=e,Array.isArray(e.available)&&(iZ=e.available),aZ=t===void 0?void 0:t||null,typeof document<`u`&&(document.documentElement.lang=e.locale))}function sZ(){return iZ}function cZ(e){return typeof e==`string`&&e.length>0?e:null}function lZ({children:e}){let[t,n]=J.useState(()=>ma(rZ?.strings??{})),[r,i]=J.useState(()=>rZ?.locale??`en`);return J.useEffect(()=>{let e=!1,t=0,r=e=>{e&&typeof e.locale==`string`&&e.strings&&(rZ=e,Array.isArray(e.available)&&(iZ=e.available),i(e.locale),n(()=>ma(e.strings)))},a=async()=>{let n=++t;try{let i=await Ea();if(e||n!==t)return;if(r(i),aZ===void 0){let e=iu();e&&(aZ=cZ(e.language))}}catch{}};if(aZ===void 0){let e=iu();e&&(aZ=cZ(e.language))}rZ||a();let o=e=>{aZ===void 0?aZ=e:e!==aZ&&(aZ=e,a())},s=au(()=>{o(cZ(iu()?.language))}),c=G.available?G.on(e=>{if(e.type!==`settings.changed`)return;let t=e.data;typeof t==`object`&&t&&o(cZ(t.language))}):()=>void 0;return()=>{e=!0,t++,s(),c()}},[]),J.useEffect(()=>{document.documentElement.lang=r},[r]),Q.jsx(hn.Provider,{value:t,children:Q.jsx(mr.Provider,{value:r,children:e})})}document.documentElement.dataset.theme=or()?`dark`:`light`;var uZ=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,uZ),oa(),tr(),Sn(),window.addEventListener(`pagehide`,s1),function(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&t1.set(e,t)}catch{}}();var dZ=document.getElementById(`root`),fZ=new URLSearchParams(window.location.search),pZ=fZ.get(`picker`),mZ=fZ.get(`tray`)===`1`,hZ=mZ&&fZ.get(`trayBlur`)===`1`;mZ&&(document.documentElement.classList.add(`tray-window`),hZ&&document.documentElement.classList.add(`tray-blur`));var gZ=pZ===`folder`||pZ===`file`||pZ===`save`?J.lazy(()=>m3(()=>import(`./PickerWindow-ByFWvmLx.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([24,17,18,21,16,19]))):null,_Z=mZ?J.lazy(()=>m3(()=>import(`./TrayWindow-D8LTg6Nf.js`).then(e=>({default:e.TrayWindow})),__vite__mapDeps([25,17,18]))):null,vZ=gZ===null?Promise.resolve(null):async function(){return G.available?await G.request(`picker.request`,void 0,5e3):null}().catch(()=>null),yZ=300,bZ=Symbol(`bootstrap-timeout`);function xZ(e){if(!e)return null;try{return e.info&&e.info.perf===!0&&Tc(),e.defaults&&su(e.defaults),e.settings&&e.defaults&&cu(e.settings,e.defaults),e.info&&yp(e.info),e.i18n&&oZ(e.i18n,e.settings?e.settings.language:void 0),e.tray&&sm(e.tray),e.startup&&om(e.startup),e}catch{return null}}if(dZ){let e=e=>{ao.createRoot(dZ).render(Q.jsx(J.StrictMode,{children:Q.jsx(lZ,{children:_Z===null?gZ===null?Q.jsx(aX,{}):Q.jsx(J.Suspense,{fallback:null,children:Q.jsx(gZ,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:pZ===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:pZ===`save`})}):Q.jsx(J.Suspense,{fallback:null,children:Q.jsx(_Z,{})})})}))},t=new Promise(e=>{let t=!1,n=n=>{t||(t=!0,window.clearTimeout(r),e(n))},r=window.setTimeout(()=>n(bZ),yZ);gZ===null?ap().then(e=>n(e),()=>n(null)):n(null)}).then(e=>e===bZ?lu().catch(()=>null):xZ(e)?.defaults??lu().catch(()=>null));Promise.all([t,vZ]).then(([t,n])=>{t!==null&&(pg(t.shortcuts),hr(t.timeFormat,t.timeFormatPattern)),e(n)})}export{u9 as $,So as $n,ch as $t,vI as A,pf as An,C0 as At,Ek as B,xu as Bn,n_ as Bt,iL as C,vf as Cn,Tv as Ct,uL as D,_f as Dn,T0 as Dt,lL as E,dd as En,rv as Et,mF as F,gu as Fn,p1 as Ft,xO as G,fc as Gn,wg as Gt,lk as H,bu as Hn,r_ as Ht,pF as I,pu as In,u1 as It,lO as J,vs as Jn,gg as Jt,bO as K,ds as Kn,vg as Kt,aF as L,lu as Ln,d1 as Lt,pI as M,hf as Mn,t0 as Mt,fI as N,uu as Nn,$ as Nt,wI as O,uf as On,x0 as Ot,dI as P,vu as Pn,m1 as Pt,d9 as Q,To as Qn,fh as Qt,TN as R,du as Rn,v_ as Rt,rL as S,of as Sn,m3 as St,aL as T,gf as Tn,tv as Tt,ck as U,wl as Un,Cg as Ut,Ck as V,_u as Vn,l_ as Vt,yO as W,Tl as Wn,mg as Wt,sO as X,lc as Xn,wm as Xt,dO as Y,bs as Yn,_g as Yt,SS as Z,cc as Zn,ih as Zt,sL as _,mf as _n,s8 as _t,eJ as a,cm as an,d7 as at,eR as b,xd as bn,bb as bt,hq as c,Tp as cn,h7 as ct,dV as d,um as dn,g7 as dt,mh as en,Eo as er,f9 as et,uV as f,Cp as fn,y7 as ft,cL as g,id as gn,h8 as gt,oL as h,ad as hn,cx as ht,tJ as i,tm as in,m7 as it,gI as j,Tf as jn,l0 as jt,TI as k,ud as kn,S0 as kt,mV as l,wp as ln,_7 as lt,eL as m,pp as mn,s5 as mt,EJ as n,bp as nn,so as nr,s9 as nt,fq as o,lm as on,v7 as ot,tL as p,hp as pn,s7 as pt,vO as q,Cs as qn,hg as qt,eY as r,Sp as rn,l9 as rt,mq as s,dm as sn,f7 as st,sZ as t,em as tn,wo as tr,r9 as tt,fV as u,nm as un,p7 as ut,EL as v,ff as vn,vb as vt,TL as w,lf as wn,iv as wt,nL as x,sf as xn,ab as xt,EI as y,Cf as yn,yb as yt,CM as z,yu as zn,t_ as zt};