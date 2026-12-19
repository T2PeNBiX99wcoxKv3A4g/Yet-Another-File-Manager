import{$ as e,Ct as t,D as n,Dt as r,F as i,Tt as a,_n as o,a as s,bn as c,cn as l,ct as u,et as d,fn as f,gn as p,gt as m,kt as h,ln as g,t as _,ut as v,vn as y,x as b,xn as x,xt as S,yt as C,zt as ee}from"./panel-wmJ-hguL.js";import{J as te,P as ne,T as w,U as re,et as ie,i as ae,k as oe,r as se,v as ce,wt as le,x as ue}from"./files-BBD92-pH.js";import{t as de}from"./textSearch-Dp3Cm6PX.js";import{l as fe,n as pe,t as me}from"./atoms-zroWfsm5.js";import{C as he,D as ge,E as _e,F as ve,O as ye,P as be,S as xe,T as Se,V as Ce,Z as T,f as we,k as Te,o as Ee,p as De}from"./share-j6KqXBRT.js";import{a as Oe,i as ke,n as Ae,r as je}from"./concepts-CWJ2Eqdw.js";import{i as Me,o as Ne,r as E,s as D,t as Pe}from"./grouping-B1LkZptj.js";import{C as O,D as Fe,_ as Ie,a as k,b as A,g as Le,h as Re,i as ze,l as Be,n as Ve,o as He,r as Ue,s as We,t as j,u as M,v as Ge,w as Ke,y as qe}from"./EntryTiles-9JYsaVcZ.js";import{c as Je}from"./dialogs-tDyELU2i.js";import{l as N,n as P,o as Ye,r as Xe,t as F,u as Ze}from"./PathIcon-D-v9apKv.js";import{B as Qe,L as $e,S as et,V as tt,W as nt,_ as rt,g as it,k as at,u as ot,v as I,z as L}from"./theme-Dlkk17CH.js";import{a as st,i as ct,n as lt,o as ut,t as dt}from"./EntryMenu-BjYTS2lW.js";import{t as ft}from"./IconPicker-BebbfVZx.js";import{a as pt,i as mt,n as ht,o as gt,r as _t,t as vt}from"./panelChrome-B6GzF41y.js";import{a as yt,o as bt}from"./inputs-CB3q01qa.js";var R=x(y(),1),xt=(0,R.createContext)(null);function z(){let e=(0,R.useContext)(xt);if(!e)throw Error(`Overview panel components must be rendered inside OverviewView.`);return e}var B=g();function St({iconSize:e,gridSize:t,onChange:n}){let r=l(),[o,s]=(0,R.useState)(!1),c=(0,R.useRef)(null),f=_e();return fe(c,()=>s(!1),{enabled:o,escape:!0}),(0,B.jsxs)(Ct,{ref:c,children:[(0,B.jsx)(wt,{$active:o,onClick:()=>s(e=>!e),title:r(`view`),type:`button`,children:(0,B.jsx)(h,{size:12})}),o&&(0,B.jsxs)(mt,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,B.jsxs)(_t,{children:[(0,B.jsxs)(pt,{children:[(0,B.jsx)(m,{size:12}),r(`view`)]}),(0,B.jsx)(ht,{onClick:()=>s(!1),title:r(`close`),type:`button`,children:(0,B.jsx)(i,{size:10})})]}),(0,B.jsx)(vt,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,B.jsxs)(Tt,{children:[(0,B.jsxs)(Et,{children:[(0,B.jsxs)(Dt,{children:[(0,B.jsx)(u,{size:11}),r(`list_icon_size`),(0,B.jsxs)(Ot,{children:[e,`px`]})]}),(0,B.jsxs)(kt,{children:[(0,B.jsx)(yt,{$fill:bt(e,16,48),"aria-label":r(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,B.jsx)(At,{"aria-label":r(`reset`),disabled:e===f.iconSize,onClick:()=>n({iconSize:f.iconSize}),title:r(`reset`),type:`button`,children:(0,B.jsx)(a,{size:11})})]})]}),(0,B.jsxs)(Et,{children:[(0,B.jsxs)(Dt,{children:[(0,B.jsx)(d,{size:11}),r(`grid_size`),(0,B.jsxs)(Ot,{children:[t,`px`]})]}),(0,B.jsxs)(kt,{children:[(0,B.jsx)(yt,{$fill:bt(t,100,260),"aria-label":r(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,B.jsx)(At,{"aria-label":r(`reset`),disabled:t===f.gridSize,onClick:()=>n({gridSize:f.gridSize}),title:r(`reset`),type:`button`,children:(0,B.jsx)(a,{size:11})})]})]})]})})]})]})}var Ct=p.div`
    position: relative;
    display: inline-flex;
`,wt=p(gt)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,Tt=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${_}
`,Et=p.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Dt=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Ot=p.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,kt=p.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,At=p.button`
    padding: 3px 7px;
    border: 1px solid var(--border-color);
    border-radius: 999px;
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 10px;
    line-height: 0;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        display: block;
    }

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`;function jt({value:e,onChange:t,onCommit:r,onCancel:a,maxLength:o=120}){let s=l();return(0,B.jsxs)(V,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,B.jsx)(`input`,{autoFocus:!0,maxLength:o,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&r(),e.key===`Escape`&&a()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,B.jsx)(H,{onClick:a,title:s(`cancel`),type:`button`,children:(0,B.jsx)(i,{size:11})}),(0,B.jsx)(H,{$apply:!0,onClick:r,title:s(`rename_volume`),type:`button`,children:(0,B.jsx)(n,{size:12})})]})}var V=p.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    max-width: 100%;
    padding: 1px 2px 1px 6px;
    border: 1px solid var(--border-color-focus);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);

    input {
        min-width: 4ch;
        border: 0;
        outline: 0;
        background: transparent;
        color: var(--text-primary);
        font: inherit;
        font-size: 12.5px;
        /* The row or card around this editor refuses selection; the field itself must not, or a
           name could not be selected while it is being corrected. */
        user-select: text;
    }
`,H=p.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: ${({$apply:e})=>e?`rgba(34, 197, 94, 0.22)`:`rgba(148, 163, 184, 0.2)`};
        color: ${({$apply:e})=>e?`#4ade80`:`var(--text-primary)`};
    }
`,U=p.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: 5px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.24)`:`var(--bg-input)`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }

    img {
        width: 14px;
        height: 14px;
        object-fit: contain;
    }
`,Mt=p.button`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 8px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,Nt=p.div`
    position: relative;
    display: inline-flex;
`,Pt=p.div`
    position: absolute;
    z-index: 40;
    top: calc(100% + 6px);
    right: 0;
    display: flex;
    flex-direction: column;
    min-width: 150px;
    padding: 5px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-float);
`,Ft=p.button`
    padding: 6px 10px;
    border: 0;
    border-radius: 7px;
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,It=p.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,Lt=p.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
    animation: yafm-overview-in 460ms cubic-bezier(0.22, 1, 0.36, 1) both;

    @keyframes yafm-overview-in {
        from {
            opacity: 0;
            transform: translateY(7px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`,Rt=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    /* Headers without a trailing action are shorter than one with a clear/open button, which
       would move their panel bodies a few pixels up. Keep every head one height so each row's
       panel cards start on the same line. */
    min-height: 26px;
`,zt=p.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Bt=p.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Vt=p.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,Ht=p.input`
    width: 100%;
    max-width: 190px;
    padding: 3px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    outline: 0;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 13px;
    font-weight: 600;

    &:focus {
        border-color: var(--border-color-focus);
    }
