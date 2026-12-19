const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-v4XYzPRC.js","assets/three.core-C3sDzZx_.js","assets/BufferGeometryUtils-DAuFGccR.js","assets/OBJLoader-B7gxoXGs.js","assets/MTLLoader-CBDCDgQy.js","assets/STLLoader-VJGOcLBr.js","assets/PLYLoader-BTS0g1S2.js","assets/FBXLoader-G-o_fFED.js","assets/fflate.module-C3Z6NVED.js","assets/ColladaLoader-By3vzv8R.js","assets/TDSLoader-tFEim--C.js","assets/3MFLoader-CkrcvV_q.js","assets/AMFLoader-DqfIET-h.js","assets/USDLoader-CmmrNTtH.js","assets/three.module-DBtdwdAP.js","assets/OrbitControls-n0dh6gXg.js"])))=>i.map(i=>d[i]);
import{At as e,Cn as t,En as n,F as r,St as i,U as a,W as o,_ as s,_n as c,_t as l,bn as u,bt as d,d as f,gn as p,ht as m,i as h,kn as g,n as _,nt as v,ot as y,r as b,s as x,tt as S,u as C,wn as w,yt as T}from"./buttons-Dfz650f-.js";import{F as E,I as D,L as O,M as k,N as A,j,q as ee,r as te,z as M}from"./share-yJ1xRdHZ.js";import{A as ne,Ct as N,Dt as re,Et as ie,Ot as ae,Tt as oe,U as se,Z as ce,at as le,bt as ue,dt as de,m as fe,n as pe,pt as me,t as he,wt as ge,xt as _e}from"./ConfirmDialog-CHZp_Qu2.js";import{A as ve,E as ye,M as be,b as xe,c as Se,d as Ce,i as we,p as Te,s as Ee,w as De,x as Oe,y as ke}from"./dialogs-CWZJA8zF.js";import{A as Ae,B as je,E as Me,G as Ne,H as Pe,J as Fe,M as P,N as Ie,O as Le,Q as Re,S as ze,U as Be,V as Ve,m as He,n as Ue,o as We,p as Ge,r as Ke,rt as F,z as qe}from"./scrollbars-C8Mm-Bs4.js";import{a as Je,c as Ye,i as Xe,l as Ze,o as Qe,r as $e,t as et,u as tt}from"./storage-Dw2S0k7E.js";import{i as nt,l as rt,n as it,r as at,t as ot,u as st}from"./grouping-Bl9rekKp.js";import{_ as ct,c as lt,d as ut,g as dt,h as ft,l as pt,p as mt,r as ht,u as gt}from"./ssh-DxYbRaB2.js";import{i as I,n as L,r as _t,t as vt}from"./dialog-DbCYEBfP.js";import{a as yt,i as bt,n as xt,o as St}from"./inputs-CT2x_gAu.js";import{i as R,n as Ct,o as wt,t as Tt}from"./SelectMenu-Cp3865hu.js";import{n as Et,o as z,r as Dt}from"./TagPicker-lBZY0Z7Q.js";import{C as Ot,E as kt,S as B,T as At,_ as jt,a as Mt,b as Nt,c as Pt,d as Ft,f as It,g as Lt,h as Rt,i as zt,l as Bt,m as Vt,n as Ht,o as Ut,p as Wt,r as Gt,s as Kt,t as qt,u as Jt,v as V,w as H,x as Yt,y as Xt}from"./EntryTiles-CLbGie_w.js";import{t as Zt}from"./viewMode-Duz4pYZG.js";var U=g(n(),1);async function Qt(){return u.available?$t((await u.request(`fs.busy`)).entries??[]):{}}function $t(e){let t={};for(let n of e)t[qe(n.path)]=n.kind;return t}function en(e,t){let n=qe(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=je(n);if(r===null)return null;n=qe(r)}return null}var tn=Date.now(),nn=new Set,rn=null,an=()=>{if(Ge()){tn=Date.now();for(let e of nn)e()}};He(e=>{e&&an()});function on(e){return nn.add(e),rn===null&&(rn=window.setInterval(an,1e3)),()=>{nn.delete(e),nn.size===0&&rn!==null&&(window.clearInterval(rn),rn=null)}}function sn(){return tn}var W=c();function cn({value:e}){let t=(0,U.useSyncExternalStore)(on,sn);return(0,W.jsx)(W.Fragment,{children:P(e,t)})}var G=F(),ln=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],un=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],dn=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],fn=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],pn=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function mn({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=p(),a=(0,U.useRef)(null),[o,s]=(0,U.useState)(e),[c,l]=(0,U.useState)(t),[u,d]=(0,U.useState)(`zip`),[f,m]=(0,U.useState)(`5`),[h,g]=(0,U.useState)(`default`),[_,v]=(0,U.useState)(`none`),[y,b]=(0,U.useState)(``),[x,S]=(0,U.useState)(`0`),[C,w]=(0,U.useState)(!1);pe({onCancel:n,initialFocus:a}),(0,U.useEffect)(()=>{a.current?.select()},[]);let T=ln.find(e=>e.value===u)??ln[0],E=u===`zip`||u===`zipx`,D=_!==`none`,O=E||u===`7z`,k=u===`zip`||u===`7z`,A=async()=>{if(C||!c.trim()||!o||D&&y.length===0)return;w(!0);let e=r({directory:o,name:c.trim(),format:u,level:T.level?Number(f):0,method:E?h:null,encryption:O?_:`none`,password:D?y:void 0,splitSize:k?Number(x):0});n(),await e};return(0,G.createPortal)((0,W.jsx)(_t,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!C&&n()},children:(0,W.jsxs)(hn,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(gn,{children:i(`compress_to`)}),(0,W.jsxs)(_n,{children:[(0,W.jsx)(vn,{children:i(`archive_name`)}),(0,W.jsx)(yn,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&A()}}),(0,W.jsx)(bn,{children:T.extension})]}),(0,W.jsxs)(_n,{children:[(0,W.jsx)(vn,{children:i(`format`)}),(0,W.jsx)(Tt,{onChange:e=>d(e),options:ln.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,W.jsxs)(_n,{children:[(0,W.jsx)(vn,{children:i(`method`)}),(0,W.jsx)(Tt,{disabled:!E,onChange:g,options:un.map(e=>({...e,label:i(e.label)})),value:E?h:`default`,width:236,zIndex:3700})]}),(0,W.jsxs)(_n,{children:[(0,W.jsx)(vn,{children:i(`encryption`)}),(0,W.jsx)(Tt,{disabled:!O,onChange:e=>{v(e),e===`none`&&b(``)},options:dn.map(e=>({...e,label:i(e.label)})),value:O?_:`none`,width:236,zIndex:3700})]}),D&&(0,W.jsxs)(_n,{children:[(0,W.jsx)(vn,{children:i(`password`)}),(0,W.jsx)(yn,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,W.jsxs)(_n,{children:[(0,W.jsx)(vn,{children:i(`split_volumes`)}),(0,W.jsx)(Tt,{disabled:!k,onChange:S,options:fn.map(e=>({...e,label:i(e.label)})),value:k?x:`0`,width:236,zIndex:3700})]}),(0,W.jsxs)(_n,{children:[(0,W.jsx)(vn,{children:i(`compression_level`)}),(0,W.jsx)(Tt,{disabled:!T.level,onChange:m,options:pn.map(e=>({...e,label:i(e.label)})),value:T.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,W.jsxs)(_n,{$stack:!0,children:[(0,W.jsx)(vn,{children:i(`destination`)}),(0,W.jsxs)(xn,{children:[(0,W.jsx)(Sn,{title:o,children:o}),(0,W.jsx)(wn,{disabled:C,onClick:()=>void j(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,W.jsxs)(Cn,{children:[(0,W.jsx)(wn,{disabled:C,onClick:n,type:`button`,children:i(`cancel`)}),(0,W.jsx)(Tn,{disabled:C||!c.trim()||D&&y.length===0,onClick:()=>void A(),type:`button`,children:i(C?`compressing`:`compress`)})]})]})}),document.body)}var hn=w(L)`
    width: min(490px, 100%);
    padding: 18px;
`,gn=w(I)`
    margin: 0 0 18px;
`,_n=w.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,vn=w.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,yn=w(bt)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,bn=w.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,xn=w.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,Sn=w.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cn=w(vt)`
    margin-top: 20px;
`,wn=w(x)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,Tn=w(h)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function En({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=p(),[c,l]=(0,U.useState)(t),[u,d]=(0,U.useState)(i??r?.[0]?.value),f=(0,U.useRef)(null);pe({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,U.useEffect)(()=>{f.current?.select()},[]);let m=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,G.createPortal)((0,W.jsx)(_t,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,W.jsxs)(Dn,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(On,{as:`h3`,children:e}),(0,W.jsx)(kn,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:f,value:c}),r&&r.length>0&&(0,W.jsx)(An,{children:r.map(e=>(0,W.jsx)(jn,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,W.jsxs)(Mn,{children:[(0,W.jsx)(b,{onClick:a,type:`button`,children:s(`cancel`)}),(0,W.jsx)(Nn,{disabled:c.trim().length===0,onClick:m,type:`button`,children:n})]})]})}),document.body)}var Dn=w(L)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,On=w(I)`
    margin-bottom: 14px;
    font-size: 13px;
`,kn=w(xt)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,An=w.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,jn=w.button`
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
`,Mn=w(vt)`
    margin-top: 18px;
`,Nn=w(h)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Pn({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=p(),o=(0,U.useRef)(null);return pe({onCancel:r,initialFocus:o}),(0,G.createPortal)((0,W.jsx)(_t,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,W.jsxs)(In,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(I,{children:a(`the_program_is_running`)}),(0,W.jsx)(Ln,{children:t}),(0,W.jsx)(Rn,{children:e.map(e=>(0,W.jsx)(Fn,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,W.jsxs)(vt,{children:[(0,W.jsx)(x,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,W.jsx)(_,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Fn({program:e,title:t}){let n=ge(e.path,!1,!0);return(0,W.jsxs)(zn,{title:e.path,children:[(0,W.jsx)(Bn,{children:n?(0,W.jsx)(Vn,{alt:``,src:n}):(0,W.jsx)(Hn,{})}),(0,W.jsxs)(Un,{children:[(0,W.jsx)(Wn,{children:e.name}),(0,W.jsx)(Gn,{children:t})]})]})}var In=w(L)`
    width: min(520px, 100%);
`,Ln=w.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Rn=w.div`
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
`,zn=w.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Bn=w.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Vn=w.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Hn=w.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Un=w.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Wn=w.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gn=w.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;async function Kn(e){return u.available?await u.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function qn(e){return u.available?await u.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var Jn=4,Yn=1024,Xn=new Map,Zn=new Map,K=[],Qn=0;He(()=>{Ge()&&rr()});function $n(e,t){return`${t} ${e}`}function er(e){if(!Xn.has(e))return;let t=Xn.get(e)??null;return Xn.delete(e),Xn.set(e,t),t}function tr(e,t){for(Xn.delete(e),Xn.set(e,t);Xn.size>Yn;){let e=Xn.keys().next().value;if(e===void 0)break;Xn.delete(e)}}function nr(e){return e.error==null?typeof e.text==`string`&&e.text.length>0?{cache:!0,text:e.text}:{cache:!0,text:null}:{cache:!1,text:null}}function rr(){if(Ge())for(;Qn<Jn&&K.length>0;){let e=0;for(let t=1;t<K.length;t++)K[t].priority<K[e].priority&&(e=t);q(K.splice(e,1)[0])}}function q(e){e.started=!0,Qn+=1,qn(e.path).then(t=>{let n=nr(t);n.cache&&tr(e.key,n.text),ir(e,n.text)},()=>ir(e,null))}function ir(e,t){if(!e.settled){e.settled=!0,Zn.get(e.key)===e&&Zn.delete(e.key),--Qn,rr();for(let n of e.waiters)n(t)}}function ar(e){if(e.settled||e.started)return;e.settled=!0,Zn.delete(e.key);let t=K.indexOf(e);t>=0&&K.splice(t,1)}function J(e,t,n,r){let i=er(e);if(i!==void 0)return r(i),()=>{};let a=Zn.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},Zn.set(e,a),K.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),rr(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&ar(a)},0))}}function or(e,t=0,n=0){let r=e?$n(e,t):null,[i,a]=(0,U.useState)(null);if((0,U.useEffect)(()=>{if(!r||!e){a(null);return}let t=er(r);if(t!==void 0)a({key:r,text:t});else return a(null),J(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=er(r);return o===void 0?null:o}function Y(e){return Number.isFinite(e)&&e>0?e:0}function sr(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function X(e,t){e.volume=t,e.muted=t<=0}function cr(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=Y(t);return r>0?Math.min(n,r):n}var lr=.05;function ur(e,t,n,r){let i=Y(r);return e||t&&i>0&&n>=i-lr?`replay`:t?`play`:`pause`}function dr(e,t,n,r){return ur(e,t,n,r)}function fr(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}var pr=`yafm.preview.volume`,mr=`yafm.preview.volume.audible`,hr=null,gr=null,_r=new Set;function vr(){return hr??=sr(Xe(pr,1))}function yr(){if(gr===null){let e=vr(),t=e>0?e:sr(Xe(mr,1));gr=t>0?t:1}return gr}function br(e){let t=sr(e),n=t!==vr();if(t>0&&t!==yr()&&(gr=t,Qe(mr,t)),n){hr=t,Qe(pr,t);for(let e of _r)e()}}function xr(e){return _r.add(e),()=>{_r.delete(e)}}function Sr(){return(0,U.useSyncExternalStore)(xr,vr,vr)}function Cr(){let e=Sr();return{volume:e,changeVolume:e=>br(e),toggleMute:()=>br(e>0?0:yr())}}function wr(e,t,n){let r=Sr(),[i,a]=(0,U.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,U.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{br(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:yr())}}var Tr={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function Er(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var Dr=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??Tr,this.durationMs=n.durationMs??160,this.level=Er(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=Er(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=Er(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},Or=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new Dr(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=sr(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=sr(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),X(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),X(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),X(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||X(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),X(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function kr(e,t,n,r=!0){let i=(0,U.useRef)(null);i.current??=new Or;let a=i.current;return(0,U.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,U.useEffect)(()=>()=>a.dispose(),[a]),a}function Ar({size:e=16,...t}){return(0,W.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,W.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,W.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,W.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function jr({size:e=16,...t}){return(0,W.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,W.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,W.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function Z(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Mr=w.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,Nr=w(Mr)`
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
`,Pr=w.button`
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
`,Fr=w.div`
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
`,Ir=w.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Lr=w.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,Rr=w.button`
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
`,zr=w.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function Br({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,W.jsxs)(zr,{"data-media-volume":``,onClick:et,onKeyUp:et,onPointerUp:et,children:[(0,W.jsx)(Rr,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,W.jsx)(jr,{size:15}):(0,W.jsx)(Ar,{size:15})}),(0,W.jsx)(yt,{$fill:St(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var Vr=w.div`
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
`,Hr=w.span`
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
`;function Ur({src:t,autoplay:n}){let r=p(),i=(0,U.useRef)(null),a=(0,U.useRef)(!1),[o,s]=(0,U.useState)(!1),[c,l]=(0,U.useState)(!1),[u,f]=(0,U.useState)(0),[m,h]=(0,U.useState)(0),[g,_]=(0,U.useState)(!1),{volume:v,changeVolume:y,toggleMute:b}=Cr(),x=kr(i,v,t,!g);(0,U.useEffect)(()=>{a.current=!1,s(!1),l(!1),f(0),h(0),_(!1)},[t]);let S=()=>{let e=i.current;if(!e)return;let t=x.isPausing()?`play`:ur(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(s(!1),x.pause(e)):(t===`replay`&&(e.currentTime=0,h(0)),s(!0),x.play(e,()=>{i.current===e&&s(!1)}))};return g?(0,W.jsxs)(Vr,{children:[(0,W.jsx)(Gr,{"aria-hidden":!0,children:(0,W.jsx)(d,{size:76})}),(0,W.jsx)(Hr,{children:r(`cannot_play_this_format_here`)})]}):(0,W.jsxs)(Wr,{onClick:S,onPointerEnter:()=>l(!0),onPointerLeave:()=>l(!1),children:[(0,W.jsx)(`audio`,{autoPlay:n,onCanPlay:e=>{if(!n||a.current)return;a.current=!0;let t=e.currentTarget;s(!0),x.play(t,()=>{i.current===t&&s(!1)})},onDurationChange:e=>f(Y(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;x.handleEnded(t),s(!1),h(Y(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(s(!1),_(!0))},onLoadedMetadata:e=>{f(Y(e.currentTarget.duration)),h(e.currentTarget.currentTime)},onPause:e=>{x.handlePause(e.currentTarget),s(!1)},onPlay:e=>{x.handlePlay(e.currentTarget),s(!0)},onSeeked:e=>{h(e.currentTarget.currentTime),s(!e.currentTarget.paused&&!x.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||h(e.currentTarget.currentTime)},preload:`metadata`,ref:i,src:t},t),(0,W.jsx)(Gr,{"aria-hidden":!0,children:(0,W.jsx)(d,{size:76})}),!o&&(0,W.jsx)(Pr,{$play:!0,$visible:!0,"aria-label":r(`play`),onClick:e=>{e.stopPropagation(),S()},title:r(`play`),type:`button`,children:(0,W.jsx)(e,{size:28})}),(0,W.jsxs)(Fr,{$visible:c,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Ir,{children:[(0,W.jsx)(`span`,{children:Z(m)}),(0,W.jsx)(`span`,{children:Z(u)})]}),(0,W.jsxs)(Lr,{children:[(0,W.jsx)(yt,{$fill:St(m,0,u),"aria-label":r(`seek`),max:u,min:0,onChange:e=>{let t=i.current;if(!t)return;let n=cr(Number(e.target.value),Y(t.duration));t.currentTime=n,h(n)},step:.1,type:`range`,value:Math.min(m,u)}),(0,W.jsx)(Br,{muteLabel:r(`mute`),onToggleMute:b,onVolumeChange:y,unmuteLabel:r(`unmute`),volume:v,volumeLabel:r(`volume`)})]})]})]})}var Wr=w(Mr)`
    cursor: pointer;
`,Gr=w.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,Kr=960,qr=540;function Jr({path:t,poster:n,videoAudio:r,videoAutoplay:i}){let a=p(),[o,s]=(0,U.useState)(`connecting`),[c,l]=(0,U.useState)(!1),[u,d]=(0,U.useState)(!1),[f,m]=(0,U.useState)(0),[h,g]=(0,U.useState)(0),[_,v]=(0,U.useState)(null),[y,b]=(0,U.useState)(null),{volume:x,changeVolume:C,toggleMute:w}=wr(r,i,t),T=(0,U.useRef)(null),E=(0,U.useRef)(null),D=(0,U.useRef)(null),O=(0,U.useRef)(null),k=(0,U.useRef)(y),A=(0,U.useRef)(0),j=(0,U.useRef)(i),ee=(0,U.useRef)(o),te=(0,U.useRef)(!1),M=(0,U.useRef)(!1),N=(0,U.useRef)(!1),re=(0,U.useRef)(!1),ie=(0,U.useRef)(!0),ae=(0,U.useRef)(0);k.current=y,j.current=i,ee.current=o;let oe=e=>{let t=k.current?.key;l(!0);let n=()=>{k.current?.key===t&&E.current===e&&(N.current=!1,l(!1))};try{e.play().catch(n)}catch{n()}},ce=()=>{te.current||(te.current=!0,N.current=!1,re.current=!1,l(!1),s(`error`))},le=(e,n)=>{let r=O.current;if(!r)return;let i=A.current,a=cr(e,i);if(i>0&&a>=i){M.current=!0,N.current=!1,re.current=!1,E.current?.pause(),l(!1),g(i);return}let o=fr(a*1e3,i*1e3);D.current=null,v(null),M.current=!1,re.current=!1,N.current=n,l(n),g(a),b({key:++ae.current,url:se(r,t,o,Kr,qr),offsetSeconds:o/1e3})};(0,U.useEffect)(()=>{let e=!0;return s(`connecting`),l(!1),d(!1),m(0),g(0),v(null),b(null),te.current=!1,D.current=null,M.current=!1,N.current=!1,re.current=!1,ie.current=!0,O.current=null,A.current=0,k.current=null,(async()=>{let n=await ne();if(!e)return;if(!n){ce();return}let r=await fe(n,t);if(!e)return;if(!r){ce();return}O.current=n;let i=Y(r.durationMs/1e3);A.current=i,m(i),b({key:++ae.current,url:se(n,t,0,Kr,qr),offsetSeconds:0})})(),()=>{e=!1}},[t]),(0,U.useEffect)(()=>He(e=>{let t=E.current;t&&(e?re.current&&(re.current=!1,!M.current&&ee.current===`ready`&&t.paused&&oe(t)):t.paused||(re.current=!0,t.pause()))}),[]),(0,U.useEffect)(()=>{let e=E.current;e&&X(e,x)},[x,y?.key]);let ue=()=>{if(o!==`ready`)return;let e=E.current;if(!e)return;let t=k.current?.offsetSeconds??0,n=dr(M.current,e.paused,t+e.currentTime,A.current);n===`replay`?le(0,!0):n===`pause`?(N.current=!1,re.current=!1,e.pause(),l(!1)):oe(e)},de=(e,t)=>{if(e!==E.current||k.current?.key!==t.key)return;if(A.current<=0){let t=Y(e.duration);t>0&&(A.current=t,m(t))}s(`ready`),g(t.offsetSeconds);let n=ie.current;ie.current=!1;let r=(n?j.current:N.current)&&Ge();N.current=!1,r&&oe(e)},pe=e=>{e===E.current&&(M.current=!0,N.current=!1,re.current=!1,l(!1),g(A.current))},me=e=>{let t=cr(e,A.current);D.current=t,v(t)},he=()=>{let e=D.current;e!==null&&(D.current=null,v(null),le(e,(c||N.current)&&!M.current))},ge=e=>{e===E.current&&e.error?.code!==1&&ce()};return o===`error`?(0,W.jsxs)(Vr,{children:[n?(0,W.jsx)(`img`,{alt:``,src:n}):(0,W.jsx)(S,{size:64}),(0,W.jsx)(Hr,{children:a(`cannot_play_this_format_here`)})]}):(0,W.jsxs)(Nr,{onClick:ue,onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),ref:T,children:[o!==`ready`&&(n?(0,W.jsx)(Vr,{children:(0,W.jsx)(`img`,{alt:``,src:n})}):(0,W.jsx)(S,{size:64})),y&&(0,W.jsx)(`video`,{controls:!1,onDurationChange:e=>{if(A.current>0)return;let t=Y(e.currentTarget.duration);t>0&&(A.current=t,m(t))},onEnded:e=>pe(e.currentTarget),onError:e=>ge(e.currentTarget),onLoadedMetadata:e=>de(e.currentTarget,y),onPause:e=>{e.currentTarget===E.current&&!M.current&&l(!1)},onPlay:e=>{e.currentTarget===E.current&&l(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==E.current||M.current)return;let n=A.current,r=y.offsetSeconds+t.currentTime;g(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:n??void 0,preload:`auto`,ref:E,src:y.url},y.key),o===`connecting`&&(0,W.jsx)(Hr,{children:a(`loading`)}),o===`ready`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Pr,{$play:!0,$visible:!c,"aria-label":a(`play`),onClick:e=>{e.stopPropagation(),ue()},title:a(`play`),type:`button`,children:(0,W.jsx)(e,{size:28})}),(0,W.jsxs)(Fr,{$visible:u,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Ir,{children:[(0,W.jsx)(`span`,{children:Z(h)}),(0,W.jsx)(`span`,{children:Z(f)})]}),(0,W.jsxs)(Lr,{children:[(0,W.jsx)(yt,{$fill:St(_??h,0,f||0),"aria-label":a(`seek`),max:f||0,min:0,onBlur:he,onChange:e=>me(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&he()},onPointerCancel:he,onPointerUp:he,step:.1,type:`range`,value:Math.min(_??h,f||0)}),(0,W.jsx)(Br,{muteLabel:a(`mute`),onToggleMute:w,onVolumeChange:C,unmuteLabel:a(`unmute`),volume:x,volumeLabel:a(`volume`)})]})]})]})]})}function Yr(e){return e.replace(/\/+$/,``)}function Xr(e,t,n){return`${Yr(e)}/model?path=${encodeURIComponent(t)}`+(n?`&format=${n}`:``)}function Zr(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e&&e!==`.`&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function Qr(e,t,n){return`${Yr(e)}/model?path=${encodeURIComponent(t)}&resource=${encodeURIComponent(Zr(n))}`}function $r(e,t,n){if(!n||/^(?:data|blob):/i.test(n))return n;let r=Yr(e),i=r?`${r}/`:``,a=n=>{if(n===`model`||n.startsWith(`model?`)||n.startsWith(`model/`))return null;let r=n.split(/[?#]/,1)[0];if(!r)return null;let i=Zr(r);return i?Qr(e,t,i):null};if(/^[a-z][a-z0-9+.-]*:/i.test(n)||n.startsWith(`//`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return n}if(n.startsWith(`/`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return!r&&!n.startsWith(`/model?`)&&!n.startsWith(`/data/`)?a(n.slice(1))??n:n}return Qr(e,t,n)}function ei(e){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0}function ti(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return{format:typeof t.format==`string`?t.format:``,meshes:ei(t.meshes),vertices:ei(t.vertices),triangles:ei(t.triangles),materials:ei(t.materials),animations:ei(t.animations),width:ei(t.width),height:ei(t.height),depth:ei(t.depth)}}async function ni(e,t){try{let n=await fetch(`${Yr(e)}/modelinfo?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?ti(await n.json()):null}catch{return null}}async function ri(e){try{return await ni(await ue(),e)}catch{return null}}function ii(e){let t=new Set;e.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let r=n.material;Array.isArray(r)?r.forEach(e=>t.add(e)):r&&t.add(r)});for(let e of t){for(let t of Object.values(e)){let e=t;e&&typeof e==`object`&&e.isTexture&&e.dispose()}e.dispose()}}function ai(e,t=!1){return new e.MeshStandardMaterial({color:t?0xffffff:0xaab8c8,metalness:.22,roughness:.58,vertexColors:t,side:e.DoubleSide})}function Q(e,t){if(!t)return e;let n=e,r=n.parse;return n.parse=function(...e){return t(),r.apply(this,e)},e}async function oi(e,t,n,r,i,a,o={}){let{onProgress:s,onParseStart:c}=o;switch(t){case`.glb`:case`.gltf`:case`.vrm`:case`.blend`:{let{GLTFLoader:e}=await z(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-v4XYzPRC.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]));return(await Q(new e(n),c).loadAsync(a,s)).scene}case`.obj`:{let{OBJLoader:e}=await z(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-B7gxoXGs.js`);return{OBJLoader:e}},__vite__mapDeps([3,1])),t=Q(new e(n),c),o=`${ze(i).replace(/\.[^.]+$/,``)}.mtl`;try{let{MTLLoader:e}=await z(async()=>{let{MTLLoader:e}=await import(`./MTLLoader-CBDCDgQy.js`);return{MTLLoader:e}},__vite__mapDeps([4,1])),a=await new e(n).loadAsync(Qr(r,i,o));a.preload(),t.setMaterials(a)}catch{}return await t.loadAsync(a,s)}case`.stl`:{let{STLLoader:t}=await z(async()=>{let{STLLoader:e}=await import(`./STLLoader-VJGOcLBr.js`);return{STLLoader:e}},__vite__mapDeps([5,1])),r=await Q(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,ai(e))}case`.ply`:{let{PLYLoader:t}=await z(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-BTS0g1S2.js`);return{PLYLoader:e}},__vite__mapDeps([6,1])),r=await Q(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,ai(e,!!r.attributes.color))}case`.fbx`:{let{FBXLoader:e}=await z(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-G-o_fFED.js`);return{FBXLoader:e}},__vite__mapDeps([7,1,8]));return await Q(new e(n),c).loadAsync(a,s)}case`.dae`:{let{ColladaLoader:e}=await z(async()=>{let{ColladaLoader:e}=await import(`./ColladaLoader-By3vzv8R.js`);return{ColladaLoader:e}},__vite__mapDeps([9,1])),t=await Q(new e(n),c).loadAsync(a,s);if(!t?.scene)throw Error(`The COLLADA file has no scene`);return t.scene}case`.3ds`:{let{TDSLoader:e}=await z(async()=>{let{TDSLoader:e}=await import(`./TDSLoader-tFEim--C.js`);return{TDSLoader:e}},__vite__mapDeps([10,1]));return await Q(new e(n),c).loadAsync(a,s)}case`.3mf`:{let{ThreeMFLoader:e}=await z(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-CkrcvV_q.js`);return{ThreeMFLoader:e}},__vite__mapDeps([11,1,8,2]));return await Q(new e(n),c).loadAsync(a,s)}case`.amf`:{let{AMFLoader:e}=await z(async()=>{let{AMFLoader:e}=await import(`./AMFLoader-DqfIET-h.js`);return{AMFLoader:e}},__vite__mapDeps([12,1,8]));return await Q(new e(n),c).loadAsync(a,s)}case`.usdz`:{let{USDLoader:e}=await z(async()=>{let{USDLoader:e}=await import(`./USDLoader-CmmrNTtH.js`);return{USDLoader:e}},__vite__mapDeps([13,1,8]));return await Q(new e(n),c).loadAsync(a,s)}default:throw Error(`No 3D loader for ${t||`this format`}`)}}var si={position:`absolute`,inset:0};function ci({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s}){let c=(0,U.useRef)(null);return(0,U.useEffect)(()=>{let r=!1,l=!1,u=()=>{};a({stage:`download`,loaded:0,total:0});let d=()=>{r||(t.current=null,s())};return(async()=>{try{let s=await ue(),f=Xr(s,n,i?`glb`:void 0);if(r)return;let p=e.current,m=c.current;if(!p||!m)return;let h=await z(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),{OrbitControls:g}=await z(async()=>{let{OrbitControls:e}=await import(`./OrbitControls-n0dh6gXg.js`);return{OrbitControls:e}},__vite__mapDeps([15,1]));if(r)return;let _;try{_=new h.WebGLRenderer({canvas:m,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{d();return}_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.outputColorSpace=h.SRGBColorSpace,_.toneMapping=h.ACESFilmicToneMapping,_.toneMappingExposure=1.05,_.setClearColor(0,0),_.setSize(Math.max(1,p.clientWidth),Math.max(1,p.clientHeight),!1);let v=new h.Scene,y=new h.PerspectiveCamera(38,1,.01,1e3),b=new h.HemisphereLight(0xffffff,3489874,1.6),x=new h.DirectionalLight(0xffffff,2.4);x.position.set(4,6,5);let S=new h.DirectionalLight(0xa9c6ff,.9);S.position.set(-5,-2,-4),v.add(b,x,S);let C=new g(y,m);C.enableDamping=!0,C.dampingFactor=.08,C.enablePan=!1,C.rotateSpeed=.85,C.zoomSpeed=.9,C.touches.ONE=h.TOUCH.ROTATE,C.touches.TWO=h.TOUCH.DOLLY_ROTATE;let w=null,T=null,E=0,D=!1,O=!1,k=new h.Vector3(0,0,5),A=()=>{if(E=0,r||l)return;let e=C.update();_.render(v,y),(D||e)&&j()},j=()=>{r||l||E!==0||(E=requestAnimationFrame(A))},ee=()=>{D=!0,j()},te=()=>{D=!1,j()},M=()=>{y.position.copy(k),C.target.set(0,0,0),C.update(),j()},ne=e=>{let t=new h.Box3().setFromObject(e);if(t.isEmpty())throw Error(`The model has no visible geometry`);let n=t.getSize(new h.Vector3),r=t.getCenter(new h.Vector3);e.position.sub(r);let i=Math.max(n.length()/2,Math.max(n.x,n.y,n.z)*.5,1e-4),a=Math.max(1,p.clientWidth)/Math.max(1,p.clientHeight),o=h.MathUtils.degToRad(y.fov/2),s=i/Math.sin(o)*(a<1?1/a:1)*1.18;y.aspect=a,y.near=Math.max(s/2e3,i*5e-4,1e-4),y.far=s+i*12,y.updateProjectionMatrix(),k.set(1,.68,1).normalize().multiplyScalar(s),y.position.copy(k),y.lookAt(0,0,0),C.target.set(0,0,0),C.minDistance=i*.05,C.maxDistance=s*12,C.update(),O=!0,j()},N=()=>{let e=Math.max(1,p.clientWidth),t=Math.max(1,p.clientHeight);_.setSize(e,t,!1),O&&(y.aspect=e/t,y.updateProjectionMatrix(),j())},re=e=>{e.preventDefault(),d(),u()};u=()=>{l||(l=!0,E!==0&&cancelAnimationFrame(E),E=0,T?.disconnect(),T=null,m.removeEventListener(`webglcontextlost`,re),C.removeEventListener(`change`,j),C.removeEventListener(`start`,ee),C.removeEventListener(`end`,te),C.dispose(),w&&=(v.remove(w),ii(w),null),_.dispose())},T=new ResizeObserver(N),T.observe(p),m.addEventListener(`webglcontextlost`,re),C.addEventListener(`change`,j),C.addEventListener(`start`,ee),C.addEventListener(`end`,te),t.current=M;let ie=new h.LoadingManager;ie.setURLModifier(e=>$r(s,n,e));let ae=await oi(h,Me(n),ie,s,n,f,{onProgress:e=>a({stage:`download`,loaded:Number(e.loaded)||0,total:Number(e.total)||0}),onParseStart:()=>a({stage:`parse`,loaded:0,total:0})});if(r){ii(ae);return}let oe=ai(h),se=!1;if(ae.traverse(e=>{if(!e.isMesh)return;let t=e;t.material&&(!Array.isArray(t.material)||t.material.length>0)||(t.material=oe,se=!0)}),se||oe.dispose(),v.add(ae),w=ae,ne(ae),r)return;o(),j()}catch{u(),d()}})(),()=>{r=!0,t.current=null,u()}},[n,r,i,e,t,a,o,s]),(0,W.jsx)(`div`,{style:si,children:(0,W.jsx)(`canvas`,{"aria-label":`3D model preview`,ref:c})})}function li(e){return e.stage!==`download`||e.total<=0?null:Math.round(Math.min(Math.max(e.loaded/e.total,0),1)*100)}var ui={position:`absolute`,inset:0};function di({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s,onUnsupported:c}){let l=(0,U.useRef)(null);return(0,U.useEffect)(()=>{let r=!1,u=!1,d=null,f=null,p=null,m=null,h=null,g=null,_=null,v=null,y=!1,b=!1,x=0,S=!1,C=[0,0,5],w=[0,0,0],T=null;function E(){u||(u=!0,r=!0,x!==0&&cancelAnimationFrame(x),x=0,p?.disconnect(),p=null,g&&=(g(),null),m=null,h=null,d&&=(d.onmessage=null,d.onerror=null,d.onmessageerror=null,d.terminate(),null),f?.remove(),f=null,t.current===T&&(t.current=null),T=null)}function D(){if(r||y||!v||!_||!f)return;y=!0;let n=v,{THREE:i,OrbitControls:a}=_,o=e.current,s=Math.max(1,o?.clientWidth??1),c=Math.max(1,o?.clientHeight??1),l=new i.PerspectiveCamera(n.fov,s/c,n.near,n.far);l.position.fromArray(n.position),l.lookAt(new i.Vector3().fromArray(n.target)),h=l;let u=new a(l,f);u.enableDamping=!0,u.dampingFactor=.08,u.enablePan=!1,u.rotateSpeed=.85,u.zoomSpeed=.9,u.touches.ONE=i.TOUCH.ROTATE,u.touches.TWO=i.TOUCH.DOLLY_ROTATE,u.minDistance=n.minDistance,u.maxDistance=n.maxDistance,u.target.fromArray(n.target),u.update(),m=u,C=n.position,w=n.target;function p(){h&&!r&&d?.postMessage({type:`camera`,position:[h.position.x,h.position.y,h.position.z],quaternion:[h.quaternion.x,h.quaternion.y,h.quaternion.z,h.quaternion.w]})}function b(){r||x!==0||(x=requestAnimationFrame(E))}function E(){if(x=0,r||!m)return;let e=m.update();p(),(S||e)&&b()}let D=()=>{S=!0,b()},O=()=>{S=!1,b()};u.addEventListener(`change`,b),u.addEventListener(`start`,D),u.addEventListener(`end`,O),g=()=>{u.removeEventListener(`change`,b),u.removeEventListener(`start`,D),u.removeEventListener(`end`,O),u.dispose()},T=()=>{h&&m&&(h.position.fromArray(C),m.target.fromArray(w),m.update(),b())},t.current=T,p()}function O(e){if(r)return;b=!0;let t=e.data;switch(t.type){case`progress`:a(t.progress);break;case`fit`:v=t.fit,D();break;case`ready`:o();break;case`failed`:s(),E();break;case`unsupported`:c(),E()}}function k(){r||(b?s():c(),E())}return(async()=>{try{let t=await ue();if(r)return;let a=e.current,o=l.current;if(!a||!o)return;let s=document.createElement(`canvas`);if(s.setAttribute(`aria-label`,`3D model preview`),o.appendChild(s),f=s,typeof s.transferControlToOffscreen!=`function`){c(),E();return}let u=s.transferControlToOffscreen();d=new Worker(new URL(`/assets/Viewer.worker-CnckGmwV.js`,``+import.meta.url),{type:`module`}),d.onmessage=O,d.onerror=k,d.onmessageerror=k,d.postMessage({type:`init`,canvas:u,base:t,path:n,isBlend:i,width:Math.max(1,a.clientWidth),height:Math.max(1,a.clientHeight),dpr:Math.min(window.devicePixelRatio||1,2)},[u]),p=new ResizeObserver(()=>{if(r)return;let e=Math.max(1,a.clientWidth),t=Math.max(1,a.clientHeight);d?.postMessage({type:`resize`,width:e,height:t,dpr:Math.min(window.devicePixelRatio||1,2)}),h&&(h.aspect=e/t,h.updateProjectionMatrix())}),p.observe(a);let[m,g]=await Promise.all([z(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),z(()=>import(`./OrbitControls-n0dh6gXg.js`),__vite__mapDeps([15,1]))]);if(r)return;_={THREE:m,OrbitControls:g.OrbitControls},D()}catch{k()}})(),E},[n,r,i,e,t,a,o,s,c]),(0,W.jsx)(`div`,{ref:l,style:ui})}function fi(){return typeof Worker<`u`&&typeof OffscreenCanvas<`u`&&typeof HTMLCanvasElement<`u`&&`transferControlToOffscreen`in HTMLCanvasElement.prototype}function pi(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e))}function mi(e){return(e>=100?e.toFixed(0):e>=1?e.toFixed(3):e.toPrecision(2)).replace(/\.?0+(?=$|e)/,``)}function hi(e){let t=[];return e.format&&t.push(e.format.toUpperCase()),e.triangles>0?t.push(`${pi(e.triangles)} tris`):e.vertices>0&&t.push(`${pi(e.vertices)} verts`),e.meshes===1?t.push(`1 mesh`):e.meshes>1&&t.push(`${e.meshes} meshes`),e.materials>0&&t.push(`${e.materials} mat${e.materials===1?``:`s`}`),(e.width>0||e.height>0||e.depth>0)&&t.push(`${mi(e.width)} × ${mi(e.height)} × ${mi(e.depth)}`),t}function gi({path:e,poster:t,version:n=0,className:r}){let i=p(),a=Me(e)===`.blend`,o=(0,U.useRef)(null),s=(0,U.useRef)(null),[c,l]=(0,U.useState)(()=>fi()?`worker`:`local`),[u,d]=(0,U.useState)(!1),[f,m]=(0,U.useState)(!1),[h,g]=(0,U.useState)({stage:`download`,loaded:0,total:0}),[_,v]=(0,U.useState)(null);(0,U.useEffect)(()=>{let t=!0;return v(null),ri(e).then(e=>{t&&v(e)}),()=>{t=!1}},[e,n]),(0,U.useEffect)(()=>{d(!1),m(!1),g({stage:`download`,loaded:0,total:0}),s.current=null},[e,n,a,c]);let y=(0,U.useCallback)(e=>g(e),[]),b=(0,U.useCallback)(()=>d(!0),[]),x=(0,U.useCallback)(()=>{d(!1),m(!0)},[]),S=(0,U.useCallback)(()=>l(`local`),[]),C=(u||a)&&_?hi(_):[],w=li(h);return(0,W.jsxs)(vi,{className:r,onDoubleClick:()=>s.current?.(),ref:o,children:[c===`worker`?(0,W.jsx)(di,{hostRef:o,resetRef:s,path:e,version:n,isBlend:a,onProgress:y,onReady:b,onFailed:x,onUnsupported:S}):(0,W.jsx)(ci,{hostRef:o,resetRef:s,path:e,version:n,isBlend:a,onProgress:y,onReady:b,onFailed:x}),!u&&(t?(0,W.jsx)(yi,{alt:``,decoding:`async`,draggable:!1,src:t}):(0,W.jsx)(bi,{$failed:f,children:(0,W.jsx)(T,{size:56})})),!u&&!f&&(0,W.jsxs)(xi,{"aria-label":i(`loading`),"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":w??void 0,role:`progressbar`,children:[(0,W.jsxs)(Si,{children:[(0,W.jsx)(`span`,{children:i(`loading`)}),w!==null&&(0,W.jsxs)(Ci,{children:[w,`%`]})]}),(0,W.jsx)(wi,{children:w===null?(0,W.jsx)(Ei,{}):(0,W.jsx)(Ti,{$percent:w})})]}),C.length>0&&(0,W.jsx)(Di,{$raised:!u,children:C.map(e=>(0,W.jsx)(`span`,{children:e},e))})]})}var _i=t`
    from {
        transform: translateX(-110%);
    }
    to {
        transform: translateX(310%);
    }
`,vi=w.div`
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
`,yi=w.img`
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
`,bi=w.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed:e})=>e?.55:.45};
    pointer-events: none;
`,xi=w.div`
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
`,Si=w.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
`,Ci=w.span`
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-variant-numeric: tabular-nums;
`,wi=w.span`
    display: block;
    height: 4px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
`,Ti=w.span`
    display: block;
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    transition: width 120ms linear;
`,Ei=w.span`
    display: block;
    width: 34%;
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    animation: ${_i} 1.1s ease-in-out infinite;
`,Di=w.div`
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
`,Oi=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),ki=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Ai=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function ji({info:t,width:n,onWidth:r,onWidthCommit:i,open:a=!0,platform:o,videoAudio:s,videoAutoplay:c,selectionNote:l,emptyNote:u}){let d=p(),f=(0,U.useSyncExternalStore)(le,ce,ce)?.previewAudioAutoplay??!1,[m,h]=(0,U.useState)(null),[g,_]=(0,U.useState)(!1),y=o===`windows`||o===`linux`,[b,x]=(0,U.useState)(!1),[C,w]=(0,U.useState)(!1),[T,E]=(0,U.useState)(0),[D,O]=(0,U.useState)(0),[j,ee]=(0,U.useState)(null),[te,M]=(0,U.useState)(!1),ne=(0,U.useRef)(null),oe=(0,U.useRef)(null),se=(0,U.useRef)(null),ue=(0,U.useRef)(null),de=(0,U.useRef)(r);de.current=r;let fe=(0,U.useRef)(i);fe.current=i;let[pe,me]=(0,U.useState)(()=>{let e=Xe(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,U.useEffect)(()=>()=>{se.current?.frame&&cancelAnimationFrame(se.current.frame),ue.current?.frame&&cancelAnimationFrame(ue.current.frame),se.current=null,ue.current=null},[]);let he=a?t?.path??null:null,_e=he&&!Fe(he)?he:null,ve=N(_e),ye=_e?Ie(_e)?ve:_e:null,be=t?Mi(t.name):``,xe=!!t&&!t.isDirectory&&Oi.has(be),Se=!!t&&!t.isDirectory&&ki.has(be),Ce=!!t&&!t.isDirectory&&Ai.has(be),we=!!t&&!t.isDirectory&&st(t.name)===`model`,Te=!!t&&!t.isDirectory&&be===`pdf`,Ee=!!t&&!t.isDirectory&&!xe&&!Se&&!Ce&&!we&&!Te,De=j?.path===ye?j.preview:null,Oe=De?.text!=null,ke=ae(xe?ye:null,512,t?.modified??0),Ae=ae(Ce?ye:null,1024,t?.modified??0),je=ae(we?ye:null,1024,t?.modified??0),Me=ie(xe||Se?ye:null,t?.modified??0,be),Ne=re(Te?ye:null,t?.modified??0),Pe=ge(!xe&&!Se&&!Ce&&!we&&!Te&&!Oe?ye:null,t?.isDirectory??!1,!0),P=Math.max(40,Math.min(pe-56,160)),{volume:Le,changeVolume:Re,toggleMute:ze}=wr(s,c,Me),Be=kr(ne,Le,Me,!!(xe&&Me&&!g&&m!==Me));if((0,U.useEffect)(()=>{h(null),_(!1),x(!1),w(!1),E(0),O(0)},[Me]),(0,U.useEffect)(()=>{h(null),_(!1),M(!1)},[he,s,o]),(0,U.useEffect)(()=>{if(!ye||!Ee){ee(null);return}let e=!0;return ee(null),Kn(ye).then(t=>{e&&ee({path:ye,preview:t})},()=>{e&&ee({path:ye,preview:{text:null,truncated:!1,error:d(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[ye,Ee]),!t&&!u)return null;let Ve=()=>{r(320),i?.(320)},He=e=>{let t=oe.current?.getBoundingClientRect().width??n;se.current={x:e.clientX,width:t,latest:t,applied:t,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ue=e=>{let t=se.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,de.current(t.latest))})))},We=e=>{let t=se.current;se.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,de.current(t.latest)),t.moved&&fe.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},Ge=e=>{ue.current={y:e.clientY,height:pe,latest:pe,applied:pe,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ke=e=>{let t=ue.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,me(t.latest))})))},F=e=>{let t=ue.current;ue.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,me(t.latest)),t.moved&&Qe(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!t)return(0,W.jsxs)(Ni,{$open:a,children:[a&&(0,W.jsx)(Pi,{onPointerDown:He,onPointerMove:Ue,onPointerUp:We,onDoubleClick:Ve,title:d(`drag_to_resize_double_click_to_reset`)}),(0,W.jsx)(Fi,{$open:a,ref:oe,style:{width:a?n:0},children:(0,W.jsxs)(Ii,{children:[(0,W.jsx)(v,{size:56}),(0,W.jsx)(`span`,{children:u})]})})]});let qe=()=>{let e=ne.current;if(!e)return;let t=Be.isPausing()?`play`:dr(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(x(!1),Be.pause(e)):(t===`replay`&&(e.currentTime=0,O(0)),x(!0),Be.play(e,()=>{ne.current===e&&x(!1)}))};return(0,W.jsxs)(Ni,{$open:a,children:[a&&(0,W.jsx)(Pi,{onPointerDown:He,onPointerMove:Ue,onPointerUp:We,onDoubleClick:Ve,title:d(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Fi,{$open:a,ref:oe,style:{width:a?n:0},children:[(0,W.jsx)(Li,{style:{height:pe},children:xe?Me?g?ke?(0,W.jsx)(`img`,{alt:``,src:ke}):(0,W.jsx)(S,{size:64}):m===Me?(0,W.jsx)(Jr,{path:ye,poster:ke,videoAudio:s,videoAutoplay:c},Me):(0,W.jsxs)(Nr,{onPointerEnter:()=>w(!0),onPointerLeave:()=>w(!1),children:[(0,W.jsx)(`video`,{autoPlay:c,controls:!1,onClick:qe,onDurationChange:e=>E(Y(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Be.handleEnded(t),x(!1),O(Y(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Be.handleEnded(e.currentTarget),x(!1),y?h(Me):_(!0))},onLoadedMetadata:e=>{E(Y(e.currentTarget.duration)),O(e.currentTarget.currentTime)},onPause:e=>{Be.handlePause(e.currentTarget),x(!1)},onPlay:e=>{Be.handlePlay(e.currentTarget),x(!0)},onSeeked:e=>{O(e.currentTarget.currentTime),x(!e.currentTarget.paused&&!Be.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||O(e.currentTarget.currentTime)},playsInline:!0,poster:ke??void 0,preload:`metadata`,ref:ne,src:Me},Me),(0,W.jsx)(Pr,{$play:!0,$visible:!b,onClick:qe,title:d(`play`),type:`button`,children:(0,W.jsx)(e,{size:28})}),(0,W.jsxs)(Fr,{$visible:C,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Ir,{children:[(0,W.jsx)(`span`,{children:Z(D)}),(0,W.jsx)(`span`,{children:Z(T)})]}),(0,W.jsxs)(Lr,{children:[(0,W.jsx)(yt,{$fill:St(D,0,T||0),"aria-label":d(`seek`),max:T||0,min:0,onChange:e=>{let t=ne.current;if(!t)return;let n=cr(Number(e.target.value),Y(t.duration));t.currentTime=n,O(n)},step:.1,type:`range`,value:Math.min(D,T||0)}),(0,W.jsx)(Br,{muteLabel:d(`mute`),onToggleMute:ze,onVolumeChange:Re,unmuteLabel:d(`unmute`),volume:Le,volumeLabel:d(`volume`)})]})]})]}):ke?(0,W.jsx)(`img`,{alt:``,src:ke}):(0,W.jsx)(S,{size:64}):Se?Me?(0,W.jsx)(Ur,{autoplay:f,src:Me}):(0,W.jsx)(S,{size:64}):we?ye?(0,W.jsx)(gi,{path:ye,poster:je,version:t.modified},ye):(0,W.jsx)(k,{name:A(t.name),size:P}):Ce&&Ae?(0,W.jsx)(Ri,{children:(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:Ae})}):Te&&Ne&&!te?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>M(!0),src:Ne}):Te?(0,W.jsx)(S,{size:64}):Ee&&De?.text!=null?(0,W.jsxs)($,{children:[(0,W.jsx)(Bi,{children:De.text}),De.truncated&&(0,W.jsx)(Vi,{children:d(`showing_the_first_256_kb`)})]}):Pe?(0,W.jsx)(`img`,{alt:``,height:P,src:Pe,width:P}):t.isDirectory?(0,W.jsx)(v,{size:P}):(0,W.jsx)(k,{name:A(t.name),size:P})}),(0,W.jsx)(zi,{onDoubleClick:()=>{me(210),Qe(`yafm.preview.media.height`,210)},onPointerDown:Ge,onPointerMove:Ke,onPointerUp:F,title:d(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Hi,{children:[(0,W.jsx)(Ui,{title:t.path,children:t.name}),l&&(0,W.jsx)(Wi,{children:l}),(0,W.jsx)(Gi,{children:t.fields.map(e=>(0,W.jsxs)(Ki,{children:[(0,W.jsx)(qi,{children:e.label}),(0,W.jsx)(Ji,{title:e.value,children:e.time===void 0?e.value:(0,W.jsx)(cn,{value:e.time})})]},e.label))})]})]})]})}function Mi(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var Ni=w.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Pi=w.div`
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
`,Fi=w.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${f}
    /* Keep the vertical gap while closing so the card's top edge stays put; only the right gap
       follows the width collapse. */
    margin: 8px ${({$open:e})=>e?`8px`:`0`} 8px 0;
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1),
        margin-right 180ms cubic-bezier(0.22, 1, 0.36, 1),
        border-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Ii=w.div`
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
`,Li=w.div`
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
`,Ri=w.div`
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
`,zi=w.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,$=w.div`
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
`,Bi=w.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Vi=w.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Hi=w.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Ui=w.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Wi=w.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Gi=w.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Ki=w.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,qi=w.span`
    color: var(--text-muted);
`,Ji=w.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Yi=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function Xi(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||Yi.has(e.slice(t+1).toLowerCase())}function Zi(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}var Qi=`application/x-yafm-paths`,$i=[Qi,`text/uri-list`];function ea(e){return e?.types.some(e=>$i.includes(e.toLowerCase()))??!1}function ta(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Qi);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(ra).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var na=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function ra(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return na?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function ia(e){let t=Pe(e)===`\\`,n=t?e.replace(/\\/g,`/`):e,r=n.split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`);return/^[a-zA-Z]:/.test(n)?`file:///${r}`:t&&n.startsWith(`//`)?`file:${r}`:`file:///${r.replace(/^\/+/,``)}`}function aa(e,t,n=!0){e.dataTransfer.setData(Qi,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(ia).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function oa({items:e,clipboardItems:t,clipboardMove:n,visible:o,position:s,currentDirectory:c,onPosition:l,onPositionCommit:u,onAdd:d,onRemove:f,onClear:m,onClose:h,onCopyToClipboard:g,onTransfer:_}){let v=p(),[y,b]=(0,U.useState)(()=>new Set),[x,S]=(0,U.useState)(!1),C=(0,U.useRef)(null),w=(0,U.useRef)(0),T=(0,U.useRef)(null),E=(0,U.useMemo)(()=>e.filter(e=>y.has(e.path)),[e,y]),D=(0,U.useMemo)(()=>t.filter(e=>y.has(e.path)),[t,y]),O=(0,U.useRef)(null);if((0,U.useEffect)(()=>{if(!o)return;let e=(e,t)=>{let n=O.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&ea(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=ta(t);n.length!==0&&(t.preventDefault(),d(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[o,d]),(0,U.useEffect)(()=>()=>{w.current!==0&&cancelAnimationFrame(w.current),w.current=0,T.current=null},[]),!o)return null;let k=new Set([...e,...t].map(e=>e.path)),A=k.size>0&&[...k].every(e=>y.has(e)),j=k.size,ee=e=>{b(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},te=()=>{b(A?new Set:k)},M=e=>{C.current={x:e.clientX,y:e.clientY,left:s.x,top:s.y},e.currentTarget.setPointerCapture(e.pointerId),S(!0)},ne=e=>{let t=C.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));T.current={x:n,y:r},w.current===0&&(w.current=requestAnimationFrame(()=>{w.current=0,T.current&&l(T.current)}))},N=e=>{if(C.current){if(C.current=null,w.current!==0&&(cancelAnimationFrame(w.current),w.current=0),T.current){let e=T.current;T.current=null,l(e),u?.(e)}S(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},re=()=>{let e=E.map(e=>e.path);e.length!==0&&(f(e),b(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ie=()=>{let e=E.map(e=>e.path);e.length!==0&&g(e)},ae=()=>{let e=new Map;for(let t of E)e.set(t.path,!0);for(let t of D)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&_(t,c,!0),r.length>0&&_(r,c,!1),b(new Set)},oe=(e,t)=>{let n=y.has(e.path);return(0,W.jsxs)(_a,{$checked:n,draggable:!0,onClick:()=>ee(e.path),onDragStart:r=>{aa(r,n&&y.size>0?[...new Set([...E,...D].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,W.jsx)(va,{$checked:n,onClick:t=>{t.stopPropagation(),ee(e.path)},type:`button`,children:n&&(0,W.jsx)(r,{size:8})}),(0,W.jsx)(lt,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,W.jsxs)(ya,{children:[(0,W.jsx)(ba,{children:e.name}),(0,W.jsx)(xa,{children:Ve(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},se=e=>{ea(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,W.jsxs)(sa,{$dragging:x,"data-tray":`true`,ref:O,style:{left:s.x,top:s.y},onDragEnter:se,onDragOver:se,onDrop:e=>{let{paths:t}=ta(e);t.length>0&&(e.preventDefault(),d(t))},children:[(0,W.jsxs)(ca,{onPointerDown:M,onPointerMove:ne,onPointerUp:N,children:[(0,W.jsxs)(la,{children:[(0,W.jsx)(i,{size:12}),v(`tray`),(0,W.jsx)(Ct,{filled:!0,padding:`0 5px`,tone:`count`,children:j})]}),(0,W.jsxs)(ua,{onPointerDown:e=>e.stopPropagation(),children:[(0,W.jsx)(da,{onClick:te,title:v(A?`select_none`:`select_all`),type:`button`,children:v(A?`none`:`all`)}),(0,W.jsx)(da,{onClick:m,title:v(`remove_everything_from_the_tray`),type:`button`,children:v(`clear`)}),(0,W.jsx)(fa,{onClick:h,title:v(`hide_the_tray`),type:`button`,children:(0,W.jsx)(a,{size:10})})]})]}),(0,W.jsxs)(pa,{children:[(0,W.jsxs)(ha,{children:[v(`in_this_app`),(0,W.jsx)(Ct,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,W.jsx)(ma,{children:v(`drag_files_or_folders_here`)}),e.map(e=>oe(e,!0)),t.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(ha,{$clipboard:!0,children:[v(`clipboard`),(0,W.jsx)(Ct,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,W.jsx)(ga,{children:v(`cut`)})]}),t.map(e=>oe(e,n))]})]}),(0,W.jsxs)(Sa,{children:[(0,W.jsx)(Ca,{$plain:!0,disabled:E.length===0,onClick:ie,title:v(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:v(`to_clipboard`)}),(0,W.jsx)(Ca,{disabled:y.size===0||!c,onClick:ae,type:`button`,children:v(`move_here`)}),(0,W.jsx)(Ca,{$danger:!0,disabled:E.length===0,onClick:re,type:`button`,children:v(`remove`)})]})]})}var sa=w.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${C}
    ${s}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,ca=w.div`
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
`,la=w.span`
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
`,ua=w.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,da=w.button`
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
`,fa=w.button`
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
`,pa=w.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,ma=w.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,ha=w.div`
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
`,ga=w.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,_a=w.div`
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
`,va=w.button`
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
`,ya=w.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,ba=w.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xa=w.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sa=w.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Ca=w.button`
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
`,wa=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Ta(e,t){return Ze(e,t)}function Ea(e,t){return!!e&&(t===`modified`||t===`created`)}function Da(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function Oa(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:wa.compare(String(t),String(r));return i?-a:a}function ka(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function Aa(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function ja(e){return{labels:e.labels,fields:Aa(e)}}function Ma(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function Na(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!Ta(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(Ea(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=Da(t,o,n.sort));s.sort((t,r)=>Oa(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function Pa(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!Ta(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(Ea(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=Da(t,r,i.sort)}for(let e of l)d[e]=Da(t,e,i.sort);l.sort((e,t)=>Oa(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];Oa(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function Fa(e,t){return e.isDirectory?ft(t,e.fullPath,e.name):e.name}function Ia(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return La(a,e,0,e.length,t,n,r,i),a}function La(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?ft(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?mt(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function Ra(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=Fa(e[r],t);return n}function za(e,t,n,r,i){for(let a=n;a<r;a++)e.push(Fa(t[a],i))}var Ba=1500,Va=null,Ha=!1,Ua=1,Wa=new Map;function Ga(){return!Ha&&typeof Worker<`u`}function Ka(){Ha=!0;let e=Va;if(Va=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...Wa.values()];Wa.clear();for(let e of t)e.onFailed()}function qa(){if(Va)return Va;if(Ha||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-DjapFQVB.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=Wa.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(Wa.delete(t.client),n.onFailed()))},e.onerror=()=>Ka(),e.onmessageerror=()=>Ka(),Va=e,e}catch{return Ha=!0,null}}function Ja(e,t){if(!qa())return null;let n=Ua++;Wa.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{Va?.postMessage(e)}catch{Ka()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,Wa.delete(n),Va)){let e={type:`dispose`,client:n};try{Va.postMessage(e)}catch{}}}}}var Ya=200,Xa=3e3,Za=new Set,Qa={},$a=`yafm.columnWidths`,eo=64,to=720,no=160,ro=30,io=32;function ao(e,t){return`${e} ${t}`}function oo(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function so(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=oo(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function co(e,t,n,r,i,a,o=0){let s=Math.max(1,Number.isFinite(a)?a:0),c=Number.isFinite(i)?Math.max(0,Math.floor(i)):0,l=e=>e<=0?0:e<n.length?n[e]:r+(e-n.length)*s,u=l(c),d=Math.max(1,Number.isFinite(t)?t:0),f=Math.min(Math.max(0,Number.isFinite(e)?e:0),Math.max(0,u+Math.max(0,o)-d)),p=e=>{let t=0,n=c;for(;t<n;){let r=t+n>>1;l(r)<e?t=r+1:n=r}return t},m=c===0?0:Math.max(0,p(f)-4);return{top:f,start:m,end:c===0?0:Math.min(c,Math.max(m,p(f+d+s*4)))}}function lo({listing:e,loading:t,error:n,find:i=Ye,view:a,showImages:o,imageStripHeight:s=190,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:d,onOpenFile:f,onSelectEntry:m,onOpenExternally:h,showCheckboxes:g=!0,openOnSingleClick:_=!1,shortcuts:v=O(),enableShortcuts:y=!0,refreshToken:b=0,onRefresh:x,onRename:S,onClipboardChanged:C,cutPaths:w=Za,onTransfer:T,onAddToTray:k,platform:A,onAddFavorite:j,onRemoveFavorite:ne,favoritePaths:N,onExtractArchive:re,onExtractArchiveEntries:ie,onOpenAsArchive:ae,onAddToStartMenu:oe,onPaste:se,confirmDelete:ce=!1,previewVideoAudio:le=!1,previewVideoAutoplay:ue=!0,showDetails:fe=!0,onPreviewInfo:pe,onActivate:ge,groupOf:_e,onGridScroll:je,gridFooter:Me,allowBackgroundMenu:Pe=!0,readOnly:P=!1,onSelectionChange:Ie,onSelectionCountChange:Ve,selectionMenuRequest:He,selectionMenuId:Ge,singleSelect:F=!1,pendingRename:qe=null,pendingRenameToken:Ze=0,selectMatchesToken:et=0,selectRequest:st=null,onLoadMore:lt,onLoadRest:ft,onEnsureComplete:pt,busyPaths:I=Qa}){let L=p(),_t=ct(),vt=(0,U.useRef)(null),yt=(0,U.useRef)(null),bt=(0,U.useRef)(null),xt=(0,U.useRef)(0),St=(0,U.useRef)(null),R=(0,U.useRef)(null),Ct=(0,U.useRef)(0),wt=(0,U.useRef)(null),[Tt,z]=(0,U.useState)(()=>({top:0,height:640,path:e?.path??``})),Dt=(0,U.useCallback)(()=>{Ct.current!==0&&(cancelAnimationFrame(Ct.current),Ct.current=0),wt.current=null},[]),B=(0,U.useRef)(null),jt=(0,U.useRef)(e?.path??``);jt.current=e?.path??``;let Mt=(0,U.useRef)(!1),Nt=(0,U.useRef)(!1),Pt=(0,U.useRef)(null),Lt=(0,U.useRef)(null),[Rt,zt]=(0,U.useState)(null),Ut=At(s,c),[Gt,Jt]=(0,U.useState)(Ya),[V,H]=(0,U.useState)(()=>new Set),[Yt,Xt]=(0,U.useState)(()=>$e($a)??{}),Qt=(0,U.useRef)(V),$t=(0,U.useRef)([]);Qt.current=V,(0,U.useEffect)(()=>Ie?.([...V]),[V,Ie]),(0,U.useEffect)(()=>Ve?.(V.size),[V,Ve]),(0,U.useEffect)(()=>{let e=He;if(!e||e.token===rn.current)return;rn.current=e.token;let t=[...Qt.current].filter(e=>!en(I,e));t.length!==0&&(nn({x:e.x,y:e.y,paths:t,background:!1}),Te().then(xn,()=>xn(!1)))},[I,He]);let[tn,nn]=(0,U.useState)(null),rn=(0,U.useRef)(0),[an,on]=(0,U.useState)(null),[sn,cn]=(0,U.useState)(null),[G,ln]=(0,U.useState)(null),[un,dn]=(0,U.useState)(null),fn=(0,U.useRef)(un);fn.current=un;let pn=(0,U.useRef)(0),hn=(0,U.useRef)(ge);hn.current=ge;let[gn,_n]=(0,U.useState)(()=>{let e=Xe(`yafm.preview.width`,320);return e>=220?e:320}),vn=(0,U.useCallback)(e=>{_n(e)},[]),yn=(0,U.useCallback)(e=>{Qe(`yafm.preview.width`,e)},[]),[bn,xn]=(0,U.useState)(!1),Sn=(0,U.useCallback)((e,t)=>{let n=[...Qt.current];n.length!==0&&(nn({x:e,y:t,paths:n,background:!1}),Te().then(xn,()=>xn(!1)))},[]);(0,U.useEffect)(()=>{if(Ge)return nt(Ge,V.size>0?Sn:null),()=>nt(Ge,null)},[Ge,V,Sn]),(0,U.useEffect)(()=>{H(new Set),dn(null),nn(null),B.current=null},[e?.path]),(0,U.useEffect)(()=>{H(new Set),dn(null),B.current=null},[b]);let Cn=i.query.length>0,wn=(0,U.useMemo)(()=>Ke.filter(e=>a.columns?.includes(e.id)),[a.columns]),Tn=a.columns?.includes(`linkTarget`)??!1,Dn=(0,U.useCallback)(e=>Math.min(to,Math.max(eo,Yt[e.id]??e.width)),[Yt]),On=(0,U.useMemo)(()=>`minmax(160px, 1fr) ${wn.map(e=>`${Dn(e)}px`).join(` `)}`.trim(),[wn,Dn]),kn=(0,U.useRef)(null),An=(0,U.useRef)(null),jn=()=>Math.floor(An.current?.getBoundingClientRect().width??no),Mn=e=>{let t=wn[0];t&&(e.preventDefault(),e.stopPropagation(),kn.current={left:{id:t.id,start:Dn(t)},startX:e.clientX,nameStart:jn()})},Nn=(e,t)=>{let n=wn[t],r=wn[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),kn.current={left:{id:n.id,start:Dn(n)},right:{id:r.id,start:Dn(r)},startX:e.clientX,nameStart:0})},Fn=e=>Xt(t=>{let n={...t};return delete n[e],Je($a,n),n});(0,U.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=kn.current;if(!n)return;let r=t-n.startX;Xt(e=>{if(!n.right){let t=Math.max(0,n.nameStart-no),i=Math.min(Math.min(to,n.left.start+t),Math.max(eo,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(to,Math.max(eo,n.left.start+r)),a=Math.min(Math.min(to,t-eo),Math.max(Math.max(eo,t-to),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{kn.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{kn.current&&(e!==0&&(cancelAnimationFrame(e),n()),kn.current=null,Xt(e=>(Je($a,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,U.useEffect)(()=>{let e=()=>Xt(()=>(Je($a,{}),{}));return window.addEventListener(Ue,e),()=>window.removeEventListener(Ue,e)},[]);let In=(0,U.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Ln=i?.mode??`dim`,Rn=(0,U.useDeferredValue)(In),zn=(0,U.useMemo)(()=>({searching:Cn,query:Rn,mode:Ln,sort:a.sort,descending:a.sortDescending,ordered:e?.ordered??!1}),[Cn,Rn,Ln,a.sort,a.sortDescending,e?.ordered]),Bn=(0,U.useMemo)(()=>ka(zn),[zn]),[Vn,Hn]=(0,U.useState)(!1),[Un,Wn]=(0,U.useState)(null),Gn=(0,U.useRef)(null),Kn=(0,U.useRef)(0),qn=(0,U.useRef)(``),Jn=(0,U.useRef)(null),Yn=(0,U.useRef)(0),Xn=(0,U.useRef)(null),Zn=(e?.entries.length??0)>1500&&!Vn&&Ga(),K=(0,U.useMemo)(()=>{if(!e)return null;let t=a.sort===`type`,n=[e.path,e.signature,e.tags,e.folderSizes,e.counts,_t,L],r=Xn.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=e.entries.length&&(r.entries.length===0||r.entries[0]===e.entries[0]&&r.entries[r.entries.length-1]===e.entries[r.entries.length-1]);if(r&&o&&(!t||r.types))return e.entries.length>r.entries.length&&La(r.data,e.entries,r.entries.length,e.entries.length,e,_t,L,r.types),r.entries=e.entries,{data:r.data,generation:r.generation,count:e.entries.length,types:r.types};let s=t||(r?.types??!1),c=Ia(e.entries,e,_t,L,s),l=++Yn.current;return Xn.current={shape:n,entries:e.entries,data:c,generation:l,types:s},{data:c,generation:l,count:e.entries.length,types:s}},[e?.entries,e?.path,e?.signature,e?.tags,e?.folderSizes,e?.counts,a.sort===`type`,_t,L]),Qn=(0,U.useRef)(K);Qn.current=K,(0,U.useEffect)(()=>{if(!Zn||Gn.current)return;let e=Ja(e=>{e.generation===Qn.current?.generation&&e.request===Kn.current&&Wn({...e,specKey:qn.current})},()=>Hn(!0));e?(Gn.current=e,Jn.current=null,Wn(null)):Hn(!0)},[Zn]),(0,U.useEffect)(()=>{let e=Gn.current;if(!Zn||!e||!K)return;let t=Jn.current;!t||t.generation!==K.generation?(e.snapshot(K.generation,ja(K.data)),Jn.current={generation:K.generation,length:K.count}):t.length<K.count?(e.append(K.generation,Ma(K.data,t.length,K.count)),Jn.current={generation:K.generation,length:K.count}):t.length>K.count&&(e.snapshot(K.generation,ja(K.data)),Jn.current={generation:K.generation,length:K.count})},[Zn,K?.generation,K?.count]),(0,U.useEffect)(()=>{let e=Gn.current;if(!Zn||!e||!K)return;let t=++Kn.current;qn.current=Bn,e.query(K.generation,t,zn)},[Zn,K?.generation,K?.count,zn,Bn]),(0,U.useEffect)(()=>()=>{Gn.current?.dispose(),Gn.current=null,Jn.current=null},[]);let $n=(0,U.useRef)(null),er=(0,U.useMemo)(()=>{if(!K||Zn)return null;let e=$n.current,t=K.data;if(e&&e.generation===K.generation&&e.specKey===Bn&&e.matched.length<=K.count){if(e.matched.length<K.count){let n=Pa(t.labels,t,e,e.matched.length,zn);return $n.current={generation:K.generation,specKey:Bn,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=Na(t.labels,t,zn);return $n.current={generation:K.generation,specKey:Bn,order:n.order,matched:n.matched},n},[K,Zn,zn,Bn]),tr=Zn&&!(Un&&K&&Un.generation===K.generation&&Un.specKey===Bn&&Un.matched.length===K.count),nr=(0,U.useRef)(null),rr=(0,U.useRef)(!1),q=(0,U.useMemo)(()=>{if(!e||!K)return rr.current=!1,[];let t=Un,n=Zn&&t!==null&&t.generation===K.generation&&t.specKey===Bn&&t.matched.length===K.count,r=[e.path,e.signature,e.tags,e.git,e.repositories,_t,w,zn.searching,zn.query],i=nr.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(Zn&&!n){let t=i!==null&&a&&i.path===e.path&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries===e.entries||i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]);return rr.current=!t,t&&i?i.rows:[]}let o=Zn?t===null?null:{order:t.order,matched:t.matched}:er;if(!o)return rr.current=!1,[];rr.current=!1;let s=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=e.repositories?new Set(e.repositories):null,l=(t,n)=>{let r=t.isDirectory?dt(_t,t.fullPath):void 0,i=r?.name||t.name;return{key:ao(e.path,n),entry:t,place:r,label:i,ranges:zn.searching&&o.matched[n]===1?tt(i,zn.query):null,tags:e.tags[t.name]??[],git:s?.get(t.name.toLowerCase())??null,repository:t.isDirectory&&(c?.has(t.name)??!1),cut:w.has(t.fullPath)}},u=i!==null&&a&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(e.entries.length),f=[];for(let t=0;t<o.order.length;t++){let n=o.order[t],r=e.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return nr.current={shape:r,entries:e.entries,path:e.path,byIndex:d,rows:f},f},[e?.entries,e?.tags,e?.path,e?.signature,e?.git,e?.repositories,_t,w,zn,Bn,K,Zn,Un,er]),ir=rr.current,ar=t&&!e||ir;$t.current=q;let J=(0,U.useMemo)(()=>Zt(a.mode,e?.entries),[a.mode,e?.entries]),or=J===`grid`;(0,U.useEffect)(()=>{if(!de()||!e||t||e.entries.length>0&&q.length===0)return;let n=!1,r=requestAnimationFrame(()=>{n||me(e.path,q.length,e.total)});return()=>{n=!0,cancelAnimationFrame(r)}},[e?.path,e?.entries,e?.entries.length,e?.total,t,q.length]),(0,U.useEffect)(()=>{et!==0&&H(new Set($t.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[et]);let Y=Math.max(40,a.iconSize+20),sr=J===`list`&&a.showListCategories===!0,X=(0,U.useMemo)(()=>{if(!sr)return null;let e=at(q,ot,e=>e.entry),t=[],n=[],r=new Map,i=0;for(let a of e){n.push(i),t.push({kind:`header`,key:`header:${a.id}`,label:a.label,items:a.items}),i+=io;for(let e of a.items)n.push(i),t.push({kind:`row`,key:`row:${e.key}`,row:e}),r.set(e,i),i+=Y}return{items:t,offsets:n,rowTops:r,totalHeight:i}},[sr,q,Y]),cr=(lt!==void 0||ft!==void 0)&&!Cn,lr=e?.total,ur=typeof lr==`number`&&Number.isFinite(lr)?Math.max(0,Math.floor(lr)):0,dr=cr?Math.max(q.length,ur):q.length,fr=e?.path??``,pr=Tt.path===fr?Tt.top:0,mr=X?Math.max(0,dr-q.length):0,hr=X?X.items.length+mr:dr,gr=Math.max(0,(X?X.totalHeight+mr*Y:dr*Y)+ro-Math.max(1,Tt.height)),_r=X?co(pr,Tt.height,X.offsets,X.totalHeight,hr,Y,ro):so(pr,Tt.height,Y,dr,q.length,ro),vr=_r.start,yr=_r.end,br=X?Math.min(yr,X.items.length):_r.loadedEnd,xr=(0,U.useMemo)(()=>X?[]:q.slice(Math.min(vr,q.length),br),[X,q,vr,br]),Sr=(0,U.useCallback)(e=>X?e<X.items.length?X.offsets[e]:X.totalHeight+(e-X.items.length)*Y:e*Y,[X,Y]),Cr=X?0:_r.pending,wr=X?X.items.length:q.length;(0,U.useEffect)(()=>{tr||q.length===0||hr<=wr||(vr>=wr?ft?ft():lt?.():yr>=wr&&lt?.())},[lt,ft,q.length,hr,wr,vr,yr,tr]),(0,U.useEffect)(()=>{Dt();let e=R.current;if(!e||J!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),z({top:0,height:e.clientHeight,path:jt.current});let t=()=>z(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[J,Dt]),(0,U.useLayoutEffect)(()=>{let e=Tt.path!==fr,t=e?0:Math.min(Math.max(0,Tt.top),gr);(e||t!==Tt.top)&&(Dt(),z(e=>{let t=e.path===fr?Math.min(Math.max(0,e.top),gr):0;return e.path===fr&&e.top===t?e:{...e,top:t,path:fr}}));let n=R.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>gr+1&&n.scrollTo({top:gr,behavior:`instant`}))},[fr,Tt.path,Tt.top,gr,Dt]),(0,U.useEffect)(()=>{if(i.currentPath){if(J===`list`){let e=q.find(e=>e.entry.fullPath===i.currentPath),t=R.current;if(!e||!t)return;let n=X?.rowTops.get(e)??q.indexOf(e)*Y;(n<t.scrollTop||n+Y>t.scrollTop+t.clientHeight)&&We(t,Math.max(0,n-t.clientHeight/2))}else vt.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,J,X,q,Y]);let[Tr,Er]=(0,U.useState)({section:0,line:0}),[Dr,Or]=(0,U.useState)({columns:0,header:44,gap:10,margin:22}),kr=(0,U.useRef)(null),Ar=(0,U.useMemo)(()=>{if(!or)return[];if(!_e)return a.showGridCategories===!1?q.length>0?[{id:`all`,label:``,items:q,headerShown:!1}]:[]:at(q,ot,e=>e.entry);let e=[];for(let t of q){let n=_e(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[q,or,_e,a.showGridCategories]);(0,U.useLayoutEffect)(()=>{let e=Pt.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Dr.margin;Or(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,jr]=(0,U.useState)(0);(0,U.useEffect)(()=>{let e=Pt.current;if(!e||J!==`grid`)return;let t=new ResizeObserver(()=>jr(e=>e+1));return t.observe(e),()=>t.disconnect()},[J]);let Z=(0,U.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Dr.columns),{header:n,gap:r,margin:i}=Dr,o=0;return{items:Ar.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u=a.headerShown===!1?0:n,d={section:a,start:o,height:u+l};return o=d.start+d.height+(s===Ar.length-1?0:i),d}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[Ar,Dr,a.gridSize]),Mr=(0,U.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Z;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Tr.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Tr.line,0),l-1),d=c.section.headerShown===!1?0:i,f=c.start+(u>0?d+u*(n+r):0),p=[],m=320,h=0;for(let o=s;o<e.length&&m>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,m);if(d<=0)continue;let f=c.section.headerShown!==!1&&!(o===s&&u>0),g=Math.ceil(d/t);p.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:f}),h+=(f?i:0)+g*n+(g-1)*r,p.length>1&&(h+=a),m-=d}return{parts:p,top:f,height:h,total:o}},[Z,Tr]),Nr=(0,U.useRef)(null);(0,U.useLayoutEffect)(()=>{let e=Pt.current,t=kr.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Eo(Z,Math.max(0,r-e.clientHeight/2));Er(e=>e.section===i.section&&e.line===i.line?e:i)},[Z.columns,Z.tile,Z.header,Z.gap,Z.margin]),(0,U.useLayoutEffect)(()=>{let e=Nr.current,t=Pt.current,n=kr.current;if(Nr.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[Tr]);let Pr=(0,U.useRef)(0),Fr=(0,U.useCallback)(e=>{Pr.current===0&&(Pr.current=requestAnimationFrame(()=>{Pr.current=0;let t=kr.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=Mr;if(r<a-2||r+i*1.5>a+o){let e=Eo(Z,Math.max(0,r-i));Er(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&lt?.()}))},[Z,Mr,lt]);(0,U.useEffect)(()=>()=>{Dt(),Pr.current!==0&&cancelAnimationFrame(Pr.current)},[Dt]);let Ir=(0,U.useCallback)(e=>{for(let t=0;t<Z.items.length;t++){let n=Z.items[t].section.items.findIndex(t=>Ne(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Z.columns),i=Z.items[t].start+(r>0?Z.header+r*(Z.tile+Z.gap):0);return Nr.current={top:i},Er({section:t,line:r}),!0}return!1},[Z]),Lr=(0,U.useCallback)(e=>{let t=e.filter(e=>q.some(t=>Ne(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=q.find(e=>Ne(e.entry.fullPath,n)),i=r?q.indexOf(r):-1,a=r&&X?.rowTops.get(r)!==void 0?X.rowTops.get(r):i*Y;return H(new Set(t)),B.current=n,J===`list`&&R.current&&i>=0?R.current.scrollTo({top:Math.max(0,a-R.current.clientHeight/2),behavior:`instant`}):Ir(n),!0},[X,q,Y,J,Ir]);(0,U.useEffect)(()=>{let e=yt.current;e&&e.length!==0&&Lr(e)&&(yt.current=null)},[Lr]);let Rr=(0,U.useRef)(0);(0,U.useEffect)(()=>{st&&Ne(st.directory,e?.path??``)&&st.token!==Rr.current&&Lr(st.paths)&&(Rr.current=st.token)},[st,e?.path,Lr]),(0,U.useEffect)(()=>{Nr.current=null,Er({section:0,line:0}),Pt.current&&Pt.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,U.useEffect)(()=>{Tr.section<Ar.length||(Nr.current=null,Er({section:0,line:0}),Pt.current&&Pt.current.scrollTo({top:0,behavior:`instant`}))},[Ar.length,Tr.section]),(0,U.useEffect)(()=>{i.currentPath&&J===`grid`&&Ir(i.currentPath)},[i.currentPath,Ir,J]);let zr=Fe(e?.path??``),Br=(0,U.useMemo)(()=>!zr&&q.some(e=>!e.entry.isDirectory&&rt(e.entry.name)),[zr,q]),Vr=kt(o&&J===`list`&&Br),Hr=(0,U.useMemo)(()=>!zr&&(o||Vr.mounted)?q.filter(e=>!e.entry.isDirectory&&rt(e.entry.name)):[],[zr,q,o,Vr.mounted]),Ur=Hr.length,Wr=(0,U.useMemo)(()=>Hr.map(e=>e.entry.fullPath),[Hr]),Gr=(0,U.useMemo)(()=>Hr.slice(0,Gt),[Hr,Gt]),Kr=(0,U.useMemo)(()=>o||Vr.mounted?at(Gr,it,e=>e.entry):[],[Gr,o,Vr.mounted]),qr=(0,U.useMemo)(()=>Kr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Kr]),Jr=Wr.filter(e=>V.has(e)).length,Yr=Wr.length>0&&Jr===Wr.length,Xr=Jr>0&&!Yr;(0,U.useEffect)(()=>{Jt(Ya),bt.current=null,window.clearTimeout(xt.current)},[e?.path]),(0,U.useEffect)(()=>{o&&J===`list`||(Mt.current=!1)},[o,J]);let Zr=(0,U.useMemo)(()=>q.map(e=>e.entry.fullPath),[q]),Qr=(0,U.useMemo)(()=>or?Ar.flatMap(e=>e.items.map(e=>e.entry.fullPath)):X?X.items.flatMap(e=>e.kind===`row`?[e.row.entry.fullPath]:[]):Zr,[Zr,or,Ar,X]),$r=(0,U.useMemo)(()=>[...new Set(Zr)],[Zr]),ei=$r.length>0&&$r.every(e=>V.has(e)),ti=V.size>0&&!ei,ni=!pt||Cn||(e?.entries.length??0)>=(e?.total??0),ri=e=>{if(F)return;if(!ni){bt.current=e,pt?.(),window.clearTimeout(xt.current),xt.current=window.setTimeout(()=>{bt.current&&(bt.current=null,H(new Set($t.current.map(e=>e.entry.fullPath))))},Xa);return}let t=e===`rows`?Zr:Wr;window.clearTimeout(xt.current),bt.current=null,H(new Set(t)),B.current=t[0]??null};(0,U.useEffect)(()=>{let e=bt.current;if(!e||!ni)return;window.clearTimeout(xt.current),bt.current=null;let t=e===`rows`?q.map(e=>e.entry.fullPath):Wr;H(new Set(t)),B.current=t[0]??null},[Wr,q,ni]);let ii=()=>{F||(ei?di():ri(`rows`))},ai=(0,U.useCallback)((e,t)=>{F||e.length===0||(H(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(B.current=e[0]??null))},[F]),Q=e?.path??``,oi=e?.archive?.isArchive===!0,si=(0,U.useCallback)((e,t)=>{if(F){B.current=t,H(new Set([t]));return}let n=e.ctrlKey||e.metaKey;H(r=>{if(e.shiftKey&&B.current!==null){let e=Zr.indexOf(B.current),i=Zr.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Zr[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),B.current=t,e}return B.current=t,new Set([t])})},[Zr,F]),ci=(0,U.useCallback)((e,t)=>{Nt.current=!1,si(e,t)},[si]),li=(0,U.useCallback)((e,t)=>{Nt.current=!0,si(e,t)},[si]),ui=(0,U.useCallback)(e=>{F?(B.current=e,H(new Set([e]))):(B.current=e,H(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[F]),di=(0,U.useCallback)(()=>{B.current=null,Nt.current=!1,bt.current=null,window.clearTimeout(xt.current),H(new Set)},[]);(0,U.useEffect)(()=>{if(Ze===0||!qe||pn.current===Ze||!e?.entries.some(e=>e.fullPath===qe))return;pn.current=Ze,B.current=qe,H(new Set([qe])),dn({path:qe,value:ze(qe)});let t=q.findIndex(e=>e.entry.fullPath===qe),n=R.current;if(!(t<0||!n)){if(J===`list`){let e=X?.rowTops.get(q[t])??t*Y;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(qe)}"]`)?.scrollIntoView({block:`nearest`})})}},[R,J,X,e,qe,Ze,Y,q]),(0,U.useEffect)(()=>{if(!un)return;let e=q.findIndex(e=>e.entry.fullPath===un.path),t=R.current;if(!(e<0||!t)){if(J===`list`){let n=X?.rowTops.get(q[e])??e*Y;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(un.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[R,J,X,un,Y,q]);let fi=(0,U.useCallback)(()=>nn(null),[]),pi=(0,U.useCallback)((e,t)=>{en(I,e.fullPath)||(e.isDirectory?d(e.fullPath,ee(t)):f?.(e.fullPath,ee(t)))},[I,d,f]),mi=(0,U.useCallback)((e,t,n)=>{en(I,e.fullPath)||zt({entry:e,x:t,y:n})},[I]),hi=(0,U.useRef)(null),gi=(0,U.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=V.has(n)?[...V]:[n];r.some(e=>en(I,e))?e.preventDefault():aa(e,r)},[I,V]),_i=(0,U.useCallback)(e=>{if(!ea(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);hi.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),vi=(0,U.useCallback)(e=>{if(P)return;let{paths:t,move:n}=ta(e),r=hi.current??Q;hi.current=null,t.length!==0&&T&&(e.preventDefault(),T(t,r,!e.ctrlKey&&n))},[Q,T,P]),yi=(0,U.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),P&&!oi||en(I,t??Q)||!t&&!Pe||t&&en(I,t))return;let n=Qt.current;t&&!n.has(t)&&H(new Set([t])),t&&(B.current=t);let r=t?n.has(t)?[...n]:[t]:[];nn({x:e.clientX,y:e.clientY,paths:r,background:!t}),Te().then(xn,()=>xn(!1))},[Pe,oi,I,Q,P]),bi=(0,U.useCallback)(()=>x?.(),[x]),xi=(e,t)=>{B.current=e,H(new Set([e])),t&&dn({path:e,value:ze(e)}),bi()},Si=an&&(0,W.jsx)(mn,{initialDirectory:Q,initialName:an.name,onCancel:()=>on(null),onCompress:async e=>{let t=await Ee(an.paths,e);return t.cancelled?!0:!t.ok||!t.path?(we(t.error??L(`could_not_create_the_archive`)),!1):(xi(t.path,!1),!0)}}),Ci=sn&&(0,W.jsx)(En,{confirmLabel:L(`git_commit`),initial:``,onCancel:()=>cn(null),onConfirm:e=>{let t=sn;cn(null),ut(Q,e,t).then(e=>{e.ok?bi():we(e.message??L(`git_operation_failed`))})},title:L(`git_commit_message`)}),wi=async(e,t=!1)=>{let n=e.filter(e=>!en(I,e));if(n.length===0)return;let r=t;if(e.some(e=>Re(e)||Fe(e))){let t=[];for(let n of e){let e=Re(n),r=Fe(n);if(!e&&!r)t.push(n);else{if($t.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){we(L(r?`the_file_could_not_be_copied`:`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(e?await te(n):await ht(n))}catch(e){we(e instanceof Error?e.message:L(`the_file_could_not_be_copied`));return}}}n=t,r=!1}await Se(n,r)&&(xn(!0),C?.())},Ti=async e=>{if(!e||en(I,e))return;let t=await De(e);t.cancelled||(t.ok?(yt.current=t.created,bi(),se?.()):we(L(`nothing_on_the_clipboard_could_be_pasted_here`)))},Ei=async(e,t=!1)=>{if(!Q)return;let n=e===null?await xe(Q,t):await ke(Q,e);!n.ok||n.path===null?we(n.error??L(`could_not_create_the_item`)):(B.current=n.path,H(new Set([n.path])),dn({path:n.path,value:ze(n.path)}),bi())},Di=e=>{en(I,e.fullPath)||(H(new Set([e.fullPath])),B.current=e.fullPath,dn({path:e.fullPath,value:e.name}))},Oi=(0,U.useCallback)(e=>dn(t=>t&&{...t,value:e}),[]),ki=(0,U.useCallback)(()=>dn(null),[]),Ai=(0,U.useCallback)(async()=>{let e=fn.current;if(dn(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=$t.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||en(I,e.path))return;let r=await ye(e.path,t);r.ok?(di(),r.path&&S?.(e.path,r.path),bi(),window.setTimeout(()=>bi(),250)):we(r.error??L(`could_not_rename_the_entry`))},[I,di,S,bi,L]),Mi=async(e,t=!1)=>{let n=e.filter(e=>!en(I,e));if(n.length===0||(t||ce)&&!await Ni(n,t))return;let r=t,i=await Ce(n,r);if(!i.ok&&i.needsPermanent){if(!await Ni(n,!0))return;r=!0,i=await Ce(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Pi(n,r,i.running??[],!1))return;i=await Ce(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Pi(n,r,i.running??[],!0);else if(i.ok)di(),bi();else{if(i.cancelled){bi();return}we(i.error??L(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Ni=(0,U.useCallback)((e,t)=>new Promise(n=>ln({paths:e,permanent:t,resolve:n})),[]),Pi=(0,U.useCallback)((e,t,n,r)=>new Promise(i=>ln({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Fi=(0,U.useCallback)(e=>{ln(t=>(t?.resolve(e),null))},[]),Ii=(0,U.useCallback)(()=>Nt.current&&Lt.current!==null,[]),Li=(0,U.useCallback)(()=>Ii()?qr:Qr,[Ii,qr,Qr]),Ri=(0,U.useCallback)(e=>{let t=Ii(),n=t?Lt.current:J===`grid`?Pt.current:R.current;if(!n||!t&&J===`list`&&(e===`left`||e===`right`))return;let r=Li();if(r.length===0)return;let i=B.current&&r.includes(B.current)?B.current:V.size===1?[...V][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,s=i?r.indexOf(i):-1,c=e===`left`?-1:1,l;l=o?e===`left`||e===`right`?r[((s<0?c>0?-1:0:s)+c+r.length)%r.length]:fo(a,o.getBoundingClientRect(),e)?.dataset.path??(s>=0?r[s+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],l&&(H(new Set([l])),B.current=l,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(l)}"]`)?.scrollIntoView({block:`nearest`})}))},[Li,V,Ii,J]);(0,U.useEffect)(()=>{if(!y||tn)return;let e=e=>{if(M(e.target))return;hn.current?.();let t=D(e),n=[...V],r=n.length===1?q.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Ri(t.slice(5));else if(t===`home`||t===`end`){let n=Li();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];H(new Set([r])),B.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else E(v,`copy`,t)&&i(()=>{n.length>0&&wi(n)}),!P&&E(v,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&be(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&H(new Set(e.created)),bi())})}),!P&&E(v,`cut`,t)&&i(()=>{n.length>0&&wi(n,!0)}),!P&&E(v,`paste`,t)&&i(()=>void Ti(Q)),!P&&E(v,`delete`,t)&&i(()=>{n.length>0&&Mi(n)}),!P&&E(v,`deletePermanently`,t)&&i(()=>{n.length>0&&Mi(n,!0)}),E(v,`selectAll`,t)&&i(()=>{ri(Mt.current&&o&&Wr.length>0?`previews`:`rows`)}),E(v,`invertSelection`,t)&&i(()=>{H(new Set(Zr.filter(e=>!V.has(e)))),B.current=Zr[0]??null}),!P&&E(v,`rename`,t)&&r&&i(()=>void Di(r)),E(v,`open`,t)&&r&&!en(I,r.fullPath)&&i(()=>{r.isDirectory?d(r.fullPath):f?.(r.fullPath)}),!P&&E(v,`newFolder`,t)&&i(()=>void Ei(null)),!P&&E(v,`terminal`,t)&&i(()=>void Oe(Q)),!P&&E(v,`properties`,t)&&i(()=>void ve(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Zr,I,wi,Ei,Q,y,tn,d,f,Li,Ti,Wr,P,Mi,Di,q,V,v,o,Ri]);let zi=G?.running?(0,W.jsx)(Pn,{confirmLabel:G.permanent?L(`delete`):L(`move`),message:G.blocked?L(`programs_are_using_target_close_them_and_try_again`,{programs:ko(G.programs),target:G.paths.length===1?L(`this_item`):L(`count_items`,{count:G.paths.length})}):L(`programs_are_using_target_continue`,{programs:ko(G.programs),target:G.paths.length===1?L(`this_item`):L(`count_items`,{count:G.paths.length})}),onCancel:()=>Fi(!1),onConfirm:G.blocked?void 0:()=>Fi(!0),programs:G.programs??[]}):G?(0,W.jsx)(he,{confirmLabel:G.permanent?L(`delete`):L(`move`),danger:G.permanent,message:G.permanent?L(`permanently_delete_target_this_cannot_be_undone`,{target:G.paths.length===1?L(`this_item`):L(`count_items`,{count:G.paths.length})}):L(`move_target_to_the_recycle_bin`,{target:G.paths.length===1?L(`this_item`):L(`count_items`,{count:G.paths.length})}),onCancel:()=>Fi(!1),onConfirm:()=>Fi(!0),open:!0,title:G.permanent?L(`delete_permanently`):L(`move_to_the_recycle_bin`)}):null,$=(0,U.useMemo)(()=>{if(!e||V.size===0)return null;let t=Zr.find(e=>V.has(e));return t?q.find(e=>e.entry.fullPath===t)?.entry??null:null},[Zr,e,q,V]),Bi=(0,U.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:ze(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:L(`type`),value:L(`folder`)},{label:L(`location`),value:e.parent??`—`},{label:L(`path`),value:e.path},{label:L(`size`),value:Le(t)},{label:L(`items`),value:Be(L,n,`k_1_item`,`count_items`)},{label:L(`modified`),value:`—`},{label:L(`created`),value:`—`},{label:L(`attributes`),value:`—`}]}},[e,L]),Vi=(0,U.useMemo)(()=>{if(!$||!e)return null;let t=$.isDirectory?e.folderSizes[$.name]:void 0,n=e.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:L(`type`),value:mt($.name,$.isDirectory,$.linkTarget,L)},...$.isDirectory&&e.repositories?.includes($.name)?[{label:L(`git`),value:L(`git_repository`)}]:[],...$.isEncrypted?[{label:L(`encryption`),value:L(`password_required`)}]:[],{label:L(`extension`),value:$.isDirectory?`—`:i},{label:L(`location`),value:e.path},{label:L(`full_path`),value:$.fullPath},{label:L(`size`),value:$.isDirectory?t===void 0?`—`:Le(t):Le($.size)},...$.isDirectory?[{label:L(`items`),value:`${e.counts[$.name]??`—`}`}]:[],{label:L(`modified`),value:Ae($.modified),time:$.modified},{label:L(`created`),value:Ae($.created),time:$.created},{label:L(`link_status`),value:$.linkTarget==null?$.linkCount>1?L(`hard_link`):`—`:$.linkValid?`ok`:L(`broken`)},...$.linkTarget?[{label:L(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:L(`links`),value:String($.linkCount)}]:[],{label:L(`attributes`),value:[$.isHidden?L(`hidden`):``,$.isSystem?L(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:L(`tags`),value:n.join(`, `)}]:[]]}},[e,$,L]),Hi=tn?.paths.length===1?tn.paths[0]:null,Ui=Hi?q.find(e=>e.entry.fullPath===Hi)?.entry:void 0,Wi=Ui?{path:Ui.fullPath,isDirectory:Ui.isDirectory}:null,Gi=(0,U.useMemo)(()=>{let e=new Map(q.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(tn?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[tn,q]),Ki=Vi??Bi,qi=(0,U.useRef)(pe);qi.current=pe,(0,U.useEffect)(()=>{qi.current?.(Ki)},[pe,Ki]);let Ji=fe&&Ki&&(0,W.jsx)(ji,{info:Ki,onWidth:vn,onWidthCommit:yn,platform:A,selectionNote:V.size>1?Be(L,V.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:le,videoAutoplay:ue,width:gn}),Yi=t=>{let n=t.entry.fullPath;return(0,W.jsx)(zo,{busy:en(I,n),current:Cn&&n===i.currentPath,dim:Cn&&t.ranges===null,height:Y,iconSize:a.iconSize,innerRef:vt,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:yi,onOpen:pi,onRenameCancel:ki,onRenameChange:Oi,onRenameCommit:Ai,onSelect:ci,onTagEdit:mi,onToggle:ui,openOnSingleClick:_,renaming:un?.path===n?{value:un.value}:null,row:t,selected:V.has(n),showCheckboxes:g,showTarget:Tn,template:On,visible:wn},`row:${t.key}`)};return n&&!e?(0,W.jsx)(Ds,{children:(0,W.jsx)(ho,{error:n,t:L})}):!e&&!t?(0,W.jsx)(Ts,{children:(0,W.jsx)(Es,{children:L(`nothing_selected`)})}):J===`grid`?(0,W.jsxs)(qo,{onPointerDown:ge,children:[(0,W.jsxs)(Jo,{children:[(0,W.jsxs)(Ht,{ref:Pt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||di()},onContextMenu:e=>yi(e),onDragOver:_i,onDragStart:gi,onDrop:vi,onScroll:e=>{let t=e.currentTarget;je?.(t),Fr(t)},children:[g&&q.length>0&&(0,W.jsxs)(Kt,{children:[(0,W.jsx)(Bt,{$checked:!F&&ei,$partial:!F&&ti,"aria-label":L(ei?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),ii()},title:L(ei?`select_none`:`select_all`),type:`button`,children:ei?(0,W.jsx)(r,{size:10}):ti?(0,W.jsx)(qt,{}):null}),(0,W.jsx)(`span`,{children:L(ei?`select_none`:`select_all`)})]}),ar?(0,W.jsx)(Ot,{$size:a.gridSize,children:(0,W.jsx)(Po,{size:a.gridSize})}):(0,W.jsxs)(`div`,{ref:kr,children:[(0,W.jsx)(Qo,{"aria-hidden":`true`,style:{height:Mr.top}}),(0,W.jsx)(Lo,{busyPaths:I,counts:e?.counts,currentPath:Cn?i.currentPath:null,groups:Mr.parts,gridSize:a.gridSize,innerRef:vt,onContextMenu:yi,onOpen:d,onOpenFile:f,onRenameCancel:ki,onRenameChange:Oi,onRenameCommit:Ai,onSelect:ci,onToggle:ui,onTogglePaths:F?void 0:ai,openOnSingleClick:_,renaming:un,searching:Cn,selected:V,showCheckboxes:g,showTarget:Tn,textTiles:!_e&&!zr}),(0,W.jsx)(Qo,{"aria-hidden":`true`,style:{height:Math.max(0,Mr.total-Mr.top-Mr.height)}})]}),!t&&!ir&&e&&q.length===0&&(n?(0,W.jsx)(Ds,{children:(0,W.jsx)(ho,{error:n,t:L})}):(0,W.jsx)(ws,{children:(0,W.jsx)(Es,{children:Cn&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`)})})),Me]}),tn&&(0,W.jsx)(gt,{canPaste:bn,directory:Q,archiveCapabilities:e?.archive,platform:A,allowCompression:!0,menu:tn,onAddToTray:k,onAddFavorite:j,onRemoveFavorite:ne,favoritePaths:N,onExtractArchive:re,onExtractArchiveEntries:ie,onOpenAsArchive:ae,onAddToStartMenu:oe,onArchiveCreated:xi,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:bi,onGitCommit:cn,onClose:fi,onCompressTo:(e,t)=>on({paths:e,name:t}),onCopy:wi,onCreateFile:e=>void Ei(e),onCreateFolder:e=>void Ei(null,e),onDelete:Mi,onOpen:d,onOpenFile:f,onPaste:Ti,onRefresh:bi,onRename:e=>{let t=q.find(t=>t.entry.fullPath===e)?.entry;t&&Di(t)},shortcuts:v,target:Wi,targets:Gi}),Si,Ci,zi]}),Ji]}):(0,W.jsxs)(qo,{onPointerDown:ge,children:[(0,W.jsxs)(Jo,{children:[(0,W.jsxs)(Yo,{"data-scrollbar":`none`,onScroll:e=>{R.current&&R.current.scrollLeft!==e.currentTarget.scrollLeft&&(R.current.scrollLeft=e.currentTarget.scrollLeft)},ref:St,style:{gridTemplateColumns:On},children:[(0,W.jsxs)(Ho,{ref:An,children:[g&&(0,W.jsx)(Bt,{$checked:!F&&ei,$partial:!F&&ti,"aria-label":L(ei?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),ii()},title:L(ei?`select_none`:`select_all`),type:`button`,children:ei?(0,W.jsx)(r,{size:10}):ti?(0,W.jsx)(qt,{}):null}),(0,W.jsxs)(Xo,{onClick:()=>l(`name`),type:`button`,children:[L(`name`),uo(a,`name`)]}),(0,W.jsx)(Wo,{"aria-label":L(`resize_column`),onDoubleClick:()=>wn[0]&&Fn(wn[0].id),onPointerDown:Mn,role:`separator`})]}),wn.map((e,t)=>(0,W.jsxs)(Uo,{children:[(0,W.jsxs)(Xo,{onClick:()=>l(e.id),type:`button`,children:[L(e.label),uo(a,e.id)]}),t<wn.length-1&&(0,W.jsx)(Wo,{"aria-label":L(`resize_column`),onDoubleClick:()=>Fn(e.id),onPointerDown:e=>Nn(e,t),role:`separator`})]},e.id))]}),(0,W.jsxs)(Zo,{onClick:e=>{e.target===e.currentTarget&&di()},onContextMenu:e=>yi(e),onDragOver:_i,onDragStart:gi,onDrop:vi,onScroll:e=>{let t=e.currentTarget;St.current&&St.current.scrollLeft!==t.scrollLeft&&(St.current.scrollLeft=t.scrollLeft),wt.current=t,Ct.current===0&&(Ct.current=requestAnimationFrame(()=>{Ct.current=0;let e=wt.current;if(!e||e!==R.current)return;let t=jt.current;z(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:R,children:[ar?(0,W.jsx)(Mo,{template:On,columns:wn.length}):(0,W.jsxs)(W.Fragment,{children:[vr>0&&(0,W.jsx)(`div`,{style:{height:X?Sr(vr):vr*Y}}),X?Array.from({length:Math.max(0,yr-vr)},(e,t)=>{let n=vr+t,r=X.items[n];return r?r.kind===`header`?(0,W.jsx)(Io,{items:r.items,label:r.label,onTogglePaths:F?void 0:ai,selected:V,showCheckboxes:g},r.key):Yi(r.row):(0,W.jsx)(No,{height:Y},`pending:${n}`)}):xr.map(Yi),Cr>0&&Array.from({length:Cr},(e,t)=>(0,W.jsx)(No,{height:Y},`pending:${t}`)),yr<hr&&(0,W.jsx)(`div`,{style:{height:X?Sr(hr)-Sr(yr):(dr-yr)*Y}})]}),!t&&!ir&&e&&q.length===0&&(n?(0,W.jsx)(Ds,{children:(0,W.jsx)(ho,{error:n,t:L})}):(0,W.jsx)(Ts,{children:(0,W.jsx)(Es,{children:Cn&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`)})}))]}),Vr.mounted&&Hr.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Ft,{$open:Vr.expanded,onDoubleClick:Ut.reset,onPointerDown:Ut.onPointerDown,onPointerMove:Ut.onPointerMove,onPointerUp:Ut.onPointerUp,title:L(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(It,{$dragging:Ut.dragging,$open:Vr.expanded,"data-preview-strip":``,"data-strip-dragging":Ut.dragging?``:void 0,"data-strip-motion":Vr.animating?``:void 0,onPointerEnter:()=>{Mt.current=!0},onPointerLeave:()=>{Mt.current=!1},onTransitionEnd:Vr.onTransitionEnd,style:{height:Vr.expanded?Ut.height:0},children:[(0,W.jsxs)(Vt,{children:[g&&!F&&Wr.length>0&&(0,W.jsx)(Bt,{$checked:Yr,$partial:Xr,"aria-label":L(Yr?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),Yr?(bt.current=null,ai(Wr,!1)):ri(`previews`)},title:L(Yr?`select_none`:`select_all`),type:`button`,children:Yr?(0,W.jsx)(r,{size:10}):Xr?(0,W.jsx)(qt,{}):null}),L(`preview`),(0,W.jsx)(Wt,{children:Ur>Gt?`${Gr.length} / ${Ur}`:Ur})]}),(0,W.jsx)(Ht,{ref:Lt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||di()},onContextMenu:e=>yi(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Jt(e=>e<Ur?Math.min(Ur,e+Ya):e)},children:(0,W.jsx)(Lo,{busyPaths:I,counts:e?.counts,currentPath:Cn?i.currentPath:null,groups:Kr,gridSize:a.gridSize,onContextMenu:yi,onOpen:d,onOpenFile:f,onSelect:li,onToggle:ui,onTogglePaths:F?void 0:ai,openOnSingleClick:_,searching:Cn,selected:V,showCheckboxes:g,showTarget:Tn,textTiles:!1})})]})]}),Rt&&e&&(0,W.jsx)(Et,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(Rt.entry.name,e,t),onClose:()=>zt(null),tags:e.tags[Rt.entry.name]??[],x:Rt.x,y:Rt.y}),tn&&(0,W.jsx)(gt,{canPaste:bn,directory:Q,archiveCapabilities:e?.archive,platform:A,allowCompression:!0,menu:tn,onAddToTray:k,onAddFavorite:j,onRemoveFavorite:ne,favoritePaths:N,onExtractArchive:re,onExtractArchiveEntries:ie,onOpenAsArchive:ae,onAddToStartMenu:oe,onArchiveCreated:xi,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:bi,onGitCommit:cn,onClose:fi,onCompressTo:(e,t)=>on({paths:e,name:t}),onCopy:wi,onCreateFile:e=>void Ei(e),onCreateFolder:e=>void Ei(null,e),onDelete:Mi,onOpen:d,onOpenExternally:h,onOpenFile:f,onSelectEntry:m,onPaste:Ti,onRefresh:bi,onRename:e=>{let t=q.find(t=>t.entry.fullPath===e)?.entry;t&&Di(t)},shortcuts:v,target:Wi,targets:Gi}),Si,Ci,zi]}),Ji]})}function uo(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function fo(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function po(e,t){return e(t===`move`?`moving`:`deleting`)}function mo(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function ho({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,W.jsxs)(Os,{role:`alert`,children:[(0,W.jsx)(ks,{children:t(`could_not_open_this_folder`)}),(0,W.jsx)(As,{children:n.trim()}),i.length>0&&(0,W.jsx)(js,{children:i})]})}function go(e,t,n,r,i){switch(e){case`type`:return mt(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Ao(t,n);case`modified`:return Ae(t.modified);case`created`:return Ae(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function _o(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function vo(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(_o(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function yo(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function bo(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function xo(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(_o(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${bo(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${bo(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function So(e,t){return`${e(`git_changes_inside`)}
${xo(e,t)}`}function Co({name:e,ranges:t}){if(!t||t.length===0)return(0,W.jsx)(W.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,W.jsx)(Cs,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,W.jsx)(W.Fragment,{children:n})}var wo=new Map;function To(e){let t=wo.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},wo.set(e,t)}return t}function Eo(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Do(e,t,n){let r=To(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function Oo(e,t,n){return Do(e,e=>{e&&t()},n)}function ko(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Ao(e,t){if(!e.isDirectory)return Le(e.size);let n=t[e.name];return n===void 0?`—`:Le(n)}function jo({entry:e,size:t=18}){let n=p(),r=(0,U.useRef)(null),[i,a]=(0,U.useState)(!1),o=t>32||_e(e.fullPath)?`0px`:`250px`;(0,U.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Oo(e,()=>a(!0),o)}},[i,o]);let s=ge(i?e.fullPath:null,e.isDirectory,t>32),c=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,u=oe(c);return(0,W.jsxs)(Bo,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,W.jsx)(k,{name:e.iconSource.slice(5),size:t}):u?(0,W.jsx)(`img`,{alt:``,height:t,src:u,width:t}):s?(0,W.jsx)(`img`,{alt:``,height:t,src:s,width:t}):e.isDirectory?(0,W.jsx)(v,{size:t}):(0,W.jsx)(k,{name:A(e.name),size:t}),e.isEncrypted&&(0,W.jsx)(Vo,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,W.jsx)(l,{size:Math.max(8,Math.round(t*.52))})})]})}function Mo({template:e,columns:t}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,W.jsxs)($o,{style:{gridTemplateColumns:e},children:[(0,W.jsxs)(is,{children:[(0,W.jsx)(ts,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(ts,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,W.jsx)(ts,{style:{width:t%2==0?44:92}},t))]},r))})}function No({height:e}){return(0,W.jsxs)(es,{style:{height:e},children:[(0,W.jsx)(ts,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(ts,{style:{width:`34%`}})]})}function Po({size:e}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,W.jsxs)(Rt,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,W.jsx)(V,{children:(0,W.jsx)(ts,{style:{height:e,width:e}})}),(0,W.jsx)(Lt,{children:(0,W.jsx)(ts,{style:{height:9,width:`${t}%`}})})]},n))})}var Fo=(0,U.memo)(function({row:e,busy:t,current:n,dim:i,iconSize:a,itemCount:s,showTarget:c,innerRef:u,selected:d,showCheckboxes:f,openOnSingleClick:h,textTiles:g,renaming:_,onRenameChange:v,onRenameCommit:b,onRenameCancel:x,onSelect:S,onToggle:C,onContextMenu:w,onOpen:T,onOpenFile:E}){let D=p(),O=ct(),k=!Fe(e.entry.fullPath)&&!e.entry.isDirectory&&rt(e.entry.name),A=g&&!e.entry.isDirectory&&!k&&!t&&!_&&Xi(e.entry.name),j=k||A,te=(0,U.useRef)(null),[M,ne]=(0,U.useState)(!1),[N,re]=(0,U.useState)(!1);(0,U.useEffect)(()=>{let e=te.current;if(!e)return;if(!(`IntersectionObserver`in window)){ne(!0),re(j);return}let t=Do(e,ne,`300px`),n=j?Do(e,re,`0px`):null;return j||re(!1),()=>{t(),n?.()}},[j]);let ie=ae(k&&M?e.entry.fullPath:null,192,e.entry.modified,+!N),oe=or(A&&M?e.entry.fullPath:null,e.entry.modified,+!N),se=oe?Zi(oe):``,[ce,le]=(0,U.useState)(null),[ue,de]=(0,U.useState)(null);(0,U.useEffect)(()=>{M||(le(null),de(null))},[M]);let fe=k?ie:null,pe=fe!==null&&ce!==fe&&ue===fe,me=e.entry.fullPath,he=n=>{t||(e.entry.isDirectory?T(me,ee(n)):E?.(me,ee(n)))};return(0,W.jsxs)(Rt,{$busy:t!==null,$current:n,$dim:i,$image:pe,$selected:d,onClick:e=>{S(e,me),h&&he(e)},onContextMenu:e=>w(e,me),onDoubleClick:e=>{h||he(e)},ref:e=>{te.current=e,n&&u&&(u.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":me,draggable:!_&&!t,children:[f&&(0,W.jsx)(Go,{$checked:d,onClick:e=>{e.stopPropagation(),C(me)},onDoubleClick:e=>e.stopPropagation(),title:D(d?`deselect`:`select`),type:`button`,children:d&&(0,W.jsx)(r,{size:10})}),(0,W.jsxs)(V,{children:[fe!==null&&ce!==fe&&(0,W.jsx)(Yt,{$shown:pe,alt:``,decoding:`async`,onError:()=>le(fe),onLoad:()=>de(fe),src:fe}),!pe&&se.length>0&&(0,W.jsx)(B,{children:se}),!pe&&se.length===0&&(0,W.jsx)(jt,{children:e.place&&O.useIcons?(0,W.jsx)(pt,{place:e.place,size:a}):(0,W.jsx)(jo,{entry:e.entry,size:a})}),e.git&&(0,W.jsx)(ds,{code:e.git,mark:!0,title:e.entry.isDirectory?So(D,e.git):xo(D,e.git)}),e.repository&&(0,W.jsx)(ss,{title:D(`git_repository`),children:(0,W.jsx)(y,{size:9})})]}),(0,W.jsxs)(Ko,{children:[_?(0,W.jsx)(Ro,{onCancel:()=>x?.(),onChange:e=>v?.(e),onCommit:()=>b?.(),value:_.value}):(0,W.jsx)(Nt,{$broken:e.entry.linkValid===!1,children:(0,W.jsx)(Co,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,W.jsxs)(R,{tone:`amber`,title:D(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(l,{size:9}),D(`encrypted`)]}),t&&(0,W.jsxs)(R,{gap:4,tone:`danger`,title:mo(D,t),children:[(0,W.jsx)(os,{}),po(D,t)]}),(0,W.jsx)(Pt,{enabled:M,path:me}),e.cut&&(0,W.jsxs)(hs,{tone:`accent`,title:D(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(o,{size:9}),D(`cut`)]}),(0,W.jsx)(Xt,{children:e.entry.isDirectory?s===void 0?mt(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,D):D(`type_count_items`,{type:mt(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,D),count:s}):D(`type_size`,{type:mt(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,D),size:Le(e.entry.size)})}),c&&e.entry.linkTarget&&(0,W.jsxs)(_s,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,W.jsx)(m,{size:9}),(0,W.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Io({label:e,items:t,selected:n,showCheckboxes:i,onTogglePaths:a}){let o=p(),s=t.map(e=>e.entry.fullPath),c=s.length>0&&s.every(e=>n.has(e)),l=!c&&s.some(e=>n.has(e));return(0,W.jsxs)(ns,{children:[i&&a&&s.length>0&&(0,W.jsx)(Bt,{$checked:c,$partial:l,"aria-label":o(c?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),a(s,!c)},title:o(c?`select_none`:`select_all`),type:`button`,children:c?(0,W.jsx)(r,{size:10}):l?(0,W.jsx)(qt,{}):null}),o(e),(0,W.jsx)(Gt,{children:s.length}),(0,W.jsx)(Mt,{})]})}function Lo({busyPaths:e,groups:t,gridSize:n,counts:i,showTarget:a,searching:o,currentPath:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,textTiles:f,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=p();return(0,W.jsx)(W.Fragment,{children:t.map(t=>{let p=t.items.map(e=>e.entry.fullPath),T=p.filter(e=>l.has(e)).length,E=p.length>0&&T===p.length,D=T>0&&!E,O=t.total!==void 0&&t.items.length<t.total;return(0,W.jsxs)(Ut,{children:[t.headerShown!==!1&&(0,W.jsxs)(zt,{children:[u&&_&&!O&&p.length>0&&(0,W.jsx)(Bt,{$checked:E,$partial:D,"aria-label":w(E?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(p,!E)},title:w(E?`select_none`:`select_all`),type:`button`,children:E?(0,W.jsx)(r,{size:10}):D?(0,W.jsx)(qt,{}):null}),w(t.label),(0,W.jsx)(Gt,{children:t.total??t.items.length}),(0,W.jsx)(Mt,{})]}),(0,W.jsx)(Ot,{$size:n,children:t.items.map(t=>(0,W.jsx)(Fo,{busy:en(e,t.entry.fullPath),current:o&&t.entry.fullPath===s,dim:o&&t.ranges===null,iconSize:H(n),innerRef:c,itemCount:i?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:d,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:m?.path===t.entry.fullPath?m:null,row:t,selected:l.has(t.entry.fullPath),showCheckboxes:u,showTarget:a,textTiles:f},t.key))})]},t.id)})})}function Ro({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,U.useRef)(null);return(0,U.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,W.jsx)(gs,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var zo=(0,U.memo)(function({row:e,busy:t,current:n,dim:i,selected:a,showCheckboxes:s,showTarget:c,openOnSingleClick:u,iconSize:d,height:f,template:h,visible:g,folderSizes:_,counts:v,tagColors:b,innerRef:x,renaming:S,onSelect:C,onToggle:w,onContextMenu:T,onOpen:E,onTagEdit:D,onRenameChange:O,onRenameCommit:k,onRenameCancel:A}){let j=p(),ee=ct(),te=e.entry.fullPath,M=(0,U.useRef)(null),[ne,N]=(0,U.useState)(!1);(0,U.useEffect)(()=>{let e=M.current;if(e){if(!(`IntersectionObserver`in window))N(!0);else return Do(e,N,`300px`)}},[]);let re=(0,U.useCallback)(e=>{M.current=e,n&&x&&(x.current=e)},[n,x]);return(0,W.jsxs)(rs,{$busy:t!==null,$current:n,$dim:i,$height:f,$hidden:e.entry.isHidden,$selected:a,onClick:n=>{C(n,te),u&&!t&&E(e.entry,n)},onContextMenu:e=>T(e,te),onDoubleClick:n=>{!u&&!t&&E(e.entry,n)},ref:re,style:{gridTemplateColumns:h},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":te,draggable:!S&&!t,children:[(0,W.jsxs)(is,{children:[s&&(0,W.jsx)(Jt,{$checked:a,onClick:e=>{e.stopPropagation(),w(te)},onDoubleClick:e=>e.stopPropagation(),title:j(a?`deselect`:`select`),type:`button`,children:a&&(0,W.jsx)(r,{size:10})}),e.place&&ee.useIcons?(0,W.jsx)(Bo,{children:(0,W.jsx)(pt,{place:e.place,size:d})}):(0,W.jsx)(jo,{entry:e.entry,size:d}),S?(0,W.jsx)(Ro,{onCancel:A,onChange:O,onCommit:k,value:S.value}):(0,W.jsx)(as,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,W.jsx)(Co,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,W.jsxs)(R,{tone:`amber`,title:j(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(l,{size:9}),j(`encrypted`)]}),t&&(0,W.jsxs)(R,{gap:4,tone:`danger`,title:mo(j,t),children:[(0,W.jsx)(os,{}),po(j,t)]}),(0,W.jsx)(Pt,{enabled:ne,path:te}),e.git&&(0,W.jsx)(ds,{code:e.git,title:e.entry.isDirectory?So(j,e.git):xo(j,e.git)}),e.repository&&(0,W.jsxs)(R,{tone:`violet`,title:j(`git_repository`),children:[(0,W.jsx)(y,{size:9}),j(`git`)]}),e.cut&&(0,W.jsxs)(hs,{tone:`accent`,title:j(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(o,{size:9}),j(`cut`)]}),c&&e.entry.linkTarget&&(0,W.jsxs)(_s,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,W.jsx)(m,{size:9}),(0,W.jsx)(`span`,{children:e.entry.linkTarget})]})]}),g.map(t=>(0,W.jsx)(vs,{children:t.id===`tags`?(0,W.jsx)(ys,{onClick:t=>{t.stopPropagation(),D(e.entry,t.clientX,t.clientY)},title:j(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map((e,t)=>{let n=b?.[e]??`#64748b`;return(0,W.jsx)(bs,{$color:n,$ink:Dt(n),children:e},`${e}:${t}`)}):(0,W.jsx)(xs,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,W.jsx)(Ss,{children:j(`broken`)}):t.id===`modified`?(0,W.jsx)(cn,{value:e.entry.modified}):t.id===`created`?(0,W.jsx)(cn,{value:e.entry.created}):go(t.id,e.entry,_,v,j)},t.id))]})}),Bo=w.span`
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
`,Vo=w.span`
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
`,Ho=w.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Uo=w.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Wo=w.span`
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
`,Go=w(Jt)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Ko=w(Lt)`
    user-select: none;
`,qo=w.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Jo=w.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Yo=w.div`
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
`,Xo=w.button`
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
`,Zo=w.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Qo=w.div`
    flex: none;
`,$o=w.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,es=w.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,ts=w.span`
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
`,ns=w(zt)`
    height: ${io}px;
    margin: 0;
    padding: 0 12px;
    box-sizing: border-box;
    flex-shrink: 0;
`,rs=w.div`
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
`,is=w.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,as=w.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function os(){return(0,W.jsx)(wt,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var ss=w.span`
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
`;function cs(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function ls(e){return`color-mix(in srgb, ${cs(e)} 62%, var(--text-primary))`}function us(e,t){return`color-mix(in srgb, ${cs(e)} ${t}%, transparent)`}function ds({code:e,title:t,mark:n=!1}){let r=n?ms:ps;return(0,W.jsx)(fs,{$mark:n,title:t,children:vo(e).map(t=>(0,W.jsx)(r,{$tone:yo(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var fs=w.span`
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
`,ps=w.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>us(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>us(e,12)};
    color: ${({$tone:e})=>ls(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,ms=w.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>us(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>us(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>ls(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,hs=w(R)`
    opacity: 0.85;
`,gs=w.input`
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
`,_s=w.span`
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
`,vs=w.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,ys=w.button`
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
`,bs=w.span`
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
`,xs=w.span`
    color: var(--text-muted);
    font-size: 11px;
`,Ss=w.span`
    color: #fca5a5;
`,Cs=w.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,ws=w.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Ts=w.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Es=w.p`
    font-size: 13px;
    color: var(--text-muted);
`,Ds=w.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,Os=w.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    ${C}
    width: fit-content;
    max-width: min(560px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 22px 20px;
    border-color: rgba(248, 113, 113, 0.28);
    text-align: center;
    cursor: text;
    user-select: text;
`,ks=w.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,As=w.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,js=w.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`;export{sn as _,za as a,$t as b,ka as c,ea as d,ta as f,cn as g,mn as h,Ga as i,Ta as l,En as m,Ba as n,Ra as o,ji as p,Ja as r,Fa as s,lo as t,oa as u,on as v,Qt as y};