import{D as e,Et as t,F as n,G as r,H as i,It as a,J as o,K as s,O as c,P as l,St as u,Tt as d,Z as f,at as p,b as m,f as h,ft as g,gn as _,k as v,ln as y,pn as b,q as x,r as S,rt as C,un as w,v as T,vn as E,xn as D}from"./panel-C2XFgkgh.js";import{C as O,E as ee,F as k,I as A,L as j,M as te,N as ne,P as M,d as N,g as P,j as F,k as I,p as re,v as L,w as ie,x as ae}from"./theme-Dv0UyHvj.js";import{R,U as oe,_ as se,g as z,lt as B,p as ce,q as le,st as ue,w as V}from"./files-M5KOHNdw.js";import{t as de}from"./notifications-C3px5vD9.js";import{A as fe,n as pe}from"./dialogs-R6X8peSw.js";import{C as me,D as he,T as ge,Z as H,o as _e}from"./share-DqrFrff4.js";import{a as ve,r as ye}from"./storage-DLJNkAnr.js";import{c as be,s as xe}from"./grouping-ChsdQIg2.js";import{l as U,n as W,t as G,u as K}from"./PathIcon-BVLr5iGI.js";import{o as Se}from"./atoms-bhPFQihN.js";import{n as Ce,o as we,s as Te}from"./buttons-CjnqyUoR.js";import{i as Ee,n as De,r as Oe,t as ke}from"./dialog-C_FtLOEk.js";import{i as Ae,r as je,t as Me}from"./inputs-D-E-QWJJ.js";import{n as Ne,t as Pe}from"./ConfirmDialog-A6fwC3GY.js";import{r as Fe,t as Ie}from"./views-C7FQwRTp.js";import{a as Le,i as Re}from"./concepts-CWJ2Eqdw.js";import{n as ze}from"./ViewMenu-Y2Go7oXT.js";import{n as Be,r as Ve}from"./EntryMenu-C6pyZ6N6.js";var q=D(E(),1),He={},Ue=!1,We=new Set;function Ge(e){He=e;for(let e of We)e()}async function Ke(){let e=await _e(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Ge(t)}function qe(){Ue||(Ue=!0,Ke().catch(()=>void 0),b.on(e=>{e.type===`share.peers`&&Ke().catch(()=>void 0)}))}function Je(e){return qe(),We.add(e),()=>{We.delete(e)}}var Ye=()=>He;function Xe(){return(0,q.useSyncExternalStore)(Je,Ye)}var Ze={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},J=w();function Qe({location:e,size:t=13}){switch(Fe(e)){case`home`:return(0,J.jsx)(C,{size:t});case`settings`:return(0,J.jsx)(f,{size:t});case`recycle`:return(0,J.jsx)(a,{size:t});case`gallery`:return(0,J.jsx)(o,{size:t});default:return ae(e)?(0,J.jsx)(T,{size:t}):(0,J.jsx)(o,{size:t})}}function $e(e){return N(e)}function et(){let e=y(),t=Xe();return n=>{let r=Fe(n);return r?e(Ze[r]):A(n,t)??$e(n)}}function tt({settings:e,theme:t,bounds:n=null}){let r=e?.backgroundSource??null,i=r?.startsWith(`url:`)?r.slice(4):O(r)?r:null,a=r?.startsWith(`file:`)?r.slice(5):null,o=B(a),s=r?.startsWith(`builtin:`)?Re(r,t):i??o,c=i===null?a===null?r!==null&&Le(r):ie(a):ie(i.split(/[?#]/)[0]);if(!r||!s)return null;let l=e?.backgroundBlur??R().backgroundBlur,u=e?.backgroundSaturation??R().backgroundSaturation,d=e?.backgroundBrightness??R().backgroundBrightness;return(0,J.jsx)(ze,{blur:l,bounds:n,brightness:d,saturation:u,url:s,video:c})}var nt=j();function rt({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=y(),s=(0,q.useRef)(null),[c,l]=(0,q.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return Ne({onCancel:i,initialFocus:s}),(0,q.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,nt.createPortal)((0,J.jsx)(Oe,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,J.jsxs)(st,{role:`alertdialog`,"aria-modal":`true`,children:[(0,J.jsx)(Ee,{children:o(`protected_folder`)}),(0,J.jsx)(ct,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,J.jsx)(lt,{children:t.map(e=>(0,J.jsxs)(ut,{children:[(0,J.jsx)(dt,{children:e.path}),(0,J.jsx)(ft,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,J.jsx)(pt,{children:it(o,u,r??!1)}),(0,J.jsx)(mt,{children:at(o,u)}),(0,J.jsx)(ht,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,J.jsxs)(ke,{children:[(0,J.jsx)(Te,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,J.jsx)(gt,{disabled:c>0,onClick:a,type:`button`,children:c>0?ot(o,u,c):ot(o,u,0)})]})]})}),document.body)}function it(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function at(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function ot(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var st=_(De)`
    width: min(560px, 100%);
`,ct=_.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,lt=_.div`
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
`,ut=_.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,dt=_.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,ft=_.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,pt=_.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,mt=_.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,ht=_.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,gt=_(Ce)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function _t(){let e=y(),[t,n]=(0,q.useState)(null),r=(0,q.useRef)(null),i=(0,q.useRef)(null);(0,q.useEffect)(()=>(pe(e=>new Promise(t=>{r.current=t,n(e)})),()=>pe(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return Ne({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,nt.createPortal)((0,J.jsx)(Oe,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,J.jsxs)(vt,{role:`alertdialog`,"aria-modal":`true`,children:[(0,J.jsx)(Ee,{children:e(`notice`)}),(0,J.jsx)(yt,{children:t}),(0,J.jsx)(ke,{children:(0,J.jsx)(Te,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var vt=_(De)`
    width: min(440px, 100%);
`,yt=_.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,bt=`yafm.conflicts.last`;function xt(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function St({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=y(),c=(r?xt(ye(bt)):null)??xt(n),[l,u]=(0,q.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,q.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return Ne({onCancel:()=>i(null),initialFocus:d}),(0,nt.createPortal)((0,J.jsx)(Oe,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,J.jsxs)(wt,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,J.jsxs)(Tt,{children:[(0,J.jsx)(Et,{children:a??s(`copy_conflicts`)}),(0,J.jsx)(Dt,{children:o??(0,J.jsxs)(J.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,J.jsxs)(Nt,{children:[(0,J.jsx)(Pt,{children:s(`apply_to_all`)}),(0,J.jsx)(X,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,J.jsx)(X,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,J.jsx)(X,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,J.jsx)(Ot,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,J.jsxs)(kt,{children:[(0,J.jsxs)(At,{children:[(0,J.jsxs)(jt,{title:e.source,children:[(0,J.jsx)(Ct,{directory:e.directory,path:e.source}),(0,J.jsx)(Ft,{children:e.name})]}),(0,J.jsx)(Mt,{children:`→`}),(0,J.jsxs)(jt,{title:e.destination,children:[(0,J.jsx)(Ct,{directory:e.directory,path:e.destination}),(0,J.jsx)(Ft,{children:e.name})]}),e.samePath?(0,J.jsx)(Lt,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,J.jsx)(It,{$older:!1,$newer:!1}):(0,J.jsx)(It,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,J.jsxs)(Rt,{children:[(0,J.jsx)(`span`,{}),(0,J.jsx)(zt,{children:s(`source`)}),(0,J.jsx)(zt,{children:s(`destination`)}),(0,J.jsxs)(Bt,{children:[s(`modified`),n&&(0,J.jsxs)(J.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,J.jsx)(Y,{$new:a,children:L(e.sourceModified)}),(0,J.jsx)(Y,{$new:i,children:e.targetModified>0?L(e.targetModified):`—`}),(0,J.jsxs)(Bt,{children:[s(`created`),r&&(0,J.jsxs)(J.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,J.jsx)(Y,{$new:o,children:L(e.sourceCreated)}),(0,J.jsx)(Y,{$new:c,children:e.targetCreated>0?L(e.targetCreated):`—`}),!e.directory&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(Bt,{children:s(`size`)}),(0,J.jsx)(Y,{$new:e.sourceSize>e.targetSize,children:P(e.sourceSize)}),(0,J.jsx)(Y,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?P(e.targetSize):`—`})]})]}),(0,J.jsxs)(Vt,{children:[(0,J.jsx)(X,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,J.jsx)(X,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,J.jsx)(X,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,J.jsxs)(Ht,{children:[(0,J.jsx)(Ut,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,J.jsx)(Wt,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,J.jsx)(Lt,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,J.jsxs)(Gt,{children:[(0,J.jsx)(Kt,{}),(0,J.jsx)(qt,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,J.jsx)(Jt,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];ve(bt,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Ct({path:e,directory:t}){let n=ue(e??null,t);return n?(0,J.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,J.jsx)(o,{size:22}):(0,J.jsx)(x,{size:22})}var wt=_(De)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,Tt=_.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Et=_.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Dt=_.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Ot=_.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,kt=_.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,At=_.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,jt=_.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Mt=_.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Nt=_.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Pt=_.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Ft=_.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,It=_.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Lt=_.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Rt=_.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,zt=_.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Bt=_.span`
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
`,Vt=_.div`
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
`,Ht=_.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,Ut=_(Ae)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,Wt=_(we)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,Gt=_(ke)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Kt=_.div`
    flex: 1;
`,qt=_(Te)`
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
`,Jt=_(qt)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function Yt(){let e=y(),[t,n]=(0,q.useState)(null);(0,q.useEffect)(()=>de(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&b.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,J.jsx)(Pe,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Xt({query:t,mode:i,matchCase:a,regex:o,total:l,current:u,focusToken:f,compact:p=!1,placeholder:m,onQuery:h,onPrevious:g,onNext:_,onMatchCase:v,onRegex:b,onMode:x,onClose:S,onSelectMatches:C}){let w=y(),T=(0,q.useRef)(null),E=m??w(`search_this_folder`);(0,q.useEffect)(()=>{let e=T.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[f]);let D=e=>{e(),T.current?.focus()};return(0,J.jsxs)(Zt,{children:[(0,J.jsx)(d,{}),(0,J.jsx)(Qt,{"aria-label":E,onChange:e=>h(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?g():_()),e.key===`Escape`&&(e.preventDefault(),S())},placeholder:E,ref:T,spellCheck:!1,value:t}),!p&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)($t,{children:l===0?`0/0`:`${u+1}/${l}`}),C&&(0,J.jsx)(en,{disabled:l===0,onClick:C,title:w(`select_all_matches`),type:`button`,children:(0,J.jsx)(e,{size:12})}),(0,J.jsx)(en,{$chevron:!0,onClick:()=>D(g),title:w(`previous_match_shift_enter`),type:`button`,children:(0,J.jsx)(c,{size:12})}),(0,J.jsx)(en,{$chevron:!0,$down:!0,onClick:()=>D(_),title:w(`next_match_enter`),type:`button`,children:(0,J.jsx)(c,{size:12})})]}),(0,J.jsx)(tn,{$on:a,onClick:()=>D(v),title:w(`match_case`),type:`button`,children:`Aa`}),(0,J.jsx)(tn,{$on:o,onClick:()=>D(b),title:w(`regular_expression`),type:`button`,children:`.*`}),!p&&(0,J.jsx)(nn,{$on:i===`hide`,onClick:()=>D(x),title:w(i===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:i===`hide`?(0,J.jsx)(s,{size:12}):(0,J.jsx)(r,{size:12})}),(0,J.jsx)(en,{onClick:S,title:w(`close_search_esc`),type:`button`,children:(0,J.jsx)(n,{size:12})})]})}var Zt=_.div`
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
`,Qt=_.input`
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
`,$t=_.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,en=_.button`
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
`,tn=_.button`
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
`,nn=_(tn)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function rn({path:t,label:r,icon:i,focusToken:a,onNavigate:o,onContextMenu:s}){let d=y(),p=K(),[h,g]=(0,q.useState)(!1),[_,v]=(0,q.useState)(``),[b,x]=(0,q.useState)([]),[S,C]=(0,q.useState)(0),[w,T]=(0,q.useState)(null),[E,D]=(0,q.useState)(null),O=Xe(),ee=(0,q.useRef)(null),k=(0,q.useRef)(null),A=(0,q.useRef)(0),j=M(t),te=j?O[`${j.deviceId}/${j.shareId}`]??null:null;(0,q.useEffect)(()=>{h||v(t.replace(/\\/g,`/`))},[t,h]),(0,q.useEffect)(()=>{a&&a!==A.current&&(A.current=a,v(t.replace(/\\/g,`/`)),g(!0))},[a,t]),(0,q.useEffect)(()=>{h&&ee.current?.select()},[h]),(0,q.useEffect)(()=>{if(!h)return;let e=()=>g(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[h]);let ne=()=>{v(t.replace(/\\/g,`/`)),g(!0)},N=e=>{let n=_.trim(),r=!!(e?.ctrlKey||e?.metaKey);g(!1),n.length>0&&(n!==t||r)&&o(n,r)};(0,q.useEffect)(()=>{if(!h){x([]);return}let e=cn(_);if(!e){x([]);return}let t=new AbortController,n=window.setTimeout(()=>{se(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));x(i),C(0)},()=>{t.signal.aborted||x([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[_,h]);let P=(e,t=!1)=>{g(!1),o(e.path,t)};if((0,q.useLayoutEffect)(()=>{if(!h){T(null);return}let e=()=>{let e=k.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);T({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[h]),h)return(0,J.jsxs)(mn,{onPointerDown:e=>e.stopPropagation(),ref:k,children:[(0,J.jsxs)(vn,{children:[(0,J.jsx)(`input`,{onChange:e=>v(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&b.length>0)e.preventDefault(),C(e=>(e+1)%b.length);else if(e.key===`ArrowUp`&&b.length>0)e.preventDefault(),C(e=>(e-1+b.length)%b.length);else if(e.key===`Tab`&&b.length>0){e.preventDefault();let t=b[Math.min(S,b.length-1)];v(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?b.length>0?P(b[Math.min(S,b.length-1)],e.ctrlKey||e.metaKey):N(e):e.key===`Escape`&&(b.length>0?x([]):g(!1))},ref:ee,spellCheck:!1,value:_}),(0,J.jsx)(Me,{onClick:()=>g(!1),title:d(`cancel`),type:`button`,children:(0,J.jsx)(n,{size:12})}),(0,J.jsx)(Me,{$apply:!0,onClick:N,onPointerDown:e=>e.stopPropagation(),title:d(`open_this_path`),type:`button`,children:(0,J.jsx)(e,{size:14})})]}),b.length>0&&w&&(0,nt.createPortal)((0,J.jsx)(hn,{onPointerDown:e=>e.stopPropagation(),style:{left:w.left,top:w.top,width:w.width},children:b.map((e,t)=>(0,J.jsxs)(gn,{$active:t===S,onClick:t=>P(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>C(t),type:`button`,children:[(0,J.jsx)(G,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,J.jsx)(_n,{children:e.name})]},e.path))}),document.body)]});let F=r?[{label:r,path:t,icon:i}]:an(t,te)??sn(t,p.places);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ln,{onClick:ne,title:d(`click_to_type_a_path`),children:F.map((e,n)=>(0,J.jsxs)(un,{$last:n===F.length-1,children:[n>0&&(0,J.jsx)(fn,{children:(0,J.jsx)(c,{size:9})}),(0,J.jsxs)(pn,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||e.path!==t)&&o(e.path,r)},onContextMenu:t=>{t.preventDefault(),t.stopPropagation(),s?s(e.path,t.clientX,t.clientY):D({x:t.clientX,y:t.clientY,path:e.path})},type:`button`,children:[e.place?(0,J.jsx)(dn,{children:(0,J.jsx)(W,{place:e.place,size:13})}):e.icon&&(0,J.jsx)(dn,{children:e.icon}),e.label]})]},e.path))}),E&&(0,J.jsx)(xe,{items:[{label:d(`open`),icon:(0,J.jsx)(m,{size:14}),onSelect:()=>o(E.path)},{label:d(`open_in_new_tab`),icon:(0,J.jsx)(u,{size:14}),onSelect:()=>o(E.path,!0)},{label:d(`copy_as_path`),icon:(0,J.jsx)(l,{size:14}),separatorBefore:!0,onSelect:()=>void be(E.path)},...Ie(E.path)?[]:[{label:d(`properties`),icon:(0,J.jsx)(f,{size:14}),onSelect:()=>void fe([E.path])}]],onClose:()=>D(null),x:E.x,y:E.y})]})}function an(e,n){let r=M(e);if(!r)return null;let i=k(r.deviceId,r.shareId),a=[{label:n?.device??r.deviceId,path:i,icon:(0,J.jsx)(t,{size:13})},{label:n?.share??r.shareId,path:i}],o=i;for(let e of r.path.split(`/`).filter(Boolean))o=`${o}/${encodeURIComponent(e)}`,a.push({label:e,path:o});return a}function on(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function sn(e,t){let n=on(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>F(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function cn(e){if(Ie(e)||ne(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var ln=_.div`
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
`,un=_.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,dn=_.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,fn=_.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,pn=_.button`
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
`,mn=_.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,hn=_.div`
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
`,gn=_.button`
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
`,_n=_.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vn=_(je)`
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
`;function yn(e,t,n,r){if(t.id===`quick`){let t=e.quickAccess??r,i=t.filter(e=>!F(e,n));return i.length===t.length?e:{...e,quickAccess:i}}let i=e.panelPlaces?.[t.id]??t.places??[],a=i.filter(e=>!F(e,n));return a.length===i.length?e:{...e,panelPlaces:{...e.panelPlaces,[t.id]:a}}}var bn=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function Z(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{bn(t)&&e(t)}}}function xn(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}function Sn({places:e,drives:t,recent:n,recentLimit:r,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:u=0,hiddenViews:d=[],hiddenPanels:m=[],asideRef:h,platform:_,favoritePaths:x=[],onAddFavorite:S,onRemoveFavorite:C,onSettingsChanged:w,onNavigate:T,onOpenView:E}){let[D,O]=(0,q.useState)([]),[k,A]=(0,q.useState)(null),j=y(),[ne,M]=(0,q.useState)(null),N=(0,q.useRef)(null),I=(0,q.useRef)(0),L=(0,q.useRef)(Promise.resolve()),ie=K(),ae=(0,q.useMemo)(()=>new Set(x.map(ee)),[x]);(0,q.useEffect)(()=>{let e=!0,t=I.current;return oe().then(n=>{e&&I.current===t&&(N.current=n,M(n),O(ge(n,c).filter(e=>e.pinned)))},()=>{e&&I.current===t&&(N.current=null,M(null),O([]))}),()=>{e=!1}},[l,c]),(0,q.useEffect)(()=>{if(!b.available)return;let e=D.filter(e=>e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return b.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>b.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[D,c]);let R=s===`files`,se=(e,t)=>{A({...xn(e),items:t})},z=(e,t)=>{se(e,Ve(j,()=>E(t,!1),()=>E(t,!0)))},B=(e,t,n,r)=>{let i=ae.has(ee(t)),a=r.favorite!==!1&&(i?C:S)?{active:i,onSelect:()=>i?C?.([t]):S?.([t])}:void 0;se(e,Be(j,{path:t,isDirectory:n,local:r.local,platform:_,onOpen:r.onOpen,onOpenInNewTab:r.onOpenInNewTab,favorite:a,remove:r.remove}))},ce=e=>{I.current+=1,N.current=e,M(e),O(ge(e,c).filter(e=>e.pinned))},ue=async()=>{try{ce(await oe())}catch{}},de=(t,n)=>{L.current=L.current.then(async()=>{let r=N.current;if(!r)return;let i=yn(r,t,n,e.map(e=>e.path));if(i!==r){try{ce(await le(i))}catch{await ue();return}w?.()}}).catch(()=>void 0)};return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(An,{ref:h,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,J.jsxs)(jn,{children:[!d.includes(`home`)&&(0,J.jsxs)(Q,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>E(`home`,H(e)),...Z(e=>z(e,`home`)),title:j(`overview`),type:`button`,children:[(0,J.jsx)(g,{}),(0,J.jsx)($,{children:j(`overview`)})]}),!d.includes(`recycle`)&&(0,J.jsxs)(Q,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>E(`recycle`,H(e)),...Z(e=>z(e,`recycle`)),title:j(`recycle_bin`),type:`button`,children:[(0,J.jsx)(a,{}),(0,J.jsx)($,{children:j(`recycle_bin`)})]}),!d.includes(`gallery`)&&(0,J.jsxs)(Q,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>E(`gallery`,H(e)),...Z(e=>z(e,`gallery`)),title:j(`gallery`),type:`button`,children:[(0,J.jsx)(p,{}),(0,J.jsx)($,{children:j(`gallery`)})]}),!d.includes(`history`)&&(0,J.jsxs)(Q,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>E(`history`,H(e)),...Z(e=>z(e,`history`)),title:j(`history`),type:`button`,children:[(0,J.jsx)(v,{}),(0,J.jsx)($,{children:j(`history`)})]})]}),D.filter(e=>!m.includes(e.kind)).map(a=>(0,J.jsxs)(Nn,{children:[(0,J.jsxs)(Q,{as:`div`,$active:!1,children:[(0,J.jsx)(In,{children:(0,J.jsx)(me,{panel:a,size:16})}),(0,J.jsx)($,{children:j(a.title)})]}),(0,J.jsx)(Pn,{children:(0,J.jsxs)(Fn,{"data-scrollbar":`none`,children:[a.kind===`quick`&&he(a,e,ne).map(e=>(0,J.jsxs)(Q,{$active:R&&F(o,e.path),"data-sidebar-active":R&&F(o,e.path)?`true`:void 0,onClick:t=>T(e.path,H(t)),...Z(t=>B(t,e.path,!0,{onOpen:()=>T(e.path,!1),onOpenInNewTab:()=>T(e.path,!0),remove:w?{label:`remove_from_quick_access`,onSelect:()=>de(a,e.path)}:void 0})),title:e.path,type:`button`,children:[(0,J.jsx)(W,{place:e}),(0,J.jsx)($,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=U(ie,e.path);return(0,J.jsxs)(Q,{$active:R&&F(o,e.path),onClick:t=>e.isDirectory?T(e.path,H(t)):void V(e.path),...Z(t=>B(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?T(e.path,!1):void V(e.path),onOpenInNewTab:e.isDirectory?()=>T(e.path,!0):void 0})),title:e.path,type:`button`,children:[t&&ie.useIcons?(0,J.jsx)(W,{place:t}):(0,J.jsx)(G,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,J.jsx)($,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,J.jsx)(Tn,{historyVersion:u,onNavigate:T,onPathMenu:B}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,J.jsxs)(Q,{$active:R&&F(o,e.name),onClick:t=>T(e.name,H(t)),...Z(t=>B(t,e.name,!0,{favorite:!1,onOpen:()=>T(e.name,!1),onOpenInNewTab:()=>T(e.name,!0)})),title:e.name,type:`button`,children:[(0,J.jsx)(i,{}),(0,J.jsxs)($,{children:[re(e),(0,J.jsxs)(Ln,{children:[P(e.freeSpace),` free`]}),(0,J.jsx)(Rn,{duration:130,ratio:t,tone:te(t)})]})]},e.name)}),a.kind===`favorites`&&(0,J.jsx)(Dn,{favorites:ne?.favorites??[],onNavigate:T,onPathMenu:B}),a.kind===`share`&&(0,J.jsx)(En,{onNavigate:T,onPathMenu:B}),a.kind===`folder`&&(0,J.jsx)(On,{onNavigate:T,onPathMenu:B,path:a.path||c})]})})]},a.id)),!d.includes(`settings`)&&(0,J.jsx)(Mn,{children:(0,J.jsxs)(Q,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>E(`settings`,H(e)),...Z(e=>z(e,`settings`)),title:j(`settings`),type:`button`,children:[(0,J.jsx)(f,{}),(0,J.jsx)($,{children:j(`settings`)})]})})]}),k&&(0,J.jsx)(xe,{items:k.items,onClose:()=>A(null),x:k.x,y:k.y})]})}var Cn=10,wn=40;function Tn({historyVersion:e=0,onNavigate:t,onPathMenu:n}){let r=y(),[i,a]=(0,q.useState)(null),o=K();return(0,q.useEffect)(()=>{z().then(a,()=>a([]))},[e]),(i??[]).slice(0,15).map(e=>{let i=U(o,e.path);return(0,J.jsxs)(Q,{$active:!1,onClick:n=>t(e.path,H(n)),...Z(r=>n(r,e.path,!0,{onOpen:()=>t(e.path,!1),onOpenInNewTab:()=>t(e.path,!0)})),title:I(r,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[i&&o.useIcons?(0,J.jsx)(W,{place:i}):(0,J.jsx)(G,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,J.jsx)($,{children:i?.name||e.name})]},e.path)})}function En({onNavigate:e,onPathMenu:n}){let r=y(),[i,a]=(0,q.useState)(null);(0,q.useEffect)(()=>{_e().then(a,()=>a([]))},[]),(0,q.useEffect)(()=>b.on(e=>{e.type===`share.peers`&&_e().then(a,()=>void 0)}),[]);let o=(i??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return o.length===0?(0,J.jsx)(Q,{as:`div`,$active:!1,children:(0,J.jsx)($,{children:r(`nothing_is_shared_yet`)})}):(0,J.jsx)(J.Fragment,{children:o.map(({peer:r,share:i})=>(0,J.jsxs)(Q,{$active:!1,onClick:t=>e(k(r.id,i.id),H(t)),...Z(t=>n(t,k(r.id,i.id),!0,{local:!1,favorite:!1,onOpen:()=>e(k(r.id,i.id),!1),onOpenInNewTab:()=>e(k(r.id,i.id),!0)})),title:`${r.name} · ${i.name}`,type:`button`,children:[(0,J.jsx)(t,{size:16}),(0,J.jsxs)($,{children:[i.name,(0,J.jsx)(Ln,{children:r.name})]})]},`${r.id}:${i.id}`))})}function Dn({favorites:e,onNavigate:t,onPathMenu:n}){let r=y(),i=K();return e.length===0?(0,J.jsx)(Q,{as:`div`,$active:!1,children:(0,J.jsx)($,{children:r(`no_favorites_yet`)})}):(0,J.jsx)(J.Fragment,{children:e.map(e=>{let r=U(i,e.path);return(0,J.jsxs)(Q,{$active:!1,onClick:n=>e.isDirectory?t(e.path,H(n)):void V(e.path),...Z(r=>n(r,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?t(e.path,!1):void V(e.path),onOpenInNewTab:e.isDirectory?()=>t(e.path,!0):void 0})),title:e.path,type:`button`,children:[r&&i.useIcons?(0,J.jsx)(W,{place:r}):(0,J.jsx)(G,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,J.jsx)($,{children:r?.name||e.name})]},e.path)})})}function On({path:e,onNavigate:t,onPathMenu:n}){let[r,i]=(0,q.useState)(null);(0,q.useEffect)(()=>{e&&(i(null),ce(e,!1).then(i,()=>i(null)))},[e]),(0,q.useEffect)(()=>{if(e&&b.available)return de(`fs.changed`,t=>{typeof t?.path==`string`&&F(t.path,e)&&ce(e,!1,!1,0,void 0,void 0,!0).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,Cn),s=a.filter(e=>!e.isDirectory).slice(0,wn);return(0,J.jsxs)(J.Fragment,{children:[o.map(e=>(0,J.jsx)(kn,{entry:e,onNavigate:t,onPathMenu:n},e.fullPath)),s.map(e=>(0,J.jsx)(kn,{entry:e,onNavigate:t,onPathMenu:n},e.fullPath))]})}function kn({entry:e,onNavigate:t,onPathMenu:n}){let r=K(),i=U(r,e.fullPath);return(0,J.jsxs)(Q,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,H(n)):void V(e.fullPath),...Z(r=>n(r,e.fullPath,e.isDirectory,{onOpen:()=>e.isDirectory?t(e.fullPath,!1):void V(e.fullPath),onOpenInNewTab:e.isDirectory?()=>t(e.fullPath,!0):void 0})),title:e.fullPath,type:`button`,children:[i&&r.useIcons?(0,J.jsx)(W,{place:i}):(0,J.jsx)(G,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,J.jsx)($,{children:i?.name||e.name})]})}var An=_.aside`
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

    &:not(:hover):not(:focus-within) ${()=>Ln},
    &:not(:hover):not(:focus-within) ${()=>Rn} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,jn=_.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Mn=_(jn)`
    margin-top: auto;
`,Nn=_.div`
    display: flex;
    flex-direction: column;
`,Pn=_.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${An}:hover ${Nn}:hover > &,
    ${An}:focus-within ${Nn}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Fn=_.div`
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
`,In=_.span`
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
`,Ln=_.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Rn=_(Se)`
    margin-top: 1px;
`;export{St as a,tt as c,et as d,Ze as f,Yt as i,Qe as l,rn as n,_t as o,Xe as p,Xt as r,rt as s,Sn as t,$e as u};