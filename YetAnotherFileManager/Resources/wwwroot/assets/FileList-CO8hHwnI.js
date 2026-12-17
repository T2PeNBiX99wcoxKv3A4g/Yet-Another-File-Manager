const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-v4XYzPRC.js","assets/three.core-C3sDzZx_.js","assets/BufferGeometryUtils-DAuFGccR.js","assets/OBJLoader-B7gxoXGs.js","assets/MTLLoader-CBDCDgQy.js","assets/STLLoader-VJGOcLBr.js","assets/PLYLoader-BTS0g1S2.js","assets/FBXLoader-G-o_fFED.js","assets/fflate.module-C3Z6NVED.js","assets/ColladaLoader-By3vzv8R.js","assets/TDSLoader-tFEim--C.js","assets/3MFLoader-CkrcvV_q.js","assets/AMFLoader-DqfIET-h.js","assets/USDLoader-CmmrNTtH.js","assets/three.module-DBtdwdAP.js","assets/OrbitControls-n0dh6gXg.js"])))=>i.map(i=>d[i]);
import{D as e,F as t,I as n,J as r,Q as i,Sn as a,St as o,_n as s,dn as c,dt as l,ft as u,i as d,lt as f,mn as p,mt as m,q as h,r as g,st as _,u as v,un as ee,yn as y}from"./panel-DKdNYOhl.js";import{B as b,F as x,I as S,L as C,U as w,V as T,Z as E,r as D,z as O}from"./share-D3Y8NS5D.js";import{O as k,V as A,Y as j,ct as M,dt as te,f as ne,ft as re,gt as N,ht as P,lt as F,mt as ie,pt as ae,tt as oe}from"./files-DBs2V0AQ.js";import{A as se,E as ce,M as le,b as ue,c as de,d as fe,i as pe,p as me,s as he,w as ge,x as _e,y as ve}from"./dialogs-B1ya5D0J.js";import{D as ye,E as be,F as xe,G as Se,I as Ce,L as we,N as Te,P as Ee,S as De,V as Oe,b as ke,c as I,g as Ae,s as L,w as je,z as Me}from"./theme-C_Jy-nGJ.js";import{a as Ne,c as Pe,i as Fe,l as Ie,o as Le,r as Re,t as ze,u as Be}from"./storage-CGuwuHcg.js";import{i as Ve,l as He,n as Ue,r as We,t as Ge,u as Ke}from"./grouping-D9chPFPi.js";import{c as qe,i as Je,l as Ye,n as R,o as Xe,r as Ze,t as Qe,u as $e}from"./PathIcon-DAQN4P72.js";import{i as et,n as tt,r as nt,s as rt}from"./buttons-Ja-JSGXP.js";import{i as it,n as at,r as z,t as B}from"./dialog-BCIjyc9t.js";import{a as ot,i as st,n as ct,o as lt}from"./inputs-C8bjj323.js";import{n as ut,t as dt}from"./ConfirmDialog-DSFXi_WR.js";import{n as ft,o as pt,s as mt,t as ht}from"./viewColumns-BY2KRl8S.js";import{n as gt,o as V,r as _t}from"./TagPicker-Djuqz4vj.js";import{C as vt,E as yt,S as bt,T as xt,_ as St,a as Ct,b as wt,c as H,d as Tt,f as Et,g as Dt,h as Ot,i as kt,l as At,m as jt,n as Mt,o as Nt,p as Pt,r as Ft,s as It,t as Lt,u as Rt,v as zt,w as Bt,x as Vt,y as Ht}from"./EntryTiles-BuPwIUN9.js";import{a as U,r as W,t as Ut}from"./atoms-DIrKyl8p.js";var G=a(y(),1);async function Wt(){return p.available?Gt((await p.request(`fs.busy`)).entries??[]):{}}function Gt(e){let t={};for(let n of e)t[Te(n.path)]=n.kind;return t}function Kt(e,t){let n=Te(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=Ee(n);if(r===null)return null;n=Te(r)}return null}var qt=Date.now(),Jt=new Set,Yt=null,Xt=()=>{if(L()){qt=Date.now();for(let e of Jt)e()}};I(e=>{e&&Xt()});function Zt(e){return Jt.add(e),Yt===null&&(Yt=window.setInterval(Xt,1e3)),()=>{Jt.delete(e),Jt.size===0&&Yt!==null&&(window.clearInterval(Yt),Yt=null)}}function Qt(){return qt}var K=c();function $t({value:e}){let t=(0,G.useSyncExternalStore)(Zt,Qt);return(0,K.jsx)(K.Fragment,{children:be(e,t)})}var en=Se(),q=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],tn=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],nn=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],rn=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],an=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function on({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=ee(),a=(0,G.useRef)(null),[o,s]=(0,G.useState)(e),[c,l]=(0,G.useState)(t),[u,d]=(0,G.useState)(`zip`),[f,p]=(0,G.useState)(`5`),[m,h]=(0,G.useState)(`default`),[g,_]=(0,G.useState)(`none`),[v,y]=(0,G.useState)(``),[b,S]=(0,G.useState)(`0`),[C,w]=(0,G.useState)(!1);ut({onCancel:n,initialFocus:a}),(0,G.useEffect)(()=>{a.current?.select()},[]);let T=q.find(e=>e.value===u)??q[0],E=u===`zip`||u===`zipx`,D=g!==`none`,O=E||u===`7z`,k=u===`zip`||u===`7z`,A=async()=>{if(C||!c.trim()||!o||D&&v.length===0)return;w(!0);let e=r({directory:o,name:c.trim(),format:u,level:T.level?Number(f):0,method:E?m:null,encryption:O?g:`none`,password:D?v:void 0,splitSize:k?Number(b):0});n(),await e};return(0,en.createPortal)((0,K.jsx)(z,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!C&&n()},children:(0,K.jsxs)(sn,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(cn,{children:i(`compress_to`)}),(0,K.jsxs)(ln,{children:[(0,K.jsx)(un,{children:i(`archive_name`)}),(0,K.jsx)(dn,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&A()}}),(0,K.jsx)(fn,{children:T.extension})]}),(0,K.jsxs)(ln,{children:[(0,K.jsx)(un,{children:i(`format`)}),(0,K.jsx)(mt,{onChange:e=>d(e),options:q.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,K.jsxs)(ln,{children:[(0,K.jsx)(un,{children:i(`method`)}),(0,K.jsx)(mt,{disabled:!E,onChange:h,options:tn.map(e=>({...e,label:i(e.label)})),value:E?m:`default`,width:236,zIndex:3700})]}),(0,K.jsxs)(ln,{children:[(0,K.jsx)(un,{children:i(`encryption`)}),(0,K.jsx)(mt,{disabled:!O,onChange:e=>{_(e),e===`none`&&y(``)},options:nn.map(e=>({...e,label:i(e.label)})),value:O?g:`none`,width:236,zIndex:3700})]}),D&&(0,K.jsxs)(ln,{children:[(0,K.jsx)(un,{children:i(`password`)}),(0,K.jsx)(dn,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,K.jsxs)(ln,{children:[(0,K.jsx)(un,{children:i(`split_volumes`)}),(0,K.jsx)(mt,{disabled:!k,onChange:S,options:rn.map(e=>({...e,label:i(e.label)})),value:k?b:`0`,width:236,zIndex:3700})]}),(0,K.jsxs)(ln,{children:[(0,K.jsx)(un,{children:i(`compression_level`)}),(0,K.jsx)(mt,{disabled:!T.level,onChange:p,options:an.map(e=>({...e,label:i(e.label)})),value:T.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,K.jsxs)(ln,{$stack:!0,children:[(0,K.jsx)(un,{children:i(`destination`)}),(0,K.jsxs)(pn,{children:[(0,K.jsx)(mn,{title:o,children:o}),(0,K.jsx)(gn,{disabled:C,onClick:()=>void x(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,K.jsxs)(hn,{children:[(0,K.jsx)(gn,{disabled:C,onClick:n,type:`button`,children:i(`cancel`)}),(0,K.jsx)(_n,{disabled:C||!c.trim()||D&&v.length===0,onClick:()=>void A(),type:`button`,children:i(C?`compressing`:`compress`)})]})]})}),document.body)}var sn=s(at)`
    width: min(490px, 100%);
    padding: 18px;
`,cn=s(it)`
    margin: 0 0 18px;
`,ln=s.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,un=s.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,dn=s(st)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,fn=s.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,pn=s.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,mn=s.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hn=s(B)`
    margin-top: 20px;
`,gn=s(rt)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,_n=s(et)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function vn({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=ee(),[c,l]=(0,G.useState)(t),[u,d]=(0,G.useState)(i??r?.[0]?.value),f=(0,G.useRef)(null);ut({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,G.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,en.createPortal)((0,K.jsx)(z,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,K.jsxs)(yn,{"aria-modal":`true`,role:`dialog`,children:[(0,K.jsx)(bn,{as:`h3`,children:e}),(0,K.jsx)(xn,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,K.jsx)(Sn,{children:r.map(e=>(0,K.jsx)(Cn,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,K.jsxs)(wn,{children:[(0,K.jsx)(nt,{onClick:a,type:`button`,children:s(`cancel`)}),(0,K.jsx)(Tn,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var yn=s(at)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,bn=s(it)`
    margin-bottom: 14px;
    font-size: 13px;
`,xn=s(ct)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,Sn=s.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Cn=s.button`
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
`,wn=s(B)`
    margin-top: 18px;
`,Tn=s(et)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function En({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=ee(),o=(0,G.useRef)(null);return ut({onCancel:r,initialFocus:o}),(0,en.createPortal)((0,K.jsx)(z,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,K.jsxs)(On,{role:`alertdialog`,"aria-modal":`true`,children:[(0,K.jsx)(it,{children:a(`the_program_is_running`)}),(0,K.jsx)(kn,{children:t}),(0,K.jsx)(An,{children:e.map(e=>(0,K.jsx)(Dn,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,K.jsxs)(B,{children:[(0,K.jsx)(rt,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,K.jsx)(tt,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Dn({program:e,title:t}){let n=re(e.path,!1,!0);return(0,K.jsxs)(jn,{title:e.path,children:[(0,K.jsx)(Mn,{children:n?(0,K.jsx)(Nn,{alt:``,src:n}):(0,K.jsx)(Pn,{})}),(0,K.jsxs)(Fn,{children:[(0,K.jsx)(In,{children:e.name}),(0,K.jsx)(Ln,{children:t})]})]})}var On=s(at)`
    width: min(520px, 100%);
`,kn=s.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,An=s.div`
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
`,jn=s.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Mn=s.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Nn=s.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Pn=s.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Fn=s.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,In=s.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ln=s.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;async function Rn(e){return p.available?await p.request(`fs.preview.text`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}async function zn(e){return p.available?await p.request(`fs.preview.textSnippet`,{path:e}):{text:null,truncated:!1,error:`Text previews need the desktop app.`,binary:!1}}var Bn=4,Vn=1024,Hn=new Map,Un=new Map,J=[],Y=0;I(()=>{L()&&Jn()});function Wn(e,t){return`${t} ${e}`}function Gn(e){if(!Hn.has(e))return;let t=Hn.get(e)??null;return Hn.delete(e),Hn.set(e,t),t}function Kn(e,t){for(Hn.delete(e),Hn.set(e,t);Hn.size>Vn;){let e=Hn.keys().next().value;if(e===void 0)break;Hn.delete(e)}}function qn(e){return e.error==null?typeof e.text==`string`&&e.text.length>0?{cache:!0,text:e.text}:{cache:!0,text:null}:{cache:!1,text:null}}function Jn(){if(L())for(;Y<Bn&&J.length>0;){let e=0;for(let t=1;t<J.length;t++)J[t].priority<J[e].priority&&(e=t);Yn(J.splice(e,1)[0])}}function Yn(e){e.started=!0,Y+=1,zn(e.path).then(t=>{let n=qn(t);n.cache&&Kn(e.key,n.text),X(e,n.text)},()=>X(e,null))}function X(e,t){if(!e.settled){e.settled=!0,Un.get(e.key)===e&&Un.delete(e.key),--Y,Jn();for(let n of e.waiters)n(t)}}function Xn(e){if(e.settled||e.started)return;e.settled=!0,Un.delete(e.key);let t=J.indexOf(e);t>=0&&J.splice(t,1)}function Zn(e,t,n,r){let i=Gn(e);if(i!==void 0)return r(i),()=>{};let a=Un.get(e);return a?n<a.priority&&(a.priority=n):(a={key:e,path:t,priority:n,waiters:new Set,started:!1,settled:!1,cancel:0},Un.set(e,a),J.push(a)),a.cancel!==0&&(window.clearTimeout(a.cancel),a.cancel=0),a.waiters.add(r),Jn(),()=>{!a.waiters.delete(r)||a.waiters.size>0||a.settled||(a.cancel=window.setTimeout(()=>{a.cancel=0,a.waiters.size===0&&Xn(a)},0))}}function Qn(e,t=0,n=0){let r=e?Wn(e,t):null,[i,a]=(0,G.useState)(null);if((0,G.useEffect)(()=>{if(!r||!e){a(null);return}let t=Gn(r);if(t!==void 0)a({key:r,text:t});else return a(null),Zn(r,e,n,e=>a({key:r,text:e}))},[r,e,n]),!r)return null;if(i?.key===r)return i.text;let o=Gn(r);return o===void 0?null:o}function $n(e){return Number.isFinite(e)&&e>0?e:0}function er(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function tr(e,t){e.volume=t,e.muted=t<=0}function nr(e,t){if(!Number.isFinite(e))return 0;let n=Math.max(0,e),r=$n(t);return r>0?Math.min(n,r):n}var rr=.05;function ir(e,t,n,r){let i=$n(r);return e||t&&i>0&&n>=i-rr?`replay`:t?`play`:`pause`}function ar(e,t,n,r){return ir(e,t,n,r)}function or(e,t){let n=Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=Number.isFinite(t)&&t>0?t:0;return r>0&&n>=r?Math.max(0,Math.round(r)-100):n}var sr=`yafm.preview.volume`,cr=`yafm.preview.volume.audible`,lr=null,ur=null,dr=new Set;function fr(){return lr??=er(Fe(sr,1))}function pr(){if(ur===null){let e=fr(),t=e>0?e:er(Fe(cr,1));ur=t>0?t:1}return ur}function mr(e){let t=er(e),n=t!==fr();if(t>0&&t!==pr()&&(ur=t,Le(cr,t)),n){lr=t,Le(sr,t);for(let e of dr)e()}}function hr(e){return dr.add(e),()=>{dr.delete(e)}}function gr(){return(0,G.useSyncExternalStore)(hr,fr,fr)}function _r(){let e=gr();return{volume:e,changeVolume:e=>mr(e),toggleMute:()=>mr(e>0?0:pr())}}function vr(e,t,n){let r=gr(),[i,a]=(0,G.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,G.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{mr(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:pr())}}var yr={now:()=>performance.now(),request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)};function Z(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}var br=class{apply;scheduler;durationMs;level;target;from=0;startedAt=0;activeDuration=0;handle=null;completion=null;generation=0;constructor(e,t=0,n={}){this.apply=e,this.scheduler=n.scheduler??yr,this.durationMs=n.durationMs??160,this.level=Z(t),this.target=this.level}get currentLevel(){return this.level}get targetLevel(){return this.target}get running(){return this.handle!==null}snap(e){this.stopTimer(),this.completion=null;let t=Z(e);this.target=t,this.level=t,this.apply(t)}cancel(){this.stopTimer(),this.completion=null,this.target=this.level}fadeTo(e,t={}){let n=Z(e),r=t.durationMs??this.durationMs,i=t.onComplete??null;this.stopTimer(),n===this.level||r<=0?(this.completion=null,this.target=n,this.level=n,this.apply(n),i?.()):(this.target=n,this.from=this.level,this.startedAt=this.scheduler.now(),this.activeDuration=r,this.completion=i,this.schedule(this.generation))}schedule(e){this.handle=this.scheduler.request(()=>{e===this.generation&&(this.handle=null,this.step(e))})}step(e){if(e!==this.generation)return;let t=this.scheduler.now()-this.startedAt,n=Math.min(1,Math.max(0,t/this.activeDuration)),r=this.from+(this.target-this.from)*n;if(n>=1){this.level=this.target,this.apply(this.level);let e=this.completion;this.completion=null,e?.()}else r!==this.level&&(this.level=r,this.apply(r)),this.schedule(e)}stopTimer(){this.generation++,this.handle!==null&&(this.scheduler.cancel(this.handle),this.handle=null)}},xr=class{fade;element=null;target=1;pausing=!1;sounding=!1;playToken=0;constructor(e){this.fade=new br(e=>{this.element&&(this.element.volume=e)},0,e?{scheduler:e}:void 0)}isPausing(){return this.pausing}attach(e,t){let n=er(t);if(this.element!==e){if(this.fade.cancel(),this.pausing=!1,this.sounding=!1,this.playToken++,this.element=e,this.target=n,!e)return;if(!e.paused&&!e.ended){this.startPlayback(e);return}this.settle(e)}else this.setTarget(n)}setTarget(e){let t=er(e);if(t===this.target)return;this.target=t;let n=this.element;n&&!this.pausing&&(n.paused||n.ended?this.settle(n):this.sounding?this.fadePlayingTo(n,t):t<=0?(this.fade.snap(0),tr(n,0)):(n.muted=!1,this.fade.snap(0)))}play(e,t){if(this.element!==e)return;if(this.pausing&&!e.paused){this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target);return}if(!e.paused&&!e.ended){this.startPlayback(e);return}let n=++this.playToken;this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.target>0?(e.muted=!1,this.fade.snap(0)):(this.fade.snap(0),tr(e,0));let r;try{r=e.play()}catch{this.failPlay(e,n,t);return}r.then(()=>{this.element===e&&n===this.playToken&&(e.paused||this.startPlayback(e))},()=>{this.failPlay(e,n,t)})}pause(e){this.element===e&&(e.paused||e.ended?(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e)):this.pausing||(this.playToken++,this.pausing=!0,this.sounding&&this.fade.currentLevel>0?this.fade.fadeTo(0,{onComplete:()=>this.finishPause(e)}):this.finishPause(e)))}handlePlay(e){this.element!==e||e.paused||(this.pausing?(this.pausing=!1,this.sounding=!0,this.fadePlayingTo(e,this.target)):this.startPlayback(e))}handlePause(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}handleEnded(e){this.element===e&&(this.playToken++,this.pausing=!1,this.sounding=!1,this.settle(e))}dispose(){this.fade.cancel(),this.playToken++,this.pausing=!1,this.sounding=!1,this.element=null}startPlayback(e){this.pausing=!1,this.sounding||(this.sounding=!0,this.target<=0?(this.fade.snap(0),tr(e,0)):(e.muted=!1,this.fade.snap(0),this.fade.fadeTo(this.target,{onComplete:()=>this.finishFade(e)})))}fadePlayingTo(e,t){t>0&&(e.muted=!1),this.fade.fadeTo(t,{onComplete:()=>this.finishFade(e)})}finishFade(e){this.element!==e||this.pausing||!this.sounding||e.paused||tr(e,this.target)}finishPause(e){this.element===e&&this.pausing&&(this.pausing=!1,this.sounding=!1,e.paused||e.pause(),this.settle(e))}settle(e){this.pausing=!1,this.sounding=!1,this.fade.snap(this.target),tr(e,this.target)}failPlay(e,t,n){this.element===e&&t===this.playToken&&(this.pausing=!1,this.sounding=!1,this.fade.cancel(),this.settle(e),n?.())}};function Sr(e,t,n,r=!0){let i=(0,G.useRef)(null);i.current??=new xr;let a=i.current;return(0,G.useLayoutEffect)(()=>{a.attach(r?e.current:null,t)},[a,e,t,n,r]),(0,G.useEffect)(()=>()=>a.dispose(),[a]),a}function Cr({size:e=16,...t}){return(0,K.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,K.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,K.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,K.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function wr({size:e=16,...t}){return(0,K.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,K.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,K.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function Tr(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Er=s.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,Dr=s(Er)`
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
`,Or=s.button`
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
`,kr=s.div`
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
`,Ar=s.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,jr=s.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,Mr=s.button`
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
`,Nr=s.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function Pr({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,K.jsxs)(Nr,{"data-media-volume":``,onClick:ze,onKeyUp:ze,onPointerUp:ze,children:[(0,K.jsx)(Mr,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,K.jsx)(wr,{size:15}):(0,K.jsx)(Cr,{size:15})}),(0,K.jsx)(ot,{$fill:lt(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var Fr=s.div`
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
`,Ir=s.span`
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
`;function Lr({src:e,autoplay:t}){let n=ee(),r=(0,G.useRef)(null),i=(0,G.useRef)(!1),[a,s]=(0,G.useState)(!1),[c,l]=(0,G.useState)(!1),[d,f]=(0,G.useState)(0),[p,m]=(0,G.useState)(0),[h,g]=(0,G.useState)(!1),{volume:_,changeVolume:v,toggleMute:y}=_r(),b=Sr(r,_,e,!h);(0,G.useEffect)(()=>{i.current=!1,s(!1),l(!1),f(0),m(0),g(!1)},[e]);let x=()=>{let e=r.current;if(!e)return;let t=b.isPausing()?`play`:ir(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(s(!1),b.pause(e)):(t===`replay`&&(e.currentTime=0,m(0)),s(!0),b.play(e,()=>{r.current===e&&s(!1)}))};return h?(0,K.jsxs)(Fr,{children:[(0,K.jsx)(zr,{"aria-hidden":!0,children:(0,K.jsx)(u,{size:76})}),(0,K.jsx)(Ir,{children:n(`cannot_play_this_format_here`)})]}):(0,K.jsxs)(Rr,{onClick:x,onPointerEnter:()=>l(!0),onPointerLeave:()=>l(!1),children:[(0,K.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{if(!t||i.current)return;i.current=!0;let n=e.currentTarget;s(!0),b.play(n,()=>{r.current===n&&s(!1)})},onDurationChange:e=>f($n(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;b.handleEnded(t),s(!1),m($n(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(s(!1),g(!0))},onLoadedMetadata:e=>{f($n(e.currentTarget.duration)),m(e.currentTarget.currentTime)},onPause:e=>{b.handlePause(e.currentTarget),s(!1)},onPlay:e=>{b.handlePlay(e.currentTarget),s(!0)},onSeeked:e=>{m(e.currentTarget.currentTime),s(!e.currentTarget.paused&&!b.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||m(e.currentTarget.currentTime)},preload:`metadata`,ref:r,src:e},e),(0,K.jsx)(zr,{"aria-hidden":!0,children:(0,K.jsx)(u,{size:76})}),!a&&(0,K.jsx)(Or,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),x()},title:n(`play`),type:`button`,children:(0,K.jsx)(o,{size:28})}),(0,K.jsxs)(kr,{$visible:c,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(Ar,{children:[(0,K.jsx)(`span`,{children:Tr(p)}),(0,K.jsx)(`span`,{children:Tr(d)})]}),(0,K.jsxs)(jr,{children:[(0,K.jsx)(ot,{$fill:lt(p,0,d),"aria-label":n(`seek`),max:d,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=nr(Number(e.target.value),$n(t.duration));t.currentTime=n,m(n)},step:.1,type:`range`,value:Math.min(p,d)}),(0,K.jsx)(Pr,{muteLabel:n(`mute`),onToggleMute:y,onVolumeChange:v,unmuteLabel:n(`unmute`),volume:_,volumeLabel:n(`volume`)})]})]})]})}var Rr=s(Er)`
    cursor: pointer;
`,zr=s.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,Br=960,Vr=540;function Hr({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=ee(),[a,s]=(0,G.useState)(`connecting`),[c,l]=(0,G.useState)(!1),[u,d]=(0,G.useState)(!1),[f,p]=(0,G.useState)(0),[m,g]=(0,G.useState)(0),[_,v]=(0,G.useState)(null),[y,b]=(0,G.useState)(null),{volume:x,changeVolume:S,toggleMute:C}=vr(n,r,e),w=(0,G.useRef)(null),T=(0,G.useRef)(null),E=(0,G.useRef)(null),D=(0,G.useRef)(null),O=(0,G.useRef)(y),j=(0,G.useRef)(0),M=(0,G.useRef)(r),te=(0,G.useRef)(a),re=(0,G.useRef)(!1),N=(0,G.useRef)(!1),P=(0,G.useRef)(!1),F=(0,G.useRef)(!1),ie=(0,G.useRef)(!0),ae=(0,G.useRef)(0);O.current=y,M.current=r,te.current=a;let oe=e=>{let t=O.current?.key;l(!0);let n=()=>{O.current?.key===t&&T.current===e&&(P.current=!1,l(!1))};try{e.play().catch(n)}catch{n()}},se=()=>{re.current||(re.current=!0,P.current=!1,F.current=!1,l(!1),s(`error`))},ce=(t,n)=>{let r=D.current;if(!r)return;let i=j.current,a=nr(t,i);if(i>0&&a>=i){N.current=!0,P.current=!1,F.current=!1,T.current?.pause(),l(!1),g(i);return}let o=or(a*1e3,i*1e3);E.current=null,v(null),N.current=!1,F.current=!1,P.current=n,l(n),g(a),b({key:++ae.current,url:A(r,e,o,Br,Vr),offsetSeconds:o/1e3})};(0,G.useEffect)(()=>{let t=!0;return s(`connecting`),l(!1),d(!1),p(0),g(0),v(null),b(null),re.current=!1,E.current=null,N.current=!1,P.current=!1,F.current=!1,ie.current=!0,D.current=null,j.current=0,O.current=null,(async()=>{let n=await k();if(!t)return;if(!n){se();return}let r=await ne(n,e);if(!t)return;if(!r){se();return}D.current=n;let i=$n(r.durationMs/1e3);j.current=i,p(i),b({key:++ae.current,url:A(n,e,0,Br,Vr),offsetSeconds:0})})(),()=>{t=!1}},[e]),(0,G.useEffect)(()=>I(e=>{let t=T.current;t&&(e?F.current&&(F.current=!1,!N.current&&te.current===`ready`&&t.paused&&oe(t)):t.paused||(F.current=!0,t.pause()))}),[]),(0,G.useEffect)(()=>{let e=T.current;e&&tr(e,x)},[x,y?.key]);let le=()=>{if(a!==`ready`)return;let e=T.current;if(!e)return;let t=O.current?.offsetSeconds??0,n=ar(N.current,e.paused,t+e.currentTime,j.current);n===`replay`?ce(0,!0):n===`pause`?(P.current=!1,F.current=!1,e.pause(),l(!1)):oe(e)},ue=(e,t)=>{if(e!==T.current||O.current?.key!==t.key)return;if(j.current<=0){let t=$n(e.duration);t>0&&(j.current=t,p(t))}s(`ready`),g(t.offsetSeconds);let n=ie.current;ie.current=!1;let r=(n?M.current:P.current)&&L();P.current=!1,r&&oe(e)},de=e=>{e===T.current&&(N.current=!0,P.current=!1,F.current=!1,l(!1),g(j.current))},fe=e=>{let t=nr(e,j.current);E.current=t,v(t)},pe=()=>{let e=E.current;e!==null&&(E.current=null,v(null),ce(e,(c||P.current)&&!N.current))},me=e=>{e===T.current&&e.error?.code!==1&&se()};return a===`error`?(0,K.jsxs)(Fr,{children:[t?(0,K.jsx)(`img`,{alt:``,src:t}):(0,K.jsx)(h,{size:64}),(0,K.jsx)(Ir,{children:i(`cannot_play_this_format_here`)})]}):(0,K.jsxs)(Dr,{onClick:le,onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),ref:w,children:[a!==`ready`&&(t?(0,K.jsx)(Fr,{children:(0,K.jsx)(`img`,{alt:``,src:t})}):(0,K.jsx)(h,{size:64})),y&&(0,K.jsx)(`video`,{controls:!1,onDurationChange:e=>{if(j.current>0)return;let t=$n(e.currentTarget.duration);t>0&&(j.current=t,p(t))},onEnded:e=>de(e.currentTarget),onError:e=>me(e.currentTarget),onLoadedMetadata:e=>ue(e.currentTarget,y),onPause:e=>{e.currentTarget===T.current&&!N.current&&l(!1)},onPlay:e=>{e.currentTarget===T.current&&l(!0)},onTimeUpdate:e=>{let t=e.currentTarget;if(t!==T.current||N.current)return;let n=j.current,r=y.offsetSeconds+t.currentTime;g(n>0?Math.min(n,Math.max(0,r)):Math.max(0,r))},playsInline:!0,poster:t??void 0,preload:`auto`,ref:T,src:y.url},y.key),a===`connecting`&&(0,K.jsx)(Ir,{children:i(`loading`)}),a===`ready`&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Or,{$play:!0,$visible:!c,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),le()},title:i(`play`),type:`button`,children:(0,K.jsx)(o,{size:28})}),(0,K.jsxs)(kr,{$visible:u,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(Ar,{children:[(0,K.jsx)(`span`,{children:Tr(m)}),(0,K.jsx)(`span`,{children:Tr(f)})]}),(0,K.jsxs)(jr,{children:[(0,K.jsx)(ot,{$fill:lt(_??m,0,f||0),"aria-label":i(`seek`),max:f||0,min:0,onBlur:pe,onChange:e=>fe(Number(e.target.value)),onKeyUp:e=>{(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`)&&pe()},onPointerCancel:pe,onPointerUp:pe,step:.1,type:`range`,value:Math.min(_??m,f||0)}),(0,K.jsx)(Pr,{muteLabel:i(`mute`),onToggleMute:C,onVolumeChange:S,unmuteLabel:i(`unmute`),volume:x,volumeLabel:i(`volume`)})]})]})]})]})}function Ur(e){return e.replace(/\/+$/,``)}function Wr(e,t,n){return`${Ur(e)}/model?path=${encodeURIComponent(t)}`+(n?`&format=${n}`:``)}function Gr(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e&&e!==`.`&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function Kr(e,t,n){return`${Ur(e)}/model?path=${encodeURIComponent(t)}&resource=${encodeURIComponent(Gr(n))}`}function Q(e,t,n){if(!n||/^(?:data|blob):/i.test(n))return n;let r=Ur(e),i=r?`${r}/`:``,a=n=>{if(n===`model`||n.startsWith(`model?`)||n.startsWith(`model/`))return null;let r=n.split(/[?#]/,1)[0];if(!r)return null;let i=Gr(r);return i?Kr(e,t,i):null};if(/^[a-z][a-z0-9+.-]*:/i.test(n)||n.startsWith(`//`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return n}if(n.startsWith(`/`)){if(i&&n.startsWith(i)){let e=a(n.slice(i.length));if(e)return e}return!r&&!n.startsWith(`/model?`)&&!n.startsWith(`/data/`)?a(n.slice(1))??n:n}return Kr(e,t,n)}function qr(e){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0}function Jr(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return{format:typeof t.format==`string`?t.format:``,meshes:qr(t.meshes),vertices:qr(t.vertices),triangles:qr(t.triangles),materials:qr(t.materials),animations:qr(t.animations),width:qr(t.width),height:qr(t.height),depth:qr(t.depth)}}async function Yr(e,t){try{let n=await fetch(`${Ur(e)}/modelinfo?path=${encodeURIComponent(t)}`,{cache:`no-store`});return n.ok?Jr(await n.json()):null}catch{return null}}async function Xr(e){try{return await Yr(await M(),e)}catch{return null}}function Zr(e){let t=new Set;e.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let r=n.material;Array.isArray(r)?r.forEach(e=>t.add(e)):r&&t.add(r)});for(let e of t){for(let t of Object.values(e)){let e=t;e&&typeof e==`object`&&e.isTexture&&e.dispose()}e.dispose()}}function Qr(e,t=!1){return new e.MeshStandardMaterial({color:t?0xffffff:0xaab8c8,metalness:.22,roughness:.58,vertexColors:t,side:e.DoubleSide})}async function $r(e,t,n,r,i,a){switch(t){case`.glb`:case`.gltf`:case`.vrm`:case`.blend`:{let{GLTFLoader:e}=await V(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-v4XYzPRC.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]));return(await new e(n).loadAsync(a)).scene}case`.obj`:{let{OBJLoader:e}=await V(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-B7gxoXGs.js`);return{OBJLoader:e}},__vite__mapDeps([3,1])),t=new e(n),o=`${Ae(i).replace(/\.[^.]+$/,``)}.mtl`;try{let{MTLLoader:e}=await V(async()=>{let{MTLLoader:e}=await import(`./MTLLoader-CBDCDgQy.js`);return{MTLLoader:e}},__vite__mapDeps([4,1])),a=await new e(n).loadAsync(Kr(r,i,o));a.preload(),t.setMaterials(a)}catch{}return await t.loadAsync(a)}case`.stl`:{let{STLLoader:t}=await V(async()=>{let{STLLoader:e}=await import(`./STLLoader-VJGOcLBr.js`);return{STLLoader:e}},__vite__mapDeps([5,1])),r=await new t(n).loadAsync(a);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,Qr(e))}case`.ply`:{let{PLYLoader:t}=await V(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-BTS0g1S2.js`);return{PLYLoader:e}},__vite__mapDeps([6,1])),r=await new t(n).loadAsync(a);return r.attributes.normal||r.computeVertexNormals(),new e.Mesh(r,Qr(e,!!r.attributes.color))}case`.fbx`:{let{FBXLoader:e}=await V(async()=>{let{FBXLoader:e}=await import(`./FBXLoader-G-o_fFED.js`);return{FBXLoader:e}},__vite__mapDeps([7,1,8]));return await new e(n).loadAsync(a)}case`.dae`:{let{ColladaLoader:e}=await V(async()=>{let{ColladaLoader:e}=await import(`./ColladaLoader-By3vzv8R.js`);return{ColladaLoader:e}},__vite__mapDeps([9,1])),t=await new e(n).loadAsync(a);if(!t?.scene)throw Error(`The COLLADA file has no scene`);return t.scene}case`.3ds`:{let{TDSLoader:e}=await V(async()=>{let{TDSLoader:e}=await import(`./TDSLoader-tFEim--C.js`);return{TDSLoader:e}},__vite__mapDeps([10,1]));return await new e(n).loadAsync(a)}case`.3mf`:{let{ThreeMFLoader:e}=await V(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-CkrcvV_q.js`);return{ThreeMFLoader:e}},__vite__mapDeps([11,1,8,2]));return await new e(n).loadAsync(a)}case`.amf`:{let{AMFLoader:e}=await V(async()=>{let{AMFLoader:e}=await import(`./AMFLoader-DqfIET-h.js`);return{AMFLoader:e}},__vite__mapDeps([12,1,8]));return await new e(n).loadAsync(a)}case`.usdz`:{let{USDLoader:e}=await V(async()=>{let{USDLoader:e}=await import(`./USDLoader-CmmrNTtH.js`);return{USDLoader:e}},__vite__mapDeps([13,1,8]));return await new e(n).loadAsync(a)}default:throw Error(`No 3D loader for ${t||`this format`}`)}}function ei(e){return e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e))}function ti(e){return(e>=100?e.toFixed(0):e>=1?e.toFixed(3):e.toPrecision(2)).replace(/\.?0+(?=$|e)/,``)}function ni(e){let t=[];return e.format&&t.push(e.format.toUpperCase()),e.triangles>0?t.push(`${ei(e.triangles)} tris`):e.vertices>0&&t.push(`${ei(e.vertices)} verts`),e.meshes===1?t.push(`1 mesh`):e.meshes>1&&t.push(`${e.meshes} meshes`),e.materials>0&&t.push(`${e.materials} mat${e.materials===1?``:`s`}`),(e.width>0||e.height>0||e.depth>0)&&t.push(`${ti(e.width)} × ${ti(e.height)} × ${ti(e.depth)}`),t}function ri({path:e,poster:t,version:n=0,className:r}){let i=ke(e)===`.blend`,a=(0,G.useRef)(null),o=(0,G.useRef)(null),s=(0,G.useRef)(null),[c,u]=(0,G.useState)(!1),[d,f]=(0,G.useState)(!1),[p,m]=(0,G.useState)(null);(0,G.useEffect)(()=>{let t=!0;return m(null),Xr(e).then(e=>{t&&m(e)}),()=>{t=!1}},[e,n]),(0,G.useEffect)(()=>{let t=!1,n=!1,r=()=>{};u(!1),f(!1),s.current=null;let c=()=>{t||(s.current=null,u(!1),f(!0))};return(async()=>{try{let l=await M(),d=Wr(l,e,i?`glb`:void 0);if(t)return;let f=a.current,p=o.current;if(!f||!p)return;let m=await V(()=>import(`./three.module-DBtdwdAP.js`),__vite__mapDeps([14,1])),{OrbitControls:h}=await V(async()=>{let{OrbitControls:e}=await import(`./OrbitControls-n0dh6gXg.js`);return{OrbitControls:e}},__vite__mapDeps([15,1]));if(t)return;let g;try{g=new m.WebGLRenderer({canvas:p,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{c();return}g.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),g.outputColorSpace=m.SRGBColorSpace,g.toneMapping=m.ACESFilmicToneMapping,g.toneMappingExposure=1.05,g.setClearColor(0,0),g.setSize(Math.max(1,f.clientWidth),Math.max(1,f.clientHeight),!1);let _=new m.Scene,v=new m.PerspectiveCamera(38,1,.01,1e3),ee=new m.HemisphereLight(0xffffff,3489874,1.6),y=new m.DirectionalLight(0xffffff,2.4);y.position.set(4,6,5);let b=new m.DirectionalLight(0xa9c6ff,.9);b.position.set(-5,-2,-4),_.add(ee,y,b);let x=new h(v,p);x.enableDamping=!0,x.dampingFactor=.08,x.enablePan=!1,x.rotateSpeed=.85,x.zoomSpeed=.9,x.touches.ONE=m.TOUCH.ROTATE,x.touches.TWO=m.TOUCH.DOLLY_ROTATE;let S=null,C=null,w=0,T=!1,E=!1,D=new m.Vector3(0,0,5),O=()=>{if(w=0,t||n)return;let e=x.update();g.render(_,v),(T||e)&&k()},k=()=>{t||n||w!==0||(w=requestAnimationFrame(O))},A=()=>{T=!0,k()},j=()=>{T=!1,k()},te=()=>{v.position.copy(D),x.target.set(0,0,0),x.update(),k()},ne=e=>{let t=new m.Box3().setFromObject(e);if(t.isEmpty())throw Error(`The model has no visible geometry`);let n=t.getSize(new m.Vector3),r=t.getCenter(new m.Vector3);e.position.sub(r);let i=Math.max(n.length()/2,Math.max(n.x,n.y,n.z)*.5,1e-4),a=Math.max(1,f.clientWidth)/Math.max(1,f.clientHeight),o=m.MathUtils.degToRad(v.fov/2),s=i/Math.sin(o)*(a<1?1/a:1)*1.18;v.aspect=a,v.near=Math.max(s/2e3,i*5e-4,1e-4),v.far=s+i*12,v.updateProjectionMatrix(),D.set(1,.68,1).normalize().multiplyScalar(s),v.position.copy(D),v.lookAt(0,0,0),x.target.set(0,0,0),x.minDistance=i*.05,x.maxDistance=s*12,x.update(),E=!0,k()},re=()=>{let e=Math.max(1,f.clientWidth),t=Math.max(1,f.clientHeight);g.setSize(e,t,!1),E&&(v.aspect=e/t,v.updateProjectionMatrix(),k())},N=e=>{e.preventDefault(),c(),r()};r=()=>{n||(n=!0,w!==0&&cancelAnimationFrame(w),w=0,C?.disconnect(),C=null,p.removeEventListener(`webglcontextlost`,N),x.removeEventListener(`change`,k),x.removeEventListener(`start`,A),x.removeEventListener(`end`,j),x.dispose(),S&&=(_.remove(S),Zr(S),null),g.dispose())},C=new ResizeObserver(re),C.observe(f),p.addEventListener(`webglcontextlost`,N),x.addEventListener(`change`,k),x.addEventListener(`start`,A),x.addEventListener(`end`,j),s.current=te;let P=new m.LoadingManager;P.setURLModifier(t=>Q(l,e,t));let F=await $r(m,ke(e),P,l,e,d);if(t){Zr(F);return}let ie=Qr(m),ae=!1;if(F.traverse(e=>{if(!e.isMesh)return;let t=e;t.material&&(!Array.isArray(t.material)||t.material.length>0)||(t.material=ie,ae=!0)}),ae||ie.dispose(),_.add(F),S=F,ne(F),t)return;u(!0),k()}catch{r(),c()}})(),()=>{t=!0,s.current=null,r()}},[e,n,i]);let h=(c||i)&&p?ni(p):[];return(0,K.jsxs)(ii,{className:r,onDoubleClick:()=>s.current?.(),ref:a,children:[(0,K.jsx)(`canvas`,{"aria-label":`3D model preview`,ref:o}),!c&&(t?(0,K.jsx)(ai,{alt:``,decoding:`async`,draggable:!1,src:t}):(0,K.jsx)(oi,{$failed:d,children:(0,K.jsx)(l,{size:56})})),h.length>0&&(0,K.jsx)(si,{children:h.map(e=>(0,K.jsx)(`span`,{children:e},e))})]})}var ii=s.div`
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
`,ci=new Set(`mp4.webm.mkv.mov.m4v.avi.wmv.ogv.mpg.mpeg.3gp.3g2.ts.m2ts.mts.flv.asf.vob.rm.rmvb.f4v.mxf.nut.dv.m1v.m2v.mpv.divx.xvid`.split(`.`)),li=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),ui=new Set(`png.jpg.jpeg.jfif.jpe.gif.webp.bmp.avif.ico.svg.svgz.apng.heic.heif.tif.tiff.psd.psb.tga.dds.hdr.exr.pcx.dib.jxl.qoi.pnm.pbm.pgm.ppm.pam.ff.cur`.split(`.`));function di({info:e,width:t,onWidth:n,onWidthCommit:i,open:a=!0,platform:s,videoAudio:c,videoAutoplay:l,selectionNote:u,emptyNote:d}){let f=ee(),p=(0,G.useSyncExternalStore)(oe,j,j)?.previewAudioAutoplay??!1,[m,g]=(0,G.useState)(null),[_,v]=(0,G.useState)(!1),y=s===`windows`||s===`linux`,[b,x]=(0,G.useState)(!1),[w,T]=(0,G.useState)(!1),[E,D]=(0,G.useState)(0),[O,k]=(0,G.useState)(0),[A,M]=(0,G.useState)(null),[ne,F]=(0,G.useState)(!1),ae=(0,G.useRef)(null),se=(0,G.useRef)(null),ce=(0,G.useRef)(null),le=(0,G.useRef)(null),ue=(0,G.useRef)(n);ue.current=n;let de=(0,G.useRef)(i);de.current=i;let[fe,pe]=(0,G.useState)(()=>{let e=Fe(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,G.useEffect)(()=>()=>{ce.current?.frame&&cancelAnimationFrame(ce.current.frame),le.current?.frame&&cancelAnimationFrame(le.current.frame),ce.current=null,le.current=null},[]);let me=a?e?.path??null:null,he=te(me),ge=me?ye(me)?he:me:null,_e=e?fi(e.name):``,ve=!!e&&!e.isDirectory&&ci.has(_e),be=!!e&&!e.isDirectory&&li.has(_e),xe=!!e&&!e.isDirectory&&ui.has(_e),Se=!!e&&!e.isDirectory&&Ke(e.name)===`model`,Ce=!!e&&!e.isDirectory&&_e===`pdf`,we=!!e&&!e.isDirectory&&!ve&&!be&&!xe&&!Se&&!Ce,Te=A?.path===ge?A.preview:null,Ee=Te?.text!=null,De=N(ve?ge:null,512,e?.modified??0),Oe=N(xe?ge:null,1024,e?.modified??0),ke=N(Se?ge:null,1024,e?.modified??0),I=ie(ve||be?ge:null,e?.modified??0,_e),Ae=P(Ce?ge:null,e?.modified??0),L=re(!ve&&!be&&!xe&&!Se&&!Ce&&!Ee?ge:null,e?.isDirectory??!1,!0),je=Math.max(40,Math.min(fe-56,160)),{volume:Me,changeVolume:Ne,toggleMute:Pe}=vr(c,l,I),Ie=Sr(ae,Me,I,!!(ve&&I&&!_&&m!==I));if((0,G.useEffect)(()=>{g(null),v(!1),x(!1),T(!1),D(0),k(0)},[I]),(0,G.useEffect)(()=>{g(null),v(!1),F(!1)},[me,c,s]),(0,G.useEffect)(()=>{if(!ge||!we){M(null);return}let e=!0;return M(null),Rn(ge).then(t=>{e&&M({path:ge,preview:t})},()=>{e&&M({path:ge,preview:{text:null,truncated:!1,error:f(`could_not_read_this_file`),binary:!1}})}),()=>{e=!1}},[ge,we]),!e&&!d)return null;let Re=()=>{n(320),i?.(320)},ze=e=>{let n=se.current?.getBoundingClientRect().width??t;ce.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Be=e=>{let t=ce.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,ue.current(t.latest))})))},Ve=e=>{let t=ce.current;ce.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,ue.current(t.latest)),t.moved&&de.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},He=e=>{le.current={y:e.clientY,height:fe,latest:fe,applied:fe,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ue=e=>{let t=le.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,pe(t.latest))})))},We=e=>{let t=le.current;le.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,pe(t.latest)),t.moved&&Le(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,K.jsxs)(pi,{$open:a,children:[a&&(0,K.jsx)(mi,{onPointerDown:ze,onPointerMove:Be,onPointerUp:Ve,onDoubleClick:Re,title:f(`drag_to_resize_double_click_to_reset`)}),(0,K.jsx)(hi,{$open:a,ref:se,style:{width:a?t:0},children:(0,K.jsxs)(gi,{children:[(0,K.jsx)(r,{size:56}),(0,K.jsx)(`span`,{children:d})]})})]});let Ge=()=>{let e=ae.current;if(!e)return;let t=Ie.isPausing()?`play`:ar(e.ended,e.paused,e.currentTime,e.duration);t===`pause`?(x(!1),Ie.pause(e)):(t===`replay`&&(e.currentTime=0,k(0)),x(!0),Ie.play(e,()=>{ae.current===e&&x(!1)}))};return(0,K.jsxs)(pi,{$open:a,children:[a&&(0,K.jsx)(mi,{onPointerDown:ze,onPointerMove:Be,onPointerUp:Ve,onDoubleClick:Re,title:f(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(hi,{$open:a,ref:se,style:{width:a?t:0},children:[(0,K.jsx)(_i,{style:{height:fe},children:ve?I?_?De?(0,K.jsx)(`img`,{alt:``,src:De}):(0,K.jsx)(h,{size:64}):m===I?(0,K.jsx)(Hr,{path:ge,poster:De,videoAudio:c,videoAutoplay:l},I):(0,K.jsxs)(Dr,{onPointerEnter:()=>T(!0),onPointerLeave:()=>T(!1),children:[(0,K.jsx)(`video`,{autoPlay:l,controls:!1,onClick:Ge,onDurationChange:e=>D($n(e.currentTarget.duration)),onEnded:e=>{let t=e.currentTarget;Ie.handleEnded(t),x(!1),k($n(t.duration)||t.currentTime)},onError:e=>{e.currentTarget.error?.code!==1&&(Ie.handleEnded(e.currentTarget),x(!1),y?g(I):v(!0))},onLoadedMetadata:e=>{D($n(e.currentTarget.duration)),k(e.currentTarget.currentTime)},onPause:e=>{Ie.handlePause(e.currentTarget),x(!1)},onPlay:e=>{Ie.handlePlay(e.currentTarget),x(!0)},onSeeked:e=>{k(e.currentTarget.currentTime),x(!e.currentTarget.paused&&!Ie.isPausing())},onTimeUpdate:e=>{e.currentTarget.seeking||k(e.currentTarget.currentTime)},playsInline:!0,poster:De??void 0,preload:`metadata`,ref:ae,src:I},I),(0,K.jsx)(Or,{$play:!0,$visible:!b,onClick:Ge,title:f(`play`),type:`button`,children:(0,K.jsx)(o,{size:28})}),(0,K.jsxs)(kr,{$visible:w,onClick:e=>e.stopPropagation(),children:[(0,K.jsxs)(Ar,{children:[(0,K.jsx)(`span`,{children:Tr(O)}),(0,K.jsx)(`span`,{children:Tr(E)})]}),(0,K.jsxs)(jr,{children:[(0,K.jsx)(ot,{$fill:lt(O,0,E||0),"aria-label":f(`seek`),max:E||0,min:0,onChange:e=>{let t=ae.current;if(!t)return;let n=nr(Number(e.target.value),$n(t.duration));t.currentTime=n,k(n)},step:.1,type:`range`,value:Math.min(O,E||0)}),(0,K.jsx)(Pr,{muteLabel:f(`mute`),onToggleMute:Pe,onVolumeChange:Ne,unmuteLabel:f(`unmute`),volume:Me,volumeLabel:f(`volume`)})]})]})]}):De?(0,K.jsx)(`img`,{alt:``,src:De}):(0,K.jsx)(h,{size:64}):be?I?(0,K.jsx)(Lr,{autoplay:p,src:I}):(0,K.jsx)(h,{size:64}):Se?ge?(0,K.jsx)(ri,{path:ge,poster:ke,version:e.modified},ge):(0,K.jsx)(S,{name:C(e.name),size:je}):xe&&Oe?(0,K.jsx)(vi,{children:(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:Oe})}):Ce&&Ae&&!ne?(0,K.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>F(!0),src:Ae}):Ce?(0,K.jsx)(h,{size:64}):we&&Te?.text!=null?(0,K.jsxs)(bi,{children:[(0,K.jsx)(xi,{children:Te.text}),Te.truncated&&(0,K.jsx)(Si,{children:f(`showing_the_first_256_kb`)})]}):L?(0,K.jsx)(`img`,{alt:``,height:je,src:L,width:je}):e.isDirectory?(0,K.jsx)(r,{size:je}):(0,K.jsx)(S,{name:C(e.name),size:je})}),(0,K.jsx)(yi,{onDoubleClick:()=>{pe(210),Le(`yafm.preview.media.height`,210)},onPointerDown:He,onPointerMove:Ue,onPointerUp:We,title:f(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Ci,{children:[(0,K.jsx)(wi,{title:e.path,children:e.name}),u&&(0,K.jsx)(Ti,{children:u}),(0,K.jsx)(Ei,{children:e.fields.map(e=>(0,K.jsxs)($,{children:[(0,K.jsx)(Di,{children:e.label}),(0,K.jsx)(Oi,{title:e.value,children:e.time===void 0?e.value:(0,K.jsx)($t,{value:e.time})})]},e.label))})]})]})]})}function fi(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var pi=s.div`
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
`,Ei=s.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,$=s.div`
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
`)}var Mi=`application/x-yafm-paths`,Ni=[Mi,`text/uri-list`];function Pi(e){return e?.types.some(e=>Ni.includes(e.toLowerCase()))??!1}function Fi(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Mi);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Li).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Ii=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Li(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Ii?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Ri(e){let t=Ce(e)===`\\`,n=t?e.replace(/\\/g,`/`):e,r=n.split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`);return/^[a-zA-Z]:/.test(n)?`file:///${r}`:t&&n.startsWith(`//`)?`file:${r}`:`file:///${r.replace(/^\/+/,``)}`}function zi(e,t,n=!0){e.dataTransfer.setData(Mi,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Ri).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function Bi({items:n,clipboardItems:r,clipboardMove:i,visible:a,position:o,currentDirectory:s,onPosition:c,onPositionCommit:l,onAdd:u,onRemove:d,onClear:f,onClose:p,onCopyToClipboard:h,onTransfer:g}){let _=ee(),[v,y]=(0,G.useState)(()=>new Set),[b,x]=(0,G.useState)(!1),S=(0,G.useRef)(null),C=(0,G.useRef)(0),w=(0,G.useRef)(null),T=(0,G.useMemo)(()=>n.filter(e=>v.has(e.path)),[n,v]),E=(0,G.useMemo)(()=>r.filter(e=>v.has(e.path)),[r,v]),D=(0,G.useRef)(null);if((0,G.useEffect)(()=>{if(!a)return;let e=(e,t)=>{let n=D.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Pi(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Fi(t);n.length!==0&&(t.preventDefault(),u(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[a,u]),(0,G.useEffect)(()=>()=>{C.current!==0&&cancelAnimationFrame(C.current),C.current=0,w.current=null},[]),!a)return null;let O=new Set([...n,...r].map(e=>e.path)),k=O.size>0&&[...O].every(e=>v.has(e)),A=O.size,j=e=>{y(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},M=()=>{y(k?new Set:O)},te=e=>{S.current={x:e.clientX,y:e.clientY,left:o.x,top:o.y},e.currentTarget.setPointerCapture(e.pointerId),x(!0)},ne=e=>{let t=S.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));w.current={x:n,y:r},C.current===0&&(C.current=requestAnimationFrame(()=>{C.current=0,w.current&&c(w.current)}))},re=e=>{if(S.current){if(S.current=null,C.current!==0&&(cancelAnimationFrame(C.current),C.current=0),w.current){let e=w.current;w.current=null,c(e),l?.(e)}x(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},N=()=>{let e=T.map(e=>e.path);e.length!==0&&(d(e),y(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},P=()=>{let e=T.map(e=>e.path);e.length!==0&&h(e)},F=()=>{let e=new Map;for(let t of T)e.set(t.path,!0);for(let t of E)e.has(t.path)||e.set(t.path,i);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&g(t,s,!0),n.length>0&&g(n,s,!1),y(new Set)},ie=(t,n)=>{let r=v.has(t.path);return(0,K.jsxs)(Zi,{$checked:r,draggable:!0,onClick:()=>j(t.path),onDragStart:e=>{zi(e,r&&v.size>0?[...new Set([...T,...E].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,K.jsx)(Qi,{$checked:r,onClick:e=>{e.stopPropagation(),j(t.path)},type:`button`,children:r&&(0,K.jsx)(e,{size:8})}),(0,K.jsx)(Qe,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,K.jsxs)($i,{children:[(0,K.jsx)(ea,{children:t.name}),(0,K.jsx)(ta,{children:xe(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},ae=e=>{Pi(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,K.jsxs)(Vi,{$dragging:b,"data-tray":`true`,ref:D,style:{left:o.x,top:o.y},onDragEnter:ae,onDragOver:ae,onDrop:e=>{let{paths:t}=Fi(e);t.length>0&&(e.preventDefault(),u(t))},children:[(0,K.jsxs)(Hi,{onPointerDown:te,onPointerMove:ne,onPointerUp:re,children:[(0,K.jsxs)(Ui,{children:[(0,K.jsx)(m,{size:12}),_(`tray`),(0,K.jsx)(Ut,{filled:!0,padding:`0 5px`,tone:`count`,children:A})]}),(0,K.jsxs)(Wi,{onPointerDown:e=>e.stopPropagation(),children:[(0,K.jsx)(Gi,{onClick:M,title:_(k?`select_none`:`select_all`),type:`button`,children:_(k?`none`:`all`)}),(0,K.jsx)(Gi,{onClick:f,title:_(`remove_everything_from_the_tray`),type:`button`,children:_(`clear`)}),(0,K.jsx)(Ki,{onClick:p,title:_(`hide_the_tray`),type:`button`,children:(0,K.jsx)(t,{size:10})})]})]}),(0,K.jsxs)(qi,{children:[(0,K.jsxs)(Yi,{children:[_(`in_this_app`),(0,K.jsx)(Ut,{filled:!0,padding:`0 5px`,tone:`count`,children:n.length})]}),n.length===0&&(0,K.jsx)(Ji,{children:_(`drag_files_or_folders_here`)}),n.map(e=>ie(e,!0)),r.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(Yi,{$clipboard:!0,children:[_(`clipboard`),(0,K.jsx)(Ut,{filled:!0,padding:`0 5px`,tone:`count`,children:r.length}),i&&(0,K.jsx)(Xi,{children:_(`cut`)})]}),r.map(e=>ie(e,i))]})]}),(0,K.jsxs)(na,{children:[(0,K.jsx)(ra,{$plain:!0,disabled:T.length===0,onClick:P,title:_(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:_(`to_clipboard`)}),(0,K.jsx)(ra,{disabled:v.size===0||!s,onClick:F,type:`button`,children:_(`move_here`)}),(0,K.jsx)(ra,{$danger:!0,disabled:T.length===0,onClick:N,type:`button`,children:_(`remove`)})]})]})}var Vi=s.div`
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
`,ia=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function aa(e,t){return Ie(e,t)}function oa(e,t){return!!e&&(t===`modified`||t===`created`)}function sa(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function ca(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:ia.compare(String(t),String(r));return i?-a:a}function la(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function ua(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function da(e){return{labels:e.labels,fields:ua(e)}}function fa(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function pa(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!aa(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(oa(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=sa(t,o,n.sort));s.sort((t,r)=>ca(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function ma(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!aa(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(oa(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=sa(t,r,i.sort)}for(let e of l)d[e]=sa(t,e,i.sort);l.sort((e,t)=>ca(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];ca(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function ha(e,t){return e.isDirectory?qe(t,e.fullPath,e.name):e.name}function ga(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return _a(a,e,0,e.length,t,n,r,i),a}function _a(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?qe(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Xe(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function va(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=ha(e[r],t);return n}function ya(e,t,n,r,i){for(let a=n;a<r;a++)e.push(ha(t[a],i))}var ba=8e3,xa=null,Sa=!1,Ca=1,wa=new Map;function Ta(){return!Sa&&typeof Worker<`u`}function Ea(){Sa=!0;let e=xa;if(xa=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...wa.values()];wa.clear();for(let e of t)e.onFailed()}function Da(){if(xa)return xa;if(Sa||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-C9flG6rK.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=wa.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(wa.delete(t.client),n.onFailed()))},e.onerror=()=>Ea(),e.onmessageerror=()=>Ea(),xa=e,e}catch{return Sa=!0,null}}function Oa(e,t){if(!Da())return null;let n=Ca++;wa.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{xa?.postMessage(e)}catch{Ea()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,wa.delete(n),xa)){let e={type:`dispose`,client:n};try{xa.postMessage(e)}catch{}}}}}var ka=200,Aa=3e3,ja=new Set,Ma={},Na=`yafm.columnWidths`,Pa=64,Fa=720,Ia=160,La=30;function Ra(e,t){return`${e} ${t}`}function za(e,t,n,r,i=0){let a=Math.max(1,Number.isFinite(n)?n:0),o=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,s=Math.max(1,Number.isFinite(t)?t:0),c=Number.isFinite(i)?Math.max(0,i):0,l=Math.max(0,o*a+c-s);return Math.min(Math.max(0,Number.isFinite(e)?e:0),l)}function Ba(e,t,n,r,i,a=0){let o=Math.max(1,Number.isFinite(n)?n:0),s=Number.isFinite(r)?Math.max(0,Math.floor(r)):0,c=Math.min(s,Number.isFinite(i)?Math.max(0,Math.floor(i)):0),l=Math.max(1,Number.isFinite(t)?t:0),u=za(e,l,o,s,a),d=s===0?0:Math.min(Math.max(0,Math.floor(u/o)-4),s-1),f=s===0?0:Math.min(s,d+Math.ceil(l/o)+10);return{top:u,start:d,end:f,loadedEnd:Math.min(f,c),pending:Math.max(0,f-Math.max(d,c))}}function Va({listing:t,loading:n,error:r,find:i=Pe,view:a,showImages:o,imageStripHeight:s=190,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:d,onOpenFile:f,onSelectEntry:p,onOpenExternally:m,showCheckboxes:h=!0,openOnSingleClick:g=!1,shortcuts:_=T(),enableShortcuts:v=!0,refreshToken:y=0,onRefresh:x,onRename:S,onClipboardChanged:C,cutPaths:k=ja,onTransfer:A,onAddToTray:j,platform:M,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:N,onExtractArchiveEntries:P,onOpenAsArchive:F,onAddToStartMenu:ie,onPaste:ae,confirmDelete:oe=!1,previewVideoAudio:ye=!1,previewVideoAutoplay:be=!0,showDetails:xe=!0,onPreviewInfo:Se,onActivate:Ce,groupOf:Te,onGridScroll:Ee,gridFooter:ke,allowBackgroundMenu:I=!0,readOnly:L=!1,onSelectionChange:Ie,onSelectionCountChange:ze,selectionMenuRequest:Ke,selectionMenuId:qe,singleSelect:R=!1,pendingRename:Qe=null,pendingRenameToken:et=0,selectMatchesToken:tt=0,selectRequest:nt=null,onLoadMore:rt,onLoadRest:it,onEnsureComplete:at,busyPaths:z=Ma}){let B=ee(),ot=$e(),st=(0,G.useRef)(null),ct=(0,G.useRef)(null),lt=(0,G.useRef)(null),ut=(0,G.useRef)(0),mt=(0,G.useRef)(null),V=(0,G.useRef)(null),_t=(0,G.useRef)(0),bt=(0,G.useRef)(null),[St,Ct]=(0,G.useState)(()=>({top:0,height:640,path:t?.path??``})),wt=(0,G.useCallback)(()=>{_t.current!==0&&(cancelAnimationFrame(_t.current),_t.current=0),bt.current=null},[]),H=(0,G.useRef)(null),Dt=(0,G.useRef)(t?.path??``);Dt.current=t?.path??``;let Ot=(0,G.useRef)(!1),kt=(0,G.useRef)(!1),Nt=(0,G.useRef)(null),Ft=(0,G.useRef)(null),[Rt,zt]=(0,G.useState)(null),Bt=xt(s,c),[Vt,Ht]=(0,G.useState)(ka),[U,W]=(0,G.useState)(()=>new Set),[Ut,Wt]=(0,G.useState)(()=>Re(Na)??{}),Gt=(0,G.useRef)(U),qt=(0,G.useRef)([]);Gt.current=U,(0,G.useEffect)(()=>Ie?.([...U]),[U,Ie]),(0,G.useEffect)(()=>ze?.(U.size),[U,ze]),(0,G.useEffect)(()=>{let e=Ke;if(!e||e.token===Xt.current)return;Xt.current=e.token;let t=[...Gt.current].filter(e=>!Kt(z,e));t.length!==0&&(Yt({x:e.x,y:e.y,paths:t,background:!1}),me().then(mn,()=>mn(!1)))},[z,Ke]);let[Jt,Yt]=(0,G.useState)(null),Xt=(0,G.useRef)(0),[Zt,Qt]=(0,G.useState)(null),[$t,en]=(0,G.useState)(null),[q,tn]=(0,G.useState)(null),[nn,rn]=(0,G.useState)(null),an=(0,G.useRef)(nn);an.current=nn;let sn=(0,G.useRef)(0),cn=(0,G.useRef)(Ce);cn.current=Ce;let[ln,un]=(0,G.useState)(()=>{let e=Fe(`yafm.preview.width`,320);return e>=220?e:320}),dn=(0,G.useCallback)(e=>{un(e)},[]),fn=(0,G.useCallback)(e=>{Le(`yafm.preview.width`,e)},[]),[pn,mn]=(0,G.useState)(!1),hn=(0,G.useCallback)((e,t)=>{let n=[...Gt.current];n.length!==0&&(Yt({x:e,y:t,paths:n,background:!1}),me().then(mn,()=>mn(!1)))},[]);(0,G.useEffect)(()=>{if(qe)return Ve(qe,U.size>0?hn:null),()=>Ve(qe,null)},[qe,U,hn]),(0,G.useEffect)(()=>{W(new Set),rn(null),Yt(null),H.current=null},[t?.path]),(0,G.useEffect)(()=>{W(new Set),rn(null),H.current=null},[y]);let gn=i.query.length>0,_n=(0,G.useMemo)(()=>ft.filter(e=>a.columns?.includes(e.id)),[a.columns]),yn=a.columns?.includes(`linkTarget`)??!1,bn=(0,G.useCallback)(e=>Math.min(Fa,Math.max(Pa,Ut[e.id]??e.width)),[Ut]),xn=(0,G.useMemo)(()=>`minmax(160px, 1fr) ${_n.map(e=>`${bn(e)}px`).join(` `)}`.trim(),[_n,bn]),Sn=(0,G.useRef)(null),Cn=(0,G.useRef)(null),wn=()=>Math.floor(Cn.current?.getBoundingClientRect().width??Ia),Tn=e=>{let t=_n[0];t&&(e.preventDefault(),e.stopPropagation(),Sn.current={left:{id:t.id,start:bn(t)},startX:e.clientX,nameStart:wn()})},Dn=(e,t)=>{let n=_n[t],r=_n[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Sn.current={left:{id:n.id,start:bn(n)},right:{id:r.id,start:bn(r)},startX:e.clientX,nameStart:0})},On=e=>Wt(t=>{let n={...t};return delete n[e],Ne(Na,n),n});(0,G.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=Sn.current;if(!n)return;let r=t-n.startX;Wt(e=>{if(!n.right){let t=Math.max(0,n.nameStart-Ia),i=Math.min(Math.min(Fa,n.left.start+t),Math.max(Pa,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(Fa,Math.max(Pa,n.left.start+r)),a=Math.min(Math.min(Fa,t-Pa),Math.max(Math.max(Pa,t-Fa),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{Sn.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{Sn.current&&(e!==0&&(cancelAnimationFrame(e),n()),Sn.current=null,Wt(e=>(Ne(Na,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,G.useEffect)(()=>{let e=()=>Wt(()=>(Ne(Na,{}),{}));return window.addEventListener(ht,e),()=>window.removeEventListener(ht,e)},[]);let kn=(0,G.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),An=i?.mode??`dim`,jn=(0,G.useDeferredValue)(kn),Mn=(0,G.useMemo)(()=>({searching:gn,query:jn,mode:An,sort:a.sort,descending:a.sortDescending,ordered:t?.ordered??!1}),[gn,jn,An,a.sort,a.sortDescending,t?.ordered]),Nn=(0,G.useMemo)(()=>la(Mn),[Mn]),[Pn,Fn]=(0,G.useState)(!1),[In,Ln]=(0,G.useState)(null),Rn=(0,G.useRef)(null),zn=(0,G.useRef)(0),Bn=(0,G.useRef)(``),Vn=(0,G.useRef)(null),Hn=(0,G.useRef)(0),Un=(0,G.useRef)(null),J=(t?.entries.length??0)>8e3&&!Pn&&Ta(),Y=(0,G.useMemo)(()=>{if(!t)return null;let e=a.sort===`type`,n=[t.path,t.signature,t.tags,t.folderSizes,t.counts,ot,B],r=Un.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),o=r!==null&&i&&r.entries.length<=t.entries.length&&(r.entries.length===0||r.entries[0]===t.entries[0]&&r.entries[r.entries.length-1]===t.entries[r.entries.length-1]);if(r&&o&&(!e||r.types))return t.entries.length>r.entries.length&&_a(r.data,t.entries,r.entries.length,t.entries.length,t,ot,B,r.types),r.entries=t.entries,{data:r.data,generation:r.generation,count:t.entries.length,types:r.types};let s=e||(r?.types??!1),c=ga(t.entries,t,ot,B,s),l=++Hn.current;return Un.current={shape:n,entries:t.entries,data:c,generation:l,types:s},{data:c,generation:l,count:t.entries.length,types:s}},[t?.entries,t?.path,t?.signature,t?.tags,t?.folderSizes,t?.counts,a.sort===`type`,ot,B]),Wn=(0,G.useRef)(Y);Wn.current=Y,(0,G.useEffect)(()=>{if(!J||Rn.current)return;let e=Oa(e=>{e.generation===Wn.current?.generation&&e.request===zn.current&&Ln({...e,specKey:Bn.current})},()=>Fn(!0));e?(Rn.current=e,Vn.current=null,Ln(null)):Fn(!0)},[J]),(0,G.useEffect)(()=>{let e=Rn.current;if(!J||!e||!Y)return;let t=Vn.current;!t||t.generation!==Y.generation?(e.snapshot(Y.generation,da(Y.data)),Vn.current={generation:Y.generation,length:Y.count}):t.length<Y.count?(e.append(Y.generation,fa(Y.data,t.length,Y.count)),Vn.current={generation:Y.generation,length:Y.count}):t.length>Y.count&&(e.snapshot(Y.generation,da(Y.data)),Vn.current={generation:Y.generation,length:Y.count})},[J,Y?.generation,Y?.count]),(0,G.useEffect)(()=>{let e=Rn.current;if(!J||!e||!Y)return;let t=++zn.current;Bn.current=Nn,e.query(Y.generation,t,Mn)},[J,Y?.generation,Y?.count,Mn,Nn]),(0,G.useEffect)(()=>()=>{Rn.current?.dispose(),Rn.current=null,Vn.current=null},[]);let Gn=(0,G.useRef)(null),Kn=(0,G.useMemo)(()=>{if(!Y||J)return null;let e=Gn.current,t=Y.data;if(e&&e.generation===Y.generation&&e.specKey===Nn&&e.matched.length<=Y.count){if(e.matched.length<Y.count){let n=ma(t.labels,t,e,e.matched.length,Mn);return Gn.current={generation:Y.generation,specKey:Nn,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=pa(t.labels,t,Mn);return Gn.current={generation:Y.generation,specKey:Nn,order:n.order,matched:n.matched},n},[Y,J,Mn,Nn]),qn=J&&!(In&&Y&&In.generation===Y.generation&&In.specKey===Nn&&In.matched.length===Y.count),Jn=(0,G.useRef)(null),Yn=(0,G.useRef)(!1),X=(0,G.useMemo)(()=>{if(!t||!Y)return Yn.current=!1,[];let e=In,n=J&&e!==null&&e.generation===Y.generation&&e.specKey===Nn&&e.matched.length===Y.count,r=[t.path,t.signature,t.tags,t.git,t.repositories,ot,k,Mn.searching,Mn.query],i=Jn.current,a=i!==null&&r.length===i.shape.length&&r.every((e,t)=>e===i.shape[t]);if(J&&!n){let e=i!==null&&a&&i.path===t.path&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries===t.entries||i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]);return Yn.current=!e,e&&i?i.rows:[]}let o=J?e===null?null:{order:e.order,matched:e.matched}:Kn;if(!o)return Yn.current=!1,[];Yn.current=!1;let s=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,c=t.repositories?new Set(t.repositories):null,l=(e,n)=>{let r=e.isDirectory?Ye(ot,e.fullPath):void 0,i=r?.name||e.name;return{key:Ra(t.path,n),entry:e,place:r,label:i,ranges:Mn.searching&&o.matched[n]===1?Be(i,Mn.query):null,tags:t.tags[e.name]??[],git:s?.get(e.name.toLowerCase())??null,repository:e.isDirectory&&(c?.has(e.name)??!1),cut:k.has(e.fullPath)}},u=i!==null&&a&&i.byIndex.length<=t.entries.length&&i.entries.length<=t.entries.length&&(i.entries.length===0||i.entries[0]===t.entries[0]&&i.entries[i.entries.length-1]===t.entries[i.entries.length-1]),d=i&&u?i.byIndex:Array(t.entries.length),f=[];for(let e=0;e<o.order.length;e++){let n=o.order[e],r=t.entries[n];if(!r)continue;let i=d[n];i&&i.entry===r||(i=l(r,n),d[n]=i),f.push(i)}return Jn.current={shape:r,entries:t.entries,path:t.path,byIndex:d,rows:f},f},[t?.entries,t?.tags,t?.path,t?.signature,t?.git,t?.repositories,ot,k,Mn,Nn,Y,J,In,Kn]),Xn=Yn.current,Zn=n&&!t||Xn;qt.current=X,(0,G.useEffect)(()=>{tt!==0&&W(new Set(qt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[tt]);let Qn=Math.max(40,a.iconSize+20),$n=(rt!==void 0||it!==void 0)&&!gn,er=t?.total,tr=typeof er==`number`&&Number.isFinite(er)?Math.max(0,Math.floor(er)):0,nr=$n?Math.max(X.length,tr):X.length,rr=t?.path??``,ir=St.path===rr?St.top:0,ar=Math.max(0,nr*Qn+La-Math.max(1,St.height)),or=Ba(ir,St.height,Qn,nr,X.length,La),sr=or.start,cr=or.end,lr=or.loadedEnd,ur=(0,G.useMemo)(()=>X.slice(Math.min(sr,X.length),lr),[X,sr,lr]),dr=or.pending;(0,G.useEffect)(()=>{qn||X.length===0||nr<=X.length||(sr>=X.length?it?it():rt?.():cr>=X.length&&rt?.())},[rt,it,X.length,nr,sr,cr,qn]),(0,G.useEffect)(()=>{wt();let e=V.current;if(!e||a.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Ct({top:0,height:e.clientHeight,path:Dt.current});let t=()=>Ct(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode,wt]),(0,G.useLayoutEffect)(()=>{let e=St.path!==rr,t=e?0:Math.min(Math.max(0,St.top),ar);(e||t!==St.top)&&(wt(),Ct(e=>{let t=e.path===rr?Math.min(Math.max(0,e.top),ar):0;return e.path===rr&&e.top===t?e:{...e,top:t,path:rr}}));let n=V.current;n&&(e?n.scrollTo({top:0,behavior:`instant`}):n.scrollTop>ar+1&&n.scrollTo({top:ar,behavior:`instant`}))},[rr,St.path,St.top,ar,wt]),(0,G.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=X.findIndex(e=>e.entry.fullPath===i.currentPath),t=V.current;if(e<0||!t)return;let n=e*Qn;(n<t.scrollTop||n+Qn>t.scrollTop+t.clientHeight)&&pt(t,Math.max(0,n-t.clientHeight/2))}else st.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,X,Qn]);let[fr,pr]=(0,G.useState)({section:0,line:0}),[mr,hr]=(0,G.useState)({columns:0,header:44,gap:10,margin:22}),gr=(0,G.useRef)(null),_r=a.mode===`grid`,vr=(0,G.useMemo)(()=>{if(!_r)return[];if(!Te)return We(X,Ge,e=>e.entry);let e=[];for(let t of X){let n=Te(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[X,_r,Te]);(0,G.useLayoutEffect)(()=>{let e=Nt.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:mr.margin;hr(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,yr]=(0,G.useState)(0);(0,G.useEffect)(()=>{let e=Nt.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>yr(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let Z=(0,G.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,mr.columns),{header:n,gap:r,margin:i}=mr,o=0;return{items:vr.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===vr.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[vr,mr,a.gridSize]),br=(0,G.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Z;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(fr.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(fr.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[Z,fr]),xr=(0,G.useRef)(null);(0,G.useLayoutEffect)(()=>{let e=Nt.current,t=gr.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=ro(Z,Math.max(0,r-e.clientHeight/2));pr(e=>e.section===i.section&&e.line===i.line?e:i)},[Z.columns,Z.tile,Z.header,Z.gap,Z.margin]),(0,G.useLayoutEffect)(()=>{let e=xr.current,t=Nt.current,n=gr.current;if(xr.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[fr]);let Sr=(0,G.useRef)(0),Cr=(0,G.useCallback)(e=>{Sr.current===0&&(Sr.current=requestAnimationFrame(()=>{Sr.current=0;let t=gr.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=br;if(r<a-2||r+i*1.5>a+o){let e=ro(Z,Math.max(0,r-i));pr(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&rt?.()}))},[Z,br,rt]);(0,G.useEffect)(()=>()=>{wt(),Sr.current!==0&&cancelAnimationFrame(Sr.current)},[wt]);let wr=(0,G.useCallback)(e=>{for(let t=0;t<Z.items.length;t++){let n=Z.items[t].section.items.findIndex(t=>Me(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Z.columns),i=Z.items[t].start+(r>0?Z.header+r*(Z.tile+Z.gap):0);return xr.current={top:i},pr({section:t,line:r}),!0}return!1},[Z]),Tr=(0,G.useCallback)(e=>{let t=e.filter(e=>X.some(t=>Me(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=X.findIndex(e=>Me(e.entry.fullPath,n));return W(new Set(t)),H.current=n,a.mode===`list`&&V.current&&r>=0?V.current.scrollTo({top:Math.max(0,r*Qn-V.current.clientHeight/2),behavior:`instant`}):wr(n),!0},[X,Qn,a.mode,wr]);(0,G.useEffect)(()=>{let e=ct.current;e&&e.length!==0&&Tr(e)&&(ct.current=null)},[Tr]);let Er=(0,G.useRef)(0);(0,G.useEffect)(()=>{nt&&Me(nt.directory,t?.path??``)&&nt.token!==Er.current&&Tr(nt.paths)&&(Er.current=nt.token)},[nt,t?.path,Tr]),(0,G.useEffect)(()=>{xr.current=null,pr({section:0,line:0}),Nt.current&&Nt.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,G.useEffect)(()=>{fr.section<vr.length||(xr.current=null,pr({section:0,line:0}),Nt.current&&Nt.current.scrollTo({top:0,behavior:`instant`}))},[vr.length,fr.section]),(0,G.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&wr(i.currentPath)},[i.currentPath,wr,a.mode]);let Dr=(0,G.useMemo)(()=>X.some(e=>!e.entry.isDirectory&&He(e.entry.name)),[X]),Or=yt(o&&a.mode===`list`&&Dr),kr=(0,G.useMemo)(()=>o||Or.mounted?X.filter(e=>!e.entry.isDirectory&&He(e.entry.name)):[],[X,o,Or.mounted]),Ar=kr.length,jr=(0,G.useMemo)(()=>kr.map(e=>e.entry.fullPath),[kr]),Mr=(0,G.useMemo)(()=>kr.slice(0,Vt),[kr,Vt]),Nr=(0,G.useMemo)(()=>o||Or.mounted?We(Mr,Ue,e=>e.entry):[],[Mr,o,Or.mounted]),Pr=(0,G.useMemo)(()=>Nr.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Nr]),Fr=jr.filter(e=>U.has(e)).length,Ir=jr.length>0&&Fr===jr.length,Lr=Fr>0&&!Ir;(0,G.useEffect)(()=>{Ht(ka),lt.current=null,window.clearTimeout(ut.current)},[t?.path]),(0,G.useEffect)(()=>{o&&a.mode===`list`||(Ot.current=!1)},[o,a.mode]);let Rr=(0,G.useMemo)(()=>X.map(e=>e.entry.fullPath),[X]),zr=(0,G.useMemo)(()=>_r?vr.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Rr,[Rr,_r,vr]),Br=(0,G.useMemo)(()=>[...new Set(Rr)],[Rr]),Vr=Br.length>0&&Br.every(e=>U.has(e)),Hr=U.size>0&&!Vr,Ur=!at||gn||(t?.entries.length??0)>=(t?.total??0),Wr=e=>{if(R)return;if(!Ur){lt.current=e,at?.(),window.clearTimeout(ut.current),ut.current=window.setTimeout(()=>{lt.current&&(lt.current=null,W(new Set(qt.current.map(e=>e.entry.fullPath))))},Aa);return}let t=e===`rows`?Rr:jr;window.clearTimeout(ut.current),lt.current=null,W(new Set(t)),H.current=t[0]??null};(0,G.useEffect)(()=>{let e=lt.current;if(!e||!Ur)return;window.clearTimeout(ut.current),lt.current=null;let t=e===`rows`?X.map(e=>e.entry.fullPath):jr;W(new Set(t)),H.current=t[0]??null},[jr,X,Ur]);let Gr=()=>{R||(Vr?Qr():Wr(`rows`))},Kr=(0,G.useCallback)((e,t)=>{R||e.length===0||(W(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(H.current=e[0]??null))},[R]),Q=t?.path??``,qr=t?.archive?.isArchive===!0,Jr=(0,G.useCallback)((e,t)=>{if(R){H.current=t,W(new Set([t]));return}let n=e.ctrlKey||e.metaKey;W(r=>{if(e.shiftKey&&H.current!==null){let e=Rr.indexOf(H.current),i=Rr.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Rr[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),H.current=t,e}return H.current=t,new Set([t])})},[Rr,R]),Yr=(0,G.useCallback)((e,t)=>{kt.current=!1,Jr(e,t)},[Jr]),Xr=(0,G.useCallback)((e,t)=>{kt.current=!0,Jr(e,t)},[Jr]),Zr=(0,G.useCallback)(e=>{R?(H.current=e,W(new Set([e]))):(H.current=e,W(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[R]),Qr=(0,G.useCallback)(()=>{H.current=null,kt.current=!1,lt.current=null,window.clearTimeout(ut.current),W(new Set)},[]);(0,G.useEffect)(()=>{if(et===0||!Qe||sn.current===et||!t?.entries.some(e=>e.fullPath===Qe))return;sn.current=et,H.current=Qe,W(new Set([Qe])),rn({path:Qe,value:Ae(Qe)});let e=X.findIndex(e=>e.entry.fullPath===Qe),n=V.current;if(!(e<0||!n)){if(a.mode===`list`){let t=e*Qn;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Qe)}"]`)?.scrollIntoView({block:`nearest`})})}},[V,t,Qe,et,Qn,X,a.mode]),(0,G.useEffect)(()=>{if(!nn)return;let e=X.findIndex(e=>e.entry.fullPath===nn.path),t=V.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Qn;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(nn.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[V,nn,Qn,X,a.mode]);let $r=(0,G.useCallback)(()=>Yt(null),[]),ei=(0,G.useCallback)((e,t)=>{Kt(z,e.fullPath)||(e.isDirectory?d(e.fullPath,E(t)):f?.(e.fullPath,E(t)))},[z,d,f]),ti=(0,G.useCallback)((e,t,n)=>{Kt(z,e.fullPath)||zt({entry:e,x:t,y:n})},[z]),ni=(0,G.useRef)(null),ri=(0,G.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=U.has(n)?[...U]:[n];r.some(e=>Kt(z,e))?e.preventDefault():zi(e,r)},[z,U]),ii=(0,G.useCallback)(e=>{if(!Pi(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);ni.current=t?.dataset.directory===`true`?t.dataset.path??Q:Q,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Q]),ai=(0,G.useCallback)(e=>{if(L)return;let{paths:t,move:n}=Fi(e),r=ni.current??Q;ni.current=null,t.length!==0&&A&&(e.preventDefault(),A(t,r,!e.ctrlKey&&n))},[Q,A,L]),oi=(0,G.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),L&&!qr||Kt(z,t??Q)||!t&&!I||t&&Kt(z,t))return;let n=Gt.current;t&&!n.has(t)&&W(new Set([t])),t&&(H.current=t);let r=t?n.has(t)?[...n]:[t]:[];Yt({x:e.clientX,y:e.clientY,paths:r,background:!t}),me().then(mn,()=>mn(!1))},[I,qr,z,Q,L]),si=(0,G.useCallback)(()=>x?.(),[x]),ci=(e,t)=>{H.current=e,W(new Set([e])),t&&rn({path:e,value:Ae(e)}),si()},li=Zt&&(0,K.jsx)(on,{initialDirectory:Q,initialName:Zt.name,onCancel:()=>Qt(null),onCompress:async e=>{let t=await he(Zt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(pe(t.error??B(`could_not_create_the_archive`)),!1):(ci(t.path,!1),!0)}}),ui=$t&&(0,K.jsx)(vn,{confirmLabel:B(`git_commit`),initial:``,onCancel:()=>en(null),onConfirm:e=>{let t=$t;en(null),Je(Q,e,t).then(e=>{e.ok?si():pe(e.message??B(`git_operation_failed`))})},title:B(`git_commit_message`)}),fi=async(e,t=!1)=>{let n=e.filter(e=>!Kt(z,e));if(n.length===0)return;let r=t;if(e.some(Oe)){let t=[];for(let n of e)if(!Oe(n))t.push(n);else{if(qt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){pe(B(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await D(n))}catch(e){pe(e instanceof Error?e.message:B(`the_file_could_not_be_copied`));return}}n=t,r=!1}await de(n,r)&&(mn(!0),C?.())},pi=async e=>{if(!e||Kt(z,e))return;let t=await ge(e);t.cancelled||(t.ok?(ct.current=t.created,si(),ae?.()):pe(B(`nothing_on_the_clipboard_could_be_pasted_here`)))},mi=async(e,t=!1)=>{if(!Q)return;let n=e===null?await ue(Q,t):await ve(Q,e);!n.ok||n.path===null?pe(n.error??B(`could_not_create_the_item`)):(H.current=n.path,W(new Set([n.path])),rn({path:n.path,value:Ae(n.path)}),si())},hi=e=>{Kt(z,e.fullPath)||(W(new Set([e.fullPath])),H.current=e.fullPath,rn({path:e.fullPath,value:e.name}))},gi=(0,G.useCallback)(e=>rn(t=>t&&{...t,value:e}),[]),_i=(0,G.useCallback)(()=>rn(null),[]),vi=(0,G.useCallback)(async()=>{let e=an.current;if(rn(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=qt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Kt(z,e.path))return;let r=await ce(e.path,t);r.ok?(Qr(),r.path&&S?.(e.path,r.path),si(),window.setTimeout(()=>si(),250)):pe(r.error??B(`could_not_rename_the_entry`))},[z,Qr,S,si,B]),yi=async(e,t=!1)=>{let n=e.filter(e=>!Kt(z,e));if(n.length===0||(t||oe)&&!await bi(n,t))return;let r=t,i=await fe(n,r);if(!i.ok&&i.needsPermanent){if(!await bi(n,!0))return;r=!0,i=await fe(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await xi(n,r,i.running??[],!1))return;i=await fe(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await xi(n,r,i.running??[],!0);else if(i.ok)Qr(),si();else{if(i.cancelled){si();return}pe(i.error??B(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},bi=(0,G.useCallback)((e,t)=>new Promise(n=>tn({paths:e,permanent:t,resolve:n})),[]),xi=(0,G.useCallback)((e,t,n,r)=>new Promise(i=>tn({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Si=(0,G.useCallback)(e=>{tn(t=>(t?.resolve(e),null))},[]),Ci=(0,G.useCallback)(()=>kt.current&&Ft.current!==null,[]),wi=(0,G.useCallback)(()=>Ci()?Pr:zr,[Ci,Pr,zr]),Ti=(0,G.useCallback)(e=>{let t=Ci(),n=t?Ft.current:a.mode===`grid`?Nt.current:V.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=wi();if(r.length===0)return;let i=H.current&&r.includes(H.current)?H.current:U.size===1?[...U][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Ua(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(W(new Set([u])),H.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[wi,U,Ci,a.mode]);(0,G.useEffect)(()=>{if(!v||Jt)return;let e=e=>{if(w(e.target))return;cn.current?.();let t=b(e),n=[...U],r=n.length===1?X.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Ti(t.slice(5));else if(t===`home`||t===`end`){let n=wi();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];W(new Set([r])),H.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else O(_,`copy`,t)&&i(()=>{n.length>0&&fi(n)}),!L&&O(_,`duplicate`,t)&&i(()=>{n.length!==0&&Q&&le(n,Q,!1).then(e=>{e.ok&&(e.created.length>0&&W(new Set(e.created)),si())})}),!L&&O(_,`cut`,t)&&i(()=>{n.length>0&&fi(n,!0)}),!L&&O(_,`paste`,t)&&i(()=>void pi(Q)),!L&&O(_,`delete`,t)&&i(()=>{n.length>0&&yi(n)}),!L&&O(_,`deletePermanently`,t)&&i(()=>{n.length>0&&yi(n,!0)}),O(_,`selectAll`,t)&&i(()=>{Wr(Ot.current&&o&&jr.length>0?`previews`:`rows`)}),O(_,`invertSelection`,t)&&i(()=>{W(new Set(Rr.filter(e=>!U.has(e)))),H.current=Rr[0]??null}),!L&&O(_,`rename`,t)&&r&&i(()=>void hi(r)),O(_,`open`,t)&&r&&!Kt(z,r.fullPath)&&i(()=>{r.isDirectory?d(r.fullPath):f?.(r.fullPath)}),!L&&O(_,`newFolder`,t)&&i(()=>void mi(null)),!L&&O(_,`terminal`,t)&&i(()=>void _e(Q)),!L&&O(_,`properties`,t)&&i(()=>void se(n.length>0?n:Q?[Q]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Rr,z,fi,mi,Q,v,Jt,d,f,wi,pi,jr,L,yi,hi,X,U,_,o,Ti]);let Ei=q?.running?(0,K.jsx)(En,{confirmLabel:q.permanent?B(`delete`):B(`move`),message:q.blocked?B(`programs_are_using_target_close_them_and_try_again`,{programs:oo(q.programs),target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}):B(`programs_are_using_target_continue`,{programs:oo(q.programs),target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}),onCancel:()=>Si(!1),onConfirm:q.blocked?void 0:()=>Si(!0),programs:q.programs??[]}):q?(0,K.jsx)(dt,{confirmLabel:q.permanent?B(`delete`):B(`move`),danger:q.permanent,message:q.permanent?B(`permanently_delete_target_this_cannot_be_undone`,{target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}):B(`move_target_to_the_recycle_bin`,{target:q.paths.length===1?B(`this_item`):B(`count_items`,{count:q.paths.length})}),onCancel:()=>Si(!1),onConfirm:()=>Si(!0),open:!0,title:q.permanent?B(`delete_permanently`):B(`move_to_the_recycle_bin`)}):null,$=(0,G.useMemo)(()=>{if(!t||U.size===0)return null;let e=Rr.find(e=>U.has(e));return e?X.find(t=>t.entry.fullPath===e)?.entry??null:null},[Rr,t,X,U]),Di=(0,G.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:Ae(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:B(`type`),value:B(`folder`)},{label:B(`location`),value:t.parent??`—`},{label:B(`path`),value:t.path},{label:B(`size`),value:De(e)},{label:B(`items`),value:we(B,n,`k_1_item`,`count_items`)},{label:B(`modified`),value:`—`},{label:B(`created`),value:`—`},{label:B(`attributes`),value:`—`}]}},[t,B]),Oi=(0,G.useMemo)(()=>{if(!$||!t)return null;let e=$.isDirectory?t.folderSizes[$.name]:void 0,n=t.tags[$.name]??[],r=$.name.lastIndexOf(`.`),i=r>0&&r<$.name.length-1?$.name.slice(r+1).toUpperCase():`—`;return{name:$.name,path:$.fullPath,isDirectory:$.isDirectory,size:$.size,modified:$.modified,created:$.created,fields:[{label:B(`type`),value:Xe($.name,$.isDirectory,$.linkTarget,B)},...$.isDirectory&&t.repositories?.includes($.name)?[{label:B(`git`),value:B(`git_repository`)}]:[],...$.isEncrypted?[{label:B(`encryption`),value:B(`password_required`)}]:[],{label:B(`extension`),value:$.isDirectory?`—`:i},{label:B(`location`),value:t.path},{label:B(`full_path`),value:$.fullPath},{label:B(`size`),value:$.isDirectory?e===void 0?`—`:De(e):De($.size)},...$.isDirectory?[{label:B(`items`),value:`${t.counts[$.name]??`—`}`}]:[],{label:B(`modified`),value:je($.modified),time:$.modified},{label:B(`created`),value:je($.created),time:$.created},{label:B(`link_status`),value:$.linkTarget==null?$.linkCount>1?B(`hard_link`):`—`:$.linkValid?`ok`:B(`broken`)},...$.linkTarget?[{label:B(`target`),value:$.linkTarget}]:[],...$.linkCount>1?[{label:B(`links`),value:String($.linkCount)}]:[],{label:B(`attributes`),value:[$.isHidden?B(`hidden`):``,$.isSystem?B(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:B(`tags`),value:n.join(`, `)}]:[]]}},[t,$,B]),ki=Jt?.paths.length===1?Jt.paths[0]:null,Ai=ki?X.find(e=>e.entry.fullPath===ki)?.entry:void 0,ji=Ai?{path:Ai.fullPath,isDirectory:Ai.isDirectory}:null,Mi=(0,G.useMemo)(()=>{let e=new Map(X.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Jt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Jt,X]),Ni=Oi??Di,Ii=(0,G.useRef)(Se);Ii.current=Se,(0,G.useEffect)(()=>{Ii.current?.(Ni)},[Se,Ni]);let Li=xe&&Ni&&(0,K.jsx)(di,{info:Ni,onWidth:dn,onWidthCommit:fn,platform:M,selectionNote:U.size>1?we(B,U.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ye,videoAutoplay:be,width:ln});return r&&!t?(0,K.jsx)(rs,{children:(0,K.jsx)(Ka,{error:r,t:B})}):!t&&!n?(0,K.jsx)(ts,{children:(0,K.jsx)(ns,{children:B(`nothing_selected`)})}):a.mode===`grid`?(0,K.jsxs)(wo,{onPointerDown:Ce,children:[(0,K.jsxs)(To,{children:[(0,K.jsxs)(Mt,{ref:Nt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Qr()},onContextMenu:e=>oi(e),onDragOver:ii,onDragStart:ri,onDrop:ai,onScroll:e=>{let t=e.currentTarget;Ee?.(t),Cr(t)},children:[h&&X.length>0&&(0,K.jsxs)(It,{children:[(0,K.jsx)(At,{$checked:!R&&Vr,$partial:!R&&Hr,"aria-label":B(Vr?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),Gr()},title:B(Vr?`select_none`:`select_all`),type:`button`,children:Vr?(0,K.jsx)(e,{size:10}):Hr?(0,K.jsx)(Lt,{}):null}),(0,K.jsx)(`span`,{children:B(Vr?`select_none`:`select_all`)})]}),Zn?(0,K.jsx)(vt,{$size:a.gridSize,children:(0,K.jsx)(fo,{size:a.gridSize})}):(0,K.jsxs)(`div`,{ref:gr,children:[(0,K.jsx)(ko,{"aria-hidden":`true`,style:{height:br.top}}),(0,K.jsx)(mo,{busyPaths:z,counts:t?.counts,currentPath:gn?i.currentPath:null,groups:br.parts,gridSize:a.gridSize,innerRef:st,onContextMenu:oi,onOpen:d,onOpenFile:f,onRenameCancel:_i,onRenameChange:gi,onRenameCommit:vi,onSelect:Yr,onToggle:Zr,onTogglePaths:R?void 0:Kr,openOnSingleClick:g,renaming:nn,searching:gn,selected:U,showCheckboxes:h,showTarget:yn,textTiles:!Te}),(0,K.jsx)(ko,{"aria-hidden":`true`,style:{height:Math.max(0,br.total-br.top-br.height)}})]}),!n&&!Xn&&t&&X.length===0&&(r?(0,K.jsx)(rs,{children:(0,K.jsx)(Ka,{error:r,t:B})}):(0,K.jsx)(es,{children:(0,K.jsx)(ns,{children:gn&&i.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`)})})),ke]}),Jt&&(0,K.jsx)(Ze,{canPaste:pn,directory:Q,archiveCapabilities:t?.archive,platform:M,allowCompression:!0,menu:Jt,onAddToTray:j,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:N,onExtractArchiveEntries:P,onOpenAsArchive:F,onAddToStartMenu:ie,onArchiveCreated:ci,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:si,onGitCommit:en,onClose:$r,onCompressTo:(e,t)=>Qt({paths:e,name:t}),onCopy:fi,onCreateFile:e=>void mi(e),onCreateFolder:e=>void mi(null,e),onDelete:yi,onOpen:d,onOpenFile:f,onPaste:pi,onRefresh:si,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&hi(t)},shortcuts:_,target:ji,targets:Mi}),li,ui,Ei]}),Li]}):(0,K.jsxs)(wo,{onPointerDown:Ce,children:[(0,K.jsxs)(To,{children:[(0,K.jsxs)(Eo,{"data-scrollbar":`none`,onScroll:e=>{V.current&&V.current.scrollLeft!==e.currentTarget.scrollLeft&&(V.current.scrollLeft=e.currentTarget.scrollLeft)},ref:mt,style:{gridTemplateColumns:xn},children:[(0,K.jsxs)(yo,{ref:Cn,children:[h&&(0,K.jsx)(At,{$checked:!R&&Vr,$partial:!R&&Hr,"aria-label":B(Vr?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),Gr()},title:B(Vr?`select_none`:`select_all`),type:`button`,children:Vr?(0,K.jsx)(e,{size:10}):Hr?(0,K.jsx)(Lt,{}):null}),(0,K.jsxs)(Do,{onClick:()=>l(`name`),type:`button`,children:[B(`name`),Ha(a,`name`)]}),(0,K.jsx)(xo,{"aria-label":B(`resize_column`),onDoubleClick:()=>_n[0]&&On(_n[0].id),onPointerDown:Tn,role:`separator`})]}),_n.map((e,t)=>(0,K.jsxs)(bo,{children:[(0,K.jsxs)(Do,{onClick:()=>l(e.id),type:`button`,children:[B(e.label),Ha(a,e.id)]}),t<_n.length-1&&(0,K.jsx)(xo,{"aria-label":B(`resize_column`),onDoubleClick:()=>On(e.id),onPointerDown:e=>Dn(e,t),role:`separator`})]},e.id))]}),(0,K.jsxs)(Oo,{onClick:e=>{e.target===e.currentTarget&&Qr()},onContextMenu:e=>oi(e),onDragOver:ii,onDragStart:ri,onDrop:ai,onScroll:e=>{let t=e.currentTarget;mt.current&&mt.current.scrollLeft!==t.scrollLeft&&(mt.current.scrollLeft=t.scrollLeft),bt.current=t,_t.current===0&&(_t.current=requestAnimationFrame(()=>{_t.current=0;let e=bt.current;if(!e||e!==V.current)return;let t=Dt.current;Ct(n=>n.path===t&&n.top===e.scrollTop&&n.height===e.clientHeight?n:{top:e.scrollTop,height:e.clientHeight,path:t})}))},ref:V,children:[Zn?(0,K.jsx)(lo,{template:xn,columns:_n.length}):(0,K.jsxs)(K.Fragment,{children:[sr>0&&(0,K.jsx)(`div`,{style:{height:sr*Qn}}),ur.map(e=>{let n=e.entry.fullPath;return(0,K.jsx)(go,{busy:Kt(z,n),current:gn&&n===i.currentPath,dim:gn&&e.ranges===null,height:Qn,iconSize:a.iconSize,innerRef:st,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:oi,onOpen:ei,onRenameCancel:_i,onRenameChange:gi,onRenameCommit:vi,onSelect:Yr,onTagEdit:ti,onToggle:Zr,openOnSingleClick:g,renaming:nn?.path===n?{value:nn.value}:null,row:e,selected:U.has(n),showCheckboxes:h,showTarget:yn,template:xn,visible:_n},`row:${e.key}`)}),dr>0&&Array.from({length:dr},(e,t)=>(0,K.jsx)(uo,{height:Qn},`pending:${t}`)),cr<nr&&(0,K.jsx)(`div`,{style:{height:(nr-cr)*Qn}})]}),!n&&!Xn&&t&&X.length===0&&(r?(0,K.jsx)(rs,{children:(0,K.jsx)(Ka,{error:r,t:B})}):(0,K.jsx)(ts,{children:(0,K.jsx)(ns,{children:gn&&i.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`)})}))]}),Or.mounted&&kr.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Tt,{$open:Or.expanded,onDoubleClick:Bt.reset,onPointerDown:Bt.onPointerDown,onPointerMove:Bt.onPointerMove,onPointerUp:Bt.onPointerUp,title:B(`drag_to_resize_double_click_to_reset`)}),(0,K.jsxs)(Et,{$dragging:Bt.dragging,$open:Or.expanded,"data-preview-strip":``,"data-strip-dragging":Bt.dragging?``:void 0,"data-strip-motion":Or.animating?``:void 0,onPointerEnter:()=>{Ot.current=!0},onPointerLeave:()=>{Ot.current=!1},onTransitionEnd:Or.onTransitionEnd,style:{height:Or.expanded?Bt.height:0},children:[(0,K.jsxs)(jt,{children:[h&&!R&&jr.length>0&&(0,K.jsx)(At,{$checked:Ir,$partial:Lr,"aria-label":B(Ir?`select_none`:`select_all`),disabled:R,onClick:e=>{e.stopPropagation(),Ir?(lt.current=null,Kr(jr,!1)):Wr(`previews`)},title:B(Ir?`select_none`:`select_all`),type:`button`,children:Ir?(0,K.jsx)(e,{size:10}):Lr?(0,K.jsx)(Lt,{}):null}),B(`preview`),(0,K.jsx)(Pt,{children:Ar>Vt?`${Mr.length} / ${Ar}`:Ar})]}),(0,K.jsx)(Mt,{ref:Ft,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Qr()},onContextMenu:e=>oi(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Ht(e=>e<Ar?Math.min(Ar,e+ka):e)},children:(0,K.jsx)(mo,{busyPaths:z,counts:t?.counts,currentPath:gn?i.currentPath:null,groups:Nr,gridSize:a.gridSize,onContextMenu:oi,onOpen:d,onOpenFile:f,onSelect:Xr,onToggle:Zr,onTogglePaths:R?void 0:Kr,openOnSingleClick:g,searching:gn,selected:U,showCheckboxes:h,showTarget:yn,textTiles:!1})})]})]}),Rt&&t&&(0,K.jsx)(gt,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>u?.(Rt.entry.name,e,t),onClose:()=>zt(null),tags:t.tags[Rt.entry.name]??[],x:Rt.x,y:Rt.y}),Jt&&(0,K.jsx)(Ze,{canPaste:pn,directory:Q,archiveCapabilities:t?.archive,platform:M,allowCompression:!0,menu:Jt,onAddToTray:j,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:N,onExtractArchiveEntries:P,onOpenAsArchive:F,onAddToStartMenu:ie,onArchiveCreated:ci,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:si,onGitCommit:en,onClose:$r,onCompressTo:(e,t)=>Qt({paths:e,name:t}),onCopy:fi,onCreateFile:e=>void mi(e),onCreateFolder:e=>void mi(null,e),onDelete:yi,onOpen:d,onOpenExternally:m,onOpenFile:f,onSelectEntry:p,onPaste:pi,onRefresh:si,onRename:e=>{let t=X.find(t=>t.entry.fullPath===e)?.entry;t&&hi(t)},shortcuts:_,target:ji,targets:Mi}),li,ui,Ei]}),Li]})}function Ha(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Ua(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function Wa(e,t){return e(t===`move`?`moving`:`deleting`)}function Ga(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Ka({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,K.jsxs)(is,{role:`alert`,children:[(0,K.jsx)(as,{children:t(`could_not_open_this_folder`)}),(0,K.jsx)(os,{children:n.trim()}),i.length>0&&(0,K.jsx)(ss,{children:i})]})}function qa(e,t,n,r,i){switch(e){case`type`:return Xe(t.name,t.isDirectory,t.linkTarget,i);case`size`:return so(t,n);case`modified`:return je(t.modified);case`created`:return je(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Ja(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Ya(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Ja(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Xa(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Za(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Qa(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Ja(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Za(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Za(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function $a(e,t){return`${e(`git_changes_inside`)}
${Qa(e,t)}`}function eo({name:e,ranges:t}){if(!t||t.length===0)return(0,K.jsx)(K.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,K.jsx)($o,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,K.jsx)(K.Fragment,{children:n})}var to=new Map;function no(e){let t=to.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},to.set(e,t)}return t}function ro(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function io(e,t,n){let r=no(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function ao(e,t,n){return io(e,e=>{e&&t()},n)}function oo(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function so(e,t){if(!e.isDirectory)return De(e.size);let n=t[e.name];return n===void 0?`—`:De(n)}function co({entry:e,size:t=18}){let n=ee(),i=(0,G.useRef)(null),[a,o]=(0,G.useState)(!1),s=t>32||F(e.fullPath)?`0px`:`250px`;(0,G.useEffect)(()=>{if(a)return;let e=i.current;if(e){if(!(`IntersectionObserver`in window))o(!0);else return ao(e,()=>o(!0),s)}},[a,s]);let c=re(a?e.fullPath:null,e.isDirectory,t>32),l=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,u=ae(l);return(0,K.jsxs)(_o,{$size:t,ref:i,children:[e.iconSource?.startsWith(`icon:`)?(0,K.jsx)(S,{name:e.iconSource.slice(5),size:t}):u?(0,K.jsx)(`img`,{alt:``,height:t,src:u,width:t}):c?(0,K.jsx)(`img`,{alt:``,height:t,src:c,width:t}):e.isDirectory?(0,K.jsx)(r,{size:t}):(0,K.jsx)(S,{name:C(e.name),size:t}),e.isEncrypted&&(0,K.jsx)(vo,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,K.jsx)(f,{size:Math.max(8,Math.round(t*.52))})})]})}function lo({template:e,columns:t}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,K.jsxs)(Ao,{style:{gridTemplateColumns:e},children:[(0,K.jsxs)(Po,{children:[(0,K.jsx)(Mo,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Mo,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,K.jsx)(Mo,{style:{width:t%2==0?44:92}},t))]},r))})}function uo({height:e}){return(0,K.jsxs)(jo,{style:{height:e},children:[(0,K.jsx)(Mo,{style:{flexShrink:0,height:18,width:18}}),(0,K.jsx)(Mo,{style:{width:`34%`}})]})}function fo({size:e}){return(0,K.jsx)(K.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,K.jsxs)(Ot,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,K.jsx)(zt,{children:(0,K.jsx)(Mo,{style:{height:e,width:e}})}),(0,K.jsx)(Dt,{children:(0,K.jsx)(Mo,{style:{height:9,width:`${t}%`}})})]},n))})}var po=(0,G.memo)(function({row:t,busy:r,current:a,dim:o,iconSize:s,itemCount:c,showTarget:l,innerRef:u,selected:d,showCheckboxes:p,openOnSingleClick:m,textTiles:h,renaming:g,onRenameChange:v,onRenameCommit:y,onRenameCancel:b,onSelect:x,onToggle:S,onContextMenu:C,onOpen:w,onOpenFile:T}){let D=ee(),O=$e(),k=!t.entry.isDirectory&&He(t.entry.name),A=h&&!t.entry.isDirectory&&!k&&!r&&!g&&Ai(t.entry.name),j=k||A,M=(0,G.useRef)(null),[te,ne]=(0,G.useState)(!1),[re,P]=(0,G.useState)(!1);(0,G.useEffect)(()=>{let e=M.current;if(!e)return;if(!(`IntersectionObserver`in window)){ne(!0),P(j);return}let t=io(e,ne,`300px`),n=j?io(e,P,`0px`):null;return j||P(!1),()=>{t(),n?.()}},[j]);let F=N(k&&te?t.entry.fullPath:null,192,t.entry.modified,+!re),ie=Qn(A&&te?t.entry.fullPath:null,t.entry.modified,+!re),ae=ie?ji(ie):``,[oe,se]=(0,G.useState)(null),[ce,le]=(0,G.useState)(null);(0,G.useEffect)(()=>{te||(se(null),le(null))},[te]);let ue=k?F:null,de=ue!==null&&oe!==ue&&ce===ue,fe=t.entry.fullPath,pe=e=>{r||(t.entry.isDirectory?w(fe,E(e)):T?.(fe,E(e)))};return(0,K.jsxs)(Ot,{$busy:r!==null,$current:a,$dim:o,$image:de,$selected:d,onClick:e=>{x(e,fe),m&&pe(e)},onContextMenu:e=>C(e,fe),onDoubleClick:e=>{m||pe(e)},ref:e=>{M.current=e,a&&u&&(u.current=e)},title:t.entry.name,"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":fe,draggable:!g&&!r,children:[p&&(0,K.jsx)(So,{$checked:d,onClick:e=>{e.stopPropagation(),S(fe)},onDoubleClick:e=>e.stopPropagation(),title:D(d?`deselect`:`select`),type:`button`,children:d&&(0,K.jsx)(e,{size:10})}),(0,K.jsxs)(zt,{children:[ue!==null&&oe!==ue&&(0,K.jsx)(Vt,{$shown:de,alt:``,decoding:`async`,onError:()=>se(ue),onLoad:()=>le(ue),src:ue}),!de&&ae.length>0&&(0,K.jsx)(bt,{children:ae}),!de&&ae.length===0&&(0,K.jsx)(St,{children:t.place&&O.useIcons?(0,K.jsx)(R,{place:t.place,size:s}):(0,K.jsx)(co,{entry:t.entry,size:s})}),t.git&&(0,K.jsx)(Vo,{code:t.git,mark:!0,title:t.entry.isDirectory?$a(D,t.git):Qa(D,t.git)}),t.repository&&(0,K.jsx)(Lo,{title:D(`git_repository`),children:(0,K.jsx)(i,{size:9})})]}),(0,K.jsxs)(Co,{children:[g?(0,K.jsx)(ho,{onCancel:()=>b?.(),onChange:e=>v?.(e),onCommit:()=>y?.(),value:g.value}):(0,K.jsx)(wt,{$broken:t.entry.linkValid===!1,children:(0,K.jsx)(eo,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,K.jsxs)(W,{tone:`amber`,title:D(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(f,{size:9}),D(`encrypted`)]}),r&&(0,K.jsxs)(W,{gap:4,tone:`danger`,title:Ga(D,r),children:[(0,K.jsx)(Io,{}),Wa(D,r)]}),(0,K.jsx)(H,{enabled:te,path:fe}),t.cut&&(0,K.jsxs)(Go,{tone:`accent`,title:D(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(n,{size:9}),D(`cut`)]}),(0,K.jsx)(Ht,{children:t.entry.isDirectory?c===void 0?Xe(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D):D(`type_count_items`,{type:Xe(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D),count:c}):D(`type_size`,{type:Xe(t.entry.name,t.entry.isDirectory,t.entry.linkTarget,D),size:De(t.entry.size)})}),l&&t.entry.linkTarget&&(0,K.jsxs)(qo,{$block:!0,$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,K.jsx)(_,{size:9}),(0,K.jsx)(`span`,{children:t.entry.linkTarget})]})]})]})});function mo({busyPaths:t,groups:n,gridSize:r,counts:i,showTarget:a,searching:o,currentPath:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,textTiles:f,renaming:p,onSelect:m,onToggle:h,onTogglePaths:g,onContextMenu:_,onOpen:v,onOpenFile:y,onRenameChange:b,onRenameCommit:x,onRenameCancel:S}){let C=ee();return(0,K.jsx)(K.Fragment,{children:n.map(n=>{let ee=n.items.map(e=>e.entry.fullPath),w=ee.filter(e=>l.has(e)).length,T=ee.length>0&&w===ee.length,E=w>0&&!T,D=n.total!==void 0&&n.items.length<n.total;return(0,K.jsxs)(Nt,{children:[n.headerShown!==!1&&(0,K.jsxs)(kt,{children:[u&&g&&!D&&ee.length>0&&(0,K.jsx)(At,{$checked:T,$partial:E,"aria-label":C(T?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),g(ee,!T)},title:C(T?`select_none`:`select_all`),type:`button`,children:T?(0,K.jsx)(e,{size:10}):E?(0,K.jsx)(Lt,{}):null}),C(n.label),(0,K.jsx)(Ft,{children:n.total??n.items.length}),(0,K.jsx)(Ct,{})]}),(0,K.jsx)(vt,{$size:r,children:n.items.map(e=>(0,K.jsx)(po,{busy:Kt(t,e.entry.fullPath),current:o&&e.entry.fullPath===s,dim:o&&e.ranges===null,iconSize:Bt(r),innerRef:c,itemCount:i?.[e.entry.name],onContextMenu:_,onOpen:v,onOpenFile:y,onSelect:m,onToggle:h,openOnSingleClick:d,onRenameCancel:S,onRenameChange:b,onRenameCommit:x,renaming:p?.path===e.entry.fullPath?p:null,row:e,selected:l.has(e.entry.fullPath),showCheckboxes:u,showTarget:a,textTiles:f},e.key))})]},n.id)})})}function ho({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,G.useRef)(null);return(0,G.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,K.jsx)(Ko,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var go=(0,G.memo)(function({row:t,busy:r,current:a,dim:o,selected:s,showCheckboxes:c,showTarget:l,openOnSingleClick:u,iconSize:d,height:p,template:m,visible:h,folderSizes:g,counts:v,tagColors:y,innerRef:b,renaming:x,onSelect:S,onToggle:C,onContextMenu:w,onOpen:T,onTagEdit:E,onRenameChange:D,onRenameCommit:O,onRenameCancel:k}){let A=ee(),j=$e(),M=t.entry.fullPath,te=(0,G.useRef)(null),[ne,re]=(0,G.useState)(!1);(0,G.useEffect)(()=>{let e=te.current;if(e){if(!(`IntersectionObserver`in window))re(!0);else return io(e,re,`300px`)}},[]);let N=(0,G.useCallback)(e=>{te.current=e,a&&b&&(b.current=e)},[a,b]);return(0,K.jsxs)(No,{$busy:r!==null,$current:a,$dim:o,$height:p,$hidden:t.entry.isHidden,$selected:s,onClick:e=>{S(e,M),u&&!r&&T(t.entry,e)},onContextMenu:e=>w(e,M),onDoubleClick:e=>{!u&&!r&&T(t.entry,e)},ref:N,style:{gridTemplateColumns:m},"data-directory":t.entry.isDirectory?`true`:void 0,"data-path":M,draggable:!x&&!r,children:[(0,K.jsxs)(Po,{children:[c&&(0,K.jsx)(Rt,{$checked:s,onClick:e=>{e.stopPropagation(),C(M)},onDoubleClick:e=>e.stopPropagation(),title:A(s?`deselect`:`select`),type:`button`,children:s&&(0,K.jsx)(e,{size:10})}),t.place&&j.useIcons?(0,K.jsx)(_o,{children:(0,K.jsx)(R,{place:t.place,size:d})}):(0,K.jsx)(co,{entry:t.entry,size:d}),x?(0,K.jsx)(ho,{onCancel:k,onChange:D,onCommit:O,value:x.value}):(0,K.jsx)(Fo,{$broken:t.entry.linkValid===!1,title:t.entry.name,children:(0,K.jsx)(eo,{name:t.label,ranges:t.ranges})}),t.entry.isEncrypted&&(0,K.jsxs)(W,{tone:`amber`,title:A(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,K.jsx)(f,{size:9}),A(`encrypted`)]}),r&&(0,K.jsxs)(W,{gap:4,tone:`danger`,title:Ga(A,r),children:[(0,K.jsx)(Io,{}),Wa(A,r)]}),(0,K.jsx)(H,{enabled:ne,path:M}),t.git&&(0,K.jsx)(Vo,{code:t.git,title:t.entry.isDirectory?$a(A,t.git):Qa(A,t.git)}),t.repository&&(0,K.jsxs)(W,{tone:`violet`,title:A(`git_repository`),children:[(0,K.jsx)(i,{size:9}),A(`git`)]}),t.cut&&(0,K.jsxs)(Go,{tone:`accent`,title:A(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,K.jsx)(n,{size:9}),A(`cut`)]}),l&&t.entry.linkTarget&&(0,K.jsxs)(qo,{$broken:t.entry.linkValid===!1,title:t.entry.linkTarget,children:[(0,K.jsx)(_,{size:9}),(0,K.jsx)(`span`,{children:t.entry.linkTarget})]})]}),h.map(e=>(0,K.jsx)(Jo,{children:e.id===`tags`?(0,K.jsx)(Yo,{onClick:e=>{e.stopPropagation(),E(t.entry,e.clientX,e.clientY)},title:A(`edit_tags`),type:`button`,children:t.tags.length>0?t.tags.map((e,t)=>{let n=y?.[e]??`#64748b`;return(0,K.jsx)(Xo,{$color:n,$ink:_t(n),children:e},`${e}:${t}`)}):(0,K.jsx)(Zo,{children:`+`})}):e.id===`linkStatus`&&t.entry.linkValid===!1?(0,K.jsx)(Qo,{children:A(`broken`)}):e.id===`modified`?(0,K.jsx)($t,{value:t.entry.modified}):e.id===`created`?(0,K.jsx)($t,{value:t.entry.created}):qa(e.id,t.entry,g,v,A)},e.id))]})}),_o=s.span`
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
`,So=s(Rt)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Co=s(Dt)`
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
`;export{Qt as _,ya as a,Gt as b,la as c,Pi as d,Fi as f,$t as g,on as h,Ta as i,aa as l,vn as m,ba as n,va as o,di as p,Oa as r,ha as s,Va as t,Bi as u,Zt as v,Wt as y};