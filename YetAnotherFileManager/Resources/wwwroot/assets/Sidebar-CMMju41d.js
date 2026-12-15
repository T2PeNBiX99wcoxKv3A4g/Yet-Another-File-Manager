import{D as e,Et as t,F as n,G as r,H as i,It as a,J as o,K as s,O as c,P as l,St as u,Tt as d,Z as f,at as p,b as m,f as h,ft as g,gn as _,k as v,ln as y,pn as b,q as x,r as S,rt as C,un as w,v as T,vn as E,xn as D}from"./panel-C2XFgkgh.js";import{A as ee,B as O,F as k,H as A,I as te,L as ne,N as j,R as re,S as M,T as N,_ as ie,b as ae,h as P,z as F}from"./scrollbars-TS7cogIQ.js";import{U as oe,_ as se,g as ce,p as I,q as le,st as ue,w as L}from"./files-gkefBkDq.js";import{t as R}from"./notifications-C3px5vD9.js";import{A as z,n as B}from"./dialogs-DmUivzav.js";import{C as de,D as fe,T as pe,Z as V,o as H}from"./share-DZo7Xza7.js";import{a as me,r as he}from"./storage-DLJNkAnr.js";import{c as ge,s as _e}from"./grouping-UXHAbDmk.js";import{l as U,n as W,t as G,u as K}from"./PathIcon-COR7iFVF.js";import{o as ve}from"./atoms-bhPFQihN.js";import{n as ye,o as be,s as xe}from"./buttons-CjnqyUoR.js";import{i as Se,n as Ce,r as we,t as Te}from"./dialog-C_FtLOEk.js";import{i as Ee,r as De,t as Oe}from"./inputs-D-E-QWJJ.js";import{n as ke,t as Ae}from"./ConfirmDialog-BFLDRERc.js";import{r as je,t as Me}from"./views-C7FQwRTp.js";import{n as Ne,r as Pe}from"./EntryMenu-BaQOBX_K.js";var q=D(E(),1),Fe={},Ie=!1,Le=new Set;function Re(e){Fe=e;for(let e of Le)e()}async function ze(){let e=await H(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Re(t)}function Be(){Ie||(Ie=!0,ze().catch(()=>void 0),b.on(e=>{e.type===`share.peers`&&ze().catch(()=>void 0)}))}function Ve(e){return Be(),Le.add(e),()=>{Le.delete(e)}}var He=()=>Fe;function Ue(){return(0,q.useSyncExternalStore)(Ve,He)}var We={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},J=w();function Ge({location:e,size:t=13}){switch(je(e)){case`home`:return(0,J.jsx)(C,{size:t});case`settings`:return(0,J.jsx)(f,{size:t});case`recycle`:return(0,J.jsx)(a,{size:t});case`gallery`:return(0,J.jsx)(o,{size:t});default:return N(e)?(0,J.jsx)(T,{size:t}):(0,J.jsx)(o,{size:t})}}function Ke(e){return P(e)}function qe(){let e=y(),t=Ue();return n=>{let r=je(n);return r?e(We[r]):O(n,t)??Ke(n)}}var Je=A();function Ye({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=y(),s=(0,q.useRef)(null),[c,l]=(0,q.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return ke({onCancel:i,initialFocus:s}),(0,q.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,Je.createPortal)((0,J.jsx)(we,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,J.jsxs)($e,{role:`alertdialog`,"aria-modal":`true`,children:[(0,J.jsx)(Se,{children:o(`protected_folder`)}),(0,J.jsx)(et,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,J.jsx)(tt,{children:t.map(e=>(0,J.jsxs)(nt,{children:[(0,J.jsx)(rt,{children:e.path}),(0,J.jsx)(it,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,J.jsx)(at,{children:Xe(o,u,r??!1)}),(0,J.jsx)(ot,{children:Ze(o,u)}),(0,J.jsx)(st,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,J.jsxs)(Te,{children:[(0,J.jsx)(xe,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,J.jsx)(ct,{disabled:c>0,onClick:a,type:`button`,children:c>0?Qe(o,u,c):Qe(o,u,0)})]})]})}),document.body)}function Xe(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Ze(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Qe(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var $e=_(Ce)`
    width: min(560px, 100%);
`,et=_.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,tt=_.div`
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
`,nt=_.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,rt=_.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,it=_.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,at=_.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,ot=_.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,st=_.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,ct=_(ye)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function lt(){let e=y(),[t,n]=(0,q.useState)(null),r=(0,q.useRef)(null),i=(0,q.useRef)(null);(0,q.useEffect)(()=>(B(e=>new Promise(t=>{r.current=t,n(e)})),()=>B(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return ke({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,Je.createPortal)((0,J.jsx)(we,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,J.jsxs)(ut,{role:`alertdialog`,"aria-modal":`true`,children:[(0,J.jsx)(Se,{children:e(`notice`)}),(0,J.jsx)(dt,{children:t}),(0,J.jsx)(Te,{children:(0,J.jsx)(xe,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var ut=_(Ce)`
    width: min(440px, 100%);
`,dt=_.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,ft=`yafm.conflicts.last`;function pt(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function mt({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=y(),c=(r?pt(he(ft)):null)??pt(n),[l,u]=(0,q.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,q.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return ke({onCancel:()=>i(null),initialFocus:d}),(0,Je.createPortal)((0,J.jsx)(we,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,J.jsxs)(gt,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,J.jsxs)(_t,{children:[(0,J.jsx)(vt,{children:a??s(`copy_conflicts`)}),(0,J.jsx)(yt,{children:o??(0,J.jsxs)(J.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,J.jsxs)(Tt,{children:[(0,J.jsx)(Et,{children:s(`apply_to_all`)}),(0,J.jsx)(X,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,J.jsx)(X,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,J.jsx)(X,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,J.jsx)(bt,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,J.jsxs)(xt,{children:[(0,J.jsxs)(St,{children:[(0,J.jsxs)(Ct,{title:e.source,children:[(0,J.jsx)(ht,{directory:e.directory,path:e.source}),(0,J.jsx)(Dt,{children:e.name})]}),(0,J.jsx)(wt,{children:`→`}),(0,J.jsxs)(Ct,{title:e.destination,children:[(0,J.jsx)(ht,{directory:e.directory,path:e.destination}),(0,J.jsx)(Dt,{children:e.name})]}),e.samePath?(0,J.jsx)(kt,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,J.jsx)(Ot,{$older:!1,$newer:!1}):(0,J.jsx)(Ot,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,J.jsxs)(At,{children:[(0,J.jsx)(`span`,{}),(0,J.jsx)(jt,{children:s(`source`)}),(0,J.jsx)(jt,{children:s(`destination`)}),(0,J.jsxs)(Mt,{children:[s(`modified`),n&&(0,J.jsxs)(J.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,J.jsx)(Y,{$new:a,children:M(e.sourceModified)}),(0,J.jsx)(Y,{$new:i,children:e.targetModified>0?M(e.targetModified):`—`}),(0,J.jsxs)(Mt,{children:[s(`created`),r&&(0,J.jsxs)(J.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,J.jsx)(Y,{$new:o,children:M(e.sourceCreated)}),(0,J.jsx)(Y,{$new:c,children:e.targetCreated>0?M(e.targetCreated):`—`}),!e.directory&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(Mt,{children:s(`size`)}),(0,J.jsx)(Y,{$new:e.sourceSize>e.targetSize,children:ae(e.sourceSize)}),(0,J.jsx)(Y,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?ae(e.targetSize):`—`})]})]}),(0,J.jsxs)(Nt,{children:[(0,J.jsx)(X,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,J.jsx)(X,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,J.jsx)(X,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,J.jsxs)(Pt,{children:[(0,J.jsx)(Ft,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,J.jsx)(It,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,J.jsx)(kt,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,J.jsxs)(Lt,{children:[(0,J.jsx)(Rt,{}),(0,J.jsx)(zt,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,J.jsx)(Bt,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];me(ft,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function ht({path:e,directory:t}){let n=ue(e??null,t);return n?(0,J.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,J.jsx)(o,{size:22}):(0,J.jsx)(x,{size:22})}var gt=_(Ce)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,_t=_.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,vt=_.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,yt=_.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,bt=_.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,xt=_.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,St=_.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Ct=_.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,wt=_.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Tt=_.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Et=_.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Dt=_.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ot=_.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,kt=_.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,At=_.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,jt=_.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Mt=_.span`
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
`,Nt=_.div`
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
`,Pt=_.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,Ft=_(Ee)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,It=_(be)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,Lt=_(Te)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Rt=_.div`
    flex: 1;
`,zt=_(xe)`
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
`,Bt=_(zt)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function Vt(){let e=y(),[t,n]=(0,q.useState)(null);(0,q.useEffect)(()=>R(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&b.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,J.jsx)(Ae,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Ht({query:t,mode:i,matchCase:a,regex:o,total:l,current:u,focusToken:f,compact:p=!1,placeholder:m,onQuery:h,onPrevious:g,onNext:_,onMatchCase:v,onRegex:b,onMode:x,onClose:S,onSelectMatches:C}){let w=y(),T=(0,q.useRef)(null),E=m??w(`search_this_folder`);(0,q.useEffect)(()=>{let e=T.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[f]);let D=e=>{e(),T.current?.focus()};return(0,J.jsxs)(Ut,{children:[(0,J.jsx)(d,{}),(0,J.jsx)(Wt,{"aria-label":E,onChange:e=>h(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?g():_()),e.key===`Escape`&&(e.preventDefault(),S())},placeholder:E,ref:T,spellCheck:!1,value:t}),!p&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(Gt,{children:l===0?`0/0`:`${u+1}/${l}`}),C&&(0,J.jsx)(Kt,{disabled:l===0,onClick:C,title:w(`select_all_matches`),type:`button`,children:(0,J.jsx)(e,{size:12})}),(0,J.jsx)(Kt,{$chevron:!0,onClick:()=>D(g),title:w(`previous_match_shift_enter`),type:`button`,children:(0,J.jsx)(c,{size:12})}),(0,J.jsx)(Kt,{$chevron:!0,$down:!0,onClick:()=>D(_),title:w(`next_match_enter`),type:`button`,children:(0,J.jsx)(c,{size:12})})]}),(0,J.jsx)(qt,{$on:a,onClick:()=>D(v),title:w(`match_case`),type:`button`,children:`Aa`}),(0,J.jsx)(qt,{$on:o,onClick:()=>D(b),title:w(`regular_expression`),type:`button`,children:`.*`}),!p&&(0,J.jsx)(Jt,{$on:i===`hide`,onClick:()=>D(x),title:w(i===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:i===`hide`?(0,J.jsx)(s,{size:12}):(0,J.jsx)(r,{size:12})}),(0,J.jsx)(Kt,{onClick:S,title:w(`close_search_esc`),type:`button`,children:(0,J.jsx)(n,{size:12})})]})}var Ut=_.div`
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
`,Wt=_.input`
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
`,Gt=_.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Kt=_.button`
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
`,qt=_.button`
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
`,Jt=_(qt)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function Yt({path:t,label:r,icon:i,focusToken:a,onNavigate:o,onContextMenu:s}){let d=y(),p=K(),[h,g]=(0,q.useState)(!1),[_,v]=(0,q.useState)(``),[b,x]=(0,q.useState)([]),[S,C]=(0,q.useState)(0),[w,T]=(0,q.useState)(null),[E,D]=(0,q.useState)(null),ee=Ue(),O=(0,q.useRef)(null),k=(0,q.useRef)(null),A=(0,q.useRef)(0),te=re(t),ne=te?ee[`${te.deviceId}/${te.shareId}`]??null:null;(0,q.useEffect)(()=>{h||v(t.replace(/\\/g,`/`))},[t,h]),(0,q.useEffect)(()=>{a&&a!==A.current&&(A.current=a,v(t.replace(/\\/g,`/`)),g(!0))},[a,t]),(0,q.useEffect)(()=>{h&&O.current?.select()},[h]),(0,q.useEffect)(()=>{if(!h)return;let e=()=>g(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[h]);let j=()=>{v(t.replace(/\\/g,`/`)),g(!0)},M=e=>{let n=_.trim(),r=!!(e?.ctrlKey||e?.metaKey);g(!1),n.length>0&&(n!==t||r)&&o(n,r)};(0,q.useEffect)(()=>{if(!h){x([]);return}let e=$t(_);if(!e){x([]);return}let t=new AbortController,n=window.setTimeout(()=>{se(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));x(i),C(0)},()=>{t.signal.aborted||x([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[_,h]);let N=(e,t=!1)=>{g(!1),o(e.path,t)};if((0,q.useLayoutEffect)(()=>{if(!h){T(null);return}let e=()=>{let e=k.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);T({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[h]),h)return(0,J.jsxs)(on,{onPointerDown:e=>e.stopPropagation(),ref:k,children:[(0,J.jsxs)(un,{children:[(0,J.jsx)(`input`,{onChange:e=>v(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&b.length>0)e.preventDefault(),C(e=>(e+1)%b.length);else if(e.key===`ArrowUp`&&b.length>0)e.preventDefault(),C(e=>(e-1+b.length)%b.length);else if(e.key===`Tab`&&b.length>0){e.preventDefault();let t=b[Math.min(S,b.length-1)];v(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?b.length>0?N(b[Math.min(S,b.length-1)],e.ctrlKey||e.metaKey):M(e):e.key===`Escape`&&(b.length>0?x([]):g(!1))},ref:O,spellCheck:!1,value:_}),(0,J.jsx)(Oe,{onClick:()=>g(!1),title:d(`cancel`),type:`button`,children:(0,J.jsx)(n,{size:12})}),(0,J.jsx)(Oe,{$apply:!0,onClick:M,onPointerDown:e=>e.stopPropagation(),title:d(`open_this_path`),type:`button`,children:(0,J.jsx)(e,{size:14})})]}),b.length>0&&w&&(0,Je.createPortal)((0,J.jsx)(sn,{onPointerDown:e=>e.stopPropagation(),style:{left:w.left,top:w.top,width:w.width},children:b.map((e,t)=>(0,J.jsxs)(cn,{$active:t===S,onClick:t=>N(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>C(t),type:`button`,children:[(0,J.jsx)(G,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,J.jsx)(ln,{children:e.name})]},e.path))}),document.body)]});let ie=r?[{label:r,path:t,icon:i}]:Xt(t,ne)??Qt(t,p.places);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(en,{onClick:j,title:d(`click_to_type_a_path`),children:ie.map((e,n)=>(0,J.jsxs)(tn,{$last:n===ie.length-1,children:[n>0&&(0,J.jsx)(rn,{children:(0,J.jsx)(c,{size:9})}),(0,J.jsxs)(an,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||e.path!==t)&&o(e.path,r)},onContextMenu:t=>{t.preventDefault(),t.stopPropagation(),s?s(e.path,t.clientX,t.clientY):D({x:t.clientX,y:t.clientY,path:e.path})},type:`button`,children:[e.place?(0,J.jsx)(nn,{children:(0,J.jsx)(W,{place:e.place,size:13})}):e.icon&&(0,J.jsx)(nn,{children:e.icon}),e.label]})]},e.path))}),E&&(0,J.jsx)(_e,{items:[{label:d(`open`),icon:(0,J.jsx)(m,{size:14}),onSelect:()=>o(E.path)},{label:d(`open_in_new_tab`),icon:(0,J.jsx)(u,{size:14}),onSelect:()=>o(E.path,!0)},{label:d(`copy_as_path`),icon:(0,J.jsx)(l,{size:14}),separatorBefore:!0,onSelect:()=>void ge(E.path)},...Me(E.path)?[]:[{label:d(`properties`),icon:(0,J.jsx)(f,{size:14}),onSelect:()=>void z([E.path])}]],onClose:()=>D(null),x:E.x,y:E.y})]})}function Xt(e,n){let r=re(e);if(!r)return null;let i=F(r.deviceId,r.shareId),a=[{label:n?.device??r.deviceId,path:i,icon:(0,J.jsx)(t,{size:13})},{label:n?.share??r.shareId,path:i}],o=i;for(let e of r.path.split(`/`).filter(Boolean))o=`${o}/${encodeURIComponent(e)}`,a.push({label:e,path:o});return a}function Zt(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Qt(e,t){let n=Zt(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>k(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function $t(e){if(Me(e)||ne(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var en=_.div`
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
`,tn=_.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,nn=_.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,rn=_.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,an=_.button`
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
`,on=_.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,sn=_.div`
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
`,cn=_.button`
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
`,ln=_.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,un=_(De)`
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
`;function dn(e,t,n,r){if(t.id===`quick`){let t=e.quickAccess??r,i=t.filter(e=>!k(e,n));return i.length===t.length?e:{...e,quickAccess:i}}let i=e.panelPlaces?.[t.id]??t.places??[],a=i.filter(e=>!k(e,n));return a.length===i.length?e:{...e,panelPlaces:{...e.panelPlaces,[t.id]:a}}}var fn=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function Z(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{fn(t)&&e(t)}}}function pn(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}function mn({places:e,drives:t,recent:n,recentLimit:r,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:u=0,hiddenViews:d=[],hiddenPanels:m=[],asideRef:h,platform:_,favoritePaths:x=[],onAddFavorite:S,onRemoveFavorite:C,onSettingsChanged:w,onNavigate:T,onOpenView:E}){let[D,O]=(0,q.useState)([]),[A,ne]=(0,q.useState)(null),j=y(),[re,M]=(0,q.useState)(null),N=(0,q.useRef)(null),P=(0,q.useRef)(0),F=(0,q.useRef)(Promise.resolve()),se=K(),ce=(0,q.useMemo)(()=>new Set(x.map(ee)),[x]);(0,q.useEffect)(()=>{let e=!0,t=P.current;return oe().then(n=>{e&&P.current===t&&(N.current=n,M(n),O(pe(n,c).filter(e=>e.pinned)))},()=>{e&&P.current===t&&(N.current=null,M(null),O([]))}),()=>{e=!1}},[l,c]),(0,q.useEffect)(()=>{if(!b.available)return;let e=D.filter(e=>e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return b.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>b.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[D,c]);let I=s===`files`,ue=(e,t)=>{ne({...pn(e),items:t})},R=(e,t)=>{ue(e,Pe(j,()=>E(t,!1),()=>E(t,!0)))},z=(e,t,n,r)=>{let i=ce.has(ee(t)),a=r.favorite!==!1&&(i?C:S)?{active:i,onSelect:()=>i?C?.([t]):S?.([t])}:void 0;ue(e,Ne(j,{path:t,isDirectory:n,local:r.local,platform:_,onOpen:r.onOpen,onOpenInNewTab:r.onOpenInNewTab,favorite:a,remove:r.remove}))},B=e=>{P.current+=1,N.current=e,M(e),O(pe(e,c).filter(e=>e.pinned))},H=async()=>{try{B(await oe())}catch{}},me=(t,n)=>{F.current=F.current.then(async()=>{let r=N.current;if(!r)return;let i=dn(r,t,n,e.map(e=>e.path));if(i!==r){try{B(await le(i))}catch{await H();return}w?.()}}).catch(()=>void 0)};return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(Sn,{ref:h,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,J.jsxs)(Cn,{children:[!d.includes(`home`)&&(0,J.jsxs)(Q,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>E(`home`,V(e)),...Z(e=>R(e,`home`)),title:j(`overview`),type:`button`,children:[(0,J.jsx)(g,{}),(0,J.jsx)($,{children:j(`overview`)})]}),!d.includes(`recycle`)&&(0,J.jsxs)(Q,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>E(`recycle`,V(e)),...Z(e=>R(e,`recycle`)),title:j(`recycle_bin`),type:`button`,children:[(0,J.jsx)(a,{}),(0,J.jsx)($,{children:j(`recycle_bin`)})]}),!d.includes(`gallery`)&&(0,J.jsxs)(Q,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>E(`gallery`,V(e)),...Z(e=>R(e,`gallery`)),title:j(`gallery`),type:`button`,children:[(0,J.jsx)(p,{}),(0,J.jsx)($,{children:j(`gallery`)})]}),!d.includes(`history`)&&(0,J.jsxs)(Q,{$active:s===`history`,"data-sidebar-active":s===`history`?`true`:void 0,onClick:e=>E(`history`,V(e)),...Z(e=>R(e,`history`)),title:j(`history`),type:`button`,children:[(0,J.jsx)(v,{}),(0,J.jsx)($,{children:j(`history`)})]})]}),D.filter(e=>!m.includes(e.kind)).map(a=>(0,J.jsxs)(Tn,{children:[(0,J.jsxs)(Q,{as:`div`,$active:!1,children:[(0,J.jsx)(On,{children:(0,J.jsx)(de,{panel:a,size:16})}),(0,J.jsx)($,{children:j(a.title)})]}),(0,J.jsx)(En,{children:(0,J.jsxs)(Dn,{"data-scrollbar":`none`,children:[a.kind===`quick`&&fe(a,e,re).map(e=>(0,J.jsxs)(Q,{$active:I&&k(o,e.path),"data-sidebar-active":I&&k(o,e.path)?`true`:void 0,onClick:t=>T(e.path,V(t)),...Z(t=>z(t,e.path,!0,{onOpen:()=>T(e.path,!1),onOpenInNewTab:()=>T(e.path,!0),remove:w?{label:`remove_from_quick_access`,onSelect:()=>me(a,e.path)}:void 0})),title:e.path,type:`button`,children:[(0,J.jsx)(W,{place:e}),(0,J.jsx)($,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=U(se,e.path);return(0,J.jsxs)(Q,{$active:I&&k(o,e.path),onClick:t=>e.isDirectory?T(e.path,V(t)):void L(e.path),...Z(t=>z(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?T(e.path,!1):void L(e.path),onOpenInNewTab:e.isDirectory?()=>T(e.path,!0):void 0})),title:e.path,type:`button`,children:[t&&se.useIcons?(0,J.jsx)(W,{place:t}):(0,J.jsx)(G,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,J.jsx)($,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,J.jsx)(_n,{historyVersion:u,onNavigate:T,onPathMenu:z}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,J.jsxs)(Q,{$active:I&&k(o,e.name),onClick:t=>T(e.name,V(t)),...Z(t=>z(t,e.name,!0,{favorite:!1,onOpen:()=>T(e.name,!1),onOpenInNewTab:()=>T(e.name,!0)})),title:e.name,type:`button`,children:[(0,J.jsx)(i,{}),(0,J.jsxs)($,{children:[ie(e),(0,J.jsxs)(kn,{children:[ae(e.freeSpace),` free`]}),(0,J.jsx)(An,{duration:130,ratio:t,tone:te(t)})]})]},e.name)}),a.kind===`favorites`&&(0,J.jsx)(yn,{favorites:re?.favorites??[],onNavigate:T,onPathMenu:z}),a.kind===`share`&&(0,J.jsx)(vn,{onNavigate:T,onPathMenu:z}),a.kind===`folder`&&(0,J.jsx)(bn,{onNavigate:T,onPathMenu:z,path:a.path||c})]})})]},a.id)),!d.includes(`settings`)&&(0,J.jsx)(wn,{children:(0,J.jsxs)(Q,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>E(`settings`,V(e)),...Z(e=>R(e,`settings`)),title:j(`settings`),type:`button`,children:[(0,J.jsx)(f,{}),(0,J.jsx)($,{children:j(`settings`)})]})})]}),A&&(0,J.jsx)(_e,{items:A.items,onClose:()=>ne(null),x:A.x,y:A.y})]})}var hn=10,gn=40;function _n({historyVersion:e=0,onNavigate:t,onPathMenu:n}){let r=y(),[i,a]=(0,q.useState)(null),o=K();return(0,q.useEffect)(()=>{ce().then(a,()=>a([]))},[e]),(i??[]).slice(0,15).map(e=>{let i=U(o,e.path);return(0,J.jsxs)(Q,{$active:!1,onClick:n=>t(e.path,V(n)),...Z(r=>n(r,e.path,!0,{onOpen:()=>t(e.path,!1),onOpenInNewTab:()=>t(e.path,!0)})),title:j(r,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[i&&o.useIcons?(0,J.jsx)(W,{place:i}):(0,J.jsx)(G,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,J.jsx)($,{children:i?.name||e.name})]},e.path)})}function vn({onNavigate:e,onPathMenu:n}){let r=y(),[i,a]=(0,q.useState)(null);(0,q.useEffect)(()=>{H().then(a,()=>a([]))},[]),(0,q.useEffect)(()=>b.on(e=>{e.type===`share.peers`&&H().then(a,()=>void 0)}),[]);let o=(i??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return o.length===0?(0,J.jsx)(Q,{as:`div`,$active:!1,children:(0,J.jsx)($,{children:r(`nothing_is_shared_yet`)})}):(0,J.jsx)(J.Fragment,{children:o.map(({peer:r,share:i})=>(0,J.jsxs)(Q,{$active:!1,onClick:t=>e(F(r.id,i.id),V(t)),...Z(t=>n(t,F(r.id,i.id),!0,{local:!1,favorite:!1,onOpen:()=>e(F(r.id,i.id),!1),onOpenInNewTab:()=>e(F(r.id,i.id),!0)})),title:`${r.name} · ${i.name}`,type:`button`,children:[(0,J.jsx)(t,{size:16}),(0,J.jsxs)($,{children:[i.name,(0,J.jsx)(kn,{children:r.name})]})]},`${r.id}:${i.id}`))})}function yn({favorites:e,onNavigate:t,onPathMenu:n}){let r=y(),i=K();return e.length===0?(0,J.jsx)(Q,{as:`div`,$active:!1,children:(0,J.jsx)($,{children:r(`no_favorites_yet`)})}):(0,J.jsx)(J.Fragment,{children:e.map(e=>{let r=U(i,e.path);return(0,J.jsxs)(Q,{$active:!1,onClick:n=>e.isDirectory?t(e.path,V(n)):void L(e.path),...Z(r=>n(r,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?t(e.path,!1):void L(e.path),onOpenInNewTab:e.isDirectory?()=>t(e.path,!0):void 0})),title:e.path,type:`button`,children:[r&&i.useIcons?(0,J.jsx)(W,{place:r}):(0,J.jsx)(G,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,J.jsx)($,{children:r?.name||e.name})]},e.path)})})}function bn({path:e,onNavigate:t,onPathMenu:n}){let[r,i]=(0,q.useState)(null);(0,q.useEffect)(()=>{e&&(i(null),I(e,!1).then(i,()=>i(null)))},[e]),(0,q.useEffect)(()=>{if(e&&b.available)return R(`fs.changed`,t=>{typeof t?.path==`string`&&k(t.path,e)&&I(e,!1,!1,0,void 0,void 0,!0).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,hn),s=a.filter(e=>!e.isDirectory).slice(0,gn);return(0,J.jsxs)(J.Fragment,{children:[o.map(e=>(0,J.jsx)(xn,{entry:e,onNavigate:t,onPathMenu:n},e.fullPath)),s.map(e=>(0,J.jsx)(xn,{entry:e,onNavigate:t,onPathMenu:n},e.fullPath))]})}function xn({entry:e,onNavigate:t,onPathMenu:n}){let r=K(),i=U(r,e.fullPath);return(0,J.jsxs)(Q,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,V(n)):void L(e.fullPath),...Z(r=>n(r,e.fullPath,e.isDirectory,{onOpen:()=>e.isDirectory?t(e.fullPath,!1):void L(e.fullPath),onOpenInNewTab:e.isDirectory?()=>t(e.fullPath,!0):void 0})),title:e.fullPath,type:`button`,children:[i&&r.useIcons?(0,J.jsx)(W,{place:i}):(0,J.jsx)(G,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,J.jsx)($,{children:i?.name||e.name})]})}var Sn=_.aside`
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

    &:not(:hover):not(:focus-within) ${()=>kn},
    &:not(:hover):not(:focus-within) ${()=>An} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Cn=_.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,wn=_(Cn)`
    margin-top: auto;
`,Tn=_.div`
    display: flex;
    flex-direction: column;
`,En=_.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Sn}:hover ${Tn}:hover > &,
    ${Sn}:focus-within ${Tn}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Dn=_.div`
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
`,On=_.span`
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
`,kn=_.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,An=_(ve)`
    margin-top: 1px;
`;export{mt as a,Ge as c,We as d,Ue as f,Vt as i,Ke as l,Yt as n,lt as o,Ht as r,Ye as s,mn as t,qe as u};