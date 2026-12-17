import{F as e,G as t,Sn as n,Tt as r,_n as i,ct as a,dn as o,et as s,gt as c,kt as ee,t as l,un as te,yn as u}from"./panel-DKdNYOhl.js";import{l as ne}from"./atoms-DIrKyl8p.js";import{a as d,o as f}from"./inputs-C8bjj323.js";import{n as p}from"./viewColumns-BwEnKLKo.js";import{a as re,i as m,n as ie,o as ae,r as oe,t as se}from"./panelChrome-BK2p4rOf.js";import{t as h}from"./GlobalTag-ijX_m_7W.js";var g=o();function _({url:e,video:t,blur:n,saturation:r,brightness:i,bounds:a=null}){let o=`blur(${n}px) saturate(${r}%) brightness(${i}%)`;return(0,g.jsxs)(v,{$bounds:a,"aria-hidden":!0,children:[t?(0,g.jsx)(b,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:e,style:{filter:o}}):(0,g.jsx)(y,{src:e,style:{filter:o}}),(0,g.jsx)(x,{})]})}var v=i.div`
    position: absolute;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
    ${({$bounds:e})=>e?`left: ${e.left}px; top: ${e.top}px; width: ${e.width}px; height: ${e.height}px;`:`inset: 0;`}
`,y=i.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,b=i.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,x=i.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`,S=n(u(),1),C=[13,10,12],w=6;function T({mode:e,active:t}){return(0,g.jsx)(E,{$on:t,children:e===`list`?(0,g.jsx)(D,{children:C.map((e,t)=>(0,g.jsxs)(O,{children:[(0,g.jsx)(k,{style:{width:e}}),(0,g.jsx)(A,{})]},t))}):(0,g.jsx)(j,{children:Array.from({length:w},(e,t)=>(0,g.jsx)(M,{},t))})})}var E=i.span`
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
`,D=i.span`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
`,O=i.span`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2px;
    height: 2px;
`,k=i.i`
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.85;
`,A=i.i`
    width: 6px;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.45;
`,j=i.span`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 1fr;
    gap: 2px;
`,M=i.i`
    border-radius: 1.5px;
    background: currentColor;
    opacity: 0.75;
