import{D as e,F as t,I as n,J as r,Q as i,dt as a,gn as o,i as s,ln as c,lt as l,pn as u,pt as d,q as f,r as p,st as m,u as h,un as g,vn as _,xn as v,xt as y}from"./panel-C2XFgkgh.js";import{B as b,F as x,I as S,L as ee,U as C,V as w,Z as T,r as E,z as D}from"./share-0LR6iuuV.js";import{B as te,D as O,J as k,ct as A,d as ne,dt as re,et as ie,ft as ae,ht as oe,mt as j,pt as se,ut as ce}from"./files-oXH4124p.js";import{A as le,E as ue,M as de,b as fe,c as pe,d as me,i as M,p as N,s as he,w as ge,x as _e,y as ve}from"./dialogs-DUkYcz9s.js";import{C as ye,E as be,H as xe,I as Se,M as Ce,N as we,P as Te,R as Ee,T as De,c as Oe,g as ke,j as P,s as Ae,x as je}from"./theme-BeRxJJcw.js";import{a as Me,c as Ne,i as Pe,l as Fe,o as Ie,r as Le,t as Re,u as ze}from"./storage-DLJNkAnr.js";import{i as Be,l as Ve,n as He,r as Ue,t as We}from"./grouping-Bp8XJ9yQ.js";import{c as F,i as Ge,l as Ke,n as qe,o as Je,r as Ye,t as Xe,u as Ze}from"./PathIcon-vJeznoSI.js";import{i as Qe,n as $e,r as I,s as et}from"./buttons-CjnqyUoR.js";import{i as tt,n as nt,r as rt,t as it}from"./dialog-C_FtLOEk.js";import{a as at,i as ot,n as L,o as R}from"./inputs-D-E-QWJJ.js";import{n as st,t as ct}from"./ConfirmDialog-B3zu898o.js";import{n as lt,o as ut,s as dt,t as ft}from"./viewColumns-dKkBpe2I.js";import{C as pt,S as mt,T as ht,_ as gt,a as _t,b as vt,c as yt,d as bt,f as xt,g as z,h as St,i as Ct,l as wt,m as Tt,n as Et,o as Dt,p as Ot,r as B,s as kt,t as At,u as jt,v as Mt,w as Nt,x as Pt,y as Ft}from"./EntryTiles-DBN2EFWv.js";import{n as It,r as Lt}from"./TagPicker-vxfg08e-.js";import{a as Rt,r as zt,t as Bt}from"./atoms-bhPFQihN.js";var V=v(_(),1);async function Vt(){return u.available?Ht((await u.request(`fs.busy`)).entries??[]):{}}function Ht(e){let t={};for(let n of e)t[P(n.path)]=n.kind;return t}function Ut(e,t){let n=P(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=Ce(n);if(r===null)return null;n=P(r)}return null}var Wt=Date.now(),H=new Set,U=null,Gt=()=>{if(Ae()){Wt=Date.now();for(let e of H)e()}};Oe(e=>{e&&Gt()});function Kt(e){return H.add(e),U===null&&(U=window.setInterval(Gt,1e3)),()=>{H.delete(e),H.size===0&&U!==null&&(window.clearInterval(U),U=null)}}function qt(){return Wt}var W=g();function Jt({value:e}){let t=(0,V.useSyncExternalStore)(Kt,qt);return(0,W.jsx)(W.Fragment,{children:De(e,t)})}var Yt=xe(),Xt=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Zt=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Qt=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],$t=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],en=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function tn({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=c(),a=(0,V.useRef)(null),[o,s]=(0,V.useState)(e),[l,u]=(0,V.useState)(t),[d,f]=(0,V.useState)(`zip`),[p,m]=(0,V.useState)(`5`),[h,g]=(0,V.useState)(`default`),[_,v]=(0,V.useState)(`none`),[y,b]=(0,V.useState)(``),[S,ee]=(0,V.useState)(`0`),[C,w]=(0,V.useState)(!1);st({onCancel:n,initialFocus:a}),(0,V.useEffect)(()=>{a.current?.select()},[]);let T=Xt.find(e=>e.value===d)??Xt[0],E=d===`zip`||d===`zipx`,D=_!==`none`,te=E||d===`7z`,O=d===`zip`||d===`7z`,k=async()=>{if(C||!l.trim()||!o||D&&y.length===0)return;w(!0);let e=r({directory:o,name:l.trim(),format:d,level:T.level?Number(p):0,method:E?h:null,encryption:te?_:`none`,password:D?y:void 0,splitSize:O?Number(S):0});n(),await e};return(0,Yt.createPortal)((0,W.jsx)(rt,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!C&&n()},children:(0,W.jsxs)(nn,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(G,{children:i(`compress_to`)}),(0,W.jsxs)(rn,{children:[(0,W.jsx)(K,{children:i(`archive_name`)}),(0,W.jsx)(an,{onChange:e=>u(e.target.value),ref:a,value:l,onKeyDown:e=>{e.key===`Enter`&&k()}}),(0,W.jsx)(on,{children:T.extension})]}),(0,W.jsxs)(rn,{children:[(0,W.jsx)(K,{children:i(`format`)}),(0,W.jsx)(dt,{onChange:e=>f(e),options:Xt.map(e=>({value:e.value,label:i(e.label)})),value:d,width:236,zIndex:3700})]}),(0,W.jsxs)(rn,{children:[(0,W.jsx)(K,{children:i(`method`)}),(0,W.jsx)(dt,{disabled:!E,onChange:g,options:Zt.map(e=>({...e,label:i(e.label)})),value:E?h:`default`,width:236,zIndex:3700})]}),(0,W.jsxs)(rn,{children:[(0,W.jsx)(K,{children:i(`encryption`)}),(0,W.jsx)(dt,{disabled:!te,onChange:e=>{v(e),e===`none`&&b(``)},options:Qt.map(e=>({...e,label:i(e.label)})),value:te?_:`none`,width:236,zIndex:3700})]}),D&&(0,W.jsxs)(rn,{children:[(0,W.jsx)(K,{children:i(`password`)}),(0,W.jsx)(an,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,W.jsxs)(rn,{children:[(0,W.jsx)(K,{children:i(`split_volumes`)}),(0,W.jsx)(dt,{disabled:!O,onChange:ee,options:$t.map(e=>({...e,label:i(e.label)})),value:O?S:`0`,width:236,zIndex:3700})]}),(0,W.jsxs)(rn,{children:[(0,W.jsx)(K,{children:i(`compression_level`)}),(0,W.jsx)(dt,{disabled:!T.level,onChange:m,options:en.map(e=>({...e,label:i(e.label)})),value:T.level?p:d===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,W.jsxs)(rn,{$stack:!0,children:[(0,W.jsx)(K,{children:i(`destination`)}),(0,W.jsxs)(sn,{children:[(0,W.jsx)(cn,{title:o,children:o}),(0,W.jsx)(un,{disabled:C,onClick:()=>void x(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,W.jsxs)(ln,{children:[(0,W.jsx)(un,{disabled:C,onClick:n,type:`button`,children:i(`cancel`)}),(0,W.jsx)(dn,{disabled:C||!l.trim()||D&&y.length===0,onClick:()=>void k(),type:`button`,children:i(C?`compressing`:`compress`)})]})]})}),document.body)}var nn=o(nt)`
    width: min(490px, 100%);
    padding: 18px;
`,G=o(tt)`
    margin: 0 0 18px;
`,rn=o.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,K=o.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,an=o(ot)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,on=o.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,sn=o.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,cn=o.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ln=o(it)`
    margin-top: 20px;
`,un=o(et)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,dn=o(Qe)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function fn({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=c(),[l,u]=(0,V.useState)(t),[d,f]=(0,V.useState)(i??r?.[0]?.value),p=(0,V.useRef)(null);st({onCancel:a,initialFocus:p,stopOtherKeys:!1}),(0,V.useEffect)(()=>{p.current?.select()},[]);let m=()=>{let e=l.trim();e.length>0&&o(e,d)};return(0,Yt.createPortal)((0,W.jsx)(rt,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,W.jsxs)(pn,{"aria-modal":`true`,role:`dialog`,children:[(0,W.jsx)(mn,{as:`h3`,children:e}),(0,W.jsx)(hn,{"aria-label":e,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:p,value:l}),r&&r.length>0&&(0,W.jsx)(gn,{children:r.map(e=>(0,W.jsx)(_n,{"aria-label":e.label,"aria-pressed":e.value===d,$active:e.value===d,$color:e.value,onClick:()=>f(e.value),title:e.label,type:`button`},e.value))}),(0,W.jsxs)(vn,{children:[(0,W.jsx)(I,{onClick:a,type:`button`,children:s(`cancel`)}),(0,W.jsx)(yn,{disabled:l.trim().length===0,onClick:m,type:`button`,children:n})]})]})}),document.body)}var pn=o(nt)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,mn=o(tt)`
    margin-bottom: 14px;
    font-size: 13px;
`,hn=o(L)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,gn=o.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,_n=o.button`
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
`,vn=o(it)`
    margin-top: 18px;
`,yn=o(Qe)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function bn({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=c(),o=(0,V.useRef)(null);return st({onCancel:r,initialFocus:o}),(0,Yt.createPortal)((0,W.jsx)(rt,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,W.jsxs)(Sn,{role:`alertdialog`,"aria-modal":`true`,children:[(0,W.jsx)(tt,{children:a(`the_program_is_running`)}),(0,W.jsx)(Cn,{children:t}),(0,W.jsx)(wn,{children:e.map(e=>(0,W.jsx)(xn,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,W.jsxs)(it,{children:[(0,W.jsx)(et,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,W.jsx)($e,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function xn({program:e,title:t}){let n=re(e.path,!1,!0);return(0,W.jsxs)(Tn,{title:e.path,children:[(0,W.jsx)(En,{children:n?(0,W.jsx)(Dn,{alt:``,src:n}):(0,W.jsx)(On,{})}),(0,W.jsxs)(kn,{children:[(0,W.jsx)(An,{children:e.name}),(0,W.jsx)(jn,{children:t})]})]})}var Sn=o(nt)`
    width: min(520px, 100%);
`,Cn=o.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,wn=o.div`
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
`,Tn=o.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,En=o.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Dn=o.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,On=o.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,kn=o.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,An=o.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jn=o.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;async function Mn(e){return u.available?await u.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function Nn(e){return u.available?await u.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var Pn=4,Fn=1024,In=new Map,Ln=new Map,Rn=[],zn=0;Oe(()=>{Ae()&&q()});function Bn(e,t){return`${t} ${e}`}function Vn(e){if(!In.has(e))return;let t=In.get(e)??null;return In.delete(e),In.set(e,t),t}function Hn(e,t){for(In.delete(e),In.set(e,t);In.size>Fn;){let e=In.keys().next().value;if(e===void 0)break;In.delete(e)}}function Un(e){return e.error==null?typeof e.text==`string`&&e.text.length>0?{cache:!0,text:e.text}:{cache:!0,text:null}:{cache:!1,text:null}}function q(){if(Ae())for(;zn<Pn&&Rn.length>0;){let e=0;for(let t=1;t<Rn.length;t++)Rn[t].priority<Rn[e].priority&&(e=t);J(Rn.splice(e,1)[0])}}function J(e){e.started=!0,zn+=1,Nn(e.path).then(t=>{let n=Un(t);n.cache&&Hn(e.key,n.text),Wn(e,n.text)},()=>Wn(e,null))}function Wn(e,t){if(!e.settled){e.settled=!0,Ln.get(e.key)===e&&Ln.delete(e.key),--zn,q();for(let n of e.waiters)n(t)}}function Gn(e){if(e.settled||e.started)return;e.settled=!0,Ln.delete(e.key);let t=Rn.indexOf(e);t>=0&&Rn.splice(t,1)}function Kn(e,t,n,r){let i=Vn(e);if(i!==void 0)return r(i),()=>{};let a=Ln.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},Ln.set(e,a),Rn.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),q(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&Gn(a)},0))}}function qn(e,t=0,n=0){let r=e?Bn(e,t):null,[i,a]=(0,V.useState)(null);if((0,V.useEffect)(()=>{if(!r||!e){a(null);return}let t=Vn(r);if(t!==void 0)a({key:r,text:t});else return a(null),Kn(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=Vn(r);return o===void 0?null:o}function Jn(e){return Number.isFinite(e)&&e>0?e:0}function Yn(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function Y(e,t){e.volume=t,e.muted=t<=0}function Xn(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=Jn(t);return r>0?Math.min(n,r):n}var Zn=.05;function X(e,t,n,r){let i=Jn(r);return e||t&&i>0&&n>=i-Zn?`replay`:t?`play`:`pause`}function Qn(e,t,n,r){return X(e,t,n,r)}function $n(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}var er=`yafm.preview.volume`,tr=`yafm.preview.volume.audible`,nr=null,rr=null,ir=new Set;function ar(){return nr??=Yn(Pe(er,1))}function or(){if(rr===null){let e=ar(),t=e>0?e:Yn(Pe(tr,1));rr=t>0?t:1}return rr}function sr(e){let t=Yn(e),n=t!==ar();if(t>0&&t!==or()&&(rr=t,Ie(tr,t)),n){nr=t,Ie(er,t);for(let e of ir)e()}}function cr(e){return ir.add(e),()=>{ir.delete(e)}}function lr(){return(0,V.useSyncExternalStore)(cr,ar,ar)}function ur(){let e=lr();return{volume:e,changeVolume:e=>sr(e),toggleMute:()=>sr(e>0?0:or())}}function dr(e,t,n){let r=lr(),[i,a]=(0,V.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,V.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{sr(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:or())}}var fr={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function pr(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var mr=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??fr,this.durationMs=n.durationMs??160,this.level=pr(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=pr(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=pr(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},hr=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new mr(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=Yn(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=Yn(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),Y(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),Y(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),Y(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||Y(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),Y(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function gr(e,t,n,r=!0){let i=(0,V.useRef)(null);i.current??=new hr;let a=i.current;return(0,V.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,V.useEffect)(()=>()=>a.dispose(),[a]),a}function _r({size:e=16,...t}){return(0,W.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,W.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,W.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,W.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function vr({size:e=16,...t}){return(0,W.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,W.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,W.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function Z(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var yr=o.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,br=o(yr)`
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
`,xr=o.button`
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
`,Sr=o.div`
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
`,Cr=o.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,wr=o.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,Tr=o.button`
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
`,Er=o.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function Dr({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,W.jsxs)(Er,{"data-media-volume":``,onClick:Re,onKeyUp:Re,onPointerUp:Re,children:[(0,W.jsx)(Tr,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,W.jsx)(vr,{size:15}):(0,W.jsx)(_r,{size:15})}),(0,W.jsx)(at,{$fill:R(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var Or=o.div`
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
`,kr=o.span`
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
`;function Ar({src:e,autoplay:t}){let n=c(),r=(0,V.useRef)(null),i=(0,V.useRef)(!1),[o,s]=(0,V.useState)(!1),[l,u]=(0,V.useState)(!1),[d,f]=(0,V.useState)(0),[p,m]=(0,V.useState)(0),[h,g]=(0,V.useState)(!1),{volume:_,changeVolume:v,toggleMute:b}=ur(),x=gr(r,_,e,!h);(0,V.useEffect)(()=>{i.current=!1,s(!1),u(!1),f(0),m(0),g(!1)},[e]);let S=()=>{let e=r.current;if(!e)return;let t=x.isPausing()?`play`:X(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(s(!1),x.pause(e)):(t===`replay`&&(e.currentTime=0,m(0)),s(!0),x.play(e,()=>{r.current===e&&s(!1)}))};return h?(0,W.jsxs)(Or,{children:[(0,W.jsx)(Mr,{"aria-hidden":!0,children:(0,W.jsx)(a,{size:76})}),(0,W.jsx)(kr,{children:n(`cannot_play_this_format_here`)})]}):(0,W.jsxs)(jr,{onClick:S,onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),children:[(0,W.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;s(!0),x.play(n,()=>{r.current===n&&s(!1)})},onDurationChange:e=>f(Jn(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;x.handleEnded(t),s(!1),m(Jn(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(s(!1),g(!0))},onLoadedMetadata:e=>{f(Jn(e.currentTarget.duration)),m(e.currentTarget.currentTime)},onPause:e=>{x.handlePause(e.currentTarget),s(!1)},onPlay:e=>{x.handlePlay(e.currentTarget),s(!0)},onSeeked:e=>{m(e.currentTarget.currentTime),s(!e.currentTarget.paused&&!x.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||m(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),(0,W.jsx)(Mr,{"aria-hidden":!0,children:(0,W.jsx)(a,{size:76})}),!o&&(0,W.jsx)(xr,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),S()},title:n(`play`),type:`button`,children:(0,W.jsx)(y,{size:28})}),(0,W.jsxs)(Sr,{$visible:l,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Cr,{children:[(0,W.jsx)(`span`,{children:Z(p)}),(0,W.jsx)(`span`,{children:Z(d)})]}),(0,W.jsxs)(wr,{children:[(0,W.jsx)(at,{$fill:R(p,0,d),"aria-label":n(`seek`),max:d,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=Xn(Number(e.target.value),Jn(t.duration));t.currentTime=n,m(n)},step:.1,type:`range`,value:Math.min(p,d)}),(0,W.jsx)(Dr,{muteLabel:n(`mute`),onToggleMute:b,onVolumeChange:v,unmuteLabel:n(`unmute`),volume:_,volumeLabel:n(`volume`)})]})]})]})}var jr=o(yr)`
    cursor: pointer;
`,Mr=o.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,Nr=960,Pr=540;function Fr({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=c(),[a,o]=(0,V.useState)(`connecting`),[s,l]=(0,V.useState)(!1),[u,d]=(0,V.useState)(!1),[p,m]=(0,V.useState)(0),[h,g]=(0,V.useState)(0),[_,v]=(0,V.useState)(null),[b,x]=(0,V.useState)(null),{volume:S,changeVolume:ee,toggleMute:C}=dr(n,r,e),w=(0,V.useRef)(null),T=(0,V.useRef)(null),E=(0,V.useRef)(null),D=(0,V.useRef)(null),k=(0,V.useRef)(b),A=(0,V.useRef)(0),re=(0,V.useRef)(r),ie=(0,V.useRef)(a),ae=(0,V.useRef)(!1),oe=(0,V.useRef)(!1),j=(0,V.useRef)(!1),se=(0,V.useRef)(!1),ce=(0,V.useRef)(!0),le=(0,V.useRef)(0);k.current=b,re.current=r,ie.current=a;let ue=e=>{let t=k.current?.key;l(!0);let n=()=>{k.current?.key===t&&T.current===e&&(j.current=!1,l(!1))};try{e.play().catch(n)}catch{n()}},de=()=>{ae.current||(ae.current=!0,j.current=!1,se.current=!1,l(!1),o(`error`))},fe=(t,n)=>{let r=D.current;if(!r)return;let i=A.current,a=Xn(t,i);if(i>0&&a>=i){oe.current=!0,j.current=!1,se.current=!1,T.current?.pause(),l(!1),g(i);return}let o=$n(a*1e3,i*1e3);E.current=null,v(null),oe.current=!1,se.current=!1,j.current=n,l(n),g(a),x({key:++le.current,url:te(r,e,o,Nr,Pr),offsetSeconds:o/1e3})};(0,V.useEffect)(()=>{let t=!0;return o(`connecting`),l(!1),d(!1),m(0),g(0),v(null),x(null),ae.current=!1,E.current=null,oe.current=!1,j.current=!1,se.current=!1,ce.current=!0,D.current=null,A.current=0,k.current=null,(async()=>{let n=await O();if(!t)return;if(!n){de();return}let r=await ne(n,e);if(!t)return;if(!r){de();return}D.current=n;let i=Jn(r.durationMs/1e3);A.current=i,m(i),x({key:++le.current,url:te(n,e,0,Nr,Pr),offsetSeconds:0})})(),()=>{t=!1}},[e]),(0,V.useEffect)(()=>Oe(e=>{let t=T.current;t&&(e?se.current&&(se.current=!1,!oe.current&&ie.current===`ready`&&t.paused&&ue(t)):t.paused||(se.current=!0,t.pause()))}),[]),(0,V.useEffect)(()=>{let e=T.current;e&&Y(e,S)},[S,b?.key]);let pe=()=>{if(a!==`ready`)return;let e=T.current;if(!e)return;let t=k.current?.offsetSeconds??0,n=Qn(oe.current,e.paused,t+e.currentTime,A.current);n===`replay`?fe(0,!0):n===`pause`?(j.current=!1,se.current=!1,e.pause(),l(!1)):ue(e)},me=(e,t)=>{if(e!==T.current||k.current?.key!==t.key)return;if(A.current<=0){let t=Jn(e.duration);t>0&&(A.current=t,m(t))}o(`ready`),g(t.offsetSeconds);let n=ce.current;ce.current=!1;let r=(n?re.current:j.current)&&Ae();j.current=!1,r&&ue(e)},M=e=>{e===T.current&&(oe.current=!0,j.current=!1,se.current=!1,l(!1),g(A.current))},N=e=>{let t=Xn(e,A.current);E.current=t,v(t)},he=()=>{let e=E.current;e!==null&&(E.current=null,v(null),fe(e,(s||j.current)&&!oe.current))},ge=e=>{e===T.current&&e.error?.code!==1&&de()};return a===`error`?(0,W.jsxs)(Or,{children:[t?(0,W.jsx)(`img`,{alt:``,src:t}):(0,W.jsx)(f,{size:64}),(0,W.jsx)(kr,{children:i(`cannot_play_this_format_here`)})]}):(0,W.jsxs)(br,{onClick:pe,onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),ref:w,children:[a!==`ready`&&(t?(0,W.jsx)(Or,{children:(0,W.jsx)(`img`,{alt:``,src:t})}):(0,W.jsx)(f,{size:64})),b&&(0,W.jsx)(`video`,{controls:!1,onDurationChange:e=>{if(A.current>0)return;let t=Jn(e.currentTarget.duration);t>0&&(A.current=t,m(t))},onEnded:e=>M(e.currentTarget),onError:e=>ge(e.currentTarget),onLoadedMetadata:e=>me(e.currentTarget,b),onPause:e=>{e.currentTarget===T.current&&!oe.current&&l(!1)},onPlay:e=>{e.currentTarget===T.current&&l(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==T.current||oe.current)return;let n=A.current,r=b.offsetSeconds+t.currentTime;g(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:t??void 0,preload:`auto`,ref:T,src:b.url},b.key),a===`connecting`&&(0,W.jsx)(kr,{children:i(`loading`)}),a===`ready`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(xr,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),pe()},title:i(`play`),type:`button`,children:(0,W.jsx)(y,{size:28})}),(0,W.jsxs)(Sr,{$visible:u,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Cr,{children:[(0,W.jsx)(`span`,{children:Z(h)}),(0,W.jsx)(`span`,{children:Z(p)})]}),(0,W.jsxs)(wr,{children:[(0,W.jsx)(at,{$fill:R(_??h,0,p||0),"aria-label":i(`seek`),max:p||0,min:0,onBlur:he,onChange:e=>N(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&he()},onPointerCancel:he,onPointerUp:he,step:.1,type:`range`,value:Math.min(_??h,p||0)}),(0,W.jsx)(Dr,{muteLabel:i(`mute`),onToggleMute:C,onVolumeChange:ee,unmuteLabel:i(`unmute`),volume:S,volumeLabel:i(`volume`)})]})]})]})]})}var Ir=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),Lr=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Rr=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function zr({info:e,width:t,onWidth:n,onWidthCommit:i,open:a=!0,platform:o,videoAudio:s,videoAutoplay:l,selectionNote:u,emptyNote:d}){let p=c(),m=(0,V.useSyncExternalStore)(ie,k,k)?.previewAudioAutoplay??!1,[h,g]=(0,V.useState)(null),[_,v]=(0,V.useState)(!1),b=o===`windows`||o===`linux`,[x,C]=(0,V.useState)(!1),[w,T]=(0,V.useState)(!1),[E,D]=(0,V.useState)(0),[te,O]=(0,V.useState)(0),[A,ne]=(0,V.useState)(null),[ae,le]=(0,V.useState)(!1),ue=(0,V.useRef)(null),de=(0,V.useRef)(null),fe=(0,V.useRef)(null),pe=(0,V.useRef)(null),me=(0,V.useRef)(n);me.current=n;let M=(0,V.useRef)(i);M.current=i;let[N,he]=(0,V.useState)(()=>{let e=Pe(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,V.useEffect)(()=>()=>{fe.current?.frame&&cancelAnimationFrame(fe.current.frame),pe.current?.frame&&cancelAnimationFrame(pe.current.frame),fe.current=null,pe.current=null},[]);let ge=a?e?.path??null:null,_e=ce(ge),ve=ge?be(ge)?_e:ge:null,ye=e?Br(e.name):``,xe=!!e&&!e.isDirectory&&Ir.has(ye),Se=!!e&&!e.isDirectory&&Lr.has(ye),Ce=!!e&&!e.isDirectory&&Rr.has(ye),we=!!e&&!e.isDirectory&&ye===`pdf`,Te=!!e&&!e.isDirectory&&!xe&&!Se&&!Ce&&!we,Ee=A?.path===ve?A.preview:null,De=Ee?.text!=null,Oe=oe(xe?ve:null,512,e?.modified??0),ke=oe(Ce?ve:null,1024,e?.modified??0),P=se(xe||Se?ve:null,e?.modified??0,ye),Ae=j(we?ve:null,e?.modified??0),je=re(!xe&&!Se&&!Ce&&!we&&!De?ve:null,e?.isDirectory??!1,!0),Me=Math.max(40,Math.min(N-56,160)),{volume:Ne,changeVolume:Fe,toggleMute:Le}=dr(s,l,P),Re=gr(ue,Ne,P,!!(xe&&P&&!_&&h!==P));if((0,V.useEffect)(()=>{g(null),v(!1),C(!1),T(!1),D(0),O(0)},[P]),(0,V.useEffect)(()=>{g(null),v(!1),le(!1)},[ge,s,o]),(0,V.useEffect)(()=>{if(!ve||!Te){ne(null);return}let e=!0;return ne(null),Mn(ve).then(t=>{e&&ne({path:ve,preview:t})},()=>{e&&ne({path:ve,preview:{text:null,truncated:!1,error:p(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[ve,Te]),!e&&!d)return null;let ze=()=>{n(320),i?.(320)},Be=e=>{let n=de.current?.getBoundingClientRect().width??t;fe.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ve=e=>{let t=fe.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,me.current(t.latest))})))},He=e=>{let t=fe.current;fe.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,me.current(t.latest)),t.moved&&M.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},Ue=e=>{pe.current={y:e.clientY,height:N,latest:N,applied:N,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},We=e=>{let t=pe.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,he(t.latest))})))},F=e=>{let t=pe.current;pe.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,he(t.latest)),t.moved&&Ie(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,W.jsxs)(Vr,{$open:a,children:[a&&(0,W.jsx)(Hr,{onPointerDown:Be,onPointerMove:Ve,onPointerUp:He,onDoubleClick:ze,title:p(`drag_to_resize_double_click_to_reset`)}),(0,W.jsx)(Ur,{$open:a,ref:de,style:{width:a?t:0},children:(0,W.jsxs)(Wr,{children:[(0,W.jsx)(r,{size:56}),(0,W.jsx)(`span`,{children:d})]})})]});let Ge=()=>{let e=ue.current;if(!e)return;let t=Re.isPausing()?`play`:Qn(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(C(!1),Re.pause(e)):(t===`replay`&&(e.currentTime=0,O(0)),C(!0),Re.play(e,()=>{ue.current===e&&C(!1)}))};return(0,W.jsxs)(Vr,{$open:a,children:[a&&(0,W.jsx)(Hr,{onPointerDown:Be,onPointerMove:Ve,onPointerUp:He,onDoubleClick:ze,title:p(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Ur,{$open:a,ref:de,style:{width:a?t:0},children:[(0,W.jsx)(Gr,{style:{height:N},children:xe?P?_?Oe?(0,W.jsx)(`img`,{alt:``,src:Oe}):(0,W.jsx)(f,{size:64}):h===P?(0,W.jsx)(Fr,{path:ve,poster:Oe,videoAudio:s,videoAutoplay:l},P):(0,W.jsxs)(br,{onPointerEnter:()=>T(!0),onPointerLeave:()=>T(!1),children:[(0,W.jsx)(`video`,{autoPlay:l,controls:!1,onClick:Ge,onDurationChange:e=>D(Jn(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Re.handleEnded(t),C(!1),O(Jn(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Re.handleEnded(e.currentTarget),C(!1),b?g(P):v(!0))},onLoadedMetadata:e=>{D(Jn(e.currentTarget.duration)),O(e.currentTarget.currentTime)},onPause:e=>{Re.handlePause(e.currentTarget),C(!1)},onPlay:e=>{Re.handlePlay(e.currentTarget),C(!0)},onSeeked:e=>{O(e.currentTarget.currentTime),C(!e.currentTarget.paused&&!Re.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||O(e.currentTarget.currentTime)},playsInline:!0,poster:Oe??void 0,preload:`metadata`,ref:ue,src:P},P),(0,W.jsx)(xr,{$play:!0,$visible:!x,onClick:Ge,title:p(`play`),type:`button`,children:(0,W.jsx)(y,{size:28})}),(0,W.jsxs)(Sr,{$visible:w,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(Cr,{children:[(0,W.jsx)(`span`,{children:Z(te)}),(0,W.jsx)(`span`,{children:Z(E)})]}),(0,W.jsxs)(wr,{children:[(0,W.jsx)(at,{$fill:R(te,0,E||0),"aria-label":p(`seek`),max:E||0,min:0,onChange:e=>{let t=ue.current;if(!t)return;let n=Xn(Number(e.target.value),Jn(t.duration));t.currentTime=n,O(n)},step:.1,type:`range`,value:Math.min(te,E||0)}),(0,W.jsx)(Dr,{muteLabel:p(`mute`),onToggleMute:Le,onVolumeChange:Fe,unmuteLabel:p(`unmute`),volume:Ne,volumeLabel:p(`volume`)})]})]})]}):Oe?(0,W.jsx)(`img`,{alt:``,src:Oe}):(0,W.jsx)(f,{size:64}):Se?P?(0,W.jsx)(Ar,{autoplay:m,src:P}):(0,W.jsx)(f,{size:64}):Ce&&ke?(0,W.jsx)(Kr,{children:(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ke})}):we&&Ae&&!ae?(0,W.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>le(!0),src:Ae}):we?(0,W.jsx)(f,{size:64}):Te&&Ee?.text!=null?(0,W.jsxs)(qr,{children:[(0,W.jsx)(Jr,{children:Ee.text}),Ee.truncated&&(0,W.jsx)(Yr,{children:p(`showing_the_first_256_kb`)})]}):je?(0,W.jsx)(`img`,{alt:``,height:Me,src:je,width:Me}):e.isDirectory?(0,W.jsx)(r,{size:Me}):(0,W.jsx)(S,{name:ee(e.name),size:Me})}),(0,W.jsx)(Q,{onDoubleClick:()=>{he(210),Ie(`yafm.preview.media.height`,210)},onPointerDown:Ue,onPointerMove:We,onPointerUp:F,title:p(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(Xr,{children:[(0,W.jsx)(Zr,{title:e.path,children:e.name}),u&&(0,W.jsx)(Qr,{children:u}),(0,W.jsx)($r,{children:e.fields.map(e=>(0,W.jsxs)(ei,{children:[(0,W.jsx)(ti,{children:e.label}),(0,W.jsx)(ni,{title:e.value,children:e.time===void 0?e.value:(0,W.jsx)(Jt,{value:e.time})})]},e.label))})]})]})]})}function Br(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var Vr=o.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Hr=o.div`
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
`,Ur=o.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${s}
    /* Keep the vertical gap while closing so the card's top edge stays put; only the right gap
       follows the width collapse. */
    margin: 8px ${({$open:e})=>e?`8px`:`0`} 8px 0;
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1),
        margin-right 180ms cubic-bezier(0.22, 1, 0.36, 1),
        border-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Wr=o.div`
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
`,Gr=o.div`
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
`,Kr=o.div`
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
`,Q=o.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,qr=o.div`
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
`,Jr=o.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Yr=o.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Xr=o.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Zr=o.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Qr=o.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,$r=o.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,ei=o.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,ti=o.span`
    color: var(--text-muted);
`,ni=o.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,ri=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function ii(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||ri.has(e.slice(t+1).toLowerCase())}function ai(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}var oi=`application/x-yafm-paths`,si=[oi,`text/uri-list`];function ci(e){return e?.types.some(e=>si.includes(e.toLowerCase()))??!1}function li(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(oi);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(di).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var ui=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function di(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return ui?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function fi(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function pi(e,t,n=!0){e.dataTransfer.setData(oi,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(fi).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function mi({items:n,clipboardItems:r,clipboardMove:i,visible:a,position:o,currentDirectory:s,onPosition:l,onPositionCommit:u,onAdd:f,onRemove:p,onClear:m,onClose:h,onCopyToClipboard:g,onTransfer:_}){let v=c(),[y,b]=(0,V.useState)(()=>new Set),[x,S]=(0,V.useState)(!1),ee=(0,V.useRef)(null),C=(0,V.useRef)(0),w=(0,V.useRef)(null),T=(0,V.useMemo)(()=>n.filter(e=>y.has(e.path)),[n,y]),E=(0,V.useMemo)(()=>r.filter(e=>y.has(e.path)),[r,y]),D=(0,V.useRef)(null);if((0,V.useEffect)(()=>{if(!a)return;let e=(e,t)=>{let n=D.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&ci(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=li(t);n.length!==0&&(t.preventDefault(),f(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[a,f]),(0,V.useEffect)(()=>()=>{C.current!==0&&cancelAnimationFrame(C.current),C.current=0,w.current=null},[]),!a)return null;let te=new Set([...n,...r].map(e=>e.path)),O=te.size>0&&[...te].every(e=>y.has(e)),k=te.size,A=e=>{b(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},ne=()=>{b(O?new Set:te)},re=e=>{ee.current={x:e.clientX,y:e.clientY,left:o.x,top:o.y},e.currentTarget.setPointerCapture(e.pointerId),S(!0)},ie=e=>{let t=ee.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));w.current={x:n,y:r},C.current===0&&(C.current=requestAnimationFrame(()=>{C.current=0,w.current&&l(w.current)}))},ae=e=>{if(ee.current){if(ee.current=null,C.current!==0&&(cancelAnimationFrame(C.current),C.current=0),w.current){let e=w.current;w.current=null,l(e),u?.(e)}S(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},oe=()=>{let e=T.map(e=>e.path);e.length!==0&&(p(e),b(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},j=()=>{let e=T.map(e=>e.path);e.length!==0&&g(e)},se=()=>{let e=new Map;for(let t of T)e.set(t.path,!0);for(let t of E)e.has(t.path)||e.set(t.path,i);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&_(t,s,!0),n.length>0&&_(n,s,!1),b(new Set)},ce=(t,n)=>{let r=y.has(t.path);return(0,W.jsxs)(Ti,{$checked:r,draggable:!0,onClick:()=>A(t.path),onDragStart:e=>{pi(e,r&&y.size>0?[...new Set([...T,...E].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,W.jsx)(Ei,{$checked:r,onClick:e=>{e.stopPropagation(),A(t.path)},type:`button`,children:r&&(0,W.jsx)(e,{size:8})}),(0,W.jsx)(Xe,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,W.jsxs)(Di,{children:[(0,W.jsx)(Oi,{children:t.name}),(0,W.jsx)($,{children:we(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},le=e=>{ci(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,W.jsxs)(hi,{$dragging:x,"data-tray":`true`,ref:D,style:{left:o.x,top:o.y},onDragEnter:le,onDragOver:le,onDrop:e=>{let{paths:t}=li(e);t.length>0&&(e.preventDefault(),f(t))},children:[(0,W.jsxs)(gi,{onPointerDown:re,onPointerMove:ie,onPointerUp:ae,children:[(0,W.jsxs)(_i,{children:[(0,W.jsx)(d,{size:12}),v(`tray`),(0,W.jsx)(Bt,{filled:!0,padding:`0 5px`,tone:`count`,children:k})]}),(0,W.jsxs)(vi,{onPointerDown:e=>e.stopPropagation(),children:[(0,W.jsx)(yi,{onClick:ne,title:v(O?`select_none`:`select_all`),type:`button`,children:v(O?`none`:`all`)}),(0,W.jsx)(yi,{onClick:m,title:v(`remove_everything_from_the_tray`),type:`button`,children:v(`clear`)}),(0,W.jsx)(bi,{onClick:h,title:v(`hide_the_tray`),type:`button`,children:(0,W.jsx)(t,{size:10})})]})]}),(0,W.jsxs)(xi,{children:[(0,W.jsxs)(Ci,{children:[v(`in_this_app`),(0,W.jsx)(Bt,{filled:!0,padding:`0 5px`,tone:`count`,children:n.length})]}),n.length===0&&(0,W.jsx)(Si,{children:v(`drag_files_or_folders_here`)}),n.map(e=>ce(e,!0)),r.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(Ci,{$clipboard:!0,children:[v(`clipboard`),(0,W.jsx)(Bt,{filled:!0,padding:`0 5px`,tone:`count`,children:r.length}),i&&(0,W.jsx)(wi,{children:v(`cut`)})]}),r.map(e=>ce(e,i))]})]}),(0,W.jsxs)(ki,{children:[(0,W.jsx)(Ai,{$plain:!0,disabled:T.length===0,onClick:j,title:v(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:v(`to_clipboard`)}),(0,W.jsx)(Ai,{disabled:y.size===0||!s,onClick:se,type:`button`,children:v(`move_here`)}),(0,W.jsx)(Ai,{$danger:!0,disabled:T.length===0,onClick:oe,type:`button`,children:v(`remove`)})]})]})}var hi=o.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${p}
    ${h}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,gi=o.div`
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
`,_i=o.span`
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
`,vi=o.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,yi=o.button`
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
`,bi=o.button`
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
`,xi=o.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Si=o.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Ci=o.div`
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
`,wi=o.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Ti=o.div`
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
`,Ei=o.button`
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
`,Di=o.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Oi=o.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$=o.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ki=o.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Ai=o.button`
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
`,ji=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Mi(e,t){return Fe(e,t)}function Ni(e,t){return!!e&&(t===`modified`||t===`created`)}function Pi(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function Fi(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:ji.compare(String(t),String(r));return i?-a:a}function Ii(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function Li(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function Ri(e){return{labels:e.labels,fields:Li(e)}}function zi(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function Bi(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!Mi(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(Ni(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=Pi(t,o,n.sort));s.sort((t,r)=>Fi(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function Vi(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!Mi(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(Ni(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=Pi(t,r,i.sort)}for(let e of l)d[e]=Pi(t,e,i.sort);l.sort((e,t)=>Fi(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];Fi(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function Hi(e,t){return e.isDirectory?F(t,e.fullPath,e.name):e.name}function Ui(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return Wi(a,e,0,e.length,t,n,r,i),a}function Wi(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?F(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Je(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function Gi(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=Hi(e[r],t);return n}function Ki(e,t,n,r,i){for(let a=n;a<r;a++)e.push(Hi(t[a],i))}var qi=8e3,Ji=null,Yi=!1,Xi=1,Zi=new Map;function Qi(){return!Yi&&typeof Worker<`u`}function $i(){Yi=!0;let e=Ji;if(Ji=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...Zi.values()];Zi.clear();for(let e of t)e.onFailed()}function ea(){if(Ji)return Ji;if(Yi||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-C9flG6rK.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=Zi.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(Zi.delete(t.client),n.onFailed()))},e.onerror=()=>$i(),e.onmessageerror=()=>$i(),Ji=e,e}catch{return Yi=!0,null}}function ta(e,t){if(!ea())return null;let n=Xi++;Zi.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{Ji?.postMessage(e)}catch{$i()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,Zi.delete(n),Ji)){let e={type:`dispose`,client:n};try{Ji.postMessage(e)}catch{}}}}}var na=200,ra=3e3,ia=new Set,aa={},oa=`yafm.columnWidths`,sa=64,ca=720,la=160,ua=30;function da(e,t){return`${e} ${t}`}function fa(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function pa(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=fa(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function ma({listing:t,loading:n,error:r,find:i=Ne,view:a,showImages:o,imageStripHeight:s=190,onImageStripHeight:l,onSort:u,onSetTags:d,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:h,showCheckboxes:g=!0,openOnSingleClick:_=!1,shortcuts:v=w(),enableShortcuts:y=!0,refreshToken:x=0,onRefresh:S,onRename:ee,onClipboardChanged:te,cutPaths:O=ia,onTransfer:k,onAddToTray:A,platform:ne,onAddFavorite:re,onRemoveFavorite:ie,favoritePaths:ae,onExtractArchive:oe,onOpenAsArchive:j,onAddToStartMenu:se,onPaste:ce,confirmDelete:be=!1,previewVideoAudio:xe=!1,previewVideoAutoplay:Ce=!0,showDetails:we=!0,onPreviewInfo:De,onActivate:Oe,groupOf:P,onGridScroll:Ae,gridFooter:Fe,allowBackgroundMenu:Re=!0,readOnly:F=!1,onSelectionChange:qe,onSelectionCountChange:Xe,selectionMenuRequest:Qe,selectionMenuId:$e,singleSelect:I=!1,pendingRename:et=null,pendingRenameToken:tt=0,selectMatchesToken:nt=0,selectRequest:rt=null,onLoadMore:it,onLoadRest:at,onEnsureComplete:ot,busyPaths:L=aa}){let R=c(),st=Ze(),dt=(0,V.useRef)(null),pt=(0,V.useRef)(null),gt=(0,V.useRef)(null),_t=(0,V.useRef)(0),vt=(0,V.useRef)(null),z=(0,V.useRef)(null),St=(0,V.useRef)(0),Ct=(0,V.useRef)(null),[wt,Tt]=(0,V.useState)(()=>({top:0,height:640,path:t?.path??``})),Dt=(0,V.useCallback)(()=>{St.current!==0&&(cancelAnimationFrame(St.current),St.current=0),Ct.current=null},[]),B=(0,V.useRef)(null),Mt=(0,V.useRef)(t?.path??``);Mt.current=t?.path??``;let Pt=(0,V.useRef)(!1),Ft=(0,V.useRef)(!1),Lt=(0,V.useRef)(null),Rt=(0,V.useRef)(null),[zt,Bt]=(0,V.useState)(null),Vt=Nt(s,l),[Ht,Wt]=(0,V.useState)(na),[H,U]=(0,V.useState)(()=>new Set),[Gt,Kt]=(0,V.useState)(()=>Le(oa)??{}),qt=(0,V.useRef)(H),Jt=(0,V.useRef)([]);qt.current=H,(0,V.useEffect)(()=>qe?.([...H]),[H,qe]),(0,V.useEffect)(()=>Xe?.(H.size),[H,Xe]),(0,V.useEffect)(()=>{let e=Qe;if(!e||e.token===Zt.current)return;Zt.current=e.token;let t=[...qt.current].filter(e=>!Ut(L,e));t.length!==0&&(Xt({x:e.x,y:e.y,paths:t,background:!1}),N().then(hn,()=>hn(!1)))},[L,Qe]);let[Yt,Xt]=(0,V.useState)(null),Zt=(0,V.useRef)(0),[Qt,$t]=(0,V.useState)(null),[en,nn]=(0,V.useState)(null),[G,rn]=(0,V.useState)(null),[K,an]=(0,V.useState)(null),on=(0,V.useRef)(K);on.current=K;let sn=(0,V.useRef)(0),cn=(0,V.useRef)(Oe);cn.current=Oe;let[ln,un]=(0,V.useState)(()=>{let e=Pe(`yafm.preview.width`,320);return e>=220?e:320}),dn=(0,V.useCallback)(e=>{un(e)},[]),pn=(0,V.useCallback)(e=>{Ie(`yafm.preview.width`,e)},[]),[mn,hn]=(0,V.useState)(!1),gn=(0,V.useCallback)((e,t)=>{let n=[...qt.current];n.length!==0&&(Xt({x:e,y:t,paths:n,background:!1}),N().then(hn,()=>hn(!1)))},[]);(0,V.useEffect)(()=>{if($e)return Be($e,H.size>0?gn:null),()=>Be($e,null)},[$e,H,gn]),(0,V.useEffect)(()=>{U(new Set),an(null),Xt(null),B.current=null},[t?.path]),(0,V.useEffect)(()=>{U(new Set),an(null),B.current=null},[x]);let _n=i.query.length>0,vn=(0,V.useMemo)(()=>lt.filter(e=>a.columns?.includes(e.id)),[a.columns]),yn=a.columns?.includes(`linkTarget`)??!1,xn=(0,V.useCallback)(e=>Math.min(ca,Math.max(sa,Gt[e.id]??e.width)),[Gt]),Sn=(0,V.useMemo)(()=>`minmax(160px, 1fr) ${vn.map(e=>`${xn(e)}px`).join(` `)}`.trim(),[vn,xn]),Cn=(0,V.useRef)(null),wn=(0,V.useRef)(null),Tn=()=>Math.floor(wn.current?.getBoundingClientRect().width??la),En=e=>{let t=vn[0];t&&(e.preventDefault(),e.stopPropagation(),Cn.current={left:{id:t.id,start:xn(t)},startX:e.clientX,nameStart:Tn()})},Dn=(e,t)=>{let n=vn[t],r=vn[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Cn.current={left:{id:n.id,start:xn(n)},right:{id:r.id,start:xn(r)},startX:e.clientX,nameStart:0})},On=e=>Kt(t=>{let n={...t};return delete n[e],Me(oa,n),n});(0,V.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=Cn.current;if(!n)return;let r=t-n.startX;Kt(e=>{if(!n.right){let t=Math.max(0,n.nameStart-la),i=Math.min(Math.min(ca,n.left.start+t),Math.max(sa,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(ca,Math.max(sa,n.left.start+r)),a=Math.min(Math.min(ca,t-sa),Math.max(Math.max(sa,t-ca),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{Cn.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{Cn.current&&(e!==0&&(cancelAnimationFrame(e),n()),Cn.current=null,Kt(e=>(Me(oa,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,V.useEffect)(()=>{let e=()=>Kt(()=>(Me(oa,{}),{}));return window.addEventListener(ft,e),()=>window.removeEventListener(ft,e)},[]);let kn=(0,V.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),An=i?.mode??`dim`,jn=(0,V.useDeferredValue)(kn),Mn=(0,V.useMemo)(()=>({searching:_n,query:jn,mode:An,sort:a.sort,descending:a.sortDescending,ordered:t?.ordered??!1}),[_n,jn,An,a.sort,a.sortDescending,t?.ordered]),Nn=(0,V.useMemo)(()=>Ii(Mn),[Mn]),[Pn,Fn]=(0,V.useState)(!1),[In,Ln]=(0,V.useState)(null),Rn=(0,V.useRef)(null),zn=(0,V.useRef)(0),Bn=(0,V.useRef)(``),Vn=(0,V.useRef)(null),Hn=(0,V.useRef)(0),Un=(0,V.useRef)(null),q=(t?.entries.length??0)>8e3&&!Pn&&Qi(),J=(0,V.useMemo)(()=>{if(!t)return null;let e=a.sort===`type`,n=[t.path,t.signature,t.tags,t.folderSizes,t.counts,st,R],r=Un.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=t.entries.length&&(r.entries.length===0||r.entries[0]===t.entries[0]&&r.entries[r.entries.length-1]===t.entries[r.entries.length-1]);if(r&&o&&(!e||r.types))return t.entries.length>r.entries.length&&Wi(r.data,t.entries,r.entries.length,t.entries.length,t,st,R,r.types),r.entries=t.entries,{data:r.data,generation:r.generation,count:t.entries.length,types:r.types};let s=e||(r?.types??!1),c=Ui(t.entries,t,st,R,s),l=++Hn.current;return Un.current={shape:n,entries:t.entries,data:c,generation:l,types:s},{data:c,generation:l,count:t.entries.length,types:s}},[t?.entries,t?.path,t?.signature,t?.tags,t?.folderSizes,t?.counts,a.sort===`type`,st,R]),Wn=(0,V.useRef)(J);Wn.current=J,(0,V.useEffect)(()=>{if(!q||Rn.current)return;let e=ta(e=>{e.generation===Wn.current?.generation&&e.request===zn.current&&Ln({...e,specKey:Bn.current})},()=>Fn(!0));e?(Rn.current=e,Vn.current=null,Ln(null)):Fn(!0)},[q]),(0,V.useEffect)(()=>{let e=Rn.current;if(!q||!e||!J)return;let t=Vn.current;!t||t.generation!==J.generation?(e.snapshot(J.generation,Ri(J.data)),Vn.current={generation:J.generation,length:J.count}):t.length<J.count?(e.append(J.generation,zi(J.data,t.length,J.count)),Vn.current={generation:J.generation,length:J.count}):t.length>J.count&&(e.snapshot(J.generation,Ri(J.data)),Vn.current={generation:J.generation,length:J.count})},[q,J?.generation,J?.count]),(0,V.useEffect)(()=>{let e=Rn.current;if(!q||!e||!J)return;let t=++zn.current;Bn.current=Nn,e.query(J.generation,t,Mn)},[q,J?.generation,J?.count,Mn,Nn]),(0,V.useEffect)(()=>()=>{Rn.current?.dispose(),Rn.current=null,Vn.current=null},[]);let Gn=(0,V.useRef)(null),Kn=(0,V.useMemo)(()=>{if(!J||q)return null;let e=Gn.current,t=J.data;if(e&&e.generation===J.generation&&e.specKey===Nn&&e.matched.length<=J.count){if(e.matched.length<J.count){let n=Vi(t.labels,t,e,e.matched.length,Mn);return Gn.current={generation:J.generation,specKey:Nn,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=Bi(t.labels,t,Mn);return Gn.current={generation:J.generation,specKey:Nn,order:n.order,matched:n.matched},n},[J,q,Mn,Nn]),qn=q&&!(In&&J&&In.generation===J.generation&&In.specKey===Nn&&In.matched.length===J.count),Jn=(0,V.useRef)(null),Yn=(0,V.useRef)(!1),Y=(0,V.useMemo)(()=>{if(!t||!J)return Yn.current=!1,[];let e=In,n=q&&e!==null&&e.generation===J.generation&&e.specKey===Nn&&e.matched.length===J.count,r=[t.path,t.signature,t.tags,t.git,t.repositories,st,O,Mn.searching,Mn.query],i=Jn.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(q&&!n){let e=i!==null&&a&&i.path===t.path&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries===t.entries||i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]);return Yn.current=!e,e&&i?i.rows:[]}let o=q?e===null?null:{order:e.order,matched:e.matched}:Kn;if(!o)return Yn.current=!1,[];Yn.current=!1;let s=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=t.repositories?new Set(t.repositories):null,l=(e,n)=>{let r=e.isDirectory?Ke(st,e.fullPath):void 0,i=r?.name||e.name;return{key:da(t.path,n),entry:e,place:r,label:i,ranges:Mn.searching&&o.matched[n]===1?ze(i,Mn.query):null,tags:t.tags[e.name]??[],git:s?.get(e.name.toLowerCase())??null,repository:e.isDirectory&&(c?.has(e.name)??!1),cut:O.has(e.fullPath)}},u=i!==null&&a&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(t.entries.length),f=[];for(let e=0;e<o.order.length;e++){let n=o.order[e],r=t.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return Jn.current={shape:r,entries:t.entries,path:t.path,byIndex:d,rows:f},f},[t?.entries,t?.tags,t?.path,t?.signature,t?.git,t?.repositories,st,O,Mn,Nn,J,q,In,Kn]),Xn=Yn.current,Zn=n&&!t||Xn;Jt.current=Y,(0,V.useEffect)(()=>{nt!==0&&U(new Set(Jt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[nt]);let X=Math.max(40,a.iconSize+20),Qn=(it!==void 0||at!==void 0)&&!_n,$n=t?.total,er=typeof $n==`number`&&Number.isFinite($n)?Math.max(0,Math.floor($n)):0,tr=Qn?Math.max(Y.length,er):Y.length,nr=t?.path??``,rr=wt.path===nr?wt.top:0,ir=Math.max(0,tr*X+ua-Math.max(1,wt.height)),ar=pa(rr,wt.height,X,tr,Y.length,ua),or=ar.start,sr=ar.end,cr=ar.loadedEnd,lr=(0,V.useMemo)(()=>Y.slice(Math.min(or,Y.length),cr),[Y,or,cr]),ur=ar.pending;(0,V.useEffect)(()=>{qn||Y.length===0||tr<=Y.length||(or>=Y.length?at?at():it?.():sr>=Y.length&&it?.())},[it,at,Y.length,tr,or,sr,qn]),(0,V.useEffect)(()=>{Dt();let e=z.current;if(!e||a.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Tt({top:0,height:e.clientHeight,path:Mt.current});let t=()=>Tt(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode,Dt]),(0,V.useLayoutEffect)(()=>{let e=wt.path!==nr,t=e?0:Math.min(Math.max(0,wt.top),ir);(e||t!==wt.top)&&(Dt(),Tt(e=>{let t=e.path===nr?Math.min(Math.max(0,e.top),ir):0;return e.path===nr&&e.top===t?e:{...e,top:t,path:nr}}));let n=z.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>ir+1&&n.scrollTo({top:ir,behavior:`instant`}))},[nr,wt.path,wt.top,ir,Dt]),(0,V.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=Y.findIndex(e=>e.entry.fullPath===i.currentPath),t=z.current;if(e<0||!t)return;let n=e*X;(n<t.scrollTop||n+X>t.scrollTop+t.clientHeight)&&ut(t,Math.max(0,n-t.clientHeight/2))}else dt.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,Y,X]);let[dr,fr]=(0,V.useState)({section:0,line:0}),[pr,mr]=(0,V.useState)({columns:0,header:44,gap:10,margin:22}),hr=(0,V.useRef)(null),gr=a.mode===`grid`,_r=(0,V.useMemo)(()=>{if(!gr)return[];if(!P)return Ue(Y,We,e=>e.entry);let e=[];for(let t of Y){let n=P(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[Y,gr,P]);(0,V.useLayoutEffect)(()=>{let e=Lt.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:pr.margin;mr(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,vr]=(0,V.useState)(0);(0,V.useEffect)(()=>{let e=Lt.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>vr(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let Z=(0,V.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,pr.columns),{header:n,gap:r,margin:i}=pr,o=0;return{items:_r.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===_r.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[_r,pr,a.gridSize]),yr=(0,V.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Z;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(dr.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(dr.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[Z,dr]),br=(0,V.useRef)(null);(0,V.useLayoutEffect)(()=>{let e=Lt.current,t=hr.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Aa(Z,Math.max(0,r-e.clientHeight/2));fr(e=>e.section===i.section&&e.line===i.line?e:i)},[Z.columns,Z.tile,Z.header,Z.gap,Z.margin]),(0,V.useLayoutEffect)(()=>{let e=br.current,t=Lt.current,n=hr.current;if(br.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[dr]);let xr=(0,V.useRef)(0),Sr=(0,V.useCallback)(e=>{xr.current===0&&(xr.current=requestAnimationFrame(()=>{xr.current=0;let t=hr.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=yr;if(r<a-2||r+i*1.5>a+o){let e=Aa(Z,Math.max(0,r-i));fr(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&it?.()}))},[Z,yr,it]);(0,V.useEffect)(()=>()=>{Dt(),xr.current!==0&&cancelAnimationFrame(xr.current)},[Dt]);let Cr=(0,V.useCallback)(e=>{for(let t=0;t<Z.items.length;t++){let n=Z.items[t].section.items.findIndex(t=>Se(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Z.columns),i=Z.items[t].start+(r>0?Z.header+r*(Z.tile+Z.gap):0);return br.current={top:i},fr({section:t,line:r}),!0}return!1},[Z]),wr=(0,V.useCallback)(e=>{let t=e.filter(e=>Y.some(t=>Se(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=Y.findIndex(e=>Se(e.entry.fullPath,n));return U(new Set(t)),B.current=n,a.mode===`list`&&z.current&&r>=0?z.current.scrollTo({top:Math.max(0,r*X-z.current.clientHeight/2),behavior:`instant`}):Cr(n),!0},[Y,X,a.mode,Cr]);(0,V.useEffect)(()=>{let e=pt.current;e&&e.length!==0&&wr(e)&&(pt.current=null)},[wr]);let Tr=(0,V.useRef)(0);(0,V.useEffect)(()=>{rt&&Se(rt.directory,t?.path??``)&&rt.token!==Tr.current&&wr(rt.paths)&&(Tr.current=rt.token)},[rt,t?.path,wr]),(0,V.useEffect)(()=>{br.current=null,fr({section:0,line:0}),Lt.current&&Lt.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,V.useEffect)(()=>{dr.section<_r.length||(br.current=null,fr({section:0,line:0}),Lt.current&&Lt.current.scrollTo({top:0,behavior:`instant`}))},[_r.length,dr.section]),(0,V.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&Cr(i.currentPath)},[i.currentPath,Cr,a.mode]);let Er=(0,V.useMemo)(()=>Y.some(e=>!e.entry.isDirectory&&Ve(e.entry.name)),[Y]),Dr=ht(o&&a.mode===`list`&&Er),Or=(0,V.useMemo)(()=>o||Dr.mounted?Y.filter(e=>!e.entry.isDirectory&&Ve(e.entry.name)):[],[Y,o,Dr.mounted]),kr=Or.length,Ar=(0,V.useMemo)(()=>Or.map(e=>e.entry.fullPath),[Or]),jr=(0,V.useMemo)(()=>Or.slice(0,Ht),[Or,Ht]),Mr=(0,V.useMemo)(()=>o||Dr.mounted?Ue(jr,He,e=>e.entry):[],[jr,o,Dr.mounted]),Nr=(0,V.useMemo)(()=>Mr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Mr]),Pr=Ar.filter(e=>H.has(e)).length,Fr=Ar.length>0&&Pr===Ar.length,Ir=Pr>0&&!Fr;(0,V.useEffect)(()=>{Wt(na),gt.current=null,window.clearTimeout(_t.current)},[t?.path]),(0,V.useEffect)(()=>{o&&a.mode===`list`||(Pt.current=!1)},[o,a.mode]);let Lr=(0,V.useMemo)(()=>Y.map(e=>e.entry.fullPath),[Y]),Rr=(0,V.useMemo)(()=>gr?_r.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Lr,[Lr,gr,_r]),Br=(0,V.useMemo)(()=>[...new Set(Lr)],[Lr]),Vr=Br.length>0&&Br.every(e=>H.has(e)),Hr=H.size>0&&!Vr,Ur=!ot||_n||(t?.entries.length??0)>=(t?.total??0),Wr=e=>{if(I)return;if(!Ur){gt.current=e,ot?.(),window.clearTimeout(_t.current),_t.current=window.setTimeout(()=>{gt.current&&(gt.current=null,U(new Set(Jt.current.map(e=>e.entry.fullPath))))},ra);return}let t=e===`rows`?Lr:Ar;window.clearTimeout(_t.current),gt.current=null,U(new Set(t)),B.current=t[0]??null};(0,V.useEffect)(()=>{let e=gt.current;if(!e||!Ur)return;window.clearTimeout(_t.current),gt.current=null;let t=e===`rows`?Y.map(e=>e.entry.fullPath):Ar;U(new Set(t)),B.current=t[0]??null},[Ar,Y,Ur]);let Gr=()=>{I||(Vr?Qr():Wr(`rows`))},Kr=(0,V.useCallback)((e,t)=>{I||e.length===0||(U(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(B.current=e[0]??null))},[I]),Q=t?.path??``,qr=t?.archive?.isArchive===!0,Jr=(0,V.useCallback)((e,t)=>{if(I){B.current=t,U(new Set([t]));return}let n=e.ctrlKey||e.metaKey;U(r=>{if(e.shiftKey&&B.current!==null){let e=Lr.indexOf(B.current),i=Lr.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Lr[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),B.current=t,e}return B.current=t,new Set([t])})},[Lr,I]),Yr=(0,V.useCallback)((e,t)=>{Ft.current=!1,Jr(e,t)},[Jr]),Xr=(0,V.useCallback)((e,t)=>{Ft.current=!0,Jr(e,t)},[Jr]),Zr=(0,V.useCallback)(e=>{I?(B.current=e,U(new Set([e]))):(B.current=e,U(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[I]),Qr=(0,V.useCallback)(()=>{B.current=null,Ft.current=!1,gt.current=null,window.clearTimeout(_t.current),U(new Set)},[]);(0,V.useEffect)(()=>{if(tt===0||!et||sn.current===tt||!t?.entries.some(e=>e.fullPath===et))return;sn.current=tt,B.current=et,U(new Set([et])),an({path:et,value:ke(et)});let e=Y.findIndex(e=>e.entry.fullPath===et),n=z.current;if(!(e<0||!n)){if(a.mode===`list`){let t=e*X;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(et)}"]`)?.scrollIntoView({block:`nearest`})})}},[z,t,et,tt,X,Y,a.mode]),(0,V.useEffect)(()=>{if(!K)return;let e=Y.findIndex(e=>e.entry.fullPath===K.path),t=z.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*X;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(K.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[z,K,X,Y,a.mode]);let $r=(0,V.useCallback)(()=>Xt(null),[]),ei=(0,V.useCallback)((e,t)=>{Ut(L,e.fullPath)||(e.isDirectory?f(e.fullPath,T(t)):p?.(e.fullPath,T(t)))},[L,f,p]),ti=(0,V.useCallback)((e,t,n)=>{Ut(L,e.fullPath)||Bt({entry:e,x:t,y:n})},[L]),ni=(0,V.useRef)(null),ri=(0,V.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=H.has(n)?[...H]:[n];r.some(e=>Ut(L,e))?e.preventDefault():pi(e,r)},[L,H]),ii=(0,V.useCallback)(e=>{if(!ci(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);ni.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),ai=(0,V.useCallback)(e=>{if(F)return;let{paths:t,move:n}=li(e),r=ni.current??Q;ni.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[Q,k,F]),oi=(0,V.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),F&&!qr||Ut(L,t??Q)||!t&&!Re||t&&Ut(L,t))return;let n=qt.current;t&&!n.has(t)&&U(new Set([t])),t&&(B.current=t);let r=t?n.has(t)?[...n]:[t]:[];Xt({x:e.clientX,y:e.clientY,paths:r,background:!t}),N().then(hn,()=>hn(!1))},[Re,qr,L,Q,F]),si=(0,V.useCallback)(()=>S?.(),[S]),ui=(e,t)=>{B.current=e,U(new Set([e])),t&&an({path:e,value:ke(e)}),si()},di=Qt&&(0,W.jsx)(tn,{initialDirectory:Q,initialName:Qt.name,onCancel:()=>$t(null),onCompress:async e=>{let t=await he(Qt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(M(t.error??R(`could_not_create_the_archive`)),!1):(ui(t.path,!1),!0)}}),fi=en&&(0,W.jsx)(fn,{confirmLabel:R(`git_commit`),initial:``,onCancel:()=>nn(null),onConfirm:e=>{let t=en;nn(null),Ge(Q,e,t).then(e=>{e.ok?si():M(e.message??R(`git_operation_failed`))})},title:R(`git_commit_message`)}),mi=async(e,t=!1)=>{let n=e.filter(e=>!Ut(L,e));if(n.length===0)return;let r=t;if(e.some(Ee)){let t=[];for(let n of e)if(!Ee(n))t.push(n);else{if(Jt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){M(R(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await E(n))}catch(e){M(e instanceof Error?e.message:R(`the_file_could_not_be_copied`));return}}n=t,r=!1}await pe(n,r)&&(hn(!0),te?.())},hi=async e=>{if(!e||Ut(L,e))return;let t=await ge(e);t.cancelled||(t.ok?(pt.current=t.created,si(),ce?.()):M(R(`nothing_on_the_clipboard_could_be_pasted_here`)))},gi=async(e,t=!1)=>{if(!Q)return;let n=e===null?await fe(Q,t):await ve(Q,e);!n.ok||n.path===null?M(n.error??R(`could_not_create_the_item`)):(B.current=n.path,U(new Set([n.path])),an({path:n.path,value:ke(n.path)}),si())},_i=e=>{Ut(L,e.fullPath)||(U(new Set([e.fullPath])),B.current=e.fullPath,an({path:e.fullPath,value:e.name}))},vi=(0,V.useCallback)(e=>an(t=>t&&{...t,value:e}),[]),yi=(0,V.useCallback)(()=>an(null),[]),bi=(0,V.useCallback)(async()=>{let e=on.current;if(an(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Jt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Ut(L,e.path))return;let r=await ue(e.path,t);r.ok?(Qr(),r.path&&ee?.(e.path,r.path),si(),window.setTimeout(()=>si(),250)):M(r.error??R(`could_not_rename_the_entry`))},[L,Qr,ee,si,R]),xi=async(e,t=!1)=>{let n=e.filter(e=>!Ut(L,e));if(n.length===0||(t||be)&&!await Si(n,t))return;let r=t,i=await me(n,r);if(!i.ok&&i.needsPermanent){if(!await Si(n,!0))return;r=!0,i=await me(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Ci(n,r,i.running??[],!1))return;i=await me(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Ci(n,r,i.running??[],!0);else if(i.ok)Qr(),si();else{if(i.cancelled){si();return}M(i.error??R(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Si=(0,V.useCallback)((e,t)=>new Promise(n=>rn({paths:e,permanent:t,resolve:n})),[]),Ci=(0,V.useCallback)((e,t,n,r)=>new Promise(i=>rn({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),wi=(0,V.useCallback)(e=>{rn(t=>(t?.resolve(e),null))},[]),Ti=(0,V.useCallback)(()=>Ft.current&&Rt.current!==null,[]),Ei=(0,V.useCallback)(()=>Ti()?Nr:Rr,[Ti,Nr,Rr]),Di=(0,V.useCallback)(e=>{let t=Ti(),n=t?Rt.current:a.mode===`grid`?Lt.current:z.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=Ei();if(r.length===0)return;let i=B.current&&r.includes(B.current)?B.current:H.size===1?[...H][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:ga(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(U(new Set([u])),B.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Ei,H,Ti,a.mode]);(0,V.useEffect)(()=>{if(!y||Yt)return;let e=e=>{if(C(e.target))return;cn.current?.();let t=b(e),n=[...H],r=n.length===1?Y.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Di(t.slice(5));else if(t===`home`||t===`end`){let n=Ei();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];U(new Set([r])),B.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else D(v,`copy`,t)&&i(()=>{n.length>0&&mi(n)}),!F&&D(v,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&de(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&U(new Set(e.created)),si())})}),!F&&D(v,`cut`,t)&&i(()=>{n.length>0&&mi(n,!0)}),!F&&D(v,`paste`,t)&&i(()=>void hi(Q)),!F&&D(v,`delete`,t)&&i(()=>{n.length>0&&xi(n)}),!F&&D(v,`deletePermanently`,t)&&i(()=>{n.length>0&&xi(n,!0)}),D(v,`selectAll`,t)&&i(()=>{Wr(Pt.current&&o&&Ar.length>0?`previews`:`rows`)}),D(v,`invertSelection`,t)&&i(()=>{U(new Set(Lr.filter(e=>!H.has(e)))),B.current=Lr[0]??null}),!F&&D(v,`rename`,t)&&r&&i(()=>void _i(r)),D(v,`open`,t)&&r&&!Ut(L,r.fullPath)&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),!F&&D(v,`newFolder`,t)&&i(()=>void gi(null)),!F&&D(v,`terminal`,t)&&i(()=>void _e(Q)),!F&&D(v,`properties`,t)&&i(()=>void le(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Lr,L,mi,gi,Q,y,Yt,f,p,Ei,hi,Ar,F,xi,_i,Y,H,v,o,Di]);let Oi=G?.running?(0,W.jsx)(bn,{confirmLabel:G.permanent?R(`delete`):R(`move`),message:G.blocked?R(`programs_are_using_target_close_them_and_try_again`,{programs:Na(G.programs),target:G.paths.length===1?R(`this_item`):R(`count_items`,{count:G.paths.length})}):R(`programs_are_using_target_continue`,{programs:Na(G.programs),target:G.paths.length===1?R(`this_item`):R(`count_items`,{count:G.paths.length})}),onCancel:()=>wi(!1),onConfirm:G.blocked?void 0:()=>wi(!0),programs:G.programs??[]}):G?(0,W.jsx)(ct,{confirmLabel:G.permanent?R(`delete`):R(`move`),danger:G.permanent,message:G.permanent?R(`permanently_delete_target_this_cannot_be_undone`,{target:G.paths.length===1?R(`this_item`):R(`count_items`,{count:G.paths.length})}):R(`move_target_to_the_recycle_bin`,{target:G.paths.length===1?R(`this_item`):R(`count_items`,{count:G.paths.length})}),onCancel:()=>wi(!1),onConfirm:()=>wi(!0),open:!0,title:G.permanent?R(`delete_permanently`):R(`move_to_the_recycle_bin`)}):null,$=(0,V.useMemo)(()=>{if(!t||H.size===0)return null;let e=Lr.find(e=>H.has(e));return e?Y.find(t=>t.entry.fullPath===e)?.entry??null:null},[Lr,t,Y,H]),ki=(0,V.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:ke(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:R(`type`),value:R(`folder`)},{label:R(`location`),value:t.parent??`—`},{label:R(`path`),value:t.path},{label:R(`size`),value:je(e)},{label:R(`items`),value:Te(R,n,`k_1_item`,`count_items`)},{label:R(`modified`),value:`—`},{label:R(`created`),value:`—`},{label:R(`attributes`),value:`—`}]}},[t,R]),Ai=(0,V.useMemo)(()=>{if(!$||!t)return null;let e=$.isDirectory?t.folderSizes[$.name]:void 0,n=t.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:R(`type`),value:Je($.name,$.isDirectory,$.linkTarget,R)},...$.isDirectory&&t.repositories?.includes($.name)?[{label:R(`git`),value:R(`git_repository`)}]:[],...$.isEncrypted?[{label:R(`encryption`),value:R(`password_required`)}]:[],{label:R(`extension`),value:$.isDirectory?`—`:i},{label:R(`location`),value:t.path},{label:R(`full_path`),value:$.fullPath},{label:R(`size`),value:$.isDirectory?e===void 0?`—`:je(e):je($.size)},...$.isDirectory?[{label:R(`items`),value:`${t.counts[$.name]??`—`}`}]:[],{label:R(`modified`),value:ye($.modified),time:$.modified},{label:R(`created`),value:ye($.created),time:$.created},{label:R(`link_status`),value:$.linkTarget==null?$.linkCount>1?R(`hard_link`):`—`:$.linkValid?`ok`:R(`broken`)},...$.linkTarget?[{label:R(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:R(`links`),value:String($.linkCount)}]:[],{label:R(`attributes`),value:[$.isHidden?R(`hidden`):``,$.isSystem?R(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:R(`tags`),value:n.join(`, `)}]:[]]}},[t,$,R]),ji=Yt?.paths.length===1?Yt.paths[0]:null,Mi=ji?Y.find(e=>e.entry.fullPath===ji)?.entry:void 0,Ni=Mi?{path:Mi.fullPath,isDirectory:Mi.isDirectory}:null,Pi=(0,V.useMemo)(()=>{let e=new Map(Y.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Yt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Yt,Y]),Fi=Ai??ki,Li=(0,V.useRef)(De);Li.current=De,(0,V.useEffect)(()=>{Li.current?.(Fi)},[De,Fi]);let Hi=we&&Fi&&(0,W.jsx)(zr,{info:Fi,onWidth:dn,onWidthCommit:pn,platform:ne,selectionNote:H.size>1?Te(R,H.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:xe,videoAutoplay:Ce,width:ln});return r&&!t?(0,W.jsx)(Ao,{children:(0,W.jsx)(ya,{error:r,t:R})}):!t&&!n?(0,W.jsx)(Oo,{children:(0,W.jsx)(ko,{children:R(`nothing_selected`)})}):a.mode===`grid`?(0,W.jsxs)(Xa,{onPointerDown:Oe,children:[(0,W.jsxs)(Za,{children:[(0,W.jsxs)(Et,{ref:Lt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Qr()},onContextMenu:e=>oi(e),onDragOver:ii,onDragStart:ri,onDrop:ai,onScroll:e=>{let t=e.currentTarget;Ae?.(t),Sr(t)},children:[g&&Y.length>0&&(0,W.jsxs)(kt,{children:[(0,W.jsx)(yt,{$checked:!I&&Vr,$partial:!I&&Hr,"aria-label":R(Vr?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Gr()},title:R(Vr?`select_none`:`select_all`),type:`button`,children:Vr?(0,W.jsx)(e,{size:10}):Hr?(0,W.jsx)(At,{}):null}),(0,W.jsx)(`span`,{children:R(Vr?`select_none`:`select_all`)})]}),Zn?(0,W.jsx)(mt,{$size:a.gridSize,children:(0,W.jsx)(Ra,{size:a.gridSize})}):(0,W.jsxs)(`div`,{ref:hr,children:[(0,W.jsx)(to,{"aria-hidden":`true`,style:{height:yr.top}}),(0,W.jsx)(Ba,{busyPaths:L,counts:t?.counts,currentPath:_n?i.currentPath:null,groups:yr.parts,gridSize:a.gridSize,innerRef:dt,onContextMenu:oi,onOpen:f,onOpenFile:p,onRenameCancel:yi,onRenameChange:vi,onRenameCommit:bi,onSelect:Yr,onToggle:Zr,onTogglePaths:I?void 0:Kr,openOnSingleClick:_,renaming:K,searching:_n,selected:H,showCheckboxes:g,showTarget:yn,textTiles:!P}),(0,W.jsx)(to,{"aria-hidden":`true`,style:{height:Math.max(0,yr.total-yr.top-yr.height)}})]}),!n&&!Xn&&t&&Y.length===0&&(r?(0,W.jsx)(Ao,{children:(0,W.jsx)(ya,{error:r,t:R})}):(0,W.jsx)(Do,{children:(0,W.jsx)(ko,{children:_n&&i.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`)})})),Fe]}),Yt&&(0,W.jsx)(Ye,{canPaste:mn,directory:Q,archiveCapabilities:t?.archive,platform:ne,allowCompression:!0,menu:Yt,onAddToTray:A,onAddFavorite:re,onRemoveFavorite:ie,favoritePaths:ae,onExtractArchive:oe,onOpenAsArchive:j,onAddToStartMenu:se,onArchiveCreated:ui,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:si,onGitCommit:nn,onClose:$r,onCompressTo:(e,t)=>$t({paths:e,name:t}),onCopy:mi,onCreateFile:e=>void gi(e),onCreateFolder:e=>void gi(null,e),onDelete:xi,onOpen:f,onOpenFile:p,onPaste:hi,onRefresh:si,onRename:e=>{let t=Y.find(t=>t.entry.fullPath===e)?.entry;t&&_i(t)},shortcuts:v,target:Ni,targets:Pi}),di,fi,Oi]}),Hi]}):(0,W.jsxs)(Xa,{onPointerDown:Oe,children:[(0,W.jsxs)(Za,{children:[(0,W.jsxs)(Qa,{"data-scrollbar":`none`,onScroll:e=>{z.current&&z.current.scrollLeft!==e.currentTarget.scrollLeft&&(z.current.scrollLeft=e.currentTarget.scrollLeft)},ref:vt,style:{gridTemplateColumns:Sn},children:[(0,W.jsxs)(Ga,{ref:wn,children:[g&&(0,W.jsx)(yt,{$checked:!I&&Vr,$partial:!I&&Hr,"aria-label":R(Vr?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Gr()},title:R(Vr?`select_none`:`select_all`),type:`button`,children:Vr?(0,W.jsx)(e,{size:10}):Hr?(0,W.jsx)(At,{}):null}),(0,W.jsxs)($a,{onClick:()=>u(`name`),type:`button`,children:[R(`name`),ha(a,`name`)]}),(0,W.jsx)(qa,{"aria-label":R(`resize_column`),onDoubleClick:()=>vn[0]&&On(vn[0].id),onPointerDown:En,role:`separator`})]}),vn.map((e,t)=>(0,W.jsxs)(Ka,{children:[(0,W.jsxs)($a,{onClick:()=>u(e.id),type:`button`,children:[R(e.label),ha(a,e.id)]}),t<vn.length-1&&(0,W.jsx)(qa,{"aria-label":R(`resize_column`),onDoubleClick:()=>On(e.id),onPointerDown:e=>Dn(e,t),role:`separator`})]},e.id))]}),(0,W.jsxs)(eo,{onClick:e=>{e.target===e.currentTarget&&Qr()},onContextMenu:e=>oi(e),onDragOver:ii,onDragStart:ri,onDrop:ai,onScroll:e=>{let t=e.currentTarget;vt.current&&vt.current.scrollLeft!==t.scrollLeft&&(vt.current.scrollLeft=t.scrollLeft),Ct.current=t,St.current===0&&(St.current=requestAnimationFrame(()=>{St.current=0;let e=Ct.current;if(!e||e!==z.current)return;let t=Mt.current;Tt(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:z,children:[Zn?(0,W.jsx)(Ia,{template:Sn,columns:vn.length}):(0,W.jsxs)(W.Fragment,{children:[or>0&&(0,W.jsx)(`div`,{style:{height:or*X}}),lr.map(e=>{let n=e.entry.fullPath;return(0,W.jsx)(Ha,{busy:Ut(L,n),current:_n&&n===i.currentPath,dim:_n&&e.ranges===null,height:X,iconSize:a.iconSize,innerRef:dt,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:oi,onOpen:ei,onRenameCancel:yi,onRenameChange:vi,onRenameCommit:bi,onSelect:Yr,onTagEdit:ti,onToggle:Zr,openOnSingleClick:_,renaming:K?.path===n?{value:K.value}:null,row:e,selected:H.has(n),showCheckboxes:g,showTarget:yn,template:Sn,visible:vn},`row:${e.key}`)}),ur>0&&Array.from({length:ur},(e,t)=>(0,W.jsx)(La,{height:X},`pending:${t}`)),sr<tr&&(0,W.jsx)(`div`,{style:{height:(tr-sr)*X}})]}),!n&&!Xn&&t&&Y.length===0&&(r?(0,W.jsx)(Ao,{children:(0,W.jsx)(ya,{error:r,t:R})}):(0,W.jsx)(Oo,{children:(0,W.jsx)(ko,{children:_n&&i.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`)})}))]}),Dr.mounted&&Or.length>0&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(jt,{$open:Dr.expanded,onDoubleClick:Vt.reset,onPointerDown:Vt.onPointerDown,onPointerMove:Vt.onPointerMove,onPointerUp:Vt.onPointerUp,title:R(`drag_to_resize_double_click_to_reset`)}),(0,W.jsxs)(bt,{$dragging:Vt.dragging,$open:Dr.expanded,"data-preview-strip":``,"data-strip-dragging":Vt.dragging?``:void 0,"data-strip-motion":Dr.animating?``:void 0,onPointerEnter:()=>{Pt.current=!0},onPointerLeave:()=>{Pt.current=!1},onTransitionEnd:Dr.onTransitionEnd,style:{height:Dr.expanded?Vt.height:0},children:[(0,W.jsxs)(Ot,{children:[g&&!I&&Ar.length>0&&(0,W.jsx)(yt,{$checked:Fr,$partial:Ir,"aria-label":R(Fr?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Fr?(gt.current=null,Kr(Ar,!1)):Wr(`previews`)},title:R(Fr?`select_none`:`select_all`),type:`button`,children:Fr?(0,W.jsx)(e,{size:10}):Ir?(0,W.jsx)(At,{}):null}),R(`preview`),(0,W.jsx)(xt,{children:kr>Ht?`${jr.length} / ${kr}`:kr})]}),(0,W.jsx)(Et,{ref:Rt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Qr()},onContextMenu:e=>oi(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Wt(e=>e<kr?Math.min(kr,e+na):e)},children:(0,W.jsx)(Ba,{busyPaths:L,counts:t?.counts,currentPath:_n?i.currentPath:null,groups:Mr,gridSize:a.gridSize,onContextMenu:oi,onOpen:f,onOpenFile:p,onSelect:Xr,onToggle:Zr,onTogglePaths:I?void 0:Kr,openOnSingleClick:_,searching:_n,selected:H,showCheckboxes:g,showTarget:yn,textTiles:!1})})]})]}),zt&&t&&(0,W.jsx)(It,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>d?.(zt.entry.name,e,t),onClose:()=>Bt(null),tags:t.tags[zt.entry.name]??[],x:zt.x,y:zt.y}),Yt&&(0,W.jsx)(Ye,{canPaste:mn,directory:Q,archiveCapabilities:t?.archive,platform:ne,allowCompression:!0,menu:Yt,onAddToTray:A,onAddFavorite:re,onRemoveFavorite:ie,favoritePaths:ae,onExtractArchive:oe,onOpenAsArchive:j,onAddToStartMenu:se,onArchiveCreated:ui,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:si,onGitCommit:nn,onClose:$r,onCompressTo:(e,t)=>$t({paths:e,name:t}),onCopy:mi,onCreateFile:e=>void gi(e),onCreateFolder:e=>void gi(null,e),onDelete:xi,onOpen:f,onOpenExternally:h,onOpenFile:p,onSelectEntry:m,onPaste:hi,onRefresh:si,onRename:e=>{let t=Y.find(t=>t.entry.fullPath===e)?.entry;t&&_i(t)},shortcuts:v,target:Ni,targets:Pi}),di,fi,Oi]}),Hi]})}function ha(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function ga(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function _a(e,t){return e(t===`move`?`moving`:`deleting`)}function va(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function ya({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,W.jsxs)(jo,{role:`alert`,children:[(0,W.jsx)(Mo,{children:t(`could_not_open_this_folder`)}),(0,W.jsx)(No,{children:n.trim()}),i.length>0&&(0,W.jsx)(Po,{children:i})]})}function ba(e,t,n,r,i){switch(e){case`type`:return Je(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Pa(t,n);case`modified`:return ye(t.modified);case`created`:return ye(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function xa(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Sa(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(xa(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Ca(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function wa(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Ta(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(xa(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${wa(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${wa(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Ea(e,t){return`${e(`git_changes_inside`)}
${Ta(e,t)}`}function Da({name:e,ranges:t}){if(!t||t.length===0)return(0,W.jsx)(W.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,W.jsx)(Eo,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,W.jsx)(W.Fragment,{children:n})}var Oa=new Map;function ka(e){let t=Oa.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},Oa.set(e,t)}return t}function Aa(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function ja(e,t,n){let r=ka(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function Ma(e,t,n){return ja(e,e=>{e&&t()},n)}function Na(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Pa(e,t){if(!e.isDirectory)return je(e.size);let n=t[e.name];return n===void 0?`—`:je(n)}function Fa({entry:e,size:t=18}){let n=c(),i=(0,V.useRef)(null),[a,o]=(0,V.useState)(!1),s=t>32||A(e.fullPath)?`0px`:`250px`;(0,V.useEffect)(()=>{if(a)return;let e=i.current;if(e){if(!(`IntersectionObserver`in window))o(!0);else return Ma(e,()=>o(!0),s)}},[a,s]);let u=re(a?e.fullPath:null,e.isDirectory,t>32),d=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,f=ae(d);return(0,W.jsxs)(Ua,{$size:t,ref:i,children:[e.iconSource?.startsWith(`icon:`)?(0,W.jsx)(S,{name:e.iconSource.slice(5),size:t}):f?(0,W.jsx)(`img`,{alt:``,height:t,src:f,width:t}):u?(0,W.jsx)(`img`,{alt:``,height:t,src:u,width:t}):e.isDirectory?(0,W.jsx)(r,{size:t}):(0,W.jsx)(S,{name:ee(e.name),size:t}),e.isEncrypted&&(0,W.jsx)(Wa,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,W.jsx)(l,{size:Math.max(8,Math.round(t*.52))})})]})}function Ia({template:e,columns:t}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,W.jsxs)(no,{style:{gridTemplateColumns:e},children:[(0,W.jsxs)(oo,{children:[(0,W.jsx)(io,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(io,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,W.jsx)(io,{style:{width:t%2==0?44:92}},t))]},r))})}function La({height:e}){return(0,W.jsxs)(ro,{style:{height:e},children:[(0,W.jsx)(io,{style:{flexShrink:0,height:18,width:18}}),(0,W.jsx)(io,{style:{width:`34%`}})]})}function Ra({size:e}){return(0,W.jsx)(W.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,W.jsxs)(Tt,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,W.jsx)(gt,{children:(0,W.jsx)(io,{style:{height:e,width:e}})}),(0,W.jsx)(St,{children:(0,W.jsx)(io,{style:{height:9,width:`${t}%`}})})]},n))})}var za=(0,V.memo)(function({row:t,busy:r,current:a,dim:o,iconSize:s,itemCount:u,showTarget:d,innerRef:f,selected:p,showCheckboxes:h,openOnSingleClick:g,textTiles:_,renaming:v,onRenameChange:y,onRenameCommit:b,onRenameCancel:x,onSelect:S,onToggle:ee,onContextMenu:C,onOpen:w,onOpenFile:E}){let D=c(),te=Ze(),O=!t.entry.isDirectory&&Ve(t.entry.name),k=_&&!t.entry.isDirectory&&!O&&!r&&!v&&ii(t.entry.name),A=O||k,ne=(0,V.useRef)(null),[re,ie]=(0,V.useState)(!1),[ae,j]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(!A){ie(!1),j(!1);return}let e=ne.current;if(!e)return;if(!(`IntersectionObserver`in window)){ie(!0),j(!0);return}let t=ja(e,ie,`300px`),n=ja(e,j,`0px`);return()=>{t(),n()}},[A]);let se=oe(O&&re?t.entry.fullPath:null,192,t.entry.modified,+!ae),ce=qn(k&&re?t.entry.fullPath:null,t.entry.modified,+!ae),le=ce?ai(ce):``,[ue,de]=(0,V.useState)(null),[fe,pe]=(0,V.useState)(null);(0,V.useEffect)(()=>{re||(de(null),pe(null))},[re]);let me=O?se:null,M=me!==null&&ue!==me&&fe===me,N=t.entry.fullPath,he=e=>{r||(t.entry.isDirectory?w(N,T(e)):E?.(N,T(e)))};return(0,W.jsxs)(Tt,{$busy:r!==null,$current:a,$dim:o,$image:M,$selected:p,onClick:e=>{S(e,N),g&&he(e)},onContextMenu:e=>C(e,N),onDoubleClick:e=>{g||he(e)},ref:e=>{ne.current=e,a&&f&&(f.current=e)},title:t.entry.name,"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":N,draggable:!v&&!r,children:[h&&(0,W.jsx)(Ja,{$checked:p,onClick:e=>{e.stopPropagation(),ee(N)},onDoubleClick:e=>e.stopPropagation(),title:D(p?`deselect`:`select`),type:`button`,children:p&&(0,W.jsx)(e,{size:10})}),(0,W.jsxs)(gt,{children:[me!==null&&ue!==me&&(0,W.jsx)(vt,{$shown:M,alt:``,decoding:`async`,onError:()=>de(me),onLoad:()=>pe(me),src:me}),!M&&le.length>0&&(0,W.jsx)(Pt,{children:le}),!M&&le.length===0&&(0,W.jsx)(z,{children:t.place&&te.useIcons?(0,W.jsx)(qe,{place:t.place,size:s}):(0,W.jsx)(Fa,{entry:t.entry,size:s})}),t.git&&(0,W.jsx)(mo,{code:t.git,mark:!0,title:t.entry.isDirectory?Ea(D,t.git):Ta(D,t.git)}),t.repository&&(0,W.jsx)(lo,{title:D(`git_repository`),children:(0,W.jsx)(i,{size:9})})]}),(0,W.jsxs)(Ya,{children:[v?(0,W.jsx)(Va,{onCancel:()=>x?.(),onChange:e=>y?.(e),onCommit:()=>b?.(),value:v.value}):(0,W.jsx)(Ft,{$broken:t.entry.linkValid===!1,children:(0,W.jsx)(Da,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,W.jsxs)(zt,{tone:`amber`,title:D(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(l,{size:9}),D(`encrypted`)]}),r&&(0,W.jsxs)(zt,{gap:4,tone:`danger`,title:va(D,r),children:[(0,W.jsx)(co,{}),_a(D,r)]}),t.cut&&(0,W.jsxs)(vo,{tone:`accent`,title:D(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(n,{size:9}),D(`cut`)]}),(0,W.jsx)(Mt,{children:t.entry.isDirectory?u===void 0?Je(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D):D(`type_count_items`,{type:Je(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D),count:u}):D(`type_size`,{type:Je(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D),size:je(t.entry.size)})}),d&&t.entry.linkTarget&&(0,W.jsxs)(bo,{$block:!0,$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,W.jsx)(m,{size:9}),(0,W.jsx)(`span`,{children:t.entry.linkTarget})]})]})]})});function Ba({busyPaths:t,groups:n,gridSize:r,counts:i,showTarget:a,searching:o,currentPath:s,innerRef:l,selected:u,showCheckboxes:d,openOnSingleClick:f,textTiles:p,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:ee}){let C=c();return(0,W.jsx)(W.Fragment,{children:n.map(n=>{let c=n.items.map(e=>e.entry.fullPath),w=c.filter(e=>u.has(e)).length,T=c.length>0&&w===c.length,E=w>0&&!T,D=n.total!==void 0&&n.items.length<n.total;return(0,W.jsxs)(Dt,{children:[n.headerShown!==!1&&(0,W.jsxs)(Ct,{children:[d&&_&&!D&&c.length>0&&(0,W.jsx)(yt,{$checked:T,$partial:E,"aria-label":C(T?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(c,!T)},title:C(T?`select_none`:`select_all`),type:`button`,children:T?(0,W.jsx)(e,{size:10}):E?(0,W.jsx)(At,{}):null}),C(n.label),(0,W.jsx)(B,{children:n.total??n.items.length}),(0,W.jsx)(_t,{})]}),(0,W.jsx)(mt,{$size:r,children:n.items.map(e=>(0,W.jsx)(za,{busy:Ut(t,e.entry.fullPath),current:o&&e.entry.fullPath===s,dim:o&&e.ranges===null,iconSize:pt(r),innerRef:l,itemCount:i?.[e.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:f,onRenameCancel:ee,onRenameChange:x,onRenameCommit:S,renaming:m?.path===e.entry.fullPath?m:null,row:e,selected:u.has(e.entry.fullPath),showCheckboxes:d,showTarget:a,textTiles:p},e.key))})]},n.id)})})}function Va({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,V.useRef)(null);return(0,V.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,W.jsx)(yo,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Ha=(0,V.memo)(function({row:t,busy:r,current:a,dim:o,selected:s,showCheckboxes:u,showTarget:d,openOnSingleClick:f,iconSize:p,height:h,template:g,visible:_,folderSizes:v,counts:y,tagColors:b,innerRef:x,renaming:S,onSelect:ee,onToggle:C,onContextMenu:w,onOpen:T,onTagEdit:E,onRenameChange:D,onRenameCommit:te,onRenameCancel:O}){let k=c(),A=Ze(),ne=t.entry.fullPath;return(0,W.jsxs)(ao,{$busy:r!==null,$current:a,$dim:o,$height:h,$hidden:t.entry.isHidden,$selected:s,onClick:e=>{ee(e,ne),f&&!r&&T(t.entry,e)},onContextMenu:e=>w(e,ne),onDoubleClick:e=>{!f&&!r&&T(t.entry,e)},ref:a?x:void 0,style:{gridTemplateColumns:g},"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":ne,draggable:!S&&!r,children:[(0,W.jsxs)(oo,{children:[u&&(0,W.jsx)(wt,{$checked:s,onClick:e=>{e.stopPropagation(),C(ne)},onDoubleClick:e=>e.stopPropagation(),title:k(s?`deselect`:`select`),type:`button`,children:s&&(0,W.jsx)(e,{size:10})}),t.place&&A.useIcons?(0,W.jsx)(Ua,{children:(0,W.jsx)(qe,{place:t.place,size:p})}):(0,W.jsx)(Fa,{entry:t.entry,size:p}),S?(0,W.jsx)(Va,{onCancel:O,onChange:D,onCommit:te,value:S.value}):(0,W.jsx)(so,{$broken:t.entry.linkValid===!1,title:t.entry.name,children:(0,W.jsx)(Da,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,W.jsxs)(zt,{tone:`amber`,title:k(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,W.jsx)(l,{size:9}),k(`encrypted`)]}),r&&(0,W.jsxs)(zt,{gap:4,tone:`danger`,title:va(k,r),children:[(0,W.jsx)(co,{}),_a(k,r)]}),t.git&&(0,W.jsx)(mo,{code:t.git,title:t.entry.isDirectory?Ea(k,t.git):Ta(k,t.git)}),t.repository&&(0,W.jsxs)(zt,{tone:`violet`,title:k(`git_repository`),children:[(0,W.jsx)(i,{size:9}),k(`git`)]}),t.cut&&(0,W.jsxs)(vo,{tone:`accent`,title:k(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,W.jsx)(n,{size:9}),k(`cut`)]}),d&&t.entry.linkTarget&&(0,W.jsxs)(bo,{$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,W.jsx)(m,{size:9}),(0,W.jsx)(`span`,{children:t.entry.linkTarget})]})]}),_.map(e=>(0,W.jsx)(xo,{children:e.id===`tags`?(0,W.jsx)(So,{onClick:e=>{e.stopPropagation(),E(t.entry,e.clientX,e.clientY)},title:k(`edit_tags`),type:`button`,children:t.tags.length>0?t.tags.map((e,t)=>{let n=b?.[e]??`#64748b`;return(0,W.jsx)(Co,{$color:n,$ink:Lt(n),children:e},`${e}:${t}`)}):(0,W.jsx)(wo,{children:`+`})}):e.id===`linkStatus`&&t.entry.linkValid===!1?(0,W.jsx)(To,{children:k(`broken`)}):e.id===`modified`?(0,W.jsx)(Jt,{value:t.entry.modified}):e.id===`created`?(0,W.jsx)(Jt,{value:t.entry.created}):ba(e.id,t.entry,v,y,k)},e.id))]})}),Ua=o.span`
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
`,Wa=o.span`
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
`,Ga=o.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Ka=o.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,qa=o.span`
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
`,Ja=o(wt)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Ya=o(St)`
    user-select: none;
`,Xa=o.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Za=o.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Qa=o.div`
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
`,$a=o.button`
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
`,eo=o.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,to=o.div`
    flex: none;
`,no=o.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,ro=o.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,io=o.span`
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
`,ao=o.div`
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
`,oo=o.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,so=o.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function co(){return(0,W.jsx)(Rt,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var lo=o.span`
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
`;function uo(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function fo(e){return`color-mix(in srgb, ${uo(e)} 62%, var(--text-primary))`}function po(e,t){return`color-mix(in srgb, ${uo(e)} ${t}%, transparent)`}function mo({code:e,title:t,mark:n=!1}){let r=n?_o:go;return(0,W.jsx)(ho,{$mark:n,title:t,children:Sa(e).map(t=>(0,W.jsx)(r,{$tone:Ca(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var ho=o.span`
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
`,go=o.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>po(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>po(e,12)};
    color: ${({$tone:e})=>fo(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,_o=o.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>po(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>po(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>fo(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,vo=o(zt)`
    opacity: 0.85;
`,yo=o.input`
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
`,bo=o.span`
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
`,xo=o.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,So=o.button`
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
`,Co=o.span`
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
`,wo=o.span`
    color: var(--text-muted);
    font-size: 11px;
`,To=o.span`
    color: #fca5a5;
`,Eo=o.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Do=o.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Oo=o.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,ko=o.p`
    font-size: 13px;
    color: var(--text-muted);
`,Ao=o.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,jo=o.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    ${p}
    width: fit-content;
    max-width: min(560px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 22px 20px;
    border-color: rgba(248, 113, 113, 0.28);
    text-align: center;
    cursor: text;
    user-select: text;
`,Mo=o.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,No=o.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,Po=o.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`;export{qt as _,Ki as a,Ht as b,Ii as c,ci as d,li as f,Jt as g,tn as h,Qi as i,Mi as l,fn as m,qi as n,Gi as o,zr as p,ta as r,Hi as s,ma as t,mi as u,Kt as v,Vt as y};