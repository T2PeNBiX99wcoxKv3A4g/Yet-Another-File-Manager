import{A as e,Dt as t,F as n,I as r,It as i,J as a,K as o,O as s,Ot as c,Q as l,Rt as u,Sn as d,Y as f,_n as p,b as m,f as h,it as g,k as _,ln as v,mt as y,ot as b,pn as x,q as S,r as C,un as w,v as T,wt as E,yn as D}from"./panel-Co6G2Po3.js";import{$ as O,A as k,B as A,I as j,K as M,N,O as P,Q as F,R as I,S as ee,U as L,X as R,Y as z,Z as B,et as V,g as H,it as te,nt as ne,tt as re}from"./scrollbars-CataHMk5.js";import{C as ie,Ct as ae,Tt as oe,W as se,X as ce,Y as le,it as ue,tt as de}from"./files-BzmKqaMC.js";import{c as fe,s as pe}from"./grouping-DM0dyMlV.js";import{n as me}from"./system-Biy9xQw_.js";import{A as he,n as ge}from"./dialogs-Crg06O1j.js";import{G as U,o as _e}from"./share-B9WS5C_4.js";import{a as ve,r as ye}from"./storage-CPDWz4jZ.js";import{c as be,g as xe}from"./ssh-DYlJYPN2.js";import{n as Se,o as Ce,s as we}from"./buttons-DLuGu8S5.js";import{i as Te,n as Ee,r as De,t as Oe}from"./dialog-BH-0RR8g.js";import{i as ke,r as Ae,t as je}from"./inputs-Bv7C_c2g.js";import{n as Me,t as Ne}from"./ConfirmDialog-DIXOvUke.js";import{I as Pe,_ as Fe,a as Ie,c as W,d as Le,f as Re,g as ze,h as Be,i as Ve,l as G,m as K,o as He,p as Ue,r as We,s as Ge,t as Ke,u as qe}from"./glyph-THOj_Ubk.js";import{t as Je}from"./PathIcon-CG-x6GyA.js";import{r as Ye,t as Xe}from"./views-CUe_Hx81.js";import{a as Ze,i as Qe}from"./concepts-CWJ2Eqdw.js";import{n as $e}from"./ViewMenu-BZpnCRqE.js";var q=d(D(),1),et={},tt=!1,nt=new Set;function rt(e){et=e;for(let e of nt)e()}async function it(){let e=await _e(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};rt(t)}function at(){tt||(tt=!0,it().catch(()=>void 0),x.on(e=>{e.type===`share.peers`&&it().catch(()=>void 0)}))}function ot(e){return at(),nt.add(e),()=>{nt.delete(e)}}var st=()=>et;function ct(){return(0,q.useSyncExternalStore)(ot,st)}var lt=[];function ut(){return(0,q.useSyncExternalStore)(ue,ce,ce)?.sshConnections??lt}var dt={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},J=w();function ft({location:e,size:t=13}){switch(Ye(e)){case`home`:return(0,J.jsx)(g,{size:t});case`settings`:return(0,J.jsx)(l,{size:t});case`recycle`:return(0,J.jsx)(u,{size:t});case`gallery`:return(0,J.jsx)(f,{size:t});default:return z(e)?(0,J.jsx)(i,{size:t}):N(e)?(0,J.jsx)(T,{size:t}):(0,J.jsx)(f,{size:t})}}function pt(e){return ee(e)}function mt(){let e=v(),t=ct(),n=ut();return r=>{let i=Ye(r);return i?e(dt[i]):ne(r,t)??F(r,n)??pt(r)}}function ht({settings:e,theme:t,bounds:n=null}){let r=e?.backgroundSource??null,i=r?.startsWith(`url:`)?r.slice(4):j(r)?r:null,a=r?.startsWith(`file:`)?r.slice(5):null,o=oe(a),s=r?.startsWith(`builtin:`)?Qe(r,t):i??o,c=i===null?a===null?r!==null&&Ze(r):I(a):I(i.split(/[?#]/)[0]);if(!r||!s)return null;let l=e?.backgroundBlur??se().backgroundBlur,u=e?.backgroundSaturation??se().backgroundSaturation,d=e?.backgroundBrightness??se().backgroundBrightness;return(0,J.jsx)($e,{blur:l,bounds:n,brightness:d,saturation:u,url:s,video:c})}var Y=te();function gt({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=v(),s=(0,q.useRef)(null),[c,l]=(0,q.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return Me({onCancel:i,initialFocus:s}),(0,q.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,Y.createPortal)((0,J.jsx)(De,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,J.jsxs)(bt,{role:`alertdialog`,"aria-modal":`true`,children:[(0,J.jsx)(Te,{children:o(`protected_folder`)}),(0,J.jsx)(xt,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,J.jsx)(St,{children:t.map(e=>(0,J.jsxs)(Ct,{children:[(0,J.jsx)(wt,{children:e.path}),(0,J.jsx)(Tt,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,J.jsx)(Et,{children:_t(o,u,r??!1)}),(0,J.jsx)(Dt,{children:vt(o,u)}),(0,J.jsx)(Ot,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,J.jsxs)(Oe,{children:[(0,J.jsx)(we,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,J.jsx)(kt,{disabled:c>0,onClick:a,type:`button`,children:c>0?yt(o,u,c):yt(o,u,0)})]})]})}),document.body)}function _t(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function vt(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function yt(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var bt=p(Ee)`
    width: min(560px, 100%);
`,xt=p.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,St=p.div`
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
`,Ct=p.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,wt=p.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Tt=p.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Et=p.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Dt=p.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Ot=p.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,kt=p(Se)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function At(){let e=v(),[t,n]=(0,q.useState)(null),r=(0,q.useRef)(null),i=(0,q.useRef)(null);(0,q.useEffect)(()=>(ge(e=>new Promise(t=>{r.current=t,n(e)})),()=>ge(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return Me({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,Y.createPortal)((0,J.jsx)(De,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,J.jsxs)(jt,{role:`alertdialog`,"aria-modal":`true`,children:[(0,J.jsx)(Te,{children:e(`notice`)}),(0,J.jsx)(Mt,{children:t}),(0,J.jsx)(Oe,{children:(0,J.jsx)(we,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var jt=p(Ee)`
    width: min(440px, 100%);
`,Mt=p.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,Nt=`yafm.conflicts.last`;function Pt(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Ft({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=v(),c=(r?Pt(ye(Nt)):null)??Pt(n),[l,u]=(0,q.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,q.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return Me({onCancel:()=>i(null),initialFocus:d}),(0,Y.createPortal)((0,J.jsx)(De,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,J.jsxs)(Lt,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,J.jsxs)(Rt,{children:[(0,J.jsx)(zt,{children:a??s(`copy_conflicts`)}),(0,J.jsx)(Bt,{children:o??(0,J.jsxs)(J.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,J.jsxs)(Kt,{children:[(0,J.jsx)(qt,{children:s(`apply_to_all`)}),(0,J.jsx)(Z,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,J.jsx)(Z,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,J.jsx)(Z,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,J.jsx)(Vt,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,J.jsxs)(Ht,{children:[(0,J.jsxs)(Ut,{children:[(0,J.jsxs)(Wt,{title:e.source,children:[(0,J.jsx)(It,{directory:e.directory,path:e.source}),(0,J.jsx)(Jt,{children:e.name})]}),(0,J.jsx)(Gt,{children:`→`}),(0,J.jsxs)(Wt,{title:e.destination,children:[(0,J.jsx)(It,{directory:e.directory,path:e.destination}),(0,J.jsx)(Jt,{children:e.name})]}),e.samePath?(0,J.jsx)(Xt,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,J.jsx)(Yt,{$older:!1,$newer:!1}):(0,J.jsx)(Yt,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,J.jsxs)(Zt,{children:[(0,J.jsx)(`span`,{}),(0,J.jsx)(Qt,{children:s(`source`)}),(0,J.jsx)(Qt,{children:s(`destination`)}),(0,J.jsxs)($t,{children:[s(`modified`),n&&(0,J.jsxs)(J.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,J.jsx)(X,{$new:a,children:k(e.sourceModified)}),(0,J.jsx)(X,{$new:i,children:e.targetModified>0?k(e.targetModified):`—`}),(0,J.jsxs)($t,{children:[s(`created`),r&&(0,J.jsxs)(J.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,J.jsx)(X,{$new:o,children:k(e.sourceCreated)}),(0,J.jsx)(X,{$new:c,children:e.targetCreated>0?k(e.targetCreated):`—`}),!e.directory&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)($t,{children:s(`size`)}),(0,J.jsx)(X,{$new:e.sourceSize>e.targetSize,children:P(e.sourceSize)}),(0,J.jsx)(X,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?P(e.targetSize):`—`})]})]}),(0,J.jsxs)(en,{children:[(0,J.jsx)(Z,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,J.jsx)(Z,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,J.jsx)(Z,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,J.jsxs)(tn,{children:[(0,J.jsx)(nn,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,J.jsx)(rn,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,J.jsx)(Xt,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,J.jsxs)(an,{children:[(0,J.jsx)(on,{}),(0,J.jsx)(sn,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,J.jsx)(cn,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];ve(Nt,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function It({path:e,directory:t}){let n=ae(e??null,t);return n?(0,J.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,J.jsx)(f,{size:22}):(0,J.jsx)(a,{size:22})}var Lt=p(Ee)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,Rt=p.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,zt=p.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Bt=p.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Vt=p.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Ht=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Ut=p.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Wt=p.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Gt=p.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Kt=p.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,qt=p.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Jt=p.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Yt=p.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Xt=p.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Zt=p.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Qt=p.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,$t=p.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,X=p.span`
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
`,en=p.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,Z=p.button`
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
`,tn=p.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,nn=p(ke)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,rn=p(Ce)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,an=p(Oe)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,on=p.div`
    flex: 1;
`,sn=p(we)`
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
`,cn=p(sn)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function ln(){let e=v(),[t,n]=(0,q.useState)(null);(0,q.useEffect)(()=>H(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&x.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,J.jsx)(Ne,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function un({query:e,mode:n,matchCase:i,regex:a,total:c,current:l,focusToken:u,compact:d=!1,placeholder:f,onQuery:p,onPrevious:m,onNext:h,onMatchCase:g,onRegex:y,onMode:b,onClose:x,onSelectMatches:C}){let w=v(),T=(0,q.useRef)(null),E=f??w(`search_this_folder`);(0,q.useEffect)(()=>{let e=T.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[u]);let D=e=>{e(),T.current?.focus()};return(0,J.jsxs)(dn,{children:[(0,J.jsx)(t,{}),(0,J.jsx)(fn,{"aria-label":E,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?m():h()),e.key===`Escape`&&(e.preventDefault(),x())},placeholder:E,ref:T,spellCheck:!1,value:e}),!d&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(pn,{children:c===0?`0/0`:`${l+1}/${c}`}),C&&(0,J.jsx)(Q,{disabled:c===0,onClick:C,title:w(`select_all_matches`),type:`button`,children:(0,J.jsx)(s,{size:12})}),(0,J.jsx)(Q,{$chevron:!0,onClick:()=>D(m),title:w(`previous_match_shift_enter`),type:`button`,children:(0,J.jsx)(_,{size:12})}),(0,J.jsx)(Q,{$chevron:!0,$down:!0,onClick:()=>D(h),title:w(`next_match_enter`),type:`button`,children:(0,J.jsx)(_,{size:12})})]}),(0,J.jsx)(mn,{$on:i,onClick:()=>D(g),title:w(`match_case`),type:`button`,children:`Aa`}),(0,J.jsx)(mn,{$on:a,onClick:()=>D(y),title:w(`regular_expression`),type:`button`,children:`.*`}),!d&&(0,J.jsx)(hn,{$on:n===`hide`,onClick:()=>D(b),title:w(n===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:n===`hide`?(0,J.jsx)(S,{size:12}):(0,J.jsx)(o,{size:12})}),(0,J.jsx)(Q,{onClick:x,title:w(`close_search_esc`),type:`button`,children:(0,J.jsx)(r,{size:12})})]})}var dn=p.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${C}
    color: var(--text-muted);
    ${h}
`,fn=p.input`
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
`,pn=p.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Q=p.button`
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
`,mn=p.button`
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
`,hn=p(mn)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function gn(){let[e,t]=(0,q.useState)(!1),[n,r]=(0,q.useState)(!1);return(0,q.useEffect)(()=>{if(!x.available)return;let e=!1;me().then(n=>{e||t(n.rounded===!0)},()=>void 0);let n=x.on(e=>{let t=e;t.type===`window.state`&&typeof t.data?.maximized==`boolean`&&r(t.data.maximized)});return()=>{e=!0,n()}},[]),(0,q.useEffect)(()=>{document.documentElement.classList.toggle(`window-rounded`,e)},[e]),e&&!n}function _n({path:e,label:t,icon:i,focusToken:a,onNavigate:o,onContextMenu:c}){let u=v(),d=xe(),[f,p]=(0,q.useState)(!1),[h,g]=(0,q.useState)(``),[y,b]=(0,q.useState)([]),[x,S]=(0,q.useState)(0),[C,w]=(0,q.useState)(null),[T,D]=(0,q.useState)(null),O=ct(),k=ut(),A=(0,q.useRef)(null),j=(0,q.useRef)(null),M=(0,q.useRef)(0),N=V(e),P=N?O[`${N.deviceId}/${N.shareId}`]??null:null,F=R(e),I=F?k.find(e=>e.id===F.connectionId)?.name??null:null;(0,q.useEffect)(()=>{f||g($(e))},[e,f]),(0,q.useEffect)(()=>{a&&a!==M.current&&(M.current=a,g($(e)),p(!0))},[a,e]),(0,q.useEffect)(()=>{f&&A.current?.select()},[f]),(0,q.useEffect)(()=>{if(!f)return;let e=()=>p(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[f]);let ee=()=>{g($(e)),p(!0)},L=t=>{let n=h.trim(),r=!!(t?.ctrlKey||t?.metaKey);p(!1),n.length>0&&(n!==e||r)&&o(n,r)};(0,q.useEffect)(()=>{if(!f){b([]);return}let e=Sn(h);if(!e){b([]);return}let t=new AbortController,n=window.setTimeout(()=>{ie(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));b(i),S(0)},()=>{t.signal.aborted||b([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[h,f]);let B=(e,t=!1)=>{p(!1),o(e.path,t)};if((0,q.useLayoutEffect)(()=>{if(!f){w(null);return}let e=()=>{let e=j.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);w({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[f]),f)return(0,J.jsxs)(On,{onPointerDown:e=>e.stopPropagation(),ref:j,children:[(0,J.jsxs)(Mn,{children:[(0,J.jsx)(`input`,{onChange:e=>g(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&y.length>0)e.preventDefault(),S(e=>(e+1)%y.length);else if(e.key===`ArrowUp`&&y.length>0)e.preventDefault(),S(e=>(e-1+y.length)%y.length);else if(e.key===`Tab`&&y.length>0){e.preventDefault();let t=y[Math.min(x,y.length-1)];g(`${$(t.path)}/`)}else e.key===`Enter`?y.length>0?B(y[Math.min(x,y.length-1)],e.ctrlKey||e.metaKey):L(e):e.key===`Escape`&&(y.length>0?b([]):p(!1))},ref:A,spellCheck:!1,value:h}),(0,J.jsx)(je,{onClick:()=>p(!1),title:u(`cancel`),type:`button`,children:(0,J.jsx)(r,{size:12})}),(0,J.jsx)(je,{$apply:!0,onClick:L,onPointerDown:e=>e.stopPropagation(),title:u(`open_this_path`),type:`button`,children:(0,J.jsx)(s,{size:14})})]}),y.length>0&&C&&(0,Y.createPortal)((0,J.jsx)(kn,{onPointerDown:e=>e.stopPropagation(),style:{left:C.left,top:C.top,width:C.width},children:y.map((e,t)=>(0,J.jsxs)(An,{$active:t===x,onClick:t=>B(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>S(t),type:`button`,children:[(0,J.jsx)(Je,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,J.jsx)(jn,{children:e.name})]},e.path))}),document.body)]});let H=t?[{label:t,path:e,icon:i}]:vn(e,P)??yn(e,I)??xn(e,d.places);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(Cn,{onClick:ee,title:u(`click_to_type_a_path`),children:H.map((t,n)=>(0,J.jsxs)(wn,{$last:n===H.length-1,children:[n>0&&(0,J.jsx)(En,{children:(0,J.jsx)(_,{size:9})}),(0,J.jsxs)(Dn,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&o(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),c&&!z(t.path)?c(t.path,e.clientX,e.clientY):D({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,J.jsx)(Tn,{children:(0,J.jsx)(be,{place:t.place,size:13})}):t.icon&&(0,J.jsx)(Tn,{children:t.icon}),t.label]})]},t.path))}),T&&(0,J.jsx)(pe,{items:[{label:u(`open`),icon:(0,J.jsx)(m,{size:14}),onSelect:()=>o(T.path)},{label:u(`open_in_new_tab`),icon:(0,J.jsx)(E,{size:14}),onSelect:()=>o(T.path,!0)},{label:u(`copy_as_path`),icon:(0,J.jsx)(n,{size:14}),separatorBefore:!0,onSelect:()=>void fe(T.path)},...!Xe(T.path)&&!z(T.path)?[{label:u(`properties`),icon:(0,J.jsx)(l,{size:14}),onSelect:()=>void he([T.path])}]:[]],onClose:()=>D(null),x:T.x,y:T.y})]})}function vn(e,t){let n=V(e);if(!n)return null;let r=re(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,J.jsx)(c,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function yn(e,t){let n=R(e);if(!n)return null;let r=B(n.connectionId),a=[{label:t??n.connectionId,path:r,icon:(0,J.jsx)(i,{size:13})}],o=n.path.split(`/`).filter(Boolean);for(let e=0;e<o.length;e++){let t=`/${o.slice(0,e+1).join(`/`)}`;a.push({label:o[e],path:B(n.connectionId,t)})}return a}function $(e){return L(e)===`\\`?e.replace(/\\/g,`/`):e}function bn(e){let t=L(e),n=t===`/`?e.split(`/`).filter(e=>e.length>0):e.split(/[\\/]/).filter(e=>e.length>0),r=[];if(t===`/`){let t=e.startsWith(`/`);t&&r.push({label:`/`,path:`/`});let i=t?`/`:``;for(let e of n)i=i===`/`?`/${e}`:i.length===0?e:`${i}/${e}`,r.push({label:e,path:i});return r}let i=``;return n.forEach((e,t)=>{i=t===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`,r.push({label:e,path:i})}),r}function xn(e,t){let n=bn(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>M(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function Sn(e){if(Xe(e)||O(e)||z(e))return null;let t=L(e)===`/`?e.lastIndexOf(`/`):Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Cn=p.div`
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
`,wn=p.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Tn=p.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,En=p.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Dn=p.button`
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
`,On=p.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,kn=p.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${C}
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
`,An=p.button`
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
`,jn=p.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mn=p(Ae)`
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
`;function Nn(e,t,n,r){if(t.id===`quick`){let t=e.quickAccess??r,i=t.filter(e=>!M(e,n));return i.length===t.length?e:{...e,quickAccess:i}}let i=e.panelPlaces?.[t.id]??t.places??[],a=i.filter(e=>!M(e,n));return a.length===i.length?e:{...e,panelPlaces:{...e.panelPlaces,[t.id]:a}}}function Pn({places:t,drives:n,recent:r,recentLimit:i,currentPath:a,activeKind:o,homePath:s=``,version:c=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,platform:h,favoritePaths:g=[],onAddFavorite:_,onRemoveFavorite:S,onSettingsChanged:C,onNavigate:w,onOpenView:T}){let[E,D]=(0,q.useState)([]),[O,k]=(0,q.useState)(null),j=v(),[M,N]=(0,q.useState)(null),P=(0,q.useRef)(null),F=(0,q.useRef)(0),I=(0,q.useRef)(Promise.resolve()),ee=(0,q.useMemo)(()=>new Set(g.map(A)),[g]);(0,q.useEffect)(()=>{let e=!0,t=F.current;return le().then(n=>{e&&F.current===t&&(P.current=n,N(n),D(Pe(n,s,h).filter(e=>e.pinned)))},()=>{e&&F.current===t&&(P.current=null,N(null),D([]))}),()=>{e=!1}},[c,s,h]),(0,q.useEffect)(()=>{if(!x.available)return;let e=E.filter(e=>e.kind===`folder`).map(e=>e.path||s).filter(e=>e.length>0);return x.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>x.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[E,s]);let L=o===`files`,R=(e,t)=>{k({...Ue(e),items:t})},z=(e,t)=>{R(e,Fe(j,()=>T(t,!1),()=>T(t,!0)))},B=(e,t,n,r)=>{let i=ee.has(A(t)),a=r.favorite!==!1&&(i?S:_)?{active:i,onSelect:()=>i?S?.([t]):_?.([t])}:void 0;R(e,ze(j,{path:t,isDirectory:n,local:r.local,platform:h,onOpen:r.onOpen,onOpenInNewTab:r.onOpenInNewTab,favorite:a,remove:r.remove}))},V=e=>{F.current+=1,P.current=e,N(e),D(Pe(e,s,h).filter(e=>e.pinned))},H=async()=>{try{V(await le())}catch{}},te=(e,n)=>{I.current=I.current.then(async()=>{let r=P.current;if(!r)return;let i=Nn(r,e,n,t.map(e=>e.path));if(i!==r){try{V(await de(i))}catch{await H();return}C?.()}}).catch(()=>void 0)},ne=e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},re={places:t,drives:n,recent:r,recentLimit:i,settings:M,homePath:s,currentPath:a,showFiles:L,historyVersion:d,onNavigate:w,openPathMenu:B,removeQuickPlace:te,onSettingsChanged:C};return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(Ve,{ref:m,"data-scrollbar":`none`,onKeyDown:ne,children:[(0,J.jsxs)(qe,{children:[!f.includes(`home`)&&(0,J.jsxs)(W,{$active:o===`home`,"data-sidebar-active":o===`home`?`true`:void 0,onClick:e=>T(`home`,U(e)),...K(e=>z(e,`home`)),title:j(`overview`),type:`button`,children:[(0,J.jsx)(y,{}),(0,J.jsx)(G,{children:j(`overview`)})]}),!f.includes(`recycle`)&&(0,J.jsxs)(W,{$active:o===`recycle`,"data-sidebar-active":o===`recycle`?`true`:void 0,onClick:e=>T(`recycle`,U(e)),...K(e=>z(e,`recycle`)),title:j(`recycle_bin`),type:`button`,children:[(0,J.jsx)(u,{}),(0,J.jsx)(G,{children:j(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,J.jsxs)(W,{$active:o===`gallery`,"data-sidebar-active":o===`gallery`?`true`:void 0,onClick:e=>T(`gallery`,U(e)),...K(e=>z(e,`gallery`)),title:j(`gallery`),type:`button`,children:[(0,J.jsx)(b,{}),(0,J.jsx)(G,{children:j(`gallery`)})]}),!f.includes(`history`)&&(0,J.jsxs)(W,{$active:o===`history`,"data-sidebar-active":o===`history`?`true`:void 0,onClick:e=>T(`history`,U(e)),...K(e=>z(e,`history`)),title:j(`history`),type:`button`,children:[(0,J.jsx)(e,{}),(0,J.jsx)(G,{children:j(`history`)})]})]}),(0,J.jsx)(Be.Provider,{value:re,children:E.filter(e=>!p.includes(e.kind)).map(e=>{let t=We(e.kind).sidebarBody;return(0,J.jsxs)(Le,{children:[(0,J.jsxs)(W,{as:`div`,$active:!1,children:[(0,J.jsx)(He,{children:(0,J.jsx)(Ke,{panel:e,size:16})}),(0,J.jsx)(G,{children:j(e.title)})]}),(0,J.jsx)(Re,{children:(0,J.jsx)(Ge,{"data-scrollbar":`none`,children:(0,J.jsx)(t,{panel:e})})})]},e.id)})}),!f.includes(`settings`)&&(0,J.jsx)(Ie,{children:(0,J.jsxs)(W,{$active:o===`settings`,"data-sidebar-active":o===`settings`?`true`:void 0,onClick:e=>T(`settings`,U(e)),...K(e=>z(e,`settings`)),title:j(`settings`),type:`button`,children:[(0,J.jsx)(l,{}),(0,J.jsx)(G,{children:j(`settings`)})]})})]}),O&&(0,J.jsx)(pe,{items:O.items,onClose:()=>k(null),x:O.x,y:O.y})]})}export{ln as a,gt as c,pt as d,mt as f,ct as h,un as i,ht as l,ut as m,_n as n,Ft as o,dt as p,gn as r,At as s,Pn as t,ft as u};