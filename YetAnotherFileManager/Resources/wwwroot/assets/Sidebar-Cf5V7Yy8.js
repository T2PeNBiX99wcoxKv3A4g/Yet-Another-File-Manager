import{Ct as e,D as t,Dt as n,Et as r,F as i,G as a,H as o,J as s,K as c,Lt as l,O as u,P as d,Sn as f,Z as p,_n as m,at as h,b as ee,dn as g,f as _,k as v,mn as y,pt as b,q as x,r as S,rt as C,un as w,v as T,yn as E}from"./panel-DKdNYOhl.js";import{A as D,B as O,D as k,F as A,H as j,L as M,M as te,R as ne,S as N,U as P,V as F,g as I,k as re,u as ie,v as ae,w as L,z as R}from"./theme-DQXA_Tzb.js";import{J as oe,Q as se,S as ce,U as z,ft as B,k as V,mt as le,v as ue,x as de}from"./files-DxIapS9J.js";import{A as fe,n as pe}from"./dialogs-DS96WtvC.js";import{C as me,D as he,T as ge,Z as H,o as _e}from"./share-D3jZwXzJ.js";import{a as ve,r as ye}from"./storage-CGuwuHcg.js";import{c as be,s as xe}from"./grouping-CLr0Lqv-.js";import{l as U,n as W,t as G,u as K}from"./PathIcon-BvRbYddI.js";import{o as Se}from"./atoms-DIrKyl8p.js";import{n as Ce,o as we,s as Te}from"./buttons-Ja-JSGXP.js";import{i as Ee,n as De,r as Oe,t as ke}from"./dialog-BCIjyc9t.js";import{i as Ae,r as je,t as Me}from"./inputs-C8bjj323.js";import{n as Ne,t as Pe}from"./ConfirmDialog-DsgL1lNc.js";import{r as Fe,t as Ie}from"./views-C7FQwRTp.js";import{a as Le,i as Re}from"./concepts-CWJ2Eqdw.js";import{n as ze}from"./ViewMenu-DisNFvFb.js";import{n as Be,r as Ve}from"./EntryMenu-CpvyMRlv.js";var q=f(E(),1),He={},Ue=!1,We=new Set;function Ge(e){He=e;for(let e of We)e()}async function Ke(){let e=await _e(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Ge(t)}function qe(){Ue||(Ue=!0,Ke().catch(()=>void 0),y.on(e=>{e.type===`share.peers`&&Ke().catch(()=>void 0)}))}function Je(e){return qe(),We.add(e),()=>{We.delete(e)}}var Ye=()=>He;function Xe(){return(0,q.useSyncExternalStore)(Je,Ye)}var Ze={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},J=g();function Qe({location:e,size:t=13}){switch(Fe(e)){case`home`:return(0,J.jsx)(C,{size:t});case`settings`:return(0,J.jsx)(p,{size:t});case`recycle`:return(0,J.jsx)(l,{size:t});case`gallery`:return(0,J.jsx)(s,{size:t});default:return k(e)?(0,J.jsx)(T,{size:t}):(0,J.jsx)(s,{size:t})}}function $e(e){return I(e)}function et(){let e=w(),t=Xe();return n=>{let r=Fe(n);return r?e(Ze[r]):j(n,t)??$e(n)}}function tt({settings:e,theme:t,bounds:n=null}){let r=e?.backgroundSource??null,i=r?.startsWith(`url:`)?r.slice(4):re(r)?r:null,a=r?.startsWith(`file:`)?r.slice(5):null,o=le(a),s=r?.startsWith(`builtin:`)?Re(r,t):i??o,c=i===null?a===null?r!==null&&Le(r):D(a):D(i.split(/[?#]/)[0]);if(!r||!s)return null;let l=e?.backgroundBlur??z().backgroundBlur,u=e?.backgroundSaturation??z().backgroundSaturation,d=e?.backgroundBrightness??z().backgroundBrightness;return(0,J.jsx)(ze,{blur:l,bounds:n,brightness:d,saturation:u,url:s,video:c})}var nt=P();function rt({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=w(),s=(0,q.useRef)(null),[c,l]=(0,q.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return Ne({onCancel:i,initialFocus:s}),(0,q.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,nt.createPortal)((0,J.jsx)(Oe,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,J.jsxs)(st,{role:`alertdialog`,"aria-modal":`true`,children:[(0,J.jsx)(Ee,{children:o(`protected_folder`)}),(0,J.jsx)(ct,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,J.jsx)(lt,{children:t.map(e=>(0,J.jsxs)(ut,{children:[(0,J.jsx)(dt,{children:e.path}),(0,J.jsx)(ft,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,J.jsx)(pt,{children:it(o,u,r??!1)}),(0,J.jsx)(mt,{children:at(o,u)}),(0,J.jsx)(ht,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,J.jsxs)(ke,{children:[(0,J.jsx)(Te,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,J.jsx)(gt,{disabled:c>0,onClick:a,type:`button`,children:c>0?ot(o,u,c):ot(o,u,0)})]})]})}),document.body)}function it(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function at(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function ot(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var st=m(De)`
    width: min(560px, 100%);
`,ct=m.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,lt=m.div`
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
`,ut=m.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,dt=m.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,ft=m.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,pt=m.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,mt=m.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,ht=m.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,gt=m(Ce)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function _t(){let e=w(),[t,n]=(0,q.useState)(null),r=(0,q.useRef)(null),i=(0,q.useRef)(null);(0,q.useEffect)(()=>(pe(e=>new Promise(t=>{r.current=t,n(e)})),()=>pe(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return Ne({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,nt.createPortal)((0,J.jsx)(Oe,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,J.jsxs)(vt,{role:`alertdialog`,"aria-modal":`true`,children:[(0,J.jsx)(Ee,{children:e(`notice`)}),(0,J.jsx)(yt,{children:t}),(0,J.jsx)(ke,{children:(0,J.jsx)(Te,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var vt=m(De)`
    width: min(440px, 100%);
`,yt=m.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,bt=`yafm.conflicts.last`;function xt(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function St({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=w(),c=(r?xt(ye(bt)):null)??xt(n),[l,u]=(0,q.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,q.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return Ne({onCancel:()=>i(null),initialFocus:d}),(0,nt.createPortal)((0,J.jsx)(Oe,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,J.jsxs)(wt,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,J.jsxs)(Tt,{children:[(0,J.jsx)(Et,{children:a??s(`copy_conflicts`)}),(0,J.jsx)(Dt,{children:o??(0,J.jsxs)(J.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,J.jsxs)(Nt,{children:[(0,J.jsx)(Pt,{children:s(`apply_to_all`)}),(0,J.jsx)(X,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,J.jsx)(X,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,J.jsx)(X,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,J.jsx)(Ot,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,J.jsxs)(kt,{children:[(0,J.jsxs)(At,{children:[(0,J.jsxs)(jt,{title:e.source,children:[(0,J.jsx)(Ct,{directory:e.directory,path:e.source}),(0,J.jsx)(Ft,{children:e.name})]}),(0,J.jsx)(Mt,{children:`→`}),(0,J.jsxs)(jt,{title:e.destination,children:[(0,J.jsx)(Ct,{directory:e.directory,path:e.destination}),(0,J.jsx)(Ft,{children:e.name})]}),e.samePath?(0,J.jsx)(Lt,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,J.jsx)(It,{$older:!1,$newer:!1}):(0,J.jsx)(It,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,J.jsxs)(Rt,{children:[(0,J.jsx)(`span`,{}),(0,J.jsx)(zt,{children:s(`source`)}),(0,J.jsx)(zt,{children:s(`destination`)}),(0,J.jsxs)(Bt,{children:[s(`modified`),n&&(0,J.jsxs)(J.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,J.jsx)(Y,{$new:a,children:L(e.sourceModified)}),(0,J.jsx)(Y,{$new:i,children:e.targetModified>0?L(e.targetModified):`—`}),(0,J.jsxs)(Bt,{children:[s(`created`),r&&(0,J.jsxs)(J.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,J.jsx)(Y,{$new:o,children:L(e.sourceCreated)}),(0,J.jsx)(Y,{$new:c,children:e.targetCreated>0?L(e.targetCreated):`—`}),!e.directory&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(Bt,{children:s(`size`)}),(0,J.jsx)(Y,{$new:e.sourceSize>e.targetSize,children:N(e.sourceSize)}),(0,J.jsx)(Y,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?N(e.targetSize):`—`})]})]}),(0,J.jsxs)(Vt,{children:[(0,J.jsx)(X,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,J.jsx)(X,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,J.jsx)(X,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,J.jsxs)(Ht,{children:[(0,J.jsx)(Ut,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,J.jsx)(Wt,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,J.jsx)(Lt,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,J.jsxs)(Gt,{children:[(0,J.jsx)(Kt,{}),(0,J.jsx)(qt,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,J.jsx)(Jt,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];ve(bt,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Ct({path:e,directory:t}){let n=B(e??null,t);return n?(0,J.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,J.jsx)(s,{size:22}):(0,J.jsx)(x,{size:22})}var wt=m(De)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,Tt=m.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Et=m.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Dt=m.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Ot=m.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,kt=m.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,At=m.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,jt=m.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Mt=m.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Nt=m.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Pt=m.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Ft=m.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,It=m.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Lt=m.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Rt=m.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,zt=m.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Bt=m.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Y=m.span`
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
`,Vt=m.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,X=m.button`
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
`,Ht=m.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,Ut=m(Ae)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,Wt=m(we)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,Gt=m(ke)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Kt=m.div`
    flex: 1;
`,qt=m(Te)`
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
`,Jt=m(qt)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function Yt(){let e=w(),[t,n]=(0,q.useState)(null);(0,q.useEffect)(()=>ie(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&y.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,J.jsx)(Pe,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Xt({query:e,mode:n,matchCase:o,regex:s,total:l,current:d,focusToken:f,compact:p=!1,placeholder:m,onQuery:h,onPrevious:ee,onNext:g,onMatchCase:_,onRegex:v,onMode:y,onClose:b,onSelectMatches:x}){let S=w(),C=(0,q.useRef)(null),T=m??S(`search_this_folder`);(0,q.useEffect)(()=>{let e=C.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[f]);let E=e=>{e(),C.current?.focus()};return(0,J.jsxs)(Zt,{children:[(0,J.jsx)(r,{}),(0,J.jsx)(Qt,{"aria-label":T,onChange:e=>h(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?ee():g()),e.key===`Escape`&&(e.preventDefault(),b())},placeholder:T,ref:C,spellCheck:!1,value:e}),!p&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)($t,{children:l===0?`0/0`:`${d+1}/${l}`}),x&&(0,J.jsx)(en,{disabled:l===0,onClick:x,title:S(`select_all_matches`),type:`button`,children:(0,J.jsx)(t,{size:12})}),(0,J.jsx)(en,{$chevron:!0,onClick:()=>E(ee),title:S(`previous_match_shift_enter`),type:`button`,children:(0,J.jsx)(u,{size:12})}),(0,J.jsx)(en,{$chevron:!0,$down:!0,onClick:()=>E(g),title:S(`next_match_enter`),type:`button`,children:(0,J.jsx)(u,{size:12})})]}),(0,J.jsx)(tn,{$on:o,onClick:()=>E(_),title:S(`match_case`),type:`button`,children:`Aa`}),(0,J.jsx)(tn,{$on:s,onClick:()=>E(v),title:S(`regular_expression`),type:`button`,children:`.*`}),!p&&(0,J.jsx)(nn,{$on:n===`hide`,onClick:()=>E(y),title:S(n===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:n===`hide`?(0,J.jsx)(c,{size:12}):(0,J.jsx)(a,{size:12})}),(0,J.jsx)(en,{onClick:b,title:S(`close_search_esc`),type:`button`,children:(0,J.jsx)(i,{size:12})})]})}var Zt=m.div`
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
    ${_}
`,Qt=m.input`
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
`,$t=m.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,en=m.button`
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
`,tn=m.button`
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
`,nn=m(tn)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function rn({path:n,label:r,icon:a,focusToken:o,onNavigate:s,onContextMenu:c}){let l=w(),f=K(),[m,h]=(0,q.useState)(!1),[g,_]=(0,q.useState)(``),[v,y]=(0,q.useState)([]),[b,x]=(0,q.useState)(0),[S,C]=(0,q.useState)(null),[T,E]=(0,q.useState)(null),D=Xe(),k=(0,q.useRef)(null),A=(0,q.useRef)(null),j=(0,q.useRef)(0),M=O(n),te=M?D[`${M.deviceId}/${M.shareId}`]??null:null;(0,q.useEffect)(()=>{m||_(n.replace(/\\/g,`/`))},[n,m]),(0,q.useEffect)(()=>{o&&o!==j.current&&(j.current=o,_(n.replace(/\\/g,`/`)),h(!0))},[o,n]),(0,q.useEffect)(()=>{m&&k.current?.select()},[m]),(0,q.useEffect)(()=>{if(!m)return;let e=()=>h(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[m]);let ne=()=>{_(n.replace(/\\/g,`/`)),h(!0)},N=e=>{let t=g.trim(),r=!!(e?.ctrlKey||e?.metaKey);h(!1),t.length>0&&(t!==n||r)&&s(t,r)};(0,q.useEffect)(()=>{if(!m){y([]);return}let e=cn(g);if(!e){y([]);return}let t=new AbortController,n=window.setTimeout(()=>{ce(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));y(i),x(0)},()=>{t.signal.aborted||y([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[g,m]);let P=(e,t=!1)=>{h(!1),s(e.path,t)};if((0,q.useLayoutEffect)(()=>{if(!m){C(null);return}let e=()=>{let e=A.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);C({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[m]),m)return(0,J.jsxs)(mn,{onPointerDown:e=>e.stopPropagation(),ref:A,children:[(0,J.jsxs)(vn,{children:[(0,J.jsx)(`input`,{onChange:e=>_(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&v.length>0)e.preventDefault(),x(e=>(e+1)%v.length);else if(e.key===`ArrowUp`&&v.length>0)e.preventDefault(),x(e=>(e-1+v.length)%v.length);else if(e.key===`Tab`&&v.length>0){e.preventDefault();let t=v[Math.min(b,v.length-1)];_(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?v.length>0?P(v[Math.min(b,v.length-1)],e.ctrlKey||e.metaKey):N(e):e.key===`Escape`&&(v.length>0?y([]):h(!1))},ref:k,spellCheck:!1,value:g}),(0,J.jsx)(Me,{onClick:()=>h(!1),title:l(`cancel`),type:`button`,children:(0,J.jsx)(i,{size:12})}),(0,J.jsx)(Me,{$apply:!0,onClick:N,onPointerDown:e=>e.stopPropagation(),title:l(`open_this_path`),type:`button`,children:(0,J.jsx)(t,{size:14})})]}),v.length>0&&S&&(0,nt.createPortal)((0,J.jsx)(hn,{onPointerDown:e=>e.stopPropagation(),style:{left:S.left,top:S.top,width:S.width},children:v.map((e,t)=>(0,J.jsxs)(gn,{$active:t===b,onClick:t=>P(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>x(t),type:`button`,children:[(0,J.jsx)(G,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,J.jsx)(_n,{children:e.name})]},e.path))}),document.body)]});let F=r?[{label:r,path:n,icon:a}]:an(n,te)??sn(n,f.places);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ln,{onClick:ne,title:l(`click_to_type_a_path`),children:F.map((e,t)=>(0,J.jsxs)(un,{$last:t===F.length-1,children:[t>0&&(0,J.jsx)(fn,{children:(0,J.jsx)(u,{size:9})}),(0,J.jsxs)(pn,{onClick:t=>{t.stopPropagation();let r=t.ctrlKey||t.metaKey;(r||e.path!==n)&&s(e.path,r)},onContextMenu:t=>{t.preventDefault(),t.stopPropagation(),c?c(e.path,t.clientX,t.clientY):E({x:t.clientX,y:t.clientY,path:e.path})},type:`button`,children:[e.place?(0,J.jsx)(dn,{children:(0,J.jsx)(W,{place:e.place,size:13})}):e.icon&&(0,J.jsx)(dn,{children:e.icon}),e.label]})]},e.path))}),T&&(0,J.jsx)(xe,{items:[{label:l(`open`),icon:(0,J.jsx)(ee,{size:14}),onSelect:()=>s(T.path)},{label:l(`open_in_new_tab`),icon:(0,J.jsx)(e,{size:14}),onSelect:()=>s(T.path,!0)},{label:l(`copy_as_path`),icon:(0,J.jsx)(d,{size:14}),separatorBefore:!0,onSelect:()=>void be(T.path)},...Ie(T.path)?[]:[{label:l(`properties`),icon:(0,J.jsx)(p,{size:14}),onSelect:()=>void fe([T.path])}]],onClose:()=>E(null),x:T.x,y:T.y})]})}function an(e,t){let r=O(e);if(!r)return null;let i=F(r.deviceId,r.shareId),a=[{label:t?.device??r.deviceId,path:i,icon:(0,J.jsx)(n,{size:13})},{label:t?.share??r.shareId,path:i}],o=i;for(let e of r.path.split(`/`).filter(Boolean))o=`${o}/${encodeURIComponent(e)}`,a.push({label:e,path:o});return a}function on(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function sn(e,t){let n=on(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>M(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function cn(e){if(Ie(e)||R(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var ln=m.div`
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
`,un=m.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,dn=m.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,fn=m.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,pn=m.button`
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
`,mn=m.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,hn=m.div`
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
`,gn=m.button`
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
`,_n=m.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vn=m(je)`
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
`;function yn(e,t,n,r){if(t.id===`quick`){let t=e.quickAccess??r,i=t.filter(e=>!M(e,n));return i.length===t.length?e:{...e,quickAccess:i}}let i=e.panelPlaces?.[t.id]??t.places??[],a=i.filter(e=>!M(e,n));return a.length===i.length?e:{...e,panelPlaces:{...e.panelPlaces,[t.id]:a}}}var bn=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function Z(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{bn(t)&&e(t)}}}function xn(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}function Sn({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:s=``,version:c=0,historyVersion:u=0,hiddenViews:d=[],hiddenPanels:f=[],asideRef:m,platform:ee,favoritePaths:g=[],onAddFavorite:_,onRemoveFavorite:x,onSettingsChanged:S,onNavigate:C,onOpenView:T}){let[E,D]=(0,q.useState)([]),[O,k]=(0,q.useState)(null),A=w(),[j,P]=(0,q.useState)(null),F=(0,q.useRef)(null),I=(0,q.useRef)(0),re=(0,q.useRef)(Promise.resolve()),ie=K(),L=(0,q.useMemo)(()=>new Set(g.map(te)),[g]);(0,q.useEffect)(()=>{let e=!0,t=I.current;return oe().then(n=>{e&&I.current===t&&(F.current=n,P(n),D(ge(n,s).filter(e=>e.pinned)))},()=>{e&&I.current===t&&(F.current=null,P(null),D([]))}),()=>{e=!1}},[c,s]),(0,q.useEffect)(()=>{if(!y.available)return;let e=E.filter(e=>e.kind===`folder`).map(e=>e.path||s).filter(e=>e.length>0);return y.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>y.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[E,s]);let R=a===`files`,ce=(e,t)=>{k({...xn(e),items:t})},z=(e,t)=>{ce(e,Ve(A,()=>T(t,!1),()=>T(t,!0)))},B=(e,t,n,r)=>{let i=L.has(te(t)),a=r.favorite!==!1&&(i?x:_)?{active:i,onSelect:()=>i?x?.([t]):_?.([t])}:void 0;ce(e,Be(A,{path:t,isDirectory:n,local:r.local,platform:ee,onOpen:r.onOpen,onOpenInNewTab:r.onOpenInNewTab,favorite:a,remove:r.remove}))},le=e=>{I.current+=1,F.current=e,P(e),D(ge(e,s).filter(e=>e.pinned))},ue=async()=>{try{le(await oe())}catch{}},de=(t,n)=>{re.current=re.current.then(async()=>{let r=F.current;if(!r)return;let i=yn(r,t,n,e.map(e=>e.path));if(i!==r){try{le(await se(i))}catch{await ue();return}S?.()}}).catch(()=>void 0)};return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(An,{ref:m,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,J.jsxs)(jn,{children:[!d.includes(`home`)&&(0,J.jsxs)(Q,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>T(`home`,H(e)),...Z(e=>z(e,`home`)),title:A(`overview`),type:`button`,children:[(0,J.jsx)(b,{}),(0,J.jsx)($,{children:A(`overview`)})]}),!d.includes(`recycle`)&&(0,J.jsxs)(Q,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>T(`recycle`,H(e)),...Z(e=>z(e,`recycle`)),title:A(`recycle_bin`),type:`button`,children:[(0,J.jsx)(l,{}),(0,J.jsx)($,{children:A(`recycle_bin`)})]}),!d.includes(`gallery`)&&(0,J.jsxs)(Q,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>T(`gallery`,H(e)),...Z(e=>z(e,`gallery`)),title:A(`gallery`),type:`button`,children:[(0,J.jsx)(h,{}),(0,J.jsx)($,{children:A(`gallery`)})]}),!d.includes(`history`)&&(0,J.jsxs)(Q,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>T(`history`,H(e)),...Z(e=>z(e,`history`)),title:A(`history`),type:`button`,children:[(0,J.jsx)(v,{}),(0,J.jsx)($,{children:A(`history`)})]})]}),E.filter(e=>!f.includes(e.kind)).map(a=>(0,J.jsxs)(Nn,{children:[(0,J.jsxs)(Q,{as:`div`,$active:!1,children:[(0,J.jsx)(In,{children:(0,J.jsx)(me,{panel:a,size:16})}),(0,J.jsx)($,{children:A(a.title)})]}),(0,J.jsx)(Pn,{children:(0,J.jsxs)(Fn,{"data-scrollbar":`none`,children:[a.kind===`quick`&&he(a,e,j).map(e=>(0,J.jsxs)(Q,{$active:R&&M(i,e.path),"data-sidebar-active":R&&M(i,e.path)?`true`:void 0,onClick:t=>C(e.path,H(t)),...Z(t=>B(t,e.path,!0,{onOpen:()=>C(e.path,!1),onOpenInNewTab:()=>C(e.path,!0),remove:S?{label:`remove_from_quick_access`,onSelect:()=>de(a,e.path)}:void 0})),title:e.path,type:`button`,children:[(0,J.jsx)(W,{place:e}),(0,J.jsx)($,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=U(ie,e.path);return(0,J.jsxs)(Q,{$active:R&&M(i,e.path),onClick:t=>e.isDirectory?C(e.path,H(t)):void V(e.path),...Z(t=>B(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?C(e.path,!1):void V(e.path),onOpenInNewTab:e.isDirectory?()=>C(e.path,!0):void 0})),title:e.path,type:`button`,children:[t&&ie.useIcons?(0,J.jsx)(W,{place:t}):(0,J.jsx)(G,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,J.jsx)($,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,J.jsx)(Tn,{historyVersion:u,onNavigate:C,onPathMenu:B}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,J.jsxs)(Q,{$active:R&&M(i,e.name),onClick:t=>C(e.name,H(t)),...Z(t=>B(t,e.name,!0,{favorite:!1,onOpen:()=>C(e.name,!1),onOpenInNewTab:()=>C(e.name,!0)})),title:e.name,type:`button`,children:[(0,J.jsx)(o,{}),(0,J.jsxs)($,{children:[ae(e),(0,J.jsxs)(Ln,{children:[N(e.freeSpace),` free`]}),(0,J.jsx)(Rn,{duration:130,ratio:t,tone:ne(t)})]})]},e.name)}),a.kind===`favorites`&&(0,J.jsx)(Dn,{favorites:j?.favorites??[],onNavigate:C,onPathMenu:B}),a.kind===`share`&&(0,J.jsx)(En,{onNavigate:C,onPathMenu:B}),a.kind===`folder`&&(0,J.jsx)(On,{onNavigate:C,onPathMenu:B,path:a.path||s})]})})]},a.id)),!d.includes(`settings`)&&(0,J.jsx)(Mn,{children:(0,J.jsxs)(Q,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>T(`settings`,H(e)),...Z(e=>z(e,`settings`)),title:A(`settings`),type:`button`,children:[(0,J.jsx)(p,{}),(0,J.jsx)($,{children:A(`settings`)})]})})]}),O&&(0,J.jsx)(xe,{items:O.items,onClose:()=>k(null),x:O.x,y:O.y})]})}var Cn=10,wn=40;function Tn({historyVersion:e=0,onNavigate:t,onPathMenu:n}){let r=w(),[i,a]=(0,q.useState)(null),o=K();return(0,q.useEffect)(()=>{de().then(a,()=>a([]))},[e]),(i??[]).slice(0,15).map(e=>{let i=U(o,e.path);return(0,J.jsxs)(Q,{$active:!1,onClick:n=>t(e.path,H(n)),...Z(r=>n(r,e.path,!0,{onOpen:()=>t(e.path,!1),onOpenInNewTab:()=>t(e.path,!0)})),title:A(r,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[i&&o.useIcons?(0,J.jsx)(W,{place:i}):(0,J.jsx)(G,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,J.jsx)($,{children:i?.name||e.name})]},e.path)})}function En({onNavigate:e,onPathMenu:t}){let r=w(),[i,a]=(0,q.useState)(null);(0,q.useEffect)(()=>{_e().then(a,()=>a([]))},[]),(0,q.useEffect)(()=>y.on(e=>{e.type===`share.peers`&&_e().then(a,()=>void 0)}),[]);let o=(i??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return o.length===0?(0,J.jsx)(Q,{as:`div`,$active:!1,children:(0,J.jsx)($,{children:r(`nothing_is_shared_yet`)})}):(0,J.jsx)(J.Fragment,{children:o.map(({peer:r,share:i})=>(0,J.jsxs)(Q,{$active:!1,onClick:t=>e(F(r.id,i.id),H(t)),...Z(n=>t(n,F(r.id,i.id),!0,{local:!1,favorite:!1,onOpen:()=>e(F(r.id,i.id),!1),onOpenInNewTab:()=>e(F(r.id,i.id),!0)})),title:`${r.name} · ${i.name}`,type:`button`,children:[(0,J.jsx)(n,{size:16}),(0,J.jsxs)($,{children:[i.name,(0,J.jsx)(Ln,{children:r.name})]})]},`${r.id}:${i.id}`))})}function Dn({favorites:e,onNavigate:t,onPathMenu:n}){let r=w(),i=K();return e.length===0?(0,J.jsx)(Q,{as:`div`,$active:!1,children:(0,J.jsx)($,{children:r(`no_favorites_yet`)})}):(0,J.jsx)(J.Fragment,{children:e.map(e=>{let r=U(i,e.path);return(0,J.jsxs)(Q,{$active:!1,onClick:n=>e.isDirectory?t(e.path,H(n)):void V(e.path),...Z(r=>n(r,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?t(e.path,!1):void V(e.path),onOpenInNewTab:e.isDirectory?()=>t(e.path,!0):void 0})),title:e.path,type:`button`,children:[r&&i.useIcons?(0,J.jsx)(W,{place:r}):(0,J.jsx)(G,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,J.jsx)($,{children:r?.name||e.name})]},e.path)})})}function On({path:e,onNavigate:t,onPathMenu:n}){let[r,i]=(0,q.useState)(null);(0,q.useEffect)(()=>{e&&(i(null),ue(e,!1).then(i,()=>i(null)))},[e]),(0,q.useEffect)(()=>{if(e&&y.available)return ie(`fs.changed`,t=>{typeof t?.path==`string`&&M(t.path,e)&&ue(e,!1,!1,0,void 0,void 0,!0).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,Cn),s=a.filter(e=>!e.isDirectory).slice(0,wn);return(0,J.jsxs)(J.Fragment,{children:[o.map(e=>(0,J.jsx)(kn,{entry:e,onNavigate:t,onPathMenu:n},e.fullPath)),s.map(e=>(0,J.jsx)(kn,{entry:e,onNavigate:t,onPathMenu:n},e.fullPath))]})}function kn({entry:e,onNavigate:t,onPathMenu:n}){let r=K(),i=U(r,e.fullPath);return(0,J.jsxs)(Q,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,H(n)):void V(e.fullPath),...Z(r=>n(r,e.fullPath,e.isDirectory,{onOpen:()=>e.isDirectory?t(e.fullPath,!1):void V(e.fullPath),onOpenInNewTab:e.isDirectory?()=>t(e.fullPath,!0):void 0})),title:e.fullPath,type:`button`,children:[i&&r.useIcons?(0,J.jsx)(W,{place:i}):(0,J.jsx)(G,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,J.jsx)($,{children:i?.name||e.name})]})}var An=m.aside`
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
`,jn=m.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Mn=m(jn)`
    margin-top: auto;
`,Nn=m.div`
    display: flex;
    flex-direction: column;
`,Pn=m.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${An}:hover ${Nn}:hover > &,
    ${An}:focus-within ${Nn}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Fn=m.div`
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
`,Q=m.button`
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
`,In=m.span`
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
`,$=m.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ln=m.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Rn=m(Se)`
    margin-top: 1px;
`;export{St as a,tt as c,et as d,Ze as f,Yt as i,Qe as l,rn as n,_t as o,Xe as p,Xt as r,rt as s,Sn as t,$e as u};