`,W=p.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,G=p.div`
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    overflow: hidden;
    padding: 11px 13px;
    border: 1px solid ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-md);
    background: ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`var(--bg-card)`};
    color: var(--text-primary);
    font: inherit;
    text-align: left;
    cursor: ${({$plain:e})=>e?`default`:`pointer`};
    /* A card is one place, not a paragraph: dragging across the grid picks cards instead of
       painting their names and paths blue. */
    user-select: none;
    transition: background 130ms ease, border-color 130ms ease, transform 140ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 140ms ease;

    ${({$selected:e})=>e?`box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);`:``}
    &:hover {
        border-color: ${({$plain:e})=>e?`var(--border-color)`:`var(--border-color-hover)`};
        background: ${({$plain:e})=>e?`var(--bg-card)`:`var(--bg-card-hover)`};
        box-shadow: ${({$plain:e})=>e?`none`:`0 8px 20px rgba(0, 0, 0, 0.22)`};
        transform: ${({$plain:e})=>e?`none`:`translateY(-1px)`};
    }
`,K=p.span`
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    border-radius: 8px;
    background: rgba(var(--accent-secondary-rgb), 0.16);
    color: var(--accent-primary);

    img {
        width: 18px;
        height: 18px;
        object-fit: contain;
    }
`,q=p.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,J=p.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Y=p.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,X=p.button`
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    overflow: hidden;
    min-height: ${({$height:e})=>e?`${e}px`:`0`};
    padding: 7px 10px;
    border: 1px solid ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$selected:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    text-align: left;
    cursor: pointer;
    /* The same rule as a card: a row is an entry of a list, so a drag over the panel selects
       entries and never the words written in them. */
    user-select: none;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }
`,Z=p.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,Ut=p.button`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: ${({$row:e})=>e?`7px 10px`:`11px 13px`};
    border: 1px dashed var(--border-color-hover);
    border-radius: ${({$row:e})=>e?`var(--radius-sm)`:`var(--radius-md)`};
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    text-align: left;
    cursor: pointer;
    /* The placeholder entry sits in the same list, so it follows the same rule. */
    user-select: none;

    strong {
        font-size: ${({$row:e})=>e?`12.5px`:`13px`};
        font-weight: ${({$row:e})=>e?500:600};
    }

    &:hover {
        border-color: var(--border-color-focus);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,Wt=p.span`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,Gt=p.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,Kt=p.span`
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-width: 0;
    color: var(--text-primary);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);

    svg {
        color: inherit;
        opacity: 0.9;
    }
`,qt=p.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: right;
    opacity: 0.85;
    transition: color 130ms ease;
`,Jt=p(J)`
    color: inherit;
    opacity: 0.8;
`,Yt=p.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,Xt=p.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,Zt=p.button`
    display: inline-grid;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: inherit;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-secondary-rgb), 0.22);
    }
`,Qt=p.button`
    position: ${({$inline:e})=>e?`static`:`absolute`};
    top: 5px;
    right: 5px;
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: rgba(148, 163, 184, 0.18);
    color: var(--text-secondary);
    cursor: pointer;

    &:hover {
        background: rgba(239, 68, 68, 0.25);
        color: #fca5a5;
    }
`,$t=p.button`
    display: inline-grid;
    place-items: center;
    width: 16px;
    height: 16px;
    margin-left: 4px;
    padding: 0;
    border: 0;
    border-radius: 4px;
    background: transparent;
    color: var(--text-muted);
    opacity: 0.55;
    vertical-align: -3px;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-secondary-rgb), 0.28);
        color: #c7d2fe;
        opacity: 1;
    }
`,Q=p.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`;function en({panel:e}){let t=l(),{drives:n,editing:r,platform:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c,driveRename:u,setDriveRename:d,startDriveRename:f,applyDriveRename:p}=z();if(n.length===0)return(0,B.jsx)(Q,{children:t(`no_drives_are_available`)});let m=i===`windows`,h=n.map(n=>{let i=st(n),l=i&&n.totalSize>0?1-n.freeSpace/n.totalSize:0,h=Math.round(Math.min(Math.max(l,0),1)*100),g=tt(l),_=i?(0,B.jsx)(Wt,{"aria-hidden":`true`,children:(0,B.jsx)(Gt,{style:{width:`${h}%`,background:g}})}):null,v=u?.drive.name===n.name,y=v?(0,B.jsx)(jt,{maxLength:32,onCancel:()=>d(null),onChange:e=>d({drive:n,label:e}),onCommit:()=>void p(),value:u?.label??``}):(0,B.jsx)(B.Fragment,{children:I(n)}),b=!v&&r&&m&&i&&(0,B.jsx)($t,{onClick:e=>{e.stopPropagation(),f(n)},title:t(`rename_volume`),type:`button`,children:(0,B.jsx)(C,{size:11})}),x=i?(0,B.jsx)(Jt,{children:t(`free_free_of_total`,{free:et(n.freeSpace),total:et(n.totalSize)})}):(0,B.jsx)(Jt,{children:ut(n)});return e.view===`grid`?(0,B.jsxs)(G,{$plain:!1,$selected:a===n.name,onClick:e=>{!v&&o(n.name,!0)||v||s(n.name,T(e))},onDoubleClick:()=>!v&&s(n.name,!1),onContextMenu:e=>!v&&c(e,n.name,!0),title:n.name,children:[_,(0,B.jsxs)(Kt,{children:[(0,B.jsx)(K,{children:(0,B.jsx)(ct,{drive:n,size:18})}),(0,B.jsxs)(q,{children:[(0,B.jsxs)(`strong`,{children:[y,v&&rt(n),b]}),x]}),i&&(0,B.jsxs)(qt,{$ink:Qe(l),children:[h,`%`]})]})]},n.name):(0,B.jsxs)(X,{as:v?`div`:`button`,$selected:a===n.name,onClick:v?void 0:e=>{o(n.name,!0)||s(n.name,T(e))},onDoubleClick:v?void 0:()=>s(n.name,!1),onContextMenu:v?void 0:e=>c(e,n.name,!0),title:n.name,type:v?void 0:`button`,children:[_,(0,B.jsxs)(Kt,{children:[(0,B.jsx)(ct,{drive:n,size:18}),(0,B.jsxs)(Z,{children:[(0,B.jsxs)(`strong`,{children:[y,v&&rt(n),b]}),x]}),i&&(0,B.jsxs)(qt,{$ink:Qe(l),children:[h,`%`]})]})]},n.name)});return e.view===`grid`?(0,B.jsx)(W,{children:h}):(0,B.jsx)(Y,{children:h})}function tn({panel:e}){let n=l(),r=Ze(),{settings:a,save:o,editing:s,selectedPath:c,pickCard:u,onOpen:d,openCardMenu:f}=z(),p=a?.favorites??[],m=async e=>{await o({favorites:p.filter(t=>t.path!==e)})},h=async(e,t)=>{e&&!p.some(t=>L(t.path,e))&&await o({favorites:[...p,{path:e,name:it(e)||e,isDirectory:t}]})},g=(e,t,n)=>{s||u(t,n)||(n?d(t,T(e)):oe(t))},_=s?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(Ut,{$row:e.view===`list`,onClick:()=>void be().then(e=>h(e,!1)),title:n(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,B.jsx)(t,{size:15}):(0,B.jsx)(K,{children:(0,B.jsx)(t,{size:15})}),e.view===`list`?(0,B.jsxs)(Z,{children:[(0,B.jsx)(`strong`,{children:n(`add_file`)}),(0,B.jsx)(J,{children:n(`pin_any_file_here`)})]}):(0,B.jsxs)(q,{children:[(0,B.jsx)(`strong`,{children:n(`add_file`)}),(0,B.jsx)(J,{children:n(`pin_any_file_here`)})]})]}),(0,B.jsxs)(Ut,{$row:e.view===`list`,onClick:()=>void ve().then(e=>h(e,!0)),title:n(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,B.jsx)(t,{size:15}):(0,B.jsx)(K,{children:(0,B.jsx)(t,{size:15})}),e.view===`list`?(0,B.jsxs)(Z,{children:[(0,B.jsx)(`strong`,{children:n(`add_folder`)}),(0,B.jsx)(J,{children:n(`pin_any_folder_here`)})]}):(0,B.jsxs)(q,{children:[(0,B.jsx)(`strong`,{children:n(`add_folder`)}),(0,B.jsx)(J,{children:n(`pin_any_folder_here`)})]})]})]}):null;return p.length===0&&!s?(0,B.jsx)(Q,{children:n(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,B.jsxs)(W,{children:[p.map(e=>{let t=N(r,e.path);return(0,B.jsxs)(G,{$plain:s,$selected:c===e.path,onClick:t=>g(t,e.path,e.isDirectory),onDoubleClick:()=>!s&&d(e.path,!1),onContextMenu:t=>dt({editing:s})&&f(t,e.path,e.isDirectory),title:e.path,children:[s&&(0,B.jsx)(Qt,{onClick:t=>{t.stopPropagation(),m(e.path)},title:n(`remove_from_favorites`),type:`button`,children:(0,B.jsx)(i,{size:11})}),(0,B.jsx)(K,{children:t&&r.useIcons?(0,B.jsx)(P,{place:t,size:18}):(0,B.jsx)(F,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,B.jsxs)(q,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(J,{children:e.path})]})]},e.path)}),_]}):(0,B.jsxs)(Y,{children:[p.map(e=>{let t=N(r,e.path);return(0,B.jsxs)(X,{$selected:c===e.path,onClick:t=>g(t,e.path,e.isDirectory),onDoubleClick:()=>!s&&d(e.path,!1),onContextMenu:t=>dt({editing:s})&&f(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&r.useIcons?(0,B.jsx)(P,{place:t,size:15}):(0,B.jsx)(F,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,B.jsxs)(Z,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(J,{children:e.path})]}),s&&(0,B.jsx)(Qt,{$inline:!0,onClick:t=>{t.stopPropagation(),m(e.path)},title:n(`remove_from_favorites`),type:`button`,children:(0,B.jsx)(i,{size:11})})]},e.path)}),_]})}function nn({panel:e}){let{homePath:t,settings:n,panelSizes:r,visibilityVersion:i,openCardMenu:a,onOpen:o,onPick:s,onSelectionChange:c}=z(),l=r[e.id]??_e();return(0,B.jsx)(sn,{gridSize:l.gridSize,iconSize:l.iconSize,mode:e.view,onContextMenu:a,onOpen:o,onPick:s,onSelectionChange:c,path:e.path??t,showCheckboxes:n?.showCheckboxes??re().showCheckboxes,visibilityVersion:i})}var rn=p(Ve)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,an=p(M)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,on=p(Le)`
    user-select: none;
