const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-v4XYzPRC.js","assets/three.core-C3sDzZx_.js","assets/BufferGeometryUtils-DAuFGccR.js","assets/OBJLoader-B7gxoXGs.js","assets/MTLLoader-CBDCDgQy.js","assets/STLLoader-VJGOcLBr.js","assets/PLYLoader-BTS0g1S2.js","assets/FBXLoader-G-o_fFED.js","assets/fflate.module-C3Z6NVED.js","assets/ColladaLoader-By3vzv8R.js","assets/TDSLoader-tFEim--C.js","assets/3MFLoader-CkrcvV_q.js","assets/AMFLoader-DqfIET-h.js","assets/USDLoader-CmmrNTtH.js","assets/three.module-DBtdwdAP.js","assets/OrbitControls-n0dh6gXg.js"])))=>i.map(i=>d[i]);
import{$ as e,Ct as t,J as n,L as r,O as i,Sn as a,Y as o,_n as s,ct as c,ft as l,gn as u,i as d,ln as f,pn as p,pt as m,r as h,un as g,ut as _,yn as v}from"./panel-Co6G2Po3.js";import{F as y,G as b,L as x,N as S,P as C,j as w,r as T}from"./share-CRDOAdoS.js";import{Ct as E,Et as D,O,St as k,Tt as ee,V as A,Y as j,dt as te,f as ne,lt as re,rt as ie,vt as M,wt as N,xt as ae,yt as P}from"./files-ChirYGqF.js";import{A as oe,E as se,M as ce,b as le,c as ue,d as de,i as fe,p as pe,s as me,w as he,x as F,y as ge}from"./dialogs-Bjcbh0Wn.js";import{A as _e,B as ve,E as ye,G as be,J as xe,M as Se,N as Ce,O as we,Q as Te,S as Ee,U as De,m as Oe,n as ke,o as Ae,p as je,r as Me,rt as Ne,z as Pe}from"./scrollbars-DXht8j6m.js";import{a as Fe,c as Ie,i as Le,l as Re,o as ze,r as Be,t as Ve,u as He}from"./storage-CPDWz4jZ.js";import{i as Ue,l as We,n as Ge,r as Ke,t as qe,u as Je}from"./grouping-DQZgo7fv.js";import{c as Ye,f as Xe,g as Ze,h as Qe,l as $e,m as et,r as tt,u as nt}from"./ssh-BtYRCJtw.js";import{i as rt,n as it,r as at,s as ot}from"./buttons-DLuGu8S5.js";import{i as st,n as ct,r as I,t as lt}from"./dialog-BH-0RR8g.js";import{a as ut,i as dt,n as ft,o as pt}from"./inputs-Bv7C_c2g.js";import{n as mt,t as ht}from"./ConfirmDialog-R6F2fJb1.js";import{t as gt}from"./SelectMenu-D6JXETiX.js";import{n as _t,o as L,r as R}from"./TagPicker-CywRkyRy.js";import{n as vt,t as yt}from"./fileTypes-BXPSLKS0.js";import{C as bt,E as xt,S as St,T as Ct,_ as wt,a as Tt,b as Et,c as z,d as Dt,f as Ot,g as kt,h as At,i as jt,l as Mt,m as Nt,n as Pt,o as Ft,p as It,r as Lt,s as Rt,t as zt,u as B,v as Bt,w as Vt,x as Ht,y as Ut}from"./EntryTiles-DXh-UrPf.js";import{n as Wt,t as Gt}from"./GridSortControls-DCzg7J47.js";import{i as Kt,n as qt,r as Jt}from"./FileTray-B_0xo2PQ.js";import{a as Yt,r as Xt}from"./atoms-1N6FtGkf.js";var V=a(v(),1);async function Zt(){return p.available?Qt((await p.request(`fs.busy`)).entries??[]):{}}function Qt(e){let t={};for(let n of e)t[Pe(n.path)]=n.kind;return t}function $t(e,t){let n=Pe(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=ve(n);if(r===null)return null;n=Pe(r)}return null}var en=Date.now(),tn=new Set,H=null,U=()=>{if(je()){en=Date.now();for(let e of tn)e()}};Oe(e=>{e&&U()});function nn(e){return tn.add(e),H===null&&(H=window.setInterval(U,1e3)),()=>{tn.delete(e),tn.size===0&&H!==null&&(window.clearInterval(H),H=null)}}function rn(){return en}var W=g();function an({value:e}){let t=(0,V.useSyncExternalStore)(nn,rn);return(0,W.jsx)(W.Fragment,{children:Se(e,t)})}var on=Ne(),sn=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],cn=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],ln=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],un=ln.filter(e=>e.value===`none`||e.value===`aes256`),dn=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],fn=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function pn({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=f(),a=(0,V.useRef)(null),[o,s]=(0,V.useState)(e),[c,l]=(0,V.useState)(t),[u,d]=(0,V.useState)(`zip`),[p,m]=(0,V.useState)(`5`),[h,g]=(0,V.useState)(`default`),[_,v]=(0,V.useState)(`none`),[y,b]=(0,V.useState)(``),[x,S]=(0,V.useState)(`0`),[C,T]=(0,V.useState)(!1);mt({onCancel:n,initialFocus:a}),(0,V.useEffect)(()=>{a.current?.select()},[]);let E=sn.find(e=>e.value===u)??sn[0],D=u===`zip`||u===`zipx`,O=D||u===`7z`,k=u===`7z`?un:ln,ee=O&&_!==`none`,A=u===`zip`||u===`7z`,j=async()=>{if(C||!c.trim()||!o||ee&&y.length===0)return;T(!0);let e=r({directory:o,name:c.trim(),format:u,level:E.level?Number(p):0,method:D?h:null,encryption:O?_:`none`,password:ee?y:void 0,splitSize:A?Number(x):0});n(),await e};return(0,on.createPortal)((0,W.jsx)(I,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!C&&n()},children:(0,W.jsxs)(mn,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(G,{children:i(`compress_to`)}),(0,W.jsxs)(hn,{children:[(0,W.jsx)(gn,{children:i(`archive_name`)}),(0,W.jsx)(_n,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&j()}}),(0,W.jsx)(vn,{children:E.extension})]}),(0,W.jsxs)(hn,{children:[(0,W.jsx)(gn,{children:i(`format`)}),(0,W.jsx)(gt,{onChange:e=>{let t=e;d(t),t!==`zip`&&t!==`zipx`&&t!==`7z`?(v(`none`),b(``)):t===`7z`&&_!==`none`&&_!==`aes256`&&v(`aes256`)},options:sn.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,W.jsxs)(hn,{children:[(0,W.jsx)(gn,{children:i(`method`)}),(0,W.jsx)(gt,{disabled:!D,onChange:g,options:cn.map(e=>({...e,label:i(e.label)})),value:D?h:`default`,width:236,zIndex:3700})]}),(0,W.jsxs)(hn,{children:[(0,W.jsx)(gn,{children:i(`encryption`)}),(0,W.jsx)(gt,{disabled:!O,onChange:e=>{v(e),e===`none`&&b(``)},options:k.map(e=>({...e,label:i(e.label)})),value:O?_:`none`,width:236,zIndex:3700})]}),ee&&(0,W.jsxs)(hn,{children:[(0,W.jsx)(gn,{children:i(`password`)}),(0,W.jsx)(_n,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,W.jsxs)(hn,{children:[(0,W.jsx)(gn,{children:i(`split_volumes`)}),(0,W.jsx)(gt,{disabled:!A,onChange:S,options:dn.map(e=>({...e,label:i(e.label)})),value:A?x:`0`,width:236,zIndex:3700})]}),(0,W.jsxs)(hn,{children:[(0,W.jsx)(gn,{children:i(`compression_level`)}),(0,W.jsx)(gt,{disabled:!E.level,onChange:m,options:fn.map(e=>({...e,label:i(e.label)})),value:E.level?p:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,W.jsxs)(hn,{$stack:!0,children:[(0,W.jsx)(gn,{children:i(`destination`)}),(0,W.jsxs)(yn,{children:[(0,W.jsx)(bn,{title:o,children:o}),(0,W.jsx)(Sn,{disabled:C,onClick:()=>void w(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,W.jsxs)(xn,{children:[(0,W.jsx)(Sn,{disabled:C,onClick:n,type:`button`,children:i(`cancel`)}),(0,W.jsx)(Cn,{disabled:C||!c.trim()||ee&&y.length===0,onClick:()=>void j(),type:`button`,children:i(C?`compressing`:`compress`)})]})]})}),document.body)}var mn=s(ct)`
    width: min(490px, 100%);
    padding: 18px;
`,G=s(st)`
    margin: 0 0 18px;
`,hn=s.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,gn=s.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,_n=s(dt)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,vn=s.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,yn=s.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,bn=s.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xn=s(lt)`
    margin-top: 20px;
`,Sn=s(ot)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,Cn=s(rt)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function wn({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=f(),[c,l]=(0,V.useState)(t),[u,d]=(0,V.useState)(i??r?.[0]?.value),p=(0,V.useRef)(null);mt({onCancel:a,initialFocus:p,stopOtherKeys:!1}),(0,V.useEffect)(()=>{p.current?.select()},[]);let m=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,on.createPortal)((0,W.jsx)(I,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,W.jsxs)(Tn,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(En,{as:`h3`,children:e}),(0,W.jsx)(Dn,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:p,value:c}),r&&r.length>0&&(0,W.jsx)(On,{children:r.map(e=>(0,W.jsx)(kn,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,W.jsxs)(An,{children:[(0,W.jsx)(at,{onClick:a,type:`button`,children:s(`cancel`)}),(0,W.jsx)(jn,{disabled:c.trim().length===0,onClick:m,type:`button`,children:n})]})]})}),document.body)}var Tn=s(ct)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,En=s(st)`
    margin-bottom: 14px;
    font-size: 13px;
`,Dn=s(ft)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,On=s.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,kn=s.button`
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
`,An=s(lt)`
    margin-top: 18px;
`,jn=s(rt)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Mn({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=f(),o=(0,V.useRef)(null);return mt({onCancel:r,initialFocus:o}),(0,on.createPortal)((0,W.jsx)(I,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,W.jsxs)(Pn,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(st,{children:a(`the_program_is_running`)}),(0,W.jsx)(Fn,{children:t}),(0,W.jsx)(In,{children:e.map(e=>(0,W.jsx)(Nn,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,W.jsxs)(lt,{children:[(0,W.jsx)(ot,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,W.jsx)(it,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Nn({program:e,title:t}){let n=k(e.path,!1,!0);return(0,W.jsxs)(Ln,{title:e.path,children:[(0,W.jsx)(Rn,{children:n?(0,W.jsx)(zn,{alt:``,src:n}):(0,W.jsx)(Bn,{})}),(0,W.jsxs)(Vn,{children:[(0,W.jsx)(Hn,{children:e.name}),(0,W.jsx)(Un,{children:t})]})]})}var Pn=s(ct)`
    width: min(520px, 100%);
`,Fn=s.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,In=s.div`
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
`,Ln=s.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Rn=s.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,zn=s.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Bn=s.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Vn=s.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Hn=s.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Un=s.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;async function Wn(e){return p.available?await p.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function Gn(e){return p.available?await p.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var Kn=4,qn=1024,Jn=new Map,Yn=new Map,Xn=[],Zn=0;Oe(()=>{je()&&nr()});function Qn(e,t){return`${t} ${e}`}function $n(e){if(!Jn.has(e))return;let t=Jn.get(e)??null;return Jn.delete(e),Jn.set(e,t),t}function er(e,t){for(Jn.delete(e),Jn.set(e,t);Jn.size>qn;){let e=Jn.keys().next().value;if(e===void 0)break;Jn.delete(e)}}function tr(e){return e.error==null?typeof e.text==`string`&&e.text.length>0?{cache:!0,text:e.text}:{cache:!0,text:null}:{cache:!1,text:null}}function nr(){if(je())for(;Zn<Kn&&Xn.length>0;){let e=0;for(let t=1;t<Xn.length;t++)Xn[t].priority<Xn[e].priority&&(e=t);K(Xn.splice(e,1)[0])}}function K(e){e.started=!0,Zn+=1,Gn(e.path).then(t=>{let n=tr(t);n.cache&&er(e.key,n.text),rr(e,n.text)},()=>rr(e,null))}function rr(e,t){if(!e.settled){e.settled=!0,Yn.get(e.key)===e&&Yn.delete(e.key),--Zn,nr();for(let n of e.waiters)n(t)}}function ir(e){if(e.settled||e.started)return;e.settled=!0,Yn.delete(e.key);let t=Xn.indexOf(e);t>=0&&Xn.splice(t,1)}function ar(e,t,n,r){let i=$n(e);if(i!==void 0)return r(i),()=>{};let a=Yn.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},Yn.set(e,a),Xn.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),nr(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&ir(a)},0))}}function or(e,t=0,n=0){let r=e?Qn(e,t):null,[i,a]=(0,V.useState)(null);if((0,V.useEffect)(()=>{if(!r||!e){a(null);return}let t=$n(r);if(t!==void 0)a({key:r,text:t});else return a(null),ar(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=$n(r);return o===void 0?null:o}function sr(e){return Number.isFinite(e)&&e>0?e:0}function cr(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function q(e,t){e.volume=t,e.muted=t<=0}function lr(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=sr(t);return r>0?Math.min(n,r):n}var ur=.05;function J(e,t,n,r){let i=sr(r);return e||t&&i>0&&n>=i-ur?`replay`:t?`play`:`pause`}function dr(e,t,n,r){return J(e,t,n,r)}function Y(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}var fr=`yafm.preview.volume`,X=`yafm.preview.volume.audible`,pr=null,mr=null,hr=new Set;function gr(){return pr??=cr(Le(fr,1))}function _r(){if(mr===null){let e=gr(),t=e>0?e:cr(Le(X,1));mr=t>0?t:1}return mr}function vr(e){let t=cr(e),n=t!==gr();if(t>0&&t!==_r()&&(mr=t,ze(X,t)),n){pr=t,ze(fr,t);for(let e of hr)e()}}function yr(e){return hr.add(e),()=>{hr.delete(e)}}function br(){return(0,V.useSyncExternalStore)(yr,gr,gr)}function xr(){let e=br();return{volume:e,changeVolume:e=>vr(e),toggleMute:()=>vr(e>0?0:_r())}}function Sr(e,t,n){let r=br(),[i,a]=(0,V.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,V.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{vr(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:_r())}}var Cr={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function wr(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var Tr=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??Cr,this.durationMs=n.durationMs??160,this.level=wr(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=wr(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=wr(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},Er=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new Tr(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=cr(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=cr(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),q(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),q(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),q(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||q(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),q(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function Dr(e,t,n,r=!0){let i=(0,V.useRef)(null);i.current??=new Er;let a=i.current;return(0,V.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,V.useEffect)(()=>()=>a.dispose(),[a]),a}function Or({size:e=16,...t}){return(0,W.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,W.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,W.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,W.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function kr({size:e=16,...t}){return(0,W.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,W.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,W.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function Ar(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var jr=s.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,Mr=s(jr)`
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
`,Nr=s.button`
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
`,Pr=s.div`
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
`,Fr=s.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Ir=s.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,Z=s.button`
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
`,Lr=s.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function Rr({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,W.jsxs)(Lr,{"data-media-volume":``,onClick:Ve,onKeyUp:Ve,onPointerUp:Ve,children:[(0,W.jsx)(Z,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,W.jsx)(kr,{size:15}):(0,W.jsx)(Or,{size:15})}),(0,W.jsx)(ut,{$fill:pt(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var zr=s.div`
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
`,Br=s.span`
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
`;function Vr({src:e,autoplay:n}){let r=f(),i=(0,V.useRef)(null),a=(0,V.useRef)(!1),[o,s]=(0,V.useState)(!1),[c,l]=(0,V.useState)(!1),[u,d]=(0,V.useState)(0),[p,h]=(0,V.useState)(0),[g,_]=(0,V.useState)(!1),{volume:v,changeVolume:y,toggleMute:b}=xr(),x=Dr(i,v,e,!g);(0,V.useEffect)(()=>{a.current=!1,s(!1),l(!1),d(0),h(0),_(!1)},[e]);let S=()=>{let e=i.current;if(!e)return;let t=x.isPausing()?`play`:J(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(s(!1),x.pause(e)):(t===`replay`&&(e.currentTime=0,h(0)),s(!0),x.play(e,()=>{i.current===e&&s(!1)}))};return g?(0,W.jsxs)(zr,{children:[(0,W.jsx)(Ur,{"aria-hidden":!0,children:(0,W.jsx)(m,{size:76})}),(0,W.jsx)(Br,{children:r(`cannot_play_this_format_here`)})]}):(0,W.jsxs)(Hr,{onClick:S,onPointerEnter:()=>l(!0),onPointerLeave:()=>l(!1),children:[(0,W.jsx)(`audio`,{autoPlay:n,onCanPlay:e=>{if(!n||a.current)return;a.current=!0;let t=e.currentTarget;s(!0),x.play(t,()=>{i.current===t&&s(!1)})},onDurationChange:e=>d(sr(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;x.handleEnded(t),s(!1),h(sr(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(s(!1),_(!0))},onLoadedMetadata:e=>{d(sr(e.currentTarget.duration)),h(e.currentTarget.currentTime)},onPause:e=>{x.handlePause(e.currentTarget),s(!1)},onPlay:e=>{x.handlePlay(e.currentTarget),s(!0)},onSeeked:e=>{h(e.currentTarget.currentTime),s(!e.currentTarget.paused&&!x.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||h(e.currentTarget.currentTime)},preload:`metadata`,ref:i,src:e},e),(0,W.jsx)(Ur,{"aria-hidden":!0,children:(0,W.jsx)(m,{size:76})}),!o&&(0,W.jsx)(Nr,{$play:!0,$visible:!0,"aria-label":r(`play`),onClick:e=>{e.stopPropagation(),S()},title:r(`play`),type:`button`,children:(0,W.jsx)(t,{size:28})}),(0,W.jsxs)(Pr,{$visible:c,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Fr,{children:[(0,W.jsx)(`span`,{children:Ar(p)}),(0,W.jsx)(`span`,{children:Ar(u)})]}),(0,W.jsxs)(Ir,{children:[(0,W.jsx)(ut,{$fill:pt(p,0,u),"aria-label":r(`seek`),max:u,min:0,onChange:e=>{let t=i.current;if(!t)return;let n=lr(Number(e.target.value),sr(t.duration));t.currentTime=n,h(n)},step:.1,type:`range`,value:Math.min(p,u)}),(0,W.jsx)(Rr,{muteLabel:r(`mute`),onToggleMute:b,onVolumeChange:y,unmuteLabel:r(`unmute`),volume:v,volumeLabel:r(`volume`)})]})]})]})}var Hr=s(jr)`
    cursor: pointer;
`,Ur=s.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,Wr=960,Gr=540;function Kr({path:e,poster:r,videoAudio:i,videoAutoplay:a}){let o=f(),[s,c]=(0,V.useState)(`connecting`),[l,u]=(0,V.useState)(!1),[d,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(0),[g,_]=(0,V.useState)(0),[v,y]=(0,V.useState)(null),[b,x]=(0,V.useState)(null),{volume:S,changeVolume:C,toggleMute:w}=Sr(i,a,e),T=(0,V.useRef)(null),E=(0,V.useRef)(null),D=(0,V.useRef)(null),k=(0,V.useRef)(null),ee=(0,V.useRef)(b),j=(0,V.useRef)(0),te=(0,V.useRef)(a),re=(0,V.useRef)(s),ie=(0,V.useRef)(!1),M=(0,V.useRef)(!1),N=(0,V.useRef)(!1),ae=(0,V.useRef)(!1),P=(0,V.useRef)(!0),oe=(0,V.useRef)(0);ee.current=b,te.current=a,re.current=s;let se=e=>{let t=ee.current?.key;u(!0);let n=()=>{ee.current?.key===t&&E.current===e&&(N.current=!1,u(!1))};try{e.play().catch(n)}catch{n()}},ce=()=>{ie.current||(ie.current=!0,N.current=!1,ae.current=!1,u(!1),c(`error`))},le=(t,n)=>{let r=k.current;if(!r)return;let i=j.current,a=lr(t,i);if(i>0&&a>=i){M.current=!0,N.current=!1,ae.current=!1,E.current?.pause(),u(!1),_(i);return}let o=Y(a*1e3,i*1e3);D.current=null,y(null),M.current=!1,ae.current=!1,N.current=n,u(n),_(a),x({key:++oe.current,url:A(r,e,o,Wr,Gr),offsetSeconds:o/1e3})};(0,V.useEffect)(()=>{let t=!0;return c(`connecting`),u(!1),p(!1),h(0),_(0),y(null),x(null),ie.current=!1,D.current=null,M.current=!1,N.current=!1,ae.current=!1,P.current=!0,k.current=null,j.current=0,ee.current=null,(async()=>{let n=await O();if(!t)return;if(!n){ce();return}let r=await ne(n,e);if(!t)return;if(!r){ce();return}k.current=n;let i=sr(r.durationMs/1e3);j.current=i,h(i),x({key:++oe.current,url:A(n,e,0,Wr,Gr),offsetSeconds:0})})(),()=>{t=!1}},[e]),(0,V.useEffect)(()=>Oe(e=>{let t=E.current;t&&(e?ae.current&&(ae.current=!1,!M.current&&re.current===`ready`&&t.paused&&se(t)):t.paused||(ae.current=!0,t.pause()))}),[]),(0,V.useEffect)(()=>{let e=E.current;e&&q(e,S)},[S,b?.key]);let ue=()=>{if(s!==`ready`)return;let e=E.current;if(!e)return;let t=ee.current?.offsetSeconds??0,n=dr(M.current,e.paused,t+e.currentTime,j.current);n===`replay`?le(0,!0):n===`pause`?(N.current=!1,ae.current=!1,e.pause(),u(!1)):se(e)},de=(e,t)=>{if(e!==E.current||ee.current?.key!==t.key)return;if(j.current<=0){let t=sr(e.duration);t>0&&(j.current=t,h(t))}c(`ready`),_(t.offsetSeconds);let n=P.current;P.current=!1;let r=(n?te.current:N.current)&&je();N.current=!1,r&&se(e)},fe=e=>{e===E.current&&(M.current=!0,N.current=!1,ae.current=!1,u(!1),_(j.current))},pe=e=>{let t=lr(e,j.current);D.current=t,y(t)},me=()=>{let e=D.current;e!==null&&(D.current=null,y(null),le(e,(l||N.current)&&!M.current))},he=e=>{e===E.current&&e.error?.code!==1&&ce()};return s===`error`?(0,W.jsxs)(zr,{children:[r?(0,W.jsx)(`img`,{alt:``,src:r}):(0,W.jsx)(n,{size:64}),(0,W.jsx)(Br,{children:o(`cannot_play_this_format_here`)})]}):(0,W.jsxs)(Mr,{onClick:ue,onPointerEnter:()=>p(!0),onPointerLeave:()=>p(!1),ref:T,children:[s!==`ready`&&(r?(0,W.jsx)(zr,{children:(0,W.jsx)(`img`,{alt:``,src:r})}):(0,W.jsx)(n,{size:64})),b&&(0,W.jsx)(`video`,{controls:!1,onDurationChange:e=>{if(j.current>0)return;let t=sr(e.currentTarget.duration);t>0&&(j.current=t,h(t))},onEnded:e=>fe(e.currentTarget),onError:e=>he(e.currentTarget),onLoadedMetadata:e=>de(e.currentTarget,b),onPause:e=>{e.currentTarget===E.current&&!M.current&&u(!1)},onPlay:e=>{e.currentTarget===E.current&&u(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==E.current||M.current)return;let n=j.current,r=b.offsetSeconds+t.currentTime;_(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:r??void 0,preload:`auto`,ref:E,src:b.url},b.key),s===`connecting`&&(0,W.jsx)(Br,{children:o(`loading`)}),s===`ready`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Nr,{$play:!0,$visible:!l,"aria-label":o(`play`),onClick:e=>{e.stopPropagation(),ue()},title:o(`play`),type:`button`,children:(0,W.jsx)(t,{size:28})}),(0,W.jsxs)(Pr,{$visible:d,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Fr,{children:[(0,W.jsx)(`span`,{children:Ar(g)}),(0,W.jsx)(`span`,{children:Ar(m)})]}),(0,W.jsxs)(Ir,{children:[(0,W.jsx)(ut,{$fill:pt(v??g,0,m||0),"aria-label":o(`seek`),max:m||0,min:0,onBlur:me,onChange:e=>pe(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&me()},onPointerCancel:me,onPointerUp:me,step:.1,type:`range`,value:Math.min(v??g,m||0)}),(0,W.jsx)(Rr,{muteLabel:o(`mute`),onToggleMute:w,onVolumeChange:C,unmuteLabel:o(`unmute`),volume:S,volumeLabel:o(`volume`)})]})]})]})]})}function qr(e){return e.replace(/\/+$/,``)}function Jr(e,t,n){return`${qr(e)}/model?path=${encodeURIComponent(t)}`+(n?`&format=${n}`:``)}function Yr(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e&&e!==`.`&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function Xr(e,t,n){return`${qr(e)}/model?path=${encodeURIComponent(t)}&resource=${encodeURIComponent(Yr(n))}`}function Zr(e,t,n){if(!n||/^(?:data|blob):/i.test(n))return n;let r=qr(e),i=r?`${r}/`:``,a=n=>{if(n===`model`||n.startsWith(`model?`)||n.startsWith(`model/`))return null;let r=n.split(/[?#]/,1)[0];if(!r)return null;let i=Yr(r);return i?Xr(e,t,i):null};if(/^[a-z][a-z0-9+.-]*:/i.test(n)||n.startsWith(`//`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return n}if(n.startsWith(`/`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return!r&&!n.startsWith(`/model?`)&&!n.startsWith(`/data/`)?a(n.slice(1))??n:n}return Xr(e,t,n)}function Qr(e){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0}function $r(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return{format:typeof t.format==`string`?t.format:``,meshes:Qr(t.meshes),vertices:Qr(t.vertices),triangles:Qr(t.triangles),materials:Qr(t.materials),animations:Qr(t.animations),width:Qr(t.width),height:Qr(t.height),depth:Qr(t.depth)}}async function ei(e,t){try{let n=await fetch(`${qr(e)}/modelinfo?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?$r(await n.json()):null}catch{return null}}async function ti(e){try{return await ei(await M(),e)}catch{return null}}function ni(e){let t=new Set;e.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let r=n.material;Array.isArray(r)?r.forEach(e=>t.add(e)):r&&t.add(r)});for(let e of t){for(let t of Object.values(e)){let e=t;e&&typeof e==`object`&&e.isTexture&&e.dispose()}e.dispose()}}function ri(e,t=!1){return new e.MeshStandardMaterial({color:t?0xffffff:0xaab8c8,metalness:.22,roughness:.58,vertexColors:t,side:e.DoubleSide})}function ii(e,t){if(!t)return e;let n=e,r=n.parse;return n.parse=function(...e){return t(),r.apply(this,e)},e}async function ai(e,t,n,r,i,a,o={}){let{onProgress:s,onParseStart:c}=o;switch(t){case`.glb`:case`.gltf`:case`.vrm`:case`.blend`:{let{GLTFLoader:e}=await L(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-v4XYzPRC.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]));return(await ii(new e(n),c).loadAsync(a,s)).scene}case`.obj`:{let{OBJLoader:e}=await L(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-B7gxoXGs.js`);return{OBJLoader:e}},__vite__mapDeps([3,1])),t=ii(new e(n),c),o=`${Ee(i).replace(/\.[^.]+$/,``)}.mtl`;try{let{MTLLoader:e}=await L(async()=>{let{MTLLoader:e}=await import(`./MTLLoader-CBDCDgQy.js`);return{MTLLoader:e}},__vite__mapDeps([4,1])),a=await new e(n).loadAsync(Xr(r,i,o));a.preload(),t.setMaterials(a)}catch{}return await t.loadAsync(a,s)}case`.stl`:{let{STLLoader:t}=await L(async()=>{let{STLLoader:e}=await import(`./STLLoader-VJGOcLBr.js`);return{STLLoader:e}},__vite__mapDeps([5,1])),r=await ii(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,ri(e))}case`.ply`:{let{PLYLoader:t}=await L(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-BTS0g1S2.js`);return{PLYLoader:e}},__vite__mapDeps([6,1])),r=await ii(new t(n),c).loadAsync(a,s);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,ri(e,!!r.attributes.color))}case`.fbx`:{let{FBXLoader:e}=await L(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-G-o_fFED.js`);return{FBXLoader:e}},__vite__mapDeps([7,1,8]));return await ii(new e(n),c).loadAsync(a,s)}case`.dae`:{let{ColladaLoader:e}=await L(async()=>{let{ColladaLoader:e}=await import(`./ColladaLoader-By3vzv8R.js`);return{ColladaLoader:e}},__vite__mapDeps([9,1])),t=await ii(new e(n),c).loadAsync(a,s);if(!t?.scene)throw Error(`The COLLADA file has no scene`);return t.scene}case`.3ds`:{let{TDSLoader:e}=await L(async()=>{let{TDSLoader:e}=await import(`./TDSLoader-tFEim--C.js`);return{TDSLoader:e}},__vite__mapDeps([10,1]));return await ii(new e(n),c).loadAsync(a,s)}case`.3mf`:{let{ThreeMFLoader:e}=await L(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-CkrcvV_q.js`);return{ThreeMFLoader:e}},__vite__mapDeps([11,1,8,2]));return await ii(new e(n),c).loadAsync(a,s)}case`.amf`:{let{AMFLoader:e}=await L(async()=>{let{AMFLoader:e}=await import(`./AMFLoader-DqfIET-h.js`);return{AMFLoader:e}},__vite__mapDeps([12,1,8]));return await ii(new e(n),c).loadAsync(a,s)}case`.usdz`:{let{USDLoader:e}=await L(async()=>{let{USDLoader:e}=await import(`./USDLoader-CmmrNTtH.js`);return{USDLoader:e}},__vite__mapDeps([13,1,8]));return await ii(new e(n),c).loadAsync(a,s)}default:throw Error(`No 3D loader for ${t||`this format`}`)}}var oi={position:`absolute`,inset:0};function si({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s}){let c=(0,V.useRef)(null);return(0,V.useEffect)(()=>{let r=!1,l=!1,u=()=>{};a({stage:`download`,loaded:0,total:0});let d=()=>{r||(t.current=null,s())};return(async()=>{try{let s=await M(),f=Jr(s,n,i?`glb`:void 0);if(r)return;let p=e.current,m=c.current;if(!p||!m)return;let h=await L(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),{OrbitControls:g}=await L(async()=>{let{OrbitControls:e}=await import(`./OrbitControls-n0dh6gXg.js`);return{OrbitControls:e}},__vite__mapDeps([15,1]));if(r)return;let _;try{_=new h.WebGLRenderer({canvas:m,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{d();return}_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.outputColorSpace=h.SRGBColorSpace,_.toneMapping=h.ACESFilmicToneMapping,_.toneMappingExposure=1.05,_.setClearColor(0,0),_.setSize(Math.max(1,p.clientWidth),Math.max(1,p.clientHeight),!1);let v=new h.Scene,y=new h.PerspectiveCamera(38,1,.01,1e3),b=new h.HemisphereLight(0xffffff,3489874,1.6),x=new h.DirectionalLight(0xffffff,2.4);x.position.set(4,6,5);let S=new h.DirectionalLight(0xa9c6ff,.9);S.position.set(-5,-2,-4),v.add(b,x,S);let C=new g(y,m);C.enableDamping=!0,C.dampingFactor=.08,C.enablePan=!1,C.rotateSpeed=.85,C.zoomSpeed=.9,C.touches.ONE=h.TOUCH.ROTATE,C.touches.TWO=h.TOUCH.DOLLY_ROTATE;let w=null,T=null,E=0,D=!1,O=!1,k=new h.Vector3(0,0,5),ee=()=>{if(E=0,r||l)return;let e=C.update();_.render(v,y),(D||e)&&A()},A=()=>{r||l||E!==0||(E=requestAnimationFrame(ee))},j=()=>{D=!0,A()},te=()=>{D=!1,A()},ne=()=>{y.position.copy(k),C.target.set(0,0,0),C.update(),A()},re=e=>{let t=new h.Box3().setFromObject(e);if(t.isEmpty())throw Error(`The model has no visible geometry`);let n=t.getSize(new h.Vector3),r=t.getCenter(new h.Vector3);e.position.sub(r);let i=Math.max(n.length()/2,Math.max(n.x,n.y,n.z)*.5,1e-4),a=Math.max(1,p.clientWidth)/Math.max(1,p.clientHeight),o=h.MathUtils.degToRad(y.fov/2),s=i/Math.sin(o)*(a<1?1/a:1)*1.18;y.aspect=a,y.near=Math.max(s/2e3,i*5e-4,1e-4),y.far=s+i*12,y.updateProjectionMatrix(),k.set(1,.68,1).normalize().multiplyScalar(s),y.position.copy(k),y.lookAt(0,0,0),C.target.set(0,0,0),C.minDistance=i*.05,C.maxDistance=s*12,C.update(),O=!0,A()},ie=()=>{let e=Math.max(1,p.clientWidth),t=Math.max(1,p.clientHeight);_.setSize(e,t,!1),O&&(y.aspect=e/t,y.updateProjectionMatrix(),A())},N=e=>{e.preventDefault(),d(),u()};u=()=>{l||(l=!0,E!==0&&cancelAnimationFrame(E),E=0,T?.disconnect(),T=null,m.removeEventListener(`webglcontextlost`,N),C.removeEventListener(`change`,A),C.removeEventListener(`start`,j),C.removeEventListener(`end`,te),C.dispose(),w&&=(v.remove(w),ni(w),null),_.dispose())},T=new ResizeObserver(ie),T.observe(p),m.addEventListener(`webglcontextlost`,N),C.addEventListener(`change`,A),C.addEventListener(`start`,j),C.addEventListener(`end`,te),t.current=ne;let ae=new h.LoadingManager;ae.setURLModifier(e=>Zr(s,n,e));let P=await ai(h,ye(n),ae,s,n,f,{onProgress:e=>a({stage:`download`,loaded:Number(e.loaded)||0,total:Number(e.total)||0}),onParseStart:()=>a({stage:`parse`,loaded:0,total:0})});if(r){ni(P);return}let oe=ri(h),se=!1;if(P.traverse(e=>{if(!e.isMesh)return;let t=e;t.material&&(!Array.isArray(t.material)||t.material.length>0)||(t.material=oe,se=!0)}),se||oe.dispose(),v.add(P),w=P,re(P),r)return;o(),A()}catch{u(),d()}})(),()=>{r=!0,t.current=null,u()}},[n,r,i,e,t,a,o,s]),(0,W.jsx)(`div`,{style:oi,children:(0,W.jsx)(`canvas`,{"aria-label":`3D model preview`,ref:c})})}function ci(e){return e.stage!==`download`||e.total<=0?null:Math.round(Math.min(Math.max(e.loaded/e.total,0),1)*100)}var li={position:`absolute`,inset:0};function ui({hostRef:e,resetRef:t,path:n,version:r,isBlend:i,onProgress:a,onReady:o,onFailed:s,onUnsupported:c}){let l=(0,V.useRef)(null);return(0,V.useEffect)(()=>{let r=!1,u=!1,d=null,f=null,p=null,m=null,h=null,g=null,_=null,v=null,y=!1,b=!1,x=0,S=!1,C=[0,0,5],w=[0,0,0],T=null;function E(){u||(u=!0,r=!0,x!==0&&cancelAnimationFrame(x),x=0,p?.disconnect(),p=null,g&&=(g(),null),m=null,h=null,d&&=(d.onmessage=null,d.onerror=null,d.onmessageerror=null,d.terminate(),null),f?.remove(),f=null,t.current===T&&(t.current=null),T=null)}function D(){if(r||y||!v||!_||!f)return;y=!0;let n=v,{THREE:i,OrbitControls:a}=_,o=e.current,s=Math.max(1,o?.clientWidth??1),c=Math.max(1,o?.clientHeight??1),l=new i.PerspectiveCamera(n.fov,s/c,n.near,n.far);l.position.fromArray(n.position),l.lookAt(new i.Vector3().fromArray(n.target)),h=l;let u=new a(l,f);u.enableDamping=!0,u.dampingFactor=.08,u.enablePan=!1,u.rotateSpeed=.85,u.zoomSpeed=.9,u.touches.ONE=i.TOUCH.ROTATE,u.touches.TWO=i.TOUCH.DOLLY_ROTATE,u.minDistance=n.minDistance,u.maxDistance=n.maxDistance,u.target.fromArray(n.target),u.update(),m=u,C=n.position,w=n.target;function p(){h&&!r&&d?.postMessage({type:`camera`,position:[h.position.x,h.position.y,h.position.z],quaternion:[h.quaternion.x,h.quaternion.y,h.quaternion.z,h.quaternion.w]})}function b(){r||x!==0||(x=requestAnimationFrame(E))}function E(){if(x=0,r||!m)return;let e=m.update();p(),(S||e)&&b()}let D=()=>{S=!0,b()},O=()=>{S=!1,b()};u.addEventListener(`change`,b),u.addEventListener(`start`,D),u.addEventListener(`end`,O),g=()=>{u.removeEventListener(`change`,b),u.removeEventListener(`start`,D),u.removeEventListener(`end`,O),u.dispose()},T=()=>{h&&m&&(h.position.fromArray(C),m.target.fromArray(w),m.update(),b())},t.current=T,p()}function O(e){if(r)return;b=!0;let t=e.data;switch(t.type){case`progress`:a(t.progress);break;case`fit`:v=t.fit,D();break;case`ready`:o();break;case`failed`:s(),E();break;case`unsupported`:c(),E()}}function k(){r||(b?s():c(),E())}return(async()=>{try{let t=await M();if(r)return;let a=e.current,o=l.current;if(!a||!o)return;let s=document.createElement(`canvas`);if(s.setAttribute(`aria-label`,`3D model preview`),o.appendChild(s),f=s,typeof s.transferControlToOffscreen!=`function`){c(),E();return}let u=s.transferControlToOffscreen();d=new Worker(new URL(`/assets/Viewer.worker-CnckGmwV.js`,``+import.meta.url),{type:`module`}),d.onmessage=O,d.onerror=k,d.onmessageerror=k,d.postMessage({type:`init`,canvas:u,base:t,path:n,isBlend:i,width:Math.max(1,a.clientWidth),height:Math.max(1,a.clientHeight),dpr:Math.min(window.devicePixelRatio||1,2)},[u]),p=new ResizeObserver(()=>{if(r)return;let e=Math.max(1,a.clientWidth),t=Math.max(1,a.clientHeight);d?.postMessage({type:`resize`,width:e,height:t,dpr:Math.min(window.devicePixelRatio||1,2)}),h&&(h.aspect=e/t,h.updateProjectionMatrix())}),p.observe(a);let[m,g]=await Promise.all([L(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),L(()=>import(`./OrbitControls-n0dh6gXg.js`),__vite__mapDeps([15,1]))]);if(r)return;_={THREE:m,OrbitControls:g.OrbitControls},D()}catch{k()}})(),E},[n,r,i,e,t,a,o,s,c]),(0,W.jsx)(`div`,{ref:l,style:li})}function Q(){return typeof Worker<`u`&&typeof OffscreenCanvas<`u`&&typeof HTMLCanvasElement<`u`&&`transferControlToOffscreen`in HTMLCanvasElement.prototype}function di(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e))}function fi(e){return(e>=100?e.toFixed(0):e>=1?e.toFixed(3):e.toPrecision(2)).replace(/\.?0+(?=$|e)/,``)}function pi(e){let t=[];return e.format&&t.push(e.format.toUpperCase()),e.triangles>0?t.push(`${di(e.triangles)} tris`):e.vertices>0&&t.push(`${di(e.vertices)} verts`),e.meshes===1?t.push(`1 mesh`):e.meshes>1&&t.push(`${e.meshes} meshes`),e.materials>0&&t.push(`${e.materials} mat${e.materials===1?``:`s`}`),(e.width>0||e.height>0||e.depth>0)&&t.push(`${fi(e.width)} × ${fi(e.height)} × ${fi(e.depth)}`),t}function mi({path:e,poster:t,version:n=0,className:r}){let i=f(),a=ye(e)===`.blend`,o=(0,V.useRef)(null),s=(0,V.useRef)(null),[c,u]=(0,V.useState)(()=>Q()?`worker`:`local`),[d,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(!1),[g,_]=(0,V.useState)({stage:`download`,loaded:0,total:0}),[v,y]=(0,V.useState)(null);(0,V.useEffect)(()=>{let t=!0;return y(null),ti(e).then(e=>{t&&y(e)}),()=>{t=!1}},[e,n]),(0,V.useEffect)(()=>{p(!1),h(!1),_({stage:`download`,loaded:0,total:0}),s.current=null},[e,n,a,c]);let b=(0,V.useCallback)(e=>_(e),[]),x=(0,V.useCallback)(()=>p(!0),[]),S=(0,V.useCallback)(()=>{p(!1),h(!0)},[]),C=(0,V.useCallback)(()=>u(`local`),[]),w=(d||a)&&v?pi(v):[],T=ci(g);return(0,W.jsxs)(gi,{className:r,onDoubleClick:()=>s.current?.(),ref:o,children:[c===`worker`?(0,W.jsx)(ui,{hostRef:o,resetRef:s,path:e,version:n,isBlend:a,onProgress:b,onReady:x,onFailed:S,onUnsupported:C}):(0,W.jsx)(si,{hostRef:o,resetRef:s,path:e,version:n,isBlend:a,onProgress:b,onReady:x,onFailed:S}),!d&&(t?(0,W.jsx)(_i,{alt:``,decoding:`async`,draggable:!1,src:t}):(0,W.jsx)(vi,{$failed:m,children:(0,W.jsx)(l,{size:56})})),!d&&!m&&(0,W.jsxs)(yi,{"aria-label":i(`loading`),"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":T??void 0,role:`progressbar`,children:[(0,W.jsxs)(bi,{children:[(0,W.jsx)(`span`,{children:i(`loading`)}),T!==null&&(0,W.jsxs)(xi,{children:[T,`%`]})]}),(0,W.jsx)(Si,{children:T===null?(0,W.jsx)(wi,{}):(0,W.jsx)(Ci,{$percent:T})})]}),w.length>0&&(0,W.jsx)(Ti,{$raised:!d,children:w.map(e=>(0,W.jsx)(`span`,{children:e},e))})]})}var hi=u`
    from {
        transform: translateX(-110%);
    }
    to {
        transform: translateX(310%);
    }
`,gi=s.div`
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
`,_i=s.img`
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
`,vi=s.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed:e})=>e?.55:.45};
    pointer-events: none;
`,yi=s.div`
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
`,bi=s.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
`,xi=s.span`
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-variant-numeric: tabular-nums;
`,Si=s.span`
    display: block;
    height: 4px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
`,Ci=s.span`
    display: block;
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    transition: width 120ms linear;
`,wi=s.span`
    display: block;
    width: 34%;
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    animation: ${hi} 1.1s ease-in-out infinite;
`,Ti=s.div`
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
`,Ei=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),Di=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Oi=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function ki({info:e,width:r,onWidth:i,onWidthCommit:a,open:s=!0,platform:c,videoAudio:l,videoAutoplay:u,selectionNote:d,emptyNote:p}){let m=f(),h=(0,V.useSyncExternalStore)(ie,j,j)?.previewAudioAutoplay??!1,[g,_]=(0,V.useState)(null),[v,y]=(0,V.useState)(!1),b=c===`windows`||c===`linux`,[x,S]=(0,V.useState)(!1),[C,w]=(0,V.useState)(!1),[T,E]=(0,V.useState)(0),[O,A]=(0,V.useState)(0),[te,ne]=(0,V.useState)(null),[re,M]=(0,V.useState)(!1),P=(0,V.useRef)(null),oe=(0,V.useRef)(null),se=(0,V.useRef)(null),ce=(0,V.useRef)(null),le=(0,V.useRef)(i);le.current=i;let ue=(0,V.useRef)(a);ue.current=a;let[de,fe]=(0,V.useState)(()=>{let e=Le(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,V.useEffect)(()=>()=>{se.current?.frame&&cancelAnimationFrame(se.current.frame),ce.current?.frame&&cancelAnimationFrame(ce.current.frame),se.current=null,ce.current=null},[]);let pe=s?e?.path??null:null,me=pe&&!xe(pe)?pe:null,he=ae(me),F=me?Ce(me)?he:me:null,ge=e?Ai(e.name):``,_e=!!e&&!e.isDirectory&&Ei.has(ge),ve=!!e&&!e.isDirectory&&Di.has(ge),ye=!!e&&!e.isDirectory&&Oi.has(ge),be=!!e&&!e.isDirectory&&Je(e.name)===`model`,Se=!!e&&!e.isDirectory&&ge===`pdf`,we=!!e&&!e.isDirectory&&!_e&&!ve&&!ye&&!be&&!Se,Te=te?.path===F?te.preview:null,Ee=Te?.text!=null,De=D(_e?F:null,512,e?.modified??0),Oe=D(ye?F:null,1024,e?.modified??0),ke=D(be?F:null,1024,e?.modified??0),Ae=N(_e||ve?F:null,e?.modified??0,ge),je=ee(Se?F:null,e?.modified??0),Me=k(!_e&&!ve&&!ye&&!be&&!Se&&!Ee?F:null,e?.isDirectory??!1,!0),Ne=Math.max(40,Math.min(de-56,160)),{volume:Pe,changeVolume:Fe,toggleMute:Ie}=Sr(l,u,Ae),Re=Dr(P,Pe,Ae,!!(_e&&Ae&&!v&&g!==Ae));if((0,V.useEffect)(()=>{_(null),y(!1),S(!1),w(!1),E(0),A(0)},[Ae]),(0,V.useEffect)(()=>{_(null),y(!1),M(!1)},[pe,l,c]),(0,V.useEffect)(()=>{if(!F||!we){ne(null);return}let e=!0;return ne(null),Wn(F).then(t=>{e&&ne({path:F,preview:t})},()=>{e&&ne({path:F,preview:{text:null,truncated:!1,error:m(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[F,we]),!e&&!p)return null;let Be=()=>{i(320),a?.(320)},Ve=e=>{let t=oe.current?.getBoundingClientRect().width??r;se.current={x:e.clientX,width:t,latest:t,applied:t,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},He=e=>{let t=se.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,le.current(t.latest))})))},Ue=e=>{let t=se.current;se.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,le.current(t.latest)),t.moved&&ue.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},We=e=>{ce.current={y:e.clientY,height:de,latest:de,applied:de,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ge=e=>{let t=ce.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,fe(t.latest))})))},Ke=e=>{let t=ce.current;ce.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,fe(t.latest)),t.moved&&ze(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,W.jsxs)(ji,{$open:s,children:[s&&(0,W.jsx)(Mi,{onPointerDown:Ve,onPointerMove:He,onPointerUp:Ue,onDoubleClick:Be,title:m(`drag_to_resize_double_click_to_reset`)}),(0,W.jsx)(Ni,{$open:s,ref:oe,style:{width:s?r:0},children:(0,W.jsxs)(Pi,{children:[(0,W.jsx)(o,{size:56}),(0,W.jsx)(`span`,{children:p})]})})]});let qe=()=>{let e=P.current;if(!e)return;let t=Re.isPausing()?`play`:dr(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(S(!1),Re.pause(e)):(t===`replay`&&(e.currentTime=0,A(0)),S(!0),Re.play(e,()=>{P.current===e&&S(!1)}))};return(0,W.jsxs)(ji,{$open:s,children:[s&&(0,W.jsx)(Mi,{onPointerDown:Ve,onPointerMove:He,onPointerUp:Ue,onDoubleClick:Be,title:m(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Ni,{$open:s,ref:oe,style:{width:s?r:0},children:[(0,W.jsx)(Fi,{style:{height:de},children:_e?Ae?v?De?(0,W.jsx)(`img`,{alt:``,src:De}):(0,W.jsx)(n,{size:64}):g===Ae?(0,W.jsx)(Kr,{path:F,poster:De,videoAudio:l,videoAutoplay:u},Ae):(0,W.jsxs)(Mr,{onPointerEnter:()=>w(!0),onPointerLeave:()=>w(!1),children:[(0,W.jsx)(`video`,{autoPlay:u,controls:!1,onClick:qe,onDurationChange:e=>E(sr(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Re.handleEnded(t),S(!1),A(sr(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Re.handleEnded(e.currentTarget),S(!1),b?_(Ae):y(!0))},onLoadedMetadata:e=>{E(sr(e.currentTarget.duration)),A(e.currentTarget.currentTime)},onPause:e=>{Re.handlePause(e.currentTarget),S(!1)},onPlay:e=>{Re.handlePlay(e.currentTarget),S(!0)},onSeeked:e=>{A(e.currentTarget.currentTime),S(!e.currentTarget.paused&&!Re.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||A(e.currentTarget.currentTime)},playsInline:!0,poster:De??void 0,preload:`metadata`,ref:P,src:Ae},Ae),(0,W.jsx)(Nr,{$play:!0,$visible:!x,onClick:qe,title:m(`play`),type:`button`,children:(0,W.jsx)(t,{size:28})}),(0,W.jsxs)(Pr,{$visible:C,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Fr,{children:[(0,W.jsx)(`span`,{children:Ar(O)}),(0,W.jsx)(`span`,{children:Ar(T)})]}),(0,W.jsxs)(Ir,{children:[(0,W.jsx)(ut,{$fill:pt(O,0,T||0),"aria-label":m(`seek`),max:T||0,min:0,onChange:e=>{let t=P.current;if(!t)return;let n=lr(Number(e.target.value),sr(t.duration));t.currentTime=n,A(n)},step:.1,type:`range`,value:Math.min(O,T||0)}),(0,W.jsx)(Rr,{muteLabel:m(`mute`),onToggleMute:Ie,onVolumeChange:Fe,unmuteLabel:m(`unmute`),volume:Pe,volumeLabel:m(`volume`)})]})]})]}):De?(0,W.jsx)(`img`,{alt:``,src:De}):(0,W.jsx)(n,{size:64}):ve?Ae?(0,W.jsx)(Vr,{autoplay:h,src:Ae}):(0,W.jsx)(n,{size:64}):be?F?(0,W.jsx)(mi,{path:F,poster:ke,version:e.modified},F):(0,W.jsx)(yt,{name:vt(e.name),size:Ne}):ye&&Oe?(0,W.jsx)(Ii,{children:(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:Oe})}):Se&&je&&!re?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>M(!0),src:je}):Se?(0,W.jsx)(n,{size:64}):we&&Te?.text!=null?(0,W.jsxs)(Ri,{children:[(0,W.jsx)(zi,{children:Te.text}),Te.truncated&&(0,W.jsx)(Bi,{children:m(`showing_the_first_256_kb`)})]}):Me?(0,W.jsx)(`img`,{alt:``,height:Ne,src:Me,width:Ne}):e.isDirectory?(0,W.jsx)(o,{size:Ne}):(0,W.jsx)(yt,{name:vt(e.name),size:Ne})}),(0,W.jsx)(Li,{onDoubleClick:()=>{fe(210),ze(`yafm.preview.media.height`,210)},onPointerDown:We,onPointerMove:Ge,onPointerUp:Ke,title:m(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Vi,{children:[(0,W.jsx)(Hi,{title:e.path,children:e.name}),d&&(0,W.jsx)(Ui,{children:d}),(0,W.jsx)(Wi,{children:e.fields.map(e=>(0,W.jsxs)($,{children:[(0,W.jsx)(Gi,{children:e.label}),(0,W.jsx)(Ki,{title:e.value,children:e.time===void 0?e.value:(0,W.jsx)(an,{value:e.time})})]},e.label))})]})]})]})}function Ai(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var ji=s.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Mi=s.div`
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
`,Ni=s.aside`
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
`,Pi=s.div`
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
`,Fi=s.div`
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
`,Ii=s.div`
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
`,Li=s.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Ri=s.div`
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
`,zi=s.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Bi=s.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Vi=s.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Hi=s.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Ui=s.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Wi=s.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,$=s.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Gi=s.span`
    color: var(--text-muted);
`,Ki=s.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,qi=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function Ji(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||qi.has(e.slice(t+1).toLowerCase())}function Yi(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}var Xi=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Zi(e,t){return Re(e,t)}function Qi(e,t){return!!e&&(t===`modified`||t===`created`)}function $i(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function ea(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:Xi.compare(String(t),String(r));return i?-a:a}function ta(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function na(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function ra(e){return{labels:e.labels,fields:na(e)}}function ia(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function aa(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!Zi(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(Qi(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=$i(t,o,n.sort));s.sort((t,r)=>ea(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function oa(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!Zi(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(Qi(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=$i(t,r,i.sort)}for(let e of l)d[e]=$i(t,e,i.sort);l.sort((e,t)=>ea(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];ea(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function sa(e,t){return e.isDirectory?et(t,e.fullPath,e.name):e.name}function ca(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return la(a,e,0,e.length,t,n,r,i),a}function la(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?et(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Xe(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function ua(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=sa(e[r],t);return n}function da(e,t,n,r,i){for(let a=n;a<r;a++)e.push(sa(t[a],i))}var fa=1500,pa=null,ma=!1,ha=1,ga=new Map;function _a(){return!ma&&typeof Worker<`u`}function va(){ma=!0;let e=pa;if(pa=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...ga.values()];ga.clear();for(let e of t)e.onFailed()}function ya(){if(pa)return pa;if(ma||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-DjapFQVB.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=ga.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(ga.delete(t.client),n.onFailed()))},e.onerror=()=>va(),e.onmessageerror=()=>va(),pa=e,e}catch{return ma=!0,null}}function ba(e,t){if(!ya())return null;let n=ha++;ga.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{pa?.postMessage(e)}catch{va()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,ga.delete(n),pa)){let e={type:`dispose`,client:n};try{pa.postMessage(e)}catch{}}}}}var xa=200,Sa=3e3,Ca=new Set,wa={},Ta=`yafm.columnWidths`,Ea=64,Da=720,Oa=160,ka=30,Aa=32,ja=[{id:`name`,label:`name`},...Me.filter(e=>e.id!==`linkTarget`).map(e=>({id:e.id,label:e.label}))];function Ma(e,t){return`${e} ${t}`}function Na(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function Pa(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=Na(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function Fa(e,t,n,r,i,a,o=0){let s=Math.max(1,Number.isFinite(a)?a:0),c=Number.isFinite(i)?Math.max(0,Math.floor(i)):0,l=e=>e<=0?0:e<n.length?n[e]:r+(e-n.length)*s,u=l(c),d=Math.max(1,Number.isFinite(t)?t:0),f=Math.min(Math.max(0,Number.isFinite(e)?e:0),Math.max(0,u+Math.max(0,o)-d)),p=e=>{let t=0,n=c;for(;t<n;){let r=t+n>>1;l(r)<e?t=r+1:n=r}return t},m=c===0?0:Math.max(0,p(f)-4);return{top:f,start:m,end:c===0?0:Math.min(c,Math.max(m,p(f+d+s*4)))}}function Ia({listing:e,loading:t,error:n,find:r=Ie,view:a,showImages:o,imageStripHeight:s=190,onImageStripHeight:c,onSort:l,showSortControls:u=!1,onSetTags:d,onOpen:p,onOpenFile:m,onSelectEntry:h,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:v=!1,shortcuts:w=y(),enableShortcuts:E=!0,refreshToken:D=0,onRefresh:O,onRename:k,onClipboardChanged:ee,cutPaths:A=Ca,onTransfer:j,onAddToTray:ne,platform:ie,onAddFavorite:M,onRemoveFavorite:N,favoritePaths:ae,onExtractArchive:P,onExtractArchiveEntries:ve,onOpenAsArchive:ye,onAddToStartMenu:Se,onPaste:Ce,confirmDelete:Oe=!1,previewVideoAudio:je=!1,previewVideoAutoplay:Ne=!0,showDetails:Pe=!0,onPreviewInfo:Re,onActivate:Ve,groupOf:Je,onGridScroll:Ye,gridFooter:et,allowBackgroundMenu:rt=!0,readOnly:it=!1,onSelectionChange:at,onSelectionCountChange:ot,selectionMenuRequest:st,selectionMenuId:ct,singleSelect:I=!1,pendingRename:lt=null,pendingRenameToken:ut=0,selectMatchesToken:dt=0,selectRequest:ft=null,onLoadMore:pt,onLoadRest:mt,onEnsureComplete:gt,busyPaths:L=wa}){let R=f(),vt=Ze(),yt=(0,V.useRef)(null),St=(0,V.useRef)(null),wt=(0,V.useRef)(null),Tt=(0,V.useRef)(0),Et=(0,V.useRef)(null),z=(0,V.useRef)(null),kt=(0,V.useRef)(0),At=(0,V.useRef)(null),[jt,Ft]=(0,V.useState)(()=>({top:0,height:640,path:e?.path??``})),Lt=(0,V.useCallback)(()=>{kt.current!==0&&(cancelAnimationFrame(kt.current),kt.current=0),At.current=null},[]),B=(0,V.useRef)(null),Bt=(0,V.useRef)(e?.path??``);Bt.current=e?.path??``;let Vt=(0,V.useRef)(!1),Ht=(0,V.useRef)(!1),Ut=(0,V.useRef)(null),Yt=(0,V.useRef)(null),[Xt,Zt]=(0,V.useState)(null),Qt=Ct(s,c),[en,tn]=(0,V.useState)(xa),[H,U]=(0,V.useState)(()=>new Set),[nn,rn]=(0,V.useState)(()=>Be(Ta)??{}),an=(0,V.useRef)(H),on=(0,V.useRef)([]);an.current=H,(0,V.useEffect)(()=>at?.([...H]),[H,at]),(0,V.useEffect)(()=>ot?.(H.size),[H,ot]),(0,V.useEffect)(()=>{let e=st;if(!e||e.token===ln.current)return;ln.current=e.token;let t=[...an.current].filter(e=>!$t(L,e));t.length!==0&&(cn({x:e.x,y:e.y,paths:t,background:!1}),pe().then(Dn,()=>Dn(!1)))},[L,st]);let[sn,cn]=(0,V.useState)(null),ln=(0,V.useRef)(0),[un,dn]=(0,V.useState)(null),[fn,mn]=(0,V.useState)(null),[G,hn]=(0,V.useState)(null),[gn,_n]=(0,V.useState)(null),vn=(0,V.useRef)(gn);vn.current=gn;let yn=(0,V.useRef)(0),bn=(0,V.useRef)(Ve);bn.current=Ve;let[xn,Sn]=(0,V.useState)(()=>{let e=Le(`yafm.preview.width`,320);return e>=220?e:320}),Cn=(0,V.useCallback)(e=>{Sn(e)},[]),Tn=(0,V.useCallback)(e=>{ze(`yafm.preview.width`,e)},[]),[En,Dn]=(0,V.useState)(!1),On=(0,V.useCallback)((e,t)=>{let n=[...an.current];n.length!==0&&(cn({x:e,y:t,paths:n,background:!1}),pe().then(Dn,()=>Dn(!1)))},[]);(0,V.useEffect)(()=>{if(ct)return Ue(ct,H.size>0?On:null),()=>Ue(ct,null)},[ct,H,On]),(0,V.useEffect)(()=>{U(new Set),_n(null),cn(null),B.current=null},[e?.path]),(0,V.useEffect)(()=>{U(new Set),_n(null),B.current=null},[D]);let kn=r.query.length>0,An=(0,V.useMemo)(()=>Me.filter(e=>a.columns?.includes(e.id)),[a.columns]),jn=a.columns?.includes(`linkTarget`)??!1,Nn=(0,V.useCallback)(e=>Math.min(Da,Math.max(Ea,nn[e.id]??e.width)),[nn]),Pn=(0,V.useMemo)(()=>`minmax(160px, 1fr) ${An.map(e=>`${Nn(e)}px`).join(` `)}`.trim(),[An,Nn]),Fn=(0,V.useRef)(null),In=(0,V.useRef)(null),Ln=()=>Math.floor(In.current?.getBoundingClientRect().width??Oa),Rn=e=>{let t=An[0];t&&(e.preventDefault(),e.stopPropagation(),Fn.current={left:{id:t.id,start:Nn(t)},startX:e.clientX,nameStart:Ln()})},zn=(e,t)=>{let n=An[t],r=An[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Fn.current={left:{id:n.id,start:Nn(n)},right:{id:r.id,start:Nn(r)},startX:e.clientX,nameStart:0})},Bn=e=>rn(t=>{let n={...t};return delete n[e],Fe(Ta,n),n});(0,V.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=Fn.current;if(!n)return;let r=t-n.startX;rn(e=>{if(!n.right){let t=Math.max(0,n.nameStart-Oa),i=Math.min(Math.min(Da,n.left.start+t),Math.max(Ea,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(Da,Math.max(Ea,n.left.start+r)),a=Math.min(Math.min(Da,t-Ea),Math.max(Math.max(Ea,t-Da),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{Fn.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{Fn.current&&(e!==0&&(cancelAnimationFrame(e),n()),Fn.current=null,rn(e=>(Fe(Ta,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,V.useEffect)(()=>{let e=()=>rn(()=>(Fe(Ta,{}),{}));return window.addEventListener(ke,e),()=>window.removeEventListener(ke,e)},[]);let Vn=(0,V.useMemo)(()=>({query:r?.query??``,matchCase:r?.matchCase??!1,regex:r?.regex??!1}),[r?.query,r?.matchCase,r?.regex]),Hn=r?.mode??`dim`,Un=(0,V.useDeferredValue)(Vn),Wn=(0,V.useMemo)(()=>({searching:kn,query:Un,mode:Hn,sort:a.sort,descending:a.sortDescending,ordered:e?.ordered??!1}),[kn,Un,Hn,a.sort,a.sortDescending,e?.ordered]),Gn=(0,V.useMemo)(()=>ta(Wn),[Wn]),[Kn,qn]=(0,V.useState)(!1),[Jn,Yn]=(0,V.useState)(null),Xn=(0,V.useRef)(null),Zn=(0,V.useRef)(0),Qn=(0,V.useRef)(``),$n=(0,V.useRef)(null),er=(0,V.useRef)(0),tr=(0,V.useRef)(null),nr=(e?.entries.length??0)>1500&&!Kn&&_a(),K=(0,V.useMemo)(()=>{if(!e)return null;let t=a.sort===`type`,n=[e.path,e.signature,e.tags,e.folderSizes,e.counts,vt,R],r=tr.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=e.entries.length&&(r.entries.length===0||r.entries[0]===e.entries[0]&&r.entries[r.entries.length-1]===e.entries[r.entries.length-1]);if(r&&o&&(!t||r.types))return e.entries.length>r.entries.length&&la(r.data,e.entries,r.entries.length,e.entries.length,e,vt,R,r.types),r.entries=e.entries,{data:r.data,generation:r.generation,count:e.entries.length,types:r.types};let s=t||(r?.types??!1),c=ca(e.entries,e,vt,R,s),l=++er.current;return tr.current={shape:n,entries:e.entries,data:c,generation:l,types:s},{data:c,generation:l,count:e.entries.length,types:s}},[e?.entries,e?.path,e?.signature,e?.tags,e?.folderSizes,e?.counts,a.sort===`type`,vt,R]),rr=(0,V.useRef)(K);rr.current=K,(0,V.useEffect)(()=>{if(!nr||Xn.current)return;let e=ba(e=>{e.generation===rr.current?.generation&&e.request===Zn.current&&Yn({...e,specKey:Qn.current})},()=>qn(!0));e?(Xn.current=e,$n.current=null,Yn(null)):qn(!0)},[nr]),(0,V.useEffect)(()=>{let e=Xn.current;if(!nr||!e||!K)return;let t=$n.current;!t||t.generation!==K.generation?(e.snapshot(K.generation,ra(K.data)),$n.current={generation:K.generation,length:K.count}):t.length<K.count?(e.append(K.generation,ia(K.data,t.length,K.count)),$n.current={generation:K.generation,length:K.count}):t.length>K.count&&(e.snapshot(K.generation,ra(K.data)),$n.current={generation:K.generation,length:K.count})},[nr,K?.generation,K?.count]),(0,V.useEffect)(()=>{let e=Xn.current;if(!nr||!e||!K)return;let t=++Zn.current;Qn.current=Gn,e.query(K.generation,t,Wn)},[nr,K?.generation,K?.count,Wn,Gn]),(0,V.useEffect)(()=>()=>{Xn.current?.dispose(),Xn.current=null,$n.current=null},[]);let ir=(0,V.useRef)(null),ar=(0,V.useMemo)(()=>{if(!K||nr)return null;let e=ir.current,t=K.data;if(e&&e.generation===K.generation&&e.specKey===Gn&&e.matched.length<=K.count){if(e.matched.length<K.count){let n=oa(t.labels,t,e,e.matched.length,Wn);return ir.current={generation:K.generation,specKey:Gn,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=aa(t.labels,t,Wn);return ir.current={generation:K.generation,specKey:Gn,order:n.order,matched:n.matched},n},[K,nr,Wn,Gn]),or=nr&&!(Jn&&K&&Jn.generation===K.generation&&Jn.specKey===Gn&&Jn.matched.length===K.count),sr=(0,V.useRef)(null),cr=(0,V.useRef)(!1),q=(0,V.useMemo)(()=>{if(!e||!K)return cr.current=!1,[];let t=Jn,n=nr&&t!==null&&t.generation===K.generation&&t.specKey===Gn&&t.matched.length===K.count,r=[e.path,e.signature,e.tags,e.git,e.repositories,vt,A,Wn.searching,Wn.query],i=sr.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(nr&&!n){let t=i!==null&&a&&i.path===e.path&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries===e.entries||i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]);return cr.current=!t,t&&i?i.rows:[]}let o=nr?t===null?null:{order:t.order,matched:t.matched}:ar;if(!o)return cr.current=!1,[];cr.current=!1;let s=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=e.repositories?new Set(e.repositories):null,l=(t,n)=>{let r=t.isDirectory?Qe(vt,t.fullPath):void 0,i=r?.name||t.name;return{key:Ma(e.path,n),entry:t,place:r,label:i,ranges:Wn.searching&&o.matched[n]===1?He(i,Wn.query):null,tags:e.tags[t.name]??[],git:s?.get(t.name.toLowerCase())??null,repository:t.isDirectory&&(c?.has(t.name)??!1),cut:A.has(t.fullPath)}},u=i!==null&&a&&i.byIndex.length<=e.entries.length&&i.entries.length<=e.entries.length&&(i.entries.length===0||i.entries[0]===e.entries[0]&&i.entries[i.entries.length-1]===e.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(e.entries.length),f=[];for(let t=0;t<o.order.length;t++){let n=o.order[t],r=e.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return sr.current={shape:r,entries:e.entries,path:e.path,byIndex:d,rows:f},f},[e?.entries,e?.tags,e?.path,e?.signature,e?.git,e?.repositories,vt,A,Wn,Gn,K,nr,Jn,ar]),lr=cr.current,ur=t&&!e||lr;on.current=q;let J=(0,V.useMemo)(()=>Wt(a.mode,e?.entries),[a.mode,e?.entries]),dr=J===`grid`;(0,V.useEffect)(()=>{if(!re()||!e||t||e.entries.length>0&&q.length===0)return;let n=!1,r=requestAnimationFrame(()=>{n||te(e.path,q.length,e.total)});return()=>{n=!0,cancelAnimationFrame(r)}},[e?.path,e?.entries,e?.entries.length,e?.total,t,q.length]),(0,V.useEffect)(()=>{dt!==0&&U(new Set(on.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[dt]);let Y=Math.max(40,a.iconSize+20),fr=J===`list`&&a.showListCategories===!0,X=(0,V.useMemo)(()=>{if(!fr)return null;let e=Ke(q,qe,e=>e.entry),t=[],n=[],r=new Map,i=0;for(let a of e){n.push(i),t.push({kind:`header`,key:`header:${a.id}`,label:a.label,items:a.items}),i+=Aa;for(let e of a.items)n.push(i),t.push({kind:`row`,key:`row:${e.key}`,row:e}),r.set(e,i),i+=Y}return{items:t,offsets:n,rowTops:r,totalHeight:i}},[fr,q,Y]),pr=(pt!==void 0||mt!==void 0)&&!kn,mr=e?.total,hr=typeof mr==`number`&&Number.isFinite(mr)?Math.max(0,Math.floor(mr)):0,gr=pr?Math.max(q.length,hr):q.length,_r=e?.path??``,vr=jt.path===_r?jt.top:0,yr=X?Math.max(0,gr-q.length):0,br=X?X.items.length+yr:gr,xr=Math.max(0,(X?X.totalHeight+yr*Y:gr*Y)+ka-Math.max(1,jt.height)),Sr=X?Fa(vr,jt.height,X.offsets,X.totalHeight,br,Y,ka):Pa(vr,jt.height,Y,gr,q.length,ka),Cr=Sr.start,wr=Sr.end,Tr=X?Math.min(wr,X.items.length):Sr.loadedEnd,Er=(0,V.useMemo)(()=>X?[]:q.slice(Math.min(Cr,q.length),Tr),[X,q,Cr,Tr]),Dr=(0,V.useCallback)(e=>X?e<X.items.length?X.offsets[e]:X.totalHeight+(e-X.items.length)*Y:e*Y,[X,Y]),Or=X?0:Sr.pending,kr=X?X.items.length:q.length;(0,V.useEffect)(()=>{or||q.length===0||br<=kr||(Cr>=kr?mt?mt():pt?.():wr>=kr&&pt?.())},[pt,mt,q.length,br,kr,Cr,wr,or]),(0,V.useEffect)(()=>{Lt();let e=z.current;if(!e||J!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Ft({top:0,height:e.clientHeight,path:Bt.current});let t=()=>Ft(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[J,Lt]),(0,V.useLayoutEffect)(()=>{let e=jt.path!==_r,t=e?0:Math.min(Math.max(0,jt.top),xr);(e||t!==jt.top)&&(Lt(),Ft(e=>{let t=e.path===_r?Math.min(Math.max(0,e.top),xr):0;return e.path===_r&&e.top===t?e:{...e,top:t,path:_r}}));let n=z.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>xr+1&&n.scrollTo({top:xr,behavior:`instant`}))},[_r,jt.path,jt.top,xr,Lt]),(0,V.useEffect)(()=>{if(r.currentPath){if(J===`list`){let e=q.find(e=>e.entry.fullPath===r.currentPath),t=z.current;if(!e||!t)return;let n=X?.rowTops.get(e)??q.indexOf(e)*Y;(n<t.scrollTop||n+Y>t.scrollTop+t.clientHeight)&&Ae(t,Math.max(0,n-t.clientHeight/2))}else yt.current?.scrollIntoView({block:`nearest`})}},[r.currentPath,J,X,q,Y]);let[Ar,jr]=(0,V.useState)({section:0,line:0}),[Mr,Nr]=(0,V.useState)({columns:0,header:44,gap:10,margin:22}),Pr=(0,V.useRef)(null),Fr=(0,V.useMemo)(()=>{if(!dr)return[];if(!Je)return a.showGridCategories===!1?q.length>0?[{id:`all`,label:``,items:q,headerShown:!1}]:[]:Ke(q,qe,e=>e.entry);let e=[];for(let t of q){let n=Je(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[q,dr,Je,a.showGridCategories]);(0,V.useLayoutEffect)(()=>{let e=Ut.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Mr.margin;Nr(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,Ir]=(0,V.useState)(0);(0,V.useEffect)(()=>{let e=Ut.current;if(!e||J!==`grid`)return;let t=new ResizeObserver(()=>Ir(e=>e+1));return t.observe(e),()=>t.disconnect()},[J]);let Z=(0,V.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Mr.columns),{header:n,gap:r,margin:i}=Mr,o=0;return{items:Fr.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u=a.headerShown===!1?0:n,d={section:a,start:o,height:u+l};return o=d.start+d.height+(s===Fr.length-1?0:i),d}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[Fr,Mr,a.gridSize]),Lr=(0,V.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Z;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Ar.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Ar.line,0),l-1),d=c.section.headerShown===!1?0:i,f=c.start+(u>0?d+u*(n+r):0),p=[],m=320,h=0;for(let o=s;o<e.length&&m>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,m);if(d<=0)continue;let f=c.section.headerShown!==!1&&!(o===s&&u>0),g=Math.ceil(d/t);p.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:f}),h+=(f?i:0)+g*n+(g-1)*r,p.length>1&&(h+=a),m-=d}return{parts:p,top:f,height:h,total:o}},[Z,Ar]),Rr=(0,V.useRef)(null);(0,V.useLayoutEffect)(()=>{let e=Ut.current,t=Pr.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Qa(Z,Math.max(0,r-e.clientHeight/2));jr(e=>e.section===i.section&&e.line===i.line?e:i)},[Z.columns,Z.tile,Z.header,Z.gap,Z.margin]),(0,V.useLayoutEffect)(()=>{let e=Rr.current,t=Ut.current,n=Pr.current;if(Rr.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[Ar]);let zr=(0,V.useRef)(0),Br=(0,V.useCallback)(e=>{zr.current===0&&(zr.current=requestAnimationFrame(()=>{zr.current=0;let t=Pr.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=Lr;if(r<a-2||r+i*1.5>a+o){let e=Qa(Z,Math.max(0,r-i));jr(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&pt?.()}))},[Z,Lr,pt]);(0,V.useEffect)(()=>()=>{Lt(),zr.current!==0&&cancelAnimationFrame(zr.current)},[Lt]);let Vr=(0,V.useCallback)(e=>{for(let t=0;t<Z.items.length;t++){let n=Z.items[t].section.items.findIndex(t=>be(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Z.columns),i=Z.items[t].start+(r>0?Z.header+r*(Z.tile+Z.gap):0);return Rr.current={top:i},jr({section:t,line:r}),!0}return!1},[Z]),Hr=(0,V.useCallback)(e=>{let t=e.filter(e=>q.some(t=>be(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=q.find(e=>be(e.entry.fullPath,n)),i=r?q.indexOf(r):-1,a=r&&X?.rowTops.get(r)!==void 0?X.rowTops.get(r):i*Y;return U(new Set(t)),B.current=n,J===`list`&&z.current&&i>=0?z.current.scrollTo({top:Math.max(0,a-z.current.clientHeight/2),behavior:`instant`}):Vr(n),!0},[X,q,Y,J,Vr]);(0,V.useEffect)(()=>{let e=St.current;e&&e.length!==0&&Hr(e)&&(St.current=null)},[Hr]);let Ur=(0,V.useRef)(0);(0,V.useEffect)(()=>{ft&&be(ft.directory,e?.path??``)&&ft.token!==Ur.current&&Hr(ft.paths)&&(Ur.current=ft.token)},[ft,e?.path,Hr]),(0,V.useEffect)(()=>{Rr.current=null,jr({section:0,line:0}),Ut.current&&Ut.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,V.useEffect)(()=>{Ar.section<Fr.length||(Rr.current=null,jr({section:0,line:0}),Ut.current&&Ut.current.scrollTo({top:0,behavior:`instant`}))},[Fr.length,Ar.section]),(0,V.useEffect)(()=>{r.currentPath&&J===`grid`&&Vr(r.currentPath)},[r.currentPath,Vr,J]);let Wr=xe(e?.path??``),Gr=(0,V.useMemo)(()=>!Wr&&q.some(e=>!e.entry.isDirectory&&We(e.entry.name)),[Wr,q]),Kr=xt(o&&J===`list`&&Gr),qr=(0,V.useMemo)(()=>!Wr&&(o||Kr.mounted)?q.filter(e=>!e.entry.isDirectory&&We(e.entry.name)):[],[Wr,q,o,Kr.mounted]),Jr=qr.length,Yr=(0,V.useMemo)(()=>qr.map(e=>e.entry.fullPath),[qr]),Xr=(0,V.useMemo)(()=>qr.slice(0,en),[qr,en]),Zr=(0,V.useMemo)(()=>o||Kr.mounted?Ke(Xr,Ge,e=>e.entry):[],[Xr,o,Kr.mounted]),Qr=(0,V.useMemo)(()=>Zr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Zr]),$r=Yr.filter(e=>H.has(e)).length,ei=Yr.length>0&&$r===Yr.length,ti=$r>0&&!ei;(0,V.useEffect)(()=>{tn(xa),wt.current=null,window.clearTimeout(Tt.current)},[e?.path]),(0,V.useEffect)(()=>{o&&J===`list`||(Vt.current=!1)},[o,J]);let ni=(0,V.useMemo)(()=>q.map(e=>e.entry.fullPath),[q]),ri=(0,V.useMemo)(()=>dr?Fr.flatMap(e=>e.items.map(e=>e.entry.fullPath)):X?X.items.flatMap(e=>e.kind===`row`?[e.row.entry.fullPath]:[]):ni,[ni,dr,Fr,X]),ii=(0,V.useMemo)(()=>[...new Set(ni)],[ni]),ai=ii.length>0&&ii.every(e=>H.has(e)),oi=H.size>0&&!ai,si=!gt||kn||(e?.entries.length??0)>=(e?.total??0),ci=e=>{if(I)return;if(!si){wt.current=e,gt?.(),window.clearTimeout(Tt.current),Tt.current=window.setTimeout(()=>{wt.current&&(wt.current=null,U(new Set(on.current.map(e=>e.entry.fullPath))))},Sa);return}let t=e===`rows`?ni:Yr;window.clearTimeout(Tt.current),wt.current=null,U(new Set(t)),B.current=t[0]??null};(0,V.useEffect)(()=>{let e=wt.current;if(!e||!si)return;window.clearTimeout(Tt.current),wt.current=null;let t=e===`rows`?q.map(e=>e.entry.fullPath):Yr;U(new Set(t)),B.current=t[0]??null},[Yr,q,si]);let li=()=>{I||(ai?gi():ci(`rows`))},ui=(0,V.useCallback)((e,t)=>{I||e.length===0||(U(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(B.current=e[0]??null))},[I]),Q=e?.path??``,di=e?.archive?.isArchive===!0,fi=(0,V.useCallback)((e,t)=>{if(I){B.current=t,U(new Set([t]));return}let n=e.ctrlKey||e.metaKey;U(r=>{if(e.shiftKey&&B.current!==null){let e=ni.indexOf(B.current),i=ni.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(ni[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),B.current=t,e}return B.current=t,new Set([t])})},[ni,I]),pi=(0,V.useCallback)((e,t)=>{Ht.current=!1,fi(e,t)},[fi]),mi=(0,V.useCallback)((e,t)=>{Ht.current=!0,fi(e,t)},[fi]),hi=(0,V.useCallback)(e=>{I?(B.current=e,U(new Set([e]))):(B.current=e,U(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[I]),gi=(0,V.useCallback)(()=>{B.current=null,Ht.current=!1,wt.current=null,window.clearTimeout(Tt.current),U(new Set)},[]);(0,V.useEffect)(()=>{if(ut===0||!lt||yn.current===ut||!e?.entries.some(e=>e.fullPath===lt))return;yn.current=ut,B.current=lt,U(new Set([lt])),_n({path:lt,value:Ee(lt)});let t=q.findIndex(e=>e.entry.fullPath===lt),n=z.current;if(!(t<0||!n)){if(J===`list`){let e=X?.rowTops.get(q[t])??t*Y;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(lt)}"]`)?.scrollIntoView({block:`nearest`})})}},[z,J,X,e,lt,ut,Y,q]),(0,V.useEffect)(()=>{if(!gn)return;let e=q.findIndex(e=>e.entry.fullPath===gn.path),t=z.current;if(!(e<0||!t)){if(J===`list`){let n=X?.rowTops.get(q[e])??e*Y;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(gn.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[z,J,X,gn,Y,q]);let _i=(0,V.useCallback)(()=>cn(null),[]),vi=(0,V.useCallback)((e,t)=>{$t(L,e.fullPath)||(e.isDirectory?p(e.fullPath,b(t)):m?.(e.fullPath,b(t)))},[L,p,m]),yi=(0,V.useCallback)((e,t,n)=>{$t(L,e.fullPath)||Zt({entry:e,x:t,y:n})},[L]),bi=(0,V.useRef)(null),xi=(0,V.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=H.has(n)?[...H]:[n];r.some(e=>$t(L,e))?e.preventDefault():Kt(e,r)},[L,H]),Si=(0,V.useCallback)(e=>{if(!qt(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);bi.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),Ci=(0,V.useCallback)(e=>{if(it)return;let{paths:t,move:n}=Jt(e),r=bi.current??Q;bi.current=null,t.length!==0&&j&&(e.preventDefault(),j(t,r,!e.ctrlKey&&n))},[Q,j,it]),wi=(0,V.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),it&&!di||$t(L,t??Q)||!t&&!rt||t&&$t(L,t))return;let n=an.current;t&&!n.has(t)&&U(new Set([t])),t&&(B.current=t);let r=t?n.has(t)?[...n]:[t]:[];cn({x:e.clientX,y:e.clientY,paths:r,background:!t}),pe().then(Dn,()=>Dn(!1))},[rt,di,L,Q,it]),Ti=(0,V.useCallback)(()=>O?.(),[O]),Ei=(e,t)=>{B.current=e,U(new Set([e])),t&&_n({path:e,value:Ee(e)}),Ti()},Di=un&&(0,W.jsx)(pn,{initialDirectory:Q,initialName:un.name,onCancel:()=>dn(null),onCompress:async e=>{let t=await me(un.paths,e);return t.cancelled?!0:!t.ok||!t.path?(fe(t.error??R(`could_not_create_the_archive`)),!1):(Ei(t.path,!1),!0)}}),Oi=fn&&(0,W.jsx)(wn,{confirmLabel:R(`git_commit`),initial:``,onCancel:()=>mn(null),onConfirm:e=>{let t=fn;mn(null),nt(Q,e,t).then(e=>{e.ok?Ti():fe(e.message??R(`git_operation_failed`))})},title:R(`git_commit_message`)}),Ai=async(e,t=!1)=>{let n=e.filter(e=>!$t(L,e));if(n.length===0)return;let r=t;if(e.some(e=>Te(e)||xe(e))){let t=[];for(let n of e){let e=Te(n),r=xe(n);if(!e&&!r)t.push(n);else{if(on.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){fe(R(r?`the_file_could_not_be_copied`:`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(e?await T(n):await tt(n))}catch(e){fe(e instanceof Error?e.message:R(`the_file_could_not_be_copied`));return}}}n=t,r=!1}await ue(n,r)&&(Dn(!0),ee?.())},ji=async e=>{if(!e||$t(L,e))return;let t=await he(e);t.cancelled||(t.ok?(St.current=t.created,Ti(),Ce?.()):fe(R(`nothing_on_the_clipboard_could_be_pasted_here`)))},Mi=async(e,t=!1)=>{if(!Q)return;let n=e===null?await le(Q,t):await ge(Q,e);!n.ok||n.path===null?fe(n.error??R(`could_not_create_the_item`)):(B.current=n.path,U(new Set([n.path])),_n({path:n.path,value:Ee(n.path)}),Ti())},Ni=e=>{$t(L,e.fullPath)||(U(new Set([e.fullPath])),B.current=e.fullPath,_n({path:e.fullPath,value:e.name}))},Pi=(0,V.useCallback)(e=>_n(t=>t&&{...t,value:e}),[]),Fi=(0,V.useCallback)(()=>_n(null),[]),Ii=(0,V.useCallback)(async()=>{let e=vn.current;if(_n(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=on.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||$t(L,e.path))return;let r=await se(e.path,t);r.ok?(gi(),r.path&&k?.(e.path,r.path),Ti(),window.setTimeout(()=>Ti(),250)):fe(r.error??R(`could_not_rename_the_entry`))},[L,gi,k,Ti,R]),Li=async(e,t=!1)=>{let n=e.filter(e=>!$t(L,e));if(n.length===0||(t||Oe)&&!await Ri(n,t))return;let r=t,i=await de(n,r);if(!i.ok&&i.needsPermanent){if(!await Ri(n,!0))return;r=!0,i=await de(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await zi(n,r,i.running??[],!1))return;i=await de(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await zi(n,r,i.running??[],!0);else if(i.ok)gi(),Ti();else{if(i.cancelled){Ti();return}fe(i.error??R(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Ri=(0,V.useCallback)((e,t)=>new Promise(n=>hn({paths:e,permanent:t,resolve:n})),[]),zi=(0,V.useCallback)((e,t,n,r)=>new Promise(i=>hn({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Bi=(0,V.useCallback)(e=>{hn(t=>(t?.resolve(e),null))},[]),Vi=(0,V.useCallback)(()=>Ht.current&&Yt.current!==null,[]),Hi=(0,V.useCallback)(()=>Vi()?Qr:ri,[Vi,Qr,ri]),Ui=(0,V.useCallback)(e=>{let t=Vi(),n=t?Yt.current:J===`grid`?Ut.current:z.current;if(!n||!t&&J===`list`&&(e===`left`||e===`right`))return;let r=Hi();if(r.length===0)return;let i=B.current&&r.includes(B.current)?B.current:H.size===1?[...H][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,s=i?r.indexOf(i):-1,c=e===`left`?-1:1,l;l=o?e===`left`||e===`right`?r[((s<0?c>0?-1:0:s)+c+r.length)%r.length]:Ra(a,o.getBoundingClientRect(),e)?.dataset.path??(s>=0?r[s+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],l&&(U(new Set([l])),B.current=l,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(l)}"]`)?.scrollIntoView({block:`nearest`})}))},[Hi,H,Vi,J]);(0,V.useEffect)(()=>{if(!E||sn)return;let e=e=>{if(x(e.target))return;bn.current?.();let t=C(e),n=[...H],r=n.length===1?q.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Ui(t.slice(5));else if(t===`home`||t===`end`){let n=Hi();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];U(new Set([r])),B.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else S(w,`copy`,t)&&i(()=>{n.length>0&&Ai(n)}),!it&&S(w,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&ce(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&U(new Set(e.created)),Ti())})}),!it&&S(w,`cut`,t)&&i(()=>{n.length>0&&Ai(n,!0)}),!it&&S(w,`paste`,t)&&i(()=>void ji(Q)),!it&&S(w,`delete`,t)&&i(()=>{n.length>0&&Li(n)}),!it&&S(w,`deletePermanently`,t)&&i(()=>{n.length>0&&Li(n,!0)}),S(w,`selectAll`,t)&&i(()=>{ci(Vt.current&&o&&Yr.length>0?`previews`:`rows`)}),S(w,`invertSelection`,t)&&i(()=>{U(new Set(ni.filter(e=>!H.has(e)))),B.current=ni[0]??null}),!it&&S(w,`rename`,t)&&r&&i(()=>void Ni(r)),S(w,`open`,t)&&r&&!$t(L,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):m?.(r.fullPath)}),!it&&S(w,`newFolder`,t)&&i(()=>void Mi(null)),!it&&S(w,`terminal`,t)&&i(()=>void F(Q)),!it&&S(w,`properties`,t)&&i(()=>void oe(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[ni,L,Ai,Mi,Q,E,sn,p,m,Hi,ji,Yr,it,Li,Ni,q,H,w,o,Ui]);let Wi=G?.running?(0,W.jsx)(Mn,{confirmLabel:G.permanent?R(`delete`):R(`move`),message:G.blocked?R(`programs_are_using_target_close_them_and_try_again`,{programs:to(G.programs),target:G.paths.length===1?R(`this_item`):R(`count_items`,{count:G.paths.length})}):R(`programs_are_using_target_continue`,{programs:to(G.programs),target:G.paths.length===1?R(`this_item`):R(`count_items`,{count:G.paths.length})}),onCancel:()=>Bi(!1),onConfirm:G.blocked?void 0:()=>Bi(!0),programs:G.programs??[]}):G?(0,W.jsx)(ht,{confirmLabel:G.permanent?R(`delete`):R(`move`),danger:G.permanent,message:G.permanent?R(`permanently_delete_target_this_cannot_be_undone`,{target:G.paths.length===1?R(`this_item`):R(`count_items`,{count:G.paths.length})}):R(`move_target_to_the_recycle_bin`,{target:G.paths.length===1?R(`this_item`):R(`count_items`,{count:G.paths.length})}),onCancel:()=>Bi(!1),onConfirm:()=>Bi(!0),open:!0,title:G.permanent?R(`delete_permanently`):R(`move_to_the_recycle_bin`)}):null,$=(0,V.useMemo)(()=>{if(!e||H.size===0)return null;let t=ni.find(e=>H.has(e));return t?q.find(e=>e.entry.fullPath===t)?.entry??null:null},[ni,e,q,H]),Gi=(0,V.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:Ee(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:R(`type`),value:R(`folder`)},{label:R(`location`),value:e.parent??`—`},{label:R(`path`),value:e.path},{label:R(`size`),value:we(t)},{label:R(`items`),value:De(R,n,`k_1_item`,`count_items`)},{label:R(`modified`),value:`—`},{label:R(`created`),value:`—`},{label:R(`attributes`),value:`—`}]}},[e,R]),Ki=(0,V.useMemo)(()=>{if(!$||!e)return null;let t=$.isDirectory?e.folderSizes[$.name]:void 0,n=e.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:R(`type`),value:Xe($.name,$.isDirectory,$.linkTarget,R)},...$.isDirectory&&e.repositories?.includes($.name)?[{label:R(`git`),value:R(`git_repository`)}]:[],...$.isEncrypted?[{label:R(`encryption`),value:R(`password_required`)}]:[],{label:R(`extension`),value:$.isDirectory?`—`:i},{label:R(`location`),value:e.path},{label:R(`full_path`),value:$.fullPath},{label:R(`size`),value:$.isDirectory?t===void 0?`—`:we(t):we($.size)},...$.isDirectory?[{label:R(`items`),value:`${e.counts[$.name]??`—`}`}]:[],{label:R(`modified`),value:_e($.modified),time:$.modified},{label:R(`created`),value:_e($.created),time:$.created},{label:R(`link_status`),value:$.linkTarget==null?$.linkCount>1?R(`hard_link`):`—`:$.linkValid?`ok`:R(`broken`)},...$.linkTarget?[{label:R(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:R(`links`),value:String($.linkCount)}]:[],{label:R(`attributes`),value:[$.isHidden?R(`hidden`):``,$.isSystem?R(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:R(`tags`),value:n.join(`, `)}]:[]]}},[e,$,R]),qi=sn?.paths.length===1?sn.paths[0]:null,Ji=qi?q.find(e=>e.entry.fullPath===qi)?.entry:void 0,Yi=Ji?{path:Ji.fullPath,isDirectory:Ji.isDirectory}:null,Xi=(0,V.useMemo)(()=>{let e=new Map(q.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(sn?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[sn,q]),Zi=Ki??Gi,Qi=(0,V.useRef)(Re);Qi.current=Re,(0,V.useEffect)(()=>{Qi.current?.(Zi)},[Re,Zi]);let $i=Pe&&Zi&&(0,W.jsx)(ki,{info:Zi,onWidth:Cn,onWidthCommit:Tn,platform:ie,selectionNote:H.size>1?De(R,H.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:je,videoAutoplay:Ne,width:xn}),ea=t=>{let n=t.entry.fullPath;return(0,W.jsx)(fo,{busy:$t(L,n),current:kn&&n===r.currentPath,dim:kn&&t.ranges===null,height:Y,iconSize:a.iconSize,innerRef:yt,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:wi,onOpen:vi,onRenameCancel:Fi,onRenameChange:Pi,onRenameCommit:Ii,onSelect:pi,onTagEdit:yi,onToggle:hi,openOnSingleClick:v,renaming:gn?.path===n?{value:gn.value}:null,row:t,selected:H.has(n),showCheckboxes:_,showTarget:jn,template:Pn,visible:An},`row:${t.key}`)};return n&&!e?(0,W.jsx)(es,{children:(0,W.jsx)(Va,{error:n,t:R})}):!e&&!t?(0,W.jsx)(Qo,{children:(0,W.jsx)($o,{children:R(`nothing_selected`)})}):J===`grid`?(0,W.jsxs)(bo,{onPointerDown:Ve,children:[(0,W.jsxs)(xo,{children:[(0,W.jsxs)(Pt,{ref:Ut,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||gi()},onContextMenu:e=>wi(e),onDragOver:Si,onDragStart:xi,onDrop:Ci,onScroll:e=>{let t=e.currentTarget;Ye?.(t),Br(t)},children:[q.length>0&&(_||u)&&(0,W.jsxs)(Rt,{children:[_&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Mt,{$checked:!I&&ai,$partial:!I&&oi,"aria-label":R(ai?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),li()},title:R(ai?`select_none`:`select_all`),type:`button`,children:ai?(0,W.jsx)(i,{size:10}):oi?(0,W.jsx)(zt,{}):null}),(0,W.jsx)(`span`,{children:R(ai?`select_none`:`select_all`)})]}),u&&(0,W.jsx)(Gt,{descending:a.sortDescending,onChange:l,onToggle:()=>l(a.sort),options:ja,sort:a.sort})]}),ur?(0,W.jsx)(bt,{$size:a.gridSize,children:(0,W.jsx)(oo,{size:a.gridSize})}):(0,W.jsxs)(`div`,{ref:Pr,children:[(0,W.jsx)(To,{"aria-hidden":`true`,style:{height:Lr.top}}),(0,W.jsx)(lo,{busyPaths:L,counts:e?.counts,currentPath:kn?r.currentPath:null,groups:Lr.parts,gridSize:a.gridSize,innerRef:yt,onContextMenu:wi,onOpen:p,onOpenFile:m,onRenameCancel:Fi,onRenameChange:Pi,onRenameCommit:Ii,onSelect:pi,onToggle:hi,onTogglePaths:I?void 0:ui,openOnSingleClick:v,renaming:gn,searching:kn,selected:H,showCheckboxes:_,showTarget:jn,textTiles:!Je&&!Wr}),(0,W.jsx)(To,{"aria-hidden":`true`,style:{height:Math.max(0,Lr.total-Lr.top-Lr.height)}})]}),!t&&!lr&&e&&q.length===0&&(n?(0,W.jsx)(es,{children:(0,W.jsx)(Va,{error:n,t:R})}):(0,W.jsx)(Zo,{children:(0,W.jsx)($o,{children:kn&&r.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`)})})),et]}),sn&&(0,W.jsx)($e,{canPaste:En,directory:Q,archiveCapabilities:e?.archive,platform:ie,allowCompression:!0,menu:sn,onAddToTray:ne,onAddFavorite:M,onRemoveFavorite:N,favoritePaths:ae,onExtractArchive:P,onExtractArchiveEntries:ve,onOpenAsArchive:ye,onAddToStartMenu:Se,onArchiveCreated:Ei,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Ti,onGitCommit:mn,onClose:_i,onCompressTo:(e,t)=>dn({paths:e,name:t}),onCopy:Ai,onCreateFile:e=>void Mi(e),onCreateFolder:e=>void Mi(null,e),onDelete:Li,onOpen:p,onOpenFile:m,onPaste:ji,onRefresh:Ti,onRename:e=>{let t=q.find(t=>t.entry.fullPath===e)?.entry;t&&Ni(t)},shortcuts:w,target:Yi,targets:Xi}),Di,Oi,Wi]}),$i]}):(0,W.jsxs)(bo,{onPointerDown:Ve,children:[(0,W.jsxs)(xo,{children:[(0,W.jsxs)(So,{"data-scrollbar":`none`,onScroll:e=>{z.current&&z.current.scrollLeft!==e.currentTarget.scrollLeft&&(z.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Et,style:{gridTemplateColumns:Pn},children:[(0,W.jsxs)(ho,{ref:In,children:[_&&(0,W.jsx)(Mt,{$checked:!I&&ai,$partial:!I&&oi,"aria-label":R(ai?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),li()},title:R(ai?`select_none`:`select_all`),type:`button`,children:ai?(0,W.jsx)(i,{size:10}):oi?(0,W.jsx)(zt,{}):null}),(0,W.jsxs)(Co,{onClick:()=>l(`name`),type:`button`,children:[R(`name`),La(a,`name`)]}),(0,W.jsx)(_o,{"aria-label":R(`resize_column`),onDoubleClick:()=>An[0]&&Bn(An[0].id),onPointerDown:Rn,role:`separator`})]}),An.map((e,t)=>(0,W.jsxs)(go,{children:[(0,W.jsxs)(Co,{onClick:()=>l(e.id),type:`button`,children:[R(e.label),La(a,e.id)]}),t<An.length-1&&(0,W.jsx)(_o,{"aria-label":R(`resize_column`),onDoubleClick:()=>Bn(e.id),onPointerDown:e=>zn(e,t),role:`separator`})]},e.id))]}),(0,W.jsxs)(wo,{onClick:e=>{e.target===e.currentTarget&&gi()},onContextMenu:e=>wi(e),onDragOver:Si,onDragStart:xi,onDrop:Ci,onScroll:e=>{let t=e.currentTarget;Et.current&&Et.current.scrollLeft!==t.scrollLeft&&(Et.current.scrollLeft=t.scrollLeft),At.current=t,kt.current===0&&(kt.current=requestAnimationFrame(()=>{kt.current=0;let e=At.current;if(!e||e!==z.current)return;let t=Bt.current;Ft(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:z,children:[ur?(0,W.jsx)(io,{template:Pn,columns:An.length}):(0,W.jsxs)(W.Fragment,{children:[Cr>0&&(0,W.jsx)(`div`,{style:{height:X?Dr(Cr):Cr*Y}}),X?Array.from({length:Math.max(0,wr-Cr)},(e,t)=>{let n=Cr+t,r=X.items[n];return r?r.kind===`header`?(0,W.jsx)(co,{items:r.items,label:r.label,onTogglePaths:I?void 0:ui,selected:H,showCheckboxes:_},r.key):ea(r.row):(0,W.jsx)(ao,{height:Y},`pending:${n}`)}):Er.map(ea),Or>0&&Array.from({length:Or},(e,t)=>(0,W.jsx)(ao,{height:Y},`pending:${t}`)),wr<br&&(0,W.jsx)(`div`,{style:{height:X?Dr(br)-Dr(wr):(gr-wr)*Y}})]}),!t&&!lr&&e&&q.length===0&&(n?(0,W.jsx)(es,{children:(0,W.jsx)(Va,{error:n,t:R})}):(0,W.jsx)(Qo,{children:(0,W.jsx)($o,{children:kn&&r.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`)})}))]}),Kr.mounted&&qr.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Dt,{$open:Kr.expanded,onDoubleClick:Qt.reset,onPointerDown:Qt.onPointerDown,onPointerMove:Qt.onPointerMove,onPointerUp:Qt.onPointerUp,title:R(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Ot,{$dragging:Qt.dragging,$open:Kr.expanded,"data-preview-strip":``,"data-strip-dragging":Qt.dragging?``:void 0,"data-strip-motion":Kr.animating?``:void 0,onPointerEnter:()=>{Vt.current=!0},onPointerLeave:()=>{Vt.current=!1},onTransitionEnd:Kr.onTransitionEnd,style:{height:Kr.expanded?Qt.height:0},children:[(0,W.jsxs)(Nt,{children:[_&&!I&&Yr.length>0&&(0,W.jsx)(Mt,{$checked:ei,$partial:ti,"aria-label":R(ei?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),ei?(wt.current=null,ui(Yr,!1)):ci(`previews`)},title:R(ei?`select_none`:`select_all`),type:`button`,children:ei?(0,W.jsx)(i,{size:10}):ti?(0,W.jsx)(zt,{}):null}),R(`preview`),(0,W.jsx)(It,{children:Jr>en?`${Xr.length} / ${Jr}`:Jr})]}),(0,W.jsx)(Pt,{ref:Yt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||gi()},onContextMenu:e=>wi(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||tn(e=>e<Jr?Math.min(Jr,e+xa):e)},children:(0,W.jsx)(lo,{busyPaths:L,counts:e?.counts,currentPath:kn?r.currentPath:null,groups:Zr,gridSize:a.gridSize,onContextMenu:wi,onOpen:p,onOpenFile:m,onSelect:mi,onToggle:hi,onTogglePaths:I?void 0:ui,openOnSingleClick:v,searching:kn,selected:H,showCheckboxes:_,showTarget:jn,textTiles:!1})})]})]}),Xt&&e&&(0,W.jsx)(_t,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>d?.(Xt.entry.name,e,t),onClose:()=>Zt(null),tags:e.tags[Xt.entry.name]??[],x:Xt.x,y:Xt.y}),sn&&(0,W.jsx)($e,{canPaste:En,directory:Q,archiveCapabilities:e?.archive,platform:ie,allowCompression:!0,menu:sn,onAddToTray:ne,onAddFavorite:M,onRemoveFavorite:N,favoritePaths:ae,onExtractArchive:P,onExtractArchiveEntries:ve,onOpenAsArchive:ye,onAddToStartMenu:Se,onArchiveCreated:Ei,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Ti,onGitCommit:mn,onClose:_i,onCompressTo:(e,t)=>dn({paths:e,name:t}),onCopy:Ai,onCreateFile:e=>void Mi(e),onCreateFolder:e=>void Mi(null,e),onDelete:Li,onOpen:p,onOpenExternally:g,onOpenFile:m,onSelectEntry:h,onPaste:ji,onRefresh:Ti,onRename:e=>{let t=q.find(t=>t.entry.fullPath===e)?.entry;t&&Ni(t)},shortcuts:w,target:Yi,targets:Xi}),Di,Oi,Wi]}),$i]})}function La(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Ra(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function za(e,t){return e(t===`extract`?`extracting_in_place`:t===`move`?`moving`:`deleting`)}function Ba(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);if(t===`extract`)return e(`this_archive_is_being_extracted_in_place_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Va({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,W.jsxs)(ts,{role:`alert`,children:[(0,W.jsx)(ns,{children:t(`could_not_open_this_folder`)}),(0,W.jsx)(rs,{children:n.trim()}),i.length>0&&(0,W.jsx)(is,{children:i})]})}function Ha(e,t,n,r,i){switch(e){case`type`:return Xe(t.name,t.isDirectory,t.linkTarget,i);case`size`:return no(t,n);case`modified`:return _e(t.modified);case`created`:return _e(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Ua(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Wa(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Ua(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Ga(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Ka(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function qa(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Ua(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Ka(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Ka(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Ja(e,t){return`${e(`git_changes_inside`)}
${qa(e,t)}`}function Ya({name:e,ranges:t}){if(!t||t.length===0)return(0,W.jsx)(W.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,W.jsx)(Xo,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,W.jsx)(W.Fragment,{children:n})}var Xa=new Map;function Za(e){let t=Xa.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},Xa.set(e,t)}return t}function Qa(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function $a(e,t,n){let r=Za(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function eo(e,t,n){return $a(e,e=>{e&&t()},n)}function to(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function no(e,t){if(!e.isDirectory)return we(e.size);let n=t[e.name];return n===void 0?`—`:we(n)}function ro({entry:e,size:t=18}){let n=f(),r=(0,V.useRef)(null),[i,a]=(0,V.useState)(!1),s=t>32||P(e.fullPath)?`0px`:`250px`;(0,V.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return eo(e,()=>a(!0),s)}},[i,s]);let c=k(i?e.fullPath:null,e.isDirectory,t>32),l=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,u=E(l);return(0,W.jsxs)(po,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,W.jsx)(yt,{name:e.iconSource.slice(5),size:t}):u?(0,W.jsx)(`img`,{alt:``,height:t,src:u,width:t}):c?(0,W.jsx)(`img`,{alt:``,height:t,src:c,width:t}):e.isDirectory?(0,W.jsx)(o,{size:t}):(0,W.jsx)(yt,{name:vt(e.name),size:t}),e.isEncrypted&&(0,W.jsx)(mo,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,W.jsx)(_,{size:Math.max(8,Math.round(t*.52))})})]})}function io({template:e,columns:t}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,W.jsxs)(Eo,{style:{gridTemplateColumns:e},children:[(0,W.jsxs)(jo,{children:[(0,W.jsx)(Oo,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(Oo,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,W.jsx)(Oo,{style:{width:t%2==0?44:92}},t))]},r))})}function ao({height:e}){return(0,W.jsxs)(Do,{style:{height:e},children:[(0,W.jsx)(Oo,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(Oo,{style:{width:`34%`}})]})}function oo({size:e}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,W.jsxs)(At,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,W.jsx)(Bt,{children:(0,W.jsx)(Oo,{style:{height:e,width:e}})}),(0,W.jsx)(kt,{children:(0,W.jsx)(Oo,{style:{height:9,width:`${t}%`}})})]},n))})}var so=(0,V.memo)(function({row:t,busy:n,current:a,dim:o,iconSize:s,itemCount:l,showTarget:u,innerRef:d,selected:p,showCheckboxes:m,openOnSingleClick:h,textTiles:g,renaming:v,onRenameChange:y,onRenameCommit:x,onRenameCancel:S,onSelect:C,onToggle:w,onContextMenu:T,onOpen:E,onOpenFile:O}){let k=f(),ee=Ze(),A=!xe(t.entry.fullPath)&&!t.entry.isDirectory&&We(t.entry.name),j=g&&!t.entry.isDirectory&&!A&&!n&&!v&&Ji(t.entry.name),te=A||j,ne=(0,V.useRef)(null),[re,ie]=(0,V.useState)(!1),[M,N]=(0,V.useState)(!1);(0,V.useEffect)(()=>{let e=ne.current;if(!e)return;if(!(`IntersectionObserver`in window)){ie(!0),N(te);return}let t=$a(e,ie,`300px`),n=te?$a(e,N,`0px`):null;return te||N(!1),()=>{t(),n?.()}},[te]);let ae=D(A&&re?t.entry.fullPath:null,192,t.entry.modified,+!M),P=or(j&&re?t.entry.fullPath:null,t.entry.modified,+!M),oe=P?Yi(P):``,[se,ce]=(0,V.useState)(null),[le,ue]=(0,V.useState)(null);(0,V.useEffect)(()=>{re||(ce(null),ue(null))},[re]);let de=A?ae:null,fe=de!==null&&se!==de&&le===de,pe=t.entry.fullPath,me=e=>{n||(t.entry.isDirectory?E(pe,b(e)):O?.(pe,b(e)))};return(0,W.jsxs)(At,{$busy:n!==null,$current:a,$dim:o,$image:fe,$selected:p,onClick:e=>{C(e,pe),h&&me(e)},onContextMenu:e=>T(e,pe),onDoubleClick:e=>{h||me(e)},ref:e=>{ne.current=e,a&&d&&(d.current=e)},title:t.entry.name,"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":pe,draggable:!v&&!n,children:[m&&(0,W.jsx)(vo,{$checked:p,onClick:e=>{e.stopPropagation(),w(pe)},onDoubleClick:e=>e.stopPropagation(),title:k(p?`deselect`:`select`),type:`button`,children:p&&(0,W.jsx)(i,{size:10})}),(0,W.jsxs)(Bt,{children:[de!==null&&se!==de&&(0,W.jsx)(Ht,{$shown:fe,alt:``,decoding:`async`,onError:()=>ce(de),onLoad:()=>ue(de),src:de}),!fe&&oe.length>0&&(0,W.jsx)(St,{children:oe}),!fe&&oe.length===0&&(0,W.jsx)(wt,{children:t.place&&ee.useIcons?(0,W.jsx)(Ye,{place:t.place,size:s}):(0,W.jsx)(ro,{entry:t.entry,size:s})}),t.git&&(0,W.jsx)(Ro,{code:t.git,mark:!0,title:t.entry.isDirectory?Ja(k,t.git):qa(k,t.git)}),t.repository&&(0,W.jsx)(Po,{title:k(`git_repository`),children:(0,W.jsx)(e,{size:9})})]}),(0,W.jsxs)(yo,{children:[v?(0,W.jsx)(uo,{onCancel:()=>S?.(),onChange:e=>y?.(e),onCommit:()=>x?.(),value:v.value}):(0,W.jsx)(Et,{$broken:t.entry.linkValid===!1,children:(0,W.jsx)(Ya,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,W.jsxs)(Xt,{tone:`amber`,title:k(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(_,{size:9}),k(`encrypted`)]}),n&&(0,W.jsxs)(Xt,{gap:4,tone:`danger`,title:Ba(k,n),children:[(0,W.jsx)(No,{}),za(k,n)]}),(0,W.jsx)(z,{enabled:re,path:pe}),t.cut&&(0,W.jsxs)(Ho,{tone:`accent`,title:k(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(r,{size:9}),k(`cut`)]}),(0,W.jsx)(Ut,{children:t.entry.isDirectory?l===void 0?Xe(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,k):k(`type_count_items`,{type:Xe(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,k),count:l}):k(`type_size`,{type:Xe(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,k),size:we(t.entry.size)})}),u&&t.entry.linkTarget&&(0,W.jsxs)(Wo,{$block:!0,$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,W.jsx)(c,{size:9}),(0,W.jsx)(`span`,{children:t.entry.linkTarget})]})]})]})});function co({label:e,items:t,selected:n,showCheckboxes:r,onTogglePaths:a}){let o=f(),s=t.map(e=>e.entry.fullPath),c=s.length>0&&s.every(e=>n.has(e)),l=!c&&s.some(e=>n.has(e));return(0,W.jsxs)(ko,{children:[r&&a&&s.length>0&&(0,W.jsx)(Mt,{$checked:c,$partial:l,"aria-label":o(c?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),a(s,!c)},title:o(c?`select_none`:`select_all`),type:`button`,children:c?(0,W.jsx)(i,{size:10}):l?(0,W.jsx)(zt,{}):null}),o(e),(0,W.jsx)(Lt,{children:s.length}),(0,W.jsx)(Tt,{})]})}function lo({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:a,searching:o,currentPath:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,textTiles:p,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=f();return(0,W.jsx)(W.Fragment,{children:t.map(t=>{let f=t.items.map(e=>e.entry.fullPath),T=f.filter(e=>l.has(e)).length,E=f.length>0&&T===f.length,D=T>0&&!E,O=t.total!==void 0&&t.items.length<t.total;return(0,W.jsxs)(Ft,{children:[t.headerShown!==!1&&(0,W.jsxs)(jt,{children:[u&&_&&!O&&f.length>0&&(0,W.jsx)(Mt,{$checked:E,$partial:D,"aria-label":w(E?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(f,!E)},title:w(E?`select_none`:`select_all`),type:`button`,children:E?(0,W.jsx)(i,{size:10}):D?(0,W.jsx)(zt,{}):null}),w(t.label),(0,W.jsx)(Lt,{children:t.total??t.items.length}),(0,W.jsx)(Tt,{})]}),(0,W.jsx)(bt,{$size:n,children:t.items.map(t=>(0,W.jsx)(so,{busy:$t(e,t.entry.fullPath),current:o&&t.entry.fullPath===s,dim:o&&t.ranges===null,iconSize:Vt(n),innerRef:c,itemCount:r?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:d,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:m?.path===t.entry.fullPath?m:null,row:t,selected:l.has(t.entry.fullPath),showCheckboxes:u,showTarget:a,textTiles:p},t.key))})]},t.id)})})}function uo({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,V.useRef)(null);return(0,V.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,W.jsx)(Uo,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var fo=(0,V.memo)(function({row:t,busy:n,current:a,dim:o,selected:s,showCheckboxes:l,showTarget:u,openOnSingleClick:d,iconSize:p,height:m,template:h,visible:g,folderSizes:v,counts:y,tagColors:b,innerRef:x,renaming:S,onSelect:C,onToggle:w,onContextMenu:T,onOpen:E,onTagEdit:D,onRenameChange:O,onRenameCommit:k,onRenameCancel:ee}){let A=f(),j=Ze(),te=t.entry.fullPath,ne=(0,V.useRef)(null),[re,ie]=(0,V.useState)(!1);(0,V.useEffect)(()=>{let e=ne.current;if(e){if(!(`IntersectionObserver`in window))ie(!0);else return $a(e,ie,`300px`)}},[]);let M=(0,V.useCallback)(e=>{ne.current=e,a&&x&&(x.current=e)},[a,x]);return(0,W.jsxs)(Ao,{$busy:n!==null,$current:a,$dim:o,$height:m,$hidden:t.entry.isHidden,$selected:s,onClick:e=>{C(e,te),d&&!n&&E(t.entry,e)},onContextMenu:e=>T(e,te),onDoubleClick:e=>{!d&&!n&&E(t.entry,e)},ref:M,style:{gridTemplateColumns:h},"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":te,draggable:!S&&!n,children:[(0,W.jsxs)(jo,{children:[l&&(0,W.jsx)(B,{$checked:s,onClick:e=>{e.stopPropagation(),w(te)},onDoubleClick:e=>e.stopPropagation(),title:A(s?`deselect`:`select`),type:`button`,children:s&&(0,W.jsx)(i,{size:10})}),t.place&&j.useIcons?(0,W.jsx)(po,{children:(0,W.jsx)(Ye,{place:t.place,size:p})}):(0,W.jsx)(ro,{entry:t.entry,size:p}),S?(0,W.jsx)(uo,{onCancel:ee,onChange:O,onCommit:k,value:S.value}):(0,W.jsx)(Mo,{$broken:t.entry.linkValid===!1,title:t.entry.name,children:(0,W.jsx)(Ya,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,W.jsxs)(Xt,{tone:`amber`,title:A(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(_,{size:9}),A(`encrypted`)]}),n&&(0,W.jsxs)(Xt,{gap:4,tone:`danger`,title:Ba(A,n),children:[(0,W.jsx)(No,{}),za(A,n)]}),(0,W.jsx)(z,{enabled:re,path:te}),t.git&&(0,W.jsx)(Ro,{code:t.git,title:t.entry.isDirectory?Ja(A,t.git):qa(A,t.git)}),t.repository&&(0,W.jsxs)(Xt,{tone:`violet`,title:A(`git_repository`),children:[(0,W.jsx)(e,{size:9}),A(`git`)]}),t.cut&&(0,W.jsxs)(Ho,{tone:`accent`,title:A(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(r,{size:9}),A(`cut`)]}),u&&t.entry.linkTarget&&(0,W.jsxs)(Wo,{$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,W.jsx)(c,{size:9}),(0,W.jsx)(`span`,{children:t.entry.linkTarget})]})]}),g.map(e=>(0,W.jsx)(Go,{children:e.id===`tags`?(0,W.jsx)(Ko,{onClick:e=>{e.stopPropagation(),D(t.entry,e.clientX,e.clientY)},title:A(`edit_tags`),type:`button`,children:t.tags.length>0?t.tags.map((e,t)=>{let n=b?.[e]??`#64748b`;return(0,W.jsx)(qo,{$color:n,$ink:R(n),children:e},`${e}:${t}`)}):(0,W.jsx)(Jo,{children:`+`})}):e.id===`linkStatus`&&t.entry.linkValid===!1?(0,W.jsx)(Yo,{children:A(`broken`)}):e.id===`modified`?(0,W.jsx)(an,{value:t.entry.modified}):e.id===`created`?(0,W.jsx)(an,{value:t.entry.created}):Ha(e.id,t.entry,v,y,A)},e.id))]})}),po=s.span`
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
`,mo=s.span`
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
`,ho=s.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,go=s.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,_o=s.span`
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
`,vo=s(B)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,yo=s(kt)`
    user-select: none;
`,bo=s.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,xo=s.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,So=s.div`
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
`,Co=s.button`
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
`,wo=s.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,To=s.div`
    flex: none;
`,Eo=s.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Do=s.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Oo=s.span`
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
`,ko=s(jt)`
    height: ${Aa}px;
    margin: 0;
    padding: 0 12px;
    box-sizing: border-box;
    flex-shrink: 0;
`,Ao=s.div`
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
`,jo=s.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Mo=s.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function No(){return(0,W.jsx)(Yt,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Po=s.span`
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
`;function Fo(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Io(e){return`color-mix(in srgb, ${Fo(e)} 62%, var(--text-primary))`}function Lo(e,t){return`color-mix(in srgb, ${Fo(e)} ${t}%, transparent)`}function Ro({code:e,title:t,mark:n=!1}){let r=n?Vo:Bo;return(0,W.jsx)(zo,{$mark:n,title:t,children:Wa(e).map(t=>(0,W.jsx)(r,{$tone:Ga(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var zo=s.span`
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
`,Bo=s.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Lo(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Lo(e,12)};
    color: ${({$tone:e})=>Io(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Vo=s.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Lo(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Lo(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Io(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Ho=s(Xt)`
    opacity: 0.85;
`,Uo=s.input`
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
`,Wo=s.span`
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
`,Go=s.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ko=s.button`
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
`,qo=s.span`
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
`,Jo=s.span`
    color: var(--text-muted);
    font-size: 11px;
`,Yo=s.span`
    color: #fca5a5;
`,Xo=s.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Zo=s.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Qo=s.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,$o=s.p`
    font-size: 13px;
    color: var(--text-muted);
`,es=s.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,ts=s.div`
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
`,ns=s.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,rs=s.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,is=s.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`;export{Qt as _,da as a,ta as c,wn as d,pn as f,Zt as g,nn as h,_a as i,Zi as l,rn as m,fa as n,ua as o,an as p,ba as r,sa as s,Ia as t,ki as u};