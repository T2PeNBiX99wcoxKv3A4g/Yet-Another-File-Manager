import{$ as e,A as t,En as n,Lt as r,Nt as i,U as a,_n as o,c as s,ct as c,gn as ee,gt as l,kn as u,wn as d,wt as te}from"./buttons-Dfz650f-.js";import{r as f}from"./scrollbars-C8Mm-Bs4.js";import{u as ne}from"./SelectMenu-Cp3865hu.js";import{a as p,o as m}from"./inputs-CT2x_gAu.js";import{a as re,i as ie,n as ae,o as oe,r as se,t as ce}from"./panelChrome-B9_rGo7c.js";import{t as h}from"./GlobalTag-DdQcYjdB.js";var g=o();function _({url:e,video:t,blur:n,saturation:r,brightness:i,bounds:a=null}){let o=`blur(${n}px) saturate(${r}%) brightness(${i}%)`;return(0,g.jsxs)(v,{$bounds:a,"aria-hidden":!0,children:[t?(0,g.jsx)(b,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:e,style:{filter:o}}):(0,g.jsx)(y,{src:e,style:{filter:o}}),(0,g.jsx)(x,{})]})}var v=d.div`
    position: absolute;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
    ${({$bounds:e})=>e?`left: ${e.left}px; top: ${e.top}px; width: ${e.width}px; height: ${e.height}px;`:`inset: 0;`}
`,y=d.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,b=d.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,x=d.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`,S=u(n(),1),C=[13,10,12],w=6;function T({mode:e,active:n}){return(0,g.jsx)(D,{$on:n,children:e===`auto`?(0,g.jsx)(E,{children:(0,g.jsx)(t,{size:14})}):e===`list`?(0,g.jsx)(O,{children:C.map((e,t)=>(0,g.jsxs)(k,{children:[(0,g.jsx)(A,{style:{width:e}}),(0,g.jsx)(j,{})]},t))}):(0,g.jsx)(M,{children:Array.from({length:w},(e,t)=>(0,g.jsx)(N,{},t))})})}var E=d.span`
    display: grid;
    place-items: center;
    color: currentColor;