`;function sn({path:e,mode:t,iconSize:r,gridSize:i,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:c,showCheckboxes:u,visibilityVersion:d}){let p=l(),[m,h]=(0,R.useState)(null),[g,_]=(0,R.useState)(()=>new Set),v=(0,R.useRef)(null),y=Ze();(0,R.useEffect)(()=>{e&&(h(null),ce(e).then(h,()=>h(null)))},[e,d]),(0,R.useEffect)(()=>{if(f.available)return ot(`fs.changed`,t=>{typeof t?.path==`string`&&L(t.path,e)&&ce(e,!1,!1,0,void 0,void 0,!0).then(h,()=>void 0)})},[e]),(0,R.useEffect)(()=>_(new Set),[e]);let b=(0,R.useMemo)(()=>m?E(m.entries,Pe,e=>e):[],[m]),x=(0,R.useMemo)(()=>b.flatMap(e=>e.items.map(e=>e.fullPath)),[b]);if((0,R.useEffect)(()=>c?.([...g]),[g,c]),!m)return(0,B.jsx)(Q,{children:p(`reading`)});let S=x.length>0&&g.size>=x.length,C=g.size>0&&!S,ee=Math.max(34,r+14),te=(e,t)=>{let n=e.ctrlKey||e.metaKey;_(r=>{if(e.shiftKey&&v.current!==null){let e=x.indexOf(v.current),i=x.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(x[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),v.current=t,e}return v.current=t,new Set([t])})},ne=e=>{v.current=e,_(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},w=(e,t)=>{_(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},re=()=>{S?_(new Set):(v.current=x[0]??null,_(new Set(x)))},ie=(e,t)=>{t.isDirectory?a(t.fullPath,T(e)):s?s(t.fullPath):oe(t.fullPath)},ae=e=>{let t=Ye(e.name,e.isDirectory,null,p);if(!e.isDirectory)return p(`type_size`,{type:t,size:et(e.size)});let n=m.counts[e.name];return n===void 0?t:p(`type_count_items`,{type:t,count:n})},se=e=>{let t=N(y,e.fullPath),r=g.has(e.fullPath);return(0,B.jsxs)(Re,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:r,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>te(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>ie(t,e),title:e.name,children:[u&&(0,B.jsx)(an,{$checked:r,onClick:t=>{t.stopPropagation(),ne(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:p(r?`deselect`:`select`),type:`button`,children:r&&(0,B.jsx)(n,{size:10})}),(0,B.jsx)(Ge,{children:(0,B.jsx)(Ie,{children:t&&y.useIcons?(0,B.jsx)(P,{place:t,size:Ke(i)}):(0,B.jsx)(F,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:Ke(i)})})}),(0,B.jsxs)(on,{children:[(0,B.jsx)(A,{children:t?.name||e.name}),(0,B.jsx)(qe,{children:ae(e)})]})]},e.fullPath)},le=e=>{let t=N(y,e.fullPath),i=g.has(e.fullPath);return(0,B.jsxs)(X,{as:`div`,$height:ee,$selected:i,"data-path":e.fullPath,onClick:t=>te(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>ie(t,e),title:e.name,children:[u&&(0,B.jsx)(M,{$checked:i,onClick:t=>{t.stopPropagation(),ne(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:p(i?`deselect`:`select`),type:`button`,children:i&&(0,B.jsx)(n,{size:10})}),t&&y.useIcons?(0,B.jsx)(P,{place:t,size:r}):(0,B.jsx)(F,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:r}),(0,B.jsxs)(Z,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(J,{children:ae(e)})]})]},e.fullPath)};return(0,B.jsx)(rn,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||_(new Set)},children:m.entries.length===0?(0,B.jsx)(Q,{children:p(`this_folder_is_empty`)}):(0,B.jsxs)(B.Fragment,{children:[u&&(0,B.jsxs)(We,{children:[(0,B.jsx)(Be,{$checked:S,$partial:C,"aria-label":p(S?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),re()},title:p(S?`select_none`:`select_all`),type:`button`,children:S?(0,B.jsx)(n,{size:10}):C?(0,B.jsx)(j,{}):null}),(0,B.jsx)(`span`,{children:p(S?`select_none`:`select_all`)})]}),b.map(e=>{let r=e.items.map(e=>e.fullPath),a=r.filter(e=>g.has(e)).length,o=r.length>0&&a===r.length;return(0,B.jsxs)(He,{children:[(0,B.jsxs)(ze,{children:[u&&(0,B.jsx)(Be,{$checked:o,$partial:a>0&&!o,"aria-label":p(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),w(r,!o)},title:p(o?`select_none`:`select_all`),type:`button`,children:o?(0,B.jsx)(n,{size:10}):a>0?(0,B.jsx)(j,{}):null}),p(e.label),(0,B.jsx)(Ue,{children:e.items.length}),(0,B.jsx)(k,{})]}),t===`grid`?(0,B.jsx)(O,{$size:i,children:e.items.map(se)}):(0,B.jsx)(Y,{children:e.items.map(le)})]},e.id)})]})})}function cn({panel:e}){let t=l(),n=Ze(),{historyVersion:r,selectCards:i,onOpen:a,onSelectionChange:o,openCardMenu:s}=z(),[c,u]=(0,R.useState)(null),[d,f]=(0,R.useState)(null),p=e=>i?(f(e),o?.([e]),!0):!1;if((0,R.useEffect)(()=>{ue().then(u,()=>u([]))},[r]),!c)return(0,B.jsx)(Q,{children:t(`reading`)});if(c.length===0)return(0,B.jsx)(Q,{children:t(`folders_you_open_often_show_up_here`)});let m=e=>$e(t,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e.view===`grid`?(0,B.jsx)(W,{children:c.map(e=>{let t=N(n,e.path);return(0,B.jsxs)(G,{$plain:!1,$selected:d===e.path,onClick:t=>{p(e.path)||a(e.path,T(t))},onDoubleClick:()=>a(e.path,!1),onContextMenu:t=>s(t,e.path,!0),title:e.path,children:[(0,B.jsx)(K,{children:t&&n.useIcons?(0,B.jsx)(P,{place:t,size:18}):(0,B.jsx)(F,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,B.jsxs)(q,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(J,{children:m(e)})]})]},e.path)})}):(0,B.jsx)(Y,{children:c.map(e=>{let t=N(n,e.path);return(0,B.jsxs)(X,{$selected:d===e.path,onClick:t=>{p(e.path)||a(e.path,T(t))},onDoubleClick:()=>a(e.path,!1),onContextMenu:t=>s(t,e.path,!0),title:e.path,type:`button`,children:[t&&n.useIcons?(0,B.jsx)(P,{place:t,size:15}):(0,B.jsx)(F,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,B.jsxs)(Z,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(J,{children:m(e)})]})]},e.path)})})}function ln({panel:e}){let n=l(),{places:r,editing:a,settings:o,selectedPath:s,readOnly:c,pickCard:u,onOpen:d,openCardMenu:f,setIconEditor:p,isPlaceIconOpen:m,setPlaceIcon:h,placeRename:g,setPlaceRename:_,renamePlaceName:v,placeDrop:y,addPlace:b,removePlace:x}=z(),S=ge(e,r,o),ee=(t,r)=>f(t,r,!0,c?void 0:[{label:n(`remove_from_quick_access`),icon:(0,B.jsx)(i,{size:14}),onSelect:()=>void x(e,r)}]);return!a&&S.length===0?(0,B.jsx)(Q,{children:n(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,B.jsxs)(W,{children:[S.map(t=>(0,B.jsxs)(G,{$plain:a,$selected:s===t.path,...y(e,t.path),onClick:e=>{!a&&!u(t.path,!0)&&d(t.path,T(e))},onDoubleClick:()=>!a&&d(t.path,!1),onContextMenu:e=>dt({editing:a})&&ee(e,t.path),title:t.path,children:[a&&(0,B.jsx)(Qt,{onClick:n=>{n.stopPropagation(),x(e,t.path)},title:n(`remove_from_quick_access`),type:`button`,children:(0,B.jsx)(i,{size:11})}),(0,B.jsxs)(Xt,{children:[a?(0,B.jsx)(Zt,{onClick:e=>{e.stopPropagation(),p(m(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:n(`change_icon`),type:`button`,children:(0,B.jsx)(K,{children:(0,B.jsx)(P,{place:t})})}):(0,B.jsx)(K,{children:(0,B.jsx)(P,{place:t})}),m(t.path)&&(0,B.jsx)(ft,{onPick:e=>void h(t.path,e),value:o?.placeIcons?.[t.path]??t.icon})]}),(0,B.jsxs)(q,{children:[g?.path===t.path?(0,B.jsx)(`strong`,{children:(0,B.jsx)(jt,{onCancel:()=>_(null),onChange:e=>_({path:t.path,name:e}),onCommit:()=>void v(t.path,g?.name??``),value:g?.name??``})}):(0,B.jsxs)(`strong`,{children:[t.name,a&&(0,B.jsx)($t,{onClick:e=>{e.stopPropagation(),p(null),_({path:t.path,name:t.name})},title:n(`rename_folder`),type:`button`,children:(0,B.jsx)(C,{size:11})})]}),(0,B.jsx)(J,{children:t.path})]})]},t.path)),a&&(0,B.jsxs)(Ut,{onClick:()=>void b(e),title:n(`pin_a_folder_here`),type:`button`,children:[(0,B.jsx)(K,{children:(0,B.jsx)(t,{size:15})}),(0,B.jsxs)(q,{children:[(0,B.jsx)(`strong`,{children:n(`add_folder`)}),(0,B.jsx)(J,{children:n(`pin_a_directory_here`)})]})]})]}):(0,B.jsxs)(Y,{children:[S.map(t=>(0,B.jsxs)(X,{$selected:s===t.path,...y(e,t.path),onClick:e=>{!a&&!u(t.path,!0)&&d(t.path,T(e))},onDoubleClick:()=>!a&&d(t.path,!1),onContextMenu:e=>dt({editing:a})&&ee(e,t.path),title:t.path,type:`button`,children:[(0,B.jsxs)(Xt,{children:[a?(0,B.jsx)(Zt,{onClick:e=>{e.stopPropagation(),p(m(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:n(`change_icon`),type:`button`,children:(0,B.jsx)(P,{place:t,size:15})}):(0,B.jsx)(P,{place:t,size:15}),m(t.path)&&(0,B.jsx)(ft,{onPick:e=>void h(t.path,e),value:o?.placeIcons?.[t.path]??t.icon})]}),(0,B.jsxs)(Z,{children:[g?.path===t.path?(0,B.jsx)(`strong`,{children:(0,B.jsx)(jt,{onCancel:()=>_(null),onChange:e=>_({path:t.path,name:e}),onCommit:()=>void v(t.path,g?.name??``),value:g?.name??``})}):(0,B.jsxs)(`strong`,{children:[t.name,a&&(0,B.jsx)($t,{onClick:e=>{e.stopPropagation(),p(null),_({path:t.path,name:t.name})},title:n(`rename_folder`),type:`button`,children:(0,B.jsx)(C,{size:11})})]}),(0,B.jsx)(J,{children:t.path})]}),a&&(0,B.jsx)(Qt,{$inline:!0,onClick:n=>{n.stopPropagation(),x(e,t.path)},title:n(`remove_from_quick_access`),type:`button`,children:(0,B.jsx)(i,{size:11})})]},t.path)),a&&(0,B.jsxs)(Ut,{$row:!0,onClick:()=>void b(e),title:n(`pin_a_folder_here`),type:`button`,children:[(0,B.jsx)(t,{size:15}),(0,B.jsxs)(Z,{children:[(0,B.jsx)(`strong`,{children:n(`add_folder`)}),(0,B.jsx)(J,{children:n(`pin_a_directory_here`)})]})]})]})}function un({panel:e}){let t=l(),n=Ze(),{recent:r,recentLimit:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c}=z();if(r.length===0)return(0,B.jsx)(Q,{children:t(`files_and_folders_you_open_show_up_here`)});let u=r.slice(0,i);return e.view===`grid`?(0,B.jsx)(W,{children:u.map(e=>{let t=N(n,e.path);return(0,B.jsxs)(G,{$plain:!1,$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,T(t)):oe(e.path))},onDoubleClick:()=>s(e.path,!1),onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,children:[(0,B.jsx)(K,{children:t&&n.useIcons?(0,B.jsx)(P,{place:t,size:18}):(0,B.jsx)(F,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,B.jsxs)(q,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(J,{children:e.path})]})]},e.path)})}):(0,B.jsx)(Y,{children:u.map(e=>{let t=N(n,e.path);return(0,B.jsxs)(X,{$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,T(t)):oe(e.path))},onDoubleClick:()=>s(e.path,!1),onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?(0,B.jsx)(P,{place:t,size:15}):(0,B.jsx)(F,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,B.jsxs)(Z,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(J,{children:e.path})]})]},e.path)})})}function dn(){let t=l(),{onOpen:n,platform:i}=z(),[a,o]=(0,R.useState)([]),[s,c]=(0,R.useState)(null),[u,d]=(0,R.useState)(``),[p,m]=(0,R.useState)(null);(0,R.useEffect)(()=>{if(f.available)return De().then(o,()=>void 0),f.on(e=>{e.type===`share.peers`&&Ee().then(o,()=>void 0)})},[]);let h=async e=>{c(e.id);try{await we(e.host,e.port)}finally{c(null)}},g=async()=>{let e=u.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){c(`manual`);try{await we(n,r)}finally{c(null)}}};return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(fn,{children:[(0,B.jsxs)(pn,{children:[(0,B.jsx)(mn,{onChange:e=>d(e.target.value),onKeyDown:e=>{e.key===`Enter`&&g()},placeholder:t(`address_e_g_192_168_1_20_45701`),value:u}),(0,B.jsx)(yn,{disabled:s!==null||!u.includes(`:`),onClick:()=>void g(),type:`button`,children:t(s===`manual`?`pairing`:`pair_by_address`)})]}),a.length===0&&(0,B.jsx)(Q,{children:t(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),a.map(i=>(0,B.jsxs)(hn,{children:[(0,B.jsxs)(gn,{children:[(0,B.jsx)(r,{size:14}),(0,B.jsx)(_n,{title:i.host,children:i.name}),(0,B.jsx)(vn,{$online:i.online,filled:!0,padding:`1px 7px`,size:9.5,children:i.paired?i.online?t(`paired`):t(`offline`):t(`not_paired`)}),!i.paired&&i.online&&(0,B.jsx)(yn,{disabled:s===i.id,onClick:()=>void h(i),type:`button`,children:s===i.id?t(`pairing`):t(`pair`)})]}),i.paired&&i.shares.length===0&&(0,B.jsx)(J,{children:t(`no_folders_are_shared_with_the_app_on_this_device`)}),i.shares.map(t=>(0,B.jsxs)(X,{onClick:e=>n(nt(i.id,t.id),T(e)),onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),m({x:e.clientX,y:e.clientY,location:nt(i.id,t.id)})},title:`${i.name} · ${t.name}`,type:`button`,children:[(0,B.jsx)(r,{size:14}),(0,B.jsxs)(Z,{children:[(0,B.jsx)(`strong`,{children:t.name}),(0,B.jsx)(J,{children:i.name})]}),(0,B.jsx)(e,{size:12})]},t.id))]},i.id))]}),p&&(0,B.jsx)(D,{items:lt(t,{path:p.location,isDirectory:!0,local:!1,platform:i,onOpen:()=>n(p.location,!1),onOpenInNewTab:()=>n(p.location,!0)}),onClose:()=>m(null),x:p.x,y:p.y})]})}var fn=p.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,pn=p.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,mn=p.input`
    flex: 1;
    min-width: 0;
    height: 28px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11px;
    outline: none;

    &:focus {
        border-color: var(--border-color-focus);
    }

    &::placeholder {
        color: var(--text-muted);
    }
