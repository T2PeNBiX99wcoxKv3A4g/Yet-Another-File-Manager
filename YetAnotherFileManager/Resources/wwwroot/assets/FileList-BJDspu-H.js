const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-v4XYzPRC.js","assets/three.core-C3sDzZx_.js","assets/BufferGeometryUtils-DAuFGccR.js","assets/OBJLoader-B7gxoXGs.js","assets/MTLLoader-CBDCDgQy.js","assets/STLLoader-VJGOcLBr.js","assets/PLYLoader-BTS0g1S2.js","assets/FBXLoader-G-o_fFED.js","assets/fflate.module-C3Z6NVED.js","assets/ColladaLoader-By3vzv8R.js","assets/TDSLoader-tFEim--C.js","assets/3MFLoader-CkrcvV_q.js","assets/AMFLoader-DqfIET-h.js","assets/USDLoader-CmmrNTtH.js","assets/three.module-DBtdwdAP.js","assets/OrbitControls-n0dh6gXg.js"])))=>i.map(i=>d[i]);
import{D as e,F as t,I as n,J as r,Q as i,St as a,cn as o,dt as s,fn as c,ft as l,gn as u,hn as d,i as f,ln as p,lt as m,mt as h,q as g,r as _,st as v,u as y,vn as b,xn as x}from"./panel-D-Okw_1B.js";import{B as S,F as C,I as w,L as T,U as E,V as D,Z as O,r as k,z as A}from"./share-Dn_7Iv80.js";import{Ct as j,Et as ee,O as M,St as te,Tt as N,V as ne,Y as P,dt as re,f as ie,lt as ae,rt as oe,vt as se,wt as ce,xt as le,yt as ue}from"./files-DRPX1GMr.js";import{A as de,E as fe,M as pe,b as me,c as he,d as ge,i as F,p as _e,s as ve,w as ye,x as be,y as xe}from"./dialogs-B0CD2tMi.js";import{D as Se,E as Ce,F as we,G as Te,I as Ee,L as De,N as Oe,P as ke,S as I,V as Ae,b as je,c as L,g as Me,s as Ne,w as Pe,z as Fe}from"./theme-IrLlCJd9.js";import{a as Ie,c as Le,i as Re,l as ze,o as Be,r as Ve,t as He,u as Ue}from"./storage-_erwBB7U.js";import{i as We,l as Ge,n as Ke,r as qe,t as Je,u as Ye}from"./grouping-Du_-v_iD.js";import{c as R,i as Xe,l as Ze,n as Qe,o as $e,r as et,t as tt,u as nt}from"./PathIcon-CE5O29_f.js";import{i as rt,n as it,r as at,s as ot}from"./buttons-0f97nvuZ.js";import{i as st,n as z,r as B,t as ct}from"./dialog-D0Mr7OkK.js";import{a as lt,i as ut,n as dt,o as ft}from"./inputs-D8n28To-.js";import{n as pt,t as mt}from"./ConfirmDialog-tZALeM5B.js";import{n as ht,o as gt,s as V,t as _t}from"./viewColumns-DfgcxD4a.js";import{n as vt,o as H,r as yt}from"./TagPicker-DLo30mNy.js";import{C as bt,E as xt,S as St,T as Ct,_ as wt,a as Tt,b as U,c as Et,d as Dt,f as Ot,g as kt,h as At,i as jt,l as Mt,m as Nt,n as Pt,o as Ft,p as It,r as Lt,s as Rt,t as zt,u as Bt,v as Vt,w as Ht,x as Ut,y as W}from"./EntryTiles-DCNLlq1w.js";import{a as G,r as Wt,t as Gt}from"./atoms-CjOsY9U5.js";var K=x(b(),1);async function Kt(){return c.available?qt((await c.request(`fs.busy`)).entries??[]):{}}function qt(e){let t={};for(let n of e)t[Oe(n.path)]=n.kind;return t}function Jt(e,t){let n=Oe(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=ke(n);if(r===null)return null;n=Oe(r)}return null}var Yt=Date.now(),Xt=new Set,Zt=null,Qt=()=>{if(Ne()){Yt=Date.now();for(let e of Xt)e()}};L(e=>{e&&Qt()});function $t(e){return Xt.add(e),Zt===null&&(Zt=window.setInterval(Qt,1e3)),()=>{Xt.delete(e),Xt.size===0&&Zt!==null&&(window.clearInterval(Zt),Zt=null)}}function en(){return Yt}var q=p();function tn({value:e}){let t=(0,K.useSyncExternalStore)($t,en);return(0,q.jsx)(q.Fragment,{children:Ce(e,t)})}var J=Te(),nn=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],rn=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],an=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],on=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],sn=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function cn({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=o(),a=(0,K.useRef)(null),[s,c]=(0,K.useState)(e),[l,u]=(0,K.useState)(t),[d,f]=(0,K.useState)(`zip`),[p,m]=(0,K.useState)(`5`),[h,g]=(0,K.useState)(`default`),[_,v]=(0,K.useState)(`none`),[y,b]=(0,K.useState)(``),[x,S]=(0,K.useState)(`0`),[w,T]=(0,K.useState)(!1);pt({onCancel:n,initialFocus:a}),(0,K.useEffect)(()=>{a.current?.select()},[]);let E=nn.find(e=>e.value===d)??nn[0],D=d===`zip`||d===`zipx`,O=_!==`none`,k=D||d===`7z`,A=d===`zip`||d===`7z`,j=async()=>{if(w||!l.trim()||!s||O&&y.length===0)return;T(!0);let e=r({directory:s,name:l.trim(),format:d,level:E.level?Number(p):0,method:D?h:null,encryption:k?_:`none`,password:O?y:void 0,splitSize:A?Number(x):0});n(),await e};return(0,J.createPortal)((0,q.jsx)(B,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!w&&n()},children:(0,q.jsxs)(ln,{"aria-modal":`true`,role:`dialog`,children:[(0,q.jsx)(un,{children:i(`compress_to`)}),(0,q.jsxs)(dn,{children:[(0,q.jsx)(fn,{children:i(`archive_name`)}),(0,q.jsx)(pn,{onChange:e=>u(e.target.value),ref:a,value:l,onKeyDown:e=>{e.key===`Enter`&&j()}}),(0,q.jsx)(mn,{children:E.extension})]}),(0,q.jsxs)(dn,{children:[(0,q.jsx)(fn,{children:i(`format`)}),(0,q.jsx)(V,{onChange:e=>f(e),options:nn.map(e=>({value:e.value,label:i(e.label)})),value:d,width:236,zIndex:3700})]}),(0,q.jsxs)(dn,{children:[(0,q.jsx)(fn,{children:i(`method`)}),(0,q.jsx)(V,{disabled:!D,onChange:g,options:rn.map(e=>({...e,label:i(e.label)})),value:D?h:`default`,width:236,zIndex:3700})]}),(0,q.jsxs)(dn,{children:[(0,q.jsx)(fn,{children:i(`encryption`)}),(0,q.jsx)(V,{disabled:!k,onChange:e=>{v(e),e===`none`&&b(``)},options:an.map(e=>({...e,label:i(e.label)})),value:k?_:`none`,width:236,zIndex:3700})]}),O&&(0,q.jsxs)(dn,{children:[(0,q.jsx)(fn,{children:i(`password`)}),(0,q.jsx)(pn,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,q.jsxs)(dn,{children:[(0,q.jsx)(fn,{children:i(`split_volumes`)}),(0,q.jsx)(V,{disabled:!A,onChange:S,options:on.map(e=>({...e,label:i(e.label)})),value:A?x:`0`,width:236,zIndex:3700})]}),(0,q.jsxs)(dn,{children:[(0,q.jsx)(fn,{children:i(`compression_level`)}),(0,q.jsx)(V,{disabled:!E.level,onChange:m,options:sn.map(e=>({...e,label:i(e.label)})),value:E.level?p:d===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,q.jsxs)(dn,{$stack:!0,children:[(0,q.jsx)(fn,{children:i(`destination`)}),(0,q.jsxs)(hn,{children:[(0,q.jsx)(gn,{title:s,children:s}),(0,q.jsx)(vn,{disabled:w,onClick:()=>void C(s).then(e=>{e&&c(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,q.jsxs)(_n,{children:[(0,q.jsx)(vn,{disabled:w,onClick:n,type:`button`,children:i(`cancel`)}),(0,q.jsx)(yn,{disabled:w||!l.trim()||O&&y.length===0,onClick:()=>void j(),type:`button`,children:i(w?`compressing`:`compress`)})]})]})}),document.body)}var ln=u(z)`
    width: min(490px, 100%);
    padding: 18px;
`,un=u(st)`
    margin: 0 0 18px;
`,dn=u.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,fn=u.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,pn=u(ut)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,mn=u.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,hn=u.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,gn=u.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_n=u(ct)`
    margin-top: 20px;
`,vn=u(ot)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,yn=u(rt)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function bn({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:s}){let c=o(),[l,u]=(0,K.useState)(t),[d,f]=(0,K.useState)(i??r?.[0]?.value),p=(0,K.useRef)(null);pt({onCancel:a,initialFocus:p,stopOtherKeys:!1}),(0,K.useEffect)(()=>{p.current?.select()},[]);let m=()=>{let e=l.trim();e.length>0&&s(e,d)};return(0,J.createPortal)((0,q.jsx)(B,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,q.jsxs)(xn,{"aria-modal":`true`,role:`dialog`,children:[(0,q.jsx)(Sn,{as:`h3`,children:e}),(0,q.jsx)(Cn,{"aria-label":e,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:p,value:l}),r&&r.length>0&&(0,q.jsx)(wn,{children:r.map(e=>(0,q.jsx)(Tn,{"aria-label":e.label,"aria-pressed":e.value===d,$active:e.value===d,$color:e.value,onClick:()=>f(e.value),title:e.label,type:`button`},e.value))}),(0,q.jsxs)(En,{children:[(0,q.jsx)(at,{onClick:a,type:`button`,children:c(`cancel`)}),(0,q.jsx)(Dn,{disabled:l.trim().length===0,onClick:m,type:`button`,children:n})]})]})}),document.body)}var xn=u(z)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,Sn=u(st)`
    margin-bottom: 14px;
    font-size: 13px;
`,Cn=u(dt)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,wn=u.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Tn=u.button`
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
`,En=u(ct)`
    margin-top: 18px;
`,Dn=u(rt)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function On({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=o(),s=(0,K.useRef)(null);return pt({onCancel:r,initialFocus:s}),(0,J.createPortal)((0,q.jsx)(B,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,q.jsxs)(An,{role:`alertdialog`,"aria-modal":`true`,children:[(0,q.jsx)(st,{children:a(`the_program_is_running`)}),(0,q.jsx)(jn,{children:t}),(0,q.jsx)(Mn,{children:e.map(e=>(0,q.jsx)(kn,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,q.jsxs)(ct,{children:[(0,q.jsx)(ot,{onClick:r,ref:s,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,q.jsx)(it,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function kn({program:e,title:t}){let n=te(e.path,!1,!0);return(0,q.jsxs)(Nn,{title:e.path,children:[(0,q.jsx)(Pn,{children:n?(0,q.jsx)(Fn,{alt:``,src:n}):(0,q.jsx)(In,{})}),(0,q.jsxs)(Ln,{children:[(0,q.jsx)(Rn,{children:e.name}),(0,q.jsx)(zn,{children:t})]})]})}var An=u(z)`
    width: min(520px, 100%);
`,jn=u.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Mn=u.div`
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
`,Nn=u.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Pn=u.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Fn=u.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,In=u.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Ln=u.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Rn=u.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zn=u.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;async function Bn(e){return c.available?await c.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function Vn(e){return c.available?await c.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var Hn=4,Un=1024,Wn=new Map,Gn=new Map,Y=[],Kn=0;L(()=>{Ne()&&Zn()});function qn(e,t){return`${t} ${e}`}function Jn(e){if(!Wn.has(e))return;let t=Wn.get(e)??null;return Wn.delete(e),Wn.set(e,t),t}function Yn(e,t){for(Wn.delete(e),Wn.set(e,t);Wn.size>Un;){let e=Wn.keys().next().value;if(e===void 0)break;Wn.delete(e)}}function Xn(e){return e.error==null?typeof e.text==`string`&&e.text.length>0?{cache:!0,text:e.text}:{cache:!0,text:null}:{cache:!1,text:null}}function Zn(){if(Ne())for(;Kn<Hn&&Y.length>0;){let e=0;for(let t=1;t<Y.length;t++)Y[t].priority<Y[e].priority&&(e=t);X(Y.splice(e,1)[0])}}function X(e){e.started=!0,Kn+=1,Vn(e.path).then(t=>{let n=Xn(t);n.cache&&Yn(e.key,n.text),Qn(e,n.text)},()=>Qn(e,null))}function Qn(e,t){if(!e.settled){e.settled=!0,Gn.get(e.key)===e&&Gn.delete(e.key),--Kn,Zn();for(let n of e.waiters)n(t)}}function $n(e){if(e.settled||e.started)return;e.settled=!0,Gn.delete(e.key);let t=Y.indexOf(e);t>=0&&Y.splice(t,1)}function er(e,t,n,r){let i=Jn(e);if(i!==void 0)return r(i),()=>{};let a=Gn.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},Gn.set(e,a),Y.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),Zn(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&$n(a)},0))}}function tr(e,t=0,n=0){let r=e?qn(e,t):null,[i,a]=(0,K.useState)(null);if((0,K.useEffect)(()=>{if(!r||!e){a(null);return}let t=Jn(r);if(t!==void 0)a({key:r,text:t});else return a(null),er(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=Jn(r);return o===void 0?null:o}function nr(e){return Number.isFinite(e)&&e>0?e:0}function rr(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function ir(e,t){e.volume=t,e.muted=t<=0}function ar(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=nr(t);return r>0?Math.min(n,r):n}var or=.05;function sr(e,t,n,r){let i=nr(r);return e||t&&i>0&&n>=i-or?`replay`:t?`play`:`pause`}function cr(e,t,n,r){return sr(e,t,n,r)}function lr(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}var ur=`yafm.preview.volume`,dr=`yafm.preview.volume.audible`,fr=null,pr=null,mr=new Set;function hr(){return fr??=rr(Re(ur,1))}function gr(){if(pr===null){let e=hr(),t=e>0?e:rr(Re(dr,1));pr=t>0?t:1}return pr}function _r(e){let t=rr(e),n=t!==hr();if(t>0&&t!==gr()&&(pr=t,Be(dr,t)),n){fr=t,Be(ur,t);for(let e of mr)e()}}function vr(e){return mr.add(e),()=>{mr.delete(e)}}function yr(){return(0,K.useSyncExternalStore)(vr,hr,hr)}function br(){let e=yr();return{volume:e,changeVolume:e=>_r(e),toggleMute:()=>_r(e>0?0:gr())}}function xr(e,t,n){let r=yr(),[i,a]=(0,K.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,K.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{_r(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:gr())}}var Z={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function Sr(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var Cr=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??Z,this.durationMs=n.durationMs??160,this.level=Sr(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=Sr(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=Sr(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},wr=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new Cr(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=rr(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=rr(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),ir(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),ir(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),ir(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||ir(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),ir(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function Tr(e,t,n,r=!0){let i=(0,K.useRef)(null);i.current??=new wr;let a=i.current;return(0,K.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,K.useEffect)(()=>()=>a.dispose(),[a]),a}function Er({size:e=16,...t}){return(0,q.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,q.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,q.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,q.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function Dr({size:e=16,...t}){return(0,q.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,q.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,q.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function Or(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var kr=u.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,Ar=u(kr)`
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
`,jr=u.button`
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
`,Mr=u.div`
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
`,Nr=u.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Pr=u.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,Fr=u.button`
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
`,Ir=u.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function Lr({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,q.jsxs)(Ir,{"data-media-volume":``,onClick:He,onKeyUp:He,onPointerUp:He,children:[(0,q.jsx)(Fr,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,q.jsx)(Dr,{size:15}):(0,q.jsx)(Er,{size:15})}),(0,q.jsx)(lt,{$fill:ft(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var Rr=u.div`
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
`,zr=u.span`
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
`;function Br({src:e,autoplay:t}){let n=o(),r=(0,K.useRef)(null),i=(0,K.useRef)(!1),[s,c]=(0,K.useState)(!1),[u,d]=(0,K.useState)(!1),[f,p]=(0,K.useState)(0),[m,h]=(0,K.useState)(0),[g,_]=(0,K.useState)(!1),{volume:v,changeVolume:y,toggleMute:b}=br(),x=Tr(r,v,e,!g);(0,K.useEffect)(()=>{i.current=!1,c(!1),d(!1),p(0),h(0),_(!1)},[e]);let S=()=>{let e=r.current;if(!e)return;let t=x.isPausing()?`play`:sr(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(c(!1),x.pause(e)):(t===`replay`&&(e.currentTime=0,h(0)),c(!0),x.play(e,()=>{r.current===e&&c(!1)}))};return g?(0,q.jsxs)(Rr,{children:[(0,q.jsx)(Hr,{"aria-hidden":!0,children:(0,q.jsx)(l,{size:76})}),(0,q.jsx)(zr,{children:n(`cannot_play_this_format_here`)})]}):(0,q.jsxs)(Vr,{onClick:S,onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),children:[(0,q.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;c(!0),x.play(n,()=>{r.current===n&&c(!1)})},onDurationChange:e=>p(nr(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;x.handleEnded(t),c(!1),h(nr(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(c(!1),_(!0))},onLoadedMetadata:e=>{p(nr(e.currentTarget.duration)),h(e.currentTarget.currentTime)},onPause:e=>{x.handlePause(e.currentTarget),c(!1)},onPlay:e=>{x.handlePlay(e.currentTarget),c(!0)},onSeeked:e=>{h(e.currentTarget.currentTime),c(!e.currentTarget.paused&&!x.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||h(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),(0,q.jsx)(Hr,{"aria-hidden":!0,children:(0,q.jsx)(l,{size:76})}),!s&&(0,q.jsx)(jr,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),S()},title:n(`play`),type:`button`,children:(0,q.jsx)(a,{size:28})}),(0,q.jsxs)(Mr,{$visible:u,onClick:e=>e.stopPropagation(),children:[(0,q.jsxs)(Nr,{children:[(0,q.jsx)(`span`,{children:Or(m)}),(0,q.jsx)(`span`,{children:Or(f)})]}),(0,q.jsxs)(Pr,{children:[(0,q.jsx)(lt,{$fill:ft(m,0,f),"aria-label":n(`seek`),max:f,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=ar(Number(e.target.value),nr(t.duration));t.currentTime=n,h(n)},step:.1,type:`range`,value:Math.min(m,f)}),(0,q.jsx)(Lr,{muteLabel:n(`mute`),onToggleMute:b,onVolumeChange:y,unmuteLabel:n(`unmute`),volume:v,volumeLabel:n(`volume`)})]})]})]})}var Vr=u(kr)`
    cursor: pointer;
`,Hr=u.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,Ur=960,Wr=540;function Gr({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=o(),[s,c]=(0,K.useState)(`connecting`),[l,u]=(0,K.useState)(!1),[d,f]=(0,K.useState)(!1),[p,m]=(0,K.useState)(0),[h,_]=(0,K.useState)(0),[v,y]=(0,K.useState)(null),[b,x]=(0,K.useState)(null),{volume:S,changeVolume:C,toggleMute:w}=xr(n,r,e),T=(0,K.useRef)(null),E=(0,K.useRef)(null),D=(0,K.useRef)(null),O=(0,K.useRef)(null),k=(0,K.useRef)(b),A=(0,K.useRef)(0),j=(0,K.useRef)(r),ee=(0,K.useRef)(s),te=(0,K.useRef)(!1),N=(0,K.useRef)(!1),P=(0,K.useRef)(!1),re=(0,K.useRef)(!1),ae=(0,K.useRef)(!0),oe=(0,K.useRef)(0);k.current=b,j.current=r,ee.current=s;let se=e=>{let t=k.current?.key;u(!0);let n=()=>{k.current?.key===t&&E.current===e&&(P.current=!1,u(!1))};try{e.play().catch(n)}catch{n()}},ce=()=>{te.current||(te.current=!0,P.current=!1,re.current=!1,u(!1),c(`error`))},le=(t,n)=>{let r=O.current;if(!r)return;let i=A.current,a=ar(t,i);if(i>0&&a>=i){N.current=!0,P.current=!1,re.current=!1,E.current?.pause(),u(!1),_(i);return}let o=lr(a*1e3,i*1e3);D.current=null,y(null),N.current=!1,re.current=!1,P.current=n,u(n),_(a),x({key:++oe.current,url:ne(r,e,o,Ur,Wr),offsetSeconds:o/1e3})};(0,K.useEffect)(()=>{let t=!0;return c(`connecting`),u(!1),f(!1),m(0),_(0),y(null),x(null),te.current=!1,D.current=null,N.current=!1,P.current=!1,re.current=!1,ae.current=!0,O.current=null,A.current=0,k.current=null,(async()=>{let n=await M();if(!t)return;if(!n){ce();return}let r=await ie(n,e);if(!t)return;if(!r){ce();return}O.current=n;let i=nr(r.durationMs/1e3);A.current=i,m(i),x({key:++oe.current,url:ne(n,e,0,Ur,Wr),offsetSeconds:0})})(),()=>{t=!1}},[e]),(0,K.useEffect)(()=>L(e=>{let t=E.current;t&&(e?re.current&&(re.current=!1,!N.current&&ee.current===`ready`&&t.paused&&se(t)):t.paused||(re.current=!0,t.pause()))}),[]),(0,K.useEffect)(()=>{let e=E.current;e&&ir(e,S)},[S,b?.key]);let ue=()=>{if(s!==`ready`)return;let e=E.current;if(!e)return;let t=k.current?.offsetSeconds??0,n=cr(N.current,e.paused,t+e.currentTime,A.current);n===`replay`?le(0,!0):n===`pause`?(P.current=!1,re.current=!1,e.pause(),u(!1)):se(e)},de=(e,t)=>{if(e!==E.current||k.current?.key!==t.key)return;if(A.current<=0){let t=nr(e.duration);t>0&&(A.current=t,m(t))}c(`ready`),_(t.offsetSeconds);let n=ae.current;ae.current=!1;let r=(n?j.current:P.current)&&Ne();P.current=!1,r&&se(e)},fe=e=>{e===E.current&&(N.current=!0,P.current=!1,re.current=!1,u(!1),_(A.current))},pe=e=>{let t=ar(e,A.current);D.current=t,y(t)},me=()=>{let e=D.current;e!==null&&(D.current=null,y(null),le(e,(l||P.current)&&!N.current))},he=e=>{e===E.current&&e.error?.code!==1&&ce()};return s===`error`?(0,q.jsxs)(Rr,{children:[t?(0,q.jsx)(`img`,{alt:``,src:t}):(0,q.jsx)(g,{size:64}),(0,q.jsx)(zr,{children:i(`cannot_play_this_format_here`)})]}):(0,q.jsxs)(Ar,{onClick:ue,onPointerEnter:()=>f(!0),onPointerLeave:()=>f(!1),ref:T,children:[s!==`ready`&&(t?(0,q.jsx)(Rr,{children:(0,q.jsx)(`img`,{alt:``,src:t})}):(0,q.jsx)(g,{size:64})),b&&(0,q.jsx)(`video`,{controls:!1,onDurationChange:e=>{if(A.current>0)return;let t=nr(e.currentTarget.duration);t>0&&(A.current=t,m(t))},onEnded:e=>fe(e.currentTarget),onError:e=>he(e.currentTarget),onLoadedMetadata:e=>de(e.currentTarget,b),onPause:e=>{e.currentTarget===E.current&&!N.current&&u(!1)},onPlay:e=>{e.currentTarget===E.current&&u(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==E.current||N.current)return;let n=A.current,r=b.offsetSeconds+t.currentTime;_(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:t??void 0,preload:`auto`,ref:E,src:b.url},b.key),s===`connecting`&&(0,q.jsx)(zr,{children:i(`loading`)}),s===`ready`&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(jr,{$play:!0,$visible:!l,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),ue()},title:i(`play`),type:`button`,children:(0,q.jsx)(a,{size:28})}),(0,q.jsxs)(Mr,{$visible:d,onClick:e=>e.stopPropagation(),children:[(0,q.jsxs)(Nr,{children:[(0,q.jsx)(`span`,{children:Or(h)}),(0,q.jsx)(`span`,{children:Or(p)})]}),(0,q.jsxs)(Pr,{children:[(0,q.jsx)(lt,{$fill:ft(v??h,0,p||0),"aria-label":i(`seek`),max:p||0,min:0,onBlur:me,onChange:e=>pe(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&me()},onPointerCancel:me,onPointerUp:me,step:.1,type:`range`,value:Math.min(v??h,p||0)}),(0,q.jsx)(Lr,{muteLabel:i(`mute`),onToggleMute:w,onVolumeChange:C,unmuteLabel:i(`unmute`),volume:S,volumeLabel:i(`volume`)})]})]})]})]})}function Kr(e){return e.replace(/\/+$/,``)}function qr(e,t,n){return`${Kr(e)}/model?path=${encodeURIComponent(t)}`+(n?`&format=${n}`:``)}function Jr(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e&&e!==`.`&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function Q(e,t,n){return`${Kr(e)}/model?path=${encodeURIComponent(t)}&resource=${encodeURIComponent(Jr(n))}`}function Yr(e,t,n){if(!n||/^(?:data|blob):/i.test(n))return n;let r=Kr(e),i=r?`${r}/`:``,a=n=>{if(n===`model`||n.startsWith(`model?`)||n.startsWith(`model/`))return null;let r=n.split(/[?#]/,1)[0];if(!r)return null;let i=Jr(r);return i?Q(e,t,i):null};if(/^[a-z][a-z0-9+.-]*:/i.test(n)||n.startsWith(`//`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return n}if(n.startsWith(`/`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return!r&&!n.startsWith(`/model?`)&&!n.startsWith(`/data/`)?a(n.slice(1))??n:n}return Q(e,t,n)}function Xr(e){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0}function Zr(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return{format:typeof t.format==`string`?t.format:``,meshes:Xr(t.meshes),vertices:Xr(t.vertices),triangles:Xr(t.triangles),materials:Xr(t.materials),animations:Xr(t.animations),width:Xr(t.width),height:Xr(t.height),depth:Xr(t.depth)}}async function Qr(e,t){try{let n=await fetch(`${Kr(e)}/modelinfo?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?Zr(await n.json()):null}catch{return null}}async function $r(e){try{return await Qr(await se(),e)}catch{return null}}function ei(e){let t=new Set;e.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let r=n.material;Array.isArray(r)?r.forEach(e=>t.add(e)):r&&t.add(r)});for(let e of t){for(let t of Object.values(e)){let e=t;e&&typeof e==`object`&&e.isTexture&&e.dispose()}e.dispose()}}function ti(e,t=!1){return new e.MeshStandardMaterial({color:t?0xffffff:0xaab8c8,metalness:.22,roughness:.58,vertexColors:t,side:e.DoubleSide})}function ni(e,t){if(!t)return e;let n=e,r=n.parse;return n.parse=function(...e){return t(),r.apply(this,e)},e}async function ri(e,t,n,r,i,a,o={}){let{onProgress:s,onParseStart:c}=o;switch(t){case`.glb`:case`.gltf`:case`.vrm`:case`.blend`:{let{GLTFLoader:e}=await H(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-v4XYzPRC.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]));return(await ni(new e(n),c).loadAsync(a,s)).scene}case`.obj`:{let{OBJLoader:e}=await H(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-B7gxoXGs.js`);return{OBJLoader:e}},__vite__mapDeps([3,1])),t=ni(new e(n),c),o=`${Me(i).replace(/\.[^.]+$/,``)}.mtl`;try{let{MTLLoader:e}=await H(async()=>{let{MTLLoader:e}=await import(`./MTLLoader-CBDCDgQy.js`);return{MTLLoader:e}},__vite__mapDeps([4,1])),a=await new e(n).loadAsync(Q(r,i,o));a.preload(),t.setMaterials(a)}catch{}return await t.loadAsync(a,s)}case`.stl`:{let{STLLoader:t}=await H(async()=>{let{STLLoader:e}=await import(`./STLLoader-VJGOcLBr.js`);return{STLLoader:e}},__vite__mapDeps([5,1])),r=await ni(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,ti(e))}case`.ply`:{let{PLYLoader:t}=await H(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-BTS0g1S2.js`);return{PLYLoader:e}},__vite__mapDeps([6,1])),r=await ni(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,ti(e,!!r.attributes.color))}case`.fbx`:{let{FBXLoader:e}=await H(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-G-o_fFED.js`);return{FBXLoader:e}},__vite__mapDeps([7,1,8]));return await ni(new e(n),c).loadAsync(a,s)}case`.dae`:{let{ColladaLoader:e}=await H(async()=>{let{ColladaLoader:e}=await import(`./ColladaLoader-By3vzv8R.js`);return{ColladaLoader:e}},__vite__mapDeps([9,1])),t=await ni(new e(n),c).loadAsync(a,s);if(!t?.scene)throw Error(`The COLLADA file has no scene`);return t.scene}case`.3ds`:{let{TDSLoader:e}=await H(async()=>{let{TDSLoader:e}=await import(`./TDSLoader-tFEim--C.js`);return{TDSLoader:e}},__vite__mapDeps([10,1]));return await ni(new e(n),c).loadAsync(a,s)}case`.3mf`:{let{ThreeMFLoader:e}=await H(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-CkrcvV_q.js`);return{ThreeMFLoader:e}},__vite__mapDeps([11,1,8,2]));return await ni(new e(n),c).loadAsync(a,s)}case`.amf`:{let{AMFLoader:e}=await H(async()=>{let{AMFLoader:e}=await import(`./AMFLoader-DqfIET-h.js`);return{AMFLoader:e}},__vite__mapDeps([12,1,8]));return await ni(new e(n),c).loadAsync(a,s)}case`.usdz`:{let{USDLoader:e}=await H(async()=>{let{USDLoader:e}=await import(`./USDLoader-CmmrNTtH.js`);return{USDLoader:e}},__vite__mapDeps([13,1,8]));return await ni(new e(n),c).loadAsync(a,s)}default:throw Error(`No 3D loader for ${t||`this format`}`)}}var ii={position:`absolute`,inset:0};function ai({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s}){let c=(0,K.useRef)(null);return(0,K.useEffect)(()=>{let r=!1,l=!1,u=()=>{};a({stage:`download`,loaded:0,total:0});let d=()=>{r||(t.current=null,s())};return(async()=>{try{let s=await se(),f=qr(s,n,i?`glb`:void 0);if(r)return;let p=e.current,m=c.current;if(!p||!m)return;let h=await H(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),{OrbitControls:g}=await H(async()=>{let{OrbitControls:e}=await import(`./OrbitControls-n0dh6gXg.js`);return{OrbitControls:e}},__vite__mapDeps([15,1]));if(r)return;let _;try{_=new h.WebGLRenderer({canvas:m,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{d();return}_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.outputColorSpace=h.SRGBColorSpace,_.toneMapping=h.ACESFilmicToneMapping,_.toneMappingExposure=1.05,_.setClearColor(0,0),_.setSize(Math.max(1,p.clientWidth),Math.max(1,p.clientHeight),!1);let v=new h.Scene,y=new h.PerspectiveCamera(38,1,.01,1e3),b=new h.HemisphereLight(0xffffff,3489874,1.6),x=new h.DirectionalLight(0xffffff,2.4);x.position.set(4,6,5);let S=new h.DirectionalLight(0xa9c6ff,.9);S.position.set(-5,-2,-4),v.add(b,x,S);let C=new g(y,m);C.enableDamping=!0,C.dampingFactor=.08,C.enablePan=!1,C.rotateSpeed=.85,C.zoomSpeed=.9,C.touches.ONE=h.TOUCH.ROTATE,C.touches.TWO=h.TOUCH.DOLLY_ROTATE;let w=null,T=null,E=0,D=!1,O=!1,k=new h.Vector3(0,0,5),A=()=>{if(E=0,r||l)return;let e=C.update();_.render(v,y),(D||e)&&j()},j=()=>{r||l||E!==0||(E=requestAnimationFrame(A))},ee=()=>{D=!0,j()},M=()=>{D=!1,j()},te=()=>{y.position.copy(k),C.target.set(0,0,0),C.update(),j()},N=e=>{let t=new h.Box3().setFromObject(e);if(t.isEmpty())throw Error(`The model has no visible geometry`);let n=t.getSize(new h.Vector3),r=t.getCenter(new h.Vector3);e.position.sub(r);let i=Math.max(n.length()/2,Math.max(n.x,n.y,n.z)*.5,1e-4),a=Math.max(1,p.clientWidth)/Math.max(1,p.clientHeight),o=h.MathUtils.degToRad(y.fov/2),s=i/Math.sin(o)*(a<1?1/a:1)*1.18;y.aspect=a,y.near=Math.max(s/2e3,i*5e-4,1e-4),y.far=s+i*12,y.updateProjectionMatrix(),k.set(1,.68,1).normalize().multiplyScalar(s),y.position.copy(k),y.lookAt(0,0,0),C.target.set(0,0,0),C.minDistance=i*.05,C.maxDistance=s*12,C.update(),O=!0,j()},ne=()=>{let e=Math.max(1,p.clientWidth),t=Math.max(1,p.clientHeight);_.setSize(e,t,!1),O&&(y.aspect=e/t,y.updateProjectionMatrix(),j())},P=e=>{e.preventDefault(),d(),u()};u=()=>{l||(l=!0,E!==0&&cancelAnimationFrame(E),E=0,T?.disconnect(),T=null,m.removeEventListener(`webglcontextlost`,P),C.removeEventListener(`change`,j),C.removeEventListener(`start`,ee),C.removeEventListener(`end`,M),C.dispose(),w&&=(v.remove(w),ei(w),null),_.dispose())},T=new ResizeObserver(ne),T.observe(p),m.addEventListener(`webglcontextlost`,P),C.addEventListener(`change`,j),C.addEventListener(`start`,ee),C.addEventListener(`end`,M),t.current=te;let re=new h.LoadingManager;re.setURLModifier(e=>Yr(s,n,e));let ie=await ri(h,je(n),re,s,n,f,{onProgress:e=>a({stage:`download`,loaded:Number(e.loaded)||0,total:Number(e.total)||0}),onParseStart:()=>a({stage:`parse`,loaded:0,total:0})});if(r){ei(ie);return}let ae=ti(h),oe=!1;if(ie.traverse(e=>{if(!e.isMesh)return;let t=e;t.material&&(!Array.isArray(t.material)||t.material.length>0)||(t.material=ae,oe=!0)}),oe||ae.dispose(),v.add(ie),w=ie,N(ie),r)return;o(),j()}catch{u(),d()}})(),()=>{r=!0,t.current=null,u()}},[n,r,i,e,t,a,o,s]),(0,q.jsx)(`div`,{style:ii,children:(0,q.jsx)(`canvas`,{"aria-label":`3D model preview`,ref:c})})}function oi(e){return e.stage!==`download`||e.total<=0?null:Math.round(Math.min(Math.max(e.loaded/e.total,0),1)*100)}var si={position:`absolute`,inset:0};function ci({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s,onUnsupported:c}){let l=(0,K.useRef)(null);return(0,K.useEffect)(()=>{let r=!1,u=!1,d=null,f=null,p=null,m=null,h=null,g=null,_=null,v=null,y=!1,b=!1,x=0,S=!1,C=[0,0,5],w=[0,0,0],T=null;function E(){u||(u=!0,r=!0,x!==0&&cancelAnimationFrame(x),x=0,p?.disconnect(),p=null,g&&=(g(),null),m=null,h=null,d&&=(d.onmessage=null,d.onerror=null,d.onmessageerror=null,d.terminate(),null),f?.remove(),f=null,t.current===T&&(t.current=null),T=null)}function D(){if(r||y||!v||!_||!f)return;y=!0;let n=v,{THREE:i,OrbitControls:a}=_,o=e.current,s=Math.max(1,o?.clientWidth??1),c=Math.max(1,o?.clientHeight??1),l=new i.PerspectiveCamera(n.fov,s/c,n.near,n.far);l.position.fromArray(n.position),l.lookAt(new i.Vector3().fromArray(n.target)),h=l;let u=new a(l,f);u.enableDamping=!0,u.dampingFactor=.08,u.enablePan=!1,u.rotateSpeed=.85,u.zoomSpeed=.9,u.touches.ONE=i.TOUCH.ROTATE,u.touches.TWO=i.TOUCH.DOLLY_ROTATE,u.minDistance=n.minDistance,u.maxDistance=n.maxDistance,u.target.fromArray(n.target),u.update(),m=u,C=n.position,w=n.target;function p(){h&&!r&&d?.postMessage({type:`camera`,position:[h.position.x,h.position.y,h.position.z],quaternion:[h.quaternion.x,h.quaternion.y,h.quaternion.z,h.quaternion.w]})}function b(){r||x!==0||(x=requestAnimationFrame(E))}function E(){if(x=0,r||!m)return;let e=m.update();p(),(S||e)&&b()}let D=()=>{S=!0,b()},O=()=>{S=!1,b()};u.addEventListener(`change`,b),u.addEventListener(`start`,D),u.addEventListener(`end`,O),g=()=>{u.removeEventListener(`change`,b),u.removeEventListener(`start`,D),u.removeEventListener(`end`,O),u.dispose()},T=()=>{h&&m&&(h.position.fromArray(C),m.target.fromArray(w),m.update(),b())},t.current=T,p()}function O(e){if(r)return;b=!0;let t=e.data;switch(t.type){case`progress`:a(t.progress);break;case`fit`:v=t.fit,D();break;case`ready`:o();break;case`failed`:s(),E();break;case`unsupported`:c(),E()}}function k(){r||(b?s():c(),E())}return(async()=>{try{let t=await se();if(r)return;let a=e.current,o=l.current;if(!a||!o)return;let s=document.createElement(`canvas`);if(s.setAttribute(`aria-label`,`3D model preview`),o.appendChild(s),f=s,typeof s.transferControlToOffscreen!=`function`){c(),E();return}let u=s.transferControlToOffscreen();d=new Worker(new URL(`/assets/Viewer.worker-CnckGmwV.js`,``+import.meta.url),{type:`module`}),d.onmessage=O,d.onerror=k,d.onmessageerror=k,d.postMessage({type:`init`,canvas:u,base:t,path:n,isBlend:i,width:Math.max(1,a.clientWidth),height:Math.max(1,a.clientHeight),dpr:Math.min(window.devicePixelRatio||1,2)},[u]),p=new ResizeObserver(()=>{if(r)return;let e=Math.max(1,a.clientWidth),t=Math.max(1,a.clientHeight);d?.postMessage({type:`resize`,width:e,height:t,dpr:Math.min(window.devicePixelRatio||1,2)}),h&&(h.aspect=e/t,h.updateProjectionMatrix())}),p.observe(a);let[m,g]=await Promise.all([H(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),H(()=>import(`./OrbitControls-n0dh6gXg.js`),__vite__mapDeps([15,1]))]);if(r)return;_={THREE:m,OrbitControls:g.OrbitControls},D()}catch{k()}})(),E},[n,r,i,e,t,a,o,s,c]),(0,q.jsx)(`div`,{ref:l,style:si})}function li(){return typeof Worker<`u`&&typeof OffscreenCanvas<`u`&&typeof HTMLCanvasElement<`u`&&`transferControlToOffscreen`in HTMLCanvasElement.prototype}function ui(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e))}function di(e){return(e>=100?e.toFixed(0):e>=1?e.toFixed(3):e.toPrecision(2)).replace(/\.?0+(?=$|e)/,``)}function fi(e){let t=[];return e.format&&t.push(e.format.toUpperCase()),e.triangles>0?t.push(`${ui(e.triangles)} tris`):e.vertices>0&&t.push(`${ui(e.vertices)} verts`),e.meshes===1?t.push(`1 mesh`):e.meshes>1&&t.push(`${e.meshes} meshes`),e.materials>0&&t.push(`${e.materials} mat${e.materials===1?``:`s`}`),(e.width>0||e.height>0||e.depth>0)&&t.push(`${di(e.width)} × ${di(e.height)} × ${di(e.depth)}`),t}function pi({path:e,poster:t,version:n=0,className:r}){let i=o(),a=je(e)===`.blend`,c=(0,K.useRef)(null),l=(0,K.useRef)(null),[u,d]=(0,K.useState)(()=>li()?`worker`:`local`),[f,p]=(0,K.useState)(!1),[m,h]=(0,K.useState)(!1),[g,_]=(0,K.useState)({stage:`download`,loaded:0,total:0}),[v,y]=(0,K.useState)(null);(0,K.useEffect)(()=>{let t=!0;return y(null),$r(e).then(e=>{t&&y(e)}),()=>{t=!1}},[e,n]),(0,K.useEffect)(()=>{p(!1),h(!1),_({stage:`download`,loaded:0,total:0}),l.current=null},[e,n,a,u]);let b=(0,K.useCallback)(e=>_(e),[]),x=(0,K.useCallback)(()=>p(!0),[]),S=(0,K.useCallback)(()=>{p(!1),h(!0)},[]),C=(0,K.useCallback)(()=>d(`local`),[]),w=(f||a)&&v?fi(v):[],T=oi(g);return(0,q.jsxs)(hi,{className:r,onDoubleClick:()=>l.current?.(),ref:c,children:[u===`worker`?(0,q.jsx)(ci,{hostRef:c,resetRef:l,path:e,version:n,isBlend:a,onProgress:b,onReady:x,onFailed:S,onUnsupported:C}):(0,q.jsx)(ai,{hostRef:c,resetRef:l,path:e,version:n,isBlend:a,onProgress:b,onReady:x,onFailed:S}),!f&&(t?(0,q.jsx)(gi,{alt:``,decoding:`async`,draggable:!1,src:t}):(0,q.jsx)(_i,{$failed:m,children:(0,q.jsx)(s,{size:56})})),!f&&!m&&(0,q.jsxs)(vi,{"aria-label":i(`loading`),"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":T??void 0,role:`progressbar`,children:[(0,q.jsxs)(yi,{children:[(0,q.jsx)(`span`,{children:i(`loading`)}),T!==null&&(0,q.jsxs)(bi,{children:[T,`%`]})]}),(0,q.jsx)(xi,{children:T===null?(0,q.jsx)(Ci,{}):(0,q.jsx)(Si,{$percent:T})})]}),w.length>0&&(0,q.jsx)(wi,{$raised:!f,children:w.map(e=>(0,q.jsx)(`span`,{children:e},e))})]})}var mi=d`
    from {
        transform: translateX(-110%);
    }
    to {
        transform: translateX(310%);
    }
`,hi=u.div`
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
`,gi=u.img`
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
`,_i=u.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed:e})=>e?.55:.45};
    pointer-events: none;
`,vi=u.div`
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
`,yi=u.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
`,bi=u.span`
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-variant-numeric: tabular-nums;
`,xi=u.span`
    display: block;
    height: 4px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
`,Si=u.span`
    display: block;
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    transition: width 120ms linear;
`,Ci=u.span`
    display: block;
    width: 34%;
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    animation: ${mi} 1.1s ease-in-out infinite;
`,wi=u.div`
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
`,Ti=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),Ei=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Di=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function Oi({info:e,width:t,onWidth:n,onWidthCommit:i,open:s=!0,platform:c,videoAudio:l,videoAutoplay:u,selectionNote:d,emptyNote:f}){let p=o(),m=(0,K.useSyncExternalStore)(oe,P,P)?.previewAudioAutoplay??!1,[h,_]=(0,K.useState)(null),[v,y]=(0,K.useState)(!1),b=c===`windows`||c===`linux`,[x,S]=(0,K.useState)(!1),[C,E]=(0,K.useState)(!1),[D,O]=(0,K.useState)(0),[k,A]=(0,K.useState)(0),[j,M]=(0,K.useState)(null),[ne,re]=(0,K.useState)(!1),ie=(0,K.useRef)(null),ae=(0,K.useRef)(null),se=(0,K.useRef)(null),ue=(0,K.useRef)(null),de=(0,K.useRef)(n);de.current=n;let fe=(0,K.useRef)(i);fe.current=i;let[pe,me]=(0,K.useState)(()=>{let e=Re(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,K.useEffect)(()=>()=>{se.current?.frame&&cancelAnimationFrame(se.current.frame),ue.current?.frame&&cancelAnimationFrame(ue.current.frame),se.current=null,ue.current=null},[]);let he=s?e?.path??null:null,ge=le(he),F=he?Se(he)?ge:he:null,_e=e?$(e.name):``,ve=!!e&&!e.isDirectory&&Ti.has(_e),ye=!!e&&!e.isDirectory&&Ei.has(_e),be=!!e&&!e.isDirectory&&Di.has(_e),xe=!!e&&!e.isDirectory&&Ye(e.name)===`model`,Ce=!!e&&!e.isDirectory&&_e===`pdf`,we=!!e&&!e.isDirectory&&!ve&&!ye&&!be&&!xe&&!Ce,Te=j?.path===F?j.preview:null,Ee=Te?.text!=null,De=ee(ve?F:null,512,e?.modified??0),Oe=ee(be?F:null,1024,e?.modified??0),ke=ee(xe?F:null,1024,e?.modified??0),I=ce(ve||ye?F:null,e?.modified??0,_e),Ae=N(Ce?F:null,e?.modified??0),je=te(!ve&&!ye&&!be&&!xe&&!Ce&&!Ee?F:null,e?.isDirectory??!1,!0),L=Math.max(40,Math.min(pe-56,160)),{volume:Me,changeVolume:Ne,toggleMute:Pe}=xr(l,u,I),Fe=Tr(ie,Me,I,!!(ve&&I&&!v&&h!==I));if((0,K.useEffect)(()=>{_(null),y(!1),S(!1),E(!1),O(0),A(0)},[I]),(0,K.useEffect)(()=>{_(null),y(!1),re(!1)},[he,l,c]),(0,K.useEffect)(()=>{if(!F||!we){M(null);return}let e=!0;return M(null),Bn(F).then(t=>{e&&M({path:F,preview:t})},()=>{e&&M({path:F,preview:{text:null,truncated:!1,error:p(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[F,we]),!e&&!f)return null;let Ie=()=>{n(320),i?.(320)},Le=e=>{let n=ae.current?.getBoundingClientRect().width??t;se.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},ze=e=>{let t=se.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,de.current(t.latest))})))},Ve=e=>{let t=se.current;se.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,de.current(t.latest)),t.moved&&fe.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},He=e=>{ue.current={y:e.clientY,height:pe,latest:pe,applied:pe,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ue=e=>{let t=ue.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,me(t.latest))})))},We=e=>{let t=ue.current;ue.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,me(t.latest)),t.moved&&Be(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,q.jsxs)(ki,{$open:s,children:[s&&(0,q.jsx)(Ai,{onPointerDown:Le,onPointerMove:ze,onPointerUp:Ve,onDoubleClick:Ie,title:p(`drag_to_resize_double_click_to_reset`)}),(0,q.jsx)(ji,{$open:s,ref:ae,style:{width:s?t:0},children:(0,q.jsxs)(Mi,{children:[(0,q.jsx)(r,{size:56}),(0,q.jsx)(`span`,{children:f})]})})]});let Ge=()=>{let e=ie.current;if(!e)return;let t=Fe.isPausing()?`play`:cr(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(S(!1),Fe.pause(e)):(t===`replay`&&(e.currentTime=0,A(0)),S(!0),Fe.play(e,()=>{ie.current===e&&S(!1)}))};return(0,q.jsxs)(ki,{$open:s,children:[s&&(0,q.jsx)(Ai,{onPointerDown:Le,onPointerMove:ze,onPointerUp:Ve,onDoubleClick:Ie,title:p(`drag_to_resize_double_click_to_reset`)}),(0,q.jsxs)(ji,{$open:s,ref:ae,style:{width:s?t:0},children:[(0,q.jsx)(Ni,{style:{height:pe},children:ve?I?v?De?(0,q.jsx)(`img`,{alt:``,src:De}):(0,q.jsx)(g,{size:64}):h===I?(0,q.jsx)(Gr,{path:F,poster:De,videoAudio:l,videoAutoplay:u},I):(0,q.jsxs)(Ar,{onPointerEnter:()=>E(!0),onPointerLeave:()=>E(!1),children:[(0,q.jsx)(`video`,{autoPlay:u,controls:!1,onClick:Ge,onDurationChange:e=>O(nr(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Fe.handleEnded(t),S(!1),A(nr(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Fe.handleEnded(e.currentTarget),S(!1),b?_(I):y(!0))},onLoadedMetadata:e=>{O(nr(e.currentTarget.duration)),A(e.currentTarget.currentTime)},onPause:e=>{Fe.handlePause(e.currentTarget),S(!1)},onPlay:e=>{Fe.handlePlay(e.currentTarget),S(!0)},onSeeked:e=>{A(e.currentTarget.currentTime),S(!e.currentTarget.paused&&!Fe.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||A(e.currentTarget.currentTime)},playsInline:!0,poster:De??void 0,preload:`metadata`,ref:ie,src:I},I),(0,q.jsx)(jr,{$play:!0,$visible:!x,onClick:Ge,title:p(`play`),type:`button`,children:(0,q.jsx)(a,{size:28})}),(0,q.jsxs)(Mr,{$visible:C,onClick:e=>e.stopPropagation(),children:[(0,q.jsxs)(Nr,{children:[(0,q.jsx)(`span`,{children:Or(k)}),(0,q.jsx)(`span`,{children:Or(D)})]}),(0,q.jsxs)(Pr,{children:[(0,q.jsx)(lt,{$fill:ft(k,0,D||0),"aria-label":p(`seek`),max:D||0,min:0,onChange:e=>{let t=ie.current;if(!t)return;let n=ar(Number(e.target.value),nr(t.duration));t.currentTime=n,A(n)},step:.1,type:`range`,value:Math.min(k,D||0)}),(0,q.jsx)(Lr,{muteLabel:p(`mute`),onToggleMute:Pe,onVolumeChange:Ne,unmuteLabel:p(`unmute`),volume:Me,volumeLabel:p(`volume`)})]})]})]}):De?(0,q.jsx)(`img`,{alt:``,src:De}):(0,q.jsx)(g,{size:64}):ye?I?(0,q.jsx)(Br,{autoplay:m,src:I}):(0,q.jsx)(g,{size:64}):xe?F?(0,q.jsx)(pi,{path:F,poster:ke,version:e.modified},F):(0,q.jsx)(w,{name:T(e.name),size:L}):be&&Oe?(0,q.jsx)(Pi,{children:(0,q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:Oe})}):Ce&&Ae&&!ne?(0,q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>re(!0),src:Ae}):Ce?(0,q.jsx)(g,{size:64}):we&&Te?.text!=null?(0,q.jsxs)(Ii,{children:[(0,q.jsx)(Li,{children:Te.text}),Te.truncated&&(0,q.jsx)(Ri,{children:p(`showing_the_first_256_kb`)})]}):je?(0,q.jsx)(`img`,{alt:``,height:L,src:je,width:L}):e.isDirectory?(0,q.jsx)(r,{size:L}):(0,q.jsx)(w,{name:T(e.name),size:L})}),(0,q.jsx)(Fi,{onDoubleClick:()=>{me(210),Be(`yafm.preview.media.height`,210)},onPointerDown:He,onPointerMove:Ue,onPointerUp:We,title:p(`drag_to_resize_double_click_to_reset`)}),(0,q.jsxs)(zi,{children:[(0,q.jsx)(Bi,{title:e.path,children:e.name}),d&&(0,q.jsx)(Vi,{children:d}),(0,q.jsx)(Hi,{children:e.fields.map(e=>(0,q.jsxs)(Ui,{children:[(0,q.jsx)(Wi,{children:e.label}),(0,q.jsx)(Gi,{title:e.value,children:e.time===void 0?e.value:(0,q.jsx)(tn,{value:e.time})})]},e.label))})]})]})]})}function $(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var ki=u.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Ai=u.div`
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
`,ji=u.aside`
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
`,Mi=u.div`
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
`,Ni=u.div`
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
`,Pi=u.div`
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
`,Fi=u.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Ii=u.div`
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
`,Li=u.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Ri=u.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,zi=u.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Bi=u.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Vi=u.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Hi=u.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Ui=u.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Wi=u.span`
    color: var(--text-muted);
`,Gi=u.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Ki=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function qi(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||Ki.has(e.slice(t+1).toLowerCase())}function Ji(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}var Yi=`application/x-yafm-paths`,Xi=[Yi,`text/uri-list`];function Zi(e){return e?.types.some(e=>Xi.includes(e.toLowerCase()))??!1}function Qi(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Yi);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(ea).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var $i=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function ea(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return $i?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function ta(e){let t=Ee(e)===`\\`,n=t?e.replace(/\\/g,`/`):e,r=n.split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`);return/^[a-zA-Z]:/.test(n)?`file:///${r}`:t&&n.startsWith(`//`)?`file:${r}`:`file:///${r.replace(/^\/+/,``)}`}function na(e,t,n=!0){e.dataTransfer.setData(Yi,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(ta).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function ra({items:n,clipboardItems:r,clipboardMove:i,visible:a,position:s,currentDirectory:c,onPosition:l,onPositionCommit:u,onAdd:d,onRemove:f,onClear:p,onClose:m,onCopyToClipboard:g,onTransfer:_}){let v=o(),[y,b]=(0,K.useState)(()=>new Set),[x,S]=(0,K.useState)(!1),C=(0,K.useRef)(null),w=(0,K.useRef)(0),T=(0,K.useRef)(null),E=(0,K.useMemo)(()=>n.filter(e=>y.has(e.path)),[n,y]),D=(0,K.useMemo)(()=>r.filter(e=>y.has(e.path)),[r,y]),O=(0,K.useRef)(null);if((0,K.useEffect)(()=>{if(!a)return;let e=(e,t)=>{let n=O.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Zi(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Qi(t);n.length!==0&&(t.preventDefault(),d(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[a,d]),(0,K.useEffect)(()=>()=>{w.current!==0&&cancelAnimationFrame(w.current),w.current=0,T.current=null},[]),!a)return null;let k=new Set([...n,...r].map(e=>e.path)),A=k.size>0&&[...k].every(e=>y.has(e)),j=k.size,ee=e=>{b(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},M=()=>{b(A?new Set:k)},te=e=>{C.current={x:e.clientX,y:e.clientY,left:s.x,top:s.y},e.currentTarget.setPointerCapture(e.pointerId),S(!0)},N=e=>{let t=C.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));T.current={x:n,y:r},w.current===0&&(w.current=requestAnimationFrame(()=>{w.current=0,T.current&&l(T.current)}))},ne=e=>{if(C.current){if(C.current=null,w.current!==0&&(cancelAnimationFrame(w.current),w.current=0),T.current){let e=T.current;T.current=null,l(e),u?.(e)}S(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},P=()=>{let e=E.map(e=>e.path);e.length!==0&&(f(e),b(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},re=()=>{let e=E.map(e=>e.path);e.length!==0&&g(e)},ie=()=>{let e=new Map;for(let t of E)e.set(t.path,!0);for(let t of D)e.has(t.path)||e.set(t.path,i);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&_(t,c,!0),n.length>0&&_(n,c,!1),b(new Set)},ae=(t,n)=>{let r=y.has(t.path);return(0,q.jsxs)(ma,{$checked:r,draggable:!0,onClick:()=>ee(t.path),onDragStart:e=>{na(e,r&&y.size>0?[...new Set([...E,...D].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,q.jsx)(ha,{$checked:r,onClick:e=>{e.stopPropagation(),ee(t.path)},type:`button`,children:r&&(0,q.jsx)(e,{size:8})}),(0,q.jsx)(tt,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,q.jsxs)(ga,{children:[(0,q.jsx)(_a,{children:t.name}),(0,q.jsx)(va,{children:we(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},oe=e=>{Zi(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,q.jsxs)(ia,{$dragging:x,"data-tray":`true`,ref:O,style:{left:s.x,top:s.y},onDragEnter:oe,onDragOver:oe,onDrop:e=>{let{paths:t}=Qi(e);t.length>0&&(e.preventDefault(),d(t))},children:[(0,q.jsxs)(aa,{onPointerDown:te,onPointerMove:N,onPointerUp:ne,children:[(0,q.jsxs)(oa,{children:[(0,q.jsx)(h,{size:12}),v(`tray`),(0,q.jsx)(Gt,{filled:!0,padding:`0 5px`,tone:`count`,children:j})]}),(0,q.jsxs)(sa,{onPointerDown:e=>e.stopPropagation(),children:[(0,q.jsx)(ca,{onClick:M,title:v(A?`select_none`:`select_all`),type:`button`,children:v(A?`none`:`all`)}),(0,q.jsx)(ca,{onClick:p,title:v(`remove_everything_from_the_tray`),type:`button`,children:v(`clear`)}),(0,q.jsx)(la,{onClick:m,title:v(`hide_the_tray`),type:`button`,children:(0,q.jsx)(t,{size:10})})]})]}),(0,q.jsxs)(ua,{children:[(0,q.jsxs)(fa,{children:[v(`in_this_app`),(0,q.jsx)(Gt,{filled:!0,padding:`0 5px`,tone:`count`,children:n.length})]}),n.length===0&&(0,q.jsx)(da,{children:v(`drag_files_or_folders_here`)}),n.map(e=>ae(e,!0)),r.length>0&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(fa,{$clipboard:!0,children:[v(`clipboard`),(0,q.jsx)(Gt,{filled:!0,padding:`0 5px`,tone:`count`,children:r.length}),i&&(0,q.jsx)(pa,{children:v(`cut`)})]}),r.map(e=>ae(e,i))]})]}),(0,q.jsxs)(ya,{children:[(0,q.jsx)(ba,{$plain:!0,disabled:E.length===0,onClick:re,title:v(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:v(`to_clipboard`)}),(0,q.jsx)(ba,{disabled:y.size===0||!c,onClick:ie,type:`button`,children:v(`move_here`)}),(0,q.jsx)(ba,{$danger:!0,disabled:E.length===0,onClick:P,type:`button`,children:v(`remove`)})]})]})}var ia=u.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${_}
    ${y}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,aa=u.div`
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
`,oa=u.span`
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
`,sa=u.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,ca=u.button`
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
`,la=u.button`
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
`,ua=u.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,da=u.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,fa=u.div`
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
`,pa=u.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,ma=u.div`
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
`,ha=u.button`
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
`,ga=u.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,_a=u.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,va=u.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ya=u.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,ba=u.button`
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
`,xa=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Sa(e,t){return ze(e,t)}function Ca(e,t){return!!e&&(t===`modified`||t===`created`)}function wa(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function Ta(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:xa.compare(String(t),String(r));return i?-a:a}function Ea(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function Da(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function Oa(e){return{labels:e.labels,fields:Da(e)}}function ka(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function Aa(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!Sa(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(Ca(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=wa(t,o,n.sort));s.sort((t,r)=>Ta(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function ja(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!Sa(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(Ca(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=wa(t,r,i.sort)}for(let e of l)d[e]=wa(t,e,i.sort);l.sort((e,t)=>Ta(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];Ta(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function Ma(e,t){return e.isDirectory?R(t,e.fullPath,e.name):e.name}function Na(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return Pa(a,e,0,e.length,t,n,r,i),a}function Pa(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?R(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?$e(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function Fa(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=Ma(e[r],t);return n}function Ia(e,t,n,r,i){for(let a=n;a<r;a++)e.push(Ma(t[a],i))}var La=1500,Ra=null,za=!1,Ba=1,Va=new Map;function Ha(){return!za&&typeof Worker<`u`}function Ua(){za=!0;let e=Ra;if(Ra=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...Va.values()];Va.clear();for(let e of t)e.onFailed()}function Wa(){if(Ra)return Ra;if(za||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-DjapFQVB.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=Va.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(Va.delete(t.client),n.onFailed()))},e.onerror=()=>Ua(),e.onmessageerror=()=>Ua(),Ra=e,e}catch{return za=!0,null}}function Ga(e,t){if(!Wa())return null;let n=Ba++;Va.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{Ra?.postMessage(e)}catch{Ua()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,Va.delete(n),Ra)){let e={type:`dispose`,client:n};try{Ra.postMessage(e)}catch{}}}}}var Ka=200,qa=3e3,Ja=new Set,Ya={},Xa=`yafm.columnWidths`,Za=64,Qa=720,$a=160,eo=30;function to(e,t){return`${e} ${t}`}function no(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function ro(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=no(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function io({listing:t,loading:n,error:r,find:i=Le,view:a,showImages:s,imageStripHeight:c=190,onImageStripHeight:l,onSort:u,onSetTags:d,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:h,showCheckboxes:g=!0,openOnSingleClick:_=!1,shortcuts:v=D(),enableShortcuts:y=!0,refreshToken:b=0,onRefresh:x,onRename:C,onClipboardChanged:w,cutPaths:T=Ja,onTransfer:j,onAddToTray:ee,platform:M,onAddFavorite:te,onRemoveFavorite:N,favoritePaths:ne,onExtractArchive:P,onExtractArchiveEntries:ie,onOpenAsArchive:oe,onAddToStartMenu:se,onPaste:ce,confirmDelete:le=!1,previewVideoAudio:ue=!1,previewVideoAutoplay:Se=!0,showDetails:Ce=!0,onPreviewInfo:we,onActivate:Te,groupOf:Ee,onGridScroll:Oe,gridFooter:ke,allowBackgroundMenu:je=!0,readOnly:L=!1,onSelectionChange:Ne,onSelectionCountChange:ze,selectionMenuRequest:He,selectionMenuId:Ye,singleSelect:R=!1,pendingRename:Qe=null,pendingRenameToken:tt=0,selectMatchesToken:rt=0,selectRequest:it=null,onLoadMore:at,onLoadRest:ot,onEnsureComplete:st,busyPaths:z=Ya}){let B=o(),ct=nt(),lt=(0,K.useRef)(null),ut=(0,K.useRef)(null),dt=(0,K.useRef)(null),ft=(0,K.useRef)(0),pt=(0,K.useRef)(null),V=(0,K.useRef)(null),H=(0,K.useRef)(0),yt=(0,K.useRef)(null),[St,wt]=(0,K.useState)(()=>({top:0,height:640,path:t?.path??``})),Tt=(0,K.useCallback)(()=>{H.current!==0&&(cancelAnimationFrame(H.current),H.current=0),yt.current=null},[]),U=(0,K.useRef)(null),Et=(0,K.useRef)(t?.path??``);Et.current=t?.path??``;let kt=(0,K.useRef)(!1),At=(0,K.useRef)(!1),jt=(0,K.useRef)(null),Ft=(0,K.useRef)(null),[Lt,Bt]=(0,K.useState)(null),Vt=Ct(c,l),[Ht,Ut]=(0,K.useState)(Ka),[W,G]=(0,K.useState)(()=>new Set),[Wt,Gt]=(0,K.useState)(()=>Ve(Xa)??{}),Kt=(0,K.useRef)(W),qt=(0,K.useRef)([]);Kt.current=W,(0,K.useEffect)(()=>Ne?.([...W]),[W,Ne]),(0,K.useEffect)(()=>ze?.(W.size),[W,ze]),(0,K.useEffect)(()=>{let e=He;if(!e||e.token===Zt.current)return;Zt.current=e.token;let t=[...Kt.current].filter(e=>!Jt(z,e));t.length!==0&&(Xt({x:e.x,y:e.y,paths:t,background:!1}),_e().then(hn,()=>hn(!1)))},[z,He]);let[Yt,Xt]=(0,K.useState)(null),Zt=(0,K.useRef)(0),[Qt,$t]=(0,K.useState)(null),[en,tn]=(0,K.useState)(null),[J,nn]=(0,K.useState)(null),[rn,an]=(0,K.useState)(null),on=(0,K.useRef)(rn);on.current=rn;let sn=(0,K.useRef)(0),ln=(0,K.useRef)(Te);ln.current=Te;let[un,dn]=(0,K.useState)(()=>{let e=Re(`yafm.preview.width`,320);return e>=220?e:320}),fn=(0,K.useCallback)(e=>{dn(e)},[]),pn=(0,K.useCallback)(e=>{Be(`yafm.preview.width`,e)},[]),[mn,hn]=(0,K.useState)(!1),gn=(0,K.useCallback)((e,t)=>{let n=[...Kt.current];n.length!==0&&(Xt({x:e,y:t,paths:n,background:!1}),_e().then(hn,()=>hn(!1)))},[]);(0,K.useEffect)(()=>{if(Ye)return We(Ye,W.size>0?gn:null),()=>We(Ye,null)},[Ye,W,gn]),(0,K.useEffect)(()=>{G(new Set),an(null),Xt(null),U.current=null},[t?.path]),(0,K.useEffect)(()=>{G(new Set),an(null),U.current=null},[b]);let _n=i.query.length>0,vn=(0,K.useMemo)(()=>ht.filter(e=>a.columns?.includes(e.id)),[a.columns]),yn=a.columns?.includes(`linkTarget`)??!1,xn=(0,K.useCallback)(e=>Math.min(Qa,Math.max(Za,Wt[e.id]??e.width)),[Wt]),Sn=(0,K.useMemo)(()=>`minmax(160px, 1fr) ${vn.map(e=>`${xn(e)}px`).join(` `)}`.trim(),[vn,xn]),Cn=(0,K.useRef)(null),wn=(0,K.useRef)(null),Tn=()=>Math.floor(wn.current?.getBoundingClientRect().width??$a),En=e=>{let t=vn[0];t&&(e.preventDefault(),e.stopPropagation(),Cn.current={left:{id:t.id,start:xn(t)},startX:e.clientX,nameStart:Tn()})},Dn=(e,t)=>{let n=vn[t],r=vn[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Cn.current={left:{id:n.id,start:xn(n)},right:{id:r.id,start:xn(r)},startX:e.clientX,nameStart:0})},kn=e=>Gt(t=>{let n={...t};return delete n[e],Ie(Xa,n),n});(0,K.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=Cn.current;if(!n)return;let r=t-n.startX;Gt(e=>{if(!n.right){let t=Math.max(0,n.nameStart-$a),i=Math.min(Math.min(Qa,n.left.start+t),Math.max(Za,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(Qa,Math.max(Za,n.left.start+r)),a=Math.min(Math.min(Qa,t-Za),Math.max(Math.max(Za,t-Qa),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{Cn.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{Cn.current&&(e!==0&&(cancelAnimationFrame(e),n()),Cn.current=null,Gt(e=>(Ie(Xa,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,K.useEffect)(()=>{let e=()=>Gt(()=>(Ie(Xa,{}),{}));return window.addEventListener(_t,e),()=>window.removeEventListener(_t,e)},[]);let An=(0,K.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),jn=i?.mode??`dim`,Mn=(0,K.useDeferredValue)(An),Nn=(0,K.useMemo)(()=>({searching:_n,query:Mn,mode:jn,sort:a.sort,descending:a.sortDescending,ordered:t?.ordered??!1}),[_n,Mn,jn,a.sort,a.sortDescending,t?.ordered]),Pn=(0,K.useMemo)(()=>Ea(Nn),[Nn]),[Fn,In]=(0,K.useState)(!1),[Ln,Rn]=(0,K.useState)(null),zn=(0,K.useRef)(null),Bn=(0,K.useRef)(0),Vn=(0,K.useRef)(``),Hn=(0,K.useRef)(null),Un=(0,K.useRef)(0),Wn=(0,K.useRef)(null),Gn=(t?.entries.length??0)>1500&&!Fn&&Ha(),Y=(0,K.useMemo)(()=>{if(!t)return null;let e=a.sort===`type`,n=[t.path,t.signature,t.tags,t.folderSizes,t.counts,ct,B],r=Wn.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=t.entries.length&&(r.entries.length===0||r.entries[0]===t.entries[0]&&r.entries[r.entries.length-1]===t.entries[r.entries.length-1]);if(r&&o&&(!e||r.types))return t.entries.length>r.entries.length&&Pa(r.data,t.entries,r.entries.length,t.entries.length,t,ct,B,r.types),r.entries=t.entries,{data:r.data,generation:r.generation,count:t.entries.length,types:r.types};let s=e||(r?.types??!1),c=Na(t.entries,t,ct,B,s),l=++Un.current;return Wn.current={shape:n,entries:t.entries,data:c,generation:l,types:s},{data:c,generation:l,count:t.entries.length,types:s}},[t?.entries,t?.path,t?.signature,t?.tags,t?.folderSizes,t?.counts,a.sort===`type`,ct,B]),Kn=(0,K.useRef)(Y);Kn.current=Y,(0,K.useEffect)(()=>{if(!Gn||zn.current)return;let e=Ga(e=>{e.generation===Kn.current?.generation&&e.request===Bn.current&&Rn({...e,specKey:Vn.current})},()=>In(!0));e?(zn.current=e,Hn.current=null,Rn(null)):In(!0)},[Gn]),(0,K.useEffect)(()=>{let e=zn.current;if(!Gn||!e||!Y)return;let t=Hn.current;!t||t.generation!==Y.generation?(e.snapshot(Y.generation,Oa(Y.data)),Hn.current={generation:Y.generation,length:Y.count}):t.length<Y.count?(e.append(Y.generation,ka(Y.data,t.length,Y.count)),Hn.current={generation:Y.generation,length:Y.count}):t.length>Y.count&&(e.snapshot(Y.generation,Oa(Y.data)),Hn.current={generation:Y.generation,length:Y.count})},[Gn,Y?.generation,Y?.count]),(0,K.useEffect)(()=>{let e=zn.current;if(!Gn||!e||!Y)return;let t=++Bn.current;Vn.current=Pn,e.query(Y.generation,t,Nn)},[Gn,Y?.generation,Y?.count,Nn,Pn]),(0,K.useEffect)(()=>()=>{zn.current?.dispose(),zn.current=null,Hn.current=null},[]);let qn=(0,K.useRef)(null),Jn=(0,K.useMemo)(()=>{if(!Y||Gn)return null;let e=qn.current,t=Y.data;if(e&&e.generation===Y.generation&&e.specKey===Pn&&e.matched.length<=Y.count){if(e.matched.length<Y.count){let n=ja(t.labels,t,e,e.matched.length,Nn);return qn.current={generation:Y.generation,specKey:Pn,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=Aa(t.labels,t,Nn);return qn.current={generation:Y.generation,specKey:Pn,order:n.order,matched:n.matched},n},[Y,Gn,Nn,Pn]),Yn=Gn&&!(Ln&&Y&&Ln.generation===Y.generation&&Ln.specKey===Pn&&Ln.matched.length===Y.count),Xn=(0,K.useRef)(null),Zn=(0,K.useRef)(!1),X=(0,K.useMemo)(()=>{if(!t||!Y)return Zn.current=!1,[];let e=Ln,n=Gn&&e!==null&&e.generation===Y.generation&&e.specKey===Pn&&e.matched.length===Y.count,r=[t.path,t.signature,t.tags,t.git,t.repositories,ct,T,Nn.searching,Nn.query],i=Xn.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(Gn&&!n){let e=i!==null&&a&&i.path===t.path&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries===t.entries||i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]);return Zn.current=!e,e&&i?i.rows:[]}let o=Gn?e===null?null:{order:e.order,matched:e.matched}:Jn;if(!o)return Zn.current=!1,[];Zn.current=!1;let s=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=t.repositories?new Set(t.repositories):null,l=(e,n)=>{let r=e.isDirectory?Ze(ct,e.fullPath):void 0,i=r?.name||e.name;return{key:to(t.path,n),entry:e,place:r,label:i,ranges:Nn.searching&&o.matched[n]===1?Ue(i,Nn.query):null,tags:t.tags[e.name]??[],git:s?.get(e.name.toLowerCase())??null,repository:e.isDirectory&&(c?.has(e.name)??!1),cut:T.has(e.fullPath)}},u=i!==null&&a&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(t.entries.length),f=[];for(let e=0;e<o.order.length;e++){let n=o.order[e],r=t.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return Xn.current={shape:r,entries:t.entries,path:t.path,byIndex:d,rows:f},f},[t?.entries,t?.tags,t?.path,t?.signature,t?.git,t?.repositories,ct,T,Nn,Pn,Y,Gn,Ln,Jn]),Qn=Zn.current,$n=n&&!t||Qn;qt.current=X,(0,K.useEffect)(()=>{if(!ae()||!t||n||t.entries.length>0&&X.length===0)return;let e=!1,r=requestAnimationFrame(()=>{e||re(t.path,X.length,t.total)});return()=>{e=!0,cancelAnimationFrame(r)}},[t?.path,t?.entries,t?.entries.length,t?.total,n,X.length]),(0,K.useEffect)(()=>{rt!==0&&G(new Set(qt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[rt]);let er=Math.max(40,a.iconSize+20),tr=(at!==void 0||ot!==void 0)&&!_n,nr=t?.total,rr=typeof nr==`number`&&Number.isFinite(nr)?Math.max(0,Math.floor(nr)):0,ir=tr?Math.max(X.length,rr):X.length,ar=t?.path??``,or=St.path===ar?St.top:0,sr=Math.max(0,ir*er+eo-Math.max(1,St.height)),cr=ro(or,St.height,er,ir,X.length,eo),lr=cr.start,ur=cr.end,dr=cr.loadedEnd,fr=(0,K.useMemo)(()=>X.slice(Math.min(lr,X.length),dr),[X,lr,dr]),pr=cr.pending;(0,K.useEffect)(()=>{Yn||X.length===0||ir<=X.length||(lr>=X.length?ot?ot():at?.():ur>=X.length&&at?.())},[at,ot,X.length,ir,lr,ur,Yn]),(0,K.useEffect)(()=>{Tt();let e=V.current;if(!e||a.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),wt({top:0,height:e.clientHeight,path:Et.current});let t=()=>wt(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode,Tt]),(0,K.useLayoutEffect)(()=>{let e=St.path!==ar,t=e?0:Math.min(Math.max(0,St.top),sr);(e||t!==St.top)&&(Tt(),wt(e=>{let t=e.path===ar?Math.min(Math.max(0,e.top),sr):0;return e.path===ar&&e.top===t?e:{...e,top:t,path:ar}}));let n=V.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>sr+1&&n.scrollTo({top:sr,behavior:`instant`}))},[ar,St.path,St.top,sr,Tt]),(0,K.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=X.findIndex(e=>e.entry.fullPath===i.currentPath),t=V.current;if(e<0||!t)return;let n=e*er;(n<t.scrollTop||n+er>t.scrollTop+t.clientHeight)&&gt(t,Math.max(0,n-t.clientHeight/2))}else lt.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,X,er]);let[mr,hr]=(0,K.useState)({section:0,line:0}),[gr,_r]=(0,K.useState)({columns:0,header:44,gap:10,margin:22}),vr=(0,K.useRef)(null),yr=a.mode===`grid`,br=(0,K.useMemo)(()=>{if(!yr)return[];if(!Ee)return qe(X,Je,e=>e.entry);let e=[];for(let t of X){let n=Ee(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[X,yr,Ee]);(0,K.useLayoutEffect)(()=>{let e=jt.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:gr.margin;_r(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,xr]=(0,K.useState)(0);(0,K.useEffect)(()=>{let e=jt.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>xr(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let Z=(0,K.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,gr.columns),{header:n,gap:r,margin:i}=gr,o=0;return{items:br.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===br.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[br,gr,a.gridSize]),Sr=(0,K.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Z;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(mr.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(mr.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[Z,mr]),Cr=(0,K.useRef)(null);(0,K.useLayoutEffect)(()=>{let e=jt.current,t=vr.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=xo(Z,Math.max(0,r-e.clientHeight/2));hr(e=>e.section===i.section&&e.line===i.line?e:i)},[Z.columns,Z.tile,Z.header,Z.gap,Z.margin]),(0,K.useLayoutEffect)(()=>{let e=Cr.current,t=jt.current,n=vr.current;if(Cr.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[mr]);let wr=(0,K.useRef)(0),Tr=(0,K.useCallback)(e=>{wr.current===0&&(wr.current=requestAnimationFrame(()=>{wr.current=0;let t=vr.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=Sr;if(r<a-2||r+i*1.5>a+o){let e=xo(Z,Math.max(0,r-i));hr(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&at?.()}))},[Z,Sr,at]);(0,K.useEffect)(()=>()=>{Tt(),wr.current!==0&&cancelAnimationFrame(wr.current)},[Tt]);let Er=(0,K.useCallback)(e=>{for(let t=0;t<Z.items.length;t++){let n=Z.items[t].section.items.findIndex(t=>Fe(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Z.columns),i=Z.items[t].start+(r>0?Z.header+r*(Z.tile+Z.gap):0);return Cr.current={top:i},hr({section:t,line:r}),!0}return!1},[Z]),Dr=(0,K.useCallback)(e=>{let t=e.filter(e=>X.some(t=>Fe(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=X.findIndex(e=>Fe(e.entry.fullPath,n));return G(new Set(t)),U.current=n,a.mode===`list`&&V.current&&r>=0?V.current.scrollTo({top:Math.max(0,r*er-V.current.clientHeight/2),behavior:`instant`}):Er(n),!0},[X,er,a.mode,Er]);(0,K.useEffect)(()=>{let e=ut.current;e&&e.length!==0&&Dr(e)&&(ut.current=null)},[Dr]);let Or=(0,K.useRef)(0);(0,K.useEffect)(()=>{it&&Fe(it.directory,t?.path??``)&&it.token!==Or.current&&Dr(it.paths)&&(Or.current=it.token)},[it,t?.path,Dr]),(0,K.useEffect)(()=>{Cr.current=null,hr({section:0,line:0}),jt.current&&jt.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,K.useEffect)(()=>{mr.section<br.length||(Cr.current=null,hr({section:0,line:0}),jt.current&&jt.current.scrollTo({top:0,behavior:`instant`}))},[br.length,mr.section]),(0,K.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&Er(i.currentPath)},[i.currentPath,Er,a.mode]);let kr=(0,K.useMemo)(()=>X.some(e=>!e.entry.isDirectory&&Ge(e.entry.name)),[X]),Ar=xt(s&&a.mode===`list`&&kr),jr=(0,K.useMemo)(()=>s||Ar.mounted?X.filter(e=>!e.entry.isDirectory&&Ge(e.entry.name)):[],[X,s,Ar.mounted]),Mr=jr.length,Nr=(0,K.useMemo)(()=>jr.map(e=>e.entry.fullPath),[jr]),Pr=(0,K.useMemo)(()=>jr.slice(0,Ht),[jr,Ht]),Fr=(0,K.useMemo)(()=>s||Ar.mounted?qe(Pr,Ke,e=>e.entry):[],[Pr,s,Ar.mounted]),Ir=(0,K.useMemo)(()=>Fr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Fr]),Lr=Nr.filter(e=>W.has(e)).length,Rr=Nr.length>0&&Lr===Nr.length,zr=Lr>0&&!Rr;(0,K.useEffect)(()=>{Ut(Ka),dt.current=null,window.clearTimeout(ft.current)},[t?.path]),(0,K.useEffect)(()=>{s&&a.mode===`list`||(kt.current=!1)},[s,a.mode]);let Br=(0,K.useMemo)(()=>X.map(e=>e.entry.fullPath),[X]),Vr=(0,K.useMemo)(()=>yr?br.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Br,[Br,yr,br]),Hr=(0,K.useMemo)(()=>[...new Set(Br)],[Br]),Ur=Hr.length>0&&Hr.every(e=>W.has(e)),Wr=W.size>0&&!Ur,Gr=!st||_n||(t?.entries.length??0)>=(t?.total??0),Kr=e=>{if(R)return;if(!Gr){dt.current=e,st?.(),window.clearTimeout(ft.current),ft.current=window.setTimeout(()=>{dt.current&&(dt.current=null,G(new Set(qt.current.map(e=>e.entry.fullPath))))},qa);return}let t=e===`rows`?Br:Nr;window.clearTimeout(ft.current),dt.current=null,G(new Set(t)),U.current=t[0]??null};(0,K.useEffect)(()=>{let e=dt.current;if(!e||!Gr)return;window.clearTimeout(ft.current),dt.current=null;let t=e===`rows`?X.map(e=>e.entry.fullPath):Nr;G(new Set(t)),U.current=t[0]??null},[Nr,X,Gr]);let qr=()=>{R||(Ur?ei():Kr(`rows`))},Jr=(0,K.useCallback)((e,t)=>{R||e.length===0||(G(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(U.current=e[0]??null))},[R]),Q=t?.path??``,Yr=t?.archive?.isArchive===!0,Xr=(0,K.useCallback)((e,t)=>{if(R){U.current=t,G(new Set([t]));return}let n=e.ctrlKey||e.metaKey;G(r=>{if(e.shiftKey&&U.current!==null){let e=Br.indexOf(U.current),i=Br.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Br[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),U.current=t,e}return U.current=t,new Set([t])})},[Br,R]),Zr=(0,K.useCallback)((e,t)=>{At.current=!1,Xr(e,t)},[Xr]),Qr=(0,K.useCallback)((e,t)=>{At.current=!0,Xr(e,t)},[Xr]),$r=(0,K.useCallback)(e=>{R?(U.current=e,G(new Set([e]))):(U.current=e,G(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[R]),ei=(0,K.useCallback)(()=>{U.current=null,At.current=!1,dt.current=null,window.clearTimeout(ft.current),G(new Set)},[]);(0,K.useEffect)(()=>{if(tt===0||!Qe||sn.current===tt||!t?.entries.some(e=>e.fullPath===Qe))return;sn.current=tt,U.current=Qe,G(new Set([Qe])),an({path:Qe,value:Me(Qe)});let e=X.findIndex(e=>e.entry.fullPath===Qe),n=V.current;if(!(e<0||!n)){if(a.mode===`list`){let t=e*er;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Qe)}"]`)?.scrollIntoView({block:`nearest`})})}},[V,t,Qe,tt,er,X,a.mode]),(0,K.useEffect)(()=>{if(!rn)return;let e=X.findIndex(e=>e.entry.fullPath===rn.path),t=V.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*er;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(rn.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[V,rn,er,X,a.mode]);let ti=(0,K.useCallback)(()=>Xt(null),[]),ni=(0,K.useCallback)((e,t)=>{Jt(z,e.fullPath)||(e.isDirectory?f(e.fullPath,O(t)):p?.(e.fullPath,O(t)))},[z,f,p]),ri=(0,K.useCallback)((e,t,n)=>{Jt(z,e.fullPath)||Bt({entry:e,x:t,y:n})},[z]),ii=(0,K.useRef)(null),ai=(0,K.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=W.has(n)?[...W]:[n];r.some(e=>Jt(z,e))?e.preventDefault():na(e,r)},[z,W]),oi=(0,K.useCallback)(e=>{if(!Zi(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);ii.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),si=(0,K.useCallback)(e=>{if(L)return;let{paths:t,move:n}=Qi(e),r=ii.current??Q;ii.current=null,t.length!==0&&j&&(e.preventDefault(),j(t,r,!e.ctrlKey&&n))},[Q,j,L]),ci=(0,K.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),L&&!Yr||Jt(z,t??Q)||!t&&!je||t&&Jt(z,t))return;let n=Kt.current;t&&!n.has(t)&&G(new Set([t])),t&&(U.current=t);let r=t?n.has(t)?[...n]:[t]:[];Xt({x:e.clientX,y:e.clientY,paths:r,background:!t}),_e().then(hn,()=>hn(!1))},[je,Yr,z,Q,L]),li=(0,K.useCallback)(()=>x?.(),[x]),ui=(e,t)=>{U.current=e,G(new Set([e])),t&&an({path:e,value:Me(e)}),li()},di=Qt&&(0,q.jsx)(cn,{initialDirectory:Q,initialName:Qt.name,onCancel:()=>$t(null),onCompress:async e=>{let t=await ve(Qt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(F(t.error??B(`could_not_create_the_archive`)),!1):(ui(t.path,!1),!0)}}),fi=en&&(0,q.jsx)(bn,{confirmLabel:B(`git_commit`),initial:``,onCancel:()=>tn(null),onConfirm:e=>{let t=en;tn(null),Xe(Q,e,t).then(e=>{e.ok?li():F(e.message??B(`git_operation_failed`))})},title:B(`git_commit_message`)}),pi=async(e,t=!1)=>{let n=e.filter(e=>!Jt(z,e));if(n.length===0)return;let r=t;if(e.some(Ae)){let t=[];for(let n of e)if(!Ae(n))t.push(n);else{if(qt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){F(B(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await k(n))}catch(e){F(e instanceof Error?e.message:B(`the_file_could_not_be_copied`));return}}n=t,r=!1}await he(n,r)&&(hn(!0),w?.())},mi=async e=>{if(!e||Jt(z,e))return;let t=await ye(e);t.cancelled||(t.ok?(ut.current=t.created,li(),ce?.()):F(B(`nothing_on_the_clipboard_could_be_pasted_here`)))},hi=async(e,t=!1)=>{if(!Q)return;let n=e===null?await me(Q,t):await xe(Q,e);!n.ok||n.path===null?F(n.error??B(`could_not_create_the_item`)):(U.current=n.path,G(new Set([n.path])),an({path:n.path,value:Me(n.path)}),li())},gi=e=>{Jt(z,e.fullPath)||(G(new Set([e.fullPath])),U.current=e.fullPath,an({path:e.fullPath,value:e.name}))},_i=(0,K.useCallback)(e=>an(t=>t&&{...t,value:e}),[]),vi=(0,K.useCallback)(()=>an(null),[]),yi=(0,K.useCallback)(async()=>{let e=on.current;if(an(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=qt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Jt(z,e.path))return;let r=await fe(e.path,t);r.ok?(ei(),r.path&&C?.(e.path,r.path),li(),window.setTimeout(()=>li(),250)):F(r.error??B(`could_not_rename_the_entry`))},[z,ei,C,li,B]),bi=async(e,t=!1)=>{let n=e.filter(e=>!Jt(z,e));if(n.length===0||(t||le)&&!await xi(n,t))return;let r=t,i=await ge(n,r);if(!i.ok&&i.needsPermanent){if(!await xi(n,!0))return;r=!0,i=await ge(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Si(n,r,i.running??[],!1))return;i=await ge(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Si(n,r,i.running??[],!0);else if(i.ok)ei(),li();else{if(i.cancelled){li();return}F(i.error??B(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},xi=(0,K.useCallback)((e,t)=>new Promise(n=>nn({paths:e,permanent:t,resolve:n})),[]),Si=(0,K.useCallback)((e,t,n,r)=>new Promise(i=>nn({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Ci=(0,K.useCallback)(e=>{nn(t=>(t?.resolve(e),null))},[]),wi=(0,K.useCallback)(()=>At.current&&Ft.current!==null,[]),Ti=(0,K.useCallback)(()=>wi()?Ir:Vr,[wi,Ir,Vr]),Ei=(0,K.useCallback)(e=>{let t=wi(),n=t?Ft.current:a.mode===`grid`?jt.current:V.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=Ti();if(r.length===0)return;let i=U.current&&r.includes(U.current)?U.current:W.size===1?[...W][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:oo(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(G(new Set([u])),U.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Ti,W,wi,a.mode]);(0,K.useEffect)(()=>{if(!y||Yt)return;let e=e=>{if(E(e.target))return;ln.current?.();let t=S(e),n=[...W],r=n.length===1?X.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Ei(t.slice(5));else if(t===`home`||t===`end`){let n=Ti();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];G(new Set([r])),U.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else A(v,`copy`,t)&&i(()=>{n.length>0&&pi(n)}),!L&&A(v,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&pe(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&G(new Set(e.created)),li())})}),!L&&A(v,`cut`,t)&&i(()=>{n.length>0&&pi(n,!0)}),!L&&A(v,`paste`,t)&&i(()=>void mi(Q)),!L&&A(v,`delete`,t)&&i(()=>{n.length>0&&bi(n)}),!L&&A(v,`deletePermanently`,t)&&i(()=>{n.length>0&&bi(n,!0)}),A(v,`selectAll`,t)&&i(()=>{Kr(kt.current&&s&&Nr.length>0?`previews`:`rows`)}),A(v,`invertSelection`,t)&&i(()=>{G(new Set(Br.filter(e=>!W.has(e)))),U.current=Br[0]??null}),!L&&A(v,`rename`,t)&&r&&i(()=>void gi(r)),A(v,`open`,t)&&r&&!Jt(z,r.fullPath)&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),!L&&A(v,`newFolder`,t)&&i(()=>void hi(null)),!L&&A(v,`terminal`,t)&&i(()=>void be(Q)),!L&&A(v,`properties`,t)&&i(()=>void de(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Br,z,pi,hi,Q,y,Yt,f,p,Ti,mi,Nr,L,bi,gi,X,W,v,s,Ei]);let Di=J?.running?(0,q.jsx)(On,{confirmLabel:J.permanent?B(`delete`):B(`move`),message:J.blocked?B(`programs_are_using_target_close_them_and_try_again`,{programs:wo(J.programs),target:J.paths.length===1?B(`this_item`):B(`count_items`,{count:J.paths.length})}):B(`programs_are_using_target_continue`,{programs:wo(J.programs),target:J.paths.length===1?B(`this_item`):B(`count_items`,{count:J.paths.length})}),onCancel:()=>Ci(!1),onConfirm:J.blocked?void 0:()=>Ci(!0),programs:J.programs??[]}):J?(0,q.jsx)(mt,{confirmLabel:J.permanent?B(`delete`):B(`move`),danger:J.permanent,message:J.permanent?B(`permanently_delete_target_this_cannot_be_undone`,{target:J.paths.length===1?B(`this_item`):B(`count_items`,{count:J.paths.length})}):B(`move_target_to_the_recycle_bin`,{target:J.paths.length===1?B(`this_item`):B(`count_items`,{count:J.paths.length})}),onCancel:()=>Ci(!1),onConfirm:()=>Ci(!0),open:!0,title:J.permanent?B(`delete_permanently`):B(`move_to_the_recycle_bin`)}):null,$=(0,K.useMemo)(()=>{if(!t||W.size===0)return null;let e=Br.find(e=>W.has(e));return e?X.find(t=>t.entry.fullPath===e)?.entry??null:null},[Br,t,X,W]),ki=(0,K.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:Me(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:B(`type`),value:B(`folder`)},{label:B(`location`),value:t.parent??`—`},{label:B(`path`),value:t.path},{label:B(`size`),value:I(e)},{label:B(`items`),value:De(B,n,`k_1_item`,`count_items`)},{label:B(`modified`),value:`—`},{label:B(`created`),value:`—`},{label:B(`attributes`),value:`—`}]}},[t,B]),Ai=(0,K.useMemo)(()=>{if(!$||!t)return null;let e=$.isDirectory?t.folderSizes[$.name]:void 0,n=t.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:B(`type`),value:$e($.name,$.isDirectory,$.linkTarget,B)},...$.isDirectory&&t.repositories?.includes($.name)?[{label:B(`git`),value:B(`git_repository`)}]:[],...$.isEncrypted?[{label:B(`encryption`),value:B(`password_required`)}]:[],{label:B(`extension`),value:$.isDirectory?`—`:i},{label:B(`location`),value:t.path},{label:B(`full_path`),value:$.fullPath},{label:B(`size`),value:$.isDirectory?e===void 0?`—`:I(e):I($.size)},...$.isDirectory?[{label:B(`items`),value:`${t.counts[$.name]??`—`}`}]:[],{label:B(`modified`),value:Pe($.modified),time:$.modified},{label:B(`created`),value:Pe($.created),time:$.created},{label:B(`link_status`),value:$.linkTarget==null?$.linkCount>1?B(`hard_link`):`—`:$.linkValid?`ok`:B(`broken`)},...$.linkTarget?[{label:B(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:B(`links`),value:String($.linkCount)}]:[],{label:B(`attributes`),value:[$.isHidden?B(`hidden`):``,$.isSystem?B(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:B(`tags`),value:n.join(`, `)}]:[]]}},[t,$,B]),ji=Yt?.paths.length===1?Yt.paths[0]:null,Mi=ji?X.find(e=>e.entry.fullPath===ji)?.entry:void 0,Ni=Mi?{path:Mi.fullPath,isDirectory:Mi.isDirectory}:null,Pi=(0,K.useMemo)(()=>{let e=new Map(X.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Yt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Yt,X]),Fi=Ai??ki,Ii=(0,K.useRef)(we);Ii.current=we,(0,K.useEffect)(()=>{Ii.current?.(Fi)},[we,Fi]);let Li=Ce&&Fi&&(0,q.jsx)(Oi,{info:Fi,onWidth:fn,onWidthCommit:pn,platform:M,selectionNote:W.size>1?De(B,W.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ue,videoAutoplay:Se,width:un});return r&&!t?(0,q.jsx)(bs,{children:(0,q.jsx)(lo,{error:r,t:B})}):!t&&!n?(0,q.jsx)(vs,{children:(0,q.jsx)(ys,{children:B(`nothing_selected`)})}):a.mode===`grid`?(0,q.jsxs)(Vo,{onPointerDown:Te,children:[(0,q.jsxs)(Ho,{children:[(0,q.jsxs)(Pt,{ref:jt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||ei()},onContextMenu:e=>ci(e),onDragOver:oi,onDragStart:ai,onDrop:si,onScroll:e=>{let t=e.currentTarget;Oe?.(t),Tr(t)},children:[g&&X.length>0&&(0,q.jsxs)(Rt,{children:[(0,q.jsx)(Mt,{$checked:!R&&Ur,$partial:!R&&Wr,"aria-label":B(Ur?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),qr()},title:B(Ur?`select_none`:`select_all`),type:`button`,children:Ur?(0,q.jsx)(e,{size:10}):Wr?(0,q.jsx)(zt,{}):null}),(0,q.jsx)(`span`,{children:B(Ur?`select_none`:`select_all`)})]}),$n?(0,q.jsx)(bt,{$size:a.gridSize,children:(0,q.jsx)(ko,{size:a.gridSize})}):(0,q.jsxs)(`div`,{ref:vr,children:[(0,q.jsx)(Ko,{"aria-hidden":`true`,style:{height:Sr.top}}),(0,q.jsx)(jo,{busyPaths:z,counts:t?.counts,currentPath:_n?i.currentPath:null,groups:Sr.parts,gridSize:a.gridSize,innerRef:lt,onContextMenu:ci,onOpen:f,onOpenFile:p,onRenameCancel:vi,onRenameChange:_i,onRenameCommit:yi,onSelect:Zr,onToggle:$r,onTogglePaths:R?void 0:Jr,openOnSingleClick:_,renaming:rn,searching:_n,selected:W,showCheckboxes:g,showTarget:yn,textTiles:!Ee}),(0,q.jsx)(Ko,{"aria-hidden":`true`,style:{height:Math.max(0,Sr.total-Sr.top-Sr.height)}})]}),!n&&!Qn&&t&&X.length===0&&(r?(0,q.jsx)(bs,{children:(0,q.jsx)(lo,{error:r,t:B})}):(0,q.jsx)(_s,{children:(0,q.jsx)(ys,{children:_n&&i.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`)})})),ke]}),Yt&&(0,q.jsx)(et,{canPaste:mn,directory:Q,archiveCapabilities:t?.archive,platform:M,allowCompression:!0,menu:Yt,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:N,favoritePaths:ne,onExtractArchive:P,onExtractArchiveEntries:ie,onOpenAsArchive:oe,onAddToStartMenu:se,onArchiveCreated:ui,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:li,onGitCommit:tn,onClose:ti,onCompressTo:(e,t)=>$t({paths:e,name:t}),onCopy:pi,onCreateFile:e=>void hi(e),onCreateFolder:e=>void hi(null,e),onDelete:bi,onOpen:f,onOpenFile:p,onPaste:mi,onRefresh:li,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&gi(t)},shortcuts:v,target:Ni,targets:Pi}),di,fi,Di]}),Li]}):(0,q.jsxs)(Vo,{onPointerDown:Te,children:[(0,q.jsxs)(Ho,{children:[(0,q.jsxs)(Uo,{"data-scrollbar":`none`,onScroll:e=>{V.current&&V.current.scrollLeft!==e.currentTarget.scrollLeft&&(V.current.scrollLeft=e.currentTarget.scrollLeft)},ref:pt,style:{gridTemplateColumns:Sn},children:[(0,q.jsxs)(Io,{ref:wn,children:[g&&(0,q.jsx)(Mt,{$checked:!R&&Ur,$partial:!R&&Wr,"aria-label":B(Ur?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),qr()},title:B(Ur?`select_none`:`select_all`),type:`button`,children:Ur?(0,q.jsx)(e,{size:10}):Wr?(0,q.jsx)(zt,{}):null}),(0,q.jsxs)(Wo,{onClick:()=>u(`name`),type:`button`,children:[B(`name`),ao(a,`name`)]}),(0,q.jsx)(Ro,{"aria-label":B(`resize_column`),onDoubleClick:()=>vn[0]&&kn(vn[0].id),onPointerDown:En,role:`separator`})]}),vn.map((e,t)=>(0,q.jsxs)(Lo,{children:[(0,q.jsxs)(Wo,{onClick:()=>u(e.id),type:`button`,children:[B(e.label),ao(a,e.id)]}),t<vn.length-1&&(0,q.jsx)(Ro,{"aria-label":B(`resize_column`),onDoubleClick:()=>kn(e.id),onPointerDown:e=>Dn(e,t),role:`separator`})]},e.id))]}),(0,q.jsxs)(Go,{onClick:e=>{e.target===e.currentTarget&&ei()},onContextMenu:e=>ci(e),onDragOver:oi,onDragStart:ai,onDrop:si,onScroll:e=>{let t=e.currentTarget;pt.current&&pt.current.scrollLeft!==t.scrollLeft&&(pt.current.scrollLeft=t.scrollLeft),yt.current=t,H.current===0&&(H.current=requestAnimationFrame(()=>{H.current=0;let e=yt.current;if(!e||e!==V.current)return;let t=Et.current;wt(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:V,children:[$n?(0,q.jsx)(Do,{template:Sn,columns:vn.length}):(0,q.jsxs)(q.Fragment,{children:[lr>0&&(0,q.jsx)(`div`,{style:{height:lr*er}}),fr.map(e=>{let n=e.entry.fullPath;return(0,q.jsx)(No,{busy:Jt(z,n),current:_n&&n===i.currentPath,dim:_n&&e.ranges===null,height:er,iconSize:a.iconSize,innerRef:lt,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:ci,onOpen:ni,onRenameCancel:vi,onRenameChange:_i,onRenameCommit:yi,onSelect:Zr,onTagEdit:ri,onToggle:$r,openOnSingleClick:_,renaming:rn?.path===n?{value:rn.value}:null,row:e,selected:W.has(n),showCheckboxes:g,showTarget:yn,template:Sn,visible:vn},`row:${e.key}`)}),pr>0&&Array.from({length:pr},(e,t)=>(0,q.jsx)(Oo,{height:er},`pending:${t}`)),ur<ir&&(0,q.jsx)(`div`,{style:{height:(ir-ur)*er}})]}),!n&&!Qn&&t&&X.length===0&&(r?(0,q.jsx)(bs,{children:(0,q.jsx)(lo,{error:r,t:B})}):(0,q.jsx)(vs,{children:(0,q.jsx)(ys,{children:_n&&i.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`)})}))]}),Ar.mounted&&jr.length>0&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Dt,{$open:Ar.expanded,onDoubleClick:Vt.reset,onPointerDown:Vt.onPointerDown,onPointerMove:Vt.onPointerMove,onPointerUp:Vt.onPointerUp,title:B(`drag_to_resize_double_click_to_reset`)}),(0,q.jsxs)(Ot,{$dragging:Vt.dragging,$open:Ar.expanded,"data-preview-strip":``,"data-strip-dragging":Vt.dragging?``:void 0,"data-strip-motion":Ar.animating?``:void 0,onPointerEnter:()=>{kt.current=!0},onPointerLeave:()=>{kt.current=!1},onTransitionEnd:Ar.onTransitionEnd,style:{height:Ar.expanded?Vt.height:0},children:[(0,q.jsxs)(Nt,{children:[g&&!R&&Nr.length>0&&(0,q.jsx)(Mt,{$checked:Rr,$partial:zr,"aria-label":B(Rr?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),Rr?(dt.current=null,Jr(Nr,!1)):Kr(`previews`)},title:B(Rr?`select_none`:`select_all`),type:`button`,children:Rr?(0,q.jsx)(e,{size:10}):zr?(0,q.jsx)(zt,{}):null}),B(`preview`),(0,q.jsx)(It,{children:Mr>Ht?`${Pr.length} / ${Mr}`:Mr})]}),(0,q.jsx)(Pt,{ref:Ft,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||ei()},onContextMenu:e=>ci(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Ut(e=>e<Mr?Math.min(Mr,e+Ka):e)},children:(0,q.jsx)(jo,{busyPaths:z,counts:t?.counts,currentPath:_n?i.currentPath:null,groups:Fr,gridSize:a.gridSize,onContextMenu:ci,onOpen:f,onOpenFile:p,onSelect:Qr,onToggle:$r,onTogglePaths:R?void 0:Jr,openOnSingleClick:_,searching:_n,selected:W,showCheckboxes:g,showTarget:yn,textTiles:!1})})]})]}),Lt&&t&&(0,q.jsx)(vt,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>d?.(Lt.entry.name,e,t),onClose:()=>Bt(null),tags:t.tags[Lt.entry.name]??[],x:Lt.x,y:Lt.y}),Yt&&(0,q.jsx)(et,{canPaste:mn,directory:Q,archiveCapabilities:t?.archive,platform:M,allowCompression:!0,menu:Yt,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:N,favoritePaths:ne,onExtractArchive:P,onExtractArchiveEntries:ie,onOpenAsArchive:oe,onAddToStartMenu:se,onArchiveCreated:ui,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:li,onGitCommit:tn,onClose:ti,onCompressTo:(e,t)=>$t({paths:e,name:t}),onCopy:pi,onCreateFile:e=>void hi(e),onCreateFolder:e=>void hi(null,e),onDelete:bi,onOpen:f,onOpenExternally:h,onOpenFile:p,onSelectEntry:m,onPaste:mi,onRefresh:li,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&gi(t)},shortcuts:v,target:Ni,targets:Pi}),di,fi,Di]}),Li]})}function ao(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function oo(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function so(e,t){return e(t===`move`?`moving`:`deleting`)}function co(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function lo({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,q.jsxs)(xs,{role:`alert`,children:[(0,q.jsx)(Ss,{children:t(`could_not_open_this_folder`)}),(0,q.jsx)(Cs,{children:n.trim()}),i.length>0&&(0,q.jsx)(ws,{children:i})]})}function uo(e,t,n,r,i){switch(e){case`type`:return $e(t.name,t.isDirectory,t.linkTarget,i);case`size`:return To(t,n);case`modified`:return Pe(t.modified);case`created`:return Pe(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function fo(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function po(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(fo(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function mo(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function ho(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function go(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(fo(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${ho(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${ho(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function _o(e,t){return`${e(`git_changes_inside`)}
${go(e,t)}`}function vo({name:e,ranges:t}){if(!t||t.length===0)return(0,q.jsx)(q.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,q.jsx)(gs,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,q.jsx)(q.Fragment,{children:n})}var yo=new Map;function bo(e){let t=yo.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},yo.set(e,t)}return t}function xo(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function So(e,t,n){let r=bo(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function Co(e,t,n){return So(e,e=>{e&&t()},n)}function wo(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function To(e,t){if(!e.isDirectory)return I(e.size);let n=t[e.name];return n===void 0?`—`:I(n)}function Eo({entry:e,size:t=18}){let n=o(),i=(0,K.useRef)(null),[a,s]=(0,K.useState)(!1),c=t>32||ue(e.fullPath)?`0px`:`250px`;(0,K.useEffect)(()=>{if(a)return;let e=i.current;if(e){if(!(`IntersectionObserver`in window))s(!0);else return Co(e,()=>s(!0),c)}},[a,c]);let l=te(a?e.fullPath:null,e.isDirectory,t>32),u=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,d=j(u);return(0,q.jsxs)(Po,{$size:t,ref:i,children:[e.iconSource?.startsWith(`icon:`)?(0,q.jsx)(w,{name:e.iconSource.slice(5),size:t}):d?(0,q.jsx)(`img`,{alt:``,height:t,src:d,width:t}):l?(0,q.jsx)(`img`,{alt:``,height:t,src:l,width:t}):e.isDirectory?(0,q.jsx)(r,{size:t}):(0,q.jsx)(w,{name:T(e.name),size:t}),e.isEncrypted&&(0,q.jsx)(Fo,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,q.jsx)(m,{size:Math.max(8,Math.round(t*.52))})})]})}function Do({template:e,columns:t}){return(0,q.jsx)(q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,q.jsxs)(qo,{style:{gridTemplateColumns:e},children:[(0,q.jsxs)(Zo,{children:[(0,q.jsx)(Yo,{style:{flexShrink:0,height:18,width:18}}),(0,q.jsx)(Yo,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,q.jsx)(Yo,{style:{width:t%2==0?44:92}},t))]},r))})}function Oo({height:e}){return(0,q.jsxs)(Jo,{style:{height:e},children:[(0,q.jsx)(Yo,{style:{flexShrink:0,height:18,width:18}}),(0,q.jsx)(Yo,{style:{width:`34%`}})]})}function ko({size:e}){return(0,q.jsx)(q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,q.jsxs)(At,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,q.jsx)(Vt,{children:(0,q.jsx)(Yo,{style:{height:e,width:e}})}),(0,q.jsx)(kt,{children:(0,q.jsx)(Yo,{style:{height:9,width:`${t}%`}})})]},n))})}var Ao=(0,K.memo)(function({row:t,busy:r,current:a,dim:s,iconSize:c,itemCount:l,showTarget:u,innerRef:d,selected:f,showCheckboxes:p,openOnSingleClick:h,textTiles:g,renaming:_,onRenameChange:y,onRenameCommit:b,onRenameCancel:x,onSelect:S,onToggle:C,onContextMenu:w,onOpen:T,onOpenFile:E}){let D=o(),k=nt(),A=!t.entry.isDirectory&&Ge(t.entry.name),j=g&&!t.entry.isDirectory&&!A&&!r&&!_&&qi(t.entry.name),M=A||j,te=(0,K.useRef)(null),[N,ne]=(0,K.useState)(!1),[P,re]=(0,K.useState)(!1);(0,K.useEffect)(()=>{let e=te.current;if(!e)return;if(!(`IntersectionObserver`in window)){ne(!0),re(M);return}let t=So(e,ne,`300px`),n=M?So(e,re,`0px`):null;return M||re(!1),()=>{t(),n?.()}},[M]);let ie=ee(A&&N?t.entry.fullPath:null,192,t.entry.modified,+!P),ae=tr(j&&N?t.entry.fullPath:null,t.entry.modified,+!P),oe=ae?Ji(ae):``,[se,ce]=(0,K.useState)(null),[le,ue]=(0,K.useState)(null);(0,K.useEffect)(()=>{N||(ce(null),ue(null))},[N]);let de=A?ie:null,fe=de!==null&&se!==de&&le===de,pe=t.entry.fullPath,me=e=>{r||(t.entry.isDirectory?T(pe,O(e)):E?.(pe,O(e)))};return(0,q.jsxs)(At,{$busy:r!==null,$current:a,$dim:s,$image:fe,$selected:f,onClick:e=>{S(e,pe),h&&me(e)},onContextMenu:e=>w(e,pe),onDoubleClick:e=>{h||me(e)},ref:e=>{te.current=e,a&&d&&(d.current=e)},title:t.entry.name,"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":pe,draggable:!_&&!r,children:[p&&(0,q.jsx)(zo,{$checked:f,onClick:e=>{e.stopPropagation(),C(pe)},onDoubleClick:e=>e.stopPropagation(),title:D(f?`deselect`:`select`),type:`button`,children:f&&(0,q.jsx)(e,{size:10})}),(0,q.jsxs)(Vt,{children:[de!==null&&se!==de&&(0,q.jsx)(Ut,{$shown:fe,alt:``,decoding:`async`,onError:()=>ce(de),onLoad:()=>ue(de),src:de}),!fe&&oe.length>0&&(0,q.jsx)(St,{children:oe}),!fe&&oe.length===0&&(0,q.jsx)(wt,{children:t.place&&k.useIcons?(0,q.jsx)(Qe,{place:t.place,size:c}):(0,q.jsx)(Eo,{entry:t.entry,size:c})}),t.git&&(0,q.jsx)(is,{code:t.git,mark:!0,title:t.entry.isDirectory?_o(D,t.git):go(D,t.git)}),t.repository&&(0,q.jsx)(es,{title:D(`git_repository`),children:(0,q.jsx)(i,{size:9})})]}),(0,q.jsxs)(Bo,{children:[_?(0,q.jsx)(Mo,{onCancel:()=>x?.(),onChange:e=>y?.(e),onCommit:()=>b?.(),value:_.value}):(0,q.jsx)(U,{$broken:t.entry.linkValid===!1,children:(0,q.jsx)(vo,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,q.jsxs)(Wt,{tone:`amber`,title:D(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,q.jsx)(m,{size:9}),D(`encrypted`)]}),r&&(0,q.jsxs)(Wt,{gap:4,tone:`danger`,title:co(D,r),children:[(0,q.jsx)($o,{}),so(D,r)]}),(0,q.jsx)(Et,{enabled:N,path:pe}),t.cut&&(0,q.jsxs)(cs,{tone:`accent`,title:D(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,q.jsx)(n,{size:9}),D(`cut`)]}),(0,q.jsx)(W,{children:t.entry.isDirectory?l===void 0?$e(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D):D(`type_count_items`,{type:$e(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D),count:l}):D(`type_size`,{type:$e(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D),size:I(t.entry.size)})}),u&&t.entry.linkTarget&&(0,q.jsxs)(us,{$block:!0,$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,q.jsx)(v,{size:9}),(0,q.jsx)(`span`,{children:t.entry.linkTarget})]})]})]})});function jo({busyPaths:t,groups:n,gridSize:r,counts:i,showTarget:a,searching:s,currentPath:c,innerRef:l,selected:u,showCheckboxes:d,openOnSingleClick:f,textTiles:p,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=o();return(0,q.jsx)(q.Fragment,{children:n.map(n=>{let o=n.items.map(e=>e.entry.fullPath),T=o.filter(e=>u.has(e)).length,E=o.length>0&&T===o.length,D=T>0&&!E,O=n.total!==void 0&&n.items.length<n.total;return(0,q.jsxs)(Ft,{children:[n.headerShown!==!1&&(0,q.jsxs)(jt,{children:[d&&_&&!O&&o.length>0&&(0,q.jsx)(Mt,{$checked:E,$partial:D,"aria-label":w(E?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(o,!E)},title:w(E?`select_none`:`select_all`),type:`button`,children:E?(0,q.jsx)(e,{size:10}):D?(0,q.jsx)(zt,{}):null}),w(n.label),(0,q.jsx)(Lt,{children:n.total??n.items.length}),(0,q.jsx)(Tt,{})]}),(0,q.jsx)(bt,{$size:r,children:n.items.map(e=>(0,q.jsx)(Ao,{busy:Jt(t,e.entry.fullPath),current:s&&e.entry.fullPath===c,dim:s&&e.ranges===null,iconSize:Ht(r),innerRef:l,itemCount:i?.[e.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:f,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:m?.path===e.entry.fullPath?m:null,row:e,selected:u.has(e.entry.fullPath),showCheckboxes:d,showTarget:a,textTiles:p},e.key))})]},n.id)})})}function Mo({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,K.useRef)(null);return(0,K.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,q.jsx)(ls,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var No=(0,K.memo)(function({row:t,busy:r,current:a,dim:s,selected:c,showCheckboxes:l,showTarget:u,openOnSingleClick:d,iconSize:f,height:p,template:h,visible:g,folderSizes:_,counts:y,tagColors:b,innerRef:x,renaming:S,onSelect:C,onToggle:w,onContextMenu:T,onOpen:E,onTagEdit:D,onRenameChange:O,onRenameCommit:k,onRenameCancel:A}){let j=o(),ee=nt(),M=t.entry.fullPath,te=(0,K.useRef)(null),[N,ne]=(0,K.useState)(!1);(0,K.useEffect)(()=>{let e=te.current;if(e){if(!(`IntersectionObserver`in window))ne(!0);else return So(e,ne,`300px`)}},[]);let P=(0,K.useCallback)(e=>{te.current=e,a&&x&&(x.current=e)},[a,x]);return(0,q.jsxs)(Xo,{$busy:r!==null,$current:a,$dim:s,$height:p,$hidden:t.entry.isHidden,$selected:c,onClick:e=>{C(e,M),d&&!r&&E(t.entry,e)},onContextMenu:e=>T(e,M),onDoubleClick:e=>{!d&&!r&&E(t.entry,e)},ref:P,style:{gridTemplateColumns:h},"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":M,draggable:!S&&!r,children:[(0,q.jsxs)(Zo,{children:[l&&(0,q.jsx)(Bt,{$checked:c,onClick:e=>{e.stopPropagation(),w(M)},onDoubleClick:e=>e.stopPropagation(),title:j(c?`deselect`:`select`),type:`button`,children:c&&(0,q.jsx)(e,{size:10})}),t.place&&ee.useIcons?(0,q.jsx)(Po,{children:(0,q.jsx)(Qe,{place:t.place,size:f})}):(0,q.jsx)(Eo,{entry:t.entry,size:f}),S?(0,q.jsx)(Mo,{onCancel:A,onChange:O,onCommit:k,value:S.value}):(0,q.jsx)(Qo,{$broken:t.entry.linkValid===!1,title:t.entry.name,children:(0,q.jsx)(vo,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,q.jsxs)(Wt,{tone:`amber`,title:j(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,q.jsx)(m,{size:9}),j(`encrypted`)]}),r&&(0,q.jsxs)(Wt,{gap:4,tone:`danger`,title:co(j,r),children:[(0,q.jsx)($o,{}),so(j,r)]}),(0,q.jsx)(Et,{enabled:N,path:M}),t.git&&(0,q.jsx)(is,{code:t.git,title:t.entry.isDirectory?_o(j,t.git):go(j,t.git)}),t.repository&&(0,q.jsxs)(Wt,{tone:`violet`,title:j(`git_repository`),children:[(0,q.jsx)(i,{size:9}),j(`git`)]}),t.cut&&(0,q.jsxs)(cs,{tone:`accent`,title:j(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,q.jsx)(n,{size:9}),j(`cut`)]}),u&&t.entry.linkTarget&&(0,q.jsxs)(us,{$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,q.jsx)(v,{size:9}),(0,q.jsx)(`span`,{children:t.entry.linkTarget})]})]}),g.map(e=>(0,q.jsx)(ds,{children:e.id===`tags`?(0,q.jsx)(fs,{onClick:e=>{e.stopPropagation(),D(t.entry,e.clientX,e.clientY)},title:j(`edit_tags`),type:`button`,children:t.tags.length>0?t.tags.map((e,t)=>{let n=b?.[e]??`#64748b`;return(0,q.jsx)(ps,{$color:n,$ink:yt(n),children:e},`${e}:${t}`)}):(0,q.jsx)(ms,{children:`+`})}):e.id===`linkStatus`&&t.entry.linkValid===!1?(0,q.jsx)(hs,{children:j(`broken`)}):e.id===`modified`?(0,q.jsx)(tn,{value:t.entry.modified}):e.id===`created`?(0,q.jsx)(tn,{value:t.entry.created}):uo(e.id,t.entry,_,y,j)},e.id))]})}),Po=u.span`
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
`,Fo=u.span`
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
`,Io=u.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Lo=u.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Ro=u.span`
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
`,zo=u(Bt)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Bo=u(kt)`
    user-select: none;
`,Vo=u.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Ho=u.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Uo=u.div`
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
`,Wo=u.button`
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
`,Go=u.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Ko=u.div`
    flex: none;
`,qo=u.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Jo=u.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Yo=u.span`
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
`,Xo=u.div`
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
`,Zo=u.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Qo=u.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function $o(){return(0,q.jsx)(G,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var es=u.span`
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
`;function ts(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function ns(e){return`color-mix(in srgb, ${ts(e)} 62%, var(--text-primary))`}function rs(e,t){return`color-mix(in srgb, ${ts(e)} ${t}%, transparent)`}function is({code:e,title:t,mark:n=!1}){let r=n?ss:os;return(0,q.jsx)(as,{$mark:n,title:t,children:po(e).map(t=>(0,q.jsx)(r,{$tone:mo(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var as=u.span`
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
`,os=u.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>rs(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>rs(e,12)};
    color: ${({$tone:e})=>ns(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,ss=u.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>rs(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>rs(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>ns(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,cs=u(Wt)`
    opacity: 0.85;
`,ls=u.input`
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
`,us=u.span`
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
`,ds=u.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,fs=u.button`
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
`,ps=u.span`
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
`,ms=u.span`
    color: var(--text-muted);
    font-size: 11px;
`,hs=u.span`
    color: #fca5a5;
`,gs=u.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,_s=u.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,vs=u.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,ys=u.p`
    font-size: 13px;
    color: var(--text-muted);
`,bs=u.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,xs=u.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    ${_}
    width: fit-content;
    max-width: min(560px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 22px 20px;
    border-color: rgba(248, 113, 113, 0.28);
    text-align: center;
    cursor: text;
    user-select: text;
`,Ss=u.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,Cs=u.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,ws=u.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`;export{en as _,Ia as a,qt as b,Ea as c,Zi as d,Qi as f,tn as g,cn as h,Ha as i,Sa as l,bn as m,La as n,Fa as o,Oi as p,Ga as r,Ma as s,io as t,ra as u,$t as v,Kt as y};