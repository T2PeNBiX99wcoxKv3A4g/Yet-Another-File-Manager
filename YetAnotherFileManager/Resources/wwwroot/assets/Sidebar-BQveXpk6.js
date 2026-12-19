import{Ct as e,D as t,Dt as n,Et as r,F as i,G as a,J as o,K as s,Lt as c,O as l,P as u,Z as d,at as f,b as p,cn as m,f as h,fn as g,gn as _,k as v,ln as y,pt as b,q as x,r as S,rt as C,v as w,vn as T,xn as E}from"./panel-wmJ-hguL.js";import{B as D,D as O,G as k,H as ee,I as A,K as j,L as M,N as te,S as N,U as P,V as ne,W as F,g as re,j as ie,k as ae,u as I,v as oe,w as L,z as R}from"./theme-Dlkk17CH.js";import{J as se,S as z,St as B,U as V,et as ce,k as H,v as le,wt as ue,x as de}from"./files-BBD92-pH.js";import{a as fe}from"./fonts-f8d3kvnH.js";import{A as pe,n as me}from"./dialogs-tDyELU2i.js";import{C as he,D as ge,T as _e,Z as U,o as ve}from"./share-j6KqXBRT.js";import{a as ye,r as be}from"./storage-CF91eSFx.js";import{c as xe,s as Se}from"./grouping-B1LkZptj.js";import{l as Ce,n as W,t as G,u as K}from"./PathIcon-D-v9apKv.js";import{n as we,o as Te,s as Ee}from"./buttons-CRlP-hGL.js";import{i as De,n as Oe,r as ke,t as Ae}from"./dialog-DZhdtdhA.js";import{i as je,r as Me,t as Ne}from"./inputs-CB3q01qa.js";import{n as Pe,t as Fe}from"./ConfirmDialog-_ZmhR02m.js";import{r as Ie,t as Le}from"./views-C7FQwRTp.js";import{a as Re,i as ze}from"./concepts-CWJ2Eqdw.js";import{n as Be}from"./ViewMenu-DOUbxhKn.js";import{a as Ve,i as He,n as Ue,o as We,r as Ge}from"./EntryMenu-BjYTS2lW.js";var q=E(T(),1),Ke={},qe=!1,Je=new Set;function Ye(e){Ke=e;for(let e of Je)e()}async function Xe(){let e=await ve(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Ye(t)}function Ze(){qe||(qe=!0,Xe().catch(()=>void 0),g.on(e=>{e.type===`share.peers`&&Xe().catch(()=>void 0)}))}function Qe(e){return Ze(),Je.add(e),()=>{Je.delete(e)}}var $e=()=>Ke;function et(){return(0,q.useSyncExternalStore)(Qe,$e)}var tt={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},J=y();function nt({location:e,size:t=13}){switch(Ie(e)){case`home`:return(0,J.jsx)(C,{size:t});case`settings`:return(0,J.jsx)(d,{size:t});case`recycle`:return(0,J.jsx)(c,{size:t});case`gallery`:return(0,J.jsx)(o,{size:t});default:return O(e)?(0,J.jsx)(w,{size:t}):(0,J.jsx)(o,{size:t})}}function rt(e){return re(e)}function it(){let e=m(),t=et();return n=>{let r=Ie(n);return r?e(tt[r]):k(n,t)??rt(n)}}function at({settings:e,theme:t,bounds:n=null}){let r=e?.backgroundSource??null,i=r?.startsWith(`url:`)?r.slice(4):ae(r)?r:null,a=r?.startsWith(`file:`)?r.slice(5):null,o=ue(a),s=r?.startsWith(`builtin:`)?ze(r,t):i??o,c=i===null?a===null?r!==null&&Re(r):ie(a):ie(i.split(/[?#]/)[0]);if(!r||!s)return null;let l=e?.backgroundBlur??V().backgroundBlur,u=e?.backgroundSaturation??V().backgroundSaturation,d=e?.backgroundBrightness??V().backgroundBrightness;return(0,J.jsx)(Be,{blur:l,bounds:n,brightness:d,saturation:u,url:s,video:c})}var ot=j();function st({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=m(),s=(0,q.useRef)(null),[c,l]=(0,q.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return Pe({onCancel:i,initialFocus:s}),(0,q.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,ot.createPortal)((0,J.jsx)(ke,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,J.jsxs)(dt,{role:`alertdialog`,"aria-modal":`true`,children:[(0,J.jsx)(De,{children:o(`protected_folder`)}),(0,J.jsx)(ft,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,J.jsx)(pt,{children:t.map(e=>(0,J.jsxs)(mt,{children:[(0,J.jsx)(ht,{children:e.path}),(0,J.jsx)(gt,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,J.jsx)(_t,{children:ct(o,u,r??!1)}),(0,J.jsx)(vt,{children:lt(o,u)}),(0,J.jsx)(yt,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,J.jsxs)(Ae,{children:[(0,J.jsx)(Ee,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,J.jsx)(bt,{disabled:c>0,onClick:a,type:`button`,children:c>0?ut(o,u,c):ut(o,u,0)})]})]})}),document.body)}function ct(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function lt(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function ut(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var dt=_(Oe)`
    width: min(560px, 100%);
`,ft=_.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,pt=_.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-height: 220px;
    margin-bottom: 12px;
    overflow-y: auto;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.55);
`,mt=_.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,ht=_.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,gt=_.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,_t=_.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,vt=_.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,yt=_.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,bt=_(we)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function xt(){let e=m(),[t,n]=(0,q.useState)(null),r=(0,q.useRef)(null),i=(0,q.useRef)(null);(0,q.useEffect)(()=>(me(e=>new Promise(t=>{r.current=t,n(e)})),()=>me(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return Pe({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,ot.createPortal)((0,J.jsx)(ke,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,J.jsxs)(St,{role:`alertdialog`,"aria-modal":`true`,children:[(0,J.jsx)(De,{children:e(`notice`)}),(0,J.jsx)(Ct,{children:t}),(0,J.jsx)(Ae,{children:(0,J.jsx)(Ee,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var St=_(Oe)`
    width: min(440px, 100%);
`,Ct=_.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,wt=`yafm.conflicts.last`;function Tt(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Et({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=m(),c=(r?Tt(be(wt)):null)??Tt(n),[l,u]=(0,q.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,q.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),h=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return Pe({onCancel:()=>i(null),initialFocus:d}),(0,ot.createPortal)((0,J.jsx)(ke,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,J.jsxs)(Ot,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,J.jsxs)(kt,{children:[(0,J.jsx)(At,{children:a??s(`copy_conflicts`)}),(0,J.jsx)(jt,{children:o??(0,J.jsxs)(J.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,J.jsxs)(Lt,{children:[(0,J.jsx)(Rt,{children:s(`apply_to_all`)}),(0,J.jsx)(X,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,J.jsx)(X,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,J.jsx)(X,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,J.jsx)(Mt,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,J.jsxs)(Nt,{children:[(0,J.jsxs)(Pt,{children:[(0,J.jsxs)(Ft,{title:e.source,children:[(0,J.jsx)(Dt,{directory:e.directory,path:e.source}),(0,J.jsx)(zt,{children:e.name})]}),(0,J.jsx)(It,{children:`→`}),(0,J.jsxs)(Ft,{title:e.destination,children:[(0,J.jsx)(Dt,{directory:e.directory,path:e.destination}),(0,J.jsx)(zt,{children:e.name})]}),e.samePath?(0,J.jsx)(Vt,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,J.jsx)(Bt,{$older:!1,$newer:!1}):(0,J.jsx)(Bt,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,J.jsxs)(Ht,{children:[(0,J.jsx)(`span`,{}),(0,J.jsx)(Ut,{children:s(`source`)}),(0,J.jsx)(Ut,{children:s(`destination`)}),(0,J.jsxs)(Wt,{children:[s(`modified`),n&&(0,J.jsxs)(J.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,J.jsx)(Y,{$new:a,children:L(e.sourceModified)}),(0,J.jsx)(Y,{$new:i,children:e.targetModified>0?L(e.targetModified):`—`}),(0,J.jsxs)(Wt,{children:[s(`created`),r&&(0,J.jsxs)(J.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,J.jsx)(Y,{$new:o,children:L(e.sourceCreated)}),(0,J.jsx)(Y,{$new:c,children:e.targetCreated>0?L(e.targetCreated):`—`}),!e.directory&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(Wt,{children:s(`size`)}),(0,J.jsx)(Y,{$new:e.sourceSize>e.targetSize,children:N(e.sourceSize)}),(0,J.jsx)(Y,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?N(e.targetSize):`—`})]})]}),(0,J.jsxs)(Gt,{children:[(0,J.jsx)(X,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,J.jsx)(X,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,J.jsx)(X,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,J.jsxs)(Kt,{children:[(0,J.jsx)(qt,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,J.jsx)(Jt,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,J.jsx)(Vt,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,J.jsxs)(Yt,{children:[(0,J.jsx)(Xt,{}),(0,J.jsx)(Zt,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,J.jsx)(Qt,{disabled:!h,onClick:()=>{if(!h)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];ye(wt,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Dt({path:e,directory:t}){let n=B(e??null,t);return n?(0,J.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,J.jsx)(o,{size:22}):(0,J.jsx)(x,{size:22})}var Ot=_(Oe)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,kt=_.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,At=_.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,jt=_.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Mt=_.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Nt=_.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Pt=_.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Ft=_.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,It=_.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Lt=_.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Rt=_.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,zt=_.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bt=_.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Vt=_.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Ht=_.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Ut=_.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Wt=_.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Y=_.span`
    overflow: hidden;
    color: ${({$new:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: ${({$new:e})=>e?600:400};
    text-overflow: ellipsis;
    white-space: nowrap;

    &::before {
        content: ${({$new:e})=>e?`"● "`:`""`};
        color: var(--accent-primary);
        font-size: 7px;
    }
`,Gt=_.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,X=_.button`
    padding: 3px 9px;
    border: 1px solid ${({$on:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: 999px;
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.18)`:`transparent`};
    color: ${({$on:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,Kt=_.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,qt=_(je)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,Jt=_(Te)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,Yt=_(Ae)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Xt=_.div`
    flex: 1;
`,Zt=_(Ee)`
    min-width: 74px;
    padding: 6px 14px;
    border-color: var(--border-color-hover);
    color: var(--text-primary);
    transition: background 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.5;
    }
`,Qt=_(Zt)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function $t(){let e=m(),[t,n]=(0,q.useState)(null);(0,q.useEffect)(()=>I(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&g.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,J.jsx)(Fe,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function en({query:e,mode:n,matchCase:o,regex:c,total:u,current:d,focusToken:f,compact:p=!1,placeholder:h,onQuery:g,onPrevious:_,onNext:v,onMatchCase:y,onRegex:b,onMode:x,onClose:S,onSelectMatches:C}){let w=m(),T=(0,q.useRef)(null),E=h??w(`search_this_folder`);(0,q.useEffect)(()=>{let e=T.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[f]);let D=e=>{e(),T.current?.focus()};return(0,J.jsxs)(tn,{children:[(0,J.jsx)(r,{}),(0,J.jsx)(nn,{"aria-label":E,onChange:e=>g(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?_():v()),e.key===`Escape`&&(e.preventDefault(),S())},placeholder:E,ref:T,spellCheck:!1,value:e}),!p&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(rn,{children:u===0?`0/0`:`${d+1}/${u}`}),C&&(0,J.jsx)(an,{disabled:u===0,onClick:C,title:w(`select_all_matches`),type:`button`,children:(0,J.jsx)(t,{size:12})}),(0,J.jsx)(an,{$chevron:!0,onClick:()=>D(_),title:w(`previous_match_shift_enter`),type:`button`,children:(0,J.jsx)(l,{size:12})}),(0,J.jsx)(an,{$chevron:!0,$down:!0,onClick:()=>D(v),title:w(`next_match_enter`),type:`button`,children:(0,J.jsx)(l,{size:12})})]}),(0,J.jsx)(on,{$on:o,onClick:()=>D(y),title:w(`match_case`),type:`button`,children:`Aa`}),(0,J.jsx)(on,{$on:c,onClick:()=>D(b),title:w(`regular_expression`),type:`button`,children:`.*`}),!p&&(0,J.jsx)(sn,{$on:n===`hide`,onClick:()=>D(x),title:w(n===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:n===`hide`?(0,J.jsx)(s,{size:12}):(0,J.jsx)(a,{size:12})}),(0,J.jsx)(an,{onClick:S,title:w(`close_search_esc`),type:`button`,children:(0,J.jsx)(i,{size:12})})]})}var tn=_.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${S}
    color: var(--text-muted);
    ${h}
`,nn=_.input`
    width: 180px;
    padding: 4px 2px;
    border: 0;
    background: transparent;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 12px;
    outline: none;

    &::placeholder {
        color: var(--text-muted);
    }
`,rn=_.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,an=_.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;

    svg {
        transform: ${({$chevron:e,$down:t})=>e?`rotate(${t?`90deg`:`-90deg`})`:`none`};
    }

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:disabled {
        background: transparent;
        color: var(--text-secondary);
        opacity: 0.35;
        cursor: default;
    }
`,on=_.button`
    min-width: 24px;
    height: 22px;
    padding: 0 4px;
    border: 1px solid ${({$on:e})=>e?`var(--border-color-focus)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.18)`:`transparent`};
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font-family: var(--font-mono);
    font-size: 10px;
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
    }
`,sn=_(on)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function cn(){let[e,t]=(0,q.useState)(!1),[n,r]=(0,q.useState)(!1);return(0,q.useEffect)(()=>{if(!g.available)return;let e=!1;fe().then(n=>{e||t(n.rounded===!0)},()=>void 0);let n=g.on(e=>{let t=e;t.type===`window.state`&&typeof t.data?.maximized==`boolean`&&r(t.data.maximized)});return()=>{e=!0,n()}},[]),(0,q.useEffect)(()=>{document.documentElement.classList.toggle(`window-rounded`,e)},[e]),e&&!n}function ln({path:n,label:r,icon:a,focusToken:o,onNavigate:s,onContextMenu:c}){let f=m(),h=K(),[g,_]=(0,q.useState)(!1),[v,y]=(0,q.useState)(``),[b,x]=(0,q.useState)([]),[S,C]=(0,q.useState)(0),[w,T]=(0,q.useState)(null),[E,D]=(0,q.useState)(null),O=et(),k=(0,q.useRef)(null),ee=(0,q.useRef)(null),A=(0,q.useRef)(0),j=P(n),M=j?O[`${j.deviceId}/${j.shareId}`]??null:null;(0,q.useEffect)(()=>{g||y(dn(n))},[n,g]),(0,q.useEffect)(()=>{o&&o!==A.current&&(A.current=o,y(dn(n)),_(!0))},[o,n]),(0,q.useEffect)(()=>{g&&k.current?.select()},[g]),(0,q.useEffect)(()=>{if(!g)return;let e=()=>_(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[g]);let te=()=>{y(dn(n)),_(!0)},N=e=>{let t=v.trim(),r=!!(e?.ctrlKey||e?.metaKey);_(!1),t.length>0&&(t!==n||r)&&s(t,r)};(0,q.useEffect)(()=>{if(!g){x([]);return}let e=mn(v);if(!e){x([]);return}let t=new AbortController,n=window.setTimeout(()=>{z(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));x(i),C(0)},()=>{t.signal.aborted||x([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[v,g]);let ne=(e,t=!1)=>{_(!1),s(e.path,t)};if((0,q.useLayoutEffect)(()=>{if(!g){T(null);return}let e=()=>{let e=ee.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);T({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[g]),g)return(0,J.jsxs)(bn,{onPointerDown:e=>e.stopPropagation(),ref:ee,children:[(0,J.jsxs)(wn,{children:[(0,J.jsx)(`input`,{onChange:e=>y(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&b.length>0)e.preventDefault(),C(e=>(e+1)%b.length);else if(e.key===`ArrowUp`&&b.length>0)e.preventDefault(),C(e=>(e-1+b.length)%b.length);else if(e.key===`Tab`&&b.length>0){e.preventDefault();let t=b[Math.min(S,b.length-1)];y(`${dn(t.path)}/`)}else e.key===`Enter`?b.length>0?ne(b[Math.min(S,b.length-1)],e.ctrlKey||e.metaKey):N(e):e.key===`Escape`&&(b.length>0?x([]):_(!1))},ref:k,spellCheck:!1,value:v}),(0,J.jsx)(Ne,{onClick:()=>_(!1),title:f(`cancel`),type:`button`,children:(0,J.jsx)(i,{size:12})}),(0,J.jsx)(Ne,{$apply:!0,onClick:N,onPointerDown:e=>e.stopPropagation(),title:f(`open_this_path`),type:`button`,children:(0,J.jsx)(t,{size:14})})]}),b.length>0&&w&&(0,ot.createPortal)((0,J.jsx)(xn,{onPointerDown:e=>e.stopPropagation(),style:{left:w.left,top:w.top,width:w.width},children:b.map((e,t)=>(0,J.jsxs)(Sn,{$active:t===S,onClick:t=>ne(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>C(t),type:`button`,children:[(0,J.jsx)(G,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,J.jsx)(Cn,{children:e.name})]},e.path))}),document.body)]});let F=r?[{label:r,path:n,icon:a}]:un(n,M)??pn(n,h.places);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(hn,{onClick:te,title:f(`click_to_type_a_path`),children:F.map((e,t)=>(0,J.jsxs)(gn,{$last:t===F.length-1,children:[t>0&&(0,J.jsx)(vn,{children:(0,J.jsx)(l,{size:9})}),(0,J.jsxs)(yn,{onClick:t=>{t.stopPropagation();let r=t.ctrlKey||t.metaKey;(r||e.path!==n)&&s(e.path,r)},onContextMenu:t=>{t.preventDefault(),t.stopPropagation(),c?c(e.path,t.clientX,t.clientY):D({x:t.clientX,y:t.clientY,path:e.path})},type:`button`,children:[e.place?(0,J.jsx)(_n,{children:(0,J.jsx)(W,{place:e.place,size:13})}):e.icon&&(0,J.jsx)(_n,{children:e.icon}),e.label]})]},e.path))}),E&&(0,J.jsx)(Se,{items:[{label:f(`open`),icon:(0,J.jsx)(p,{size:14}),onSelect:()=>s(E.path)},{label:f(`open_in_new_tab`),icon:(0,J.jsx)(e,{size:14}),onSelect:()=>s(E.path,!0)},{label:f(`copy_as_path`),icon:(0,J.jsx)(u,{size:14}),separatorBefore:!0,onSelect:()=>void xe(E.path)},...Le(E.path)?[]:[{label:f(`properties`),icon:(0,J.jsx)(d,{size:14}),onSelect:()=>void pe([E.path])}]],onClose:()=>D(null),x:E.x,y:E.y})]})}function un(e,t){let r=P(e);if(!r)return null;let i=F(r.deviceId,r.shareId),a=[{label:t?.device??r.deviceId,path:i,icon:(0,J.jsx)(n,{size:13})},{label:t?.share??r.shareId,path:i}],o=i;for(let e of r.path.split(`/`).filter(Boolean))o=`${o}/${encodeURIComponent(e)}`,a.push({label:e,path:o});return a}function dn(e){return A(e)===`\\`?e.replace(/\\/g,`/`):e}function fn(e){let t=A(e),n=t===`/`?e.split(`/`).filter(e=>e.length>0):e.split(/[\\/]/).filter(e=>e.length>0),r=[];if(t===`/`){let t=e.startsWith(`/`);t&&r.push({label:`/`,path:`/`});let i=t?`/`:``;for(let e of n)i=i===`/`?`/${e}`:i.length===0?e:`${i}/${e}`,r.push({label:e,path:i});return r}let i=``;return n.forEach((e,t)=>{i=t===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`,r.push({label:e,path:i})}),r}function pn(e,t){let n=fn(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>R(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function mn(e){if(Le(e)||ee(e))return null;let t=A(e)===`/`?e.lastIndexOf(`/`):Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var hn=_.div`
    display: flex;
    align-items: center;
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 10px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    overflow: hidden;
    cursor: text;
    font-family: var(--font-path), var(--font-cjk);
    transition: border-color 130ms ease, background 130ms ease, box-shadow 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        background: var(--bg-input);
        box-shadow: inset 0 0 0 1px rgba(var(--accent-secondary-rgb), 0.08);
    }
`,gn=_.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,_n=_.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,vn=_.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,yn=_.button`
    display: inline-flex;
    align-items: center;
    padding: 4px 8px;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: -1px;
    }
`,bn=_.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,xn=_.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${S}
    animation: yafm-path-in 130ms cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: top left;

    @keyframes yafm-path-in {
        from {
            opacity: 0;
            transform: translateY(-4px) scale(0.99);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }
`,Sn=_.button`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 6px 8px;
    border: 0;
    border-radius: var(--radius-sm);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`transparent`};
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;
    transition: background 100ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.14);
    }
`,Cn=_.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wn=_(Me)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 4px 0 10px;
    border-radius: var(--radius-md);
    gap: 4px;

    input {
        flex: 1;
        min-width: 0;
        font-family: var(--font-mono);
        font-size: 12px;
    }
`;function Tn(e,t,n,r){if(t.id===`quick`){let t=e.quickAccess??r,i=t.filter(e=>!R(e,n));return i.length===t.length?e:{...e,quickAccess:i}}let i=e.panelPlaces?.[t.id]??t.places??[],a=i.filter(e=>!R(e,n));return a.length===i.length?e:{...e,panelPlaces:{...e.panelPlaces,[t.id]:a}}}var En=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function Z(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{En(t)&&e(t)}}}function Dn(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}function On({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:o=``,version:s=0,historyVersion:l=0,hiddenViews:u=[],hiddenPanels:p=[],asideRef:h,platform:_,favoritePaths:y=[],onAddFavorite:x,onRemoveFavorite:S,onSettingsChanged:C,onNavigate:w,onOpenView:T}){let[E,O]=(0,q.useState)([]),[k,ee]=(0,q.useState)(null),A=m(),[j,M]=(0,q.useState)(null),P=(0,q.useRef)(null),F=(0,q.useRef)(0),re=(0,q.useRef)(Promise.resolve()),ie=K(),ae=(0,q.useMemo)(()=>new Set(y.map(te)),[y]);(0,q.useEffect)(()=>{let e=!0,t=F.current;return se().then(n=>{e&&F.current===t&&(P.current=n,M(n),O(_e(n,o).filter(e=>e.pinned)))},()=>{e&&F.current===t&&(P.current=null,M(null),O([]))}),()=>{e=!1}},[s,o]),(0,q.useEffect)(()=>{if(!g.available)return;let e=E.filter(e=>e.kind===`folder`).map(e=>e.path||o).filter(e=>e.length>0);return g.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>g.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[E,o]);let I=a===`files`,L=(e,t)=>{ee({...Dn(e),items:t})},z=(e,t)=>{L(e,Ge(A,()=>T(t,!1),()=>T(t,!0)))},B=(e,t,n,r)=>{let i=ae.has(te(t)),a=r.favorite!==!1&&(i?S:x)?{active:i,onSelect:()=>i?S?.([t]):x?.([t])}:void 0;L(e,Ue(A,{path:t,isDirectory:n,local:r.local,platform:_,onOpen:r.onOpen,onOpenInNewTab:r.onOpenInNewTab,favorite:a,remove:r.remove}))},V=e=>{F.current+=1,P.current=e,M(e),O(_e(e,o).filter(e=>e.pinned))},le=async()=>{try{V(await se())}catch{}},ue=(t,n)=>{re.current=re.current.then(async()=>{let r=P.current;if(!r)return;let i=Tn(r,t,n,e.map(e=>e.path));if(i!==r){try{V(await ce(i))}catch{await le();return}C?.()}}).catch(()=>void 0)};return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(Ln,{ref:h,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,J.jsxs)(Rn,{children:[!u.includes(`home`)&&(0,J.jsxs)(Q,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>T(`home`,U(e)),...Z(e=>z(e,`home`)),title:A(`overview`),type:`button`,children:[(0,J.jsx)(b,{}),(0,J.jsx)($,{children:A(`overview`)})]}),!u.includes(`recycle`)&&(0,J.jsxs)(Q,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>T(`recycle`,U(e)),...Z(e=>z(e,`recycle`)),title:A(`recycle_bin`),type:`button`,children:[(0,J.jsx)(c,{}),(0,J.jsx)($,{children:A(`recycle_bin`)})]}),!u.includes(`gallery`)&&(0,J.jsxs)(Q,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>T(`gallery`,U(e)),...Z(e=>z(e,`gallery`)),title:A(`gallery`),type:`button`,children:[(0,J.jsx)(f,{}),(0,J.jsx)($,{children:A(`gallery`)})]}),!u.includes(`history`)&&(0,J.jsxs)(Q,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>T(`history`,U(e)),...Z(e=>z(e,`history`)),title:A(`history`),type:`button`,children:[(0,J.jsx)(v,{}),(0,J.jsx)($,{children:A(`history`)})]})]}),E.filter(e=>!p.includes(e.kind)).map(a=>(0,J.jsxs)(Bn,{children:[(0,J.jsxs)(Q,{as:`div`,$active:!1,children:[(0,J.jsx)(Un,{children:(0,J.jsx)(he,{panel:a,size:16})}),(0,J.jsx)($,{children:A(a.title)})]}),(0,J.jsx)(Vn,{children:(0,J.jsxs)(Hn,{"data-scrollbar":`none`,children:[a.kind===`quick`&&ge(a,e,j).map(e=>(0,J.jsxs)(Q,{$active:I&&R(i,e.path),"data-sidebar-active":I&&R(i,e.path)?`true`:void 0,onClick:t=>w(e.path,U(t)),...Z(t=>B(t,e.path,!0,{onOpen:()=>w(e.path,!1),onOpenInNewTab:()=>w(e.path,!0),remove:C?{label:`remove_from_quick_access`,onSelect:()=>ue(a,e.path)}:void 0})),title:e.path,type:`button`,children:[(0,J.jsx)(W,{place:e}),(0,J.jsx)($,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=Ce(ie,e.path);return(0,J.jsxs)(Q,{$active:I&&R(i,e.path),onClick:t=>e.isDirectory?w(e.path,U(t)):void H(e.path),...Z(t=>B(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?w(e.path,!1):void H(e.path),onOpenInNewTab:e.isDirectory?()=>w(e.path,!0):void 0})),title:e.path,type:`button`,children:[t&&ie.useIcons?(0,J.jsx)(W,{place:t}):(0,J.jsx)(G,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,J.jsx)($,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,J.jsx)(Mn,{historyVersion:l,onNavigate:w,onPathMenu:B}),a.kind===`drives`&&t.map(e=>{let t=Ve(e),n=t&&e.totalSize>0?1-e.freeSpace/e.totalSize:0,r=Math.round(Math.min(Math.max(n,0),1)*100),a=ne(n);return(0,J.jsxs)(Q,{$active:I&&R(i,e.name),onClick:t=>w(e.name,U(t)),...Z(t=>B(t,e.name,!0,{favorite:!1,onOpen:()=>w(e.name,!1),onOpenInNewTab:()=>w(e.name,!0)})),title:e.name,type:`button`,children:[t&&(0,J.jsx)(Gn,{"aria-hidden":`true`,children:(0,J.jsx)(Kn,{style:{width:`${r}%`,background:a}})}),(0,J.jsxs)(qn,{children:[(0,J.jsx)(He,{drive:e}),(0,J.jsxs)(Jn,{children:[(0,J.jsxs)(Yn,{children:[(0,J.jsx)(Xn,{children:oe(e)}),t&&(0,J.jsxs)(Zn,{$ink:D(n),children:[r,`%`]})]}),(0,J.jsx)(Qn,{children:t?`${N(e.freeSpace)} free`:We(e)})]})]})]},e.name)}),kn.includes(a.kind)&&t.filter(e=>e.kind===a.kind).map(e=>(0,J.jsx)(Q,{$active:I&&R(i,e.name),"data-sidebar-active":I&&R(i,e.name)?`true`:void 0,onClick:t=>w(e.name,U(t)),...Z(t=>B(t,e.name,!0,{favorite:!1,onOpen:()=>w(e.name,!1),onOpenInNewTab:()=>w(e.name,!0)})),title:e.name,type:`button`,children:(0,J.jsxs)(qn,{children:[(0,J.jsx)(He,{drive:e}),(0,J.jsxs)(Jn,{children:[(0,J.jsx)(Yn,{children:(0,J.jsx)(Xn,{children:oe(e)})}),(0,J.jsx)(Qn,{children:We(e)})]})]})},e.name)),a.kind===`favorites`&&(0,J.jsx)(Pn,{favorites:j?.favorites??[],onNavigate:w,onPathMenu:B}),a.kind===`share`&&(0,J.jsx)(Nn,{onNavigate:w,onPathMenu:B}),a.kind===`folder`&&(0,J.jsx)(Fn,{onNavigate:w,onPathMenu:B,path:a.path||o})]})})]},a.id)),!u.includes(`settings`)&&(0,J.jsx)(zn,{children:(0,J.jsxs)(Q,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>T(`settings`,U(e)),...Z(e=>z(e,`settings`)),title:A(`settings`),type:`button`,children:[(0,J.jsx)(d,{}),(0,J.jsx)($,{children:A(`settings`)})]})})]}),k&&(0,J.jsx)(Se,{items:k.items,onClose:()=>ee(null),x:k.x,y:k.y})]})}var kn=[`network`,`cloud`,`wsl`],An=10,jn=40;function Mn({historyVersion:e=0,onNavigate:t,onPathMenu:n}){let r=m(),[i,a]=(0,q.useState)(null),o=K();return(0,q.useEffect)(()=>{de().then(a,()=>a([]))},[e]),(i??[]).slice(0,15).map(e=>{let i=Ce(o,e.path);return(0,J.jsxs)(Q,{$active:!1,onClick:n=>t(e.path,U(n)),...Z(r=>n(r,e.path,!0,{onOpen:()=>t(e.path,!1),onOpenInNewTab:()=>t(e.path,!0)})),title:M(r,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[i&&o.useIcons?(0,J.jsx)(W,{place:i}):(0,J.jsx)(G,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,J.jsx)($,{children:i?.name||e.name})]},e.path)})}function Nn({onNavigate:e,onPathMenu:t}){let r=m(),[i,a]=(0,q.useState)(null);(0,q.useEffect)(()=>{ve().then(a,()=>a([]))},[]),(0,q.useEffect)(()=>g.on(e=>{e.type===`share.peers`&&ve().then(a,()=>void 0)}),[]);let o=(i??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return o.length===0?(0,J.jsx)(Q,{as:`div`,$active:!1,children:(0,J.jsx)($,{children:r(`nothing_is_shared_yet`)})}):(0,J.jsx)(J.Fragment,{children:o.map(({peer:r,share:i})=>(0,J.jsxs)(Q,{$active:!1,onClick:t=>e(F(r.id,i.id),U(t)),...Z(n=>t(n,F(r.id,i.id),!0,{local:!1,favorite:!1,onOpen:()=>e(F(r.id,i.id),!1),onOpenInNewTab:()=>e(F(r.id,i.id),!0)})),title:`${r.name} · ${i.name}`,type:`button`,children:[(0,J.jsx)(n,{size:16}),(0,J.jsxs)($,{children:[i.name,(0,J.jsx)(Wn,{children:r.name})]})]},`${r.id}:${i.id}`))})}function Pn({favorites:e,onNavigate:t,onPathMenu:n}){let r=m(),i=K();return e.length===0?(0,J.jsx)(Q,{as:`div`,$active:!1,children:(0,J.jsx)($,{children:r(`no_favorites_yet`)})}):(0,J.jsx)(J.Fragment,{children:e.map(e=>{let r=Ce(i,e.path);return(0,J.jsxs)(Q,{$active:!1,onClick:n=>e.isDirectory?t(e.path,U(n)):void H(e.path),...Z(r=>n(r,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?t(e.path,!1):void H(e.path),onOpenInNewTab:e.isDirectory?()=>t(e.path,!0):void 0})),title:e.path,type:`button`,children:[r&&i.useIcons?(0,J.jsx)(W,{place:r}):(0,J.jsx)(G,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,J.jsx)($,{children:r?.name||e.name})]},e.path)})})}function Fn({path:e,onNavigate:t,onPathMenu:n}){let[r,i]=(0,q.useState)(null);(0,q.useEffect)(()=>{e&&(i(null),le(e,!1).then(i,()=>i(null)))},[e]),(0,q.useEffect)(()=>{if(e&&g.available)return I(`fs.changed`,t=>{typeof t?.path==`string`&&R(t.path,e)&&le(e,!1,!1,0,void 0,void 0,!0).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,An),s=a.filter(e=>!e.isDirectory).slice(0,jn);return(0,J.jsxs)(J.Fragment,{children:[o.map(e=>(0,J.jsx)(In,{entry:e,onNavigate:t,onPathMenu:n},e.fullPath)),s.map(e=>(0,J.jsx)(In,{entry:e,onNavigate:t,onPathMenu:n},e.fullPath))]})}function In({entry:e,onNavigate:t,onPathMenu:n}){let r=K(),i=Ce(r,e.fullPath);return(0,J.jsxs)(Q,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,U(n)):void H(e.fullPath),...Z(r=>n(r,e.fullPath,e.isDirectory,{onOpen:()=>e.isDirectory?t(e.fullPath,!1):void H(e.fullPath),onOpenInNewTab:e.isDirectory?()=>t(e.fullPath,!0):void 0})),title:e.fullPath,type:`button`,children:[i&&r.useIcons?(0,J.jsx)(W,{place:i}):(0,J.jsx)(G,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,J.jsx)($,{children:i?.name||e.name})]})}var Ln=_.aside`
    position: absolute;
    z-index: 20;
    top: 8px;
    bottom: 8px;
    left: 8px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 52px;
    padding: 10px 8px;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), 0.78);
    backdrop-filter: blur(16px) saturate(115%);
    -webkit-backdrop-filter: blur(16px) saturate(115%);
    box-shadow: var(--shadow-float);
    transition: width 150ms ease, padding 150ms ease, box-shadow 150ms ease, background 150ms ease;

    html.has-wallpaper & {
        background: rgba(var(--bg-rgb), 0.52);
    }

    &::-webkit-scrollbar {
        display: none;
    }

    &:hover,
    &:focus-within {
        width: 228px;
        padding: 10px 10px;
        background: rgba(var(--bg-rgb), 0.90);
        box-shadow: var(--shadow-menu), 0 0 28px rgba(var(--accent-secondary-rgb), 0.06);
        overflow-y: auto;
        scrollbar-width: none;
    }

    &:not(:hover):not(:focus-within) ${()=>Wn} {
        display: none;
    }

    &:hover ${()=>$},
    &:focus-within ${()=>$} {
        opacity: 1;
    }
`,Rn=_.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,zn=_(Rn)`
    margin-top: auto;
`,Bn=_.div`
    display: flex;
    flex-direction: column;
`,Vn=_.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Ln}:hover ${Bn}:hover > &,
    ${Ln}:focus-within ${Bn}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Hn=_.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-height: 0;
    max-height: 40vh;
    padding-left: 10px;
    overflow-y: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        width: 0;
    }
`,Q=_.button`
    position: relative;
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    padding: 7px 8px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 12.5px;
    text-align: left;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease, transform 130ms ease;

    &::before {
        content: "";
        position: absolute;
        z-index: 2;
        left: -1px;
        top: 50%;
        width: 2px;
        height: 0;
        border-radius: 2px;
        background: var(--accent-primary);
        transform: translateY(-50%);
        transition: height 160ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    ${({$active:e})=>e&&`&::before { height: 56%; }`}
    svg {
        flex-shrink: 0;
        color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
        transition: color 130ms ease, transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
        transform: scale(${({$active:e})=>e?1.08:1});
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        border-color: var(--border-color);
        color: var(--text-primary);

        svg {
            transform: scale(1.08);
        }
    }

    &:active {
        transform: scale(0.99);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,Un=_.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;

    img {
        width: 16px;
        height: 16px;
        object-fit: contain;
    }
`,$=_.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wn=_.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Gn=_.span`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,Kn=_.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,qn=_.span`
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    min-width: 0;
    color: var(--text-primary);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);

    svg {
        color: inherit;
        opacity: 0.9;
    }
`,Jn=_($)`
    flex: 1;
`,Yn=_.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Xn=_.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zn=_.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    opacity: 0.85;
    transition: color 130ms ease;
`,Qn=_(Wn)`
    color: inherit;
    opacity: 0.78;
`;export{$t as a,st as c,rt as d,it as f,en as i,at as l,et as m,ln as n,Et as o,tt as p,cn as r,xt as s,On as t,nt as u};