`,hn=p.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${_}
`,gn=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,_n=p.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vn=p(me)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,yn=p.button`
    padding: 3px 10px;
    border: 1px solid var(--border-color-focus);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.12);
    color: var(--text-primary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.22);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;function bn({panel:e}){let t=l(),{drives:n,selectedPath:r,pickCard:i,onOpen:a,openCardMenu:o}=z(),s=e.kind,c=n.filter(e=>e.kind===s);return c.length===0?(0,B.jsx)(Q,{children:t(s===`network`?`no_network_locations_are_available`:s===`cloud`?`no_cloud_locations_are_available`:`no_wsl_distributions_are_available`)}):e.view===`grid`?(0,B.jsx)(W,{children:c.map(e=>(0,B.jsx)(G,{$plain:!1,$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,T(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,children:(0,B.jsxs)(Kt,{children:[(0,B.jsx)(K,{children:(0,B.jsx)(ct,{drive:e,size:18})}),(0,B.jsxs)(q,{children:[(0,B.jsx)(`strong`,{children:I(e)}),(0,B.jsx)(Jt,{children:ut(e)})]})]})},e.name))}):(0,B.jsx)(Y,{children:c.map(e=>(0,B.jsx)(X,{$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,T(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,type:`button`,children:(0,B.jsxs)(Kt,{children:[(0,B.jsx)(ct,{drive:e,size:18}),(0,B.jsxs)(Z,{children:[(0,B.jsx)(`strong`,{children:I(e)}),(0,B.jsx)(Jt,{children:ut(e)})]})]})},e.name))})}function xn(){let e=l(),{onRecentCleared:t}=z();return(0,B.jsx)(Mt,{onClick:()=>void ae().then(t),title:e(`clear`),type:`button`,children:e(`clear`)})}function Sn(){let e=l(),{onHistoryChanged:t}=z();return(0,B.jsx)(Mt,{onClick:()=>void se().then(()=>t?.()),title:e(`clear_the_frequent_list`),type:`button`,children:e(`clear`)})}function Cn({panel:e}){let t=l(),{homePath:n,onOpen:r}=z();return(0,B.jsx)(Mt,{onClick:()=>r(e.path??n),title:t(`open_folder`),type:`button`,children:t(`open`)})}var wn={quick:{body:ln},recent:{body:un,actions:xn},frequent:{body:cn,actions:Sn},drives:{body:en},share:{body:dn},favorites:{body:tn},folder:{body:nn,actions:Cn,selfFramed:!0,resizable:!0},network:{body:bn},cloud:{body:bn},wsl:{body:bn}};function Tn({panel:e,index:t,count:n,onMove:r,onRename:a,onSetView:o,onTogglePin:s,onRemove:c,onSetIcon:f,onSetSize:p}){let m=l(),{editing:h,panelSizes:g,iconEditor:_,setIconEditor:v}=z(),y=wn[e.kind]??wn.folder,x=y.body,C=y.actions,ee=g[e.id]??_e(),te=_?.kind===`panel`&&_.id===e.id;return(0,B.jsxs)(Lt,{children:[(0,B.jsxs)(Rt,{children:[(0,B.jsxs)(zt,{children:[(0,B.jsxs)(Xt,{children:[h?(0,B.jsx)(Zt,{onClick:()=>v(te?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:m(`change_icon`),type:`button`,children:(0,B.jsx)(he,{panel:e,size:15})}):(0,B.jsx)(he,{panel:e,size:15}),te&&(0,B.jsx)(ft,{onPick:e=>f(e),value:e.icon})]}),h?(0,B.jsx)(Ht,{defaultValue:e.title,onBlur:e=>a(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,B.jsx)(Vt,{children:m(e.title)})]}),(0,B.jsxs)(Bt,{children:[!h&&C&&(0,B.jsx)(C,{panel:e}),h&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(U,{$active:e.pinned,onClick:s,title:e.pinned?m(`unpin_from_the_sidebar`):m(`pin_to_the_sidebar`),type:`button`,children:(0,B.jsx)(S,{size:12})}),(0,B.jsx)(U,{$active:e.view===`list`,onClick:()=>o(`list`),title:m(`list`),type:`button`,children:(0,B.jsx)(u,{size:13})}),(0,B.jsx)(U,{$active:e.view===`grid`,onClick:()=>o(`grid`),title:m(`grid`),type:`button`,children:(0,B.jsx)(d,{size:13})}),y.resizable&&(0,B.jsx)(St,{gridSize:ee.gridSize,iconSize:ee.iconSize,onChange:p}),(0,B.jsx)(U,{disabled:t===0,onClick:()=>r(-1),title:m(`move_up`),type:`button`,children:(0,B.jsx)(b,{size:12})}),(0,B.jsx)(U,{disabled:t===n-1,onClick:()=>r(1),title:m(`move_down`),type:`button`,children:(0,B.jsx)(b,{size:12})}),(0,B.jsx)(U,{onClick:c,title:m(`remove_panel`),type:`button`,children:(0,B.jsx)(i,{size:12})})]})]})]}),y.selfFramed?(0,B.jsx)(x,{panel:e}):(0,B.jsx)(Yt,{children:(0,B.jsx)(x,{panel:e})})]})}var En=c({OverviewView:()=>fr}),Dn=[`quick`,`recent`,`frequent`,`drives`,`share`,`favorites`,`folder`,`network`,`cloud`,`wsl`],On={quick:`quick_access`,recent:`recent`,frequent:`frequent`,drives:`this_pc`,share:`shared`,favorites:`favorites`,folder:`folder_2`,network:`network`,cloud:`cloud`,wsl:`wsl`};function kn({source:e,poster:t,theme:n}){let r=at(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=le(a,0,i?`.${i}`:``),s=t??ke(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,B.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,B.jsx)(`img`,{alt:``,src:s}):null}function An({source:e,video:t,height:n,offset:r,onCancel:a,onSave:o}){let s=l(),c=(0,R.useRef)(null),u=(0,R.useRef)(!1),[d,f]=(0,R.useState)(null),[p,m]=(0,R.useState)(null),[h,g]=(0,R.useState)(0),_=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?f({width:1920,height:1080}):n>0&&r>0&&f({width:n,height:r}),i.width>0&&i.height>0&&m({width:i.width,height:i.height})},v=p&&d?Math.min(p.height,n*(p.width/d.width)):0,y=Math.max(0,(p?.height??0)-v);(0,R.useEffect)(()=>{p&&d&&!u.current&&(u.current=!0,g(Math.min(y,Math.max(0,r*y))))},[p,d,y,r]),(0,R.useEffect)(()=>{let e=()=>_();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,R.useEffect)(()=>{let e=window.requestAnimationFrame(_);return()=>window.cancelAnimationFrame(e)},[e,t]);let b=Fe({axis:`y`,min:0,max:y,value:h,onChange:g});return(0,B.jsx)(Xn,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,B.jsxs)(Zn,{children:[(0,B.jsxs)(Qn,{children:[(0,B.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,B.jsx)(ar,{onClick:a,title:s(`cancel`),type:`button`,children:(0,B.jsx)(i,{size:12})})]}),(0,B.jsx)($n,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,B.jsxs)(er,{children:[t?(0,B.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{_(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,B.jsx)(`img`,{alt:``,draggable:!1,onLoad:_,ref:e=>{c.current=e},src:e}),v>0&&(0,B.jsx)(tr,{onPointerCancel:b.onPointerCancel,onPointerDown:b.onPointerDown,onPointerMove:b.onPointerMove,onPointerUp:b.onPointerUp,style:{height:v,top:h},children:(0,B.jsx)(nr,{})})]}),(0,B.jsxs)(rr,{children:[(0,B.jsx)(ir,{onClick:a,type:`button`,children:s(`cancel`)}),(0,B.jsx)(ir,{$primary:!0,onClick:()=>o(y>0?h/y:r),type:`button`,children:s(`save`)})]})]})})}var jn=150,Mn=120,$=200,Nn=p.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,Pn=p.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,Fn=p.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(100% + ${$}px);
    overflow: hidden;
    pointer-events: none;
    /* Opaque for the whole frame, then a long fade over the extra strip. The stops use the frame
       height, not a percentage, so a tall banner never fades inside its own picture. */
    -webkit-mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${$}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round($*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round($*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round($*.18)}px),
    transparent 100%);
    mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${$}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round($*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round($*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round($*.18)}px),
    transparent 100%);

    img,
    video {
        position: absolute;
        top: 0;
        left: 50%;
        width: var(--banner-image-width, 100%);
        max-width: none;
        height: auto;
        display: block;
        transform-origin: center top;
        /* A slow upward drift plus a slight zoom keeps the picture moving even when the crop has
           no spare room; the zoom guarantees the edges are never exposed. */
        transform: translate(-50%, calc(-1 * (var(--banner-image-shift, 0px) + var(--banner-progress, 0) * var(--banner-travel, 0px)))) scale(calc(1 + var(--banner-progress, 0) * 0.05));
        will-change: transform;
    }
`,In=p.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${jn}px);
    left: 0;
    z-index: 5;
    display: grid;
    place-items: center;
    height: 14px;
    cursor: row-resize;
    background: transparent;

    /* A small centred grip; a full-width bar reads as a separator line. */

    &::before {
        content: "";
        width: 88px;
        height: 3px;
        border-radius: 999px;
        background: rgba(var(--accent-rgb), 0.35);
        transition: background 120ms ease;
    }

    &:hover::before {
        background: rgba(var(--accent-rgb), 0.7);
    }
