const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-v4XYzPRC.js","assets/three.core-C3sDzZx_.js","assets/BufferGeometryUtils-DAuFGccR.js","assets/OBJLoader-B7gxoXGs.js","assets/MTLLoader-CBDCDgQy.js","assets/STLLoader-VJGOcLBr.js","assets/PLYLoader-BTS0g1S2.js","assets/FBXLoader-G-o_fFED.js","assets/fflate.module-C3Z6NVED.js","assets/ColladaLoader-By3vzv8R.js","assets/TDSLoader-tFEim--C.js","assets/3MFLoader-CkrcvV_q.js","assets/AMFLoader-DqfIET-h.js","assets/USDLoader-CmmrNTtH.js","assets/three.module-DBtdwdAP.js","assets/OrbitControls-n0dh6gXg.js"])))=>i.map(i=>d[i]);
import{$ as e,Ct as t,J as n,L as r,O as i,Sn as a,Y as o,_n as s,ct as c,ft as l,gn as u,i as d,ln as f,pn as p,pt as m,r as h,un as g,ut as _,yn as v}from"./panel-Co6G2Po3.js";import{F as y,G as b,L as x,N as S,P as C,j as w,r as T}from"./share-B9WS5C_4.js";import{Ct as E,Dt as D,Et as O,H as k,St as ee,Tt as A,X as te,bt as j,f as M,ft as ne,it as re,k as ie,ut as ae,wt as N,yt as oe}from"./files-BzmKqaMC.js";import{A as se,E as ce,M as le,b as ue,c as de,d as fe,i as pe,p as me,s as he,w as ge,x as _e,y as ve}from"./dialogs-Crg06O1j.js";import{$ as ye,A as be,B as xe,E as Se,K as Ce,M as we,N as Te,O as Ee,S as De,V as Oe,W as ke,Y as Ae,it as je,m as Me,n as Ne,o as Pe,p as Fe,r as Ie}from"./scrollbars-CataHMk5.js";import{a as Le,c as Re,i as ze,l as Be,o as Ve,r as He,t as Ue,u as We}from"./storage-CPDWz4jZ.js";import{i as Ge,l as Ke,n as qe,r as Je,t as Ye,u as Xe}from"./grouping-DM0dyMlV.js";import{c as Ze,f as Qe,g as $e,h as et,l as tt,m as nt,r as rt,u as it}from"./ssh-DYlJYPN2.js";import{i as at,n as ot,r as st,s as ct}from"./buttons-DLuGu8S5.js";import{i as lt,n as ut,r as P,t as dt}from"./dialog-BH-0RR8g.js";import{a as ft,i as pt,n as mt,o as ht}from"./inputs-Bv7C_c2g.js";import{n as gt,t as _t}from"./ConfirmDialog-DIXOvUke.js";import{t as vt}from"./SelectMenu-BrLgF2pw.js";import{n as yt,o as F,r as I}from"./TagPicker-D_WdL-d6.js";import{n as bt,t as xt}from"./fileTypes-CzZPoa_7.js";import{C as St,E as Ct,S as wt,T as Tt,_ as Et,a as Dt,b as Ot,c as L,d as kt,f as At,g as jt,h as Mt,i as Nt,l as Pt,m as Ft,n as It,o as Lt,p as Rt,r as zt,s as Bt,t as Vt,u as R,v as Ht,w as Ut,x as Wt,y as Gt}from"./EntryTiles-j6d1UwTD.js";import{n as Kt,t as qt}from"./GridSortControls-BQRiML62.js";import{a as Jt,i as Yt,r as Xt}from"./FileTray-CeCRlO7D.js";import{a as Zt,r as Qt}from"./atoms-1N6FtGkf.js";var z=a(v(),1);async function $t(){return p.available?en((await p.request(`fs.busy`)).entries??[]):{}}function en(e){let t={};for(let n of e)t[xe(n.path)]=n.kind;return t}function tn(e,t){let n=xe(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=Oe(n);if(r===null)return null;n=xe(r)}return null}var nn=Date.now(),rn=new Set,B=null,V=()=>{if(Fe()){nn=Date.now();for(let e of rn)e()}};Me(e=>{e&&V()});function an(e){return rn.add(e),B===null&&(B=window.setInterval(V,1e3)),()=>{rn.delete(e),rn.size===0&&B!==null&&(window.clearInterval(B),B=null)}}function on(){return nn}var H=g();function sn({value:e}){let t=(0,z.useSyncExternalStore)(an,on);return(0,H.jsx)(H.Fragment,{children:we(e,t)})}var cn=je(),ln=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],un=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],dn=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],fn=dn.filter(e=>e.value===`none`||e.value===`aes256`),pn=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],mn=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function hn({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=f(),a=(0,z.useRef)(null),[o,s]=(0,z.useState)(e),[c,l]=(0,z.useState)(t),[u,d]=(0,z.useState)(`zip`),[p,m]=(0,z.useState)(`5`),[h,g]=(0,z.useState)(`default`),[_,v]=(0,z.useState)(`none`),[y,b]=(0,z.useState)(``),[x,S]=(0,z.useState)(!1),[C,T]=(0,z.useState)(`0`),[E,D]=(0,z.useState)(!1);gt({onCancel:n,initialFocus:a}),(0,z.useEffect)(()=>{a.current?.select()},[]);let O=ln.find(e=>e.value===u)??ln[0],k=u===`zip`||u===`zipx`,ee=k||u===`7z`,A=u===`7z`?fn:dn,te=ee&&_!==`none`,j=u===`7z`&&_!==`none`,M=u===`zip`||u===`7z`,ne=async()=>{if(E||!c.trim()||!o||te&&y.length===0)return;D(!0);let e=r({directory:o,name:c.trim(),format:u,level:O.level?Number(p):0,method:k?h:null,encryption:ee?_:`none`,password:te?y:void 0,encryptHeader:j&&x,splitSize:M?Number(C):0});n(),await e};return(0,cn.createPortal)((0,H.jsx)(P,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!E&&n()},children:(0,H.jsxs)(gn,{"aria-modal":`true`,role:`dialog`,children:[(0,H.jsx)(U,{children:i(`compress_to`)}),(0,H.jsxs)(_n,{children:[(0,H.jsx)(W,{children:i(`archive_name`)}),(0,H.jsx)(vn,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ne()}}),(0,H.jsx)(bn,{children:O.extension})]}),(0,H.jsxs)(_n,{children:[(0,H.jsx)(W,{children:i(`format`)}),(0,H.jsx)(vt,{onChange:e=>{let t=e;d(t),t!==`7z`&&S(!1),t!==`zip`&&t!==`zipx`&&t!==`7z`?(v(`none`),b(``)):t===`7z`&&_!==`none`&&_!==`aes256`&&v(`aes256`)},options:ln.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,H.jsxs)(_n,{children:[(0,H.jsx)(W,{children:i(`method`)}),(0,H.jsx)(vt,{disabled:!k,onChange:g,options:un.map(e=>({...e,label:i(e.label)})),value:k?h:`default`,width:236,zIndex:3700})]}),(0,H.jsxs)(_n,{children:[(0,H.jsx)(W,{children:i(`encryption`)}),(0,H.jsx)(vt,{disabled:!ee,onChange:e=>{v(e),e===`none`&&(b(``),S(!1))},options:A.map(e=>({...e,label:i(e.label)})),value:ee?_:`none`,width:236,zIndex:3700})]}),te&&(0,H.jsxs)(_n,{children:[(0,H.jsx)(W,{children:i(`password`)}),(0,H.jsx)(vn,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),j&&(0,H.jsxs)(_n,{children:[(0,H.jsx)(W,{}),(0,H.jsxs)(yn,{children:[(0,H.jsx)(`input`,{checked:x,onChange:e=>S(e.target.checked),type:`checkbox`}),(0,H.jsx)(`span`,{children:i(`encrypt_file_names`)})]})]}),(0,H.jsxs)(_n,{children:[(0,H.jsx)(W,{children:i(`split_volumes`)}),(0,H.jsx)(vt,{disabled:!M,onChange:T,options:pn.map(e=>({...e,label:i(e.label)})),value:M?C:`0`,width:236,zIndex:3700})]}),(0,H.jsxs)(_n,{children:[(0,H.jsx)(W,{children:i(`compression_level`)}),(0,H.jsx)(vt,{disabled:!O.level,onChange:m,options:mn.map(e=>({...e,label:i(e.label)})),value:O.level?p:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,H.jsxs)(_n,{$stack:!0,children:[(0,H.jsx)(W,{children:i(`destination`)}),(0,H.jsxs)(xn,{children:[(0,H.jsx)(Sn,{title:o,children:o}),(0,H.jsx)(wn,{disabled:E,onClick:()=>void w(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,H.jsxs)(Cn,{children:[(0,H.jsx)(wn,{disabled:E,onClick:n,type:`button`,children:i(`cancel`)}),(0,H.jsx)(Tn,{disabled:E||!c.trim()||te&&y.length===0,onClick:()=>void ne(),type:`button`,children:i(E?`compressing`:`compress`)})]})]})}),document.body)}var gn=s(ut)`
    width: min(490px, 100%);
    padding: 18px;
`,U=s(lt)`
    margin: 0 0 18px;
`,_n=s.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,W=s.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,vn=s(pt)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,yn=s.label`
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
`,bn=s.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,xn=s.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,Sn=s.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cn=s(dt)`
    margin-top: 20px;
`,wn=s(ct)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,Tn=s(at)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function En({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=f(),[c,l]=(0,z.useState)(t),[u,d]=(0,z.useState)(i??r?.[0]?.value),p=(0,z.useRef)(null);gt({onCancel:a,initialFocus:p,stopOtherKeys:!1}),(0,z.useEffect)(()=>{p.current?.select()},[]);let m=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,cn.createPortal)((0,H.jsx)(P,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,H.jsxs)(Dn,{"aria-modal":`true`,role:`dialog`,children:[(0,H.jsx)(On,{as:`h3`,children:e}),(0,H.jsx)(kn,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:p,value:c}),r&&r.length>0&&(0,H.jsx)(An,{children:r.map(e=>(0,H.jsx)(jn,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,H.jsxs)(Mn,{children:[(0,H.jsx)(st,{onClick:a,type:`button`,children:s(`cancel`)}),(0,H.jsx)(Nn,{disabled:c.trim().length===0,onClick:m,type:`button`,children:n})]})]})}),document.body)}var Dn=s(ut)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,On=s(lt)`
    margin-bottom: 14px;
    font-size: 13px;
`,kn=s(mt)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,An=s.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,jn=s.button`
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
`,Mn=s(dt)`
    margin-top: 18px;
`,Nn=s(at)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Pn({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=f(),o=(0,z.useRef)(null);return gt({onCancel:r,initialFocus:o}),(0,cn.createPortal)((0,H.jsx)(P,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,H.jsxs)(In,{role:`alertdialog`,"aria-modal":`true`,children:[(0,H.jsx)(lt,{children:a(`the_program_is_running`)}),(0,H.jsx)(Ln,{children:t}),(0,H.jsx)(Rn,{children:e.map(e=>(0,H.jsx)(Fn,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,H.jsxs)(dt,{children:[(0,H.jsx)(ct,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,H.jsx)(ot,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Fn({program:e,title:t}){let n=E(e.path,!1,!0);return(0,H.jsxs)(zn,{title:e.path,children:[(0,H.jsx)(Bn,{children:n?(0,H.jsx)(Vn,{alt:``,src:n}):(0,H.jsx)(Hn,{})}),(0,H.jsxs)(Un,{children:[(0,H.jsx)(Wn,{children:e.name}),(0,H.jsx)(Gn,{children:t})]})]})}var In=s(ut)`
    width: min(520px, 100%);
`,Ln=s.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Rn=s.div`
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
`,zn=s.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Bn=s.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Vn=s.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Hn=s.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Un=s.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Wn=s.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gn=s.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;async function Kn(e){return p.available?await p.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function qn(e){return p.available?await p.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var Jn=4,Yn=1024,Xn=new Map,Zn=new Map,Qn=[],$n=0;Me(()=>{Fe()&&G()});function er(e,t){return`${t} ${e}`}function tr(e){if(!Xn.has(e))return;let t=Xn.get(e)??null;return Xn.delete(e),Xn.set(e,t),t}function nr(e,t){for(Xn.delete(e),Xn.set(e,t);Xn.size>Yn;){let e=Xn.keys().next().value;if(e===void 0)break;Xn.delete(e)}}function rr(e){return e.error==null?typeof e.text==`string`&&e.text.length>0?{cache:!0,text:e.text}:{cache:!0,text:null}:{cache:!1,text:null}}function G(){if(Fe())for(;$n<Jn&&Qn.length>0;){let e=0;for(let t=1;t<Qn.length;t++)Qn[t].priority<Qn[e].priority&&(e=t);ir(Qn.splice(e,1)[0])}}function ir(e){e.started=!0,$n+=1,qn(e.path).then(t=>{let n=rr(t);n.cache&&nr(e.key,n.text),ar(e,n.text)},()=>ar(e,null))}function ar(e,t){if(!e.settled){e.settled=!0,Zn.get(e.key)===e&&Zn.delete(e.key),--$n,G();for(let n of e.waiters)n(t)}}function or(e){if(e.settled||e.started)return;e.settled=!0,Zn.delete(e.key);let t=Qn.indexOf(e);t>=0&&Qn.splice(t,1)}function sr(e,t,n,r){let i=tr(e);if(i!==void 0)return r(i),()=>{};let a=Zn.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},Zn.set(e,a),Qn.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),G(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&or(a)},0))}}function cr(e,t=0,n=0){let r=e?er(e,t):null,[i,a]=(0,z.useState)(null);if((0,z.useEffect)(()=>{if(!r||!e){a(null);return}let t=tr(r);if(t!==void 0)a({key:r,text:t});else return a(null),sr(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=tr(r);return o===void 0?null:o}function lr(e){return Number.isFinite(e)&&e>0?e:0}function K(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function ur(e,t){e.volume=t,e.muted=t<=0}function dr(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=lr(t);return r>0?Math.min(n,r):n}var q=.05;function fr(e,t,n,r){let i=lr(r);return e||t&&i>0&&n>=i-q?`replay`:t?`play`:`pause`}function J(e,t,n,r){return fr(e,t,n,r)}function pr(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}var Y=`yafm.preview.volume`,mr=`yafm.preview.volume.audible`,hr=null,gr=null,_r=new Set;function vr(){return hr??=K(ze(Y,1))}function yr(){if(gr===null){let e=vr(),t=e>0?e:K(ze(mr,1));gr=t>0?t:1}return gr}function br(e){let t=K(e),n=t!==vr();if(t>0&&t!==yr()&&(gr=t,Ve(mr,t)),n){hr=t,Ve(Y,t);for(let e of _r)e()}}function xr(e){return _r.add(e),()=>{_r.delete(e)}}function Sr(){return(0,z.useSyncExternalStore)(xr,vr,vr)}function Cr(){let e=Sr();return{volume:e,changeVolume:e=>br(e),toggleMute:()=>br(e>0?0:yr())}}function wr(e,t,n){let r=Sr(),[i,a]=(0,z.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,z.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{br(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:yr())}}var Tr={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function Er(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var Dr=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??Tr,this.durationMs=n.durationMs??160,this.level=Er(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=Er(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=Er(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},Or=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new Dr(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=K(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=K(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),ur(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),ur(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),ur(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||ur(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),ur(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function kr(e,t,n,r=!0){let i=(0,z.useRef)(null);i.current??=new Or;let a=i.current;return(0,z.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,z.useEffect)(()=>()=>a.dispose(),[a]),a}function Ar({size:e=16,...t}){return(0,H.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,H.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,H.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,H.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function jr({size:e=16,...t}){return(0,H.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,H.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,H.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function Mr(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Nr=s.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,Pr=s(Nr)`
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
`,Fr=s.button`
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
`,Ir=s.div`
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
`,Lr=s.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,X=s.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,Rr=s.button`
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
`,zr=s.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function Br({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,H.jsxs)(zr,{"data-media-volume":``,onClick:Ue,onKeyUp:Ue,onPointerUp:Ue,children:[(0,H.jsx)(Rr,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,H.jsx)(jr,{size:15}):(0,H.jsx)(Ar,{size:15})}),(0,H.jsx)(ft,{$fill:ht(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var Vr=s.div`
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
`,Hr=s.span`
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
`;function Ur({src:e,autoplay:n}){let r=f(),i=(0,z.useRef)(null),a=(0,z.useRef)(!1),[o,s]=(0,z.useState)(!1),[c,l]=(0,z.useState)(!1),[u,d]=(0,z.useState)(0),[p,h]=(0,z.useState)(0),[g,_]=(0,z.useState)(!1),{volume:v,changeVolume:y,toggleMute:b}=Cr(),x=kr(i,v,e,!g);(0,z.useEffect)(()=>{a.current=!1,s(!1),l(!1),d(0),h(0),_(!1)},[e]);let S=()=>{let e=i.current;if(!e)return;let t=x.isPausing()?`play`:fr(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(s(!1),x.pause(e)):(t===`replay`&&(e.currentTime=0,h(0)),s(!0),x.play(e,()=>{i.current===e&&s(!1)}))};return g?(0,H.jsxs)(Vr,{children:[(0,H.jsx)(Gr,{"aria-hidden":!0,children:(0,H.jsx)(m,{size:76})}),(0,H.jsx)(Hr,{children:r(`cannot_play_this_format_here`)})]}):(0,H.jsxs)(Wr,{onClick:S,onPointerEnter:()=>l(!0),onPointerLeave:()=>l(!1),children:[(0,H.jsx)(`audio`,{autoPlay:n,onCanPlay:e=>{if(!n||a.current)return;a.current=!0;let t=e.currentTarget;s(!0),x.play(t,()=>{i.current===t&&s(!1)})},onDurationChange:e=>d(lr(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;x.handleEnded(t),s(!1),h(lr(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(s(!1),_(!0))},onLoadedMetadata:e=>{d(lr(e.currentTarget.duration)),h(e.currentTarget.currentTime)},onPause:e=>{x.handlePause(e.currentTarget),s(!1)},onPlay:e=>{x.handlePlay(e.currentTarget),s(!0)},onSeeked:e=>{h(e.currentTarget.currentTime),s(!e.currentTarget.paused&&!x.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||h(e.currentTarget.currentTime)},preload:`metadata`,ref:i,src:e},e),(0,H.jsx)(Gr,{"aria-hidden":!0,children:(0,H.jsx)(m,{size:76})}),!o&&(0,H.jsx)(Fr,{$play:!0,$visible:!0,"aria-label":r(`play`),onClick:e=>{e.stopPropagation(),S()},title:r(`play`),type:`button`,children:(0,H.jsx)(t,{size:28})}),(0,H.jsxs)(Ir,{$visible:c,onClick:e=>e.stopPropagation(),children:[(0,H.jsxs)(Lr,{children:[(0,H.jsx)(`span`,{children:Mr(p)}),(0,H.jsx)(`span`,{children:Mr(u)})]}),(0,H.jsxs)(X,{children:[(0,H.jsx)(ft,{$fill:ht(p,0,u),"aria-label":r(`seek`),max:u,min:0,onChange:e=>{let t=i.current;if(!t)return;let n=dr(Number(e.target.value),lr(t.duration));t.currentTime=n,h(n)},step:.1,type:`range`,value:Math.min(p,u)}),(0,H.jsx)(Br,{muteLabel:r(`mute`),onToggleMute:b,onVolumeChange:y,unmuteLabel:r(`unmute`),volume:v,volumeLabel:r(`volume`)})]})]})]})}var Wr=s(Nr)`
    cursor: pointer;
`,Gr=s.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,Kr=960,qr=540;function Jr({path:e,poster:r,videoAudio:i,videoAutoplay:a}){let o=f(),[s,c]=(0,z.useState)(`connecting`),[l,u]=(0,z.useState)(!1),[d,p]=(0,z.useState)(!1),[m,h]=(0,z.useState)(0),[g,_]=(0,z.useState)(0),[v,y]=(0,z.useState)(null),[b,x]=(0,z.useState)(null),{volume:S,changeVolume:C,toggleMute:w}=wr(i,a,e),T=(0,z.useRef)(null),E=(0,z.useRef)(null),D=(0,z.useRef)(null),O=(0,z.useRef)(null),ee=(0,z.useRef)(b),A=(0,z.useRef)(0),te=(0,z.useRef)(a),j=(0,z.useRef)(s),ne=(0,z.useRef)(!1),re=(0,z.useRef)(!1),ae=(0,z.useRef)(!1),N=(0,z.useRef)(!1),oe=(0,z.useRef)(!0),se=(0,z.useRef)(0);ee.current=b,te.current=a,j.current=s;let ce=e=>{let t=ee.current?.key;u(!0);let n=()=>{ee.current?.key===t&&E.current===e&&(ae.current=!1,u(!1))};try{e.play().catch(n)}catch{n()}},le=()=>{ne.current||(ne.current=!0,ae.current=!1,N.current=!1,u(!1),c(`error`))},ue=(t,n)=>{let r=O.current;if(!r)return;let i=A.current,a=dr(t,i);if(i>0&&a>=i){re.current=!0,ae.current=!1,N.current=!1,E.current?.pause(),u(!1),_(i);return}let o=pr(a*1e3,i*1e3);D.current=null,y(null),re.current=!1,N.current=!1,ae.current=n,u(n),_(a),x({key:++se.current,url:k(r,e,o,Kr,qr),offsetSeconds:o/1e3})};(0,z.useEffect)(()=>{let t=!0;return c(`connecting`),u(!1),p(!1),h(0),_(0),y(null),x(null),ne.current=!1,D.current=null,re.current=!1,ae.current=!1,N.current=!1,oe.current=!0,O.current=null,A.current=0,ee.current=null,(async()=>{let n=await ie();if(!t)return;if(!n){le();return}let r=await M(n,e);if(!t)return;if(!r){le();return}O.current=n;let i=lr(r.durationMs/1e3);A.current=i,h(i),x({key:++se.current,url:k(n,e,0,Kr,qr),offsetSeconds:0})})(),()=>{t=!1}},[e]),(0,z.useEffect)(()=>Me(e=>{let t=E.current;t&&(e?N.current&&(N.current=!1,!re.current&&j.current===`ready`&&t.paused&&ce(t)):t.paused||(N.current=!0,t.pause()))}),[]),(0,z.useEffect)(()=>{let e=E.current;e&&ur(e,S)},[S,b?.key]);let de=()=>{if(s!==`ready`)return;let e=E.current;if(!e)return;let t=ee.current?.offsetSeconds??0,n=J(re.current,e.paused,t+e.currentTime,A.current);n===`replay`?ue(0,!0):n===`pause`?(ae.current=!1,N.current=!1,e.pause(),u(!1)):ce(e)},fe=(e,t)=>{if(e!==E.current||ee.current?.key!==t.key)return;if(A.current<=0){let t=lr(e.duration);t>0&&(A.current=t,h(t))}c(`ready`),_(t.offsetSeconds);let n=oe.current;oe.current=!1;let r=(n?te.current:ae.current)&&Fe();ae.current=!1,r&&ce(e)},pe=e=>{e===E.current&&(re.current=!0,ae.current=!1,N.current=!1,u(!1),_(A.current))},me=e=>{let t=dr(e,A.current);D.current=t,y(t)},he=()=>{let e=D.current;e!==null&&(D.current=null,y(null),ue(e,(l||ae.current)&&!re.current))},ge=e=>{e===E.current&&e.error?.code!==1&&le()};return s===`error`?(0,H.jsxs)(Vr,{children:[r?(0,H.jsx)(`img`,{alt:``,src:r}):(0,H.jsx)(n,{size:64}),(0,H.jsx)(Hr,{children:o(`cannot_play_this_format_here`)})]}):(0,H.jsxs)(Pr,{onClick:de,onPointerEnter:()=>p(!0),onPointerLeave:()=>p(!1),ref:T,children:[s!==`ready`&&(r?(0,H.jsx)(Vr,{children:(0,H.jsx)(`img`,{alt:``,src:r})}):(0,H.jsx)(n,{size:64})),b&&(0,H.jsx)(`video`,{controls:!1,onDurationChange:e=>{if(A.current>0)return;let t=lr(e.currentTarget.duration);t>0&&(A.current=t,h(t))},onEnded:e=>pe(e.currentTarget),onError:e=>ge(e.currentTarget),onLoadedMetadata:e=>fe(e.currentTarget,b),onPause:e=>{e.currentTarget===E.current&&!re.current&&u(!1)},onPlay:e=>{e.currentTarget===E.current&&u(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==E.current||re.current)return;let n=A.current,r=b.offsetSeconds+t.currentTime;_(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:r??void 0,preload:`auto`,ref:E,src:b.url},b.key),s===`connecting`&&(0,H.jsx)(Hr,{children:o(`loading`)}),s===`ready`&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(Fr,{$play:!0,$visible:!l,"aria-label":o(`play`),onClick:e=>{e.stopPropagation(),de()},title:o(`play`),type:`button`,children:(0,H.jsx)(t,{size:28})}),(0,H.jsxs)(Ir,{$visible:d,onClick:e=>e.stopPropagation(),children:[(0,H.jsxs)(Lr,{children:[(0,H.jsx)(`span`,{children:Mr(g)}),(0,H.jsx)(`span`,{children:Mr(m)})]}),(0,H.jsxs)(X,{children:[(0,H.jsx)(ft,{$fill:ht(v??g,0,m||0),"aria-label":o(`seek`),max:m||0,min:0,onBlur:he,onChange:e=>me(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&he()},onPointerCancel:he,onPointerUp:he,step:.1,type:`range`,value:Math.min(v??g,m||0)}),(0,H.jsx)(Br,{muteLabel:o(`mute`),onToggleMute:w,onVolumeChange:C,unmuteLabel:o(`unmute`),volume:S,volumeLabel:o(`volume`)})]})]})]})]})}function Yr(e){return e.replace(/\/+$/,``)}function Xr(e,t,n){return`${Yr(e)}/model?path=${encodeURIComponent(t)}`+(n?`&format=${n}`:``)}function Zr(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e&&e!==`.`&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function Qr(e,t,n){return`${Yr(e)}/model?path=${encodeURIComponent(t)}&resource=${encodeURIComponent(Zr(n))}`}function $r(e,t,n){if(!n||/^(?:data|blob):/i.test(n))return n;let r=Yr(e),i=r?`${r}/`:``,a=n=>{if(n===`model`||n.startsWith(`model?`)||n.startsWith(`model/`))return null;let r=n.split(/[?#]/,1)[0];if(!r)return null;let i=Zr(r);return i?Qr(e,t,i):null};if(/^[a-z][a-z0-9+.-]*:/i.test(n)||n.startsWith(`//`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return n}if(n.startsWith(`/`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return!r&&!n.startsWith(`/model?`)&&!n.startsWith(`/data/`)?a(n.slice(1))??n:n}return Qr(e,t,n)}function ei(e){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0}function ti(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return{format:typeof t.format==`string`?t.format:``,meshes:ei(t.meshes),vertices:ei(t.vertices),triangles:ei(t.triangles),materials:ei(t.materials),animations:ei(t.animations),width:ei(t.width),height:ei(t.height),depth:ei(t.depth)}}async function ni(e,t){try{let n=await fetch(`${Yr(e)}/modelinfo?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?ti(await n.json()):null}catch{return null}}async function ri(e){try{return await ni(await oe(),e)}catch{return null}}function ii(e){let t=new Set;e.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let r=n.material;Array.isArray(r)?r.forEach(e=>t.add(e)):r&&t.add(r)});for(let e of t){for(let t of Object.values(e)){let e=t;e&&typeof e==`object`&&e.isTexture&&e.dispose()}e.dispose()}}function ai(e,t=!1){return new e.MeshStandardMaterial({color:t?0xffffff:0xaab8c8,metalness:.22,roughness:.58,vertexColors:t,side:e.DoubleSide})}function Z(e,t){if(!t)return e;let n=e,r=n.parse;return n.parse=function(...e){return t(),r.apply(this,e)},e}async function oi(e,t,n,r,i,a,o={}){let{onProgress:s,onParseStart:c}=o;switch(t){case`.glb`:case`.gltf`:case`.vrm`:case`.blend`:{let{GLTFLoader:e}=await F(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-v4XYzPRC.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]));return(await Z(new e(n),c).loadAsync(a,s)).scene}case`.obj`:{let{OBJLoader:e}=await F(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-B7gxoXGs.js`);return{OBJLoader:e}},__vite__mapDeps([3,1])),t=Z(new e(n),c),o=`${De(i).replace(/\.[^.]+$/,``)}.mtl`;try{let{MTLLoader:e}=await F(async()=>{let{MTLLoader:e}=await import(`./MTLLoader-CBDCDgQy.js`);return{MTLLoader:e}},__vite__mapDeps([4,1])),a=await new e(n).loadAsync(Qr(r,i,o));a.preload(),t.setMaterials(a)}catch{}return await t.loadAsync(a,s)}case`.stl`:{let{STLLoader:t}=await F(async()=>{let{STLLoader:e}=await import(`./STLLoader-VJGOcLBr.js`);return{STLLoader:e}},__vite__mapDeps([5,1])),r=await Z(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,ai(e))}case`.ply`:{let{PLYLoader:t}=await F(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-BTS0g1S2.js`);return{PLYLoader:e}},__vite__mapDeps([6,1])),r=await Z(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,ai(e,!!r.attributes.color))}case`.fbx`:{let{FBXLoader:e}=await F(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-G-o_fFED.js`);return{FBXLoader:e}},__vite__mapDeps([7,1,8]));return await Z(new e(n),c).loadAsync(a,s)}case`.dae`:{let{ColladaLoader:e}=await F(async()=>{let{ColladaLoader:e}=await import(`./ColladaLoader-By3vzv8R.js`);return{ColladaLoader:e}},__vite__mapDeps([9,1])),t=await Z(new e(n),c).loadAsync(a,s);if(!t?.scene)throw Error(`The COLLADA file has no scene`);return t.scene}case`.3ds`:{let{TDSLoader:e}=await F(async()=>{let{TDSLoader:e}=await import(`./TDSLoader-tFEim--C.js`);return{TDSLoader:e}},__vite__mapDeps([10,1]));return await Z(new e(n),c).loadAsync(a,s)}case`.3mf`:{let{ThreeMFLoader:e}=await F(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-CkrcvV_q.js`);return{ThreeMFLoader:e}},__vite__mapDeps([11,1,8,2]));return await Z(new e(n),c).loadAsync(a,s)}case`.amf`:{let{AMFLoader:e}=await F(async()=>{let{AMFLoader:e}=await import(`./AMFLoader-DqfIET-h.js`);return{AMFLoader:e}},__vite__mapDeps([12,1,8]));return await Z(new e(n),c).loadAsync(a,s)}case`.usdz`:{let{USDLoader:e}=await F(async()=>{let{USDLoader:e}=await import(`./USDLoader-CmmrNTtH.js`);return{USDLoader:e}},__vite__mapDeps([13,1,8]));return await Z(new e(n),c).loadAsync(a,s)}default:throw Error(`No 3D loader for ${t||`this format`}`)}}var si={position:`absolute`,inset:0};function ci({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s}){let c=(0,z.useRef)(null);return(0,z.useEffect)(()=>{let r=!1,l=!1,u=()=>{};a({stage:`download`,loaded:0,total:0});let d=()=>{r||(t.current=null,s())};return(async()=>{try{let s=await oe(),f=Xr(s,n,i?`glb`:void 0);if(r)return;let p=e.current,m=c.current;if(!p||!m)return;let h=await F(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),{OrbitControls:g}=await F(async()=>{let{OrbitControls:e}=await import(`./OrbitControls-n0dh6gXg.js`);return{OrbitControls:e}},__vite__mapDeps([15,1]));if(r)return;let _;try{_=new h.WebGLRenderer({canvas:m,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{d();return}_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.outputColorSpace=h.SRGBColorSpace,_.toneMapping=h.ACESFilmicToneMapping,_.toneMappingExposure=1.05,_.setClearColor(0,0),_.setSize(Math.max(1,p.clientWidth),Math.max(1,p.clientHeight),!1);let v=new h.Scene,y=new h.PerspectiveCamera(38,1,.01,1e3),b=new h.HemisphereLight(0xffffff,3489874,1.6),x=new h.DirectionalLight(0xffffff,2.4);x.position.set(4,6,5);let S=new h.DirectionalLight(0xa9c6ff,.9);S.position.set(-5,-2,-4),v.add(b,x,S);let C=new g(y,m);C.enableDamping=!0,C.dampingFactor=.08,C.enablePan=!1,C.rotateSpeed=.85,C.zoomSpeed=.9,C.touches.ONE=h.TOUCH.ROTATE,C.touches.TWO=h.TOUCH.DOLLY_ROTATE;let w=null,T=null,E=0,D=!1,O=!1,k=new h.Vector3(0,0,5),ee=()=>{if(E=0,r||l)return;let e=C.update();_.render(v,y),(D||e)&&A()},A=()=>{r||l||E!==0||(E=requestAnimationFrame(ee))},te=()=>{D=!0,A()},j=()=>{D=!1,A()},M=()=>{y.position.copy(k),C.target.set(0,0,0),C.update(),A()},ne=e=>{let t=new h.Box3().setFromObject(e);if(t.isEmpty())throw Error(`The model has no visible geometry`);let n=t.getSize(new h.Vector3),r=t.getCenter(new h.Vector3);e.position.sub(r);let i=Math.max(n.length()/2,Math.max(n.x,n.y,n.z)*.5,1e-4),a=Math.max(1,p.clientWidth)/Math.max(1,p.clientHeight),o=h.MathUtils.degToRad(y.fov/2),s=i/Math.sin(o)*(a<1?1/a:1)*1.18;y.aspect=a,y.near=Math.max(s/2e3,i*5e-4,1e-4),y.far=s+i*12,y.updateProjectionMatrix(),k.set(1,.68,1).normalize().multiplyScalar(s),y.position.copy(k),y.lookAt(0,0,0),C.target.set(0,0,0),C.minDistance=i*.05,C.maxDistance=s*12,C.update(),O=!0,A()},re=()=>{let e=Math.max(1,p.clientWidth),t=Math.max(1,p.clientHeight);_.setSize(e,t,!1),O&&(y.aspect=e/t,y.updateProjectionMatrix(),A())},ie=e=>{e.preventDefault(),d(),u()};u=()=>{l||(l=!0,E!==0&&cancelAnimationFrame(E),E=0,T?.disconnect(),T=null,m.removeEventListener(`webglcontextlost`,ie),C.removeEventListener(`change`,A),C.removeEventListener(`start`,te),C.removeEventListener(`end`,j),C.dispose(),w&&=(v.remove(w),ii(w),null),_.dispose())},T=new ResizeObserver(re),T.observe(p),m.addEventListener(`webglcontextlost`,ie),C.addEventListener(`change`,A),C.addEventListener(`start`,te),C.addEventListener(`end`,j),t.current=M;let ae=new h.LoadingManager;ae.setURLModifier(e=>$r(s,n,e));let N=await oi(h,Se(n),ae,s,n,f,{onProgress:e=>a({stage:`download`,loaded:Number(e.loaded)||0,total:Number(e.total)||0}),onParseStart:()=>a({stage:`parse`,loaded:0,total:0})});if(r){ii(N);return}let se=ai(h),ce=!1;if(N.traverse(e=>{if(!e.isMesh)return;let t=e;t.material&&(!Array.isArray(t.material)||t.material.length>0)||(t.material=se,ce=!0)}),ce||se.dispose(),v.add(N),w=N,ne(N),r)return;o(),A()}catch{u(),d()}})(),()=>{r=!0,t.current=null,u()}},[n,r,i,e,t,a,o,s]),(0,H.jsx)(`div`,{style:si,children:(0,H.jsx)(`canvas`,{"aria-label":`3D model preview`,ref:c})})}function li(e){return e.stage!==`download`||e.total<=0?null:Math.round(Math.min(Math.max(e.loaded/e.total,0),1)*100)}var ui={position:`absolute`,inset:0};function Q({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s,onUnsupported:c}){let l=(0,z.useRef)(null);return(0,z.useEffect)(()=>{let r=!1,u=!1,d=null,f=null,p=null,m=null,h=null,g=null,_=null,v=null,y=!1,b=!1,x=0,S=!1,C=[0,0,5],w=[0,0,0],T=null;function E(){u||(u=!0,r=!0,x!==0&&cancelAnimationFrame(x),x=0,p?.disconnect(),p=null,g&&=(g(),null),m=null,h=null,d&&=(d.onmessage=null,d.onerror=null,d.onmessageerror=null,d.terminate(),null),f?.remove(),f=null,t.current===T&&(t.current=null),T=null)}function D(){if(r||y||!v||!_||!f)return;y=!0;let n=v,{THREE:i,OrbitControls:a}=_,o=e.current,s=Math.max(1,o?.clientWidth??1),c=Math.max(1,o?.clientHeight??1),l=new i.PerspectiveCamera(n.fov,s/c,n.near,n.far);l.position.fromArray(n.position),l.lookAt(new i.Vector3().fromArray(n.target)),h=l;let u=new a(l,f);u.enableDamping=!0,u.dampingFactor=.08,u.enablePan=!1,u.rotateSpeed=.85,u.zoomSpeed=.9,u.touches.ONE=i.TOUCH.ROTATE,u.touches.TWO=i.TOUCH.DOLLY_ROTATE,u.minDistance=n.minDistance,u.maxDistance=n.maxDistance,u.target.fromArray(n.target),u.update(),m=u,C=n.position,w=n.target;function p(){h&&!r&&d?.postMessage({type:`camera`,position:[h.position.x,h.position.y,h.position.z],quaternion:[h.quaternion.x,h.quaternion.y,h.quaternion.z,h.quaternion.w]})}function b(){r||x!==0||(x=requestAnimationFrame(E))}function E(){if(x=0,r||!m)return;let e=m.update();p(),(S||e)&&b()}let D=()=>{S=!0,b()},O=()=>{S=!1,b()};u.addEventListener(`change`,b),u.addEventListener(`start`,D),u.addEventListener(`end`,O),g=()=>{u.removeEventListener(`change`,b),u.removeEventListener(`start`,D),u.removeEventListener(`end`,O),u.dispose()},T=()=>{h&&m&&(h.position.fromArray(C),m.target.fromArray(w),m.update(),b())},t.current=T,p()}function O(e){if(r)return;b=!0;let t=e.data;switch(t.type){case`progress`:a(t.progress);break;case`fit`:v=t.fit,D();break;case`ready`:o();break;case`failed`:s(),E();break;case`unsupported`:c(),E()}}function k(){r||(b?s():c(),E())}return(async()=>{try{let t=await oe();if(r)return;let a=e.current,o=l.current;if(!a||!o)return;let s=document.createElement(`canvas`);if(s.setAttribute(`aria-label`,`3D model preview`),o.appendChild(s),f=s,typeof s.transferControlToOffscreen!=`function`){c(),E();return}let u=s.transferControlToOffscreen();d=new Worker(new URL(`/assets/Viewer.worker-CnckGmwV.js`,``+import.meta.url),{type:`module`}),d.onmessage=O,d.onerror=k,d.onmessageerror=k,d.postMessage({type:`init`,canvas:u,base:t,path:n,isBlend:i,width:Math.max(1,a.clientWidth),height:Math.max(1,a.clientHeight),dpr:Math.min(window.devicePixelRatio||1,2)},[u]),p=new ResizeObserver(()=>{if(r)return;let e=Math.max(1,a.clientWidth),t=Math.max(1,a.clientHeight);d?.postMessage({type:`resize`,width:e,height:t,dpr:Math.min(window.devicePixelRatio||1,2)}),h&&(h.aspect=e/t,h.updateProjectionMatrix())}),p.observe(a);let[m,g]=await Promise.all([F(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),F(()=>import(`./OrbitControls-n0dh6gXg.js`),__vite__mapDeps([15,1]))]);if(r)return;_={THREE:m,OrbitControls:g.OrbitControls},D()}catch{k()}})(),E},[n,r,i,e,t,a,o,s,c]),(0,H.jsx)(`div`,{ref:l,style:ui})}function di(){return typeof Worker<`u`&&typeof OffscreenCanvas<`u`&&typeof HTMLCanvasElement<`u`&&`transferControlToOffscreen`in HTMLCanvasElement.prototype}function fi(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e))}function pi(e){return(e>=100?e.toFixed(0):e>=1?e.toFixed(3):e.toPrecision(2)).replace(/\.?0+(?=$|e)/,``)}function mi(e){let t=[];return e.format&&t.push(e.format.toUpperCase()),e.triangles>0?t.push(`${fi(e.triangles)} tris`):e.vertices>0&&t.push(`${fi(e.vertices)} verts`),e.meshes===1?t.push(`1 mesh`):e.meshes>1&&t.push(`${e.meshes} meshes`),e.materials>0&&t.push(`${e.materials} mat${e.materials===1?``:`s`}`),(e.width>0||e.height>0||e.depth>0)&&t.push(`${pi(e.width)} × ${pi(e.height)} × ${pi(e.depth)}`),t}function hi({path:e,poster:t,version:n=0,className:r}){let i=f(),a=Se(e)===`.blend`,o=(0,z.useRef)(null),s=(0,z.useRef)(null),[c,u]=(0,z.useState)(()=>di()?`worker`:`local`),[d,p]=(0,z.useState)(!1),[m,h]=(0,z.useState)(!1),[g,_]=(0,z.useState)({stage:`download`,loaded:0,total:0}),[v,y]=(0,z.useState)(null);(0,z.useEffect)(()=>{let t=!0;return y(null),ri(e).then(e=>{t&&y(e)}),()=>{t=!1}},[e,n]),(0,z.useEffect)(()=>{p(!1),h(!1),_({stage:`download`,loaded:0,total:0}),s.current=null},[e,n,a,c]);let b=(0,z.useCallback)(e=>_(e),[]),x=(0,z.useCallback)(()=>p(!0),[]),S=(0,z.useCallback)(()=>{p(!1),h(!0)},[]),C=(0,z.useCallback)(()=>u(`local`),[]),w=(d||a)&&v?mi(v):[],T=li(g);return(0,H.jsxs)(_i,{className:r,onDoubleClick:()=>s.current?.(),ref:o,children:[c===`worker`?(0,H.jsx)(Q,{hostRef:o,resetRef:s,path:e,version:n,isBlend:a,onProgress:b,onReady:x,onFailed:S,onUnsupported:C}):(0,H.jsx)(ci,{hostRef:o,resetRef:s,path:e,version:n,isBlend:a,onProgress:b,onReady:x,onFailed:S}),!d&&(t?(0,H.jsx)(vi,{alt:``,decoding:`async`,draggable:!1,src:t}):(0,H.jsx)(yi,{$failed:m,children:(0,H.jsx)(l,{size:56})})),!d&&!m&&(0,H.jsxs)(bi,{"aria-label":i(`loading`),"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":T??void 0,role:`progressbar`,children:[(0,H.jsxs)(xi,{children:[(0,H.jsx)(`span`,{children:i(`loading`)}),T!==null&&(0,H.jsxs)(Si,{children:[T,`%`]})]}),(0,H.jsx)(Ci,{children:T===null?(0,H.jsx)(Ti,{}):(0,H.jsx)(wi,{$percent:T})})]}),w.length>0&&(0,H.jsx)(Ei,{$raised:!d,children:w.map(e=>(0,H.jsx)(`span`,{children:e},e))})]})}var gi=u`
    from {
        transform: translateX(-110%);
    }
    to {
        transform: translateX(310%);
    }
`,_i=s.div`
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
`,vi=s.img`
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
`,yi=s.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed:e})=>e?.55:.45};
    pointer-events: none;
`,bi=s.div`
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
`,xi=s.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
`,Si=s.span`
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-variant-numeric: tabular-nums;
`,Ci=s.span`
    display: block;
    height: 4px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
`,wi=s.span`
    display: block;
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    transition: width 120ms linear;
`,Ti=s.span`
    display: block;
    width: 34%;
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    animation: ${gi} 1.1s ease-in-out infinite;
`,Ei=s.div`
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
`,Di=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),Oi=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),ki=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function Ai({info:e,width:r,onWidth:i,onWidthCommit:a,open:s=!0,platform:c,videoAudio:l,videoAutoplay:u,selectionNote:d,emptyNote:p}){let m=f(),h=(0,z.useSyncExternalStore)(re,te,te)?.previewAudioAutoplay??!1,[g,_]=(0,z.useState)(null),[v,y]=(0,z.useState)(!1),b=c===`windows`||c===`linux`,[x,S]=(0,z.useState)(!1),[C,w]=(0,z.useState)(!1),[T,k]=(0,z.useState)(0),[j,M]=(0,z.useState)(0),[ne,ie]=(0,z.useState)(null),[ae,N]=(0,z.useState)(!1),oe=(0,z.useRef)(null),se=(0,z.useRef)(null),ce=(0,z.useRef)(null),le=(0,z.useRef)(null),ue=(0,z.useRef)(i);ue.current=i;let de=(0,z.useRef)(a);de.current=a;let[fe,pe]=(0,z.useState)(()=>{let e=ze(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,z.useEffect)(()=>()=>{ce.current?.frame&&cancelAnimationFrame(ce.current.frame),le.current?.frame&&cancelAnimationFrame(le.current.frame),ce.current=null,le.current=null},[]);let me=s?e?.path??null:null,he=me&&!Ae(me)?me:null,ge=ee(he),_e=he?Te(he)?ge:he:null,ve=e?ji(e.name):``,ye=!!e&&!e.isDirectory&&Di.has(ve),be=!!e&&!e.isDirectory&&Oi.has(ve),xe=!!e&&!e.isDirectory&&ki.has(ve),Se=!!e&&!e.isDirectory&&Xe(e.name)===`model`,Ce=!!e&&!e.isDirectory&&ve===`pdf`,we=!!e&&!e.isDirectory&&!ye&&!be&&!xe&&!Se&&!Ce,Ee=ne?.path===_e?ne.preview:null,De=Ee?.text!=null,Oe=D(ye?_e:null,512,e?.modified??0),ke=D(xe?_e:null,1024,e?.modified??0),je=D(Se?_e:null,1024,e?.modified??0),Me=A(ye||be?_e:null,e?.modified??0,ve),Ne=O(Ce?_e:null,e?.modified??0),Pe=E(!ye&&!be&&!xe&&!Se&&!Ce&&!De?_e:null,e?.isDirectory??!1,!0),Fe=Math.max(40,Math.min(fe-56,160)),{volume:Ie,changeVolume:Le,toggleMute:Re}=wr(l,u,Me),Be=kr(oe,Ie,Me,!!(ye&&Me&&!v&&g!==Me));if((0,z.useEffect)(()=>{_(null),y(!1),S(!1),w(!1),k(0),M(0)},[Me]),(0,z.useEffect)(()=>{_(null),y(!1),N(!1)},[me,l,c]),(0,z.useEffect)(()=>{if(!_e||!we){ie(null);return}let e=!0;return ie(null),Kn(_e).then(t=>{e&&ie({path:_e,preview:t})},()=>{e&&ie({path:_e,preview:{text:null,truncated:!1,error:m(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[_e,we]),!e&&!p)return null;let He=()=>{i(320),a?.(320)},Ue=e=>{let t=se.current?.getBoundingClientRect().width??r;ce.current={x:e.clientX,width:t,latest:t,applied:t,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},We=e=>{let t=ce.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,ue.current(t.latest))})))},Ge=e=>{let t=ce.current;ce.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,ue.current(t.latest)),t.moved&&de.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},Ke=e=>{le.current={y:e.clientY,height:fe,latest:fe,applied:fe,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},qe=e=>{let t=le.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,pe(t.latest))})))},Je=e=>{let t=le.current;le.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,pe(t.latest)),t.moved&&Ve(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,H.jsxs)(Mi,{$open:s,children:[s&&(0,H.jsx)(Ni,{onPointerDown:Ue,onPointerMove:We,onPointerUp:Ge,onDoubleClick:He,title:m(`drag_to_resize_double_click_to_reset`)}),(0,H.jsx)(Pi,{$open:s,ref:se,style:{width:s?r:0},children:(0,H.jsxs)(Fi,{children:[(0,H.jsx)(o,{size:56}),(0,H.jsx)(`span`,{children:p})]})})]});let Ye=()=>{let e=oe.current;if(!e)return;let t=Be.isPausing()?`play`:J(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(S(!1),Be.pause(e)):(t===`replay`&&(e.currentTime=0,M(0)),S(!0),Be.play(e,()=>{oe.current===e&&S(!1)}))};return(0,H.jsxs)(Mi,{$open:s,children:[s&&(0,H.jsx)(Ni,{onPointerDown:Ue,onPointerMove:We,onPointerUp:Ge,onDoubleClick:He,title:m(`drag_to_resize_double_click_to_reset`)}),(0,H.jsxs)(Pi,{$open:s,ref:se,style:{width:s?r:0},children:[(0,H.jsx)(Ii,{style:{height:fe},children:ye?Me?v?Oe?(0,H.jsx)(`img`,{alt:``,src:Oe}):(0,H.jsx)(n,{size:64}):g===Me?(0,H.jsx)(Jr,{path:_e,poster:Oe,videoAudio:l,videoAutoplay:u},Me):(0,H.jsxs)(Pr,{onPointerEnter:()=>w(!0),onPointerLeave:()=>w(!1),children:[(0,H.jsx)(`video`,{autoPlay:u,controls:!1,onClick:Ye,onDurationChange:e=>k(lr(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Be.handleEnded(t),S(!1),M(lr(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Be.handleEnded(e.currentTarget),S(!1),b?_(Me):y(!0))},onLoadedMetadata:e=>{k(lr(e.currentTarget.duration)),M(e.currentTarget.currentTime)},onPause:e=>{Be.handlePause(e.currentTarget),S(!1)},onPlay:e=>{Be.handlePlay(e.currentTarget),S(!0)},onSeeked:e=>{M(e.currentTarget.currentTime),S(!e.currentTarget.paused&&!Be.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||M(e.currentTarget.currentTime)},playsInline:!0,poster:Oe??void 0,preload:`metadata`,ref:oe,src:Me},Me),(0,H.jsx)(Fr,{$play:!0,$visible:!x,onClick:Ye,title:m(`play`),type:`button`,children:(0,H.jsx)(t,{size:28})}),(0,H.jsxs)(Ir,{$visible:C,onClick:e=>e.stopPropagation(),children:[(0,H.jsxs)(Lr,{children:[(0,H.jsx)(`span`,{children:Mr(j)}),(0,H.jsx)(`span`,{children:Mr(T)})]}),(0,H.jsxs)(X,{children:[(0,H.jsx)(ft,{$fill:ht(j,0,T||0),"aria-label":m(`seek`),max:T||0,min:0,onChange:e=>{let t=oe.current;if(!t)return;let n=dr(Number(e.target.value),lr(t.duration));t.currentTime=n,M(n)},step:.1,type:`range`,value:Math.min(j,T||0)}),(0,H.jsx)(Br,{muteLabel:m(`mute`),onToggleMute:Re,onVolumeChange:Le,unmuteLabel:m(`unmute`),volume:Ie,volumeLabel:m(`volume`)})]})]})]}):Oe?(0,H.jsx)(`img`,{alt:``,src:Oe}):(0,H.jsx)(n,{size:64}):be?Me?(0,H.jsx)(Ur,{autoplay:h,src:Me}):(0,H.jsx)(n,{size:64}):Se?_e?(0,H.jsx)(hi,{path:_e,poster:je,version:e.modified},_e):(0,H.jsx)(xt,{name:bt(e.name),size:Fe}):xe&&ke?(0,H.jsx)(Li,{children:(0,H.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ke})}):Ce&&Ne&&!ae?(0,H.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>N(!0),src:Ne}):Ce?(0,H.jsx)(n,{size:64}):we&&Ee?.text!=null?(0,H.jsxs)(zi,{children:[(0,H.jsx)(Bi,{children:Ee.text}),Ee.truncated&&(0,H.jsx)(Vi,{children:m(`showing_the_first_256_kb`)})]}):Pe?(0,H.jsx)(`img`,{alt:``,height:Fe,src:Pe,width:Fe}):e.isDirectory?(0,H.jsx)(o,{size:Fe}):(0,H.jsx)(xt,{name:bt(e.name),size:Fe})}),(0,H.jsx)(Ri,{onDoubleClick:()=>{pe(210),Ve(`yafm.preview.media.height`,210)},onPointerDown:Ke,onPointerMove:qe,onPointerUp:Je,title:m(`drag_to_resize_double_click_to_reset`)}),(0,H.jsxs)(Hi,{children:[(0,H.jsx)(Ui,{title:e.path,children:e.name}),d&&(0,H.jsx)(Wi,{children:d}),(0,H.jsx)($,{children:e.fields.map(e=>(0,H.jsxs)(Gi,{children:[(0,H.jsx)(Ki,{children:e.label}),(0,H.jsx)(qi,{title:e.value,children:e.time===void 0?e.value:(0,H.jsx)(sn,{value:e.time})})]},e.label))})]})]})]})}function ji(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var Mi=s.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Ni=s.div`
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
`,Pi=s.aside`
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
`,Fi=s.div`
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
`,Ii=s.div`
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
`,Li=s.div`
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
`,Ri=s.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,zi=s.div`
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
`,Bi=s.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Vi=s.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Hi=s.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Ui=s.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Wi=s.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,$=s.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Gi=s.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Ki=s.span`
    color: var(--text-muted);
`,qi=s.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Ji=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function Yi(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||Ji.has(e.slice(t+1).toLowerCase())}function Xi(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}var Zi=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Qi(e,t){return Be(e,t)}function $i(e,t){return!!e&&(t===`modified`||t===`created`)}function ea(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function ta(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:Zi.compare(String(t),String(r));return i?-a:a}function na(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function ra(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function ia(e){return{labels:e.labels,fields:ra(e)}}function aa(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function oa(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!Qi(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if($i(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=ea(t,o,n.sort));s.sort((t,r)=>ta(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function sa(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!Qi(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if($i(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=ea(t,r,i.sort)}for(let e of l)d[e]=ea(t,e,i.sort);l.sort((e,t)=>ta(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];ta(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function ca(e,t){return e.isDirectory?nt(t,e.fullPath,e.name):e.name}function la(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return ua(a,e,0,e.length,t,n,r,i),a}function ua(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?nt(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Qe(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function da(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=ca(e[r],t);return n}function fa(e,t,n,r,i){for(let a=n;a<r;a++)e.push(ca(t[a],i))}var pa=1500,ma=null,ha=!1,ga=1,_a=new Map;function va(){return!ha&&typeof Worker<`u`}function ya(){ha=!0;let e=ma;if(ma=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[..._a.values()];_a.clear();for(let e of t)e.onFailed()}function ba(){if(ma)return ma;if(ha||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-DjapFQVB.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=_a.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(_a.delete(t.client),n.onFailed()))},e.onerror=()=>ya(),e.onmessageerror=()=>ya(),ma=e,e}catch{return ha=!0,null}}function xa(e,t){if(!ba())return null;let n=ga++;_a.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{ma?.postMessage(e)}catch{ya()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,_a.delete(n),ma)){let e={type:`dispose`,client:n};try{ma.postMessage(e)}catch{}}}}}var Sa=200,Ca=3e3,wa=new Set,Ta={},Ea=`yafm.columnWidths`,Da=64,Oa=720,ka=160,Aa=30,ja=32,Ma=[{id:`name`,label:`name`},...Ie.filter(e=>e.id!==`linkTarget`).map(e=>({id:e.id,label:e.label}))];function Na(e,t){return`${e} ${t}`}function Pa(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function Fa(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=Pa(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function Ia(e,t,n,r,i,a,o=0){let s=Math.max(1,Number.isFinite(a)?a:0),c=Number.isFinite(i)?Math.max(0,Math.floor(i)):0,l=e=>e<=0?0:e<n.length?n[e]:r+(e-n.length)*s,u=l(c),d=Math.max(1,Number.isFinite(t)?t:0),f=Math.min(Math.max(0,Number.isFinite(e)?e:0),Math.max(0,u+Math.max(0,o)-d)),p=e=>{let t=0,n=c;for(;t<n;){let r=t+n>>1;l(r)<e?t=r+1:n=r}return t},m=c===0?0:Math.max(0,p(f)-4);return{top:f,start:m,end:c===0?0:Math.min(c,Math.max(m,p(f+d+s*4)))}}function La(e){return(e.target instanceof Element?e.target.closest(`[data-path]`):null)||(typeof document.elementFromPoint==`function`?document.elementFromPoint(e.clientX,e.clientY)?.closest(`[data-path]`)??null:null)}function Ra({listing:e,loading:t,error:n,find:r=Re,view:a,showImages:o,imageStripHeight:s=190,onImageStripHeight:c,onSort:l,showSortControls:u=!1,onSetTags:d,onOpen:p,onOpenFile:m,onSelectEntry:h,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:v=!1,shortcuts:w=y(),enableShortcuts:E=!0,refreshToken:D=0,onRefresh:O,onRename:k,onClipboardChanged:ee,cutPaths:A=wa,onTransfer:te,onAddToTray:j,platform:M,onAddFavorite:re,onRemoveFavorite:ie,favoritePaths:N,onExtractArchive:oe,onExtractArchiveEntries:xe,onOpenAsArchive:Se,onAddToStartMenu:we,onPaste:Te,confirmDelete:Oe=!1,previewVideoAudio:je=!1,previewVideoAutoplay:Me=!0,showDetails:Fe=!0,onPreviewInfo:Be,onActivate:Ue,groupOf:Xe,onGridScroll:Ze,gridFooter:nt,allowBackgroundMenu:at=!0,readOnly:ot=!1,onSelectionChange:st,onSelectionCountChange:ct,selectionMenuRequest:lt,selectionMenuId:ut,singleSelect:P=!1,pendingRename:dt=null,pendingRenameToken:ft=0,selectMatchesToken:pt=0,selectRequest:mt=null,onLoadMore:ht,onLoadRest:gt,onEnsureComplete:vt,busyPaths:F=Ta}){let I=f(),bt=$e(),xt=(0,z.useRef)(null),wt=(0,z.useRef)(null),Et=(0,z.useRef)(null),Dt=(0,z.useRef)(0),Ot=(0,z.useRef)(null),L=(0,z.useRef)(null),jt=(0,z.useRef)(0),Mt=(0,z.useRef)(null),[Nt,Lt]=(0,z.useState)(()=>({top:0,height:640,path:e?.path??``})),zt=(0,z.useCallback)(()=>{jt.current!==0&&(cancelAnimationFrame(jt.current),jt.current=0),Mt.current=null},[]),R=(0,z.useRef)(null),Ht=(0,z.useRef)(e?.path??``);Ht.current=e?.path??``;let Ut=(0,z.useRef)(!1),Wt=(0,z.useRef)(!1),Gt=(0,z.useRef)(null),Zt=(0,z.useRef)(null),[Qt,$t]=(0,z.useState)(null),en=Tt(s,c),[nn,rn]=(0,z.useState)(Sa),[B,V]=(0,z.useState)(()=>new Set),[an,on]=(0,z.useState)(()=>He(Ea)??{}),sn=(0,z.useRef)(B),cn=(0,z.useRef)([]);sn.current=B,(0,z.useEffect)(()=>st?.([...B]),[B,st]),(0,z.useEffect)(()=>ct?.(B.size),[B,ct]),(0,z.useEffect)(()=>{let e=lt;if(!e||e.token===dn.current)return;dn.current=e.token;let t=[...sn.current].filter(e=>!tn(F,e));t.length!==0&&(un({x:e.x,y:e.y,paths:t,background:!1}),me().then(On,()=>On(!1)))},[F,lt]);let[ln,un]=(0,z.useState)(null),dn=(0,z.useRef)(0),[fn,pn]=(0,z.useState)(null),[mn,gn]=(0,z.useState)(null),[U,_n]=(0,z.useState)(null),[W,vn]=(0,z.useState)(null),yn=(0,z.useRef)(W);yn.current=W;let bn=(0,z.useRef)(0),xn=(0,z.useRef)(Ue);xn.current=Ue;let[Sn,Cn]=(0,z.useState)(()=>{let e=ze(`yafm.preview.width`,320);return e>=220?e:320}),wn=(0,z.useCallback)(e=>{Cn(e)},[]),Tn=(0,z.useCallback)(e=>{Ve(`yafm.preview.width`,e)},[]),[Dn,On]=(0,z.useState)(!1),kn=(0,z.useCallback)((e,t)=>{let n=[...sn.current];n.length!==0&&(un({x:e,y:t,paths:n,background:!1}),me().then(On,()=>On(!1)))},[]);(0,z.useEffect)(()=>{if(ut)return Ge(ut,B.size>0?kn:null),()=>Ge(ut,null)},[ut,B,kn]),(0,z.useEffect)(()=>{V(new Set),vn(null),un(null),R.current=null},[e?.path]),(0,z.useEffect)(()=>{V(new Set),vn(null),R.current=null},[D]);let An=r.query.length>0,jn=(0,z.useMemo)(()=>Ie.filter(e=>a.columns?.includes(e.id)),[a.columns]),Mn=a.columns?.includes(`linkTarget`)??!1,Nn=(0,z.useCallback)(e=>Math.min(Oa,Math.max(Da,an[e.id]??e.width)),[an]),Fn=(0,z.useMemo)(()=>`minmax(160px, 1fr) ${jn.map(e=>`${Nn(e)}px`).join(` `)}`.trim(),[jn,Nn]),In=(0,z.useRef)(null),Ln=(0,z.useRef)(null),Rn=()=>Math.floor(Ln.current?.getBoundingClientRect().width??ka),zn=e=>{let t=jn[0];t&&(e.preventDefault(),e.stopPropagation(),In.current={left:{id:t.id,start:Nn(t)},startX:e.clientX,nameStart:Rn()})},Bn=(e,t)=>{let n=jn[t],r=jn[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),In.current={left:{id:n.id,start:Nn(n)},right:{id:r.id,start:Nn(r)},startX:e.clientX,nameStart:0})},Vn=e=>on(t=>{let n={...t};return delete n[e],Le(Ea,n),n});(0,z.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=In.current;if(!n)return;let r=t-n.startX;on(e=>{if(!n.right){let t=Math.max(0,n.nameStart-ka),i=Math.min(Math.min(Oa,n.left.start+t),Math.max(Da,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(Oa,Math.max(Da,n.left.start+r)),a=Math.min(Math.min(Oa,t-Da),Math.max(Math.max(Da,t-Oa),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{In.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{In.current&&(e!==0&&(cancelAnimationFrame(e),n()),In.current=null,on(e=>(Le(Ea,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,z.useEffect)(()=>{let e=()=>on(()=>(Le(Ea,{}),{}));return window.addEventListener(Ne,e),()=>window.removeEventListener(Ne,e)},[]);let Hn=(0,z.useMemo)(()=>({query:r?.query??``,matchCase:r?.matchCase??!1,regex:r?.regex??!1}),[r?.query,r?.matchCase,r?.regex]),Un=r?.mode??`dim`,Wn=(0,z.useDeferredValue)(Hn),Gn=(0,z.useMemo)(()=>({searching:An,query:Wn,mode:Un,sort:a.sort,descending:a.sortDescending,ordered:e?.ordered??!1}),[An,Wn,Un,a.sort,a.sortDescending,e?.ordered]),Kn=(0,z.useMemo)(()=>na(Gn),[Gn]),[qn,Jn]=(0,z.useState)(!1),[Yn,Xn]=(0,z.useState)(null),Zn=(0,z.useRef)(null),Qn=(0,z.useRef)(0),$n=(0,z.useRef)(``),er=(0,z.useRef)(null),tr=(0,z.useRef)(0),nr=(0,z.useRef)(null),rr=(e?.entries.length??0)>1500&&!qn&&va(),G=(0,z.useMemo)(()=>{if(!e)return null;let t=a.sort===`type`,n=[e.path,e.signature,e.tags,e.folderSizes,e.counts,bt,I],r=nr.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=e.entries.length&&(r.entries.length===0||r.entries[0]===e.entries[0]&&r.entries[r.entries.length-1]===e.entries[r.entries.length-1]);if(r&&o&&(!t||r.types))return e.entries.length>r.entries.length&&ua(r.data,e.entries,r.entries.length,e.entries.length,e,bt,I,r.types),r.entries=e.entries,{data:r.data,generation:r.generation,count:e.entries.length,types:r.types};let s=t||(r?.types??!1),c=la(e.entries,e,bt,I,s),l=++tr.current;return nr.current={shape:n,entries:e.entries,data:c,generation:l,types:s},{data:c,generation:l,count:e.entries.length,types:s}},[e?.entries,e?.path,e?.signature,e?.tags,e?.folderSizes,e?.counts,a.sort===`type`,bt,I]),ir=(0,z.useRef)(G);ir.current=G,(0,z.useEffect)(()=>{if(!rr||Zn.current)return;let e=xa(e=>{e.generation===ir.current?.generation&&e.request===Qn.current&&Xn({...e,specKey:$n.current})},()=>Jn(!0));e?(Zn.current=e,er.current=null,Xn(null)):Jn(!0)},[rr]),(0,z.useEffect)(()=>{let e=Zn.current;if(!rr||!e||!G)return;let t=er.current;!t||t.generation!==G.generation?(e.snapshot(G.generation,ia(G.data)),er.current={generation:G.generation,length:G.count}):t.length<G.count?(e.append(G.generation,aa(G.data,t.length,G.count)),er.current={generation:G.generation,length:G.count}):t.length>G.count&&(e.snapshot(G.generation,ia(G.data)),er.current={generation:G.generation,length:G.count})},[rr,G?.generation,G?.count]),(0,z.useEffect)(()=>{let e=Zn.current;if(!rr||!e||!G)return;let t=++Qn.current;$n.current=Kn,e.query(G.generation,t,Gn)},[rr,G?.generation,G?.count,Gn,Kn]),(0,z.useEffect)(()=>()=>{Zn.current?.dispose(),Zn.current=null,er.current=null},[]);let ar=(0,z.useRef)(null),or=(0,z.useMemo)(()=>{if(!G||rr)return null;let e=ar.current,t=G.data;if(e&&e.generation===G.generation&&e.specKey===Kn&&e.matched.length<=G.count){if(e.matched.length<G.count){let n=sa(t.labels,t,e,e.matched.length,Gn);return ar.current={generation:G.generation,specKey:Kn,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=oa(t.labels,t,Gn);return ar.current={generation:G.generation,specKey:Kn,order:n.order,matched:n.matched},n},[G,rr,Gn,Kn]),sr=rr&&!(Yn&&G&&Yn.generation===G.generation&&Yn.specKey===Kn&&Yn.matched.length===G.count),cr=(0,z.useRef)(null),lr=(0,z.useRef)(!1),K=(0,z.useMemo)(()=>{if(!e||!G)return lr.current=!1,[];let t=Yn,n=rr&&t!==null&&t.generation===G.generation&&t.specKey===Kn&&t.matched.length===G.count,r=[e.path,e.signature,e.tags,e.git,e.repositories,bt,A,Gn.searching,Gn.query],i=cr.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(rr&&!n){let t=i!==null&&a&&i.path===e.path&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries===e.entries||i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]);return lr.current=!t,t&&i?i.rows:[]}let o=rr?t===null?null:{order:t.order,matched:t.matched}:or;if(!o)return lr.current=!1,[];lr.current=!1;let s=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=e.repositories?new Set(e.repositories):null,l=(t,n)=>{let r=t.isDirectory?et(bt,t.fullPath):void 0,i=r?.name||t.name;return{key:Na(e.path,n),entry:t,place:r,label:i,ranges:Gn.searching&&o.matched[n]===1?We(i,Gn.query):null,tags:e.tags[t.name]??[],git:s?.get(t.name.toLowerCase())??null,repository:t.isDirectory&&(c?.has(t.name)??!1),cut:A.has(t.fullPath)}},u=i!==null&&a&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(e.entries.length),f=[];for(let t=0;t<o.order.length;t++){let n=o.order[t],r=e.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return cr.current={shape:r,entries:e.entries,path:e.path,byIndex:d,rows:f},f},[e?.entries,e?.tags,e?.path,e?.signature,e?.git,e?.repositories,bt,A,Gn,Kn,G,rr,Yn,or]),ur=lr.current,dr=t&&!e||ur;cn.current=K;let q=(0,z.useMemo)(()=>Kt(a.mode,e?.entries),[a.mode,e?.entries]),fr=q===`grid`;(0,z.useEffect)(()=>{if(!ae()||!e||t||e.entries.length>0&&K.length===0)return;let n=!1,r=requestAnimationFrame(()=>{n||ne(e.path,K.length,e.total)});return()=>{n=!0,cancelAnimationFrame(r)}},[e?.path,e?.entries,e?.entries.length,e?.total,t,K.length]),(0,z.useEffect)(()=>{pt!==0&&V(new Set(cn.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[pt]);let J=Math.max(40,a.iconSize+20),pr=q===`list`&&a.showListCategories===!0,Y=(0,z.useMemo)(()=>{if(!pr)return null;let e=Je(K,Ye,e=>e.entry),t=[],n=[],r=new Map,i=0;for(let a of e){n.push(i),t.push({kind:`header`,key:`header:${a.id}`,label:a.label,items:a.items}),i+=ja;for(let e of a.items)n.push(i),t.push({kind:`row`,key:`row:${e.key}`,row:e}),r.set(e,i),i+=J}return{items:t,offsets:n,rowTops:r,totalHeight:i}},[pr,K,J]),mr=(ht!==void 0||gt!==void 0)&&!An,hr=e?.total,gr=typeof hr==`number`&&Number.isFinite(hr)?Math.max(0,Math.floor(hr)):0,_r=mr?Math.max(K.length,gr):K.length,vr=e?.path??``,yr=Nt.path===vr?Nt.top:0,br=Y?Math.max(0,_r-K.length):0,xr=Y?Y.items.length+br:_r,Sr=Math.max(0,(Y?Y.totalHeight+br*J:_r*J)+Aa-Math.max(1,Nt.height)),Cr=Y?Ia(yr,Nt.height,Y.offsets,Y.totalHeight,xr,J,Aa):Fa(yr,Nt.height,J,_r,K.length,Aa),wr=Cr.start,Tr=Cr.end,Er=Y?Math.min(Tr,Y.items.length):Cr.loadedEnd,Dr=(0,z.useMemo)(()=>Y?[]:K.slice(Math.min(wr,K.length),Er),[Y,K,wr,Er]),Or=(0,z.useCallback)(e=>Y?e<Y.items.length?Y.offsets[e]:Y.totalHeight+(e-Y.items.length)*J:e*J,[Y,J]),kr=Y?0:Cr.pending,Ar=Y?Y.items.length:K.length;(0,z.useEffect)(()=>{sr||K.length===0||xr<=Ar||(wr>=Ar?gt?gt():ht?.():Tr>=Ar&&ht?.())},[ht,gt,K.length,xr,Ar,wr,Tr,sr]),(0,z.useEffect)(()=>{zt();let e=L.current;if(!e||q!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Lt({top:0,height:e.clientHeight,path:Ht.current});let t=()=>Lt(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[q,zt]),(0,z.useLayoutEffect)(()=>{let e=Nt.path!==vr,t=e?0:Math.min(Math.max(0,Nt.top),Sr);(e||t!==Nt.top)&&(zt(),Lt(e=>{let t=e.path===vr?Math.min(Math.max(0,e.top),Sr):0;return e.path===vr&&e.top===t?e:{...e,top:t,path:vr}}));let n=L.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>Sr+1&&n.scrollTo({top:Sr,behavior:`instant`}))},[vr,Nt.path,Nt.top,Sr,zt]),(0,z.useEffect)(()=>{if(r.currentPath){if(q===`list`){let e=K.find(e=>e.entry.fullPath===r.currentPath),t=L.current;if(!e||!t)return;let n=Y?.rowTops.get(e)??K.indexOf(e)*J;(n<t.scrollTop||n+J>t.scrollTop+t.clientHeight)&&Pe(t,Math.max(0,n-t.clientHeight/2))}else xt.current?.scrollIntoView({block:`nearest`})}},[r.currentPath,q,Y,K,J]);let[jr,Mr]=(0,z.useState)({section:0,line:0}),[Nr,Pr]=(0,z.useState)({columns:0,header:44,gap:10,margin:22}),Fr=(0,z.useRef)(null),Ir=(0,z.useMemo)(()=>{if(!fr)return[];if(!Xe)return a.showGridCategories===!1?K.length>0?[{id:`all`,label:``,items:K,headerShown:!1}]:[]:Je(K,Ye,e=>e.entry);let e=[];for(let t of K){let n=Xe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[K,fr,Xe,a.showGridCategories]);(0,z.useLayoutEffect)(()=>{let e=Gt.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Nr.margin;Pr(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,Lr]=(0,z.useState)(0);(0,z.useEffect)(()=>{let e=Gt.current;if(!e||q!==`grid`)return;let t=new ResizeObserver(()=>Lr(e=>e+1));return t.observe(e),()=>t.disconnect()},[q]);let X=(0,z.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Nr.columns),{header:n,gap:r,margin:i}=Nr,o=0;return{items:Ir.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u=a.headerShown===!1?0:n,d={section:a,start:o,height:u+l};return o=d.start+d.height+(s===Ir.length-1?0:i),d}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[Ir,Nr,a.gridSize]),Rr=(0,z.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=X;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(jr.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(jr.line,0),l-1),d=c.section.headerShown===!1?0:i,f=c.start+(u>0?d+u*(n+r):0),p=[],m=320,h=0;for(let o=s;o<e.length&&m>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,m);if(d<=0)continue;let f=c.section.headerShown!==!1&&!(o===s&&u>0),g=Math.ceil(d/t);p.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:f}),h+=(f?i:0)+g*n+(g-1)*r,p.length>1&&(h+=a),m-=d}return{parts:p,top:f,height:h,total:o}},[X,jr]),zr=(0,z.useRef)(null);(0,z.useLayoutEffect)(()=>{let e=Gt.current,t=Fr.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=eo(X,Math.max(0,r-e.clientHeight/2));Mr(e=>e.section===i.section&&e.line===i.line?e:i)},[X.columns,X.tile,X.header,X.gap,X.margin]),(0,z.useLayoutEffect)(()=>{let e=zr.current,t=Gt.current,n=Fr.current;if(zr.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[jr]);let Br=(0,z.useRef)(0),Vr=(0,z.useCallback)(e=>{Br.current===0&&(Br.current=requestAnimationFrame(()=>{Br.current=0;let t=Fr.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=Rr;if(r<a-2||r+i*1.5>a+o){let e=eo(X,Math.max(0,r-i));Mr(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&ht?.()}))},[X,Rr,ht]);(0,z.useEffect)(()=>()=>{zt(),Br.current!==0&&cancelAnimationFrame(Br.current)},[zt]);let Hr=(0,z.useCallback)(e=>{for(let t=0;t<X.items.length;t++){let n=X.items[t].section.items.findIndex(t=>Ce(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/X.columns),i=X.items[t].start+(r>0?X.header+r*(X.tile+X.gap):0);return zr.current={top:i},Mr({section:t,line:r}),!0}return!1},[X]),Ur=(0,z.useCallback)(e=>{let t=e.filter(e=>K.some(t=>Ce(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=K.find(e=>Ce(e.entry.fullPath,n)),i=r?K.indexOf(r):-1,a=r&&Y?.rowTops.get(r)!==void 0?Y.rowTops.get(r):i*J;return V(new Set(t)),R.current=n,q===`list`&&L.current&&i>=0?L.current.scrollTo({top:Math.max(0,a-L.current.clientHeight/2),behavior:`instant`}):Hr(n),!0},[Y,K,J,q,Hr]);(0,z.useEffect)(()=>{let e=wt.current;e&&e.length!==0&&Ur(e)&&(wt.current=null)},[Ur]);let Wr=(0,z.useRef)(0);(0,z.useEffect)(()=>{mt&&Ce(mt.directory,e?.path??``)&&mt.token!==Wr.current&&Ur(mt.paths)&&(Wr.current=mt.token)},[mt,e?.path,Ur]),(0,z.useEffect)(()=>{zr.current=null,Mr({section:0,line:0}),Gt.current&&Gt.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,z.useEffect)(()=>{jr.section<Ir.length||(zr.current=null,Mr({section:0,line:0}),Gt.current&&Gt.current.scrollTo({top:0,behavior:`instant`}))},[Ir.length,jr.section]),(0,z.useEffect)(()=>{r.currentPath&&q===`grid`&&Hr(r.currentPath)},[r.currentPath,Hr,q]);let Gr=Ae(e?.path??``),Kr=(0,z.useMemo)(()=>!Gr&&K.some(e=>!e.entry.isDirectory&&Ke(e.entry.name)),[Gr,K]),qr=Ct(o&&q===`list`&&Kr),Jr=(0,z.useMemo)(()=>!Gr&&(o||qr.mounted)?K.filter(e=>!e.entry.isDirectory&&Ke(e.entry.name)):[],[Gr,K,o,qr.mounted]),Yr=Jr.length,Xr=(0,z.useMemo)(()=>Jr.map(e=>e.entry.fullPath),[Jr]),Zr=(0,z.useMemo)(()=>Jr.slice(0,nn),[Jr,nn]),Qr=(0,z.useMemo)(()=>o||qr.mounted?Je(Zr,qe,e=>e.entry):[],[Zr,o,qr.mounted]),$r=(0,z.useMemo)(()=>Qr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Qr]),ei=Xr.filter(e=>B.has(e)).length,ti=Xr.length>0&&ei===Xr.length,ni=ei>0&&!ti;(0,z.useEffect)(()=>{rn(Sa),Et.current=null,window.clearTimeout(Dt.current)},[e?.path]),(0,z.useEffect)(()=>{o&&q===`list`||(Ut.current=!1)},[o,q]);let ri=(0,z.useMemo)(()=>K.map(e=>e.entry.fullPath),[K]),ii=(0,z.useMemo)(()=>fr?Ir.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Y?Y.items.flatMap(e=>e.kind===`row`?[e.row.entry.fullPath]:[]):ri,[ri,fr,Ir,Y]),ai=(0,z.useMemo)(()=>[...new Set(ri)],[ri]),Z=ai.length>0&&ai.every(e=>B.has(e)),oi=B.size>0&&!Z,si=!vt||An||(e?.entries.length??0)>=(e?.total??0),ci=e=>{if(P)return;if(!si){Et.current=e,vt?.(),window.clearTimeout(Dt.current),Dt.current=window.setTimeout(()=>{Et.current&&(Et.current=null,V(new Set(cn.current.map(e=>e.entry.fullPath))))},Ca);return}let t=e===`rows`?ri:Xr;window.clearTimeout(Dt.current),Et.current=null,V(new Set(t)),R.current=t[0]??null};(0,z.useEffect)(()=>{let e=Et.current;if(!e||!si)return;window.clearTimeout(Dt.current),Et.current=null;let t=e===`rows`?K.map(e=>e.entry.fullPath):Xr;V(new Set(t)),R.current=t[0]??null},[Xr,K,si]);let li=()=>{P||(Z?gi():ci(`rows`))},ui=(0,z.useCallback)((e,t)=>{P||e.length===0||(V(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(R.current=e[0]??null))},[P]),Q=e?.path??``,di=e?.archive?.isArchive===!0,fi=(0,z.useCallback)((e,t)=>{if(P){R.current=t,V(new Set([t]));return}let n=e.ctrlKey||e.metaKey;V(r=>{if(e.shiftKey&&R.current!==null){let e=ri.indexOf(R.current),i=ri.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(ri[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),R.current=t,e}return R.current=t,new Set([t])})},[ri,P]),pi=(0,z.useCallback)((e,t)=>{Wt.current=!1,fi(e,t)},[fi]),mi=(0,z.useCallback)((e,t)=>{Wt.current=!0,fi(e,t)},[fi]),hi=(0,z.useCallback)(e=>{P?(R.current=e,V(new Set([e]))):(R.current=e,V(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[P]),gi=(0,z.useCallback)(()=>{R.current=null,Wt.current=!1,Et.current=null,window.clearTimeout(Dt.current),V(new Set)},[]);(0,z.useEffect)(()=>{if(ft===0||!dt||bn.current===ft||!e?.entries.some(e=>e.fullPath===dt))return;bn.current=ft,R.current=dt,V(new Set([dt])),vn({path:dt,value:De(dt)});let t=K.findIndex(e=>e.entry.fullPath===dt),n=L.current;if(!(t<0||!n)){if(q===`list`){let e=Y?.rowTops.get(K[t])??t*J;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(dt)}"]`)?.scrollIntoView({block:`nearest`})})}},[L,q,Y,e,dt,ft,J,K]),(0,z.useEffect)(()=>{if(!W)return;let e=K.findIndex(e=>e.entry.fullPath===W.path),t=L.current;if(!(e<0||!t)){if(q===`list`){let n=Y?.rowTops.get(K[e])??e*J;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(W.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[L,q,Y,W,J,K]);let _i=(0,z.useCallback)(()=>un(null),[]),vi=(0,z.useCallback)((e,t)=>{tn(F,e.fullPath)||(e.isDirectory?p(e.fullPath,b(t)):m?.(e.fullPath,b(t)))},[F,p,m]),yi=(0,z.useCallback)((e,t,n)=>{tn(F,e.fullPath)||$t({entry:e,x:t,y:n})},[F]),bi=(0,z.useRef)(null),xi=(0,z.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=B.has(n)?[...B]:[n];r.some(e=>tn(F,e))?e.preventDefault():Jt(e,r,!0,t)},[F,B]),Si=(0,z.useCallback)(e=>{if(!Xt(e.dataTransfer))return;e.preventDefault();let t=La(e);bi.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),Ci=(0,z.useCallback)(e=>{if(ot)return;let{paths:t,move:n}=Yt(e),r=bi.current===null?La(e):null,i=bi.current??(r?.dataset.directory===`true`?r.dataset.path??Q:Q);bi.current=null,t.length!==0&&te&&(e.preventDefault(),te(t,i,!e.ctrlKey&&n))},[Q,te,ot]),wi=(0,z.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),ot&&!di||tn(F,t??Q)||!t&&!at||t&&tn(F,t))return;let n=sn.current;t&&!n.has(t)&&V(new Set([t])),t&&(R.current=t);let r=t?n.has(t)?[...n]:[t]:[];un({x:e.clientX,y:e.clientY,paths:r,background:!t}),me().then(On,()=>On(!1))},[at,di,F,Q,ot]),Ti=(0,z.useCallback)(()=>O?.(),[O]),Ei=(e,t)=>{R.current=e,V(new Set([e])),t&&vn({path:e,value:De(e)}),Ti()},Di=fn&&(0,H.jsx)(hn,{initialDirectory:Q,initialName:fn.name,onCancel:()=>pn(null),onCompress:async e=>{let t=await he(fn.paths,e);return t.cancelled?!0:!t.ok||!t.path?(pe(t.error??I(`could_not_create_the_archive`)),!1):(Ei(t.path,!1),!0)}}),Oi=mn&&(0,H.jsx)(En,{confirmLabel:I(`git_commit`),initial:``,onCancel:()=>gn(null),onConfirm:e=>{let t=mn;gn(null),it(Q,e,t).then(e=>{e.ok?Ti():pe(e.message??I(`git_operation_failed`))})},title:I(`git_commit_message`)}),ki=async(e,t=!1)=>{let n=e.filter(e=>!tn(F,e));if(n.length===0)return;let r=t;if(e.some(e=>ye(e)||Ae(e))){let t=[];for(let n of e){let e=ye(n),r=Ae(n);if(!e&&!r)t.push(n);else{if(cn.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){pe(I(r?`the_file_could_not_be_copied`:`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(e?await T(n):await rt(n))}catch(e){pe(e instanceof Error?e.message:I(`the_file_could_not_be_copied`));return}}}n=t,r=!1}await de(n,r)&&(On(!0),ee?.())},ji=async e=>{if(!e||tn(F,e))return;let t=await ge(e);t.cancelled||(t.ok?(wt.current=t.created,Ti(),Te?.()):pe(I(`nothing_on_the_clipboard_could_be_pasted_here`)))},Mi=async(e,t=!1)=>{if(!Q)return;let n=e===null?await ue(Q,t):await ve(Q,e);!n.ok||n.path===null?pe(n.error??I(`could_not_create_the_item`)):(R.current=n.path,V(new Set([n.path])),vn({path:n.path,value:De(n.path)}),Ti())},Ni=e=>{tn(F,e.fullPath)||(V(new Set([e.fullPath])),R.current=e.fullPath,vn({path:e.fullPath,value:e.name}))},Pi=(0,z.useCallback)(e=>vn(t=>t&&{...t,value:e}),[]),Fi=(0,z.useCallback)(()=>vn(null),[]),Ii=(0,z.useCallback)(async()=>{let e=yn.current;if(vn(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=cn.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||tn(F,e.path))return;let r=await ce(e.path,t);r.ok?(gi(),r.path&&k?.(e.path,r.path),Ti(),window.setTimeout(()=>Ti(),250)):pe(r.error??I(`could_not_rename_the_entry`))},[F,gi,k,Ti,I]),Li=async(e,t=!1)=>{let n=e.filter(e=>!tn(F,e));if(n.length===0||(t||Oe)&&!await Ri(n,t))return;let r=t,i=await fe(n,r);if(!i.ok&&i.needsPermanent){if(!await Ri(n,!0))return;r=!0,i=await fe(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await zi(n,r,i.running??[],!1))return;i=await fe(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await zi(n,r,i.running??[],!0);else if(i.ok)gi(),Ti();else{if(i.cancelled){Ti();return}pe(i.error??I(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Ri=(0,z.useCallback)((e,t)=>new Promise(n=>_n({paths:e,permanent:t,resolve:n})),[]),zi=(0,z.useCallback)((e,t,n,r)=>new Promise(i=>_n({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Bi=(0,z.useCallback)(e=>{_n(t=>(t?.resolve(e),null))},[]),Vi=(0,z.useCallback)(()=>Wt.current&&Zt.current!==null,[]),Hi=(0,z.useCallback)(()=>Vi()?$r:ii,[Vi,$r,ii]),Ui=(0,z.useCallback)(e=>{let t=Vi(),n=t?Zt.current:q===`grid`?Gt.current:L.current;if(!n||!t&&q===`list`&&(e===`left`||e===`right`))return;let r=Hi();if(r.length===0)return;let i=R.current&&r.includes(R.current)?R.current:B.size===1?[...B][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,s=i?r.indexOf(i):-1,c=e===`left`?-1:1,l;l=o?e===`left`||e===`right`?r[((s<0?c>0?-1:0:s)+c+r.length)%r.length]:Ba(a,o.getBoundingClientRect(),e)?.dataset.path??(s>=0?r[s+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],l&&(V(new Set([l])),R.current=l,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(l)}"]`)?.scrollIntoView({block:`nearest`})}))},[Hi,B,Vi,q]);(0,z.useEffect)(()=>{if(!E||ln)return;let e=e=>{if(x(e.target))return;xn.current?.();let t=C(e),n=[...B],r=n.length===1?K.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Ui(t.slice(5));else if(t===`home`||t===`end`){let n=Hi();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];V(new Set([r])),R.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else S(w,`copy`,t)&&i(()=>{n.length>0&&ki(n)}),!ot&&S(w,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&le(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&V(new Set(e.created)),Ti())})}),!ot&&S(w,`cut`,t)&&i(()=>{n.length>0&&ki(n,!0)}),!ot&&S(w,`paste`,t)&&i(()=>void ji(Q)),!ot&&S(w,`delete`,t)&&i(()=>{n.length>0&&Li(n)}),!ot&&S(w,`deletePermanently`,t)&&i(()=>{n.length>0&&Li(n,!0)}),S(w,`selectAll`,t)&&i(()=>{ci(Ut.current&&o&&Xr.length>0?`previews`:`rows`)}),S(w,`invertSelection`,t)&&i(()=>{V(new Set(ri.filter(e=>!B.has(e)))),R.current=ri[0]??null}),!ot&&S(w,`rename`,t)&&r&&i(()=>void Ni(r)),S(w,`open`,t)&&r&&!tn(F,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):m?.(r.fullPath)}),!ot&&S(w,`newFolder`,t)&&i(()=>void Mi(null)),!ot&&S(w,`terminal`,t)&&i(()=>void _e(Q)),!ot&&S(w,`properties`,t)&&i(()=>void se(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[ri,F,ki,Mi,Q,E,ln,p,m,Hi,ji,Xr,ot,Li,Ni,K,B,w,o,Ui]);let Wi=U?.running?(0,H.jsx)(Pn,{confirmLabel:U.permanent?I(`delete`):I(`move`),message:U.blocked?I(`programs_are_using_target_close_them_and_try_again`,{programs:ro(U.programs),target:U.paths.length===1?I(`this_item`):I(`count_items`,{count:U.paths.length})}):I(`programs_are_using_target_continue`,{programs:ro(U.programs),target:U.paths.length===1?I(`this_item`):I(`count_items`,{count:U.paths.length})}),onCancel:()=>Bi(!1),onConfirm:U.blocked?void 0:()=>Bi(!0),programs:U.programs??[]}):U?(0,H.jsx)(_t,{confirmLabel:U.permanent?I(`delete`):I(`move`),danger:U.permanent,message:U.permanent?I(`permanently_delete_target_this_cannot_be_undone`,{target:U.paths.length===1?I(`this_item`):I(`count_items`,{count:U.paths.length})}):I(`move_target_to_the_recycle_bin`,{target:U.paths.length===1?I(`this_item`):I(`count_items`,{count:U.paths.length})}),onCancel:()=>Bi(!1),onConfirm:()=>Bi(!0),open:!0,title:U.permanent?I(`delete_permanently`):I(`move_to_the_recycle_bin`)}):null,$=(0,z.useMemo)(()=>{if(!e||B.size===0)return null;let t=ri.find(e=>B.has(e));return t?K.find(e=>e.entry.fullPath===t)?.entry??null:null},[ri,e,K,B]),Gi=(0,z.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:De(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:I(`type`),value:I(`folder`)},{label:I(`location`),value:e.parent??`—`},{label:I(`path`),value:e.path},{label:I(`size`),value:Ee(t)},{label:I(`items`),value:ke(I,n,`k_1_item`,`count_items`)},{label:I(`modified`),value:`—`},{label:I(`created`),value:`—`},{label:I(`attributes`),value:`—`}]}},[e,I]),Ki=(0,z.useMemo)(()=>{if(!$||!e)return null;let t=$.isDirectory?e.folderSizes[$.name]:void 0,n=e.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:I(`type`),value:Qe($.name,$.isDirectory,$.linkTarget,I)},...$.isDirectory&&e.repositories?.includes($.name)?[{label:I(`git`),value:I(`git_repository`)}]:[],...$.isEncrypted?[{label:I(`encryption`),value:I(`password_required`)}]:[],{label:I(`extension`),value:$.isDirectory?`—`:i},{label:I(`location`),value:e.path},{label:I(`full_path`),value:$.fullPath},{label:I(`size`),value:$.isDirectory?t===void 0?`—`:Ee(t):Ee($.size)},...$.isDirectory?[{label:I(`items`),value:`${e.counts[$.name]??`—`}`}]:[],{label:I(`modified`),value:be($.modified),time:$.modified},{label:I(`created`),value:be($.created),time:$.created},{label:I(`link_status`),value:$.linkTarget==null?$.linkCount>1?I(`hard_link`):`—`:$.linkValid?`ok`:I(`broken`)},...$.linkTarget?[{label:I(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:I(`links`),value:String($.linkCount)}]:[],{label:I(`attributes`),value:[$.isHidden?I(`hidden`):``,$.isSystem?I(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:I(`tags`),value:n.join(`, `)}]:[]]}},[e,$,I]),qi=ln?.paths.length===1?ln.paths[0]:null,Ji=qi?K.find(e=>e.entry.fullPath===qi)?.entry:void 0,Yi=Ji?{path:Ji.fullPath,isDirectory:Ji.isDirectory}:null,Xi=(0,z.useMemo)(()=>{let e=new Map(K.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(ln?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[ln,K]),Zi=Ki??Gi,Qi=(0,z.useRef)(Be);Qi.current=Be,(0,z.useEffect)(()=>{Qi.current?.(Zi)},[Be,Zi]);let $i=Fe&&Zi&&(0,H.jsx)(Ai,{info:Zi,onWidth:wn,onWidthCommit:Tn,platform:M,selectionNote:B.size>1?ke(I,B.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:je,videoAutoplay:Me,width:Sn}),ea=t=>{let n=t.entry.fullPath;return(0,H.jsx)(mo,{busy:tn(F,n),current:An&&n===r.currentPath,dim:An&&t.ranges===null,height:J,iconSize:a.iconSize,innerRef:xt,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:wi,onOpen:vi,onRenameCancel:Fi,onRenameChange:Pi,onRenameCommit:Ii,onSelect:pi,onTagEdit:yi,onToggle:hi,openOnSingleClick:v,renaming:W?.path===n?{value:W.value}:null,row:t,selected:B.has(n),showCheckboxes:_,showTarget:Mn,template:Fn,visible:jn},`row:${t.key}`)};return n&&!e?(0,H.jsx)(ns,{children:(0,H.jsx)(Ua,{error:n,t:I})}):!e&&!t?(0,H.jsx)(es,{children:(0,H.jsx)(ts,{children:I(`nothing_selected`)})}):q===`grid`?(0,H.jsxs)(So,{onPointerDown:Ue,children:[(0,H.jsxs)(Co,{children:[(0,H.jsxs)(It,{ref:Gt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||gi()},onContextMenu:e=>wi(e),onDragOver:Si,onDragStart:xi,onDrop:Ci,onScroll:e=>{let t=e.currentTarget;Ze?.(t),Vr(t)},children:[K.length>0&&(_||u)&&(0,H.jsxs)(Bt,{children:[_&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(Pt,{$checked:!P&&Z,$partial:!P&&oi,"aria-label":I(Z?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),li()},title:I(Z?`select_none`:`select_all`),type:`button`,children:Z?(0,H.jsx)(i,{size:10}):oi?(0,H.jsx)(Vt,{}):null}),(0,H.jsx)(`span`,{children:I(Z?`select_none`:`select_all`)})]}),u&&(0,H.jsx)(qt,{descending:a.sortDescending,onChange:l,onToggle:()=>l(a.sort),options:Ma,sort:a.sort})]}),dr?(0,H.jsx)(St,{$size:a.gridSize,children:(0,H.jsx)(co,{size:a.gridSize})}):(0,H.jsxs)(`div`,{ref:Fr,children:[(0,H.jsx)(Do,{"aria-hidden":`true`,style:{height:Rr.top}}),(0,H.jsx)(fo,{busyPaths:F,counts:e?.counts,currentPath:An?r.currentPath:null,groups:Rr.parts,gridSize:a.gridSize,innerRef:xt,onContextMenu:wi,onOpen:p,onOpenFile:m,onRenameCancel:Fi,onRenameChange:Pi,onRenameCommit:Ii,onSelect:pi,onToggle:hi,onTogglePaths:P?void 0:ui,openOnSingleClick:v,renaming:W,searching:An,selected:B,showCheckboxes:_,showTarget:Mn,textTiles:!Xe&&!Gr}),(0,H.jsx)(Do,{"aria-hidden":`true`,style:{height:Math.max(0,Rr.total-Rr.top-Rr.height)}})]}),!t&&!ur&&e&&K.length===0&&(n?(0,H.jsx)(ns,{children:(0,H.jsx)(Ua,{error:n,t:I})}):(0,H.jsx)($o,{children:(0,H.jsx)(ts,{children:An&&r.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`)})})),nt]}),ln&&(0,H.jsx)(tt,{canPaste:Dn,directory:Q,archiveCapabilities:e?.archive,platform:M,allowCompression:!0,menu:ln,onAddToTray:j,onAddFavorite:re,onRemoveFavorite:ie,favoritePaths:N,onExtractArchive:oe,onExtractArchiveEntries:xe,onOpenAsArchive:Se,onAddToStartMenu:we,onArchiveCreated:Ei,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Ti,onGitCommit:gn,onClose:_i,onCompressTo:(e,t)=>pn({paths:e,name:t}),onCopy:ki,onCreateFile:e=>void Mi(e),onCreateFolder:e=>void Mi(null,e),onDelete:Li,onOpen:p,onOpenFile:m,onPaste:ji,onRefresh:Ti,onRename:e=>{let t=K.find(t=>t.entry.fullPath===e)?.entry;t&&Ni(t)},shortcuts:w,target:Yi,targets:Xi}),Di,Oi,Wi]}),$i]}):(0,H.jsxs)(So,{onPointerDown:Ue,children:[(0,H.jsxs)(Co,{children:[(0,H.jsxs)(wo,{"data-scrollbar":`none`,onScroll:e=>{L.current&&L.current.scrollLeft!==e.currentTarget.scrollLeft&&(L.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Ot,style:{gridTemplateColumns:Fn},children:[(0,H.jsxs)(_o,{ref:Ln,children:[_&&(0,H.jsx)(Pt,{$checked:!P&&Z,$partial:!P&&oi,"aria-label":I(Z?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),li()},title:I(Z?`select_none`:`select_all`),type:`button`,children:Z?(0,H.jsx)(i,{size:10}):oi?(0,H.jsx)(Vt,{}):null}),(0,H.jsxs)(To,{onClick:()=>l(`name`),type:`button`,children:[I(`name`),za(a,`name`)]}),(0,H.jsx)(yo,{"aria-label":I(`resize_column`),onDoubleClick:()=>jn[0]&&Vn(jn[0].id),onPointerDown:zn,role:`separator`})]}),jn.map((e,t)=>(0,H.jsxs)(vo,{children:[(0,H.jsxs)(To,{onClick:()=>l(e.id),type:`button`,children:[I(e.label),za(a,e.id)]}),t<jn.length-1&&(0,H.jsx)(yo,{"aria-label":I(`resize_column`),onDoubleClick:()=>Vn(e.id),onPointerDown:e=>Bn(e,t),role:`separator`})]},e.id))]}),(0,H.jsxs)(Eo,{onClick:e=>{e.target===e.currentTarget&&gi()},onContextMenu:e=>wi(e),onDragOver:Si,onDragStart:xi,onDrop:Ci,onScroll:e=>{let t=e.currentTarget;Ot.current&&Ot.current.scrollLeft!==t.scrollLeft&&(Ot.current.scrollLeft=t.scrollLeft),Mt.current=t,jt.current===0&&(jt.current=requestAnimationFrame(()=>{jt.current=0;let e=Mt.current;if(!e||e!==L.current)return;let t=Ht.current;Lt(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:L,children:[dr?(0,H.jsx)(oo,{template:Fn,columns:jn.length}):(0,H.jsxs)(H.Fragment,{children:[wr>0&&(0,H.jsx)(`div`,{style:{height:Y?Or(wr):wr*J}}),Y?Array.from({length:Math.max(0,Tr-wr)},(e,t)=>{let n=wr+t,r=Y.items[n];return r?r.kind===`header`?(0,H.jsx)(uo,{items:r.items,label:r.label,onTogglePaths:P?void 0:ui,selected:B,showCheckboxes:_},r.key):ea(r.row):(0,H.jsx)(so,{height:J},`pending:${n}`)}):Dr.map(ea),kr>0&&Array.from({length:kr},(e,t)=>(0,H.jsx)(so,{height:J},`pending:${t}`)),Tr<xr&&(0,H.jsx)(`div`,{style:{height:Y?Or(xr)-Or(Tr):(_r-Tr)*J}})]}),!t&&!ur&&e&&K.length===0&&(n?(0,H.jsx)(ns,{children:(0,H.jsx)(Ua,{error:n,t:I})}):(0,H.jsx)(es,{children:(0,H.jsx)(ts,{children:An&&r.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`)})}))]}),qr.mounted&&Jr.length>0&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(kt,{$open:qr.expanded,onDoubleClick:en.reset,onPointerDown:en.onPointerDown,onPointerMove:en.onPointerMove,onPointerUp:en.onPointerUp,title:I(`drag_to_resize_double_click_to_reset`)}),(0,H.jsxs)(At,{$dragging:en.dragging,$open:qr.expanded,"data-preview-strip":``,"data-strip-dragging":en.dragging?``:void 0,"data-strip-motion":qr.animating?``:void 0,onPointerEnter:()=>{Ut.current=!0},onPointerLeave:()=>{Ut.current=!1},onTransitionEnd:qr.onTransitionEnd,style:{height:qr.expanded?en.height:0},children:[(0,H.jsxs)(Ft,{children:[_&&!P&&Xr.length>0&&(0,H.jsx)(Pt,{$checked:ti,$partial:ni,"aria-label":I(ti?`select_none`:`select_all`),disabled:P,onClick:e=>{e.stopPropagation(),ti?(Et.current=null,ui(Xr,!1)):ci(`previews`)},title:I(ti?`select_none`:`select_all`),type:`button`,children:ti?(0,H.jsx)(i,{size:10}):ni?(0,H.jsx)(Vt,{}):null}),I(`preview`),(0,H.jsx)(Rt,{children:Yr>nn?`${Zr.length} / ${Yr}`:Yr})]}),(0,H.jsx)(It,{ref:Zt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||gi()},onContextMenu:e=>wi(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||rn(e=>e<Yr?Math.min(Yr,e+Sa):e)},children:(0,H.jsx)(fo,{busyPaths:F,counts:e?.counts,currentPath:An?r.currentPath:null,groups:Qr,gridSize:a.gridSize,onContextMenu:wi,onOpen:p,onOpenFile:m,onSelect:mi,onToggle:hi,onTogglePaths:P?void 0:ui,openOnSingleClick:v,searching:An,selected:B,showCheckboxes:_,showTarget:Mn,textTiles:!1})})]})]}),Qt&&e&&(0,H.jsx)(yt,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>d?.(Qt.entry.name,e,t),onClose:()=>$t(null),tags:e.tags[Qt.entry.name]??[],x:Qt.x,y:Qt.y}),ln&&(0,H.jsx)(tt,{canPaste:Dn,directory:Q,archiveCapabilities:e?.archive,platform:M,allowCompression:!0,menu:ln,onAddToTray:j,onAddFavorite:re,onRemoveFavorite:ie,favoritePaths:N,onExtractArchive:oe,onExtractArchiveEntries:xe,onOpenAsArchive:Se,onAddToStartMenu:we,onArchiveCreated:Ei,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Ti,onGitCommit:gn,onClose:_i,onCompressTo:(e,t)=>pn({paths:e,name:t}),onCopy:ki,onCreateFile:e=>void Mi(e),onCreateFolder:e=>void Mi(null,e),onDelete:Li,onOpen:p,onOpenExternally:g,onOpenFile:m,onSelectEntry:h,onPaste:ji,onRefresh:Ti,onRename:e=>{let t=K.find(t=>t.entry.fullPath===e)?.entry;t&&Ni(t)},shortcuts:w,target:Yi,targets:Xi}),Di,Oi,Wi]}),$i]})}function za(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Ba(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function Va(e,t){return e(t===`extract`?`extracting_in_place`:t===`move`?`moving`:`deleting`)}function Ha(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);if(t===`extract`)return e(`this_archive_is_being_extracted_in_place_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Ua({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,H.jsxs)(rs,{role:`alert`,children:[(0,H.jsx)(is,{children:t(`could_not_open_this_folder`)}),(0,H.jsx)(as,{children:n.trim()}),i.length>0&&(0,H.jsx)(os,{children:i})]})}function Wa(e,t,n,r,i){switch(e){case`type`:return Qe(t.name,t.isDirectory,t.linkTarget,i);case`size`:return io(t,n);case`modified`:return be(t.modified);case`created`:return be(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Ga(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Ka(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Ga(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function qa(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Ja(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Ya(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Ga(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Ja(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Ja(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Xa(e,t){return`${e(`git_changes_inside`)}
${Ya(e,t)}`}function Za({name:e,ranges:t}){if(!t||t.length===0)return(0,H.jsx)(H.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,H.jsx)(Qo,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,H.jsx)(H.Fragment,{children:n})}var Qa=new Map;function $a(e){let t=Qa.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},Qa.set(e,t)}return t}function eo(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function to(e,t,n){let r=$a(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function no(e,t,n){return to(e,e=>{e&&t()},n)}function ro(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function io(e,t){if(!e.isDirectory)return Ee(e.size);let n=t[e.name];return n===void 0?`—`:Ee(n)}function ao({entry:e,size:t=18}){let n=f(),r=(0,z.useRef)(null),[i,a]=(0,z.useState)(!1),s=t>32||j(e.fullPath)?`0px`:`250px`;(0,z.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return no(e,()=>a(!0),s)}},[i,s]);let c=E(i?e.fullPath:null,e.isDirectory,t>32),l=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,u=N(l);return(0,H.jsxs)(ho,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,H.jsx)(xt,{name:e.iconSource.slice(5),size:t}):u?(0,H.jsx)(`img`,{alt:``,height:t,src:u,width:t}):c?(0,H.jsx)(`img`,{alt:``,height:t,src:c,width:t}):e.isDirectory?(0,H.jsx)(o,{size:t}):(0,H.jsx)(xt,{name:bt(e.name),size:t}),e.isEncrypted&&(0,H.jsx)(go,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,H.jsx)(_,{size:Math.max(8,Math.round(t*.52))})})]})}function oo({template:e,columns:t}){return(0,H.jsx)(H.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,H.jsxs)(Oo,{style:{gridTemplateColumns:e},children:[(0,H.jsxs)(No,{children:[(0,H.jsx)(Ao,{style:{flexShrink:0,height:18,width:18}}),(0,H.jsx)(Ao,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,H.jsx)(Ao,{style:{width:t%2==0?44:92}},t))]},r))})}function so({height:e}){return(0,H.jsxs)(ko,{style:{height:e},children:[(0,H.jsx)(Ao,{style:{flexShrink:0,height:18,width:18}}),(0,H.jsx)(Ao,{style:{width:`34%`}})]})}function co({size:e}){return(0,H.jsx)(H.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,H.jsxs)(Mt,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,H.jsx)(Ht,{children:(0,H.jsx)(Ao,{style:{height:e,width:e}})}),(0,H.jsx)(jt,{children:(0,H.jsx)(Ao,{style:{height:9,width:`${t}%`}})})]},n))})}var lo=(0,z.memo)(function({row:t,busy:n,current:a,dim:o,iconSize:s,itemCount:l,showTarget:u,innerRef:d,selected:p,showCheckboxes:m,openOnSingleClick:h,textTiles:g,renaming:v,onRenameChange:y,onRenameCommit:x,onRenameCancel:S,onSelect:C,onToggle:w,onContextMenu:T,onOpen:E,onOpenFile:O}){let k=f(),ee=$e(),A=!Ae(t.entry.fullPath)&&!t.entry.isDirectory&&Ke(t.entry.name),te=g&&!t.entry.isDirectory&&!A&&!n&&!v&&Yi(t.entry.name),j=A||te,M=(0,z.useRef)(null),[ne,re]=(0,z.useState)(!1),[ie,ae]=(0,z.useState)(!1);(0,z.useEffect)(()=>{let e=M.current;if(!e)return;if(!(`IntersectionObserver`in window)){re(!0),ae(j);return}let t=to(e,re,`300px`),n=j?to(e,ae,`0px`):null;return j||ae(!1),()=>{t(),n?.()}},[j]);let N=D(A&&ne?t.entry.fullPath:null,192,t.entry.modified,+!ie),oe=cr(te&&ne?t.entry.fullPath:null,t.entry.modified,+!ie),se=oe?Xi(oe):``,[ce,le]=(0,z.useState)(null),[ue,de]=(0,z.useState)(null);(0,z.useEffect)(()=>{ne||(le(null),de(null))},[ne]);let fe=A?N:null,pe=fe!==null&&ce!==fe&&ue===fe,me=t.entry.fullPath,he=e=>{n||(t.entry.isDirectory?E(me,b(e)):O?.(me,b(e)))};return(0,H.jsxs)(Mt,{$busy:n!==null,$current:a,$dim:o,$image:pe,$selected:p,onClick:e=>{C(e,me),h&&he(e)},onContextMenu:e=>T(e,me),onDoubleClick:e=>{h||he(e)},ref:e=>{M.current=e,a&&d&&(d.current=e)},title:t.entry.name,"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":me,draggable:!v&&!n,children:[m&&(0,H.jsx)(bo,{$checked:p,onClick:e=>{e.stopPropagation(),w(me)},onDoubleClick:e=>e.stopPropagation(),title:k(p?`deselect`:`select`),type:`button`,children:p&&(0,H.jsx)(i,{size:10})}),(0,H.jsxs)(Ht,{children:[fe!==null&&ce!==fe&&(0,H.jsx)(Wt,{$shown:pe,alt:``,decoding:`async`,onError:()=>le(fe),onLoad:()=>de(fe),src:fe}),!pe&&se.length>0&&(0,H.jsx)(wt,{children:se}),!pe&&se.length===0&&(0,H.jsx)(Et,{children:t.place&&ee.useIcons?(0,H.jsx)(Ze,{place:t.place,size:s}):(0,H.jsx)(ao,{entry:t.entry,size:s})}),t.git&&(0,H.jsx)(Bo,{code:t.git,mark:!0,title:t.entry.isDirectory?Xa(k,t.git):Ya(k,t.git)}),t.repository&&(0,H.jsx)(Io,{title:k(`git_repository`),children:(0,H.jsx)(e,{size:9})})]}),(0,H.jsxs)(xo,{children:[v?(0,H.jsx)(po,{onCancel:()=>S?.(),onChange:e=>y?.(e),onCommit:()=>x?.(),value:v.value}):(0,H.jsx)(Ot,{$broken:t.entry.linkValid===!1,children:(0,H.jsx)(Za,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,H.jsxs)(Qt,{tone:`amber`,title:k(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,H.jsx)(_,{size:9}),k(`encrypted`)]}),n&&(0,H.jsxs)(Qt,{gap:4,tone:`danger`,title:Ha(k,n),children:[(0,H.jsx)(Fo,{}),Va(k,n)]}),(0,H.jsx)(L,{enabled:ne,path:me}),t.cut&&(0,H.jsxs)(Wo,{tone:`accent`,title:k(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,H.jsx)(r,{size:9}),k(`cut`)]}),(0,H.jsx)(Gt,{children:t.entry.isDirectory?l===void 0?Qe(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,k):k(`type_count_items`,{type:Qe(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,k),count:l}):k(`type_size`,{type:Qe(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,k),size:Ee(t.entry.size)})}),u&&t.entry.linkTarget&&(0,H.jsxs)(Ko,{$block:!0,$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,H.jsx)(c,{size:9}),(0,H.jsx)(`span`,{children:t.entry.linkTarget})]})]})]})});function uo({label:e,items:t,selected:n,showCheckboxes:r,onTogglePaths:a}){let o=f(),s=t.map(e=>e.entry.fullPath),c=s.length>0&&s.every(e=>n.has(e)),l=!c&&s.some(e=>n.has(e));return(0,H.jsxs)(jo,{children:[r&&a&&s.length>0&&(0,H.jsx)(Pt,{$checked:c,$partial:l,"aria-label":o(c?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),a(s,!c)},title:o(c?`select_none`:`select_all`),type:`button`,children:c?(0,H.jsx)(i,{size:10}):l?(0,H.jsx)(Vt,{}):null}),o(e),(0,H.jsx)(zt,{children:s.length}),(0,H.jsx)(Dt,{})]})}function fo({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:a,searching:o,currentPath:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,textTiles:p,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=f();return(0,H.jsx)(H.Fragment,{children:t.map(t=>{let f=t.items.map(e=>e.entry.fullPath),T=f.filter(e=>l.has(e)).length,E=f.length>0&&T===f.length,D=T>0&&!E,O=t.total!==void 0&&t.items.length<t.total;return(0,H.jsxs)(Lt,{children:[t.headerShown!==!1&&(0,H.jsxs)(Nt,{children:[u&&_&&!O&&f.length>0&&(0,H.jsx)(Pt,{$checked:E,$partial:D,"aria-label":w(E?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(f,!E)},title:w(E?`select_none`:`select_all`),type:`button`,children:E?(0,H.jsx)(i,{size:10}):D?(0,H.jsx)(Vt,{}):null}),w(t.label),(0,H.jsx)(zt,{children:t.total??t.items.length}),(0,H.jsx)(Dt,{})]}),(0,H.jsx)(St,{$size:n,children:t.items.map(t=>(0,H.jsx)(lo,{busy:tn(e,t.entry.fullPath),current:o&&t.entry.fullPath===s,dim:o&&t.ranges===null,iconSize:Ut(n),innerRef:c,itemCount:r?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:d,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:m?.path===t.entry.fullPath?m:null,row:t,selected:l.has(t.entry.fullPath),showCheckboxes:u,showTarget:a,textTiles:p},t.key))})]},t.id)})})}function po({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,z.useRef)(null);return(0,z.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,H.jsx)(Go,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var mo=(0,z.memo)(function({row:t,busy:n,current:a,dim:o,selected:s,showCheckboxes:l,showTarget:u,openOnSingleClick:d,iconSize:p,height:m,template:h,visible:g,folderSizes:v,counts:y,tagColors:b,innerRef:x,renaming:S,onSelect:C,onToggle:w,onContextMenu:T,onOpen:E,onTagEdit:D,onRenameChange:O,onRenameCommit:k,onRenameCancel:ee}){let A=f(),te=$e(),j=t.entry.fullPath,M=(0,z.useRef)(null),[ne,re]=(0,z.useState)(!1);(0,z.useEffect)(()=>{let e=M.current;if(e){if(!(`IntersectionObserver`in window))re(!0);else return to(e,re,`300px`)}},[]);let ie=(0,z.useCallback)(e=>{M.current=e,a&&x&&(x.current=e)},[a,x]);return(0,H.jsxs)(Mo,{$busy:n!==null,$current:a,$dim:o,$height:m,$hidden:t.entry.isHidden,$selected:s,onClick:e=>{C(e,j),d&&!n&&E(t.entry,e)},onContextMenu:e=>T(e,j),onDoubleClick:e=>{!d&&!n&&E(t.entry,e)},ref:ie,style:{gridTemplateColumns:h},"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":j,draggable:!S&&!n,children:[(0,H.jsxs)(No,{children:[l&&(0,H.jsx)(R,{$checked:s,onClick:e=>{e.stopPropagation(),w(j)},onDoubleClick:e=>e.stopPropagation(),title:A(s?`deselect`:`select`),type:`button`,children:s&&(0,H.jsx)(i,{size:10})}),t.place&&te.useIcons?(0,H.jsx)(ho,{children:(0,H.jsx)(Ze,{place:t.place,size:p})}):(0,H.jsx)(ao,{entry:t.entry,size:p}),S?(0,H.jsx)(po,{onCancel:ee,onChange:O,onCommit:k,value:S.value}):(0,H.jsx)(Po,{$broken:t.entry.linkValid===!1,title:t.entry.name,children:(0,H.jsx)(Za,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,H.jsxs)(Qt,{tone:`amber`,title:A(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,H.jsx)(_,{size:9}),A(`encrypted`)]}),n&&(0,H.jsxs)(Qt,{gap:4,tone:`danger`,title:Ha(A,n),children:[(0,H.jsx)(Fo,{}),Va(A,n)]}),(0,H.jsx)(L,{enabled:ne,path:j}),t.git&&(0,H.jsx)(Bo,{code:t.git,title:t.entry.isDirectory?Xa(A,t.git):Ya(A,t.git)}),t.repository&&(0,H.jsxs)(Qt,{tone:`violet`,title:A(`git_repository`),children:[(0,H.jsx)(e,{size:9}),A(`git`)]}),t.cut&&(0,H.jsxs)(Wo,{tone:`accent`,title:A(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,H.jsx)(r,{size:9}),A(`cut`)]}),u&&t.entry.linkTarget&&(0,H.jsxs)(Ko,{$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,H.jsx)(c,{size:9}),(0,H.jsx)(`span`,{children:t.entry.linkTarget})]})]}),g.map(e=>(0,H.jsx)(qo,{children:e.id===`tags`?(0,H.jsx)(Jo,{onClick:e=>{e.stopPropagation(),D(t.entry,e.clientX,e.clientY)},title:A(`edit_tags`),type:`button`,children:t.tags.length>0?t.tags.map((e,t)=>{let n=b?.[e]??`#64748b`;return(0,H.jsx)(Yo,{$color:n,$ink:I(n),children:e},`${e}:${t}`)}):(0,H.jsx)(Xo,{children:`+`})}):e.id===`linkStatus`&&t.entry.linkValid===!1?(0,H.jsx)(Zo,{children:A(`broken`)}):e.id===`modified`?(0,H.jsx)(sn,{value:t.entry.modified}):e.id===`created`?(0,H.jsx)(sn,{value:t.entry.created}):Wa(e.id,t.entry,v,y,A)},e.id))]})}),ho=s.span`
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
`,go=s.span`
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
`,_o=s.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,vo=s.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,yo=s.span`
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
`,bo=s(R)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,xo=s(jt)`
    user-select: none;
`,So=s.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Co=s.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,wo=s.div`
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
`,To=s.button`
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
`,Eo=s.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Do=s.div`
    flex: none;
`,Oo=s.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,ko=s.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Ao=s.span`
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
`,jo=s(Nt)`
    height: ${ja}px;
    margin: 0;
    padding: 0 12px;
    box-sizing: border-box;
    flex-shrink: 0;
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
`;function Fo(){return(0,H.jsx)(Zt,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Io=s.span`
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
`;function Lo(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Ro(e){return`color-mix(in srgb, ${Lo(e)} 62%, var(--text-primary))`}function zo(e,t){return`color-mix(in srgb, ${Lo(e)} ${t}%, transparent)`}function Bo({code:e,title:t,mark:n=!1}){let r=n?Uo:Ho;return(0,H.jsx)(Vo,{$mark:n,title:t,children:Ka(e).map(t=>(0,H.jsx)(r,{$tone:qa(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Vo=s.span`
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
`,Wo=s(Qt)`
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
    ${h}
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
`;export{en as _,fa as a,na as c,En as d,hn as f,$t as g,an as h,va as i,Qi as l,on as m,pa as n,da as o,sn as p,xa as r,ca as s,Ra as t,Ai as u};