`,N=[...p,{id:`linkTarget`,label:`link_target_after_the_name`}];function P({view:n,onChange:i,columns:o,columnList:l,onColumns:u,toggles:p,togglesTitle:_,showImages:v,onShowImages:y,global:b=!0,resetWidths:x=!0,listIconSize:C=!0,modeSwitch:w=!0,columnsPanel:E=!0,resetSizes:D,defaults:O,disabled:k,open:A,onOpenChange:j,shortcut:M=``}){let P=te(),[ue,de]=(0,S.useState)(!1),q=A??ue,J=j??de,Y=(0,S.useRef)(null);ne(Y,()=>J(!1),{enabled:q,escape:!0}),(0,S.useEffect)(()=>{k&&J(!1)},[k]);let X=l??N,Z=o??n?.columns??[],fe=n!==void 0&&i!==void 0,Q=D?.iconSize??O?.iconSize??16,$=D?.gridSize??O?.gridSize??120,pe=e=>{let t=new Set(Z);t.has(e)?t.delete(e):t.add(e),u?.(X.map(e=>e.id).filter(e=>t.has(e)))};return(0,g.jsxs)(ce,{ref:Y,children:[(0,g.jsx)(ae,{$active:q,"data-shortcut":M||void 0,disabled:k,onClick:()=>J(!q),title:P(`view`),type:`button`,children:n?.mode===`grid`?(0,g.jsx)(s,{size:14}):(0,g.jsx)(a,{size:14})}),q&&(0,g.jsxs)(m,{$maxHeight:`min(600px, calc(100vh - 60px))`,$width:`320px`,children:[(0,g.jsxs)(oe,{children:[(0,g.jsxs)(re,{children:[(0,g.jsx)(c,{size:12}),P(`view`)]}),(0,g.jsx)(ie,{onClick:()=>J(!1),title:P(`close`),type:`button`,children:(0,g.jsx)(e,{size:10})})]}),(0,g.jsxs)(se,{$gap:`8px`,$padding:`10px 12px 12px`,children:[fe&&(0,g.jsxs)(g.Fragment,{children:[w&&(0,g.jsxs)(le,{children:[(0,g.jsxs)(I,{$on:n.mode===`list`,onClick:()=>i({mode:`list`}),type:`button`,children:[(0,g.jsx)(T,{active:n.mode===`list`,mode:`list`}),P(`list`)]}),(0,g.jsxs)(I,{$on:n.mode===`grid`,onClick:()=>i({mode:`grid`}),type:`button`,children:[(0,g.jsx)(T,{active:n.mode===`grid`,mode:`grid`}),P(`grid`)]})]}),(0,g.jsxs)(F,{children:[C&&(0,g.jsxs)(V,{children:[(0,g.jsxs)(U,{children:[(0,g.jsx)(a,{size:11}),P(`list_icon_size`),(0,g.jsxs)(W,{children:[n.iconSize,`px`]})]}),(0,g.jsxs)(H,{children:[(0,g.jsx)(d,{$fill:f(n.iconSize,16,48),"aria-label":P(`list_icon_size`),max:48,min:16,onChange:e=>i({iconSize:Number(e.target.value)}),step:2,type:`range`,value:n.iconSize}),(0,g.jsx)(B,{"aria-label":P(`reset`),disabled:n.iconSize===Q,onClick:()=>i({iconSize:Q}),title:P(`reset`),type:`button`,children:(0,g.jsx)(r,{size:11})})]})]}),(0,g.jsxs)(V,{children:[(0,g.jsxs)(U,{children:[(0,g.jsx)(s,{size:11}),P(`grid_size`),(0,g.jsxs)(W,{children:[n.gridSize,`px`]})]}),(0,g.jsxs)(H,{children:[(0,g.jsx)(d,{$fill:f(n.gridSize,100,260),"aria-label":P(`grid_size`),max:260,min:100,onChange:e=>i({gridSize:Number(e.target.value)}),step:4,type:`range`,value:n.gridSize}),(0,g.jsx)(B,{"aria-label":P(`reset`),disabled:n.gridSize===$,onClick:()=>i({gridSize:$}),title:P(`reset`),type:`button`,children:(0,g.jsx)(r,{size:11})})]})]})]})]}),E&&(0,g.jsxs)(F,{children:[(0,g.jsxs)(L,{children:[(0,g.jsxs)(R,{children:[(0,g.jsx)(ee,{size:11}),P(`columns`)]}),b&&(0,g.jsx)(h,{}),x&&(0,g.jsx)(z,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:P(`reset_column_widths`),type:`button`,children:P(`reset_widths`)})]}),(0,g.jsx)(G,{children:X.map(e=>(0,g.jsxs)(K,{children:[(0,g.jsx)(`input`,{checked:Z.includes(e.id),onChange:()=>pe(e.id),type:`checkbox`}),(0,g.jsx)(`span`,{children:P(e.label)})]},e.id))})]}),p&&p.length>0&&(0,g.jsxs)(F,{children:[_&&(0,g.jsx)(L,{children:(0,g.jsxs)(R,{children:[(0,g.jsx)(t,{size:11}),P(_)]})}),(0,g.jsx)(G,{children:p.map(e=>(0,g.jsxs)(K,{children:[(0,g.jsx)(`input`,{checked:e.checked,onChange:t=>e.onChange(t.currentTarget.checked),type:`checkbox`}),(0,g.jsx)(`span`,{children:e.label})]},e.id))})]}),v!==void 0&&y!==void 0&&(0,g.jsxs)(F,{children:[(0,g.jsxs)(L,{children:[(0,g.jsxs)(R,{children:[(0,g.jsx)(t,{size:11}),P(`preview_panel`)]}),b&&(0,g.jsx)(h,{})]}),(0,g.jsxs)(K,{children:[(0,g.jsx)(`input`,{checked:v,onChange:e=>y(e.currentTarget.checked),type:`checkbox`}),(0,g.jsx)(`span`,{children:P(`preview_under_the_list`)})]})]})]})]})]})}var ce=i.div`
    position: relative;
    display: flex;
    height: 100%;
`,F=i.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${l}
`,le=i.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,I=i.button`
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
`,L=i.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,R=i.span`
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
`,z=i.button`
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
`,B=i(z)`
    padding: 3px 7px;
    line-height: 0;

    svg {
        display: block;
    }
`,V=i.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,H=i.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,U=i.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,W=i.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,G=i.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
`,K=i.label`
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