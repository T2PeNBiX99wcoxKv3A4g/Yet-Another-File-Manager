const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-v4XYzPRC.js","assets/three.core-C3sDzZx_.js","assets/BufferGeometryUtils-DAuFGccR.js","assets/OBJLoader-B7gxoXGs.js","assets/MTLLoader-CBDCDgQy.js","assets/STLLoader-VJGOcLBr.js","assets/PLYLoader-BTS0g1S2.js","assets/FBXLoader-G-o_fFED.js","assets/fflate.module-C3Z6NVED.js","assets/ColladaLoader-By3vzv8R.js","assets/TDSLoader-tFEim--C.js","assets/3MFLoader-CkrcvV_q.js","assets/AMFLoader-DqfIET-h.js","assets/USDLoader-CmmrNTtH.js","assets/three.module-DBtdwdAP.js","assets/OrbitControls-n0dh6gXg.js"])))=>i.map(i=>d[i]);
import{Cn as e,H as t,On as n,P as r,Sn as i,Tn as a,U as o,_ as s,at as c,d as l,et as u,gn as d,gt as f,hn as p,i as m,kt as h,mt as g,n as _,r as v,s as y,tt as b,u as x,vt as S,xt as C,yn as w,yt as T}from"./buttons-BdGfPVuI.js";import{F as E,I as D,L as O,M as k,N as A,j,q as ee,r as te,z as M}from"./share-cmbAXEFh.js";import{Dt as N,Et as P,Ot as ne,Q as re,St as ie,Tt as ae,W as oe,ft as se,h as ce,j as le,kt as ue,mt as de,n as fe,ot as pe,t as me,wt as he,xt as ge}from"./ConfirmDialog-CUK2PkD1.js";import{A as _e,E as F,M as ve,b as ye,c as be,d as xe,i as Se,p as Ce,s as we,w as Te,x as Ee,y as De}from"./dialogs-CL2GoiIm.js";import{A as Oe,B as ke,E as Ae,G as je,H as Me,J as Ne,M as I,N as Pe,O as Fe,Q as Ie,S as Le,U as Re,V as ze,m as Be,n as Ve,o as He,p as Ue,r as We,rt as L,z as Ge}from"./scrollbars-CzGyfq-P.js";import{a as Ke,c as qe,i as Je,l as Ye,o as Xe,r as Ze,t as Qe,u as $e}from"./storage-DLiW4MCN.js";import{i as et,l as tt,n as nt,r as rt,t as it,u as at}from"./grouping-Cvm7BS6h.js";import{_ as ot,c as st,d as ct,g as lt,h as ut,l as dt,p as ft,r as pt,u as mt}from"./ssh-D0pZ0H9N.js";import{i as R,n as z,r as ht,t as gt}from"./dialog-Btuf-pZ0.js";import{a as _t,i as vt,n as yt,o as bt}from"./inputs-G4k1WIq_.js";import{i as B,n as xt,o as St,t as Ct}from"./SelectMenu-CF9l4Igi.js";import{n as wt,o as V,r as Tt}from"./TagPicker-DL7CS03P.js";import{C as Et,E as Dt,S as H,T as Ot,_ as kt,a as At,b as jt,c as Mt,d as Nt,f as Pt,g as Ft,h as It,i as Lt,l as Rt,m as zt,n as Bt,o as Vt,p as Ht,r as Ut,s as Wt,t as Gt,u as Kt,v as U,w as W,x as qt,y as Jt}from"./EntryTiles-BhIyuaD0.js";var G=n(a(),1);async function Yt(){return w.available?Xt((await w.request(`fs.busy`)).entries??[]):{}}function Xt(e){let t={};for(let n of e)t[Ge(n.path)]=n.kind;return t}function Zt(e,t){let n=Ge(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=ke(n);if(r===null)return null;n=Ge(r)}return null}var Qt=Date.now(),$t=new Set,en=null,tn=()=>{if(Ue()){Qt=Date.now();for(let e of $t)e()}};Be(e=>{e&&tn()});function nn(e){return $t.add(e),en===null&&(en=window.setInterval(tn,1e3)),()=>{$t.delete(e),$t.size===0&&en!==null&&(window.clearInterval(en),en=null)}}function rn(){return Qt}var K=d();function an({value:e}){let t=(0,G.useSyncExternalStore)(nn,rn);return(0,K.jsx)(K.Fragment,{children:I(e,t)})}var q=L(),on=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],sn=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],cn=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],ln=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],un=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function dn({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=p(),a=(0,G.useRef)(null),[o,s]=(0,G.useState)(e),[c,l]=(0,G.useState)(t),[u,d]=(0,G.useState)(`zip`),[f,m]=(0,G.useState)(`5`),[h,g]=(0,G.useState)(`default`),[_,v]=(0,G.useState)(`none`),[y,b]=(0,G.useState)(``),[x,S]=(0,G.useState)(`0`),[C,w]=(0,G.useState)(!1);fe({onCancel:n,initialFocus:a}),(0,G.useEffect)(()=>{a.current?.select()},[]);let T=on.find(e=>e.value===u)??on[0],E=u===`zip`||u===`zipx`,D=_!==`none`,O=E||u===`7z`,k=u===`zip`||u===`7z`,A=async()=>{if(C||!c.trim()||!o||D&&y.length===0)return;w(!0);let e=r({directory:o,name:c.trim(),format:u,level:T.level?Number(f):0,method:E?h:null,encryption:O?_:`none`,password:D?y:void 0,splitSize:k?Number(x):0});n(),await e};return(0,q.createPortal)((0,K.jsx)(ht,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!C&&n()},children:(0,K.jsxs)(fn,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(pn,{children:i(`compress_to`)}),(0,K.jsxs)(mn,{children:[(0,K.jsx)(hn,{children:i(`archive_name`)}),(0,K.jsx)(gn,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&A()}}),(0,K.jsx)(_n,{children:T.extension})]}),(0,K.jsxs)(mn,{children:[(0,K.jsx)(hn,{children:i(`format`)}),(0,K.jsx)(Ct,{onChange:e=>d(e),options:on.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,K.jsxs)(mn,{children:[(0,K.jsx)(hn,{children:i(`method`)}),(0,K.jsx)(Ct,{disabled:!E,onChange:g,options:sn.map(e=>({...e,label:i(e.label)})),value:E?h:`default`,width:236,zIndex:3700})]}),(0,K.jsxs)(mn,{children:[(0,K.jsx)(hn,{children:i(`encryption`)}),(0,K.jsx)(Ct,{disabled:!O,onChange:e=>{v(e),e===`none`&&b(``)},options:cn.map(e=>({...e,label:i(e.label)})),value:O?_:`none`,width:236,zIndex:3700})]}),D&&(0,K.jsxs)(mn,{children:[(0,K.jsx)(hn,{children:i(`password`)}),(0,K.jsx)(gn,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,K.jsxs)(mn,{children:[(0,K.jsx)(hn,{children:i(`split_volumes`)}),(0,K.jsx)(Ct,{disabled:!k,onChange:S,options:ln.map(e=>({...e,label:i(e.label)})),value:k?x:`0`,width:236,zIndex:3700})]}),(0,K.jsxs)(mn,{children:[(0,K.jsx)(hn,{children:i(`compression_level`)}),(0,K.jsx)(Ct,{disabled:!T.level,onChange:m,options:un.map(e=>({...e,label:i(e.label)})),value:T.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,K.jsxs)(mn,{$stack:!0,children:[(0,K.jsx)(hn,{children:i(`destination`)}),(0,K.jsxs)(vn,{children:[(0,K.jsx)(yn,{title:o,children:o}),(0,K.jsx)(xn,{disabled:C,onClick:()=>void j(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,K.jsxs)(bn,{children:[(0,K.jsx)(xn,{disabled:C,onClick:n,type:`button`,children:i(`cancel`)}),(0,K.jsx)(Sn,{disabled:C||!c.trim()||D&&y.length===0,onClick:()=>void A(),type:`button`,children:i(C?`compressing`:`compress`)})]})]})}),document.body)}var fn=e(z)`
    width: min(490px, 100%);
    padding: 18px;
`,pn=e(R)`
    margin: 0 0 18px;
`,mn=e.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,hn=e.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,gn=e(vt)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,_n=e.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,vn=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,yn=e.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bn=e(gt)`
    margin-top: 20px;
`,xn=e(y)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,Sn=e(m)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function Cn({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=p(),[c,l]=(0,G.useState)(t),[u,d]=(0,G.useState)(i??r?.[0]?.value),f=(0,G.useRef)(null);fe({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,G.useEffect)(()=>{f.current?.select()},[]);let m=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,q.createPortal)((0,K.jsx)(ht,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,K.jsxs)(wn,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(Tn,{as:`h3`,children:e}),(0,K.jsx)(En,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:f,value:c}),r&&r.length>0&&(0,K.jsx)(Dn,{children:r.map(e=>(0,K.jsx)(On,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,K.jsxs)(kn,{children:[(0,K.jsx)(v,{onClick:a,type:`button`,children:s(`cancel`)}),(0,K.jsx)(An,{disabled:c.trim().length===0,onClick:m,type:`button`,children:n})]})]})}),document.body)}var wn=e(z)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,Tn=e(R)`
    margin-bottom: 14px;
    font-size: 13px;
`,En=e(yt)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,Dn=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,On=e.button`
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
`,kn=e(gt)`
    margin-top: 18px;
`,An=e(m)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function jn({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=p(),o=(0,G.useRef)(null);return fe({onCancel:r,initialFocus:o}),(0,q.createPortal)((0,K.jsx)(ht,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,K.jsxs)(Nn,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsx)(R,{children:a(`the_program_is_running`)}),(0,K.jsx)(Pn,{children:t}),(0,K.jsx)(Fn,{children:e.map(e=>(0,K.jsx)(Mn,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,K.jsxs)(gt,{children:[(0,K.jsx)(y,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,K.jsx)(_,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Mn({program:e,title:t}){let n=ae(e.path,!1,!0);return(0,K.jsxs)(In,{title:e.path,children:[(0,K.jsx)(Ln,{children:n?(0,K.jsx)(Rn,{alt:``,src:n}):(0,K.jsx)(zn,{})}),(0,K.jsxs)(Bn,{children:[(0,K.jsx)(Vn,{children:e.name}),(0,K.jsx)(Hn,{children:t})]})]})}var Nn=e(z)`
    width: min(520px, 100%);
`,Pn=e.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Fn=e.div`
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
`,In=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Ln=e.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Rn=e.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,zn=e.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Bn=e.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Vn=e.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hn=e.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;async function Un(e){return w.available?await w.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function Wn(e){return w.available?await w.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var Gn=4,Kn=1024,qn=new Map,J=new Map,Y=[],Jn=0;Be(()=>{Ue()&&$n()});function Yn(e,t){return`${t} ${e}`}function Xn(e){if(!qn.has(e))return;let t=qn.get(e)??null;return qn.delete(e),qn.set(e,t),t}function Zn(e,t){for(qn.delete(e),qn.set(e,t);qn.size>Kn;){let e=qn.keys().next().value;if(e===void 0)break;qn.delete(e)}}function Qn(e){return e.error==null?typeof e.text==`string`&&e.text.length>0?{cache:!0,text:e.text}:{cache:!0,text:null}:{cache:!1,text:null}}function $n(){if(Ue())for(;Jn<Gn&&Y.length>0;){let e=0;for(let t=1;t<Y.length;t++)Y[t].priority<Y[e].priority&&(e=t);X(Y.splice(e,1)[0])}}function X(e){e.started=!0,Jn+=1,Wn(e.path).then(t=>{let n=Qn(t);n.cache&&Zn(e.key,n.text),er(e,n.text)},()=>er(e,null))}function er(e,t){if(!e.settled){e.settled=!0,J.get(e.key)===e&&J.delete(e.key),--Jn,$n();for(let n of e.waiters)n(t)}}function tr(e){if(e.settled||e.started)return;e.settled=!0,J.delete(e.key);let t=Y.indexOf(e);t>=0&&Y.splice(t,1)}function nr(e,t,n,r){let i=Xn(e);if(i!==void 0)return r(i),()=>{};let a=J.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},J.set(e,a),Y.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),$n(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&tr(a)},0))}}function rr(e,t=0,n=0){let r=e?Yn(e,t):null,[i,a]=(0,G.useState)(null);if((0,G.useEffect)(()=>{if(!r||!e){a(null);return}let t=Xn(r);if(t!==void 0)a({key:r,text:t});else return a(null),nr(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=Xn(r);return o===void 0?null:o}function ir(e){return Number.isFinite(e)&&e>0?e:0}function ar(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function or(e,t){e.volume=t,e.muted=t<=0}function sr(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=ir(t);return r>0?Math.min(n,r):n}var cr=.05;function lr(e,t,n,r){let i=ir(r);return e||t&&i>0&&n>=i-cr?`replay`:t?`play`:`pause`}function ur(e,t,n,r){return lr(e,t,n,r)}function dr(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}var fr=`yafm.preview.volume`,pr=`yafm.preview.volume.audible`,mr=null,hr=null,gr=new Set;function _r(){return mr??=ar(Je(fr,1))}function vr(){if(hr===null){let e=_r(),t=e>0?e:ar(Je(pr,1));hr=t>0?t:1}return hr}function yr(e){let t=ar(e),n=t!==_r();if(t>0&&t!==vr()&&(hr=t,Xe(pr,t)),n){mr=t,Xe(fr,t);for(let e of gr)e()}}function br(e){return gr.add(e),()=>{gr.delete(e)}}function xr(){return(0,G.useSyncExternalStore)(br,_r,_r)}function Sr(){let e=xr();return{volume:e,changeVolume:e=>yr(e),toggleMute:()=>yr(e>0?0:vr())}}function Cr(e,t,n){let r=xr(),[i,a]=(0,G.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,G.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{yr(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:vr())}}var Z={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function wr(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var Tr=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??Z,this.durationMs=n.durationMs??160,this.level=wr(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=wr(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=wr(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},Er=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new Tr(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=ar(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=ar(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),or(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),or(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),or(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||or(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),or(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function Dr(e,t,n,r=!0){let i=(0,G.useRef)(null);i.current??=new Er;let a=i.current;return(0,G.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,G.useEffect)(()=>()=>a.dispose(),[a]),a}function Or({size:e=16,...t}){return(0,K.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,K.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,K.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,K.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function kr({size:e=16,...t}){return(0,K.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,K.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,K.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function Ar(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var jr=e.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,Mr=e(jr)`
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
`,Nr=e.button`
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
`,Pr=e.div`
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
`,Fr=e.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Ir=e.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,Lr=e.button`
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
`,Rr=e.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function zr({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,K.jsxs)(Rr,{"data-media-volume":``,onClick:Qe,onKeyUp:Qe,onPointerUp:Qe,children:[(0,K.jsx)(Lr,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,K.jsx)(kr,{size:15}):(0,K.jsx)(Or,{size:15})}),(0,K.jsx)(_t,{$fill:bt(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var Br=e.div`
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
`,Vr=e.span`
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
`;function Hr({src:e,autoplay:t}){let n=p(),r=(0,G.useRef)(null),i=(0,G.useRef)(!1),[a,o]=(0,G.useState)(!1),[s,c]=(0,G.useState)(!1),[l,u]=(0,G.useState)(0),[d,f]=(0,G.useState)(0),[m,g]=(0,G.useState)(!1),{volume:_,changeVolume:v,toggleMute:y}=Sr(),b=Dr(r,_,e,!m);(0,G.useEffect)(()=>{i.current=!1,o(!1),c(!1),u(0),f(0),g(!1)},[e]);let x=()=>{let e=r.current;if(!e)return;let t=b.isPausing()?`play`:lr(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(o(!1),b.pause(e)):(t===`replay`&&(e.currentTime=0,f(0)),o(!0),b.play(e,()=>{r.current===e&&o(!1)}))};return m?(0,K.jsxs)(Br,{children:[(0,K.jsx)(Wr,{"aria-hidden":!0,children:(0,K.jsx)(T,{size:76})}),(0,K.jsx)(Vr,{children:n(`cannot_play_this_format_here`)})]}):(0,K.jsxs)(Ur,{onClick:x,onPointerEnter:()=>c(!0),onPointerLeave:()=>c(!1),children:[(0,K.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;o(!0),b.play(n,()=>{r.current===n&&o(!1)})},onDurationChange:e=>u(ir(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;b.handleEnded(t),o(!1),f(ir(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(o(!1),g(!0))},onLoadedMetadata:e=>{u(ir(e.currentTarget.duration)),f(e.currentTarget.currentTime)},onPause:e=>{b.handlePause(e.currentTarget),o(!1)},onPlay:e=>{b.handlePlay(e.currentTarget),o(!0)},onSeeked:e=>{f(e.currentTarget.currentTime),o(!e.currentTarget.paused&&!b.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||f(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),(0,K.jsx)(Wr,{"aria-hidden":!0,children:(0,K.jsx)(T,{size:76})}),!a&&(0,K.jsx)(Nr,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),x()},title:n(`play`),type:`button`,children:(0,K.jsx)(h,{size:28})}),(0,K.jsxs)(Pr,{$visible:s,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(Fr,{children:[(0,K.jsx)(`span`,{children:Ar(d)}),(0,K.jsx)(`span`,{children:Ar(l)})]}),(0,K.jsxs)(Ir,{children:[(0,K.jsx)(_t,{$fill:bt(d,0,l),"aria-label":n(`seek`),max:l,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=sr(Number(e.target.value),ir(t.duration));t.currentTime=n,f(n)},step:.1,type:`range`,value:Math.min(d,l)}),(0,K.jsx)(zr,{muteLabel:n(`mute`),onToggleMute:y,onVolumeChange:v,unmuteLabel:n(`unmute`),volume:_,volumeLabel:n(`volume`)})]})]})]})}var Ur=e(jr)`
    cursor: pointer;
`,Wr=e.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,Gr=960,Kr=540;function qr({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=p(),[a,o]=(0,G.useState)(`connecting`),[s,c]=(0,G.useState)(!1),[l,d]=(0,G.useState)(!1),[f,m]=(0,G.useState)(0),[g,_]=(0,G.useState)(0),[v,y]=(0,G.useState)(null),[b,x]=(0,G.useState)(null),{volume:S,changeVolume:C,toggleMute:w}=Cr(n,r,e),T=(0,G.useRef)(null),E=(0,G.useRef)(null),D=(0,G.useRef)(null),O=(0,G.useRef)(null),k=(0,G.useRef)(b),A=(0,G.useRef)(0),j=(0,G.useRef)(r),ee=(0,G.useRef)(a),te=(0,G.useRef)(!1),M=(0,G.useRef)(!1),N=(0,G.useRef)(!1),P=(0,G.useRef)(!1),ne=(0,G.useRef)(!0),re=(0,G.useRef)(0);k.current=b,j.current=r,ee.current=a;let ie=e=>{let t=k.current?.key;c(!0);let n=()=>{k.current?.key===t&&E.current===e&&(N.current=!1,c(!1))};try{e.play().catch(n)}catch{n()}},ae=()=>{te.current||(te.current=!0,N.current=!1,P.current=!1,c(!1),o(`error`))},se=(t,n)=>{let r=O.current;if(!r)return;let i=A.current,a=sr(t,i);if(i>0&&a>=i){M.current=!0,N.current=!1,P.current=!1,E.current?.pause(),c(!1),_(i);return}let o=dr(a*1e3,i*1e3);D.current=null,y(null),M.current=!1,P.current=!1,N.current=n,c(n),_(a),x({key:++re.current,url:oe(r,e,o,Gr,Kr),offsetSeconds:o/1e3})};(0,G.useEffect)(()=>{let t=!0;return o(`connecting`),c(!1),d(!1),m(0),_(0),y(null),x(null),te.current=!1,D.current=null,M.current=!1,N.current=!1,P.current=!1,ne.current=!0,O.current=null,A.current=0,k.current=null,(async()=>{let n=await le();if(!t)return;if(!n){ae();return}let r=await ce(n,e);if(!t)return;if(!r){ae();return}O.current=n;let i=ir(r.durationMs/1e3);A.current=i,m(i),x({key:++re.current,url:oe(n,e,0,Gr,Kr),offsetSeconds:0})})(),()=>{t=!1}},[e]),(0,G.useEffect)(()=>Be(e=>{let t=E.current;t&&(e?P.current&&(P.current=!1,!M.current&&ee.current===`ready`&&t.paused&&ie(t)):t.paused||(P.current=!0,t.pause()))}),[]),(0,G.useEffect)(()=>{let e=E.current;e&&or(e,S)},[S,b?.key]);let ue=()=>{if(a!==`ready`)return;let e=E.current;if(!e)return;let t=k.current?.offsetSeconds??0,n=ur(M.current,e.paused,t+e.currentTime,A.current);n===`replay`?se(0,!0):n===`pause`?(N.current=!1,P.current=!1,e.pause(),c(!1)):ie(e)},de=(e,t)=>{if(e!==E.current||k.current?.key!==t.key)return;if(A.current<=0){let t=ir(e.duration);t>0&&(A.current=t,m(t))}o(`ready`),_(t.offsetSeconds);let n=ne.current;ne.current=!1;let r=(n?j.current:N.current)&&Ue();N.current=!1,r&&ie(e)},fe=e=>{e===E.current&&(M.current=!0,N.current=!1,P.current=!1,c(!1),_(A.current))},pe=e=>{let t=sr(e,A.current);D.current=t,y(t)},me=()=>{let e=D.current;e!==null&&(D.current=null,y(null),se(e,(s||N.current)&&!M.current))},he=e=>{e===E.current&&e.error?.code!==1&&ae()};return a===`error`?(0,K.jsxs)(Br,{children:[t?(0,K.jsx)(`img`,{alt:``,src:t}):(0,K.jsx)(u,{size:64}),(0,K.jsx)(Vr,{children:i(`cannot_play_this_format_here`)})]}):(0,K.jsxs)(Mr,{onClick:ue,onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),ref:T,children:[a!==`ready`&&(t?(0,K.jsx)(Br,{children:(0,K.jsx)(`img`,{alt:``,src:t})}):(0,K.jsx)(u,{size:64})),b&&(0,K.jsx)(`video`,{controls:!1,onDurationChange:e=>{if(A.current>0)return;let t=ir(e.currentTarget.duration);t>0&&(A.current=t,m(t))},onEnded:e=>fe(e.currentTarget),onError:e=>he(e.currentTarget),onLoadedMetadata:e=>de(e.currentTarget,b),onPause:e=>{e.currentTarget===E.current&&!M.current&&c(!1)},onPlay:e=>{e.currentTarget===E.current&&c(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==E.current||M.current)return;let n=A.current,r=b.offsetSeconds+t.currentTime;_(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:t??void 0,preload:`auto`,ref:E,src:b.url},b.key),a===`connecting`&&(0,K.jsx)(Vr,{children:i(`loading`)}),a===`ready`&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Nr,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),ue()},title:i(`play`),type:`button`,children:(0,K.jsx)(h,{size:28})}),(0,K.jsxs)(Pr,{$visible:l,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(Fr,{children:[(0,K.jsx)(`span`,{children:Ar(g)}),(0,K.jsx)(`span`,{children:Ar(f)})]}),(0,K.jsxs)(Ir,{children:[(0,K.jsx)(_t,{$fill:bt(v??g,0,f||0),"aria-label":i(`seek`),max:f||0,min:0,onBlur:me,onChange:e=>pe(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&me()},onPointerCancel:me,onPointerUp:me,step:.1,type:`range`,value:Math.min(v??g,f||0)}),(0,K.jsx)(zr,{muteLabel:i(`mute`),onToggleMute:w,onVolumeChange:C,unmuteLabel:i(`unmute`),volume:S,volumeLabel:i(`volume`)})]})]})]})]})}function Jr(e){return e.replace(/\/+$/,``)}function Yr(e,t,n){return`${Jr(e)}/model?path=${encodeURIComponent(t)}`+(n?`&format=${n}`:``)}function Xr(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e&&e!==`.`&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function Zr(e,t,n){return`${Jr(e)}/model?path=${encodeURIComponent(t)}&resource=${encodeURIComponent(Xr(n))}`}function Q(e,t,n){if(!n||/^(?:data|blob):/i.test(n))return n;let r=Jr(e),i=r?`${r}/`:``,a=n=>{if(n===`model`||n.startsWith(`model?`)||n.startsWith(`model/`))return null;let r=n.split(/[?#]/,1)[0];if(!r)return null;let i=Xr(r);return i?Zr(e,t,i):null};if(/^[a-z][a-z0-9+.-]*:/i.test(n)||n.startsWith(`//`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return n}if(n.startsWith(`/`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return!r&&!n.startsWith(`/model?`)&&!n.startsWith(`/data/`)?a(n.slice(1))??n:n}return Zr(e,t,n)}function Qr(e){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0}function $r(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return{format:typeof t.format==`string`?t.format:``,meshes:Qr(t.meshes),vertices:Qr(t.vertices),triangles:Qr(t.triangles),materials:Qr(t.materials),animations:Qr(t.animations),width:Qr(t.width),height:Qr(t.height),depth:Qr(t.depth)}}async function ei(e,t){try{let n=await fetch(`${Jr(e)}/modelinfo?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?$r(await n.json()):null}catch{return null}}async function ti(e){try{return await ei(await ge(),e)}catch{return null}}function ni(e){let t=new Set;e.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let r=n.material;Array.isArray(r)?r.forEach(e=>t.add(e)):r&&t.add(r)});for(let e of t){for(let t of Object.values(e)){let e=t;e&&typeof e==`object`&&e.isTexture&&e.dispose()}e.dispose()}}function ri(e,t=!1){return new e.MeshStandardMaterial({color:t?0xffffff:0xaab8c8,metalness:.22,roughness:.58,vertexColors:t,side:e.DoubleSide})}function ii(e,t){if(!t)return e;let n=e,r=n.parse;return n.parse=function(...e){return t(),r.apply(this,e)},e}async function ai(e,t,n,r,i,a,o={}){let{onProgress:s,onParseStart:c}=o;switch(t){case`.glb`:case`.gltf`:case`.vrm`:case`.blend`:{let{GLTFLoader:e}=await V(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-v4XYzPRC.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]));return(await ii(new e(n),c).loadAsync(a,s)).scene}case`.obj`:{let{OBJLoader:e}=await V(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-B7gxoXGs.js`);return{OBJLoader:e}},__vite__mapDeps([3,1])),t=ii(new e(n),c),o=`${Le(i).replace(/\.[^.]+$/,``)}.mtl`;try{let{MTLLoader:e}=await V(async()=>{let{MTLLoader:e}=await import(`./MTLLoader-CBDCDgQy.js`);return{MTLLoader:e}},__vite__mapDeps([4,1])),a=await new e(n).loadAsync(Zr(r,i,o));a.preload(),t.setMaterials(a)}catch{}return await t.loadAsync(a,s)}case`.stl`:{let{STLLoader:t}=await V(async()=>{let{STLLoader:e}=await import(`./STLLoader-VJGOcLBr.js`);return{STLLoader:e}},__vite__mapDeps([5,1])),r=await ii(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,ri(e))}case`.ply`:{let{PLYLoader:t}=await V(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-BTS0g1S2.js`);return{PLYLoader:e}},__vite__mapDeps([6,1])),r=await ii(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,ri(e,!!r.attributes.color))}case`.fbx`:{let{FBXLoader:e}=await V(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-G-o_fFED.js`);return{FBXLoader:e}},__vite__mapDeps([7,1,8]));return await ii(new e(n),c).loadAsync(a,s)}case`.dae`:{let{ColladaLoader:e}=await V(async()=>{let{ColladaLoader:e}=await import(`./ColladaLoader-By3vzv8R.js`);return{ColladaLoader:e}},__vite__mapDeps([9,1])),t=await ii(new e(n),c).loadAsync(a,s);if(!t?.scene)throw Error(`The COLLADA file has no scene`);return t.scene}case`.3ds`:{let{TDSLoader:e}=await V(async()=>{let{TDSLoader:e}=await import(`./TDSLoader-tFEim--C.js`);return{TDSLoader:e}},__vite__mapDeps([10,1]));return await ii(new e(n),c).loadAsync(a,s)}case`.3mf`:{let{ThreeMFLoader:e}=await V(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-CkrcvV_q.js`);return{ThreeMFLoader:e}},__vite__mapDeps([11,1,8,2]));return await ii(new e(n),c).loadAsync(a,s)}case`.amf`:{let{AMFLoader:e}=await V(async()=>{let{AMFLoader:e}=await import(`./AMFLoader-DqfIET-h.js`);return{AMFLoader:e}},__vite__mapDeps([12,1,8]));return await ii(new e(n),c).loadAsync(a,s)}case`.usdz`:{let{USDLoader:e}=await V(async()=>{let{USDLoader:e}=await import(`./USDLoader-CmmrNTtH.js`);return{USDLoader:e}},__vite__mapDeps([13,1,8]));return await ii(new e(n),c).loadAsync(a,s)}default:throw Error(`No 3D loader for ${t||`this format`}`)}}var oi={position:`absolute`,inset:0};function si({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s}){let c=(0,G.useRef)(null);return(0,G.useEffect)(()=>{let r=!1,l=!1,u=()=>{};a({stage:`download`,loaded:0,total:0});let d=()=>{r||(t.current=null,s())};return(async()=>{try{let s=await ge(),f=Yr(s,n,i?`glb`:void 0);if(r)return;let p=e.current,m=c.current;if(!p||!m)return;let h=await V(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),{OrbitControls:g}=await V(async()=>{let{OrbitControls:e}=await import(`./OrbitControls-n0dh6gXg.js`);return{OrbitControls:e}},__vite__mapDeps([15,1]));if(r)return;let _;try{_=new h.WebGLRenderer({canvas:m,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{d();return}_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.outputColorSpace=h.SRGBColorSpace,_.toneMapping=h.ACESFilmicToneMapping,_.toneMappingExposure=1.05,_.setClearColor(0,0),_.setSize(Math.max(1,p.clientWidth),Math.max(1,p.clientHeight),!1);let v=new h.Scene,y=new h.PerspectiveCamera(38,1,.01,1e3),b=new h.HemisphereLight(0xffffff,3489874,1.6),x=new h.DirectionalLight(0xffffff,2.4);x.position.set(4,6,5);let S=new h.DirectionalLight(0xa9c6ff,.9);S.position.set(-5,-2,-4),v.add(b,x,S);let C=new g(y,m);C.enableDamping=!0,C.dampingFactor=.08,C.enablePan=!1,C.rotateSpeed=.85,C.zoomSpeed=.9,C.touches.ONE=h.TOUCH.ROTATE,C.touches.TWO=h.TOUCH.DOLLY_ROTATE;let w=null,T=null,E=0,D=!1,O=!1,k=new h.Vector3(0,0,5),A=()=>{if(E=0,r||l)return;let e=C.update();_.render(v,y),(D||e)&&j()},j=()=>{r||l||E!==0||(E=requestAnimationFrame(A))},ee=()=>{D=!0,j()},te=()=>{D=!1,j()},M=()=>{y.position.copy(k),C.target.set(0,0,0),C.update(),j()},N=e=>{let t=new h.Box3().setFromObject(e);if(t.isEmpty())throw Error(`The model has no visible geometry`);let n=t.getSize(new h.Vector3),r=t.getCenter(new h.Vector3);e.position.sub(r);let i=Math.max(n.length()/2,Math.max(n.x,n.y,n.z)*.5,1e-4),a=Math.max(1,p.clientWidth)/Math.max(1,p.clientHeight),o=h.MathUtils.degToRad(y.fov/2),s=i/Math.sin(o)*(a<1?1/a:1)*1.18;y.aspect=a,y.near=Math.max(s/2e3,i*5e-4,1e-4),y.far=s+i*12,y.updateProjectionMatrix(),k.set(1,.68,1).normalize().multiplyScalar(s),y.position.copy(k),y.lookAt(0,0,0),C.target.set(0,0,0),C.minDistance=i*.05,C.maxDistance=s*12,C.update(),O=!0,j()},P=()=>{let e=Math.max(1,p.clientWidth),t=Math.max(1,p.clientHeight);_.setSize(e,t,!1),O&&(y.aspect=e/t,y.updateProjectionMatrix(),j())},ne=e=>{e.preventDefault(),d(),u()};u=()=>{l||(l=!0,E!==0&&cancelAnimationFrame(E),E=0,T?.disconnect(),T=null,m.removeEventListener(`webglcontextlost`,ne),C.removeEventListener(`change`,j),C.removeEventListener(`start`,ee),C.removeEventListener(`end`,te),C.dispose(),w&&=(v.remove(w),ni(w),null),_.dispose())},T=new ResizeObserver(P),T.observe(p),m.addEventListener(`webglcontextlost`,ne),C.addEventListener(`change`,j),C.addEventListener(`start`,ee),C.addEventListener(`end`,te),t.current=M;let re=new h.LoadingManager;re.setURLModifier(e=>Q(s,n,e));let ie=await ai(h,Ae(n),re,s,n,f,{onProgress:e=>a({stage:`download`,loaded:Number(e.loaded)||0,total:Number(e.total)||0}),onParseStart:()=>a({stage:`parse`,loaded:0,total:0})});if(r){ni(ie);return}let ae=ri(h),oe=!1;if(ie.traverse(e=>{if(!e.isMesh)return;let t=e;t.material&&(!Array.isArray(t.material)||t.material.length>0)||(t.material=ae,oe=!0)}),oe||ae.dispose(),v.add(ie),w=ie,N(ie),r)return;o(),j()}catch{u(),d()}})(),()=>{r=!0,t.current=null,u()}},[n,r,i,e,t,a,o,s]),(0,K.jsx)(`div`,{style:oi,children:(0,K.jsx)(`canvas`,{"aria-label":`3D model preview`,ref:c})})}function ci(e){return e.stage!==`download`||e.total<=0?null:Math.round(Math.min(Math.max(e.loaded/e.total,0),1)*100)}var li={position:`absolute`,inset:0};function ui({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s,onUnsupported:c}){let l=(0,G.useRef)(null);return(0,G.useEffect)(()=>{let r=!1,u=!1,d=null,f=null,p=null,m=null,h=null,g=null,_=null,v=null,y=!1,b=!1,x=0,S=!1,C=[0,0,5],w=[0,0,0],T=null;function E(){u||(u=!0,r=!0,x!==0&&cancelAnimationFrame(x),x=0,p?.disconnect(),p=null,g&&=(g(),null),m=null,h=null,d&&=(d.onmessage=null,d.onerror=null,d.onmessageerror=null,d.terminate(),null),f?.remove(),f=null,t.current===T&&(t.current=null),T=null)}function D(){if(r||y||!v||!_||!f)return;y=!0;let n=v,{THREE:i,OrbitControls:a}=_,o=e.current,s=Math.max(1,o?.clientWidth??1),c=Math.max(1,o?.clientHeight??1),l=new i.PerspectiveCamera(n.fov,s/c,n.near,n.far);l.position.fromArray(n.position),l.lookAt(new i.Vector3().fromArray(n.target)),h=l;let u=new a(l,f);u.enableDamping=!0,u.dampingFactor=.08,u.enablePan=!1,u.rotateSpeed=.85,u.zoomSpeed=.9,u.touches.ONE=i.TOUCH.ROTATE,u.touches.TWO=i.TOUCH.DOLLY_ROTATE,u.minDistance=n.minDistance,u.maxDistance=n.maxDistance,u.target.fromArray(n.target),u.update(),m=u,C=n.position,w=n.target;function p(){h&&!r&&d?.postMessage({type:`camera`,position:[h.position.x,h.position.y,h.position.z],quaternion:[h.quaternion.x,h.quaternion.y,h.quaternion.z,h.quaternion.w]})}function b(){r||x!==0||(x=requestAnimationFrame(E))}function E(){if(x=0,r||!m)return;let e=m.update();p(),(S||e)&&b()}let D=()=>{S=!0,b()},O=()=>{S=!1,b()};u.addEventListener(`change`,b),u.addEventListener(`start`,D),u.addEventListener(`end`,O),g=()=>{u.removeEventListener(`change`,b),u.removeEventListener(`start`,D),u.removeEventListener(`end`,O),u.dispose()},T=()=>{h&&m&&(h.position.fromArray(C),m.target.fromArray(w),m.update(),b())},t.current=T,p()}function O(e){if(r)return;b=!0;let t=e.data;switch(t.type){case`progress`:a(t.progress);break;case`fit`:v=t.fit,D();break;case`ready`:o();break;case`failed`:s(),E();break;case`unsupported`:c(),E()}}function k(){r||(b?s():c(),E())}return(async()=>{try{let t=await ge();if(r)return;let a=e.current,o=l.current;if(!a||!o)return;let s=document.createElement(`canvas`);if(s.setAttribute(`aria-label`,`3D model preview`),o.appendChild(s),f=s,typeof s.transferControlToOffscreen!=`function`){c(),E();return}let u=s.transferControlToOffscreen();d=new Worker(new URL(`/assets/Viewer.worker-CnckGmwV.js`,``+import.meta.url),{type:`module`}),d.onmessage=O,d.onerror=k,d.onmessageerror=k,d.postMessage({type:`init`,canvas:u,base:t,path:n,isBlend:i,width:Math.max(1,a.clientWidth),height:Math.max(1,a.clientHeight),dpr:Math.min(window.devicePixelRatio||1,2)},[u]),p=new ResizeObserver(()=>{if(r)return;let e=Math.max(1,a.clientWidth),t=Math.max(1,a.clientHeight);d?.postMessage({type:`resize`,width:e,height:t,dpr:Math.min(window.devicePixelRatio||1,2)}),h&&(h.aspect=e/t,h.updateProjectionMatrix())}),p.observe(a);let[m,g]=await Promise.all([V(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),V(()=>import(`./OrbitControls-n0dh6gXg.js`),__vite__mapDeps([15,1]))]);if(r)return;_={THREE:m,OrbitControls:g.OrbitControls},D()}catch{k()}})(),E},[n,r,i,e,t,a,o,s,c]),(0,K.jsx)(`div`,{ref:l,style:li})}function di(){return typeof Worker<`u`&&typeof OffscreenCanvas<`u`&&typeof HTMLCanvasElement<`u`&&`transferControlToOffscreen`in HTMLCanvasElement.prototype}function fi(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e))}function pi(e){return(e>=100?e.toFixed(0):e>=1?e.toFixed(3):e.toPrecision(2)).replace(/\.?0+(?=$|e)/,``)}function mi(e){let t=[];return e.format&&t.push(e.format.toUpperCase()),e.triangles>0?t.push(`${fi(e.triangles)} tris`):e.vertices>0&&t.push(`${fi(e.vertices)} verts`),e.meshes===1?t.push(`1 mesh`):e.meshes>1&&t.push(`${e.meshes} meshes`),e.materials>0&&t.push(`${e.materials} mat${e.materials===1?``:`s`}`),(e.width>0||e.height>0||e.depth>0)&&t.push(`${pi(e.width)} × ${pi(e.height)} × ${pi(e.depth)}`),t}function hi({path:e,poster:t,version:n=0,className:r}){let i=p(),a=Ae(e)===`.blend`,o=(0,G.useRef)(null),s=(0,G.useRef)(null),[c,l]=(0,G.useState)(()=>di()?`worker`:`local`),[u,d]=(0,G.useState)(!1),[f,m]=(0,G.useState)(!1),[h,g]=(0,G.useState)({stage:`download`,loaded:0,total:0}),[_,v]=(0,G.useState)(null);(0,G.useEffect)(()=>{let t=!0;return v(null),ti(e).then(e=>{t&&v(e)}),()=>{t=!1}},[e,n]),(0,G.useEffect)(()=>{d(!1),m(!1),g({stage:`download`,loaded:0,total:0}),s.current=null},[e,n,a,c]);let y=(0,G.useCallback)(e=>g(e),[]),b=(0,G.useCallback)(()=>d(!0),[]),x=(0,G.useCallback)(()=>{d(!1),m(!0)},[]),C=(0,G.useCallback)(()=>l(`local`),[]),w=(u||a)&&_?mi(_):[],T=ci(h);return(0,K.jsxs)(_i,{className:r,onDoubleClick:()=>s.current?.(),ref:o,children:[c===`worker`?(0,K.jsx)(ui,{hostRef:o,resetRef:s,path:e,version:n,isBlend:a,onProgress:y,onReady:b,onFailed:x,onUnsupported:C}):(0,K.jsx)(si,{hostRef:o,resetRef:s,path:e,version:n,isBlend:a,onProgress:y,onReady:b,onFailed:x}),!u&&(t?(0,K.jsx)(vi,{alt:``,decoding:`async`,draggable:!1,src:t}):(0,K.jsx)(yi,{$failed:f,children:(0,K.jsx)(S,{size:56})})),!u&&!f&&(0,K.jsxs)(bi,{"aria-label":i(`loading`),"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":T??void 0,role:`progressbar`,children:[(0,K.jsxs)(xi,{children:[(0,K.jsx)(`span`,{children:i(`loading`)}),T!==null&&(0,K.jsxs)(Si,{children:[T,`%`]})]}),(0,K.jsx)(Ci,{children:T===null?(0,K.jsx)(Ti,{}):(0,K.jsx)(wi,{$percent:T})})]}),w.length>0&&(0,K.jsx)(Ei,{$raised:!u,children:w.map(e=>(0,K.jsx)(`span`,{children:e},e))})]})}var gi=i`
    from {
        transform: translateX(-110%);
    }
    to {
        transform: translateX(310%);
    }
`,_i=e.div`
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
`,vi=e.img`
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
`,yi=e.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed:e})=>e?.55:.45};
    pointer-events: none;
`,bi=e.div`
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
`,xi=e.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
`,Si=e.span`
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-variant-numeric: tabular-nums;
`,Ci=e.span`
    display: block;
    height: 4px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
`,wi=e.span`
    display: block;
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    transition: width 120ms linear;
`,Ti=e.span`
    display: block;
    width: 34%;
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    animation: ${gi} 1.1s ease-in-out infinite;
`,Ei=e.div`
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
`,Di=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),Oi=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),ki=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function Ai({info:e,width:t,onWidth:n,onWidthCommit:r,open:i=!0,platform:a,videoAudio:o,videoAutoplay:s,selectionNote:c,emptyNote:l}){let d=p(),f=(0,G.useSyncExternalStore)(pe,re,re)?.previewAudioAutoplay??!1,[m,g]=(0,G.useState)(null),[_,v]=(0,G.useState)(!1),y=a===`windows`||a===`linux`,[x,S]=(0,G.useState)(!1),[C,w]=(0,G.useState)(!1),[T,E]=(0,G.useState)(0),[D,O]=(0,G.useState)(0),[j,ee]=(0,G.useState)(null),[te,M]=(0,G.useState)(!1),P=(0,G.useRef)(null),ie=(0,G.useRef)(null),oe=(0,G.useRef)(null),se=(0,G.useRef)(null),ce=(0,G.useRef)(n);ce.current=n;let le=(0,G.useRef)(r);le.current=r;let[de,fe]=(0,G.useState)(()=>{let e=Je(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,G.useEffect)(()=>()=>{oe.current?.frame&&cancelAnimationFrame(oe.current.frame),se.current?.frame&&cancelAnimationFrame(se.current.frame),oe.current=null,se.current=null},[]);let me=i?e?.path??null:null,ge=me&&!Ne(me)?me:null,_e=he(ge),F=ge?Pe(ge)?_e:ge:null,ve=e?ji(e.name):``,ye=!!e&&!e.isDirectory&&Di.has(ve),be=!!e&&!e.isDirectory&&Oi.has(ve),xe=!!e&&!e.isDirectory&&ki.has(ve),Se=!!e&&!e.isDirectory&&at(e.name)===`model`,Ce=!!e&&!e.isDirectory&&ve===`pdf`,we=!!e&&!e.isDirectory&&!ye&&!be&&!xe&&!Se&&!Ce,Te=j?.path===F?j.preview:null,Ee=Te?.text!=null,De=ue(ye?F:null,512,e?.modified??0),Oe=ue(xe?F:null,1024,e?.modified??0),ke=ue(Se?F:null,1024,e?.modified??0),Ae=N(ye||be?F:null,e?.modified??0,ve),je=ne(Ce?F:null,e?.modified??0),Me=ae(!ye&&!be&&!xe&&!Se&&!Ce&&!Ee?F:null,e?.isDirectory??!1,!0),I=Math.max(40,Math.min(de-56,160)),{volume:Fe,changeVolume:Ie,toggleMute:Le}=Cr(o,s,Ae),Re=Dr(P,Fe,Ae,!!(ye&&Ae&&!_&&m!==Ae));if((0,G.useEffect)(()=>{g(null),v(!1),S(!1),w(!1),E(0),O(0)},[Ae]),(0,G.useEffect)(()=>{g(null),v(!1),M(!1)},[me,o,a]),(0,G.useEffect)(()=>{if(!F||!we){ee(null);return}let e=!0;return ee(null),Un(F).then(t=>{e&&ee({path:F,preview:t})},()=>{e&&ee({path:F,preview:{text:null,truncated:!1,error:d(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[F,we]),!e&&!l)return null;let ze=()=>{n(320),r?.(320)},Be=e=>{let n=ie.current?.getBoundingClientRect().width??t;oe.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ve=e=>{let t=oe.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,ce.current(t.latest))})))},He=e=>{let t=oe.current;oe.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,ce.current(t.latest)),t.moved&&le.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},Ue=e=>{se.current={y:e.clientY,height:de,latest:de,applied:de,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},We=e=>{let t=se.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,fe(t.latest))})))},L=e=>{let t=se.current;se.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,fe(t.latest)),t.moved&&Xe(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,K.jsxs)($,{$open:i,children:[i&&(0,K.jsx)(Mi,{onPointerDown:Be,onPointerMove:Ve,onPointerUp:He,onDoubleClick:ze,title:d(`drag_to_resize_double_click_to_reset`)}),(0,K.jsx)(Ni,{$open:i,ref:ie,style:{width:i?t:0},children:(0,K.jsxs)(Pi,{children:[(0,K.jsx)(b,{size:56}),(0,K.jsx)(`span`,{children:l})]})})]});let Ge=()=>{let e=P.current;if(!e)return;let t=Re.isPausing()?`play`:ur(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(S(!1),Re.pause(e)):(t===`replay`&&(e.currentTime=0,O(0)),S(!0),Re.play(e,()=>{P.current===e&&S(!1)}))};return(0,K.jsxs)($,{$open:i,children:[i&&(0,K.jsx)(Mi,{onPointerDown:Be,onPointerMove:Ve,onPointerUp:He,onDoubleClick:ze,title:d(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Ni,{$open:i,ref:ie,style:{width:i?t:0},children:[(0,K.jsx)(Fi,{style:{height:de},children:ye?Ae?_?De?(0,K.jsx)(`img`,{alt:``,src:De}):(0,K.jsx)(u,{size:64}):m===Ae?(0,K.jsx)(qr,{path:F,poster:De,videoAudio:o,videoAutoplay:s},Ae):(0,K.jsxs)(Mr,{onPointerEnter:()=>w(!0),onPointerLeave:()=>w(!1),children:[(0,K.jsx)(`video`,{autoPlay:s,controls:!1,onClick:Ge,onDurationChange:e=>E(ir(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Re.handleEnded(t),S(!1),O(ir(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Re.handleEnded(e.currentTarget),S(!1),y?g(Ae):v(!0))},onLoadedMetadata:e=>{E(ir(e.currentTarget.duration)),O(e.currentTarget.currentTime)},onPause:e=>{Re.handlePause(e.currentTarget),S(!1)},onPlay:e=>{Re.handlePlay(e.currentTarget),S(!0)},onSeeked:e=>{O(e.currentTarget.currentTime),S(!e.currentTarget.paused&&!Re.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||O(e.currentTarget.currentTime)},playsInline:!0,poster:De??void 0,preload:`metadata`,ref:P,src:Ae},Ae),(0,K.jsx)(Nr,{$play:!0,$visible:!x,onClick:Ge,title:d(`play`),type:`button`,children:(0,K.jsx)(h,{size:28})}),(0,K.jsxs)(Pr,{$visible:C,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(Fr,{children:[(0,K.jsx)(`span`,{children:Ar(D)}),(0,K.jsx)(`span`,{children:Ar(T)})]}),(0,K.jsxs)(Ir,{children:[(0,K.jsx)(_t,{$fill:bt(D,0,T||0),"aria-label":d(`seek`),max:T||0,min:0,onChange:e=>{let t=P.current;if(!t)return;let n=sr(Number(e.target.value),ir(t.duration));t.currentTime=n,O(n)},step:.1,type:`range`,value:Math.min(D,T||0)}),(0,K.jsx)(zr,{muteLabel:d(`mute`),onToggleMute:Le,onVolumeChange:Ie,unmuteLabel:d(`unmute`),volume:Fe,volumeLabel:d(`volume`)})]})]})]}):De?(0,K.jsx)(`img`,{alt:``,src:De}):(0,K.jsx)(u,{size:64}):be?Ae?(0,K.jsx)(Hr,{autoplay:f,src:Ae}):(0,K.jsx)(u,{size:64}):Se?F?(0,K.jsx)(hi,{path:F,poster:ke,version:e.modified},F):(0,K.jsx)(k,{name:A(e.name),size:I}):xe&&Oe?(0,K.jsx)(Ii,{children:(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:Oe})}):Ce&&je&&!te?(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>M(!0),src:je}):Ce?(0,K.jsx)(u,{size:64}):we&&Te?.text!=null?(0,K.jsxs)(Ri,{children:[(0,K.jsx)(zi,{children:Te.text}),Te.truncated&&(0,K.jsx)(Bi,{children:d(`showing_the_first_256_kb`)})]}):Me?(0,K.jsx)(`img`,{alt:``,height:I,src:Me,width:I}):e.isDirectory?(0,K.jsx)(b,{size:I}):(0,K.jsx)(k,{name:A(e.name),size:I})}),(0,K.jsx)(Li,{onDoubleClick:()=>{fe(210),Xe(`yafm.preview.media.height`,210)},onPointerDown:Ue,onPointerMove:We,onPointerUp:L,title:d(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Vi,{children:[(0,K.jsx)(Hi,{title:e.path,children:e.name}),c&&(0,K.jsx)(Ui,{children:c}),(0,K.jsx)(Wi,{children:e.fields.map(e=>(0,K.jsxs)(Gi,{children:[(0,K.jsx)(Ki,{children:e.label}),(0,K.jsx)(qi,{title:e.value,children:e.time===void 0?e.value:(0,K.jsx)(an,{value:e.time})})]},e.label))})]})]})]})}function ji(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var $=e.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Mi=e.div`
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
`,Ni=e.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${l}
    /* Keep the vertical gap while closing so the card's top edge stays put; only the right gap
       follows the width collapse. */
    margin: 8px ${({$open:e})=>e?`8px`:`0`} 8px 0;
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1),
        margin-right 180ms cubic-bezier(0.22, 1, 0.36, 1),
        border-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Pi=e.div`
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
`,Fi=e.div`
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
`,Ii=e.div`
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
`,Li=e.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Ri=e.div`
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
`,zi=e.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Bi=e.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Vi=e.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Hi=e.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Ui=e.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Wi=e.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Gi=e.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Ki=e.span`
    color: var(--text-muted);
`,qi=e.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Ji=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function Yi(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||Ji.has(e.slice(t+1).toLowerCase())}function Xi(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}var Zi=`application/x-yafm-paths`,Qi=[Zi,`text/uri-list`];function $i(e){return e?.types.some(e=>Qi.includes(e.toLowerCase()))??!1}function ea(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Zi);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(na).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var ta=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function na(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return ta?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function ra(e){let t=Me(e)===`\\`,n=t?e.replace(/\\/g,`/`):e,r=n.split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`);return/^[a-zA-Z]:/.test(n)?`file:///${r}`:t&&n.startsWith(`//`)?`file:${r}`:`file:///${r.replace(/^\/+/,``)}`}function ia(e,t,n=!0){e.dataTransfer.setData(Zi,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(ra).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function aa({items:e,clipboardItems:n,clipboardMove:i,visible:a,position:o,currentDirectory:s,onPosition:c,onPositionCommit:l,onAdd:u,onRemove:d,onClear:f,onClose:m,onCopyToClipboard:h,onTransfer:g}){let _=p(),[v,y]=(0,G.useState)(()=>new Set),[b,x]=(0,G.useState)(!1),S=(0,G.useRef)(null),w=(0,G.useRef)(0),T=(0,G.useRef)(null),E=(0,G.useMemo)(()=>e.filter(e=>v.has(e.path)),[e,v]),D=(0,G.useMemo)(()=>n.filter(e=>v.has(e.path)),[n,v]),O=(0,G.useRef)(null);if((0,G.useEffect)(()=>{if(!a)return;let e=(e,t)=>{let n=O.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&$i(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=ea(t);n.length!==0&&(t.preventDefault(),u(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[a,u]),(0,G.useEffect)(()=>()=>{w.current!==0&&cancelAnimationFrame(w.current),w.current=0,T.current=null},[]),!a)return null;let k=new Set([...e,...n].map(e=>e.path)),A=k.size>0&&[...k].every(e=>v.has(e)),j=k.size,ee=e=>{y(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},te=()=>{y(A?new Set:k)},M=e=>{S.current={x:e.clientX,y:e.clientY,left:o.x,top:o.y},e.currentTarget.setPointerCapture(e.pointerId),x(!0)},N=e=>{let t=S.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));T.current={x:n,y:r},w.current===0&&(w.current=requestAnimationFrame(()=>{w.current=0,T.current&&c(T.current)}))},P=e=>{if(S.current){if(S.current=null,w.current!==0&&(cancelAnimationFrame(w.current),w.current=0),T.current){let e=T.current;T.current=null,c(e),l?.(e)}x(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},ne=()=>{let e=E.map(e=>e.path);e.length!==0&&(d(e),y(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},re=()=>{let e=E.map(e=>e.path);e.length!==0&&h(e)},ie=()=>{let e=new Map;for(let t of E)e.set(t.path,!0);for(let t of D)e.has(t.path)||e.set(t.path,i);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&g(t,s,!0),n.length>0&&g(n,s,!1),y(new Set)},ae=(e,t)=>{let n=v.has(e.path);return(0,K.jsxs)(ga,{$checked:n,draggable:!0,onClick:()=>ee(e.path),onDragStart:r=>{ia(r,n&&v.size>0?[...new Set([...E,...D].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,K.jsx)(_a,{$checked:n,onClick:t=>{t.stopPropagation(),ee(e.path)},type:`button`,children:n&&(0,K.jsx)(r,{size:8})}),(0,K.jsx)(st,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,K.jsxs)(va,{children:[(0,K.jsx)(ya,{children:e.name}),(0,K.jsx)(ba,{children:ze(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},oe=e=>{$i(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,K.jsxs)(oa,{$dragging:b,"data-tray":`true`,ref:O,style:{left:o.x,top:o.y},onDragEnter:oe,onDragOver:oe,onDrop:e=>{let{paths:t}=ea(e);t.length>0&&(e.preventDefault(),u(t))},children:[(0,K.jsxs)(sa,{onPointerDown:M,onPointerMove:N,onPointerUp:P,children:[(0,K.jsxs)(ca,{children:[(0,K.jsx)(C,{size:12}),_(`tray`),(0,K.jsx)(xt,{filled:!0,padding:`0 5px`,tone:`count`,children:j})]}),(0,K.jsxs)(la,{onPointerDown:e=>e.stopPropagation(),children:[(0,K.jsx)(ua,{onClick:te,title:_(A?`select_none`:`select_all`),type:`button`,children:_(A?`none`:`all`)}),(0,K.jsx)(ua,{onClick:f,title:_(`remove_everything_from_the_tray`),type:`button`,children:_(`clear`)}),(0,K.jsx)(da,{onClick:m,title:_(`hide_the_tray`),type:`button`,children:(0,K.jsx)(t,{size:10})})]})]}),(0,K.jsxs)(fa,{children:[(0,K.jsxs)(ma,{children:[_(`in_this_app`),(0,K.jsx)(xt,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,K.jsx)(pa,{children:_(`drag_files_or_folders_here`)}),e.map(e=>ae(e,!0)),n.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(ma,{$clipboard:!0,children:[_(`clipboard`),(0,K.jsx)(xt,{filled:!0,padding:`0 5px`,tone:`count`,children:n.length}),i&&(0,K.jsx)(ha,{children:_(`cut`)})]}),n.map(e=>ae(e,i))]})]}),(0,K.jsxs)(xa,{children:[(0,K.jsx)(Sa,{$plain:!0,disabled:E.length===0,onClick:re,title:_(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:_(`to_clipboard`)}),(0,K.jsx)(Sa,{disabled:v.size===0||!s,onClick:ie,type:`button`,children:_(`move_here`)}),(0,K.jsx)(Sa,{$danger:!0,disabled:E.length===0,onClick:ne,type:`button`,children:_(`remove`)})]})]})}var oa=e.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${x}
    ${s}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,sa=e.div`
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
`,ca=e.span`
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
`,la=e.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,ua=e.button`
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
`,da=e.button`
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
`,fa=e.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,pa=e.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,ma=e.div`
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
`,ha=e.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,ga=e.div`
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
`,_a=e.button`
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
`,va=e.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,ya=e.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ba=e.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xa=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Sa=e.button`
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
`,Ca=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function wa(e,t){return Ye(e,t)}function Ta(e,t){return!!e&&(t===`modified`||t===`created`)}function Ea(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function Da(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:Ca.compare(String(t),String(r));return i?-a:a}function Oa(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function ka(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function Aa(e){return{labels:e.labels,fields:ka(e)}}function ja(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function Ma(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!wa(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(Ta(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=Ea(t,o,n.sort));s.sort((t,r)=>Da(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function Na(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!wa(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(Ta(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=Ea(t,r,i.sort)}for(let e of l)d[e]=Ea(t,e,i.sort);l.sort((e,t)=>Da(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];Da(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function Pa(e,t){return e.isDirectory?ut(t,e.fullPath,e.name):e.name}function Fa(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return Ia(a,e,0,e.length,t,n,r,i),a}function Ia(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?ut(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?ft(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function La(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=Pa(e[r],t);return n}function Ra(e,t,n,r,i){for(let a=n;a<r;a++)e.push(Pa(t[a],i))}var za=1500,Ba=null,Va=!1,Ha=1,Ua=new Map;function Wa(){return!Va&&typeof Worker<`u`}function Ga(){Va=!0;let e=Ba;if(Ba=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...Ua.values()];Ua.clear();for(let e of t)e.onFailed()}function Ka(){if(Ba)return Ba;if(Va||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-DjapFQVB.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=Ua.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(Ua.delete(t.client),n.onFailed()))},e.onerror=()=>Ga(),e.onmessageerror=()=>Ga(),Ba=e,e}catch{return Va=!0,null}}function qa(e,t){if(!Ka())return null;let n=Ha++;Ua.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{Ba?.postMessage(e)}catch{Ga()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,Ua.delete(n),Ba)){let e={type:`dispose`,client:n};try{Ba.postMessage(e)}catch{}}}}}var Ja=200,Ya=3e3,Xa=new Set,Za={},Qa=`yafm.columnWidths`,$a=64,eo=720,to=160,no=30;function ro(e,t){return`${e} ${t}`}function io(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function ao(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=io(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function oo({listing:e,loading:t,error:n,find:i=qe,view:a,showImages:o,imageStripHeight:s=190,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:d,onOpenFile:f,onSelectEntry:m,onOpenExternally:h,showCheckboxes:g=!0,openOnSingleClick:_=!1,shortcuts:v=O(),enableShortcuts:y=!0,refreshToken:b=0,onRefresh:x,onRename:S,onClipboardChanged:C,cutPaths:w=Xa,onTransfer:T,onAddToTray:k,platform:A,onAddFavorite:j,onRemoveFavorite:N,favoritePaths:P,onExtractArchive:ne,onExtractArchiveEntries:re,onOpenAsArchive:ie,onAddToStartMenu:ae,onPaste:oe,confirmDelete:ce=!1,previewVideoAudio:le=!1,previewVideoAutoplay:ue=!0,showDetails:fe=!0,onPreviewInfo:pe,onActivate:he,groupOf:ge,onGridScroll:ke,gridFooter:Ae,allowBackgroundMenu:Me=!0,readOnly:I=!1,onSelectionChange:Pe,onSelectionCountChange:ze,selectionMenuRequest:Be,selectionMenuId:Ue,singleSelect:L=!1,pendingRename:Ge=null,pendingRenameToken:Ye=0,selectMatchesToken:Qe=0,selectRequest:at=null,onLoadMore:st,onLoadRest:ut,onEnsureComplete:dt,busyPaths:R=Za}){let z=p(),ht=ot(),gt=(0,G.useRef)(null),_t=(0,G.useRef)(null),vt=(0,G.useRef)(null),yt=(0,G.useRef)(0),bt=(0,G.useRef)(null),B=(0,G.useRef)(null),xt=(0,G.useRef)(0),St=(0,G.useRef)(null),[Ct,V]=(0,G.useState)(()=>({top:0,height:640,path:e?.path??``})),Tt=(0,G.useCallback)(()=>{xt.current!==0&&(cancelAnimationFrame(xt.current),xt.current=0),St.current=null},[]),H=(0,G.useRef)(null),kt=(0,G.useRef)(e?.path??``);kt.current=e?.path??``;let At=(0,G.useRef)(!1),jt=(0,G.useRef)(!1),Mt=(0,G.useRef)(null),Ft=(0,G.useRef)(null),[It,Lt]=(0,G.useState)(null),Vt=Ot(s,c),[Ut,Kt]=(0,G.useState)(Ja),[U,W]=(0,G.useState)(()=>new Set),[qt,Jt]=(0,G.useState)(()=>Ze(Qa)??{}),Yt=(0,G.useRef)(U),Xt=(0,G.useRef)([]);Yt.current=U,(0,G.useEffect)(()=>Pe?.([...U]),[U,Pe]),(0,G.useEffect)(()=>ze?.(U.size),[U,ze]),(0,G.useEffect)(()=>{let e=Be;if(!e||e.token===en.current)return;en.current=e.token;let t=[...Yt.current].filter(e=>!Zt(R,e));t.length!==0&&($t({x:e.x,y:e.y,paths:t,background:!1}),Ce().then(vn,()=>vn(!1)))},[R,Be]);let[Qt,$t]=(0,G.useState)(null),en=(0,G.useRef)(0),[tn,nn]=(0,G.useState)(null),[rn,an]=(0,G.useState)(null),[q,on]=(0,G.useState)(null),[sn,cn]=(0,G.useState)(null),ln=(0,G.useRef)(sn);ln.current=sn;let un=(0,G.useRef)(0),fn=(0,G.useRef)(he);fn.current=he;let[pn,mn]=(0,G.useState)(()=>{let e=Je(`yafm.preview.width`,320);return e>=220?e:320}),hn=(0,G.useCallback)(e=>{mn(e)},[]),gn=(0,G.useCallback)(e=>{Xe(`yafm.preview.width`,e)},[]),[_n,vn]=(0,G.useState)(!1),yn=(0,G.useCallback)((e,t)=>{let n=[...Yt.current];n.length!==0&&($t({x:e,y:t,paths:n,background:!1}),Ce().then(vn,()=>vn(!1)))},[]);(0,G.useEffect)(()=>{if(Ue)return et(Ue,U.size>0?yn:null),()=>et(Ue,null)},[Ue,U,yn]),(0,G.useEffect)(()=>{W(new Set),cn(null),$t(null),H.current=null},[e?.path]),(0,G.useEffect)(()=>{W(new Set),cn(null),H.current=null},[b]);let bn=i.query.length>0,xn=(0,G.useMemo)(()=>We.filter(e=>a.columns?.includes(e.id)),[a.columns]),Sn=a.columns?.includes(`linkTarget`)??!1,wn=(0,G.useCallback)(e=>Math.min(eo,Math.max($a,qt[e.id]??e.width)),[qt]),Tn=(0,G.useMemo)(()=>`minmax(160px, 1fr) ${xn.map(e=>`${wn(e)}px`).join(` `)}`.trim(),[xn,wn]),En=(0,G.useRef)(null),Dn=(0,G.useRef)(null),On=()=>Math.floor(Dn.current?.getBoundingClientRect().width??to),kn=e=>{let t=xn[0];t&&(e.preventDefault(),e.stopPropagation(),En.current={left:{id:t.id,start:wn(t)},startX:e.clientX,nameStart:On()})},An=(e,t)=>{let n=xn[t],r=xn[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),En.current={left:{id:n.id,start:wn(n)},right:{id:r.id,start:wn(r)},startX:e.clientX,nameStart:0})},Mn=e=>Jt(t=>{let n={...t};return delete n[e],Ke(Qa,n),n});(0,G.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=En.current;if(!n)return;let r=t-n.startX;Jt(e=>{if(!n.right){let t=Math.max(0,n.nameStart-to),i=Math.min(Math.min(eo,n.left.start+t),Math.max($a,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(eo,Math.max($a,n.left.start+r)),a=Math.min(Math.min(eo,t-$a),Math.max(Math.max($a,t-eo),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{En.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{En.current&&(e!==0&&(cancelAnimationFrame(e),n()),En.current=null,Jt(e=>(Ke(Qa,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,G.useEffect)(()=>{let e=()=>Jt(()=>(Ke(Qa,{}),{}));return window.addEventListener(Ve,e),()=>window.removeEventListener(Ve,e)},[]);let Nn=(0,G.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Pn=i?.mode??`dim`,Fn=(0,G.useDeferredValue)(Nn),In=(0,G.useMemo)(()=>({searching:bn,query:Fn,mode:Pn,sort:a.sort,descending:a.sortDescending,ordered:e?.ordered??!1}),[bn,Fn,Pn,a.sort,a.sortDescending,e?.ordered]),Ln=(0,G.useMemo)(()=>Oa(In),[In]),[Rn,zn]=(0,G.useState)(!1),[Bn,Vn]=(0,G.useState)(null),Hn=(0,G.useRef)(null),Un=(0,G.useRef)(0),Wn=(0,G.useRef)(``),Gn=(0,G.useRef)(null),Kn=(0,G.useRef)(0),qn=(0,G.useRef)(null),J=(e?.entries.length??0)>1500&&!Rn&&Wa(),Y=(0,G.useMemo)(()=>{if(!e)return null;let t=a.sort===`type`,n=[e.path,e.signature,e.tags,e.folderSizes,e.counts,ht,z],r=qn.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=e.entries.length&&(r.entries.length===0||r.entries[0]===e.entries[0]&&r.entries[r.entries.length-1]===e.entries[r.entries.length-1]);if(r&&o&&(!t||r.types))return e.entries.length>r.entries.length&&Ia(r.data,e.entries,r.entries.length,e.entries.length,e,ht,z,r.types),r.entries=e.entries,{data:r.data,generation:r.generation,count:e.entries.length,types:r.types};let s=t||(r?.types??!1),c=Fa(e.entries,e,ht,z,s),l=++Kn.current;return qn.current={shape:n,entries:e.entries,data:c,generation:l,types:s},{data:c,generation:l,count:e.entries.length,types:s}},[e?.entries,e?.path,e?.signature,e?.tags,e?.folderSizes,e?.counts,a.sort===`type`,ht,z]),Jn=(0,G.useRef)(Y);Jn.current=Y,(0,G.useEffect)(()=>{if(!J||Hn.current)return;let e=qa(e=>{e.generation===Jn.current?.generation&&e.request===Un.current&&Vn({...e,specKey:Wn.current})},()=>zn(!0));e?(Hn.current=e,Gn.current=null,Vn(null)):zn(!0)},[J]),(0,G.useEffect)(()=>{let e=Hn.current;if(!J||!e||!Y)return;let t=Gn.current;!t||t.generation!==Y.generation?(e.snapshot(Y.generation,Aa(Y.data)),Gn.current={generation:Y.generation,length:Y.count}):t.length<Y.count?(e.append(Y.generation,ja(Y.data,t.length,Y.count)),Gn.current={generation:Y.generation,length:Y.count}):t.length>Y.count&&(e.snapshot(Y.generation,Aa(Y.data)),Gn.current={generation:Y.generation,length:Y.count})},[J,Y?.generation,Y?.count]),(0,G.useEffect)(()=>{let e=Hn.current;if(!J||!e||!Y)return;let t=++Un.current;Wn.current=Ln,e.query(Y.generation,t,In)},[J,Y?.generation,Y?.count,In,Ln]),(0,G.useEffect)(()=>()=>{Hn.current?.dispose(),Hn.current=null,Gn.current=null},[]);let Yn=(0,G.useRef)(null),Xn=(0,G.useMemo)(()=>{if(!Y||J)return null;let e=Yn.current,t=Y.data;if(e&&e.generation===Y.generation&&e.specKey===Ln&&e.matched.length<=Y.count){if(e.matched.length<Y.count){let n=Na(t.labels,t,e,e.matched.length,In);return Yn.current={generation:Y.generation,specKey:Ln,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=Ma(t.labels,t,In);return Yn.current={generation:Y.generation,specKey:Ln,order:n.order,matched:n.matched},n},[Y,J,In,Ln]),Zn=J&&!(Bn&&Y&&Bn.generation===Y.generation&&Bn.specKey===Ln&&Bn.matched.length===Y.count),Qn=(0,G.useRef)(null),$n=(0,G.useRef)(!1),X=(0,G.useMemo)(()=>{if(!e||!Y)return $n.current=!1,[];let t=Bn,n=J&&t!==null&&t.generation===Y.generation&&t.specKey===Ln&&t.matched.length===Y.count,r=[e.path,e.signature,e.tags,e.git,e.repositories,ht,w,In.searching,In.query],i=Qn.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(J&&!n){let t=i!==null&&a&&i.path===e.path&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries===e.entries||i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]);return $n.current=!t,t&&i?i.rows:[]}let o=J?t===null?null:{order:t.order,matched:t.matched}:Xn;if(!o)return $n.current=!1,[];$n.current=!1;let s=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=e.repositories?new Set(e.repositories):null,l=(t,n)=>{let r=t.isDirectory?lt(ht,t.fullPath):void 0,i=r?.name||t.name;return{key:ro(e.path,n),entry:t,place:r,label:i,ranges:In.searching&&o.matched[n]===1?$e(i,In.query):null,tags:e.tags[t.name]??[],git:s?.get(t.name.toLowerCase())??null,repository:t.isDirectory&&(c?.has(t.name)??!1),cut:w.has(t.fullPath)}},u=i!==null&&a&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(e.entries.length),f=[];for(let t=0;t<o.order.length;t++){let n=o.order[t],r=e.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return Qn.current={shape:r,entries:e.entries,path:e.path,byIndex:d,rows:f},f},[e?.entries,e?.tags,e?.path,e?.signature,e?.git,e?.repositories,ht,w,In,Ln,Y,J,Bn,Xn]),er=$n.current,tr=t&&!e||er;Xt.current=X,(0,G.useEffect)(()=>{if(!se()||!e||t||e.entries.length>0&&X.length===0)return;let n=!1,r=requestAnimationFrame(()=>{n||de(e.path,X.length,e.total)});return()=>{n=!0,cancelAnimationFrame(r)}},[e?.path,e?.entries,e?.entries.length,e?.total,t,X.length]),(0,G.useEffect)(()=>{Qe!==0&&W(new Set(Xt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Qe]);let nr=Math.max(40,a.iconSize+20),rr=(st!==void 0||ut!==void 0)&&!bn,ir=e?.total,ar=typeof ir==`number`&&Number.isFinite(ir)?Math.max(0,Math.floor(ir)):0,or=rr?Math.max(X.length,ar):X.length,sr=e?.path??``,cr=Ct.path===sr?Ct.top:0,lr=Math.max(0,or*nr+no-Math.max(1,Ct.height)),ur=ao(cr,Ct.height,nr,or,X.length,no),dr=ur.start,fr=ur.end,pr=ur.loadedEnd,mr=(0,G.useMemo)(()=>X.slice(Math.min(dr,X.length),pr),[X,dr,pr]),hr=ur.pending;(0,G.useEffect)(()=>{Zn||X.length===0||or<=X.length||(dr>=X.length?ut?ut():st?.():fr>=X.length&&st?.())},[st,ut,X.length,or,dr,fr,Zn]),(0,G.useEffect)(()=>{Tt();let e=B.current;if(!e||a.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),V({top:0,height:e.clientHeight,path:kt.current});let t=()=>V(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode,Tt]),(0,G.useLayoutEffect)(()=>{let e=Ct.path!==sr,t=e?0:Math.min(Math.max(0,Ct.top),lr);(e||t!==Ct.top)&&(Tt(),V(e=>{let t=e.path===sr?Math.min(Math.max(0,e.top),lr):0;return e.path===sr&&e.top===t?e:{...e,top:t,path:sr}}));let n=B.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>lr+1&&n.scrollTo({top:lr,behavior:`instant`}))},[sr,Ct.path,Ct.top,lr,Tt]),(0,G.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=X.findIndex(e=>e.entry.fullPath===i.currentPath),t=B.current;if(e<0||!t)return;let n=e*nr;(n<t.scrollTop||n+nr>t.scrollTop+t.clientHeight)&&He(t,Math.max(0,n-t.clientHeight/2))}else gt.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,X,nr]);let[gr,_r]=(0,G.useState)({section:0,line:0}),[vr,yr]=(0,G.useState)({columns:0,header:44,gap:10,margin:22}),br=(0,G.useRef)(null),xr=a.mode===`grid`,Sr=(0,G.useMemo)(()=>{if(!xr)return[];if(!ge)return rt(X,it,e=>e.entry);let e=[];for(let t of X){let n=ge(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[X,xr,ge]);(0,G.useLayoutEffect)(()=>{let e=Mt.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:vr.margin;yr(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,Cr]=(0,G.useState)(0);(0,G.useEffect)(()=>{let e=Mt.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>Cr(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let Z=(0,G.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,vr.columns),{header:n,gap:r,margin:i}=vr,o=0;return{items:Sr.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===Sr.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[Sr,vr,a.gridSize]),wr=(0,G.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Z;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(gr.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(gr.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[Z,gr]),Tr=(0,G.useRef)(null);(0,G.useLayoutEffect)(()=>{let e=Mt.current,t=br.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Co(Z,Math.max(0,r-e.clientHeight/2));_r(e=>e.section===i.section&&e.line===i.line?e:i)},[Z.columns,Z.tile,Z.header,Z.gap,Z.margin]),(0,G.useLayoutEffect)(()=>{let e=Tr.current,t=Mt.current,n=br.current;if(Tr.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[gr]);let Er=(0,G.useRef)(0),Dr=(0,G.useCallback)(e=>{Er.current===0&&(Er.current=requestAnimationFrame(()=>{Er.current=0;let t=br.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=wr;if(r<a-2||r+i*1.5>a+o){let e=Co(Z,Math.max(0,r-i));_r(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&st?.()}))},[Z,wr,st]);(0,G.useEffect)(()=>()=>{Tt(),Er.current!==0&&cancelAnimationFrame(Er.current)},[Tt]);let Or=(0,G.useCallback)(e=>{for(let t=0;t<Z.items.length;t++){let n=Z.items[t].section.items.findIndex(t=>je(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Z.columns),i=Z.items[t].start+(r>0?Z.header+r*(Z.tile+Z.gap):0);return Tr.current={top:i},_r({section:t,line:r}),!0}return!1},[Z]),kr=(0,G.useCallback)(e=>{let t=e.filter(e=>X.some(t=>je(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=X.findIndex(e=>je(e.entry.fullPath,n));return W(new Set(t)),H.current=n,a.mode===`list`&&B.current&&r>=0?B.current.scrollTo({top:Math.max(0,r*nr-B.current.clientHeight/2),behavior:`instant`}):Or(n),!0},[X,nr,a.mode,Or]);(0,G.useEffect)(()=>{let e=_t.current;e&&e.length!==0&&kr(e)&&(_t.current=null)},[kr]);let Ar=(0,G.useRef)(0);(0,G.useEffect)(()=>{at&&je(at.directory,e?.path??``)&&at.token!==Ar.current&&kr(at.paths)&&(Ar.current=at.token)},[at,e?.path,kr]),(0,G.useEffect)(()=>{Tr.current=null,_r({section:0,line:0}),Mt.current&&Mt.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,G.useEffect)(()=>{gr.section<Sr.length||(Tr.current=null,_r({section:0,line:0}),Mt.current&&Mt.current.scrollTo({top:0,behavior:`instant`}))},[Sr.length,gr.section]),(0,G.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&Or(i.currentPath)},[i.currentPath,Or,a.mode]);let jr=Ne(e?.path??``),Mr=(0,G.useMemo)(()=>!jr&&X.some(e=>!e.entry.isDirectory&&tt(e.entry.name)),[jr,X]),Nr=Dt(o&&a.mode===`list`&&Mr),Pr=(0,G.useMemo)(()=>!jr&&(o||Nr.mounted)?X.filter(e=>!e.entry.isDirectory&&tt(e.entry.name)):[],[jr,X,o,Nr.mounted]),Fr=Pr.length,Ir=(0,G.useMemo)(()=>Pr.map(e=>e.entry.fullPath),[Pr]),Lr=(0,G.useMemo)(()=>Pr.slice(0,Ut),[Pr,Ut]),Rr=(0,G.useMemo)(()=>o||Nr.mounted?rt(Lr,nt,e=>e.entry):[],[Lr,o,Nr.mounted]),zr=(0,G.useMemo)(()=>Rr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Rr]),Br=Ir.filter(e=>U.has(e)).length,Vr=Ir.length>0&&Br===Ir.length,Hr=Br>0&&!Vr;(0,G.useEffect)(()=>{Kt(Ja),vt.current=null,window.clearTimeout(yt.current)},[e?.path]),(0,G.useEffect)(()=>{o&&a.mode===`list`||(At.current=!1)},[o,a.mode]);let Ur=(0,G.useMemo)(()=>X.map(e=>e.entry.fullPath),[X]),Wr=(0,G.useMemo)(()=>xr?Sr.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Ur,[Ur,xr,Sr]),Gr=(0,G.useMemo)(()=>[...new Set(Ur)],[Ur]),Kr=Gr.length>0&&Gr.every(e=>U.has(e)),qr=U.size>0&&!Kr,Jr=!dt||bn||(e?.entries.length??0)>=(e?.total??0),Yr=e=>{if(L)return;if(!Jr){vt.current=e,dt?.(),window.clearTimeout(yt.current),yt.current=window.setTimeout(()=>{vt.current&&(vt.current=null,W(new Set(Xt.current.map(e=>e.entry.fullPath))))},Ya);return}let t=e===`rows`?Ur:Ir;window.clearTimeout(yt.current),vt.current=null,W(new Set(t)),H.current=t[0]??null};(0,G.useEffect)(()=>{let e=vt.current;if(!e||!Jr)return;window.clearTimeout(yt.current),vt.current=null;let t=e===`rows`?X.map(e=>e.entry.fullPath):Ir;W(new Set(t)),H.current=t[0]??null},[Ir,X,Jr]);let Xr=()=>{L||(Kr?ri():Yr(`rows`))},Zr=(0,G.useCallback)((e,t)=>{L||e.length===0||(W(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(H.current=e[0]??null))},[L]),Q=e?.path??``,Qr=e?.archive?.isArchive===!0,$r=(0,G.useCallback)((e,t)=>{if(L){H.current=t,W(new Set([t]));return}let n=e.ctrlKey||e.metaKey;W(r=>{if(e.shiftKey&&H.current!==null){let e=Ur.indexOf(H.current),i=Ur.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Ur[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),H.current=t,e}return H.current=t,new Set([t])})},[Ur,L]),ei=(0,G.useCallback)((e,t)=>{jt.current=!1,$r(e,t)},[$r]),ti=(0,G.useCallback)((e,t)=>{jt.current=!0,$r(e,t)},[$r]),ni=(0,G.useCallback)(e=>{L?(H.current=e,W(new Set([e]))):(H.current=e,W(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[L]),ri=(0,G.useCallback)(()=>{H.current=null,jt.current=!1,vt.current=null,window.clearTimeout(yt.current),W(new Set)},[]);(0,G.useEffect)(()=>{if(Ye===0||!Ge||un.current===Ye||!e?.entries.some(e=>e.fullPath===Ge))return;un.current=Ye,H.current=Ge,W(new Set([Ge])),cn({path:Ge,value:Le(Ge)});let t=X.findIndex(e=>e.entry.fullPath===Ge),n=B.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*nr;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Ge)}"]`)?.scrollIntoView({block:`nearest`})})}},[B,e,Ge,Ye,nr,X,a.mode]),(0,G.useEffect)(()=>{if(!sn)return;let e=X.findIndex(e=>e.entry.fullPath===sn.path),t=B.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*nr;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(sn.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[B,sn,nr,X,a.mode]);let ii=(0,G.useCallback)(()=>$t(null),[]),ai=(0,G.useCallback)((e,t)=>{Zt(R,e.fullPath)||(e.isDirectory?d(e.fullPath,ee(t)):f?.(e.fullPath,ee(t)))},[R,d,f]),oi=(0,G.useCallback)((e,t,n)=>{Zt(R,e.fullPath)||Lt({entry:e,x:t,y:n})},[R]),si=(0,G.useRef)(null),ci=(0,G.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=U.has(n)?[...U]:[n];r.some(e=>Zt(R,e))?e.preventDefault():ia(e,r)},[R,U]),li=(0,G.useCallback)(e=>{if(!$i(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);si.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),ui=(0,G.useCallback)(e=>{if(I)return;let{paths:t,move:n}=ea(e),r=si.current??Q;si.current=null,t.length!==0&&T&&(e.preventDefault(),T(t,r,!e.ctrlKey&&n))},[Q,T,I]),di=(0,G.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),I&&!Qr||Zt(R,t??Q)||!t&&!Me||t&&Zt(R,t))return;let n=Yt.current;t&&!n.has(t)&&W(new Set([t])),t&&(H.current=t);let r=t?n.has(t)?[...n]:[t]:[];$t({x:e.clientX,y:e.clientY,paths:r,background:!t}),Ce().then(vn,()=>vn(!1))},[Me,Qr,R,Q,I]),fi=(0,G.useCallback)(()=>x?.(),[x]),pi=(e,t)=>{H.current=e,W(new Set([e])),t&&cn({path:e,value:Le(e)}),fi()},mi=tn&&(0,K.jsx)(dn,{initialDirectory:Q,initialName:tn.name,onCancel:()=>nn(null),onCompress:async e=>{let t=await we(tn.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Se(t.error??z(`could_not_create_the_archive`)),!1):(pi(t.path,!1),!0)}}),hi=rn&&(0,K.jsx)(Cn,{confirmLabel:z(`git_commit`),initial:``,onCancel:()=>an(null),onConfirm:e=>{let t=rn;an(null),ct(Q,e,t).then(e=>{e.ok?fi():Se(e.message??z(`git_operation_failed`))})},title:z(`git_commit_message`)}),gi=async(e,t=!1)=>{let n=e.filter(e=>!Zt(R,e));if(n.length===0)return;let r=t;if(e.some(e=>Ie(e)||Ne(e))){let t=[];for(let n of e){let e=Ie(n),r=Ne(n);if(!e&&!r)t.push(n);else{if(Xt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Se(z(r?`the_file_could_not_be_copied`:`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(e?await te(n):await pt(n))}catch(e){Se(e instanceof Error?e.message:z(`the_file_could_not_be_copied`));return}}}n=t,r=!1}await be(n,r)&&(vn(!0),C?.())},_i=async e=>{if(!e||Zt(R,e))return;let t=await Te(e);t.cancelled||(t.ok?(_t.current=t.created,fi(),oe?.()):Se(z(`nothing_on_the_clipboard_could_be_pasted_here`)))},vi=async(e,t=!1)=>{if(!Q)return;let n=e===null?await ye(Q,t):await De(Q,e);!n.ok||n.path===null?Se(n.error??z(`could_not_create_the_item`)):(H.current=n.path,W(new Set([n.path])),cn({path:n.path,value:Le(n.path)}),fi())},yi=e=>{Zt(R,e.fullPath)||(W(new Set([e.fullPath])),H.current=e.fullPath,cn({path:e.fullPath,value:e.name}))},bi=(0,G.useCallback)(e=>cn(t=>t&&{...t,value:e}),[]),xi=(0,G.useCallback)(()=>cn(null),[]),Si=(0,G.useCallback)(async()=>{let e=ln.current;if(cn(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Xt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Zt(R,e.path))return;let r=await F(e.path,t);r.ok?(ri(),r.path&&S?.(e.path,r.path),fi(),window.setTimeout(()=>fi(),250)):Se(r.error??z(`could_not_rename_the_entry`))},[R,ri,S,fi,z]),Ci=async(e,t=!1)=>{let n=e.filter(e=>!Zt(R,e));if(n.length===0||(t||ce)&&!await wi(n,t))return;let r=t,i=await xe(n,r);if(!i.ok&&i.needsPermanent){if(!await wi(n,!0))return;r=!0,i=await xe(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Ti(n,r,i.running??[],!1))return;i=await xe(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Ti(n,r,i.running??[],!0);else if(i.ok)ri(),fi();else{if(i.cancelled){fi();return}Se(i.error??z(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},wi=(0,G.useCallback)((e,t)=>new Promise(n=>on({paths:e,permanent:t,resolve:n})),[]),Ti=(0,G.useCallback)((e,t,n,r)=>new Promise(i=>on({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Ei=(0,G.useCallback)(e=>{on(t=>(t?.resolve(e),null))},[]),Di=(0,G.useCallback)(()=>jt.current&&Ft.current!==null,[]),Oi=(0,G.useCallback)(()=>Di()?zr:Wr,[Di,zr,Wr]),ki=(0,G.useCallback)(e=>{let t=Di(),n=t?Ft.current:a.mode===`grid`?Mt.current:B.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=Oi();if(r.length===0)return;let i=H.current&&r.includes(H.current)?H.current:U.size===1?[...U][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:co(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(W(new Set([u])),H.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Oi,U,Di,a.mode]);(0,G.useEffect)(()=>{if(!y||Qt)return;let e=e=>{if(M(e.target))return;fn.current?.();let t=D(e),n=[...U],r=n.length===1?X.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),ki(t.slice(5));else if(t===`home`||t===`end`){let n=Oi();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];W(new Set([r])),H.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else E(v,`copy`,t)&&i(()=>{n.length>0&&gi(n)}),!I&&E(v,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&ve(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&W(new Set(e.created)),fi())})}),!I&&E(v,`cut`,t)&&i(()=>{n.length>0&&gi(n,!0)}),!I&&E(v,`paste`,t)&&i(()=>void _i(Q)),!I&&E(v,`delete`,t)&&i(()=>{n.length>0&&Ci(n)}),!I&&E(v,`deletePermanently`,t)&&i(()=>{n.length>0&&Ci(n,!0)}),E(v,`selectAll`,t)&&i(()=>{Yr(At.current&&o&&Ir.length>0?`previews`:`rows`)}),E(v,`invertSelection`,t)&&i(()=>{W(new Set(Ur.filter(e=>!U.has(e)))),H.current=Ur[0]??null}),!I&&E(v,`rename`,t)&&r&&i(()=>void yi(r)),E(v,`open`,t)&&r&&!Zt(R,r.fullPath)&&i(()=>{r.isDirectory?d(r.fullPath):f?.(r.fullPath)}),!I&&E(v,`newFolder`,t)&&i(()=>void vi(null)),!I&&E(v,`terminal`,t)&&i(()=>void Ee(Q)),!I&&E(v,`properties`,t)&&i(()=>void _e(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Ur,R,gi,vi,Q,y,Qt,d,f,Oi,_i,Ir,I,Ci,yi,X,U,v,o,ki]);let ji=q?.running?(0,K.jsx)(jn,{confirmLabel:q.permanent?z(`delete`):z(`move`),message:q.blocked?z(`programs_are_using_target_close_them_and_try_again`,{programs:Eo(q.programs),target:q.paths.length===1?z(`this_item`):z(`count_items`,{count:q.paths.length})}):z(`programs_are_using_target_continue`,{programs:Eo(q.programs),target:q.paths.length===1?z(`this_item`):z(`count_items`,{count:q.paths.length})}),onCancel:()=>Ei(!1),onConfirm:q.blocked?void 0:()=>Ei(!0),programs:q.programs??[]}):q?(0,K.jsx)(me,{confirmLabel:q.permanent?z(`delete`):z(`move`),danger:q.permanent,message:q.permanent?z(`permanently_delete_target_this_cannot_be_undone`,{target:q.paths.length===1?z(`this_item`):z(`count_items`,{count:q.paths.length})}):z(`move_target_to_the_recycle_bin`,{target:q.paths.length===1?z(`this_item`):z(`count_items`,{count:q.paths.length})}),onCancel:()=>Ei(!1),onConfirm:()=>Ei(!0),open:!0,title:q.permanent?z(`delete_permanently`):z(`move_to_the_recycle_bin`)}):null,$=(0,G.useMemo)(()=>{if(!e||U.size===0)return null;let t=Ur.find(e=>U.has(e));return t?X.find(e=>e.entry.fullPath===t)?.entry??null:null},[Ur,e,X,U]),Mi=(0,G.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:Le(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:z(`type`),value:z(`folder`)},{label:z(`location`),value:e.parent??`—`},{label:z(`path`),value:e.path},{label:z(`size`),value:Fe(t)},{label:z(`items`),value:Re(z,n,`k_1_item`,`count_items`)},{label:z(`modified`),value:`—`},{label:z(`created`),value:`—`},{label:z(`attributes`),value:`—`}]}},[e,z]),Ni=(0,G.useMemo)(()=>{if(!$||!e)return null;let t=$.isDirectory?e.folderSizes[$.name]:void 0,n=e.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:z(`type`),value:ft($.name,$.isDirectory,$.linkTarget,z)},...$.isDirectory&&e.repositories?.includes($.name)?[{label:z(`git`),value:z(`git_repository`)}]:[],...$.isEncrypted?[{label:z(`encryption`),value:z(`password_required`)}]:[],{label:z(`extension`),value:$.isDirectory?`—`:i},{label:z(`location`),value:e.path},{label:z(`full_path`),value:$.fullPath},{label:z(`size`),value:$.isDirectory?t===void 0?`—`:Fe(t):Fe($.size)},...$.isDirectory?[{label:z(`items`),value:`${e.counts[$.name]??`—`}`}]:[],{label:z(`modified`),value:Oe($.modified),time:$.modified},{label:z(`created`),value:Oe($.created),time:$.created},{label:z(`link_status`),value:$.linkTarget==null?$.linkCount>1?z(`hard_link`):`—`:$.linkValid?`ok`:z(`broken`)},...$.linkTarget?[{label:z(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:z(`links`),value:String($.linkCount)}]:[],{label:z(`attributes`),value:[$.isHidden?z(`hidden`):``,$.isSystem?z(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:z(`tags`),value:n.join(`, `)}]:[]]}},[e,$,z]),Pi=Qt?.paths.length===1?Qt.paths[0]:null,Fi=Pi?X.find(e=>e.entry.fullPath===Pi)?.entry:void 0,Ii=Fi?{path:Fi.fullPath,isDirectory:Fi.isDirectory}:null,Li=(0,G.useMemo)(()=>{let e=new Map(X.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Qt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Qt,X]),Ri=Ni??Mi,zi=(0,G.useRef)(pe);zi.current=pe,(0,G.useEffect)(()=>{zi.current?.(Ri)},[pe,Ri]);let Bi=fe&&Ri&&(0,K.jsx)(Ai,{info:Ri,onWidth:hn,onWidthCommit:gn,platform:A,selectionNote:U.size>1?Re(z,U.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:le,videoAutoplay:ue,width:pn});return n&&!e?(0,K.jsx)(Ss,{children:(0,K.jsx)(fo,{error:n,t:z})}):!e&&!t?(0,K.jsx)(bs,{children:(0,K.jsx)(xs,{children:z(`nothing_selected`)})}):a.mode===`grid`?(0,K.jsxs)(Uo,{onPointerDown:he,children:[(0,K.jsxs)(Wo,{children:[(0,K.jsxs)(Bt,{ref:Mt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||ri()},onContextMenu:e=>di(e),onDragOver:li,onDragStart:ci,onDrop:ui,onScroll:e=>{let t=e.currentTarget;ke?.(t),Dr(t)},children:[g&&X.length>0&&(0,K.jsxs)(Wt,{children:[(0,K.jsx)(Rt,{$checked:!L&&Kr,$partial:!L&&qr,"aria-label":z(Kr?`select_none`:`select_all`),disabled:L,onClick:e=>{e.stopPropagation(),Xr()},title:z(Kr?`select_none`:`select_all`),type:`button`,children:Kr?(0,K.jsx)(r,{size:10}):qr?(0,K.jsx)(Gt,{}):null}),(0,K.jsx)(`span`,{children:z(Kr?`select_none`:`select_all`)})]}),tr?(0,K.jsx)(Et,{$size:a.gridSize,children:(0,K.jsx)(jo,{size:a.gridSize})}):(0,K.jsxs)(`div`,{ref:br,children:[(0,K.jsx)(Jo,{"aria-hidden":`true`,style:{height:wr.top}}),(0,K.jsx)(No,{busyPaths:R,counts:e?.counts,currentPath:bn?i.currentPath:null,groups:wr.parts,gridSize:a.gridSize,innerRef:gt,onContextMenu:di,onOpen:d,onOpenFile:f,onRenameCancel:xi,onRenameChange:bi,onRenameCommit:Si,onSelect:ei,onToggle:ni,onTogglePaths:L?void 0:Zr,openOnSingleClick:_,renaming:sn,searching:bn,selected:U,showCheckboxes:g,showTarget:Sn,textTiles:!ge&&!jr}),(0,K.jsx)(Jo,{"aria-hidden":`true`,style:{height:Math.max(0,wr.total-wr.top-wr.height)}})]}),!t&&!er&&e&&X.length===0&&(n?(0,K.jsx)(Ss,{children:(0,K.jsx)(fo,{error:n,t:z})}):(0,K.jsx)(ys,{children:(0,K.jsx)(xs,{children:bn&&i.mode===`hide`?z(`no_entries_match_the_search`):z(`this_folder_is_empty`)})})),Ae]}),Qt&&(0,K.jsx)(mt,{canPaste:_n,directory:Q,archiveCapabilities:e?.archive,platform:A,allowCompression:!0,menu:Qt,onAddToTray:k,onAddFavorite:j,onRemoveFavorite:N,favoritePaths:P,onExtractArchive:ne,onExtractArchiveEntries:re,onOpenAsArchive:ie,onAddToStartMenu:ae,onArchiveCreated:pi,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:fi,onGitCommit:an,onClose:ii,onCompressTo:(e,t)=>nn({paths:e,name:t}),onCopy:gi,onCreateFile:e=>void vi(e),onCreateFolder:e=>void vi(null,e),onDelete:Ci,onOpen:d,onOpenFile:f,onPaste:_i,onRefresh:fi,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&yi(t)},shortcuts:v,target:Ii,targets:Li}),mi,hi,ji]}),Bi]}):(0,K.jsxs)(Uo,{onPointerDown:he,children:[(0,K.jsxs)(Wo,{children:[(0,K.jsxs)(Go,{"data-scrollbar":`none`,onScroll:e=>{B.current&&B.current.scrollLeft!==e.currentTarget.scrollLeft&&(B.current.scrollLeft=e.currentTarget.scrollLeft)},ref:bt,style:{gridTemplateColumns:Tn},children:[(0,K.jsxs)(Ro,{ref:Dn,children:[g&&(0,K.jsx)(Rt,{$checked:!L&&Kr,$partial:!L&&qr,"aria-label":z(Kr?`select_none`:`select_all`),disabled:L,onClick:e=>{e.stopPropagation(),Xr()},title:z(Kr?`select_none`:`select_all`),type:`button`,children:Kr?(0,K.jsx)(r,{size:10}):qr?(0,K.jsx)(Gt,{}):null}),(0,K.jsxs)(Ko,{onClick:()=>l(`name`),type:`button`,children:[z(`name`),so(a,`name`)]}),(0,K.jsx)(Bo,{"aria-label":z(`resize_column`),onDoubleClick:()=>xn[0]&&Mn(xn[0].id),onPointerDown:kn,role:`separator`})]}),xn.map((e,t)=>(0,K.jsxs)(zo,{children:[(0,K.jsxs)(Ko,{onClick:()=>l(e.id),type:`button`,children:[z(e.label),so(a,e.id)]}),t<xn.length-1&&(0,K.jsx)(Bo,{"aria-label":z(`resize_column`),onDoubleClick:()=>Mn(e.id),onPointerDown:e=>An(e,t),role:`separator`})]},e.id))]}),(0,K.jsxs)(qo,{onClick:e=>{e.target===e.currentTarget&&ri()},onContextMenu:e=>di(e),onDragOver:li,onDragStart:ci,onDrop:ui,onScroll:e=>{let t=e.currentTarget;bt.current&&bt.current.scrollLeft!==t.scrollLeft&&(bt.current.scrollLeft=t.scrollLeft),St.current=t,xt.current===0&&(xt.current=requestAnimationFrame(()=>{xt.current=0;let e=St.current;if(!e||e!==B.current)return;let t=kt.current;V(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:B,children:[tr?(0,K.jsx)(ko,{template:Tn,columns:xn.length}):(0,K.jsxs)(K.Fragment,{children:[dr>0&&(0,K.jsx)(`div`,{style:{height:dr*nr}}),mr.map(t=>{let n=t.entry.fullPath;return(0,K.jsx)(Fo,{busy:Zt(R,n),current:bn&&n===i.currentPath,dim:bn&&t.ranges===null,height:nr,iconSize:a.iconSize,innerRef:gt,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:di,onOpen:ai,onRenameCancel:xi,onRenameChange:bi,onRenameCommit:Si,onSelect:ei,onTagEdit:oi,onToggle:ni,openOnSingleClick:_,renaming:sn?.path===n?{value:sn.value}:null,row:t,selected:U.has(n),showCheckboxes:g,showTarget:Sn,template:Tn,visible:xn},`row:${t.key}`)}),hr>0&&Array.from({length:hr},(e,t)=>(0,K.jsx)(Ao,{height:nr},`pending:${t}`)),fr<or&&(0,K.jsx)(`div`,{style:{height:(or-fr)*nr}})]}),!t&&!er&&e&&X.length===0&&(n?(0,K.jsx)(Ss,{children:(0,K.jsx)(fo,{error:n,t:z})}):(0,K.jsx)(bs,{children:(0,K.jsx)(xs,{children:bn&&i.mode===`hide`?z(`no_entries_match_the_search`):z(`this_folder_is_empty`)})}))]}),Nr.mounted&&Pr.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Nt,{$open:Nr.expanded,onDoubleClick:Vt.reset,onPointerDown:Vt.onPointerDown,onPointerMove:Vt.onPointerMove,onPointerUp:Vt.onPointerUp,title:z(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Pt,{$dragging:Vt.dragging,$open:Nr.expanded,"data-preview-strip":``,"data-strip-dragging":Vt.dragging?``:void 0,"data-strip-motion":Nr.animating?``:void 0,onPointerEnter:()=>{At.current=!0},onPointerLeave:()=>{At.current=!1},onTransitionEnd:Nr.onTransitionEnd,style:{height:Nr.expanded?Vt.height:0},children:[(0,K.jsxs)(zt,{children:[g&&!L&&Ir.length>0&&(0,K.jsx)(Rt,{$checked:Vr,$partial:Hr,"aria-label":z(Vr?`select_none`:`select_all`),disabled:L,onClick:e=>{e.stopPropagation(),Vr?(vt.current=null,Zr(Ir,!1)):Yr(`previews`)},title:z(Vr?`select_none`:`select_all`),type:`button`,children:Vr?(0,K.jsx)(r,{size:10}):Hr?(0,K.jsx)(Gt,{}):null}),z(`preview`),(0,K.jsx)(Ht,{children:Fr>Ut?`${Lr.length} / ${Fr}`:Fr})]}),(0,K.jsx)(Bt,{ref:Ft,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||ri()},onContextMenu:e=>di(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Kt(e=>e<Fr?Math.min(Fr,e+Ja):e)},children:(0,K.jsx)(No,{busyPaths:R,counts:e?.counts,currentPath:bn?i.currentPath:null,groups:Rr,gridSize:a.gridSize,onContextMenu:di,onOpen:d,onOpenFile:f,onSelect:ti,onToggle:ni,onTogglePaths:L?void 0:Zr,openOnSingleClick:_,searching:bn,selected:U,showCheckboxes:g,showTarget:Sn,textTiles:!1})})]})]}),It&&e&&(0,K.jsx)(wt,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(It.entry.name,e,t),onClose:()=>Lt(null),tags:e.tags[It.entry.name]??[],x:It.x,y:It.y}),Qt&&(0,K.jsx)(mt,{canPaste:_n,directory:Q,archiveCapabilities:e?.archive,platform:A,allowCompression:!0,menu:Qt,onAddToTray:k,onAddFavorite:j,onRemoveFavorite:N,favoritePaths:P,onExtractArchive:ne,onExtractArchiveEntries:re,onOpenAsArchive:ie,onAddToStartMenu:ae,onArchiveCreated:pi,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:fi,onGitCommit:an,onClose:ii,onCompressTo:(e,t)=>nn({paths:e,name:t}),onCopy:gi,onCreateFile:e=>void vi(e),onCreateFolder:e=>void vi(null,e),onDelete:Ci,onOpen:d,onOpenExternally:h,onOpenFile:f,onSelectEntry:m,onPaste:_i,onRefresh:fi,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&yi(t)},shortcuts:v,target:Ii,targets:Li}),mi,hi,ji]}),Bi]})}function so(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function co(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function lo(e,t){return e(t===`move`?`moving`:`deleting`)}function uo(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function fo({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,K.jsxs)(Cs,{role:`alert`,children:[(0,K.jsx)(ws,{children:t(`could_not_open_this_folder`)}),(0,K.jsx)(Ts,{children:n.trim()}),i.length>0&&(0,K.jsx)(Es,{children:i})]})}function po(e,t,n,r,i){switch(e){case`type`:return ft(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Do(t,n);case`modified`:return Oe(t.modified);case`created`:return Oe(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function mo(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function ho(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(mo(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function go(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function _o(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function vo(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(mo(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${_o(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${_o(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function yo(e,t){return`${e(`git_changes_inside`)}
${vo(e,t)}`}function bo({name:e,ranges:t}){if(!t||t.length===0)return(0,K.jsx)(K.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,K.jsx)(vs,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,K.jsx)(K.Fragment,{children:n})}var xo=new Map;function So(e){let t=xo.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},xo.set(e,t)}return t}function Co(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function wo(e,t,n){let r=So(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function To(e,t,n){return wo(e,e=>{e&&t()},n)}function Eo(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Do(e,t){if(!e.isDirectory)return Fe(e.size);let n=t[e.name];return n===void 0?`—`:Fe(n)}function Oo({entry:e,size:t=18}){let n=p(),r=(0,G.useRef)(null),[i,a]=(0,G.useState)(!1),o=t>32||ie(e.fullPath)?`0px`:`250px`;(0,G.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return To(e,()=>a(!0),o)}},[i,o]);let s=ae(i?e.fullPath:null,e.isDirectory,t>32),c=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,l=P(c);return(0,K.jsxs)(Io,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,K.jsx)(k,{name:e.iconSource.slice(5),size:t}):l?(0,K.jsx)(`img`,{alt:``,height:t,src:l,width:t}):s?(0,K.jsx)(`img`,{alt:``,height:t,src:s,width:t}):e.isDirectory?(0,K.jsx)(b,{size:t}):(0,K.jsx)(k,{name:A(e.name),size:t}),e.isEncrypted&&(0,K.jsx)(Lo,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,K.jsx)(f,{size:Math.max(8,Math.round(t*.52))})})]})}function ko({template:e,columns:t}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,K.jsxs)(Yo,{style:{gridTemplateColumns:e},children:[(0,K.jsxs)($o,{children:[(0,K.jsx)(Zo,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Zo,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,K.jsx)(Zo,{style:{width:t%2==0?44:92}},t))]},r))})}function Ao({height:e}){return(0,K.jsxs)(Xo,{style:{height:e},children:[(0,K.jsx)(Zo,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Zo,{style:{width:`34%`}})]})}function jo({size:e}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,K.jsxs)(It,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,K.jsx)(U,{children:(0,K.jsx)(Zo,{style:{height:e,width:e}})}),(0,K.jsx)(Ft,{children:(0,K.jsx)(Zo,{style:{height:9,width:`${t}%`}})})]},n))})}var Mo=(0,G.memo)(function({row:e,busy:t,current:n,dim:i,iconSize:a,itemCount:s,showTarget:l,innerRef:u,selected:d,showCheckboxes:m,openOnSingleClick:h,textTiles:_,renaming:v,onRenameChange:y,onRenameCommit:b,onRenameCancel:x,onSelect:S,onToggle:C,onContextMenu:w,onOpen:T,onOpenFile:E}){let D=p(),O=ot(),k=!Ne(e.entry.fullPath)&&!e.entry.isDirectory&&tt(e.entry.name),A=_&&!e.entry.isDirectory&&!k&&!t&&!v&&Yi(e.entry.name),j=k||A,te=(0,G.useRef)(null),[M,N]=(0,G.useState)(!1),[P,ne]=(0,G.useState)(!1);(0,G.useEffect)(()=>{let e=te.current;if(!e)return;if(!(`IntersectionObserver`in window)){N(!0),ne(j);return}let t=wo(e,N,`300px`),n=j?wo(e,ne,`0px`):null;return j||ne(!1),()=>{t(),n?.()}},[j]);let re=ue(k&&M?e.entry.fullPath:null,192,e.entry.modified,+!P),ie=rr(A&&M?e.entry.fullPath:null,e.entry.modified,+!P),ae=ie?Xi(ie):``,[oe,se]=(0,G.useState)(null),[ce,le]=(0,G.useState)(null);(0,G.useEffect)(()=>{M||(se(null),le(null))},[M]);let de=k?re:null,fe=de!==null&&oe!==de&&ce===de,pe=e.entry.fullPath,me=n=>{t||(e.entry.isDirectory?T(pe,ee(n)):E?.(pe,ee(n)))};return(0,K.jsxs)(It,{$busy:t!==null,$current:n,$dim:i,$image:fe,$selected:d,onClick:e=>{S(e,pe),h&&me(e)},onContextMenu:e=>w(e,pe),onDoubleClick:e=>{h||me(e)},ref:e=>{te.current=e,n&&u&&(u.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":pe,draggable:!v&&!t,children:[m&&(0,K.jsx)(Vo,{$checked:d,onClick:e=>{e.stopPropagation(),C(pe)},onDoubleClick:e=>e.stopPropagation(),title:D(d?`deselect`:`select`),type:`button`,children:d&&(0,K.jsx)(r,{size:10})}),(0,K.jsxs)(U,{children:[de!==null&&oe!==de&&(0,K.jsx)(qt,{$shown:fe,alt:``,decoding:`async`,onError:()=>se(de),onLoad:()=>le(de),src:de}),!fe&&ae.length>0&&(0,K.jsx)(H,{children:ae}),!fe&&ae.length===0&&(0,K.jsx)(kt,{children:e.place&&O.useIcons?(0,K.jsx)(dt,{place:e.place,size:a}):(0,K.jsx)(Oo,{entry:e.entry,size:a})}),e.git&&(0,K.jsx)(os,{code:e.git,mark:!0,title:e.entry.isDirectory?yo(D,e.git):vo(D,e.git)}),e.repository&&(0,K.jsx)(ns,{title:D(`git_repository`),children:(0,K.jsx)(c,{size:9})})]}),(0,K.jsxs)(Ho,{children:[v?(0,K.jsx)(Po,{onCancel:()=>x?.(),onChange:e=>y?.(e),onCommit:()=>b?.(),value:v.value}):(0,K.jsx)(jt,{$broken:e.entry.linkValid===!1,children:(0,K.jsx)(bo,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,K.jsxs)(B,{tone:`amber`,title:D(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(f,{size:9}),D(`encrypted`)]}),t&&(0,K.jsxs)(B,{gap:4,tone:`danger`,title:uo(D,t),children:[(0,K.jsx)(ts,{}),lo(D,t)]}),(0,K.jsx)(Mt,{enabled:M,path:pe}),e.cut&&(0,K.jsxs)(us,{tone:`accent`,title:D(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(o,{size:9}),D(`cut`)]}),(0,K.jsx)(Jt,{children:e.entry.isDirectory?s===void 0?ft(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,D):D(`type_count_items`,{type:ft(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,D),count:s}):D(`type_size`,{type:ft(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,D),size:Fe(e.entry.size)})}),l&&e.entry.linkTarget&&(0,K.jsxs)(fs,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,K.jsx)(g,{size:9}),(0,K.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function No({busyPaths:e,groups:t,gridSize:n,counts:i,showTarget:a,searching:o,currentPath:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,textTiles:f,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=p();return(0,K.jsx)(K.Fragment,{children:t.map(t=>{let p=t.items.map(e=>e.entry.fullPath),T=p.filter(e=>l.has(e)).length,E=p.length>0&&T===p.length,D=T>0&&!E,O=t.total!==void 0&&t.items.length<t.total;return(0,K.jsxs)(Vt,{children:[t.headerShown!==!1&&(0,K.jsxs)(Lt,{children:[u&&_&&!O&&p.length>0&&(0,K.jsx)(Rt,{$checked:E,$partial:D,"aria-label":w(E?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(p,!E)},title:w(E?`select_none`:`select_all`),type:`button`,children:E?(0,K.jsx)(r,{size:10}):D?(0,K.jsx)(Gt,{}):null}),w(t.label),(0,K.jsx)(Ut,{children:t.total??t.items.length}),(0,K.jsx)(At,{})]}),(0,K.jsx)(Et,{$size:n,children:t.items.map(t=>(0,K.jsx)(Mo,{busy:Zt(e,t.entry.fullPath),current:o&&t.entry.fullPath===s,dim:o&&t.ranges===null,iconSize:W(n),innerRef:c,itemCount:i?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:d,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:m?.path===t.entry.fullPath?m:null,row:t,selected:l.has(t.entry.fullPath),showCheckboxes:u,showTarget:a,textTiles:f},t.key))})]},t.id)})})}function Po({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,G.useRef)(null);return(0,G.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,K.jsx)(ds,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Fo=(0,G.memo)(function({row:e,busy:t,current:n,dim:i,selected:a,showCheckboxes:s,showTarget:l,openOnSingleClick:u,iconSize:d,height:m,template:h,visible:_,folderSizes:v,counts:y,tagColors:b,innerRef:x,renaming:S,onSelect:C,onToggle:w,onContextMenu:T,onOpen:E,onTagEdit:D,onRenameChange:O,onRenameCommit:k,onRenameCancel:A}){let j=p(),ee=ot(),te=e.entry.fullPath,M=(0,G.useRef)(null),[N,P]=(0,G.useState)(!1);(0,G.useEffect)(()=>{let e=M.current;if(e){if(!(`IntersectionObserver`in window))P(!0);else return wo(e,P,`300px`)}},[]);let ne=(0,G.useCallback)(e=>{M.current=e,n&&x&&(x.current=e)},[n,x]);return(0,K.jsxs)(Qo,{$busy:t!==null,$current:n,$dim:i,$height:m,$hidden:e.entry.isHidden,$selected:a,onClick:n=>{C(n,te),u&&!t&&E(e.entry,n)},onContextMenu:e=>T(e,te),onDoubleClick:n=>{!u&&!t&&E(e.entry,n)},ref:ne,style:{gridTemplateColumns:h},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":te,draggable:!S&&!t,children:[(0,K.jsxs)($o,{children:[s&&(0,K.jsx)(Kt,{$checked:a,onClick:e=>{e.stopPropagation(),w(te)},onDoubleClick:e=>e.stopPropagation(),title:j(a?`deselect`:`select`),type:`button`,children:a&&(0,K.jsx)(r,{size:10})}),e.place&&ee.useIcons?(0,K.jsx)(Io,{children:(0,K.jsx)(dt,{place:e.place,size:d})}):(0,K.jsx)(Oo,{entry:e.entry,size:d}),S?(0,K.jsx)(Po,{onCancel:A,onChange:O,onCommit:k,value:S.value}):(0,K.jsx)(es,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,K.jsx)(bo,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,K.jsxs)(B,{tone:`amber`,title:j(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(f,{size:9}),j(`encrypted`)]}),t&&(0,K.jsxs)(B,{gap:4,tone:`danger`,title:uo(j,t),children:[(0,K.jsx)(ts,{}),lo(j,t)]}),(0,K.jsx)(Mt,{enabled:N,path:te}),e.git&&(0,K.jsx)(os,{code:e.git,title:e.entry.isDirectory?yo(j,e.git):vo(j,e.git)}),e.repository&&(0,K.jsxs)(B,{tone:`violet`,title:j(`git_repository`),children:[(0,K.jsx)(c,{size:9}),j(`git`)]}),e.cut&&(0,K.jsxs)(us,{tone:`accent`,title:j(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(o,{size:9}),j(`cut`)]}),l&&e.entry.linkTarget&&(0,K.jsxs)(fs,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,K.jsx)(g,{size:9}),(0,K.jsx)(`span`,{children:e.entry.linkTarget})]})]}),_.map(t=>(0,K.jsx)(ps,{children:t.id===`tags`?(0,K.jsx)(ms,{onClick:t=>{t.stopPropagation(),D(e.entry,t.clientX,t.clientY)},title:j(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map((e,t)=>{let n=b?.[e]??`#64748b`;return(0,K.jsx)(hs,{$color:n,$ink:Tt(n),children:e},`${e}:${t}`)}):(0,K.jsx)(gs,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,K.jsx)(_s,{children:j(`broken`)}):t.id===`modified`?(0,K.jsx)(an,{value:e.entry.modified}):t.id===`created`?(0,K.jsx)(an,{value:e.entry.created}):po(t.id,e.entry,v,y,j)},t.id))]})}),Io=e.span`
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
`,Lo=e.span`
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
`,Ro=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,zo=e.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Bo=e.span`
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
`,Vo=e(Kt)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Ho=e(Ft)`
    user-select: none;
`,Uo=e.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Wo=e.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Go=e.div`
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
`,Ko=e.button`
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
`,qo=e.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Jo=e.div`
    flex: none;
`,Yo=e.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Xo=e.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Zo=e.span`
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
`,Qo=e.div`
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
`,$o=e.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,es=e.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function ts(){return(0,K.jsx)(St,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var ns=e.span`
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
`;function rs(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function is(e){return`color-mix(in srgb, ${rs(e)} 62%, var(--text-primary))`}function as(e,t){return`color-mix(in srgb, ${rs(e)} ${t}%, transparent)`}function os({code:e,title:t,mark:n=!1}){let r=n?ls:cs;return(0,K.jsx)(ss,{$mark:n,title:t,children:ho(e).map(t=>(0,K.jsx)(r,{$tone:go(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var ss=e.span`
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
`,cs=e.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>as(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>as(e,12)};
    color: ${({$tone:e})=>is(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,ls=e.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>as(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>as(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>is(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,us=e(B)`
    opacity: 0.85;
`,ds=e.input`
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
`,fs=e.span`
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
`,ps=e.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,ms=e.button`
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
`,hs=e.span`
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
`,gs=e.span`
    color: var(--text-muted);
    font-size: 11px;
`,_s=e.span`
    color: #fca5a5;
`,vs=e.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,ys=e.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,bs=e.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,xs=e.p`
    font-size: 13px;
    color: var(--text-muted);
`,Ss=e.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,Cs=e.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    ${x}
    width: fit-content;
    max-width: min(560px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 22px 20px;
    border-color: rgba(248, 113, 113, 0.28);
    text-align: center;
    cursor: text;
    user-select: text;
`,ws=e.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,Ts=e.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,Es=e.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`;export{rn as _,Ra as a,Xt as b,Oa as c,$i as d,ea as f,an as g,dn as h,Wa as i,wa as l,Cn as m,za as n,La as o,Ai as p,qa as r,Pa as s,oo as t,aa as u,nn as v,Yt as y};