`,Ln=p.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,Rn=p.section`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 16px;
    padding: 10px 12px 14px;
    /* A soft glass band: a bordered card here would draw a full-width line across the fading art. */
    background: linear-gradient(to bottom,
    rgba(var(--bg-rgb), 0) 0%,
    rgba(var(--bg-rgb), 0.38) 18%,
    rgba(var(--bg-rgb), 0.38) 82%,
    rgba(var(--bg-rgb), 0) 100%);
    backdrop-filter: blur(8px);
`,zn=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,Bn=p.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,Vn=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,Hn=p.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Un=p.input`
    flex: 1;
    min-width: 0;
    height: 28px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11px;
    outline: none;

    &:focus {
        border-color: var(--border-color-focus);
    }

    &::placeholder {
        color: var(--text-muted);
    }
`,Wn=p.button`
    height: 28px;
    padding: 0 12px;
    border: 1px solid var(--border-color-focus);
    border-radius: var(--radius-sm);
    background: rgba(var(--accent-rgb), 0.12);
    color: var(--text-primary);
    font: inherit;
    font-size: 10.5px;
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.22);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,Gn=p.div`
    position: relative;
    width: 132px;
    height: 72px;
`,Kn=p.button`
    width: 100%;
    height: 100%;
    padding: 0;
    overflow: hidden;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: var(--bg-secondary);
    box-shadow: ${({$active:e})=>e?`0 0 0 2px rgba(var(--accent-rgb), 0.25)`:`none`};
    cursor: pointer;

    img,
    video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
`,qn=p.button`
    position: absolute;
    top: 4px;
    right: 4px;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.24);
    border-radius: 50%;
    background: rgba(6, 8, 16, 0.78);
    color: #fff;
    cursor: pointer;

    &:hover {
        border-color: #e81123;
        background: #e81123;
    }
`,Jn=p.span`
    position: absolute;
    right: 5px;
    bottom: 4px;
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: rgba(6, 8, 16, 0.66);
    color: #fff;
`,Yn=p.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,Xn=p.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,Zn=p.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(960px, 94vw);
    max-height: 92vh;
    overflow-y: auto;
    padding: 16px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    box-shadow: var(--accent-glow);
