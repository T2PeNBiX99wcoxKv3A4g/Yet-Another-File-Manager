const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-v4XYzPRC.js","assets/three.core-C3sDzZx_.js","assets/BufferGeometryUtils-DAuFGccR.js","assets/OBJLoader-B7gxoXGs.js","assets/MTLLoader-CBDCDgQy.js","assets/STLLoader-VJGOcLBr.js","assets/PLYLoader-BTS0g1S2.js","assets/FBXLoader-G-o_fFED.js","assets/fflate.module-C3Z6NVED.js","assets/ColladaLoader-By3vzv8R.js","assets/TDSLoader-tFEim--C.js","assets/3MFLoader-CkrcvV_q.js","assets/AMFLoader-DqfIET-h.js","assets/USDLoader-CmmrNTtH.js","assets/three.module-DBtdwdAP.js","assets/OrbitControls-n0dh6gXg.js"])))=>i.map(i=>d[i]);
import{At as e,Cn as t,En as n,F as r,St as i,U as a,W as o,_ as s,_n as c,_t as l,bn as u,bt as d,d as f,gn as p,ht as m,i as h,kn as g,n as _,nt as v,ot as y,r as b,s as x,tt as S,u as C,wn as w,yt as T}from"./buttons-Dfz650f-.js";import{F as E,I as D,L as O,M as k,N as A,j,q as ee,r as te,z as M}from"./share-BwOHLDNs.js";import{A as ne,Ct as N,Dt as re,Et as ie,Ot as ae,Tt as oe,U as se,Z as ce,at as le,bt as ue,dt as de,m as fe,n as pe,pt as me,t as he,wt as ge,xt as _e}from"./ConfirmDialog-Btn60Pnf.js";import{A as ve,E as ye,M as be,b as xe,c as Se,d as Ce,i as we,p as Te,s as Ee,w as De,x as Oe,y as ke}from"./dialogs-Br6CQXax.js";import{A as Ae,B as je,E as Me,G as Ne,H as Pe,J as Fe,M as Ie,N as Le,O as Re,Q as ze,S as Be,U as Ve,V as He,m as Ue,n as We,o as Ge,p as Ke,r as qe,rt as Je,z as P}from"./scrollbars-C8Mm-Bs4.js";import{a as Ye,c as Xe,i as Ze,l as Qe,o as $e,r as et,t as tt,u as nt}from"./storage-Dw2S0k7E.js";import{i as rt,l as it,n as at,r as ot,t as st,u as ct}from"./grouping-Bl9rekKp.js";import{_ as lt,c as ut,d as dt,g as ft,h as pt,l as mt,p as ht,r as gt,u as _t}from"./ssh-DV_S1tWn.js";import{i as vt,n as F,r as I,t as yt}from"./dialog-DbCYEBfP.js";import{a as bt,i as xt,n as St,o as Ct}from"./inputs-CT2x_gAu.js";import{i as wt,n as L,o as Tt,t as Et}from"./SelectMenu-Cp3865hu.js";import{n as Dt,o as R,r as Ot}from"./TagPicker-lBZY0Z7Q.js";import{C as kt,E as At,S as jt,T as Mt,_ as z,a as Nt,b as Pt,c as Ft,d as It,f as Lt,g as Rt,h as zt,i as Bt,l as Vt,m as Ht,n as Ut,o as Wt,p as Gt,r as Kt,s as qt,t as Jt,u as Yt,v as Xt,w as B,x as V,y as Zt}from"./EntryTiles-CdoWb2uu.js";import{n as Qt,t as $t}from"./GridSortControls-C6003MPW.js";var H=g(n(),1);async function en(){return u.available?tn((await u.request(`fs.busy`)).entries??[]):{}}function tn(e){let t={};for(let n of e)t[P(n.path)]=n.kind;return t}function nn(e,t){let n=P(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=je(n);if(r===null)return null;n=P(r)}return null}var rn=Date.now(),an=new Set,on=null,sn=()=>{if(Ke()){rn=Date.now();for(let e of an)e()}};Ue(e=>{e&&sn()});function cn(e){return an.add(e),on===null&&(on=window.setInterval(sn,1e3)),()=>{an.delete(e),an.size===0&&on!==null&&(window.clearInterval(on),on=null)}}function ln(){return rn}var U=c();function un({value:e}){let t=(0,H.useSyncExternalStore)(cn,ln);return(0,U.jsx)(U.Fragment,{children:Ie(e,t)})}var dn=Je(),W=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],fn=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],pn=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],mn=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],hn=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function gn({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=p(),a=(0,H.useRef)(null),[o,s]=(0,H.useState)(e),[c,l]=(0,H.useState)(t),[u,d]=(0,H.useState)(`zip`),[f,m]=(0,H.useState)(`5`),[h,g]=(0,H.useState)(`default`),[_,v]=(0,H.useState)(`none`),[y,b]=(0,H.useState)(``),[x,S]=(0,H.useState)(`0`),[C,w]=(0,H.useState)(!1);pe({onCancel:n,initialFocus:a}),(0,H.useEffect)(()=>{a.current?.select()},[]);let T=W.find(e=>e.value===u)??W[0],E=u===`zip`||u===`zipx`,D=_!==`none`,O=E||u===`7z`,k=u===`zip`||u===`7z`,A=async()=>{if(C||!c.trim()||!o||D&&y.length===0)return;w(!0);let e=r({directory:o,name:c.trim(),format:u,level:T.level?Number(f):0,method:E?h:null,encryption:O?_:`none`,password:D?y:void 0,splitSize:k?Number(x):0});n(),await e};return(0,dn.createPortal)((0,U.jsx)(I,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!C&&n()},children:(0,U.jsxs)(_n,{"aria-modal":`true`,role:`dialog`,children:[(0,U.jsx)(vn,{children:i(`compress_to`)}),(0,U.jsxs)(yn,{children:[(0,U.jsx)(bn,{children:i(`archive_name`)}),(0,U.jsx)(xn,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&A()}}),(0,U.jsx)(Sn,{children:T.extension})]}),(0,U.jsxs)(yn,{children:[(0,U.jsx)(bn,{children:i(`format`)}),(0,U.jsx)(Et,{onChange:e=>d(e),options:W.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,U.jsxs)(yn,{children:[(0,U.jsx)(bn,{children:i(`method`)}),(0,U.jsx)(Et,{disabled:!E,onChange:g,options:fn.map(e=>({...e,label:i(e.label)})),value:E?h:`default`,width:236,zIndex:3700})]}),(0,U.jsxs)(yn,{children:[(0,U.jsx)(bn,{children:i(`encryption`)}),(0,U.jsx)(Et,{disabled:!O,onChange:e=>{v(e),e===`none`&&b(``)},options:pn.map(e=>({...e,label:i(e.label)})),value:O?_:`none`,width:236,zIndex:3700})]}),D&&(0,U.jsxs)(yn,{children:[(0,U.jsx)(bn,{children:i(`password`)}),(0,U.jsx)(xn,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,U.jsxs)(yn,{children:[(0,U.jsx)(bn,{children:i(`split_volumes`)}),(0,U.jsx)(Et,{disabled:!k,onChange:S,options:mn.map(e=>({...e,label:i(e.label)})),value:k?x:`0`,width:236,zIndex:3700})]}),(0,U.jsxs)(yn,{children:[(0,U.jsx)(bn,{children:i(`compression_level`)}),(0,U.jsx)(Et,{disabled:!T.level,onChange:m,options:hn.map(e=>({...e,label:i(e.label)})),value:T.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,U.jsxs)(yn,{$stack:!0,children:[(0,U.jsx)(bn,{children:i(`destination`)}),(0,U.jsxs)(Cn,{children:[(0,U.jsx)(wn,{title:o,children:o}),(0,U.jsx)(En,{disabled:C,onClick:()=>void j(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,U.jsxs)(Tn,{children:[(0,U.jsx)(En,{disabled:C,onClick:n,type:`button`,children:i(`cancel`)}),(0,U.jsx)(Dn,{disabled:C||!c.trim()||D&&y.length===0,onClick:()=>void A(),type:`button`,children:i(C?`compressing`:`compress`)})]})]})}),document.body)}var _n=w(F)`
    width: min(490px, 100%);
    padding: 18px;
`,vn=w(vt)`
    margin: 0 0 18px;
`,yn=w.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,bn=w.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,xn=w(xt)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Sn=w.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,Cn=w.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,wn=w.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Tn=w(yt)`
    margin-top: 20px;
`,En=w(x)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,Dn=w(h)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function On({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=p(),[c,l]=(0,H.useState)(t),[u,d]=(0,H.useState)(i??r?.[0]?.value),f=(0,H.useRef)(null);pe({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,H.useEffect)(()=>{f.current?.select()},[]);let m=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,dn.createPortal)((0,U.jsx)(I,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,U.jsxs)(kn,{"aria-modal":`true`,role:`dialog`,children:[(0,U.jsx)(An,{as:`h3`,children:e}),(0,U.jsx)(jn,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:f,value:c}),r&&r.length>0&&(0,U.jsx)(Mn,{children:r.map(e=>(0,U.jsx)(Nn,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,U.jsxs)(Pn,{children:[(0,U.jsx)(b,{onClick:a,type:`button`,children:s(`cancel`)}),(0,U.jsx)(Fn,{disabled:c.trim().length===0,onClick:m,type:`button`,children:n})]})]})}),document.body)}var kn=w(F)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,An=w(vt)`
    margin-bottom: 14px;
    font-size: 13px;
`,jn=w(St)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,Mn=w.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Nn=w.button`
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
`,Pn=w(yt)`
    margin-top: 18px;
`,Fn=w(h)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function In({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=p(),o=(0,H.useRef)(null);return pe({onCancel:r,initialFocus:o}),(0,dn.createPortal)((0,U.jsx)(I,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,U.jsxs)(Rn,{role:`alertdialog`,"aria-modal":`true`,children:[(0,U.jsx)(vt,{children:a(`the_program_is_running`)}),(0,U.jsx)(zn,{children:t}),(0,U.jsx)(Bn,{children:e.map(e=>(0,U.jsx)(Ln,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,U.jsxs)(yt,{children:[(0,U.jsx)(x,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,U.jsx)(_,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Ln({program:e,title:t}){let n=ge(e.path,!1,!0);return(0,U.jsxs)(Vn,{title:e.path,children:[(0,U.jsx)(Hn,{children:n?(0,U.jsx)(Un,{alt:``,src:n}):(0,U.jsx)(Wn,{})}),(0,U.jsxs)(Gn,{children:[(0,U.jsx)(Kn,{children:e.name}),(0,U.jsx)(qn,{children:t})]})]})}var Rn=w(F)`
    width: min(520px, 100%);
`,zn=w.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Bn=w.div`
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
`,Vn=w.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Hn=w.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Un=w.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Wn=w.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Gn=w.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Kn=w.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,qn=w.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;async function Jn(e){return u.available?await u.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function Yn(e){return u.available?await u.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var Xn=4,Zn=1024,Qn=new Map,$n=new Map,G=[],K=0;Ue(()=>{Ke()&&ir()});function er(e,t){return`${t} ${e}`}function tr(e){if(!Qn.has(e))return;let t=Qn.get(e)??null;return Qn.delete(e),Qn.set(e,t),t}function nr(e,t){for(Qn.delete(e),Qn.set(e,t);Qn.size>Zn;){let e=Qn.keys().next().value;if(e===void 0)break;Qn.delete(e)}}function rr(e){return e.error==null?typeof e.text==`string`&&e.text.length>0?{cache:!0,text:e.text}:{cache:!0,text:null}:{cache:!1,text:null}}function ir(){if(Ke())for(;K<Xn&&G.length>0;){let e=0;for(let t=1;t<G.length;t++)G[t].priority<G[e].priority&&(e=t);ar(G.splice(e,1)[0])}}function ar(e){e.started=!0,K+=1,Yn(e.path).then(t=>{let n=rr(t);n.cache&&nr(e.key,n.text),q(e,n.text)},()=>q(e,null))}function q(e,t){if(!e.settled){e.settled=!0,$n.get(e.key)===e&&$n.delete(e.key),--K,ir();for(let n of e.waiters)n(t)}}function or(e){if(e.settled||e.started)return;e.settled=!0,$n.delete(e.key);let t=G.indexOf(e);t>=0&&G.splice(t,1)}function sr(e,t,n,r){let i=tr(e);if(i!==void 0)return r(i),()=>{};let a=$n.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},$n.set(e,a),G.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),ir(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&or(a)},0))}}function J(e,t=0,n=0){let r=e?er(e,t):null,[i,a]=(0,H.useState)(null);if((0,H.useEffect)(()=>{if(!r||!e){a(null);return}let t=tr(r);if(t!==void 0)a({key:r,text:t});else return a(null),sr(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=tr(r);return o===void 0?null:o}function cr(e){return Number.isFinite(e)&&e>0?e:0}function Y(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function lr(e,t){e.volume=t,e.muted=t<=0}function X(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=cr(t);return r>0?Math.min(n,r):n}var ur=.05;function dr(e,t,n,r){let i=cr(r);return e||t&&i>0&&n>=i-ur?`replay`:t?`play`:`pause`}function fr(e,t,n,r){return dr(e,t,n,r)}function pr(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}var mr=`yafm.preview.volume`,hr=`yafm.preview.volume.audible`,gr=null,_r=null,vr=new Set;function yr(){return gr??=Y(Ze(mr,1))}function br(){if(_r===null){let e=yr(),t=e>0?e:Y(Ze(hr,1));_r=t>0?t:1}return _r}function xr(e){let t=Y(e),n=t!==yr();if(t>0&&t!==br()&&(_r=t,$e(hr,t)),n){gr=t,$e(mr,t);for(let e of vr)e()}}function Sr(e){return vr.add(e),()=>{vr.delete(e)}}function Cr(){return(0,H.useSyncExternalStore)(Sr,yr,yr)}function wr(){let e=Cr();return{volume:e,changeVolume:e=>xr(e),toggleMute:()=>xr(e>0?0:br())}}function Tr(e,t,n){let r=Cr(),[i,a]=(0,H.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,H.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{xr(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:br())}}var Er={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function Dr(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var Or=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??Er,this.durationMs=n.durationMs??160,this.level=Dr(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=Dr(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=Dr(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},kr=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new Or(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=Y(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=Y(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),lr(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),lr(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),lr(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||lr(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),lr(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function Ar(e,t,n,r=!0){let i=(0,H.useRef)(null);i.current??=new kr;let a=i.current;return(0,H.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,H.useEffect)(()=>()=>a.dispose(),[a]),a}function jr({size:e=16,...t}){return(0,U.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,U.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,U.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,U.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function Mr({size:e=16,...t}){return(0,U.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,U.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,U.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function Nr(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Z=w.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,Pr=w(Z)`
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
`,Fr=w.button`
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
`,Ir=w.div`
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
`,Lr=w.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Rr=w.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,zr=w.button`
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
`,Br=w.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function Vr({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,U.jsxs)(Br,{"data-media-volume":``,onClick:tt,onKeyUp:tt,onPointerUp:tt,children:[(0,U.jsx)(zr,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,U.jsx)(Mr,{size:15}):(0,U.jsx)(jr,{size:15})}),(0,U.jsx)(bt,{$fill:Ct(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var Hr=w.div`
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
`,Ur=w.span`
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
`;function Wr({src:t,autoplay:n}){let r=p(),i=(0,H.useRef)(null),a=(0,H.useRef)(!1),[o,s]=(0,H.useState)(!1),[c,l]=(0,H.useState)(!1),[u,f]=(0,H.useState)(0),[m,h]=(0,H.useState)(0),[g,_]=(0,H.useState)(!1),{volume:v,changeVolume:y,toggleMute:b}=wr(),x=Ar(i,v,t,!g);(0,H.useEffect)(()=>{a.current=!1,s(!1),l(!1),f(0),h(0),_(!1)},[t]);let S=()=>{let e=i.current;if(!e)return;let t=x.isPausing()?`play`:dr(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(s(!1),x.pause(e)):(t===`replay`&&(e.currentTime=0,h(0)),s(!0),x.play(e,()=>{i.current===e&&s(!1)}))};return g?(0,U.jsxs)(Hr,{children:[(0,U.jsx)(Kr,{"aria-hidden":!0,children:(0,U.jsx)(d,{size:76})}),(0,U.jsx)(Ur,{children:r(`cannot_play_this_format_here`)})]}):(0,U.jsxs)(Gr,{onClick:S,onPointerEnter:()=>l(!0),onPointerLeave:()=>l(!1),children:[(0,U.jsx)(`audio`,{autoPlay:n,onCanPlay:e=>{if(!n||a.current)return;a.current=!0;let t=e.currentTarget;s(!0),x.play(t,()=>{i.current===t&&s(!1)})},onDurationChange:e=>f(cr(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;x.handleEnded(t),s(!1),h(cr(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(s(!1),_(!0))},onLoadedMetadata:e=>{f(cr(e.currentTarget.duration)),h(e.currentTarget.currentTime)},onPause:e=>{x.handlePause(e.currentTarget),s(!1)},onPlay:e=>{x.handlePlay(e.currentTarget),s(!0)},onSeeked:e=>{h(e.currentTarget.currentTime),s(!e.currentTarget.paused&&!x.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||h(e.currentTarget.currentTime)},preload:`metadata`,ref:i,src:t},t),(0,U.jsx)(Kr,{"aria-hidden":!0,children:(0,U.jsx)(d,{size:76})}),!o&&(0,U.jsx)(Fr,{$play:!0,$visible:!0,"aria-label":r(`play`),onClick:e=>{e.stopPropagation(),S()},title:r(`play`),type:`button`,children:(0,U.jsx)(e,{size:28})}),(0,U.jsxs)(Ir,{$visible:c,onClick:e=>e.stopPropagation(),children:[(0,U.jsxs)(Lr,{children:[(0,U.jsx)(`span`,{children:Nr(m)}),(0,U.jsx)(`span`,{children:Nr(u)})]}),(0,U.jsxs)(Rr,{children:[(0,U.jsx)(bt,{$fill:Ct(m,0,u),"aria-label":r(`seek`),max:u,min:0,onChange:e=>{let t=i.current;if(!t)return;let n=X(Number(e.target.value),cr(t.duration));t.currentTime=n,h(n)},step:.1,type:`range`,value:Math.min(m,u)}),(0,U.jsx)(Vr,{muteLabel:r(`mute`),onToggleMute:b,onVolumeChange:y,unmuteLabel:r(`unmute`),volume:v,volumeLabel:r(`volume`)})]})]})]})}var Gr=w(Z)`
    cursor: pointer;
`,Kr=w.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,qr=960,Jr=540;function Yr({path:t,poster:n,videoAudio:r,videoAutoplay:i}){let a=p(),[o,s]=(0,H.useState)(`connecting`),[c,l]=(0,H.useState)(!1),[u,d]=(0,H.useState)(!1),[f,m]=(0,H.useState)(0),[h,g]=(0,H.useState)(0),[_,v]=(0,H.useState)(null),[y,b]=(0,H.useState)(null),{volume:x,changeVolume:C,toggleMute:w}=Tr(r,i,t),T=(0,H.useRef)(null),E=(0,H.useRef)(null),D=(0,H.useRef)(null),O=(0,H.useRef)(null),k=(0,H.useRef)(y),A=(0,H.useRef)(0),j=(0,H.useRef)(i),ee=(0,H.useRef)(o),te=(0,H.useRef)(!1),M=(0,H.useRef)(!1),N=(0,H.useRef)(!1),re=(0,H.useRef)(!1),ie=(0,H.useRef)(!0),ae=(0,H.useRef)(0);k.current=y,j.current=i,ee.current=o;let oe=e=>{let t=k.current?.key;l(!0);let n=()=>{k.current?.key===t&&E.current===e&&(N.current=!1,l(!1))};try{e.play().catch(n)}catch{n()}},ce=()=>{te.current||(te.current=!0,N.current=!1,re.current=!1,l(!1),s(`error`))},le=(e,n)=>{let r=O.current;if(!r)return;let i=A.current,a=X(e,i);if(i>0&&a>=i){M.current=!0,N.current=!1,re.current=!1,E.current?.pause(),l(!1),g(i);return}let o=pr(a*1e3,i*1e3);D.current=null,v(null),M.current=!1,re.current=!1,N.current=n,l(n),g(a),b({key:++ae.current,url:se(r,t,o,qr,Jr),offsetSeconds:o/1e3})};(0,H.useEffect)(()=>{let e=!0;return s(`connecting`),l(!1),d(!1),m(0),g(0),v(null),b(null),te.current=!1,D.current=null,M.current=!1,N.current=!1,re.current=!1,ie.current=!0,O.current=null,A.current=0,k.current=null,(async()=>{let n=await ne();if(!e)return;if(!n){ce();return}let r=await fe(n,t);if(!e)return;if(!r){ce();return}O.current=n;let i=cr(r.durationMs/1e3);A.current=i,m(i),b({key:++ae.current,url:se(n,t,0,qr,Jr),offsetSeconds:0})})(),()=>{e=!1}},[t]),(0,H.useEffect)(()=>Ue(e=>{let t=E.current;t&&(e?re.current&&(re.current=!1,!M.current&&ee.current===`ready`&&t.paused&&oe(t)):t.paused||(re.current=!0,t.pause()))}),[]),(0,H.useEffect)(()=>{let e=E.current;e&&lr(e,x)},[x,y?.key]);let ue=()=>{if(o!==`ready`)return;let e=E.current;if(!e)return;let t=k.current?.offsetSeconds??0,n=fr(M.current,e.paused,t+e.currentTime,A.current);n===`replay`?le(0,!0):n===`pause`?(N.current=!1,re.current=!1,e.pause(),l(!1)):oe(e)},de=(e,t)=>{if(e!==E.current||k.current?.key!==t.key)return;if(A.current<=0){let t=cr(e.duration);t>0&&(A.current=t,m(t))}s(`ready`),g(t.offsetSeconds);let n=ie.current;ie.current=!1;let r=(n?j.current:N.current)&&Ke();N.current=!1,r&&oe(e)},pe=e=>{e===E.current&&(M.current=!0,N.current=!1,re.current=!1,l(!1),g(A.current))},me=e=>{let t=X(e,A.current);D.current=t,v(t)},he=()=>{let e=D.current;e!==null&&(D.current=null,v(null),le(e,(c||N.current)&&!M.current))},ge=e=>{e===E.current&&e.error?.code!==1&&ce()};return o===`error`?(0,U.jsxs)(Hr,{children:[n?(0,U.jsx)(`img`,{alt:``,src:n}):(0,U.jsx)(S,{size:64}),(0,U.jsx)(Ur,{children:a(`cannot_play_this_format_here`)})]}):(0,U.jsxs)(Pr,{onClick:ue,onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),ref:T,children:[o!==`ready`&&(n?(0,U.jsx)(Hr,{children:(0,U.jsx)(`img`,{alt:``,src:n})}):(0,U.jsx)(S,{size:64})),y&&(0,U.jsx)(`video`,{controls:!1,onDurationChange:e=>{if(A.current>0)return;let t=cr(e.currentTarget.duration);t>0&&(A.current=t,m(t))},onEnded:e=>pe(e.currentTarget),onError:e=>ge(e.currentTarget),onLoadedMetadata:e=>de(e.currentTarget,y),onPause:e=>{e.currentTarget===E.current&&!M.current&&l(!1)},onPlay:e=>{e.currentTarget===E.current&&l(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==E.current||M.current)return;let n=A.current,r=y.offsetSeconds+t.currentTime;g(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:n??void 0,preload:`auto`,ref:E,src:y.url},y.key),o===`connecting`&&(0,U.jsx)(Ur,{children:a(`loading`)}),o===`ready`&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Fr,{$play:!0,$visible:!c,"aria-label":a(`play`),onClick:e=>{e.stopPropagation(),ue()},title:a(`play`),type:`button`,children:(0,U.jsx)(e,{size:28})}),(0,U.jsxs)(Ir,{$visible:u,onClick:e=>e.stopPropagation(),children:[(0,U.jsxs)(Lr,{children:[(0,U.jsx)(`span`,{children:Nr(h)}),(0,U.jsx)(`span`,{children:Nr(f)})]}),(0,U.jsxs)(Rr,{children:[(0,U.jsx)(bt,{$fill:Ct(_??h,0,f||0),"aria-label":a(`seek`),max:f||0,min:0,onBlur:he,onChange:e=>me(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&he()},onPointerCancel:he,onPointerUp:he,step:.1,type:`range`,value:Math.min(_??h,f||0)}),(0,U.jsx)(Vr,{muteLabel:a(`mute`),onToggleMute:w,onVolumeChange:C,unmuteLabel:a(`unmute`),volume:x,volumeLabel:a(`volume`)})]})]})]})]})}function Xr(e){return e.replace(/\/+$/,``)}function Zr(e,t,n){return`${Xr(e)}/model?path=${encodeURIComponent(t)}`+(n?`&format=${n}`:``)}function Qr(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e&&e!==`.`&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function $r(e,t,n){return`${Xr(e)}/model?path=${encodeURIComponent(t)}&resource=${encodeURIComponent(Qr(n))}`}function ei(e,t,n){if(!n||/^(?:data|blob):/i.test(n))return n;let r=Xr(e),i=r?`${r}/`:``,a=n=>{if(n===`model`||n.startsWith(`model?`)||n.startsWith(`model/`))return null;let r=n.split(/[?#]/,1)[0];if(!r)return null;let i=Qr(r);return i?$r(e,t,i):null};if(/^[a-z][a-z0-9+.-]*:/i.test(n)||n.startsWith(`//`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return n}if(n.startsWith(`/`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return!r&&!n.startsWith(`/model?`)&&!n.startsWith(`/data/`)?a(n.slice(1))??n:n}return $r(e,t,n)}function ti(e){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0}function ni(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return{format:typeof t.format==`string`?t.format:``,meshes:ti(t.meshes),vertices:ti(t.vertices),triangles:ti(t.triangles),materials:ti(t.materials),animations:ti(t.animations),width:ti(t.width),height:ti(t.height),depth:ti(t.depth)}}async function ri(e,t){try{let n=await fetch(`${Xr(e)}/modelinfo?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?ni(await n.json()):null}catch{return null}}async function ii(e){try{return await ri(await ue(),e)}catch{return null}}function ai(e){let t=new Set;e.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let r=n.material;Array.isArray(r)?r.forEach(e=>t.add(e)):r&&t.add(r)});for(let e of t){for(let t of Object.values(e)){let e=t;e&&typeof e==`object`&&e.isTexture&&e.dispose()}e.dispose()}}function oi(e,t=!1){return new e.MeshStandardMaterial({color:t?0xffffff:0xaab8c8,metalness:.22,roughness:.58,vertexColors:t,side:e.DoubleSide})}function si(e,t){if(!t)return e;let n=e,r=n.parse;return n.parse=function(...e){return t(),r.apply(this,e)},e}async function Q(e,t,n,r,i,a,o={}){let{onProgress:s,onParseStart:c}=o;switch(t){case`.glb`:case`.gltf`:case`.vrm`:case`.blend`:{let{GLTFLoader:e}=await R(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-v4XYzPRC.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]));return(await si(new e(n),c).loadAsync(a,s)).scene}case`.obj`:{let{OBJLoader:e}=await R(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-B7gxoXGs.js`);return{OBJLoader:e}},__vite__mapDeps([3,1])),t=si(new e(n),c),o=`${Be(i).replace(/\.[^.]+$/,``)}.mtl`;try{let{MTLLoader:e}=await R(async()=>{let{MTLLoader:e}=await import(`./MTLLoader-CBDCDgQy.js`);return{MTLLoader:e}},__vite__mapDeps([4,1])),a=await new e(n).loadAsync($r(r,i,o));a.preload(),t.setMaterials(a)}catch{}return await t.loadAsync(a,s)}case`.stl`:{let{STLLoader:t}=await R(async()=>{let{STLLoader:e}=await import(`./STLLoader-VJGOcLBr.js`);return{STLLoader:e}},__vite__mapDeps([5,1])),r=await si(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,oi(e))}case`.ply`:{let{PLYLoader:t}=await R(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-BTS0g1S2.js`);return{PLYLoader:e}},__vite__mapDeps([6,1])),r=await si(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,oi(e,!!r.attributes.color))}case`.fbx`:{let{FBXLoader:e}=await R(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-G-o_fFED.js`);return{FBXLoader:e}},__vite__mapDeps([7,1,8]));return await si(new e(n),c).loadAsync(a,s)}case`.dae`:{let{ColladaLoader:e}=await R(async()=>{let{ColladaLoader:e}=await import(`./ColladaLoader-By3vzv8R.js`);return{ColladaLoader:e}},__vite__mapDeps([9,1])),t=await si(new e(n),c).loadAsync(a,s);if(!t?.scene)throw Error(`The COLLADA file has no scene`);return t.scene}case`.3ds`:{let{TDSLoader:e}=await R(async()=>{let{TDSLoader:e}=await import(`./TDSLoader-tFEim--C.js`);return{TDSLoader:e}},__vite__mapDeps([10,1]));return await si(new e(n),c).loadAsync(a,s)}case`.3mf`:{let{ThreeMFLoader:e}=await R(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-CkrcvV_q.js`);return{ThreeMFLoader:e}},__vite__mapDeps([11,1,8,2]));return await si(new e(n),c).loadAsync(a,s)}case`.amf`:{let{AMFLoader:e}=await R(async()=>{let{AMFLoader:e}=await import(`./AMFLoader-DqfIET-h.js`);return{AMFLoader:e}},__vite__mapDeps([12,1,8]));return await si(new e(n),c).loadAsync(a,s)}case`.usdz`:{let{USDLoader:e}=await R(async()=>{let{USDLoader:e}=await import(`./USDLoader-CmmrNTtH.js`);return{USDLoader:e}},__vite__mapDeps([13,1,8]));return await si(new e(n),c).loadAsync(a,s)}default:throw Error(`No 3D loader for ${t||`this format`}`)}}var ci={position:`absolute`,inset:0};function li({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s}){let c=(0,H.useRef)(null);return(0,H.useEffect)(()=>{let r=!1,l=!1,u=()=>{};a({stage:`download`,loaded:0,total:0});let d=()=>{r||(t.current=null,s())};return(async()=>{try{let s=await ue(),f=Zr(s,n,i?`glb`:void 0);if(r)return;let p=e.current,m=c.current;if(!p||!m)return;let h=await R(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),{OrbitControls:g}=await R(async()=>{let{OrbitControls:e}=await import(`./OrbitControls-n0dh6gXg.js`);return{OrbitControls:e}},__vite__mapDeps([15,1]));if(r)return;let _;try{_=new h.WebGLRenderer({canvas:m,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{d();return}_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.outputColorSpace=h.SRGBColorSpace,_.toneMapping=h.ACESFilmicToneMapping,_.toneMappingExposure=1.05,_.setClearColor(0,0),_.setSize(Math.max(1,p.clientWidth),Math.max(1,p.clientHeight),!1);let v=new h.Scene,y=new h.PerspectiveCamera(38,1,.01,1e3),b=new h.HemisphereLight(0xffffff,3489874,1.6),x=new h.DirectionalLight(0xffffff,2.4);x.position.set(4,6,5);let S=new h.DirectionalLight(0xa9c6ff,.9);S.position.set(-5,-2,-4),v.add(b,x,S);let C=new g(y,m);C.enableDamping=!0,C.dampingFactor=.08,C.enablePan=!1,C.rotateSpeed=.85,C.zoomSpeed=.9,C.touches.ONE=h.TOUCH.ROTATE,C.touches.TWO=h.TOUCH.DOLLY_ROTATE;let w=null,T=null,E=0,D=!1,O=!1,k=new h.Vector3(0,0,5),A=()=>{if(E=0,r||l)return;let e=C.update();_.render(v,y),(D||e)&&j()},j=()=>{r||l||E!==0||(E=requestAnimationFrame(A))},ee=()=>{D=!0,j()},te=()=>{D=!1,j()},M=()=>{y.position.copy(k),C.target.set(0,0,0),C.update(),j()},ne=e=>{let t=new h.Box3().setFromObject(e);if(t.isEmpty())throw Error(`The model has no visible geometry`);let n=t.getSize(new h.Vector3),r=t.getCenter(new h.Vector3);e.position.sub(r);let i=Math.max(n.length()/2,Math.max(n.x,n.y,n.z)*.5,1e-4),a=Math.max(1,p.clientWidth)/Math.max(1,p.clientHeight),o=h.MathUtils.degToRad(y.fov/2),s=i/Math.sin(o)*(a<1?1/a:1)*1.18;y.aspect=a,y.near=Math.max(s/2e3,i*5e-4,1e-4),y.far=s+i*12,y.updateProjectionMatrix(),k.set(1,.68,1).normalize().multiplyScalar(s),y.position.copy(k),y.lookAt(0,0,0),C.target.set(0,0,0),C.minDistance=i*.05,C.maxDistance=s*12,C.update(),O=!0,j()},N=()=>{let e=Math.max(1,p.clientWidth),t=Math.max(1,p.clientHeight);_.setSize(e,t,!1),O&&(y.aspect=e/t,y.updateProjectionMatrix(),j())},re=e=>{e.preventDefault(),d(),u()};u=()=>{l||(l=!0,E!==0&&cancelAnimationFrame(E),E=0,T?.disconnect(),T=null,m.removeEventListener(`webglcontextlost`,re),C.removeEventListener(`change`,j),C.removeEventListener(`start`,ee),C.removeEventListener(`end`,te),C.dispose(),w&&=(v.remove(w),ai(w),null),_.dispose())},T=new ResizeObserver(N),T.observe(p),m.addEventListener(`webglcontextlost`,re),C.addEventListener(`change`,j),C.addEventListener(`start`,ee),C.addEventListener(`end`,te),t.current=M;let ie=new h.LoadingManager;ie.setURLModifier(e=>ei(s,n,e));let ae=await Q(h,Me(n),ie,s,n,f,{onProgress:e=>a({stage:`download`,loaded:Number(e.loaded)||0,total:Number(e.total)||0}),onParseStart:()=>a({stage:`parse`,loaded:0,total:0})});if(r){ai(ae);return}let oe=oi(h),se=!1;if(ae.traverse(e=>{if(!e.isMesh)return;let t=e;t.material&&(!Array.isArray(t.material)||t.material.length>0)||(t.material=oe,se=!0)}),se||oe.dispose(),v.add(ae),w=ae,ne(ae),r)return;o(),j()}catch{u(),d()}})(),()=>{r=!0,t.current=null,u()}},[n,r,i,e,t,a,o,s]),(0,U.jsx)(`div`,{style:ci,children:(0,U.jsx)(`canvas`,{"aria-label":`3D model preview`,ref:c})})}function ui(e){return e.stage!==`download`||e.total<=0?null:Math.round(Math.min(Math.max(e.loaded/e.total,0),1)*100)}var di={position:`absolute`,inset:0};function fi({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s,onUnsupported:c}){let l=(0,H.useRef)(null);return(0,H.useEffect)(()=>{let r=!1,u=!1,d=null,f=null,p=null,m=null,h=null,g=null,_=null,v=null,y=!1,b=!1,x=0,S=!1,C=[0,0,5],w=[0,0,0],T=null;function E(){u||(u=!0,r=!0,x!==0&&cancelAnimationFrame(x),x=0,p?.disconnect(),p=null,g&&=(g(),null),m=null,h=null,d&&=(d.onmessage=null,d.onerror=null,d.onmessageerror=null,d.terminate(),null),f?.remove(),f=null,t.current===T&&(t.current=null),T=null)}function D(){if(r||y||!v||!_||!f)return;y=!0;let n=v,{THREE:i,OrbitControls:a}=_,o=e.current,s=Math.max(1,o?.clientWidth??1),c=Math.max(1,o?.clientHeight??1),l=new i.PerspectiveCamera(n.fov,s/c,n.near,n.far);l.position.fromArray(n.position),l.lookAt(new i.Vector3().fromArray(n.target)),h=l;let u=new a(l,f);u.enableDamping=!0,u.dampingFactor=.08,u.enablePan=!1,u.rotateSpeed=.85,u.zoomSpeed=.9,u.touches.ONE=i.TOUCH.ROTATE,u.touches.TWO=i.TOUCH.DOLLY_ROTATE,u.minDistance=n.minDistance,u.maxDistance=n.maxDistance,u.target.fromArray(n.target),u.update(),m=u,C=n.position,w=n.target;function p(){h&&!r&&d?.postMessage({type:`camera`,position:[h.position.x,h.position.y,h.position.z],quaternion:[h.quaternion.x,h.quaternion.y,h.quaternion.z,h.quaternion.w]})}function b(){r||x!==0||(x=requestAnimationFrame(E))}function E(){if(x=0,r||!m)return;let e=m.update();p(),(S||e)&&b()}let D=()=>{S=!0,b()},O=()=>{S=!1,b()};u.addEventListener(`change`,b),u.addEventListener(`start`,D),u.addEventListener(`end`,O),g=()=>{u.removeEventListener(`change`,b),u.removeEventListener(`start`,D),u.removeEventListener(`end`,O),u.dispose()},T=()=>{h&&m&&(h.position.fromArray(C),m.target.fromArray(w),m.update(),b())},t.current=T,p()}function O(e){if(r)return;b=!0;let t=e.data;switch(t.type){case`progress`:a(t.progress);break;case`fit`:v=t.fit,D();break;case`ready`:o();break;case`failed`:s(),E();break;case`unsupported`:c(),E()}}function k(){r||(b?s():c(),E())}return(async()=>{try{let t=await ue();if(r)return;let a=e.current,o=l.current;if(!a||!o)return;let s=document.createElement(`canvas`);if(s.setAttribute(`aria-label`,`3D model preview`),o.appendChild(s),f=s,typeof s.transferControlToOffscreen!=`function`){c(),E();return}let u=s.transferControlToOffscreen();d=new Worker(new URL(`/assets/Viewer.worker-CnckGmwV.js`,``+import.meta.url),{type:`module`}),d.onmessage=O,d.onerror=k,d.onmessageerror=k,d.postMessage({type:`init`,canvas:u,base:t,path:n,isBlend:i,width:Math.max(1,a.clientWidth),height:Math.max(1,a.clientHeight),dpr:Math.min(window.devicePixelRatio||1,2)},[u]),p=new ResizeObserver(()=>{if(r)return;let e=Math.max(1,a.clientWidth),t=Math.max(1,a.clientHeight);d?.postMessage({type:`resize`,width:e,height:t,dpr:Math.min(window.devicePixelRatio||1,2)}),h&&(h.aspect=e/t,h.updateProjectionMatrix())}),p.observe(a);let[m,g]=await Promise.all([R(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),R(()=>import(`./OrbitControls-n0dh6gXg.js`),__vite__mapDeps([15,1]))]);if(r)return;_={THREE:m,OrbitControls:g.OrbitControls},D()}catch{k()}})(),E},[n,r,i,e,t,a,o,s,c]),(0,U.jsx)(`div`,{ref:l,style:di})}function pi(){return typeof Worker<`u`&&typeof OffscreenCanvas<`u`&&typeof HTMLCanvasElement<`u`&&`transferControlToOffscreen`in HTMLCanvasElement.prototype}function mi(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e))}function hi(e){return(e>=100?e.toFixed(0):e>=1?e.toFixed(3):e.toPrecision(2)).replace(/\.?0+(?=$|e)/,``)}function gi(e){let t=[];return e.format&&t.push(e.format.toUpperCase()),e.triangles>0?t.push(`${mi(e.triangles)} tris`):e.vertices>0&&t.push(`${mi(e.vertices)} verts`),e.meshes===1?t.push(`1 mesh`):e.meshes>1&&t.push(`${e.meshes} meshes`),e.materials>0&&t.push(`${e.materials} mat${e.materials===1?``:`s`}`),(e.width>0||e.height>0||e.depth>0)&&t.push(`${hi(e.width)} × ${hi(e.height)} × ${hi(e.depth)}`),t}function _i({path:e,poster:t,version:n=0,className:r}){let i=p(),a=Me(e)===`.blend`,o=(0,H.useRef)(null),s=(0,H.useRef)(null),[c,l]=(0,H.useState)(()=>pi()?`worker`:`local`),[u,d]=(0,H.useState)(!1),[f,m]=(0,H.useState)(!1),[h,g]=(0,H.useState)({stage:`download`,loaded:0,total:0}),[_,v]=(0,H.useState)(null);(0,H.useEffect)(()=>{let t=!0;return v(null),ii(e).then(e=>{t&&v(e)}),()=>{t=!1}},[e,n]),(0,H.useEffect)(()=>{d(!1),m(!1),g({stage:`download`,loaded:0,total:0}),s.current=null},[e,n,a,c]);let y=(0,H.useCallback)(e=>g(e),[]),b=(0,H.useCallback)(()=>d(!0),[]),x=(0,H.useCallback)(()=>{d(!1),m(!0)},[]),S=(0,H.useCallback)(()=>l(`local`),[]),C=(u||a)&&_?gi(_):[],w=ui(h);return(0,U.jsxs)(yi,{className:r,onDoubleClick:()=>s.current?.(),ref:o,children:[c===`worker`?(0,U.jsx)(fi,{hostRef:o,resetRef:s,path:e,version:n,isBlend:a,onProgress:y,onReady:b,onFailed:x,onUnsupported:S}):(0,U.jsx)(li,{hostRef:o,resetRef:s,path:e,version:n,isBlend:a,onProgress:y,onReady:b,onFailed:x}),!u&&(t?(0,U.jsx)(bi,{alt:``,decoding:`async`,draggable:!1,src:t}):(0,U.jsx)(xi,{$failed:f,children:(0,U.jsx)(T,{size:56})})),!u&&!f&&(0,U.jsxs)(Si,{"aria-label":i(`loading`),"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":w??void 0,role:`progressbar`,children:[(0,U.jsxs)(Ci,{children:[(0,U.jsx)(`span`,{children:i(`loading`)}),w!==null&&(0,U.jsxs)(wi,{children:[w,`%`]})]}),(0,U.jsx)(Ti,{children:w===null?(0,U.jsx)(Di,{}):(0,U.jsx)(Ei,{$percent:w})})]}),C.length>0&&(0,U.jsx)(Oi,{$raised:!u,children:C.map(e=>(0,U.jsx)(`span`,{children:e},e))})]})}var vi=t`
    from {
        transform: translateX(-110%);
    }
    to {
        transform: translateX(310%);
    }
`,yi=w.div`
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
`,bi=w.img`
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
`,xi=w.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed:e})=>e?.55:.45};
    pointer-events: none;
`,Si=w.div`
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
`,Ci=w.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
`,wi=w.span`
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-variant-numeric: tabular-nums;
`,Ti=w.span`
    display: block;
    height: 4px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
`,Ei=w.span`
    display: block;
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    transition: width 120ms linear;
`,Di=w.span`
    display: block;
    width: 34%;
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    animation: ${vi} 1.1s ease-in-out infinite;
`,Oi=w.div`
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
`,ki=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),Ai=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),ji=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function Mi({info:t,width:n,onWidth:r,onWidthCommit:i,open:a=!0,platform:o,videoAudio:s,videoAutoplay:c,selectionNote:l,emptyNote:u}){let d=p(),f=(0,H.useSyncExternalStore)(le,ce,ce)?.previewAudioAutoplay??!1,[m,h]=(0,H.useState)(null),[g,_]=(0,H.useState)(!1),y=o===`windows`||o===`linux`,[b,x]=(0,H.useState)(!1),[C,w]=(0,H.useState)(!1),[T,E]=(0,H.useState)(0),[D,O]=(0,H.useState)(0),[j,ee]=(0,H.useState)(null),[te,M]=(0,H.useState)(!1),ne=(0,H.useRef)(null),oe=(0,H.useRef)(null),se=(0,H.useRef)(null),ue=(0,H.useRef)(null),de=(0,H.useRef)(r);de.current=r;let fe=(0,H.useRef)(i);fe.current=i;let[pe,me]=(0,H.useState)(()=>{let e=Ze(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,H.useEffect)(()=>()=>{se.current?.frame&&cancelAnimationFrame(se.current.frame),ue.current?.frame&&cancelAnimationFrame(ue.current.frame),se.current=null,ue.current=null},[]);let he=a?t?.path??null:null,_e=he&&!Fe(he)?he:null,ve=N(_e),ye=_e?Le(_e)?ve:_e:null,be=t?Ni(t.name):``,xe=!!t&&!t.isDirectory&&ki.has(be),Se=!!t&&!t.isDirectory&&Ai.has(be),Ce=!!t&&!t.isDirectory&&ji.has(be),we=!!t&&!t.isDirectory&&ct(t.name)===`model`,Te=!!t&&!t.isDirectory&&be===`pdf`,Ee=!!t&&!t.isDirectory&&!xe&&!Se&&!Ce&&!we&&!Te,De=j?.path===ye?j.preview:null,Oe=De?.text!=null,ke=ae(xe?ye:null,512,t?.modified??0),Ae=ae(Ce?ye:null,1024,t?.modified??0),je=ae(we?ye:null,1024,t?.modified??0),Me=ie(xe||Se?ye:null,t?.modified??0,be),Ne=re(Te?ye:null,t?.modified??0),Pe=ge(!xe&&!Se&&!Ce&&!we&&!Te&&!Oe?ye:null,t?.isDirectory??!1,!0),Ie=Math.max(40,Math.min(pe-56,160)),{volume:Re,changeVolume:ze,toggleMute:Be}=Tr(s,c,Me),Ve=Ar(ne,Re,Me,!!(xe&&Me&&!g&&m!==Me));if((0,H.useEffect)(()=>{h(null),_(!1),x(!1),w(!1),E(0),O(0)},[Me]),(0,H.useEffect)(()=>{h(null),_(!1),M(!1)},[he,s,o]),(0,H.useEffect)(()=>{if(!ye||!Ee){ee(null);return}let e=!0;return ee(null),Jn(ye).then(t=>{e&&ee({path:ye,preview:t})},()=>{e&&ee({path:ye,preview:{text:null,truncated:!1,error:d(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[ye,Ee]),!t&&!u)return null;let He=()=>{r(320),i?.(320)},Ue=e=>{let t=oe.current?.getBoundingClientRect().width??n;se.current={x:e.clientX,width:t,latest:t,applied:t,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},We=e=>{let t=se.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,de.current(t.latest))})))},Ge=e=>{let t=se.current;se.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,de.current(t.latest)),t.moved&&fe.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},Ke=e=>{ue.current={y:e.clientY,height:pe,latest:pe,applied:pe,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},qe=e=>{let t=ue.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,me(t.latest))})))},Je=e=>{let t=ue.current;ue.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,me(t.latest)),t.moved&&$e(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!t)return(0,U.jsxs)(Pi,{$open:a,children:[a&&(0,U.jsx)(Fi,{onPointerDown:Ue,onPointerMove:We,onPointerUp:Ge,onDoubleClick:He,title:d(`drag_to_resize_double_click_to_reset`)}),(0,U.jsx)(Ii,{$open:a,ref:oe,style:{width:a?n:0},children:(0,U.jsxs)(Li,{children:[(0,U.jsx)(v,{size:56}),(0,U.jsx)(`span`,{children:u})]})})]});let P=()=>{let e=ne.current;if(!e)return;let t=Ve.isPausing()?`play`:fr(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(x(!1),Ve.pause(e)):(t===`replay`&&(e.currentTime=0,O(0)),x(!0),Ve.play(e,()=>{ne.current===e&&x(!1)}))};return(0,U.jsxs)(Pi,{$open:a,children:[a&&(0,U.jsx)(Fi,{onPointerDown:Ue,onPointerMove:We,onPointerUp:Ge,onDoubleClick:He,title:d(`drag_to_resize_double_click_to_reset`)}),(0,U.jsxs)(Ii,{$open:a,ref:oe,style:{width:a?n:0},children:[(0,U.jsx)(Ri,{style:{height:pe},children:xe?Me?g?ke?(0,U.jsx)(`img`,{alt:``,src:ke}):(0,U.jsx)(S,{size:64}):m===Me?(0,U.jsx)(Yr,{path:ye,poster:ke,videoAudio:s,videoAutoplay:c},Me):(0,U.jsxs)(Pr,{onPointerEnter:()=>w(!0),onPointerLeave:()=>w(!1),children:[(0,U.jsx)(`video`,{autoPlay:c,controls:!1,onClick:P,onDurationChange:e=>E(cr(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Ve.handleEnded(t),x(!1),O(cr(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Ve.handleEnded(e.currentTarget),x(!1),y?h(Me):_(!0))},onLoadedMetadata:e=>{E(cr(e.currentTarget.duration)),O(e.currentTarget.currentTime)},onPause:e=>{Ve.handlePause(e.currentTarget),x(!1)},onPlay:e=>{Ve.handlePlay(e.currentTarget),x(!0)},onSeeked:e=>{O(e.currentTarget.currentTime),x(!e.currentTarget.paused&&!Ve.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||O(e.currentTarget.currentTime)},playsInline:!0,poster:ke??void 0,preload:`metadata`,ref:ne,src:Me},Me),(0,U.jsx)(Fr,{$play:!0,$visible:!b,onClick:P,title:d(`play`),type:`button`,children:(0,U.jsx)(e,{size:28})}),(0,U.jsxs)(Ir,{$visible:C,onClick:e=>e.stopPropagation(),children:[(0,U.jsxs)(Lr,{children:[(0,U.jsx)(`span`,{children:Nr(D)}),(0,U.jsx)(`span`,{children:Nr(T)})]}),(0,U.jsxs)(Rr,{children:[(0,U.jsx)(bt,{$fill:Ct(D,0,T||0),"aria-label":d(`seek`),max:T||0,min:0,onChange:e=>{let t=ne.current;if(!t)return;let n=X(Number(e.target.value),cr(t.duration));t.currentTime=n,O(n)},step:.1,type:`range`,value:Math.min(D,T||0)}),(0,U.jsx)(Vr,{muteLabel:d(`mute`),onToggleMute:Be,onVolumeChange:ze,unmuteLabel:d(`unmute`),volume:Re,volumeLabel:d(`volume`)})]})]})]}):ke?(0,U.jsx)(`img`,{alt:``,src:ke}):(0,U.jsx)(S,{size:64}):Se?Me?(0,U.jsx)(Wr,{autoplay:f,src:Me}):(0,U.jsx)(S,{size:64}):we?ye?(0,U.jsx)(_i,{path:ye,poster:je,version:t.modified},ye):(0,U.jsx)(k,{name:A(t.name),size:Ie}):Ce&&Ae?(0,U.jsx)(zi,{children:(0,U.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:Ae})}):Te&&Ne&&!te?(0,U.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>M(!0),src:Ne}):Te?(0,U.jsx)(S,{size:64}):Ee&&De?.text!=null?(0,U.jsxs)(Vi,{children:[(0,U.jsx)($,{children:De.text}),De.truncated&&(0,U.jsx)(Hi,{children:d(`showing_the_first_256_kb`)})]}):Pe?(0,U.jsx)(`img`,{alt:``,height:Ie,src:Pe,width:Ie}):t.isDirectory?(0,U.jsx)(v,{size:Ie}):(0,U.jsx)(k,{name:A(t.name),size:Ie})}),(0,U.jsx)(Bi,{onDoubleClick:()=>{me(210),$e(`yafm.preview.media.height`,210)},onPointerDown:Ke,onPointerMove:qe,onPointerUp:Je,title:d(`drag_to_resize_double_click_to_reset`)}),(0,U.jsxs)(Ui,{children:[(0,U.jsx)(Wi,{title:t.path,children:t.name}),l&&(0,U.jsx)(Gi,{children:l}),(0,U.jsx)(Ki,{children:t.fields.map(e=>(0,U.jsxs)(qi,{children:[(0,U.jsx)(Ji,{children:e.label}),(0,U.jsx)(Yi,{title:e.value,children:e.time===void 0?e.value:(0,U.jsx)(un,{value:e.time})})]},e.label))})]})]})]})}function Ni(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var Pi=w.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Fi=w.div`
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
`,Ii=w.aside`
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
`,Li=w.div`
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
`,Ri=w.div`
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
`,zi=w.div`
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
`,Bi=w.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Vi=w.div`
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
`,$=w.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Hi=w.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Ui=w.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Wi=w.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Gi=w.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Ki=w.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,qi=w.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Ji=w.span`
    color: var(--text-muted);
`,Yi=w.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Xi=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function Zi(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||Xi.has(e.slice(t+1).toLowerCase())}function Qi(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}var $i=`application/x-yafm-paths`,ea=[$i,`text/uri-list`];function ta(e){return e?.types.some(e=>ea.includes(e.toLowerCase()))??!1}function na(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData($i);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(ia).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var ra=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function ia(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return ra?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function aa(e){let t=Pe(e)===`\\`,n=t?e.replace(/\\/g,`/`):e,r=n.split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`);return/^[a-zA-Z]:/.test(n)?`file:///${r}`:t&&n.startsWith(`//`)?`file:${r}`:`file:///${r.replace(/^\/+/,``)}`}function oa(e,t,n=!0){e.dataTransfer.setData($i,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(aa).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function sa({items:e,clipboardItems:t,clipboardMove:n,visible:o,position:s,currentDirectory:c,onPosition:l,onPositionCommit:u,onAdd:d,onRemove:f,onClear:m,onClose:h,onCopyToClipboard:g,onTransfer:_}){let v=p(),[y,b]=(0,H.useState)(()=>new Set),[x,S]=(0,H.useState)(!1),C=(0,H.useRef)(null),w=(0,H.useRef)(0),T=(0,H.useRef)(null),E=(0,H.useMemo)(()=>e.filter(e=>y.has(e.path)),[e,y]),D=(0,H.useMemo)(()=>t.filter(e=>y.has(e.path)),[t,y]),O=(0,H.useRef)(null);if((0,H.useEffect)(()=>{if(!o)return;let e=(e,t)=>{let n=O.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&ta(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=na(t);n.length!==0&&(t.preventDefault(),d(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[o,d]),(0,H.useEffect)(()=>()=>{w.current!==0&&cancelAnimationFrame(w.current),w.current=0,T.current=null},[]),!o)return null;let k=new Set([...e,...t].map(e=>e.path)),A=k.size>0&&[...k].every(e=>y.has(e)),j=k.size,ee=e=>{b(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},te=()=>{b(A?new Set:k)},M=e=>{C.current={x:e.clientX,y:e.clientY,left:s.x,top:s.y},e.currentTarget.setPointerCapture(e.pointerId),S(!0)},ne=e=>{let t=C.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));T.current={x:n,y:r},w.current===0&&(w.current=requestAnimationFrame(()=>{w.current=0,T.current&&l(T.current)}))},N=e=>{if(C.current){if(C.current=null,w.current!==0&&(cancelAnimationFrame(w.current),w.current=0),T.current){let e=T.current;T.current=null,l(e),u?.(e)}S(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},re=()=>{let e=E.map(e=>e.path);e.length!==0&&(f(e),b(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ie=()=>{let e=E.map(e=>e.path);e.length!==0&&g(e)},ae=()=>{let e=new Map;for(let t of E)e.set(t.path,!0);for(let t of D)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&_(t,c,!0),r.length>0&&_(r,c,!1),b(new Set)},oe=(e,t)=>{let n=y.has(e.path);return(0,U.jsxs)(va,{$checked:n,draggable:!0,onClick:()=>ee(e.path),onDragStart:r=>{oa(r,n&&y.size>0?[...new Set([...E,...D].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,U.jsx)(ya,{$checked:n,onClick:t=>{t.stopPropagation(),ee(e.path)},type:`button`,children:n&&(0,U.jsx)(r,{size:8})}),(0,U.jsx)(ut,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,U.jsxs)(ba,{children:[(0,U.jsx)(xa,{children:e.name}),(0,U.jsx)(Sa,{children:He(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},se=e=>{ta(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,U.jsxs)(ca,{$dragging:x,"data-tray":`true`,ref:O,style:{left:s.x,top:s.y},onDragEnter:se,onDragOver:se,onDrop:e=>{let{paths:t}=na(e);t.length>0&&(e.preventDefault(),d(t))},children:[(0,U.jsxs)(la,{onPointerDown:M,onPointerMove:ne,onPointerUp:N,children:[(0,U.jsxs)(ua,{children:[(0,U.jsx)(i,{size:12}),v(`tray`),(0,U.jsx)(L,{filled:!0,padding:`0 5px`,tone:`count`,children:j})]}),(0,U.jsxs)(da,{onPointerDown:e=>e.stopPropagation(),children:[(0,U.jsx)(fa,{onClick:te,title:v(A?`select_none`:`select_all`),type:`button`,children:v(A?`none`:`all`)}),(0,U.jsx)(fa,{onClick:m,title:v(`remove_everything_from_the_tray`),type:`button`,children:v(`clear`)}),(0,U.jsx)(pa,{onClick:h,title:v(`hide_the_tray`),type:`button`,children:(0,U.jsx)(a,{size:10})})]})]}),(0,U.jsxs)(ma,{children:[(0,U.jsxs)(ga,{children:[v(`in_this_app`),(0,U.jsx)(L,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,U.jsx)(ha,{children:v(`drag_files_or_folders_here`)}),e.map(e=>oe(e,!0)),t.length>0&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(ga,{$clipboard:!0,children:[v(`clipboard`),(0,U.jsx)(L,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,U.jsx)(_a,{children:v(`cut`)})]}),t.map(e=>oe(e,n))]})]}),(0,U.jsxs)(Ca,{children:[(0,U.jsx)(wa,{$plain:!0,disabled:E.length===0,onClick:ie,title:v(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:v(`to_clipboard`)}),(0,U.jsx)(wa,{disabled:y.size===0||!c,onClick:ae,type:`button`,children:v(`move_here`)}),(0,U.jsx)(wa,{$danger:!0,disabled:E.length===0,onClick:re,type:`button`,children:v(`remove`)})]})]})}var ca=w.div`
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
`,la=w.div`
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
`,ua=w.span`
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
`,da=w.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,fa=w.button`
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
`,pa=w.button`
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
`,ma=w.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,ha=w.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,ga=w.div`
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
`,_a=w.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,va=w.div`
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
`,ya=w.button`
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
`,ba=w.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,xa=w.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sa=w.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ca=w.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,wa=w.button`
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
`,Ta=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Ea(e,t){return Qe(e,t)}function Da(e,t){return!!e&&(t===`modified`||t===`created`)}function Oa(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function ka(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:Ta.compare(String(t),String(r));return i?-a:a}function Aa(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function ja(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function Ma(e){return{labels:e.labels,fields:ja(e)}}function Na(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function Pa(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!Ea(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(Da(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=Oa(t,o,n.sort));s.sort((t,r)=>ka(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function Fa(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!Ea(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(Da(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=Oa(t,r,i.sort)}for(let e of l)d[e]=Oa(t,e,i.sort);l.sort((e,t)=>ka(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];ka(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function Ia(e,t){return e.isDirectory?pt(t,e.fullPath,e.name):e.name}function La(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return Ra(a,e,0,e.length,t,n,r,i),a}function Ra(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?pt(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?ht(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function za(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=Ia(e[r],t);return n}function Ba(e,t,n,r,i){for(let a=n;a<r;a++)e.push(Ia(t[a],i))}var Va=1500,Ha=null,Ua=!1,Wa=1,Ga=new Map;function Ka(){return!Ua&&typeof Worker<`u`}function qa(){Ua=!0;let e=Ha;if(Ha=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...Ga.values()];Ga.clear();for(let e of t)e.onFailed()}function Ja(){if(Ha)return Ha;if(Ua||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-DjapFQVB.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=Ga.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(Ga.delete(t.client),n.onFailed()))},e.onerror=()=>qa(),e.onmessageerror=()=>qa(),Ha=e,e}catch{return Ua=!0,null}}function Ya(e,t){if(!Ja())return null;let n=Wa++;Ga.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{Ha?.postMessage(e)}catch{qa()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,Ga.delete(n),Ha)){let e={type:`dispose`,client:n};try{Ha.postMessage(e)}catch{}}}}}var Xa=200,Za=3e3,Qa=new Set,$a={},eo=`yafm.columnWidths`,to=64,no=720,ro=160,io=30,ao=32,oo=[{id:`name`,label:`name`},...qe.filter(e=>e.id!==`linkTarget`).map(e=>({id:e.id,label:e.label}))];function so(e,t){return`${e} ${t}`}function co(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function lo(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=co(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function uo(e,t,n,r,i,a,o=0){let s=Math.max(1,Number.isFinite(a)?a:0),c=Number.isFinite(i)?Math.max(0,Math.floor(i)):0,l=e=>e<=0?0:e<n.length?n[e]:r+(e-n.length)*s,u=l(c),d=Math.max(1,Number.isFinite(t)?t:0),f=Math.min(Math.max(0,Number.isFinite(e)?e:0),Math.max(0,u+Math.max(0,o)-d)),p=e=>{let t=0,n=c;for(;t<n;){let r=t+n>>1;l(r)<e?t=r+1:n=r}return t},m=c===0?0:Math.max(0,p(f)-4);return{top:f,start:m,end:c===0?0:Math.min(c,Math.max(m,p(f+d+s*4)))}}function fo({listing:e,loading:t,error:n,find:i=Xe,view:a,showImages:o,imageStripHeight:s=190,onImageStripHeight:c,onSort:l,showSortControls:u=!1,onSetTags:d,onOpen:f,onOpenFile:m,onSelectEntry:h,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:v=!1,shortcuts:y=O(),enableShortcuts:b=!0,refreshToken:x=0,onRefresh:S,onRename:C,onClipboardChanged:w,cutPaths:T=Qa,onTransfer:k,onAddToTray:A,platform:j,onAddFavorite:ne,onRemoveFavorite:N,favoritePaths:re,onExtractArchive:ie,onExtractArchiveEntries:ae,onOpenAsArchive:oe,onAddToStartMenu:se,onPaste:ce,confirmDelete:le=!1,previewVideoAudio:ue=!1,previewVideoAutoplay:fe=!0,showDetails:pe=!0,onPreviewInfo:ge,onActivate:_e,groupOf:je,onGridScroll:Me,gridFooter:Pe,allowBackgroundMenu:Ie=!0,readOnly:Le=!1,onSelectionChange:He,onSelectionCountChange:Ue,selectionMenuRequest:Ke,selectionMenuId:Je,singleSelect:P=!1,pendingRename:Qe=null,pendingRenameToken:tt=0,selectMatchesToken:ct=0,selectRequest:ut=null,onLoadMore:pt,onLoadRest:mt,onEnsureComplete:vt,busyPaths:F=$a}){let I=p(),yt=lt(),bt=(0,H.useRef)(null),xt=(0,H.useRef)(null),St=(0,H.useRef)(null),Ct=(0,H.useRef)(0),wt=(0,H.useRef)(null),L=(0,H.useRef)(null),Tt=(0,H.useRef)(0),Et=(0,H.useRef)(null),[R,Ot]=(0,H.useState)(()=>({top:0,height:640,path:e?.path??``})),jt=(0,H.useCallback)(()=>{Tt.current!==0&&(cancelAnimationFrame(Tt.current),Tt.current=0),Et.current=null},[]),z=(0,H.useRef)(null),Nt=(0,H.useRef)(e?.path??``);Nt.current=e?.path??``;let Pt=(0,H.useRef)(!1),Ft=(0,H.useRef)(!1),Rt=(0,H.useRef)(null),zt=(0,H.useRef)(null),[Bt,Wt]=(0,H.useState)(null),Kt=Mt(s,c),[Yt,Xt]=(0,H.useState)(Xa),[B,V]=(0,H.useState)(()=>new Set),[Zt,en]=(0,H.useState)(()=>et(eo)??{}),tn=(0,H.useRef)(B),rn=(0,H.useRef)([]);tn.current=B,(0,H.useEffect)(()=>He?.([...B]),[B,He]),(0,H.useEffect)(()=>Ue?.(B.size),[B,Ue]),(0,H.useEffect)(()=>{let e=Ke;if(!e||e.token===sn.current)return;sn.current=e.token;let t=[...tn.current].filter(e=>!nn(F,e));t.length!==0&&(on({x:e.x,y:e.y,paths:t,background:!1}),Te().then(wn,()=>wn(!1)))},[F,Ke]);let[an,on]=(0,H.useState)(null),sn=(0,H.useRef)(0),[cn,ln]=(0,H.useState)(null),[un,dn]=(0,H.useState)(null),[W,fn]=(0,H.useState)(null),[pn,mn]=(0,H.useState)(null),hn=(0,H.useRef)(pn);hn.current=pn;let _n=(0,H.useRef)(0),vn=(0,H.useRef)(_e);vn.current=_e;let[yn,bn]=(0,H.useState)(()=>{let e=Ze(`yafm.preview.width`,320);return e>=220?e:320}),xn=(0,H.useCallback)(e=>{bn(e)},[]),Sn=(0,H.useCallback)(e=>{$e(`yafm.preview.width`,e)},[]),[Cn,wn]=(0,H.useState)(!1),Tn=(0,H.useCallback)((e,t)=>{let n=[...tn.current];n.length!==0&&(on({x:e,y:t,paths:n,background:!1}),Te().then(wn,()=>wn(!1)))},[]);(0,H.useEffect)(()=>{if(Je)return rt(Je,B.size>0?Tn:null),()=>rt(Je,null)},[Je,B,Tn]),(0,H.useEffect)(()=>{V(new Set),mn(null),on(null),z.current=null},[e?.path]),(0,H.useEffect)(()=>{V(new Set),mn(null),z.current=null},[x]);let En=i.query.length>0,Dn=(0,H.useMemo)(()=>qe.filter(e=>a.columns?.includes(e.id)),[a.columns]),kn=a.columns?.includes(`linkTarget`)??!1,An=(0,H.useCallback)(e=>Math.min(no,Math.max(to,Zt[e.id]??e.width)),[Zt]),jn=(0,H.useMemo)(()=>`minmax(160px, 1fr) ${Dn.map(e=>`${An(e)}px`).join(` `)}`.trim(),[Dn,An]),Mn=(0,H.useRef)(null),Nn=(0,H.useRef)(null),Pn=()=>Math.floor(Nn.current?.getBoundingClientRect().width??ro),Fn=e=>{let t=Dn[0];t&&(e.preventDefault(),e.stopPropagation(),Mn.current={left:{id:t.id,start:An(t)},startX:e.clientX,nameStart:Pn()})},Ln=(e,t)=>{let n=Dn[t],r=Dn[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Mn.current={left:{id:n.id,start:An(n)},right:{id:r.id,start:An(r)},startX:e.clientX,nameStart:0})},Rn=e=>en(t=>{let n={...t};return delete n[e],Ye(eo,n),n});(0,H.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=Mn.current;if(!n)return;let r=t-n.startX;en(e=>{if(!n.right){let t=Math.max(0,n.nameStart-ro),i=Math.min(Math.min(no,n.left.start+t),Math.max(to,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(no,Math.max(to,n.left.start+r)),a=Math.min(Math.min(no,t-to),Math.max(Math.max(to,t-no),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{Mn.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{Mn.current&&(e!==0&&(cancelAnimationFrame(e),n()),Mn.current=null,en(e=>(Ye(eo,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,H.useEffect)(()=>{let e=()=>en(()=>(Ye(eo,{}),{}));return window.addEventListener(We,e),()=>window.removeEventListener(We,e)},[]);let zn=(0,H.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Bn=i?.mode??`dim`,Vn=(0,H.useDeferredValue)(zn),Hn=(0,H.useMemo)(()=>({searching:En,query:Vn,mode:Bn,sort:a.sort,descending:a.sortDescending,ordered:e?.ordered??!1}),[En,Vn,Bn,a.sort,a.sortDescending,e?.ordered]),Un=(0,H.useMemo)(()=>Aa(Hn),[Hn]),[Wn,Gn]=(0,H.useState)(!1),[Kn,qn]=(0,H.useState)(null),Jn=(0,H.useRef)(null),Yn=(0,H.useRef)(0),Xn=(0,H.useRef)(``),Zn=(0,H.useRef)(null),Qn=(0,H.useRef)(0),$n=(0,H.useRef)(null),G=(e?.entries.length??0)>1500&&!Wn&&Ka(),K=(0,H.useMemo)(()=>{if(!e)return null;let t=a.sort===`type`,n=[e.path,e.signature,e.tags,e.folderSizes,e.counts,yt,I],r=$n.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=e.entries.length&&(r.entries.length===0||r.entries[0]===e.entries[0]&&r.entries[r.entries.length-1]===e.entries[r.entries.length-1]);if(r&&o&&(!t||r.types))return e.entries.length>r.entries.length&&Ra(r.data,e.entries,r.entries.length,e.entries.length,e,yt,I,r.types),r.entries=e.entries,{data:r.data,generation:r.generation,count:e.entries.length,types:r.types};let s=t||(r?.types??!1),c=La(e.entries,e,yt,I,s),l=++Qn.current;return $n.current={shape:n,entries:e.entries,data:c,generation:l,types:s},{data:c,generation:l,count:e.entries.length,types:s}},[e?.entries,e?.path,e?.signature,e?.tags,e?.folderSizes,e?.counts,a.sort===`type`,yt,I]),er=(0,H.useRef)(K);er.current=K,(0,H.useEffect)(()=>{if(!G||Jn.current)return;let e=Ya(e=>{e.generation===er.current?.generation&&e.request===Yn.current&&qn({...e,specKey:Xn.current})},()=>Gn(!0));e?(Jn.current=e,Zn.current=null,qn(null)):Gn(!0)},[G]),(0,H.useEffect)(()=>{let e=Jn.current;if(!G||!e||!K)return;let t=Zn.current;!t||t.generation!==K.generation?(e.snapshot(K.generation,Ma(K.data)),Zn.current={generation:K.generation,length:K.count}):t.length<K.count?(e.append(K.generation,Na(K.data,t.length,K.count)),Zn.current={generation:K.generation,length:K.count}):t.length>K.count&&(e.snapshot(K.generation,Ma(K.data)),Zn.current={generation:K.generation,length:K.count})},[G,K?.generation,K?.count]),(0,H.useEffect)(()=>{let e=Jn.current;if(!G||!e||!K)return;let t=++Yn.current;Xn.current=Un,e.query(K.generation,t,Hn)},[G,K?.generation,K?.count,Hn,Un]),(0,H.useEffect)(()=>()=>{Jn.current?.dispose(),Jn.current=null,Zn.current=null},[]);let tr=(0,H.useRef)(null),nr=(0,H.useMemo)(()=>{if(!K||G)return null;let e=tr.current,t=K.data;if(e&&e.generation===K.generation&&e.specKey===Un&&e.matched.length<=K.count){if(e.matched.length<K.count){let n=Fa(t.labels,t,e,e.matched.length,Hn);return tr.current={generation:K.generation,specKey:Un,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=Pa(t.labels,t,Hn);return tr.current={generation:K.generation,specKey:Un,order:n.order,matched:n.matched},n},[K,G,Hn,Un]),rr=G&&!(Kn&&K&&Kn.generation===K.generation&&Kn.specKey===Un&&Kn.matched.length===K.count),ir=(0,H.useRef)(null),ar=(0,H.useRef)(!1),q=(0,H.useMemo)(()=>{if(!e||!K)return ar.current=!1,[];let t=Kn,n=G&&t!==null&&t.generation===K.generation&&t.specKey===Un&&t.matched.length===K.count,r=[e.path,e.signature,e.tags,e.git,e.repositories,yt,T,Hn.searching,Hn.query],i=ir.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(G&&!n){let t=i!==null&&a&&i.path===e.path&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries===e.entries||i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]);return ar.current=!t,t&&i?i.rows:[]}let o=G?t===null?null:{order:t.order,matched:t.matched}:nr;if(!o)return ar.current=!1,[];ar.current=!1;let s=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=e.repositories?new Set(e.repositories):null,l=(t,n)=>{let r=t.isDirectory?ft(yt,t.fullPath):void 0,i=r?.name||t.name;return{key:so(e.path,n),entry:t,place:r,label:i,ranges:Hn.searching&&o.matched[n]===1?nt(i,Hn.query):null,tags:e.tags[t.name]??[],git:s?.get(t.name.toLowerCase())??null,repository:t.isDirectory&&(c?.has(t.name)??!1),cut:T.has(t.fullPath)}},u=i!==null&&a&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(e.entries.length),f=[];for(let t=0;t<o.order.length;t++){let n=o.order[t],r=e.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return ir.current={shape:r,entries:e.entries,path:e.path,byIndex:d,rows:f},f},[e?.entries,e?.tags,e?.path,e?.signature,e?.git,e?.repositories,yt,T,Hn,Un,K,G,Kn,nr]),or=ar.current,sr=t&&!e||or;rn.current=q;let J=(0,H.useMemo)(()=>Qt(a.mode,e?.entries),[a.mode,e?.entries]),cr=J===`grid`;(0,H.useEffect)(()=>{if(!de()||!e||t||e.entries.length>0&&q.length===0)return;let n=!1,r=requestAnimationFrame(()=>{n||me(e.path,q.length,e.total)});return()=>{n=!0,cancelAnimationFrame(r)}},[e?.path,e?.entries,e?.entries.length,e?.total,t,q.length]),(0,H.useEffect)(()=>{ct!==0&&V(new Set(rn.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[ct]);let Y=Math.max(40,a.iconSize+20),lr=J===`list`&&a.showListCategories===!0,X=(0,H.useMemo)(()=>{if(!lr)return null;let e=ot(q,st,e=>e.entry),t=[],n=[],r=new Map,i=0;for(let a of e){n.push(i),t.push({kind:`header`,key:`header:${a.id}`,label:a.label,items:a.items}),i+=ao;for(let e of a.items)n.push(i),t.push({kind:`row`,key:`row:${e.key}`,row:e}),r.set(e,i),i+=Y}return{items:t,offsets:n,rowTops:r,totalHeight:i}},[lr,q,Y]),ur=(pt!==void 0||mt!==void 0)&&!En,dr=e?.total,fr=typeof dr==`number`&&Number.isFinite(dr)?Math.max(0,Math.floor(dr)):0,pr=ur?Math.max(q.length,fr):q.length,mr=e?.path??``,hr=R.path===mr?R.top:0,gr=X?Math.max(0,pr-q.length):0,_r=X?X.items.length+gr:pr,vr=Math.max(0,(X?X.totalHeight+gr*Y:pr*Y)+io-Math.max(1,R.height)),yr=X?uo(hr,R.height,X.offsets,X.totalHeight,_r,Y,io):lo(hr,R.height,Y,pr,q.length,io),br=yr.start,xr=yr.end,Sr=X?Math.min(xr,X.items.length):yr.loadedEnd,Cr=(0,H.useMemo)(()=>X?[]:q.slice(Math.min(br,q.length),Sr),[X,q,br,Sr]),wr=(0,H.useCallback)(e=>X?e<X.items.length?X.offsets[e]:X.totalHeight+(e-X.items.length)*Y:e*Y,[X,Y]),Tr=X?0:yr.pending,Er=X?X.items.length:q.length;(0,H.useEffect)(()=>{rr||q.length===0||_r<=Er||(br>=Er?mt?mt():pt?.():xr>=Er&&pt?.())},[pt,mt,q.length,_r,Er,br,xr,rr]),(0,H.useEffect)(()=>{jt();let e=L.current;if(!e||J!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Ot({top:0,height:e.clientHeight,path:Nt.current});let t=()=>Ot(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[J,jt]),(0,H.useLayoutEffect)(()=>{let e=R.path!==mr,t=e?0:Math.min(Math.max(0,R.top),vr);(e||t!==R.top)&&(jt(),Ot(e=>{let t=e.path===mr?Math.min(Math.max(0,e.top),vr):0;return e.path===mr&&e.top===t?e:{...e,top:t,path:mr}}));let n=L.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>vr+1&&n.scrollTo({top:vr,behavior:`instant`}))},[mr,R.path,R.top,vr,jt]),(0,H.useEffect)(()=>{if(i.currentPath){if(J===`list`){let e=q.find(e=>e.entry.fullPath===i.currentPath),t=L.current;if(!e||!t)return;let n=X?.rowTops.get(e)??q.indexOf(e)*Y;(n<t.scrollTop||n+Y>t.scrollTop+t.clientHeight)&&Ge(t,Math.max(0,n-t.clientHeight/2))}else bt.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,J,X,q,Y]);let[Dr,Or]=(0,H.useState)({section:0,line:0}),[kr,Ar]=(0,H.useState)({columns:0,header:44,gap:10,margin:22}),jr=(0,H.useRef)(null),Mr=(0,H.useMemo)(()=>{if(!cr)return[];if(!je)return a.showGridCategories===!1?q.length>0?[{id:`all`,label:``,items:q,headerShown:!1}]:[]:ot(q,st,e=>e.entry);let e=[];for(let t of q){let n=je(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[q,cr,je,a.showGridCategories]);(0,H.useLayoutEffect)(()=>{let e=Rt.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:kr.margin;Ar(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,Nr]=(0,H.useState)(0);(0,H.useEffect)(()=>{let e=Rt.current;if(!e||J!==`grid`)return;let t=new ResizeObserver(()=>Nr(e=>e+1));return t.observe(e),()=>t.disconnect()},[J]);let Z=(0,H.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,kr.columns),{header:n,gap:r,margin:i}=kr,o=0;return{items:Mr.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u=a.headerShown===!1?0:n,d={section:a,start:o,height:u+l};return o=d.start+d.height+(s===Mr.length-1?0:i),d}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[Mr,kr,a.gridSize]),Pr=(0,H.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Z;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Dr.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Dr.line,0),l-1),d=c.section.headerShown===!1?0:i,f=c.start+(u>0?d+u*(n+r):0),p=[],m=320,h=0;for(let o=s;o<e.length&&m>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,m);if(d<=0)continue;let f=c.section.headerShown!==!1&&!(o===s&&u>0),g=Math.ceil(d/t);p.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:f}),h+=(f?i:0)+g*n+(g-1)*r,p.length>1&&(h+=a),m-=d}return{parts:p,top:f,height:h,total:o}},[Z,Dr]),Fr=(0,H.useRef)(null);(0,H.useLayoutEffect)(()=>{let e=Rt.current,t=jr.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Oo(Z,Math.max(0,r-e.clientHeight/2));Or(e=>e.section===i.section&&e.line===i.line?e:i)},[Z.columns,Z.tile,Z.header,Z.gap,Z.margin]),(0,H.useLayoutEffect)(()=>{let e=Fr.current,t=Rt.current,n=jr.current;if(Fr.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[Dr]);let Ir=(0,H.useRef)(0),Lr=(0,H.useCallback)(e=>{Ir.current===0&&(Ir.current=requestAnimationFrame(()=>{Ir.current=0;let t=jr.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=Pr;if(r<a-2||r+i*1.5>a+o){let e=Oo(Z,Math.max(0,r-i));Or(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&pt?.()}))},[Z,Pr,pt]);(0,H.useEffect)(()=>()=>{jt(),Ir.current!==0&&cancelAnimationFrame(Ir.current)},[jt]);let Rr=(0,H.useCallback)(e=>{for(let t=0;t<Z.items.length;t++){let n=Z.items[t].section.items.findIndex(t=>Ne(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Z.columns),i=Z.items[t].start+(r>0?Z.header+r*(Z.tile+Z.gap):0);return Fr.current={top:i},Or({section:t,line:r}),!0}return!1},[Z]),zr=(0,H.useCallback)(e=>{let t=e.filter(e=>q.some(t=>Ne(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=q.find(e=>Ne(e.entry.fullPath,n)),i=r?q.indexOf(r):-1,a=r&&X?.rowTops.get(r)!==void 0?X.rowTops.get(r):i*Y;return V(new Set(t)),z.current=n,J===`list`&&L.current&&i>=0?L.current.scrollTo({top:Math.max(0,a-L.current.clientHeight/2),behavior:`instant`}):Rr(n),!0},[X,q,Y,J,Rr]);(0,H.useEffect)(()=>{let e=xt.current;e&&e.length!==0&&zr(e)&&(xt.current=null)},[zr]);let Br=(0,H.useRef)(0);(0,H.useEffect)(()=>{ut&&Ne(ut.directory,e?.path??``)&&ut.token!==Br.current&&zr(ut.paths)&&(Br.current=ut.token)},[ut,e?.path,zr]),(0,H.useEffect)(()=>{Fr.current=null,Or({section:0,line:0}),Rt.current&&Rt.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,H.useEffect)(()=>{Dr.section<Mr.length||(Fr.current=null,Or({section:0,line:0}),Rt.current&&Rt.current.scrollTo({top:0,behavior:`instant`}))},[Mr.length,Dr.section]),(0,H.useEffect)(()=>{i.currentPath&&J===`grid`&&Rr(i.currentPath)},[i.currentPath,Rr,J]);let Vr=Fe(e?.path??``),Hr=(0,H.useMemo)(()=>!Vr&&q.some(e=>!e.entry.isDirectory&&it(e.entry.name)),[Vr,q]),Ur=At(o&&J===`list`&&Hr),Wr=(0,H.useMemo)(()=>!Vr&&(o||Ur.mounted)?q.filter(e=>!e.entry.isDirectory&&it(e.entry.name)):[],[Vr,q,o,Ur.mounted]),Gr=Wr.length,Kr=(0,H.useMemo)(()=>Wr.map(e=>e.entry.fullPath),[Wr]),qr=(0,H.useMemo)(()=>Wr.slice(0,Yt),[Wr,Yt]),Jr=(0,H.useMemo)(()=>o||Ur.mounted?ot(qr,at,e=>e.entry):[],[qr,o,Ur.mounted]),Yr=(0,H.useMemo)(()=>Jr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Jr]),Xr=Kr.filter(e=>B.has(e)).length,Zr=Kr.length>0&&Xr===Kr.length,Qr=Xr>0&&!Zr;(0,H.useEffect)(()=>{Xt(Xa),St.current=null,window.clearTimeout(Ct.current)},[e?.path]),(0,H.useEffect)(()=>{o&&J===`list`||(Pt.current=!1)},[o,J]);let $r=(0,H.useMemo)(()=>q.map(e=>e.entry.fullPath),[q]),ei=(0,H.useMemo)(()=>cr?Mr.flatMap(e=>e.items.map(e=>e.entry.fullPath)):X?X.items.flatMap(e=>e.kind===`row`?[e.row.entry.fullPath]:[]):$r,[$r,cr,Mr,X]),ti=(0,H.useMemo)(()=>[...new Set($r)],[$r]),ni=ti.length>0&&ti.every(e=>B.has(e)),ri=B.size>0&&!ni,ii=!vt||En||(e?.entries.length??0)>=(e?.total??0),ai=e=>{if(P)return;if(!ii){St.current=e,vt?.(),window.clearTimeout(Ct.current),Ct.current=window.setTimeout(()=>{St.current&&(St.current=null,V(new Set(rn.current.map(e=>e.entry.fullPath))))},Za);return}let t=e===`rows`?$r:Kr;window.clearTimeout(Ct.current),St.current=null,V(new Set(t)),z.current=t[0]??null};(0,H.useEffect)(()=>{let e=St.current;if(!e||!ii)return;window.clearTimeout(Ct.current),St.current=null;let t=e===`rows`?q.map(e=>e.entry.fullPath):Kr;V(new Set(t)),z.current=t[0]??null},[Kr,q,ii]);let oi=()=>{P||(ni?pi():ai(`rows`))},si=(0,H.useCallback)((e,t)=>{P||e.length===0||(V(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(z.current=e[0]??null))},[P]),Q=e?.path??``,ci=e?.archive?.isArchive===!0,li=(0,H.useCallback)((e,t)=>{if(P){z.current=t,V(new Set([t]));return}let n=e.ctrlKey||e.metaKey;V(r=>{if(e.shiftKey&&z.current!==null){let e=$r.indexOf(z.current),i=$r.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add($r[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),z.current=t,e}return z.current=t,new Set([t])})},[$r,P]),ui=(0,H.useCallback)((e,t)=>{Ft.current=!1,li(e,t)},[li]),di=(0,H.useCallback)((e,t)=>{Ft.current=!0,li(e,t)},[li]),fi=(0,H.useCallback)(e=>{P?(z.current=e,V(new Set([e]))):(z.current=e,V(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[P]),pi=(0,H.useCallback)(()=>{z.current=null,Ft.current=!1,St.current=null,window.clearTimeout(Ct.current),V(new Set)},[]);(0,H.useEffect)(()=>{if(tt===0||!Qe||_n.current===tt||!e?.entries.some(e=>e.fullPath===Qe))return;_n.current=tt,z.current=Qe,V(new Set([Qe])),mn({path:Qe,value:Be(Qe)});let t=q.findIndex(e=>e.entry.fullPath===Qe),n=L.current;if(!(t<0||!n)){if(J===`list`){let e=X?.rowTops.get(q[t])??t*Y;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Qe)}"]`)?.scrollIntoView({block:`nearest`})})}},[L,J,X,e,Qe,tt,Y,q]),(0,H.useEffect)(()=>{if(!pn)return;let e=q.findIndex(e=>e.entry.fullPath===pn.path),t=L.current;if(!(e<0||!t)){if(J===`list`){let n=X?.rowTops.get(q[e])??e*Y;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(pn.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[L,J,X,pn,Y,q]);let mi=(0,H.useCallback)(()=>on(null),[]),hi=(0,H.useCallback)((e,t)=>{nn(F,e.fullPath)||(e.isDirectory?f(e.fullPath,ee(t)):m?.(e.fullPath,ee(t)))},[F,f,m]),gi=(0,H.useCallback)((e,t,n)=>{nn(F,e.fullPath)||Wt({entry:e,x:t,y:n})},[F]),_i=(0,H.useRef)(null),vi=(0,H.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=B.has(n)?[...B]:[n];r.some(e=>nn(F,e))?e.preventDefault():oa(e,r)},[F,B]),yi=(0,H.useCallback)(e=>{if(!ta(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);_i.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),bi=(0,H.useCallback)(e=>{if(Le)return;let{paths:t,move:n}=na(e),r=_i.current??Q;_i.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[Q,k,Le]),xi=(0,H.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),Le&&!ci||nn(F,t??Q)||!t&&!Ie||t&&nn(F,t))return;let n=tn.current;t&&!n.has(t)&&V(new Set([t])),t&&(z.current=t);let r=t?n.has(t)?[...n]:[t]:[];on({x:e.clientX,y:e.clientY,paths:r,background:!t}),Te().then(wn,()=>wn(!1))},[Ie,ci,F,Q,Le]),Si=(0,H.useCallback)(()=>S?.(),[S]),Ci=(e,t)=>{z.current=e,V(new Set([e])),t&&mn({path:e,value:Be(e)}),Si()},wi=cn&&(0,U.jsx)(gn,{initialDirectory:Q,initialName:cn.name,onCancel:()=>ln(null),onCompress:async e=>{let t=await Ee(cn.paths,e);return t.cancelled?!0:!t.ok||!t.path?(we(t.error??I(`could_not_create_the_archive`)),!1):(Ci(t.path,!1),!0)}}),Ti=un&&(0,U.jsx)(On,{confirmLabel:I(`git_commit`),initial:``,onCancel:()=>dn(null),onConfirm:e=>{let t=un;dn(null),dt(Q,e,t).then(e=>{e.ok?Si():we(e.message??I(`git_operation_failed`))})},title:I(`git_commit_message`)}),Ei=async(e,t=!1)=>{let n=e.filter(e=>!nn(F,e));if(n.length===0)return;let r=t;if(e.some(e=>ze(e)||Fe(e))){let t=[];for(let n of e){let e=ze(n),r=Fe(n);if(!e&&!r)t.push(n);else{if(rn.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){we(I(r?`the_file_could_not_be_copied`:`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(e?await te(n):await gt(n))}catch(e){we(e instanceof Error?e.message:I(`the_file_could_not_be_copied`));return}}}n=t,r=!1}await Se(n,r)&&(wn(!0),w?.())},Di=async e=>{if(!e||nn(F,e))return;let t=await De(e);t.cancelled||(t.ok?(xt.current=t.created,Si(),ce?.()):we(I(`nothing_on_the_clipboard_could_be_pasted_here`)))},Oi=async(e,t=!1)=>{if(!Q)return;let n=e===null?await xe(Q,t):await ke(Q,e);!n.ok||n.path===null?we(n.error??I(`could_not_create_the_item`)):(z.current=n.path,V(new Set([n.path])),mn({path:n.path,value:Be(n.path)}),Si())},ki=e=>{nn(F,e.fullPath)||(V(new Set([e.fullPath])),z.current=e.fullPath,mn({path:e.fullPath,value:e.name}))},Ai=(0,H.useCallback)(e=>mn(t=>t&&{...t,value:e}),[]),ji=(0,H.useCallback)(()=>mn(null),[]),Ni=(0,H.useCallback)(async()=>{let e=hn.current;if(mn(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=rn.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||nn(F,e.path))return;let r=await ye(e.path,t);r.ok?(pi(),r.path&&C?.(e.path,r.path),Si(),window.setTimeout(()=>Si(),250)):we(r.error??I(`could_not_rename_the_entry`))},[F,pi,C,Si,I]),Pi=async(e,t=!1)=>{let n=e.filter(e=>!nn(F,e));if(n.length===0||(t||le)&&!await Fi(n,t))return;let r=t,i=await Ce(n,r);if(!i.ok&&i.needsPermanent){if(!await Fi(n,!0))return;r=!0,i=await Ce(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Ii(n,r,i.running??[],!1))return;i=await Ce(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Ii(n,r,i.running??[],!0);else if(i.ok)pi(),Si();else{if(i.cancelled){Si();return}we(i.error??I(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Fi=(0,H.useCallback)((e,t)=>new Promise(n=>fn({paths:e,permanent:t,resolve:n})),[]),Ii=(0,H.useCallback)((e,t,n,r)=>new Promise(i=>fn({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Li=(0,H.useCallback)(e=>{fn(t=>(t?.resolve(e),null))},[]),Ri=(0,H.useCallback)(()=>Ft.current&&zt.current!==null,[]),zi=(0,H.useCallback)(()=>Ri()?Yr:ei,[Ri,Yr,ei]),Bi=(0,H.useCallback)(e=>{let t=Ri(),n=t?zt.current:J===`grid`?Rt.current:L.current;if(!n||!t&&J===`list`&&(e===`left`||e===`right`))return;let r=zi();if(r.length===0)return;let i=z.current&&r.includes(z.current)?z.current:B.size===1?[...B][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,s=i?r.indexOf(i):-1,c=e===`left`?-1:1,l;l=o?e===`left`||e===`right`?r[((s<0?c>0?-1:0:s)+c+r.length)%r.length]:mo(a,o.getBoundingClientRect(),e)?.dataset.path??(s>=0?r[s+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],l&&(V(new Set([l])),z.current=l,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(l)}"]`)?.scrollIntoView({block:`nearest`})}))},[zi,B,Ri,J]);(0,H.useEffect)(()=>{if(!b||an)return;let e=e=>{if(M(e.target))return;vn.current?.();let t=D(e),n=[...B],r=n.length===1?q.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Bi(t.slice(5));else if(t===`home`||t===`end`){let n=zi();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];V(new Set([r])),z.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else E(y,`copy`,t)&&i(()=>{n.length>0&&Ei(n)}),!Le&&E(y,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&be(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&V(new Set(e.created)),Si())})}),!Le&&E(y,`cut`,t)&&i(()=>{n.length>0&&Ei(n,!0)}),!Le&&E(y,`paste`,t)&&i(()=>void Di(Q)),!Le&&E(y,`delete`,t)&&i(()=>{n.length>0&&Pi(n)}),!Le&&E(y,`deletePermanently`,t)&&i(()=>{n.length>0&&Pi(n,!0)}),E(y,`selectAll`,t)&&i(()=>{ai(Pt.current&&o&&Kr.length>0?`previews`:`rows`)}),E(y,`invertSelection`,t)&&i(()=>{V(new Set($r.filter(e=>!B.has(e)))),z.current=$r[0]??null}),!Le&&E(y,`rename`,t)&&r&&i(()=>void ki(r)),E(y,`open`,t)&&r&&!nn(F,r.fullPath)&&i(()=>{r.isDirectory?f(r.fullPath):m?.(r.fullPath)}),!Le&&E(y,`newFolder`,t)&&i(()=>void Oi(null)),!Le&&E(y,`terminal`,t)&&i(()=>void Oe(Q)),!Le&&E(y,`properties`,t)&&i(()=>void ve(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[$r,F,Ei,Oi,Q,b,an,f,m,zi,Di,Kr,Le,Pi,ki,q,B,y,o,Bi]);let Vi=W?.running?(0,U.jsx)(In,{confirmLabel:W.permanent?I(`delete`):I(`move`),message:W.blocked?I(`programs_are_using_target_close_them_and_try_again`,{programs:jo(W.programs),target:W.paths.length===1?I(`this_item`):I(`count_items`,{count:W.paths.length})}):I(`programs_are_using_target_continue`,{programs:jo(W.programs),target:W.paths.length===1?I(`this_item`):I(`count_items`,{count:W.paths.length})}),onCancel:()=>Li(!1),onConfirm:W.blocked?void 0:()=>Li(!0),programs:W.programs??[]}):W?(0,U.jsx)(he,{confirmLabel:W.permanent?I(`delete`):I(`move`),danger:W.permanent,message:W.permanent?I(`permanently_delete_target_this_cannot_be_undone`,{target:W.paths.length===1?I(`this_item`):I(`count_items`,{count:W.paths.length})}):I(`move_target_to_the_recycle_bin`,{target:W.paths.length===1?I(`this_item`):I(`count_items`,{count:W.paths.length})}),onCancel:()=>Li(!1),onConfirm:()=>Li(!0),open:!0,title:W.permanent?I(`delete_permanently`):I(`move_to_the_recycle_bin`)}):null,$=(0,H.useMemo)(()=>{if(!e||B.size===0)return null;let t=$r.find(e=>B.has(e));return t?q.find(e=>e.entry.fullPath===t)?.entry??null:null},[$r,e,q,B]),Hi=(0,H.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:Be(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:I(`type`),value:I(`folder`)},{label:I(`location`),value:e.parent??`—`},{label:I(`path`),value:e.path},{label:I(`size`),value:Re(t)},{label:I(`items`),value:Ve(I,n,`k_1_item`,`count_items`)},{label:I(`modified`),value:`—`},{label:I(`created`),value:`—`},{label:I(`attributes`),value:`—`}]}},[e,I]),Ui=(0,H.useMemo)(()=>{if(!$||!e)return null;let t=$.isDirectory?e.folderSizes[$.name]:void 0,n=e.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:I(`type`),value:ht($.name,$.isDirectory,$.linkTarget,I)},...$.isDirectory&&e.repositories?.includes($.name)?[{label:I(`git`),value:I(`git_repository`)}]:[],...$.isEncrypted?[{label:I(`encryption`),value:I(`password_required`)}]:[],{label:I(`extension`),value:$.isDirectory?`—`:i},{label:I(`location`),value:e.path},{label:I(`full_path`),value:$.fullPath},{label:I(`size`),value:$.isDirectory?t===void 0?`—`:Re(t):Re($.size)},...$.isDirectory?[{label:I(`items`),value:`${e.counts[$.name]??`—`}`}]:[],{label:I(`modified`),value:Ae($.modified),time:$.modified},{label:I(`created`),value:Ae($.created),time:$.created},{label:I(`link_status`),value:$.linkTarget==null?$.linkCount>1?I(`hard_link`):`—`:$.linkValid?`ok`:I(`broken`)},...$.linkTarget?[{label:I(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:I(`links`),value:String($.linkCount)}]:[],{label:I(`attributes`),value:[$.isHidden?I(`hidden`):``,$.isSystem?I(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:I(`tags`),value:n.join(`, `)}]:[]]}},[e,$,I]),Wi=an?.paths.length===1?an.paths[0]:null,Gi=Wi?q.find(e=>e.entry.fullPath===Wi)?.entry:void 0,Ki=Gi?{path:Gi.fullPath,isDirectory:Gi.isDirectory}:null,qi=(0,H.useMemo)(()=>{let e=new Map(q.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(an?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[an,q]),Ji=Ui??Hi,Yi=(0,H.useRef)(ge);Yi.current=ge,(0,H.useEffect)(()=>{Yi.current?.(Ji)},[ge,Ji]);let Xi=pe&&Ji&&(0,U.jsx)(Mi,{info:Ji,onWidth:xn,onWidthCommit:Sn,platform:j,selectionNote:B.size>1?Ve(I,B.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ue,videoAutoplay:fe,width:yn}),Zi=t=>{let n=t.entry.fullPath;return(0,U.jsx)(Vo,{busy:nn(F,n),current:En&&n===i.currentPath,dim:En&&t.ranges===null,height:Y,iconSize:a.iconSize,innerRef:bt,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:xi,onOpen:hi,onRenameCancel:ji,onRenameChange:Ai,onRenameCommit:Ni,onSelect:ui,onTagEdit:gi,onToggle:fi,openOnSingleClick:v,renaming:pn?.path===n?{value:pn.value}:null,row:t,selected:B.has(n),showCheckboxes:_,showTarget:kn,template:jn,visible:Dn},`row:${t.key}`)};return n&&!e?(0,U.jsx)(ks,{children:(0,U.jsx)(_o,{error:n,t:I})}):!e&&!t?(0,U.jsx)(Ds,{children:(0,U.jsx)(Os,{children:I(`nothing_selected`)})}):J===`grid`?(0,U.jsxs)(Yo,{onPointerDown:_e,children:[(0,U.jsxs)(Xo,{children:[(0,U.jsxs)(Ut,{ref:Rt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||pi()},onContextMenu:e=>xi(e),onDragOver:yi,onDragStart:vi,onDrop:bi,onScroll:e=>{let t=e.currentTarget;Me?.(t),Lr(t)},children:[q.length>0&&(_||u)&&(0,U.jsxs)(qt,{children:[_&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Vt,{$checked:!P&&ni,$partial:!P&&ri,"aria-label":I(ni?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),oi()},title:I(ni?`select_none`:`select_all`),type:`button`,children:ni?(0,U.jsx)(r,{size:10}):ri?(0,U.jsx)(Jt,{}):null}),(0,U.jsx)(`span`,{children:I(ni?`select_none`:`select_all`)})]}),u&&(0,U.jsx)($t,{descending:a.sortDescending,onChange:l,onToggle:()=>l(a.sort),options:oo,sort:a.sort})]}),sr?(0,U.jsx)(kt,{$size:a.gridSize,children:(0,U.jsx)(Io,{size:a.gridSize})}):(0,U.jsxs)(`div`,{ref:jr,children:[(0,U.jsx)(es,{"aria-hidden":`true`,style:{height:Pr.top}}),(0,U.jsx)(zo,{busyPaths:F,counts:e?.counts,currentPath:En?i.currentPath:null,groups:Pr.parts,gridSize:a.gridSize,innerRef:bt,onContextMenu:xi,onOpen:f,onOpenFile:m,onRenameCancel:ji,onRenameChange:Ai,onRenameCommit:Ni,onSelect:ui,onToggle:fi,onTogglePaths:P?void 0:si,openOnSingleClick:v,renaming:pn,searching:En,selected:B,showCheckboxes:_,showTarget:kn,textTiles:!je&&!Vr}),(0,U.jsx)(es,{"aria-hidden":`true`,style:{height:Math.max(0,Pr.total-Pr.top-Pr.height)}})]}),!t&&!or&&e&&q.length===0&&(n?(0,U.jsx)(ks,{children:(0,U.jsx)(_o,{error:n,t:I})}):(0,U.jsx)(Es,{children:(0,U.jsx)(Os,{children:En&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`)})})),Pe]}),an&&(0,U.jsx)(_t,{canPaste:Cn,directory:Q,archiveCapabilities:e?.archive,platform:j,allowCompression:!0,menu:an,onAddToTray:A,onAddFavorite:ne,onRemoveFavorite:N,favoritePaths:re,onExtractArchive:ie,onExtractArchiveEntries:ae,onOpenAsArchive:oe,onAddToStartMenu:se,onArchiveCreated:Ci,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Si,onGitCommit:dn,onClose:mi,onCompressTo:(e,t)=>ln({paths:e,name:t}),onCopy:Ei,onCreateFile:e=>void Oi(e),onCreateFolder:e=>void Oi(null,e),onDelete:Pi,onOpen:f,onOpenFile:m,onPaste:Di,onRefresh:Si,onRename:e=>{let t=q.find(t=>t.entry.fullPath===e)?.entry;t&&ki(t)},shortcuts:y,target:Ki,targets:qi}),wi,Ti,Vi]}),Xi]}):(0,U.jsxs)(Yo,{onPointerDown:_e,children:[(0,U.jsxs)(Xo,{children:[(0,U.jsxs)(Zo,{"data-scrollbar":`none`,onScroll:e=>{L.current&&L.current.scrollLeft!==e.currentTarget.scrollLeft&&(L.current.scrollLeft=e.currentTarget.scrollLeft)},ref:wt,style:{gridTemplateColumns:jn},children:[(0,U.jsxs)(Wo,{ref:Nn,children:[_&&(0,U.jsx)(Vt,{$checked:!P&&ni,$partial:!P&&ri,"aria-label":I(ni?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),oi()},title:I(ni?`select_none`:`select_all`),type:`button`,children:ni?(0,U.jsx)(r,{size:10}):ri?(0,U.jsx)(Jt,{}):null}),(0,U.jsxs)(Qo,{onClick:()=>l(`name`),type:`button`,children:[I(`name`),po(a,`name`)]}),(0,U.jsx)(Ko,{"aria-label":I(`resize_column`),onDoubleClick:()=>Dn[0]&&Rn(Dn[0].id),onPointerDown:Fn,role:`separator`})]}),Dn.map((e,t)=>(0,U.jsxs)(Go,{children:[(0,U.jsxs)(Qo,{onClick:()=>l(e.id),type:`button`,children:[I(e.label),po(a,e.id)]}),t<Dn.length-1&&(0,U.jsx)(Ko,{"aria-label":I(`resize_column`),onDoubleClick:()=>Rn(e.id),onPointerDown:e=>Ln(e,t),role:`separator`})]},e.id))]}),(0,U.jsxs)($o,{onClick:e=>{e.target===e.currentTarget&&pi()},onContextMenu:e=>xi(e),onDragOver:yi,onDragStart:vi,onDrop:bi,onScroll:e=>{let t=e.currentTarget;wt.current&&wt.current.scrollLeft!==t.scrollLeft&&(wt.current.scrollLeft=t.scrollLeft),Et.current=t,Tt.current===0&&(Tt.current=requestAnimationFrame(()=>{Tt.current=0;let e=Et.current;if(!e||e!==L.current)return;let t=Nt.current;Ot(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:L,children:[sr?(0,U.jsx)(Po,{template:jn,columns:Dn.length}):(0,U.jsxs)(U.Fragment,{children:[br>0&&(0,U.jsx)(`div`,{style:{height:X?wr(br):br*Y}}),X?Array.from({length:Math.max(0,xr-br)},(e,t)=>{let n=br+t,r=X.items[n];return r?r.kind===`header`?(0,U.jsx)(Ro,{items:r.items,label:r.label,onTogglePaths:P?void 0:si,selected:B,showCheckboxes:_},r.key):Zi(r.row):(0,U.jsx)(Fo,{height:Y},`pending:${n}`)}):Cr.map(Zi),Tr>0&&Array.from({length:Tr},(e,t)=>(0,U.jsx)(Fo,{height:Y},`pending:${t}`)),xr<_r&&(0,U.jsx)(`div`,{style:{height:X?wr(_r)-wr(xr):(pr-xr)*Y}})]}),!t&&!or&&e&&q.length===0&&(n?(0,U.jsx)(ks,{children:(0,U.jsx)(_o,{error:n,t:I})}):(0,U.jsx)(Ds,{children:(0,U.jsx)(Os,{children:En&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`)})}))]}),Ur.mounted&&Wr.length>0&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(It,{$open:Ur.expanded,onDoubleClick:Kt.reset,onPointerDown:Kt.onPointerDown,onPointerMove:Kt.onPointerMove,onPointerUp:Kt.onPointerUp,title:I(`drag_to_resize_double_click_to_reset`)}),(0,U.jsxs)(Lt,{$dragging:Kt.dragging,$open:Ur.expanded,"data-preview-strip":``,"data-strip-dragging":Kt.dragging?``:void 0,"data-strip-motion":Ur.animating?``:void 0,onPointerEnter:()=>{Pt.current=!0},onPointerLeave:()=>{Pt.current=!1},onTransitionEnd:Ur.onTransitionEnd,style:{height:Ur.expanded?Kt.height:0},children:[(0,U.jsxs)(Ht,{children:[_&&!P&&Kr.length>0&&(0,U.jsx)(Vt,{$checked:Zr,$partial:Qr,"aria-label":I(Zr?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),Zr?(St.current=null,si(Kr,!1)):ai(`previews`)},title:I(Zr?`select_none`:`select_all`),type:`button`,children:Zr?(0,U.jsx)(r,{size:10}):Qr?(0,U.jsx)(Jt,{}):null}),I(`preview`),(0,U.jsx)(Gt,{children:Gr>Yt?`${qr.length} / ${Gr}`:Gr})]}),(0,U.jsx)(Ut,{ref:zt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||pi()},onContextMenu:e=>xi(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Xt(e=>e<Gr?Math.min(Gr,e+Xa):e)},children:(0,U.jsx)(zo,{busyPaths:F,counts:e?.counts,currentPath:En?i.currentPath:null,groups:Jr,gridSize:a.gridSize,onContextMenu:xi,onOpen:f,onOpenFile:m,onSelect:di,onToggle:fi,onTogglePaths:P?void 0:si,openOnSingleClick:v,searching:En,selected:B,showCheckboxes:_,showTarget:kn,textTiles:!1})})]})]}),Bt&&e&&(0,U.jsx)(Dt,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>d?.(Bt.entry.name,e,t),onClose:()=>Wt(null),tags:e.tags[Bt.entry.name]??[],x:Bt.x,y:Bt.y}),an&&(0,U.jsx)(_t,{canPaste:Cn,directory:Q,archiveCapabilities:e?.archive,platform:j,allowCompression:!0,menu:an,onAddToTray:A,onAddFavorite:ne,onRemoveFavorite:N,favoritePaths:re,onExtractArchive:ie,onExtractArchiveEntries:ae,onOpenAsArchive:oe,onAddToStartMenu:se,onArchiveCreated:Ci,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Si,onGitCommit:dn,onClose:mi,onCompressTo:(e,t)=>ln({paths:e,name:t}),onCopy:Ei,onCreateFile:e=>void Oi(e),onCreateFolder:e=>void Oi(null,e),onDelete:Pi,onOpen:f,onOpenExternally:g,onOpenFile:m,onSelectEntry:h,onPaste:Di,onRefresh:Si,onRename:e=>{let t=q.find(t=>t.entry.fullPath===e)?.entry;t&&ki(t)},shortcuts:y,target:Ki,targets:qi}),wi,Ti,Vi]}),Xi]})}function po(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function mo(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function ho(e,t){return e(t===`move`?`moving`:`deleting`)}function go(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function _o({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,U.jsxs)(As,{role:`alert`,children:[(0,U.jsx)(js,{children:t(`could_not_open_this_folder`)}),(0,U.jsx)(Ms,{children:n.trim()}),i.length>0&&(0,U.jsx)(Ns,{children:i})]})}function vo(e,t,n,r,i){switch(e){case`type`:return ht(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Mo(t,n);case`modified`:return Ae(t.modified);case`created`:return Ae(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function yo(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function bo(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(yo(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function xo(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function So(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Co(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(yo(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${So(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${So(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function wo(e,t){return`${e(`git_changes_inside`)}
${Co(e,t)}`}function To({name:e,ranges:t}){if(!t||t.length===0)return(0,U.jsx)(U.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,U.jsx)(Ts,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,U.jsx)(U.Fragment,{children:n})}var Eo=new Map;function Do(e){let t=Eo.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},Eo.set(e,t)}return t}function Oo(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function ko(e,t,n){let r=Do(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function Ao(e,t,n){return ko(e,e=>{e&&t()},n)}function jo(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Mo(e,t){if(!e.isDirectory)return Re(e.size);let n=t[e.name];return n===void 0?`—`:Re(n)}function No({entry:e,size:t=18}){let n=p(),r=(0,H.useRef)(null),[i,a]=(0,H.useState)(!1),o=t>32||_e(e.fullPath)?`0px`:`250px`;(0,H.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Ao(e,()=>a(!0),o)}},[i,o]);let s=ge(i?e.fullPath:null,e.isDirectory,t>32),c=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,u=oe(c);return(0,U.jsxs)(Ho,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,U.jsx)(k,{name:e.iconSource.slice(5),size:t}):u?(0,U.jsx)(`img`,{alt:``,height:t,src:u,width:t}):s?(0,U.jsx)(`img`,{alt:``,height:t,src:s,width:t}):e.isDirectory?(0,U.jsx)(v,{size:t}):(0,U.jsx)(k,{name:A(e.name),size:t}),e.isEncrypted&&(0,U.jsx)(Uo,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,U.jsx)(l,{size:Math.max(8,Math.round(t*.52))})})]})}function Po({template:e,columns:t}){return(0,U.jsx)(U.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,U.jsxs)(ts,{style:{gridTemplateColumns:e},children:[(0,U.jsxs)(os,{children:[(0,U.jsx)(rs,{style:{flexShrink:0,height:18,width:18}}),(0,U.jsx)(rs,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,U.jsx)(rs,{style:{width:t%2==0?44:92}},t))]},r))})}function Fo({height:e}){return(0,U.jsxs)(ns,{style:{height:e},children:[(0,U.jsx)(rs,{style:{flexShrink:0,height:18,width:18}}),(0,U.jsx)(rs,{style:{width:`34%`}})]})}function Io({size:e}){return(0,U.jsx)(U.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,U.jsxs)(zt,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,U.jsx)(Xt,{children:(0,U.jsx)(rs,{style:{height:e,width:e}})}),(0,U.jsx)(Rt,{children:(0,U.jsx)(rs,{style:{height:9,width:`${t}%`}})})]},n))})}var Lo=(0,H.memo)(function({row:e,busy:t,current:n,dim:i,iconSize:a,itemCount:s,showTarget:c,innerRef:u,selected:d,showCheckboxes:f,openOnSingleClick:h,textTiles:g,renaming:_,onRenameChange:v,onRenameCommit:b,onRenameCancel:x,onSelect:S,onToggle:C,onContextMenu:w,onOpen:T,onOpenFile:E}){let D=p(),O=lt(),k=!Fe(e.entry.fullPath)&&!e.entry.isDirectory&&it(e.entry.name),A=g&&!e.entry.isDirectory&&!k&&!t&&!_&&Zi(e.entry.name),j=k||A,te=(0,H.useRef)(null),[M,ne]=(0,H.useState)(!1),[N,re]=(0,H.useState)(!1);(0,H.useEffect)(()=>{let e=te.current;if(!e)return;if(!(`IntersectionObserver`in window)){ne(!0),re(j);return}let t=ko(e,ne,`300px`),n=j?ko(e,re,`0px`):null;return j||re(!1),()=>{t(),n?.()}},[j]);let ie=ae(k&&M?e.entry.fullPath:null,192,e.entry.modified,+!N),oe=J(A&&M?e.entry.fullPath:null,e.entry.modified,+!N),se=oe?Qi(oe):``,[ce,le]=(0,H.useState)(null),[ue,de]=(0,H.useState)(null);(0,H.useEffect)(()=>{M||(le(null),de(null))},[M]);let fe=k?ie:null,pe=fe!==null&&ce!==fe&&ue===fe,me=e.entry.fullPath,he=n=>{t||(e.entry.isDirectory?T(me,ee(n)):E?.(me,ee(n)))};return(0,U.jsxs)(zt,{$busy:t!==null,$current:n,$dim:i,$image:pe,$selected:d,onClick:e=>{S(e,me),h&&he(e)},onContextMenu:e=>w(e,me),onDoubleClick:e=>{h||he(e)},ref:e=>{te.current=e,n&&u&&(u.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":me,draggable:!_&&!t,children:[f&&(0,U.jsx)(qo,{$checked:d,onClick:e=>{e.stopPropagation(),C(me)},onDoubleClick:e=>e.stopPropagation(),title:D(d?`deselect`:`select`),type:`button`,children:d&&(0,U.jsx)(r,{size:10})}),(0,U.jsxs)(Xt,{children:[fe!==null&&ce!==fe&&(0,U.jsx)(V,{$shown:pe,alt:``,decoding:`async`,onError:()=>le(fe),onLoad:()=>de(fe),src:fe}),!pe&&se.length>0&&(0,U.jsx)(jt,{children:se}),!pe&&se.length===0&&(0,U.jsx)(z,{children:e.place&&O.useIcons?(0,U.jsx)(mt,{place:e.place,size:a}):(0,U.jsx)(No,{entry:e.entry,size:a})}),e.git&&(0,U.jsx)(ps,{code:e.git,mark:!0,title:e.entry.isDirectory?wo(D,e.git):Co(D,e.git)}),e.repository&&(0,U.jsx)(ls,{title:D(`git_repository`),children:(0,U.jsx)(y,{size:9})})]}),(0,U.jsxs)(Jo,{children:[_?(0,U.jsx)(Bo,{onCancel:()=>x?.(),onChange:e=>v?.(e),onCommit:()=>b?.(),value:_.value}):(0,U.jsx)(Pt,{$broken:e.entry.linkValid===!1,children:(0,U.jsx)(To,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,U.jsxs)(wt,{tone:`amber`,title:D(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,U.jsx)(l,{size:9}),D(`encrypted`)]}),t&&(0,U.jsxs)(wt,{gap:4,tone:`danger`,title:go(D,t),children:[(0,U.jsx)(cs,{}),ho(D,t)]}),(0,U.jsx)(Ft,{enabled:M,path:me}),e.cut&&(0,U.jsxs)(_s,{tone:`accent`,title:D(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,U.jsx)(o,{size:9}),D(`cut`)]}),(0,U.jsx)(Zt,{children:e.entry.isDirectory?s===void 0?ht(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,D):D(`type_count_items`,{type:ht(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,D),count:s}):D(`type_size`,{type:ht(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,D),size:Re(e.entry.size)})}),c&&e.entry.linkTarget&&(0,U.jsxs)(ys,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,U.jsx)(m,{size:9}),(0,U.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Ro({label:e,items:t,selected:n,showCheckboxes:i,onTogglePaths:a}){let o=p(),s=t.map(e=>e.entry.fullPath),c=s.length>0&&s.every(e=>n.has(e)),l=!c&&s.some(e=>n.has(e));return(0,U.jsxs)(is,{children:[i&&a&&s.length>0&&(0,U.jsx)(Vt,{$checked:c,$partial:l,"aria-label":o(c?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),a(s,!c)},title:o(c?`select_none`:`select_all`),type:`button`,children:c?(0,U.jsx)(r,{size:10}):l?(0,U.jsx)(Jt,{}):null}),o(e),(0,U.jsx)(Kt,{children:s.length}),(0,U.jsx)(Nt,{})]})}function zo({busyPaths:e,groups:t,gridSize:n,counts:i,showTarget:a,searching:o,currentPath:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,textTiles:f,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=p();return(0,U.jsx)(U.Fragment,{children:t.map(t=>{let p=t.items.map(e=>e.entry.fullPath),T=p.filter(e=>l.has(e)).length,E=p.length>0&&T===p.length,D=T>0&&!E,O=t.total!==void 0&&t.items.length<t.total;return(0,U.jsxs)(Wt,{children:[t.headerShown!==!1&&(0,U.jsxs)(Bt,{children:[u&&_&&!O&&p.length>0&&(0,U.jsx)(Vt,{$checked:E,$partial:D,"aria-label":w(E?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(p,!E)},title:w(E?`select_none`:`select_all`),type:`button`,children:E?(0,U.jsx)(r,{size:10}):D?(0,U.jsx)(Jt,{}):null}),w(t.label),(0,U.jsx)(Kt,{children:t.total??t.items.length}),(0,U.jsx)(Nt,{})]}),(0,U.jsx)(kt,{$size:n,children:t.items.map(t=>(0,U.jsx)(Lo,{busy:nn(e,t.entry.fullPath),current:o&&t.entry.fullPath===s,dim:o&&t.ranges===null,iconSize:B(n),innerRef:c,itemCount:i?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:d,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:m?.path===t.entry.fullPath?m:null,row:t,selected:l.has(t.entry.fullPath),showCheckboxes:u,showTarget:a,textTiles:f},t.key))})]},t.id)})})}function Bo({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,H.useRef)(null);return(0,H.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,U.jsx)(vs,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Vo=(0,H.memo)(function({row:e,busy:t,current:n,dim:i,selected:a,showCheckboxes:s,showTarget:c,openOnSingleClick:u,iconSize:d,height:f,template:h,visible:g,folderSizes:_,counts:v,tagColors:b,innerRef:x,renaming:S,onSelect:C,onToggle:w,onContextMenu:T,onOpen:E,onTagEdit:D,onRenameChange:O,onRenameCommit:k,onRenameCancel:A}){let j=p(),ee=lt(),te=e.entry.fullPath,M=(0,H.useRef)(null),[ne,N]=(0,H.useState)(!1);(0,H.useEffect)(()=>{let e=M.current;if(e){if(!(`IntersectionObserver`in window))N(!0);else return ko(e,N,`300px`)}},[]);let re=(0,H.useCallback)(e=>{M.current=e,n&&x&&(x.current=e)},[n,x]);return(0,U.jsxs)(as,{$busy:t!==null,$current:n,$dim:i,$height:f,$hidden:e.entry.isHidden,$selected:a,onClick:n=>{C(n,te),u&&!t&&E(e.entry,n)},onContextMenu:e=>T(e,te),onDoubleClick:n=>{!u&&!t&&E(e.entry,n)},ref:re,style:{gridTemplateColumns:h},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":te,draggable:!S&&!t,children:[(0,U.jsxs)(os,{children:[s&&(0,U.jsx)(Yt,{$checked:a,onClick:e=>{e.stopPropagation(),w(te)},onDoubleClick:e=>e.stopPropagation(),title:j(a?`deselect`:`select`),type:`button`,children:a&&(0,U.jsx)(r,{size:10})}),e.place&&ee.useIcons?(0,U.jsx)(Ho,{children:(0,U.jsx)(mt,{place:e.place,size:d})}):(0,U.jsx)(No,{entry:e.entry,size:d}),S?(0,U.jsx)(Bo,{onCancel:A,onChange:O,onCommit:k,value:S.value}):(0,U.jsx)(ss,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,U.jsx)(To,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,U.jsxs)(wt,{tone:`amber`,title:j(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,U.jsx)(l,{size:9}),j(`encrypted`)]}),t&&(0,U.jsxs)(wt,{gap:4,tone:`danger`,title:go(j,t),children:[(0,U.jsx)(cs,{}),ho(j,t)]}),(0,U.jsx)(Ft,{enabled:ne,path:te}),e.git&&(0,U.jsx)(ps,{code:e.git,title:e.entry.isDirectory?wo(j,e.git):Co(j,e.git)}),e.repository&&(0,U.jsxs)(wt,{tone:`violet`,title:j(`git_repository`),children:[(0,U.jsx)(y,{size:9}),j(`git`)]}),e.cut&&(0,U.jsxs)(_s,{tone:`accent`,title:j(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,U.jsx)(o,{size:9}),j(`cut`)]}),c&&e.entry.linkTarget&&(0,U.jsxs)(ys,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,U.jsx)(m,{size:9}),(0,U.jsx)(`span`,{children:e.entry.linkTarget})]})]}),g.map(t=>(0,U.jsx)(bs,{children:t.id===`tags`?(0,U.jsx)(xs,{onClick:t=>{t.stopPropagation(),D(e.entry,t.clientX,t.clientY)},title:j(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map((e,t)=>{let n=b?.[e]??`#64748b`;return(0,U.jsx)(Ss,{$color:n,$ink:Ot(n),children:e},`${e}:${t}`)}):(0,U.jsx)(Cs,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,U.jsx)(ws,{children:j(`broken`)}):t.id===`modified`?(0,U.jsx)(un,{value:e.entry.modified}):t.id===`created`?(0,U.jsx)(un,{value:e.entry.created}):vo(t.id,e.entry,_,v,j)},t.id))]})}),Ho=w.span`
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
`,Uo=w.span`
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
`,Wo=w.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Go=w.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Ko=w.span`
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
`,qo=w(Yt)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Jo=w(Rt)`
    user-select: none;
`,Yo=w.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Xo=w.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Zo=w.div`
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
`,Qo=w.button`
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
`,$o=w.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,es=w.div`
    flex: none;
`,ts=w.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,ns=w.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,rs=w.span`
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
`,is=w(Bt)`
    height: ${ao}px;
    margin: 0;
    padding: 0 12px;
    box-sizing: border-box;
    flex-shrink: 0;
`,as=w.div`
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
`,os=w.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,ss=w.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function cs(){return(0,U.jsx)(Tt,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var ls=w.span`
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
`;function us(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function ds(e){return`color-mix(in srgb, ${us(e)} 62%, var(--text-primary))`}function fs(e,t){return`color-mix(in srgb, ${us(e)} ${t}%, transparent)`}function ps({code:e,title:t,mark:n=!1}){let r=n?gs:hs;return(0,U.jsx)(ms,{$mark:n,title:t,children:bo(e).map(t=>(0,U.jsx)(r,{$tone:xo(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var ms=w.span`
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
`,hs=w.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>fs(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>fs(e,12)};
    color: ${({$tone:e})=>ds(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,gs=w.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>fs(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>fs(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>ds(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,_s=w(wt)`
    opacity: 0.85;
`,vs=w.input`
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
`,ys=w.span`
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
`,bs=w.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,xs=w.button`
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
`,Ss=w.span`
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
`,Cs=w.span`
    color: var(--text-muted);
    font-size: 11px;
`,ws=w.span`
    color: #fca5a5;
`,Ts=w.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Es=w.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Ds=w.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Os=w.p`
    font-size: 13px;
    color: var(--text-muted);
`,ks=w.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,As=w.div`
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
`,js=w.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,Ms=w.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,Ns=w.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`;export{ln as _,Ba as a,tn as b,Aa as c,ta as d,na as f,un as g,gn as h,Ka as i,Ea as l,On as m,Va as n,za as o,Mi as p,Ya as r,Ia as s,fo as t,sa as u,cn as v,en as y};