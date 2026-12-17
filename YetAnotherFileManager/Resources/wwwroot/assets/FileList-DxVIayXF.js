import{D as e,F as t,I as n,J as r,Q as i,dt as a,gn as o,i as s,ln as c,lt as l,pn as u,pt as d,q as f,r as p,st as m,u as h,un as g,vn as _,xn as v,xt as y}from"./panel-C2XFgkgh.js";import{B as b,F as x,I as S,L as C,U as w,V as T,Z as E,r as D,z as O}from"./share-Dn3UnHHY.js";import{C as k,T as A,W as j,X as ee,ct as M,dt as N,it as te,lt as ne,ot as re,st as ie,ut as ae}from"./files-CAZJxIZW.js";import{A as oe,E as se,M as ce,b as le,c as ue,d as de,i as fe,p as P,s as F,w as pe,x as I,y as L}from"./dialogs-B0RikKjs.js";import{C as me,E as he,H as ge,I as _e,M as ve,N as ye,P as be,R as xe,T as Se,c as Ce,g as we,j as Te,s as Ee,x as De}from"./theme-BE3nhGyU.js";import{a as Oe,c as ke,i as Ae,l as je,o as Me,r as Ne,t as Pe,u as Fe}from"./storage-DLJNkAnr.js";import{i as Ie,l as Le,n as Re,r as ze,t as Be}from"./grouping-B_mAlib4.js";import{c as Ve,i as He,l as Ue,n as We,o as Ge,r as Ke,t as qe,u as Je}from"./PathIcon-Dc3EcIYn.js";import{i as Ye,n as Xe,r as Ze,s as R}from"./buttons-CjnqyUoR.js";import{i as Qe,n as $e,r as et,t as tt}from"./dialog-C_FtLOEk.js";import{a as nt,i as rt,n as it,o as z}from"./inputs-D-E-QWJJ.js";import{n as B,t as at}from"./ConfirmDialog-DFyoOwS_.js";import{n as ot,o as st,s as ct,t as lt}from"./viewColumns-CeI-ZI7r.js";import{C as ut,S as dt,_ as ft,a as pt,b as mt,c as ht,d as gt,f as _t,g as vt,h as V,i as yt,l as bt,m as xt,n as St,o as Ct,p as wt,r as Tt,s as Et,t as Dt,u as Ot,v as H,w as kt,x as At,y as jt}from"./EntryTiles-BFZsRl3Z.js";import{n as Mt,r as Nt}from"./TagPicker-C-vXP2FL.js";import{a as Pt,r as Ft,t as It}from"./atoms-bhPFQihN.js";var U=v(_(),1);async function Lt(){return u.available?Rt((await u.request(`fs.busy`)).entries??[]):{}}function Rt(e){let t={};for(let n of e)t[Te(n.path)]=n.kind;return t}function zt(e,t){let n=Te(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=ve(n);if(r===null)return null;n=Te(r)}return null}var Bt=Date.now(),Vt=new Set,Ht=null,W=()=>{if(Ee()){Bt=Date.now();for(let e of Vt)e()}};Ce(e=>{e&&W()});function G(e){return Vt.add(e),Ht===null&&(Ht=window.setInterval(W,1e3)),()=>{Vt.delete(e),Vt.size===0&&Ht!==null&&(window.clearInterval(Ht),Ht=null)}}function Ut(){return Bt}var K=g();function Wt({value:e}){let t=(0,U.useSyncExternalStore)(G,Ut);return(0,K.jsx)(K.Fragment,{children:Se(e,t)})}var Gt=ge(),Kt=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],qt=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Jt=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Yt=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Xt=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Zt({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=c(),a=(0,U.useRef)(null),[o,s]=(0,U.useState)(e),[l,u]=(0,U.useState)(t),[d,f]=(0,U.useState)(`zip`),[p,m]=(0,U.useState)(`5`),[h,g]=(0,U.useState)(`default`),[_,v]=(0,U.useState)(`none`),[y,b]=(0,U.useState)(``),[S,C]=(0,U.useState)(`0`),[w,T]=(0,U.useState)(!1);B({onCancel:n,initialFocus:a}),(0,U.useEffect)(()=>{a.current?.select()},[]);let E=Kt.find(e=>e.value===d)??Kt[0],D=d===`zip`||d===`zipx`,O=_!==`none`,k=D||d===`7z`,A=d===`zip`||d===`7z`,j=async()=>{if(w||!l.trim()||!o||O&&y.length===0)return;T(!0);let e=r({directory:o,name:l.trim(),format:d,level:E.level?Number(p):0,method:D?h:null,encryption:k?_:`none`,password:O?y:void 0,splitSize:A?Number(S):0});n(),await e};return(0,Gt.createPortal)((0,K.jsx)(et,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!w&&n()},children:(0,K.jsxs)(Qt,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)($t,{children:i(`compress_to`)}),(0,K.jsxs)(en,{children:[(0,K.jsx)(q,{children:i(`archive_name`)}),(0,K.jsx)(tn,{onChange:e=>u(e.target.value),ref:a,value:l,onKeyDown:e=>{e.key===`Enter`&&j()}}),(0,K.jsx)(nn,{children:E.extension})]}),(0,K.jsxs)(en,{children:[(0,K.jsx)(q,{children:i(`format`)}),(0,K.jsx)(ct,{onChange:e=>f(e),options:Kt.map(e=>({value:e.value,label:i(e.label)})),value:d,width:236,zIndex:3700})]}),(0,K.jsxs)(en,{children:[(0,K.jsx)(q,{children:i(`method`)}),(0,K.jsx)(ct,{disabled:!D,onChange:g,options:qt.map(e=>({...e,label:i(e.label)})),value:D?h:`default`,width:236,zIndex:3700})]}),(0,K.jsxs)(en,{children:[(0,K.jsx)(q,{children:i(`encryption`)}),(0,K.jsx)(ct,{disabled:!k,onChange:e=>{v(e),e===`none`&&b(``)},options:Jt.map(e=>({...e,label:i(e.label)})),value:k?_:`none`,width:236,zIndex:3700})]}),O&&(0,K.jsxs)(en,{children:[(0,K.jsx)(q,{children:i(`password`)}),(0,K.jsx)(tn,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,K.jsxs)(en,{children:[(0,K.jsx)(q,{children:i(`split_volumes`)}),(0,K.jsx)(ct,{disabled:!A,onChange:C,options:Yt.map(e=>({...e,label:i(e.label)})),value:A?S:`0`,width:236,zIndex:3700})]}),(0,K.jsxs)(en,{children:[(0,K.jsx)(q,{children:i(`compression_level`)}),(0,K.jsx)(ct,{disabled:!E.level,onChange:m,options:Xt.map(e=>({...e,label:i(e.label)})),value:E.level?p:d===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,K.jsxs)(en,{$stack:!0,children:[(0,K.jsx)(q,{children:i(`destination`)}),(0,K.jsxs)(rn,{children:[(0,K.jsx)(an,{title:o,children:o}),(0,K.jsx)(sn,{disabled:w,onClick:()=>void x(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,K.jsxs)(on,{children:[(0,K.jsx)(sn,{disabled:w,onClick:n,type:`button`,children:i(`cancel`)}),(0,K.jsx)(cn,{disabled:w||!l.trim()||O&&y.length===0,onClick:()=>void j(),type:`button`,children:i(w?`compressing`:`compress`)})]})]})}),document.body)}var Qt=o($e)`
    width: min(490px, 100%);
    padding: 18px;
`,$t=o(Qe)`
    margin: 0 0 18px;
`,en=o.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,q=o.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,tn=o(rt)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,nn=o.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,rn=o.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,an=o.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,on=o(tt)`
    margin-top: 20px;
`,sn=o(R)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,cn=o(Ye)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function ln({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=c(),[l,u]=(0,U.useState)(t),[d,f]=(0,U.useState)(i??r?.[0]?.value),p=(0,U.useRef)(null);B({onCancel:a,initialFocus:p,stopOtherKeys:!1}),(0,U.useEffect)(()=>{p.current?.select()},[]);let m=()=>{let e=l.trim();e.length>0&&o(e,d)};return(0,Gt.createPortal)((0,K.jsx)(et,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,K.jsxs)(un,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(dn,{as:`h3`,children:e}),(0,K.jsx)(fn,{"aria-label":e,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:p,value:l}),r&&r.length>0&&(0,K.jsx)(pn,{children:r.map(e=>(0,K.jsx)(mn,{"aria-label":e.label,"aria-pressed":e.value===d,$active:e.value===d,$color:e.value,onClick:()=>f(e.value),title:e.label,type:`button`},e.value))}),(0,K.jsxs)(hn,{children:[(0,K.jsx)(Ze,{onClick:a,type:`button`,children:s(`cancel`)}),(0,K.jsx)(gn,{disabled:l.trim().length===0,onClick:m,type:`button`,children:n})]})]})}),document.body)}var un=o($e)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,dn=o(Qe)`
    margin-bottom: 14px;
    font-size: 13px;
`,fn=o(it)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,pn=o.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,mn=o.button`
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
`,hn=o(tt)`
    margin-top: 18px;
`,gn=o(Ye)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function _n({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=c(),o=(0,U.useRef)(null);return B({onCancel:r,initialFocus:o}),(0,Gt.createPortal)((0,K.jsx)(et,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,K.jsxs)(yn,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsx)(Qe,{children:a(`the_program_is_running`)}),(0,K.jsx)(bn,{children:t}),(0,K.jsx)(xn,{children:e.map(e=>(0,K.jsx)(vn,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,K.jsxs)(tt,{children:[(0,K.jsx)(R,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,K.jsx)(Xe,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function vn({program:e,title:t}){let n=ie(e.path,!1,!0);return(0,K.jsxs)(Sn,{title:e.path,children:[(0,K.jsx)(Cn,{children:n?(0,K.jsx)(wn,{alt:``,src:n}):(0,K.jsx)(Tn,{})}),(0,K.jsxs)(En,{children:[(0,K.jsx)(Dn,{children:e.name}),(0,K.jsx)(On,{children:t})]})]})}var yn=o($e)`
    width: min(520px, 100%);
`,bn=o.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,xn=o.div`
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
`,Sn=o.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Cn=o.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,wn=o.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Tn=o.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,En=o.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Dn=o.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,On=o.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;function kn(e){return Number.isFinite(e)&&e>0?e:0}function An(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function J(e,t){e.volume=t,e.muted=t<=0}function jn(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=kn(t);return r>0?Math.min(n,r):n}var Mn=.05;function Nn(e,t,n,r){let i=kn(r);return e||t&&i>0&&n>=i-Mn?`replay`:t?`play`:`pause`}function Pn(e,t,n,r){return Nn(e,t,n,r)}function Fn(e){if(e.byteLength<3)return null;let t=new DataView(e),n=t.getUint8(0);if(n===1){if(e.byteLength<25)return null;let n=t.getInt32(17,!0),r=t.getInt32(21,!0),i=n*r*4;return n<=0||r<=0||e.byteLength<25+i?null:{kind:`frame`,epoch:Number(t.getBigInt64(1,!0)),ptsMs:Number(t.getBigInt64(9,!0)),width:n,height:r,offset:25,byteLength:i}}if(n===2){if(e.byteLength<21)return null;let n=t.getInt32(17,!0);return n<=0||e.byteLength<21+n?null:{kind:`audio`,epoch:Number(t.getBigInt64(1,!0)),ptsMs:Number(t.getBigInt64(9,!0)),byteLength:n,offset:21}}return null}var In=`yafm.preview.volume`,Ln=`yafm.preview.volume.audible`,Rn=null,zn=null,Bn=new Set;function Vn(){return Rn??=An(Ae(In,1))}function Hn(){if(zn===null){let e=Vn(),t=e>0?e:An(Ae(Ln,1));zn=t>0?t:1}return zn}function Y(e){let t=An(e),n=t!==Vn();if(t>0&&t!==Hn()&&(zn=t,Me(Ln,t)),n){Rn=t,Me(In,t);for(let e of Bn)e()}}function Un(e){return Bn.add(e),()=>{Bn.delete(e)}}function Wn(){return(0,U.useSyncExternalStore)(Un,Vn,Vn)}function Gn(){let e=Wn();return{volume:e,changeVolume:e=>Y(e),toggleMute:()=>Y(e>0?0:Hn())}}function Kn(e,t,n){let r=Wn(),[i,a]=(0,U.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,U.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{Y(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:Hn())}}var qn={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function Jn(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var X=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??qn,this.durationMs=n.durationMs??160,this.level=Jn(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=Jn(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=Jn(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},Yn=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new X(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=An(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=An(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),J(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),J(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),J(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||J(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),J(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function Xn(e,t,n,r=!0){let i=(0,U.useRef)(null);i.current??=new Yn;let a=i.current;return(0,U.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,U.useEffect)(()=>()=>a.dispose(),[a]),a}function Zn({size:e=16,...t}){return(0,K.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,K.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,K.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,K.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function Qn({size:e=16,...t}){return(0,K.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,K.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,K.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function $n(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var er=o.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,tr=o(er)`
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
`,nr=o.button`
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
`,rr=o.div`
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
`,ir=o.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,ar=o.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,or=o.button`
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
`,sr=o.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function cr({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,K.jsxs)(sr,{"data-media-volume":``,onClick:Pe,onKeyUp:Pe,onPointerUp:Pe,children:[(0,K.jsx)(or,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,K.jsx)(Qn,{size:15}):(0,K.jsx)(Zn,{size:15})}),(0,K.jsx)(nt,{$fill:z(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var lr=o.div`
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
`,ur=o.span`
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
`;function dr({src:e,autoplay:t}){let n=c(),r=(0,U.useRef)(null),i=(0,U.useRef)(!1),[o,s]=(0,U.useState)(!1),[l,u]=(0,U.useState)(!1),[d,f]=(0,U.useState)(0),[p,m]=(0,U.useState)(0),[h,g]=(0,U.useState)(!1),{volume:_,changeVolume:v,toggleMute:b}=Gn(),x=Xn(r,_,e,!h);(0,U.useEffect)(()=>{i.current=!1,s(!1),u(!1),f(0),m(0),g(!1)},[e]);let S=()=>{let e=r.current;if(!e)return;let t=x.isPausing()?`play`:Nn(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(s(!1),x.pause(e)):(t===`replay`&&(e.currentTime=0,m(0)),s(!0),x.play(e,()=>{r.current===e&&s(!1)}))};return h?(0,K.jsxs)(lr,{children:[(0,K.jsx)(pr,{"aria-hidden":!0,children:(0,K.jsx)(a,{size:76})}),(0,K.jsx)(ur,{children:n(`cannot_play_this_format_here`)})]}):(0,K.jsxs)(fr,{onClick:S,onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),children:[(0,K.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;s(!0),x.play(n,()=>{r.current===n&&s(!1)})},onDurationChange:e=>f(kn(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;x.handleEnded(t),s(!1),m(kn(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(s(!1),g(!0))},onLoadedMetadata:e=>{f(kn(e.currentTarget.duration)),m(e.currentTarget.currentTime)},onPause:e=>{x.handlePause(e.currentTarget),s(!1)},onPlay:e=>{x.handlePlay(e.currentTarget),s(!0)},onSeeked:e=>{m(e.currentTarget.currentTime),s(!e.currentTarget.paused&&!x.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||m(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),(0,K.jsx)(pr,{"aria-hidden":!0,children:(0,K.jsx)(a,{size:76})}),!o&&(0,K.jsx)(nr,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),S()},title:n(`play`),type:`button`,children:(0,K.jsx)(y,{size:28})}),(0,K.jsxs)(rr,{$visible:l,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(ir,{children:[(0,K.jsx)(`span`,{children:$n(p)}),(0,K.jsx)(`span`,{children:$n(d)})]}),(0,K.jsxs)(ar,{children:[(0,K.jsx)(nt,{$fill:z(p,0,d),"aria-label":n(`seek`),max:d,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=jn(Number(e.target.value),kn(t.duration));t.currentTime=n,m(n)},step:.1,type:`range`,value:Math.min(p,d)}),(0,K.jsx)(cr,{muteLabel:n(`mute`),onToggleMute:b,onVolumeChange:v,unmuteLabel:n(`unmute`),volume:_,volumeLabel:n(`volume`)})]})]})]})}var fr=o(er)`
    cursor: pointer;
`,pr=o.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,mr=.08,hr=24;function gr({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=c(),[a,o]=(0,U.useState)(`connecting`),[s,l]=(0,U.useState)(!1),[u,d]=(0,U.useState)(!1),[p,m]=(0,U.useState)(0),[h,g]=(0,U.useState)(0),[_,v]=(0,U.useState)(!1),{volume:b,changeVolume:x,toggleMute:S}=Kn(n,r,e),C=(0,U.useRef)(null),w=(0,U.useRef)(null),T=(0,U.useRef)(null),E=(0,U.useRef)(null),D=(0,U.useRef)(!1),O=(0,U.useRef)(!1),A=(0,U.useRef)(!1),j=(0,U.useRef)(0),ee=(0,U.useRef)(0),M=(0,U.useRef)(r),N=(0,U.useRef)(b),te=(0,U.useRef)(a),ne=(0,U.useRef)(s),re=(0,U.useRef)(!1),ie=(0,U.useRef)(null),ae=(0,U.useRef)(null),oe=(0,U.useRef)([]),se=(0,U.useRef)(0),ce=(0,U.useRef)(null),le=(0,U.useRef)(!1),ue=(0,U.useRef)([]),de=(0,U.useRef)(null),fe=(0,U.useRef)(0),P=(0,U.useRef)(!1),F=(0,U.useRef)(!1),pe=(0,U.useRef)(null),I=pe.current??=new X(e=>{let t=ae.current;t&&(t.gain.value=e)},0);M.current=r,N.current=b,te.current=a,ne.current=s;let L=()=>{ue.current=[],de.current=null;let e=oe.current;oe.current=[];for(let t of e){try{t.stop()}catch{}try{t.disconnect()}catch{}}se.current=0},me=()=>{let e=ie.current;if(!e){try{e=new AudioContext}catch{return null}let t=e.createGain();t.gain.value=I.currentLevel,t.connect(e.destination),ie.current=e,ae.current=t}return e.state===`suspended`&&e.resume().catch(()=>void 0),e},he=(e,t)=>{if(!P.current||N.current<=0||e.length===0)return;let n=me(),r=ae.current;if(!n||!r||n.state!==`running`)return;let i=n.createBuffer(2,e.length,48e3);i.getChannelData(0).set(e),i.getChannelData(1).set(t);let a=n.createBufferSource();a.buffer=i,a.connect(r);let o=Math.max(n.currentTime+mr,se.current);a.start(o),se.current=o+i.duration,oe.current.push(a),a.onended=()=>{oe.current=oe.current.filter(e=>e!==a)}},ge=e=>{if(!P.current||N.current<=0)return;let t=Math.floor(e.byteLength/4);if(t<=0)return;let n=new DataView(e),r=new Float32Array(t),i=new Float32Array(t);for(let e=0;e<t;e++){let t=e*4;r[e]=n.getInt16(t,!0)/32768,i[e]=n.getInt16(t+2,!0)/32768}he(r,i)},_e=e=>{le.current=!0,de.current=null;let t=ce.current;ce.current=null,t&&(t.onmessage=null,t.onerror=null,t.terminate());let n=e?[e,...ue.current]:ue.current;ue.current=[];for(let e of n)ge(e.buffer)},ve=()=>{let e=ce.current;if(!e||de.current)return;let t=ue.current.shift();if(!t)return;let n=++fe.current,r={id:n,buffer:t.buffer};try{e.postMessage(r,[t.buffer]),de.current={id:n,ptsMs:t.ptsMs}}catch{_e(t)}},ye=e=>{let t=de.current;t&&t.id===e.id&&(de.current=null,he(e.left,e.right),ve())},be=()=>{if(le.current)return null;if(ce.current)return ce.current;if(typeof Worker>`u`)return le.current=!0,null;let e;try{e=new Worker(new URL(`/assets/pcm.worker-B5PFQG7z.js`,``+import.meta.url),{type:`module`})}catch{return le.current=!0,null}return e.onmessage=e=>ye(e.data),e.onerror=()=>_e(),ce.current=e,e},xe=(e,t)=>{if(!P.current||N.current<=0)return;if(!be()){ge(e);return}let n=ue.current;n.length>=hr&&n.shift(),n.push({buffer:e,ptsMs:t}),ve()},Se=e=>{let t=T.current;if(t&&t.readyState===WebSocket.OPEN)try{t.send(JSON.stringify(e))}catch{}},we=()=>{F.current&&(F.current=!1,P.current=!1,Se({type:`pause`}),L(),I.snap(N.current))};(0,U.useLayoutEffect)(()=>{if(!F.current){if(!s)I.snap(b),b<=0&&L();else if(b<=0){if(I.currentLevel<=0){L();return}I.fadeTo(0,{onComplete:()=>{!F.current&&N.current<=0&&L()}})}else me(),I.fadeTo(b)}},[b]),(0,U.useEffect)(()=>Ce(e=>{if(e)re.current&&(re.current=!1,te.current!==`ready`||A.current||(F.current=!1,I.snap(0),P.current=!0,N.current>0&&me(),Se({type:`play`}),l(!0),N.current>0&&I.fadeTo(N.current)));else{if(F.current){F.current=!1,Se({type:`pause`}),L(),I.cancel(),I.snap(N.current),l(!1);return}if(!ne.current)return;re.current=!0,P.current=!1,I.cancel(),Se({type:`pause`}),L(),I.snap(N.current),l(!1)}}),[]),(0,U.useEffect)(()=>()=>{F.current=!1,I.cancel();let e=ce.current;ce.current=null,ue.current=[],de.current=null,e&&(e.onmessage=null,e.onerror=null,e.terminate())},[]),(0,U.useEffect)(()=>{let t=!0;o(`connecting`),l(!1),d(!1),m(0),g(0),v(!1),D.current=!1,O.current=!1,A.current=!1,j.current=0,ee.current=0,E.current=null,F.current=!1,P.current=!1,I.cancel(),I.snap(0),L();let n=()=>T.current,r=C.current?.getBoundingClientRect(),i=Math.max(64,Math.min(640,Math.round(r?.width||320))),a=Math.max(48,Math.min(640,Math.round(r?.height||210))),s=()=>{if(!t||O.current)return;O.current=!0,F.current=!1,P.current=!1,I.cancel(),l(!1),o(`error`),L(),I.snap(0);let e=T.current;if(T.current=null,e)try{e.close()}catch{}},c=0,u=null,f=null,p=()=>{c=0;let e=u;if(u=null,!t||!e||e.epoch!==j.current)return;let n=w.current;if(!n)return;let{width:r,height:i}=e;(n.width!==r||n.height!==i)&&(n.width=r,n.height=i,E.current=new ImageData(r,i));let a=E.current??=new ImageData(r,i);a.data.set(new Uint8Array(e.buffer,e.offset,e.byteLength)),f??=n.getContext(`2d`),f?.putImageData(a,0,0),D.current||(D.current=!0,v(!0)),A.current||g(e.ptsMs/1e3)},h=e=>{let t=Fn(e);t&&t.epoch===j.current&&(t.kind===`frame`?(u={...t,buffer:e},c===0&&(c=requestAnimationFrame(p))):xe(e.slice(t.offset,t.offset+t.byteLength),t.ptsMs))},_=e=>{let t;try{t=JSON.parse(e)}catch{return}switch(t.type){case`ready`:{let e=typeof t.width==`number`?t.width:0,n=typeof t.height==`number`?t.height:0,r=w.current;r&&e>0&&n>0&&(r.width=e,r.height=n,E.current=new ImageData(e,n));let i=kn(t.duration??0);ee.current=i,m(i),o(`ready`),M.current&&Ee()&&(A.current=!1,F.current=!1,I.snap(0),P.current=!0,N.current>0&&me(),Se({type:`play`}),l(!0),N.current>0&&I.fadeTo(N.current));break}case`end`:if(typeof t.epoch==`number`&&t.epoch!==j.current)break;A.current=!0,F.current=!1,P.current=!1,I.cancel(),c!==0&&(cancelAnimationFrame(c),c=0),u=null,l(!1),g(ee.current),L(),I.snap(N.current);break;case`error`:s()}};return(async()=>{let n=await k();if(!t)return;if(!n){s();return}let r;try{r=new WebSocket(`${n}/video?path=${encodeURIComponent(e)}&width=${i}&height=${a}`)}catch{s();return}r.binaryType=`arraybuffer`,T.current=r,r.onmessage=e=>{t&&(typeof e.data==`string`?_(e.data):e.data instanceof ArrayBuffer&&h(e.data))},r.onerror=()=>s(),r.onclose=()=>s()})(),()=>{t=!1,F.current=!1,P.current=!1,I.cancel(),c!==0&&(cancelAnimationFrame(c),c=0),u=null;let e=n();if(T.current=null,e){if(e.readyState===WebSocket.OPEN)try{e.send(JSON.stringify({type:`close`}))}catch{}try{e.close()}catch{}}L(),I.snap(0);let r=ie.current;ie.current=null,ae.current=null,r&&r.close().catch(()=>void 0)}},[e]);let Te=()=>{if(a===`ready`){if(F.current)F.current=!1,P.current=!0,l(!0),N.current>0&&me(),I.fadeTo(N.current);else if(s&&!A.current)l(!1),F.current=!0,I.currentLevel>0?I.fadeTo(0,{onComplete:we}):we();else{if(A.current){A.current=!1;let e=++j.current;g(0),L(),Se({type:`seek`,t:0,epoch:e})}F.current=!1,I.snap(0),P.current=!0,N.current>0&&me(),Se({type:`play`}),l(!0),N.current>0&&I.fadeTo(N.current)}}},De=e=>{if(a!==`ready`)return;let t=jn(e,ee.current),n=++j.current;A.current=!1,g(t),L(),P.current=s&&!F.current,Se({type:`seek`,t,epoch:n})};return a===`error`?(0,K.jsxs)(lr,{children:[t?(0,K.jsx)(`img`,{alt:``,src:t}):(0,K.jsx)(f,{size:64}),(0,K.jsx)(ur,{children:i(`cannot_play_this_format_here`)})]}):(0,K.jsxs)(tr,{onClick:Te,onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),ref:C,children:[!_&&(t?(0,K.jsx)(lr,{children:(0,K.jsx)(`img`,{alt:``,src:t})}):(0,K.jsx)(f,{size:64})),(0,K.jsx)(`canvas`,{ref:w}),a===`ready`&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(nr,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),Te()},title:i(`play`),type:`button`,children:(0,K.jsx)(y,{size:28})}),(0,K.jsxs)(rr,{$visible:u,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(ir,{children:[(0,K.jsx)(`span`,{children:$n(h)}),(0,K.jsx)(`span`,{children:$n(p)})]}),(0,K.jsxs)(ar,{children:[(0,K.jsx)(nt,{$fill:z(h,0,p||0),"aria-label":i(`seek`),max:p||0,min:0,onChange:e=>De(Number(e.target.value)),step:.1,type:`range`,value:Math.min(h,p||0)}),(0,K.jsx)(cr,{muteLabel:i(`mute`),onToggleMute:S,onVolumeChange:x,unmuteLabel:i(`unmute`),volume:b,volumeLabel:i(`volume`)})]})]})]})]})}var _r=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),vr=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Z=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),yr=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),br=new Set([...Z,...yr]),xr=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function Sr({info:e,width:t,onWidth:n,onWidthCommit:i,open:a=!0,platform:o,videoAudio:s,videoAutoplay:l,selectionNote:u,emptyNote:d}){let p=c(),m=(0,U.useSyncExternalStore)(ee,j,j)?.previewAudioAutoplay??!1,[h,g]=(0,U.useState)(null),[_,v]=(0,U.useState)(!1),b=o===`windows`,[x,w]=(0,U.useState)(!1),[T,E]=(0,U.useState)(!1),[D,O]=(0,U.useState)(0),[k,M]=(0,U.useState)(0),[te,oe]=(0,U.useState)(null),[se,ce]=(0,U.useState)(!1),[le,ue]=(0,U.useState)(!1),de=(0,U.useRef)(null),fe=(0,U.useRef)(null),P=(0,U.useRef)(null),F=(0,U.useRef)(null),pe=(0,U.useRef)(n);pe.current=n;let I=(0,U.useRef)(i);I.current=i;let[L,me]=(0,U.useState)(()=>{let e=Ae(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,U.useEffect)(()=>()=>{P.current?.frame&&cancelAnimationFrame(P.current.frame),F.current?.frame&&cancelAnimationFrame(F.current.frame),P.current=null,F.current=null},[]);let ge=a?e?.path??null:null,_e=re(ge),ve=ge?he(ge)?_e:ge:null,ye=e?Cr(e.name):``,be=!!e&&!e.isDirectory&&_r.has(ye),xe=!!e&&!e.isDirectory&&vr.has(ye),Se=!!e&&!e.isDirectory&&br.has(ye),Ce=!!e&&!e.isDirectory&&xr.has(ye),we=!!e&&!e.isDirectory&&ye===`pdf`,Te=N(be?ve:null,512,e?.modified??0),Ee=Se&&Z.has(ye),De=N(Se&&!Ee?ve:null,1024,e?.modified??0),Oe=ne(Ee?ve:null,e?.modified??0,ye),ke=ne(be||xe?ve:null,e?.modified??0,ye),je=ae(we?ve:null,e?.modified??0),Ne=ie(!be&&!xe&&!Se&&!Ce&&!we?ve:null,e?.isDirectory??!1,!0),Pe=Math.max(40,Math.min(L-56,160)),{volume:Fe,changeVolume:Ie,toggleMute:Le}=Kn(s,l,ke),Re=Xn(de,Fe,ke,!!(be&&ke&&!_&&h!==ke));if((0,U.useEffect)(()=>{g(null),v(!1),w(!1),E(!1),O(0),M(0)},[ke]),(0,U.useEffect)(()=>{g(null),v(!1),ue(!1)},[ge,s,o]),(0,U.useEffect)(()=>{if(!ve||!Ce){oe(null),ce(!1);return}let e=!0;return ce(!0),oe(null),A(ve).then(t=>{e&&(oe(t),ce(!1))},()=>{e&&(oe({text:null,truncated:!1,error:p(`could_not_read_this_file`)}),ce(!1))}),()=>{e=!1}},[ve,Ce]),!e&&!d)return null;let ze=()=>{n(320),i?.(320)},Be=e=>{let n=fe.current?.getBoundingClientRect().width??t;P.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ve=e=>{let t=P.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,pe.current(t.latest))})))},He=e=>{let t=P.current;P.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,pe.current(t.latest)),t.moved&&I.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},Ue=e=>{F.current={y:e.clientY,height:L,latest:L,applied:L,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},We=e=>{let t=F.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,me(t.latest))})))},Ge=e=>{let t=F.current;F.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,me(t.latest)),t.moved&&Me(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,K.jsxs)(wr,{$open:a,children:[a&&(0,K.jsx)(Tr,{onPointerDown:Be,onPointerMove:Ve,onPointerUp:He,onDoubleClick:ze,title:p(`drag_to_resize_double_click_to_reset`)}),(0,K.jsx)(Er,{$open:a,ref:fe,style:{width:a?t:0},children:(0,K.jsxs)(Dr,{children:[(0,K.jsx)(r,{size:56}),(0,K.jsx)(`span`,{children:d})]})})]});let Ke=()=>{let e=de.current;if(!e)return;let t=Re.isPausing()?`play`:Pn(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(w(!1),Re.pause(e)):(t===`replay`&&(e.currentTime=0,M(0)),w(!0),Re.play(e,()=>{de.current===e&&w(!1)}))};return(0,K.jsxs)(wr,{$open:a,children:[a&&(0,K.jsx)(Tr,{onPointerDown:Be,onPointerMove:Ve,onPointerUp:He,onDoubleClick:ze,title:p(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Er,{$open:a,ref:fe,style:{width:a?t:0},children:[(0,K.jsx)(Or,{style:{height:L},children:be?ke?_?Te?(0,K.jsx)(`img`,{alt:``,src:Te}):(0,K.jsx)(f,{size:64}):h===ke?(0,K.jsx)(gr,{path:ve,poster:Te,videoAudio:s,videoAutoplay:l},ke):(0,K.jsxs)(tr,{onPointerEnter:()=>E(!0),onPointerLeave:()=>E(!1),children:[(0,K.jsx)(`video`,{autoPlay:l,controls:!1,onClick:Ke,onDurationChange:e=>O(kn(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Re.handleEnded(t),w(!1),M(kn(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Re.handleEnded(e.currentTarget),w(!1),b?g(ke):v(!0))},onLoadedMetadata:e=>{O(kn(e.currentTarget.duration)),M(e.currentTarget.currentTime)},onPause:e=>{Re.handlePause(e.currentTarget),w(!1)},onPlay:e=>{Re.handlePlay(e.currentTarget),w(!0)},onSeeked:e=>{M(e.currentTarget.currentTime),w(!e.currentTarget.paused&&!Re.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||M(e.currentTarget.currentTime)},playsInline:!0,poster:Te??void 0,preload:`metadata`,ref:de,src:ke},ke),(0,K.jsx)(nr,{$play:!0,$visible:!x,onClick:Ke,title:p(`play`),type:`button`,children:(0,K.jsx)(y,{size:28})}),(0,K.jsxs)(rr,{$visible:T,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(ir,{children:[(0,K.jsx)(`span`,{children:$n(k)}),(0,K.jsx)(`span`,{children:$n(D)})]}),(0,K.jsxs)(ar,{children:[(0,K.jsx)(nt,{$fill:z(k,0,D||0),"aria-label":p(`seek`),max:D||0,min:0,onChange:e=>{let t=de.current;if(!t)return;let n=jn(Number(e.target.value),kn(t.duration));t.currentTime=n,M(n)},step:.1,type:`range`,value:Math.min(k,D||0)}),(0,K.jsx)(cr,{muteLabel:p(`mute`),onToggleMute:Le,onVolumeChange:Ie,unmuteLabel:p(`unmute`),volume:Fe,volumeLabel:p(`volume`)})]})]})]}):Te?(0,K.jsx)(`img`,{alt:``,src:Te}):(0,K.jsx)(f,{size:64}):xe?ke?(0,K.jsx)(dr,{autoplay:m,src:ke}):(0,K.jsx)(f,{size:64}):Se&&(Oe??De)?(0,K.jsx)(kr,{children:(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:Oe??De})}):we&&je&&!le?(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ue(!0),src:je}):we?(0,K.jsx)(f,{size:64}):Ce?(0,K.jsx)(jr,{children:se||!te?(0,K.jsx)(Nr,{children:p(`loading`)}):te.error?(0,K.jsx)(Nr,{children:te.error}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Mr,{children:te.text}),te.truncated&&(0,K.jsx)(Nr,{children:p(`showing_the_first_256_kb`)})]})}):Ne?(0,K.jsx)(`img`,{alt:``,height:Pe,src:Ne,width:Pe}):e.isDirectory?(0,K.jsx)(r,{size:Pe}):(0,K.jsx)(S,{name:C(e.name),size:Pe})}),(0,K.jsx)(Ar,{onDoubleClick:()=>{me(210),Me(`yafm.preview.media.height`,210)},onPointerDown:Ue,onPointerMove:We,onPointerUp:Ge,title:p(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Pr,{children:[(0,K.jsx)(Fr,{title:e.path,children:e.name}),u&&(0,K.jsx)(Ir,{children:u}),(0,K.jsx)(Lr,{children:e.fields.map(e=>(0,K.jsxs)(Rr,{children:[(0,K.jsx)(zr,{children:e.label}),(0,K.jsx)(Br,{title:e.value,children:e.time===void 0?e.value:(0,K.jsx)(Wt,{value:e.time})})]},e.label))})]})]})]})}function Cr(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var wr=o.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Tr=o.div`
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
`,Er=o.aside`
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
`,Dr=o.div`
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
`,Or=o.div`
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
`,kr=o.div`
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
`,Ar=o.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,jr=o.div`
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
`,Mr=o.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Nr=o.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Pr=o.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Fr=o.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Ir=o.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Lr=o.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Rr=o.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,zr=o.span`
    color: var(--text-muted);
`,Br=o.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Vr=`application/x-yafm-paths`,Hr=[Vr,`text/uri-list`];function Ur(e){return e?.types.some(e=>Hr.includes(e.toLowerCase()))??!1}function Wr(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Vr);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Kr).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Gr=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Kr(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Gr?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function qr(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function Jr(e,t,n=!0){e.dataTransfer.setData(Vr,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(qr).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function Yr({items:n,clipboardItems:r,clipboardMove:i,visible:a,position:o,currentDirectory:s,onPosition:l,onPositionCommit:u,onAdd:f,onRemove:p,onClear:m,onClose:h,onCopyToClipboard:g,onTransfer:_}){let v=c(),[y,b]=(0,U.useState)(()=>new Set),[x,S]=(0,U.useState)(!1),C=(0,U.useRef)(null),w=(0,U.useRef)(0),T=(0,U.useRef)(null),E=(0,U.useMemo)(()=>n.filter(e=>y.has(e.path)),[n,y]),D=(0,U.useMemo)(()=>r.filter(e=>y.has(e.path)),[r,y]),O=(0,U.useRef)(null);if((0,U.useEffect)(()=>{if(!a)return;let e=(e,t)=>{let n=O.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Ur(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Wr(t);n.length!==0&&(t.preventDefault(),f(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[a,f]),(0,U.useEffect)(()=>()=>{w.current!==0&&cancelAnimationFrame(w.current),w.current=0,T.current=null},[]),!a)return null;let k=new Set([...n,...r].map(e=>e.path)),A=k.size>0&&[...k].every(e=>y.has(e)),j=k.size,ee=e=>{b(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},M=()=>{b(A?new Set:k)},N=e=>{C.current={x:e.clientX,y:e.clientY,left:o.x,top:o.y},e.currentTarget.setPointerCapture(e.pointerId),S(!0)},te=e=>{let t=C.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));T.current={x:n,y:r},w.current===0&&(w.current=requestAnimationFrame(()=>{w.current=0,T.current&&l(T.current)}))},ne=e=>{if(C.current){if(C.current=null,w.current!==0&&(cancelAnimationFrame(w.current),w.current=0),T.current){let e=T.current;T.current=null,l(e),u?.(e)}S(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},re=()=>{let e=E.map(e=>e.path);e.length!==0&&(p(e),b(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ie=()=>{let e=E.map(e=>e.path);e.length!==0&&g(e)},ae=()=>{let e=new Map;for(let t of E)e.set(t.path,!0);for(let t of D)e.has(t.path)||e.set(t.path,i);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&_(t,s,!0),n.length>0&&_(n,s,!1),b(new Set)},oe=(t,n)=>{let r=y.has(t.path);return(0,K.jsxs)(ai,{$checked:r,draggable:!0,onClick:()=>ee(t.path),onDragStart:e=>{Jr(e,r&&y.size>0?[...new Set([...E,...D].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,K.jsx)(oi,{$checked:r,onClick:e=>{e.stopPropagation(),ee(t.path)},type:`button`,children:r&&(0,K.jsx)(e,{size:8})}),(0,K.jsx)(qe,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,K.jsxs)(si,{children:[(0,K.jsx)(ci,{children:t.name}),(0,K.jsx)(li,{children:ye(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},se=e=>{Ur(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,K.jsxs)(Q,{$dragging:x,"data-tray":`true`,ref:O,style:{left:o.x,top:o.y},onDragEnter:se,onDragOver:se,onDrop:e=>{let{paths:t}=Wr(e);t.length>0&&(e.preventDefault(),f(t))},children:[(0,K.jsxs)(Xr,{onPointerDown:N,onPointerMove:te,onPointerUp:ne,children:[(0,K.jsxs)(Zr,{children:[(0,K.jsx)(d,{size:12}),v(`tray`),(0,K.jsx)(It,{filled:!0,padding:`0 5px`,tone:`count`,children:j})]}),(0,K.jsxs)(Qr,{onPointerDown:e=>e.stopPropagation(),children:[(0,K.jsx)($r,{onClick:M,title:v(A?`select_none`:`select_all`),type:`button`,children:v(A?`none`:`all`)}),(0,K.jsx)($r,{onClick:m,title:v(`remove_everything_from_the_tray`),type:`button`,children:v(`clear`)}),(0,K.jsx)(ei,{onClick:h,title:v(`hide_the_tray`),type:`button`,children:(0,K.jsx)(t,{size:10})})]})]}),(0,K.jsxs)(ti,{children:[(0,K.jsxs)(ri,{children:[v(`in_this_app`),(0,K.jsx)(It,{filled:!0,padding:`0 5px`,tone:`count`,children:n.length})]}),n.length===0&&(0,K.jsx)(ni,{children:v(`drag_files_or_folders_here`)}),n.map(e=>oe(e,!0)),r.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(ri,{$clipboard:!0,children:[v(`clipboard`),(0,K.jsx)(It,{filled:!0,padding:`0 5px`,tone:`count`,children:r.length}),i&&(0,K.jsx)(ii,{children:v(`cut`)})]}),r.map(e=>oe(e,i))]})]}),(0,K.jsxs)(ui,{children:[(0,K.jsx)(di,{$plain:!0,disabled:E.length===0,onClick:ie,title:v(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:v(`to_clipboard`)}),(0,K.jsx)(di,{disabled:y.size===0||!s,onClick:ae,type:`button`,children:v(`move_here`)}),(0,K.jsx)(di,{$danger:!0,disabled:E.length===0,onClick:re,type:`button`,children:v(`remove`)})]})]})}var Q=o.div`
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
`,Xr=o.div`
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
`,Zr=o.span`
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
`,Qr=o.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,$r=o.button`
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
`,ei=o.button`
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
`,ti=o.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,ni=o.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,ri=o.div`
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
`,ii=o.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,ai=o.div`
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
`,oi=o.button`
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
`,si=o.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,ci=o.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,li=o.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ui=o.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,di=o.button`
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
`,fi=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function pi(e,t){return je(e,t)}function mi(e,t){return!!e&&(t===`modified`||t===`created`)}function hi(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function gi(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:fi.compare(String(t),String(r));return i?-a:a}function _i(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function vi(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function yi(e){return{labels:e.labels,fields:vi(e)}}function bi(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function xi(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!pi(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(mi(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=hi(t,o,n.sort));s.sort((t,r)=>gi(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function Si(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!pi(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(mi(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=hi(t,r,i.sort)}for(let e of l)d[e]=hi(t,e,i.sort);l.sort((e,t)=>gi(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];gi(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function Ci(e,t){return e.isDirectory?Ve(t,e.fullPath,e.name):e.name}function wi(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return Ti(a,e,0,e.length,t,n,r,i),a}function Ti(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?Ve(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Ge(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function Ei(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=Ci(e[r],t);return n}function Di(e,t,n,r,i){for(let a=n;a<r;a++)e.push(Ci(t[a],i))}var Oi=8e3,ki=null,Ai=!1,ji=1,Mi=new Map;function Ni(){return!Ai&&typeof Worker<`u`}function Pi(){Ai=!0;let e=ki;if(ki=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...Mi.values()];Mi.clear();for(let e of t)e.onFailed()}function Fi(){if(ki)return ki;if(Ai||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-C9flG6rK.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=Mi.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(Mi.delete(t.client),n.onFailed()))},e.onerror=()=>Pi(),e.onmessageerror=()=>Pi(),ki=e,e}catch{return Ai=!0,null}}function Ii(e,t){if(!Fi())return null;let n=ji++;Mi.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{ki?.postMessage(e)}catch{Pi()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,Mi.delete(n),ki)){let e={type:`dispose`,client:n};try{ki.postMessage(e)}catch{}}}}}var Li=200,Ri=3e3,zi=new Set,Bi={},Vi=`yafm.columnWidths`,Hi=64,Ui=720,Wi=160,Gi=30;function Ki(e,t){return`${e} ${t}`}function $(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function qi(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=$(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function Ji({listing:t,loading:n,error:r,find:i=ke,view:a,showImages:o,imageStripHeight:s=190,onImageStripHeight:l,onSort:u,onSetTags:d,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:h,showCheckboxes:g=!0,openOnSingleClick:_=!1,shortcuts:v=T(),enableShortcuts:y=!0,refreshToken:x=0,onRefresh:S,onRename:C,onClipboardChanged:k,cutPaths:A=zi,onTransfer:j,onAddToTray:ee,platform:M,onAddFavorite:N,onRemoveFavorite:te,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:ie,onAddToStartMenu:ae,onPaste:he,confirmDelete:ge=!1,previewVideoAudio:ve=!1,previewVideoAutoplay:ye=!0,showDetails:Se=!0,onPreviewInfo:Ce,onActivate:Te,groupOf:Ee,onGridScroll:je,gridFooter:Pe,allowBackgroundMenu:Ve=!0,readOnly:We=!1,onSelectionChange:qe,onSelectionCountChange:Ye,selectionMenuRequest:Xe,selectionMenuId:Ze,singleSelect:R=!1,pendingRename:Qe=null,pendingRenameToken:$e=0,selectMatchesToken:et=0,selectRequest:tt=null,onLoadMore:nt,onLoadRest:rt,onEnsureComplete:it,busyPaths:z=Bi}){let B=c(),ct=Je(),dt=(0,U.useRef)(null),ft=(0,U.useRef)(null),pt=(0,U.useRef)(null),mt=(0,U.useRef)(0),vt=(0,U.useRef)(null),V=(0,U.useRef)(null),yt=(0,U.useRef)(0),bt=(0,U.useRef)(null),[xt,Ct]=(0,U.useState)(()=>({top:0,height:640,path:t?.path??``})),Tt=(0,U.useCallback)(()=>{yt.current!==0&&(cancelAnimationFrame(yt.current),yt.current=0),bt.current=null},[]),H=(0,U.useRef)(null),jt=(0,U.useRef)(t?.path??``);jt.current=t?.path??``;let Nt=(0,U.useRef)(!1),Pt=(0,U.useRef)(!1),Ft=(0,U.useRef)(null),It=(0,U.useRef)(null),[Lt,Rt]=(0,U.useState)(null),Bt=ut(s,l),[Vt,Ht]=(0,U.useState)(Li),[W,G]=(0,U.useState)(()=>new Set),[Ut,Wt]=(0,U.useState)(()=>Ne(Vi)??{}),Gt=(0,U.useRef)(W),Kt=(0,U.useRef)([]);Gt.current=W,(0,U.useEffect)(()=>qe?.([...W]),[W,qe]),(0,U.useEffect)(()=>Ye?.(W.size),[W,Ye]),(0,U.useEffect)(()=>{let e=Xe;if(!e||e.token===Yt.current)return;Yt.current=e.token;let t=[...Gt.current].filter(e=>!zt(z,e));t.length!==0&&(Jt({x:e.x,y:e.y,paths:t,background:!1}),P().then(mn,()=>mn(!1)))},[z,Xe]);let[qt,Jt]=(0,U.useState)(null),Yt=(0,U.useRef)(0),[Xt,Qt]=(0,U.useState)(null),[$t,en]=(0,U.useState)(null),[q,tn]=(0,U.useState)(null),[nn,rn]=(0,U.useState)(null),an=(0,U.useRef)(nn);an.current=nn;let on=(0,U.useRef)(0),sn=(0,U.useRef)(Te);sn.current=Te;let[cn,un]=(0,U.useState)(()=>{let e=Ae(`yafm.preview.width`,320);return e>=220?e:320}),dn=(0,U.useCallback)(e=>{un(e)},[]),fn=(0,U.useCallback)(e=>{Me(`yafm.preview.width`,e)},[]),[pn,mn]=(0,U.useState)(!1),hn=(0,U.useCallback)((e,t)=>{let n=[...Gt.current];n.length!==0&&(Jt({x:e,y:t,paths:n,background:!1}),P().then(mn,()=>mn(!1)))},[]);(0,U.useEffect)(()=>{if(Ze)return Ie(Ze,W.size>0?hn:null),()=>Ie(Ze,null)},[Ze,W,hn]),(0,U.useEffect)(()=>{G(new Set),rn(null),Jt(null),H.current=null},[t?.path]),(0,U.useEffect)(()=>{G(new Set),rn(null),H.current=null},[x]);let gn=i.query.length>0,vn=(0,U.useMemo)(()=>ot.filter(e=>a.columns?.includes(e.id)),[a.columns]),yn=a.columns?.includes(`linkTarget`)??!1,bn=(0,U.useCallback)(e=>Math.min(Ui,Math.max(Hi,Ut[e.id]??e.width)),[Ut]),xn=(0,U.useMemo)(()=>`minmax(160px, 1fr) ${vn.map(e=>`${bn(e)}px`).join(` `)}`.trim(),[vn,bn]),Sn=(0,U.useRef)(null),Cn=(0,U.useRef)(null),wn=()=>Math.floor(Cn.current?.getBoundingClientRect().width??Wi),Tn=e=>{let t=vn[0];t&&(e.preventDefault(),e.stopPropagation(),Sn.current={left:{id:t.id,start:bn(t)},startX:e.clientX,nameStart:wn()})},En=(e,t)=>{let n=vn[t],r=vn[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Sn.current={left:{id:n.id,start:bn(n)},right:{id:r.id,start:bn(r)},startX:e.clientX,nameStart:0})},Dn=e=>Wt(t=>{let n={...t};return delete n[e],Oe(Vi,n),n});(0,U.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=Sn.current;if(!n)return;let r=t-n.startX;Wt(e=>{if(!n.right){let t=Math.max(0,n.nameStart-Wi),i=Math.min(Math.min(Ui,n.left.start+t),Math.max(Hi,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(Ui,Math.max(Hi,n.left.start+r)),a=Math.min(Math.min(Ui,t-Hi),Math.max(Math.max(Hi,t-Ui),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{Sn.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{Sn.current&&(e!==0&&(cancelAnimationFrame(e),n()),Sn.current=null,Wt(e=>(Oe(Vi,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,U.useEffect)(()=>{let e=()=>Wt(()=>(Oe(Vi,{}),{}));return window.addEventListener(lt,e),()=>window.removeEventListener(lt,e)},[]);let On=(0,U.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),kn=i?.mode??`dim`,An=(0,U.useDeferredValue)(On),J=(0,U.useMemo)(()=>({searching:gn,query:An,mode:kn,sort:a.sort,descending:a.sortDescending,ordered:t?.ordered??!1}),[gn,An,kn,a.sort,a.sortDescending,t?.ordered]),jn=(0,U.useMemo)(()=>_i(J),[J]),[Mn,Nn]=(0,U.useState)(!1),[Pn,Fn]=(0,U.useState)(null),In=(0,U.useRef)(null),Ln=(0,U.useRef)(0),Rn=(0,U.useRef)(``),zn=(0,U.useRef)(null),Bn=(0,U.useRef)(0),Vn=(0,U.useRef)(null),Hn=(t?.entries.length??0)>8e3&&!Mn&&Ni(),Y=(0,U.useMemo)(()=>{if(!t)return null;let e=a.sort===`type`,n=[t.path,t.signature,t.tags,t.folderSizes,t.counts,ct,B],r=Vn.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=t.entries.length&&(r.entries.length===0||r.entries[0]===t.entries[0]&&r.entries[r.entries.length-1]===t.entries[r.entries.length-1]);if(r&&o&&(!e||r.types))return t.entries.length>r.entries.length&&Ti(r.data,t.entries,r.entries.length,t.entries.length,t,ct,B,r.types),r.entries=t.entries,{data:r.data,generation:r.generation,count:t.entries.length,types:r.types};let s=e||(r?.types??!1),c=wi(t.entries,t,ct,B,s),l=++Bn.current;return Vn.current={shape:n,entries:t.entries,data:c,generation:l,types:s},{data:c,generation:l,count:t.entries.length,types:s}},[t?.entries,t?.path,t?.signature,t?.tags,t?.folderSizes,t?.counts,a.sort===`type`,ct,B]),Un=(0,U.useRef)(Y);Un.current=Y,(0,U.useEffect)(()=>{if(!Hn||In.current)return;let e=Ii(e=>{e.generation===Un.current?.generation&&e.request===Ln.current&&Fn({...e,specKey:Rn.current})},()=>Nn(!0));e?(In.current=e,zn.current=null,Fn(null)):Nn(!0)},[Hn]),(0,U.useEffect)(()=>{let e=In.current;if(!Hn||!e||!Y)return;let t=zn.current;!t||t.generation!==Y.generation?(e.snapshot(Y.generation,yi(Y.data)),zn.current={generation:Y.generation,length:Y.count}):t.length<Y.count?(e.append(Y.generation,bi(Y.data,t.length,Y.count)),zn.current={generation:Y.generation,length:Y.count}):t.length>Y.count&&(e.snapshot(Y.generation,yi(Y.data)),zn.current={generation:Y.generation,length:Y.count})},[Hn,Y?.generation,Y?.count]),(0,U.useEffect)(()=>{let e=In.current;if(!Hn||!e||!Y)return;let t=++Ln.current;Rn.current=jn,e.query(Y.generation,t,J)},[Hn,Y?.generation,Y?.count,J,jn]),(0,U.useEffect)(()=>()=>{In.current?.dispose(),In.current=null,zn.current=null},[]);let Wn=(0,U.useRef)(null),Gn=(0,U.useMemo)(()=>{if(!Y||Hn)return null;let e=Wn.current,t=Y.data;if(e&&e.generation===Y.generation&&e.specKey===jn&&e.matched.length<=Y.count){if(e.matched.length<Y.count){let n=Si(t.labels,t,e,e.matched.length,J);return Wn.current={generation:Y.generation,specKey:jn,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=xi(t.labels,t,J);return Wn.current={generation:Y.generation,specKey:jn,order:n.order,matched:n.matched},n},[Y,Hn,J,jn]),Kn=Hn&&!(Pn&&Y&&Pn.generation===Y.generation&&Pn.specKey===jn&&Pn.matched.length===Y.count),qn=(0,U.useRef)(null),Jn=(0,U.useRef)(!1),X=(0,U.useMemo)(()=>{if(!t||!Y)return Jn.current=!1,[];let e=Pn,n=Hn&&e!==null&&e.generation===Y.generation&&e.specKey===jn&&e.matched.length===Y.count,r=[t.path,t.signature,t.tags,t.git,t.repositories,ct,A,J.searching,J.query],i=qn.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(Hn&&!n){let e=i!==null&&a&&i.path===t.path&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries===t.entries||i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]);return Jn.current=!e,e&&i?i.rows:[]}let o=Hn?e===null?null:{order:e.order,matched:e.matched}:Gn;if(!o)return Jn.current=!1,[];Jn.current=!1;let s=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=t.repositories?new Set(t.repositories):null,l=(e,n)=>{let r=e.isDirectory?Ue(ct,e.fullPath):void 0,i=r?.name||e.name;return{key:Ki(t.path,n),entry:e,place:r,label:i,ranges:J.searching&&o.matched[n]===1?Fe(i,J.query):null,tags:t.tags[e.name]??[],git:s?.get(e.name.toLowerCase())??null,repository:e.isDirectory&&(c?.has(e.name)??!1),cut:A.has(e.fullPath)}},u=i!==null&&a&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(t.entries.length),f=[];for(let e=0;e<o.order.length;e++){let n=o.order[e],r=t.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return qn.current={shape:r,entries:t.entries,path:t.path,byIndex:d,rows:f},f},[t?.entries,t?.tags,t?.path,t?.signature,t?.git,t?.repositories,ct,A,J,jn,Y,Hn,Pn,Gn]),Yn=Jn.current,Xn=n&&!t||Yn;Kt.current=X,(0,U.useEffect)(()=>{et!==0&&G(new Set(Kt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[et]);let Zn=Math.max(40,a.iconSize+20),Qn=(nt!==void 0||rt!==void 0)&&!gn,$n=t?.total,er=typeof $n==`number`&&Number.isFinite($n)?Math.max(0,Math.floor($n)):0,tr=Qn?Math.max(X.length,er):X.length,nr=t?.path??``,rr=xt.path===nr?xt.top:0,ir=Math.max(0,tr*Zn+Gi-Math.max(1,xt.height)),ar=qi(rr,xt.height,Zn,tr,X.length,Gi),or=ar.start,sr=ar.end,cr=ar.loadedEnd,lr=(0,U.useMemo)(()=>X.slice(Math.min(or,X.length),cr),[X,or,cr]),ur=ar.pending;(0,U.useEffect)(()=>{Kn||X.length===0||tr<=X.length||(or>=X.length?rt?rt():nt?.():sr>=X.length&&nt?.())},[nt,rt,X.length,tr,or,sr,Kn]),(0,U.useEffect)(()=>{Tt();let e=V.current;if(!e||a.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Ct({top:0,height:e.clientHeight,path:jt.current});let t=()=>Ct(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode,Tt]),(0,U.useLayoutEffect)(()=>{let e=xt.path!==nr,t=e?0:Math.min(Math.max(0,xt.top),ir);(e||t!==xt.top)&&(Tt(),Ct(e=>{let t=e.path===nr?Math.min(Math.max(0,e.top),ir):0;return e.path===nr&&e.top===t?e:{...e,top:t,path:nr}}));let n=V.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>ir+1&&n.scrollTo({top:ir,behavior:`instant`}))},[nr,xt.path,xt.top,ir,Tt]),(0,U.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=X.findIndex(e=>e.entry.fullPath===i.currentPath),t=V.current;if(e<0||!t)return;let n=e*Zn;(n<t.scrollTop||n+Zn>t.scrollTop+t.clientHeight)&&st(t,Math.max(0,n-t.clientHeight/2))}else dt.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,X,Zn]);let[dr,fr]=(0,U.useState)({section:0,line:0}),[pr,mr]=(0,U.useState)({columns:0,header:44,gap:10,margin:22}),hr=(0,U.useRef)(null),gr=a.mode===`grid`,_r=(0,U.useMemo)(()=>{if(!gr)return[];if(!Ee)return ze(X,Be,e=>e.entry);let e=[];for(let t of X){let n=Ee(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[X,gr,Ee]);(0,U.useLayoutEffect)(()=>{let e=Ft.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:pr.margin;mr(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,vr]=(0,U.useState)(0);(0,U.useEffect)(()=>{let e=Ft.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>vr(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let Z=(0,U.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,pr.columns),{header:n,gap:r,margin:i}=pr,o=0;return{items:_r.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===_r.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[_r,pr,a.gridSize]),yr=(0,U.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Z;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(dr.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(dr.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[Z,dr]),br=(0,U.useRef)(null);(0,U.useLayoutEffect)(()=>{let e=Ft.current,t=hr.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=ua(Z,Math.max(0,r-e.clientHeight/2));fr(e=>e.section===i.section&&e.line===i.line?e:i)},[Z.columns,Z.tile,Z.header,Z.gap,Z.margin]),(0,U.useLayoutEffect)(()=>{let e=br.current,t=Ft.current,n=hr.current;if(br.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[dr]);let xr=(0,U.useRef)(0),Cr=(0,U.useCallback)(e=>{xr.current===0&&(xr.current=requestAnimationFrame(()=>{xr.current=0;let t=hr.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=yr;if(r<a-2||r+i*1.5>a+o){let e=ua(Z,Math.max(0,r-i));fr(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&nt?.()}))},[Z,yr,nt]);(0,U.useEffect)(()=>()=>{Tt(),xr.current!==0&&cancelAnimationFrame(xr.current)},[Tt]);let wr=(0,U.useCallback)(e=>{for(let t=0;t<Z.items.length;t++){let n=Z.items[t].section.items.findIndex(t=>_e(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Z.columns),i=Z.items[t].start+(r>0?Z.header+r*(Z.tile+Z.gap):0);return br.current={top:i},fr({section:t,line:r}),!0}return!1},[Z]),Tr=(0,U.useCallback)(e=>{let t=e.filter(e=>X.some(t=>_e(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=X.findIndex(e=>_e(e.entry.fullPath,n));return G(new Set(t)),H.current=n,a.mode===`list`&&V.current&&r>=0?V.current.scrollTo({top:Math.max(0,r*Zn-V.current.clientHeight/2),behavior:`instant`}):wr(n),!0},[X,Zn,a.mode,wr]);(0,U.useEffect)(()=>{let e=ft.current;e&&e.length!==0&&Tr(e)&&(ft.current=null)},[Tr]);let Er=(0,U.useRef)(0);(0,U.useEffect)(()=>{tt&&_e(tt.directory,t?.path??``)&&tt.token!==Er.current&&Tr(tt.paths)&&(Er.current=tt.token)},[tt,t?.path,Tr]),(0,U.useEffect)(()=>{br.current=null,fr({section:0,line:0}),Ft.current&&Ft.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,U.useEffect)(()=>{dr.section<_r.length||(br.current=null,fr({section:0,line:0}),Ft.current&&Ft.current.scrollTo({top:0,behavior:`instant`}))},[_r.length,dr.section]),(0,U.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&wr(i.currentPath)},[i.currentPath,wr,a.mode]);let Dr=(0,U.useMemo)(()=>X.some(e=>!e.entry.isDirectory&&Le(e.entry.name)),[X]),Or=kt(o&&a.mode===`list`&&Dr),kr=(0,U.useMemo)(()=>o||Or.mounted?X.filter(e=>!e.entry.isDirectory&&Le(e.entry.name)):[],[X,o,Or.mounted]),Ar=kr.length,jr=(0,U.useMemo)(()=>kr.map(e=>e.entry.fullPath),[kr]),Mr=(0,U.useMemo)(()=>kr.slice(0,Vt),[kr,Vt]),Nr=(0,U.useMemo)(()=>o||Or.mounted?ze(Mr,Re,e=>e.entry):[],[Mr,o,Or.mounted]),Pr=(0,U.useMemo)(()=>Nr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Nr]),Fr=jr.filter(e=>W.has(e)).length,Ir=jr.length>0&&Fr===jr.length,Lr=Fr>0&&!Ir;(0,U.useEffect)(()=>{Ht(Li),pt.current=null,window.clearTimeout(mt.current)},[t?.path]),(0,U.useEffect)(()=>{o&&a.mode===`list`||(Nt.current=!1)},[o,a.mode]);let Rr=(0,U.useMemo)(()=>X.map(e=>e.entry.fullPath),[X]),zr=(0,U.useMemo)(()=>gr?_r.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Rr,[Rr,gr,_r]),Br=(0,U.useMemo)(()=>[...new Set(Rr)],[Rr]),Vr=Br.length>0&&Br.every(e=>W.has(e)),Hr=W.size>0&&!Vr,Gr=!it||gn||(t?.entries.length??0)>=(t?.total??0),Kr=e=>{if(R)return;if(!Gr){pt.current=e,it?.(),window.clearTimeout(mt.current),mt.current=window.setTimeout(()=>{pt.current&&(pt.current=null,G(new Set(Kt.current.map(e=>e.entry.fullPath))))},Ri);return}let t=e===`rows`?Rr:jr;window.clearTimeout(mt.current),pt.current=null,G(new Set(t)),H.current=t[0]??null};(0,U.useEffect)(()=>{let e=pt.current;if(!e||!Gr)return;window.clearTimeout(mt.current),pt.current=null;let t=e===`rows`?X.map(e=>e.entry.fullPath):jr;G(new Set(t)),H.current=t[0]??null},[jr,X,Gr]);let qr=()=>{R||(Vr?ei():Kr(`rows`))},Yr=(0,U.useCallback)((e,t)=>{R||e.length===0||(G(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(H.current=e[0]??null))},[R]),Q=t?.path??``,Xr=(0,U.useCallback)((e,t)=>{if(R){H.current=t,G(new Set([t]));return}let n=e.ctrlKey||e.metaKey;G(r=>{if(e.shiftKey&&H.current!==null){let e=Rr.indexOf(H.current),i=Rr.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Rr[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),H.current=t,e}return H.current=t,new Set([t])})},[Rr,R]),Zr=(0,U.useCallback)((e,t)=>{Pt.current=!1,Xr(e,t)},[Xr]),Qr=(0,U.useCallback)((e,t)=>{Pt.current=!0,Xr(e,t)},[Xr]),$r=(0,U.useCallback)(e=>{R?(H.current=e,G(new Set([e]))):(H.current=e,G(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[R]),ei=(0,U.useCallback)(()=>{H.current=null,Pt.current=!1,pt.current=null,window.clearTimeout(mt.current),G(new Set)},[]);(0,U.useEffect)(()=>{if($e===0||!Qe||on.current===$e||!t?.entries.some(e=>e.fullPath===Qe))return;on.current=$e,H.current=Qe,G(new Set([Qe])),rn({path:Qe,value:we(Qe)});let e=X.findIndex(e=>e.entry.fullPath===Qe),n=V.current;if(!(e<0||!n)){if(a.mode===`list`){let t=e*Zn;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Qe)}"]`)?.scrollIntoView({block:`nearest`})})}},[V,t,Qe,$e,Zn,X,a.mode]),(0,U.useEffect)(()=>{if(!nn)return;let e=X.findIndex(e=>e.entry.fullPath===nn.path),t=V.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Zn;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(nn.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[V,nn,Zn,X,a.mode]);let ti=(0,U.useCallback)(()=>Jt(null),[]),ni=(0,U.useCallback)((e,t)=>{zt(z,e.fullPath)||(e.isDirectory?f(e.fullPath,E(t)):p?.(e.fullPath,E(t)))},[z,f,p]),ri=(0,U.useCallback)((e,t,n)=>{zt(z,e.fullPath)||Rt({entry:e,x:t,y:n})},[z]),ii=(0,U.useRef)(null),ai=(0,U.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=W.has(n)?[...W]:[n];r.some(e=>zt(z,e))?e.preventDefault():Jr(e,r)},[z,W]),oi=(0,U.useCallback)(e=>{if(!Ur(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);ii.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),si=(0,U.useCallback)(e=>{if(We)return;let{paths:t,move:n}=Wr(e),r=ii.current??Q;ii.current=null,t.length!==0&&j&&(e.preventDefault(),j(t,r,!e.ctrlKey&&n))},[Q,j,We]),ci=(0,U.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),We||zt(z,t??Q)||!t&&!Ve||t&&zt(z,t))return;let n=Gt.current;t&&!n.has(t)&&G(new Set([t])),t&&(H.current=t);let r=t?n.has(t)?[...n]:[t]:[];Jt({x:e.clientX,y:e.clientY,paths:r,background:!t}),P().then(mn,()=>mn(!1))},[Ve,z,Q]),li=(0,U.useCallback)(()=>S?.(),[S]),ui=(e,t)=>{H.current=e,G(new Set([e])),t&&rn({path:e,value:we(e)}),li()},di=Xt&&(0,K.jsx)(Zt,{initialDirectory:Q,initialName:Xt.name,onCancel:()=>Qt(null),onCompress:async e=>{let t=await F(Xt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(fe(t.error??B(`could_not_create_the_archive`)),!1):(ui(t.path,!1),!0)}}),fi=$t&&(0,K.jsx)(ln,{confirmLabel:B(`git_commit`),initial:``,onCancel:()=>en(null),onConfirm:e=>{let t=$t;en(null),He(Q,e,t).then(e=>{e.ok?li():fe(e.message??B(`git_operation_failed`))})},title:B(`git_commit_message`)}),pi=async(e,t=!1)=>{let n=e.filter(e=>!zt(z,e));if(n.length===0)return;let r=t;if(e.some(xe)){let t=[];for(let n of e)if(!xe(n))t.push(n);else{if(Kt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){fe(B(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await D(n))}catch(e){fe(e instanceof Error?e.message:B(`the_file_could_not_be_copied`));return}}n=t,r=!1}await ue(n,r)&&(mn(!0),k?.())},mi=async e=>{if(!e||zt(z,e))return;let t=await pe(e);t.cancelled||(t.ok?(ft.current=t.created,li(),he?.()):fe(B(`nothing_on_the_clipboard_could_be_pasted_here`)))},hi=async(e,t=!1)=>{if(!Q)return;let n=e===null?await le(Q,t):await L(Q,e);!n.ok||n.path===null?fe(n.error??B(`could_not_create_the_item`)):(H.current=n.path,G(new Set([n.path])),rn({path:n.path,value:we(n.path)}),li())},gi=e=>{zt(z,e.fullPath)||(G(new Set([e.fullPath])),H.current=e.fullPath,rn({path:e.fullPath,value:e.name}))},vi=(0,U.useCallback)(e=>rn(t=>t&&{...t,value:e}),[]),Ci=(0,U.useCallback)(()=>rn(null),[]),Ei=(0,U.useCallback)(async()=>{let e=an.current;if(rn(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Kt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||zt(z,e.path))return;let r=await se(e.path,t);r.ok?(ei(),r.path&&C?.(e.path,r.path),li(),window.setTimeout(()=>li(),250)):fe(r.error??B(`could_not_rename_the_entry`))},[z,ei,C,li,B]),Di=async(e,t=!1)=>{let n=e.filter(e=>!zt(z,e));if(n.length===0||(t||ge)&&!await Oi(n,t))return;let r=t,i=await de(n,r);if(!i.ok&&i.needsPermanent){if(!await Oi(n,!0))return;r=!0,i=await de(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await ki(n,r,i.running??[],!1))return;i=await de(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await ki(n,r,i.running??[],!0);else if(i.ok)ei(),li();else{if(i.cancelled){li();return}fe(i.error??B(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Oi=(0,U.useCallback)((e,t)=>new Promise(n=>tn({paths:e,permanent:t,resolve:n})),[]),ki=(0,U.useCallback)((e,t,n,r)=>new Promise(i=>tn({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Ai=(0,U.useCallback)(e=>{tn(t=>(t?.resolve(e),null))},[]),ji=(0,U.useCallback)(()=>Pt.current&&It.current!==null,[]),Mi=(0,U.useCallback)(()=>ji()?Pr:zr,[ji,Pr,zr]),Pi=(0,U.useCallback)(e=>{let t=ji(),n=t?It.current:a.mode===`grid`?Ft.current:V.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=Mi();if(r.length===0)return;let i=H.current&&r.includes(H.current)?H.current:W.size===1?[...W][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Xi(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(G(new Set([u])),H.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Mi,W,ji,a.mode]);(0,U.useEffect)(()=>{if(!y||qt)return;let e=e=>{if(w(e.target))return;sn.current?.();let t=b(e),n=[...W],r=n.length===1?X.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Pi(t.slice(5));else if(t===`home`||t===`end`){let n=Mi();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];G(new Set([r])),H.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else O(v,`copy`,t)&&i(()=>{n.length>0&&pi(n)}),!We&&O(v,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&ce(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&G(new Set(e.created)),li())})}),O(v,`cut`,t)&&i(()=>{n.length>0&&pi(n,!0)}),!We&&O(v,`paste`,t)&&i(()=>void mi(Q)),!We&&O(v,`delete`,t)&&i(()=>{n.length>0&&Di(n)}),!We&&O(v,`deletePermanently`,t)&&i(()=>{n.length>0&&Di(n,!0)}),O(v,`selectAll`,t)&&i(()=>{Kr(Nt.current&&o&&jr.length>0?`previews`:`rows`)}),O(v,`invertSelection`,t)&&i(()=>{G(new Set(Rr.filter(e=>!W.has(e)))),H.current=Rr[0]??null}),!We&&O(v,`rename`,t)&&r&&i(()=>void gi(r)),O(v,`open`,t)&&r&&!zt(z,r.fullPath)&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),!We&&O(v,`newFolder`,t)&&i(()=>void hi(null)),!We&&O(v,`terminal`,t)&&i(()=>void I(Q)),!We&&O(v,`properties`,t)&&i(()=>void oe(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Rr,z,pi,hi,Q,y,qt,f,p,Mi,mi,jr,We,Di,gi,X,W,v,o,Pi]);let Fi=q?.running?(0,K.jsx)(_n,{confirmLabel:q.permanent?B(`delete`):B(`move`),message:q.blocked?B(`programs_are_using_target_close_them_and_try_again`,{programs:pa(q.programs),target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}):B(`programs_are_using_target_continue`,{programs:pa(q.programs),target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}),onCancel:()=>Ai(!1),onConfirm:q.blocked?void 0:()=>Ai(!0),programs:q.programs??[]}):q?(0,K.jsx)(at,{confirmLabel:q.permanent?B(`delete`):B(`move`),danger:q.permanent,message:q.permanent?B(`permanently_delete_target_this_cannot_be_undone`,{target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}):B(`move_target_to_the_recycle_bin`,{target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}),onCancel:()=>Ai(!1),onConfirm:()=>Ai(!0),open:!0,title:q.permanent?B(`delete_permanently`):B(`move_to_the_recycle_bin`)}):null,$=(0,U.useMemo)(()=>{if(!t||W.size===0)return null;let e=Rr.find(e=>W.has(e));return e?X.find(t=>t.entry.fullPath===e)?.entry??null:null},[Rr,t,X,W]),Ji=(0,U.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:we(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:B(`type`),value:B(`folder`)},{label:B(`location`),value:t.parent??`—`},{label:B(`path`),value:t.path},{label:B(`size`),value:De(e)},{label:B(`items`),value:be(B,n,`k_1_item`,`count_items`)},{label:B(`modified`),value:`—`},{label:B(`created`),value:`—`},{label:B(`attributes`),value:`—`}]}},[t,B]),Zi=(0,U.useMemo)(()=>{if(!$||!t)return null;let e=$.isDirectory?t.folderSizes[$.name]:void 0,n=t.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:B(`type`),value:Ge($.name,$.isDirectory,$.linkTarget,B)},...$.isDirectory&&t.repositories?.includes($.name)?[{label:B(`git`),value:B(`git_repository`)}]:[],...$.isEncrypted?[{label:B(`encryption`),value:B(`password_required`)}]:[],{label:B(`extension`),value:$.isDirectory?`—`:i},{label:B(`location`),value:t.path},{label:B(`full_path`),value:$.fullPath},{label:B(`size`),value:$.isDirectory?e===void 0?`—`:De(e):De($.size)},...$.isDirectory?[{label:B(`items`),value:`${t.counts[$.name]??`—`}`}]:[],{label:B(`modified`),value:me($.modified),time:$.modified},{label:B(`created`),value:me($.created),time:$.created},{label:B(`link_status`),value:$.linkTarget==null?$.linkCount>1?B(`hard_link`):`—`:$.linkValid?`ok`:B(`broken`)},...$.linkTarget?[{label:B(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:B(`links`),value:String($.linkCount)}]:[],{label:B(`attributes`),value:[$.isHidden?B(`hidden`):``,$.isSystem?B(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:B(`tags`),value:n.join(`, `)}]:[]]}},[t,$,B]),Qi=qt?.paths.length===1?qt.paths[0]:null,ea=Qi?X.find(e=>e.entry.fullPath===Qi)?.entry:void 0,ta=ea?{path:ea.fullPath,isDirectory:ea.isDirectory}:null,na=(0,U.useMemo)(()=>{let e=new Map(X.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(qt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[qt,X]),ra=Zi??Ji,ia=(0,U.useRef)(Ce);ia.current=Ce,(0,U.useEffect)(()=>{ia.current?.(ra)},[Ce,ra]);let aa=Se&&ra&&(0,K.jsx)(Sr,{info:ra,onWidth:dn,onWidthCommit:fn,platform:M,selectionNote:W.size>1?be(B,W.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ve,videoAutoplay:ye,width:cn});return r&&!t?(0,K.jsx)(lo,{children:(0,K.jsx)($i,{error:r,t:B})}):!t&&!n?(0,K.jsx)(so,{children:(0,K.jsx)(co,{children:B(`nothing_selected`)})}):a.mode===`grid`?(0,K.jsxs)(Aa,{onPointerDown:Te,children:[(0,K.jsxs)(ja,{children:[(0,K.jsxs)(St,{ref:Ft,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||ei()},onContextMenu:e=>ci(e),onDragOver:oi,onDragStart:ai,onDrop:si,onScroll:e=>{let t=e.currentTarget;je?.(t),Cr(t)},children:[g&&X.length>0&&(0,K.jsxs)(Et,{children:[(0,K.jsx)(ht,{$checked:!R&&Vr,$partial:!R&&Hr,"aria-label":B(Vr?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),qr()},title:B(Vr?`select_none`:`select_all`),type:`button`,children:Vr?(0,K.jsx)(e,{size:10}):Hr?(0,K.jsx)(Dt,{}):null}),(0,K.jsx)(`span`,{children:B(Vr?`select_none`:`select_all`)})]}),Xn?(0,K.jsx)(At,{$size:a.gridSize,children:(0,K.jsx)(va,{size:a.gridSize})}):(0,K.jsxs)(`div`,{ref:hr,children:[(0,K.jsx)(Fa,{"aria-hidden":`true`,style:{height:yr.top}}),(0,K.jsx)(ba,{busyPaths:z,counts:t?.counts,currentPath:gn?i.currentPath:null,groups:yr.parts,gridSize:a.gridSize,innerRef:dt,onContextMenu:ci,onOpen:f,onOpenFile:p,onRenameCancel:Ci,onRenameChange:vi,onRenameCommit:Ei,onSelect:Zr,onToggle:$r,onTogglePaths:R?void 0:Yr,openOnSingleClick:_,renaming:nn,searching:gn,selected:W,showCheckboxes:g,showTarget:yn}),(0,K.jsx)(Fa,{"aria-hidden":`true`,style:{height:Math.max(0,yr.total-yr.top-yr.height)}})]}),!n&&!Yn&&t&&X.length===0&&(r?(0,K.jsx)(lo,{children:(0,K.jsx)($i,{error:r,t:B})}):(0,K.jsx)(oo,{children:(0,K.jsx)(co,{children:gn&&i.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`)})})),Pe]}),qt&&(0,K.jsx)(Ke,{canPaste:pn,directory:Q,platform:M,allowCompression:!0,menu:qt,onAddToTray:ee,onAddFavorite:N,onRemoveFavorite:te,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:ie,onAddToStartMenu:ae,onArchiveCreated:ui,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:li,onGitCommit:en,onClose:ti,onCompressTo:(e,t)=>Qt({paths:e,name:t}),onCopy:pi,onCreateFile:e=>void hi(e),onCreateFolder:e=>void hi(null,e),onDelete:Di,onOpen:f,onOpenFile:p,onPaste:mi,onRefresh:li,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&gi(t)},shortcuts:v,target:ta,targets:na}),di,fi,Fi]}),aa]}):(0,K.jsxs)(Aa,{onPointerDown:Te,children:[(0,K.jsxs)(ja,{children:[(0,K.jsxs)(Ma,{"data-scrollbar":`none`,onScroll:e=>{V.current&&V.current.scrollLeft!==e.currentTarget.scrollLeft&&(V.current.scrollLeft=e.currentTarget.scrollLeft)},ref:vt,style:{gridTemplateColumns:xn},children:[(0,K.jsxs)(Ta,{ref:Cn,children:[g&&(0,K.jsx)(ht,{$checked:!R&&Vr,$partial:!R&&Hr,"aria-label":B(Vr?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),qr()},title:B(Vr?`select_none`:`select_all`),type:`button`,children:Vr?(0,K.jsx)(e,{size:10}):Hr?(0,K.jsx)(Dt,{}):null}),(0,K.jsxs)(Na,{onClick:()=>u(`name`),type:`button`,children:[B(`name`),Yi(a,`name`)]}),(0,K.jsx)(Da,{"aria-label":B(`resize_column`),onDoubleClick:()=>vn[0]&&Dn(vn[0].id),onPointerDown:Tn,role:`separator`})]}),vn.map((e,t)=>(0,K.jsxs)(Ea,{children:[(0,K.jsxs)(Na,{onClick:()=>u(e.id),type:`button`,children:[B(e.label),Yi(a,e.id)]}),t<vn.length-1&&(0,K.jsx)(Da,{"aria-label":B(`resize_column`),onDoubleClick:()=>Dn(e.id),onPointerDown:e=>En(e,t),role:`separator`})]},e.id))]}),(0,K.jsxs)(Pa,{onClick:e=>{e.target===e.currentTarget&&ei()},onContextMenu:e=>ci(e),onDragOver:oi,onDragStart:ai,onDrop:si,onScroll:e=>{let t=e.currentTarget;vt.current&&vt.current.scrollLeft!==t.scrollLeft&&(vt.current.scrollLeft=t.scrollLeft),bt.current=t,yt.current===0&&(yt.current=requestAnimationFrame(()=>{yt.current=0;let e=bt.current;if(!e||e!==V.current)return;let t=jt.current;Ct(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:V,children:[Xn?(0,K.jsx)(ga,{template:xn,columns:vn.length}):(0,K.jsxs)(K.Fragment,{children:[or>0&&(0,K.jsx)(`div`,{style:{height:or*Zn}}),lr.map(e=>{let n=e.entry.fullPath;return(0,K.jsx)(Sa,{busy:zt(z,n),current:gn&&n===i.currentPath,dim:gn&&e.ranges===null,height:Zn,iconSize:a.iconSize,innerRef:dt,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:ci,onOpen:ni,onRenameCancel:Ci,onRenameChange:vi,onRenameCommit:Ei,onSelect:Zr,onTagEdit:ri,onToggle:$r,openOnSingleClick:_,renaming:nn?.path===n?{value:nn.value}:null,row:e,selected:W.has(n),showCheckboxes:g,showTarget:yn,template:xn,visible:vn},`row:${e.key}`)}),ur>0&&Array.from({length:ur},(e,t)=>(0,K.jsx)(_a,{height:Zn},`pending:${t}`)),sr<tr&&(0,K.jsx)(`div`,{style:{height:(tr-sr)*Zn}})]}),!n&&!Yn&&t&&X.length===0&&(r?(0,K.jsx)(lo,{children:(0,K.jsx)($i,{error:r,t:B})}):(0,K.jsx)(so,{children:(0,K.jsx)(co,{children:gn&&i.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`)})}))]}),Or.mounted&&kr.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Ot,{$open:Or.expanded,onDoubleClick:Bt.reset,onPointerDown:Bt.onPointerDown,onPointerMove:Bt.onPointerMove,onPointerUp:Bt.onPointerUp,title:B(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(gt,{$dragging:Bt.dragging,$open:Or.expanded,"data-preview-strip":``,"data-strip-dragging":Bt.dragging?``:void 0,"data-strip-motion":Or.animating?``:void 0,onPointerEnter:()=>{Nt.current=!0},onPointerLeave:()=>{Nt.current=!1},onTransitionEnd:Or.onTransitionEnd,style:{height:Or.expanded?Bt.height:0},children:[(0,K.jsxs)(wt,{children:[g&&!R&&jr.length>0&&(0,K.jsx)(ht,{$checked:Ir,$partial:Lr,"aria-label":B(Ir?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),Ir?(pt.current=null,Yr(jr,!1)):Kr(`previews`)},title:B(Ir?`select_none`:`select_all`),type:`button`,children:Ir?(0,K.jsx)(e,{size:10}):Lr?(0,K.jsx)(Dt,{}):null}),B(`preview`),(0,K.jsx)(_t,{children:Ar>Vt?`${Mr.length} / ${Ar}`:Ar})]}),(0,K.jsx)(St,{ref:It,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||ei()},onContextMenu:e=>ci(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Ht(e=>e<Ar?Math.min(Ar,e+Li):e)},children:(0,K.jsx)(ba,{busyPaths:z,counts:t?.counts,currentPath:gn?i.currentPath:null,groups:Nr,gridSize:a.gridSize,onContextMenu:ci,onOpen:f,onOpenFile:p,onSelect:Qr,onToggle:$r,onTogglePaths:R?void 0:Yr,openOnSingleClick:_,searching:gn,selected:W,showCheckboxes:g,showTarget:yn})})]})]}),Lt&&t&&(0,K.jsx)(Mt,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>d?.(Lt.entry.name,e,t),onClose:()=>Rt(null),tags:t.tags[Lt.entry.name]??[],x:Lt.x,y:Lt.y}),qt&&(0,K.jsx)(Ke,{canPaste:pn,directory:Q,platform:M,allowCompression:!0,menu:qt,onAddToTray:ee,onAddFavorite:N,onRemoveFavorite:te,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:ie,onAddToStartMenu:ae,onArchiveCreated:ui,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:li,onGitCommit:en,onClose:ti,onCompressTo:(e,t)=>Qt({paths:e,name:t}),onCopy:pi,onCreateFile:e=>void hi(e),onCreateFolder:e=>void hi(null,e),onDelete:Di,onOpen:f,onOpenExternally:h,onOpenFile:p,onSelectEntry:m,onPaste:mi,onRefresh:li,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&gi(t)},shortcuts:v,target:ta,targets:na}),di,fi,Fi]}),aa]})}function Yi(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Xi(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function Zi(e,t){return e(t===`move`?`moving`:`deleting`)}function Qi(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function $i({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,K.jsxs)(uo,{role:`alert`,children:[(0,K.jsx)(fo,{children:t(`could_not_open_this_folder`)}),(0,K.jsx)(po,{children:n.trim()}),i.length>0&&(0,K.jsx)(mo,{children:i})]})}function ea(e,t,n,r,i){switch(e){case`type`:return Ge(t.name,t.isDirectory,t.linkTarget,i);case`size`:return ma(t,n);case`modified`:return me(t.modified);case`created`:return me(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function ta(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function na(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(ta(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function ra(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function ia(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function aa(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(ta(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${ia(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${ia(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function oa(e,t){return`${e(`git_changes_inside`)}
${aa(e,t)}`}function sa({name:e,ranges:t}){if(!t||t.length===0)return(0,K.jsx)(K.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,K.jsx)(ao,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,K.jsx)(K.Fragment,{children:n})}var ca=new Map;function la(e){let t=ca.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},ca.set(e,t)}return t}function ua(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function da(e,t,n){let r=la(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function fa(e,t,n){return da(e,e=>{e&&t()},n)}function pa(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function ma(e,t){if(!e.isDirectory)return De(e.size);let n=t[e.name];return n===void 0?`—`:De(n)}function ha({entry:e,size:t=18}){let n=c(),i=(0,U.useRef)(null),[a,o]=(0,U.useState)(!1),s=t>32||te(e.fullPath)?`0px`:`250px`;(0,U.useEffect)(()=>{if(a)return;let e=i.current;if(e){if(!(`IntersectionObserver`in window))o(!0);else return fa(e,()=>o(!0),s)}},[a,s]);let u=ie(a?e.fullPath:null,e.isDirectory,t>32),d=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,f=M(d);return(0,K.jsxs)(Ca,{$size:t,ref:i,children:[e.iconSource?.startsWith(`icon:`)?(0,K.jsx)(S,{name:e.iconSource.slice(5),size:t}):f?(0,K.jsx)(`img`,{alt:``,height:t,src:f,width:t}):u?(0,K.jsx)(`img`,{alt:``,height:t,src:u,width:t}):e.isDirectory?(0,K.jsx)(r,{size:t}):(0,K.jsx)(S,{name:C(e.name),size:t}),e.isEncrypted&&(0,K.jsx)(wa,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,K.jsx)(l,{size:Math.max(8,Math.round(t*.52))})})]})}function ga({template:e,columns:t}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,K.jsxs)(Ia,{style:{gridTemplateColumns:e},children:[(0,K.jsxs)(Ba,{children:[(0,K.jsx)(Ra,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Ra,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,K.jsx)(Ra,{style:{width:t%2==0?44:92}},t))]},r))})}function _a({height:e}){return(0,K.jsxs)(La,{style:{height:e},children:[(0,K.jsx)(Ra,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Ra,{style:{width:`34%`}})]})}function va({size:e}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,K.jsxs)(xt,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,K.jsx)(ft,{children:(0,K.jsx)(Ra,{style:{height:e,width:e}})}),(0,K.jsx)(V,{children:(0,K.jsx)(Ra,{style:{height:9,width:`${t}%`}})})]},n))})}var ya=(0,U.memo)(function({row:t,busy:r,current:a,dim:o,iconSize:s,itemCount:u,showTarget:d,innerRef:f,selected:p,showCheckboxes:h,openOnSingleClick:g,renaming:_,onRenameChange:v,onRenameCommit:y,onRenameCancel:b,onSelect:x,onToggle:S,onContextMenu:C,onOpen:w,onOpenFile:T}){let D=c(),O=Je(),k=!t.entry.isDirectory&&Le(t.entry.name),A=(0,U.useRef)(null),[j,ee]=(0,U.useState)(!1),[M,te]=(0,U.useState)(!1);(0,U.useEffect)(()=>{if(!k)return;let e=A.current;if(!e)return;if(!(`IntersectionObserver`in window)){ee(!0),te(!0);return}let t=da(e,ee,`300px`),n=da(e,te,`0px`);return()=>{t(),n()}},[k]);let ne=N(k&&j?t.entry.fullPath:null,192,t.entry.modified,+!M),[re,ie]=(0,U.useState)(null),[ae,oe]=(0,U.useState)(null);(0,U.useEffect)(()=>{j||(ie(null),oe(null))},[j]);let se=k?ne:null,ce=se!==null&&re!==se&&ae===se,le=t.entry.fullPath,ue=e=>{r||(t.entry.isDirectory?w(le,E(e)):T?.(le,E(e)))};return(0,K.jsxs)(xt,{$busy:r!==null,$current:a,$dim:o,$image:ce,$selected:p,onClick:e=>{x(e,le),g&&ue(e)},onContextMenu:e=>C(e,le),onDoubleClick:e=>{g||ue(e)},ref:e=>{A.current=e,a&&f&&(f.current=e)},title:t.entry.name,"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":le,draggable:!_&&!r,children:[h&&(0,K.jsx)(Oa,{$checked:p,onClick:e=>{e.stopPropagation(),S(le)},onDoubleClick:e=>e.stopPropagation(),title:D(p?`deselect`:`select`),type:`button`,children:p&&(0,K.jsx)(e,{size:10})}),(0,K.jsxs)(ft,{children:[se!==null&&re!==se&&(0,K.jsx)(mt,{$shown:ce,alt:``,decoding:`async`,onError:()=>ie(se),onLoad:()=>oe(se),src:se}),!ce&&(0,K.jsx)(vt,{children:t.place&&O.useIcons?(0,K.jsx)(We,{place:t.place,size:s}):(0,K.jsx)(ha,{entry:t.entry,size:s})}),t.git&&(0,K.jsx)(qa,{code:t.git,mark:!0,title:t.entry.isDirectory?oa(D,t.git):aa(D,t.git)}),t.repository&&(0,K.jsx)(Ua,{title:D(`git_repository`),children:(0,K.jsx)(i,{size:9})})]}),(0,K.jsxs)(ka,{children:[_?(0,K.jsx)(xa,{onCancel:()=>b?.(),onChange:e=>v?.(e),onCommit:()=>y?.(),value:_.value}):(0,K.jsx)(jt,{$broken:t.entry.linkValid===!1,children:(0,K.jsx)(sa,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,K.jsxs)(Ft,{tone:`amber`,title:D(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(l,{size:9}),D(`encrypted`)]}),r&&(0,K.jsxs)(Ft,{gap:4,tone:`danger`,title:Qi(D,r),children:[(0,K.jsx)(Ha,{}),Zi(D,r)]}),t.cut&&(0,K.jsxs)(Za,{tone:`accent`,title:D(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(n,{size:9}),D(`cut`)]}),(0,K.jsx)(H,{children:t.entry.isDirectory?u===void 0?Ge(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D):D(`type_count_items`,{type:Ge(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D),count:u}):D(`type_size`,{type:Ge(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D),size:De(t.entry.size)})}),d&&t.entry.linkTarget&&(0,K.jsxs)($a,{$block:!0,$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,K.jsx)(m,{size:9}),(0,K.jsx)(`span`,{children:t.entry.linkTarget})]})]})]})});function ba({busyPaths:t,groups:n,gridSize:r,counts:i,showTarget:a,searching:o,currentPath:s,innerRef:l,selected:u,showCheckboxes:d,openOnSingleClick:f,renaming:p,onSelect:m,onToggle:h,onTogglePaths:g,onContextMenu:_,onOpen:v,onOpenFile:y,onRenameChange:b,onRenameCommit:x,onRenameCancel:S}){let C=c();return(0,K.jsx)(K.Fragment,{children:n.map(n=>{let c=n.items.map(e=>e.entry.fullPath),w=c.filter(e=>u.has(e)).length,T=c.length>0&&w===c.length,E=w>0&&!T,D=n.total!==void 0&&n.items.length<n.total;return(0,K.jsxs)(Ct,{children:[n.headerShown!==!1&&(0,K.jsxs)(yt,{children:[d&&g&&!D&&c.length>0&&(0,K.jsx)(ht,{$checked:T,$partial:E,"aria-label":C(T?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),g(c,!T)},title:C(T?`select_none`:`select_all`),type:`button`,children:T?(0,K.jsx)(e,{size:10}):E?(0,K.jsx)(Dt,{}):null}),C(n.label),(0,K.jsx)(Tt,{children:n.total??n.items.length}),(0,K.jsx)(pt,{})]}),(0,K.jsx)(At,{$size:r,children:n.items.map(e=>(0,K.jsx)(ya,{busy:zt(t,e.entry.fullPath),current:o&&e.entry.fullPath===s,dim:o&&e.ranges===null,iconSize:dt(r),innerRef:l,itemCount:i?.[e.entry.name],onContextMenu:_,onOpen:v,onOpenFile:y,onSelect:m,onToggle:h,openOnSingleClick:f,onRenameCancel:S,onRenameChange:b,onRenameCommit:x,renaming:p?.path===e.entry.fullPath?p:null,row:e,selected:u.has(e.entry.fullPath),showCheckboxes:d,showTarget:a},e.key))})]},n.id)})})}function xa({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,U.useRef)(null);return(0,U.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,K.jsx)(Qa,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Sa=(0,U.memo)(function({row:t,busy:r,current:a,dim:o,selected:s,showCheckboxes:u,showTarget:d,openOnSingleClick:f,iconSize:p,height:h,template:g,visible:_,folderSizes:v,counts:y,tagColors:b,innerRef:x,renaming:S,onSelect:C,onToggle:w,onContextMenu:T,onOpen:E,onTagEdit:D,onRenameChange:O,onRenameCommit:k,onRenameCancel:A}){let j=c(),ee=Je(),M=t.entry.fullPath;return(0,K.jsxs)(za,{$busy:r!==null,$current:a,$dim:o,$height:h,$hidden:t.entry.isHidden,$selected:s,onClick:e=>{C(e,M),f&&!r&&E(t.entry,e)},onContextMenu:e=>T(e,M),onDoubleClick:e=>{!f&&!r&&E(t.entry,e)},ref:a?x:void 0,style:{gridTemplateColumns:g},"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":M,draggable:!S&&!r,children:[(0,K.jsxs)(Ba,{children:[u&&(0,K.jsx)(bt,{$checked:s,onClick:e=>{e.stopPropagation(),w(M)},onDoubleClick:e=>e.stopPropagation(),title:j(s?`deselect`:`select`),type:`button`,children:s&&(0,K.jsx)(e,{size:10})}),t.place&&ee.useIcons?(0,K.jsx)(Ca,{children:(0,K.jsx)(We,{place:t.place,size:p})}):(0,K.jsx)(ha,{entry:t.entry,size:p}),S?(0,K.jsx)(xa,{onCancel:A,onChange:O,onCommit:k,value:S.value}):(0,K.jsx)(Va,{$broken:t.entry.linkValid===!1,title:t.entry.name,children:(0,K.jsx)(sa,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,K.jsxs)(Ft,{tone:`amber`,title:j(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(l,{size:9}),j(`encrypted`)]}),r&&(0,K.jsxs)(Ft,{gap:4,tone:`danger`,title:Qi(j,r),children:[(0,K.jsx)(Ha,{}),Zi(j,r)]}),t.git&&(0,K.jsx)(qa,{code:t.git,title:t.entry.isDirectory?oa(j,t.git):aa(j,t.git)}),t.repository&&(0,K.jsxs)(Ft,{tone:`violet`,title:j(`git_repository`),children:[(0,K.jsx)(i,{size:9}),j(`git`)]}),t.cut&&(0,K.jsxs)(Za,{tone:`accent`,title:j(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(n,{size:9}),j(`cut`)]}),d&&t.entry.linkTarget&&(0,K.jsxs)($a,{$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,K.jsx)(m,{size:9}),(0,K.jsx)(`span`,{children:t.entry.linkTarget})]})]}),_.map(e=>(0,K.jsx)(eo,{children:e.id===`tags`?(0,K.jsx)(to,{onClick:e=>{e.stopPropagation(),D(t.entry,e.clientX,e.clientY)},title:j(`edit_tags`),type:`button`,children:t.tags.length>0?t.tags.map((e,t)=>{let n=b?.[e]??`#64748b`;return(0,K.jsx)(no,{$color:n,$ink:Nt(n),children:e},`${e}:${t}`)}):(0,K.jsx)(ro,{children:`+`})}):e.id===`linkStatus`&&t.entry.linkValid===!1?(0,K.jsx)(io,{children:j(`broken`)}):e.id===`modified`?(0,K.jsx)(Wt,{value:t.entry.modified}):e.id===`created`?(0,K.jsx)(Wt,{value:t.entry.created}):ea(e.id,t.entry,v,y,j)},e.id))]})}),Ca=o.span`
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
`,wa=o.span`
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
`,Ta=o.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Ea=o.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Da=o.span`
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
`,Oa=o(bt)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,ka=o(V)`
    user-select: none;
`,Aa=o.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,ja=o.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Ma=o.div`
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
`,Na=o.button`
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
`,Pa=o.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Fa=o.div`
    flex: none;
`,Ia=o.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,La=o.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Ra=o.span`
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
`,za=o.div`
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
`,Ba=o.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Va=o.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Ha(){return(0,K.jsx)(Pt,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Ua=o.span`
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
`;function Wa(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Ga(e){return`color-mix(in srgb, ${Wa(e)} 62%, var(--text-primary))`}function Ka(e,t){return`color-mix(in srgb, ${Wa(e)} ${t}%, transparent)`}function qa({code:e,title:t,mark:n=!1}){let r=n?Xa:Ya;return(0,K.jsx)(Ja,{$mark:n,title:t,children:na(e).map(t=>(0,K.jsx)(r,{$tone:ra(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Ja=o.span`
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
`,Ya=o.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ka(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ka(e,12)};
    color: ${({$tone:e})=>Ga(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Xa=o.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ka(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ka(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Ga(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Za=o(Ft)`
    opacity: 0.85;
`,Qa=o.input`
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
`,$a=o.span`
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
`,eo=o.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,to=o.button`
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
`,no=o.span`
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
`,ro=o.span`
    color: var(--text-muted);
    font-size: 11px;
`,io=o.span`
    color: #fca5a5;
`,ao=o.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,oo=o.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,so=o.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,co=o.p`
    font-size: 13px;
    color: var(--text-muted);
`,lo=o.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,uo=o.div`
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
`,fo=o.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,po=o.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,mo=o.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`;export{Ut as _,Di as a,Rt as b,_i as c,Ur as d,Wr as f,Wt as g,Zt as h,Ni as i,pi as l,ln as m,Oi as n,Ei as o,Sr as p,Ii as r,Ci as s,Ji as t,Yr as u,G as v,Lt as y};