const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-v4XYzPRC.js","assets/three.core-C3sDzZx_.js","assets/BufferGeometryUtils-DAuFGccR.js","assets/OBJLoader-B7gxoXGs.js","assets/MTLLoader-CBDCDgQy.js","assets/STLLoader-VJGOcLBr.js","assets/PLYLoader-BTS0g1S2.js","assets/FBXLoader-G-o_fFED.js","assets/fflate.module-C3Z6NVED.js","assets/ColladaLoader-By3vzv8R.js","assets/TDSLoader-tFEim--C.js","assets/3MFLoader-CkrcvV_q.js","assets/AMFLoader-DqfIET-h.js","assets/USDLoader-CmmrNTtH.js","assets/three.module-DBtdwdAP.js","assets/OrbitControls-n0dh6gXg.js"])))=>i.map(i=>d[i]);
import{D as e,F as t,I as n,J as r,Q as i,Sn as a,St as o,_n as s,dn as c,dt as l,ft as u,i as d,lt as f,mn as p,mt as m,q as h,r as g,st as _,u as v,un as y,yn as b}from"./panel-DKdNYOhl.js";import{B as x,F as S,I as C,L as w,U as T,V as E,Z as D,r as O,z as k}from"./share-C_L4cByK.js";import{B as A,D as j,J as M,ct as N,d as ee,dt as te,et as ne,ft as P,ht as F,mt as re,pt as ie,st as ae,ut as oe}from"./files-GKXI21Z6.js";import{A as se,E as ce,M as le,b as ue,c as de,d as fe,i as pe,p as me,s as he,w as ge,x as _e,y as ve}from"./dialogs-D3Q3CVi4.js";import{C as ye,E as be,H as xe,I as Se,M as Ce,N as we,P as Te,R as Ee,T as De,b as Oe,c as ke,g as I,j as Ae,s as L,x as je}from"./theme-DRXox56a.js";import{a as Me,c as Ne,i as Pe,l as Fe,o as Ie,r as Le,t as Re,u as ze}from"./storage-CGuwuHcg.js";import{i as Be,l as Ve,n as He,r as Ue,t as We,u as Ge}from"./grouping-Dy1lg0wj.js";import{c as Ke,i as qe,l as Je,n as R,o as Ye,r as Xe,t as Ze,u as Qe}from"./PathIcon-D4sdWOrV.js";import{i as $e,n as et,r as tt,s as nt}from"./buttons-Ja-JSGXP.js";import{i as rt,n as it,r as z,t as B}from"./dialog-BCIjyc9t.js";import{a as at,i as ot,n as st,o as ct}from"./inputs-C8bjj323.js";import{n as lt,t as ut}from"./ConfirmDialog-D84yFre8.js";import{n as dt,o as ft,s as pt,t as mt}from"./viewColumns-BwEnKLKo.js";import{n as ht,o as V,r as gt}from"./TagPicker-C9Uaqqdf.js";import{C as _t,E as vt,S as yt,T as bt,_ as xt,a as St,b as Ct,c as H,d as wt,f as Tt,g as Et,h as Dt,i as Ot,l as kt,m as At,n as jt,o as Mt,p as Nt,r as Pt,s as Ft,t as It,u as Lt,v as Rt,w as zt,x as Bt,y as Vt}from"./EntryTiles-C1nfT-w5.js";import{a as U,r as W,t as Ht}from"./atoms-DIrKyl8p.js";var G=a(b(),1);async function Ut(){return p.available?Wt((await p.request(`fs.busy`)).entries??[]):{}}function Wt(e){let t={};for(let n of e)t[Ae(n.path)]=n.kind;return t}function Gt(e,t){let n=Ae(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=Ce(n);if(r===null)return null;n=Ae(r)}return null}var Kt=Date.now(),qt=new Set,Jt=null,Yt=()=>{if(L()){Kt=Date.now();for(let e of qt)e()}};ke(e=>{e&&Yt()});function Xt(e){return qt.add(e),Jt===null&&(Jt=window.setInterval(Yt,1e3)),()=>{qt.delete(e),qt.size===0&&Jt!==null&&(window.clearInterval(Jt),Jt=null)}}function Zt(){return Kt}var K=c();function Qt({value:e}){let t=(0,G.useSyncExternalStore)(Xt,Zt);return(0,K.jsx)(K.Fragment,{children:De(e,t)})}var $t=xe(),q=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],en=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],tn=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],nn=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],rn=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function an({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=y(),a=(0,G.useRef)(null),[o,s]=(0,G.useState)(e),[c,l]=(0,G.useState)(t),[u,d]=(0,G.useState)(`zip`),[f,p]=(0,G.useState)(`5`),[m,h]=(0,G.useState)(`default`),[g,_]=(0,G.useState)(`none`),[v,b]=(0,G.useState)(``),[x,C]=(0,G.useState)(`0`),[w,T]=(0,G.useState)(!1);lt({onCancel:n,initialFocus:a}),(0,G.useEffect)(()=>{a.current?.select()},[]);let E=q.find(e=>e.value===u)??q[0],D=u===`zip`||u===`zipx`,O=g!==`none`,k=D||u===`7z`,A=u===`zip`||u===`7z`,j=async()=>{if(w||!c.trim()||!o||O&&v.length===0)return;T(!0);let e=r({directory:o,name:c.trim(),format:u,level:E.level?Number(f):0,method:D?m:null,encryption:k?g:`none`,password:O?v:void 0,splitSize:A?Number(x):0});n(),await e};return(0,$t.createPortal)((0,K.jsx)(z,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!w&&n()},children:(0,K.jsxs)(on,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(sn,{children:i(`compress_to`)}),(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`archive_name`)}),(0,K.jsx)(un,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&j()}}),(0,K.jsx)(dn,{children:E.extension})]}),(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`format`)}),(0,K.jsx)(pt,{onChange:e=>d(e),options:q.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`method`)}),(0,K.jsx)(pt,{disabled:!D,onChange:h,options:en.map(e=>({...e,label:i(e.label)})),value:D?m:`default`,width:236,zIndex:3700})]}),(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`encryption`)}),(0,K.jsx)(pt,{disabled:!k,onChange:e=>{_(e),e===`none`&&b(``)},options:tn.map(e=>({...e,label:i(e.label)})),value:k?g:`none`,width:236,zIndex:3700})]}),O&&(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`password`)}),(0,K.jsx)(un,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:v})]}),(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`split_volumes`)}),(0,K.jsx)(pt,{disabled:!A,onChange:C,options:nn.map(e=>({...e,label:i(e.label)})),value:A?x:`0`,width:236,zIndex:3700})]}),(0,K.jsxs)(cn,{children:[(0,K.jsx)(ln,{children:i(`compression_level`)}),(0,K.jsx)(pt,{disabled:!E.level,onChange:p,options:rn.map(e=>({...e,label:i(e.label)})),value:E.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,K.jsxs)(cn,{$stack:!0,children:[(0,K.jsx)(ln,{children:i(`destination`)}),(0,K.jsxs)(fn,{children:[(0,K.jsx)(pn,{title:o,children:o}),(0,K.jsx)(hn,{disabled:w,onClick:()=>void S(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,K.jsxs)(mn,{children:[(0,K.jsx)(hn,{disabled:w,onClick:n,type:`button`,children:i(`cancel`)}),(0,K.jsx)(gn,{disabled:w||!c.trim()||O&&v.length===0,onClick:()=>void j(),type:`button`,children:i(w?`compressing`:`compress`)})]})]})}),document.body)}var on=s(it)`
    width: min(490px, 100%);
    padding: 18px;
`,sn=s(rt)`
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
`,un=s(ot)`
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
`,hn=s(nt)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,gn=s($e)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function _n({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=y(),[c,l]=(0,G.useState)(t),[u,d]=(0,G.useState)(i??r?.[0]?.value),f=(0,G.useRef)(null);lt({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,G.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,$t.createPortal)((0,K.jsx)(z,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,K.jsxs)(vn,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(yn,{as:`h3`,children:e}),(0,K.jsx)(bn,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,K.jsx)(xn,{children:r.map(e=>(0,K.jsx)(Sn,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,K.jsxs)(Cn,{children:[(0,K.jsx)(tt,{onClick:a,type:`button`,children:s(`cancel`)}),(0,K.jsx)(wn,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var vn=s(it)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,yn=s(rt)`
    margin-bottom: 14px;
    font-size: 13px;
`,bn=s(st)`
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
`,wn=s($e)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Tn({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=y(),o=(0,G.useRef)(null);return lt({onCancel:r,initialFocus:o}),(0,$t.createPortal)((0,K.jsx)(z,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,K.jsxs)(Dn,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsx)(rt,{children:a(`the_program_is_running`)}),(0,K.jsx)(On,{children:t}),(0,K.jsx)(kn,{children:e.map(e=>(0,K.jsx)(En,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,K.jsxs)(B,{children:[(0,K.jsx)(nt,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,K.jsx)(et,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function En({program:e,title:t}){let n=te(e.path,!1,!0);return(0,K.jsxs)(An,{title:e.path,children:[(0,K.jsx)(jn,{children:n?(0,K.jsx)(Mn,{alt:``,src:n}):(0,K.jsx)(Nn,{})}),(0,K.jsxs)(Pn,{children:[(0,K.jsx)(Fn,{children:e.name}),(0,K.jsx)(In,{children:t})]})]})}var Dn=s(it)`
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
`;async function Ln(e){return p.available?await p.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function Rn(e){return p.available?await p.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var zn=4,Bn=1024,Vn=new Map,Hn=new Map,J=[],Y=0;ke(()=>{L()&&qn()});function Un(e,t){return`${t} ${e}`}function Wn(e){if(!Vn.has(e))return;let t=Vn.get(e)??null;return Vn.delete(e),Vn.set(e,t),t}function Gn(e,t){for(Vn.delete(e),Vn.set(e,t);Vn.size>Bn;){let e=Vn.keys().next().value;if(e===void 0)break;Vn.delete(e)}}function Kn(e){return e.error==null?typeof e.text==`string`&&e.text.length>0?{cache:!0,text:e.text}:{cache:!0,text:null}:{cache:!1,text:null}}function qn(){if(L())for(;Y<zn&&J.length>0;){let e=0;for(let t=1;t<J.length;t++)J[t].priority<J[e].priority&&(e=t);Jn(J.splice(e,1)[0])}}function Jn(e){e.started=!0,Y+=1,Rn(e.path).then(t=>{let n=Kn(t);n.cache&&Gn(e.key,n.text),X(e,n.text)},()=>X(e,null))}function X(e,t){if(!e.settled){e.settled=!0,Hn.get(e.key)===e&&Hn.delete(e.key),--Y,qn();for(let n of e.waiters)n(t)}}function Yn(e){if(e.settled||e.started)return;e.settled=!0,Hn.delete(e.key);let t=J.indexOf(e);t>=0&&J.splice(t,1)}function Xn(e,t,n,r){let i=Wn(e);if(i!==void 0)return r(i),()=>{};let a=Hn.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},Hn.set(e,a),J.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),qn(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&Yn(a)},0))}}function Zn(e,t=0,n=0){let r=e?Un(e,t):null,[i,a]=(0,G.useState)(null);if((0,G.useEffect)(()=>{if(!r||!e){a(null);return}let t=Wn(r);if(t!==void 0)a({key:r,text:t});else return a(null),Xn(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=Wn(r);return o===void 0?null:o}function Qn(e){return Number.isFinite(e)&&e>0?e:0}function $n(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function er(e,t){e.volume=t,e.muted=t<=0}function tr(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=Qn(t);return r>0?Math.min(n,r):n}var nr=.05;function rr(e,t,n,r){let i=Qn(r);return e||t&&i>0&&n>=i-nr?`replay`:t?`play`:`pause`}function ir(e,t,n,r){return rr(e,t,n,r)}function ar(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}var or=`yafm.preview.volume`,sr=`yafm.preview.volume.audible`,cr=null,lr=null,ur=new Set;function dr(){return cr??=$n(Pe(or,1))}function fr(){if(lr===null){let e=dr(),t=e>0?e:$n(Pe(sr,1));lr=t>0?t:1}return lr}function pr(e){let t=$n(e),n=t!==dr();if(t>0&&t!==fr()&&(lr=t,Ie(sr,t)),n){cr=t,Ie(or,t);for(let e of ur)e()}}function mr(e){return ur.add(e),()=>{ur.delete(e)}}function hr(){return(0,G.useSyncExternalStore)(mr,dr,dr)}function gr(){let e=hr();return{volume:e,changeVolume:e=>pr(e),toggleMute:()=>pr(e>0?0:fr())}}function _r(e,t,n){let r=hr(),[i,a]=(0,G.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,G.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{pr(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:fr())}}var vr={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function Z(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var yr=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??vr,this.durationMs=n.durationMs??160,this.level=Z(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=Z(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=Z(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},br=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new yr(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=$n(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=$n(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),er(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),er(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),er(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||er(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),er(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function xr(e,t,n,r=!0){let i=(0,G.useRef)(null);i.current??=new br;let a=i.current;return(0,G.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,G.useEffect)(()=>()=>a.dispose(),[a]),a}function Sr({size:e=16,...t}){return(0,K.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,K.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,K.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,K.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function Cr({size:e=16,...t}){return(0,K.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,K.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,K.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function wr(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Tr=s.div`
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
`;function Nr({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,K.jsxs)(Mr,{"data-media-volume":``,onClick:Re,onKeyUp:Re,onPointerUp:Re,children:[(0,K.jsx)(jr,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,K.jsx)(Cr,{size:15}):(0,K.jsx)(Sr,{size:15})}),(0,K.jsx)(at,{$fill:ct(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var Pr=s.div`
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
`;function Ir({src:e,autoplay:t}){let n=y(),r=(0,G.useRef)(null),i=(0,G.useRef)(!1),[a,s]=(0,G.useState)(!1),[c,l]=(0,G.useState)(!1),[d,f]=(0,G.useState)(0),[p,m]=(0,G.useState)(0),[h,g]=(0,G.useState)(!1),{volume:_,changeVolume:v,toggleMute:b}=gr(),x=xr(r,_,e,!h);(0,G.useEffect)(()=>{i.current=!1,s(!1),l(!1),f(0),m(0),g(!1)},[e]);let S=()=>{let e=r.current;if(!e)return;let t=x.isPausing()?`play`:rr(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(s(!1),x.pause(e)):(t===`replay`&&(e.currentTime=0,m(0)),s(!0),x.play(e,()=>{r.current===e&&s(!1)}))};return h?(0,K.jsxs)(Pr,{children:[(0,K.jsx)(Rr,{"aria-hidden":!0,children:(0,K.jsx)(u,{size:76})}),(0,K.jsx)(Fr,{children:n(`cannot_play_this_format_here`)})]}):(0,K.jsxs)(Lr,{onClick:S,onPointerEnter:()=>l(!0),onPointerLeave:()=>l(!1),children:[(0,K.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;s(!0),x.play(n,()=>{r.current===n&&s(!1)})},onDurationChange:e=>f(Qn(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;x.handleEnded(t),s(!1),m(Qn(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(s(!1),g(!0))},onLoadedMetadata:e=>{f(Qn(e.currentTarget.duration)),m(e.currentTarget.currentTime)},onPause:e=>{x.handlePause(e.currentTarget),s(!1)},onPlay:e=>{x.handlePlay(e.currentTarget),s(!0)},onSeeked:e=>{m(e.currentTarget.currentTime),s(!e.currentTarget.paused&&!x.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||m(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),(0,K.jsx)(Rr,{"aria-hidden":!0,children:(0,K.jsx)(u,{size:76})}),!a&&(0,K.jsx)(Dr,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),S()},title:n(`play`),type:`button`,children:(0,K.jsx)(o,{size:28})}),(0,K.jsxs)(Or,{$visible:c,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(kr,{children:[(0,K.jsx)(`span`,{children:wr(p)}),(0,K.jsx)(`span`,{children:wr(d)})]}),(0,K.jsxs)(Ar,{children:[(0,K.jsx)(at,{$fill:ct(p,0,d),"aria-label":n(`seek`),max:d,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=tr(Number(e.target.value),Qn(t.duration));t.currentTime=n,m(n)},step:.1,type:`range`,value:Math.min(p,d)}),(0,K.jsx)(Nr,{muteLabel:n(`mute`),onToggleMute:b,onVolumeChange:v,unmuteLabel:n(`unmute`),volume:_,volumeLabel:n(`volume`)})]})]})]})}var Lr=s(Tr)`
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
`,zr=960,Br=540;function Vr({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=y(),[a,s]=(0,G.useState)(`connecting`),[c,l]=(0,G.useState)(!1),[u,d]=(0,G.useState)(!1),[f,p]=(0,G.useState)(0),[m,g]=(0,G.useState)(0),[_,v]=(0,G.useState)(null),[b,x]=(0,G.useState)(null),{volume:S,changeVolume:C,toggleMute:w}=_r(n,r,e),T=(0,G.useRef)(null),E=(0,G.useRef)(null),D=(0,G.useRef)(null),O=(0,G.useRef)(null),k=(0,G.useRef)(b),M=(0,G.useRef)(0),N=(0,G.useRef)(r),te=(0,G.useRef)(a),ne=(0,G.useRef)(!1),P=(0,G.useRef)(!1),F=(0,G.useRef)(!1),re=(0,G.useRef)(!1),ie=(0,G.useRef)(!0),ae=(0,G.useRef)(0);k.current=b,N.current=r,te.current=a;let oe=e=>{let t=k.current?.key;l(!0);let n=()=>{k.current?.key===t&&E.current===e&&(F.current=!1,l(!1))};try{e.play().catch(n)}catch{n()}},se=()=>{ne.current||(ne.current=!0,F.current=!1,re.current=!1,l(!1),s(`error`))},ce=(t,n)=>{let r=O.current;if(!r)return;let i=M.current,a=tr(t,i);if(i>0&&a>=i){P.current=!0,F.current=!1,re.current=!1,E.current?.pause(),l(!1),g(i);return}let o=ar(a*1e3,i*1e3);D.current=null,v(null),P.current=!1,re.current=!1,F.current=n,l(n),g(a),x({key:++ae.current,url:A(r,e,o,zr,Br),offsetSeconds:o/1e3})};(0,G.useEffect)(()=>{let t=!0;return s(`connecting`),l(!1),d(!1),p(0),g(0),v(null),x(null),ne.current=!1,D.current=null,P.current=!1,F.current=!1,re.current=!1,ie.current=!0,O.current=null,M.current=0,k.current=null,(async()=>{let n=await j();if(!t)return;if(!n){se();return}let r=await ee(n,e);if(!t)return;if(!r){se();return}O.current=n;let i=Qn(r.durationMs/1e3);M.current=i,p(i),x({key:++ae.current,url:A(n,e,0,zr,Br),offsetSeconds:0})})(),()=>{t=!1}},[e]),(0,G.useEffect)(()=>ke(e=>{let t=E.current;t&&(e?re.current&&(re.current=!1,!P.current&&te.current===`ready`&&t.paused&&oe(t)):t.paused||(re.current=!0,t.pause()))}),[]),(0,G.useEffect)(()=>{let e=E.current;e&&er(e,S)},[S,b?.key]);let le=()=>{if(a!==`ready`)return;let e=E.current;if(!e)return;let t=k.current?.offsetSeconds??0,n=ir(P.current,e.paused,t+e.currentTime,M.current);n===`replay`?ce(0,!0):n===`pause`?(F.current=!1,re.current=!1,e.pause(),l(!1)):oe(e)},ue=(e,t)=>{if(e!==E.current||k.current?.key!==t.key)return;if(M.current<=0){let t=Qn(e.duration);t>0&&(M.current=t,p(t))}s(`ready`),g(t.offsetSeconds);let n=ie.current;ie.current=!1;let r=(n?N.current:F.current)&&L();F.current=!1,r&&oe(e)},de=e=>{e===E.current&&(P.current=!0,F.current=!1,re.current=!1,l(!1),g(M.current))},fe=e=>{let t=tr(e,M.current);D.current=t,v(t)},pe=()=>{let e=D.current;e!==null&&(D.current=null,v(null),ce(e,(c||F.current)&&!P.current))},me=e=>{e===E.current&&e.error?.code!==1&&se()};return a===`error`?(0,K.jsxs)(Pr,{children:[t?(0,K.jsx)(`img`,{alt:``,src:t}):(0,K.jsx)(h,{size:64}),(0,K.jsx)(Fr,{children:i(`cannot_play_this_format_here`)})]}):(0,K.jsxs)(Er,{onClick:le,onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),ref:T,children:[a!==`ready`&&(t?(0,K.jsx)(Pr,{children:(0,K.jsx)(`img`,{alt:``,src:t})}):(0,K.jsx)(h,{size:64})),b&&(0,K.jsx)(`video`,{controls:!1,onDurationChange:e=>{if(M.current>0)return;let t=Qn(e.currentTarget.duration);t>0&&(M.current=t,p(t))},onEnded:e=>de(e.currentTarget),onError:e=>me(e.currentTarget),onLoadedMetadata:e=>ue(e.currentTarget,b),onPause:e=>{e.currentTarget===E.current&&!P.current&&l(!1)},onPlay:e=>{e.currentTarget===E.current&&l(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==E.current||P.current)return;let n=M.current,r=b.offsetSeconds+t.currentTime;g(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:t??void 0,preload:`auto`,ref:E,src:b.url},b.key),a===`connecting`&&(0,K.jsx)(Fr,{children:i(`loading`)}),a===`ready`&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Dr,{$play:!0,$visible:!c,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),le()},title:i(`play`),type:`button`,children:(0,K.jsx)(o,{size:28})}),(0,K.jsxs)(Or,{$visible:u,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(kr,{children:[(0,K.jsx)(`span`,{children:wr(m)}),(0,K.jsx)(`span`,{children:wr(f)})]}),(0,K.jsxs)(Ar,{children:[(0,K.jsx)(at,{$fill:ct(_??m,0,f||0),"aria-label":i(`seek`),max:f||0,min:0,onBlur:pe,onChange:e=>fe(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&pe()},onPointerCancel:pe,onPointerUp:pe,step:.1,type:`range`,value:Math.min(_??m,f||0)}),(0,K.jsx)(Nr,{muteLabel:i(`mute`),onToggleMute:w,onVolumeChange:C,unmuteLabel:i(`unmute`),volume:S,volumeLabel:i(`volume`)})]})]})]})]})}function Hr(e){return e.replace(/\/+$/,``)}function Ur(e,t){return`${Hr(e)}/model?path=${encodeURIComponent(t)}`}async function Wr(e){return Ur(await ae(),e)}function Gr(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e&&e!==`.`&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function Q(e,t,n){return`${Hr(e)}/model?path=${encodeURIComponent(t)}&resource=${encodeURIComponent(Gr(n))}`}function Kr(e,t,n){if(!n||/^(?:data|blob):/i.test(n))return n;let r=Hr(e),i=r?`${r}/`:``,a=n=>{if(n===`model`||n.startsWith(`model?`)||n.startsWith(`model/`))return null;let r=n.split(/[?#]/,1)[0];if(!r)return null;let i=Gr(r);return i?Q(e,t,i):null};if(/^[a-z][a-z0-9+.-]*:/i.test(n)||n.startsWith(`//`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return n}if(n.startsWith(`/`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return!r&&!n.startsWith(`/model?`)&&!n.startsWith(`/data/`)?a(n.slice(1))??n:n}return Q(e,t,n)}function qr(e){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0}function Jr(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return{format:typeof t.format==`string`?t.format:``,meshes:qr(t.meshes),vertices:qr(t.vertices),triangles:qr(t.triangles),materials:qr(t.materials),animations:qr(t.animations),width:qr(t.width),height:qr(t.height),depth:qr(t.depth)}}async function Yr(e,t){try{let n=await fetch(`${Hr(e)}/modelinfo?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?Jr(await n.json()):null}catch{return null}}async function Xr(e){try{return await Yr(await ae(),e)}catch{return null}}function Zr(e){let t=new Set;e.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let r=n.material;Array.isArray(r)?r.forEach(e=>t.add(e)):r&&t.add(r)});for(let e of t){for(let t of Object.values(e)){let e=t;e&&typeof e==`object`&&e.isTexture&&e.dispose()}e.dispose()}}function Qr(e,t=!1){return new e.MeshStandardMaterial({color:t?0xffffff:0xaab8c8,metalness:.22,roughness:.58,vertexColors:t,side:e.DoubleSide})}async function $r(e,t,n,r,i,a){switch(t){case`.glb`:case`.gltf`:case`.vrm`:{let{GLTFLoader:e}=await V(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-v4XYzPRC.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]));return(await new e(n).loadAsync(a)).scene}case`.obj`:{let{OBJLoader:e}=await V(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-B7gxoXGs.js`);return{OBJLoader:e}},__vite__mapDeps([3,1])),t=new e(n),o=`${I(i).replace(/\.[^.]+$/,``)}.mtl`;try{let{MTLLoader:e}=await V(async()=>{let{MTLLoader:e}=await import(`./MTLLoader-CBDCDgQy.js`);return{MTLLoader:e}},__vite__mapDeps([4,1])),a=await new e(n).loadAsync(Q(r,i,o));a.preload(),t.setMaterials(a)}catch{}return await t.loadAsync(a)}case`.stl`:{let{STLLoader:t}=await V(async()=>{let{STLLoader:e}=await import(`./STLLoader-VJGOcLBr.js`);return{STLLoader:e}},__vite__mapDeps([5,1])),r=await new t(n).loadAsync(a);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,Qr(e))}case`.ply`:{let{PLYLoader:t}=await V(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-BTS0g1S2.js`);return{PLYLoader:e}},__vite__mapDeps([6,1])),r=await new t(n).loadAsync(a);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,Qr(e,!!r.attributes.color))}case`.fbx`:{let{FBXLoader:e}=await V(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-G-o_fFED.js`);return{FBXLoader:e}},__vite__mapDeps([7,1,8]));return await new e(n).loadAsync(a)}case`.dae`:{let{ColladaLoader:e}=await V(async()=>{let{ColladaLoader:e}=await import(`./ColladaLoader-By3vzv8R.js`);return{ColladaLoader:e}},__vite__mapDeps([9,1])),t=await new e(n).loadAsync(a);if(!t?.scene)throw Error(`The COLLADA file has no scene`);return t.scene}case`.3ds`:{let{TDSLoader:e}=await V(async()=>{let{TDSLoader:e}=await import(`./TDSLoader-tFEim--C.js`);return{TDSLoader:e}},__vite__mapDeps([10,1]));return await new e(n).loadAsync(a)}case`.3mf`:{let{ThreeMFLoader:e}=await V(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-CkrcvV_q.js`);return{ThreeMFLoader:e}},__vite__mapDeps([11,1,8,2]));return await new e(n).loadAsync(a)}case`.amf`:{let{AMFLoader:e}=await V(async()=>{let{AMFLoader:e}=await import(`./AMFLoader-DqfIET-h.js`);return{AMFLoader:e}},__vite__mapDeps([12,1,8]));return await new e(n).loadAsync(a)}case`.usdz`:{let{USDLoader:e}=await V(async()=>{let{USDLoader:e}=await import(`./USDLoader-CmmrNTtH.js`);return{USDLoader:e}},__vite__mapDeps([13,1,8]));return await new e(n).loadAsync(a)}default:throw Error(`No 3D loader for ${t||`this format`}`)}}function ei(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e))}function ti(e){return(e>=100?e.toFixed(0):e>=1?e.toFixed(3):e.toPrecision(2)).replace(/\.?0+(?=$|e)/,``)}function ni(e){let t=[];return e.format&&t.push(e.format.toUpperCase()),e.triangles>0?t.push(`${ei(e.triangles)} tris`):e.vertices>0&&t.push(`${ei(e.vertices)} verts`),e.meshes===1?t.push(`1 mesh`):e.meshes>1&&t.push(`${e.meshes} meshes`),e.materials>0&&t.push(`${e.materials} mat${e.materials===1?``:`s`}`),(e.width>0||e.height>0||e.depth>0)&&t.push(`${ti(e.width)} × ${ti(e.height)} × ${ti(e.depth)}`),t}function ri({path:e,poster:t,version:n=0,className:r}){let i=Oe(e)===`.blend`,a=(0,G.useRef)(null),o=(0,G.useRef)(null),s=(0,G.useRef)(null),[c,u]=(0,G.useState)(!1),[d,f]=(0,G.useState)(!1),[p,m]=(0,G.useState)(null);(0,G.useEffect)(()=>{let t=!0;return m(null),Xr(e).then(e=>{t&&m(e)}),()=>{t=!1}},[e,n]),(0,G.useEffect)(()=>{let t=!1,n=!1,r=()=>{};if(u(!1),f(!1),s.current=null,i)return()=>{t=!0};let c=()=>{t||(s.current=null,u(!1),f(!0))};return(async()=>{try{let i=await ae(),l=await Wr(e);if(t)return;let d=a.current,f=o.current;if(!d||!f)return;let p=await V(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),{OrbitControls:m}=await V(async()=>{let{OrbitControls:e}=await import(`./OrbitControls-n0dh6gXg.js`);return{OrbitControls:e}},__vite__mapDeps([15,1]));if(t)return;let h;try{h=new p.WebGLRenderer({canvas:f,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{c();return}h.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),h.outputColorSpace=p.SRGBColorSpace,h.toneMapping=p.ACESFilmicToneMapping,h.toneMappingExposure=1.05,h.setClearColor(0,0),h.setSize(Math.max(1,d.clientWidth),Math.max(1,d.clientHeight),!1);let g=new p.Scene,_=new p.PerspectiveCamera(38,1,.01,1e3),v=new p.HemisphereLight(0xffffff,3489874,1.6),y=new p.DirectionalLight(0xffffff,2.4);y.position.set(4,6,5);let b=new p.DirectionalLight(0xa9c6ff,.9);b.position.set(-5,-2,-4),g.add(v,y,b);let x=new m(_,f);x.enableDamping=!0,x.dampingFactor=.08,x.enablePan=!1,x.rotateSpeed=.85,x.zoomSpeed=.9,x.touches.ONE=p.TOUCH.ROTATE,x.touches.TWO=p.TOUCH.DOLLY_ROTATE;let S=null,C=null,w=0,T=!1,E=!1,D=new p.Vector3(0,0,5),O=()=>{if(w=0,t||n)return;let e=x.update();h.render(g,_),(T||e)&&k()},k=()=>{t||n||w!==0||(w=requestAnimationFrame(O))},A=()=>{T=!0,k()},j=()=>{T=!1,k()},M=()=>{_.position.copy(D),x.target.set(0,0,0),x.update(),k()},N=e=>{let t=new p.Box3().setFromObject(e);if(t.isEmpty())throw Error(`The model has no visible geometry`);let n=t.getSize(new p.Vector3),r=t.getCenter(new p.Vector3);e.position.sub(r);let i=Math.max(n.length()/2,Math.max(n.x,n.y,n.z)*.5,1e-4),a=Math.max(1,d.clientWidth)/Math.max(1,d.clientHeight),o=p.MathUtils.degToRad(_.fov/2),s=i/Math.sin(o)*(a<1?1/a:1)*1.18;_.aspect=a,_.near=Math.max(s/2e3,i*5e-4,1e-4),_.far=s+i*12,_.updateProjectionMatrix(),D.set(1,.68,1).normalize().multiplyScalar(s),_.position.copy(D),_.lookAt(0,0,0),x.target.set(0,0,0),x.minDistance=i*.05,x.maxDistance=s*12,x.update(),E=!0,k()},ee=()=>{let e=Math.max(1,d.clientWidth),t=Math.max(1,d.clientHeight);h.setSize(e,t,!1),E&&(_.aspect=e/t,_.updateProjectionMatrix(),k())},te=e=>{e.preventDefault(),c(),r()};r=()=>{n||(n=!0,w!==0&&cancelAnimationFrame(w),w=0,C?.disconnect(),C=null,f.removeEventListener(`webglcontextlost`,te),x.removeEventListener(`change`,k),x.removeEventListener(`start`,A),x.removeEventListener(`end`,j),x.dispose(),S&&=(g.remove(S),Zr(S),null),h.dispose())},C=new ResizeObserver(ee),C.observe(d),f.addEventListener(`webglcontextlost`,te),x.addEventListener(`change`,k),x.addEventListener(`start`,A),x.addEventListener(`end`,j),s.current=M;let ne=new p.LoadingManager;ne.setURLModifier(t=>Kr(i,e,t));let P=await $r(p,Oe(e),ne,i,e,l);if(t){Zr(P);return}let F=Qr(p),re=!1;if(P.traverse(e=>{if(!e.isMesh)return;let t=e;t.material&&(!Array.isArray(t.material)||t.material.length>0)||(t.material=F,re=!0)}),re||F.dispose(),g.add(P),S=P,N(P),t)return;u(!0),k()}catch{r(),c()}})(),()=>{t=!0,s.current=null,r()}},[e,n]);let h=(c||i)&&p?ni(p):[];return(0,K.jsxs)(ii,{$static:i,className:r,onDoubleClick:()=>s.current?.(),ref:a,children:[!i&&(0,K.jsx)(`canvas`,{"aria-label":`3D model preview`,ref:o}),!c&&(t?(0,K.jsx)(ai,{alt:``,decoding:`async`,draggable:!1,src:t}):(0,K.jsx)(oi,{$failed:d,children:(0,K.jsx)(l,{size:56})})),h.length>0&&(0,K.jsx)(si,{children:h.map(e=>(0,K.jsx)(`span`,{children:e},e))})]})}var ii=s.div`
    position: absolute;
    inset: 0;
    overflow: hidden;
    cursor: ${({$static:e})=>e?`default`:`grab`};
    touch-action: none;
    background:
        radial-gradient(circle at 50% 42%, rgba(var(--accent-rgb), 0.14), transparent 62%),
        linear-gradient(180deg, rgba(var(--bg-rgb), 0.12), rgba(var(--bg-rgb), 0.4));

    &:active {
        cursor: ${({$static:e})=>e?`default`:`grabbing`};
    }

    canvas {
        display: block;
        width: 100%;
        height: 100%;
        outline: none;
        touch-action: none;
    }
`,ai=s.img`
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
`,oi=s.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed:e})=>e?.55:.45};
    pointer-events: none;
`,si=s.div`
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
`,ci=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),li=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),ui=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function di({info:e,width:t,onWidth:n,onWidthCommit:i,open:a=!0,platform:s,videoAudio:c,videoAutoplay:l,selectionNote:u,emptyNote:d}){let f=y(),p=(0,G.useSyncExternalStore)(ne,M,M)?.previewAudioAutoplay??!1,[m,g]=(0,G.useState)(null),[_,v]=(0,G.useState)(!1),b=s===`windows`||s===`linux`,[x,S]=(0,G.useState)(!1),[T,E]=(0,G.useState)(!1),[D,O]=(0,G.useState)(0),[k,A]=(0,G.useState)(0),[j,N]=(0,G.useState)(null),[ee,P]=(0,G.useState)(!1),ae=(0,G.useRef)(null),se=(0,G.useRef)(null),ce=(0,G.useRef)(null),le=(0,G.useRef)(null),ue=(0,G.useRef)(n);ue.current=n;let de=(0,G.useRef)(i);de.current=i;let[fe,pe]=(0,G.useState)(()=>{let e=Pe(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,G.useEffect)(()=>()=>{ce.current?.frame&&cancelAnimationFrame(ce.current.frame),le.current?.frame&&cancelAnimationFrame(le.current.frame),ce.current=null,le.current=null},[]);let me=a?e?.path??null:null,he=oe(me),ge=me?be(me)?he:me:null,_e=e?fi(e.name):``,ve=!!e&&!e.isDirectory&&ci.has(_e),ye=!!e&&!e.isDirectory&&li.has(_e),xe=!!e&&!e.isDirectory&&ui.has(_e),Se=!!e&&!e.isDirectory&&Ge(e.name)===`model`,Ce=!!e&&!e.isDirectory&&_e===`pdf`,we=!!e&&!e.isDirectory&&!ve&&!ye&&!xe&&!Se&&!Ce,Te=j?.path===ge?j.preview:null,Ee=Te?.text!=null,De=F(ve?ge:null,512,e?.modified??0),Oe=F(xe?ge:null,1024,e?.modified??0),ke=F(Se?ge:null,1024,e?.modified??0),I=ie(ve||ye?ge:null,e?.modified??0,_e),Ae=re(Ce?ge:null,e?.modified??0),L=te(!ve&&!ye&&!xe&&!Se&&!Ce&&!Ee?ge:null,e?.isDirectory??!1,!0),je=Math.max(40,Math.min(fe-56,160)),{volume:Me,changeVolume:Ne,toggleMute:Fe}=_r(c,l,I),Le=xr(ae,Me,I,!!(ve&&I&&!_&&m!==I));if((0,G.useEffect)(()=>{g(null),v(!1),S(!1),E(!1),O(0),A(0)},[I]),(0,G.useEffect)(()=>{g(null),v(!1),P(!1)},[me,c,s]),(0,G.useEffect)(()=>{if(!ge||!we){N(null);return}let e=!0;return N(null),Ln(ge).then(t=>{e&&N({path:ge,preview:t})},()=>{e&&N({path:ge,preview:{text:null,truncated:!1,error:f(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[ge,we]),!e&&!d)return null;let Re=()=>{n(320),i?.(320)},ze=e=>{let n=se.current?.getBoundingClientRect().width??t;ce.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Be=e=>{let t=ce.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,ue.current(t.latest))})))},Ve=e=>{let t=ce.current;ce.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,ue.current(t.latest)),t.moved&&de.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},He=e=>{le.current={y:e.clientY,height:fe,latest:fe,applied:fe,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ue=e=>{let t=le.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,pe(t.latest))})))},We=e=>{let t=le.current;le.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,pe(t.latest)),t.moved&&Ie(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,K.jsxs)(pi,{$open:a,children:[a&&(0,K.jsx)(mi,{onPointerDown:ze,onPointerMove:Be,onPointerUp:Ve,onDoubleClick:Re,title:f(`drag_to_resize_double_click_to_reset`)}),(0,K.jsx)(hi,{$open:a,ref:se,style:{width:a?t:0},children:(0,K.jsxs)(gi,{children:[(0,K.jsx)(r,{size:56}),(0,K.jsx)(`span`,{children:d})]})})]});let Ke=()=>{let e=ae.current;if(!e)return;let t=Le.isPausing()?`play`:ir(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(S(!1),Le.pause(e)):(t===`replay`&&(e.currentTime=0,A(0)),S(!0),Le.play(e,()=>{ae.current===e&&S(!1)}))};return(0,K.jsxs)(pi,{$open:a,children:[a&&(0,K.jsx)(mi,{onPointerDown:ze,onPointerMove:Be,onPointerUp:Ve,onDoubleClick:Re,title:f(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(hi,{$open:a,ref:se,style:{width:a?t:0},children:[(0,K.jsx)(_i,{style:{height:fe},children:ve?I?_?De?(0,K.jsx)(`img`,{alt:``,src:De}):(0,K.jsx)(h,{size:64}):m===I?(0,K.jsx)(Vr,{path:ge,poster:De,videoAudio:c,videoAutoplay:l},I):(0,K.jsxs)(Er,{onPointerEnter:()=>E(!0),onPointerLeave:()=>E(!1),children:[(0,K.jsx)(`video`,{autoPlay:l,controls:!1,onClick:Ke,onDurationChange:e=>O(Qn(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Le.handleEnded(t),S(!1),A(Qn(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Le.handleEnded(e.currentTarget),S(!1),b?g(I):v(!0))},onLoadedMetadata:e=>{O(Qn(e.currentTarget.duration)),A(e.currentTarget.currentTime)},onPause:e=>{Le.handlePause(e.currentTarget),S(!1)},onPlay:e=>{Le.handlePlay(e.currentTarget),S(!0)},onSeeked:e=>{A(e.currentTarget.currentTime),S(!e.currentTarget.paused&&!Le.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||A(e.currentTarget.currentTime)},playsInline:!0,poster:De??void 0,preload:`metadata`,ref:ae,src:I},I),(0,K.jsx)(Dr,{$play:!0,$visible:!x,onClick:Ke,title:f(`play`),type:`button`,children:(0,K.jsx)(o,{size:28})}),(0,K.jsxs)(Or,{$visible:T,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(kr,{children:[(0,K.jsx)(`span`,{children:wr(k)}),(0,K.jsx)(`span`,{children:wr(D)})]}),(0,K.jsxs)(Ar,{children:[(0,K.jsx)(at,{$fill:ct(k,0,D||0),"aria-label":f(`seek`),max:D||0,min:0,onChange:e=>{let t=ae.current;if(!t)return;let n=tr(Number(e.target.value),Qn(t.duration));t.currentTime=n,A(n)},step:.1,type:`range`,value:Math.min(k,D||0)}),(0,K.jsx)(Nr,{muteLabel:f(`mute`),onToggleMute:Fe,onVolumeChange:Ne,unmuteLabel:f(`unmute`),volume:Me,volumeLabel:f(`volume`)})]})]})]}):De?(0,K.jsx)(`img`,{alt:``,src:De}):(0,K.jsx)(h,{size:64}):ye?I?(0,K.jsx)(Ir,{autoplay:p,src:I}):(0,K.jsx)(h,{size:64}):Se?ge?(0,K.jsx)(ri,{path:ge,poster:ke,version:e.modified},ge):(0,K.jsx)(C,{name:w(e.name),size:je}):xe&&Oe?(0,K.jsx)(vi,{children:(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:Oe})}):Ce&&Ae&&!ee?(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>P(!0),src:Ae}):Ce?(0,K.jsx)(h,{size:64}):we&&Te?.text!=null?(0,K.jsxs)(bi,{children:[(0,K.jsx)(xi,{children:Te.text}),Te.truncated&&(0,K.jsx)(Si,{children:f(`showing_the_first_256_kb`)})]}):L?(0,K.jsx)(`img`,{alt:``,height:je,src:L,width:je}):e.isDirectory?(0,K.jsx)(r,{size:je}):(0,K.jsx)(C,{name:w(e.name),size:je})}),(0,K.jsx)(yi,{onDoubleClick:()=>{pe(210),Ie(`yafm.preview.media.height`,210)},onPointerDown:He,onPointerMove:Ue,onPointerUp:We,title:f(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Ci,{children:[(0,K.jsx)(wi,{title:e.path,children:e.name}),u&&(0,K.jsx)(Ti,{children:u}),(0,K.jsx)($,{children:e.fields.map(e=>(0,K.jsxs)(Ei,{children:[(0,K.jsx)(Di,{children:e.label}),(0,K.jsx)(Oi,{title:e.value,children:e.time===void 0?e.value:(0,K.jsx)(Qt,{value:e.time})})]},e.label))})]})]})]})}function fi(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var pi=s.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,mi=s.div`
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
`,hi=s.aside`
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
`,gi=s.div`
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
`,_i=s.div`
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
`,vi=s.div`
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
`,yi=s.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,bi=s.div`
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
`,xi=s.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Si=s.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Ci=s.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,wi=s.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Ti=s.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,$=s.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Ei=s.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Di=s.span`
    color: var(--text-muted);
`,Oi=s.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,ki=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function Ai(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||ki.has(e.slice(t+1).toLowerCase())}function ji(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}var Mi=`application/x-yafm-paths`,Ni=[Mi,`text/uri-list`];function Pi(e){return e?.types.some(e=>Ni.includes(e.toLowerCase()))??!1}function Fi(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Mi);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Li).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Ii=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Li(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Ii?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Ri(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function zi(e,t,n=!0){e.dataTransfer.setData(Mi,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Ri).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function Bi({items:n,clipboardItems:r,clipboardMove:i,visible:a,position:o,currentDirectory:s,onPosition:c,onPositionCommit:l,onAdd:u,onRemove:d,onClear:f,onClose:p,onCopyToClipboard:h,onTransfer:g}){let _=y(),[v,b]=(0,G.useState)(()=>new Set),[x,S]=(0,G.useState)(!1),C=(0,G.useRef)(null),w=(0,G.useRef)(0),T=(0,G.useRef)(null),E=(0,G.useMemo)(()=>n.filter(e=>v.has(e.path)),[n,v]),D=(0,G.useMemo)(()=>r.filter(e=>v.has(e.path)),[r,v]),O=(0,G.useRef)(null);if((0,G.useEffect)(()=>{if(!a)return;let e=(e,t)=>{let n=O.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Pi(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Fi(t);n.length!==0&&(t.preventDefault(),u(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[a,u]),(0,G.useEffect)(()=>()=>{w.current!==0&&cancelAnimationFrame(w.current),w.current=0,T.current=null},[]),!a)return null;let k=new Set([...n,...r].map(e=>e.path)),A=k.size>0&&[...k].every(e=>v.has(e)),j=k.size,M=e=>{b(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},N=()=>{b(A?new Set:k)},ee=e=>{C.current={x:e.clientX,y:e.clientY,left:o.x,top:o.y},e.currentTarget.setPointerCapture(e.pointerId),S(!0)},te=e=>{let t=C.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));T.current={x:n,y:r},w.current===0&&(w.current=requestAnimationFrame(()=>{w.current=0,T.current&&c(T.current)}))},ne=e=>{if(C.current){if(C.current=null,w.current!==0&&(cancelAnimationFrame(w.current),w.current=0),T.current){let e=T.current;T.current=null,c(e),l?.(e)}S(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},P=()=>{let e=E.map(e=>e.path);e.length!==0&&(d(e),b(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},F=()=>{let e=E.map(e=>e.path);e.length!==0&&h(e)},re=()=>{let e=new Map;for(let t of E)e.set(t.path,!0);for(let t of D)e.has(t.path)||e.set(t.path,i);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&g(t,s,!0),n.length>0&&g(n,s,!1),b(new Set)},ie=(t,n)=>{let r=v.has(t.path);return(0,K.jsxs)(Zi,{$checked:r,draggable:!0,onClick:()=>M(t.path),onDragStart:e=>{zi(e,r&&v.size>0?[...new Set([...E,...D].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,K.jsx)(Qi,{$checked:r,onClick:e=>{e.stopPropagation(),M(t.path)},type:`button`,children:r&&(0,K.jsx)(e,{size:8})}),(0,K.jsx)(Ze,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,K.jsxs)($i,{children:[(0,K.jsx)(ea,{children:t.name}),(0,K.jsx)(ta,{children:we(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},ae=e=>{Pi(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,K.jsxs)(Vi,{$dragging:x,"data-tray":`true`,ref:O,style:{left:o.x,top:o.y},onDragEnter:ae,onDragOver:ae,onDrop:e=>{let{paths:t}=Fi(e);t.length>0&&(e.preventDefault(),u(t))},children:[(0,K.jsxs)(Hi,{onPointerDown:ee,onPointerMove:te,onPointerUp:ne,children:[(0,K.jsxs)(Ui,{children:[(0,K.jsx)(m,{size:12}),_(`tray`),(0,K.jsx)(Ht,{filled:!0,padding:`0 5px`,tone:`count`,children:j})]}),(0,K.jsxs)(Wi,{onPointerDown:e=>e.stopPropagation(),children:[(0,K.jsx)(Gi,{onClick:N,title:_(A?`select_none`:`select_all`),type:`button`,children:_(A?`none`:`all`)}),(0,K.jsx)(Gi,{onClick:f,title:_(`remove_everything_from_the_tray`),type:`button`,children:_(`clear`)}),(0,K.jsx)(Ki,{onClick:p,title:_(`hide_the_tray`),type:`button`,children:(0,K.jsx)(t,{size:10})})]})]}),(0,K.jsxs)(qi,{children:[(0,K.jsxs)(Yi,{children:[_(`in_this_app`),(0,K.jsx)(Ht,{filled:!0,padding:`0 5px`,tone:`count`,children:n.length})]}),n.length===0&&(0,K.jsx)(Ji,{children:_(`drag_files_or_folders_here`)}),n.map(e=>ie(e,!0)),r.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(Yi,{$clipboard:!0,children:[_(`clipboard`),(0,K.jsx)(Ht,{filled:!0,padding:`0 5px`,tone:`count`,children:r.length}),i&&(0,K.jsx)(Xi,{children:_(`cut`)})]}),r.map(e=>ie(e,i))]})]}),(0,K.jsxs)(na,{children:[(0,K.jsx)(ra,{$plain:!0,disabled:E.length===0,onClick:F,title:_(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:_(`to_clipboard`)}),(0,K.jsx)(ra,{disabled:v.size===0||!s,onClick:re,type:`button`,children:_(`move_here`)}),(0,K.jsx)(ra,{$danger:!0,disabled:E.length===0,onClick:P,type:`button`,children:_(`remove`)})]})]})}var Vi=s.div`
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
`,Hi=s.div`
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
`,Ui=s.span`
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
`,Wi=s.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,Gi=s.button`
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
`,Ki=s.button`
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
`,qi=s.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Ji=s.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Yi=s.div`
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
`,Xi=s.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Zi=s.div`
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
`,Qi=s.button`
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
`,$i=s.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,ea=s.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ta=s.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,na=s.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,ra=s.button`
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
`,ia=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function aa(e,t){return Fe(e,t)}function oa(e,t){return!!e&&(t===`modified`||t===`created`)}function sa(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function ca(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:ia.compare(String(t),String(r));return i?-a:a}function la(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function ua(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function da(e){return{labels:e.labels,fields:ua(e)}}function fa(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function pa(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!aa(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(oa(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=sa(t,o,n.sort));s.sort((t,r)=>ca(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function ma(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!aa(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(oa(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=sa(t,r,i.sort)}for(let e of l)d[e]=sa(t,e,i.sort);l.sort((e,t)=>ca(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];ca(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function ha(e,t){return e.isDirectory?Ke(t,e.fullPath,e.name):e.name}function ga(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return _a(a,e,0,e.length,t,n,r,i),a}function _a(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?Ke(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Ye(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function va(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=ha(e[r],t);return n}function ya(e,t,n,r,i){for(let a=n;a<r;a++)e.push(ha(t[a],i))}var ba=8e3,xa=null,Sa=!1,Ca=1,wa=new Map;function Ta(){return!Sa&&typeof Worker<`u`}function Ea(){Sa=!0;let e=xa;if(xa=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...wa.values()];wa.clear();for(let e of t)e.onFailed()}function Da(){if(xa)return xa;if(Sa||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-C9flG6rK.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=wa.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(wa.delete(t.client),n.onFailed()))},e.onerror=()=>Ea(),e.onmessageerror=()=>Ea(),xa=e,e}catch{return Sa=!0,null}}function Oa(e,t){if(!Da())return null;let n=Ca++;wa.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{xa?.postMessage(e)}catch{Ea()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,wa.delete(n),xa)){let e={type:`dispose`,client:n};try{xa.postMessage(e)}catch{}}}}}var ka=200,Aa=3e3,ja=new Set,Ma={},Na=`yafm.columnWidths`,Pa=64,Fa=720,Ia=160,La=30;function Ra(e,t){return`${e} ${t}`}function za(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function Ba(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=za(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function Va({listing:t,loading:n,error:r,find:i=Ne,view:a,showImages:o,imageStripHeight:s=190,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:d,onOpenFile:f,onSelectEntry:p,onOpenExternally:m,showCheckboxes:h=!0,openOnSingleClick:g=!1,shortcuts:_=E(),enableShortcuts:v=!0,refreshToken:b=0,onRefresh:S,onRename:C,onClipboardChanged:w,cutPaths:A=ja,onTransfer:j,onAddToTray:M,platform:N,onAddFavorite:ee,onRemoveFavorite:te,favoritePaths:ne,onExtractArchive:P,onOpenAsArchive:F,onAddToStartMenu:re,onPaste:ie,confirmDelete:ae=!1,previewVideoAudio:oe=!1,previewVideoAutoplay:be=!0,showDetails:xe=!0,onPreviewInfo:Ce,onActivate:we,groupOf:De,onGridScroll:Oe,gridFooter:ke,allowBackgroundMenu:Ae=!0,readOnly:L=!1,onSelectionChange:Fe,onSelectionCountChange:Re,selectionMenuRequest:Ge,selectionMenuId:Ke,singleSelect:R=!1,pendingRename:Ze=null,pendingRenameToken:$e=0,selectMatchesToken:et=0,selectRequest:tt=null,onLoadMore:nt,onLoadRest:rt,onEnsureComplete:it,busyPaths:z=Ma}){let B=y(),at=Qe(),ot=(0,G.useRef)(null),st=(0,G.useRef)(null),ct=(0,G.useRef)(null),lt=(0,G.useRef)(0),pt=(0,G.useRef)(null),V=(0,G.useRef)(null),gt=(0,G.useRef)(0),yt=(0,G.useRef)(null),[xt,St]=(0,G.useState)(()=>({top:0,height:640,path:t?.path??``})),Ct=(0,G.useCallback)(()=>{gt.current!==0&&(cancelAnimationFrame(gt.current),gt.current=0),yt.current=null},[]),H=(0,G.useRef)(null),Et=(0,G.useRef)(t?.path??``);Et.current=t?.path??``;let Dt=(0,G.useRef)(!1),Ot=(0,G.useRef)(!1),Mt=(0,G.useRef)(null),Pt=(0,G.useRef)(null),[Lt,Rt]=(0,G.useState)(null),zt=bt(s,c),[Bt,Vt]=(0,G.useState)(ka),[U,W]=(0,G.useState)(()=>new Set),[Ht,Ut]=(0,G.useState)(()=>Le(Na)??{}),Wt=(0,G.useRef)(U),Kt=(0,G.useRef)([]);Wt.current=U,(0,G.useEffect)(()=>Fe?.([...U]),[U,Fe]),(0,G.useEffect)(()=>Re?.(U.size),[U,Re]),(0,G.useEffect)(()=>{let e=Ge;if(!e||e.token===Yt.current)return;Yt.current=e.token;let t=[...Wt.current].filter(e=>!Gt(z,e));t.length!==0&&(Jt({x:e.x,y:e.y,paths:t,background:!1}),me().then(pn,()=>pn(!1)))},[z,Ge]);let[qt,Jt]=(0,G.useState)(null),Yt=(0,G.useRef)(0),[Xt,Zt]=(0,G.useState)(null),[Qt,$t]=(0,G.useState)(null),[q,en]=(0,G.useState)(null),[tn,nn]=(0,G.useState)(null),rn=(0,G.useRef)(tn);rn.current=tn;let on=(0,G.useRef)(0),sn=(0,G.useRef)(we);sn.current=we;let[cn,ln]=(0,G.useState)(()=>{let e=Pe(`yafm.preview.width`,320);return e>=220?e:320}),un=(0,G.useCallback)(e=>{ln(e)},[]),dn=(0,G.useCallback)(e=>{Ie(`yafm.preview.width`,e)},[]),[fn,pn]=(0,G.useState)(!1),mn=(0,G.useCallback)((e,t)=>{let n=[...Wt.current];n.length!==0&&(Jt({x:e,y:t,paths:n,background:!1}),me().then(pn,()=>pn(!1)))},[]);(0,G.useEffect)(()=>{if(Ke)return Be(Ke,U.size>0?mn:null),()=>Be(Ke,null)},[Ke,U,mn]),(0,G.useEffect)(()=>{W(new Set),nn(null),Jt(null),H.current=null},[t?.path]),(0,G.useEffect)(()=>{W(new Set),nn(null),H.current=null},[b]);let hn=i.query.length>0,gn=(0,G.useMemo)(()=>dt.filter(e=>a.columns?.includes(e.id)),[a.columns]),vn=a.columns?.includes(`linkTarget`)??!1,yn=(0,G.useCallback)(e=>Math.min(Fa,Math.max(Pa,Ht[e.id]??e.width)),[Ht]),bn=(0,G.useMemo)(()=>`minmax(160px, 1fr) ${gn.map(e=>`${yn(e)}px`).join(` `)}`.trim(),[gn,yn]),xn=(0,G.useRef)(null),Sn=(0,G.useRef)(null),Cn=()=>Math.floor(Sn.current?.getBoundingClientRect().width??Ia),wn=e=>{let t=gn[0];t&&(e.preventDefault(),e.stopPropagation(),xn.current={left:{id:t.id,start:yn(t)},startX:e.clientX,nameStart:Cn()})},En=(e,t)=>{let n=gn[t],r=gn[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),xn.current={left:{id:n.id,start:yn(n)},right:{id:r.id,start:yn(r)},startX:e.clientX,nameStart:0})},Dn=e=>Ut(t=>{let n={...t};return delete n[e],Me(Na,n),n});(0,G.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=xn.current;if(!n)return;let r=t-n.startX;Ut(e=>{if(!n.right){let t=Math.max(0,n.nameStart-Ia),i=Math.min(Math.min(Fa,n.left.start+t),Math.max(Pa,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(Fa,Math.max(Pa,n.left.start+r)),a=Math.min(Math.min(Fa,t-Pa),Math.max(Math.max(Pa,t-Fa),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{xn.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{xn.current&&(e!==0&&(cancelAnimationFrame(e),n()),xn.current=null,Ut(e=>(Me(Na,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,G.useEffect)(()=>{let e=()=>Ut(()=>(Me(Na,{}),{}));return window.addEventListener(mt,e),()=>window.removeEventListener(mt,e)},[]);let On=(0,G.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),kn=i?.mode??`dim`,An=(0,G.useDeferredValue)(On),jn=(0,G.useMemo)(()=>({searching:hn,query:An,mode:kn,sort:a.sort,descending:a.sortDescending,ordered:t?.ordered??!1}),[hn,An,kn,a.sort,a.sortDescending,t?.ordered]),Mn=(0,G.useMemo)(()=>la(jn),[jn]),[Nn,Pn]=(0,G.useState)(!1),[Fn,In]=(0,G.useState)(null),Ln=(0,G.useRef)(null),Rn=(0,G.useRef)(0),zn=(0,G.useRef)(``),Bn=(0,G.useRef)(null),Vn=(0,G.useRef)(0),Hn=(0,G.useRef)(null),J=(t?.entries.length??0)>8e3&&!Nn&&Ta(),Y=(0,G.useMemo)(()=>{if(!t)return null;let e=a.sort===`type`,n=[t.path,t.signature,t.tags,t.folderSizes,t.counts,at,B],r=Hn.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=t.entries.length&&(r.entries.length===0||r.entries[0]===t.entries[0]&&r.entries[r.entries.length-1]===t.entries[r.entries.length-1]);if(r&&o&&(!e||r.types))return t.entries.length>r.entries.length&&_a(r.data,t.entries,r.entries.length,t.entries.length,t,at,B,r.types),r.entries=t.entries,{data:r.data,generation:r.generation,count:t.entries.length,types:r.types};let s=e||(r?.types??!1),c=ga(t.entries,t,at,B,s),l=++Vn.current;return Hn.current={shape:n,entries:t.entries,data:c,generation:l,types:s},{data:c,generation:l,count:t.entries.length,types:s}},[t?.entries,t?.path,t?.signature,t?.tags,t?.folderSizes,t?.counts,a.sort===`type`,at,B]),Un=(0,G.useRef)(Y);Un.current=Y,(0,G.useEffect)(()=>{if(!J||Ln.current)return;let e=Oa(e=>{e.generation===Un.current?.generation&&e.request===Rn.current&&In({...e,specKey:zn.current})},()=>Pn(!0));e?(Ln.current=e,Bn.current=null,In(null)):Pn(!0)},[J]),(0,G.useEffect)(()=>{let e=Ln.current;if(!J||!e||!Y)return;let t=Bn.current;!t||t.generation!==Y.generation?(e.snapshot(Y.generation,da(Y.data)),Bn.current={generation:Y.generation,length:Y.count}):t.length<Y.count?(e.append(Y.generation,fa(Y.data,t.length,Y.count)),Bn.current={generation:Y.generation,length:Y.count}):t.length>Y.count&&(e.snapshot(Y.generation,da(Y.data)),Bn.current={generation:Y.generation,length:Y.count})},[J,Y?.generation,Y?.count]),(0,G.useEffect)(()=>{let e=Ln.current;if(!J||!e||!Y)return;let t=++Rn.current;zn.current=Mn,e.query(Y.generation,t,jn)},[J,Y?.generation,Y?.count,jn,Mn]),(0,G.useEffect)(()=>()=>{Ln.current?.dispose(),Ln.current=null,Bn.current=null},[]);let Wn=(0,G.useRef)(null),Gn=(0,G.useMemo)(()=>{if(!Y||J)return null;let e=Wn.current,t=Y.data;if(e&&e.generation===Y.generation&&e.specKey===Mn&&e.matched.length<=Y.count){if(e.matched.length<Y.count){let n=ma(t.labels,t,e,e.matched.length,jn);return Wn.current={generation:Y.generation,specKey:Mn,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=pa(t.labels,t,jn);return Wn.current={generation:Y.generation,specKey:Mn,order:n.order,matched:n.matched},n},[Y,J,jn,Mn]),Kn=J&&!(Fn&&Y&&Fn.generation===Y.generation&&Fn.specKey===Mn&&Fn.matched.length===Y.count),qn=(0,G.useRef)(null),Jn=(0,G.useRef)(!1),X=(0,G.useMemo)(()=>{if(!t||!Y)return Jn.current=!1,[];let e=Fn,n=J&&e!==null&&e.generation===Y.generation&&e.specKey===Mn&&e.matched.length===Y.count,r=[t.path,t.signature,t.tags,t.git,t.repositories,at,A,jn.searching,jn.query],i=qn.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(J&&!n){let e=i!==null&&a&&i.path===t.path&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries===t.entries||i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]);return Jn.current=!e,e&&i?i.rows:[]}let o=J?e===null?null:{order:e.order,matched:e.matched}:Gn;if(!o)return Jn.current=!1,[];Jn.current=!1;let s=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=t.repositories?new Set(t.repositories):null,l=(e,n)=>{let r=e.isDirectory?Je(at,e.fullPath):void 0,i=r?.name||e.name;return{key:Ra(t.path,n),entry:e,place:r,label:i,ranges:jn.searching&&o.matched[n]===1?ze(i,jn.query):null,tags:t.tags[e.name]??[],git:s?.get(e.name.toLowerCase())??null,repository:e.isDirectory&&(c?.has(e.name)??!1),cut:A.has(e.fullPath)}},u=i!==null&&a&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(t.entries.length),f=[];for(let e=0;e<o.order.length;e++){let n=o.order[e],r=t.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return qn.current={shape:r,entries:t.entries,path:t.path,byIndex:d,rows:f},f},[t?.entries,t?.tags,t?.path,t?.signature,t?.git,t?.repositories,at,A,jn,Mn,Y,J,Fn,Gn]),Yn=Jn.current,Xn=n&&!t||Yn;Kt.current=X,(0,G.useEffect)(()=>{et!==0&&W(new Set(Kt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[et]);let Zn=Math.max(40,a.iconSize+20),Qn=(nt!==void 0||rt!==void 0)&&!hn,$n=t?.total,er=typeof $n==`number`&&Number.isFinite($n)?Math.max(0,Math.floor($n)):0,tr=Qn?Math.max(X.length,er):X.length,nr=t?.path??``,rr=xt.path===nr?xt.top:0,ir=Math.max(0,tr*Zn+La-Math.max(1,xt.height)),ar=Ba(rr,xt.height,Zn,tr,X.length,La),or=ar.start,sr=ar.end,cr=ar.loadedEnd,lr=(0,G.useMemo)(()=>X.slice(Math.min(or,X.length),cr),[X,or,cr]),ur=ar.pending;(0,G.useEffect)(()=>{Kn||X.length===0||tr<=X.length||(or>=X.length?rt?rt():nt?.():sr>=X.length&&nt?.())},[nt,rt,X.length,tr,or,sr,Kn]),(0,G.useEffect)(()=>{Ct();let e=V.current;if(!e||a.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),St({top:0,height:e.clientHeight,path:Et.current});let t=()=>St(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode,Ct]),(0,G.useLayoutEffect)(()=>{let e=xt.path!==nr,t=e?0:Math.min(Math.max(0,xt.top),ir);(e||t!==xt.top)&&(Ct(),St(e=>{let t=e.path===nr?Math.min(Math.max(0,e.top),ir):0;return e.path===nr&&e.top===t?e:{...e,top:t,path:nr}}));let n=V.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>ir+1&&n.scrollTo({top:ir,behavior:`instant`}))},[nr,xt.path,xt.top,ir,Ct]),(0,G.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=X.findIndex(e=>e.entry.fullPath===i.currentPath),t=V.current;if(e<0||!t)return;let n=e*Zn;(n<t.scrollTop||n+Zn>t.scrollTop+t.clientHeight)&&ft(t,Math.max(0,n-t.clientHeight/2))}else ot.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,X,Zn]);let[dr,fr]=(0,G.useState)({section:0,line:0}),[pr,mr]=(0,G.useState)({columns:0,header:44,gap:10,margin:22}),hr=(0,G.useRef)(null),gr=a.mode===`grid`,_r=(0,G.useMemo)(()=>{if(!gr)return[];if(!De)return Ue(X,We,e=>e.entry);let e=[];for(let t of X){let n=De(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[X,gr,De]);(0,G.useLayoutEffect)(()=>{let e=Mt.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:pr.margin;mr(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,vr]=(0,G.useState)(0);(0,G.useEffect)(()=>{let e=Mt.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>vr(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let Z=(0,G.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,pr.columns),{header:n,gap:r,margin:i}=pr,o=0;return{items:_r.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===_r.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[_r,pr,a.gridSize]),yr=(0,G.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Z;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(dr.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(dr.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[Z,dr]),br=(0,G.useRef)(null);(0,G.useLayoutEffect)(()=>{let e=Mt.current,t=hr.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=ro(Z,Math.max(0,r-e.clientHeight/2));fr(e=>e.section===i.section&&e.line===i.line?e:i)},[Z.columns,Z.tile,Z.header,Z.gap,Z.margin]),(0,G.useLayoutEffect)(()=>{let e=br.current,t=Mt.current,n=hr.current;if(br.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[dr]);let xr=(0,G.useRef)(0),Sr=(0,G.useCallback)(e=>{xr.current===0&&(xr.current=requestAnimationFrame(()=>{xr.current=0;let t=hr.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=yr;if(r<a-2||r+i*1.5>a+o){let e=ro(Z,Math.max(0,r-i));fr(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&nt?.()}))},[Z,yr,nt]);(0,G.useEffect)(()=>()=>{Ct(),xr.current!==0&&cancelAnimationFrame(xr.current)},[Ct]);let Cr=(0,G.useCallback)(e=>{for(let t=0;t<Z.items.length;t++){let n=Z.items[t].section.items.findIndex(t=>Se(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Z.columns),i=Z.items[t].start+(r>0?Z.header+r*(Z.tile+Z.gap):0);return br.current={top:i},fr({section:t,line:r}),!0}return!1},[Z]),wr=(0,G.useCallback)(e=>{let t=e.filter(e=>X.some(t=>Se(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=X.findIndex(e=>Se(e.entry.fullPath,n));return W(new Set(t)),H.current=n,a.mode===`list`&&V.current&&r>=0?V.current.scrollTo({top:Math.max(0,r*Zn-V.current.clientHeight/2),behavior:`instant`}):Cr(n),!0},[X,Zn,a.mode,Cr]);(0,G.useEffect)(()=>{let e=st.current;e&&e.length!==0&&wr(e)&&(st.current=null)},[wr]);let Tr=(0,G.useRef)(0);(0,G.useEffect)(()=>{tt&&Se(tt.directory,t?.path??``)&&tt.token!==Tr.current&&wr(tt.paths)&&(Tr.current=tt.token)},[tt,t?.path,wr]),(0,G.useEffect)(()=>{br.current=null,fr({section:0,line:0}),Mt.current&&Mt.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,G.useEffect)(()=>{dr.section<_r.length||(br.current=null,fr({section:0,line:0}),Mt.current&&Mt.current.scrollTo({top:0,behavior:`instant`}))},[_r.length,dr.section]),(0,G.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&Cr(i.currentPath)},[i.currentPath,Cr,a.mode]);let Er=(0,G.useMemo)(()=>X.some(e=>!e.entry.isDirectory&&Ve(e.entry.name)),[X]),Dr=vt(o&&a.mode===`list`&&Er),Or=(0,G.useMemo)(()=>o||Dr.mounted?X.filter(e=>!e.entry.isDirectory&&Ve(e.entry.name)):[],[X,o,Dr.mounted]),kr=Or.length,Ar=(0,G.useMemo)(()=>Or.map(e=>e.entry.fullPath),[Or]),jr=(0,G.useMemo)(()=>Or.slice(0,Bt),[Or,Bt]),Mr=(0,G.useMemo)(()=>o||Dr.mounted?Ue(jr,He,e=>e.entry):[],[jr,o,Dr.mounted]),Nr=(0,G.useMemo)(()=>Mr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Mr]),Pr=Ar.filter(e=>U.has(e)).length,Fr=Ar.length>0&&Pr===Ar.length,Ir=Pr>0&&!Fr;(0,G.useEffect)(()=>{Vt(ka),ct.current=null,window.clearTimeout(lt.current)},[t?.path]),(0,G.useEffect)(()=>{o&&a.mode===`list`||(Dt.current=!1)},[o,a.mode]);let Lr=(0,G.useMemo)(()=>X.map(e=>e.entry.fullPath),[X]),Rr=(0,G.useMemo)(()=>gr?_r.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Lr,[Lr,gr,_r]),zr=(0,G.useMemo)(()=>[...new Set(Lr)],[Lr]),Br=zr.length>0&&zr.every(e=>U.has(e)),Vr=U.size>0&&!Br,Hr=!it||hn||(t?.entries.length??0)>=(t?.total??0),Ur=e=>{if(R)return;if(!Hr){ct.current=e,it?.(),window.clearTimeout(lt.current),lt.current=window.setTimeout(()=>{ct.current&&(ct.current=null,W(new Set(Kt.current.map(e=>e.entry.fullPath))))},Aa);return}let t=e===`rows`?Lr:Ar;window.clearTimeout(lt.current),ct.current=null,W(new Set(t)),H.current=t[0]??null};(0,G.useEffect)(()=>{let e=ct.current;if(!e||!Hr)return;window.clearTimeout(lt.current),ct.current=null;let t=e===`rows`?X.map(e=>e.entry.fullPath):Ar;W(new Set(t)),H.current=t[0]??null},[Ar,X,Hr]);let Wr=()=>{R||(Br?Zr():Ur(`rows`))},Gr=(0,G.useCallback)((e,t)=>{R||e.length===0||(W(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(H.current=e[0]??null))},[R]),Q=t?.path??``,Kr=t?.archive?.isArchive===!0,qr=(0,G.useCallback)((e,t)=>{if(R){H.current=t,W(new Set([t]));return}let n=e.ctrlKey||e.metaKey;W(r=>{if(e.shiftKey&&H.current!==null){let e=Lr.indexOf(H.current),i=Lr.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Lr[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),H.current=t,e}return H.current=t,new Set([t])})},[Lr,R]),Jr=(0,G.useCallback)((e,t)=>{Ot.current=!1,qr(e,t)},[qr]),Yr=(0,G.useCallback)((e,t)=>{Ot.current=!0,qr(e,t)},[qr]),Xr=(0,G.useCallback)(e=>{R?(H.current=e,W(new Set([e]))):(H.current=e,W(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[R]),Zr=(0,G.useCallback)(()=>{H.current=null,Ot.current=!1,ct.current=null,window.clearTimeout(lt.current),W(new Set)},[]);(0,G.useEffect)(()=>{if($e===0||!Ze||on.current===$e||!t?.entries.some(e=>e.fullPath===Ze))return;on.current=$e,H.current=Ze,W(new Set([Ze])),nn({path:Ze,value:I(Ze)});let e=X.findIndex(e=>e.entry.fullPath===Ze),n=V.current;if(!(e<0||!n)){if(a.mode===`list`){let t=e*Zn;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Ze)}"]`)?.scrollIntoView({block:`nearest`})})}},[V,t,Ze,$e,Zn,X,a.mode]),(0,G.useEffect)(()=>{if(!tn)return;let e=X.findIndex(e=>e.entry.fullPath===tn.path),t=V.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Zn;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(tn.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[V,tn,Zn,X,a.mode]);let Qr=(0,G.useCallback)(()=>Jt(null),[]),$r=(0,G.useCallback)((e,t)=>{Gt(z,e.fullPath)||(e.isDirectory?d(e.fullPath,D(t)):f?.(e.fullPath,D(t)))},[z,d,f]),ei=(0,G.useCallback)((e,t,n)=>{Gt(z,e.fullPath)||Rt({entry:e,x:t,y:n})},[z]),ti=(0,G.useRef)(null),ni=(0,G.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=U.has(n)?[...U]:[n];r.some(e=>Gt(z,e))?e.preventDefault():zi(e,r)},[z,U]),ri=(0,G.useCallback)(e=>{if(!Pi(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);ti.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),ii=(0,G.useCallback)(e=>{if(L)return;let{paths:t,move:n}=Fi(e),r=ti.current??Q;ti.current=null,t.length!==0&&j&&(e.preventDefault(),j(t,r,!e.ctrlKey&&n))},[Q,j,L]),ai=(0,G.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),L&&!Kr||Gt(z,t??Q)||!t&&!Ae||t&&Gt(z,t))return;let n=Wt.current;t&&!n.has(t)&&W(new Set([t])),t&&(H.current=t);let r=t?n.has(t)?[...n]:[t]:[];Jt({x:e.clientX,y:e.clientY,paths:r,background:!t}),me().then(pn,()=>pn(!1))},[Ae,Kr,z,Q,L]),oi=(0,G.useCallback)(()=>S?.(),[S]),si=(e,t)=>{H.current=e,W(new Set([e])),t&&nn({path:e,value:I(e)}),oi()},ci=Xt&&(0,K.jsx)(an,{initialDirectory:Q,initialName:Xt.name,onCancel:()=>Zt(null),onCompress:async e=>{let t=await he(Xt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(pe(t.error??B(`could_not_create_the_archive`)),!1):(si(t.path,!1),!0)}}),li=Qt&&(0,K.jsx)(_n,{confirmLabel:B(`git_commit`),initial:``,onCancel:()=>$t(null),onConfirm:e=>{let t=Qt;$t(null),qe(Q,e,t).then(e=>{e.ok?oi():pe(e.message??B(`git_operation_failed`))})},title:B(`git_commit_message`)}),ui=async(e,t=!1)=>{let n=e.filter(e=>!Gt(z,e));if(n.length===0)return;let r=t;if(e.some(Ee)){let t=[];for(let n of e)if(!Ee(n))t.push(n);else{if(Kt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){pe(B(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await O(n))}catch(e){pe(e instanceof Error?e.message:B(`the_file_could_not_be_copied`));return}}n=t,r=!1}await de(n,r)&&(pn(!0),w?.())},fi=async e=>{if(!e||Gt(z,e))return;let t=await ge(e);t.cancelled||(t.ok?(st.current=t.created,oi(),ie?.()):pe(B(`nothing_on_the_clipboard_could_be_pasted_here`)))},pi=async(e,t=!1)=>{if(!Q)return;let n=e===null?await ue(Q,t):await ve(Q,e);!n.ok||n.path===null?pe(n.error??B(`could_not_create_the_item`)):(H.current=n.path,W(new Set([n.path])),nn({path:n.path,value:I(n.path)}),oi())},mi=e=>{Gt(z,e.fullPath)||(W(new Set([e.fullPath])),H.current=e.fullPath,nn({path:e.fullPath,value:e.name}))},hi=(0,G.useCallback)(e=>nn(t=>t&&{...t,value:e}),[]),gi=(0,G.useCallback)(()=>nn(null),[]),_i=(0,G.useCallback)(async()=>{let e=rn.current;if(nn(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Kt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Gt(z,e.path))return;let r=await ce(e.path,t);r.ok?(Zr(),r.path&&C?.(e.path,r.path),oi(),window.setTimeout(()=>oi(),250)):pe(r.error??B(`could_not_rename_the_entry`))},[z,Zr,C,oi,B]),vi=async(e,t=!1)=>{let n=e.filter(e=>!Gt(z,e));if(n.length===0||(t||ae)&&!await yi(n,t))return;let r=t,i=await fe(n,r);if(!i.ok&&i.needsPermanent){if(!await yi(n,!0))return;r=!0,i=await fe(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await bi(n,r,i.running??[],!1))return;i=await fe(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await bi(n,r,i.running??[],!0);else if(i.ok)Zr(),oi();else{if(i.cancelled){oi();return}pe(i.error??B(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},yi=(0,G.useCallback)((e,t)=>new Promise(n=>en({paths:e,permanent:t,resolve:n})),[]),bi=(0,G.useCallback)((e,t,n,r)=>new Promise(i=>en({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),xi=(0,G.useCallback)(e=>{en(t=>(t?.resolve(e),null))},[]),Si=(0,G.useCallback)(()=>Ot.current&&Pt.current!==null,[]),Ci=(0,G.useCallback)(()=>Si()?Nr:Rr,[Si,Nr,Rr]),wi=(0,G.useCallback)(e=>{let t=Si(),n=t?Pt.current:a.mode===`grid`?Mt.current:V.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=Ci();if(r.length===0)return;let i=H.current&&r.includes(H.current)?H.current:U.size===1?[...U][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Ua(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(W(new Set([u])),H.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Ci,U,Si,a.mode]);(0,G.useEffect)(()=>{if(!v||qt)return;let e=e=>{if(T(e.target))return;sn.current?.();let t=x(e),n=[...U],r=n.length===1?X.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),wi(t.slice(5));else if(t===`home`||t===`end`){let n=Ci();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];W(new Set([r])),H.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else k(_,`copy`,t)&&i(()=>{n.length>0&&ui(n)}),!L&&k(_,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&le(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&W(new Set(e.created)),oi())})}),!L&&k(_,`cut`,t)&&i(()=>{n.length>0&&ui(n,!0)}),!L&&k(_,`paste`,t)&&i(()=>void fi(Q)),!L&&k(_,`delete`,t)&&i(()=>{n.length>0&&vi(n)}),!L&&k(_,`deletePermanently`,t)&&i(()=>{n.length>0&&vi(n,!0)}),k(_,`selectAll`,t)&&i(()=>{Ur(Dt.current&&o&&Ar.length>0?`previews`:`rows`)}),k(_,`invertSelection`,t)&&i(()=>{W(new Set(Lr.filter(e=>!U.has(e)))),H.current=Lr[0]??null}),!L&&k(_,`rename`,t)&&r&&i(()=>void mi(r)),k(_,`open`,t)&&r&&!Gt(z,r.fullPath)&&i(()=>{r.isDirectory?d(r.fullPath):f?.(r.fullPath)}),!L&&k(_,`newFolder`,t)&&i(()=>void pi(null)),!L&&k(_,`terminal`,t)&&i(()=>void _e(Q)),!L&&k(_,`properties`,t)&&i(()=>void se(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Lr,z,ui,pi,Q,v,qt,d,f,Ci,fi,Ar,L,vi,mi,X,U,_,o,wi]);let Ti=q?.running?(0,K.jsx)(Tn,{confirmLabel:q.permanent?B(`delete`):B(`move`),message:q.blocked?B(`programs_are_using_target_close_them_and_try_again`,{programs:oo(q.programs),target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}):B(`programs_are_using_target_continue`,{programs:oo(q.programs),target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}),onCancel:()=>xi(!1),onConfirm:q.blocked?void 0:()=>xi(!0),programs:q.programs??[]}):q?(0,K.jsx)(ut,{confirmLabel:q.permanent?B(`delete`):B(`move`),danger:q.permanent,message:q.permanent?B(`permanently_delete_target_this_cannot_be_undone`,{target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}):B(`move_target_to_the_recycle_bin`,{target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}),onCancel:()=>xi(!1),onConfirm:()=>xi(!0),open:!0,title:q.permanent?B(`delete_permanently`):B(`move_to_the_recycle_bin`)}):null,$=(0,G.useMemo)(()=>{if(!t||U.size===0)return null;let e=Lr.find(e=>U.has(e));return e?X.find(t=>t.entry.fullPath===e)?.entry??null:null},[Lr,t,X,U]),Ei=(0,G.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:I(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:B(`type`),value:B(`folder`)},{label:B(`location`),value:t.parent??`—`},{label:B(`path`),value:t.path},{label:B(`size`),value:je(e)},{label:B(`items`),value:Te(B,n,`k_1_item`,`count_items`)},{label:B(`modified`),value:`—`},{label:B(`created`),value:`—`},{label:B(`attributes`),value:`—`}]}},[t,B]),Di=(0,G.useMemo)(()=>{if(!$||!t)return null;let e=$.isDirectory?t.folderSizes[$.name]:void 0,n=t.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:B(`type`),value:Ye($.name,$.isDirectory,$.linkTarget,B)},...$.isDirectory&&t.repositories?.includes($.name)?[{label:B(`git`),value:B(`git_repository`)}]:[],...$.isEncrypted?[{label:B(`encryption`),value:B(`password_required`)}]:[],{label:B(`extension`),value:$.isDirectory?`—`:i},{label:B(`location`),value:t.path},{label:B(`full_path`),value:$.fullPath},{label:B(`size`),value:$.isDirectory?e===void 0?`—`:je(e):je($.size)},...$.isDirectory?[{label:B(`items`),value:`${t.counts[$.name]??`—`}`}]:[],{label:B(`modified`),value:ye($.modified),time:$.modified},{label:B(`created`),value:ye($.created),time:$.created},{label:B(`link_status`),value:$.linkTarget==null?$.linkCount>1?B(`hard_link`):`—`:$.linkValid?`ok`:B(`broken`)},...$.linkTarget?[{label:B(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:B(`links`),value:String($.linkCount)}]:[],{label:B(`attributes`),value:[$.isHidden?B(`hidden`):``,$.isSystem?B(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:B(`tags`),value:n.join(`, `)}]:[]]}},[t,$,B]),Oi=qt?.paths.length===1?qt.paths[0]:null,ki=Oi?X.find(e=>e.entry.fullPath===Oi)?.entry:void 0,Ai=ki?{path:ki.fullPath,isDirectory:ki.isDirectory}:null,ji=(0,G.useMemo)(()=>{let e=new Map(X.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(qt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[qt,X]),Mi=Di??Ei,Ni=(0,G.useRef)(Ce);Ni.current=Ce,(0,G.useEffect)(()=>{Ni.current?.(Mi)},[Ce,Mi]);let Ii=xe&&Mi&&(0,K.jsx)(di,{info:Mi,onWidth:un,onWidthCommit:dn,platform:N,selectionNote:U.size>1?Te(B,U.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:oe,videoAutoplay:be,width:cn});return r&&!t?(0,K.jsx)(rs,{children:(0,K.jsx)(Ka,{error:r,t:B})}):!t&&!n?(0,K.jsx)(ts,{children:(0,K.jsx)(ns,{children:B(`nothing_selected`)})}):a.mode===`grid`?(0,K.jsxs)(wo,{onPointerDown:we,children:[(0,K.jsxs)(To,{children:[(0,K.jsxs)(jt,{ref:Mt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Zr()},onContextMenu:e=>ai(e),onDragOver:ri,onDragStart:ni,onDrop:ii,onScroll:e=>{let t=e.currentTarget;Oe?.(t),Sr(t)},children:[h&&X.length>0&&(0,K.jsxs)(Ft,{children:[(0,K.jsx)(kt,{$checked:!R&&Br,$partial:!R&&Vr,"aria-label":B(Br?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),Wr()},title:B(Br?`select_none`:`select_all`),type:`button`,children:Br?(0,K.jsx)(e,{size:10}):Vr?(0,K.jsx)(It,{}):null}),(0,K.jsx)(`span`,{children:B(Br?`select_none`:`select_all`)})]}),Xn?(0,K.jsx)(_t,{$size:a.gridSize,children:(0,K.jsx)(fo,{size:a.gridSize})}):(0,K.jsxs)(`div`,{ref:hr,children:[(0,K.jsx)(ko,{"aria-hidden":`true`,style:{height:yr.top}}),(0,K.jsx)(mo,{busyPaths:z,counts:t?.counts,currentPath:hn?i.currentPath:null,groups:yr.parts,gridSize:a.gridSize,innerRef:ot,onContextMenu:ai,onOpen:d,onOpenFile:f,onRenameCancel:gi,onRenameChange:hi,onRenameCommit:_i,onSelect:Jr,onToggle:Xr,onTogglePaths:R?void 0:Gr,openOnSingleClick:g,renaming:tn,searching:hn,selected:U,showCheckboxes:h,showTarget:vn,textTiles:!De}),(0,K.jsx)(ko,{"aria-hidden":`true`,style:{height:Math.max(0,yr.total-yr.top-yr.height)}})]}),!n&&!Yn&&t&&X.length===0&&(r?(0,K.jsx)(rs,{children:(0,K.jsx)(Ka,{error:r,t:B})}):(0,K.jsx)(es,{children:(0,K.jsx)(ns,{children:hn&&i.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`)})})),ke]}),qt&&(0,K.jsx)(Xe,{canPaste:fn,directory:Q,archiveCapabilities:t?.archive,platform:N,allowCompression:!0,menu:qt,onAddToTray:M,onAddFavorite:ee,onRemoveFavorite:te,favoritePaths:ne,onExtractArchive:P,onOpenAsArchive:F,onAddToStartMenu:re,onArchiveCreated:si,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:oi,onGitCommit:$t,onClose:Qr,onCompressTo:(e,t)=>Zt({paths:e,name:t}),onCopy:ui,onCreateFile:e=>void pi(e),onCreateFolder:e=>void pi(null,e),onDelete:vi,onOpen:d,onOpenFile:f,onPaste:fi,onRefresh:oi,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&mi(t)},shortcuts:_,target:Ai,targets:ji}),ci,li,Ti]}),Ii]}):(0,K.jsxs)(wo,{onPointerDown:we,children:[(0,K.jsxs)(To,{children:[(0,K.jsxs)(Eo,{"data-scrollbar":`none`,onScroll:e=>{V.current&&V.current.scrollLeft!==e.currentTarget.scrollLeft&&(V.current.scrollLeft=e.currentTarget.scrollLeft)},ref:pt,style:{gridTemplateColumns:bn},children:[(0,K.jsxs)(yo,{ref:Sn,children:[h&&(0,K.jsx)(kt,{$checked:!R&&Br,$partial:!R&&Vr,"aria-label":B(Br?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),Wr()},title:B(Br?`select_none`:`select_all`),type:`button`,children:Br?(0,K.jsx)(e,{size:10}):Vr?(0,K.jsx)(It,{}):null}),(0,K.jsxs)(Do,{onClick:()=>l(`name`),type:`button`,children:[B(`name`),Ha(a,`name`)]}),(0,K.jsx)(xo,{"aria-label":B(`resize_column`),onDoubleClick:()=>gn[0]&&Dn(gn[0].id),onPointerDown:wn,role:`separator`})]}),gn.map((e,t)=>(0,K.jsxs)(bo,{children:[(0,K.jsxs)(Do,{onClick:()=>l(e.id),type:`button`,children:[B(e.label),Ha(a,e.id)]}),t<gn.length-1&&(0,K.jsx)(xo,{"aria-label":B(`resize_column`),onDoubleClick:()=>Dn(e.id),onPointerDown:e=>En(e,t),role:`separator`})]},e.id))]}),(0,K.jsxs)(Oo,{onClick:e=>{e.target===e.currentTarget&&Zr()},onContextMenu:e=>ai(e),onDragOver:ri,onDragStart:ni,onDrop:ii,onScroll:e=>{let t=e.currentTarget;pt.current&&pt.current.scrollLeft!==t.scrollLeft&&(pt.current.scrollLeft=t.scrollLeft),yt.current=t,gt.current===0&&(gt.current=requestAnimationFrame(()=>{gt.current=0;let e=yt.current;if(!e||e!==V.current)return;let t=Et.current;St(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:V,children:[Xn?(0,K.jsx)(lo,{template:bn,columns:gn.length}):(0,K.jsxs)(K.Fragment,{children:[or>0&&(0,K.jsx)(`div`,{style:{height:or*Zn}}),lr.map(e=>{let n=e.entry.fullPath;return(0,K.jsx)(go,{busy:Gt(z,n),current:hn&&n===i.currentPath,dim:hn&&e.ranges===null,height:Zn,iconSize:a.iconSize,innerRef:ot,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:ai,onOpen:$r,onRenameCancel:gi,onRenameChange:hi,onRenameCommit:_i,onSelect:Jr,onTagEdit:ei,onToggle:Xr,openOnSingleClick:g,renaming:tn?.path===n?{value:tn.value}:null,row:e,selected:U.has(n),showCheckboxes:h,showTarget:vn,template:bn,visible:gn},`row:${e.key}`)}),ur>0&&Array.from({length:ur},(e,t)=>(0,K.jsx)(uo,{height:Zn},`pending:${t}`)),sr<tr&&(0,K.jsx)(`div`,{style:{height:(tr-sr)*Zn}})]}),!n&&!Yn&&t&&X.length===0&&(r?(0,K.jsx)(rs,{children:(0,K.jsx)(Ka,{error:r,t:B})}):(0,K.jsx)(ts,{children:(0,K.jsx)(ns,{children:hn&&i.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`)})}))]}),Dr.mounted&&Or.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(wt,{$open:Dr.expanded,onDoubleClick:zt.reset,onPointerDown:zt.onPointerDown,onPointerMove:zt.onPointerMove,onPointerUp:zt.onPointerUp,title:B(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Tt,{$dragging:zt.dragging,$open:Dr.expanded,"data-preview-strip":``,"data-strip-dragging":zt.dragging?``:void 0,"data-strip-motion":Dr.animating?``:void 0,onPointerEnter:()=>{Dt.current=!0},onPointerLeave:()=>{Dt.current=!1},onTransitionEnd:Dr.onTransitionEnd,style:{height:Dr.expanded?zt.height:0},children:[(0,K.jsxs)(At,{children:[h&&!R&&Ar.length>0&&(0,K.jsx)(kt,{$checked:Fr,$partial:Ir,"aria-label":B(Fr?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),Fr?(ct.current=null,Gr(Ar,!1)):Ur(`previews`)},title:B(Fr?`select_none`:`select_all`),type:`button`,children:Fr?(0,K.jsx)(e,{size:10}):Ir?(0,K.jsx)(It,{}):null}),B(`preview`),(0,K.jsx)(Nt,{children:kr>Bt?`${jr.length} / ${kr}`:kr})]}),(0,K.jsx)(jt,{ref:Pt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Zr()},onContextMenu:e=>ai(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Vt(e=>e<kr?Math.min(kr,e+ka):e)},children:(0,K.jsx)(mo,{busyPaths:z,counts:t?.counts,currentPath:hn?i.currentPath:null,groups:Mr,gridSize:a.gridSize,onContextMenu:ai,onOpen:d,onOpenFile:f,onSelect:Yr,onToggle:Xr,onTogglePaths:R?void 0:Gr,openOnSingleClick:g,searching:hn,selected:U,showCheckboxes:h,showTarget:vn,textTiles:!1})})]})]}),Lt&&t&&(0,K.jsx)(ht,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>u?.(Lt.entry.name,e,t),onClose:()=>Rt(null),tags:t.tags[Lt.entry.name]??[],x:Lt.x,y:Lt.y}),qt&&(0,K.jsx)(Xe,{canPaste:fn,directory:Q,archiveCapabilities:t?.archive,platform:N,allowCompression:!0,menu:qt,onAddToTray:M,onAddFavorite:ee,onRemoveFavorite:te,favoritePaths:ne,onExtractArchive:P,onOpenAsArchive:F,onAddToStartMenu:re,onArchiveCreated:si,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:oi,onGitCommit:$t,onClose:Qr,onCompressTo:(e,t)=>Zt({paths:e,name:t}),onCopy:ui,onCreateFile:e=>void pi(e),onCreateFolder:e=>void pi(null,e),onDelete:vi,onOpen:d,onOpenExternally:m,onOpenFile:f,onSelectEntry:p,onPaste:fi,onRefresh:oi,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&mi(t)},shortcuts:_,target:Ai,targets:ji}),ci,li,Ti]}),Ii]})}function Ha(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Ua(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function Wa(e,t){return e(t===`move`?`moving`:`deleting`)}function Ga(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Ka({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,K.jsxs)(is,{role:`alert`,children:[(0,K.jsx)(as,{children:t(`could_not_open_this_folder`)}),(0,K.jsx)(os,{children:n.trim()}),i.length>0&&(0,K.jsx)(ss,{children:i})]})}function qa(e,t,n,r,i){switch(e){case`type`:return Ye(t.name,t.isDirectory,t.linkTarget,i);case`size`:return so(t,n);case`modified`:return ye(t.modified);case`created`:return ye(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Ja(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Ya(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Ja(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Xa(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Za(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Qa(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Ja(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Za(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Za(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function $a(e,t){return`${e(`git_changes_inside`)}
${Qa(e,t)}`}function eo({name:e,ranges:t}){if(!t||t.length===0)return(0,K.jsx)(K.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,K.jsx)($o,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,K.jsx)(K.Fragment,{children:n})}var to=new Map;function no(e){let t=to.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},to.set(e,t)}return t}function ro(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function io(e,t,n){let r=no(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function ao(e,t,n){return io(e,e=>{e&&t()},n)}function oo(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function so(e,t){if(!e.isDirectory)return je(e.size);let n=t[e.name];return n===void 0?`—`:je(n)}function co({entry:e,size:t=18}){let n=y(),i=(0,G.useRef)(null),[a,o]=(0,G.useState)(!1),s=t>32||N(e.fullPath)?`0px`:`250px`;(0,G.useEffect)(()=>{if(a)return;let e=i.current;if(e){if(!(`IntersectionObserver`in window))o(!0);else return ao(e,()=>o(!0),s)}},[a,s]);let c=te(a?e.fullPath:null,e.isDirectory,t>32),l=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,u=P(l);return(0,K.jsxs)(_o,{$size:t,ref:i,children:[e.iconSource?.startsWith(`icon:`)?(0,K.jsx)(C,{name:e.iconSource.slice(5),size:t}):u?(0,K.jsx)(`img`,{alt:``,height:t,src:u,width:t}):c?(0,K.jsx)(`img`,{alt:``,height:t,src:c,width:t}):e.isDirectory?(0,K.jsx)(r,{size:t}):(0,K.jsx)(C,{name:w(e.name),size:t}),e.isEncrypted&&(0,K.jsx)(vo,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,K.jsx)(f,{size:Math.max(8,Math.round(t*.52))})})]})}function lo({template:e,columns:t}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,K.jsxs)(Ao,{style:{gridTemplateColumns:e},children:[(0,K.jsxs)(Po,{children:[(0,K.jsx)(Mo,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Mo,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,K.jsx)(Mo,{style:{width:t%2==0?44:92}},t))]},r))})}function uo({height:e}){return(0,K.jsxs)(jo,{style:{height:e},children:[(0,K.jsx)(Mo,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Mo,{style:{width:`34%`}})]})}function fo({size:e}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,K.jsxs)(Dt,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,K.jsx)(Rt,{children:(0,K.jsx)(Mo,{style:{height:e,width:e}})}),(0,K.jsx)(Et,{children:(0,K.jsx)(Mo,{style:{height:9,width:`${t}%`}})})]},n))})}var po=(0,G.memo)(function({row:t,busy:r,current:a,dim:o,iconSize:s,itemCount:c,showTarget:l,innerRef:u,selected:d,showCheckboxes:p,openOnSingleClick:m,textTiles:h,renaming:g,onRenameChange:v,onRenameCommit:b,onRenameCancel:x,onSelect:S,onToggle:C,onContextMenu:w,onOpen:T,onOpenFile:E}){let O=y(),k=Qe(),A=!t.entry.isDirectory&&Ve(t.entry.name),j=h&&!t.entry.isDirectory&&!A&&!r&&!g&&Ai(t.entry.name),M=A||j,N=(0,G.useRef)(null),[ee,te]=(0,G.useState)(!1),[ne,P]=(0,G.useState)(!1);(0,G.useEffect)(()=>{let e=N.current;if(!e)return;if(!(`IntersectionObserver`in window)){te(!0),P(M);return}let t=io(e,te,`300px`),n=M?io(e,P,`0px`):null;return M||P(!1),()=>{t(),n?.()}},[M]);let re=F(A&&ee?t.entry.fullPath:null,192,t.entry.modified,+!ne),ie=Zn(j&&ee?t.entry.fullPath:null,t.entry.modified,+!ne),ae=ie?ji(ie):``,[oe,se]=(0,G.useState)(null),[ce,le]=(0,G.useState)(null);(0,G.useEffect)(()=>{ee||(se(null),le(null))},[ee]);let ue=A?re:null,de=ue!==null&&oe!==ue&&ce===ue,fe=t.entry.fullPath,pe=e=>{r||(t.entry.isDirectory?T(fe,D(e)):E?.(fe,D(e)))};return(0,K.jsxs)(Dt,{$busy:r!==null,$current:a,$dim:o,$image:de,$selected:d,onClick:e=>{S(e,fe),m&&pe(e)},onContextMenu:e=>w(e,fe),onDoubleClick:e=>{m||pe(e)},ref:e=>{N.current=e,a&&u&&(u.current=e)},title:t.entry.name,"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":fe,draggable:!g&&!r,children:[p&&(0,K.jsx)(So,{$checked:d,onClick:e=>{e.stopPropagation(),C(fe)},onDoubleClick:e=>e.stopPropagation(),title:O(d?`deselect`:`select`),type:`button`,children:d&&(0,K.jsx)(e,{size:10})}),(0,K.jsxs)(Rt,{children:[ue!==null&&oe!==ue&&(0,K.jsx)(Bt,{$shown:de,alt:``,decoding:`async`,onError:()=>se(ue),onLoad:()=>le(ue),src:ue}),!de&&ae.length>0&&(0,K.jsx)(yt,{children:ae}),!de&&ae.length===0&&(0,K.jsx)(xt,{children:t.place&&k.useIcons?(0,K.jsx)(R,{place:t.place,size:s}):(0,K.jsx)(co,{entry:t.entry,size:s})}),t.git&&(0,K.jsx)(Vo,{code:t.git,mark:!0,title:t.entry.isDirectory?$a(O,t.git):Qa(O,t.git)}),t.repository&&(0,K.jsx)(Lo,{title:O(`git_repository`),children:(0,K.jsx)(i,{size:9})})]}),(0,K.jsxs)(Co,{children:[g?(0,K.jsx)(ho,{onCancel:()=>x?.(),onChange:e=>v?.(e),onCommit:()=>b?.(),value:g.value}):(0,K.jsx)(Ct,{$broken:t.entry.linkValid===!1,children:(0,K.jsx)(eo,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,K.jsxs)(W,{tone:`amber`,title:O(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(f,{size:9}),O(`encrypted`)]}),r&&(0,K.jsxs)(W,{gap:4,tone:`danger`,title:Ga(O,r),children:[(0,K.jsx)(Io,{}),Wa(O,r)]}),(0,K.jsx)(H,{enabled:ee,path:fe}),t.cut&&(0,K.jsxs)(Go,{tone:`accent`,title:O(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(n,{size:9}),O(`cut`)]}),(0,K.jsx)(Vt,{children:t.entry.isDirectory?c===void 0?Ye(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,O):O(`type_count_items`,{type:Ye(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,O),count:c}):O(`type_size`,{type:Ye(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,O),size:je(t.entry.size)})}),l&&t.entry.linkTarget&&(0,K.jsxs)(qo,{$block:!0,$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,K.jsx)(_,{size:9}),(0,K.jsx)(`span`,{children:t.entry.linkTarget})]})]})]})});function mo({busyPaths:t,groups:n,gridSize:r,counts:i,showTarget:a,searching:o,currentPath:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,textTiles:f,renaming:p,onSelect:m,onToggle:h,onTogglePaths:g,onContextMenu:_,onOpen:v,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=y();return(0,K.jsx)(K.Fragment,{children:n.map(n=>{let y=n.items.map(e=>e.entry.fullPath),T=y.filter(e=>l.has(e)).length,E=y.length>0&&T===y.length,D=T>0&&!E,O=n.total!==void 0&&n.items.length<n.total;return(0,K.jsxs)(Mt,{children:[n.headerShown!==!1&&(0,K.jsxs)(Ot,{children:[u&&g&&!O&&y.length>0&&(0,K.jsx)(kt,{$checked:E,$partial:D,"aria-label":w(E?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),g(y,!E)},title:w(E?`select_none`:`select_all`),type:`button`,children:E?(0,K.jsx)(e,{size:10}):D?(0,K.jsx)(It,{}):null}),w(n.label),(0,K.jsx)(Pt,{children:n.total??n.items.length}),(0,K.jsx)(St,{})]}),(0,K.jsx)(_t,{$size:r,children:n.items.map(e=>(0,K.jsx)(po,{busy:Gt(t,e.entry.fullPath),current:o&&e.entry.fullPath===s,dim:o&&e.ranges===null,iconSize:zt(r),innerRef:c,itemCount:i?.[e.entry.name],onContextMenu:_,onOpen:v,onOpenFile:b,onSelect:m,onToggle:h,openOnSingleClick:d,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:p?.path===e.entry.fullPath?p:null,row:e,selected:l.has(e.entry.fullPath),showCheckboxes:u,showTarget:a,textTiles:f},e.key))})]},n.id)})})}function ho({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,G.useRef)(null);return(0,G.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,K.jsx)(Ko,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var go=(0,G.memo)(function({row:t,busy:r,current:a,dim:o,selected:s,showCheckboxes:c,showTarget:l,openOnSingleClick:u,iconSize:d,height:p,template:m,visible:h,folderSizes:g,counts:v,tagColors:b,innerRef:x,renaming:S,onSelect:C,onToggle:w,onContextMenu:T,onOpen:E,onTagEdit:D,onRenameChange:O,onRenameCommit:k,onRenameCancel:A}){let j=y(),M=Qe(),N=t.entry.fullPath,ee=(0,G.useRef)(null),[te,ne]=(0,G.useState)(!1);(0,G.useEffect)(()=>{let e=ee.current;if(e){if(!(`IntersectionObserver`in window))ne(!0);else return io(e,ne,`300px`)}},[]);let P=(0,G.useCallback)(e=>{ee.current=e,a&&x&&(x.current=e)},[a,x]);return(0,K.jsxs)(No,{$busy:r!==null,$current:a,$dim:o,$height:p,$hidden:t.entry.isHidden,$selected:s,onClick:e=>{C(e,N),u&&!r&&E(t.entry,e)},onContextMenu:e=>T(e,N),onDoubleClick:e=>{!u&&!r&&E(t.entry,e)},ref:P,style:{gridTemplateColumns:m},"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":N,draggable:!S&&!r,children:[(0,K.jsxs)(Po,{children:[c&&(0,K.jsx)(Lt,{$checked:s,onClick:e=>{e.stopPropagation(),w(N)},onDoubleClick:e=>e.stopPropagation(),title:j(s?`deselect`:`select`),type:`button`,children:s&&(0,K.jsx)(e,{size:10})}),t.place&&M.useIcons?(0,K.jsx)(_o,{children:(0,K.jsx)(R,{place:t.place,size:d})}):(0,K.jsx)(co,{entry:t.entry,size:d}),S?(0,K.jsx)(ho,{onCancel:A,onChange:O,onCommit:k,value:S.value}):(0,K.jsx)(Fo,{$broken:t.entry.linkValid===!1,title:t.entry.name,children:(0,K.jsx)(eo,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,K.jsxs)(W,{tone:`amber`,title:j(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(f,{size:9}),j(`encrypted`)]}),r&&(0,K.jsxs)(W,{gap:4,tone:`danger`,title:Ga(j,r),children:[(0,K.jsx)(Io,{}),Wa(j,r)]}),(0,K.jsx)(H,{enabled:te,path:N}),t.git&&(0,K.jsx)(Vo,{code:t.git,title:t.entry.isDirectory?$a(j,t.git):Qa(j,t.git)}),t.repository&&(0,K.jsxs)(W,{tone:`violet`,title:j(`git_repository`),children:[(0,K.jsx)(i,{size:9}),j(`git`)]}),t.cut&&(0,K.jsxs)(Go,{tone:`accent`,title:j(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(n,{size:9}),j(`cut`)]}),l&&t.entry.linkTarget&&(0,K.jsxs)(qo,{$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,K.jsx)(_,{size:9}),(0,K.jsx)(`span`,{children:t.entry.linkTarget})]})]}),h.map(e=>(0,K.jsx)(Jo,{children:e.id===`tags`?(0,K.jsx)(Yo,{onClick:e=>{e.stopPropagation(),D(t.entry,e.clientX,e.clientY)},title:j(`edit_tags`),type:`button`,children:t.tags.length>0?t.tags.map((e,t)=>{let n=b?.[e]??`#64748b`;return(0,K.jsx)(Xo,{$color:n,$ink:gt(n),children:e},`${e}:${t}`)}):(0,K.jsx)(Zo,{children:`+`})}):e.id===`linkStatus`&&t.entry.linkValid===!1?(0,K.jsx)(Qo,{children:j(`broken`)}):e.id===`modified`?(0,K.jsx)(Qt,{value:t.entry.modified}):e.id===`created`?(0,K.jsx)(Qt,{value:t.entry.created}):qa(e.id,t.entry,g,v,j)},e.id))]})}),_o=s.span`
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
`,vo=s.span`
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
`,yo=s.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,bo=s.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,xo=s.span`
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
`,So=s(Lt)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Co=s(Et)`
    user-select: none;
`,wo=s.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,To=s.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Eo=s.div`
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
`,Do=s.button`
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
`,Oo=s.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,ko=s.div`
    flex: none;
`,Ao=s.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,jo=s.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Mo=s.span`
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
`,No=s.div`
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
`,Po=s.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Fo=s.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Io(){return(0,K.jsx)(U,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Lo=s.span`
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
`;function Ro(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function zo(e){return`color-mix(in srgb, ${Ro(e)} 62%, var(--text-primary))`}function Bo(e,t){return`color-mix(in srgb, ${Ro(e)} ${t}%, transparent)`}function Vo({code:e,title:t,mark:n=!1}){let r=n?Wo:Uo;return(0,K.jsx)(Ho,{$mark:n,title:t,children:Ya(e).map(t=>(0,K.jsx)(r,{$tone:Xa(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Ho=s.span`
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
`,Uo=s.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Bo(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Bo(e,12)};
    color: ${({$tone:e})=>zo(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Wo=s.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Bo(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Bo(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>zo(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Go=s(W)`
    opacity: 0.85;
`,Ko=s.input`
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
`,qo=s.span`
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
`,Jo=s.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Yo=s.button`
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
`,Xo=s.span`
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
`,Zo=s.span`
    color: var(--text-muted);
    font-size: 11px;
`,Qo=s.span`
    color: #fca5a5;
`,$o=s.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,es=s.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,ts=s.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,ns=s.p`
    font-size: 13px;
    color: var(--text-muted);
`,rs=s.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,is=s.div`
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
`,as=s.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,os=s.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,ss=s.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`;export{Zt as _,ya as a,Wt as b,la as c,Pi as d,Fi as f,Qt as g,an as h,Ta as i,aa as l,_n as m,ba as n,va as o,di as p,Oa as r,ha as s,Va as t,Bi as u,Xt as v,Ut as y};