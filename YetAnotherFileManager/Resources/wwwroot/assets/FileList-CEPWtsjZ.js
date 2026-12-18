const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-v4XYzPRC.js","assets/three.core-C3sDzZx_.js","assets/BufferGeometryUtils-DAuFGccR.js","assets/OBJLoader-B7gxoXGs.js","assets/MTLLoader-CBDCDgQy.js","assets/STLLoader-VJGOcLBr.js","assets/PLYLoader-BTS0g1S2.js","assets/FBXLoader-G-o_fFED.js","assets/fflate.module-C3Z6NVED.js","assets/ColladaLoader-By3vzv8R.js","assets/TDSLoader-tFEim--C.js","assets/3MFLoader-CkrcvV_q.js","assets/AMFLoader-DqfIET-h.js","assets/USDLoader-CmmrNTtH.js","assets/three.module-DBtdwdAP.js","assets/OrbitControls-n0dh6gXg.js"])))=>i.map(i=>d[i]);
import{D as e,F as t,I as n,J as r,Q as i,St as a,cn as o,dt as s,fn as c,ft as l,gn as u,i as d,ln as f,lt as p,mt as m,q as h,r as g,st as _,u as v,vn as y,xn as b}from"./panel-DHniPmvt.js";import{B as x,F as S,I as C,L as w,U as T,V as E,Z as D,r as O,z as k}from"./share-BDIwL7Fr.js";import{Ct as A,Et as j,O as ee,St as M,Tt as te,V as ne,Y as N,dt as P,f as re,lt as F,rt as ie,vt as ae,wt as oe,xt as se,yt as ce}from"./files-xvOp7v2F.js";import{A as le,E as ue,M as de,b as fe,c as pe,d as me,i as he,p as I,s as ge,w as _e,x as ve,y as ye}from"./dialogs-FabxW6aj.js";import{D as be,E as xe,F as Se,G as Ce,I as we,L as Te,N as Ee,P as De,S as Oe,V as ke,b as Ae,c as je,g as Me,s as L,w as Ne,z as Pe}from"./theme-g_Z5L8NQ.js";import{a as Fe,c as Ie,i as Le,l as Re,o as ze,r as Be,t as Ve,u as He}from"./storage-CkBbTi8e.js";import{i as Ue,l as We,n as Ge,r as Ke,t as qe,u as Je}from"./grouping-O5f-BXcH.js";import{c as Ye,i as Xe,l as Ze,n as R,o as Qe,r as $e,t as et,u as tt}from"./PathIcon-C-BpQkJ3.js";import{i as nt,n as rt,r as it,s as at}from"./buttons-xH7fMa9M.js";import{i as ot,n as st,r as z,t as B}from"./dialog-Cn8f14U1.js";import{a as ct,i as lt,n as ut,o as dt}from"./inputs-BtFQAFmC.js";import{n as ft,t as pt}from"./ConfirmDialog-aTi6f6t5.js";import{n as mt,o as ht,s as gt,t as _t}from"./viewColumns-BA4lPF6Z.js";import{n as vt,o as V,r as yt}from"./TagPicker-J6x-5_gT.js";import{C as bt,E as xt,S as St,T as Ct,_ as wt,a as Tt,b as Et,c as H,d as Dt,f as Ot,g as kt,h as At,i as jt,l as Mt,m as Nt,n as Pt,o as Ft,p as It,r as Lt,s as Rt,t as zt,u as Bt,v as Vt,w as Ht,x as Ut,y as Wt}from"./EntryTiles-DTTZd4mb.js";import{a as U,r as W,t as Gt}from"./atoms-CS9JKiP_.js";var G=b(y(),1);async function Kt(){return c.available?qt((await c.request(`fs.busy`)).entries??[]):{}}function qt(e){let t={};for(let n of e)t[Ee(n.path)]=n.kind;return t}function Jt(e,t){let n=Ee(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=De(n);if(r===null)return null;n=Ee(r)}return null}var Yt=Date.now(),Xt=new Set,Zt=null,Qt=()=>{if(L()){Yt=Date.now();for(let e of Xt)e()}};je(e=>{e&&Qt()});function $t(e){return Xt.add(e),Zt===null&&(Zt=window.setInterval(Qt,1e3)),()=>{Xt.delete(e),Xt.size===0&&Zt!==null&&(window.clearInterval(Zt),Zt=null)}}function en(){return Yt}var K=f();function tn({value:e}){let t=(0,G.useSyncExternalStore)($t,en);return(0,K.jsx)(K.Fragment,{children:xe(e,t)})}var nn=Ce(),q=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],rn=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],an=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],on=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],sn=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function cn({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=o(),a=(0,G.useRef)(null),[s,c]=(0,G.useState)(e),[l,u]=(0,G.useState)(t),[d,f]=(0,G.useState)(`zip`),[p,m]=(0,G.useState)(`5`),[h,g]=(0,G.useState)(`default`),[_,v]=(0,G.useState)(`none`),[y,b]=(0,G.useState)(``),[x,C]=(0,G.useState)(`0`),[w,T]=(0,G.useState)(!1);ft({onCancel:n,initialFocus:a}),(0,G.useEffect)(()=>{a.current?.select()},[]);let E=q.find(e=>e.value===d)??q[0],D=d===`zip`||d===`zipx`,O=_!==`none`,k=D||d===`7z`,A=d===`zip`||d===`7z`,j=async()=>{if(w||!l.trim()||!s||O&&y.length===0)return;T(!0);let e=r({directory:s,name:l.trim(),format:d,level:E.level?Number(p):0,method:D?h:null,encryption:k?_:`none`,password:O?y:void 0,splitSize:A?Number(x):0});n(),await e};return(0,nn.createPortal)((0,K.jsx)(z,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!w&&n()},children:(0,K.jsxs)(ln,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(un,{children:i(`compress_to`)}),(0,K.jsxs)(dn,{children:[(0,K.jsx)(fn,{children:i(`archive_name`)}),(0,K.jsx)(pn,{onChange:e=>u(e.target.value),ref:a,value:l,onKeyDown:e=>{e.key===`Enter`&&j()}}),(0,K.jsx)(mn,{children:E.extension})]}),(0,K.jsxs)(dn,{children:[(0,K.jsx)(fn,{children:i(`format`)}),(0,K.jsx)(gt,{onChange:e=>f(e),options:q.map(e=>({value:e.value,label:i(e.label)})),value:d,width:236,zIndex:3700})]}),(0,K.jsxs)(dn,{children:[(0,K.jsx)(fn,{children:i(`method`)}),(0,K.jsx)(gt,{disabled:!D,onChange:g,options:rn.map(e=>({...e,label:i(e.label)})),value:D?h:`default`,width:236,zIndex:3700})]}),(0,K.jsxs)(dn,{children:[(0,K.jsx)(fn,{children:i(`encryption`)}),(0,K.jsx)(gt,{disabled:!k,onChange:e=>{v(e),e===`none`&&b(``)},options:an.map(e=>({...e,label:i(e.label)})),value:k?_:`none`,width:236,zIndex:3700})]}),O&&(0,K.jsxs)(dn,{children:[(0,K.jsx)(fn,{children:i(`password`)}),(0,K.jsx)(pn,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,K.jsxs)(dn,{children:[(0,K.jsx)(fn,{children:i(`split_volumes`)}),(0,K.jsx)(gt,{disabled:!A,onChange:C,options:on.map(e=>({...e,label:i(e.label)})),value:A?x:`0`,width:236,zIndex:3700})]}),(0,K.jsxs)(dn,{children:[(0,K.jsx)(fn,{children:i(`compression_level`)}),(0,K.jsx)(gt,{disabled:!E.level,onChange:m,options:sn.map(e=>({...e,label:i(e.label)})),value:E.level?p:d===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,K.jsxs)(dn,{$stack:!0,children:[(0,K.jsx)(fn,{children:i(`destination`)}),(0,K.jsxs)(hn,{children:[(0,K.jsx)(gn,{title:s,children:s}),(0,K.jsx)(vn,{disabled:w,onClick:()=>void S(s).then(e=>{e&&c(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,K.jsxs)(_n,{children:[(0,K.jsx)(vn,{disabled:w,onClick:n,type:`button`,children:i(`cancel`)}),(0,K.jsx)(yn,{disabled:w||!l.trim()||O&&y.length===0,onClick:()=>void j(),type:`button`,children:i(w?`compressing`:`compress`)})]})]})}),document.body)}var ln=u(st)`
    width: min(490px, 100%);
    padding: 18px;
`,un=u(ot)`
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
`,pn=u(lt)`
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
`,_n=u(B)`
    margin-top: 20px;
`,vn=u(at)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,yn=u(nt)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function bn({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:s}){let c=o(),[l,u]=(0,G.useState)(t),[d,f]=(0,G.useState)(i??r?.[0]?.value),p=(0,G.useRef)(null);ft({onCancel:a,initialFocus:p,stopOtherKeys:!1}),(0,G.useEffect)(()=>{p.current?.select()},[]);let m=()=>{let e=l.trim();e.length>0&&s(e,d)};return(0,nn.createPortal)((0,K.jsx)(z,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,K.jsxs)(xn,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(Sn,{as:`h3`,children:e}),(0,K.jsx)(Cn,{"aria-label":e,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:p,value:l}),r&&r.length>0&&(0,K.jsx)(wn,{children:r.map(e=>(0,K.jsx)(Tn,{"aria-label":e.label,"aria-pressed":e.value===d,$active:e.value===d,$color:e.value,onClick:()=>f(e.value),title:e.label,type:`button`},e.value))}),(0,K.jsxs)(En,{children:[(0,K.jsx)(it,{onClick:a,type:`button`,children:c(`cancel`)}),(0,K.jsx)(Dn,{disabled:l.trim().length===0,onClick:m,type:`button`,children:n})]})]})}),document.body)}var xn=u(st)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,Sn=u(ot)`
    margin-bottom: 14px;
    font-size: 13px;
`,Cn=u(ut)`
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
`,En=u(B)`
    margin-top: 18px;
`,Dn=u(nt)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function On({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=o(),s=(0,G.useRef)(null);return ft({onCancel:r,initialFocus:s}),(0,nn.createPortal)((0,K.jsx)(z,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,K.jsxs)(An,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsx)(ot,{children:a(`the_program_is_running`)}),(0,K.jsx)(jn,{children:t}),(0,K.jsx)(Mn,{children:e.map(e=>(0,K.jsx)(kn,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,K.jsxs)(B,{children:[(0,K.jsx)(at,{onClick:r,ref:s,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,K.jsx)(rt,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function kn({program:e,title:t}){let n=M(e.path,!1,!0);return(0,K.jsxs)(Nn,{title:e.path,children:[(0,K.jsx)(Pn,{children:n?(0,K.jsx)(Fn,{alt:``,src:n}):(0,K.jsx)(In,{})}),(0,K.jsxs)(Ln,{children:[(0,K.jsx)(Rn,{children:e.name}),(0,K.jsx)(zn,{children:t})]})]})}var An=u(st)`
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
`;async function Bn(e){return c.available?await c.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function Vn(e){return c.available?await c.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var Hn=4,Un=1024,Wn=new Map,Gn=new Map,J=[],Y=0;je(()=>{L()&&Xn()});function Kn(e,t){return`${t} ${e}`}function qn(e){if(!Wn.has(e))return;let t=Wn.get(e)??null;return Wn.delete(e),Wn.set(e,t),t}function Jn(e,t){for(Wn.delete(e),Wn.set(e,t);Wn.size>Un;){let e=Wn.keys().next().value;if(e===void 0)break;Wn.delete(e)}}function Yn(e){return e.error==null?typeof e.text==`string`&&e.text.length>0?{cache:!0,text:e.text}:{cache:!0,text:null}:{cache:!1,text:null}}function Xn(){if(L())for(;Y<Hn&&J.length>0;){let e=0;for(let t=1;t<J.length;t++)J[t].priority<J[e].priority&&(e=t);Zn(J.splice(e,1)[0])}}function Zn(e){e.started=!0,Y+=1,Vn(e.path).then(t=>{let n=Yn(t);n.cache&&Jn(e.key,n.text),X(e,n.text)},()=>X(e,null))}function X(e,t){if(!e.settled){e.settled=!0,Gn.get(e.key)===e&&Gn.delete(e.key),--Y,Xn();for(let n of e.waiters)n(t)}}function Qn(e){if(e.settled||e.started)return;e.settled=!0,Gn.delete(e.key);let t=J.indexOf(e);t>=0&&J.splice(t,1)}function $n(e,t,n,r){let i=qn(e);if(i!==void 0)return r(i),()=>{};let a=Gn.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},Gn.set(e,a),J.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),Xn(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&Qn(a)},0))}}function er(e,t=0,n=0){let r=e?Kn(e,t):null,[i,a]=(0,G.useState)(null);if((0,G.useEffect)(()=>{if(!r||!e){a(null);return}let t=qn(r);if(t!==void 0)a({key:r,text:t});else return a(null),$n(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=qn(r);return o===void 0?null:o}function tr(e){return Number.isFinite(e)&&e>0?e:0}function nr(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function rr(e,t){e.volume=t,e.muted=t<=0}function ir(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=tr(t);return r>0?Math.min(n,r):n}var ar=.05;function or(e,t,n,r){let i=tr(r);return e||t&&i>0&&n>=i-ar?`replay`:t?`play`:`pause`}function sr(e,t,n,r){return or(e,t,n,r)}function cr(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}var lr=`yafm.preview.volume`,ur=`yafm.preview.volume.audible`,dr=null,fr=null,pr=new Set;function mr(){return dr??=nr(Le(lr,1))}function hr(){if(fr===null){let e=mr(),t=e>0?e:nr(Le(ur,1));fr=t>0?t:1}return fr}function gr(e){let t=nr(e),n=t!==mr();if(t>0&&t!==hr()&&(fr=t,ze(ur,t)),n){dr=t,ze(lr,t);for(let e of pr)e()}}function _r(e){return pr.add(e),()=>{pr.delete(e)}}function vr(){return(0,G.useSyncExternalStore)(_r,mr,mr)}function yr(){let e=vr();return{volume:e,changeVolume:e=>gr(e),toggleMute:()=>gr(e>0?0:hr())}}function br(e,t,n){let r=vr(),[i,a]=(0,G.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,G.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{gr(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:hr())}}var xr={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function Z(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var Sr=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??xr,this.durationMs=n.durationMs??160,this.level=Z(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=Z(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=Z(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},Cr=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new Sr(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=nr(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=nr(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),rr(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),rr(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),rr(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||rr(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),rr(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function wr(e,t,n,r=!0){let i=(0,G.useRef)(null);i.current??=new Cr;let a=i.current;return(0,G.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,G.useEffect)(()=>()=>a.dispose(),[a]),a}function Tr({size:e=16,...t}){return(0,K.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,K.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,K.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,K.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function Er({size:e=16,...t}){return(0,K.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,K.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,K.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function Dr(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Or=u.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,kr=u(Or)`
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
`,Ar=u.button`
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
`,jr=u.div`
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
`,Mr=u.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Nr=u.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,Pr=u.button`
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
`,Fr=u.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function Ir({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,K.jsxs)(Fr,{"data-media-volume":``,onClick:Ve,onKeyUp:Ve,onPointerUp:Ve,children:[(0,K.jsx)(Pr,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,K.jsx)(Er,{size:15}):(0,K.jsx)(Tr,{size:15})}),(0,K.jsx)(ct,{$fill:dt(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var Lr=u.div`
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
`,Rr=u.span`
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
`;function zr({src:e,autoplay:t}){let n=o(),r=(0,G.useRef)(null),i=(0,G.useRef)(!1),[s,c]=(0,G.useState)(!1),[u,d]=(0,G.useState)(!1),[f,p]=(0,G.useState)(0),[m,h]=(0,G.useState)(0),[g,_]=(0,G.useState)(!1),{volume:v,changeVolume:y,toggleMute:b}=yr(),x=wr(r,v,e,!g);(0,G.useEffect)(()=>{i.current=!1,c(!1),d(!1),p(0),h(0),_(!1)},[e]);let S=()=>{let e=r.current;if(!e)return;let t=x.isPausing()?`play`:or(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(c(!1),x.pause(e)):(t===`replay`&&(e.currentTime=0,h(0)),c(!0),x.play(e,()=>{r.current===e&&c(!1)}))};return g?(0,K.jsxs)(Lr,{children:[(0,K.jsx)(Vr,{"aria-hidden":!0,children:(0,K.jsx)(l,{size:76})}),(0,K.jsx)(Rr,{children:n(`cannot_play_this_format_here`)})]}):(0,K.jsxs)(Br,{onClick:S,onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),children:[(0,K.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;c(!0),x.play(n,()=>{r.current===n&&c(!1)})},onDurationChange:e=>p(tr(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;x.handleEnded(t),c(!1),h(tr(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(c(!1),_(!0))},onLoadedMetadata:e=>{p(tr(e.currentTarget.duration)),h(e.currentTarget.currentTime)},onPause:e=>{x.handlePause(e.currentTarget),c(!1)},onPlay:e=>{x.handlePlay(e.currentTarget),c(!0)},onSeeked:e=>{h(e.currentTarget.currentTime),c(!e.currentTarget.paused&&!x.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||h(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),(0,K.jsx)(Vr,{"aria-hidden":!0,children:(0,K.jsx)(l,{size:76})}),!s&&(0,K.jsx)(Ar,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),S()},title:n(`play`),type:`button`,children:(0,K.jsx)(a,{size:28})}),(0,K.jsxs)(jr,{$visible:u,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(Mr,{children:[(0,K.jsx)(`span`,{children:Dr(m)}),(0,K.jsx)(`span`,{children:Dr(f)})]}),(0,K.jsxs)(Nr,{children:[(0,K.jsx)(ct,{$fill:dt(m,0,f),"aria-label":n(`seek`),max:f,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=ir(Number(e.target.value),tr(t.duration));t.currentTime=n,h(n)},step:.1,type:`range`,value:Math.min(m,f)}),(0,K.jsx)(Ir,{muteLabel:n(`mute`),onToggleMute:b,onVolumeChange:y,unmuteLabel:n(`unmute`),volume:v,volumeLabel:n(`volume`)})]})]})]})}var Br=u(Or)`
    cursor: pointer;
`,Vr=u.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,Hr=960,Ur=540;function Wr({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=o(),[s,c]=(0,G.useState)(`connecting`),[l,u]=(0,G.useState)(!1),[d,f]=(0,G.useState)(!1),[p,m]=(0,G.useState)(0),[g,_]=(0,G.useState)(0),[v,y]=(0,G.useState)(null),[b,x]=(0,G.useState)(null),{volume:S,changeVolume:C,toggleMute:w}=br(n,r,e),T=(0,G.useRef)(null),E=(0,G.useRef)(null),D=(0,G.useRef)(null),O=(0,G.useRef)(null),k=(0,G.useRef)(b),A=(0,G.useRef)(0),j=(0,G.useRef)(r),M=(0,G.useRef)(s),te=(0,G.useRef)(!1),N=(0,G.useRef)(!1),P=(0,G.useRef)(!1),F=(0,G.useRef)(!1),ie=(0,G.useRef)(!0),ae=(0,G.useRef)(0);k.current=b,j.current=r,M.current=s;let oe=e=>{let t=k.current?.key;u(!0);let n=()=>{k.current?.key===t&&E.current===e&&(P.current=!1,u(!1))};try{e.play().catch(n)}catch{n()}},se=()=>{te.current||(te.current=!0,P.current=!1,F.current=!1,u(!1),c(`error`))},ce=(t,n)=>{let r=O.current;if(!r)return;let i=A.current,a=ir(t,i);if(i>0&&a>=i){N.current=!0,P.current=!1,F.current=!1,E.current?.pause(),u(!1),_(i);return}let o=cr(a*1e3,i*1e3);D.current=null,y(null),N.current=!1,F.current=!1,P.current=n,u(n),_(a),x({key:++ae.current,url:ne(r,e,o,Hr,Ur),offsetSeconds:o/1e3})};(0,G.useEffect)(()=>{let t=!0;return c(`connecting`),u(!1),f(!1),m(0),_(0),y(null),x(null),te.current=!1,D.current=null,N.current=!1,P.current=!1,F.current=!1,ie.current=!0,O.current=null,A.current=0,k.current=null,(async()=>{let n=await ee();if(!t)return;if(!n){se();return}let r=await re(n,e);if(!t)return;if(!r){se();return}O.current=n;let i=tr(r.durationMs/1e3);A.current=i,m(i),x({key:++ae.current,url:ne(n,e,0,Hr,Ur),offsetSeconds:0})})(),()=>{t=!1}},[e]),(0,G.useEffect)(()=>je(e=>{let t=E.current;t&&(e?F.current&&(F.current=!1,!N.current&&M.current===`ready`&&t.paused&&oe(t)):t.paused||(F.current=!0,t.pause()))}),[]),(0,G.useEffect)(()=>{let e=E.current;e&&rr(e,S)},[S,b?.key]);let le=()=>{if(s!==`ready`)return;let e=E.current;if(!e)return;let t=k.current?.offsetSeconds??0,n=sr(N.current,e.paused,t+e.currentTime,A.current);n===`replay`?ce(0,!0):n===`pause`?(P.current=!1,F.current=!1,e.pause(),u(!1)):oe(e)},ue=(e,t)=>{if(e!==E.current||k.current?.key!==t.key)return;if(A.current<=0){let t=tr(e.duration);t>0&&(A.current=t,m(t))}c(`ready`),_(t.offsetSeconds);let n=ie.current;ie.current=!1;let r=(n?j.current:P.current)&&L();P.current=!1,r&&oe(e)},de=e=>{e===E.current&&(N.current=!0,P.current=!1,F.current=!1,u(!1),_(A.current))},fe=e=>{let t=ir(e,A.current);D.current=t,y(t)},pe=()=>{let e=D.current;e!==null&&(D.current=null,y(null),ce(e,(l||P.current)&&!N.current))},me=e=>{e===E.current&&e.error?.code!==1&&se()};return s===`error`?(0,K.jsxs)(Lr,{children:[t?(0,K.jsx)(`img`,{alt:``,src:t}):(0,K.jsx)(h,{size:64}),(0,K.jsx)(Rr,{children:i(`cannot_play_this_format_here`)})]}):(0,K.jsxs)(kr,{onClick:le,onPointerEnter:()=>f(!0),onPointerLeave:()=>f(!1),ref:T,children:[s!==`ready`&&(t?(0,K.jsx)(Lr,{children:(0,K.jsx)(`img`,{alt:``,src:t})}):(0,K.jsx)(h,{size:64})),b&&(0,K.jsx)(`video`,{controls:!1,onDurationChange:e=>{if(A.current>0)return;let t=tr(e.currentTarget.duration);t>0&&(A.current=t,m(t))},onEnded:e=>de(e.currentTarget),onError:e=>me(e.currentTarget),onLoadedMetadata:e=>ue(e.currentTarget,b),onPause:e=>{e.currentTarget===E.current&&!N.current&&u(!1)},onPlay:e=>{e.currentTarget===E.current&&u(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==E.current||N.current)return;let n=A.current,r=b.offsetSeconds+t.currentTime;_(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:t??void 0,preload:`auto`,ref:E,src:b.url},b.key),s===`connecting`&&(0,K.jsx)(Rr,{children:i(`loading`)}),s===`ready`&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Ar,{$play:!0,$visible:!l,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),le()},title:i(`play`),type:`button`,children:(0,K.jsx)(a,{size:28})}),(0,K.jsxs)(jr,{$visible:d,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(Mr,{children:[(0,K.jsx)(`span`,{children:Dr(g)}),(0,K.jsx)(`span`,{children:Dr(p)})]}),(0,K.jsxs)(Nr,{children:[(0,K.jsx)(ct,{$fill:dt(v??g,0,p||0),"aria-label":i(`seek`),max:p||0,min:0,onBlur:pe,onChange:e=>fe(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&pe()},onPointerCancel:pe,onPointerUp:pe,step:.1,type:`range`,value:Math.min(v??g,p||0)}),(0,K.jsx)(Ir,{muteLabel:i(`mute`),onToggleMute:w,onVolumeChange:C,unmuteLabel:i(`unmute`),volume:S,volumeLabel:i(`volume`)})]})]})]})]})}function Gr(e){return e.replace(/\/+$/,``)}function Kr(e,t,n){return`${Gr(e)}/model?path=${encodeURIComponent(t)}`+(n?`&format=${n}`:``)}function qr(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e&&e!==`.`&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function Jr(e,t,n){return`${Gr(e)}/model?path=${encodeURIComponent(t)}&resource=${encodeURIComponent(qr(n))}`}function Q(e,t,n){if(!n||/^(?:data|blob):/i.test(n))return n;let r=Gr(e),i=r?`${r}/`:``,a=n=>{if(n===`model`||n.startsWith(`model?`)||n.startsWith(`model/`))return null;let r=n.split(/[?#]/,1)[0];if(!r)return null;let i=qr(r);return i?Jr(e,t,i):null};if(/^[a-z][a-z0-9+.-]*:/i.test(n)||n.startsWith(`//`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return n}if(n.startsWith(`/`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return!r&&!n.startsWith(`/model?`)&&!n.startsWith(`/data/`)?a(n.slice(1))??n:n}return Jr(e,t,n)}function Yr(e){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0}function Xr(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return{format:typeof t.format==`string`?t.format:``,meshes:Yr(t.meshes),vertices:Yr(t.vertices),triangles:Yr(t.triangles),materials:Yr(t.materials),animations:Yr(t.animations),width:Yr(t.width),height:Yr(t.height),depth:Yr(t.depth)}}async function Zr(e,t){try{let n=await fetch(`${Gr(e)}/modelinfo?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?Xr(await n.json()):null}catch{return null}}async function Qr(e){try{return await Zr(await ae(),e)}catch{return null}}function $r(e){let t=new Set;e.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let r=n.material;Array.isArray(r)?r.forEach(e=>t.add(e)):r&&t.add(r)});for(let e of t){for(let t of Object.values(e)){let e=t;e&&typeof e==`object`&&e.isTexture&&e.dispose()}e.dispose()}}function ei(e,t=!1){return new e.MeshStandardMaterial({color:t?0xffffff:0xaab8c8,metalness:.22,roughness:.58,vertexColors:t,side:e.DoubleSide})}async function ti(e,t,n,r,i,a){switch(t){case`.glb`:case`.gltf`:case`.vrm`:case`.blend`:{let{GLTFLoader:e}=await V(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-v4XYzPRC.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]));return(await new e(n).loadAsync(a)).scene}case`.obj`:{let{OBJLoader:e}=await V(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-B7gxoXGs.js`);return{OBJLoader:e}},__vite__mapDeps([3,1])),t=new e(n),o=`${Me(i).replace(/\.[^.]+$/,``)}.mtl`;try{let{MTLLoader:e}=await V(async()=>{let{MTLLoader:e}=await import(`./MTLLoader-CBDCDgQy.js`);return{MTLLoader:e}},__vite__mapDeps([4,1])),a=await new e(n).loadAsync(Jr(r,i,o));a.preload(),t.setMaterials(a)}catch{}return await t.loadAsync(a)}case`.stl`:{let{STLLoader:t}=await V(async()=>{let{STLLoader:e}=await import(`./STLLoader-VJGOcLBr.js`);return{STLLoader:e}},__vite__mapDeps([5,1])),r=await new t(n).loadAsync(a);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,ei(e))}case`.ply`:{let{PLYLoader:t}=await V(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-BTS0g1S2.js`);return{PLYLoader:e}},__vite__mapDeps([6,1])),r=await new t(n).loadAsync(a);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,ei(e,!!r.attributes.color))}case`.fbx`:{let{FBXLoader:e}=await V(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-G-o_fFED.js`);return{FBXLoader:e}},__vite__mapDeps([7,1,8]));return await new e(n).loadAsync(a)}case`.dae`:{let{ColladaLoader:e}=await V(async()=>{let{ColladaLoader:e}=await import(`./ColladaLoader-By3vzv8R.js`);return{ColladaLoader:e}},__vite__mapDeps([9,1])),t=await new e(n).loadAsync(a);if(!t?.scene)throw Error(`The COLLADA file has no scene`);return t.scene}case`.3ds`:{let{TDSLoader:e}=await V(async()=>{let{TDSLoader:e}=await import(`./TDSLoader-tFEim--C.js`);return{TDSLoader:e}},__vite__mapDeps([10,1]));return await new e(n).loadAsync(a)}case`.3mf`:{let{ThreeMFLoader:e}=await V(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-CkrcvV_q.js`);return{ThreeMFLoader:e}},__vite__mapDeps([11,1,8,2]));return await new e(n).loadAsync(a)}case`.amf`:{let{AMFLoader:e}=await V(async()=>{let{AMFLoader:e}=await import(`./AMFLoader-DqfIET-h.js`);return{AMFLoader:e}},__vite__mapDeps([12,1,8]));return await new e(n).loadAsync(a)}case`.usdz`:{let{USDLoader:e}=await V(async()=>{let{USDLoader:e}=await import(`./USDLoader-CmmrNTtH.js`);return{USDLoader:e}},__vite__mapDeps([13,1,8]));return await new e(n).loadAsync(a)}default:throw Error(`No 3D loader for ${t||`this format`}`)}}function ni(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e))}function ri(e){return(e>=100?e.toFixed(0):e>=1?e.toFixed(3):e.toPrecision(2)).replace(/\.?0+(?=$|e)/,``)}function ii(e){let t=[];return e.format&&t.push(e.format.toUpperCase()),e.triangles>0?t.push(`${ni(e.triangles)} tris`):e.vertices>0&&t.push(`${ni(e.vertices)} verts`),e.meshes===1?t.push(`1 mesh`):e.meshes>1&&t.push(`${e.meshes} meshes`),e.materials>0&&t.push(`${e.materials} mat${e.materials===1?``:`s`}`),(e.width>0||e.height>0||e.depth>0)&&t.push(`${ri(e.width)} × ${ri(e.height)} × ${ri(e.depth)}`),t}function ai({path:e,poster:t,version:n=0,className:r}){let i=Ae(e)===`.blend`,a=(0,G.useRef)(null),o=(0,G.useRef)(null),c=(0,G.useRef)(null),[l,u]=(0,G.useState)(!1),[d,f]=(0,G.useState)(!1),[p,m]=(0,G.useState)(null);(0,G.useEffect)(()=>{let t=!0;return m(null),Qr(e).then(e=>{t&&m(e)}),()=>{t=!1}},[e,n]),(0,G.useEffect)(()=>{let t=!1,n=!1,r=()=>{};u(!1),f(!1),c.current=null;let s=()=>{t||(c.current=null,u(!1),f(!0))};return(async()=>{try{let l=await ae(),d=Kr(l,e,i?`glb`:void 0);if(t)return;let f=a.current,p=o.current;if(!f||!p)return;let m=await V(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),{OrbitControls:h}=await V(async()=>{let{OrbitControls:e}=await import(`./OrbitControls-n0dh6gXg.js`);return{OrbitControls:e}},__vite__mapDeps([15,1]));if(t)return;let g;try{g=new m.WebGLRenderer({canvas:p,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{s();return}g.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),g.outputColorSpace=m.SRGBColorSpace,g.toneMapping=m.ACESFilmicToneMapping,g.toneMappingExposure=1.05,g.setClearColor(0,0),g.setSize(Math.max(1,f.clientWidth),Math.max(1,f.clientHeight),!1);let _=new m.Scene,v=new m.PerspectiveCamera(38,1,.01,1e3),y=new m.HemisphereLight(0xffffff,3489874,1.6),b=new m.DirectionalLight(0xffffff,2.4);b.position.set(4,6,5);let x=new m.DirectionalLight(0xa9c6ff,.9);x.position.set(-5,-2,-4),_.add(y,b,x);let S=new h(v,p);S.enableDamping=!0,S.dampingFactor=.08,S.enablePan=!1,S.rotateSpeed=.85,S.zoomSpeed=.9,S.touches.ONE=m.TOUCH.ROTATE,S.touches.TWO=m.TOUCH.DOLLY_ROTATE;let C=null,w=null,T=0,E=!1,D=!1,O=new m.Vector3(0,0,5),k=()=>{if(T=0,t||n)return;let e=S.update();g.render(_,v),(E||e)&&A()},A=()=>{t||n||T!==0||(T=requestAnimationFrame(k))},j=()=>{E=!0,A()},ee=()=>{E=!1,A()},M=()=>{v.position.copy(O),S.target.set(0,0,0),S.update(),A()},te=e=>{let t=new m.Box3().setFromObject(e);if(t.isEmpty())throw Error(`The model has no visible geometry`);let n=t.getSize(new m.Vector3),r=t.getCenter(new m.Vector3);e.position.sub(r);let i=Math.max(n.length()/2,Math.max(n.x,n.y,n.z)*.5,1e-4),a=Math.max(1,f.clientWidth)/Math.max(1,f.clientHeight),o=m.MathUtils.degToRad(v.fov/2),s=i/Math.sin(o)*(a<1?1/a:1)*1.18;v.aspect=a,v.near=Math.max(s/2e3,i*5e-4,1e-4),v.far=s+i*12,v.updateProjectionMatrix(),O.set(1,.68,1).normalize().multiplyScalar(s),v.position.copy(O),v.lookAt(0,0,0),S.target.set(0,0,0),S.minDistance=i*.05,S.maxDistance=s*12,S.update(),D=!0,A()},ne=()=>{let e=Math.max(1,f.clientWidth),t=Math.max(1,f.clientHeight);g.setSize(e,t,!1),D&&(v.aspect=e/t,v.updateProjectionMatrix(),A())},N=e=>{e.preventDefault(),s(),r()};r=()=>{n||(n=!0,T!==0&&cancelAnimationFrame(T),T=0,w?.disconnect(),w=null,p.removeEventListener(`webglcontextlost`,N),S.removeEventListener(`change`,A),S.removeEventListener(`start`,j),S.removeEventListener(`end`,ee),S.dispose(),C&&=(_.remove(C),$r(C),null),g.dispose())},w=new ResizeObserver(ne),w.observe(f),p.addEventListener(`webglcontextlost`,N),S.addEventListener(`change`,A),S.addEventListener(`start`,j),S.addEventListener(`end`,ee),c.current=M;let P=new m.LoadingManager;P.setURLModifier(t=>Q(l,e,t));let re=await ti(m,Ae(e),P,l,e,d);if(t){$r(re);return}let F=ei(m),ie=!1;if(re.traverse(e=>{if(!e.isMesh)return;let t=e;t.material&&(!Array.isArray(t.material)||t.material.length>0)||(t.material=F,ie=!0)}),ie||F.dispose(),_.add(re),C=re,te(re),t)return;u(!0),A()}catch{r(),s()}})(),()=>{t=!0,c.current=null,r()}},[e,n,i]);let h=(l||i)&&p?ii(p):[];return(0,K.jsxs)(oi,{className:r,onDoubleClick:()=>c.current?.(),ref:a,children:[(0,K.jsx)(`canvas`,{"aria-label":`3D model preview`,ref:o}),!l&&(t?(0,K.jsx)(si,{alt:``,decoding:`async`,draggable:!1,src:t}):(0,K.jsx)(ci,{$failed:d,children:(0,K.jsx)(s,{size:56})})),h.length>0&&(0,K.jsx)(li,{children:h.map(e=>(0,K.jsx)(`span`,{children:e},e))})]})}var oi=u.div`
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
`,si=u.img`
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
`,ci=u.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed:e})=>e?.55:.45};
    pointer-events: none;
`,li=u.div`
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
`,ui=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),di=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),fi=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function pi({info:e,width:t,onWidth:n,onWidthCommit:i,open:s=!0,platform:c,videoAudio:l,videoAutoplay:u,selectionNote:d,emptyNote:f}){let p=o(),m=(0,G.useSyncExternalStore)(ie,N,N)?.previewAudioAutoplay??!1,[g,_]=(0,G.useState)(null),[v,y]=(0,G.useState)(!1),b=c===`windows`||c===`linux`,[x,S]=(0,G.useState)(!1),[T,E]=(0,G.useState)(!1),[D,O]=(0,G.useState)(0),[k,A]=(0,G.useState)(0),[ee,ne]=(0,G.useState)(null),[P,re]=(0,G.useState)(!1),F=(0,G.useRef)(null),ae=(0,G.useRef)(null),ce=(0,G.useRef)(null),le=(0,G.useRef)(null),ue=(0,G.useRef)(n);ue.current=n;let de=(0,G.useRef)(i);de.current=i;let[fe,pe]=(0,G.useState)(()=>{let e=Le(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,G.useEffect)(()=>()=>{ce.current?.frame&&cancelAnimationFrame(ce.current.frame),le.current?.frame&&cancelAnimationFrame(le.current.frame),ce.current=null,le.current=null},[]);let me=s?e?.path??null:null,he=se(me),I=me?be(me)?he:me:null,ge=e?mi(e.name):``,_e=!!e&&!e.isDirectory&&ui.has(ge),ve=!!e&&!e.isDirectory&&di.has(ge),ye=!!e&&!e.isDirectory&&fi.has(ge),xe=!!e&&!e.isDirectory&&Je(e.name)===`model`,Se=!!e&&!e.isDirectory&&ge===`pdf`,Ce=!!e&&!e.isDirectory&&!_e&&!ve&&!ye&&!xe&&!Se,we=ee?.path===I?ee.preview:null,Te=we?.text!=null,Ee=j(_e?I:null,512,e?.modified??0),De=j(ye?I:null,1024,e?.modified??0),Oe=j(xe?I:null,1024,e?.modified??0),ke=oe(_e||ve?I:null,e?.modified??0,ge),Ae=te(Se?I:null,e?.modified??0),je=M(!_e&&!ve&&!ye&&!xe&&!Se&&!Te?I:null,e?.isDirectory??!1,!0),Me=Math.max(40,Math.min(fe-56,160)),{volume:L,changeVolume:Ne,toggleMute:Pe}=br(l,u,ke),Fe=wr(F,L,ke,!!(_e&&ke&&!v&&g!==ke));if((0,G.useEffect)(()=>{_(null),y(!1),S(!1),E(!1),O(0),A(0)},[ke]),(0,G.useEffect)(()=>{_(null),y(!1),re(!1)},[me,l,c]),(0,G.useEffect)(()=>{if(!I||!Ce){ne(null);return}let e=!0;return ne(null),Bn(I).then(t=>{e&&ne({path:I,preview:t})},()=>{e&&ne({path:I,preview:{text:null,truncated:!1,error:p(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[I,Ce]),!e&&!f)return null;let Ie=()=>{n(320),i?.(320)},Re=e=>{let n=ae.current?.getBoundingClientRect().width??t;ce.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Be=e=>{let t=ce.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,ue.current(t.latest))})))},Ve=e=>{let t=ce.current;ce.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,ue.current(t.latest)),t.moved&&de.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},He=e=>{le.current={y:e.clientY,height:fe,latest:fe,applied:fe,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ue=e=>{let t=le.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,pe(t.latest))})))},We=e=>{let t=le.current;le.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,pe(t.latest)),t.moved&&ze(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,K.jsxs)(hi,{$open:s,children:[s&&(0,K.jsx)(gi,{onPointerDown:Re,onPointerMove:Be,onPointerUp:Ve,onDoubleClick:Ie,title:p(`drag_to_resize_double_click_to_reset`)}),(0,K.jsx)(_i,{$open:s,ref:ae,style:{width:s?t:0},children:(0,K.jsxs)(vi,{children:[(0,K.jsx)(r,{size:56}),(0,K.jsx)(`span`,{children:f})]})})]});let Ge=()=>{let e=F.current;if(!e)return;let t=Fe.isPausing()?`play`:sr(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(S(!1),Fe.pause(e)):(t===`replay`&&(e.currentTime=0,A(0)),S(!0),Fe.play(e,()=>{F.current===e&&S(!1)}))};return(0,K.jsxs)(hi,{$open:s,children:[s&&(0,K.jsx)(gi,{onPointerDown:Re,onPointerMove:Be,onPointerUp:Ve,onDoubleClick:Ie,title:p(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(_i,{$open:s,ref:ae,style:{width:s?t:0},children:[(0,K.jsx)(yi,{style:{height:fe},children:_e?ke?v?Ee?(0,K.jsx)(`img`,{alt:``,src:Ee}):(0,K.jsx)(h,{size:64}):g===ke?(0,K.jsx)(Wr,{path:I,poster:Ee,videoAudio:l,videoAutoplay:u},ke):(0,K.jsxs)(kr,{onPointerEnter:()=>E(!0),onPointerLeave:()=>E(!1),children:[(0,K.jsx)(`video`,{autoPlay:u,controls:!1,onClick:Ge,onDurationChange:e=>O(tr(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Fe.handleEnded(t),S(!1),A(tr(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Fe.handleEnded(e.currentTarget),S(!1),b?_(ke):y(!0))},onLoadedMetadata:e=>{O(tr(e.currentTarget.duration)),A(e.currentTarget.currentTime)},onPause:e=>{Fe.handlePause(e.currentTarget),S(!1)},onPlay:e=>{Fe.handlePlay(e.currentTarget),S(!0)},onSeeked:e=>{A(e.currentTarget.currentTime),S(!e.currentTarget.paused&&!Fe.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||A(e.currentTarget.currentTime)},playsInline:!0,poster:Ee??void 0,preload:`metadata`,ref:F,src:ke},ke),(0,K.jsx)(Ar,{$play:!0,$visible:!x,onClick:Ge,title:p(`play`),type:`button`,children:(0,K.jsx)(a,{size:28})}),(0,K.jsxs)(jr,{$visible:T,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(Mr,{children:[(0,K.jsx)(`span`,{children:Dr(k)}),(0,K.jsx)(`span`,{children:Dr(D)})]}),(0,K.jsxs)(Nr,{children:[(0,K.jsx)(ct,{$fill:dt(k,0,D||0),"aria-label":p(`seek`),max:D||0,min:0,onChange:e=>{let t=F.current;if(!t)return;let n=ir(Number(e.target.value),tr(t.duration));t.currentTime=n,A(n)},step:.1,type:`range`,value:Math.min(k,D||0)}),(0,K.jsx)(Ir,{muteLabel:p(`mute`),onToggleMute:Pe,onVolumeChange:Ne,unmuteLabel:p(`unmute`),volume:L,volumeLabel:p(`volume`)})]})]})]}):Ee?(0,K.jsx)(`img`,{alt:``,src:Ee}):(0,K.jsx)(h,{size:64}):ve?ke?(0,K.jsx)(zr,{autoplay:m,src:ke}):(0,K.jsx)(h,{size:64}):xe?I?(0,K.jsx)(ai,{path:I,poster:Oe,version:e.modified},I):(0,K.jsx)(C,{name:w(e.name),size:Me}):ye&&De?(0,K.jsx)(bi,{children:(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:De})}):Se&&Ae&&!P?(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>re(!0),src:Ae}):Se?(0,K.jsx)(h,{size:64}):Ce&&we?.text!=null?(0,K.jsxs)(Si,{children:[(0,K.jsx)(Ci,{children:we.text}),we.truncated&&(0,K.jsx)(wi,{children:p(`showing_the_first_256_kb`)})]}):je?(0,K.jsx)(`img`,{alt:``,height:Me,src:je,width:Me}):e.isDirectory?(0,K.jsx)(r,{size:Me}):(0,K.jsx)(C,{name:w(e.name),size:Me})}),(0,K.jsx)(xi,{onDoubleClick:()=>{pe(210),ze(`yafm.preview.media.height`,210)},onPointerDown:He,onPointerMove:Ue,onPointerUp:We,title:p(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Ti,{children:[(0,K.jsx)(Ei,{title:e.path,children:e.name}),d&&(0,K.jsx)(Di,{children:d}),(0,K.jsx)(Oi,{children:e.fields.map(e=>(0,K.jsxs)($,{children:[(0,K.jsx)(ki,{children:e.label}),(0,K.jsx)(Ai,{title:e.value,children:e.time===void 0?e.value:(0,K.jsx)(tn,{value:e.time})})]},e.label))})]})]})]})}function mi(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var hi=u.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,gi=u.div`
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
`,_i=u.aside`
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
`,vi=u.div`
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
`,yi=u.div`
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
`,bi=u.div`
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
`,xi=u.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Si=u.div`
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
`,Ci=u.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,wi=u.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Ti=u.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Ei=u.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Di=u.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Oi=u.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,$=u.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,ki=u.span`
    color: var(--text-muted);
`,Ai=u.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,ji=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function Mi(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||ji.has(e.slice(t+1).toLowerCase())}function Ni(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}var Pi=`application/x-yafm-paths`,Fi=[Pi,`text/uri-list`];function Ii(e){return e?.types.some(e=>Fi.includes(e.toLowerCase()))??!1}function Li(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Pi);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(zi).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Ri=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function zi(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Ri?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Bi(e){let t=we(e)===`\\`,n=t?e.replace(/\\/g,`/`):e,r=n.split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`);return/^[a-zA-Z]:/.test(n)?`file:///${r}`:t&&n.startsWith(`//`)?`file:${r}`:`file:///${r.replace(/^\/+/,``)}`}function Vi(e,t,n=!0){e.dataTransfer.setData(Pi,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Bi).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function Hi({items:n,clipboardItems:r,clipboardMove:i,visible:a,position:s,currentDirectory:c,onPosition:l,onPositionCommit:u,onAdd:d,onRemove:f,onClear:p,onClose:h,onCopyToClipboard:g,onTransfer:_}){let v=o(),[y,b]=(0,G.useState)(()=>new Set),[x,S]=(0,G.useState)(!1),C=(0,G.useRef)(null),w=(0,G.useRef)(0),T=(0,G.useRef)(null),E=(0,G.useMemo)(()=>n.filter(e=>y.has(e.path)),[n,y]),D=(0,G.useMemo)(()=>r.filter(e=>y.has(e.path)),[r,y]),O=(0,G.useRef)(null);if((0,G.useEffect)(()=>{if(!a)return;let e=(e,t)=>{let n=O.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Ii(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Li(t);n.length!==0&&(t.preventDefault(),d(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[a,d]),(0,G.useEffect)(()=>()=>{w.current!==0&&cancelAnimationFrame(w.current),w.current=0,T.current=null},[]),!a)return null;let k=new Set([...n,...r].map(e=>e.path)),A=k.size>0&&[...k].every(e=>y.has(e)),j=k.size,ee=e=>{b(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},M=()=>{b(A?new Set:k)},te=e=>{C.current={x:e.clientX,y:e.clientY,left:s.x,top:s.y},e.currentTarget.setPointerCapture(e.pointerId),S(!0)},ne=e=>{let t=C.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));T.current={x:n,y:r},w.current===0&&(w.current=requestAnimationFrame(()=>{w.current=0,T.current&&l(T.current)}))},N=e=>{if(C.current){if(C.current=null,w.current!==0&&(cancelAnimationFrame(w.current),w.current=0),T.current){let e=T.current;T.current=null,l(e),u?.(e)}S(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},P=()=>{let e=E.map(e=>e.path);e.length!==0&&(f(e),b(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},re=()=>{let e=E.map(e=>e.path);e.length!==0&&g(e)},F=()=>{let e=new Map;for(let t of E)e.set(t.path,!0);for(let t of D)e.has(t.path)||e.set(t.path,i);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&_(t,c,!0),n.length>0&&_(n,c,!1),b(new Set)},ie=(t,n)=>{let r=y.has(t.path);return(0,K.jsxs)($i,{$checked:r,draggable:!0,onClick:()=>ee(t.path),onDragStart:e=>{Vi(e,r&&y.size>0?[...new Set([...E,...D].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,K.jsx)(ea,{$checked:r,onClick:e=>{e.stopPropagation(),ee(t.path)},type:`button`,children:r&&(0,K.jsx)(e,{size:8})}),(0,K.jsx)(et,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,K.jsxs)(ta,{children:[(0,K.jsx)(na,{children:t.name}),(0,K.jsx)(ra,{children:Se(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},ae=e=>{Ii(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,K.jsxs)(Ui,{$dragging:x,"data-tray":`true`,ref:O,style:{left:s.x,top:s.y},onDragEnter:ae,onDragOver:ae,onDrop:e=>{let{paths:t}=Li(e);t.length>0&&(e.preventDefault(),d(t))},children:[(0,K.jsxs)(Wi,{onPointerDown:te,onPointerMove:ne,onPointerUp:N,children:[(0,K.jsxs)(Gi,{children:[(0,K.jsx)(m,{size:12}),v(`tray`),(0,K.jsx)(Gt,{filled:!0,padding:`0 5px`,tone:`count`,children:j})]}),(0,K.jsxs)(Ki,{onPointerDown:e=>e.stopPropagation(),children:[(0,K.jsx)(qi,{onClick:M,title:v(A?`select_none`:`select_all`),type:`button`,children:v(A?`none`:`all`)}),(0,K.jsx)(qi,{onClick:p,title:v(`remove_everything_from_the_tray`),type:`button`,children:v(`clear`)}),(0,K.jsx)(Ji,{onClick:h,title:v(`hide_the_tray`),type:`button`,children:(0,K.jsx)(t,{size:10})})]})]}),(0,K.jsxs)(Yi,{children:[(0,K.jsxs)(Zi,{children:[v(`in_this_app`),(0,K.jsx)(Gt,{filled:!0,padding:`0 5px`,tone:`count`,children:n.length})]}),n.length===0&&(0,K.jsx)(Xi,{children:v(`drag_files_or_folders_here`)}),n.map(e=>ie(e,!0)),r.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(Zi,{$clipboard:!0,children:[v(`clipboard`),(0,K.jsx)(Gt,{filled:!0,padding:`0 5px`,tone:`count`,children:r.length}),i&&(0,K.jsx)(Qi,{children:v(`cut`)})]}),r.map(e=>ie(e,i))]})]}),(0,K.jsxs)(ia,{children:[(0,K.jsx)(aa,{$plain:!0,disabled:E.length===0,onClick:re,title:v(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:v(`to_clipboard`)}),(0,K.jsx)(aa,{disabled:y.size===0||!c,onClick:F,type:`button`,children:v(`move_here`)}),(0,K.jsx)(aa,{$danger:!0,disabled:E.length===0,onClick:P,type:`button`,children:v(`remove`)})]})]})}var Ui=u.div`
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
`,Wi=u.div`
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
`,Gi=u.span`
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
`,Ki=u.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,qi=u.button`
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
`,Ji=u.button`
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
`,Yi=u.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Xi=u.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Zi=u.div`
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
`,Qi=u.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,$i=u.div`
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
`,ea=u.button`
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
`,ta=u.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,na=u.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ra=u.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ia=u.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,aa=u.button`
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
`,oa=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function sa(e,t){return Re(e,t)}function ca(e,t){return!!e&&(t===`modified`||t===`created`)}function la(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function ua(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:oa.compare(String(t),String(r));return i?-a:a}function da(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function fa(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function pa(e){return{labels:e.labels,fields:fa(e)}}function ma(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function ha(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!sa(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(ca(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=la(t,o,n.sort));s.sort((t,r)=>ua(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function ga(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!sa(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(ca(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=la(t,r,i.sort)}for(let e of l)d[e]=la(t,e,i.sort);l.sort((e,t)=>ua(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];ua(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function _a(e,t){return e.isDirectory?Ye(t,e.fullPath,e.name):e.name}function va(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return ya(a,e,0,e.length,t,n,r,i),a}function ya(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?Ye(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Qe(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function ba(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=_a(e[r],t);return n}function xa(e,t,n,r,i){for(let a=n;a<r;a++)e.push(_a(t[a],i))}var Sa=1500,Ca=null,wa=!1,Ta=1,Ea=new Map;function Da(){return!wa&&typeof Worker<`u`}function Oa(){wa=!0;let e=Ca;if(Ca=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...Ea.values()];Ea.clear();for(let e of t)e.onFailed()}function ka(){if(Ca)return Ca;if(wa||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-C9flG6rK.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=Ea.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(Ea.delete(t.client),n.onFailed()))},e.onerror=()=>Oa(),e.onmessageerror=()=>Oa(),Ca=e,e}catch{return wa=!0,null}}function Aa(e,t){if(!ka())return null;let n=Ta++;Ea.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{Ca?.postMessage(e)}catch{Oa()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,Ea.delete(n),Ca)){let e={type:`dispose`,client:n};try{Ca.postMessage(e)}catch{}}}}}var ja=200,Ma=3e3,Na=new Set,Pa={},Fa=`yafm.columnWidths`,Ia=64,La=720,Ra=160,za=30;function Ba(e,t){return`${e} ${t}`}function Va(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function Ha(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=Va(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function Ua({listing:t,loading:n,error:r,find:i=Ie,view:a,showImages:s,imageStripHeight:c=190,onImageStripHeight:l,onSort:u,onSetTags:d,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:h,showCheckboxes:g=!0,openOnSingleClick:_=!1,shortcuts:v=E(),enableShortcuts:y=!0,refreshToken:b=0,onRefresh:S,onRename:C,onClipboardChanged:w,cutPaths:A=Na,onTransfer:j,onAddToTray:ee,platform:M,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:N,onExtractArchive:re,onExtractArchiveEntries:ie,onOpenAsArchive:ae,onAddToStartMenu:oe,onPaste:se,confirmDelete:ce=!1,previewVideoAudio:be=!1,previewVideoAutoplay:xe=!0,showDetails:Se=!0,onPreviewInfo:Ce,onActivate:we,groupOf:Ee,onGridScroll:De,gridFooter:Ae,allowBackgroundMenu:je=!0,readOnly:L=!1,onSelectionChange:Re,onSelectionCountChange:Ve,selectionMenuRequest:Je,selectionMenuId:Ye,singleSelect:R=!1,pendingRename:et=null,pendingRenameToken:nt=0,selectMatchesToken:rt=0,selectRequest:it=null,onLoadMore:at,onLoadRest:ot,onEnsureComplete:st,busyPaths:z=Pa}){let B=o(),ct=tt(),lt=(0,G.useRef)(null),ut=(0,G.useRef)(null),dt=(0,G.useRef)(null),ft=(0,G.useRef)(0),gt=(0,G.useRef)(null),V=(0,G.useRef)(null),yt=(0,G.useRef)(0),St=(0,G.useRef)(null),[wt,Tt]=(0,G.useState)(()=>({top:0,height:640,path:t?.path??``})),Et=(0,G.useCallback)(()=>{yt.current!==0&&(cancelAnimationFrame(yt.current),yt.current=0),St.current=null},[]),H=(0,G.useRef)(null),kt=(0,G.useRef)(t?.path??``);kt.current=t?.path??``;let At=(0,G.useRef)(!1),jt=(0,G.useRef)(!1),Ft=(0,G.useRef)(null),Lt=(0,G.useRef)(null),[Bt,Vt]=(0,G.useState)(null),Ht=Ct(c,l),[Ut,Wt]=(0,G.useState)(ja),[U,W]=(0,G.useState)(()=>new Set),[Gt,Kt]=(0,G.useState)(()=>Be(Fa)??{}),qt=(0,G.useRef)(U),Yt=(0,G.useRef)([]);qt.current=U,(0,G.useEffect)(()=>Re?.([...U]),[U,Re]),(0,G.useEffect)(()=>Ve?.(U.size),[U,Ve]),(0,G.useEffect)(()=>{let e=Je;if(!e||e.token===Qt.current)return;Qt.current=e.token;let t=[...qt.current].filter(e=>!Jt(z,e));t.length!==0&&(Zt({x:e.x,y:e.y,paths:t,background:!1}),I().then(gn,()=>gn(!1)))},[z,Je]);let[Xt,Zt]=(0,G.useState)(null),Qt=(0,G.useRef)(0),[$t,en]=(0,G.useState)(null),[tn,nn]=(0,G.useState)(null),[q,rn]=(0,G.useState)(null),[an,on]=(0,G.useState)(null),sn=(0,G.useRef)(an);sn.current=an;let ln=(0,G.useRef)(0),un=(0,G.useRef)(we);un.current=we;let[dn,fn]=(0,G.useState)(()=>{let e=Le(`yafm.preview.width`,320);return e>=220?e:320}),pn=(0,G.useCallback)(e=>{fn(e)},[]),mn=(0,G.useCallback)(e=>{ze(`yafm.preview.width`,e)},[]),[hn,gn]=(0,G.useState)(!1),_n=(0,G.useCallback)((e,t)=>{let n=[...qt.current];n.length!==0&&(Zt({x:e,y:t,paths:n,background:!1}),I().then(gn,()=>gn(!1)))},[]);(0,G.useEffect)(()=>{if(Ye)return Ue(Ye,U.size>0?_n:null),()=>Ue(Ye,null)},[Ye,U,_n]),(0,G.useEffect)(()=>{W(new Set),on(null),Zt(null),H.current=null},[t?.path]),(0,G.useEffect)(()=>{W(new Set),on(null),H.current=null},[b]);let vn=i.query.length>0,yn=(0,G.useMemo)(()=>mt.filter(e=>a.columns?.includes(e.id)),[a.columns]),xn=a.columns?.includes(`linkTarget`)??!1,Sn=(0,G.useCallback)(e=>Math.min(La,Math.max(Ia,Gt[e.id]??e.width)),[Gt]),Cn=(0,G.useMemo)(()=>`minmax(160px, 1fr) ${yn.map(e=>`${Sn(e)}px`).join(` `)}`.trim(),[yn,Sn]),wn=(0,G.useRef)(null),Tn=(0,G.useRef)(null),En=()=>Math.floor(Tn.current?.getBoundingClientRect().width??Ra),Dn=e=>{let t=yn[0];t&&(e.preventDefault(),e.stopPropagation(),wn.current={left:{id:t.id,start:Sn(t)},startX:e.clientX,nameStart:En()})},kn=(e,t)=>{let n=yn[t],r=yn[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),wn.current={left:{id:n.id,start:Sn(n)},right:{id:r.id,start:Sn(r)},startX:e.clientX,nameStart:0})},An=e=>Kt(t=>{let n={...t};return delete n[e],Fe(Fa,n),n});(0,G.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=wn.current;if(!n)return;let r=t-n.startX;Kt(e=>{if(!n.right){let t=Math.max(0,n.nameStart-Ra),i=Math.min(Math.min(La,n.left.start+t),Math.max(Ia,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(La,Math.max(Ia,n.left.start+r)),a=Math.min(Math.min(La,t-Ia),Math.max(Math.max(Ia,t-La),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{wn.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{wn.current&&(e!==0&&(cancelAnimationFrame(e),n()),wn.current=null,Kt(e=>(Fe(Fa,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,G.useEffect)(()=>{let e=()=>Kt(()=>(Fe(Fa,{}),{}));return window.addEventListener(_t,e),()=>window.removeEventListener(_t,e)},[]);let jn=(0,G.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Mn=i?.mode??`dim`,Nn=(0,G.useDeferredValue)(jn),Pn=(0,G.useMemo)(()=>({searching:vn,query:Nn,mode:Mn,sort:a.sort,descending:a.sortDescending,ordered:t?.ordered??!1}),[vn,Nn,Mn,a.sort,a.sortDescending,t?.ordered]),Fn=(0,G.useMemo)(()=>da(Pn),[Pn]),[In,Ln]=(0,G.useState)(!1),[Rn,zn]=(0,G.useState)(null),Bn=(0,G.useRef)(null),Vn=(0,G.useRef)(0),Hn=(0,G.useRef)(``),Un=(0,G.useRef)(null),Wn=(0,G.useRef)(0),Gn=(0,G.useRef)(null),J=(t?.entries.length??0)>1500&&!In&&Da(),Y=(0,G.useMemo)(()=>{if(!t)return null;let e=a.sort===`type`,n=[t.path,t.signature,t.tags,t.folderSizes,t.counts,ct,B],r=Gn.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=t.entries.length&&(r.entries.length===0||r.entries[0]===t.entries[0]&&r.entries[r.entries.length-1]===t.entries[r.entries.length-1]);if(r&&o&&(!e||r.types))return t.entries.length>r.entries.length&&ya(r.data,t.entries,r.entries.length,t.entries.length,t,ct,B,r.types),r.entries=t.entries,{data:r.data,generation:r.generation,count:t.entries.length,types:r.types};let s=e||(r?.types??!1),c=va(t.entries,t,ct,B,s),l=++Wn.current;return Gn.current={shape:n,entries:t.entries,data:c,generation:l,types:s},{data:c,generation:l,count:t.entries.length,types:s}},[t?.entries,t?.path,t?.signature,t?.tags,t?.folderSizes,t?.counts,a.sort===`type`,ct,B]),Kn=(0,G.useRef)(Y);Kn.current=Y,(0,G.useEffect)(()=>{if(!J||Bn.current)return;let e=Aa(e=>{e.generation===Kn.current?.generation&&e.request===Vn.current&&zn({...e,specKey:Hn.current})},()=>Ln(!0));e?(Bn.current=e,Un.current=null,zn(null)):Ln(!0)},[J]),(0,G.useEffect)(()=>{let e=Bn.current;if(!J||!e||!Y)return;let t=Un.current;!t||t.generation!==Y.generation?(e.snapshot(Y.generation,pa(Y.data)),Un.current={generation:Y.generation,length:Y.count}):t.length<Y.count?(e.append(Y.generation,ma(Y.data,t.length,Y.count)),Un.current={generation:Y.generation,length:Y.count}):t.length>Y.count&&(e.snapshot(Y.generation,pa(Y.data)),Un.current={generation:Y.generation,length:Y.count})},[J,Y?.generation,Y?.count]),(0,G.useEffect)(()=>{let e=Bn.current;if(!J||!e||!Y)return;let t=++Vn.current;Hn.current=Fn,e.query(Y.generation,t,Pn)},[J,Y?.generation,Y?.count,Pn,Fn]),(0,G.useEffect)(()=>()=>{Bn.current?.dispose(),Bn.current=null,Un.current=null},[]);let qn=(0,G.useRef)(null),Jn=(0,G.useMemo)(()=>{if(!Y||J)return null;let e=qn.current,t=Y.data;if(e&&e.generation===Y.generation&&e.specKey===Fn&&e.matched.length<=Y.count){if(e.matched.length<Y.count){let n=ga(t.labels,t,e,e.matched.length,Pn);return qn.current={generation:Y.generation,specKey:Fn,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=ha(t.labels,t,Pn);return qn.current={generation:Y.generation,specKey:Fn,order:n.order,matched:n.matched},n},[Y,J,Pn,Fn]),Yn=J&&!(Rn&&Y&&Rn.generation===Y.generation&&Rn.specKey===Fn&&Rn.matched.length===Y.count),Xn=(0,G.useRef)(null),Zn=(0,G.useRef)(!1),X=(0,G.useMemo)(()=>{if(!t||!Y)return Zn.current=!1,[];let e=Rn,n=J&&e!==null&&e.generation===Y.generation&&e.specKey===Fn&&e.matched.length===Y.count,r=[t.path,t.signature,t.tags,t.git,t.repositories,ct,A,Pn.searching,Pn.query],i=Xn.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(J&&!n){let e=i!==null&&a&&i.path===t.path&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries===t.entries||i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]);return Zn.current=!e,e&&i?i.rows:[]}let o=J?e===null?null:{order:e.order,matched:e.matched}:Jn;if(!o)return Zn.current=!1,[];Zn.current=!1;let s=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=t.repositories?new Set(t.repositories):null,l=(e,n)=>{let r=e.isDirectory?Ze(ct,e.fullPath):void 0,i=r?.name||e.name;return{key:Ba(t.path,n),entry:e,place:r,label:i,ranges:Pn.searching&&o.matched[n]===1?He(i,Pn.query):null,tags:t.tags[e.name]??[],git:s?.get(e.name.toLowerCase())??null,repository:e.isDirectory&&(c?.has(e.name)??!1),cut:A.has(e.fullPath)}},u=i!==null&&a&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(t.entries.length),f=[];for(let e=0;e<o.order.length;e++){let n=o.order[e],r=t.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return Xn.current={shape:r,entries:t.entries,path:t.path,byIndex:d,rows:f},f},[t?.entries,t?.tags,t?.path,t?.signature,t?.git,t?.repositories,ct,A,Pn,Fn,Y,J,Rn,Jn]),Qn=Zn.current,$n=n&&!t||Qn;Yt.current=X,(0,G.useEffect)(()=>{if(!F()||!t||n||t.entries.length>0&&X.length===0)return;let e=!1,r=requestAnimationFrame(()=>{e||P(t.path,X.length,t.total)});return()=>{e=!0,cancelAnimationFrame(r)}},[t?.path,t?.entries,t?.entries.length,t?.total,n,X.length]),(0,G.useEffect)(()=>{rt!==0&&W(new Set(Yt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[rt]);let er=Math.max(40,a.iconSize+20),tr=(at!==void 0||ot!==void 0)&&!vn,nr=t?.total,rr=typeof nr==`number`&&Number.isFinite(nr)?Math.max(0,Math.floor(nr)):0,ir=tr?Math.max(X.length,rr):X.length,ar=t?.path??``,or=wt.path===ar?wt.top:0,sr=Math.max(0,ir*er+za-Math.max(1,wt.height)),cr=Ha(or,wt.height,er,ir,X.length,za),lr=cr.start,ur=cr.end,dr=cr.loadedEnd,fr=(0,G.useMemo)(()=>X.slice(Math.min(lr,X.length),dr),[X,lr,dr]),pr=cr.pending;(0,G.useEffect)(()=>{Yn||X.length===0||ir<=X.length||(lr>=X.length?ot?ot():at?.():ur>=X.length&&at?.())},[at,ot,X.length,ir,lr,ur,Yn]),(0,G.useEffect)(()=>{Et();let e=V.current;if(!e||a.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Tt({top:0,height:e.clientHeight,path:kt.current});let t=()=>Tt(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode,Et]),(0,G.useLayoutEffect)(()=>{let e=wt.path!==ar,t=e?0:Math.min(Math.max(0,wt.top),sr);(e||t!==wt.top)&&(Et(),Tt(e=>{let t=e.path===ar?Math.min(Math.max(0,e.top),sr):0;return e.path===ar&&e.top===t?e:{...e,top:t,path:ar}}));let n=V.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>sr+1&&n.scrollTo({top:sr,behavior:`instant`}))},[ar,wt.path,wt.top,sr,Et]),(0,G.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=X.findIndex(e=>e.entry.fullPath===i.currentPath),t=V.current;if(e<0||!t)return;let n=e*er;(n<t.scrollTop||n+er>t.scrollTop+t.clientHeight)&&ht(t,Math.max(0,n-t.clientHeight/2))}else lt.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,X,er]);let[mr,hr]=(0,G.useState)({section:0,line:0}),[gr,_r]=(0,G.useState)({columns:0,header:44,gap:10,margin:22}),vr=(0,G.useRef)(null),yr=a.mode===`grid`,br=(0,G.useMemo)(()=>{if(!yr)return[];if(!Ee)return Ke(X,qe,e=>e.entry);let e=[];for(let t of X){let n=Ee(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[X,yr,Ee]);(0,G.useLayoutEffect)(()=>{let e=Ft.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:gr.margin;_r(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,xr]=(0,G.useState)(0);(0,G.useEffect)(()=>{let e=Ft.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>xr(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let Z=(0,G.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,gr.columns),{header:n,gap:r,margin:i}=gr,o=0;return{items:br.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===br.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[br,gr,a.gridSize]),Sr=(0,G.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Z;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(mr.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(mr.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[Z,mr]),Cr=(0,G.useRef)(null);(0,G.useLayoutEffect)(()=>{let e=Ft.current,t=vr.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=ao(Z,Math.max(0,r-e.clientHeight/2));hr(e=>e.section===i.section&&e.line===i.line?e:i)},[Z.columns,Z.tile,Z.header,Z.gap,Z.margin]),(0,G.useLayoutEffect)(()=>{let e=Cr.current,t=Ft.current,n=vr.current;if(Cr.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[mr]);let wr=(0,G.useRef)(0),Tr=(0,G.useCallback)(e=>{wr.current===0&&(wr.current=requestAnimationFrame(()=>{wr.current=0;let t=vr.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=Sr;if(r<a-2||r+i*1.5>a+o){let e=ao(Z,Math.max(0,r-i));hr(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&at?.()}))},[Z,Sr,at]);(0,G.useEffect)(()=>()=>{Et(),wr.current!==0&&cancelAnimationFrame(wr.current)},[Et]);let Er=(0,G.useCallback)(e=>{for(let t=0;t<Z.items.length;t++){let n=Z.items[t].section.items.findIndex(t=>Pe(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Z.columns),i=Z.items[t].start+(r>0?Z.header+r*(Z.tile+Z.gap):0);return Cr.current={top:i},hr({section:t,line:r}),!0}return!1},[Z]),Dr=(0,G.useCallback)(e=>{let t=e.filter(e=>X.some(t=>Pe(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=X.findIndex(e=>Pe(e.entry.fullPath,n));return W(new Set(t)),H.current=n,a.mode===`list`&&V.current&&r>=0?V.current.scrollTo({top:Math.max(0,r*er-V.current.clientHeight/2),behavior:`instant`}):Er(n),!0},[X,er,a.mode,Er]);(0,G.useEffect)(()=>{let e=ut.current;e&&e.length!==0&&Dr(e)&&(ut.current=null)},[Dr]);let Or=(0,G.useRef)(0);(0,G.useEffect)(()=>{it&&Pe(it.directory,t?.path??``)&&it.token!==Or.current&&Dr(it.paths)&&(Or.current=it.token)},[it,t?.path,Dr]),(0,G.useEffect)(()=>{Cr.current=null,hr({section:0,line:0}),Ft.current&&Ft.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,G.useEffect)(()=>{mr.section<br.length||(Cr.current=null,hr({section:0,line:0}),Ft.current&&Ft.current.scrollTo({top:0,behavior:`instant`}))},[br.length,mr.section]),(0,G.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&Er(i.currentPath)},[i.currentPath,Er,a.mode]);let kr=(0,G.useMemo)(()=>X.some(e=>!e.entry.isDirectory&&We(e.entry.name)),[X]),Ar=xt(s&&a.mode===`list`&&kr),jr=(0,G.useMemo)(()=>s||Ar.mounted?X.filter(e=>!e.entry.isDirectory&&We(e.entry.name)):[],[X,s,Ar.mounted]),Mr=jr.length,Nr=(0,G.useMemo)(()=>jr.map(e=>e.entry.fullPath),[jr]),Pr=(0,G.useMemo)(()=>jr.slice(0,Ut),[jr,Ut]),Fr=(0,G.useMemo)(()=>s||Ar.mounted?Ke(Pr,Ge,e=>e.entry):[],[Pr,s,Ar.mounted]),Ir=(0,G.useMemo)(()=>Fr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Fr]),Lr=Nr.filter(e=>U.has(e)).length,Rr=Nr.length>0&&Lr===Nr.length,zr=Lr>0&&!Rr;(0,G.useEffect)(()=>{Wt(ja),dt.current=null,window.clearTimeout(ft.current)},[t?.path]),(0,G.useEffect)(()=>{s&&a.mode===`list`||(At.current=!1)},[s,a.mode]);let Br=(0,G.useMemo)(()=>X.map(e=>e.entry.fullPath),[X]),Vr=(0,G.useMemo)(()=>yr?br.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Br,[Br,yr,br]),Hr=(0,G.useMemo)(()=>[...new Set(Br)],[Br]),Ur=Hr.length>0&&Hr.every(e=>U.has(e)),Wr=U.size>0&&!Ur,Gr=!st||vn||(t?.entries.length??0)>=(t?.total??0),Kr=e=>{if(R)return;if(!Gr){dt.current=e,st?.(),window.clearTimeout(ft.current),ft.current=window.setTimeout(()=>{dt.current&&(dt.current=null,W(new Set(Yt.current.map(e=>e.entry.fullPath))))},Ma);return}let t=e===`rows`?Br:Nr;window.clearTimeout(ft.current),dt.current=null,W(new Set(t)),H.current=t[0]??null};(0,G.useEffect)(()=>{let e=dt.current;if(!e||!Gr)return;window.clearTimeout(ft.current),dt.current=null;let t=e===`rows`?X.map(e=>e.entry.fullPath):Nr;W(new Set(t)),H.current=t[0]??null},[Nr,X,Gr]);let qr=()=>{R||(Ur?ei():Kr(`rows`))},Jr=(0,G.useCallback)((e,t)=>{R||e.length===0||(W(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(H.current=e[0]??null))},[R]),Q=t?.path??``,Yr=t?.archive?.isArchive===!0,Xr=(0,G.useCallback)((e,t)=>{if(R){H.current=t,W(new Set([t]));return}let n=e.ctrlKey||e.metaKey;W(r=>{if(e.shiftKey&&H.current!==null){let e=Br.indexOf(H.current),i=Br.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Br[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),H.current=t,e}return H.current=t,new Set([t])})},[Br,R]),Zr=(0,G.useCallback)((e,t)=>{jt.current=!1,Xr(e,t)},[Xr]),Qr=(0,G.useCallback)((e,t)=>{jt.current=!0,Xr(e,t)},[Xr]),$r=(0,G.useCallback)(e=>{R?(H.current=e,W(new Set([e]))):(H.current=e,W(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[R]),ei=(0,G.useCallback)(()=>{H.current=null,jt.current=!1,dt.current=null,window.clearTimeout(ft.current),W(new Set)},[]);(0,G.useEffect)(()=>{if(nt===0||!et||ln.current===nt||!t?.entries.some(e=>e.fullPath===et))return;ln.current=nt,H.current=et,W(new Set([et])),on({path:et,value:Me(et)});let e=X.findIndex(e=>e.entry.fullPath===et),n=V.current;if(!(e<0||!n)){if(a.mode===`list`){let t=e*er;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(et)}"]`)?.scrollIntoView({block:`nearest`})})}},[V,t,et,nt,er,X,a.mode]),(0,G.useEffect)(()=>{if(!an)return;let e=X.findIndex(e=>e.entry.fullPath===an.path),t=V.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*er;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(an.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[V,an,er,X,a.mode]);let ti=(0,G.useCallback)(()=>Zt(null),[]),ni=(0,G.useCallback)((e,t)=>{Jt(z,e.fullPath)||(e.isDirectory?f(e.fullPath,D(t)):p?.(e.fullPath,D(t)))},[z,f,p]),ri=(0,G.useCallback)((e,t,n)=>{Jt(z,e.fullPath)||Vt({entry:e,x:t,y:n})},[z]),ii=(0,G.useRef)(null),ai=(0,G.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=U.has(n)?[...U]:[n];r.some(e=>Jt(z,e))?e.preventDefault():Vi(e,r)},[z,U]),oi=(0,G.useCallback)(e=>{if(!Ii(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);ii.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),si=(0,G.useCallback)(e=>{if(L)return;let{paths:t,move:n}=Li(e),r=ii.current??Q;ii.current=null,t.length!==0&&j&&(e.preventDefault(),j(t,r,!e.ctrlKey&&n))},[Q,j,L]),ci=(0,G.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),L&&!Yr||Jt(z,t??Q)||!t&&!je||t&&Jt(z,t))return;let n=qt.current;t&&!n.has(t)&&W(new Set([t])),t&&(H.current=t);let r=t?n.has(t)?[...n]:[t]:[];Zt({x:e.clientX,y:e.clientY,paths:r,background:!t}),I().then(gn,()=>gn(!1))},[je,Yr,z,Q,L]),li=(0,G.useCallback)(()=>S?.(),[S]),ui=(e,t)=>{H.current=e,W(new Set([e])),t&&on({path:e,value:Me(e)}),li()},di=$t&&(0,K.jsx)(cn,{initialDirectory:Q,initialName:$t.name,onCancel:()=>en(null),onCompress:async e=>{let t=await ge($t.paths,e);return t.cancelled?!0:!t.ok||!t.path?(he(t.error??B(`could_not_create_the_archive`)),!1):(ui(t.path,!1),!0)}}),fi=tn&&(0,K.jsx)(bn,{confirmLabel:B(`git_commit`),initial:``,onCancel:()=>nn(null),onConfirm:e=>{let t=tn;nn(null),Xe(Q,e,t).then(e=>{e.ok?li():he(e.message??B(`git_operation_failed`))})},title:B(`git_commit_message`)}),mi=async(e,t=!1)=>{let n=e.filter(e=>!Jt(z,e));if(n.length===0)return;let r=t;if(e.some(ke)){let t=[];for(let n of e)if(!ke(n))t.push(n);else{if(Yt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){he(B(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await O(n))}catch(e){he(e instanceof Error?e.message:B(`the_file_could_not_be_copied`));return}}n=t,r=!1}await pe(n,r)&&(gn(!0),w?.())},hi=async e=>{if(!e||Jt(z,e))return;let t=await _e(e);t.cancelled||(t.ok?(ut.current=t.created,li(),se?.()):he(B(`nothing_on_the_clipboard_could_be_pasted_here`)))},gi=async(e,t=!1)=>{if(!Q)return;let n=e===null?await fe(Q,t):await ye(Q,e);!n.ok||n.path===null?he(n.error??B(`could_not_create_the_item`)):(H.current=n.path,W(new Set([n.path])),on({path:n.path,value:Me(n.path)}),li())},_i=e=>{Jt(z,e.fullPath)||(W(new Set([e.fullPath])),H.current=e.fullPath,on({path:e.fullPath,value:e.name}))},vi=(0,G.useCallback)(e=>on(t=>t&&{...t,value:e}),[]),yi=(0,G.useCallback)(()=>on(null),[]),bi=(0,G.useCallback)(async()=>{let e=sn.current;if(on(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Yt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Jt(z,e.path))return;let r=await ue(e.path,t);r.ok?(ei(),r.path&&C?.(e.path,r.path),li(),window.setTimeout(()=>li(),250)):he(r.error??B(`could_not_rename_the_entry`))},[z,ei,C,li,B]),xi=async(e,t=!1)=>{let n=e.filter(e=>!Jt(z,e));if(n.length===0||(t||ce)&&!await Si(n,t))return;let r=t,i=await me(n,r);if(!i.ok&&i.needsPermanent){if(!await Si(n,!0))return;r=!0,i=await me(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Ci(n,r,i.running??[],!1))return;i=await me(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Ci(n,r,i.running??[],!0);else if(i.ok)ei(),li();else{if(i.cancelled){li();return}he(i.error??B(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Si=(0,G.useCallback)((e,t)=>new Promise(n=>rn({paths:e,permanent:t,resolve:n})),[]),Ci=(0,G.useCallback)((e,t,n,r)=>new Promise(i=>rn({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),wi=(0,G.useCallback)(e=>{rn(t=>(t?.resolve(e),null))},[]),Ti=(0,G.useCallback)(()=>jt.current&&Lt.current!==null,[]),Ei=(0,G.useCallback)(()=>Ti()?Ir:Vr,[Ti,Ir,Vr]),Di=(0,G.useCallback)(e=>{let t=Ti(),n=t?Lt.current:a.mode===`grid`?Ft.current:V.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=Ei();if(r.length===0)return;let i=H.current&&r.includes(H.current)?H.current:U.size===1?[...U][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Ga(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(W(new Set([u])),H.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Ei,U,Ti,a.mode]);(0,G.useEffect)(()=>{if(!y||Xt)return;let e=e=>{if(T(e.target))return;un.current?.();let t=x(e),n=[...U],r=n.length===1?X.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Di(t.slice(5));else if(t===`home`||t===`end`){let n=Ei();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];W(new Set([r])),H.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else k(v,`copy`,t)&&i(()=>{n.length>0&&mi(n)}),!L&&k(v,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&de(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&W(new Set(e.created)),li())})}),!L&&k(v,`cut`,t)&&i(()=>{n.length>0&&mi(n,!0)}),!L&&k(v,`paste`,t)&&i(()=>void hi(Q)),!L&&k(v,`delete`,t)&&i(()=>{n.length>0&&xi(n)}),!L&&k(v,`deletePermanently`,t)&&i(()=>{n.length>0&&xi(n,!0)}),k(v,`selectAll`,t)&&i(()=>{Kr(At.current&&s&&Nr.length>0?`previews`:`rows`)}),k(v,`invertSelection`,t)&&i(()=>{W(new Set(Br.filter(e=>!U.has(e)))),H.current=Br[0]??null}),!L&&k(v,`rename`,t)&&r&&i(()=>void _i(r)),k(v,`open`,t)&&r&&!Jt(z,r.fullPath)&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),!L&&k(v,`newFolder`,t)&&i(()=>void gi(null)),!L&&k(v,`terminal`,t)&&i(()=>void ve(Q)),!L&&k(v,`properties`,t)&&i(()=>void le(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Br,z,mi,gi,Q,y,Xt,f,p,Ei,hi,Nr,L,xi,_i,X,U,v,s,Di]);let Oi=q?.running?(0,K.jsx)(On,{confirmLabel:q.permanent?B(`delete`):B(`move`),message:q.blocked?B(`programs_are_using_target_close_them_and_try_again`,{programs:co(q.programs),target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}):B(`programs_are_using_target_continue`,{programs:co(q.programs),target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}),onCancel:()=>wi(!1),onConfirm:q.blocked?void 0:()=>wi(!0),programs:q.programs??[]}):q?(0,K.jsx)(pt,{confirmLabel:q.permanent?B(`delete`):B(`move`),danger:q.permanent,message:q.permanent?B(`permanently_delete_target_this_cannot_be_undone`,{target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}):B(`move_target_to_the_recycle_bin`,{target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}),onCancel:()=>wi(!1),onConfirm:()=>wi(!0),open:!0,title:q.permanent?B(`delete_permanently`):B(`move_to_the_recycle_bin`)}):null,$=(0,G.useMemo)(()=>{if(!t||U.size===0)return null;let e=Br.find(e=>U.has(e));return e?X.find(t=>t.entry.fullPath===e)?.entry??null:null},[Br,t,X,U]),ki=(0,G.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:Me(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:B(`type`),value:B(`folder`)},{label:B(`location`),value:t.parent??`—`},{label:B(`path`),value:t.path},{label:B(`size`),value:Oe(e)},{label:B(`items`),value:Te(B,n,`k_1_item`,`count_items`)},{label:B(`modified`),value:`—`},{label:B(`created`),value:`—`},{label:B(`attributes`),value:`—`}]}},[t,B]),Ai=(0,G.useMemo)(()=>{if(!$||!t)return null;let e=$.isDirectory?t.folderSizes[$.name]:void 0,n=t.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:B(`type`),value:Qe($.name,$.isDirectory,$.linkTarget,B)},...$.isDirectory&&t.repositories?.includes($.name)?[{label:B(`git`),value:B(`git_repository`)}]:[],...$.isEncrypted?[{label:B(`encryption`),value:B(`password_required`)}]:[],{label:B(`extension`),value:$.isDirectory?`—`:i},{label:B(`location`),value:t.path},{label:B(`full_path`),value:$.fullPath},{label:B(`size`),value:$.isDirectory?e===void 0?`—`:Oe(e):Oe($.size)},...$.isDirectory?[{label:B(`items`),value:`${t.counts[$.name]??`—`}`}]:[],{label:B(`modified`),value:Ne($.modified),time:$.modified},{label:B(`created`),value:Ne($.created),time:$.created},{label:B(`link_status`),value:$.linkTarget==null?$.linkCount>1?B(`hard_link`):`—`:$.linkValid?`ok`:B(`broken`)},...$.linkTarget?[{label:B(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:B(`links`),value:String($.linkCount)}]:[],{label:B(`attributes`),value:[$.isHidden?B(`hidden`):``,$.isSystem?B(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:B(`tags`),value:n.join(`, `)}]:[]]}},[t,$,B]),ji=Xt?.paths.length===1?Xt.paths[0]:null,Mi=ji?X.find(e=>e.entry.fullPath===ji)?.entry:void 0,Ni=Mi?{path:Mi.fullPath,isDirectory:Mi.isDirectory}:null,Pi=(0,G.useMemo)(()=>{let e=new Map(X.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Xt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Xt,X]),Fi=Ai??ki,Ri=(0,G.useRef)(Ce);Ri.current=Ce,(0,G.useEffect)(()=>{Ri.current?.(Fi)},[Ce,Fi]);let zi=Se&&Fi&&(0,K.jsx)(pi,{info:Fi,onWidth:pn,onWidthCommit:mn,platform:M,selectionNote:U.size>1?Te(B,U.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:be,videoAutoplay:xe,width:dn});return r&&!t?(0,K.jsx)(as,{children:(0,K.jsx)(Ja,{error:r,t:B})}):!t&&!n?(0,K.jsx)(rs,{children:(0,K.jsx)(is,{children:B(`nothing_selected`)})}):a.mode===`grid`?(0,K.jsxs)(Eo,{onPointerDown:we,children:[(0,K.jsxs)(Do,{children:[(0,K.jsxs)(Pt,{ref:Ft,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||ei()},onContextMenu:e=>ci(e),onDragOver:oi,onDragStart:ai,onDrop:si,onScroll:e=>{let t=e.currentTarget;De?.(t),Tr(t)},children:[g&&X.length>0&&(0,K.jsxs)(Rt,{children:[(0,K.jsx)(Mt,{$checked:!R&&Ur,$partial:!R&&Wr,"aria-label":B(Ur?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),qr()},title:B(Ur?`select_none`:`select_all`),type:`button`,children:Ur?(0,K.jsx)(e,{size:10}):Wr?(0,K.jsx)(zt,{}):null}),(0,K.jsx)(`span`,{children:B(Ur?`select_none`:`select_all`)})]}),$n?(0,K.jsx)(bt,{$size:a.gridSize,children:(0,K.jsx)(mo,{size:a.gridSize})}):(0,K.jsxs)(`div`,{ref:vr,children:[(0,K.jsx)(jo,{"aria-hidden":`true`,style:{height:Sr.top}}),(0,K.jsx)(go,{busyPaths:z,counts:t?.counts,currentPath:vn?i.currentPath:null,groups:Sr.parts,gridSize:a.gridSize,innerRef:lt,onContextMenu:ci,onOpen:f,onOpenFile:p,onRenameCancel:yi,onRenameChange:vi,onRenameCommit:bi,onSelect:Zr,onToggle:$r,onTogglePaths:R?void 0:Jr,openOnSingleClick:_,renaming:an,searching:vn,selected:U,showCheckboxes:g,showTarget:xn,textTiles:!Ee}),(0,K.jsx)(jo,{"aria-hidden":`true`,style:{height:Math.max(0,Sr.total-Sr.top-Sr.height)}})]}),!n&&!Qn&&t&&X.length===0&&(r?(0,K.jsx)(as,{children:(0,K.jsx)(Ja,{error:r,t:B})}):(0,K.jsx)(ns,{children:(0,K.jsx)(is,{children:vn&&i.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`)})})),Ae]}),Xt&&(0,K.jsx)($e,{canPaste:hn,directory:Q,archiveCapabilities:t?.archive,platform:M,allowCompression:!0,menu:Xt,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:N,onExtractArchive:re,onExtractArchiveEntries:ie,onOpenAsArchive:ae,onAddToStartMenu:oe,onArchiveCreated:ui,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:li,onGitCommit:nn,onClose:ti,onCompressTo:(e,t)=>en({paths:e,name:t}),onCopy:mi,onCreateFile:e=>void gi(e),onCreateFolder:e=>void gi(null,e),onDelete:xi,onOpen:f,onOpenFile:p,onPaste:hi,onRefresh:li,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&_i(t)},shortcuts:v,target:Ni,targets:Pi}),di,fi,Oi]}),zi]}):(0,K.jsxs)(Eo,{onPointerDown:we,children:[(0,K.jsxs)(Do,{children:[(0,K.jsxs)(Oo,{"data-scrollbar":`none`,onScroll:e=>{V.current&&V.current.scrollLeft!==e.currentTarget.scrollLeft&&(V.current.scrollLeft=e.currentTarget.scrollLeft)},ref:gt,style:{gridTemplateColumns:Cn},children:[(0,K.jsxs)(xo,{ref:Tn,children:[g&&(0,K.jsx)(Mt,{$checked:!R&&Ur,$partial:!R&&Wr,"aria-label":B(Ur?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),qr()},title:B(Ur?`select_none`:`select_all`),type:`button`,children:Ur?(0,K.jsx)(e,{size:10}):Wr?(0,K.jsx)(zt,{}):null}),(0,K.jsxs)(ko,{onClick:()=>u(`name`),type:`button`,children:[B(`name`),Wa(a,`name`)]}),(0,K.jsx)(Co,{"aria-label":B(`resize_column`),onDoubleClick:()=>yn[0]&&An(yn[0].id),onPointerDown:Dn,role:`separator`})]}),yn.map((e,t)=>(0,K.jsxs)(So,{children:[(0,K.jsxs)(ko,{onClick:()=>u(e.id),type:`button`,children:[B(e.label),Wa(a,e.id)]}),t<yn.length-1&&(0,K.jsx)(Co,{"aria-label":B(`resize_column`),onDoubleClick:()=>An(e.id),onPointerDown:e=>kn(e,t),role:`separator`})]},e.id))]}),(0,K.jsxs)(Ao,{onClick:e=>{e.target===e.currentTarget&&ei()},onContextMenu:e=>ci(e),onDragOver:oi,onDragStart:ai,onDrop:si,onScroll:e=>{let t=e.currentTarget;gt.current&&gt.current.scrollLeft!==t.scrollLeft&&(gt.current.scrollLeft=t.scrollLeft),St.current=t,yt.current===0&&(yt.current=requestAnimationFrame(()=>{yt.current=0;let e=St.current;if(!e||e!==V.current)return;let t=kt.current;Tt(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:V,children:[$n?(0,K.jsx)(fo,{template:Cn,columns:yn.length}):(0,K.jsxs)(K.Fragment,{children:[lr>0&&(0,K.jsx)(`div`,{style:{height:lr*er}}),fr.map(e=>{let n=e.entry.fullPath;return(0,K.jsx)(vo,{busy:Jt(z,n),current:vn&&n===i.currentPath,dim:vn&&e.ranges===null,height:er,iconSize:a.iconSize,innerRef:lt,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:ci,onOpen:ni,onRenameCancel:yi,onRenameChange:vi,onRenameCommit:bi,onSelect:Zr,onTagEdit:ri,onToggle:$r,openOnSingleClick:_,renaming:an?.path===n?{value:an.value}:null,row:e,selected:U.has(n),showCheckboxes:g,showTarget:xn,template:Cn,visible:yn},`row:${e.key}`)}),pr>0&&Array.from({length:pr},(e,t)=>(0,K.jsx)(po,{height:er},`pending:${t}`)),ur<ir&&(0,K.jsx)(`div`,{style:{height:(ir-ur)*er}})]}),!n&&!Qn&&t&&X.length===0&&(r?(0,K.jsx)(as,{children:(0,K.jsx)(Ja,{error:r,t:B})}):(0,K.jsx)(rs,{children:(0,K.jsx)(is,{children:vn&&i.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`)})}))]}),Ar.mounted&&jr.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Dt,{$open:Ar.expanded,onDoubleClick:Ht.reset,onPointerDown:Ht.onPointerDown,onPointerMove:Ht.onPointerMove,onPointerUp:Ht.onPointerUp,title:B(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Ot,{$dragging:Ht.dragging,$open:Ar.expanded,"data-preview-strip":``,"data-strip-dragging":Ht.dragging?``:void 0,"data-strip-motion":Ar.animating?``:void 0,onPointerEnter:()=>{At.current=!0},onPointerLeave:()=>{At.current=!1},onTransitionEnd:Ar.onTransitionEnd,style:{height:Ar.expanded?Ht.height:0},children:[(0,K.jsxs)(Nt,{children:[g&&!R&&Nr.length>0&&(0,K.jsx)(Mt,{$checked:Rr,$partial:zr,"aria-label":B(Rr?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),Rr?(dt.current=null,Jr(Nr,!1)):Kr(`previews`)},title:B(Rr?`select_none`:`select_all`),type:`button`,children:Rr?(0,K.jsx)(e,{size:10}):zr?(0,K.jsx)(zt,{}):null}),B(`preview`),(0,K.jsx)(It,{children:Mr>Ut?`${Pr.length} / ${Mr}`:Mr})]}),(0,K.jsx)(Pt,{ref:Lt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||ei()},onContextMenu:e=>ci(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Wt(e=>e<Mr?Math.min(Mr,e+ja):e)},children:(0,K.jsx)(go,{busyPaths:z,counts:t?.counts,currentPath:vn?i.currentPath:null,groups:Fr,gridSize:a.gridSize,onContextMenu:ci,onOpen:f,onOpenFile:p,onSelect:Qr,onToggle:$r,onTogglePaths:R?void 0:Jr,openOnSingleClick:_,searching:vn,selected:U,showCheckboxes:g,showTarget:xn,textTiles:!1})})]})]}),Bt&&t&&(0,K.jsx)(vt,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>d?.(Bt.entry.name,e,t),onClose:()=>Vt(null),tags:t.tags[Bt.entry.name]??[],x:Bt.x,y:Bt.y}),Xt&&(0,K.jsx)($e,{canPaste:hn,directory:Q,archiveCapabilities:t?.archive,platform:M,allowCompression:!0,menu:Xt,onAddToTray:ee,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:N,onExtractArchive:re,onExtractArchiveEntries:ie,onOpenAsArchive:ae,onAddToStartMenu:oe,onArchiveCreated:ui,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:li,onGitCommit:nn,onClose:ti,onCompressTo:(e,t)=>en({paths:e,name:t}),onCopy:mi,onCreateFile:e=>void gi(e),onCreateFolder:e=>void gi(null,e),onDelete:xi,onOpen:f,onOpenExternally:h,onOpenFile:p,onSelectEntry:m,onPaste:hi,onRefresh:li,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&_i(t)},shortcuts:v,target:Ni,targets:Pi}),di,fi,Oi]}),zi]})}function Wa(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Ga(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function Ka(e,t){return e(t===`move`?`moving`:`deleting`)}function qa(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Ja({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,K.jsxs)(os,{role:`alert`,children:[(0,K.jsx)(ss,{children:t(`could_not_open_this_folder`)}),(0,K.jsx)(cs,{children:n.trim()}),i.length>0&&(0,K.jsx)(ls,{children:i})]})}function Ya(e,t,n,r,i){switch(e){case`type`:return Qe(t.name,t.isDirectory,t.linkTarget,i);case`size`:return lo(t,n);case`modified`:return Ne(t.modified);case`created`:return Ne(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Xa(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Za(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Xa(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Qa(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function $a(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function eo(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Xa(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${$a(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${$a(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function to(e,t){return`${e(`git_changes_inside`)}
${eo(e,t)}`}function no({name:e,ranges:t}){if(!t||t.length===0)return(0,K.jsx)(K.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,K.jsx)(ts,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,K.jsx)(K.Fragment,{children:n})}var ro=new Map;function io(e){let t=ro.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},ro.set(e,t)}return t}function ao(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function oo(e,t,n){let r=io(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function so(e,t,n){return oo(e,e=>{e&&t()},n)}function co(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function lo(e,t){if(!e.isDirectory)return Oe(e.size);let n=t[e.name];return n===void 0?`—`:Oe(n)}function uo({entry:e,size:t=18}){let n=o(),i=(0,G.useRef)(null),[a,s]=(0,G.useState)(!1),c=t>32||ce(e.fullPath)?`0px`:`250px`;(0,G.useEffect)(()=>{if(a)return;let e=i.current;if(e){if(!(`IntersectionObserver`in window))s(!0);else return so(e,()=>s(!0),c)}},[a,c]);let l=M(a?e.fullPath:null,e.isDirectory,t>32),u=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,d=A(u);return(0,K.jsxs)(yo,{$size:t,ref:i,children:[e.iconSource?.startsWith(`icon:`)?(0,K.jsx)(C,{name:e.iconSource.slice(5),size:t}):d?(0,K.jsx)(`img`,{alt:``,height:t,src:d,width:t}):l?(0,K.jsx)(`img`,{alt:``,height:t,src:l,width:t}):e.isDirectory?(0,K.jsx)(r,{size:t}):(0,K.jsx)(C,{name:w(e.name),size:t}),e.isEncrypted&&(0,K.jsx)(bo,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,K.jsx)(p,{size:Math.max(8,Math.round(t*.52))})})]})}function fo({template:e,columns:t}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,K.jsxs)(Mo,{style:{gridTemplateColumns:e},children:[(0,K.jsxs)(Io,{children:[(0,K.jsx)(Po,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Po,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,K.jsx)(Po,{style:{width:t%2==0?44:92}},t))]},r))})}function po({height:e}){return(0,K.jsxs)(No,{style:{height:e},children:[(0,K.jsx)(Po,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Po,{style:{width:`34%`}})]})}function mo({size:e}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,K.jsxs)(At,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,K.jsx)(Vt,{children:(0,K.jsx)(Po,{style:{height:e,width:e}})}),(0,K.jsx)(kt,{children:(0,K.jsx)(Po,{style:{height:9,width:`${t}%`}})})]},n))})}var ho=(0,G.memo)(function({row:t,busy:r,current:a,dim:s,iconSize:c,itemCount:l,showTarget:u,innerRef:d,selected:f,showCheckboxes:m,openOnSingleClick:h,textTiles:g,renaming:v,onRenameChange:y,onRenameCommit:b,onRenameCancel:x,onSelect:S,onToggle:C,onContextMenu:w,onOpen:T,onOpenFile:E}){let O=o(),k=tt(),A=!t.entry.isDirectory&&We(t.entry.name),ee=g&&!t.entry.isDirectory&&!A&&!r&&!v&&Mi(t.entry.name),M=A||ee,te=(0,G.useRef)(null),[ne,N]=(0,G.useState)(!1),[P,re]=(0,G.useState)(!1);(0,G.useEffect)(()=>{let e=te.current;if(!e)return;if(!(`IntersectionObserver`in window)){N(!0),re(M);return}let t=oo(e,N,`300px`),n=M?oo(e,re,`0px`):null;return M||re(!1),()=>{t(),n?.()}},[M]);let F=j(A&&ne?t.entry.fullPath:null,192,t.entry.modified,+!P),ie=er(ee&&ne?t.entry.fullPath:null,t.entry.modified,+!P),ae=ie?Ni(ie):``,[oe,se]=(0,G.useState)(null),[ce,le]=(0,G.useState)(null);(0,G.useEffect)(()=>{ne||(se(null),le(null))},[ne]);let ue=A?F:null,de=ue!==null&&oe!==ue&&ce===ue,fe=t.entry.fullPath,pe=e=>{r||(t.entry.isDirectory?T(fe,D(e)):E?.(fe,D(e)))};return(0,K.jsxs)(At,{$busy:r!==null,$current:a,$dim:s,$image:de,$selected:f,onClick:e=>{S(e,fe),h&&pe(e)},onContextMenu:e=>w(e,fe),onDoubleClick:e=>{h||pe(e)},ref:e=>{te.current=e,a&&d&&(d.current=e)},title:t.entry.name,"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":fe,draggable:!v&&!r,children:[m&&(0,K.jsx)(wo,{$checked:f,onClick:e=>{e.stopPropagation(),C(fe)},onDoubleClick:e=>e.stopPropagation(),title:O(f?`deselect`:`select`),type:`button`,children:f&&(0,K.jsx)(e,{size:10})}),(0,K.jsxs)(Vt,{children:[ue!==null&&oe!==ue&&(0,K.jsx)(Ut,{$shown:de,alt:``,decoding:`async`,onError:()=>se(ue),onLoad:()=>le(ue),src:ue}),!de&&ae.length>0&&(0,K.jsx)(St,{children:ae}),!de&&ae.length===0&&(0,K.jsx)(wt,{children:t.place&&k.useIcons?(0,K.jsx)(R,{place:t.place,size:c}):(0,K.jsx)(uo,{entry:t.entry,size:c})}),t.git&&(0,K.jsx)(Uo,{code:t.git,mark:!0,title:t.entry.isDirectory?to(O,t.git):eo(O,t.git)}),t.repository&&(0,K.jsx)(zo,{title:O(`git_repository`),children:(0,K.jsx)(i,{size:9})})]}),(0,K.jsxs)(To,{children:[v?(0,K.jsx)(_o,{onCancel:()=>x?.(),onChange:e=>y?.(e),onCommit:()=>b?.(),value:v.value}):(0,K.jsx)(Et,{$broken:t.entry.linkValid===!1,children:(0,K.jsx)(no,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,K.jsxs)(W,{tone:`amber`,title:O(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(p,{size:9}),O(`encrypted`)]}),r&&(0,K.jsxs)(W,{gap:4,tone:`danger`,title:qa(O,r),children:[(0,K.jsx)(Ro,{}),Ka(O,r)]}),(0,K.jsx)(H,{enabled:ne,path:fe}),t.cut&&(0,K.jsxs)(qo,{tone:`accent`,title:O(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(n,{size:9}),O(`cut`)]}),(0,K.jsx)(Wt,{children:t.entry.isDirectory?l===void 0?Qe(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,O):O(`type_count_items`,{type:Qe(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,O),count:l}):O(`type_size`,{type:Qe(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,O),size:Oe(t.entry.size)})}),u&&t.entry.linkTarget&&(0,K.jsxs)(Yo,{$block:!0,$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,K.jsx)(_,{size:9}),(0,K.jsx)(`span`,{children:t.entry.linkTarget})]})]})]})});function go({busyPaths:t,groups:n,gridSize:r,counts:i,showTarget:a,searching:s,currentPath:c,innerRef:l,selected:u,showCheckboxes:d,openOnSingleClick:f,textTiles:p,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=o();return(0,K.jsx)(K.Fragment,{children:n.map(n=>{let o=n.items.map(e=>e.entry.fullPath),T=o.filter(e=>u.has(e)).length,E=o.length>0&&T===o.length,D=T>0&&!E,O=n.total!==void 0&&n.items.length<n.total;return(0,K.jsxs)(Ft,{children:[n.headerShown!==!1&&(0,K.jsxs)(jt,{children:[d&&_&&!O&&o.length>0&&(0,K.jsx)(Mt,{$checked:E,$partial:D,"aria-label":w(E?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(o,!E)},title:w(E?`select_none`:`select_all`),type:`button`,children:E?(0,K.jsx)(e,{size:10}):D?(0,K.jsx)(zt,{}):null}),w(n.label),(0,K.jsx)(Lt,{children:n.total??n.items.length}),(0,K.jsx)(Tt,{})]}),(0,K.jsx)(bt,{$size:r,children:n.items.map(e=>(0,K.jsx)(ho,{busy:Jt(t,e.entry.fullPath),current:s&&e.entry.fullPath===c,dim:s&&e.ranges===null,iconSize:Ht(r),innerRef:l,itemCount:i?.[e.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:f,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:m?.path===e.entry.fullPath?m:null,row:e,selected:u.has(e.entry.fullPath),showCheckboxes:d,showTarget:a,textTiles:p},e.key))})]},n.id)})})}function _o({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,G.useRef)(null);return(0,G.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,K.jsx)(Jo,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var vo=(0,G.memo)(function({row:t,busy:r,current:a,dim:s,selected:c,showCheckboxes:l,showTarget:u,openOnSingleClick:d,iconSize:f,height:m,template:h,visible:g,folderSizes:v,counts:y,tagColors:b,innerRef:x,renaming:S,onSelect:C,onToggle:w,onContextMenu:T,onOpen:E,onTagEdit:D,onRenameChange:O,onRenameCommit:k,onRenameCancel:A}){let j=o(),ee=tt(),M=t.entry.fullPath,te=(0,G.useRef)(null),[ne,N]=(0,G.useState)(!1);(0,G.useEffect)(()=>{let e=te.current;if(e){if(!(`IntersectionObserver`in window))N(!0);else return oo(e,N,`300px`)}},[]);let P=(0,G.useCallback)(e=>{te.current=e,a&&x&&(x.current=e)},[a,x]);return(0,K.jsxs)(Fo,{$busy:r!==null,$current:a,$dim:s,$height:m,$hidden:t.entry.isHidden,$selected:c,onClick:e=>{C(e,M),d&&!r&&E(t.entry,e)},onContextMenu:e=>T(e,M),onDoubleClick:e=>{!d&&!r&&E(t.entry,e)},ref:P,style:{gridTemplateColumns:h},"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":M,draggable:!S&&!r,children:[(0,K.jsxs)(Io,{children:[l&&(0,K.jsx)(Bt,{$checked:c,onClick:e=>{e.stopPropagation(),w(M)},onDoubleClick:e=>e.stopPropagation(),title:j(c?`deselect`:`select`),type:`button`,children:c&&(0,K.jsx)(e,{size:10})}),t.place&&ee.useIcons?(0,K.jsx)(yo,{children:(0,K.jsx)(R,{place:t.place,size:f})}):(0,K.jsx)(uo,{entry:t.entry,size:f}),S?(0,K.jsx)(_o,{onCancel:A,onChange:O,onCommit:k,value:S.value}):(0,K.jsx)(Lo,{$broken:t.entry.linkValid===!1,title:t.entry.name,children:(0,K.jsx)(no,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,K.jsxs)(W,{tone:`amber`,title:j(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(p,{size:9}),j(`encrypted`)]}),r&&(0,K.jsxs)(W,{gap:4,tone:`danger`,title:qa(j,r),children:[(0,K.jsx)(Ro,{}),Ka(j,r)]}),(0,K.jsx)(H,{enabled:ne,path:M}),t.git&&(0,K.jsx)(Uo,{code:t.git,title:t.entry.isDirectory?to(j,t.git):eo(j,t.git)}),t.repository&&(0,K.jsxs)(W,{tone:`violet`,title:j(`git_repository`),children:[(0,K.jsx)(i,{size:9}),j(`git`)]}),t.cut&&(0,K.jsxs)(qo,{tone:`accent`,title:j(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(n,{size:9}),j(`cut`)]}),u&&t.entry.linkTarget&&(0,K.jsxs)(Yo,{$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,K.jsx)(_,{size:9}),(0,K.jsx)(`span`,{children:t.entry.linkTarget})]})]}),g.map(e=>(0,K.jsx)(Xo,{children:e.id===`tags`?(0,K.jsx)(Zo,{onClick:e=>{e.stopPropagation(),D(t.entry,e.clientX,e.clientY)},title:j(`edit_tags`),type:`button`,children:t.tags.length>0?t.tags.map((e,t)=>{let n=b?.[e]??`#64748b`;return(0,K.jsx)(Qo,{$color:n,$ink:yt(n),children:e},`${e}:${t}`)}):(0,K.jsx)($o,{children:`+`})}):e.id===`linkStatus`&&t.entry.linkValid===!1?(0,K.jsx)(es,{children:j(`broken`)}):e.id===`modified`?(0,K.jsx)(tn,{value:t.entry.modified}):e.id===`created`?(0,K.jsx)(tn,{value:t.entry.created}):Ya(e.id,t.entry,v,y,j)},e.id))]})}),yo=u.span`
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
`,bo=u.span`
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
`,xo=u.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,So=u.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Co=u.span`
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
`,wo=u(Bt)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,To=u(kt)`
    user-select: none;
`,Eo=u.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Do=u.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Oo=u.div`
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
`,ko=u.button`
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
`,Ao=u.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,jo=u.div`
    flex: none;
`,Mo=u.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,No=u.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Po=u.span`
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
`,Fo=u.div`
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
`,Io=u.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Lo=u.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Ro(){return(0,K.jsx)(U,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var zo=u.span`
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
`;function Bo(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Vo(e){return`color-mix(in srgb, ${Bo(e)} 62%, var(--text-primary))`}function Ho(e,t){return`color-mix(in srgb, ${Bo(e)} ${t}%, transparent)`}function Uo({code:e,title:t,mark:n=!1}){let r=n?Ko:Go;return(0,K.jsx)(Wo,{$mark:n,title:t,children:Za(e).map(t=>(0,K.jsx)(r,{$tone:Qa(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Wo=u.span`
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
`,Go=u.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ho(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ho(e,12)};
    color: ${({$tone:e})=>Vo(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Ko=u.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ho(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ho(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Vo(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,qo=u(W)`
    opacity: 0.85;
`,Jo=u.input`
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
`,Yo=u.span`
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
`,Xo=u.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zo=u.button`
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
`,Qo=u.span`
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
`,$o=u.span`
    color: var(--text-muted);
    font-size: 11px;
`,es=u.span`
    color: #fca5a5;
`,ts=u.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,ns=u.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,rs=u.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,is=u.p`
    font-size: 13px;
    color: var(--text-muted);
`,as=u.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,os=u.div`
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
`,ss=u.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,cs=u.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,ls=u.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`;export{en as _,xa as a,qt as b,da as c,Ii as d,Li as f,tn as g,cn as h,Da as i,sa as l,bn as m,Sa as n,ba as o,pi as p,Aa as r,_a as s,Ua as t,Hi as u,$t as v,Kt as y};