`,Qn=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,$n=p.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,er=p.div`
    position: relative;
    align-self: center;
    width: 100%;
    overflow: hidden;
    border-radius: var(--radius-sm);
    background: var(--bg-media);

    img,
    video {
        display: block;
        width: 100%;
        height: auto;
        user-select: none;
        pointer-events: none;
    }
`,tr=p.div`
    position: absolute;
    right: 0;
    left: 0;
    border-top: 2px solid var(--accent-primary);
    border-bottom: 2px solid var(--accent-primary);
    box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.55);
    cursor: grab;
    touch-action: none;

    &:active {
        cursor: grabbing;
    }
`,nr=p.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,rr=p.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,ir=p.button`
    padding: 6px 12px;
    border: 1px solid ${({$primary:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$primary:e})=>e?`rgba(var(--accent-rgb), 0.18)`:`transparent`};
    color: ${({$primary:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-focus);
        color: var(--text-primary);
    }
`,ar=p.button`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    padding: 0;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,or=p.button`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    width: 132px;
    height: 72px;
    border: 1px dashed var(--border-color-hover);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 10px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-focus);
        color: var(--text-primary);
    }
`,sr=68,cr=p.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?o`
            position: absolute;
            z-index: 10;
            top: ${sr}px;
            right: 18px;
            padding: 4px;
            ${s}
        `:`padding-bottom: 14px;`}
`,lr=p.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,ur=p.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,dr=p(pe)`
    margin-bottom: 12px;
