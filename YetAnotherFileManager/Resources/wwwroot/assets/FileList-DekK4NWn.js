import{D as e,F as t,I as n,J as r,Q as i,dt as a,gn as o,i as s,ln as c,lt as l,pn as u,pt as d,q as f,r as p,st as m,u as h,un as g,vn as _,xn as v,xt as y}from"./panel-C2XFgkgh.js";import{B as b,F as x,I as S,L as ee,U as C,V as w,Z as T,r as E,z as D}from"./share-BONgoA3j.js";import{E as te,K as O,Q as k,ct as ne,dt as re,ft as A,lt as ie,ot as ae,pt as oe,ut as se}from"./files-Dh6UwHLC.js";import{A as ce,E as le,M as ue,b as de,c as fe,d as j,i as M,p as pe,s as N,w as P,x as me,y as F}from"./dialogs-CStLhUZI.js";import{C as I,E as he,H as L,I as ge,M as _e,N as ve,P as ye,R as be,T as xe,c as Se,g as Ce,j as we,s as Te,x as R}from"./theme-BeRxJJcw.js";import{a as Ee,c as De,i as Oe,l as ke,o as Ae,r as je,t as Me,u as Ne}from"./storage-DLJNkAnr.js";import{i as Pe,l as Fe,n as Ie,r as Le,t as Re}from"./grouping-BkxWkglN.js";import{c as ze,i as Be,l as Ve,n as He,o as Ue,r as We,t as Ge,u as Ke}from"./PathIcon-gGqOGA8O.js";import{i as qe,n as Je,r as Ye,s as Xe}from"./buttons-CjnqyUoR.js";import{i as z,n as Ze,r as Qe,t as $e}from"./dialog-C_FtLOEk.js";import{a as et,i as tt,n as nt,o as rt}from"./inputs-D-E-QWJJ.js";import{n as B,t as it}from"./ConfirmDialog-B3zu898o.js";import{n as at,o as ot,s as V,t as st}from"./viewColumns-dKkBpe2I.js";import{C as ct,S as lt,T as ut,_ as dt,a as ft,b as pt,c as mt,d as ht,f as gt,g as _t,h as vt,i as H,l as yt,m as bt,n as xt,o as St,p as Ct,r as wt,s as Tt,t as Et,u as Dt,v as Ot,w as kt,x as U,y as At}from"./EntryTiles-DBN2EFWv.js";import{n as jt,r as Mt}from"./TagPicker-vxfg08e-.js";import{a as Nt,r as Pt,t as Ft}from"./atoms-bhPFQihN.js";var W=v(_(),1);async function It(){return u.available?Lt((await u.request(`fs.busy`)).entries??[]):{}}function Lt(e){let t={};for(let n of e)t[we(n.path)]=n.kind;return t}function Rt(e,t){let n=we(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=_e(n);if(r===null)return null;n=we(r)}return null}var zt=Date.now(),Bt=new Set,Vt=null,G=()=>{if(Te()){zt=Date.now();for(let e of Bt)e()}};Se(e=>{e&&G()});function K(e){return Bt.add(e),Vt===null&&(Vt=window.setInterval(G,1e3)),()=>{Bt.delete(e),Bt.size===0&&Vt!==null&&(window.clearInterval(Vt),Vt=null)}}function Ht(){return zt}var q=g();function Ut({value:e}){let t=(0,W.useSyncExternalStore)(K,Ht);return(0,q.jsx)(q.Fragment,{children:xe(e,t)})}var Wt=L(),Gt=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Kt=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],qt=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Jt=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Yt=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Xt({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=c(),a=(0,W.useRef)(null),[o,s]=(0,W.useState)(e),[l,u]=(0,W.useState)(t),[d,f]=(0,W.useState)(`zip`),[p,m]=(0,W.useState)(`5`),[h,g]=(0,W.useState)(`default`),[_,v]=(0,W.useState)(`none`),[y,b]=(0,W.useState)(``),[S,ee]=(0,W.useState)(`0`),[C,w]=(0,W.useState)(!1);B({onCancel:n,initialFocus:a}),(0,W.useEffect)(()=>{a.current?.select()},[]);let T=Gt.find(e=>e.value===d)??Gt[0],E=d===`zip`||d===`zipx`,D=_!==`none`,te=E||d===`7z`,O=d===`zip`||d===`7z`,k=async()=>{if(C||!l.trim()||!o||D&&y.length===0)return;w(!0);let e=r({directory:o,name:l.trim(),format:d,level:T.level?Number(p):0,method:E?h:null,encryption:te?_:`none`,password:D?y:void 0,splitSize:O?Number(S):0});n(),await e};return(0,Wt.createPortal)((0,q.jsx)(Qe,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!C&&n()},children:(0,q.jsxs)(Zt,{"aria-modal":`true`,role:`dialog`,children:[(0,q.jsx)(Qt,{children:i(`compress_to`)}),(0,q.jsxs)($t,{children:[(0,q.jsx)(J,{children:i(`archive_name`)}),(0,q.jsx)(en,{onChange:e=>u(e.target.value),ref:a,value:l,onKeyDown:e=>{e.key===`Enter`&&k()}}),(0,q.jsx)(tn,{children:T.extension})]}),(0,q.jsxs)($t,{children:[(0,q.jsx)(J,{children:i(`format`)}),(0,q.jsx)(V,{onChange:e=>f(e),options:Gt.map(e=>({value:e.value,label:i(e.label)})),value:d,width:236,zIndex:3700})]}),(0,q.jsxs)($t,{children:[(0,q.jsx)(J,{children:i(`method`)}),(0,q.jsx)(V,{disabled:!E,onChange:g,options:Kt.map(e=>({...e,label:i(e.label)})),value:E?h:`default`,width:236,zIndex:3700})]}),(0,q.jsxs)($t,{children:[(0,q.jsx)(J,{children:i(`encryption`)}),(0,q.jsx)(V,{disabled:!te,onChange:e=>{v(e),e===`none`&&b(``)},options:qt.map(e=>({...e,label:i(e.label)})),value:te?_:`none`,width:236,zIndex:3700})]}),D&&(0,q.jsxs)($t,{children:[(0,q.jsx)(J,{children:i(`password`)}),(0,q.jsx)(en,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,q.jsxs)($t,{children:[(0,q.jsx)(J,{children:i(`split_volumes`)}),(0,q.jsx)(V,{disabled:!O,onChange:ee,options:Jt.map(e=>({...e,label:i(e.label)})),value:O?S:`0`,width:236,zIndex:3700})]}),(0,q.jsxs)($t,{children:[(0,q.jsx)(J,{children:i(`compression_level`)}),(0,q.jsx)(V,{disabled:!T.level,onChange:m,options:Yt.map(e=>({...e,label:i(e.label)})),value:T.level?p:d===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,q.jsxs)($t,{$stack:!0,children:[(0,q.jsx)(J,{children:i(`destination`)}),(0,q.jsxs)(nn,{children:[(0,q.jsx)(rn,{title:o,children:o}),(0,q.jsx)(on,{disabled:C,onClick:()=>void x(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,q.jsxs)(an,{children:[(0,q.jsx)(on,{disabled:C,onClick:n,type:`button`,children:i(`cancel`)}),(0,q.jsx)(sn,{disabled:C||!l.trim()||D&&y.length===0,onClick:()=>void k(),type:`button`,children:i(C?`compressing`:`compress`)})]})]})}),document.body)}var Zt=o(Ze)`
    width: min(490px, 100%);
    padding: 18px;
`,Qt=o(z)`
    margin: 0 0 18px;
`,$t=o.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,J=o.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,en=o(tt)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,tn=o.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,nn=o.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,rn=o.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,an=o($e)`
    margin-top: 20px;
`,on=o(Xe)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,sn=o(qe)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function cn({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=c(),[l,u]=(0,W.useState)(t),[d,f]=(0,W.useState)(i??r?.[0]?.value),p=(0,W.useRef)(null);B({onCancel:a,initialFocus:p,stopOtherKeys:!1}),(0,W.useEffect)(()=>{p.current?.select()},[]);let m=()=>{let e=l.trim();e.length>0&&o(e,d)};return(0,Wt.createPortal)((0,q.jsx)(Qe,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,q.jsxs)(ln,{"aria-modal":`true`,role:`dialog`,children:[(0,q.jsx)(un,{as:`h3`,children:e}),(0,q.jsx)(dn,{"aria-label":e,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:p,value:l}),r&&r.length>0&&(0,q.jsx)(fn,{children:r.map(e=>(0,q.jsx)(pn,{"aria-label":e.label,"aria-pressed":e.value===d,$active:e.value===d,$color:e.value,onClick:()=>f(e.value),title:e.label,type:`button`},e.value))}),(0,q.jsxs)(mn,{children:[(0,q.jsx)(Ye,{onClick:a,type:`button`,children:s(`cancel`)}),(0,q.jsx)(hn,{disabled:l.trim().length===0,onClick:m,type:`button`,children:n})]})]})}),document.body)}var ln=o(Ze)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,un=o(z)`
    margin-bottom: 14px;
    font-size: 13px;
`,dn=o(nt)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,fn=o.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,pn=o.button`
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
`,mn=o($e)`
    margin-top: 18px;
`,hn=o(qe)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function gn({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=c(),o=(0,W.useRef)(null);return B({onCancel:r,initialFocus:o}),(0,Wt.createPortal)((0,q.jsx)(Qe,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,q.jsxs)(vn,{role:`alertdialog`,"aria-modal":`true`,children:[(0,q.jsx)(z,{children:a(`the_program_is_running`)}),(0,q.jsx)(yn,{children:t}),(0,q.jsx)(bn,{children:e.map(e=>(0,q.jsx)(_n,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,q.jsxs)($e,{children:[(0,q.jsx)(Xe,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,q.jsx)(Je,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function _n({program:e,title:t}){let n=ie(e.path,!1,!0);return(0,q.jsxs)(xn,{title:e.path,children:[(0,q.jsx)(Sn,{children:n?(0,q.jsx)(Cn,{alt:``,src:n}):(0,q.jsx)(wn,{})}),(0,q.jsxs)(Tn,{children:[(0,q.jsx)(En,{children:e.name}),(0,q.jsx)(Dn,{children:t})]})]})}var vn=o(Ze)`
    width: min(520px, 100%);
`,yn=o.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,bn=o.div`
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
`,xn=o.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Sn=o.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Cn=o.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,wn=o.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Tn=o.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,En=o.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Dn=o.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;async function On(e){return u.available?await u.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function kn(e){return u.available?await u.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var An=4,jn=1024,Mn=new Map,Nn=new Map,Pn=[],Fn=0;Se(()=>{Te()&&Bn()});function In(e,t){return`${t} ${e}`}function Ln(e){if(!Mn.has(e))return;let t=Mn.get(e)??null;return Mn.delete(e),Mn.set(e,t),t}function Rn(e,t){for(Mn.delete(e),Mn.set(e,t);Mn.size>jn;){let e=Mn.keys().next().value;if(e===void 0)break;Mn.delete(e)}}function zn(e){return e.error==null?typeof e.text==`string`&&e.text.length>0?{cache:!0,text:e.text}:{cache:!0,text:null}:{cache:!1,text:null}}function Bn(){if(Te())for(;Fn<An&&Pn.length>0;){let e=0;for(let t=1;t<Pn.length;t++)Pn[t].priority<Pn[e].priority&&(e=t);Vn(Pn.splice(e,1)[0])}}function Vn(e){e.started=!0,Fn+=1,kn(e.path).then(t=>{let n=zn(t);n.cache&&Rn(e.key,n.text),Hn(e,n.text)},()=>Hn(e,null))}function Hn(e,t){if(!e.settled){e.settled=!0,Nn.get(e.key)===e&&Nn.delete(e.key),--Fn,Bn();for(let n of e.waiters)n(t)}}function Y(e){if(e.settled||e.started)return;e.settled=!0,Nn.delete(e.key);let t=Pn.indexOf(e);t>=0&&Pn.splice(t,1)}function Un(e,t,n,r){let i=Ln(e);if(i!==void 0)return r(i),()=>{};let a=Nn.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},Nn.set(e,a),Pn.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),Bn(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&Y(a)},0))}}function Wn(e,t=0,n=0){let r=e?In(e,t):null,[i,a]=(0,W.useState)(null);if((0,W.useEffect)(()=>{if(!r||!e){a(null);return}let t=Ln(r);if(t!==void 0)a({key:r,text:t});else return a(null),Un(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=Ln(r);return o===void 0?null:o}function Gn(e){return Number.isFinite(e)&&e>0?e:0}function Kn(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function qn(e,t){e.volume=t,e.muted=t<=0}function Jn(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=Gn(t);return r>0?Math.min(n,r):n}var X=.05;function Yn(e,t,n,r){let i=Gn(r);return e||t&&i>0&&n>=i-X?`replay`:t?`play`:`pause`}function Xn(e,t,n,r){return Yn(e,t,n,r)}function Zn(e){if(e.byteLength<3)return null;let t=new DataView(e),n=t.getUint8(0);if(n===1){if(e.byteLength<25)return null;let n=t.getInt32(17,!0),r=t.getInt32(21,!0),i=n*r*4;return n<=0||r<=0||e.byteLength<25+i?null:{kind:`frame`,epoch:Number(t.getBigInt64(1,!0)),ptsMs:Number(t.getBigInt64(9,!0)),width:n,height:r,offset:25,byteLength:i}}if(n===2){if(e.byteLength<21)return null;let n=t.getInt32(17,!0);return n<=0||e.byteLength<21+n?null:{kind:`audio`,epoch:Number(t.getBigInt64(1,!0)),ptsMs:Number(t.getBigInt64(9,!0)),byteLength:n,offset:21}}return null}var Qn=`yafm.preview.volume`,$n=`yafm.preview.volume.audible`,er=null,tr=null,nr=new Set;function rr(){return er??=Kn(Oe(Qn,1))}function ir(){if(tr===null){let e=rr(),t=e>0?e:Kn(Oe($n,1));tr=t>0?t:1}return tr}function ar(e){let t=Kn(e),n=t!==rr();if(t>0&&t!==ir()&&(tr=t,Ae($n,t)),n){er=t,Ae(Qn,t);for(let e of nr)e()}}function or(e){return nr.add(e),()=>{nr.delete(e)}}function sr(){return(0,W.useSyncExternalStore)(or,rr,rr)}function cr(){let e=sr();return{volume:e,changeVolume:e=>ar(e),toggleMute:()=>ar(e>0?0:ir())}}function lr(e,t,n){let r=sr(),[i,a]=(0,W.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,W.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{ar(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:ir())}}var ur={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function dr(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var fr=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??ur,this.durationMs=n.durationMs??160,this.level=dr(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=dr(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=dr(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},pr=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new fr(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=Kn(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=Kn(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),qn(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),qn(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),qn(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||qn(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),qn(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function mr(e,t,n,r=!0){let i=(0,W.useRef)(null);i.current??=new pr;let a=i.current;return(0,W.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,W.useEffect)(()=>()=>a.dispose(),[a]),a}function hr({size:e=16,...t}){return(0,q.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,q.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,q.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,q.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function gr({size:e=16,...t}){return(0,q.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,q.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,q.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function _r(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var vr=o.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,Z=o(vr)`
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
`,yr=o.button`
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
`,br=o.div`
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
`,xr=o.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Sr=o.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,Cr=o.button`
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
`,wr=o.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function Tr({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,q.jsxs)(wr,{"data-media-volume":``,onClick:Me,onKeyUp:Me,onPointerUp:Me,children:[(0,q.jsx)(Cr,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,q.jsx)(gr,{size:15}):(0,q.jsx)(hr,{size:15})}),(0,q.jsx)(et,{$fill:rt(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var Er=o.div`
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
`,Dr=o.span`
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
`;function Or({src:e,autoplay:t}){let n=c(),r=(0,W.useRef)(null),i=(0,W.useRef)(!1),[o,s]=(0,W.useState)(!1),[l,u]=(0,W.useState)(!1),[d,f]=(0,W.useState)(0),[p,m]=(0,W.useState)(0),[h,g]=(0,W.useState)(!1),{volume:_,changeVolume:v,toggleMute:b}=cr(),x=mr(r,_,e,!h);(0,W.useEffect)(()=>{i.current=!1,s(!1),u(!1),f(0),m(0),g(!1)},[e]);let S=()=>{let e=r.current;if(!e)return;let t=x.isPausing()?`play`:Yn(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(s(!1),x.pause(e)):(t===`replay`&&(e.currentTime=0,m(0)),s(!0),x.play(e,()=>{r.current===e&&s(!1)}))};return h?(0,q.jsxs)(Er,{children:[(0,q.jsx)(Ar,{"aria-hidden":!0,children:(0,q.jsx)(a,{size:76})}),(0,q.jsx)(Dr,{children:n(`cannot_play_this_format_here`)})]}):(0,q.jsxs)(kr,{onClick:S,onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),children:[(0,q.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;s(!0),x.play(n,()=>{r.current===n&&s(!1)})},onDurationChange:e=>f(Gn(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;x.handleEnded(t),s(!1),m(Gn(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(s(!1),g(!0))},onLoadedMetadata:e=>{f(Gn(e.currentTarget.duration)),m(e.currentTarget.currentTime)},onPause:e=>{x.handlePause(e.currentTarget),s(!1)},onPlay:e=>{x.handlePlay(e.currentTarget),s(!0)},onSeeked:e=>{m(e.currentTarget.currentTime),s(!e.currentTarget.paused&&!x.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||m(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),(0,q.jsx)(Ar,{"aria-hidden":!0,children:(0,q.jsx)(a,{size:76})}),!o&&(0,q.jsx)(yr,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),S()},title:n(`play`),type:`button`,children:(0,q.jsx)(y,{size:28})}),(0,q.jsxs)(br,{$visible:l,onClick:e=>e.stopPropagation(),children:[(0,q.jsxs)(xr,{children:[(0,q.jsx)(`span`,{children:_r(p)}),(0,q.jsx)(`span`,{children:_r(d)})]}),(0,q.jsxs)(Sr,{children:[(0,q.jsx)(et,{$fill:rt(p,0,d),"aria-label":n(`seek`),max:d,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=Jn(Number(e.target.value),Gn(t.duration));t.currentTime=n,m(n)},step:.1,type:`range`,value:Math.min(p,d)}),(0,q.jsx)(Tr,{muteLabel:n(`mute`),onToggleMute:b,onVolumeChange:v,unmuteLabel:n(`unmute`),volume:_,volumeLabel:n(`volume`)})]})]})]})}var kr=o(vr)`
    cursor: pointer;
`,Ar=o.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,jr=.08,Mr=24;function Nr({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=c(),[a,o]=(0,W.useState)(`connecting`),[s,l]=(0,W.useState)(!1),[u,d]=(0,W.useState)(!1),[p,m]=(0,W.useState)(0),[h,g]=(0,W.useState)(0),[_,v]=(0,W.useState)(!1),{volume:b,changeVolume:x,toggleMute:S}=lr(n,r,e),ee=(0,W.useRef)(null),C=(0,W.useRef)(null),w=(0,W.useRef)(null),T=(0,W.useRef)(null),E=(0,W.useRef)(!1),D=(0,W.useRef)(!1),O=(0,W.useRef)(!1),k=(0,W.useRef)(0),ne=(0,W.useRef)(0),re=(0,W.useRef)(r),A=(0,W.useRef)(b),ie=(0,W.useRef)(a),ae=(0,W.useRef)(s),oe=(0,W.useRef)(!1),se=(0,W.useRef)(null),ce=(0,W.useRef)(null),le=(0,W.useRef)([]),ue=(0,W.useRef)(0),de=(0,W.useRef)(null),fe=(0,W.useRef)(!1),j=(0,W.useRef)([]),M=(0,W.useRef)(null),pe=(0,W.useRef)(0),N=(0,W.useRef)(!1),P=(0,W.useRef)(!1),me=(0,W.useRef)(null),F=me.current??=new fr(e=>{let t=ce.current;t&&(t.gain.value=e)},0);re.current=r,A.current=b,ie.current=a,ae.current=s;let I=()=>{j.current=[],M.current=null;let e=le.current;le.current=[];for(let t of e){try{t.stop()}catch{}try{t.disconnect()}catch{}}ue.current=0},he=()=>{let e=se.current;if(!e){try{e=new AudioContext}catch{return null}let t=e.createGain();t.gain.value=F.currentLevel,t.connect(e.destination),se.current=e,ce.current=t}return e.state===`suspended`&&e.resume().catch(()=>void 0),e},L=(e,t)=>{if(!N.current||A.current<=0||e.length===0)return;let n=he(),r=ce.current;if(!n||!r||n.state!==`running`)return;let i=n.createBuffer(2,e.length,48e3);i.getChannelData(0).set(e),i.getChannelData(1).set(t);let a=n.createBufferSource();a.buffer=i,a.connect(r);let o=Math.max(n.currentTime+jr,ue.current);a.start(o),ue.current=o+i.duration,le.current.push(a),a.onended=()=>{le.current=le.current.filter(e=>e!==a)}},ge=e=>{if(!N.current||A.current<=0)return;let t=Math.floor(e.byteLength/4);if(t<=0)return;let n=new DataView(e),r=new Float32Array(t),i=new Float32Array(t);for(let e=0;e<t;e++){let t=e*4;r[e]=n.getInt16(t,!0)/32768,i[e]=n.getInt16(t+2,!0)/32768}L(r,i)},_e=e=>{fe.current=!0,M.current=null;let t=de.current;de.current=null,t&&(t.onmessage=null,t.onerror=null,t.terminate());let n=e?[e,...j.current]:j.current;j.current=[];for(let e of n)ge(e.buffer)},ve=()=>{let e=de.current;if(!e||M.current)return;let t=j.current.shift();if(!t)return;let n=++pe.current,r={id:n,buffer:t.buffer};try{e.postMessage(r,[t.buffer]),M.current={id:n,ptsMs:t.ptsMs}}catch{_e(t)}},ye=e=>{let t=M.current;t&&t.id===e.id&&(M.current=null,L(e.left,e.right),ve())},be=()=>{if(fe.current)return null;if(de.current)return de.current;if(typeof Worker>`u`)return fe.current=!0,null;let e;try{e=new Worker(new URL(`/assets/pcm.worker-B5PFQG7z.js`,``+import.meta.url),{type:`module`})}catch{return fe.current=!0,null}return e.onmessage=e=>ye(e.data),e.onerror=()=>_e(),de.current=e,e},xe=(e,t)=>{if(!N.current||A.current<=0)return;if(!be()){ge(e);return}let n=j.current;n.length>=Mr&&n.shift(),n.push({buffer:e,ptsMs:t}),ve()},Ce=e=>{let t=w.current;if(t&&t.readyState===WebSocket.OPEN)try{t.send(JSON.stringify(e))}catch{}},we=()=>{P.current&&(P.current=!1,N.current=!1,Ce({type:`pause`}),I(),F.snap(A.current))};(0,W.useLayoutEffect)(()=>{if(!P.current){if(!s)F.snap(b),b<=0&&I();else if(b<=0){if(F.currentLevel<=0){I();return}F.fadeTo(0,{onComplete:()=>{!P.current&&A.current<=0&&I()}})}else he(),F.fadeTo(b)}},[b]),(0,W.useEffect)(()=>Se(e=>{if(e)oe.current&&(oe.current=!1,ie.current!==`ready`||O.current||(P.current=!1,F.snap(0),N.current=!0,A.current>0&&he(),Ce({type:`play`}),l(!0),A.current>0&&F.fadeTo(A.current)));else{if(P.current){P.current=!1,Ce({type:`pause`}),I(),F.cancel(),F.snap(A.current),l(!1);return}if(!ae.current)return;oe.current=!0,N.current=!1,F.cancel(),Ce({type:`pause`}),I(),F.snap(A.current),l(!1)}}),[]),(0,W.useEffect)(()=>()=>{P.current=!1,F.cancel();let e=de.current;de.current=null,j.current=[],M.current=null,e&&(e.onmessage=null,e.onerror=null,e.terminate())},[]),(0,W.useEffect)(()=>{let t=!0;o(`connecting`),l(!1),d(!1),m(0),g(0),v(!1),E.current=!1,D.current=!1,O.current=!1,k.current=0,ne.current=0,T.current=null,P.current=!1,N.current=!1,F.cancel(),F.snap(0),I();let n=()=>w.current,r=ee.current?.getBoundingClientRect(),i=Math.max(64,Math.min(640,Math.round(r?.width||320))),a=Math.max(48,Math.min(640,Math.round(r?.height||210))),s=()=>{if(!t||D.current)return;D.current=!0,P.current=!1,N.current=!1,F.cancel(),l(!1),o(`error`),I(),F.snap(0);let e=w.current;if(w.current=null,e)try{e.close()}catch{}},c=0,u=null,f=null,p=()=>{c=0;let e=u;if(u=null,!t||!e||e.epoch!==k.current)return;let n=C.current;if(!n)return;let{width:r,height:i}=e;(n.width!==r||n.height!==i)&&(n.width=r,n.height=i,T.current=new ImageData(r,i));let a=T.current??=new ImageData(r,i);a.data.set(new Uint8Array(e.buffer,e.offset,e.byteLength)),f??=n.getContext(`2d`),f?.putImageData(a,0,0),E.current||(E.current=!0,v(!0)),O.current||g(e.ptsMs/1e3)},h=e=>{let t=Zn(e);t&&t.epoch===k.current&&(t.kind===`frame`?(u={...t,buffer:e},c===0&&(c=requestAnimationFrame(p))):xe(e.slice(t.offset,t.offset+t.byteLength),t.ptsMs))},_=e=>{let t;try{t=JSON.parse(e)}catch{return}switch(t.type){case`ready`:{let e=typeof t.width==`number`?t.width:0,n=typeof t.height==`number`?t.height:0,r=C.current;r&&e>0&&n>0&&(r.width=e,r.height=n,T.current=new ImageData(e,n));let i=Gn(t.duration??0);ne.current=i,m(i),o(`ready`),re.current&&Te()&&(O.current=!1,P.current=!1,F.snap(0),N.current=!0,A.current>0&&he(),Ce({type:`play`}),l(!0),A.current>0&&F.fadeTo(A.current));break}case`end`:if(typeof t.epoch==`number`&&t.epoch!==k.current)break;O.current=!0,P.current=!1,N.current=!1,F.cancel(),c!==0&&(cancelAnimationFrame(c),c=0),u=null,l(!1),g(ne.current),I(),F.snap(A.current);break;case`error`:s()}};return(async()=>{let n=await te();if(!t)return;if(!n){s();return}let r;try{r=new WebSocket(`${n}/video?path=${encodeURIComponent(e)}&width=${i}&height=${a}`)}catch{s();return}r.binaryType=`arraybuffer`,w.current=r,r.onmessage=e=>{t&&(typeof e.data==`string`?_(e.data):e.data instanceof ArrayBuffer&&h(e.data))},r.onerror=()=>s(),r.onclose=()=>s()})(),()=>{t=!1,P.current=!1,N.current=!1,F.cancel(),c!==0&&(cancelAnimationFrame(c),c=0),u=null;let e=n();if(w.current=null,e){if(e.readyState===WebSocket.OPEN)try{e.send(JSON.stringify({type:`close`}))}catch{}try{e.close()}catch{}}I(),F.snap(0);let r=se.current;se.current=null,ce.current=null,r&&r.close().catch(()=>void 0)}},[e]);let R=()=>{if(a===`ready`){if(P.current)P.current=!1,N.current=!0,l(!0),A.current>0&&he(),F.fadeTo(A.current);else if(s&&!O.current)l(!1),P.current=!0,F.currentLevel>0?F.fadeTo(0,{onComplete:we}):we();else{if(O.current){O.current=!1;let e=++k.current;g(0),I(),Ce({type:`seek`,t:0,epoch:e})}P.current=!1,F.snap(0),N.current=!0,A.current>0&&he(),Ce({type:`play`}),l(!0),A.current>0&&F.fadeTo(A.current)}}},Ee=e=>{if(a!==`ready`)return;let t=Jn(e,ne.current),n=++k.current;O.current=!1,g(t),I(),N.current=s&&!P.current,Ce({type:`seek`,t,epoch:n})};return a===`error`?(0,q.jsxs)(Er,{children:[t?(0,q.jsx)(`img`,{alt:``,src:t}):(0,q.jsx)(f,{size:64}),(0,q.jsx)(Dr,{children:i(`cannot_play_this_format_here`)})]}):(0,q.jsxs)(Z,{onClick:R,onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),ref:ee,children:[!_&&(t?(0,q.jsx)(Er,{children:(0,q.jsx)(`img`,{alt:``,src:t})}):(0,q.jsx)(f,{size:64})),(0,q.jsx)(`canvas`,{ref:C}),a===`ready`&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(yr,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),R()},title:i(`play`),type:`button`,children:(0,q.jsx)(y,{size:28})}),(0,q.jsxs)(br,{$visible:u,onClick:e=>e.stopPropagation(),children:[(0,q.jsxs)(xr,{children:[(0,q.jsx)(`span`,{children:_r(h)}),(0,q.jsx)(`span`,{children:_r(p)})]}),(0,q.jsxs)(Sr,{children:[(0,q.jsx)(et,{$fill:rt(h,0,p||0),"aria-label":i(`seek`),max:p||0,min:0,onChange:e=>Ee(Number(e.target.value)),step:.1,type:`range`,value:Math.min(h,p||0)}),(0,q.jsx)(Tr,{muteLabel:i(`mute`),onToggleMute:S,onVolumeChange:x,unmuteLabel:i(`unmute`),volume:b,volumeLabel:i(`volume`)})]})]})]})]})}var Pr=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Fr=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Ir=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function Lr({info:e,width:t,onWidth:n,onWidthCommit:i,open:a=!0,platform:o,videoAudio:s,videoAutoplay:l,selectionNote:u,emptyNote:d}){let p=c(),m=(0,W.useSyncExternalStore)(k,O,O)?.previewAudioAutoplay??!1,[h,g]=(0,W.useState)(null),[_,v]=(0,W.useState)(!1),b=o===`windows`,[x,C]=(0,W.useState)(!1),[w,T]=(0,W.useState)(!1),[E,D]=(0,W.useState)(0),[te,ae]=(0,W.useState)(0),[se,ce]=(0,W.useState)(null),[le,ue]=(0,W.useState)(!1),de=(0,W.useRef)(null),fe=(0,W.useRef)(null),j=(0,W.useRef)(null),M=(0,W.useRef)(null),pe=(0,W.useRef)(n);pe.current=n;let N=(0,W.useRef)(i);N.current=i;let[P,me]=(0,W.useState)(()=>{let e=Oe(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,W.useEffect)(()=>()=>{j.current?.frame&&cancelAnimationFrame(j.current.frame),M.current?.frame&&cancelAnimationFrame(M.current.frame),j.current=null,M.current=null},[]);let F=a?e?.path??null:null,I=ne(F),L=F?he(F)?I:F:null,ge=e?Rr(e.name):``,_e=!!e&&!e.isDirectory&&Pr.has(ge),ve=!!e&&!e.isDirectory&&Fr.has(ge),ye=!!e&&!e.isDirectory&&Ir.has(ge),be=!!e&&!e.isDirectory&&ge===`pdf`,xe=!!e&&!e.isDirectory&&!_e&&!ve&&!ye&&!be,Se=se?.path===L?se.preview:null,Ce=Se?.text!=null,we=oe(_e?L:null,512,e?.modified??0),Te=oe(ye?L:null,1024,e?.modified??0),R=re(_e||ve?L:null,e?.modified??0,ge),Ee=A(be?L:null,e?.modified??0),De=ie(!_e&&!ve&&!ye&&!be&&!Ce?L:null,e?.isDirectory??!1,!0),ke=Math.max(40,Math.min(P-56,160)),{volume:je,changeVolume:Me,toggleMute:Ne}=lr(s,l,R),Pe=mr(de,je,R,!!(_e&&R&&!_&&h!==R));if((0,W.useEffect)(()=>{g(null),v(!1),C(!1),T(!1),D(0),ae(0)},[R]),(0,W.useEffect)(()=>{g(null),v(!1),ue(!1)},[F,s,o]),(0,W.useEffect)(()=>{if(!L||!xe){ce(null);return}let e=!0;return ce(null),On(L).then(t=>{e&&ce({path:L,preview:t})},()=>{e&&ce({path:L,preview:{text:null,truncated:!1,error:p(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[L,xe]),!e&&!d)return null;let Fe=()=>{n(320),i?.(320)},Ie=e=>{let n=fe.current?.getBoundingClientRect().width??t;j.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Le=e=>{let t=j.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,pe.current(t.latest))})))},Re=e=>{let t=j.current;j.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,pe.current(t.latest)),t.moved&&N.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},ze=e=>{M.current={y:e.clientY,height:P,latest:P,applied:P,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Be=e=>{let t=M.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,me(t.latest))})))},Ve=e=>{let t=M.current;M.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,me(t.latest)),t.moved&&Ae(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,q.jsxs)(zr,{$open:a,children:[a&&(0,q.jsx)(Br,{onPointerDown:Ie,onPointerMove:Le,onPointerUp:Re,onDoubleClick:Fe,title:p(`drag_to_resize_double_click_to_reset`)}),(0,q.jsx)(Vr,{$open:a,ref:fe,style:{width:a?t:0},children:(0,q.jsxs)(Hr,{children:[(0,q.jsx)(r,{size:56}),(0,q.jsx)(`span`,{children:d})]})})]});let He=()=>{let e=de.current;if(!e)return;let t=Pe.isPausing()?`play`:Xn(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(C(!1),Pe.pause(e)):(t===`replay`&&(e.currentTime=0,ae(0)),C(!0),Pe.play(e,()=>{de.current===e&&C(!1)}))};return(0,q.jsxs)(zr,{$open:a,children:[a&&(0,q.jsx)(Br,{onPointerDown:Ie,onPointerMove:Le,onPointerUp:Re,onDoubleClick:Fe,title:p(`drag_to_resize_double_click_to_reset`)}),(0,q.jsxs)(Vr,{$open:a,ref:fe,style:{width:a?t:0},children:[(0,q.jsx)(Ur,{style:{height:P},children:_e?R?_?we?(0,q.jsx)(`img`,{alt:``,src:we}):(0,q.jsx)(f,{size:64}):h===R?(0,q.jsx)(Nr,{path:L,poster:we,videoAudio:s,videoAutoplay:l},R):(0,q.jsxs)(Z,{onPointerEnter:()=>T(!0),onPointerLeave:()=>T(!1),children:[(0,q.jsx)(`video`,{autoPlay:l,controls:!1,onClick:He,onDurationChange:e=>D(Gn(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Pe.handleEnded(t),C(!1),ae(Gn(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Pe.handleEnded(e.currentTarget),C(!1),b?g(R):v(!0))},onLoadedMetadata:e=>{D(Gn(e.currentTarget.duration)),ae(e.currentTarget.currentTime)},onPause:e=>{Pe.handlePause(e.currentTarget),C(!1)},onPlay:e=>{Pe.handlePlay(e.currentTarget),C(!0)},onSeeked:e=>{ae(e.currentTarget.currentTime),C(!e.currentTarget.paused&&!Pe.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||ae(e.currentTarget.currentTime)},playsInline:!0,poster:we??void 0,preload:`metadata`,ref:de,src:R},R),(0,q.jsx)(yr,{$play:!0,$visible:!x,onClick:He,title:p(`play`),type:`button`,children:(0,q.jsx)(y,{size:28})}),(0,q.jsxs)(br,{$visible:w,onClick:e=>e.stopPropagation(),children:[(0,q.jsxs)(xr,{children:[(0,q.jsx)(`span`,{children:_r(te)}),(0,q.jsx)(`span`,{children:_r(E)})]}),(0,q.jsxs)(Sr,{children:[(0,q.jsx)(et,{$fill:rt(te,0,E||0),"aria-label":p(`seek`),max:E||0,min:0,onChange:e=>{let t=de.current;if(!t)return;let n=Jn(Number(e.target.value),Gn(t.duration));t.currentTime=n,ae(n)},step:.1,type:`range`,value:Math.min(te,E||0)}),(0,q.jsx)(Tr,{muteLabel:p(`mute`),onToggleMute:Ne,onVolumeChange:Me,unmuteLabel:p(`unmute`),volume:je,volumeLabel:p(`volume`)})]})]})]}):we?(0,q.jsx)(`img`,{alt:``,src:we}):(0,q.jsx)(f,{size:64}):ve?R?(0,q.jsx)(Or,{autoplay:m,src:R}):(0,q.jsx)(f,{size:64}):ye&&Te?(0,q.jsx)(Wr,{children:(0,q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:Te})}):be&&Ee&&!le?(0,q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ue(!0),src:Ee}):be?(0,q.jsx)(f,{size:64}):xe&&Se?.text!=null?(0,q.jsxs)(Kr,{children:[(0,q.jsx)(Q,{children:Se.text}),Se.truncated&&(0,q.jsx)(qr,{children:p(`showing_the_first_256_kb`)})]}):De?(0,q.jsx)(`img`,{alt:``,height:ke,src:De,width:ke}):e.isDirectory?(0,q.jsx)(r,{size:ke}):(0,q.jsx)(S,{name:ee(e.name),size:ke})}),(0,q.jsx)(Gr,{onDoubleClick:()=>{me(210),Ae(`yafm.preview.media.height`,210)},onPointerDown:ze,onPointerMove:Be,onPointerUp:Ve,title:p(`drag_to_resize_double_click_to_reset`)}),(0,q.jsxs)(Jr,{children:[(0,q.jsx)(Yr,{title:e.path,children:e.name}),u&&(0,q.jsx)(Xr,{children:u}),(0,q.jsx)(Zr,{children:e.fields.map(e=>(0,q.jsxs)(Qr,{children:[(0,q.jsx)($r,{children:e.label}),(0,q.jsx)(ei,{title:e.value,children:e.time===void 0?e.value:(0,q.jsx)(Ut,{value:e.time})})]},e.label))})]})]})]})}function Rr(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var zr=o.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Br=o.div`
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
`,Vr=o.aside`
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
`,Hr=o.div`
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
`,Ur=o.div`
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
`,Wr=o.div`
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
`,Gr=o.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Kr=o.div`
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
`,Q=o.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,qr=o.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Jr=o.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Yr=o.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Xr=o.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Zr=o.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Qr=o.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,$r=o.span`
    color: var(--text-muted);
`,ei=o.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,ti=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig.dockerfile.makefile.cmake.srt.vtt.nfo.tex.bib.rst.adoc.diff.patch`.split(`.`));function ni(e){let t=e.lastIndexOf(`.`);return t<=0||t===e.length-1||ti.has(e.slice(t+1).toLowerCase())}function ri(e,t=6,n=96){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=[];for(let e of r){if(i.length>=t)break;let r=e.replace(/\t/g,`    `).trimEnd();(i.length!==0||r.trim().length!==0)&&i.push(r.length>n?`${r.slice(0,n)}…`:r)}for(;i.length>0&&i[i.length-1].trim().length===0;)i.pop();return i.join(`
`)}var ii=`application/x-yafm-paths`,ai=[ii,`text/uri-list`];function oi(e){return e?.types.some(e=>ai.includes(e.toLowerCase()))??!1}function si(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(ii);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(li).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var ci=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function li(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return ci?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function ui(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function di(e,t,n=!0){e.dataTransfer.setData(ii,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(ui).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function fi({items:n,clipboardItems:r,clipboardMove:i,visible:a,position:o,currentDirectory:s,onPosition:l,onPositionCommit:u,onAdd:f,onRemove:p,onClear:m,onClose:h,onCopyToClipboard:g,onTransfer:_}){let v=c(),[y,b]=(0,W.useState)(()=>new Set),[x,S]=(0,W.useState)(!1),ee=(0,W.useRef)(null),C=(0,W.useRef)(0),w=(0,W.useRef)(null),T=(0,W.useMemo)(()=>n.filter(e=>y.has(e.path)),[n,y]),E=(0,W.useMemo)(()=>r.filter(e=>y.has(e.path)),[r,y]),D=(0,W.useRef)(null);if((0,W.useEffect)(()=>{if(!a)return;let e=(e,t)=>{let n=D.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&oi(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=si(t);n.length!==0&&(t.preventDefault(),f(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[a,f]),(0,W.useEffect)(()=>()=>{C.current!==0&&cancelAnimationFrame(C.current),C.current=0,w.current=null},[]),!a)return null;let te=new Set([...n,...r].map(e=>e.path)),O=te.size>0&&[...te].every(e=>y.has(e)),k=te.size,ne=e=>{b(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},re=()=>{b(O?new Set:te)},A=e=>{ee.current={x:e.clientX,y:e.clientY,left:o.x,top:o.y},e.currentTarget.setPointerCapture(e.pointerId),S(!0)},ie=e=>{let t=ee.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));w.current={x:n,y:r},C.current===0&&(C.current=requestAnimationFrame(()=>{C.current=0,w.current&&l(w.current)}))},ae=e=>{if(ee.current){if(ee.current=null,C.current!==0&&(cancelAnimationFrame(C.current),C.current=0),w.current){let e=w.current;w.current=null,l(e),u?.(e)}S(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},oe=()=>{let e=T.map(e=>e.path);e.length!==0&&(p(e),b(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},se=()=>{let e=T.map(e=>e.path);e.length!==0&&g(e)},ce=()=>{let e=new Map;for(let t of T)e.set(t.path,!0);for(let t of E)e.has(t.path)||e.set(t.path,i);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&_(t,s,!0),n.length>0&&_(n,s,!1),b(new Set)},le=(t,n)=>{let r=y.has(t.path);return(0,q.jsxs)(Ci,{$checked:r,draggable:!0,onClick:()=>ne(t.path),onDragStart:e=>{di(e,r&&y.size>0?[...new Set([...T,...E].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,q.jsx)(wi,{$checked:r,onClick:e=>{e.stopPropagation(),ne(t.path)},type:`button`,children:r&&(0,q.jsx)(e,{size:8})}),(0,q.jsx)(Ge,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,q.jsxs)(Ti,{children:[(0,q.jsx)(Ei,{children:t.name}),(0,q.jsx)(Di,{children:ve(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},ue=e=>{oi(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,q.jsxs)(pi,{$dragging:x,"data-tray":`true`,ref:D,style:{left:o.x,top:o.y},onDragEnter:ue,onDragOver:ue,onDrop:e=>{let{paths:t}=si(e);t.length>0&&(e.preventDefault(),f(t))},children:[(0,q.jsxs)(mi,{onPointerDown:A,onPointerMove:ie,onPointerUp:ae,children:[(0,q.jsxs)(hi,{children:[(0,q.jsx)(d,{size:12}),v(`tray`),(0,q.jsx)(Ft,{filled:!0,padding:`0 5px`,tone:`count`,children:k})]}),(0,q.jsxs)(gi,{onPointerDown:e=>e.stopPropagation(),children:[(0,q.jsx)(_i,{onClick:re,title:v(O?`select_none`:`select_all`),type:`button`,children:v(O?`none`:`all`)}),(0,q.jsx)(_i,{onClick:m,title:v(`remove_everything_from_the_tray`),type:`button`,children:v(`clear`)}),(0,q.jsx)(vi,{onClick:h,title:v(`hide_the_tray`),type:`button`,children:(0,q.jsx)(t,{size:10})})]})]}),(0,q.jsxs)(yi,{children:[(0,q.jsxs)(xi,{children:[v(`in_this_app`),(0,q.jsx)(Ft,{filled:!0,padding:`0 5px`,tone:`count`,children:n.length})]}),n.length===0&&(0,q.jsx)(bi,{children:v(`drag_files_or_folders_here`)}),n.map(e=>le(e,!0)),r.length>0&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(xi,{$clipboard:!0,children:[v(`clipboard`),(0,q.jsx)(Ft,{filled:!0,padding:`0 5px`,tone:`count`,children:r.length}),i&&(0,q.jsx)(Si,{children:v(`cut`)})]}),r.map(e=>le(e,i))]})]}),(0,q.jsxs)(Oi,{children:[(0,q.jsx)($,{$plain:!0,disabled:T.length===0,onClick:se,title:v(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:v(`to_clipboard`)}),(0,q.jsx)($,{disabled:y.size===0||!s,onClick:ce,type:`button`,children:v(`move_here`)}),(0,q.jsx)($,{$danger:!0,disabled:T.length===0,onClick:oe,type:`button`,children:v(`remove`)})]})]})}var pi=o.div`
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
`,mi=o.div`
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
`,hi=o.span`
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
`,gi=o.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,_i=o.button`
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
`,vi=o.button`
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
`,yi=o.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,bi=o.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,xi=o.div`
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
`,Si=o.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Ci=o.div`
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
`,wi=o.button`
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
`,Ti=o.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Ei=o.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Di=o.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Oi=o.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,$=o.button`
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
`,ki=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Ai(e,t){return ke(e,t)}function ji(e,t){return!!e&&(t===`modified`||t===`created`)}function Mi(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function Ni(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:ki.compare(String(t),String(r));return i?-a:a}function Pi(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function Fi(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function Ii(e){return{labels:e.labels,fields:Fi(e)}}function Li(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function Ri(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!Ai(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(ji(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=Mi(t,o,n.sort));s.sort((t,r)=>Ni(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function zi(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!Ai(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(ji(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=Mi(t,r,i.sort)}for(let e of l)d[e]=Mi(t,e,i.sort);l.sort((e,t)=>Ni(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];Ni(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function Bi(e,t){return e.isDirectory?ze(t,e.fullPath,e.name):e.name}function Vi(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return Hi(a,e,0,e.length,t,n,r,i),a}function Hi(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?ze(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Ue(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function Ui(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=Bi(e[r],t);return n}function Wi(e,t,n,r,i){for(let a=n;a<r;a++)e.push(Bi(t[a],i))}var Gi=8e3,Ki=null,qi=!1,Ji=1,Yi=new Map;function Xi(){return!qi&&typeof Worker<`u`}function Zi(){qi=!0;let e=Ki;if(Ki=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...Yi.values()];Yi.clear();for(let e of t)e.onFailed()}function Qi(){if(Ki)return Ki;if(qi||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-C9flG6rK.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=Yi.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(Yi.delete(t.client),n.onFailed()))},e.onerror=()=>Zi(),e.onmessageerror=()=>Zi(),Ki=e,e}catch{return qi=!0,null}}function $i(e,t){if(!Qi())return null;let n=Ji++;Yi.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{Ki?.postMessage(e)}catch{Zi()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,Yi.delete(n),Ki)){let e={type:`dispose`,client:n};try{Ki.postMessage(e)}catch{}}}}}var ea=200,ta=3e3,na=new Set,ra={},ia=`yafm.columnWidths`,aa=64,oa=720,sa=160,ca=30;function la(e,t){return`${e} ${t}`}function ua(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function da(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=ua(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function fa({listing:t,loading:n,error:r,find:i=De,view:a,showImages:o,imageStripHeight:s=190,onImageStripHeight:l,onSort:u,onSetTags:d,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:h,showCheckboxes:g=!0,openOnSingleClick:_=!1,shortcuts:v=w(),enableShortcuts:y=!0,refreshToken:x=0,onRefresh:S,onRename:ee,onClipboardChanged:te,cutPaths:O=na,onTransfer:k,onAddToTray:ne,platform:re,onAddFavorite:A,onRemoveFavorite:ie,favoritePaths:ae,onExtractArchive:oe,onOpenAsArchive:se,onAddToStartMenu:he,onPaste:L,confirmDelete:_e=!1,previewVideoAudio:ve=!1,previewVideoAutoplay:xe=!0,showDetails:Se=!0,onPreviewInfo:we,onActivate:Te,groupOf:ke,onGridScroll:Me,gridFooter:ze,allowBackgroundMenu:He=!0,readOnly:Ge=!1,onSelectionChange:qe,onSelectionCountChange:Je,selectionMenuRequest:Ye,selectionMenuId:Xe,singleSelect:z=!1,pendingRename:Ze=null,pendingRenameToken:Qe=0,selectMatchesToken:$e=0,selectRequest:et=null,onLoadMore:tt,onLoadRest:nt,onEnsureComplete:rt,busyPaths:B=ra}){let V=c(),ct=Ke(),dt=(0,W.useRef)(null),ft=(0,W.useRef)(null),pt=(0,W.useRef)(null),_t=(0,W.useRef)(0),vt=(0,W.useRef)(null),H=(0,W.useRef)(null),yt=(0,W.useRef)(0),bt=(0,W.useRef)(null),[St,wt]=(0,W.useState)(()=>({top:0,height:640,path:t?.path??``})),Ot=(0,W.useCallback)(()=>{yt.current!==0&&(cancelAnimationFrame(yt.current),yt.current=0),bt.current=null},[]),U=(0,W.useRef)(null),At=(0,W.useRef)(t?.path??``);At.current=t?.path??``;let Mt=(0,W.useRef)(!1),Nt=(0,W.useRef)(!1),Pt=(0,W.useRef)(null),Ft=(0,W.useRef)(null),[It,Lt]=(0,W.useState)(null),zt=kt(s,l),[Bt,Vt]=(0,W.useState)(ea),[G,K]=(0,W.useState)(()=>new Set),[Ht,Ut]=(0,W.useState)(()=>je(ia)??{}),Wt=(0,W.useRef)(G),Gt=(0,W.useRef)([]);Wt.current=G,(0,W.useEffect)(()=>qe?.([...G]),[G,qe]),(0,W.useEffect)(()=>Je?.(G.size),[G,Je]),(0,W.useEffect)(()=>{let e=Ye;if(!e||e.token===Jt.current)return;Jt.current=e.token;let t=[...Wt.current].filter(e=>!Rt(B,e));t.length!==0&&(qt({x:e.x,y:e.y,paths:t,background:!1}),pe().then(pn,()=>pn(!1)))},[B,Ye]);let[Kt,qt]=(0,W.useState)(null),Jt=(0,W.useRef)(0),[Yt,Zt]=(0,W.useState)(null),[Qt,$t]=(0,W.useState)(null),[J,en]=(0,W.useState)(null),[tn,nn]=(0,W.useState)(null),rn=(0,W.useRef)(tn);rn.current=tn;let an=(0,W.useRef)(0),on=(0,W.useRef)(Te);on.current=Te;let[sn,ln]=(0,W.useState)(()=>{let e=Oe(`yafm.preview.width`,320);return e>=220?e:320}),un=(0,W.useCallback)(e=>{ln(e)},[]),dn=(0,W.useCallback)(e=>{Ae(`yafm.preview.width`,e)},[]),[fn,pn]=(0,W.useState)(!1),mn=(0,W.useCallback)((e,t)=>{let n=[...Wt.current];n.length!==0&&(qt({x:e,y:t,paths:n,background:!1}),pe().then(pn,()=>pn(!1)))},[]);(0,W.useEffect)(()=>{if(Xe)return Pe(Xe,G.size>0?mn:null),()=>Pe(Xe,null)},[Xe,G,mn]),(0,W.useEffect)(()=>{K(new Set),nn(null),qt(null),U.current=null},[t?.path]),(0,W.useEffect)(()=>{K(new Set),nn(null),U.current=null},[x]);let hn=i.query.length>0,_n=(0,W.useMemo)(()=>at.filter(e=>a.columns?.includes(e.id)),[a.columns]),vn=a.columns?.includes(`linkTarget`)??!1,yn=(0,W.useCallback)(e=>Math.min(oa,Math.max(aa,Ht[e.id]??e.width)),[Ht]),bn=(0,W.useMemo)(()=>`minmax(160px, 1fr) ${_n.map(e=>`${yn(e)}px`).join(` `)}`.trim(),[_n,yn]),xn=(0,W.useRef)(null),Sn=(0,W.useRef)(null),Cn=()=>Math.floor(Sn.current?.getBoundingClientRect().width??sa),wn=e=>{let t=_n[0];t&&(e.preventDefault(),e.stopPropagation(),xn.current={left:{id:t.id,start:yn(t)},startX:e.clientX,nameStart:Cn()})},Tn=(e,t)=>{let n=_n[t],r=_n[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),xn.current={left:{id:n.id,start:yn(n)},right:{id:r.id,start:yn(r)},startX:e.clientX,nameStart:0})},En=e=>Ut(t=>{let n={...t};return delete n[e],Ee(ia,n),n});(0,W.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=xn.current;if(!n)return;let r=t-n.startX;Ut(e=>{if(!n.right){let t=Math.max(0,n.nameStart-sa),i=Math.min(Math.min(oa,n.left.start+t),Math.max(aa,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(oa,Math.max(aa,n.left.start+r)),a=Math.min(Math.min(oa,t-aa),Math.max(Math.max(aa,t-oa),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{xn.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{xn.current&&(e!==0&&(cancelAnimationFrame(e),n()),xn.current=null,Ut(e=>(Ee(ia,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,W.useEffect)(()=>{let e=()=>Ut(()=>(Ee(ia,{}),{}));return window.addEventListener(st,e),()=>window.removeEventListener(st,e)},[]);let Dn=(0,W.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),On=i?.mode??`dim`,kn=(0,W.useDeferredValue)(Dn),An=(0,W.useMemo)(()=>({searching:hn,query:kn,mode:On,sort:a.sort,descending:a.sortDescending,ordered:t?.ordered??!1}),[hn,kn,On,a.sort,a.sortDescending,t?.ordered]),jn=(0,W.useMemo)(()=>Pi(An),[An]),[Mn,Nn]=(0,W.useState)(!1),[Pn,Fn]=(0,W.useState)(null),In=(0,W.useRef)(null),Ln=(0,W.useRef)(0),Rn=(0,W.useRef)(``),zn=(0,W.useRef)(null),Bn=(0,W.useRef)(0),Vn=(0,W.useRef)(null),Hn=(t?.entries.length??0)>8e3&&!Mn&&Xi(),Y=(0,W.useMemo)(()=>{if(!t)return null;let e=a.sort===`type`,n=[t.path,t.signature,t.tags,t.folderSizes,t.counts,ct,V],r=Vn.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=t.entries.length&&(r.entries.length===0||r.entries[0]===t.entries[0]&&r.entries[r.entries.length-1]===t.entries[r.entries.length-1]);if(r&&o&&(!e||r.types))return t.entries.length>r.entries.length&&Hi(r.data,t.entries,r.entries.length,t.entries.length,t,ct,V,r.types),r.entries=t.entries,{data:r.data,generation:r.generation,count:t.entries.length,types:r.types};let s=e||(r?.types??!1),c=Vi(t.entries,t,ct,V,s),l=++Bn.current;return Vn.current={shape:n,entries:t.entries,data:c,generation:l,types:s},{data:c,generation:l,count:t.entries.length,types:s}},[t?.entries,t?.path,t?.signature,t?.tags,t?.folderSizes,t?.counts,a.sort===`type`,ct,V]),Un=(0,W.useRef)(Y);Un.current=Y,(0,W.useEffect)(()=>{if(!Hn||In.current)return;let e=$i(e=>{e.generation===Un.current?.generation&&e.request===Ln.current&&Fn({...e,specKey:Rn.current})},()=>Nn(!0));e?(In.current=e,zn.current=null,Fn(null)):Nn(!0)},[Hn]),(0,W.useEffect)(()=>{let e=In.current;if(!Hn||!e||!Y)return;let t=zn.current;!t||t.generation!==Y.generation?(e.snapshot(Y.generation,Ii(Y.data)),zn.current={generation:Y.generation,length:Y.count}):t.length<Y.count?(e.append(Y.generation,Li(Y.data,t.length,Y.count)),zn.current={generation:Y.generation,length:Y.count}):t.length>Y.count&&(e.snapshot(Y.generation,Ii(Y.data)),zn.current={generation:Y.generation,length:Y.count})},[Hn,Y?.generation,Y?.count]),(0,W.useEffect)(()=>{let e=In.current;if(!Hn||!e||!Y)return;let t=++Ln.current;Rn.current=jn,e.query(Y.generation,t,An)},[Hn,Y?.generation,Y?.count,An,jn]),(0,W.useEffect)(()=>()=>{In.current?.dispose(),In.current=null,zn.current=null},[]);let Wn=(0,W.useRef)(null),Gn=(0,W.useMemo)(()=>{if(!Y||Hn)return null;let e=Wn.current,t=Y.data;if(e&&e.generation===Y.generation&&e.specKey===jn&&e.matched.length<=Y.count){if(e.matched.length<Y.count){let n=zi(t.labels,t,e,e.matched.length,An);return Wn.current={generation:Y.generation,specKey:jn,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=Ri(t.labels,t,An);return Wn.current={generation:Y.generation,specKey:jn,order:n.order,matched:n.matched},n},[Y,Hn,An,jn]),Kn=Hn&&!(Pn&&Y&&Pn.generation===Y.generation&&Pn.specKey===jn&&Pn.matched.length===Y.count),qn=(0,W.useRef)(null),Jn=(0,W.useRef)(!1),X=(0,W.useMemo)(()=>{if(!t||!Y)return Jn.current=!1,[];let e=Pn,n=Hn&&e!==null&&e.generation===Y.generation&&e.specKey===jn&&e.matched.length===Y.count,r=[t.path,t.signature,t.tags,t.git,t.repositories,ct,O,An.searching,An.query],i=qn.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(Hn&&!n){let e=i!==null&&a&&i.path===t.path&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries===t.entries||i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]);return Jn.current=!e,e&&i?i.rows:[]}let o=Hn?e===null?null:{order:e.order,matched:e.matched}:Gn;if(!o)return Jn.current=!1,[];Jn.current=!1;let s=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=t.repositories?new Set(t.repositories):null,l=(e,n)=>{let r=e.isDirectory?Ve(ct,e.fullPath):void 0,i=r?.name||e.name;return{key:la(t.path,n),entry:e,place:r,label:i,ranges:An.searching&&o.matched[n]===1?Ne(i,An.query):null,tags:t.tags[e.name]??[],git:s?.get(e.name.toLowerCase())??null,repository:e.isDirectory&&(c?.has(e.name)??!1),cut:O.has(e.fullPath)}},u=i!==null&&a&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(t.entries.length),f=[];for(let e=0;e<o.order.length;e++){let n=o.order[e],r=t.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return qn.current={shape:r,entries:t.entries,path:t.path,byIndex:d,rows:f},f},[t?.entries,t?.tags,t?.path,t?.signature,t?.git,t?.repositories,ct,O,An,jn,Y,Hn,Pn,Gn]),Yn=Jn.current,Xn=n&&!t||Yn;Gt.current=X,(0,W.useEffect)(()=>{$e!==0&&K(new Set(Gt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[$e]);let Zn=Math.max(40,a.iconSize+20),Qn=(tt!==void 0||nt!==void 0)&&!hn,$n=t?.total,er=typeof $n==`number`&&Number.isFinite($n)?Math.max(0,Math.floor($n)):0,tr=Qn?Math.max(X.length,er):X.length,nr=t?.path??``,rr=St.path===nr?St.top:0,ir=Math.max(0,tr*Zn+ca-Math.max(1,St.height)),ar=da(rr,St.height,Zn,tr,X.length,ca),or=ar.start,sr=ar.end,cr=ar.loadedEnd,lr=(0,W.useMemo)(()=>X.slice(Math.min(or,X.length),cr),[X,or,cr]),ur=ar.pending;(0,W.useEffect)(()=>{Kn||X.length===0||tr<=X.length||(or>=X.length?nt?nt():tt?.():sr>=X.length&&tt?.())},[tt,nt,X.length,tr,or,sr,Kn]),(0,W.useEffect)(()=>{Ot();let e=H.current;if(!e||a.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),wt({top:0,height:e.clientHeight,path:At.current});let t=()=>wt(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode,Ot]),(0,W.useLayoutEffect)(()=>{let e=St.path!==nr,t=e?0:Math.min(Math.max(0,St.top),ir);(e||t!==St.top)&&(Ot(),wt(e=>{let t=e.path===nr?Math.min(Math.max(0,e.top),ir):0;return e.path===nr&&e.top===t?e:{...e,top:t,path:nr}}));let n=H.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>ir+1&&n.scrollTo({top:ir,behavior:`instant`}))},[nr,St.path,St.top,ir,Ot]),(0,W.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=X.findIndex(e=>e.entry.fullPath===i.currentPath),t=H.current;if(e<0||!t)return;let n=e*Zn;(n<t.scrollTop||n+Zn>t.scrollTop+t.clientHeight)&&ot(t,Math.max(0,n-t.clientHeight/2))}else dt.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,X,Zn]);let[dr,fr]=(0,W.useState)({section:0,line:0}),[pr,mr]=(0,W.useState)({columns:0,header:44,gap:10,margin:22}),hr=(0,W.useRef)(null),gr=a.mode===`grid`,_r=(0,W.useMemo)(()=>{if(!gr)return[];if(!ke)return Le(X,Re,e=>e.entry);let e=[];for(let t of X){let n=ke(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[X,gr,ke]);(0,W.useLayoutEffect)(()=>{let e=Pt.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:pr.margin;mr(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,vr]=(0,W.useState)(0);(0,W.useEffect)(()=>{let e=Pt.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>vr(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let Z=(0,W.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,pr.columns),{header:n,gap:r,margin:i}=pr,o=0;return{items:_r.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===_r.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[_r,pr,a.gridSize]),yr=(0,W.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Z;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(dr.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(dr.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[Z,dr]),br=(0,W.useRef)(null);(0,W.useLayoutEffect)(()=>{let e=Pt.current,t=hr.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Oa(Z,Math.max(0,r-e.clientHeight/2));fr(e=>e.section===i.section&&e.line===i.line?e:i)},[Z.columns,Z.tile,Z.header,Z.gap,Z.margin]),(0,W.useLayoutEffect)(()=>{let e=br.current,t=Pt.current,n=hr.current;if(br.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[dr]);let xr=(0,W.useRef)(0),Sr=(0,W.useCallback)(e=>{xr.current===0&&(xr.current=requestAnimationFrame(()=>{xr.current=0;let t=hr.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=yr;if(r<a-2||r+i*1.5>a+o){let e=Oa(Z,Math.max(0,r-i));fr(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&tt?.()}))},[Z,yr,tt]);(0,W.useEffect)(()=>()=>{Ot(),xr.current!==0&&cancelAnimationFrame(xr.current)},[Ot]);let Cr=(0,W.useCallback)(e=>{for(let t=0;t<Z.items.length;t++){let n=Z.items[t].section.items.findIndex(t=>ge(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Z.columns),i=Z.items[t].start+(r>0?Z.header+r*(Z.tile+Z.gap):0);return br.current={top:i},fr({section:t,line:r}),!0}return!1},[Z]),wr=(0,W.useCallback)(e=>{let t=e.filter(e=>X.some(t=>ge(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=X.findIndex(e=>ge(e.entry.fullPath,n));return K(new Set(t)),U.current=n,a.mode===`list`&&H.current&&r>=0?H.current.scrollTo({top:Math.max(0,r*Zn-H.current.clientHeight/2),behavior:`instant`}):Cr(n),!0},[X,Zn,a.mode,Cr]);(0,W.useEffect)(()=>{let e=ft.current;e&&e.length!==0&&wr(e)&&(ft.current=null)},[wr]);let Tr=(0,W.useRef)(0);(0,W.useEffect)(()=>{et&&ge(et.directory,t?.path??``)&&et.token!==Tr.current&&wr(et.paths)&&(Tr.current=et.token)},[et,t?.path,wr]),(0,W.useEffect)(()=>{br.current=null,fr({section:0,line:0}),Pt.current&&Pt.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,W.useEffect)(()=>{dr.section<_r.length||(br.current=null,fr({section:0,line:0}),Pt.current&&Pt.current.scrollTo({top:0,behavior:`instant`}))},[_r.length,dr.section]),(0,W.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&Cr(i.currentPath)},[i.currentPath,Cr,a.mode]);let Er=(0,W.useMemo)(()=>X.some(e=>!e.entry.isDirectory&&Fe(e.entry.name)),[X]),Dr=ut(o&&a.mode===`list`&&Er),Or=(0,W.useMemo)(()=>o||Dr.mounted?X.filter(e=>!e.entry.isDirectory&&Fe(e.entry.name)):[],[X,o,Dr.mounted]),kr=Or.length,Ar=(0,W.useMemo)(()=>Or.map(e=>e.entry.fullPath),[Or]),jr=(0,W.useMemo)(()=>Or.slice(0,Bt),[Or,Bt]),Mr=(0,W.useMemo)(()=>o||Dr.mounted?Le(jr,Ie,e=>e.entry):[],[jr,o,Dr.mounted]),Nr=(0,W.useMemo)(()=>Mr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Mr]),Pr=Ar.filter(e=>G.has(e)).length,Fr=Ar.length>0&&Pr===Ar.length,Ir=Pr>0&&!Fr;(0,W.useEffect)(()=>{Vt(ea),pt.current=null,window.clearTimeout(_t.current)},[t?.path]),(0,W.useEffect)(()=>{o&&a.mode===`list`||(Mt.current=!1)},[o,a.mode]);let Rr=(0,W.useMemo)(()=>X.map(e=>e.entry.fullPath),[X]),zr=(0,W.useMemo)(()=>gr?_r.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Rr,[Rr,gr,_r]),Br=(0,W.useMemo)(()=>[...new Set(Rr)],[Rr]),Vr=Br.length>0&&Br.every(e=>G.has(e)),Hr=G.size>0&&!Vr,Ur=!rt||hn||(t?.entries.length??0)>=(t?.total??0),Wr=e=>{if(z)return;if(!Ur){pt.current=e,rt?.(),window.clearTimeout(_t.current),_t.current=window.setTimeout(()=>{pt.current&&(pt.current=null,K(new Set(Gt.current.map(e=>e.entry.fullPath))))},ta);return}let t=e===`rows`?Rr:Ar;window.clearTimeout(_t.current),pt.current=null,K(new Set(t)),U.current=t[0]??null};(0,W.useEffect)(()=>{let e=pt.current;if(!e||!Ur)return;window.clearTimeout(_t.current),pt.current=null;let t=e===`rows`?X.map(e=>e.entry.fullPath):Ar;K(new Set(t)),U.current=t[0]??null},[Ar,X,Ur]);let Gr=()=>{z||(Vr?Qr():Wr(`rows`))},Kr=(0,W.useCallback)((e,t)=>{z||e.length===0||(K(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(U.current=e[0]??null))},[z]),Q=t?.path??``,qr=t?.archive?.isArchive===!0,Jr=(0,W.useCallback)((e,t)=>{if(z){U.current=t,K(new Set([t]));return}let n=e.ctrlKey||e.metaKey;K(r=>{if(e.shiftKey&&U.current!==null){let e=Rr.indexOf(U.current),i=Rr.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Rr[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),U.current=t,e}return U.current=t,new Set([t])})},[Rr,z]),Yr=(0,W.useCallback)((e,t)=>{Nt.current=!1,Jr(e,t)},[Jr]),Xr=(0,W.useCallback)((e,t)=>{Nt.current=!0,Jr(e,t)},[Jr]),Zr=(0,W.useCallback)(e=>{z?(U.current=e,K(new Set([e]))):(U.current=e,K(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[z]),Qr=(0,W.useCallback)(()=>{U.current=null,Nt.current=!1,pt.current=null,window.clearTimeout(_t.current),K(new Set)},[]);(0,W.useEffect)(()=>{if(Qe===0||!Ze||an.current===Qe||!t?.entries.some(e=>e.fullPath===Ze))return;an.current=Qe,U.current=Ze,K(new Set([Ze])),nn({path:Ze,value:Ce(Ze)});let e=X.findIndex(e=>e.entry.fullPath===Ze),n=H.current;if(!(e<0||!n)){if(a.mode===`list`){let t=e*Zn;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Ze)}"]`)?.scrollIntoView({block:`nearest`})})}},[H,t,Ze,Qe,Zn,X,a.mode]),(0,W.useEffect)(()=>{if(!tn)return;let e=X.findIndex(e=>e.entry.fullPath===tn.path),t=H.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Zn;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(tn.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[H,tn,Zn,X,a.mode]);let $r=(0,W.useCallback)(()=>qt(null),[]),ei=(0,W.useCallback)((e,t)=>{Rt(B,e.fullPath)||(e.isDirectory?f(e.fullPath,T(t)):p?.(e.fullPath,T(t)))},[B,f,p]),ti=(0,W.useCallback)((e,t,n)=>{Rt(B,e.fullPath)||Lt({entry:e,x:t,y:n})},[B]),ni=(0,W.useRef)(null),ri=(0,W.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=G.has(n)?[...G]:[n];r.some(e=>Rt(B,e))?e.preventDefault():di(e,r)},[B,G]),ii=(0,W.useCallback)(e=>{if(!oi(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);ni.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),ai=(0,W.useCallback)(e=>{if(Ge)return;let{paths:t,move:n}=si(e),r=ni.current??Q;ni.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[Q,k,Ge]),ci=(0,W.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),Ge&&!qr||Rt(B,t??Q)||!t&&!He||t&&Rt(B,t))return;let n=Wt.current;t&&!n.has(t)&&K(new Set([t])),t&&(U.current=t);let r=t?n.has(t)?[...n]:[t]:[];qt({x:e.clientX,y:e.clientY,paths:r,background:!t}),pe().then(pn,()=>pn(!1))},[He,qr,B,Q,Ge]),li=(0,W.useCallback)(()=>S?.(),[S]),ui=(e,t)=>{U.current=e,K(new Set([e])),t&&nn({path:e,value:Ce(e)}),li()},fi=Yt&&(0,q.jsx)(Xt,{initialDirectory:Q,initialName:Yt.name,onCancel:()=>Zt(null),onCompress:async e=>{let t=await N(Yt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(M(t.error??V(`could_not_create_the_archive`)),!1):(ui(t.path,!1),!0)}}),pi=Qt&&(0,q.jsx)(cn,{confirmLabel:V(`git_commit`),initial:``,onCancel:()=>$t(null),onConfirm:e=>{let t=Qt;$t(null),Be(Q,e,t).then(e=>{e.ok?li():M(e.message??V(`git_operation_failed`))})},title:V(`git_commit_message`)}),mi=async(e,t=!1)=>{let n=e.filter(e=>!Rt(B,e));if(n.length===0)return;let r=t;if(e.some(be)){let t=[];for(let n of e)if(!be(n))t.push(n);else{if(Gt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){M(V(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await E(n))}catch(e){M(e instanceof Error?e.message:V(`the_file_could_not_be_copied`));return}}n=t,r=!1}await fe(n,r)&&(pn(!0),te?.())},hi=async e=>{if(!e||Rt(B,e))return;let t=await P(e);t.cancelled||(t.ok?(ft.current=t.created,li(),L?.()):M(V(`nothing_on_the_clipboard_could_be_pasted_here`)))},gi=async(e,t=!1)=>{if(!Q)return;let n=e===null?await de(Q,t):await F(Q,e);!n.ok||n.path===null?M(n.error??V(`could_not_create_the_item`)):(U.current=n.path,K(new Set([n.path])),nn({path:n.path,value:Ce(n.path)}),li())},_i=e=>{Rt(B,e.fullPath)||(K(new Set([e.fullPath])),U.current=e.fullPath,nn({path:e.fullPath,value:e.name}))},vi=(0,W.useCallback)(e=>nn(t=>t&&{...t,value:e}),[]),yi=(0,W.useCallback)(()=>nn(null),[]),bi=(0,W.useCallback)(async()=>{let e=rn.current;if(nn(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Gt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Rt(B,e.path))return;let r=await le(e.path,t);r.ok?(Qr(),r.path&&ee?.(e.path,r.path),li(),window.setTimeout(()=>li(),250)):M(r.error??V(`could_not_rename_the_entry`))},[B,Qr,ee,li,V]),xi=async(e,t=!1)=>{let n=e.filter(e=>!Rt(B,e));if(n.length===0||(t||_e)&&!await Si(n,t))return;let r=t,i=await j(n,r);if(!i.ok&&i.needsPermanent){if(!await Si(n,!0))return;r=!0,i=await j(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Ci(n,r,i.running??[],!1))return;i=await j(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Ci(n,r,i.running??[],!0);else if(i.ok)Qr(),li();else{if(i.cancelled){li();return}M(i.error??V(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Si=(0,W.useCallback)((e,t)=>new Promise(n=>en({paths:e,permanent:t,resolve:n})),[]),Ci=(0,W.useCallback)((e,t,n,r)=>new Promise(i=>en({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),wi=(0,W.useCallback)(e=>{en(t=>(t?.resolve(e),null))},[]),Ti=(0,W.useCallback)(()=>Nt.current&&Ft.current!==null,[]),Ei=(0,W.useCallback)(()=>Ti()?Nr:zr,[Ti,Nr,zr]),Di=(0,W.useCallback)(e=>{let t=Ti(),n=t?Ft.current:a.mode===`grid`?Pt.current:H.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=Ei();if(r.length===0)return;let i=U.current&&r.includes(U.current)?U.current:G.size===1?[...G][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:ma(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(K(new Set([u])),U.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Ei,G,Ti,a.mode]);(0,W.useEffect)(()=>{if(!y||Kt)return;let e=e=>{if(C(e.target))return;on.current?.();let t=b(e),n=[...G],r=n.length===1?X.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Di(t.slice(5));else if(t===`home`||t===`end`){let n=Ei();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];K(new Set([r])),U.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else D(v,`copy`,t)&&i(()=>{n.length>0&&mi(n)}),!Ge&&D(v,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&ue(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&K(new Set(e.created)),li())})}),!Ge&&D(v,`cut`,t)&&i(()=>{n.length>0&&mi(n,!0)}),!Ge&&D(v,`paste`,t)&&i(()=>void hi(Q)),!Ge&&D(v,`delete`,t)&&i(()=>{n.length>0&&xi(n)}),!Ge&&D(v,`deletePermanently`,t)&&i(()=>{n.length>0&&xi(n,!0)}),D(v,`selectAll`,t)&&i(()=>{Wr(Mt.current&&o&&Ar.length>0?`previews`:`rows`)}),D(v,`invertSelection`,t)&&i(()=>{K(new Set(Rr.filter(e=>!G.has(e)))),U.current=Rr[0]??null}),!Ge&&D(v,`rename`,t)&&r&&i(()=>void _i(r)),D(v,`open`,t)&&r&&!Rt(B,r.fullPath)&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),!Ge&&D(v,`newFolder`,t)&&i(()=>void gi(null)),!Ge&&D(v,`terminal`,t)&&i(()=>void me(Q)),!Ge&&D(v,`properties`,t)&&i(()=>void ce(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Rr,B,mi,gi,Q,y,Kt,f,p,Ei,hi,Ar,Ge,xi,_i,X,G,v,o,Di]);let Oi=J?.running?(0,q.jsx)(gn,{confirmLabel:J.permanent?V(`delete`):V(`move`),message:J.blocked?V(`programs_are_using_target_close_them_and_try_again`,{programs:ja(J.programs),target:J.paths.length===1?V(`this_item`):V(`count_items`,{count:J.paths.length})}):V(`programs_are_using_target_continue`,{programs:ja(J.programs),target:J.paths.length===1?V(`this_item`):V(`count_items`,{count:J.paths.length})}),onCancel:()=>wi(!1),onConfirm:J.blocked?void 0:()=>wi(!0),programs:J.programs??[]}):J?(0,q.jsx)(it,{confirmLabel:J.permanent?V(`delete`):V(`move`),danger:J.permanent,message:J.permanent?V(`permanently_delete_target_this_cannot_be_undone`,{target:J.paths.length===1?V(`this_item`):V(`count_items`,{count:J.paths.length})}):V(`move_target_to_the_recycle_bin`,{target:J.paths.length===1?V(`this_item`):V(`count_items`,{count:J.paths.length})}),onCancel:()=>wi(!1),onConfirm:()=>wi(!0),open:!0,title:J.permanent?V(`delete_permanently`):V(`move_to_the_recycle_bin`)}):null,$=(0,W.useMemo)(()=>{if(!t||G.size===0)return null;let e=Rr.find(e=>G.has(e));return e?X.find(t=>t.entry.fullPath===e)?.entry??null:null},[Rr,t,X,G]),ki=(0,W.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:Ce(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:V(`type`),value:V(`folder`)},{label:V(`location`),value:t.parent??`—`},{label:V(`path`),value:t.path},{label:V(`size`),value:R(e)},{label:V(`items`),value:ye(V,n,`k_1_item`,`count_items`)},{label:V(`modified`),value:`—`},{label:V(`created`),value:`—`},{label:V(`attributes`),value:`—`}]}},[t,V]),Ai=(0,W.useMemo)(()=>{if(!$||!t)return null;let e=$.isDirectory?t.folderSizes[$.name]:void 0,n=t.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:V(`type`),value:Ue($.name,$.isDirectory,$.linkTarget,V)},...$.isDirectory&&t.repositories?.includes($.name)?[{label:V(`git`),value:V(`git_repository`)}]:[],...$.isEncrypted?[{label:V(`encryption`),value:V(`password_required`)}]:[],{label:V(`extension`),value:$.isDirectory?`—`:i},{label:V(`location`),value:t.path},{label:V(`full_path`),value:$.fullPath},{label:V(`size`),value:$.isDirectory?e===void 0?`—`:R(e):R($.size)},...$.isDirectory?[{label:V(`items`),value:`${t.counts[$.name]??`—`}`}]:[],{label:V(`modified`),value:I($.modified),time:$.modified},{label:V(`created`),value:I($.created),time:$.created},{label:V(`link_status`),value:$.linkTarget==null?$.linkCount>1?V(`hard_link`):`—`:$.linkValid?`ok`:V(`broken`)},...$.linkTarget?[{label:V(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:V(`links`),value:String($.linkCount)}]:[],{label:V(`attributes`),value:[$.isHidden?V(`hidden`):``,$.isSystem?V(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:V(`tags`),value:n.join(`, `)}]:[]]}},[t,$,V]),ji=Kt?.paths.length===1?Kt.paths[0]:null,Mi=ji?X.find(e=>e.entry.fullPath===ji)?.entry:void 0,Ni=Mi?{path:Mi.fullPath,isDirectory:Mi.isDirectory}:null,Fi=(0,W.useMemo)(()=>{let e=new Map(X.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Kt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Kt,X]),Bi=Ai??ki,Ui=(0,W.useRef)(we);Ui.current=we,(0,W.useEffect)(()=>{Ui.current?.(Bi)},[we,Bi]);let Wi=Se&&Bi&&(0,q.jsx)(Lr,{info:Bi,onWidth:un,onWidthCommit:dn,platform:re,selectionNote:G.size>1?ye(V,G.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ve,videoAutoplay:xe,width:sn});return r&&!t?(0,q.jsx)(Oo,{children:(0,q.jsx)(_a,{error:r,t:V})}):!t&&!n?(0,q.jsx)(Eo,{children:(0,q.jsx)(Do,{children:V(`nothing_selected`)})}):a.mode===`grid`?(0,q.jsxs)(Ja,{onPointerDown:Te,children:[(0,q.jsxs)(Ya,{children:[(0,q.jsxs)(xt,{ref:Pt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Qr()},onContextMenu:e=>ci(e),onDragOver:ii,onDragStart:ri,onDrop:ai,onScroll:e=>{let t=e.currentTarget;Me?.(t),Sr(t)},children:[g&&X.length>0&&(0,q.jsxs)(Tt,{children:[(0,q.jsx)(mt,{$checked:!z&&Vr,$partial:!z&&Hr,"aria-label":V(Vr?`select_none`:`select_all`),disabled:z,onClick:e=>{e.stopPropagation(),Gr()},title:V(Vr?`select_none`:`select_all`),type:`button`,children:Vr?(0,q.jsx)(e,{size:10}):Hr?(0,q.jsx)(Et,{}):null}),(0,q.jsx)(`span`,{children:V(Vr?`select_none`:`select_all`)})]}),Xn?(0,q.jsx)(lt,{$size:a.gridSize,children:(0,q.jsx)(Ia,{size:a.gridSize})}):(0,q.jsxs)(`div`,{ref:hr,children:[(0,q.jsx)($a,{"aria-hidden":`true`,style:{height:yr.top}}),(0,q.jsx)(Ra,{busyPaths:B,counts:t?.counts,currentPath:hn?i.currentPath:null,groups:yr.parts,gridSize:a.gridSize,innerRef:dt,onContextMenu:ci,onOpen:f,onOpenFile:p,onRenameCancel:yi,onRenameChange:vi,onRenameCommit:bi,onSelect:Yr,onToggle:Zr,onTogglePaths:z?void 0:Kr,openOnSingleClick:_,renaming:tn,searching:hn,selected:G,showCheckboxes:g,showTarget:vn,textTiles:!ke}),(0,q.jsx)($a,{"aria-hidden":`true`,style:{height:Math.max(0,yr.total-yr.top-yr.height)}})]}),!n&&!Yn&&t&&X.length===0&&(r?(0,q.jsx)(Oo,{children:(0,q.jsx)(_a,{error:r,t:V})}):(0,q.jsx)(To,{children:(0,q.jsx)(Do,{children:hn&&i.mode===`hide`?V(`no_entries_match_the_search`):V(`this_folder_is_empty`)})})),ze]}),Kt&&(0,q.jsx)(We,{canPaste:fn,directory:Q,archiveCapabilities:t?.archive,platform:re,allowCompression:!0,menu:Kt,onAddToTray:ne,onAddFavorite:A,onRemoveFavorite:ie,favoritePaths:ae,onExtractArchive:oe,onOpenAsArchive:se,onAddToStartMenu:he,onArchiveCreated:ui,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:li,onGitCommit:$t,onClose:$r,onCompressTo:(e,t)=>Zt({paths:e,name:t}),onCopy:mi,onCreateFile:e=>void gi(e),onCreateFolder:e=>void gi(null,e),onDelete:xi,onOpen:f,onOpenFile:p,onPaste:hi,onRefresh:li,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&_i(t)},shortcuts:v,target:Ni,targets:Fi}),fi,pi,Oi]}),Wi]}):(0,q.jsxs)(Ja,{onPointerDown:Te,children:[(0,q.jsxs)(Ya,{children:[(0,q.jsxs)(Xa,{"data-scrollbar":`none`,onScroll:e=>{H.current&&H.current.scrollLeft!==e.currentTarget.scrollLeft&&(H.current.scrollLeft=e.currentTarget.scrollLeft)},ref:vt,style:{gridTemplateColumns:bn},children:[(0,q.jsxs)(Ua,{ref:Sn,children:[g&&(0,q.jsx)(mt,{$checked:!z&&Vr,$partial:!z&&Hr,"aria-label":V(Vr?`select_none`:`select_all`),disabled:z,onClick:e=>{e.stopPropagation(),Gr()},title:V(Vr?`select_none`:`select_all`),type:`button`,children:Vr?(0,q.jsx)(e,{size:10}):Hr?(0,q.jsx)(Et,{}):null}),(0,q.jsxs)(Za,{onClick:()=>u(`name`),type:`button`,children:[V(`name`),pa(a,`name`)]}),(0,q.jsx)(Ga,{"aria-label":V(`resize_column`),onDoubleClick:()=>_n[0]&&En(_n[0].id),onPointerDown:wn,role:`separator`})]}),_n.map((e,t)=>(0,q.jsxs)(Wa,{children:[(0,q.jsxs)(Za,{onClick:()=>u(e.id),type:`button`,children:[V(e.label),pa(a,e.id)]}),t<_n.length-1&&(0,q.jsx)(Ga,{"aria-label":V(`resize_column`),onDoubleClick:()=>En(e.id),onPointerDown:e=>Tn(e,t),role:`separator`})]},e.id))]}),(0,q.jsxs)(Qa,{onClick:e=>{e.target===e.currentTarget&&Qr()},onContextMenu:e=>ci(e),onDragOver:ii,onDragStart:ri,onDrop:ai,onScroll:e=>{let t=e.currentTarget;vt.current&&vt.current.scrollLeft!==t.scrollLeft&&(vt.current.scrollLeft=t.scrollLeft),bt.current=t,yt.current===0&&(yt.current=requestAnimationFrame(()=>{yt.current=0;let e=bt.current;if(!e||e!==H.current)return;let t=At.current;wt(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:H,children:[Xn?(0,q.jsx)(Pa,{template:bn,columns:_n.length}):(0,q.jsxs)(q.Fragment,{children:[or>0&&(0,q.jsx)(`div`,{style:{height:or*Zn}}),lr.map(e=>{let n=e.entry.fullPath;return(0,q.jsx)(Ba,{busy:Rt(B,n),current:hn&&n===i.currentPath,dim:hn&&e.ranges===null,height:Zn,iconSize:a.iconSize,innerRef:dt,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:ci,onOpen:ei,onRenameCancel:yi,onRenameChange:vi,onRenameCommit:bi,onSelect:Yr,onTagEdit:ti,onToggle:Zr,openOnSingleClick:_,renaming:tn?.path===n?{value:tn.value}:null,row:e,selected:G.has(n),showCheckboxes:g,showTarget:vn,template:bn,visible:_n},`row:${e.key}`)}),ur>0&&Array.from({length:ur},(e,t)=>(0,q.jsx)(Fa,{height:Zn},`pending:${t}`)),sr<tr&&(0,q.jsx)(`div`,{style:{height:(tr-sr)*Zn}})]}),!n&&!Yn&&t&&X.length===0&&(r?(0,q.jsx)(Oo,{children:(0,q.jsx)(_a,{error:r,t:V})}):(0,q.jsx)(Eo,{children:(0,q.jsx)(Do,{children:hn&&i.mode===`hide`?V(`no_entries_match_the_search`):V(`this_folder_is_empty`)})}))]}),Dr.mounted&&Or.length>0&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Dt,{$open:Dr.expanded,onDoubleClick:zt.reset,onPointerDown:zt.onPointerDown,onPointerMove:zt.onPointerMove,onPointerUp:zt.onPointerUp,title:V(`drag_to_resize_double_click_to_reset`)}),(0,q.jsxs)(ht,{$dragging:zt.dragging,$open:Dr.expanded,"data-preview-strip":``,"data-strip-dragging":zt.dragging?``:void 0,"data-strip-motion":Dr.animating?``:void 0,onPointerEnter:()=>{Mt.current=!0},onPointerLeave:()=>{Mt.current=!1},onTransitionEnd:Dr.onTransitionEnd,style:{height:Dr.expanded?zt.height:0},children:[(0,q.jsxs)(Ct,{children:[g&&!z&&Ar.length>0&&(0,q.jsx)(mt,{$checked:Fr,$partial:Ir,"aria-label":V(Fr?`select_none`:`select_all`),disabled:z,onClick:e=>{e.stopPropagation(),Fr?(pt.current=null,Kr(Ar,!1)):Wr(`previews`)},title:V(Fr?`select_none`:`select_all`),type:`button`,children:Fr?(0,q.jsx)(e,{size:10}):Ir?(0,q.jsx)(Et,{}):null}),V(`preview`),(0,q.jsx)(gt,{children:kr>Bt?`${jr.length} / ${kr}`:kr})]}),(0,q.jsx)(xt,{ref:Ft,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Qr()},onContextMenu:e=>ci(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Vt(e=>e<kr?Math.min(kr,e+ea):e)},children:(0,q.jsx)(Ra,{busyPaths:B,counts:t?.counts,currentPath:hn?i.currentPath:null,groups:Mr,gridSize:a.gridSize,onContextMenu:ci,onOpen:f,onOpenFile:p,onSelect:Xr,onToggle:Zr,onTogglePaths:z?void 0:Kr,openOnSingleClick:_,searching:hn,selected:G,showCheckboxes:g,showTarget:vn,textTiles:!1})})]})]}),It&&t&&(0,q.jsx)(jt,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>d?.(It.entry.name,e,t),onClose:()=>Lt(null),tags:t.tags[It.entry.name]??[],x:It.x,y:It.y}),Kt&&(0,q.jsx)(We,{canPaste:fn,directory:Q,archiveCapabilities:t?.archive,platform:re,allowCompression:!0,menu:Kt,onAddToTray:ne,onAddFavorite:A,onRemoveFavorite:ie,favoritePaths:ae,onExtractArchive:oe,onOpenAsArchive:se,onAddToStartMenu:he,onArchiveCreated:ui,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:li,onGitCommit:$t,onClose:$r,onCompressTo:(e,t)=>Zt({paths:e,name:t}),onCopy:mi,onCreateFile:e=>void gi(e),onCreateFolder:e=>void gi(null,e),onDelete:xi,onOpen:f,onOpenExternally:h,onOpenFile:p,onSelectEntry:m,onPaste:hi,onRefresh:li,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&_i(t)},shortcuts:v,target:Ni,targets:Fi}),fi,pi,Oi]}),Wi]})}function pa(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function ma(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function ha(e,t){return e(t===`move`?`moving`:`deleting`)}function ga(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function _a({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,q.jsxs)(ko,{role:`alert`,children:[(0,q.jsx)(Ao,{children:t(`could_not_open_this_folder`)}),(0,q.jsx)(jo,{children:n.trim()}),i.length>0&&(0,q.jsx)(Mo,{children:i})]})}function va(e,t,n,r,i){switch(e){case`type`:return Ue(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Ma(t,n);case`modified`:return I(t.modified);case`created`:return I(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function ya(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function ba(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(ya(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function xa(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Sa(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Ca(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(ya(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Sa(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Sa(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function wa(e,t){return`${e(`git_changes_inside`)}
${Ca(e,t)}`}function Ta({name:e,ranges:t}){if(!t||t.length===0)return(0,q.jsx)(q.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,q.jsx)(wo,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,q.jsx)(q.Fragment,{children:n})}var Ea=new Map;function Da(e){let t=Ea.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},Ea.set(e,t)}return t}function Oa(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function ka(e,t,n){let r=Da(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function Aa(e,t,n){return ka(e,e=>{e&&t()},n)}function ja(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Ma(e,t){if(!e.isDirectory)return R(e.size);let n=t[e.name];return n===void 0?`—`:R(n)}function Na({entry:e,size:t=18}){let n=c(),i=(0,W.useRef)(null),[a,o]=(0,W.useState)(!1),s=t>32||ae(e.fullPath)?`0px`:`250px`;(0,W.useEffect)(()=>{if(a)return;let e=i.current;if(e){if(!(`IntersectionObserver`in window))o(!0);else return Aa(e,()=>o(!0),s)}},[a,s]);let u=ie(a?e.fullPath:null,e.isDirectory,t>32),d=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,f=se(d);return(0,q.jsxs)(Va,{$size:t,ref:i,children:[e.iconSource?.startsWith(`icon:`)?(0,q.jsx)(S,{name:e.iconSource.slice(5),size:t}):f?(0,q.jsx)(`img`,{alt:``,height:t,src:f,width:t}):u?(0,q.jsx)(`img`,{alt:``,height:t,src:u,width:t}):e.isDirectory?(0,q.jsx)(r,{size:t}):(0,q.jsx)(S,{name:ee(e.name),size:t}),e.isEncrypted&&(0,q.jsx)(Ha,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,q.jsx)(l,{size:Math.max(8,Math.round(t*.52))})})]})}function Pa({template:e,columns:t}){return(0,q.jsx)(q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,q.jsxs)(eo,{style:{gridTemplateColumns:e},children:[(0,q.jsxs)(io,{children:[(0,q.jsx)(no,{style:{flexShrink:0,height:18,width:18}}),(0,q.jsx)(no,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,q.jsx)(no,{style:{width:t%2==0?44:92}},t))]},r))})}function Fa({height:e}){return(0,q.jsxs)(to,{style:{height:e},children:[(0,q.jsx)(no,{style:{flexShrink:0,height:18,width:18}}),(0,q.jsx)(no,{style:{width:`34%`}})]})}function Ia({size:e}){return(0,q.jsx)(q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,q.jsxs)(bt,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,q.jsx)(dt,{children:(0,q.jsx)(no,{style:{height:e,width:e}})}),(0,q.jsx)(vt,{children:(0,q.jsx)(no,{style:{height:9,width:`${t}%`}})})]},n))})}var La=(0,W.memo)(function({row:t,busy:r,current:a,dim:o,iconSize:s,itemCount:u,showTarget:d,innerRef:f,selected:p,showCheckboxes:h,openOnSingleClick:g,textTiles:_,renaming:v,onRenameChange:y,onRenameCommit:b,onRenameCancel:x,onSelect:S,onToggle:ee,onContextMenu:C,onOpen:w,onOpenFile:E}){let D=c(),te=Ke(),O=!t.entry.isDirectory&&Fe(t.entry.name),k=_&&!t.entry.isDirectory&&!O&&!r&&!v&&ni(t.entry.name),ne=O||k,re=(0,W.useRef)(null),[A,ie]=(0,W.useState)(!1),[ae,se]=(0,W.useState)(!1);(0,W.useEffect)(()=>{if(!ne){ie(!1),se(!1);return}let e=re.current;if(!e)return;if(!(`IntersectionObserver`in window)){ie(!0),se(!0);return}let t=ka(e,ie,`300px`),n=ka(e,se,`0px`);return()=>{t(),n()}},[ne]);let ce=oe(O&&A?t.entry.fullPath:null,192,t.entry.modified,+!ae),le=Wn(k&&A?t.entry.fullPath:null,t.entry.modified,+!ae),ue=le?ri(le):``,[de,fe]=(0,W.useState)(null),[j,M]=(0,W.useState)(null);(0,W.useEffect)(()=>{A||(fe(null),M(null))},[A]);let pe=O?ce:null,N=pe!==null&&de!==pe&&j===pe,P=t.entry.fullPath,me=e=>{r||(t.entry.isDirectory?w(P,T(e)):E?.(P,T(e)))};return(0,q.jsxs)(bt,{$busy:r!==null,$current:a,$dim:o,$image:N,$selected:p,onClick:e=>{S(e,P),g&&me(e)},onContextMenu:e=>C(e,P),onDoubleClick:e=>{g||me(e)},ref:e=>{re.current=e,a&&f&&(f.current=e)},title:t.entry.name,"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":P,draggable:!v&&!r,children:[h&&(0,q.jsx)(Ka,{$checked:p,onClick:e=>{e.stopPropagation(),ee(P)},onDoubleClick:e=>e.stopPropagation(),title:D(p?`deselect`:`select`),type:`button`,children:p&&(0,q.jsx)(e,{size:10})}),(0,q.jsxs)(dt,{children:[pe!==null&&de!==pe&&(0,q.jsx)(pt,{$shown:N,alt:``,decoding:`async`,onError:()=>fe(pe),onLoad:()=>M(pe),src:pe}),!N&&ue.length>0&&(0,q.jsx)(U,{children:ue}),!N&&ue.length===0&&(0,q.jsx)(_t,{children:t.place&&te.useIcons?(0,q.jsx)(He,{place:t.place,size:s}):(0,q.jsx)(Na,{entry:t.entry,size:s})}),t.git&&(0,q.jsx)(fo,{code:t.git,mark:!0,title:t.entry.isDirectory?wa(D,t.git):Ca(D,t.git)}),t.repository&&(0,q.jsx)(so,{title:D(`git_repository`),children:(0,q.jsx)(i,{size:9})})]}),(0,q.jsxs)(qa,{children:[v?(0,q.jsx)(za,{onCancel:()=>x?.(),onChange:e=>y?.(e),onCommit:()=>b?.(),value:v.value}):(0,q.jsx)(At,{$broken:t.entry.linkValid===!1,children:(0,q.jsx)(Ta,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,q.jsxs)(Pt,{tone:`amber`,title:D(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,q.jsx)(l,{size:9}),D(`encrypted`)]}),r&&(0,q.jsxs)(Pt,{gap:4,tone:`danger`,title:ga(D,r),children:[(0,q.jsx)(oo,{}),ha(D,r)]}),t.cut&&(0,q.jsxs)(go,{tone:`accent`,title:D(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,q.jsx)(n,{size:9}),D(`cut`)]}),(0,q.jsx)(Ot,{children:t.entry.isDirectory?u===void 0?Ue(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D):D(`type_count_items`,{type:Ue(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D),count:u}):D(`type_size`,{type:Ue(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D),size:R(t.entry.size)})}),d&&t.entry.linkTarget&&(0,q.jsxs)(vo,{$block:!0,$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,q.jsx)(m,{size:9}),(0,q.jsx)(`span`,{children:t.entry.linkTarget})]})]})]})});function Ra({busyPaths:t,groups:n,gridSize:r,counts:i,showTarget:a,searching:o,currentPath:s,innerRef:l,selected:u,showCheckboxes:d,openOnSingleClick:f,textTiles:p,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:ee}){let C=c();return(0,q.jsx)(q.Fragment,{children:n.map(n=>{let c=n.items.map(e=>e.entry.fullPath),w=c.filter(e=>u.has(e)).length,T=c.length>0&&w===c.length,E=w>0&&!T,D=n.total!==void 0&&n.items.length<n.total;return(0,q.jsxs)(St,{children:[n.headerShown!==!1&&(0,q.jsxs)(H,{children:[d&&_&&!D&&c.length>0&&(0,q.jsx)(mt,{$checked:T,$partial:E,"aria-label":C(T?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(c,!T)},title:C(T?`select_none`:`select_all`),type:`button`,children:T?(0,q.jsx)(e,{size:10}):E?(0,q.jsx)(Et,{}):null}),C(n.label),(0,q.jsx)(wt,{children:n.total??n.items.length}),(0,q.jsx)(ft,{})]}),(0,q.jsx)(lt,{$size:r,children:n.items.map(e=>(0,q.jsx)(La,{busy:Rt(t,e.entry.fullPath),current:o&&e.entry.fullPath===s,dim:o&&e.ranges===null,iconSize:ct(r),innerRef:l,itemCount:i?.[e.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:f,onRenameCancel:ee,onRenameChange:x,onRenameCommit:S,renaming:m?.path===e.entry.fullPath?m:null,row:e,selected:u.has(e.entry.fullPath),showCheckboxes:d,showTarget:a,textTiles:p},e.key))})]},n.id)})})}function za({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,W.useRef)(null);return(0,W.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,q.jsx)(_o,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Ba=(0,W.memo)(function({row:t,busy:r,current:a,dim:o,selected:s,showCheckboxes:u,showTarget:d,openOnSingleClick:f,iconSize:p,height:h,template:g,visible:_,folderSizes:v,counts:y,tagColors:b,innerRef:x,renaming:S,onSelect:ee,onToggle:C,onContextMenu:w,onOpen:T,onTagEdit:E,onRenameChange:D,onRenameCommit:te,onRenameCancel:O}){let k=c(),ne=Ke(),re=t.entry.fullPath;return(0,q.jsxs)(ro,{$busy:r!==null,$current:a,$dim:o,$height:h,$hidden:t.entry.isHidden,$selected:s,onClick:e=>{ee(e,re),f&&!r&&T(t.entry,e)},onContextMenu:e=>w(e,re),onDoubleClick:e=>{!f&&!r&&T(t.entry,e)},ref:a?x:void 0,style:{gridTemplateColumns:g},"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":re,draggable:!S&&!r,children:[(0,q.jsxs)(io,{children:[u&&(0,q.jsx)(yt,{$checked:s,onClick:e=>{e.stopPropagation(),C(re)},onDoubleClick:e=>e.stopPropagation(),title:k(s?`deselect`:`select`),type:`button`,children:s&&(0,q.jsx)(e,{size:10})}),t.place&&ne.useIcons?(0,q.jsx)(Va,{children:(0,q.jsx)(He,{place:t.place,size:p})}):(0,q.jsx)(Na,{entry:t.entry,size:p}),S?(0,q.jsx)(za,{onCancel:O,onChange:D,onCommit:te,value:S.value}):(0,q.jsx)(ao,{$broken:t.entry.linkValid===!1,title:t.entry.name,children:(0,q.jsx)(Ta,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,q.jsxs)(Pt,{tone:`amber`,title:k(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,q.jsx)(l,{size:9}),k(`encrypted`)]}),r&&(0,q.jsxs)(Pt,{gap:4,tone:`danger`,title:ga(k,r),children:[(0,q.jsx)(oo,{}),ha(k,r)]}),t.git&&(0,q.jsx)(fo,{code:t.git,title:t.entry.isDirectory?wa(k,t.git):Ca(k,t.git)}),t.repository&&(0,q.jsxs)(Pt,{tone:`violet`,title:k(`git_repository`),children:[(0,q.jsx)(i,{size:9}),k(`git`)]}),t.cut&&(0,q.jsxs)(go,{tone:`accent`,title:k(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,q.jsx)(n,{size:9}),k(`cut`)]}),d&&t.entry.linkTarget&&(0,q.jsxs)(vo,{$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,q.jsx)(m,{size:9}),(0,q.jsx)(`span`,{children:t.entry.linkTarget})]})]}),_.map(e=>(0,q.jsx)(yo,{children:e.id===`tags`?(0,q.jsx)(bo,{onClick:e=>{e.stopPropagation(),E(t.entry,e.clientX,e.clientY)},title:k(`edit_tags`),type:`button`,children:t.tags.length>0?t.tags.map((e,t)=>{let n=b?.[e]??`#64748b`;return(0,q.jsx)(xo,{$color:n,$ink:Mt(n),children:e},`${e}:${t}`)}):(0,q.jsx)(So,{children:`+`})}):e.id===`linkStatus`&&t.entry.linkValid===!1?(0,q.jsx)(Co,{children:k(`broken`)}):e.id===`modified`?(0,q.jsx)(Ut,{value:t.entry.modified}):e.id===`created`?(0,q.jsx)(Ut,{value:t.entry.created}):va(e.id,t.entry,v,y,k)},e.id))]})}),Va=o.span`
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
`,Ha=o.span`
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
`,Ua=o.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Wa=o.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Ga=o.span`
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
`,Ka=o(yt)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,qa=o(vt)`
    user-select: none;
`,Ja=o.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Ya=o.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Xa=o.div`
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
`,Za=o.button`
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
`,Qa=o.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,$a=o.div`
    flex: none;
`,eo=o.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,to=o.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,no=o.span`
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
`,ro=o.div`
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
`,io=o.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,ao=o.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function oo(){return(0,q.jsx)(Nt,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var so=o.span`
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
`;function co(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function lo(e){return`color-mix(in srgb, ${co(e)} 62%, var(--text-primary))`}function uo(e,t){return`color-mix(in srgb, ${co(e)} ${t}%, transparent)`}function fo({code:e,title:t,mark:n=!1}){let r=n?ho:mo;return(0,q.jsx)(po,{$mark:n,title:t,children:ba(e).map(t=>(0,q.jsx)(r,{$tone:xa(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var po=o.span`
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
`,mo=o.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>uo(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>uo(e,12)};
    color: ${({$tone:e})=>lo(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,ho=o.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>uo(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>uo(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>lo(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,go=o(Pt)`
    opacity: 0.85;
`,_o=o.input`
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
`,vo=o.span`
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
`,yo=o.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,bo=o.button`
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
`,xo=o.span`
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
`,So=o.span`
    color: var(--text-muted);
    font-size: 11px;
`,Co=o.span`
    color: #fca5a5;
`,wo=o.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,To=o.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Eo=o.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Do=o.p`
    font-size: 13px;
    color: var(--text-muted);
`,Oo=o.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,ko=o.div`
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
`,Ao=o.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,jo=o.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,Mo=o.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`;export{Ht as _,Wi as a,Lt as b,Pi as c,oi as d,si as f,Ut as g,Xt as h,Xi as i,Ai as l,cn as m,Gi as n,Ui as o,Lr as p,$i as r,Bi as s,fa as t,fi as u,K as v,It as y};