`,D=d.span`
    display: grid;
    grid-template: 1fr / 1fr;
    width: 34px;
    height: 24px;
    flex-shrink: 0;
    padding: 4px;
    overflow: hidden;
    border: 1px solid ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`var(--border-color)`};
    border-radius: 5px;
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`transparent`};
    color: ${({$on:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;
`,O=d.span`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
`,k=d.span`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2px;
    height: 2px;
`,A=d.i`
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.85;
`,j=d.i`
    width: 6px;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.45;
`,M=d.span`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 1fr;
    gap: 2px;
`,N=d.i`
    border-radius: 1.5px;
    background: currentColor;
    opacity: 0.75;
`,le=[...f,{id:`linkTarget`,label:`link_target_after_the_name`}];function P({view:n,onChange:o,columns:s,columnList:u,onColumns:d,toggles:f,togglesTitle:_,autoMode:v=!1,showListCategories:y,onShowListCategories:b,showGridCategories:x,onShowGridCategories:C,showImages:w,onShowImages:E,global:D=!0,resetWidths:O=!0,listIconSize:k=!0,modeSwitch:A=!0,columnsPanel:j=!0,resetSizes:M,defaults:N,disabled:P,open:pe,onOpenChange:me,shortcut:he=``}){let K=ee(),[ge,_e]=(0,S.useState)(!1),q=pe??ge,J=me??_e,Y=(0,S.useRef)(null);ne(Y,()=>J(!1),{enabled:q,escape:!0}),(0,S.useEffect)(()=>{P&&J(!1)},[P]);let X=u??le,Z=s??n?.columns??[],ve=n!==void 0&&o!==void 0,Q=M?.iconSize??N?.iconSize??16,$=M?.gridSize??N?.gridSize??120,ye=e=>{let t=new Set(Z);t.has(e)?t.delete(e):t.add(e),d?.(X.map(e=>e.id).filter(e=>t.has(e)))};return(0,g.jsxs)(ue,{ref:Y,children:[(0,g.jsx)(oe,{$active:q,"data-shortcut":he||void 0,disabled:P,onClick:()=>J(!q),title:K(`view`),type:`button`,children:n?.mode===`auto`?(0,g.jsx)(t,{size:14}):n?.mode===`grid`?(0,g.jsx)(c,{size:14}):(0,g.jsx)(l,{size:14})}),q&&(0,g.jsxs)(ie,{$maxHeight:`min(600px, calc(100vh - 60px))`,$width:`320px`,children:[(0,g.jsxs)(se,{children:[(0,g.jsxs)(re,{children:[(0,g.jsx)(te,{size:12}),K(`view`)]}),(0,g.jsx)(ae,{onClick:()=>J(!1),title:K(`close`),type:`button`,children:(0,g.jsx)(a,{size:10})})]}),(0,g.jsxs)(ce,{$gap:`8px`,$padding:`10px 12px 12px`,children:[ve&&(0,g.jsxs)(g.Fragment,{children:[A&&(0,g.jsxs)(de,{children:[v&&(0,g.jsxs)(I,{$on:n.mode===`auto`,onClick:()=>o({mode:`auto`}),type:`button`,children:[(0,g.jsx)(T,{active:n.mode===`auto`,mode:`auto`}),K(`auto`)]}),(0,g.jsxs)(I,{$on:n.mode===`list`,onClick:()=>o({mode:`list`}),type:`button`,children:[(0,g.jsx)(T,{active:n.mode===`list`,mode:`list`}),K(`list`)]}),(0,g.jsxs)(I,{$on:n.mode===`grid`,onClick:()=>o({mode:`grid`}),type:`button`,children:[(0,g.jsx)(T,{active:n.mode===`grid`,mode:`grid`}),K(`grid`)]})]}),(0,g.jsxs)(F,{children:[k&&(0,g.jsxs)(fe,{children:[(0,g.jsxs)(H,{children:[(0,g.jsx)(l,{size:11}),K(`list_icon_size`),(0,g.jsxs)(U,{children:[n.iconSize,`px`]})]}),(0,g.jsxs)(V,{children:[(0,g.jsx)(p,{$fill:m(n.iconSize,16,48),"aria-label":K(`list_icon_size`),max:48,min:16,onChange:e=>o({iconSize:Number(e.target.value)}),step:2,type:`range`,value:n.iconSize}),(0,g.jsx)(B,{"aria-label":K(`reset`),disabled:n.iconSize===Q,onClick:()=>o({iconSize:Q}),title:K(`reset`),type:`button`,children:(0,g.jsx)(i,{size:11})})]})]}),(0,g.jsxs)(fe,{children:[(0,g.jsxs)(H,{children:[(0,g.jsx)(c,{size:11}),K(`grid_size`),(0,g.jsxs)(U,{children:[n.gridSize,`px`]})]}),(0,g.jsxs)(V,{children:[(0,g.jsx)(p,{$fill:m(n.gridSize,100,260),"aria-label":K(`grid_size`),max:260,min:100,onChange:e=>o({gridSize:Number(e.target.value)}),step:4,type:`range`,value:n.gridSize}),(0,g.jsx)(B,{"aria-label":K(`reset`),disabled:n.gridSize===$,onClick:()=>o({gridSize:$}),title:K(`reset`),type:`button`,children:(0,g.jsx)(i,{size:11})})]})]})]})]}),j&&(0,g.jsxs)(F,{children:[(0,g.jsxs)(L,{children:[(0,g.jsxs)(R,{children:[(0,g.jsx)(r,{size:11}),K(`columns`)]}),D&&(0,g.jsx)(h,{}),O&&(0,g.jsx)(z,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:K(`reset_column_widths`),type:`button`,children:K(`reset_widths`)})]}),(0,g.jsx)(W,{children:X.map(e=>(0,g.jsxs)(G,{children:[(0,g.jsx)(`input`,{checked:Z.includes(e.id),onChange:()=>ye(e.id),type:`checkbox`}),(0,g.jsx)(`span`,{children:K(e.label)})]},e.id))})]}),f&&f.length>0&&(0,g.jsxs)(F,{children:[_&&(0,g.jsx)(L,{children:(0,g.jsxs)(R,{children:[(0,g.jsx)(e,{size:11}),K(_)]})}),(0,g.jsx)(W,{children:f.map(e=>(0,g.jsxs)(G,{children:[(0,g.jsx)(`input`,{checked:e.checked,onChange:t=>e.onChange(t.currentTarget.checked),type:`checkbox`}),(0,g.jsx)(`span`,{children:e.label})]},e.id))})]}),(y!==void 0&&b!==void 0||x!==void 0&&C!==void 0)&&(0,g.jsxs)(F,{children:[(0,g.jsxs)(L,{children:[(0,g.jsxs)(R,{children:[(0,g.jsx)(c,{size:11}),K(`categories`)]}),D&&(0,g.jsx)(h,{})]}),(0,g.jsxs)(W,{children:[y!==void 0&&b!==void 0&&(0,g.jsxs)(G,{children:[(0,g.jsx)(`input`,{checked:y,onChange:e=>b(e.currentTarget.checked),type:`checkbox`}),(0,g.jsx)(`span`,{children:K(`show_categories_in_list_view`)})]}),x!==void 0&&C!==void 0&&(0,g.jsxs)(G,{children:[(0,g.jsx)(`input`,{checked:x,onChange:e=>C(e.currentTarget.checked),type:`checkbox`}),(0,g.jsx)(`span`,{children:K(`show_categories_in_grid_view`)})]})]})]}),w!==void 0&&E!==void 0&&(0,g.jsxs)(F,{children:[(0,g.jsxs)(L,{children:[(0,g.jsxs)(R,{children:[(0,g.jsx)(e,{size:11}),K(`preview_panel`)]}),D&&(0,g.jsx)(h,{})]}),(0,g.jsxs)(G,{children:[(0,g.jsx)(`input`,{checked:w,onChange:e=>E(e.currentTarget.checked),type:`checkbox`}),(0,g.jsx)(`span`,{children:K(`preview_under_the_list`)})]})]})]})]})]})}var ue=d.div`
    position: relative;
    display: flex;
    height: 100%;
`,F=d.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${s}
`,de=d.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,I=d.button`
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    flex: 1;
    padding: 6px;
    border: 1px solid ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`transparent`};
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11px;
    font-weight: ${({$on:e})=>e?600:500};
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,L=d.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,R=d.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,z=d.button`
    margin-left: auto;
    padding: 2px 8px;
    border: 1px solid var(--border-color);
    border-radius: 999px;
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 10px;
    letter-spacing: 0;
    text-transform: none;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,B=d(z)`
    padding: 3px 7px;
    line-height: 0;

    svg {
        display: block;
    }
`,fe=d.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,V=d.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,H=d.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,U=d.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,W=d.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
`,G=d.label`
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    padding: 4px 5px;
    border-radius: var(--radius-sm);
    color: var(--text-secondary);
    font-size: 11px;
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;
    ${({$wide:e})=>e?`grid-column: 1 / -1;`:``}

    span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    input {
        display: grid;
        flex-shrink: 0;
        place-items: center;
        width: 14px;
        height: 14px;
        margin: 0;
        border: 1px solid var(--border-color-hover);
        border-radius: 4px;
        background: rgba(var(--bg-rgb), 0.55);
        cursor: pointer;
        transition: background 120ms ease, border-color 120ms ease;
        appearance: none;
        -webkit-appearance: none;

        &::after {
            content: "";
            width: 7px;
            height: 4px;
            border-bottom: 1.7px solid var(--selection-ink, #fff);
            border-left: 1.7px solid var(--selection-ink, #fff);
            opacity: 0;
            transform: rotate(-45deg) translateY(-1px);
        }

        &:checked {
            border-color: var(--accent-primary);
            background: var(--accent-primary);

            &::after {
                opacity: 1;
            }
        }

        &:focus-visible {
            outline: 2px solid var(--border-color-focus);
            outline-offset: 1px;
        }
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`;export{_ as n,P as t};