import{A as e,C as t,E as n,N as r,O as i,S as a,T as o,h as s,k as c,w as l}from"./dist-Ct-XC0S-.js";import{S as u,a as d,k as f,l as p,v as m}from"./theme-C8KR5QIf.js";var h=null;function g(e){h=e}function _(e){return h?h(e):Promise.resolve(!1)}var v=new Map;function y(e){return u(m(e)?p(e):e)}function b(e){return v.get(y(e))}function x(e,t){v.set(y(e),t)}function S(e){v.delete(y(e))}function C(e){return!!e&&/password|encrypt|cannot determine compressed stream|unsupported|format/i.test(e)}var w=r(e(),1),T=new Map,E=new Map,D=new Set,ee=4096,O=0;function k(e,t,n){for(e.set(t,n);e.size>ee;){let t=e.keys().next().value;if(t===void 0)break;e.delete(t)}}function te(){T.clear(),E.clear(),O+=1,D.forEach(e=>e())}function ne(e){if(!e)return;let t=e.toLowerCase(),n=!1;for(let e of T.keys())e.toLowerCase().includes(t)&&(T.delete(e),n=!0);n&&(O+=1,D.forEach(e=>e()))}function A(){let[e,t]=(0,w.useState)(O);return(0,w.useEffect)(()=>{let e=()=>t(O);return D.add(e),()=>{D.delete(e)}},[]),e}var re=new Set(`.lnk,.url,.website,.pif,.scf,.application,.appref-ms,.exe,.com,.scr,.cpl,.msi,.msp,.mst,.ico,.appx,.appxbundle,.msix,.msixbundle,.appinstaller,.gadget,.settingcontent-ms,.library-ms,.searchconnector-ms,.wsc,.contact,.diagcpl,.diagpkg,.diagcab,.theme,.themepack`.split(`,`));function ie(e,t,n){let r=n?`1`:`0`;if(t)return`d:${r}:${e}`;let i=e.lastIndexOf(`.`),a=i>Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`))?e.slice(i).toLowerCase():``;return re.has(a)?`f:${r}:${e}`:`f:${r}:${a}`}var j=new Map;function ae(e,t,n=!1){let r=A(),i=e===null?``:ie(e,t,n),[a,s]=(0,w.useState)(()=>T.get(i)??null);return(0,w.useEffect)(()=>{if(e===null){s(null);return}if(!o.available)return;if(T.has(i)){s(T.get(i)??null);return}let r=!0,a=j.get(i);return a||(a=(async()=>{for(let r=0;r<3;r++){let a=await o.request(`fs.icon`,{path:e,directory:t,large:n}).catch(()=>null);if(a?.dataUrl)return k(T,i,a.dataUrl),a.dataUrl;T.delete(i),r<2&&await new Promise(e=>window.setTimeout(e,1200))}return null})().finally(()=>j.delete(i)),j.set(i,a)),a.then(e=>{r&&s(e)}),()=>{r=!1}},[i,e,t,n,r]),a}function oe(e){let[t,n]=(0,w.useState)(e);return(0,w.useEffect)(()=>{if(!e){n(null);return}if(!m(e)){n(e);return}let t=!0;return q(e,0,b(e)).then(e=>{t&&n(e.path??null)},()=>{t&&n(null)}),()=>{t=!1}},[e]),t}function se(e){let t=A(),[n,r]=(0,w.useState)(()=>e?E.get(e)??null:null);return(0,w.useEffect)(()=>{if(!e||!o.available){r(null);return}if(E.has(e)){r(E.get(e)??null);return}let t=!0;return o.request(`fs.iconFile`,{path:e}).then(n=>{k(E,e,n.dataUrl),t&&r(n.dataUrl)},()=>{k(E,e,null),t&&r(null)}),()=>{t=!1}},[e,t]),n}var M=null,N=null;function P(){return typeof location<`u`&&location.protocol===`yafm:`?Promise.resolve(`${location.origin}/data`):M===null?o.available?(N??=o.request(`app.thumbnails`).then(e=>(M=e.base??``,M),()=>(M=``,``)),N):Promise.resolve(``):Promise.resolve(M)}function ce(e,t=128,n=0){let[r,i]=(0,w.useState)(M);if((0,w.useEffect)(()=>{if(!e||r!==null)return;let t=!0;return P().then(e=>{t&&i(e)}),()=>{t=!1}},[e,r]),!e||!r)return null;let a=e.toLowerCase();if(a.endsWith(`.svg`)||a.endsWith(`.avif`)){let t=a.slice(a.lastIndexOf(`.`));return`${r}/media?path=${encodeURIComponent(e)}&v=${n}&ext=${encodeURIComponent(t)}`}return`${r}/thumb?path=${encodeURIComponent(e)}&size=${t}&v=${n}-${le}`}var le=2;function ue(e,t=0,n=``){let[r,i]=(0,w.useState)(M);if((0,w.useEffect)(()=>{if(!e||r!==null)return;let t=!0;return P().then(e=>{t&&i(e)}),()=>{t=!1}},[e,r]),!e||!r)return null;let a=n?`&ext=${encodeURIComponent(n)}`:``;return`${r}/media?path=${encodeURIComponent(e)}&v=${t}${a}`}function de(e,t=0){let[n,r]=(0,w.useState)(M);return(0,w.useEffect)(()=>{if(!e||n!==null)return;let t=!0;return P().then(e=>{t&&r(e)}),()=>{t=!1}},[e,n]),!e||!n?null:`${n}/pdf?path=${encodeURIComponent(e)}&v=${t}`}function fe(e){let t=new DataView(e),n=new TextDecoder,r=0,i=e=>{if(e<24)return e;switch(e){case 24:return t.getUint8(r++);case 25:{let e=t.getUint16(r);return r+=2,e}case 26:{let e=t.getUint32(r);return r+=4,e}case 27:{let e=t.getUint32(r),n=t.getUint32(r+4);return r+=8,e*4294967296+n}default:throw Error(`Unsupported CBOR length (${e}).`)}},a=e=>{let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*2**-14*(r/1024):n===31?r===0?t*(1/0):NaN:t*2**(n-15)*(1+r/1024)},o=()=>{if(r>=t.byteLength)throw Error(`Truncated CBOR body.`);let s=t.getUint8(r++),c=s>>5,l=s&31;switch(c){case 0:return i(l);case 1:return-1-i(l);case 2:{let t=i(l),n=new Uint8Array(e,r,t);return r+=t,n}case 3:{let t=i(l),a=n.decode(new Uint8Array(e,r,t));return r+=t,a}case 4:{let e=i(l),t=Array(e);for(let n=0;n<e;n++)t[n]=o();return t}case 5:{let e=i(l),t={};for(let n=0;n<e;n++){let e=o();t[String(e)]=o()}return t}case 6:return i(l),o();case 7:switch(l){case 20:return!1;case 21:return!0;case 22:return null;case 23:return;case 25:{let e=t.getUint16(r);return r+=2,a(e)}case 26:{let e=t.getFloat32(r);return r+=4,e}case 27:{let e=t.getFloat64(r);return r+=8,e}}}throw Error(`Unsupported CBOR value (${c}/${l}).`)};return o()}async function F(e){return(e.headers.get(`content-type`)??``).includes(`cbor`)?fe(await e.arrayBuffer()):await e.json()}var pe=1414745168,me=1,I=32,L=65535,he=1,ge=2,_e=4,ve=8,ye=16;async function R(e,t={}){let n=await P();if(!n)throw Error(`The data server is not running.`);let r=new URLSearchParams({path:e,from:String(t.from??0),count:String(t.count??400)});t.sort&&r.set(`sort`,t.sort),t.descending&&r.set(`dir`,`desc`);let i=await fetch(`${n}/list?${r}`,{cache:`no-cache`,signal:t.signal});if(!i.ok)throw Error(`The listing failed (${i.status}).`);let a=Number(i.headers.get(`x-listing-total`)??0),o=Number.parseInt((i.headers.get(`etag`)??``).replaceAll(`"`,``),16)||0;return z(await i.arrayBuffer(),a,o)}function z(e,t,n){let r=new DataView(e);if(e.byteLength<I||r.getUint32(0,!0)!==pe)throw Error(`Not a listing block.`);if(r.getUint16(4,!0)!==me)throw Error(`This build cannot read that listing version.`);let i=r.getUint32(8,!0),a=r.getUint32(12,!0),o=r.getUint32(16,!0),s=r.getUint32(20,!0),c=r.getUint32(24,!0),l=!!(r.getUint16(6,!0)&1),u=I,d=(t,n)=>{let r=new t(e,u,i);return u+=n*i,r},f=d(Float64Array,8),p=d(Float64Array,8),m=d(Float64Array,8),h=d(Uint32Array,4),g=d(Uint16Array,2),_=d(Uint16Array,2),v=d(Uint16Array,2),y=d(Uint8Array,1),b=d(Uint8Array,1),x=[];for(let e=0;e<s;e++)x.push({offset:r.getUint32(u,!0),length:r.getUint16(u+4,!0)}),u+=6;let S=new Map;for(let e=0;e<c;e++)S.set(r.getUint32(u,!0),{offset:r.getUint32(u+4,!0),length:r.getUint16(u+8,!0)}),u+=10;let C=new Uint8Array(e,u,a),w=new TextDecoder,T=(e,t)=>w.decode(C.subarray(e,e+t)),E=T(0,o),D=E.includes(`\\`)?`\\`:`/`,ee=x.map(e=>T(e.offset,e.length)),O=Array(i);for(let e=0;e<i;e++){let t=y[e],n=T(h[e],g[e]),r=v[e]===L?void 0:S.get(e),i=l?n:E.endsWith(D)?E+n:E+D+n,a=l?n.slice(Math.max(n.lastIndexOf(`/`),n.lastIndexOf(`\\`))+1):n;O[e]={name:a,fullPath:i,isDirectory:(t&he)!==0,size:f[e],modified:p[e],isHidden:(t&ge)!==0,isSystem:(t&_e)!==0,iconSource:_[e]===L?null:ee[_[e]]??null,created:m[e],linkTarget:r?T(r.offset,r.length):null,linkValid:v[e]===L?null:(t&ye)!==0,linkCount:b[e],isEncrypted:(t&ve)!==0||null}}return{path:E,signature:n,total:t,entries:O}}async function be(e,t,n=!1,r){let i=await P();if(!i)throw Error(`The data server is not running.`);let a=new URLSearchParams({offset:String(e),count:String(t)});n&&a.set(`refresh`,`1`);let o=await fetch(`${i}/gallery?${a}`,{cache:`no-cache`,signal:r});if(!o.ok)throw Error(`The gallery failed (${o.status}).`);let s=Number(o.headers.get(`x-listing-total`)??0);return{entries:z(await o.arrayBuffer(),s,0).entries.map(e=>({path:e.fullPath,name:e.name,modified:e.modified,size:e.size})),total:s}}async function xe(e){let t=await P();if(!t)return{sizes:{},counts:{}};let n=await fetch(`${t}/measure?path=${encodeURIComponent(e)}`,{cache:`no-cache`});if(!n.ok)throw Error(`The measurement failed (${n.status}).`);let r=await F(n);return{sizes:r.sizes??{},counts:r.counts??{}}}async function Se(e){let t=await P();if(!t)return{};let n=await fetch(`${t}/encrypted?path=${encodeURIComponent(e)}`,{cache:`no-cache`});if(!n.ok)throw Error(`The encryption check failed (${n.status}).`);return(await F(n)).encrypted??{}}var B=null;async function V(){if(!o.available)throw Error(`Settings need the host.`);return B??=await s(),B}function H(){if(!B)throw Error(`The settings defaults have not been loaded yet.`);return B}async function Ce(){let e=await V();return we(await o.request(`settings.get`),e)}function we(e,t){let n=Object.fromEntries(Object.entries(e??{}).filter(([,e])=>e!=null)),r={...t,...n};return r.defaultView=e?.defaultView?{...t.defaultView??{},...e.defaultView}:t.defaultView,r.themeMode=d(r.themeMode),r}async function Te(){return o.available?(await V()).protectedPaths:[]}var U={registered:!1,pathMatches:!1,registeredPath:null},W={registered:!1,pathMatches:!1,registeredPath:null};async function Ee(){return o.available?await o.request(`app.defaultManager.status`):W}async function De(e){return o.available?await o.request(`app.defaultManager.set`,{enabled:e}):W}async function Oe(){return o.available?await o.request(`app.archive.status`):U}async function ke(){return o.available?await o.request(`app.archive.register`):U}async function Ae(){return o.available?await o.request(`app.archive.unregister`):U}async function je(e){if(!o.available)return e;let t=await o.request(`settings.save`,e),n=Object.fromEntries(Object.entries(t??{}).filter(([,e])=>e!=null));return{...e,...n}}async function Me(e,t,n,r,i){o.available&&await o.request(`app.tabs.set`,{tabs:e,active:t,pinned:n,groups:r,savedGroups:i})}async function Ne(e,t,n){return o.available?(await o.request(`fs.icon.set`,{directory:e,name:t,source:n})).ok:!1}var G=new l({baseMessage:`app.data`});function K(){return H().defaultView}function Pe(){let e=K();return{mode:e.mode,iconSize:e.iconSize,gridSize:e.gridSize,sort:e.sort,sortDescending:e.sortDescending}}async function Fe(e,t){return o.available?await o.request(`fs.drive.rename`,{root:e,label:t}):{ok:!1,needsAdmin:!1,error:`Volume labels need the desktop app.`}}async function Ie(e){return o.available?(await o.request(`fs.open`,{path:e})).ok:!1}async function Le(e,t=!0,n=!1,r=0,i,a){return await o.request(`fs.list.meta`,{path:e??null,sizes:t,includeLinks:n,codePage:r,password:i,id:a??null})}async function Re(e,t=!0,n=!1,r=0,i,a){if(e&&m(e))return await o.request(`fs.list`,{path:e,sizes:t,includeLinks:n,codePage:r,password:i,id:a??null});let s=await Le(e,t,n,r,i,a),c=await R(s.path,{count:400,sort:s.view?.sort??`name`,descending:s.view?.sortDescending??!1});return{...s,entries:c.entries,ordered:!0}}async function ze(e,t,n,r,i,a=400){let o=await R(e,{from:t,count:a,sort:n,descending:r,signal:i});return{entries:o.entries,total:o.total}}async function Be(e){return o.available?(await o.request(`fs.archive.force`,{path:e})).ok:!1}async function Ve(e,t,n=0,r,i=!1){let a=await o.request(`fs.archive.extract`,{path:e,target:t,codePage:n,password:r,deleteAfter:i});for(let s=0;s<2&&a.required&&a.token&&a.protected?.length;s++){if(!await _({hits:a.protected,delaySeconds:a.delaySeconds??5,action:`write`}))return{ok:!1,error:null,cancelled:!0};a=await o.request(`fs.archive.extract`,{path:e,target:t,codePage:n,password:r,deleteAfter:i,confirm:a.token})}return{ok:a.ok,error:a.error}}async function q(e,t=0,n){return await o.request(`fs.archive.extractEntry`,{path:e,codePage:t,password:n})}async function He(e){o.available&&e.length!==0&&await o.request(`fs.archive.release`,{paths:e})}async function Ue(e){return o.available?await o.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`}}async function We(e,t){return o.available?(await o.request(`fs.view.set`,{directory:e,view:t})).ok:!1}async function Ge(e,t,n,r){return o.available?(await o.request(`fs.tags.set`,{directory:e,name:t,tags:n,colors:r??null})).ok:!1}async function Ke(e,t=!1){return o.available?await o.request(`fs.list.cached`,{path:e??null,includeLinks:t}):{cached:!1,listing:null}}async function qe(){return(await o.request(`fs.places`)).places}async function Je(){return(await o.request(`fs.drives`)).drives}async function Ye(e=!1){try{return(await G.readBlock(`/recycle?orphans=${+!!e}`)).rows.map(e=>({id:String(e.id),name:String(e.name),originalPath:String(e.originalPath),size:Number(e.size),deleted:Number(e.deleted),isDirectory:Number(e.isDirectory)!==0,isOrphan:Number(e.isOrphan)!==0,owner:typeof e.owner==`string`&&e.owner.length>0?e.owner:null,removable:Number(e.removable)!==0,contentPath:String(e.contentPath)}))}catch{return(await o.request(`fs.recycle`,{includeOrphans:e})).entries}}async function J(e,t,n){let r=n;for(let n=0;n<2&&r.required&&r.token&&r.protected?.length;n++){if(!await _({hits:r.protected,delaySeconds:r.delaySeconds??5,action:`delete`,permanent:!0}))return{...r,ok:!1,cancelled:!0};r=await o.request(e,{...t,confirm:r.token})}return r}async function Xe(e=!1){let t=await o.request(`fs.recycle.empty`,{includeOrphans:e});return await J(`fs.recycle.empty`,{includeOrphans:e},t)}async function Ze(e){return!o.available||e.length===0?{ok:!1,done:0}:await o.request(`fs.recycle.restoreMany`,{ids:e})}async function Qe(e){if(!o.available||e.length===0)return{ok:!1,done:0};let t=await o.request(`fs.recycle.deleteMany`,{ids:e}),n=await J(`fs.recycle.deleteMany`,{ids:e},t);return{ok:n.ok,done:n.done??0,cancelled:n.cancelled}}async function $e(e){o.available&&e&&await o.request(`fs.recycle.properties`,{id:e})}async function et(){if(!o.available)return{entries:[],cancelled:!0,failed:!1};let e=await o.request(`fs.recycle.admin.list`);return{entries:e.entries??[],cancelled:e.cancelled,failed:e.failed}}async function tt(){return o.available?(await o.request(`fs.recycle.admin.purge`)).ok:!1}async function nt(){return o.available?(await o.request(`fs.recent`)).entries:[]}async function rt(){return o.available?(await o.request(`fs.frequent`)).entries:[]}async function it(e){o.available&&await o.request(`fs.frequent.record`,{path:e})}async function at(){await o.request(`fs.recent.clear`)}async function ot(){await o.request(`fs.frequent.clear`)}async function st(){return await o.request(`fs.visibility`)}async function ct(){return await o.request(`fs.hidden.toggle`)}async function lt(e){return await o.request(`fs.hidden.set`,{show:e})}async function ut(){return o.available?await o.request(`app.background.tasks`):{indexing:[],encryption:[]}}var Y=null,X=null;function dt(e){Y=e}function ft(e){return Y?Y(e):Promise.resolve()}function pt(e){X=e}function mt(e,t=!1){return X?X(e,t):Promise.resolve(null)}var ht=f(),gt=n`
    from {
        opacity: 0;
        transform: translateY(-6px) scale(0.98);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
`,_t=n`
    from {
        opacity: 0;
        transform: translateY(-4px) scale(0.97);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
`,vt=n`
    from {
        opacity: 0;
        transform: translateY(7px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
`,yt=n`
    from {
        opacity: 0;
        transform: translateX(14px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
`,bt=n`
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
`,xt=n`
    from {
        opacity: 0;
        transform: translateY(-6px) scale(0.985);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
`,St=n`
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
`,Ct=n`
    from {
        opacity: 0;
        transform: scaleY(0);
    }
    to {
        opacity: 1;
        transform: scaleY(1);
    }
`,Z=i`animation: ${gt} 150ms cubic-bezier(0.22, 1, 0.36, 1);`,wt=i`animation: ${_t} 130ms cubic-bezier(0.22, 1, 0.36, 1);`,Tt=i`animation: ${vt} 180ms cubic-bezier(0.22, 1, 0.36, 1);`;i`animation: ${yt} 190ms cubic-bezier(0.22, 1, 0.36, 1);`;var Et=i`animation: ${bt} 150ms cubic-bezier(0.22, 1, 0.36, 1);`,Dt=i`animation: ${xt} 150ms cubic-bezier(0.22, 1, 0.36, 1);`,Q=i`animation: ${St} 140ms ease-out;`,Ot=i`animation: ${Ct} 260ms cubic-bezier(0.22, 1, 0.36, 1);`,$=t();function kt({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:o,onCancel:s}){let c=a(),l=(0,w.useRef)(null);return(0,w.useEffect)(()=>{if(!e)return;l.current?.focus();let t=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),s()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,t,!0),()=>window.removeEventListener(`keydown`,t,!0)},[e,s]),e?(0,ht.createPortal)((0,$.jsx)(At,{onPointerDown:e=>{e.target===e.currentTarget&&s()},children:(0,$.jsxs)(jt,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Mt,{children:t}),(0,$.jsx)(Nt,{children:n}),(0,$.jsxs)(Pt,{children:[(0,$.jsx)(Ft,{onClick:s,type:`button`,children:c(`cancel`)}),(0,$.jsx)(Ft,{$danger:i,onClick:o,ref:l,type:`button`,children:r})]})]})}),document.body):null}var At=c.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${Q}
`,jt=c.div`
    width: min(420px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${Z}
`,Mt=c.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Nt=c.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`,Pt=c.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Ft=c.button`
    min-width: 84px;
    padding: 7px 12px;
    border: 1px solid ${({$danger:e})=>e?`rgba(248, 113, 113, 0.5)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$danger:e})=>e?`rgba(248, 113, 113, 0.16)`:`var(--bg-input)`};
    color: ${({$danger:e})=>e?`#fca5a5`:`var(--text-secondary)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        border-color: ${({$danger:e})=>e?`rgba(248, 113, 113, 0.8)`:`var(--border-color-hover)`};
        color: ${({$danger:e})=>e?`#fecaca`:`var(--text-primary)`};
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`;export{Me as $,qe as A,We as B,ut as C,rt as D,Je as E,tt as F,G,lt as H,it as I,Ee as J,H as K,He as L,Ye as M,Ie as N,et as O,Ue as P,ke as Q,Fe as R,st as S,g as St,Ke as T,$e as U,Ge as V,ct as W,V as X,Te as Y,Ce as Z,Qe as _,S as _t,Dt as a,be as at,q as b,x as bt,Ot as c,te as ct,pt as d,oe as dt,je as et,ft as f,ae as ft,K as g,ce as gt,Pe as h,de as ht,Tt as i,Se as it,nt as j,ze as k,mt as l,P as lt,at as m,ue as mt,Q as n,Ne as nt,Z as o,xe as ot,ot as p,se as pt,Oe as q,wt as r,Ae as rt,Et as s,F as st,kt as t,De as tt,dt as u,ne as ut,Xe as v,b as vt,Re as w,Be as x,_ as xt,Ve as y,C as yt,Ze as z};