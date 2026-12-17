const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-v4XYzPRC.js","assets/three.core-C3sDzZx_.js","assets/BufferGeometryUtils-DAuFGccR.js","assets/OBJLoader-B7gxoXGs.js","assets/MTLLoader-CBDCDgQy.js","assets/STLLoader-VJGOcLBr.js","assets/PLYLoader-BTS0g1S2.js","assets/FBXLoader-G-o_fFED.js","assets/fflate.module-C3Z6NVED.js","assets/ColladaLoader-By3vzv8R.js","assets/TDSLoader-tFEim--C.js","assets/3MFLoader-CkrcvV_q.js","assets/AMFLoader-DqfIET-h.js","assets/USDLoader-CmmrNTtH.js","assets/three.module-DBtdwdAP.js","assets/OrbitControls-n0dh6gXg.js"])))=>i.map(i=>d[i]);
import{D as e,F as t,I as n,J as r,Q as i,Sn as a,St as o,_n as s,dn as c,dt as l,ft as u,i as d,lt as f,mn as p,mt as m,q as h,r as g,st as _,u as v,un as y,yn as b}from"./panel-DKdNYOhl.js";import{B as x,F as S,I as C,L as w,U as T,V as E,Z as D,r as O,z as k}from"./share-ttjcigIf.js";import{O as A,V as j,Y as M,ct as N,dt as ee,f as te,ft as ne,gt as P,ht as F,lt as I,mt as re,pt as ie,tt as ae}from"./files-BwjxYU_C.js";import{A as oe,E as se,M as ce,b as le,c as ue,d as de,i as fe,p as pe,s as me,w as L,x as he,y as ge}from"./dialogs-DqLUXKuD.js";import{C as _e,E as ve,H as ye,I as be,M as xe,N as Se,P as Ce,R as we,T as Te,b as Ee,c as De,g as R,j as Oe,s as ke,x as Ae}from"./theme-DRXox56a.js";import{a as je,c as Me,i as Ne,l as Pe,o as Fe,r as Ie,t as Le,u as Re}from"./storage-CGuwuHcg.js";import{i as ze,l as Be,n as Ve,r as He,t as Ue,u as We}from"./grouping-Dy1lg0wj.js";import{c as Ge,i as Ke,l as qe,n as Je,o as Ye,r as Xe,t as z,u as Ze}from"./PathIcon-DLd95x4r.js";import{i as Qe,n as $e,r as et,s as tt}from"./buttons-Ja-JSGXP.js";import{i as nt,n as rt,r as it,t as B}from"./dialog-BCIjyc9t.js";import{a as V,i as at,n as ot,o as st}from"./inputs-C8bjj323.js";import{n as ct,t as lt}from"./ConfirmDialog-D84yFre8.js";import{n as ut,o as dt,s as ft,t as pt}from"./viewColumns-BwEnKLKo.js";import{n as mt,o as ht,r as gt}from"./TagPicker-C9Uaqqdf.js";import{C as _t,E as vt,S as yt,T as bt,_ as xt,a as St,b as Ct,c as wt,d as Tt,f as Et,g as H,h as Dt,i as Ot,l as kt,m as At,n as jt,o as Mt,p as Nt,r as Pt,s as Ft,t as It,u as Lt,v as Rt,w as zt,x as Bt,y as Vt}from"./EntryTiles-C1nfT-w5.js";import{a as Ht,r as U,t as W}from"./atoms-DIrKyl8p.js";var G=a(b(),1);async function Ut(){return p.available?Wt((await p.request(`fs.busy`)).entries??[]):{}}function Wt(e){let t={};for(let n of e)t[Oe(n.path)]=n.kind;return t}function Gt(e,t){let n=Oe(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=xe(n);if(r===null)return null;n=Oe(r)}return null}var Kt=Date.now(),qt=new Set,Jt=null,Yt=()=>{if(ke()){Kt=Date.now();for(let e of qt)e()}};De(e=>{e&&Yt()});function Xt(e){return qt.add(e),Jt===null&&(Jt=window.setInterval(Yt,1e3)),()=>{qt.delete(e),qt.size===0&&Jt!==null&&(window.clearInterval(Jt),Jt=null)}}function Zt(){return Kt}var K=c();function Qt({value:e}){let t=(0,G.useSyncExternalStore)(Xt,Zt);return(0,K.jsx)(K.Fragment,{children:Te(e,t)})}var $t=ye(),en=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],q=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],tn=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],nn=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],rn=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function an({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=y(),a=(0,G.useRef)(null),[o,s]=(0,G.useState)(e),[c,l]=(0,G.useState)(t),[u,d]=(0,G.useState)(`zip`),[f,p]=(0,G.useState)(`5`),[m,h]=(0,G.useState)(`default`),[g,_]=(0,G.useState)(`none`),[v,b]=(0,G.useState)(``),[x,C]=(0,G.useState)(`0`),[w,T]=(0,G.useState)(!1);ct({onCancel:n,initialFocus:a}),(0,G.useEffect)(()=>{a.current?.select()},[]);let E=en.find(e=>e.value===u)??en[0],D=u===`zip`||u===`zipx`,O=g!==`none`,k=D||u===`7z`,A=u===`zip`||u===`7z`,j=async()=>{if(w||!c.trim()||!o||O&&v.length===0)return;T(!0);let e=r({directory:o,name:c.trim(),format:u,level:E.level?Number(f):0,method:D?m:null,encryption:k?g:`none`,password:O?v:void 0,splitSize:A?Number(x):0});n(),await e};return(0,$t.createPortal)((0,K.jsx)(it,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!w&&n()},children:(0,K.jsxs)(on,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(sn,{children:i(`compress_to`)}),(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`archive_name`)}),(0,K.jsx)(un,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&j()}}),(0,K.jsx)(dn,{children:E.extension})]}),(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`format`)}),(0,K.jsx)(ft,{onChange:e=>d(e),options:en.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`method`)}),(0,K.jsx)(ft,{disabled:!D,onChange:h,options:q.map(e=>({...e,label:i(e.label)})),value:D?m:`default`,width:236,zIndex:3700})]}),(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`encryption`)}),(0,K.jsx)(ft,{disabled:!k,onChange:e=>{_(e),e===`none`&&b(``)},options:tn.map(e=>({...e,label:i(e.label)})),value:k?g:`none`,width:236,zIndex:3700})]}),O&&(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`password`)}),(0,K.jsx)(un,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:v})]}),(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`split_volumes`)}),(0,K.jsx)(ft,{disabled:!A,onChange:C,options:nn.map(e=>({...e,label:i(e.label)})),value:A?x:`0`,width:236,zIndex:3700})]}),(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`compression_level`)}),(0,K.jsx)(ft,{disabled:!E.level,onChange:p,options:rn.map(e=>({...e,label:i(e.label)})),value:E.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,K.jsxs)(cn,{$stack:!0,children:[(0,K.jsx)(ln,{children:i(`destination`)}),(0,K.jsxs)(fn,{children:[(0,K.jsx)(pn,{title:o,children:o}),(0,K.jsx)(hn,{disabled:w,onClick:()=>void S(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,K.jsxs)(mn,{children:[(0,K.jsx)(hn,{disabled:w,onClick:n,type:`button`,children:i(`cancel`)}),(0,K.jsx)(gn,{disabled:w||!c.trim()||O&&v.length===0,onClick:()=>void j(),type:`button`,children:i(w?`compressing`:`compress`)})]})]})}),document.body)}var on=s(rt)`
    width: min(490px, 100%);
    padding: 18px;
`,sn=s(nt)`
    margin: 0 0 18px;
`,cn=s.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,ln=s.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,un=s(at)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,dn=s.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,fn=s.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,pn=s.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mn=s(B)`
    margin-top: 20px;
`,hn=s(tt)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,gn=s(Qe)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function _n({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=y(),[c,l]=(0,G.useState)(t),[u,d]=(0,G.useState)(i??r?.[0]?.value),f=(0,G.useRef)(null);ct({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,G.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,$t.createPortal)((0,K.jsx)(it,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,K.jsxs)(vn,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(yn,{as:`h3`,children:e}),(0,K.jsx)(bn,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,K.jsx)(xn,{children:r.map(e=>(0,K.jsx)(Sn,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,K.jsxs)(Cn,{children:[(0,K.jsx)(et,{onClick:a,type:`button`,children:s(`cancel`)}),(0,K.jsx)(wn,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var vn=s(rt)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,yn=s(nt)`
    margin-bottom: 14px;
    font-size: 13px;
`,bn=s(ot)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,xn=s.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Sn=s.button`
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
`,Cn=s(B)`
    margin-top: 18px;
`,wn=s(Qe)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Tn({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=y(),o=(0,G.useRef)(null);return ct({onCancel:r,initialFocus:o}),(0,$t.createPortal)((0,K.jsx)(it,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,K.jsxs)(Dn,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsx)(nt,{children:a(`the_program_is_running`)}),(0,K.jsx)(On,{children:t}),(0,K.jsx)(kn,{children:e.map(e=>(0,K.jsx)(En,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,K.jsxs)(B,{children:[(0,K.jsx)(tt,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,K.jsx)($e,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function En({program:e,title:t}){let n=ne(e.path,!1,!0);return(0,K.jsxs)(An,{title:e.path,children:[(0,K.jsx)(jn,{children:n?(0,K.jsx)(Mn,{alt:``,src:n}):(0,K.jsx)(Nn,{})}),(0,K.jsxs)(Pn,{children:[(0,K.jsx)(Fn,{children:e.name}),(0,K.jsx)(In,{children:t})]})]})}var Dn=s(rt)`
    width: min(520px, 100%);
`,On=s.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,kn=s.div`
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
`,An=s.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,jn=s.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Mn=s.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Nn=s.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Pn=s.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Fn=s.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,In=s.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;async function Ln(e){return p.available?await p.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function Rn(e){return p.available?await p.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var zn=4,Bn=1024,Vn=new Map,Hn=new Map,Un=[],Wn=0;De(()=>{ke()&&Jn()});function J(e,t){return`${t} ${e}`}function Gn(e){if(!Vn.has(e))return;let t=Vn.get(e)??null;return Vn.delete(e),Vn.set(e,t),t}function Kn(e,t){for(Vn.delete(e),Vn.set(e,t);Vn.size>Bn;){let e=Vn.keys().next().value;if(e===void 0)break;Vn.delete(e)}}function qn(e){return e.error==null?typeof e.text==`string`&&e.text.length>0?{cache:!0,text:e.text}:{cache:!0,text:null}:{cache:!1,text:null}}function Jn(){if(ke())for(;Wn<zn&&Un.length>0;){let e=0;for(let t=1;t<Un.length;t++)Un[t].priority<Un[e].priority&&(e=t);Yn(Un.splice(e,1)[0])}}function Yn(e){e.started=!0,Wn+=1,Rn(e.path).then(t=>{let n=qn(t);n.cache&&Kn(e.key,n.text),Xn(e,n.text)},()=>Xn(e,null))}function Xn(e,t){if(!e.settled){e.settled=!0,Hn.get(e.key)===e&&Hn.delete(e.key),--Wn,Jn();for(let n of e.waiters)n(t)}}function Y(e){if(e.settled||e.started)return;e.settled=!0,Hn.delete(e.key);let t=Un.indexOf(e);t>=0&&Un.splice(t,1)}function Zn(e,t,n,r){let i=Gn(e);if(i!==void 0)return r(i),()=>{};let a=Hn.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},Hn.set(e,a),Un.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),Jn(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&Y(a)},0))}}function Qn(e,t=0,n=0){let r=e?J(e,t):null,[i,a]=(0,G.useState)(null);if((0,G.useEffect)(()=>{if(!r||!e){a(null);return}let t=Gn(r);if(t!==void 0)a({key:r,text:t});else return a(null),Zn(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=Gn(r);return o===void 0?null:o}function X(e){return Number.isFinite(e)&&e>0?e:0}function $n(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function er(e,t){e.volume=t,e.muted=t<=0}function tr(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=X(t);return r>0?Math.min(n,r):n}var nr=.05;function rr(e,t,n,r){let i=X(r);return e||t&&i>0&&n>=i-nr?`replay`:t?`play`:`pause`}function ir(e,t,n,r){return rr(e,t,n,r)}function ar(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}var or=`yafm.preview.volume`,sr=`yafm.preview.volume.audible`,cr=null,lr=null,ur=new Set;function dr(){return cr??=$n(Ne(or,1))}function fr(){if(lr===null){let e=dr(),t=e>0?e:$n(Ne(sr,1));lr=t>0?t:1}return lr}function pr(e){let t=$n(e),n=t!==dr();if(t>0&&t!==fr()&&(lr=t,Fe(sr,t)),n){cr=t,Fe(or,t);for(let e of ur)e()}}function mr(e){return ur.add(e),()=>{ur.delete(e)}}function hr(){return(0,G.useSyncExternalStore)(mr,dr,dr)}function gr(){let e=hr();return{volume:e,changeVolume:e=>pr(e),toggleMute:()=>pr(e>0?0:fr())}}function _r(e,t,n){let r=hr(),[i,a]=(0,G.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,G.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{pr(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:fr())}}var vr={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function yr(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var Z=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??vr,this.durationMs=n.durationMs??160,this.level=yr(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=yr(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=yr(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},br=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new Z(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=$n(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=$n(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),er(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),er(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),er(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||er(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),er(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function xr(e,t,n,r=!0){let i=(0,G.useRef)(null);i.current??=new br;let a=i.current;return(0,G.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,G.useEffect)(()=>()=>a.dispose(),[a]),a}function Sr({size:e=16,...t}){return(0,K.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,K.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,K.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,K.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function Cr({size:e=16,...t}){return(0,K.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,K.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,K.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function wr(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Tr=s.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,Er=s(Tr)`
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
`,Dr=s.button`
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
`,Or=s.div`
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
`,kr=s.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Ar=s.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,jr=s.button`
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
`,Mr=s.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function Nr({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,K.jsxs)(Mr,{"data-media-volume":``,onClick:Le,onKeyUp:Le,onPointerUp:Le,children:[(0,K.jsx)(jr,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,K.jsx)(Cr,{size:15}):(0,K.jsx)(Sr,{size:15})}),(0,K.jsx)(V,{$fill:st(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var Pr=s.div`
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
`,Fr=s.span`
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
`;function Ir({src:e,autoplay:t}){let n=y(),r=(0,G.useRef)(null),i=(0,G.useRef)(!1),[a,s]=(0,G.useState)(!1),[c,l]=(0,G.useState)(!1),[d,f]=(0,G.useState)(0),[p,m]=(0,G.useState)(0),[h,g]=(0,G.useState)(!1),{volume:_,changeVolume:v,toggleMute:b}=gr(),x=xr(r,_,e,!h);(0,G.useEffect)(()=>{i.current=!1,s(!1),l(!1),f(0),m(0),g(!1)},[e]);let S=()=>{let e=r.current;if(!e)return;let t=x.isPausing()?`play`:rr(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(s(!1),x.pause(e)):(t===`replay`&&(e.currentTime=0,m(0)),s(!0),x.play(e,()=>{r.current===e&&s(!1)}))};return h?(0,K.jsxs)(Pr,{children:[(0,K.jsx)(Rr,{"aria-hidden":!0,children:(0,K.jsx)(u,{size:76})}),(0,K.jsx)(Fr,{children:n(`cannot_play_this_format_here`)})]}):(0,K.jsxs)(Lr,{onClick:S,onPointerEnter:()=>l(!0),onPointerLeave:()=>l(!1),children:[(0,K.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;s(!0),x.play(n,()=>{r.current===n&&s(!1)})},onDurationChange:e=>f(X(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;x.handleEnded(t),s(!1),m(X(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(s(!1),g(!0))},onLoadedMetadata:e=>{f(X(e.currentTarget.duration)),m(e.currentTarget.currentTime)},onPause:e=>{x.handlePause(e.currentTarget),s(!1)},onPlay:e=>{x.handlePlay(e.currentTarget),s(!0)},onSeeked:e=>{m(e.currentTarget.currentTime),s(!e.currentTarget.paused&&!x.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||m(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),(0,K.jsx)(Rr,{"aria-hidden":!0,children:(0,K.jsx)(u,{size:76})}),!a&&(0,K.jsx)(Dr,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),S()},title:n(`play`),type:`button`,children:(0,K.jsx)(o,{size:28})}),(0,K.jsxs)(Or,{$visible:c,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(kr,{children:[(0,K.jsx)(`span`,{children:wr(p)}),(0,K.jsx)(`span`,{children:wr(d)})]}),(0,K.jsxs)(Ar,{children:[(0,K.jsx)(V,{$fill:st(p,0,d),"aria-label":n(`seek`),max:d,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=tr(Number(e.target.value),X(t.duration));t.currentTime=n,m(n)},step:.1,type:`range`,value:Math.min(p,d)}),(0,K.jsx)(Nr,{muteLabel:n(`mute`),onToggleMute:b,onVolumeChange:v,unmuteLabel:n(`unmute`),volume:_,volumeLabel:n(`volume`)})]})]})]})}var Lr=s(Tr)`
    cursor: pointer;
`,Rr=s.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,zr=960,Br=540;function Vr({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=y(),[a,s]=(0,G.useState)(`connecting`),[c,l]=(0,G.useState)(!1),[u,d]=(0,G.useState)(!1),[f,p]=(0,G.useState)(0),[m,g]=(0,G.useState)(0),[_,v]=(0,G.useState)(null),[b,x]=(0,G.useState)(null),{volume:S,changeVolume:C,toggleMute:w}=_r(n,r,e),T=(0,G.useRef)(null),E=(0,G.useRef)(null),D=(0,G.useRef)(null),O=(0,G.useRef)(null),k=(0,G.useRef)(b),M=(0,G.useRef)(0),N=(0,G.useRef)(r),ee=(0,G.useRef)(a),ne=(0,G.useRef)(!1),P=(0,G.useRef)(!1),F=(0,G.useRef)(!1),I=(0,G.useRef)(!1),re=(0,G.useRef)(!0),ie=(0,G.useRef)(0);k.current=b,N.current=r,ee.current=a;let ae=e=>{let t=k.current?.key;l(!0);let n=()=>{k.current?.key===t&&E.current===e&&(F.current=!1,l(!1))};try{e.play().catch(n)}catch{n()}},oe=()=>{ne.current||(ne.current=!0,F.current=!1,I.current=!1,l(!1),s(`error`))},se=(t,n)=>{let r=O.current;if(!r)return;let i=M.current,a=tr(t,i);if(i>0&&a>=i){P.current=!0,F.current=!1,I.current=!1,E.current?.pause(),l(!1),g(i);return}let o=ar(a*1e3,i*1e3);D.current=null,v(null),P.current=!1,I.current=!1,F.current=n,l(n),g(a),x({key:++ie.current,url:j(r,e,o,zr,Br),offsetSeconds:o/1e3})};(0,G.useEffect)(()=>{let t=!0;return s(`connecting`),l(!1),d(!1),p(0),g(0),v(null),x(null),ne.current=!1,D.current=null,P.current=!1,F.current=!1,I.current=!1,re.current=!0,O.current=null,M.current=0,k.current=null,(async()=>{let n=await A();if(!t)return;if(!n){oe();return}let r=await te(n,e);if(!t)return;if(!r){oe();return}O.current=n;let i=X(r.durationMs/1e3);M.current=i,p(i),x({key:++ie.current,url:j(n,e,0,zr,Br),offsetSeconds:0})})(),()=>{t=!1}},[e]),(0,G.useEffect)(()=>De(e=>{let t=E.current;t&&(e?I.current&&(I.current=!1,!P.current&&ee.current===`ready`&&t.paused&&ae(t)):t.paused||(I.current=!0,t.pause()))}),[]),(0,G.useEffect)(()=>{let e=E.current;e&&er(e,S)},[S,b?.key]);let ce=()=>{if(a!==`ready`)return;let e=E.current;if(!e)return;let t=k.current?.offsetSeconds??0,n=ir(P.current,e.paused,t+e.currentTime,M.current);n===`replay`?se(0,!0):n===`pause`?(F.current=!1,I.current=!1,e.pause(),l(!1)):ae(e)},le=(e,t)=>{if(e!==E.current||k.current?.key!==t.key)return;if(M.current<=0){let t=X(e.duration);t>0&&(M.current=t,p(t))}s(`ready`),g(t.offsetSeconds);let n=re.current;re.current=!1;let r=(n?N.current:F.current)&&ke();F.current=!1,r&&ae(e)},ue=e=>{e===E.current&&(P.current=!0,F.current=!1,I.current=!1,l(!1),g(M.current))},de=e=>{let t=tr(e,M.current);D.current=t,v(t)},fe=()=>{let e=D.current;e!==null&&(D.current=null,v(null),se(e,(c||F.current)&&!P.current))},pe=e=>{e===E.current&&e.error?.code!==1&&oe()};return a===`error`?(0,K.jsxs)(Pr,{children:[t?(0,K.jsx)(`img`,{alt:``,src:t}):(0,K.jsx)(h,{size:64}),(0,K.jsx)(Fr,{children:i(`cannot_play_this_format_here`)})]}):(0,K.jsxs)(Er,{onClick:ce,onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),ref:T,children:[a!==`ready`&&(t?(0,K.jsx)(Pr,{children:(0,K.jsx)(`img`,{alt:``,src:t})}):(0,K.jsx)(h,{size:64})),b&&(0,K.jsx)(`video`,{controls:!1,onDurationChange:e=>{if(M.current>0)return;let t=X(e.currentTarget.duration);t>0&&(M.current=t,p(t))},onEnded:e=>ue(e.currentTarget),onError:e=>pe(e.currentTarget),onLoadedMetadata:e=>le(e.currentTarget,b),onPause:e=>{e.currentTarget===E.current&&!P.current&&l(!1)},onPlay:e=>{e.currentTarget===E.current&&l(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==E.current||P.current)return;let n=M.current,r=b.offsetSeconds+t.currentTime;g(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:t??void 0,preload:`auto`,ref:E,src:b.url},b.key),a===`connecting`&&(0,K.jsx)(Fr,{children:i(`loading`)}),a===`ready`&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Dr,{$play:!0,$visible:!c,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),ce()},title:i(`play`),type:`button`,children:(0,K.jsx)(o,{size:28})}),(0,K.jsxs)(Or,{$visible:u,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(kr,{children:[(0,K.jsx)(`span`,{children:wr(m)}),(0,K.jsx)(`span`,{children:wr(f)})]}),(0,K.jsxs)(Ar,{children:[(0,K.jsx)(V,{$fill:st(_??m,0,f||0),"aria-label":i(`seek`),max:f||0,min:0,onBlur:fe,onChange:e=>de(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&fe()},onPointerCancel:fe,onPointerUp:fe,step:.1,type:`range`,value:Math.min(_??m,f||0)}),(0,K.jsx)(Nr,{muteLabel:i(`mute`),onToggleMute:w,onVolumeChange:C,unmuteLabel:i(`unmute`),volume:S,volumeLabel:i(`volume`)})]})]})]})]})}function Hr(e){return e.replace(/\/+$/,``)}function Ur(e,t,n){return`${Hr(e)}/model?path=${encodeURIComponent(t)}`+(n?`&format=${n}`:``)}function Wr(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e&&e!==`.`&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function Gr(e,t,n){return`${Hr(e)}/model?path=${encodeURIComponent(t)}&resource=${encodeURIComponent(Wr(n))}`}function Kr(e,t,n){if(!n||/^(?:data|blob):/i.test(n))return n;let r=Hr(e),i=r?`${r}/`:``,a=n=>{if(n===`model`||n.startsWith(`model?`)||n.startsWith(`model/`))return null;let r=n.split(/[?#]/,1)[0];if(!r)return null;let i=Wr(r);return i?Gr(e,t,i):null};if(/^[a-z][a-z0-9+.-]*:/i.test(n)||n.startsWith(`//`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return n}if(n.startsWith(`/`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return!r&&!n.startsWith(`/model?`)&&!n.startsWith(`/data/`)?a(n.slice(1))??n:n}return Gr(e,t,n)}function Q(e){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0}function qr(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return{format:typeof t.format==`string`?t.format:``,meshes:Q(t.meshes),vertices:Q(t.vertices),triangles:Q(t.triangles),materials:Q(t.materials),animations:Q(t.animations),width:Q(t.width),height:Q(t.height),depth:Q(t.depth)}}async function Jr(e,t){try{let n=await fetch(`${Hr(e)}/modelinfo?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?qr(await n.json()):null}catch{return null}}async function Yr(e){try{return await Jr(await N(),e)}catch{return null}}function Xr(e){let t=new Set;e.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let r=n.material;Array.isArray(r)?r.forEach(e=>t.add(e)):r&&t.add(r)});for(let e of t){for(let t of Object.values(e)){let e=t;e&&typeof e==`object`&&e.isTexture&&e.dispose()}e.dispose()}}function Zr(e,t=!1){return new e.MeshStandardMaterial({color:t?0xffffff:0xaab8c8,metalness:.22,roughness:.58,vertexColors:t,side:e.DoubleSide})}async function Qr(e,t,n,r,i,a){switch(t){case`.glb`:case`.gltf`:case`.vrm`:case`.blend`:{let{GLTFLoader:e}=await ht(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-v4XYzPRC.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]));return(await new e(n).loadAsync(a)).scene}case`.obj`:{let{OBJLoader:e}=await ht(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-B7gxoXGs.js`);return{OBJLoader:e}},__vite__mapDeps([3,1])),t=new e(n),o=`${R(i).replace(/\.[^.]+$/,``)}.mtl`;try{let{MTLLoader:e}=await ht(async()=>{let{MTLLoader:e}=await import(`./MTLLoader-CBDCDgQy.js`);return{MTLLoader:e}},__vite__mapDeps([4,1])),a=await new e(n).loadAsync(Gr(r,i,o));a.preload(),t.setMaterials(a)}catch{}return await t.loadAsync(a)}case`.stl`:{let{STLLoader:t}=await ht(async()=>{let{STLLoader:e}=await import(`./STLLoader-VJGOcLBr.js`);return{STLLoader:e}},__vite__mapDeps([5,1])),r=await new t(n).loadAsync(a);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,Zr(e))}case`.ply`:{let{PLYLoader:t}=await ht(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-BTS0g1S2.js`);return{PLYLoader:e}},__vite__mapDeps([6,1])),r=await new t(n).loadAsync(a);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,Zr(e,!!r.attributes.color))}case`.fbx`:{let{FBXLoader:e}=await ht(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-G-o_fFED.js`);return{FBXLoader:e}},__vite__mapDeps([7,1,8]));return await new e(n).loadAsync(a)}case`.dae`:{let{ColladaLoader:e}=await ht(async()=>{let{ColladaLoader:e}=await import(`./ColladaLoader-By3vzv8R.js`);return{ColladaLoader:e}},__vite__mapDeps([9,1])),t=await new e(n).loadAsync(a);if(!t?.scene)throw Error(`The COLLADA file has no scene`);return t.scene}case`.3ds`:{let{TDSLoader:e}=await ht(async()=>{let{TDSLoader:e}=await import(`./TDSLoader-tFEim--C.js`);return{TDSLoader:e}},__vite__mapDeps([10,1]));return await new e(n).loadAsync(a)}case`.3mf`:{let{ThreeMFLoader:e}=await ht(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-CkrcvV_q.js`);return{ThreeMFLoader:e}},__vite__mapDeps([11,1,8,2]));return await new e(n).loadAsync(a)}case`.amf`:{let{AMFLoader:e}=await ht(async()=>{let{AMFLoader:e}=await import(`./AMFLoader-DqfIET-h.js`);return{AMFLoader:e}},__vite__mapDeps([12,1,8]));return await new e(n).loadAsync(a)}case`.usdz`:{let{USDLoader:e}=await ht(async()=>{let{USDLoader:e}=await import(`./USDLoader-CmmrNTtH.js`);return{USDLoader:e}},__vite__mapDeps([13,1,8]));return await new e(n).loadAsync(a)}default:throw Error(`No 3D loader for ${t||`this format`}`)}}function $r(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e))}function ei(e){return(e>=100?e.toFixed(0):e>=1?e.toFixed(3):e.toPrecision(2)).replace(/\.?0+(?=$|e)/,``)}function ti(e){let t=[];return e.format&&t.push(e.format.toUpperCase()),e.triangles>0?t.push(`${$r(e.triangles)} tris`):e.vertices>0&&t.push(`${$r(e.vertices)} verts`),e.meshes===1?t.push(`1 mesh`):e.meshes>1&&t.push(`${e.meshes} meshes`),e.materials>0&&t.push(`${e.materials} mat${e.materials===1?``:`s`}`),(e.width>0||e.height>0||e.depth>0)&&t.push(`${ei(e.width)} × ${ei(e.height)} × ${ei(e.depth)}`),t}function ni({path:e,poster:t,version:n=0,className:r}){let i=Ee(e)===`.blend`,a=(0,G.useRef)(null),o=(0,G.useRef)(null),s=(0,G.useRef)(null),[c,u]=(0,G.useState)(!1),[d,f]=(0,G.useState)(!1),[p,m]=(0,G.useState)(null);(0,G.useEffect)(()=>{let t=!0;return m(null),Yr(e).then(e=>{t&&m(e)}),()=>{t=!1}},[e,n]),(0,G.useEffect)(()=>{let t=!1,n=!1,r=()=>{};u(!1),f(!1),s.current=null;let c=()=>{t||(s.current=null,u(!1),f(!0))};return(async()=>{try{let l=await N(),d=Ur(l,e,i?`glb`:void 0);if(t)return;let f=a.current,p=o.current;if(!f||!p)return;let m=await ht(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),{OrbitControls:h}=await ht(async()=>{let{OrbitControls:e}=await import(`./OrbitControls-n0dh6gXg.js`);return{OrbitControls:e}},__vite__mapDeps([15,1]));if(t)return;let g;try{g=new m.WebGLRenderer({canvas:p,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{c();return}g.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),g.outputColorSpace=m.SRGBColorSpace,g.toneMapping=m.ACESFilmicToneMapping,g.toneMappingExposure=1.05,g.setClearColor(0,0),g.setSize(Math.max(1,f.clientWidth),Math.max(1,f.clientHeight),!1);let _=new m.Scene,v=new m.PerspectiveCamera(38,1,.01,1e3),y=new m.HemisphereLight(0xffffff,3489874,1.6),b=new m.DirectionalLight(0xffffff,2.4);b.position.set(4,6,5);let x=new m.DirectionalLight(0xa9c6ff,.9);x.position.set(-5,-2,-4),_.add(y,b,x);let S=new h(v,p);S.enableDamping=!0,S.dampingFactor=.08,S.enablePan=!1,S.rotateSpeed=.85,S.zoomSpeed=.9,S.touches.ONE=m.TOUCH.ROTATE,S.touches.TWO=m.TOUCH.DOLLY_ROTATE;let C=null,w=null,T=0,E=!1,D=!1,O=new m.Vector3(0,0,5),k=()=>{if(T=0,t||n)return;let e=S.update();g.render(_,v),(E||e)&&A()},A=()=>{t||n||T!==0||(T=requestAnimationFrame(k))},j=()=>{E=!0,A()},M=()=>{E=!1,A()},ee=()=>{v.position.copy(O),S.target.set(0,0,0),S.update(),A()},te=e=>{let t=new m.Box3().setFromObject(e);if(t.isEmpty())throw Error(`The model has no visible geometry`);let n=t.getSize(new m.Vector3),r=t.getCenter(new m.Vector3);e.position.sub(r);let i=Math.max(n.length()/2,Math.max(n.x,n.y,n.z)*.5,1e-4),a=Math.max(1,f.clientWidth)/Math.max(1,f.clientHeight),o=m.MathUtils.degToRad(v.fov/2),s=i/Math.sin(o)*(a<1?1/a:1)*1.18;v.aspect=a,v.near=Math.max(s/2e3,i*5e-4,1e-4),v.far=s+i*12,v.updateProjectionMatrix(),O.set(1,.68,1).normalize().multiplyScalar(s),v.position.copy(O),v.lookAt(0,0,0),S.target.set(0,0,0),S.minDistance=i*.05,S.maxDistance=s*12,S.update(),D=!0,A()},ne=()=>{let e=Math.max(1,f.clientWidth),t=Math.max(1,f.clientHeight);g.setSize(e,t,!1),D&&(v.aspect=e/t,v.updateProjectionMatrix(),A())},P=e=>{e.preventDefault(),c(),r()};r=()=>{n||(n=!0,T!==0&&cancelAnimationFrame(T),T=0,w?.disconnect(),w=null,p.removeEventListener(`webglcontextlost`,P),S.removeEventListener(`change`,A),S.removeEventListener(`start`,j),S.removeEventListener(`end`,M),S.dispose(),C&&=(_.remove(C),Xr(C),null),g.dispose())},w=new ResizeObserver(ne),w.observe(f),p.addEventListener(`webglcontextlost`,P),S.addEventListener(`change`,A),S.addEventListener(`start`,j),S.addEventListener(`end`,M),s.current=ee;let F=new m.LoadingManager;F.setURLModifier(t=>Kr(l,e,t));let I=await Qr(m,Ee(e),F,l,e,d);if(t){Xr(I);return}let re=Zr(m),ie=!1;if(I.traverse(e=>{if(!e.isMesh)return;let t=e;t.material&&(!Array.isArray(t.material)||t.material.length>0)||(t.material=re,ie=!0)}),ie||re.dispose(),_.add(I),C=I,te(I),t)return;u(!0),A()}catch{r(),c()}})(),()=>{t=!0,s.current=null,r()}},[e,n,i]);let h=(c||i)&&p?ti(p):[];return(0,K.jsxs)(ri,{className:r,onDoubleClick:()=>s.current?.(),ref:a,children:[(0,K.jsx)(`canvas`,{"aria-label":`3D model preview`,ref:o}),!c&&(t?(0,K.jsx)(ii,{alt:``,decoding:`async`,draggable:!1,src:t}):(0,K.jsx)(ai,{$failed:d,children:(0,K.jsx)(l,{size:56})})),h.length>0&&(0,K.jsx)(oi,{children:h.map(e=>(0,K.jsx)(`span`,{children:e},e))})]})}var ri=s.div`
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
`,ii=s.img`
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
`,ai=s.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed:e})=>e?.55:.45};
    pointer-events: none;
`,oi=s.div`
    position: absolute;
    left: 8px;
    bottom: 8px;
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
`,si=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),ci=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),li=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function ui({info:e,width:t,onWidth:n,onWidthCommit:i,open:a=!0,platform:s,videoAudio:c,videoAutoplay:l,selectionNote:u,emptyNote:d}){let f=y(),p=(0,G.useSyncExternalStore)(ae,M,M)?.previewAudioAutoplay??!1,[m,g]=(0,G.useState)(null),[_,v]=(0,G.useState)(!1),b=s===`windows`||s===`linux`,[x,S]=(0,G.useState)(!1),[T,E]=(0,G.useState)(!1),[D,O]=(0,G.useState)(0),[k,A]=(0,G.useState)(0),[j,N]=(0,G.useState)(null),[te,I]=(0,G.useState)(!1),ie=(0,G.useRef)(null),oe=(0,G.useRef)(null),se=(0,G.useRef)(null),ce=(0,G.useRef)(null),le=(0,G.useRef)(n);le.current=n;let ue=(0,G.useRef)(i);ue.current=i;let[de,fe]=(0,G.useState)(()=>{let e=Ne(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,G.useEffect)(()=>()=>{se.current?.frame&&cancelAnimationFrame(se.current.frame),ce.current?.frame&&cancelAnimationFrame(ce.current.frame),se.current=null,ce.current=null},[]);let pe=a?e?.path??null:null,me=ee(pe),L=pe?ve(pe)?me:pe:null,he=e?di(e.name):``,ge=!!e&&!e.isDirectory&&si.has(he),_e=!!e&&!e.isDirectory&&ci.has(he),ye=!!e&&!e.isDirectory&&li.has(he),be=!!e&&!e.isDirectory&&We(e.name)===`model`,xe=!!e&&!e.isDirectory&&he===`pdf`,Se=!!e&&!e.isDirectory&&!ge&&!_e&&!ye&&!be&&!xe,Ce=j?.path===L?j.preview:null,we=Ce?.text!=null,Te=P(ge?L:null,512,e?.modified??0),Ee=P(ye?L:null,1024,e?.modified??0),De=P(be?L:null,1024,e?.modified??0),R=re(ge||_e?L:null,e?.modified??0,he),Oe=F(xe?L:null,e?.modified??0),ke=ne(!ge&&!_e&&!ye&&!be&&!xe&&!we?L:null,e?.isDirectory??!1,!0),Ae=Math.max(40,Math.min(de-56,160)),{volume:je,changeVolume:Me,toggleMute:Pe}=_r(c,l,R),Ie=xr(ie,je,R,!!(ge&&R&&!_&&m!==R));if((0,G.useEffect)(()=>{g(null),v(!1),S(!1),E(!1),O(0),A(0)},[R]),(0,G.useEffect)(()=>{g(null),v(!1),I(!1)},[pe,c,s]),(0,G.useEffect)(()=>{if(!L||!Se){N(null);return}let e=!0;return N(null),Ln(L).then(t=>{e&&N({path:L,preview:t})},()=>{e&&N({path:L,preview:{text:null,truncated:!1,error:f(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[L,Se]),!e&&!d)return null;let Le=()=>{n(320),i?.(320)},Re=e=>{let n=oe.current?.getBoundingClientRect().width??t;se.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},ze=e=>{let t=se.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,le.current(t.latest))})))},Be=e=>{let t=se.current;se.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,le.current(t.latest)),t.moved&&ue.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},Ve=e=>{ce.current={y:e.clientY,height:de,latest:de,applied:de,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},He=e=>{let t=ce.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,fe(t.latest))})))},Ue=e=>{let t=ce.current;ce.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,fe(t.latest)),t.moved&&Fe(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,K.jsxs)(fi,{$open:a,children:[a&&(0,K.jsx)(pi,{onPointerDown:Re,onPointerMove:ze,onPointerUp:Be,onDoubleClick:Le,title:f(`drag_to_resize_double_click_to_reset`)}),(0,K.jsx)(mi,{$open:a,ref:oe,style:{width:a?t:0},children:(0,K.jsxs)(hi,{children:[(0,K.jsx)(r,{size:56}),(0,K.jsx)(`span`,{children:d})]})})]});let Ge=()=>{let e=ie.current;if(!e)return;let t=Ie.isPausing()?`play`:ir(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(S(!1),Ie.pause(e)):(t===`replay`&&(e.currentTime=0,A(0)),S(!0),Ie.play(e,()=>{ie.current===e&&S(!1)}))};return(0,K.jsxs)(fi,{$open:a,children:[a&&(0,K.jsx)(pi,{onPointerDown:Re,onPointerMove:ze,onPointerUp:Be,onDoubleClick:Le,title:f(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(mi,{$open:a,ref:oe,style:{width:a?t:0},children:[(0,K.jsx)(gi,{style:{height:de},children:ge?R?_?Te?(0,K.jsx)(`img`,{alt:``,src:Te}):(0,K.jsx)(h,{size:64}):m===R?(0,K.jsx)(Vr,{path:L,poster:Te,videoAudio:c,videoAutoplay:l},R):(0,K.jsxs)(Er,{onPointerEnter:()=>E(!0),onPointerLeave:()=>E(!1),children:[(0,K.jsx)(`video`,{autoPlay:l,controls:!1,onClick:Ge,onDurationChange:e=>O(X(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Ie.handleEnded(t),S(!1),A(X(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Ie.handleEnded(e.currentTarget),S(!1),b?g(R):v(!0))},onLoadedMetadata:e=>{O(X(e.currentTarget.duration)),A(e.currentTarget.currentTime)},onPause:e=>{Ie.handlePause(e.currentTarget),S(!1)},onPlay:e=>{Ie.handlePlay(e.currentTarget),S(!0)},onSeeked:e=>{A(e.currentTarget.currentTime),S(!e.currentTarget.paused&&!Ie.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||A(e.currentTarget.currentTime)},playsInline:!0,poster:Te??void 0,preload:`metadata`,ref:ie,src:R},R),(0,K.jsx)(Dr,{$play:!0,$visible:!x,onClick:Ge,title:f(`play`),type:`button`,children:(0,K.jsx)(o,{size:28})}),(0,K.jsxs)(Or,{$visible:T,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(kr,{children:[(0,K.jsx)(`span`,{children:wr(k)}),(0,K.jsx)(`span`,{children:wr(D)})]}),(0,K.jsxs)(Ar,{children:[(0,K.jsx)(V,{$fill:st(k,0,D||0),"aria-label":f(`seek`),max:D||0,min:0,onChange:e=>{let t=ie.current;if(!t)return;let n=tr(Number(e.target.value),X(t.duration));t.currentTime=n,A(n)},step:.1,type:`range`,value:Math.min(k,D||0)}),(0,K.jsx)(Nr,{muteLabel:f(`mute`),onToggleMute:Pe,onVolumeChange:Me,unmuteLabel:f(`unmute`),volume:je,volumeLabel:f(`volume`)})]})]})]}):Te?(0,K.jsx)(`img`,{alt:``,src:Te}):(0,K.jsx)(h,{size:64}):_e?R?(0,K.jsx)(Ir,{autoplay:p,src:R}):(0,K.jsx)(h,{size:64}):be?L?(0,K.jsx)(ni,{path:L,poster:De,version:e.modified},L):(0,K.jsx)(C,{name:w(e.name),size:Ae}):ye&&Ee?(0,K.jsx)(_i,{children:(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:Ee})}):xe&&Oe&&!te?(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>I(!0),src:Oe}):xe?(0,K.jsx)(h,{size:64}):Se&&Ce?.text!=null?(0,K.jsxs)(yi,{children:[(0,K.jsx)(bi,{children:Ce.text}),Ce.truncated&&(0,K.jsx)(xi,{children:f(`showing_the_first_256_kb`)})]}):ke?(0,K.jsx)(`img`,{alt:``,height:Ae,src:ke,width:Ae}):e.isDirectory?(0,K.jsx)(r,{size:Ae}):(0,K.jsx)(C,{name:w(e.name),size:Ae})}),(0,K.jsx)(vi,{onDoubleClick:()=>{fe(210),Fe(`yafm.preview.media.height`,210)},onPointerDown:Ve,onPointerMove:He,onPointerUp:Ue,title:f(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Si,{children:[(0,K.jsx)(Ci,{title:e.path,children:e.name}),u&&(0,K.jsx)(wi,{children:u}),(0,K.jsx)(Ti,{children:e.fields.map(e=>(0,K.jsxs)(Ei,{children:[(0,K.jsx)($,{children:e.label}),(0,K.jsx)(Di,{title:e.value,children:e.time===void 0?e.value:(0,K.jsx)(Qt,{value:e.time})})]},e.label))})]})]})]})}function di(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var fi=s.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,pi=s.div`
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
`,mi=s.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${d}
    /* Keep the vertical gap while closing so the card's top edge stays put; only the right gap
       follows the width collapse. */
    margin: 8px ${({$open:e})=>e?`8px`:`0`} 8px 0;
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1),
        margin-right 180ms cubic-bezier(0.22, 1, 0.36, 1),
        border-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,hi=s.div`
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
`,gi=s.div`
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
`,_i=s.div`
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
`,vi=s.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,yi=s.div`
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
`,bi=s.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,xi=s.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Si=s.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Ci=s.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,wi=s.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Ti=s.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Ei=s.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,$=s.span`
    color: var(--text-muted);
`,Di=s.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Oi=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function ki(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||Oi.has(e.slice(t+1).toLowerCase())}function Ai(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}var ji=`application/x-yafm-paths`,Mi=[ji,`text/uri-list`];function Ni(e){return e?.types.some(e=>Mi.includes(e.toLowerCase()))??!1}function Pi(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(ji);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Ii).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Fi=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Ii(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Fi?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Li(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function Ri(e,t,n=!0){e.dataTransfer.setData(ji,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Li).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function zi({items:n,clipboardItems:r,clipboardMove:i,visible:a,position:o,currentDirectory:s,onPosition:c,onPositionCommit:l,onAdd:u,onRemove:d,onClear:f,onClose:p,onCopyToClipboard:h,onTransfer:g}){let _=y(),[v,b]=(0,G.useState)(()=>new Set),[x,S]=(0,G.useState)(!1),C=(0,G.useRef)(null),w=(0,G.useRef)(0),T=(0,G.useRef)(null),E=(0,G.useMemo)(()=>n.filter(e=>v.has(e.path)),[n,v]),D=(0,G.useMemo)(()=>r.filter(e=>v.has(e.path)),[r,v]),O=(0,G.useRef)(null);if((0,G.useEffect)(()=>{if(!a)return;let e=(e,t)=>{let n=O.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Ni(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Pi(t);n.length!==0&&(t.preventDefault(),u(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[a,u]),(0,G.useEffect)(()=>()=>{w.current!==0&&cancelAnimationFrame(w.current),w.current=0,T.current=null},[]),!a)return null;let k=new Set([...n,...r].map(e=>e.path)),A=k.size>0&&[...k].every(e=>v.has(e)),j=k.size,M=e=>{b(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},N=()=>{b(A?new Set:k)},ee=e=>{C.current={x:e.clientX,y:e.clientY,left:o.x,top:o.y},e.currentTarget.setPointerCapture(e.pointerId),S(!0)},te=e=>{let t=C.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));T.current={x:n,y:r},w.current===0&&(w.current=requestAnimationFrame(()=>{w.current=0,T.current&&c(T.current)}))},ne=e=>{if(C.current){if(C.current=null,w.current!==0&&(cancelAnimationFrame(w.current),w.current=0),T.current){let e=T.current;T.current=null,c(e),l?.(e)}S(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},P=()=>{let e=E.map(e=>e.path);e.length!==0&&(d(e),b(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},F=()=>{let e=E.map(e=>e.path);e.length!==0&&h(e)},I=()=>{let e=new Map;for(let t of E)e.set(t.path,!0);for(let t of D)e.has(t.path)||e.set(t.path,i);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&g(t,s,!0),n.length>0&&g(n,s,!1),b(new Set)},re=(t,n)=>{let r=v.has(t.path);return(0,K.jsxs)(Xi,{$checked:r,draggable:!0,onClick:()=>M(t.path),onDragStart:e=>{Ri(e,r&&v.size>0?[...new Set([...E,...D].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,K.jsx)(Zi,{$checked:r,onClick:e=>{e.stopPropagation(),M(t.path)},type:`button`,children:r&&(0,K.jsx)(e,{size:8})}),(0,K.jsx)(z,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,K.jsxs)(Qi,{children:[(0,K.jsx)($i,{children:t.name}),(0,K.jsx)(ea,{children:Se(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},ie=e=>{Ni(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,K.jsxs)(Bi,{$dragging:x,"data-tray":`true`,ref:O,style:{left:o.x,top:o.y},onDragEnter:ie,onDragOver:ie,onDrop:e=>{let{paths:t}=Pi(e);t.length>0&&(e.preventDefault(),u(t))},children:[(0,K.jsxs)(Vi,{onPointerDown:ee,onPointerMove:te,onPointerUp:ne,children:[(0,K.jsxs)(Hi,{children:[(0,K.jsx)(m,{size:12}),_(`tray`),(0,K.jsx)(W,{filled:!0,padding:`0 5px`,tone:`count`,children:j})]}),(0,K.jsxs)(Ui,{onPointerDown:e=>e.stopPropagation(),children:[(0,K.jsx)(Wi,{onClick:N,title:_(A?`select_none`:`select_all`),type:`button`,children:_(A?`none`:`all`)}),(0,K.jsx)(Wi,{onClick:f,title:_(`remove_everything_from_the_tray`),type:`button`,children:_(`clear`)}),(0,K.jsx)(Gi,{onClick:p,title:_(`hide_the_tray`),type:`button`,children:(0,K.jsx)(t,{size:10})})]})]}),(0,K.jsxs)(Ki,{children:[(0,K.jsxs)(Ji,{children:[_(`in_this_app`),(0,K.jsx)(W,{filled:!0,padding:`0 5px`,tone:`count`,children:n.length})]}),n.length===0&&(0,K.jsx)(qi,{children:_(`drag_files_or_folders_here`)}),n.map(e=>re(e,!0)),r.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(Ji,{$clipboard:!0,children:[_(`clipboard`),(0,K.jsx)(W,{filled:!0,padding:`0 5px`,tone:`count`,children:r.length}),i&&(0,K.jsx)(Yi,{children:_(`cut`)})]}),r.map(e=>re(e,i))]})]}),(0,K.jsxs)(ta,{children:[(0,K.jsx)(na,{$plain:!0,disabled:E.length===0,onClick:F,title:_(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:_(`to_clipboard`)}),(0,K.jsx)(na,{disabled:v.size===0||!s,onClick:I,type:`button`,children:_(`move_here`)}),(0,K.jsx)(na,{$danger:!0,disabled:E.length===0,onClick:P,type:`button`,children:_(`remove`)})]})]})}var Bi=s.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${g}
    ${v}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,Vi=s.div`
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
`,Hi=s.span`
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
`,Ui=s.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,Wi=s.button`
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
`,Gi=s.button`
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
`,Ki=s.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,qi=s.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Ji=s.div`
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
`,Yi=s.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Xi=s.div`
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
`,Zi=s.button`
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
`,Qi=s.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,$i=s.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ea=s.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ta=s.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,na=s.button`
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
`,ra=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function ia(e,t){return Pe(e,t)}function aa(e,t){return!!e&&(t===`modified`||t===`created`)}function oa(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function sa(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:ra.compare(String(t),String(r));return i?-a:a}function ca(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function la(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function ua(e){return{labels:e.labels,fields:la(e)}}function da(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function fa(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!ia(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(aa(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=oa(t,o,n.sort));s.sort((t,r)=>sa(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function pa(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!ia(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(aa(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=oa(t,r,i.sort)}for(let e of l)d[e]=oa(t,e,i.sort);l.sort((e,t)=>sa(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];sa(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function ma(e,t){return e.isDirectory?Ge(t,e.fullPath,e.name):e.name}function ha(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return ga(a,e,0,e.length,t,n,r,i),a}function ga(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?Ge(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Ye(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function _a(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=ma(e[r],t);return n}function va(e,t,n,r,i){for(let a=n;a<r;a++)e.push(ma(t[a],i))}var ya=8e3,ba=null,xa=!1,Sa=1,Ca=new Map;function wa(){return!xa&&typeof Worker<`u`}function Ta(){xa=!0;let e=ba;if(ba=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...Ca.values()];Ca.clear();for(let e of t)e.onFailed()}function Ea(){if(ba)return ba;if(xa||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-C9flG6rK.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=Ca.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(Ca.delete(t.client),n.onFailed()))},e.onerror=()=>Ta(),e.onmessageerror=()=>Ta(),ba=e,e}catch{return xa=!0,null}}function Da(e,t){if(!Ea())return null;let n=Sa++;Ca.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{ba?.postMessage(e)}catch{Ta()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,Ca.delete(n),ba)){let e={type:`dispose`,client:n};try{ba.postMessage(e)}catch{}}}}}var Oa=200,ka=3e3,Aa=new Set,ja={},Ma=`yafm.columnWidths`,Na=64,Pa=720,Fa=160,Ia=30;function La(e,t){return`${e} ${t}`}function Ra(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function za(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=Ra(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function Ba({listing:t,loading:n,error:r,find:i=Me,view:a,showImages:o,imageStripHeight:s=190,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:d,onOpenFile:f,onSelectEntry:p,onOpenExternally:m,showCheckboxes:h=!0,openOnSingleClick:g=!1,shortcuts:_=E(),enableShortcuts:v=!0,refreshToken:b=0,onRefresh:S,onRename:C,onClipboardChanged:w,cutPaths:A=Aa,onTransfer:j,onAddToTray:M,platform:N,onAddFavorite:ee,onRemoveFavorite:te,favoritePaths:ne,onExtractArchive:P,onExtractArchiveEntries:F,onOpenAsArchive:I,onAddToStartMenu:re,onPaste:ie,confirmDelete:ae=!1,previewVideoAudio:ve=!1,previewVideoAutoplay:ye=!0,showDetails:xe=!0,onPreviewInfo:Se,onActivate:Te,groupOf:Ee,onGridScroll:De,gridFooter:Oe,allowBackgroundMenu:ke=!0,readOnly:Pe=!1,onSelectionChange:Le,onSelectionCountChange:We,selectionMenuRequest:Ge,selectionMenuId:Je,singleSelect:z=!1,pendingRename:Qe=null,pendingRenameToken:$e=0,selectMatchesToken:et=0,selectRequest:tt=null,onLoadMore:nt,onLoadRest:rt,onEnsureComplete:it,busyPaths:B=ja}){let V=y(),at=Ze(),ot=(0,G.useRef)(null),st=(0,G.useRef)(null),ct=(0,G.useRef)(null),ft=(0,G.useRef)(0),ht=(0,G.useRef)(null),gt=(0,G.useRef)(null),yt=(0,G.useRef)(0),xt=(0,G.useRef)(null),[St,Ct]=(0,G.useState)(()=>({top:0,height:640,path:t?.path??``})),wt=(0,G.useCallback)(()=>{yt.current!==0&&(cancelAnimationFrame(yt.current),yt.current=0),xt.current=null},[]),H=(0,G.useRef)(null),Dt=(0,G.useRef)(t?.path??``);Dt.current=t?.path??``;let Ot=(0,G.useRef)(!1),Mt=(0,G.useRef)(!1),Pt=(0,G.useRef)(null),Lt=(0,G.useRef)(null),[Rt,zt]=(0,G.useState)(null),Bt=bt(s,c),[Vt,Ht]=(0,G.useState)(Oa),[U,W]=(0,G.useState)(()=>new Set),[Ut,Wt]=(0,G.useState)(()=>Ie(Ma)??{}),Kt=(0,G.useRef)(U),qt=(0,G.useRef)([]);Kt.current=U,(0,G.useEffect)(()=>Le?.([...U]),[U,Le]),(0,G.useEffect)(()=>We?.(U.size),[U,We]),(0,G.useEffect)(()=>{let e=Ge;if(!e||e.token===Xt.current)return;Xt.current=e.token;let t=[...Kt.current].filter(e=>!Gt(B,e));t.length!==0&&(Yt({x:e.x,y:e.y,paths:t,background:!1}),pe().then(mn,()=>mn(!1)))},[B,Ge]);let[Jt,Yt]=(0,G.useState)(null),Xt=(0,G.useRef)(0),[Zt,Qt]=(0,G.useState)(null),[$t,en]=(0,G.useState)(null),[q,tn]=(0,G.useState)(null),[nn,rn]=(0,G.useState)(null),on=(0,G.useRef)(nn);on.current=nn;let sn=(0,G.useRef)(0),cn=(0,G.useRef)(Te);cn.current=Te;let[ln,un]=(0,G.useState)(()=>{let e=Ne(`yafm.preview.width`,320);return e>=220?e:320}),dn=(0,G.useCallback)(e=>{un(e)},[]),fn=(0,G.useCallback)(e=>{Fe(`yafm.preview.width`,e)},[]),[pn,mn]=(0,G.useState)(!1),hn=(0,G.useCallback)((e,t)=>{let n=[...Kt.current];n.length!==0&&(Yt({x:e,y:t,paths:n,background:!1}),pe().then(mn,()=>mn(!1)))},[]);(0,G.useEffect)(()=>{if(Je)return ze(Je,U.size>0?hn:null),()=>ze(Je,null)},[Je,U,hn]),(0,G.useEffect)(()=>{W(new Set),rn(null),Yt(null),H.current=null},[t?.path]),(0,G.useEffect)(()=>{W(new Set),rn(null),H.current=null},[b]);let gn=i.query.length>0,vn=(0,G.useMemo)(()=>ut.filter(e=>a.columns?.includes(e.id)),[a.columns]),yn=a.columns?.includes(`linkTarget`)??!1,bn=(0,G.useCallback)(e=>Math.min(Pa,Math.max(Na,Ut[e.id]??e.width)),[Ut]),xn=(0,G.useMemo)(()=>`minmax(160px, 1fr) ${vn.map(e=>`${bn(e)}px`).join(` `)}`.trim(),[vn,bn]),Sn=(0,G.useRef)(null),Cn=(0,G.useRef)(null),wn=()=>Math.floor(Cn.current?.getBoundingClientRect().width??Fa),En=e=>{let t=vn[0];t&&(e.preventDefault(),e.stopPropagation(),Sn.current={left:{id:t.id,start:bn(t)},startX:e.clientX,nameStart:wn()})},Dn=(e,t)=>{let n=vn[t],r=vn[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Sn.current={left:{id:n.id,start:bn(n)},right:{id:r.id,start:bn(r)},startX:e.clientX,nameStart:0})},On=e=>Wt(t=>{let n={...t};return delete n[e],je(Ma,n),n});(0,G.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=Sn.current;if(!n)return;let r=t-n.startX;Wt(e=>{if(!n.right){let t=Math.max(0,n.nameStart-Fa),i=Math.min(Math.min(Pa,n.left.start+t),Math.max(Na,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(Pa,Math.max(Na,n.left.start+r)),a=Math.min(Math.min(Pa,t-Na),Math.max(Math.max(Na,t-Pa),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{Sn.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{Sn.current&&(e!==0&&(cancelAnimationFrame(e),n()),Sn.current=null,Wt(e=>(je(Ma,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,G.useEffect)(()=>{let e=()=>Wt(()=>(je(Ma,{}),{}));return window.addEventListener(pt,e),()=>window.removeEventListener(pt,e)},[]);let kn=(0,G.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),An=i?.mode??`dim`,jn=(0,G.useDeferredValue)(kn),Mn=(0,G.useMemo)(()=>({searching:gn,query:jn,mode:An,sort:a.sort,descending:a.sortDescending,ordered:t?.ordered??!1}),[gn,jn,An,a.sort,a.sortDescending,t?.ordered]),Nn=(0,G.useMemo)(()=>ca(Mn),[Mn]),[Pn,Fn]=(0,G.useState)(!1),[In,Ln]=(0,G.useState)(null),Rn=(0,G.useRef)(null),zn=(0,G.useRef)(0),Bn=(0,G.useRef)(``),Vn=(0,G.useRef)(null),Hn=(0,G.useRef)(0),Un=(0,G.useRef)(null),Wn=(t?.entries.length??0)>8e3&&!Pn&&wa(),J=(0,G.useMemo)(()=>{if(!t)return null;let e=a.sort===`type`,n=[t.path,t.signature,t.tags,t.folderSizes,t.counts,at,V],r=Un.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=t.entries.length&&(r.entries.length===0||r.entries[0]===t.entries[0]&&r.entries[r.entries.length-1]===t.entries[r.entries.length-1]);if(r&&o&&(!e||r.types))return t.entries.length>r.entries.length&&ga(r.data,t.entries,r.entries.length,t.entries.length,t,at,V,r.types),r.entries=t.entries,{data:r.data,generation:r.generation,count:t.entries.length,types:r.types};let s=e||(r?.types??!1),c=ha(t.entries,t,at,V,s),l=++Hn.current;return Un.current={shape:n,entries:t.entries,data:c,generation:l,types:s},{data:c,generation:l,count:t.entries.length,types:s}},[t?.entries,t?.path,t?.signature,t?.tags,t?.folderSizes,t?.counts,a.sort===`type`,at,V]),Gn=(0,G.useRef)(J);Gn.current=J,(0,G.useEffect)(()=>{if(!Wn||Rn.current)return;let e=Da(e=>{e.generation===Gn.current?.generation&&e.request===zn.current&&Ln({...e,specKey:Bn.current})},()=>Fn(!0));e?(Rn.current=e,Vn.current=null,Ln(null)):Fn(!0)},[Wn]),(0,G.useEffect)(()=>{let e=Rn.current;if(!Wn||!e||!J)return;let t=Vn.current;!t||t.generation!==J.generation?(e.snapshot(J.generation,ua(J.data)),Vn.current={generation:J.generation,length:J.count}):t.length<J.count?(e.append(J.generation,da(J.data,t.length,J.count)),Vn.current={generation:J.generation,length:J.count}):t.length>J.count&&(e.snapshot(J.generation,ua(J.data)),Vn.current={generation:J.generation,length:J.count})},[Wn,J?.generation,J?.count]),(0,G.useEffect)(()=>{let e=Rn.current;if(!Wn||!e||!J)return;let t=++zn.current;Bn.current=Nn,e.query(J.generation,t,Mn)},[Wn,J?.generation,J?.count,Mn,Nn]),(0,G.useEffect)(()=>()=>{Rn.current?.dispose(),Rn.current=null,Vn.current=null},[]);let Kn=(0,G.useRef)(null),qn=(0,G.useMemo)(()=>{if(!J||Wn)return null;let e=Kn.current,t=J.data;if(e&&e.generation===J.generation&&e.specKey===Nn&&e.matched.length<=J.count){if(e.matched.length<J.count){let n=pa(t.labels,t,e,e.matched.length,Mn);return Kn.current={generation:J.generation,specKey:Nn,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=fa(t.labels,t,Mn);return Kn.current={generation:J.generation,specKey:Nn,order:n.order,matched:n.matched},n},[J,Wn,Mn,Nn]),Jn=Wn&&!(In&&J&&In.generation===J.generation&&In.specKey===Nn&&In.matched.length===J.count),Yn=(0,G.useRef)(null),Xn=(0,G.useRef)(!1),Y=(0,G.useMemo)(()=>{if(!t||!J)return Xn.current=!1,[];let e=In,n=Wn&&e!==null&&e.generation===J.generation&&e.specKey===Nn&&e.matched.length===J.count,r=[t.path,t.signature,t.tags,t.git,t.repositories,at,A,Mn.searching,Mn.query],i=Yn.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(Wn&&!n){let e=i!==null&&a&&i.path===t.path&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries===t.entries||i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]);return Xn.current=!e,e&&i?i.rows:[]}let o=Wn?e===null?null:{order:e.order,matched:e.matched}:qn;if(!o)return Xn.current=!1,[];Xn.current=!1;let s=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=t.repositories?new Set(t.repositories):null,l=(e,n)=>{let r=e.isDirectory?qe(at,e.fullPath):void 0,i=r?.name||e.name;return{key:La(t.path,n),entry:e,place:r,label:i,ranges:Mn.searching&&o.matched[n]===1?Re(i,Mn.query):null,tags:t.tags[e.name]??[],git:s?.get(e.name.toLowerCase())??null,repository:e.isDirectory&&(c?.has(e.name)??!1),cut:A.has(e.fullPath)}},u=i!==null&&a&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(t.entries.length),f=[];for(let e=0;e<o.order.length;e++){let n=o.order[e],r=t.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return Yn.current={shape:r,entries:t.entries,path:t.path,byIndex:d,rows:f},f},[t?.entries,t?.tags,t?.path,t?.signature,t?.git,t?.repositories,at,A,Mn,Nn,J,Wn,In,qn]),Zn=Xn.current,Qn=n&&!t||Zn;qt.current=Y,(0,G.useEffect)(()=>{et!==0&&W(new Set(qt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[et]);let X=Math.max(40,a.iconSize+20),$n=(nt!==void 0||rt!==void 0)&&!gn,er=t?.total,tr=typeof er==`number`&&Number.isFinite(er)?Math.max(0,Math.floor(er)):0,nr=$n?Math.max(Y.length,tr):Y.length,rr=t?.path??``,ir=St.path===rr?St.top:0,ar=Math.max(0,nr*X+Ia-Math.max(1,St.height)),or=za(ir,St.height,X,nr,Y.length,Ia),sr=or.start,cr=or.end,lr=or.loadedEnd,ur=(0,G.useMemo)(()=>Y.slice(Math.min(sr,Y.length),lr),[Y,sr,lr]),dr=or.pending;(0,G.useEffect)(()=>{Jn||Y.length===0||nr<=Y.length||(sr>=Y.length?rt?rt():nt?.():cr>=Y.length&&nt?.())},[nt,rt,Y.length,nr,sr,cr,Jn]),(0,G.useEffect)(()=>{wt();let e=gt.current;if(!e||a.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Ct({top:0,height:e.clientHeight,path:Dt.current});let t=()=>Ct(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode,wt]),(0,G.useLayoutEffect)(()=>{let e=St.path!==rr,t=e?0:Math.min(Math.max(0,St.top),ar);(e||t!==St.top)&&(wt(),Ct(e=>{let t=e.path===rr?Math.min(Math.max(0,e.top),ar):0;return e.path===rr&&e.top===t?e:{...e,top:t,path:rr}}));let n=gt.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>ar+1&&n.scrollTo({top:ar,behavior:`instant`}))},[rr,St.path,St.top,ar,wt]),(0,G.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=Y.findIndex(e=>e.entry.fullPath===i.currentPath),t=gt.current;if(e<0||!t)return;let n=e*X;(n<t.scrollTop||n+X>t.scrollTop+t.clientHeight)&&dt(t,Math.max(0,n-t.clientHeight/2))}else ot.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,Y,X]);let[fr,pr]=(0,G.useState)({section:0,line:0}),[mr,hr]=(0,G.useState)({columns:0,header:44,gap:10,margin:22}),gr=(0,G.useRef)(null),_r=a.mode===`grid`,vr=(0,G.useMemo)(()=>{if(!_r)return[];if(!Ee)return He(Y,Ue,e=>e.entry);let e=[];for(let t of Y){let n=Ee(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[Y,_r,Ee]);(0,G.useLayoutEffect)(()=>{let e=Pt.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:mr.margin;hr(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,yr]=(0,G.useState)(0);(0,G.useEffect)(()=>{let e=Pt.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>yr(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let Z=(0,G.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,mr.columns),{header:n,gap:r,margin:i}=mr,o=0;return{items:vr.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===vr.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[vr,mr,a.gridSize]),br=(0,G.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Z;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(fr.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(fr.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[Z,fr]),xr=(0,G.useRef)(null);(0,G.useLayoutEffect)(()=>{let e=Pt.current,t=gr.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=no(Z,Math.max(0,r-e.clientHeight/2));pr(e=>e.section===i.section&&e.line===i.line?e:i)},[Z.columns,Z.tile,Z.header,Z.gap,Z.margin]),(0,G.useLayoutEffect)(()=>{let e=xr.current,t=Pt.current,n=gr.current;if(xr.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[fr]);let Sr=(0,G.useRef)(0),Cr=(0,G.useCallback)(e=>{Sr.current===0&&(Sr.current=requestAnimationFrame(()=>{Sr.current=0;let t=gr.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=br;if(r<a-2||r+i*1.5>a+o){let e=no(Z,Math.max(0,r-i));pr(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&nt?.()}))},[Z,br,nt]);(0,G.useEffect)(()=>()=>{wt(),Sr.current!==0&&cancelAnimationFrame(Sr.current)},[wt]);let wr=(0,G.useCallback)(e=>{for(let t=0;t<Z.items.length;t++){let n=Z.items[t].section.items.findIndex(t=>be(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Z.columns),i=Z.items[t].start+(r>0?Z.header+r*(Z.tile+Z.gap):0);return xr.current={top:i},pr({section:t,line:r}),!0}return!1},[Z]),Tr=(0,G.useCallback)(e=>{let t=e.filter(e=>Y.some(t=>be(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=Y.findIndex(e=>be(e.entry.fullPath,n));return W(new Set(t)),H.current=n,a.mode===`list`&&gt.current&&r>=0?gt.current.scrollTo({top:Math.max(0,r*X-gt.current.clientHeight/2),behavior:`instant`}):wr(n),!0},[Y,X,a.mode,wr]);(0,G.useEffect)(()=>{let e=st.current;e&&e.length!==0&&Tr(e)&&(st.current=null)},[Tr]);let Er=(0,G.useRef)(0);(0,G.useEffect)(()=>{tt&&be(tt.directory,t?.path??``)&&tt.token!==Er.current&&Tr(tt.paths)&&(Er.current=tt.token)},[tt,t?.path,Tr]),(0,G.useEffect)(()=>{xr.current=null,pr({section:0,line:0}),Pt.current&&Pt.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,G.useEffect)(()=>{fr.section<vr.length||(xr.current=null,pr({section:0,line:0}),Pt.current&&Pt.current.scrollTo({top:0,behavior:`instant`}))},[vr.length,fr.section]),(0,G.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&wr(i.currentPath)},[i.currentPath,wr,a.mode]);let Dr=(0,G.useMemo)(()=>Y.some(e=>!e.entry.isDirectory&&Be(e.entry.name)),[Y]),Or=vt(o&&a.mode===`list`&&Dr),kr=(0,G.useMemo)(()=>o||Or.mounted?Y.filter(e=>!e.entry.isDirectory&&Be(e.entry.name)):[],[Y,o,Or.mounted]),Ar=kr.length,jr=(0,G.useMemo)(()=>kr.map(e=>e.entry.fullPath),[kr]),Mr=(0,G.useMemo)(()=>kr.slice(0,Vt),[kr,Vt]),Nr=(0,G.useMemo)(()=>o||Or.mounted?He(Mr,Ve,e=>e.entry):[],[Mr,o,Or.mounted]),Pr=(0,G.useMemo)(()=>Nr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Nr]),Fr=jr.filter(e=>U.has(e)).length,Ir=jr.length>0&&Fr===jr.length,Lr=Fr>0&&!Ir;(0,G.useEffect)(()=>{Ht(Oa),ct.current=null,window.clearTimeout(ft.current)},[t?.path]),(0,G.useEffect)(()=>{o&&a.mode===`list`||(Ot.current=!1)},[o,a.mode]);let Rr=(0,G.useMemo)(()=>Y.map(e=>e.entry.fullPath),[Y]),zr=(0,G.useMemo)(()=>_r?vr.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Rr,[Rr,_r,vr]),Br=(0,G.useMemo)(()=>[...new Set(Rr)],[Rr]),Vr=Br.length>0&&Br.every(e=>U.has(e)),Hr=U.size>0&&!Vr,Ur=!it||gn||(t?.entries.length??0)>=(t?.total??0),Wr=e=>{if(z)return;if(!Ur){ct.current=e,it?.(),window.clearTimeout(ft.current),ft.current=window.setTimeout(()=>{ct.current&&(ct.current=null,W(new Set(qt.current.map(e=>e.entry.fullPath))))},ka);return}let t=e===`rows`?Rr:jr;window.clearTimeout(ft.current),ct.current=null,W(new Set(t)),H.current=t[0]??null};(0,G.useEffect)(()=>{let e=ct.current;if(!e||!Ur)return;window.clearTimeout(ft.current),ct.current=null;let t=e===`rows`?Y.map(e=>e.entry.fullPath):jr;W(new Set(t)),H.current=t[0]??null},[jr,Y,Ur]);let Gr=()=>{z||(Vr?Qr():Wr(`rows`))},Kr=(0,G.useCallback)((e,t)=>{z||e.length===0||(W(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(H.current=e[0]??null))},[z]),Q=t?.path??``,qr=t?.archive?.isArchive===!0,Jr=(0,G.useCallback)((e,t)=>{if(z){H.current=t,W(new Set([t]));return}let n=e.ctrlKey||e.metaKey;W(r=>{if(e.shiftKey&&H.current!==null){let e=Rr.indexOf(H.current),i=Rr.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Rr[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),H.current=t,e}return H.current=t,new Set([t])})},[Rr,z]),Yr=(0,G.useCallback)((e,t)=>{Mt.current=!1,Jr(e,t)},[Jr]),Xr=(0,G.useCallback)((e,t)=>{Mt.current=!0,Jr(e,t)},[Jr]),Zr=(0,G.useCallback)(e=>{z?(H.current=e,W(new Set([e]))):(H.current=e,W(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[z]),Qr=(0,G.useCallback)(()=>{H.current=null,Mt.current=!1,ct.current=null,window.clearTimeout(ft.current),W(new Set)},[]);(0,G.useEffect)(()=>{if($e===0||!Qe||sn.current===$e||!t?.entries.some(e=>e.fullPath===Qe))return;sn.current=$e,H.current=Qe,W(new Set([Qe])),rn({path:Qe,value:R(Qe)});let e=Y.findIndex(e=>e.entry.fullPath===Qe),n=gt.current;if(!(e<0||!n)){if(a.mode===`list`){let t=e*X;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Qe)}"]`)?.scrollIntoView({block:`nearest`})})}},[gt,t,Qe,$e,X,Y,a.mode]),(0,G.useEffect)(()=>{if(!nn)return;let e=Y.findIndex(e=>e.entry.fullPath===nn.path),t=gt.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*X;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(nn.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[gt,nn,X,Y,a.mode]);let $r=(0,G.useCallback)(()=>Yt(null),[]),ei=(0,G.useCallback)((e,t)=>{Gt(B,e.fullPath)||(e.isDirectory?d(e.fullPath,D(t)):f?.(e.fullPath,D(t)))},[B,d,f]),ti=(0,G.useCallback)((e,t,n)=>{Gt(B,e.fullPath)||zt({entry:e,x:t,y:n})},[B]),ni=(0,G.useRef)(null),ri=(0,G.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=U.has(n)?[...U]:[n];r.some(e=>Gt(B,e))?e.preventDefault():Ri(e,r)},[B,U]),ii=(0,G.useCallback)(e=>{if(!Ni(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);ni.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),ai=(0,G.useCallback)(e=>{if(Pe)return;let{paths:t,move:n}=Pi(e),r=ni.current??Q;ni.current=null,t.length!==0&&j&&(e.preventDefault(),j(t,r,!e.ctrlKey&&n))},[Q,j,Pe]),oi=(0,G.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),Pe&&!qr||Gt(B,t??Q)||!t&&!ke||t&&Gt(B,t))return;let n=Kt.current;t&&!n.has(t)&&W(new Set([t])),t&&(H.current=t);let r=t?n.has(t)?[...n]:[t]:[];Yt({x:e.clientX,y:e.clientY,paths:r,background:!t}),pe().then(mn,()=>mn(!1))},[ke,qr,B,Q,Pe]),si=(0,G.useCallback)(()=>S?.(),[S]),ci=(e,t)=>{H.current=e,W(new Set([e])),t&&rn({path:e,value:R(e)}),si()},li=Zt&&(0,K.jsx)(an,{initialDirectory:Q,initialName:Zt.name,onCancel:()=>Qt(null),onCompress:async e=>{let t=await me(Zt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(fe(t.error??V(`could_not_create_the_archive`)),!1):(ci(t.path,!1),!0)}}),di=$t&&(0,K.jsx)(_n,{confirmLabel:V(`git_commit`),initial:``,onCancel:()=>en(null),onConfirm:e=>{let t=$t;en(null),Ke(Q,e,t).then(e=>{e.ok?si():fe(e.message??V(`git_operation_failed`))})},title:V(`git_commit_message`)}),fi=async(e,t=!1)=>{let n=e.filter(e=>!Gt(B,e));if(n.length===0)return;let r=t;if(e.some(we)){let t=[];for(let n of e)if(!we(n))t.push(n);else{if(qt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){fe(V(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await O(n))}catch(e){fe(e instanceof Error?e.message:V(`the_file_could_not_be_copied`));return}}n=t,r=!1}await ue(n,r)&&(mn(!0),w?.())},pi=async e=>{if(!e||Gt(B,e))return;let t=await L(e);t.cancelled||(t.ok?(st.current=t.created,si(),ie?.()):fe(V(`nothing_on_the_clipboard_could_be_pasted_here`)))},mi=async(e,t=!1)=>{if(!Q)return;let n=e===null?await le(Q,t):await ge(Q,e);!n.ok||n.path===null?fe(n.error??V(`could_not_create_the_item`)):(H.current=n.path,W(new Set([n.path])),rn({path:n.path,value:R(n.path)}),si())},hi=e=>{Gt(B,e.fullPath)||(W(new Set([e.fullPath])),H.current=e.fullPath,rn({path:e.fullPath,value:e.name}))},gi=(0,G.useCallback)(e=>rn(t=>t&&{...t,value:e}),[]),_i=(0,G.useCallback)(()=>rn(null),[]),vi=(0,G.useCallback)(async()=>{let e=on.current;if(rn(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=qt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Gt(B,e.path))return;let r=await se(e.path,t);r.ok?(Qr(),r.path&&C?.(e.path,r.path),si(),window.setTimeout(()=>si(),250)):fe(r.error??V(`could_not_rename_the_entry`))},[B,Qr,C,si,V]),yi=async(e,t=!1)=>{let n=e.filter(e=>!Gt(B,e));if(n.length===0||(t||ae)&&!await bi(n,t))return;let r=t,i=await de(n,r);if(!i.ok&&i.needsPermanent){if(!await bi(n,!0))return;r=!0,i=await de(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await xi(n,r,i.running??[],!1))return;i=await de(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await xi(n,r,i.running??[],!0);else if(i.ok)Qr(),si();else{if(i.cancelled){si();return}fe(i.error??V(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},bi=(0,G.useCallback)((e,t)=>new Promise(n=>tn({paths:e,permanent:t,resolve:n})),[]),xi=(0,G.useCallback)((e,t,n,r)=>new Promise(i=>tn({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Si=(0,G.useCallback)(e=>{tn(t=>(t?.resolve(e),null))},[]),Ci=(0,G.useCallback)(()=>Mt.current&&Lt.current!==null,[]),wi=(0,G.useCallback)(()=>Ci()?Pr:zr,[Ci,Pr,zr]),Ti=(0,G.useCallback)(e=>{let t=Ci(),n=t?Lt.current:a.mode===`grid`?Pt.current:gt.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=wi();if(r.length===0)return;let i=H.current&&r.includes(H.current)?H.current:U.size===1?[...U][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Ha(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(W(new Set([u])),H.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[wi,U,Ci,a.mode]);(0,G.useEffect)(()=>{if(!v||Jt)return;let e=e=>{if(T(e.target))return;cn.current?.();let t=x(e),n=[...U],r=n.length===1?Y.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Ti(t.slice(5));else if(t===`home`||t===`end`){let n=wi();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];W(new Set([r])),H.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else k(_,`copy`,t)&&i(()=>{n.length>0&&fi(n)}),!Pe&&k(_,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&ce(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&W(new Set(e.created)),si())})}),!Pe&&k(_,`cut`,t)&&i(()=>{n.length>0&&fi(n,!0)}),!Pe&&k(_,`paste`,t)&&i(()=>void pi(Q)),!Pe&&k(_,`delete`,t)&&i(()=>{n.length>0&&yi(n)}),!Pe&&k(_,`deletePermanently`,t)&&i(()=>{n.length>0&&yi(n,!0)}),k(_,`selectAll`,t)&&i(()=>{Wr(Ot.current&&o&&jr.length>0?`previews`:`rows`)}),k(_,`invertSelection`,t)&&i(()=>{W(new Set(Rr.filter(e=>!U.has(e)))),H.current=Rr[0]??null}),!Pe&&k(_,`rename`,t)&&r&&i(()=>void hi(r)),k(_,`open`,t)&&r&&!Gt(B,r.fullPath)&&i(()=>{r.isDirectory?d(r.fullPath):f?.(r.fullPath)}),!Pe&&k(_,`newFolder`,t)&&i(()=>void mi(null)),!Pe&&k(_,`terminal`,t)&&i(()=>void he(Q)),!Pe&&k(_,`properties`,t)&&i(()=>void oe(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Rr,B,fi,mi,Q,v,Jt,d,f,wi,pi,jr,Pe,yi,hi,Y,U,_,o,Ti]);let Ei=q?.running?(0,K.jsx)(Tn,{confirmLabel:q.permanent?V(`delete`):V(`move`),message:q.blocked?V(`programs_are_using_target_close_them_and_try_again`,{programs:ao(q.programs),target:q.paths.length===1?V(`this_item`):V(`count_items`,{count:q.paths.length})}):V(`programs_are_using_target_continue`,{programs:ao(q.programs),target:q.paths.length===1?V(`this_item`):V(`count_items`,{count:q.paths.length})}),onCancel:()=>Si(!1),onConfirm:q.blocked?void 0:()=>Si(!0),programs:q.programs??[]}):q?(0,K.jsx)(lt,{confirmLabel:q.permanent?V(`delete`):V(`move`),danger:q.permanent,message:q.permanent?V(`permanently_delete_target_this_cannot_be_undone`,{target:q.paths.length===1?V(`this_item`):V(`count_items`,{count:q.paths.length})}):V(`move_target_to_the_recycle_bin`,{target:q.paths.length===1?V(`this_item`):V(`count_items`,{count:q.paths.length})}),onCancel:()=>Si(!1),onConfirm:()=>Si(!0),open:!0,title:q.permanent?V(`delete_permanently`):V(`move_to_the_recycle_bin`)}):null,$=(0,G.useMemo)(()=>{if(!t||U.size===0)return null;let e=Rr.find(e=>U.has(e));return e?Y.find(t=>t.entry.fullPath===e)?.entry??null:null},[Rr,t,Y,U]),Di=(0,G.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:R(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:V(`type`),value:V(`folder`)},{label:V(`location`),value:t.parent??`—`},{label:V(`path`),value:t.path},{label:V(`size`),value:Ae(e)},{label:V(`items`),value:Ce(V,n,`k_1_item`,`count_items`)},{label:V(`modified`),value:`—`},{label:V(`created`),value:`—`},{label:V(`attributes`),value:`—`}]}},[t,V]),Oi=(0,G.useMemo)(()=>{if(!$||!t)return null;let e=$.isDirectory?t.folderSizes[$.name]:void 0,n=t.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:V(`type`),value:Ye($.name,$.isDirectory,$.linkTarget,V)},...$.isDirectory&&t.repositories?.includes($.name)?[{label:V(`git`),value:V(`git_repository`)}]:[],...$.isEncrypted?[{label:V(`encryption`),value:V(`password_required`)}]:[],{label:V(`extension`),value:$.isDirectory?`—`:i},{label:V(`location`),value:t.path},{label:V(`full_path`),value:$.fullPath},{label:V(`size`),value:$.isDirectory?e===void 0?`—`:Ae(e):Ae($.size)},...$.isDirectory?[{label:V(`items`),value:`${t.counts[$.name]??`—`}`}]:[],{label:V(`modified`),value:_e($.modified),time:$.modified},{label:V(`created`),value:_e($.created),time:$.created},{label:V(`link_status`),value:$.linkTarget==null?$.linkCount>1?V(`hard_link`):`—`:$.linkValid?`ok`:V(`broken`)},...$.linkTarget?[{label:V(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:V(`links`),value:String($.linkCount)}]:[],{label:V(`attributes`),value:[$.isHidden?V(`hidden`):``,$.isSystem?V(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:V(`tags`),value:n.join(`, `)}]:[]]}},[t,$,V]),ki=Jt?.paths.length===1?Jt.paths[0]:null,Ai=ki?Y.find(e=>e.entry.fullPath===ki)?.entry:void 0,ji=Ai?{path:Ai.fullPath,isDirectory:Ai.isDirectory}:null,Mi=(0,G.useMemo)(()=>{let e=new Map(Y.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Jt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Jt,Y]),Fi=Oi??Di,Ii=(0,G.useRef)(Se);Ii.current=Se,(0,G.useEffect)(()=>{Ii.current?.(Fi)},[Se,Fi]);let Li=xe&&Fi&&(0,K.jsx)(ui,{info:Fi,onWidth:dn,onWidthCommit:fn,platform:N,selectionNote:U.size>1?Ce(V,U.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ve,videoAutoplay:ye,width:ln});return r&&!t?(0,K.jsx)(ns,{children:(0,K.jsx)(Ga,{error:r,t:V})}):!t&&!n?(0,K.jsx)(es,{children:(0,K.jsx)(ts,{children:V(`nothing_selected`)})}):a.mode===`grid`?(0,K.jsxs)(Co,{onPointerDown:Te,children:[(0,K.jsxs)(wo,{children:[(0,K.jsxs)(jt,{ref:Pt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Qr()},onContextMenu:e=>oi(e),onDragOver:ii,onDragStart:ri,onDrop:ai,onScroll:e=>{let t=e.currentTarget;De?.(t),Cr(t)},children:[h&&Y.length>0&&(0,K.jsxs)(Ft,{children:[(0,K.jsx)(kt,{$checked:!z&&Vr,$partial:!z&&Hr,"aria-label":V(Vr?`select_none`:`select_all`),disabled:z,onClick:e=>{e.stopPropagation(),Gr()},title:V(Vr?`select_none`:`select_all`),type:`button`,children:Vr?(0,K.jsx)(e,{size:10}):Hr?(0,K.jsx)(It,{}):null}),(0,K.jsx)(`span`,{children:V(Vr?`select_none`:`select_all`)})]}),Qn?(0,K.jsx)(_t,{$size:a.gridSize,children:(0,K.jsx)(uo,{size:a.gridSize})}):(0,K.jsxs)(`div`,{ref:gr,children:[(0,K.jsx)(Oo,{"aria-hidden":`true`,style:{height:br.top}}),(0,K.jsx)(po,{busyPaths:B,counts:t?.counts,currentPath:gn?i.currentPath:null,groups:br.parts,gridSize:a.gridSize,innerRef:ot,onContextMenu:oi,onOpen:d,onOpenFile:f,onRenameCancel:_i,onRenameChange:gi,onRenameCommit:vi,onSelect:Yr,onToggle:Zr,onTogglePaths:z?void 0:Kr,openOnSingleClick:g,renaming:nn,searching:gn,selected:U,showCheckboxes:h,showTarget:yn,textTiles:!Ee}),(0,K.jsx)(Oo,{"aria-hidden":`true`,style:{height:Math.max(0,br.total-br.top-br.height)}})]}),!n&&!Zn&&t&&Y.length===0&&(r?(0,K.jsx)(ns,{children:(0,K.jsx)(Ga,{error:r,t:V})}):(0,K.jsx)($o,{children:(0,K.jsx)(ts,{children:gn&&i.mode===`hide`?V(`no_entries_match_the_search`):V(`this_folder_is_empty`)})})),Oe]}),Jt&&(0,K.jsx)(Xe,{canPaste:pn,directory:Q,archiveCapabilities:t?.archive,platform:N,allowCompression:!0,menu:Jt,onAddToTray:M,onAddFavorite:ee,onRemoveFavorite:te,favoritePaths:ne,onExtractArchive:P,onExtractArchiveEntries:F,onOpenAsArchive:I,onAddToStartMenu:re,onArchiveCreated:ci,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:si,onGitCommit:en,onClose:$r,onCompressTo:(e,t)=>Qt({paths:e,name:t}),onCopy:fi,onCreateFile:e=>void mi(e),onCreateFolder:e=>void mi(null,e),onDelete:yi,onOpen:d,onOpenFile:f,onPaste:pi,onRefresh:si,onRename:e=>{let t=Y.find(t=>t.entry.fullPath===e)?.entry;t&&hi(t)},shortcuts:_,target:ji,targets:Mi}),li,di,Ei]}),Li]}):(0,K.jsxs)(Co,{onPointerDown:Te,children:[(0,K.jsxs)(wo,{children:[(0,K.jsxs)(To,{"data-scrollbar":`none`,onScroll:e=>{gt.current&&gt.current.scrollLeft!==e.currentTarget.scrollLeft&&(gt.current.scrollLeft=e.currentTarget.scrollLeft)},ref:ht,style:{gridTemplateColumns:xn},children:[(0,K.jsxs)(vo,{ref:Cn,children:[h&&(0,K.jsx)(kt,{$checked:!z&&Vr,$partial:!z&&Hr,"aria-label":V(Vr?`select_none`:`select_all`),disabled:z,onClick:e=>{e.stopPropagation(),Gr()},title:V(Vr?`select_none`:`select_all`),type:`button`,children:Vr?(0,K.jsx)(e,{size:10}):Hr?(0,K.jsx)(It,{}):null}),(0,K.jsxs)(Eo,{onClick:()=>l(`name`),type:`button`,children:[V(`name`),Va(a,`name`)]}),(0,K.jsx)(bo,{"aria-label":V(`resize_column`),onDoubleClick:()=>vn[0]&&On(vn[0].id),onPointerDown:En,role:`separator`})]}),vn.map((e,t)=>(0,K.jsxs)(yo,{children:[(0,K.jsxs)(Eo,{onClick:()=>l(e.id),type:`button`,children:[V(e.label),Va(a,e.id)]}),t<vn.length-1&&(0,K.jsx)(bo,{"aria-label":V(`resize_column`),onDoubleClick:()=>On(e.id),onPointerDown:e=>Dn(e,t),role:`separator`})]},e.id))]}),(0,K.jsxs)(Do,{onClick:e=>{e.target===e.currentTarget&&Qr()},onContextMenu:e=>oi(e),onDragOver:ii,onDragStart:ri,onDrop:ai,onScroll:e=>{let t=e.currentTarget;ht.current&&ht.current.scrollLeft!==t.scrollLeft&&(ht.current.scrollLeft=t.scrollLeft),xt.current=t,yt.current===0&&(yt.current=requestAnimationFrame(()=>{yt.current=0;let e=xt.current;if(!e||e!==gt.current)return;let t=Dt.current;Ct(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:gt,children:[Qn?(0,K.jsx)(co,{template:xn,columns:vn.length}):(0,K.jsxs)(K.Fragment,{children:[sr>0&&(0,K.jsx)(`div`,{style:{height:sr*X}}),ur.map(e=>{let n=e.entry.fullPath;return(0,K.jsx)(ho,{busy:Gt(B,n),current:gn&&n===i.currentPath,dim:gn&&e.ranges===null,height:X,iconSize:a.iconSize,innerRef:ot,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:oi,onOpen:ei,onRenameCancel:_i,onRenameChange:gi,onRenameCommit:vi,onSelect:Yr,onTagEdit:ti,onToggle:Zr,openOnSingleClick:g,renaming:nn?.path===n?{value:nn.value}:null,row:e,selected:U.has(n),showCheckboxes:h,showTarget:yn,template:xn,visible:vn},`row:${e.key}`)}),dr>0&&Array.from({length:dr},(e,t)=>(0,K.jsx)(lo,{height:X},`pending:${t}`)),cr<nr&&(0,K.jsx)(`div`,{style:{height:(nr-cr)*X}})]}),!n&&!Zn&&t&&Y.length===0&&(r?(0,K.jsx)(ns,{children:(0,K.jsx)(Ga,{error:r,t:V})}):(0,K.jsx)(es,{children:(0,K.jsx)(ts,{children:gn&&i.mode===`hide`?V(`no_entries_match_the_search`):V(`this_folder_is_empty`)})}))]}),Or.mounted&&kr.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Tt,{$open:Or.expanded,onDoubleClick:Bt.reset,onPointerDown:Bt.onPointerDown,onPointerMove:Bt.onPointerMove,onPointerUp:Bt.onPointerUp,title:V(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Et,{$dragging:Bt.dragging,$open:Or.expanded,"data-preview-strip":``,"data-strip-dragging":Bt.dragging?``:void 0,"data-strip-motion":Or.animating?``:void 0,onPointerEnter:()=>{Ot.current=!0},onPointerLeave:()=>{Ot.current=!1},onTransitionEnd:Or.onTransitionEnd,style:{height:Or.expanded?Bt.height:0},children:[(0,K.jsxs)(At,{children:[h&&!z&&jr.length>0&&(0,K.jsx)(kt,{$checked:Ir,$partial:Lr,"aria-label":V(Ir?`select_none`:`select_all`),disabled:z,onClick:e=>{e.stopPropagation(),Ir?(ct.current=null,Kr(jr,!1)):Wr(`previews`)},title:V(Ir?`select_none`:`select_all`),type:`button`,children:Ir?(0,K.jsx)(e,{size:10}):Lr?(0,K.jsx)(It,{}):null}),V(`preview`),(0,K.jsx)(Nt,{children:Ar>Vt?`${Mr.length} / ${Ar}`:Ar})]}),(0,K.jsx)(jt,{ref:Lt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Qr()},onContextMenu:e=>oi(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Ht(e=>e<Ar?Math.min(Ar,e+Oa):e)},children:(0,K.jsx)(po,{busyPaths:B,counts:t?.counts,currentPath:gn?i.currentPath:null,groups:Nr,gridSize:a.gridSize,onContextMenu:oi,onOpen:d,onOpenFile:f,onSelect:Xr,onToggle:Zr,onTogglePaths:z?void 0:Kr,openOnSingleClick:g,searching:gn,selected:U,showCheckboxes:h,showTarget:yn,textTiles:!1})})]})]}),Rt&&t&&(0,K.jsx)(mt,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>u?.(Rt.entry.name,e,t),onClose:()=>zt(null),tags:t.tags[Rt.entry.name]??[],x:Rt.x,y:Rt.y}),Jt&&(0,K.jsx)(Xe,{canPaste:pn,directory:Q,archiveCapabilities:t?.archive,platform:N,allowCompression:!0,menu:Jt,onAddToTray:M,onAddFavorite:ee,onRemoveFavorite:te,favoritePaths:ne,onExtractArchive:P,onExtractArchiveEntries:F,onOpenAsArchive:I,onAddToStartMenu:re,onArchiveCreated:ci,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:si,onGitCommit:en,onClose:$r,onCompressTo:(e,t)=>Qt({paths:e,name:t}),onCopy:fi,onCreateFile:e=>void mi(e),onCreateFolder:e=>void mi(null,e),onDelete:yi,onOpen:d,onOpenExternally:m,onOpenFile:f,onSelectEntry:p,onPaste:pi,onRefresh:si,onRename:e=>{let t=Y.find(t=>t.entry.fullPath===e)?.entry;t&&hi(t)},shortcuts:_,target:ji,targets:Mi}),li,di,Ei]}),Li]})}function Va(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Ha(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function Ua(e,t){return e(t===`move`?`moving`:`deleting`)}function Wa(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Ga({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,K.jsxs)(rs,{role:`alert`,children:[(0,K.jsx)(is,{children:t(`could_not_open_this_folder`)}),(0,K.jsx)(as,{children:n.trim()}),i.length>0&&(0,K.jsx)(os,{children:i})]})}function Ka(e,t,n,r,i){switch(e){case`type`:return Ye(t.name,t.isDirectory,t.linkTarget,i);case`size`:return oo(t,n);case`modified`:return _e(t.modified);case`created`:return _e(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function qa(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Ja(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(qa(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Ya(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Xa(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Za(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(qa(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Xa(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Xa(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Qa(e,t){return`${e(`git_changes_inside`)}
${Za(e,t)}`}function $a({name:e,ranges:t}){if(!t||t.length===0)return(0,K.jsx)(K.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,K.jsx)(Qo,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,K.jsx)(K.Fragment,{children:n})}var eo=new Map;function to(e){let t=eo.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},eo.set(e,t)}return t}function no(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function ro(e,t,n){let r=to(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function io(e,t,n){return ro(e,e=>{e&&t()},n)}function ao(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function oo(e,t){if(!e.isDirectory)return Ae(e.size);let n=t[e.name];return n===void 0?`—`:Ae(n)}function so({entry:e,size:t=18}){let n=y(),i=(0,G.useRef)(null),[a,o]=(0,G.useState)(!1),s=t>32||I(e.fullPath)?`0px`:`250px`;(0,G.useEffect)(()=>{if(a)return;let e=i.current;if(e){if(!(`IntersectionObserver`in window))o(!0);else return io(e,()=>o(!0),s)}},[a,s]);let c=ne(a?e.fullPath:null,e.isDirectory,t>32),l=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,u=ie(l);return(0,K.jsxs)(go,{$size:t,ref:i,children:[e.iconSource?.startsWith(`icon:`)?(0,K.jsx)(C,{name:e.iconSource.slice(5),size:t}):u?(0,K.jsx)(`img`,{alt:``,height:t,src:u,width:t}):c?(0,K.jsx)(`img`,{alt:``,height:t,src:c,width:t}):e.isDirectory?(0,K.jsx)(r,{size:t}):(0,K.jsx)(C,{name:w(e.name),size:t}),e.isEncrypted&&(0,K.jsx)(_o,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,K.jsx)(f,{size:Math.max(8,Math.round(t*.52))})})]})}function co({template:e,columns:t}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,K.jsxs)(ko,{style:{gridTemplateColumns:e},children:[(0,K.jsxs)(No,{children:[(0,K.jsx)(jo,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(jo,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,K.jsx)(jo,{style:{width:t%2==0?44:92}},t))]},r))})}function lo({height:e}){return(0,K.jsxs)(Ao,{style:{height:e},children:[(0,K.jsx)(jo,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(jo,{style:{width:`34%`}})]})}function uo({size:e}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,K.jsxs)(Dt,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,K.jsx)(Rt,{children:(0,K.jsx)(jo,{style:{height:e,width:e}})}),(0,K.jsx)(H,{children:(0,K.jsx)(jo,{style:{height:9,width:`${t}%`}})})]},n))})}var fo=(0,G.memo)(function({row:t,busy:r,current:a,dim:o,iconSize:s,itemCount:c,showTarget:l,innerRef:u,selected:d,showCheckboxes:p,openOnSingleClick:m,textTiles:h,renaming:g,onRenameChange:v,onRenameCommit:b,onRenameCancel:x,onSelect:S,onToggle:C,onContextMenu:w,onOpen:T,onOpenFile:E}){let O=y(),k=Ze(),A=!t.entry.isDirectory&&Be(t.entry.name),j=h&&!t.entry.isDirectory&&!A&&!r&&!g&&ki(t.entry.name),M=A||j,N=(0,G.useRef)(null),[ee,te]=(0,G.useState)(!1),[ne,F]=(0,G.useState)(!1);(0,G.useEffect)(()=>{let e=N.current;if(!e)return;if(!(`IntersectionObserver`in window)){te(!0),F(M);return}let t=ro(e,te,`300px`),n=M?ro(e,F,`0px`):null;return M||F(!1),()=>{t(),n?.()}},[M]);let I=P(A&&ee?t.entry.fullPath:null,192,t.entry.modified,+!ne),re=Qn(j&&ee?t.entry.fullPath:null,t.entry.modified,+!ne),ie=re?Ai(re):``,[ae,oe]=(0,G.useState)(null),[se,ce]=(0,G.useState)(null);(0,G.useEffect)(()=>{ee||(oe(null),ce(null))},[ee]);let le=A?I:null,ue=le!==null&&ae!==le&&se===le,de=t.entry.fullPath,fe=e=>{r||(t.entry.isDirectory?T(de,D(e)):E?.(de,D(e)))};return(0,K.jsxs)(Dt,{$busy:r!==null,$current:a,$dim:o,$image:ue,$selected:d,onClick:e=>{S(e,de),m&&fe(e)},onContextMenu:e=>w(e,de),onDoubleClick:e=>{m||fe(e)},ref:e=>{N.current=e,a&&u&&(u.current=e)},title:t.entry.name,"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":de,draggable:!g&&!r,children:[p&&(0,K.jsx)(xo,{$checked:d,onClick:e=>{e.stopPropagation(),C(de)},onDoubleClick:e=>e.stopPropagation(),title:O(d?`deselect`:`select`),type:`button`,children:d&&(0,K.jsx)(e,{size:10})}),(0,K.jsxs)(Rt,{children:[le!==null&&ae!==le&&(0,K.jsx)(Bt,{$shown:ue,alt:``,decoding:`async`,onError:()=>oe(le),onLoad:()=>ce(le),src:le}),!ue&&ie.length>0&&(0,K.jsx)(yt,{children:ie}),!ue&&ie.length===0&&(0,K.jsx)(xt,{children:t.place&&k.useIcons?(0,K.jsx)(Je,{place:t.place,size:s}):(0,K.jsx)(so,{entry:t.entry,size:s})}),t.git&&(0,K.jsx)(Bo,{code:t.git,mark:!0,title:t.entry.isDirectory?Qa(O,t.git):Za(O,t.git)}),t.repository&&(0,K.jsx)(Io,{title:O(`git_repository`),children:(0,K.jsx)(i,{size:9})})]}),(0,K.jsxs)(So,{children:[g?(0,K.jsx)(mo,{onCancel:()=>x?.(),onChange:e=>v?.(e),onCommit:()=>b?.(),value:g.value}):(0,K.jsx)(Ct,{$broken:t.entry.linkValid===!1,children:(0,K.jsx)($a,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,K.jsxs)(U,{tone:`amber`,title:O(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(f,{size:9}),O(`encrypted`)]}),r&&(0,K.jsxs)(U,{gap:4,tone:`danger`,title:Wa(O,r),children:[(0,K.jsx)(Fo,{}),Ua(O,r)]}),(0,K.jsx)(wt,{enabled:ee,path:de}),t.cut&&(0,K.jsxs)(Wo,{tone:`accent`,title:O(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(n,{size:9}),O(`cut`)]}),(0,K.jsx)(Vt,{children:t.entry.isDirectory?c===void 0?Ye(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,O):O(`type_count_items`,{type:Ye(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,O),count:c}):O(`type_size`,{type:Ye(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,O),size:Ae(t.entry.size)})}),l&&t.entry.linkTarget&&(0,K.jsxs)(Ko,{$block:!0,$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,K.jsx)(_,{size:9}),(0,K.jsx)(`span`,{children:t.entry.linkTarget})]})]})]})});function po({busyPaths:t,groups:n,gridSize:r,counts:i,showTarget:a,searching:o,currentPath:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,textTiles:f,renaming:p,onSelect:m,onToggle:h,onTogglePaths:g,onContextMenu:_,onOpen:v,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=y();return(0,K.jsx)(K.Fragment,{children:n.map(n=>{let y=n.items.map(e=>e.entry.fullPath),T=y.filter(e=>l.has(e)).length,E=y.length>0&&T===y.length,D=T>0&&!E,O=n.total!==void 0&&n.items.length<n.total;return(0,K.jsxs)(Mt,{children:[n.headerShown!==!1&&(0,K.jsxs)(Ot,{children:[u&&g&&!O&&y.length>0&&(0,K.jsx)(kt,{$checked:E,$partial:D,"aria-label":w(E?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),g(y,!E)},title:w(E?`select_none`:`select_all`),type:`button`,children:E?(0,K.jsx)(e,{size:10}):D?(0,K.jsx)(It,{}):null}),w(n.label),(0,K.jsx)(Pt,{children:n.total??n.items.length}),(0,K.jsx)(St,{})]}),(0,K.jsx)(_t,{$size:r,children:n.items.map(e=>(0,K.jsx)(fo,{busy:Gt(t,e.entry.fullPath),current:o&&e.entry.fullPath===s,dim:o&&e.ranges===null,iconSize:zt(r),innerRef:c,itemCount:i?.[e.entry.name],onContextMenu:_,onOpen:v,onOpenFile:b,onSelect:m,onToggle:h,openOnSingleClick:d,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:p?.path===e.entry.fullPath?p:null,row:e,selected:l.has(e.entry.fullPath),showCheckboxes:u,showTarget:a,textTiles:f},e.key))})]},n.id)})})}function mo({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,G.useRef)(null);return(0,G.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,K.jsx)(Go,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var ho=(0,G.memo)(function({row:t,busy:r,current:a,dim:o,selected:s,showCheckboxes:c,showTarget:l,openOnSingleClick:u,iconSize:d,height:p,template:m,visible:h,folderSizes:g,counts:v,tagColors:b,innerRef:x,renaming:S,onSelect:C,onToggle:w,onContextMenu:T,onOpen:E,onTagEdit:D,onRenameChange:O,onRenameCommit:k,onRenameCancel:A}){let j=y(),M=Ze(),N=t.entry.fullPath,ee=(0,G.useRef)(null),[te,ne]=(0,G.useState)(!1);(0,G.useEffect)(()=>{let e=ee.current;if(e){if(!(`IntersectionObserver`in window))ne(!0);else return ro(e,ne,`300px`)}},[]);let P=(0,G.useCallback)(e=>{ee.current=e,a&&x&&(x.current=e)},[a,x]);return(0,K.jsxs)(Mo,{$busy:r!==null,$current:a,$dim:o,$height:p,$hidden:t.entry.isHidden,$selected:s,onClick:e=>{C(e,N),u&&!r&&E(t.entry,e)},onContextMenu:e=>T(e,N),onDoubleClick:e=>{!u&&!r&&E(t.entry,e)},ref:P,style:{gridTemplateColumns:m},"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":N,draggable:!S&&!r,children:[(0,K.jsxs)(No,{children:[c&&(0,K.jsx)(Lt,{$checked:s,onClick:e=>{e.stopPropagation(),w(N)},onDoubleClick:e=>e.stopPropagation(),title:j(s?`deselect`:`select`),type:`button`,children:s&&(0,K.jsx)(e,{size:10})}),t.place&&M.useIcons?(0,K.jsx)(go,{children:(0,K.jsx)(Je,{place:t.place,size:d})}):(0,K.jsx)(so,{entry:t.entry,size:d}),S?(0,K.jsx)(mo,{onCancel:A,onChange:O,onCommit:k,value:S.value}):(0,K.jsx)(Po,{$broken:t.entry.linkValid===!1,title:t.entry.name,children:(0,K.jsx)($a,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,K.jsxs)(U,{tone:`amber`,title:j(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(f,{size:9}),j(`encrypted`)]}),r&&(0,K.jsxs)(U,{gap:4,tone:`danger`,title:Wa(j,r),children:[(0,K.jsx)(Fo,{}),Ua(j,r)]}),(0,K.jsx)(wt,{enabled:te,path:N}),t.git&&(0,K.jsx)(Bo,{code:t.git,title:t.entry.isDirectory?Qa(j,t.git):Za(j,t.git)}),t.repository&&(0,K.jsxs)(U,{tone:`violet`,title:j(`git_repository`),children:[(0,K.jsx)(i,{size:9}),j(`git`)]}),t.cut&&(0,K.jsxs)(Wo,{tone:`accent`,title:j(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(n,{size:9}),j(`cut`)]}),l&&t.entry.linkTarget&&(0,K.jsxs)(Ko,{$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,K.jsx)(_,{size:9}),(0,K.jsx)(`span`,{children:t.entry.linkTarget})]})]}),h.map(e=>(0,K.jsx)(qo,{children:e.id===`tags`?(0,K.jsx)(Jo,{onClick:e=>{e.stopPropagation(),D(t.entry,e.clientX,e.clientY)},title:j(`edit_tags`),type:`button`,children:t.tags.length>0?t.tags.map((e,t)=>{let n=b?.[e]??`#64748b`;return(0,K.jsx)(Yo,{$color:n,$ink:gt(n),children:e},`${e}:${t}`)}):(0,K.jsx)(Xo,{children:`+`})}):e.id===`linkStatus`&&t.entry.linkValid===!1?(0,K.jsx)(Zo,{children:j(`broken`)}):e.id===`modified`?(0,K.jsx)(Qt,{value:t.entry.modified}):e.id===`created`?(0,K.jsx)(Qt,{value:t.entry.created}):Ka(e.id,t.entry,g,v,j)},e.id))]})}),go=s.span`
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
`,_o=s.span`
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
`,vo=s.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,yo=s.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,bo=s.span`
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
`,xo=s(Lt)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,So=s(H)`
    user-select: none;
`,Co=s.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,wo=s.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,To=s.div`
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
`,Eo=s.button`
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
`,Do=s.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Oo=s.div`
    flex: none;
`,ko=s.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Ao=s.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,jo=s.span`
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
`,Mo=s.div`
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
`,No=s.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Po=s.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Fo(){return(0,K.jsx)(Ht,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Io=s.span`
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
`;function Lo(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Ro(e){return`color-mix(in srgb, ${Lo(e)} 62%, var(--text-primary))`}function zo(e,t){return`color-mix(in srgb, ${Lo(e)} ${t}%, transparent)`}function Bo({code:e,title:t,mark:n=!1}){let r=n?Uo:Ho;return(0,K.jsx)(Vo,{$mark:n,title:t,children:Ja(e).map(t=>(0,K.jsx)(r,{$tone:Ya(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Vo=s.span`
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
`,Ho=s.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>zo(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>zo(e,12)};
    color: ${({$tone:e})=>Ro(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Uo=s.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>zo(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>zo(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Ro(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Wo=s(U)`
    opacity: 0.85;
`,Go=s.input`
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
`,Ko=s.span`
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
`,qo=s.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jo=s.button`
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
`,Yo=s.span`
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
`,Xo=s.span`
    color: var(--text-muted);
    font-size: 11px;
`,Zo=s.span`
    color: #fca5a5;
`,Qo=s.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,$o=s.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,es=s.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,ts=s.p`
    font-size: 13px;
    color: var(--text-muted);
`,ns=s.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,rs=s.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    ${g}
    width: fit-content;
    max-width: min(560px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 22px 20px;
    border-color: rgba(248, 113, 113, 0.28);
    text-align: center;
    cursor: text;
    user-select: text;
`,is=s.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,as=s.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,os=s.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`;export{Zt as _,va as a,Wt as b,ca as c,Ni as d,Pi as f,Qt as g,an as h,wa as i,ia as l,_n as m,ya as n,_a as o,ui as p,Da as r,ma as s,Ba as t,zi as u,Xt as v,Ut as y};