`;function fr({theme:e,places:r,drives:o,recent:s,recentLimit:c,homePath:u,historyVersion:d,onOpen:p,onPlacesChanged:m,onRecentCleared:h,onLayoutChanged:g,onHistoryChanged:_,onDrivesChanged:y,visibilityVersion:b=0,find:x,onSearchMatches:S,readOnly:ae=!1,onPick:se,selectCards:ce=!1,onSelectionChange:ue,onAddToTray:fe,onAddFavorite:pe,onRemoveFavorite:me,favoritePaths:he,onExtractArchive:ge,onOpenAsArchive:T,onAddToStartMenu:we,settingsVersion:Ee=0,platform:De}){let E=l(),[D,Pe]=(0,R.useState)(!1),[O,Ie]=(0,R.useState)(null),k=O?.overviewBanner??null,A=k?.startsWith(`builtin:`)??!1,Le=k?.startsWith(`url:`)?k.slice(4):at(k)?k:null,Re=A||Le?``:k??``,ze=A?``:Le?Le.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:Re.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,Be=A?Oe(k):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(ze),Ve=le(Re.length>0?Re:null,0,ze?`.${ze}`:``),He=k?ke(k,e)??Le??Ve:null,[Ue,We]=(0,R.useState)(``),[j,M]=(0,R.useState)(null),[Ge,Ke]=(0,R.useState)(!1),[qe,N]=(0,R.useState)(null),[P,Ye]=(0,R.useState)(null),[F,Ze]=(0,R.useState)(null),[Qe,et]=(0,R.useState)(null),[tt,nt]=(0,R.useState)(null),[rt,it]=(0,R.useState)(ye),ot=Ne(`overview`),[I,ct]=(0,R.useState)(null),[lt,ut]=(0,R.useState)(null),dt=(0,R.useRef)(null),ft=(0,R.useRef)(null),pt=(0,R.useRef)(null),mt=lt??O?.overviewBannerHeight??re().overviewBannerHeight,[ht,gt]=(0,R.useState)(0),[_t,vt]=(0,R.useState)(null),yt=Math.min(1,Math.max(0,O?.overviewBannerOffset??re().overviewBannerOffset)),bt=mt+$,z=_t&&ht>0?_t.height*(ht/_t.width):bt,St=z>0&&z<bt+240?(bt+240)/z:1,Ct=Math.max(1,Math.round(ht*St)),wt=Math.max(0,z*St-bt),Tt=Math.min(Mn,wt/2,Math.max(20,mt*.42)),Et=Tt+yt*Math.max(0,wt-Tt*2),[Dt,Ot]=(0,R.useState)(!1),kt=(e,t=!1)=>ce?(et(e),nt({path:e,isDirectory:t}),ue?.([e]),!0):!1,At=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),et(t),nt({path:t,isDirectory:n}),ct({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};(0,R.useEffect)(()=>(Me(`overview`,tt?(e,t)=>ct({x:e,y:t,target:tt}):null),()=>Me(`overview`,null)),[tt]);let jt=(e,t)=>p(e,t);(0,R.useEffect)(()=>{te().then(Ie,()=>Ie(null))},[Ee]),(0,R.useEffect)(()=>{Te(rt)},[rt]),(0,R.useEffect)(()=>{let e=dt.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,R.useEffect)(()=>{if(A&&!Be){vt({width:1920,height:1080});return}vt(null);let e=pt.current;e?.complete&&e.naturalWidth>0&&vt({width:e.naturalWidth,height:e.naturalHeight})},[k,A,Be]),(0,R.useEffect)(()=>{let e=ft.current;if(!e)return;let t=()=>gt(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[O?.overviewBanner]),(0,R.useEffect)(()=>{if(!j)return;let e=()=>M(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||M(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[j]),(0,R.useEffect)(()=>{if(!Ge)return;let e=()=>Ke(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[Ge]);let V=Se(O,u),H=V.map(e=>e.id),Lt=(0,R.useRef)(null),Rt=e=>j?.kind===`place`&&j.id===e;(0,R.useEffect)(()=>{if(!f.available)return;let e=V.filter(e=>e.kind===`folder`).map(e=>e.path??u).filter(e=>e.length>0);return f.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>f.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[V.map(e=>e.path??e.id).join(`|`),u]),de(Lt,x??null,`section`,S??(()=>void 0),[s.length,r.length,o.length,b]);let zt=async(e,t)=>{let n={...O?.placeIcons};t?n[e]=t:delete n[e],M(null),await G({placeIcons:n}),m(await w())},Bt=async(e,t)=>{let n={...O?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],Ye(null),await G({placeNames:n}),m(await w())},Vt=e=>{st(e)&&(Ze(null),N({drive:e,label:e.label||`Local Disk`}))},Ht=async()=>{if(!qe)return;let{drive:e,label:t}=qe;N(null);let n=await ne(e.name,t.trim());n.ok?(Ze(null),y?.()):Ze(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},W=O?.overviewColumns??re().overviewColumns,G=async e=>{if(!O)return;let t={...O,...e,overviewPanels:e.overviewPanels??H,overviewHidden:[]};Ie(await ie(t)),g?.()},K=async()=>{await G({overviewPanels:[...xe],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),m(await w()),Pe(!1),it({})},q=async()=>{let e=await be([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=O?.overviewBanners??[];await G({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},J=async()=>{let e=Ue.trim();if(!O||!at(e))return;let t=O.overviewBanners??[];We(``),await G({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},Y=()=>void G({overviewBanner:``}),X=e=>void G({overviewBanners:(O?.overviewBanners??[]).filter(t=>t!==e),...O?.overviewBanner===e||O?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),Z=Fe({axis:`y`,min:120,max:900,value:mt,onChange:ut,onCommit:e=>void G({overviewBannerHeight:e})}),Ut=(e,t)=>{let n=H.indexOf(e),r=n+t;if(n<0||r<0||r>=H.length)return;let i=[...H];[i[n],i[r]]=[i[r],i[n]],G({overviewPanels:i})},Wt=(e,t)=>{let n={...O?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],G({overviewTitles:n})},Gt=(e,t)=>void G({overviewViews:{...O?.overviewViews,[e]:t}}),Kt=e=>{let t=O?.overviewPinned??V.filter(e=>e.pinned).map(e=>e.id);G({overviewPinned:V.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},qt=(e,t)=>it(n=>({...n,[e]:{...n[e]??_e(),...t}})),Jt=e=>{it(t=>{let n={...t};return delete n[e],n})},Yt=e=>{M(null);let t=t=>{let n={...t};return delete n[e],n},n=O?.overviewPinned??V.filter(e=>e.pinned).map(e=>e.id);G({overviewPanels:H.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(O?.overviewTitles),overviewViews:t(O?.overviewViews),overviewIcons:t(O?.overviewIcons),panelPlaces:t(O?.panelPlaces)}),Jt(e)},Xt=(e,t)=>{let n={...O?.overviewIcons};t?n[e]=t:delete n[e],M(null),G({overviewIcons:n})},Zt=async e=>{if(!O)return;if(e===`folder`){let e=await ve(u||void 0);if(!e)return;let t=`folder:${e}`;H.includes(t)||await G({overviewPanels:[...H,t]});return}if(e===`quick`){let e=2;for(;H.includes(`quick:${e}`);)e+=1;await G({overviewPanels:[...H,`quick:${e}`]});return}let t=e;for(let n=2;H.includes(t);n+=1)t=`${e}:${n}`;await G({overviewPanels:[...H,t]})},Qt=async e=>{let t=await ve();if(!t)return;if(e.id===`quick`){await G({quickAccess:[...new Set([...r.map(e=>e.path),t])]}),m(await w());return}let n=e.places??[];n.some(e=>L(e,t))||await G({panelPlaces:{...O?.panelPlaces,[e.id]:[...n,t]}})},$t=async(e,t)=>{M(null),e.id===`quick`?(await G({quickAccess:r.filter(e=>!L(e.path,t)).map(e=>e.path)}),m(await w())):await G({panelPlaces:{...O?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!L(e,t))}})},Q=async(e,t,n)=>{if(L(t,n))return;let i=e.id===`quick`?r.map(e=>e.path):e.places??[],a=i.findIndex(e=>L(e,t)),o=i.findIndex(e=>L(e,n));if(a<0||o<0)return;let s=[...i],[c]=s.splice(a,1);s.splice(o,0,c),e.id===`quick`?(await G({quickAccess:s}),m(await w())):await G({panelPlaces:{...O?.panelPlaces,[e.id]:s}})},en={places:r,drives:o,recent:s,recentLimit:c,homePath:u,platform:De,historyVersion:d,visibilityVersion:b,settings:O,editing:D,readOnly:ae,selectCards:ce,selectedPath:Qe,panelSizes:rt,iconEditor:j,placeRename:P,driveRename:qe,pickCard:kt,openCardMenu:At,save:G,onOpen:p,onSelectionChange:ue,onPick:se,onRecentCleared:h,onHistoryChanged:_,onPlacesChanged:m,setIconEditor:M,isPlaceIconOpen:Rt,setPlaceIcon:zt,setPlaceRename:Ye,renamePlaceName:Bt,setDriveRename:N,startDriveRename:Vt,applyDriveRename:Ht,addPlace:Qt,removePlace:$t,placeDrop:(e,t)=>({draggable:D,onDragOver:e=>{D&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{D&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{D&&(n.preventDefault(),Q(e,n.dataTransfer.getData(`text/plain`),t))}})};return(0,B.jsx)(xt.Provider,{value:en,children:(0,B.jsxs)(Nn,{$flush:!!O?.overviewBanner,ref:dt,children:[!ae&&(0,B.jsxs)(cr,{$overlay:!!O?.overviewBanner,children:[(0,B.jsx)(lr,{role:`group`,title:E(`columns`),children:[1,2,3,4,5].map(e=>(0,B.jsx)(ur,{$active:W===e,onClick:()=>void G({overviewColumns:e}),title:$e(E,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),D&&(0,B.jsxs)(Nt,{children:[(0,B.jsxs)(Mt,{onClick:()=>Ke(e=>!e),onPointerDown:e=>e.stopPropagation(),title:E(`add_a_panel`),type:`button`,children:[(0,B.jsx)(t,{size:12}),E(`add_panel`)]}),Ge&&(0,B.jsx)(Pt,{onPointerDown:e=>e.stopPropagation(),children:Dn.map(e=>(0,B.jsx)(Ft,{onClick:()=>{Ke(!1),Zt(e)},type:`button`,children:E(On[e])},e))})]}),D&&(0,B.jsxs)(Mt,{onClick:()=>void K(),title:E(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,B.jsx)(a,{size:12}),E(`restore_default_panels`)]}),ot.available&&(0,B.jsx)(U,{onClick:e=>ot.open(e.clientX,e.clientY),title:E(`selection_menu`),type:`button`,children:(0,B.jsx)(v,{size:14})}),(0,B.jsxs)(Mt,{onClick:()=>{Pe(e=>!e),Ke(!1),M(null),Ye(null),N(null)},title:E(D?`done`:`edit`),type:`button`,children:[D?(0,B.jsx)(n,{size:13}):(0,B.jsx)(C,{size:13}),E(D?`done`:`edit`)]})]}),F&&(0,B.jsx)(dr,{children:F}),O?.overviewBanner&&(0,B.jsxs)(Pn,{ref:ft,style:{height:`${mt}px`,"--banner-image-width":`${Ct}px`,"--banner-image-shift":`${Et}px`,"--banner-travel":`${Tt}px`,"--banner-overlap":`0px`},children:[(0,B.jsx)(Fn,{children:Be?(0,B.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&vt({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:He??void 0}):(0,B.jsx)(`img`,{alt:``,onLoad:e=>{let t=A?1920:e.currentTarget.naturalWidth||1920,n=A?1080:e.currentTarget.naturalHeight||1080;vt({width:t,height:n})},ref:pt,src:He??void 0})}),D&&(0,B.jsx)(In,{onDoubleClick:()=>{ut(null),G({overviewBannerHeight:220})},onPointerCancel:Z.onPointerCancel,onPointerDown:Z.onPointerDown,onPointerMove:Z.onPointerMove,onPointerUp:Z.onPointerUp,title:E(`drag_to_resize_double_click_to_reset`)})]}),(0,B.jsxs)(Ln,{$offset:O?.overviewBanner?100:0,children:[D&&(0,B.jsxs)(Rn,{children:[(0,B.jsxs)(zn,{children:[(0,B.jsx)(Bn,{children:E(`banners`)}),O?.overviewBanner&&(0,B.jsxs)(Mt,{onClick:()=>Ot(!0),title:E(`adjust_framing`),type:`button`,children:[(0,B.jsx)(C,{size:12}),E(`adjust_framing`)]})]}),(0,B.jsxs)(Vn,{children:[(0,B.jsx)(Gn,{children:(0,B.jsx)(Kn,{$active:!O?.overviewBanner,onClick:Y,title:E(`no_banner`),type:`button`,children:(0,B.jsxs)(Yn,{children:[(0,B.jsx)(i,{size:16}),(0,B.jsx)(`span`,{children:E(`no_banner`)})]})})}),je.map(t=>(0,B.jsx)(Gn,{children:(0,B.jsx)(Kn,{$active:O?.overviewBanner===t.id,onClick:()=>void G({overviewBanner:t.id}),title:`${E(t.concept)} · ${E(t.preset)}`,type:`button`,children:(0,B.jsx)(kn,{source:t.id,theme:e})})},t.id)),Ae.map(t=>(0,B.jsx)(Gn,{children:(0,B.jsxs)(Kn,{$active:O?.overviewBanner===t.id,onClick:()=>void G({overviewBanner:t.id}),title:E(t.name),type:`button`,children:[(0,B.jsx)(kn,{poster:t.poster,source:t.id,theme:e}),(0,B.jsx)(Jn,{children:(0,B.jsx)(ee,{size:11})})]})},t.id)),(O?.overviewBanners??[]).map(t=>(0,B.jsxs)(Gn,{children:[(0,B.jsx)(Kn,{$active:O?.overviewBanner===t||O?.overviewBanner===`url:${t}`,onClick:()=>void G({overviewBanner:at(t)?`url:${t}`:t}),title:t,type:`button`,children:(0,B.jsx)(kn,{source:t,theme:e})}),(0,B.jsx)(qn,{onClick:()=>X(t),title:E(`remove`),type:`button`,children:(0,B.jsx)(i,{size:10})})]},t)),(0,B.jsxs)(or,{onClick:()=>void q(),title:E(`add_banner`),type:`button`,children:[(0,B.jsx)(t,{size:18}),(0,B.jsx)(`span`,{children:E(`add_banner`)})]})]}),(0,B.jsxs)(Hn,{children:[(0,B.jsx)(Un,{onChange:e=>We(e.target.value),onKeyDown:e=>{e.key===`Enter`&&J()},placeholder:`https://…`,value:Ue}),(0,B.jsx)(Wn,{disabled:!at(Ue),onClick:()=>void J(),type:`button`,children:E(`add_url`)})]})]}),(0,B.jsx)(It,{ref:Lt,$columns:W,children:V.map(e=>(0,B.jsx)(Tn,{count:H.length,index:H.indexOf(e.id),onMove:t=>Ut(e.id,t),onRemove:()=>Yt(e.id),onRename:t=>Wt(e.id,t),onSetIcon:t=>Xt(e.id,t),onSetSize:t=>qt(e.id,t),onSetView:t=>Gt(e.id,t),onTogglePin:()=>Kt(e.id),panel:e},e.id))})]}),Dt&&He&&(0,B.jsx)(An,{height:mt,offset:yt,onCancel:()=>Ot(!1),onSave:e=>{G({overviewBannerOffset:e}),Ot(!1)},source:He,video:Be}),I&&(0,B.jsx)(Xe,{directory:u,extraItems:I.extraItems,menu:{x:I.x,y:I.y,paths:[I.target.path]},onClose:()=>ct(null),onCopy:(e,t)=>void Je(e,t),onAddToTray:fe,onAddFavorite:pe,onRemoveFavorite:me,favoritePaths:he,onExtractArchive:ge,onOpenAsArchive:T,onAddToStartMenu:we,onOpen:jt,onOpenFile:e=>se?se(e):void oe(e),platform:De,shortcuts:Ce(),target:I.target})]})})}export{En as n,fr as t};