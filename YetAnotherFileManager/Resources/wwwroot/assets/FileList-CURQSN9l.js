import{D as e,F as t,I as n,J as r,Q as i,dt as a,gn as o,i as s,ln as c,lt as l,pn as u,pt as d,q as f,r as p,st as m,u as h,un as g,vn as _,xn as v,xt as y}from"./panel-C2XFgkgh.js";import{B as b,F as ee,I as x,L as te,U as S,V as C,Z as w,r as T,z as E}from"./share-DZo7Xza7.js";import{C as D,T as O,W as k,X as ne,ct as A,dt as j,it as re,lt as ie,ot as ae,st as oe,ut as se}from"./files-gkefBkDq.js";import{A as ce,E as M,M as le,b as ue,c as N,d as P,i as de,p as F,s as I,w as fe,x as pe,y as me}from"./dialogs-DmUivzav.js";import{A as he,F as ge,H as _e,L as ve,M as ye,N as be,S as xe,T as Se,b as Ce,h as we,j as Te,w as Ee}from"./scrollbars-TS7cogIQ.js";import{a as De,c as Oe,i as ke,l as Ae,o as je,r as Me,t as Ne,u as Pe}from"./storage-DLJNkAnr.js";import{i as Fe,l as Ie,n as Le,r as Re,t as ze}from"./grouping-UXHAbDmk.js";import{c as Be,i as Ve,l as He,n as Ue,o as We,r as Ge,t as Ke,u as qe}from"./PathIcon-COR7iFVF.js";import{i as Je,n as Ye,r as Xe,s as Ze}from"./buttons-CjnqyUoR.js";import{i as Qe,n as L,r as $e,t as et}from"./dialog-C_FtLOEk.js";import{a as tt,i as nt,n as rt,o as it}from"./inputs-D-E-QWJJ.js";import{n as at,t as ot}from"./ConfirmDialog-BFLDRERc.js";import{n as st,r as R,t as ct}from"./viewColumns-BrFq8i6A.js";import{C as lt,S as z,_ as ut,a as dt,b as ft,c as pt,d as mt,f as ht,g as gt,h as _t,i as vt,l as B,m as yt,n as bt,o as xt,p as St,r as Ct,s as wt,t as Tt,u as Et,v as Dt,w as Ot,x as kt,y as V}from"./EntryTiles-BFZsRl3Z.js";import{n as At,r as jt}from"./TagPicker-DBxeHVrw.js";import{a as Mt,r as Nt,t as Pt}from"./atoms-bhPFQihN.js";var H=v(_(),1);async function Ft(){return u.available?It((await u.request(`fs.busy`)).entries??[]):{}}function It(e){let t={};for(let n of e)t[he(n.path)]=n.kind;return t}function Lt(e,t){let n=he(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=Te(n);if(r===null)return null;n=he(r)}return null}var Rt=Date.now(),zt=new Set,Bt=null,U=()=>{Rt=Date.now();for(let e of zt)e()};function W(e){return zt.add(e),Bt===null&&(Bt=window.setInterval(U,1e3)),()=>{zt.delete(e),zt.size===0&&Bt!==null&&(window.clearInterval(Bt),Bt=null)}}function Vt(){return Rt}var G=g();function Ht({value:e}){let t=(0,H.useSyncExternalStore)(W,Vt);return(0,G.jsx)(G.Fragment,{children:Ee(e,t)})}var Ut=_e(),Wt=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Gt=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Kt=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],qt=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Jt=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Yt({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=c(),a=(0,H.useRef)(null),[o,s]=(0,H.useState)(e),[l,u]=(0,H.useState)(t),[d,f]=(0,H.useState)(`zip`),[p,m]=(0,H.useState)(`5`),[h,g]=(0,H.useState)(`default`),[_,v]=(0,H.useState)(`none`),[y,b]=(0,H.useState)(``),[x,te]=(0,H.useState)(`0`),[S,C]=(0,H.useState)(!1);at({onCancel:n,initialFocus:a}),(0,H.useEffect)(()=>{a.current?.select()},[]);let w=Wt.find(e=>e.value===d)??Wt[0],T=d===`zip`||d===`zipx`,E=_!==`none`,D=T||d===`7z`,O=d===`zip`||d===`7z`,k=async()=>{if(S||!l.trim()||!o||E&&y.length===0)return;C(!0);let e=r({directory:o,name:l.trim(),format:d,level:w.level?Number(p):0,method:T?h:null,encryption:D?_:`none`,password:E?y:void 0,splitSize:O?Number(x):0});n(),await e};return(0,Ut.createPortal)((0,G.jsx)($e,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,G.jsxs)(Xt,{"aria-modal":`true`,role:`dialog`,children:[(0,G.jsx)(Zt,{children:i(`compress_to`)}),(0,G.jsxs)(Qt,{children:[(0,G.jsx)(K,{children:i(`archive_name`)}),(0,G.jsx)($t,{onChange:e=>u(e.target.value),ref:a,value:l,onKeyDown:e=>{e.key===`Enter`&&k()}}),(0,G.jsx)(en,{children:w.extension})]}),(0,G.jsxs)(Qt,{children:[(0,G.jsx)(K,{children:i(`format`)}),(0,G.jsx)(R,{onChange:e=>f(e),options:Wt.map(e=>({value:e.value,label:i(e.label)})),value:d,width:236,zIndex:3700})]}),(0,G.jsxs)(Qt,{children:[(0,G.jsx)(K,{children:i(`method`)}),(0,G.jsx)(R,{disabled:!T,onChange:g,options:Gt.map(e=>({...e,label:i(e.label)})),value:T?h:`default`,width:236,zIndex:3700})]}),(0,G.jsxs)(Qt,{children:[(0,G.jsx)(K,{children:i(`encryption`)}),(0,G.jsx)(R,{disabled:!D,onChange:e=>{v(e),e===`none`&&b(``)},options:Kt.map(e=>({...e,label:i(e.label)})),value:D?_:`none`,width:236,zIndex:3700})]}),E&&(0,G.jsxs)(Qt,{children:[(0,G.jsx)(K,{children:i(`password`)}),(0,G.jsx)($t,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,G.jsxs)(Qt,{children:[(0,G.jsx)(K,{children:i(`split_volumes`)}),(0,G.jsx)(R,{disabled:!O,onChange:te,options:qt.map(e=>({...e,label:i(e.label)})),value:O?x:`0`,width:236,zIndex:3700})]}),(0,G.jsxs)(Qt,{children:[(0,G.jsx)(K,{children:i(`compression_level`)}),(0,G.jsx)(R,{disabled:!w.level,onChange:m,options:Jt.map(e=>({...e,label:i(e.label)})),value:w.level?p:d===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,G.jsxs)(Qt,{$stack:!0,children:[(0,G.jsx)(K,{children:i(`destination`)}),(0,G.jsxs)(tn,{children:[(0,G.jsx)(nn,{title:o,children:o}),(0,G.jsx)(an,{disabled:S,onClick:()=>void ee(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,G.jsxs)(rn,{children:[(0,G.jsx)(an,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,G.jsx)(on,{disabled:S||!l.trim()||E&&y.length===0,onClick:()=>void k(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Xt=o(L)`
    width: min(490px, 100%);
    padding: 18px;
`,Zt=o(Qe)`
    margin: 0 0 18px;
`,Qt=o.div`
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
`,$t=o(nt)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,en=o.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,tn=o.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,nn=o.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rn=o(et)`
    margin-top: 20px;
`,an=o(Ze)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,on=o(Je)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function sn({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=c(),[l,u]=(0,H.useState)(t),[d,f]=(0,H.useState)(i??r?.[0]?.value),p=(0,H.useRef)(null);at({onCancel:a,initialFocus:p,stopOtherKeys:!1}),(0,H.useEffect)(()=>{p.current?.select()},[]);let m=()=>{let e=l.trim();e.length>0&&o(e,d)};return(0,Ut.createPortal)((0,G.jsx)($e,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,G.jsxs)(cn,{"aria-modal":`true`,role:`dialog`,children:[(0,G.jsx)(ln,{as:`h3`,children:e}),(0,G.jsx)(un,{"aria-label":e,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:p,value:l}),r&&r.length>0&&(0,G.jsx)(dn,{children:r.map(e=>(0,G.jsx)(fn,{"aria-label":e.label,"aria-pressed":e.value===d,$active:e.value===d,$color:e.value,onClick:()=>f(e.value),title:e.label,type:`button`},e.value))}),(0,G.jsxs)(pn,{children:[(0,G.jsx)(Xe,{onClick:a,type:`button`,children:s(`cancel`)}),(0,G.jsx)(mn,{disabled:l.trim().length===0,onClick:m,type:`button`,children:n})]})]})}),document.body)}var cn=o(L)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,ln=o(Qe)`
    margin-bottom: 14px;
    font-size: 13px;
`,un=o(rt)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,dn=o.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,fn=o.button`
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
`,pn=o(et)`
    margin-top: 18px;
`,mn=o(Je)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function hn({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=c(),o=(0,H.useRef)(null);return at({onCancel:r,initialFocus:o}),(0,Ut.createPortal)((0,G.jsx)($e,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,G.jsxs)(_n,{role:`alertdialog`,"aria-modal":`true`,children:[(0,G.jsx)(Qe,{children:a(`the_program_is_running`)}),(0,G.jsx)(vn,{children:t}),(0,G.jsx)(yn,{children:e.map(e=>(0,G.jsx)(gn,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,G.jsxs)(et,{children:[(0,G.jsx)(Ze,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,G.jsx)(Ye,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function gn({program:e,title:t}){let n=oe(e.path,!1,!0);return(0,G.jsxs)(bn,{title:e.path,children:[(0,G.jsx)(xn,{children:n?(0,G.jsx)(Sn,{alt:``,src:n}):(0,G.jsx)(Cn,{})}),(0,G.jsxs)(wn,{children:[(0,G.jsx)(Tn,{children:e.name}),(0,G.jsx)(En,{children:t})]})]})}var _n=o(L)`
    width: min(520px, 100%);
`,vn=o.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,yn=o.div`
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
`,bn=o.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,xn=o.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Sn=o.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Cn=o.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,wn=o.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Tn=o.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,En=o.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;function Dn(e){return Number.isFinite(e)&&e>0?e:0}function On(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function q(e,t){e.volume=t,e.muted=t<=0}function kn(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=Dn(t);return r>0?Math.min(n,r):n}var An=.05;function jn(e,t,n,r){let i=Dn(r);return e||t&&i>0&&n>=i-An?`replay`:t?`play`:`pause`}function Mn(e,t,n,r){return jn(e,t,n,r)}function Nn(e){if(e.byteLength<3)return null;let t=new DataView(e),n=t.getUint8(0);if(n===1){if(e.byteLength<25)return null;let n=t.getInt32(17,!0),r=t.getInt32(21,!0),i=n*r*4;return n<=0||r<=0||e.byteLength<25+i?null:{kind:`frame`,epoch:Number(t.getBigInt64(1,!0)),ptsMs:Number(t.getBigInt64(9,!0)),width:n,height:r,offset:25,byteLength:i}}if(n===2){if(e.byteLength<21)return null;let n=t.getInt32(17,!0);return n<=0||e.byteLength<21+n?null:{kind:`audio`,epoch:Number(t.getBigInt64(1,!0)),ptsMs:Number(t.getBigInt64(9,!0)),byteLength:n,offset:21}}return null}var Pn=`yafm.preview.volume`,Fn=`yafm.preview.volume.audible`,In=null,Ln=null,Rn=new Set;function zn(){return In??=On(ke(Pn,1))}function J(){if(Ln===null){let e=zn(),t=e>0?e:On(ke(Fn,1));Ln=t>0?t:1}return Ln}function Y(e){let t=On(e),n=t!==zn();if(t>0&&t!==J()&&(Ln=t,je(Fn,t)),n){In=t,je(Pn,t);for(let e of Rn)e()}}function Bn(e){return Rn.add(e),()=>{Rn.delete(e)}}function Vn(){return(0,H.useSyncExternalStore)(Bn,zn,zn)}function Hn(){let e=Vn();return{volume:e,changeVolume:e=>Y(e),toggleMute:()=>Y(e>0?0:J())}}function Un(e,t,n){let r=Vn(),[i,a]=(0,H.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,H.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{Y(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:J())}}var Wn={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function Gn(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var X=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??Wn,this.durationMs=n.durationMs??160,this.level=Gn(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=Gn(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=Gn(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},Kn=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new X(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=On(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=On(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),q(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),q(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),q(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||q(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),q(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function qn(e,t,n,r=!0){let i=(0,H.useRef)(null);i.current??=new Kn;let a=i.current;return(0,H.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,H.useEffect)(()=>()=>a.dispose(),[a]),a}function Jn({size:e=16,...t}){return(0,G.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,G.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,G.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,G.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function Yn({size:e=16,...t}){return(0,G.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,G.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,G.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function Xn(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Zn=o.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,Qn=o(Zn)`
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
`,$n=o.button`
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
`,er=o.div`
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
`,tr=o.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,nr=o.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,rr=o.button`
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
`,ir=o.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function ar({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,G.jsxs)(ir,{"data-media-volume":``,onClick:Ne,onKeyUp:Ne,onPointerUp:Ne,children:[(0,G.jsx)(rr,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,G.jsx)(Yn,{size:15}):(0,G.jsx)(Jn,{size:15})}),(0,G.jsx)(tt,{$fill:it(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var or=o.div`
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
`,sr=o.span`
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
`;function cr({src:e,autoplay:t}){let n=c(),r=(0,H.useRef)(null),i=(0,H.useRef)(!1),[o,s]=(0,H.useState)(!1),[l,u]=(0,H.useState)(!1),[d,f]=(0,H.useState)(0),[p,m]=(0,H.useState)(0),[h,g]=(0,H.useState)(!1),{volume:_,changeVolume:v,toggleMute:b}=Hn(),ee=qn(r,_,e,!h);(0,H.useEffect)(()=>{i.current=!1,s(!1),u(!1),f(0),m(0),g(!1)},[e]);let x=()=>{let e=r.current;if(!e)return;let t=ee.isPausing()?`play`:jn(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(s(!1),ee.pause(e)):(t===`replay`&&(e.currentTime=0,m(0)),s(!0),ee.play(e,()=>{r.current===e&&s(!1)}))};return h?(0,G.jsxs)(or,{children:[(0,G.jsx)(lr,{"aria-hidden":!0,children:(0,G.jsx)(a,{size:76})}),(0,G.jsx)(sr,{children:n(`cannot_play_this_format_here`)})]}):(0,G.jsxs)(Z,{onClick:x,onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),children:[(0,G.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;s(!0),ee.play(n,()=>{r.current===n&&s(!1)})},onDurationChange:e=>f(Dn(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;ee.handleEnded(t),s(!1),m(Dn(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(s(!1),g(!0))},onLoadedMetadata:e=>{f(Dn(e.currentTarget.duration)),m(e.currentTarget.currentTime)},onPause:e=>{ee.handlePause(e.currentTarget),s(!1)},onPlay:e=>{ee.handlePlay(e.currentTarget),s(!0)},onSeeked:e=>{m(e.currentTarget.currentTime),s(!e.currentTarget.paused&&!ee.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||m(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),(0,G.jsx)(lr,{"aria-hidden":!0,children:(0,G.jsx)(a,{size:76})}),!o&&(0,G.jsx)($n,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),x()},title:n(`play`),type:`button`,children:(0,G.jsx)(y,{size:28})}),(0,G.jsxs)(er,{$visible:l,onClick:e=>e.stopPropagation(),children:[(0,G.jsxs)(tr,{children:[(0,G.jsx)(`span`,{children:Xn(p)}),(0,G.jsx)(`span`,{children:Xn(d)})]}),(0,G.jsxs)(nr,{children:[(0,G.jsx)(tt,{$fill:it(p,0,d),"aria-label":n(`seek`),max:d,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=kn(Number(e.target.value),Dn(t.duration));t.currentTime=n,m(n)},step:.1,type:`range`,value:Math.min(p,d)}),(0,G.jsx)(ar,{muteLabel:n(`mute`),onToggleMute:b,onVolumeChange:v,unmuteLabel:n(`unmute`),volume:_,volumeLabel:n(`volume`)})]})]})]})}var Z=o(Zn)`
    cursor: pointer;
`,lr=o.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,ur=.08,dr=24;function fr({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=c(),[a,o]=(0,H.useState)(`connecting`),[s,l]=(0,H.useState)(!1),[u,d]=(0,H.useState)(!1),[p,m]=(0,H.useState)(0),[h,g]=(0,H.useState)(0),[_,v]=(0,H.useState)(!1),{volume:b,changeVolume:ee,toggleMute:x}=Un(n,r,e),te=(0,H.useRef)(null),S=(0,H.useRef)(null),C=(0,H.useRef)(null),w=(0,H.useRef)(null),T=(0,H.useRef)(!1),E=(0,H.useRef)(!1),O=(0,H.useRef)(!1),k=(0,H.useRef)(0),ne=(0,H.useRef)(0),A=(0,H.useRef)(r),j=(0,H.useRef)(b),re=(0,H.useRef)(null),ie=(0,H.useRef)(null),ae=(0,H.useRef)([]),oe=(0,H.useRef)(0),se=(0,H.useRef)(null),ce=(0,H.useRef)(!1),M=(0,H.useRef)([]),le=(0,H.useRef)(null),ue=(0,H.useRef)(0),N=(0,H.useRef)(!1),P=(0,H.useRef)(!1),de=(0,H.useRef)(null),F=de.current??=new X(e=>{let t=ie.current;t&&(t.gain.value=e)},0);A.current=r,j.current=b;let I=()=>{M.current=[],le.current=null;let e=ae.current;ae.current=[];for(let t of e){try{t.stop()}catch{}try{t.disconnect()}catch{}}oe.current=0},fe=()=>{let e=re.current;if(!e){try{e=new AudioContext}catch{return null}let t=e.createGain();t.gain.value=F.currentLevel,t.connect(e.destination),re.current=e,ie.current=t}return e.state===`suspended`&&e.resume().catch(()=>void 0),e},pe=(e,t)=>{if(!N.current||j.current<=0||e.length===0)return;let n=fe(),r=ie.current;if(!n||!r||n.state!==`running`)return;let i=n.createBuffer(2,e.length,48e3);i.getChannelData(0).set(e),i.getChannelData(1).set(t);let a=n.createBufferSource();a.buffer=i,a.connect(r);let o=Math.max(n.currentTime+ur,oe.current);a.start(o),oe.current=o+i.duration,ae.current.push(a),a.onended=()=>{ae.current=ae.current.filter(e=>e!==a)}},me=e=>{if(!N.current||j.current<=0)return;let t=Math.floor(e.byteLength/4);if(t<=0)return;let n=new DataView(e),r=new Float32Array(t),i=new Float32Array(t);for(let e=0;e<t;e++){let t=e*4;r[e]=n.getInt16(t,!0)/32768,i[e]=n.getInt16(t+2,!0)/32768}pe(r,i)},he=e=>{ce.current=!0,le.current=null;let t=se.current;se.current=null,t&&(t.onmessage=null,t.onerror=null,t.terminate());let n=e?[e,...M.current]:M.current;M.current=[];for(let e of n)me(e.buffer)},ge=()=>{let e=se.current;if(!e||le.current)return;let t=M.current.shift();if(!t)return;let n=++ue.current,r={id:n,buffer:t.buffer};try{e.postMessage(r,[t.buffer]),le.current={id:n,ptsMs:t.ptsMs}}catch{he(t)}},_e=e=>{let t=le.current;t&&t.id===e.id&&(le.current=null,pe(e.left,e.right),ge())},ve=()=>{if(ce.current)return null;if(se.current)return se.current;if(typeof Worker>`u`)return ce.current=!0,null;let e;try{e=new Worker(new URL(`/assets/pcm.worker-B5PFQG7z.js`,``+import.meta.url),{type:`module`})}catch{return ce.current=!0,null}return e.onmessage=e=>_e(e.data),e.onerror=()=>he(),se.current=e,e},ye=(e,t)=>{if(!N.current||j.current<=0)return;if(!ve()){me(e);return}let n=M.current;n.length>=dr&&n.shift(),n.push({buffer:e,ptsMs:t}),ge()},be=e=>{let t=C.current;if(t&&t.readyState===WebSocket.OPEN)try{t.send(JSON.stringify(e))}catch{}},xe=()=>{P.current&&(P.current=!1,N.current=!1,be({type:`pause`}),I(),F.snap(j.current))};(0,H.useLayoutEffect)(()=>{if(!P.current){if(!s)F.snap(b),b<=0&&I();else if(b<=0){if(F.currentLevel<=0){I();return}F.fadeTo(0,{onComplete:()=>{!P.current&&j.current<=0&&I()}})}else fe(),F.fadeTo(b)}},[b]),(0,H.useEffect)(()=>()=>{P.current=!1,F.cancel();let e=se.current;se.current=null,M.current=[],le.current=null,e&&(e.onmessage=null,e.onerror=null,e.terminate())},[]),(0,H.useEffect)(()=>{let t=!0;o(`connecting`),l(!1),d(!1),m(0),g(0),v(!1),T.current=!1,E.current=!1,O.current=!1,k.current=0,ne.current=0,w.current=null,P.current=!1,N.current=!1,F.cancel(),F.snap(0),I();let n=()=>C.current,r=te.current?.getBoundingClientRect(),i=Math.max(64,Math.min(640,Math.round(r?.width||320))),a=Math.max(48,Math.min(640,Math.round(r?.height||210))),s=()=>{if(!t||E.current)return;E.current=!0,P.current=!1,N.current=!1,F.cancel(),l(!1),o(`error`),I(),F.snap(0);let e=C.current;if(C.current=null,e)try{e.close()}catch{}},c=0,u=null,f=null,p=()=>{c=0;let e=u;if(u=null,!t||!e||e.epoch!==k.current)return;let n=S.current;if(!n)return;let{width:r,height:i}=e;(n.width!==r||n.height!==i)&&(n.width=r,n.height=i,w.current=new ImageData(r,i));let a=w.current??=new ImageData(r,i);a.data.set(new Uint8Array(e.buffer,e.offset,e.byteLength)),f??=n.getContext(`2d`),f?.putImageData(a,0,0),T.current||(T.current=!0,v(!0)),O.current||g(e.ptsMs/1e3)},h=e=>{let t=Nn(e);t&&t.epoch===k.current&&(t.kind===`frame`?(u={...t,buffer:e},c===0&&(c=requestAnimationFrame(p))):ye(e.slice(t.offset,t.offset+t.byteLength),t.ptsMs))},_=e=>{let t;try{t=JSON.parse(e)}catch{return}switch(t.type){case`ready`:{let e=typeof t.width==`number`?t.width:0,n=typeof t.height==`number`?t.height:0,r=S.current;r&&e>0&&n>0&&(r.width=e,r.height=n,w.current=new ImageData(e,n));let i=Dn(t.duration??0);ne.current=i,m(i),o(`ready`),A.current&&(O.current=!1,P.current=!1,F.snap(0),N.current=!0,j.current>0&&fe(),be({type:`play`}),l(!0),j.current>0&&F.fadeTo(j.current));break}case`end`:if(typeof t.epoch==`number`&&t.epoch!==k.current)break;O.current=!0,P.current=!1,N.current=!1,F.cancel(),c!==0&&(cancelAnimationFrame(c),c=0),u=null,l(!1),g(ne.current),I(),F.snap(j.current);break;case`error`:s()}};return(async()=>{let n=await D();if(!t)return;if(!n){s();return}let r;try{r=new WebSocket(`${n}/video?path=${encodeURIComponent(e)}&width=${i}&height=${a}`)}catch{s();return}r.binaryType=`arraybuffer`,C.current=r,r.onmessage=e=>{t&&(typeof e.data==`string`?_(e.data):e.data instanceof ArrayBuffer&&h(e.data))},r.onerror=()=>s(),r.onclose=()=>s()})(),()=>{t=!1,P.current=!1,N.current=!1,F.cancel(),c!==0&&(cancelAnimationFrame(c),c=0),u=null;let e=n();if(C.current=null,e){if(e.readyState===WebSocket.OPEN)try{e.send(JSON.stringify({type:`close`}))}catch{}try{e.close()}catch{}}I(),F.snap(0);let r=re.current;re.current=null,ie.current=null,r&&r.close().catch(()=>void 0)}},[e]);let Se=()=>{if(a===`ready`){if(P.current)P.current=!1,N.current=!0,l(!0),j.current>0&&fe(),F.fadeTo(j.current);else if(s&&!O.current)l(!1),P.current=!0,F.currentLevel>0?F.fadeTo(0,{onComplete:xe}):xe();else{if(O.current){O.current=!1;let e=++k.current;g(0),I(),be({type:`seek`,t:0,epoch:e})}P.current=!1,F.snap(0),N.current=!0,j.current>0&&fe(),be({type:`play`}),l(!0),j.current>0&&F.fadeTo(j.current)}}},Ce=e=>{if(a!==`ready`)return;let t=kn(e,ne.current),n=++k.current;O.current=!1,g(t),I(),N.current=s&&!P.current,be({type:`seek`,t,epoch:n})};return a===`error`?(0,G.jsxs)(or,{children:[t?(0,G.jsx)(`img`,{alt:``,src:t}):(0,G.jsx)(f,{size:64}),(0,G.jsx)(sr,{children:i(`cannot_play_this_format_here`)})]}):(0,G.jsxs)(Qn,{onClick:Se,onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),ref:te,children:[!_&&(t?(0,G.jsx)(or,{children:(0,G.jsx)(`img`,{alt:``,src:t})}):(0,G.jsx)(f,{size:64})),(0,G.jsx)(`canvas`,{ref:S}),a===`ready`&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)($n,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),Se()},title:i(`play`),type:`button`,children:(0,G.jsx)(y,{size:28})}),(0,G.jsxs)(er,{$visible:u,onClick:e=>e.stopPropagation(),children:[(0,G.jsxs)(tr,{children:[(0,G.jsx)(`span`,{children:Xn(h)}),(0,G.jsx)(`span`,{children:Xn(p)})]}),(0,G.jsxs)(nr,{children:[(0,G.jsx)(tt,{$fill:it(h,0,p||0),"aria-label":i(`seek`),max:p||0,min:0,onChange:e=>Ce(Number(e.target.value)),step:.1,type:`range`,value:Math.min(h,p||0)}),(0,G.jsx)(ar,{muteLabel:i(`mute`),onToggleMute:x,onVolumeChange:ee,unmuteLabel:i(`unmute`),volume:b,volumeLabel:i(`volume`)})]})]})]})]})}var pr=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),mr=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),hr=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),gr=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),_r=new Set([...hr,...gr]),vr=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function yr({info:e,width:t,onWidth:n,onWidthCommit:i,open:a=!0,platform:o,videoAudio:s,videoAutoplay:l,selectionNote:u,emptyNote:d}){let p=c(),m=(0,H.useSyncExternalStore)(ne,k,k)?.previewAudioAutoplay??!1,[h,g]=(0,H.useState)(null),[_,v]=(0,H.useState)(!1),b=o===`windows`,[ee,S]=(0,H.useState)(!1),[C,w]=(0,H.useState)(!1),[T,E]=(0,H.useState)(0),[D,A]=(0,H.useState)(0),[re,ce]=(0,H.useState)(null),[M,le]=(0,H.useState)(!1),[ue,N]=(0,H.useState)(!1),P=(0,H.useRef)(null),de=(0,H.useRef)(null),F=(0,H.useRef)(null),I=(0,H.useRef)(null),fe=(0,H.useRef)(n);fe.current=n;let pe=(0,H.useRef)(i);pe.current=i;let[me,he]=(0,H.useState)(()=>{let e=ke(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,H.useEffect)(()=>()=>{F.current?.frame&&cancelAnimationFrame(F.current.frame),I.current?.frame&&cancelAnimationFrame(I.current.frame),F.current=null,I.current=null},[]);let ge=a?e?.path??null:null,_e=ae(ge),ve=ge?Se(ge)?_e:ge:null,ye=e?br(e.name):``,be=!!e&&!e.isDirectory&&pr.has(ye),xe=!!e&&!e.isDirectory&&mr.has(ye),Ce=!!e&&!e.isDirectory&&_r.has(ye),we=!!e&&!e.isDirectory&&vr.has(ye),Te=!!e&&!e.isDirectory&&ye===`pdf`,Ee=j(be?ve:null,512,e?.modified??0),De=Ce&&hr.has(ye),Oe=j(Ce&&!De?ve:null,1024,e?.modified??0),Ae=ie(De?ve:null,e?.modified??0,ye),Me=ie(be||xe?ve:null,e?.modified??0,ye),Ne=se(Te?ve:null,e?.modified??0),Pe=oe(!be&&!xe&&!Ce&&!we&&!Te?ve:null,e?.isDirectory??!1,!0),Fe=Math.max(40,Math.min(me-56,160)),{volume:Ie,changeVolume:Le,toggleMute:Re}=Un(s,l,Me),ze=qn(P,Ie,Me,!!(be&&Me&&!_&&h!==Me));if((0,H.useEffect)(()=>{g(null),v(!1),S(!1),w(!1),E(0),A(0)},[Me]),(0,H.useEffect)(()=>{g(null),v(!1),N(!1)},[ge,s,o]),(0,H.useEffect)(()=>{if(!ve||!we){ce(null),le(!1);return}let e=!0;return le(!0),ce(null),O(ve).then(t=>{e&&(ce(t),le(!1))},()=>{e&&(ce({text:null,truncated:!1,error:p(`could_not_read_this_file`)}),le(!1))}),()=>{e=!1}},[ve,we]),!e&&!d)return null;let Be=()=>{n(320),i?.(320)},Ve=e=>{let n=de.current?.getBoundingClientRect().width??t;F.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},He=e=>{let t=F.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,fe.current(t.latest))})))},Ue=e=>{let t=F.current;F.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,fe.current(t.latest)),t.moved&&pe.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},We=e=>{I.current={y:e.clientY,height:me,latest:me,applied:me,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ge=e=>{let t=I.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,he(t.latest))})))},Ke=e=>{let t=I.current;I.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,he(t.latest)),t.moved&&je(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,G.jsxs)(xr,{$open:a,children:[a&&(0,G.jsx)(Sr,{onPointerDown:Ve,onPointerMove:He,onPointerUp:Ue,onDoubleClick:Be,title:p(`drag_to_resize_double_click_to_reset`)}),(0,G.jsx)(Cr,{$open:a,ref:de,style:{width:a?t:0},children:(0,G.jsxs)(wr,{children:[(0,G.jsx)(r,{size:56}),(0,G.jsx)(`span`,{children:d})]})})]});let qe=()=>{let e=P.current;if(!e)return;let t=ze.isPausing()?`play`:Mn(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(S(!1),ze.pause(e)):(t===`replay`&&(e.currentTime=0,A(0)),S(!0),ze.play(e,()=>{P.current===e&&S(!1)}))};return(0,G.jsxs)(xr,{$open:a,children:[a&&(0,G.jsx)(Sr,{onPointerDown:Ve,onPointerMove:He,onPointerUp:Ue,onDoubleClick:Be,title:p(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(Cr,{$open:a,ref:de,style:{width:a?t:0},children:[(0,G.jsx)(Tr,{style:{height:me},children:be?Me?_?Ee?(0,G.jsx)(`img`,{alt:``,src:Ee}):(0,G.jsx)(f,{size:64}):h===Me?(0,G.jsx)(fr,{path:ve,poster:Ee,videoAudio:s,videoAutoplay:l},Me):(0,G.jsxs)(Qn,{onPointerEnter:()=>w(!0),onPointerLeave:()=>w(!1),children:[(0,G.jsx)(`video`,{autoPlay:l,controls:!1,onClick:qe,onDurationChange:e=>E(Dn(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;ze.handleEnded(t),S(!1),A(Dn(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(ze.handleEnded(e.currentTarget),S(!1),b?g(Me):v(!0))},onLoadedMetadata:e=>{E(Dn(e.currentTarget.duration)),A(e.currentTarget.currentTime)},onPause:e=>{ze.handlePause(e.currentTarget),S(!1)},onPlay:e=>{ze.handlePlay(e.currentTarget),S(!0)},onSeeked:e=>{A(e.currentTarget.currentTime),S(!e.currentTarget.paused&&!ze.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||A(e.currentTarget.currentTime)},playsInline:!0,poster:Ee??void 0,preload:`metadata`,ref:P,src:Me},Me),(0,G.jsx)($n,{$play:!0,$visible:!ee,onClick:qe,title:p(`play`),type:`button`,children:(0,G.jsx)(y,{size:28})}),(0,G.jsxs)(er,{$visible:C,onClick:e=>e.stopPropagation(),children:[(0,G.jsxs)(tr,{children:[(0,G.jsx)(`span`,{children:Xn(D)}),(0,G.jsx)(`span`,{children:Xn(T)})]}),(0,G.jsxs)(nr,{children:[(0,G.jsx)(tt,{$fill:it(D,0,T||0),"aria-label":p(`seek`),max:T||0,min:0,onChange:e=>{let t=P.current;if(!t)return;let n=kn(Number(e.target.value),Dn(t.duration));t.currentTime=n,A(n)},step:.1,type:`range`,value:Math.min(D,T||0)}),(0,G.jsx)(ar,{muteLabel:p(`mute`),onToggleMute:Re,onVolumeChange:Le,unmuteLabel:p(`unmute`),volume:Ie,volumeLabel:p(`volume`)})]})]})]}):Ee?(0,G.jsx)(`img`,{alt:``,src:Ee}):(0,G.jsx)(f,{size:64}):xe?Me?(0,G.jsx)(cr,{autoplay:m,src:Me}):(0,G.jsx)(f,{size:64}):Ce&&(Ae??Oe)?(0,G.jsx)(Er,{children:(0,G.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:Ae??Oe})}):Te&&Ne&&!ue?(0,G.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>N(!0),src:Ne}):Te?(0,G.jsx)(f,{size:64}):we?(0,G.jsx)(Or,{children:M||!re?(0,G.jsx)(Ar,{children:p(`loading`)}):re.error?(0,G.jsx)(Ar,{children:re.error}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(kr,{children:re.text}),re.truncated&&(0,G.jsx)(Ar,{children:p(`showing_the_first_256_kb`)})]})}):Pe?(0,G.jsx)(`img`,{alt:``,height:Fe,src:Pe,width:Fe}):e.isDirectory?(0,G.jsx)(r,{size:Fe}):(0,G.jsx)(x,{name:te(e.name),size:Fe})}),(0,G.jsx)(Dr,{onDoubleClick:()=>{he(210),je(`yafm.preview.media.height`,210)},onPointerDown:We,onPointerMove:Ge,onPointerUp:Ke,title:p(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(jr,{children:[(0,G.jsx)(Mr,{title:e.path,children:e.name}),u&&(0,G.jsx)(Nr,{children:u}),(0,G.jsx)(Pr,{children:e.fields.map(e=>(0,G.jsxs)(Fr,{children:[(0,G.jsx)(Q,{children:e.label}),(0,G.jsx)(Ir,{title:e.value,children:e.time===void 0?e.value:(0,G.jsx)(Ht,{value:e.time})})]},e.label))})]})]})]})}function br(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var xr=o.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Sr=o.div`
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
`,Cr=o.aside`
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
`,wr=o.div`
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
`,Tr=o.div`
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
`,Er=o.div`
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
`,Dr=o.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Or=o.div`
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
`,kr=o.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Ar=o.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,jr=o.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Mr=o.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Nr=o.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Pr=o.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Fr=o.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Q=o.span`
    color: var(--text-muted);
`,Ir=o.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Lr=`application/x-yafm-paths`,Rr=[Lr,`text/uri-list`];function zr(e){return e?.types.some(e=>Rr.includes(e.toLowerCase()))??!1}function Br(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Lr);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Hr).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Vr=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Hr(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Vr?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Ur(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function Wr(e,t,n=!0){e.dataTransfer.setData(Lr,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Ur).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function Gr({items:n,clipboardItems:r,clipboardMove:i,visible:a,position:o,currentDirectory:s,onPosition:l,onPositionCommit:u,onAdd:f,onRemove:p,onClear:m,onClose:h,onCopyToClipboard:g,onTransfer:_}){let v=c(),[y,b]=(0,H.useState)(()=>new Set),[ee,x]=(0,H.useState)(!1),te=(0,H.useRef)(null),S=(0,H.useRef)(0),C=(0,H.useRef)(null),w=(0,H.useMemo)(()=>n.filter(e=>y.has(e.path)),[n,y]),T=(0,H.useMemo)(()=>r.filter(e=>y.has(e.path)),[r,y]),E=(0,H.useRef)(null);if((0,H.useEffect)(()=>{if(!a)return;let e=(e,t)=>{let n=E.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&zr(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Br(t);n.length!==0&&(t.preventDefault(),f(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[a,f]),(0,H.useEffect)(()=>()=>{S.current!==0&&cancelAnimationFrame(S.current),S.current=0,C.current=null},[]),!a)return null;let D=new Set([...n,...r].map(e=>e.path)),O=D.size>0&&[...D].every(e=>y.has(e)),k=D.size,ne=e=>{b(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},A=()=>{b(O?new Set:D)},j=e=>{te.current={x:e.clientX,y:e.clientY,left:o.x,top:o.y},e.currentTarget.setPointerCapture(e.pointerId),x(!0)},re=e=>{let t=te.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));C.current={x:n,y:r},S.current===0&&(S.current=requestAnimationFrame(()=>{S.current=0,C.current&&l(C.current)}))},ie=e=>{if(te.current){if(te.current=null,S.current!==0&&(cancelAnimationFrame(S.current),S.current=0),C.current){let e=C.current;C.current=null,l(e),u?.(e)}x(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},ae=()=>{let e=w.map(e=>e.path);e.length!==0&&(p(e),b(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},oe=()=>{let e=w.map(e=>e.path);e.length!==0&&g(e)},se=()=>{let e=new Map;for(let t of w)e.set(t.path,!0);for(let t of T)e.has(t.path)||e.set(t.path,i);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&_(t,s,!0),n.length>0&&_(n,s,!1),b(new Set)},ce=(t,n)=>{let r=y.has(t.path);return(0,G.jsxs)(ni,{$checked:r,draggable:!0,onClick:()=>ne(t.path),onDragStart:e=>{Wr(e,r&&y.size>0?[...new Set([...w,...T].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,G.jsx)(ri,{$checked:r,onClick:e=>{e.stopPropagation(),ne(t.path)},type:`button`,children:r&&(0,G.jsx)(e,{size:8})}),(0,G.jsx)(Ke,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,G.jsxs)(ii,{children:[(0,G.jsx)(ai,{children:t.name}),(0,G.jsx)(oi,{children:ye(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},M=e=>{zr(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,G.jsxs)(Kr,{$dragging:ee,"data-tray":`true`,ref:E,style:{left:o.x,top:o.y},onDragEnter:M,onDragOver:M,onDrop:e=>{let{paths:t}=Br(e);t.length>0&&(e.preventDefault(),f(t))},children:[(0,G.jsxs)(qr,{onPointerDown:j,onPointerMove:re,onPointerUp:ie,children:[(0,G.jsxs)(Jr,{children:[(0,G.jsx)(d,{size:12}),v(`tray`),(0,G.jsx)(Pt,{filled:!0,padding:`0 5px`,tone:`count`,children:k})]}),(0,G.jsxs)(Yr,{onPointerDown:e=>e.stopPropagation(),children:[(0,G.jsx)(Xr,{onClick:A,title:v(O?`select_none`:`select_all`),type:`button`,children:v(O?`none`:`all`)}),(0,G.jsx)(Xr,{onClick:m,title:v(`remove_everything_from_the_tray`),type:`button`,children:v(`clear`)}),(0,G.jsx)(Zr,{onClick:h,title:v(`hide_the_tray`),type:`button`,children:(0,G.jsx)(t,{size:10})})]})]}),(0,G.jsxs)(Qr,{children:[(0,G.jsxs)(ei,{children:[v(`in_this_app`),(0,G.jsx)(Pt,{filled:!0,padding:`0 5px`,tone:`count`,children:n.length})]}),n.length===0&&(0,G.jsx)($r,{children:v(`drag_files_or_folders_here`)}),n.map(e=>ce(e,!0)),r.length>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(ei,{$clipboard:!0,children:[v(`clipboard`),(0,G.jsx)(Pt,{filled:!0,padding:`0 5px`,tone:`count`,children:r.length}),i&&(0,G.jsx)(ti,{children:v(`cut`)})]}),r.map(e=>ce(e,i))]})]}),(0,G.jsxs)(si,{children:[(0,G.jsx)(ci,{$plain:!0,disabled:w.length===0,onClick:oe,title:v(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:v(`to_clipboard`)}),(0,G.jsx)(ci,{disabled:y.size===0||!s,onClick:se,type:`button`,children:v(`move_here`)}),(0,G.jsx)(ci,{$danger:!0,disabled:w.length===0,onClick:ae,type:`button`,children:v(`remove`)})]})]})}var Kr=o.div`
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
`,qr=o.div`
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
`,Jr=o.span`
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
`,Yr=o.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,Xr=o.button`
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
`,Zr=o.button`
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
`,Qr=o.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,$r=o.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,ei=o.div`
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
`,ti=o.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,ni=o.div`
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
`,ri=o.button`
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
`,ii=o.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,ai=o.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,oi=o.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,si=o.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,ci=o.button`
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
`,li=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function ui(e,t){return Ae(e,t)}function di(e,t){return!!e&&(t===`modified`||t===`created`)}function fi(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function pi(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:li.compare(String(t),String(r));return i?-a:a}function mi(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function hi(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function gi(e){return{labels:e.labels,fields:hi(e)}}function _i(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function vi(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!ui(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(di(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=fi(t,o,n.sort));s.sort((t,r)=>pi(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function yi(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!ui(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(di(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=fi(t,r,i.sort)}for(let e of l)d[e]=fi(t,e,i.sort);l.sort((e,t)=>pi(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];pi(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function bi(e,t){return e.isDirectory?Be(t,e.fullPath,e.name):e.name}function xi(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return Si(a,e,0,e.length,t,n,r,i),a}function Si(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?Be(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?We(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function Ci(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=bi(e[r],t);return n}function $(e,t,n,r,i){for(let a=n;a<r;a++)e.push(bi(t[a],i))}var wi=8e3,Ti=null,Ei=!1,Di=1,Oi=new Map;function ki(){return!Ei&&typeof Worker<`u`}function Ai(){Ei=!0;let e=Ti;if(Ti=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...Oi.values()];Oi.clear();for(let e of t)e.onFailed()}function ji(){if(Ti)return Ti;if(Ei||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-C9flG6rK.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=Oi.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(Oi.delete(t.client),n.onFailed()))},e.onerror=()=>Ai(),e.onmessageerror=()=>Ai(),Ti=e,e}catch{return Ei=!0,null}}function Mi(e,t){if(!ji())return null;let n=Di++;Oi.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{Ti?.postMessage(e)}catch{Ai()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,Oi.delete(n),Ti)){let e={type:`dispose`,client:n};try{Ti.postMessage(e)}catch{}}}}}var Ni=200,Pi=3e3,Fi=new Set,Ii={},Li=`yafm.columnWidths`,Ri=64,zi=720,Bi=160;function Vi({listing:t,loading:n,error:r,find:i=Oe,view:a,showImages:o,imageStripHeight:s=190,onImageStripHeight:l,onSort:u,onSetTags:d,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:h,showCheckboxes:g=!0,openOnSingleClick:_=!1,shortcuts:v=C(),enableShortcuts:y=!0,refreshToken:ee=0,onRefresh:x,onRename:te,onClipboardChanged:D,cutPaths:O=Fi,onTransfer:k,onAddToTray:ne,platform:A,onAddFavorite:j,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:oe,onAddToStartMenu:se,onPaste:he,confirmDelete:_e=!1,previewVideoAudio:ye=!1,previewVideoAutoplay:Se=!0,showDetails:Te=!0,onPreviewInfo:Ee,onActivate:Ae,groupOf:Ne,onGridScroll:Be,gridFooter:Ue,allowBackgroundMenu:Ke=!0,readOnly:Je=!1,onSelectionChange:Ye,onSelectionCountChange:Xe,selectionMenuRequest:Ze,selectionMenuId:Qe,singleSelect:L=!1,pendingRename:$e=null,pendingRenameToken:et=0,selectMatchesToken:tt=0,selectRequest:nt=null,onLoadMore:rt,onLoadRest:it,onEnsureComplete:at,busyPaths:R=Ii}){let z=c(),ut=qe(),dt=(0,H.useRef)(null),ft=(0,H.useRef)(null),gt=(0,H.useRef)(null),_t=(0,H.useRef)(0),vt=(0,H.useRef)(null),B=(0,H.useRef)(null),yt=(0,H.useRef)(0),xt=(0,H.useRef)(null),[Ct,Dt]=(0,H.useState)({top:0,height:640}),V=(0,H.useRef)(null),jt=(0,H.useRef)(!1),Mt=(0,H.useRef)(!1),Nt=(0,H.useRef)(null),Pt=(0,H.useRef)(null),[Ft,It]=(0,H.useState)(null),Rt=lt(s,l),[zt,Bt]=(0,H.useState)(Ni),[U,W]=(0,H.useState)(()=>new Set),[Vt,Ht]=(0,H.useState)(()=>Me(Li)??{}),Ut=(0,H.useRef)(U),Wt=(0,H.useRef)([]);Ut.current=U,(0,H.useEffect)(()=>Ye?.([...U]),[U,Ye]),(0,H.useEffect)(()=>Xe?.(U.size),[U,Xe]),(0,H.useEffect)(()=>{let e=Ze;if(!e||e.token===qt.current)return;qt.current=e.token;let t=[...Ut.current].filter(e=>!Lt(R,e));t.length!==0&&(Kt({x:e.x,y:e.y,paths:t,background:!1}),F().then(fn,()=>fn(!1)))},[R,Ze]);let[Gt,Kt]=(0,H.useState)(null),qt=(0,H.useRef)(0),[Jt,Xt]=(0,H.useState)(null),[Zt,Qt]=(0,H.useState)(null),[K,$t]=(0,H.useState)(null),[en,tn]=(0,H.useState)(null),nn=(0,H.useRef)(en);nn.current=en;let rn=(0,H.useRef)(0),an=(0,H.useRef)(Ae);an.current=Ae;let[on,cn]=(0,H.useState)(()=>{let e=ke(`yafm.preview.width`,320);return e>=220?e:320}),ln=(0,H.useCallback)(e=>{cn(e)},[]),un=(0,H.useCallback)(e=>{je(`yafm.preview.width`,e)},[]),[dn,fn]=(0,H.useState)(!1),pn=(0,H.useCallback)((e,t)=>{let n=[...Ut.current];n.length!==0&&(Kt({x:e,y:t,paths:n,background:!1}),F().then(fn,()=>fn(!1)))},[]);(0,H.useEffect)(()=>{if(Qe)return Fe(Qe,U.size>0?pn:null),()=>Fe(Qe,null)},[Qe,U,pn]),(0,H.useEffect)(()=>{W(new Set),tn(null),Kt(null),V.current=null},[t?.path]),(0,H.useEffect)(()=>{W(new Set),tn(null),V.current=null},[ee]);let mn=i.query.length>0,gn=(0,H.useMemo)(()=>st.filter(e=>a.columns?.includes(e.id)),[a.columns]),_n=a.columns?.includes(`linkTarget`)??!1,vn=(0,H.useCallback)(e=>Math.min(zi,Math.max(Ri,Vt[e.id]??e.width)),[Vt]),yn=(0,H.useMemo)(()=>`minmax(160px, 1fr) ${gn.map(e=>`${vn(e)}px`).join(` `)}`.trim(),[gn,vn]),bn=(0,H.useRef)(null),xn=(0,H.useRef)(null),Sn=()=>Math.floor(xn.current?.getBoundingClientRect().width??Bi),Cn=e=>{let t=gn[0];t&&(e.preventDefault(),e.stopPropagation(),bn.current={left:{id:t.id,start:vn(t)},startX:e.clientX,nameStart:Sn()})},wn=(e,t)=>{let n=gn[t],r=gn[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),bn.current={left:{id:n.id,start:vn(n)},right:{id:r.id,start:vn(r)},startX:e.clientX,nameStart:0})},Tn=e=>Ht(t=>{let n={...t};return delete n[e],De(Li,n),n});(0,H.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=bn.current;if(!n)return;let r=t-n.startX;Ht(e=>{if(!n.right){let t=Math.max(0,n.nameStart-Bi),i=Math.min(Math.min(zi,n.left.start+t),Math.max(Ri,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(zi,Math.max(Ri,n.left.start+r)),a=Math.min(Math.min(zi,t-Ri),Math.max(Math.max(Ri,t-zi),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{bn.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{bn.current&&(e!==0&&(cancelAnimationFrame(e),n()),bn.current=null,Ht(e=>(De(Li,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,H.useEffect)(()=>{let e=()=>Ht(()=>(De(Li,{}),{}));return window.addEventListener(ct,e),()=>window.removeEventListener(ct,e)},[]);let En=(0,H.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Dn=i?.mode??`dim`,On=(0,H.useDeferredValue)(En),q=(0,H.useMemo)(()=>({searching:mn,query:On,mode:Dn,sort:a.sort,descending:a.sortDescending,ordered:t?.ordered??!1}),[mn,On,Dn,a.sort,a.sortDescending,t?.ordered]),kn=(0,H.useMemo)(()=>mi(q),[q]),[An,jn]=(0,H.useState)(!1),[Mn,Nn]=(0,H.useState)(null),Pn=(0,H.useRef)(null),Fn=(0,H.useRef)(0),In=(0,H.useRef)(``),Ln=(0,H.useRef)(null),Rn=(0,H.useRef)(0),zn=(0,H.useRef)(null),J=(t?.entries.length??0)>8e3&&!An&&ki(),Y=(0,H.useMemo)(()=>{if(!t)return null;let e=a.sort===`type`,n=[t.path,t.signature,t.tags,t.folderSizes,t.counts,ut,z],r=zn.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=t.entries.length&&(r.entries.length===0||r.entries[0]===t.entries[0]&&r.entries[r.entries.length-1]===t.entries[r.entries.length-1]);if(r&&o&&(!e||r.types))return t.entries.length>r.entries.length&&Si(r.data,t.entries,r.entries.length,t.entries.length,t,ut,z,r.types),r.entries=t.entries,{data:r.data,generation:r.generation,count:t.entries.length,types:r.types};let s=e||(r?.types??!1),c=xi(t.entries,t,ut,z,s),l=++Rn.current;return zn.current={shape:n,entries:t.entries,data:c,generation:l,types:s},{data:c,generation:l,count:t.entries.length,types:s}},[t?.entries,t?.path,t?.signature,t?.tags,t?.folderSizes,t?.counts,a.sort===`type`,ut,z]),Bn=(0,H.useRef)(Y);Bn.current=Y,(0,H.useEffect)(()=>{if(!J||Pn.current)return;let e=Mi(e=>{e.generation===Bn.current?.generation&&e.request===Fn.current&&Nn({...e,specKey:In.current})},()=>jn(!0));e?(Pn.current=e,Ln.current=null,Nn(null)):jn(!0)},[J]),(0,H.useEffect)(()=>{let e=Pn.current;if(!J||!e||!Y)return;let t=Ln.current;!t||t.generation!==Y.generation?(e.snapshot(Y.generation,gi(Y.data)),Ln.current={generation:Y.generation,length:Y.count}):t.length<Y.count?(e.append(Y.generation,_i(Y.data,t.length,Y.count)),Ln.current={generation:Y.generation,length:Y.count}):t.length>Y.count&&(e.snapshot(Y.generation,gi(Y.data)),Ln.current={generation:Y.generation,length:Y.count})},[J,Y?.generation,Y?.count]),(0,H.useEffect)(()=>{let e=Pn.current;if(!J||!e||!Y)return;let t=++Fn.current;In.current=kn,e.query(Y.generation,t,q)},[J,Y?.generation,Y?.count,q,kn]),(0,H.useEffect)(()=>()=>{Pn.current?.dispose(),Pn.current=null,Ln.current=null},[]);let Vn=(0,H.useRef)(null),Hn=(0,H.useMemo)(()=>{if(!Y||J)return null;let e=Vn.current,t=Y.data;if(e&&e.generation===Y.generation&&e.specKey===kn&&e.matched.length<=Y.count){if(e.matched.length<Y.count){let n=yi(t.labels,t,e,e.matched.length,q);return Vn.current={generation:Y.generation,specKey:kn,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=vi(t.labels,t,q);return Vn.current={generation:Y.generation,specKey:kn,order:n.order,matched:n.matched},n},[Y,J,q,kn]),Un=J&&!(Mn&&Y&&Mn.generation===Y.generation&&Mn.specKey===kn&&Mn.matched.length===Y.count),Wn=(0,H.useRef)(null),Gn=(0,H.useRef)(!1),X=(0,H.useMemo)(()=>{if(!t||!Y)return Gn.current=!1,[];let e=Mn,n=J&&e!==null&&e.generation===Y.generation&&e.specKey===kn&&e.matched.length===Y.count;if(J&&!n){let e=Wn.current,n=e!==null&&e.path===t.path&&e.entries.length<=t.entries.length&&(e.entries===t.entries||e.entries.length===0||e.entries[0]===t.entries[0]&&e.entries[e.entries.length-1]===t.entries[e.entries.length-1]);return Gn.current=!n,n&&e?e.rows:[]}let r=J?e===null?null:{order:e.order,matched:e.matched}:Hn;if(!r)return Gn.current=!1,[];Gn.current=!1;let i=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,a=t.repositories?new Set(t.repositories):null,o=[t.path,t.signature,t.tags,t.git,t.repositories,ut,O,q.searching,q.query],s=(e,n)=>{let o=e.isDirectory?He(ut,e.fullPath):void 0,s=o?.name||e.name;return{entry:e,place:o,label:s,ranges:q.searching&&r.matched[n]===1?Pe(s,q.query):null,tags:t.tags[e.name]??[],git:i?.get(e.name.toLowerCase())??null,repository:e.isDirectory&&(a?.has(e.name)??!1),cut:O.has(e.fullPath)}},c=Wn.current,l=c!==null&&o.length===c.shape.length&&o.every((e,t)=>e===c.shape[t]),u=c!==null&&l&&c.entries.length<=t.entries.length&&(c.entries.length===0||c.entries[0]===t.entries[0]&&c.entries[c.entries.length-1]===t.entries[c.entries.length-1]),d=c&&u?c.byIndex:Array(t.entries.length),f=Array(r.order.length);for(let e=0;e<r.order.length;e++){let n=r.order[e],i=d[n];i||(i=s(t.entries[n],n),d[n]=i),f[e]=i}return Wn.current={shape:o,entries:t.entries,path:t.path,byIndex:d,rows:f},f},[t?.entries,t?.tags,t?.path,t?.signature,t?.git,t?.repositories,ut,O,q,kn,Y,J,Mn,Hn]),Kn=Gn.current,qn=n&&!t||Kn;Wt.current=X,(0,H.useEffect)(()=>{tt!==0&&W(new Set(Wt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[tt]);let Jn=Math.max(40,a.iconSize+20),Yn=(rt!==void 0||it!==void 0)&&!mn?Math.max(X.length,t?.total??0):X.length,Xn=Math.min(Math.max(0,Math.floor(Ct.top/Jn)-4),Yn),Zn=Math.min(Yn,Xn+Math.ceil(Ct.height/Jn)+10),Qn=Math.min(Zn,X.length),$n=(0,H.useMemo)(()=>X.slice(Math.min(Xn,X.length),Qn),[X,Xn,Qn]),er=Math.max(0,Zn-Math.max(Xn,X.length));(0,H.useEffect)(()=>{Un||X.length===0||Yn<=X.length||(Xn>=X.length?it?it():rt?.():Zn>=X.length&&rt?.())},[rt,it,X.length,Yn,Xn,Zn,Un]),(0,H.useEffect)(()=>{let e=B.current;if(!e||a.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Dt({top:0,height:e.clientHeight});let t=()=>Dt(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,H.useEffect)(()=>{Dt(e=>({...e,top:0})),B.current&&B.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,H.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=X.findIndex(e=>e.entry.fullPath===i.currentPath),t=B.current;if(e<0||!t)return;let n=e*Jn;(n<t.scrollTop||n+Jn>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else dt.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,X,Jn]);let[tr,nr]=(0,H.useState)({section:0,line:0}),[rr,ir]=(0,H.useState)({columns:0,header:44,gap:10,margin:22}),ar=(0,H.useRef)(null),or=a.mode===`grid`,sr=(0,H.useMemo)(()=>{if(!or)return[];if(!Ne)return Re(X,ze,e=>e.entry);let e=[];for(let t of X){let n=Ne(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[X,or,Ne]);(0,H.useLayoutEffect)(()=>{let e=Nt.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:rr.margin;ir(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,cr]=(0,H.useState)(0);(0,H.useEffect)(()=>{let e=Nt.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>cr(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let Z=(0,H.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,rr.columns),{header:n,gap:r,margin:i}=rr,o=0;return{items:sr.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===sr.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[sr,rr,a.gridSize]),lr=(0,H.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Z;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(tr.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(tr.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[Z,tr]),ur=(0,H.useRef)(null);(0,H.useLayoutEffect)(()=>{let e=Nt.current,t=ar.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=ra(Z,Math.max(0,r-e.clientHeight/2));nr(e=>e.section===i.section&&e.line===i.line?e:i)},[Z.columns,Z.tile,Z.header,Z.gap,Z.margin]),(0,H.useLayoutEffect)(()=>{let e=ur.current,t=Nt.current,n=ar.current;if(ur.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[tr]);let dr=(0,H.useRef)(0),fr=(0,H.useCallback)(e=>{dr.current===0&&(dr.current=requestAnimationFrame(()=>{dr.current=0;let t=ar.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=lr;if(r<a-2||r+i*1.5>a+o){let e=ra(Z,Math.max(0,r-i));nr(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&rt?.()}))},[Z,lr,rt]);(0,H.useEffect)(()=>()=>{yt.current!==0&&cancelAnimationFrame(yt.current),dr.current!==0&&cancelAnimationFrame(dr.current)},[]);let pr=(0,H.useCallback)(e=>{for(let t=0;t<Z.items.length;t++){let n=Z.items[t].section.items.findIndex(t=>ge(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Z.columns),i=Z.items[t].start+(r>0?Z.header+r*(Z.tile+Z.gap):0);return ur.current={top:i},nr({section:t,line:r}),!0}return!1},[Z]),mr=(0,H.useCallback)(e=>{let t=e.filter(e=>X.some(t=>ge(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=X.findIndex(e=>ge(e.entry.fullPath,n));return W(new Set(t)),V.current=n,a.mode===`list`&&B.current&&r>=0?B.current.scrollTo({top:Math.max(0,r*Jn-B.current.clientHeight/2),behavior:`instant`}):pr(n),!0},[X,Jn,a.mode,pr]);(0,H.useEffect)(()=>{let e=ft.current;e&&e.length!==0&&mr(e)&&(ft.current=null)},[mr]);let hr=(0,H.useRef)(0);(0,H.useEffect)(()=>{nt&&ge(nt.directory,t?.path??``)&&nt.token!==hr.current&&mr(nt.paths)&&(hr.current=nt.token)},[nt,t?.path,mr]),(0,H.useEffect)(()=>{ur.current=null,nr({section:0,line:0}),Nt.current&&Nt.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,H.useEffect)(()=>{tr.section<sr.length||(ur.current=null,nr({section:0,line:0}),Nt.current&&Nt.current.scrollTo({top:0,behavior:`instant`}))},[sr.length,tr.section]),(0,H.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&pr(i.currentPath)},[i.currentPath,pr,a.mode]);let gr=(0,H.useMemo)(()=>X.some(e=>!e.entry.isDirectory&&Ie(e.entry.name)),[X]),_r=Ot(o&&a.mode===`list`&&gr),vr=(0,H.useMemo)(()=>o||_r.mounted?X.filter(e=>!e.entry.isDirectory&&Ie(e.entry.name)):[],[X,o,_r.mounted]),br=vr.length,xr=(0,H.useMemo)(()=>vr.map(e=>e.entry.fullPath),[vr]),Sr=(0,H.useMemo)(()=>vr.slice(0,zt),[vr,zt]),Cr=(0,H.useMemo)(()=>o||_r.mounted?Re(Sr,Le,e=>e.entry):[],[Sr,o,_r.mounted]),wr=(0,H.useMemo)(()=>Cr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Cr]),Tr=xr.filter(e=>U.has(e)).length,Er=xr.length>0&&Tr===xr.length,Dr=Tr>0&&!Er;(0,H.useEffect)(()=>{Bt(Ni),gt.current=null,window.clearTimeout(_t.current)},[t?.path]),(0,H.useEffect)(()=>{o&&a.mode===`list`||(jt.current=!1)},[o,a.mode]);let Or=(0,H.useMemo)(()=>X.map(e=>e.entry.fullPath),[X]),kr=(0,H.useMemo)(()=>or?sr.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Or,[Or,or,sr]),Ar=X.length>0&&U.size>=X.length,jr=U.size>0&&!Ar,Mr=!at||mn||(t?.entries.length??0)>=(t?.total??0),Nr=e=>{if(L)return;if(!Mr){gt.current=e,at?.(),window.clearTimeout(_t.current),_t.current=window.setTimeout(()=>{gt.current&&(gt.current=null,W(new Set(Wt.current.map(e=>e.entry.fullPath))))},Pi);return}let t=e===`rows`?Or:xr;window.clearTimeout(_t.current),gt.current=null,W(new Set(t)),V.current=t[0]??null};(0,H.useEffect)(()=>{let e=gt.current;if(!e||!Mr)return;window.clearTimeout(_t.current),gt.current=null;let t=e===`rows`?X.map(e=>e.entry.fullPath):xr;W(new Set(t)),V.current=t[0]??null},[xr,X,Mr]);let Pr=()=>{L||(Ar?Hr():Nr(`rows`))},Fr=(0,H.useCallback)((e,t)=>{L||e.length===0||(W(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(V.current=e[0]??null))},[L]),Q=t?.path??``,Ir=(0,H.useCallback)((e,t)=>{if(L){V.current=t,W(new Set([t]));return}let n=e.ctrlKey||e.metaKey;W(r=>{if(e.shiftKey&&V.current!==null){let e=Or.indexOf(V.current),i=Or.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Or[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),V.current=t,e}return V.current=t,new Set([t])})},[Or,L]),Lr=(0,H.useCallback)((e,t)=>{Mt.current=!1,Ir(e,t)},[Ir]),Rr=(0,H.useCallback)((e,t)=>{Mt.current=!0,Ir(e,t)},[Ir]),Vr=(0,H.useCallback)(e=>{L?(V.current=e,W(new Set([e]))):(V.current=e,W(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[L]),Hr=(0,H.useCallback)(()=>{V.current=null,Mt.current=!1,gt.current=null,window.clearTimeout(_t.current),W(new Set)},[]);(0,H.useEffect)(()=>{if(et===0||!$e||rn.current===et||!t?.entries.some(e=>e.fullPath===$e))return;rn.current=et,V.current=$e,W(new Set([$e])),tn({path:$e,value:we($e)});let e=X.findIndex(e=>e.entry.fullPath===$e),n=B.current;if(!(e<0||!n)){if(a.mode===`list`){let t=e*Jn;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape($e)}"]`)?.scrollIntoView({block:`nearest`})})}},[B,t,$e,et,Jn,X,a.mode]),(0,H.useEffect)(()=>{if(!en)return;let e=X.findIndex(e=>e.entry.fullPath===en.path),t=B.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Jn;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(en.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[B,en,Jn,X,a.mode]);let Ur=(0,H.useCallback)(()=>Kt(null),[]),Gr=(0,H.useCallback)((e,t)=>{Lt(R,e.fullPath)||(e.isDirectory?f(e.fullPath,w(t)):p?.(e.fullPath,w(t)))},[R,f,p]),Kr=(0,H.useCallback)((e,t,n)=>{Lt(R,e.fullPath)||It({entry:e,x:t,y:n})},[R]),qr=(0,H.useRef)(null),Jr=(0,H.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=U.has(n)?[...U]:[n];r.some(e=>Lt(R,e))?e.preventDefault():Wr(e,r)},[R,U]),Yr=(0,H.useCallback)(e=>{if(!zr(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);qr.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),Xr=(0,H.useCallback)(e=>{if(Je)return;let{paths:t,move:n}=Br(e),r=qr.current??Q;qr.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[Q,k,Je]),Zr=(0,H.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),Je||Lt(R,t??Q)||!t&&!Ke||t&&Lt(R,t))return;let n=Ut.current;t&&!n.has(t)&&W(new Set([t])),t&&(V.current=t);let r=t?n.has(t)?[...n]:[t]:[];Kt({x:e.clientX,y:e.clientY,paths:r,background:!t}),F().then(fn,()=>fn(!1))},[Ke,R,Q]),Qr=(0,H.useCallback)(()=>x?.(),[x]),$r=(e,t)=>{V.current=e,W(new Set([e])),t&&tn({path:e,value:we(e)}),Qr()},ei=Jt&&(0,G.jsx)(Yt,{initialDirectory:Q,initialName:Jt.name,onCancel:()=>Xt(null),onCompress:async e=>{let t=await I(Jt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(de(t.error??z(`could_not_create_the_archive`)),!1):($r(t.path,!1),!0)}}),ti=Zt&&(0,G.jsx)(sn,{confirmLabel:z(`git_commit`),initial:``,onCancel:()=>Qt(null),onConfirm:e=>{let t=Zt;Qt(null),Ve(Q,e,t).then(e=>{e.ok?Qr():de(e.message??z(`git_operation_failed`))})},title:z(`git_commit_message`)}),ni=async(e,t=!1)=>{let n=e.filter(e=>!Lt(R,e));if(n.length===0)return;let r=t;if(e.some(ve)){let t=[];for(let n of e)if(!ve(n))t.push(n);else{if(Wt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){de(z(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await T(n))}catch(e){de(e instanceof Error?e.message:z(`the_file_could_not_be_copied`));return}}n=t,r=!1}await N(n,r)&&(fn(!0),D?.())},ri=async e=>{if(!e||Lt(R,e))return;let t=await fe(e);t.cancelled||(t.ok?(ft.current=t.created,Qr(),he?.()):de(z(`nothing_on_the_clipboard_could_be_pasted_here`)))},ii=async(e,t=!1)=>{if(!Q)return;let n=e===null?await ue(Q,t):await me(Q,e);!n.ok||n.path===null?de(n.error??z(`could_not_create_the_item`)):(V.current=n.path,W(new Set([n.path])),tn({path:n.path,value:we(n.path)}),Qr())},ai=e=>{Lt(R,e.fullPath)||(W(new Set([e.fullPath])),V.current=e.fullPath,tn({path:e.fullPath,value:e.name}))},oi=(0,H.useCallback)(e=>tn(t=>t&&{...t,value:e}),[]),si=(0,H.useCallback)(()=>tn(null),[]),ci=(0,H.useCallback)(async()=>{let e=nn.current;if(tn(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Wt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Lt(R,e.path))return;let r=await M(e.path,t);r.ok?(Hr(),r.path&&te?.(e.path,r.path),Qr(),window.setTimeout(()=>Qr(),250)):de(r.error??z(`could_not_rename_the_entry`))},[R,Hr,te,Qr,z]),li=async(e,t=!1)=>{let n=e.filter(e=>!Lt(R,e));if(n.length===0||(t||_e)&&!await ui(n,t))return;let r=t,i=await P(n,r);if(!i.ok&&i.needsPermanent){if(!await ui(n,!0))return;r=!0,i=await P(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await di(n,r,i.running??[],!1))return;i=await P(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await di(n,r,i.running??[],!0);else if(i.ok)Hr(),Qr();else{if(i.cancelled){Qr();return}de(i.error??z(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},ui=(0,H.useCallback)((e,t)=>new Promise(n=>$t({paths:e,permanent:t,resolve:n})),[]),di=(0,H.useCallback)((e,t,n,r)=>new Promise(i=>$t({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),fi=(0,H.useCallback)(e=>{$t(t=>(t?.resolve(e),null))},[]),pi=(0,H.useCallback)(()=>Mt.current&&Pt.current!==null,[]),hi=(0,H.useCallback)(()=>pi()?wr:kr,[pi,wr,kr]),bi=(0,H.useCallback)(e=>{let t=pi(),n=t?Pt.current:a.mode===`grid`?Nt.current:B.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=hi();if(r.length===0)return;let i=V.current&&r.includes(V.current)?V.current:U.size===1?[...U][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Ui(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(W(new Set([u])),V.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[hi,U,pi,a.mode]);(0,H.useEffect)(()=>{if(!y||Gt)return;let e=e=>{if(S(e.target))return;an.current?.();let t=b(e),n=[...U],r=n.length===1?X.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),bi(t.slice(5));else if(t===`home`||t===`end`){let n=hi();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];W(new Set([r])),V.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else E(v,`copy`,t)&&i(()=>{n.length>0&&ni(n)}),!Je&&E(v,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&le(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&W(new Set(e.created)),Qr())})}),E(v,`cut`,t)&&i(()=>{n.length>0&&ni(n,!0)}),!Je&&E(v,`paste`,t)&&i(()=>void ri(Q)),!Je&&E(v,`delete`,t)&&i(()=>{n.length>0&&li(n)}),!Je&&E(v,`deletePermanently`,t)&&i(()=>{n.length>0&&li(n,!0)}),E(v,`selectAll`,t)&&i(()=>{Nr(jt.current&&o&&xr.length>0?`previews`:`rows`)}),E(v,`invertSelection`,t)&&i(()=>{W(new Set(Or.filter(e=>!U.has(e)))),V.current=Or[0]??null}),!Je&&E(v,`rename`,t)&&r&&i(()=>void ai(r)),E(v,`open`,t)&&r&&!Lt(R,r.fullPath)&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),!Je&&E(v,`newFolder`,t)&&i(()=>void ii(null)),!Je&&E(v,`terminal`,t)&&i(()=>void pe(Q)),!Je&&E(v,`properties`,t)&&i(()=>void ce(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Or,R,ni,ii,Q,y,Gt,f,p,hi,ri,xr,Je,li,ai,X,U,v,o,bi]);let Ci=K?.running?(0,G.jsx)(hn,{confirmLabel:K.permanent?z(`delete`):z(`move`),message:K.blocked?z(`programs_are_using_target_close_them_and_try_again`,{programs:oa(K.programs),target:K.paths.length===1?z(`this_item`):z(`count_items`,{count:K.paths.length})}):z(`programs_are_using_target_continue`,{programs:oa(K.programs),target:K.paths.length===1?z(`this_item`):z(`count_items`,{count:K.paths.length})}),onCancel:()=>fi(!1),onConfirm:K.blocked?void 0:()=>fi(!0),programs:K.programs??[]}):K?(0,G.jsx)(ot,{confirmLabel:K.permanent?z(`delete`):z(`move`),danger:K.permanent,message:K.permanent?z(`permanently_delete_target_this_cannot_be_undone`,{target:K.paths.length===1?z(`this_item`):z(`count_items`,{count:K.paths.length})}):z(`move_target_to_the_recycle_bin`,{target:K.paths.length===1?z(`this_item`):z(`count_items`,{count:K.paths.length})}),onCancel:()=>fi(!1),onConfirm:()=>fi(!0),open:!0,title:K.permanent?z(`delete_permanently`):z(`move_to_the_recycle_bin`)}):null,$=(0,H.useMemo)(()=>{if(!t||U.size===0)return null;let e=Or.find(e=>U.has(e));return e?X.find(t=>t.entry.fullPath===e)?.entry??null:null},[Or,t,X,U]),wi=(0,H.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:we(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:z(`type`),value:z(`folder`)},{label:z(`location`),value:t.parent??`—`},{label:z(`path`),value:t.path},{label:z(`size`),value:Ce(e)},{label:z(`items`),value:be(z,n,`k_1_item`,`count_items`)},{label:z(`modified`),value:`—`},{label:z(`created`),value:`—`},{label:z(`attributes`),value:`—`}]}},[t,z]),Ti=(0,H.useMemo)(()=>{if(!$||!t)return null;let e=$.isDirectory?t.folderSizes[$.name]:void 0,n=t.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:z(`type`),value:We($.name,$.isDirectory,$.linkTarget,z)},...$.isDirectory&&t.repositories?.includes($.name)?[{label:z(`git`),value:z(`git_repository`)}]:[],...$.isEncrypted?[{label:z(`encryption`),value:z(`password_required`)}]:[],{label:z(`extension`),value:$.isDirectory?`—`:i},{label:z(`location`),value:t.path},{label:z(`full_path`),value:$.fullPath},{label:z(`size`),value:$.isDirectory?e===void 0?`—`:Ce(e):Ce($.size)},...$.isDirectory?[{label:z(`items`),value:`${t.counts[$.name]??`—`}`}]:[],{label:z(`modified`),value:xe($.modified),time:$.modified},{label:z(`created`),value:xe($.created),time:$.created},{label:z(`link_status`),value:$.linkTarget==null?$.linkCount>1?z(`hard_link`):`—`:$.linkValid?`ok`:z(`broken`)},...$.linkTarget?[{label:z(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:z(`links`),value:String($.linkCount)}]:[],{label:z(`attributes`),value:[$.isHidden?z(`hidden`):``,$.isSystem?z(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:z(`tags`),value:n.join(`, `)}]:[]]}},[t,$,z]),Ei=Gt?.paths.length===1?Gt.paths[0]:null,Di=Ei?X.find(e=>e.entry.fullPath===Ei)?.entry:void 0,Oi=Di?{path:Di.fullPath,isDirectory:Di.isDirectory}:null,Ai=(0,H.useMemo)(()=>{let e=new Map(X.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Gt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Gt,X]),ji=Ti??wi,Vi=(0,H.useRef)(Ee);Vi.current=Ee,(0,H.useEffect)(()=>{Vi.current?.(ji)},[Ee,ji]);let Wi=Te&&ji&&(0,G.jsx)(yr,{info:ji,onWidth:ln,onWidthCommit:un,platform:A,selectionNote:U.size>1?be(z,U.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ye,videoAutoplay:Se,width:on});return r&&!t?(0,G.jsx)(no,{children:(0,G.jsx)(Ki,{error:r,t:z})}):!t&&!n?(0,G.jsx)(eo,{children:(0,G.jsx)(to,{children:z(`nothing_selected`)})}):a.mode===`grid`?(0,G.jsxs)(Ca,{onPointerDown:Ae,children:[(0,G.jsxs)(wa,{children:[(0,G.jsxs)(bt,{ref:Nt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Hr()},onContextMenu:e=>Zr(e),onDragOver:Yr,onDragStart:Jr,onDrop:Xr,onScroll:e=>{let t=e.currentTarget;Be?.(t),fr(t)},children:[g&&X.length>0&&(0,G.jsxs)(wt,{children:[(0,G.jsx)(pt,{$checked:!L&&Ar,$partial:!L&&jr,"aria-label":z(Ar?`select_none`:`select_all`),disabled:L,onClick:e=>{e.stopPropagation(),Pr()},title:z(Ar?`select_none`:`select_all`),type:`button`,children:Ar?(0,G.jsx)(e,{size:10}):jr?(0,G.jsx)(Tt,{}):null}),(0,G.jsx)(`span`,{children:z(Ar?`select_none`:`select_all`)})]}),qn?(0,G.jsx)(kt,{$size:a.gridSize,children:(0,G.jsx)(da,{size:a.gridSize})}):(0,G.jsxs)(`div`,{ref:ar,children:[(0,G.jsx)(Oa,{"aria-hidden":`true`,style:{height:lr.top}}),(0,G.jsx)(pa,{busyPaths:R,counts:t?.counts,currentPath:mn?i.currentPath:null,groups:lr.parts,gridSize:a.gridSize,innerRef:dt,onContextMenu:Zr,onOpen:f,onOpenFile:p,onRenameCancel:si,onRenameChange:oi,onRenameCommit:ci,onSelect:Lr,onToggle:Vr,onTogglePaths:L?void 0:Fr,openOnSingleClick:_,renaming:en,searching:mn,selected:U,showCheckboxes:g,showTarget:_n}),(0,G.jsx)(Oa,{"aria-hidden":`true`,style:{height:Math.max(0,lr.total-lr.top-lr.height)}})]}),!n&&!Kn&&t&&X.length===0&&(r?(0,G.jsx)(no,{children:(0,G.jsx)(Ki,{error:r,t:z})}):(0,G.jsx)($a,{children:(0,G.jsx)(to,{children:mn&&i.mode===`hide`?z(`no_entries_match_the_search`):z(`this_folder_is_empty`)})})),Ue]}),Gt&&(0,G.jsx)(Ge,{canPaste:dn,directory:Q,platform:A,allowCompression:!0,menu:Gt,onAddToTray:ne,onAddFavorite:j,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:oe,onAddToStartMenu:se,onArchiveCreated:$r,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:Qr,onGitCommit:Qt,onClose:Ur,onCompressTo:(e,t)=>Xt({paths:e,name:t}),onCopy:ni,onCreateFile:e=>void ii(e),onCreateFolder:e=>void ii(null,e),onDelete:li,onOpen:f,onOpenFile:p,onPaste:ri,onRefresh:Qr,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&ai(t)},shortcuts:v,target:Oi,targets:Ai}),ei,ti,Ci]}),Wi]}):(0,G.jsxs)(Ca,{onPointerDown:Ae,children:[(0,G.jsxs)(wa,{children:[(0,G.jsxs)(Ta,{"data-scrollbar":`none`,onScroll:e=>{B.current&&B.current.scrollLeft!==e.currentTarget.scrollLeft&&(B.current.scrollLeft=e.currentTarget.scrollLeft)},ref:vt,style:{gridTemplateColumns:yn},children:[(0,G.jsxs)(va,{ref:xn,children:[g&&(0,G.jsx)(pt,{$checked:!L&&Ar,$partial:!L&&jr,"aria-label":z(Ar?`select_none`:`select_all`),disabled:L,onClick:e=>{e.stopPropagation(),Pr()},title:z(Ar?`select_none`:`select_all`),type:`button`,children:Ar?(0,G.jsx)(e,{size:10}):jr?(0,G.jsx)(Tt,{}):null}),(0,G.jsxs)(Ea,{onClick:()=>u(`name`),type:`button`,children:[z(`name`),Hi(a,`name`)]}),(0,G.jsx)(ba,{"aria-label":z(`resize_column`),onDoubleClick:()=>gn[0]&&Tn(gn[0].id),onPointerDown:Cn,role:`separator`})]}),gn.map((e,t)=>(0,G.jsxs)(ya,{children:[(0,G.jsxs)(Ea,{onClick:()=>u(e.id),type:`button`,children:[z(e.label),Hi(a,e.id)]}),t<gn.length-1&&(0,G.jsx)(ba,{"aria-label":z(`resize_column`),onDoubleClick:()=>Tn(e.id),onPointerDown:e=>wn(e,t),role:`separator`})]},e.id))]}),(0,G.jsxs)(Da,{onClick:e=>{e.target===e.currentTarget&&Hr()},onContextMenu:e=>Zr(e),onDragOver:Yr,onDragStart:Jr,onDrop:Xr,onScroll:e=>{let t=e.currentTarget;vt.current&&vt.current.scrollLeft!==t.scrollLeft&&(vt.current.scrollLeft=t.scrollLeft),xt.current=t,yt.current===0&&(yt.current=requestAnimationFrame(()=>{yt.current=0;let e=xt.current;e&&Dt(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:B,children:[qn?(0,G.jsx)(la,{template:yn,columns:gn.length}):(0,G.jsxs)(G.Fragment,{children:[Xn>0&&(0,G.jsx)(`div`,{style:{height:Xn*Jn}}),$n.map(e=>{let n=e.entry.fullPath;return(0,G.jsx)(ha,{busy:Lt(R,n),current:mn&&n===i.currentPath,dim:mn&&e.ranges===null,height:Jn,iconSize:a.iconSize,innerRef:dt,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:Zr,onOpen:Gr,onRenameCancel:si,onRenameChange:oi,onRenameCommit:ci,onSelect:Lr,onTagEdit:Kr,onToggle:Vr,openOnSingleClick:_,renaming:en?.path===n?{value:en.value}:null,row:e,selected:U.has(n),showCheckboxes:g,showTarget:_n,template:yn,visible:gn},n)}),er>0&&Array.from({length:er},(e,t)=>(0,G.jsx)(ua,{height:Jn},`pending-${t}`)),Zn<Yn&&(0,G.jsx)(`div`,{style:{height:(Yn-Zn)*Jn}})]}),!n&&!Kn&&t&&X.length===0&&(r?(0,G.jsx)(no,{children:(0,G.jsx)(Ki,{error:r,t:z})}):(0,G.jsx)(eo,{children:(0,G.jsx)(to,{children:mn&&i.mode===`hide`?z(`no_entries_match_the_search`):z(`this_folder_is_empty`)})}))]}),_r.mounted&&vr.length>0&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Et,{$open:_r.expanded,onDoubleClick:Rt.reset,onPointerDown:Rt.onPointerDown,onPointerMove:Rt.onPointerMove,onPointerUp:Rt.onPointerUp,title:z(`drag_to_resize_double_click_to_reset`)}),(0,G.jsxs)(mt,{$dragging:Rt.dragging,$open:_r.expanded,"data-preview-strip":``,"data-strip-dragging":Rt.dragging?``:void 0,"data-strip-motion":_r.animating?``:void 0,onPointerEnter:()=>{jt.current=!0},onPointerLeave:()=>{jt.current=!1},onTransitionEnd:_r.onTransitionEnd,style:{height:_r.expanded?Rt.height:0},children:[(0,G.jsxs)(St,{children:[g&&!L&&xr.length>0&&(0,G.jsx)(pt,{$checked:Er,$partial:Dr,"aria-label":z(Er?`select_none`:`select_all`),disabled:L,onClick:e=>{e.stopPropagation(),Er?(gt.current=null,Fr(xr,!1)):Nr(`previews`)},title:z(Er?`select_none`:`select_all`),type:`button`,children:Er?(0,G.jsx)(e,{size:10}):Dr?(0,G.jsx)(Tt,{}):null}),z(`preview`),(0,G.jsx)(ht,{children:br>zt?`${Sr.length} / ${br}`:br})]}),(0,G.jsx)(bt,{ref:Pt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Hr()},onContextMenu:e=>Zr(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Bt(e=>e<br?Math.min(br,e+Ni):e)},children:(0,G.jsx)(pa,{busyPaths:R,counts:t?.counts,currentPath:mn?i.currentPath:null,groups:Cr,gridSize:a.gridSize,onContextMenu:Zr,onOpen:f,onOpenFile:p,onSelect:Rr,onToggle:Vr,onTogglePaths:L?void 0:Fr,openOnSingleClick:_,searching:mn,selected:U,showCheckboxes:g,showTarget:_n})})]})]}),Ft&&t&&(0,G.jsx)(At,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>d?.(Ft.entry.name,e,t),onClose:()=>It(null),tags:t.tags[Ft.entry.name]??[],x:Ft.x,y:Ft.y}),Gt&&(0,G.jsx)(Ge,{canPaste:dn,directory:Q,platform:A,allowCompression:!0,menu:Gt,onAddToTray:ne,onAddFavorite:j,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:oe,onAddToStartMenu:se,onArchiveCreated:$r,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:Qr,onGitCommit:Qt,onClose:Ur,onCompressTo:(e,t)=>Xt({paths:e,name:t}),onCopy:ni,onCreateFile:e=>void ii(e),onCreateFolder:e=>void ii(null,e),onDelete:li,onOpen:f,onOpenExternally:h,onOpenFile:p,onSelectEntry:m,onPaste:ri,onRefresh:Qr,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&ai(t)},shortcuts:v,target:Oi,targets:Ai}),ei,ti,Ci]}),Wi]})}function Hi(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Ui(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function Wi(e,t){return e(t===`move`?`moving`:`deleting`)}function Gi(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Ki({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,G.jsxs)(ro,{role:`alert`,children:[(0,G.jsx)(io,{children:t(`could_not_open_this_folder`)}),(0,G.jsx)(ao,{children:n.trim()}),i.length>0&&(0,G.jsx)(oo,{children:i})]})}function qi(e,t,n,r,i){switch(e){case`type`:return We(t.name,t.isDirectory,t.linkTarget,i);case`size`:return sa(t,n);case`modified`:return xe(t.modified);case`created`:return xe(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Ji(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Yi(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Ji(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Xi(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Zi(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Qi(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Ji(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Zi(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Zi(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function $i(e,t){return`${e(`git_changes_inside`)}
${Qi(e,t)}`}function ea({name:e,ranges:t}){if(!t||t.length===0)return(0,G.jsx)(G.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,G.jsx)(Qa,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,G.jsx)(G.Fragment,{children:n})}var ta=new Map;function na(e){let t=ta.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},ta.set(e,t)}return t}function ra(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function ia(e,t,n){let r=na(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function aa(e,t,n){return ia(e,e=>{e&&t()},n)}function oa(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function sa(e,t){if(!e.isDirectory)return Ce(e.size);let n=t[e.name];return n===void 0?`—`:Ce(n)}function ca({entry:e,size:t=18}){let n=c(),i=(0,H.useRef)(null),[a,o]=(0,H.useState)(!1),s=t>32||re(e.fullPath)?`0px`:`250px`;(0,H.useEffect)(()=>{if(a)return;let e=i.current;if(e){if(!(`IntersectionObserver`in window))o(!0);else return aa(e,()=>o(!0),s)}},[a,s]);let u=oe(a?e.fullPath:null,e.isDirectory,t>32),d=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,f=A(d);return(0,G.jsxs)(ga,{$size:t,ref:i,children:[e.iconSource?.startsWith(`icon:`)?(0,G.jsx)(x,{name:e.iconSource.slice(5),size:t}):f?(0,G.jsx)(`img`,{alt:``,height:t,src:f,width:t}):u?(0,G.jsx)(`img`,{alt:``,height:t,src:u,width:t}):e.isDirectory?(0,G.jsx)(r,{size:t}):(0,G.jsx)(x,{name:te(e.name),size:t}),e.isEncrypted&&(0,G.jsx)(_a,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,G.jsx)(l,{size:Math.max(8,Math.round(t*.52))})})]})}function la({template:e,columns:t}){return(0,G.jsx)(G.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,G.jsxs)(ka,{style:{gridTemplateColumns:e},children:[(0,G.jsxs)(Na,{children:[(0,G.jsx)(ja,{style:{flexShrink:0,height:18,width:18}}),(0,G.jsx)(ja,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,G.jsx)(ja,{style:{width:t%2==0?44:92}},t))]},r))})}function ua({height:e}){return(0,G.jsxs)(Aa,{style:{height:e},children:[(0,G.jsx)(ja,{style:{flexShrink:0,height:18,width:18}}),(0,G.jsx)(ja,{style:{width:`34%`}})]})}function da({size:e}){return(0,G.jsx)(G.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,G.jsxs)(yt,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,G.jsx)(ut,{children:(0,G.jsx)(ja,{style:{height:e,width:e}})}),(0,G.jsx)(_t,{children:(0,G.jsx)(ja,{style:{height:9,width:`${t}%`}})})]},n))})}var fa=(0,H.memo)(function({row:t,busy:r,current:a,dim:o,iconSize:s,itemCount:u,showTarget:d,innerRef:f,selected:p,showCheckboxes:h,openOnSingleClick:g,renaming:_,onRenameChange:v,onRenameCommit:y,onRenameCancel:b,onSelect:ee,onToggle:x,onContextMenu:te,onOpen:S,onOpenFile:C}){let T=c(),E=qe(),D=!t.entry.isDirectory&&Ie(t.entry.name),O=(0,H.useRef)(null),[k,ne]=(0,H.useState)(!1),[A,re]=(0,H.useState)(!1);(0,H.useEffect)(()=>{if(!D)return;let e=O.current;if(!e)return;if(!(`IntersectionObserver`in window)){ne(!0),re(!0);return}let t=ia(e,ne,`300px`),n=ia(e,re,`0px`);return()=>{t(),n()}},[D]);let ie=j(D&&k?t.entry.fullPath:null,192,t.entry.modified,+!A),[ae,oe]=(0,H.useState)(null),[se,ce]=(0,H.useState)(null);(0,H.useEffect)(()=>{k||(oe(null),ce(null))},[k]);let M=D?ie:null,le=M!==null&&ae!==M&&se===M,ue=t.entry.fullPath,N=e=>{r||(t.entry.isDirectory?S(ue,w(e)):C?.(ue,w(e)))};return(0,G.jsxs)(yt,{$busy:r!==null,$current:a,$dim:o,$image:le,$selected:p,onClick:e=>{ee(e,ue),g&&N(e)},onContextMenu:e=>te(e,ue),onDoubleClick:e=>{g||N(e)},ref:e=>{O.current=e,a&&f&&(f.current=e)},title:t.entry.name,"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":ue,draggable:!_&&!r,children:[h&&(0,G.jsx)(xa,{$checked:p,onClick:e=>{e.stopPropagation(),x(ue)},onDoubleClick:e=>e.stopPropagation(),title:T(p?`deselect`:`select`),type:`button`,children:p&&(0,G.jsx)(e,{size:10})}),(0,G.jsxs)(ut,{children:[M!==null&&ae!==M&&(0,G.jsx)(ft,{$shown:le,alt:``,decoding:`async`,onError:()=>oe(M),onLoad:()=>ce(M),src:M}),!le&&(0,G.jsx)(gt,{children:t.place&&E.useIcons?(0,G.jsx)(Ue,{place:t.place,size:s}):(0,G.jsx)(ca,{entry:t.entry,size:s})}),t.git&&(0,G.jsx)(Ba,{code:t.git,mark:!0,title:t.entry.isDirectory?$i(T,t.git):Qi(T,t.git)}),t.repository&&(0,G.jsx)(Ia,{title:T(`git_repository`),children:(0,G.jsx)(i,{size:9})})]}),(0,G.jsxs)(Sa,{children:[_?(0,G.jsx)(ma,{onCancel:()=>b?.(),onChange:e=>v?.(e),onCommit:()=>y?.(),value:_.value}):(0,G.jsx)(V,{$broken:t.entry.linkValid===!1,children:(0,G.jsx)(ea,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,G.jsxs)(Nt,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,G.jsx)(l,{size:9}),T(`encrypted`)]}),r&&(0,G.jsxs)(Nt,{gap:4,tone:`danger`,title:Gi(T,r),children:[(0,G.jsx)(Fa,{}),Wi(T,r)]}),t.cut&&(0,G.jsxs)(Wa,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,G.jsx)(n,{size:9}),T(`cut`)]}),(0,G.jsx)(Dt,{children:t.entry.isDirectory?u===void 0?We(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,T):T(`type_count_items`,{type:We(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,T),count:u}):T(`type_size`,{type:We(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,T),size:Ce(t.entry.size)})}),d&&t.entry.linkTarget&&(0,G.jsxs)(Ka,{$block:!0,$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,G.jsx)(m,{size:9}),(0,G.jsx)(`span`,{children:t.entry.linkTarget})]})]})]})});function pa({busyPaths:t,groups:n,gridSize:r,counts:i,showTarget:a,searching:o,currentPath:s,innerRef:l,selected:u,showCheckboxes:d,openOnSingleClick:f,renaming:p,onSelect:m,onToggle:h,onTogglePaths:g,onContextMenu:_,onOpen:v,onOpenFile:y,onRenameChange:b,onRenameCommit:ee,onRenameCancel:x}){let te=c();return(0,G.jsx)(G.Fragment,{children:n.map(n=>{let c=n.items.map(e=>e.entry.fullPath),S=c.filter(e=>u.has(e)).length,C=c.length>0&&S===c.length,w=S>0&&!C,T=n.total!==void 0&&n.items.length<n.total;return(0,G.jsxs)(xt,{children:[n.headerShown!==!1&&(0,G.jsxs)(vt,{children:[d&&g&&!T&&c.length>0&&(0,G.jsx)(pt,{$checked:C,$partial:w,"aria-label":te(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),g(c,!C)},title:te(C?`select_none`:`select_all`),type:`button`,children:C?(0,G.jsx)(e,{size:10}):w?(0,G.jsx)(Tt,{}):null}),te(n.label),(0,G.jsx)(Ct,{children:n.total??n.items.length}),(0,G.jsx)(dt,{})]}),(0,G.jsx)(kt,{$size:r,children:n.items.map(e=>(0,G.jsx)(fa,{busy:Lt(t,e.entry.fullPath),current:o&&e.entry.fullPath===s,dim:o&&e.ranges===null,iconSize:z(r),innerRef:l,itemCount:i?.[e.entry.name],onContextMenu:_,onOpen:v,onOpenFile:y,onSelect:m,onToggle:h,openOnSingleClick:f,onRenameCancel:x,onRenameChange:b,onRenameCommit:ee,renaming:p?.path===e.entry.fullPath?p:null,row:e,selected:u.has(e.entry.fullPath),showCheckboxes:d,showTarget:a},e.entry.fullPath))})]},n.id)})})}function ma({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,H.useRef)(null);return(0,H.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,G.jsx)(Ga,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var ha=(0,H.memo)(function({row:t,busy:r,current:a,dim:o,selected:s,showCheckboxes:u,showTarget:d,openOnSingleClick:f,iconSize:p,height:h,template:g,visible:_,folderSizes:v,counts:y,tagColors:b,innerRef:ee,renaming:x,onSelect:te,onToggle:S,onContextMenu:C,onOpen:w,onTagEdit:T,onRenameChange:E,onRenameCommit:D,onRenameCancel:O}){let k=c(),ne=qe(),A=t.entry.fullPath;return(0,G.jsxs)(Ma,{$busy:r!==null,$current:a,$dim:o,$height:h,$hidden:t.entry.isHidden,$selected:s,onClick:e=>{te(e,A),f&&!r&&w(t.entry,e)},onContextMenu:e=>C(e,A),onDoubleClick:e=>{!f&&!r&&w(t.entry,e)},ref:a?ee:void 0,style:{gridTemplateColumns:g},"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!x&&!r,children:[(0,G.jsxs)(Na,{children:[u&&(0,G.jsx)(B,{$checked:s,onClick:e=>{e.stopPropagation(),S(A)},onDoubleClick:e=>e.stopPropagation(),title:k(s?`deselect`:`select`),type:`button`,children:s&&(0,G.jsx)(e,{size:10})}),t.place&&ne.useIcons?(0,G.jsx)(ga,{children:(0,G.jsx)(Ue,{place:t.place,size:p})}):(0,G.jsx)(ca,{entry:t.entry,size:p}),x?(0,G.jsx)(ma,{onCancel:O,onChange:E,onCommit:D,value:x.value}):(0,G.jsx)(Pa,{$broken:t.entry.linkValid===!1,title:t.entry.name,children:(0,G.jsx)(ea,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,G.jsxs)(Nt,{tone:`amber`,title:k(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,G.jsx)(l,{size:9}),k(`encrypted`)]}),r&&(0,G.jsxs)(Nt,{gap:4,tone:`danger`,title:Gi(k,r),children:[(0,G.jsx)(Fa,{}),Wi(k,r)]}),t.git&&(0,G.jsx)(Ba,{code:t.git,title:t.entry.isDirectory?$i(k,t.git):Qi(k,t.git)}),t.repository&&(0,G.jsxs)(Nt,{tone:`violet`,title:k(`git_repository`),children:[(0,G.jsx)(i,{size:9}),k(`git`)]}),t.cut&&(0,G.jsxs)(Wa,{tone:`accent`,title:k(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,G.jsx)(n,{size:9}),k(`cut`)]}),d&&t.entry.linkTarget&&(0,G.jsxs)(Ka,{$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,G.jsx)(m,{size:9}),(0,G.jsx)(`span`,{children:t.entry.linkTarget})]})]}),_.map(e=>(0,G.jsx)(qa,{children:e.id===`tags`?(0,G.jsx)(Ja,{onClick:e=>{e.stopPropagation(),T(t.entry,e.clientX,e.clientY)},title:k(`edit_tags`),type:`button`,children:t.tags.length>0?t.tags.map(e=>{let t=b?.[e]??`#64748b`;return(0,G.jsx)(Ya,{$color:t,$ink:jt(t),children:e},e)}):(0,G.jsx)(Xa,{children:`+`})}):e.id===`linkStatus`&&t.entry.linkValid===!1?(0,G.jsx)(Za,{children:k(`broken`)}):e.id===`modified`?(0,G.jsx)(Ht,{value:t.entry.modified}):e.id===`created`?(0,G.jsx)(Ht,{value:t.entry.created}):qi(e.id,t.entry,v,y,k)},e.id))]})}),ga=o.span`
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
`,_a=o.span`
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
`,va=o.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,ya=o.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,ba=o.span`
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
`,xa=o(B)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Sa=o(_t)`
    user-select: none;
`,Ca=o.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,wa=o.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Ta=o.div`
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
`,Ea=o.button`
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
`,Da=o.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Oa=o.div`
    flex: none;
`,ka=o.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Aa=o.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,ja=o.span`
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
`,Ma=o.div`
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
`,Na=o.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Pa=o.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Fa(){return(0,G.jsx)(Mt,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Ia=o.span`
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
`;function La(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Ra(e){return`color-mix(in srgb, ${La(e)} 62%, var(--text-primary))`}function za(e,t){return`color-mix(in srgb, ${La(e)} ${t}%, transparent)`}function Ba({code:e,title:t,mark:n=!1}){let r=n?Ua:Ha;return(0,G.jsx)(Va,{$mark:n,title:t,children:Yi(e).map(t=>(0,G.jsx)(r,{$tone:Xi(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Va=o.span`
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
`,Ha=o.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>za(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>za(e,12)};
    color: ${({$tone:e})=>Ra(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Ua=o.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>za(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>za(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Ra(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Wa=o(Nt)`
    opacity: 0.85;
`,Ga=o.input`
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
`,Ka=o.span`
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
`,qa=o.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ja=o.button`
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
`,Ya=o.span`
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
`,Xa=o.span`
    color: var(--text-muted);
    font-size: 11px;
`,Za=o.span`
    color: #fca5a5;
`,Qa=o.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,$a=o.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,eo=o.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,to=o.p`
    font-size: 13px;
    color: var(--text-muted);
`,no=o.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,ro=o.div`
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
`,io=o.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,ao=o.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,oo=o.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`;export{Vt as _,$ as a,It as b,mi as c,zr as d,Br as f,Ht as g,Yt as h,ki as i,ui as l,sn as m,wi as n,Ci as o,yr as p,Mi as r,bi as s,Vi as t,Gr as u,W as v,Ft as y};