import{Dt as e,En as t,F as n,Lt as r,Nt as i,O as a,On as o,Tn as s,U as c,_n as l,bn as u,c as d,ct as f,f as p,gn as ee,gt as m,jt as h,kn as g,kt as _,qt as v,vt as y,wn as b,wt as x}from"./buttons-Dfz650f-.js";import{D as S,Dt as te,K as C,L as ne,M as re,Z as ie,rt as ae}from"./ConfirmDialog-DwLZAU7x.js";import{t as oe}from"./textSearch-DaiZ2QJJ.js";import{r as se,u as ce}from"./SelectMenu-Cp3865hu.js";import{A as le,C as ue,L as de,S as fe,j as pe,w as me}from"./share-JKi9rqYX.js";import{a as he,i as ge,n as _e,r as ve}from"./concepts-CWJ2Eqdw.js";import{i as ye,o as be}from"./grouping-Bl9rekKp.js";import{D as xe}from"./EntryTiles-CLbGie_w.js";import{c as Se}from"./dialogs-C8cvds0C.js";import{u as Ce}from"./ssh-CzXygTXR.js";import{F as w,G as T,U as we}from"./scrollbars-C8Mm-Bs4.js";import{A as Te,C as Ee,D as De,E as Oe,F as ke,I as Ae,L as je,M as Me,N as Ne,O as Pe,P as Fe,R as Ie,S as Le,T as Re,b as ze,j as Be,k as Ve,n as He,r as Ue,t as We,v as Ge,w as E,x as Ke,y as qe,z as Je}from"./glyph-BlxiDBH4.js";import{t as D}from"./IconPicker-CQEEfK9r.js";import{a as O,i as k,n as Ye,o as A,r as j,t as M}from"./panelChrome-B9_rGo7c.js";import{a as N,o as P}from"./inputs-CT2x_gAu.js";var F=g(t(),1),I=l();function Xe({iconSize:e,gridSize:t,onChange:n}){let a=ee(),[o,s]=(0,F.useState)(!1),l=(0,F.useRef)(null),u=fe();return ce(l,()=>s(!1),{enabled:o,escape:!0}),(0,I.jsxs)(Ze,{ref:l,children:[(0,I.jsx)(L,{$active:o,onClick:()=>s(e=>!e),title:a(`view`),type:`button`,children:(0,I.jsx)(r,{size:12})}),o&&(0,I.jsxs)(k,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,I.jsxs)(j,{children:[(0,I.jsxs)(O,{children:[(0,I.jsx)(x,{size:12}),a(`view`)]}),(0,I.jsx)(Ye,{onClick:()=>s(!1),title:a(`close`),type:`button`,children:(0,I.jsx)(c,{size:10})})]}),(0,I.jsx)(M,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,I.jsxs)(Qe,{children:[(0,I.jsxs)(R,{children:[(0,I.jsxs)(z,{children:[(0,I.jsx)(m,{size:11}),a(`list_icon_size`),(0,I.jsxs)($e,{children:[e,`px`]})]}),(0,I.jsxs)(B,{children:[(0,I.jsx)(N,{$fill:P(e,16,48),"aria-label":a(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,I.jsx)(V,{"aria-label":a(`reset`),disabled:e===u.iconSize,onClick:()=>n({iconSize:u.iconSize}),title:a(`reset`),type:`button`,children:(0,I.jsx)(i,{size:11})})]})]}),(0,I.jsxs)(R,{children:[(0,I.jsxs)(z,{children:[(0,I.jsx)(f,{size:11}),a(`grid_size`),(0,I.jsxs)($e,{children:[t,`px`]})]}),(0,I.jsxs)(B,{children:[(0,I.jsx)(N,{$fill:P(t,100,260),"aria-label":a(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,I.jsx)(V,{"aria-label":a(`reset`),disabled:t===u.gridSize,onClick:()=>n({gridSize:u.gridSize}),title:a(`reset`),type:`button`,children:(0,I.jsx)(i,{size:11})})]})]})]})})]})]})}var Ze=b.div`
    position: relative;
    display: inline-flex;
`,L=b(A)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,Qe=b.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${d}
`,R=b.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,z=b.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,$e=b.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,B=b.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,V=b.button`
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
`;function et({panel:e,index:t,count:n,onMove:r,onRename:i,onSetView:o,onTogglePin:s,onRemove:l,onSetIcon:u,onSetSize:d}){let p=ee(),{editing:h,panelSizes:g,iconEditor:v,setIconEditor:y}=Fe(),b=Ue(e.kind),x=b.overviewBody,S=b.overviewActions,te=g[e.id]??fe(),C=v?.kind===`panel`&&v.id===e.id;return(0,I.jsxs)(Te,{children:[(0,I.jsxs)(ze,{children:[(0,I.jsxs)(Le,{children:[(0,I.jsxs)(Ee,{children:[h?(0,I.jsx)(Re,{onClick:()=>y(C?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:p(`change_icon`),type:`button`,children:(0,I.jsx)(We,{panel:e,size:15})}):(0,I.jsx)(We,{panel:e,size:15}),C&&(0,I.jsx)(D,{onPick:e=>u(e),value:e.icon})]}),h?(0,I.jsx)(Me,{defaultValue:e.title,onBlur:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,I.jsx)(Be,{children:p(e.title)})]}),(0,I.jsxs)(Ke,{children:[!h&&S&&(0,I.jsx)(S,{panel:e}),h&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(E,{$active:e.pinned,onClick:s,title:e.pinned?p(`unpin_from_the_sidebar`):p(`pin_to_the_sidebar`),type:`button`,children:(0,I.jsx)(_,{size:12})}),(0,I.jsx)(E,{$active:e.view===`list`,onClick:()=>o(`list`),title:p(`list`),type:`button`,children:(0,I.jsx)(m,{size:13})}),(0,I.jsx)(E,{$active:e.view===`grid`,onClick:()=>o(`grid`),title:p(`grid`),type:`button`,children:(0,I.jsx)(f,{size:13})}),b.resizable&&(0,I.jsx)(Xe,{gridSize:te.gridSize,iconSize:te.iconSize,onChange:d}),(0,I.jsx)(E,{disabled:t===0,onClick:()=>r(-1),title:p(`move_up`),type:`button`,children:(0,I.jsx)(a,{size:12})}),(0,I.jsx)(E,{disabled:t===n-1,onClick:()=>r(1),title:p(`move_down`),type:`button`,children:(0,I.jsx)(a,{size:12})}),(0,I.jsx)(E,{onClick:l,title:p(`remove_panel`),type:`button`,children:(0,I.jsx)(c,{size:12})})]})]})]}),b.selfFramed?(0,I.jsx)(x,{panel:e}):(0,I.jsx)(Ve,{children:(0,I.jsx)(x,{panel:e})})]})}var tt=o({OverviewView:()=>K});function nt({source:e,poster:t,theme:n}){let r=w(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=te(a,0,i?`.${i}`:``),s=t??ge(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,I.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,I.jsx)(`img`,{alt:``,src:s}):null}function rt({source:e,video:t,height:n,offset:r,onCancel:i,onSave:a}){let o=ee(),s=(0,F.useRef)(null),l=(0,F.useRef)(!1),[u,d]=(0,F.useState)(null),[f,p]=(0,F.useState)(null),[m,h]=(0,F.useState)(0),g=()=>{let t=s.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},_=f&&u?Math.min(f.height,n*(f.width/u.width)):0,v=Math.max(0,(f?.height??0)-_);(0,F.useEffect)(()=>{f&&u&&!l.current&&(l.current=!0,h(Math.min(v,Math.max(0,r*v))))},[f,u,v,r]),(0,F.useEffect)(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,F.useEffect)(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let y=xe({axis:`y`,min:0,max:v,value:m,onChange:h});return(0,I.jsx)(St,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,I.jsxs)(W,{children:[(0,I.jsxs)(Ct,{children:[(0,I.jsx)(`span`,{children:o(`adjust_banner_framing`)}),(0,I.jsx)(kt,{onClick:i,title:o(`cancel`),type:`button`,children:(0,I.jsx)(c,{size:12})})]}),(0,I.jsx)(wt,{children:o(`drag_the_frame_to_choose_the_visible_part`)}),(0,I.jsxs)(Tt,{children:[t?(0,I.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{s.current=e},src:e}):(0,I.jsx)(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{s.current=e},src:e}),_>0&&(0,I.jsx)(Et,{onPointerCancel:y.onPointerCancel,onPointerDown:y.onPointerDown,onPointerMove:y.onPointerMove,onPointerUp:y.onPointerUp,style:{height:_,top:m},children:(0,I.jsx)(Dt,{})})]}),(0,I.jsxs)(Ot,{children:[(0,I.jsx)(G,{onClick:i,type:`button`,children:o(`cancel`)}),(0,I.jsx)(G,{$primary:!0,onClick:()=>a(v>0?m/v:r),type:`button`,children:o(`save`)})]})]})})}var H=150,it=120,U=200,at=b.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,ot=b.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,st=b.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(100% + ${U}px);
    overflow: hidden;
    pointer-events: none;
    /* Opaque for the whole frame, then a long fade over the extra strip. The stops use the frame
       height, not a percentage, so a tall banner never fades inside its own picture. */
    -webkit-mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${U}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(U*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(U*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(U*.18)}px),
    transparent 100%);
    mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${U}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(U*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(U*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(U*.18)}px),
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
`,ct=b.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${H}px);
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
`,lt=b.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,ut=b.section`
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
`,dt=b.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,ft=b.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,pt=b.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,mt=b.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,ht=b.input`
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
`,gt=b.button`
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
`,_t=b.div`
    position: relative;
    width: 132px;
    height: 72px;
`,vt=b.button`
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
`,yt=b.button`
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
`,bt=b.span`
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
`,xt=b.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,St=b.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,W=b.div`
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
`,Ct=b.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,wt=b.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,Tt=b.div`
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
`,Et=b.div`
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
`,Dt=b.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,Ot=b.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,G=b.button`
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
`,kt=b.button`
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
`,At=b.button`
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
`,jt=68,Mt=b.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?s`
            position: absolute;
            z-index: 10;
            top: ${jt}px;
            right: 18px;
            padding: 4px;
            ${p}
        `:`padding-bottom: 14px;`}
`,Nt=b.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Pt=b.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,Ft=b(se)`
    margin-bottom: 12px;
`;function K({theme:t,places:r,drives:a,recent:o,recentLimit:s,homePath:l,historyVersion:d,onOpen:f,onPlacesChanged:p,onRecentCleared:m,onLayoutChanged:g,onHistoryChanged:_,onDrivesChanged:b,visibilityVersion:x=0,find:se,onSearchMatches:ce,readOnly:Te=!1,onPick:Ee,selectCards:Me=!1,onSelectionChange:Fe,onAddToTray:Le,onAddFavorite:Re,onRemoveFavorite:ze,favoritePaths:Be,onExtractArchive:Ve,onOpenAsArchive:Ue,onAddToStartMenu:We,settingsVersion:Ke=0,platform:D}){let O=ee(),[k,Ye]=(0,F.useState)(!1),[A,j]=(0,F.useState)(null),M=A?.overviewBanner??null,N=M?.startsWith(`builtin:`)??!1,P=M?.startsWith(`url:`)?M.slice(4):w(M)?M:null,Xe=N||P?``:M??``,Ze=N?``:P?P.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:Xe.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,L=N?he(M):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(Ze),Qe=te(Xe.length>0?Xe:null,0,Ze?`.${Ze}`:``),R=M?ge(M,t)??P??Qe:null,[z,$e]=(0,F.useState)(``),[B,V]=(0,F.useState)(null),[tt,H]=(0,F.useState)(!1),[St,W]=(0,F.useState)(null),[Ct,wt]=(0,F.useState)(null),[Tt,Et]=(0,F.useState)(null),[Dt,Ot]=(0,F.useState)(null),[G,kt]=(0,F.useState)(null),[jt,K]=(0,F.useState)(ue),It=be(`overview`),[q,Lt]=(0,F.useState)(null),[Rt,zt]=(0,F.useState)(null),Bt=(0,F.useRef)(null),Vt=(0,F.useRef)(null),Ht=(0,F.useRef)(null),J=Rt??A?.overviewBannerHeight??C().overviewBannerHeight,[Ut,Wt]=(0,F.useState)(0),[Gt,Y]=(0,F.useState)(null),Kt=Math.min(1,Math.max(0,A?.overviewBannerOffset??C().overviewBannerOffset)),qt=J+U,Jt=Gt&&Ut>0?Gt.height*(Ut/Gt.width):qt,Yt=Jt>0&&Jt<qt+240?(qt+240)/Jt:1,Xt=Math.max(1,Math.round(Ut*Yt)),Zt=Math.max(0,Jt*Yt-qt),Qt=Math.min(it,Zt/2,Math.max(20,J*.42)),$t=Qt+Kt*Math.max(0,Zt-Qt*2),[en,tn]=(0,F.useState)(!1),nn=(e,t=!1)=>Me?(Ot(e),kt({path:e,isDirectory:t}),Fe?.([e]),!0):!1,rn=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),Ot(t),kt({path:t,isDirectory:n}),Lt({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};(0,F.useEffect)(()=>(ye(`overview`,G?(e,t)=>Lt({x:e,y:t,target:G}):null),()=>ye(`overview`,null)),[G]);let an=(e,t)=>f(e,t);(0,F.useEffect)(()=>{ie().then(j,()=>j(null))},[Ke]),(0,F.useEffect)(()=>{me(jt)},[jt]),(0,F.useEffect)(()=>{let e=Bt.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,F.useEffect)(()=>{if(N&&!L){Y({width:1920,height:1080});return}Y(null);let e=Ht.current;e?.complete&&e.naturalWidth>0&&Y({width:e.naturalWidth,height:e.naturalHeight})},[M,N,L]),(0,F.useEffect)(()=>{let e=Vt.current;if(!e)return;let t=()=>Wt(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[A?.overviewBanner]),(0,F.useEffect)(()=>{if(!B)return;let e=()=>V(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||V(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[B]),(0,F.useEffect)(()=>{if(!tt)return;let e=()=>H(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[tt]);let X=Ae(A,l,D),Z=X.map(e=>e.id),on=(0,F.useRef)(null),sn=e=>B?.kind===`place`&&B.id===e;(0,F.useEffect)(()=>{if(!u.available)return;let e=X.filter(e=>e.kind===`folder`).map(e=>e.path??l).filter(e=>e.length>0);return u.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>u.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[X.map(e=>e.path??e.id).join(`|`),l]),oe(on,se??null,`section`,ce??(()=>void 0),[o.length,r.length,a.length,x]);let cn=async(e,t)=>{let n={...A?.placeIcons};t?n[e]=t:delete n[e],V(null),await Q({placeIcons:n}),p(await S())},ln=async(e,t)=>{let n={...A?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],wt(null),await Q({placeNames:n}),p(await S())},un=e=>{ke(e)&&(Et(null),W({drive:e,label:e.label||`Local Disk`}))},dn=async()=>{if(!St)return;let{drive:e,label:t}=St;W(null);let n=await ne(e.name,t.trim());n.ok?(Et(null),b?.()):Et(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},fn=A?.overviewColumns??C().overviewColumns,Q=async e=>{if(!A)return;let t={...A,...e,overviewPanels:e.overviewPanels??Z,overviewHidden:[],overviewPanelCatalog:[...Ie(D)]};j(await ae(t)),g?.()},pn=async()=>{await Q({overviewPanels:[...je(D)],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),p(await S()),Ye(!1),K({})},mn=async()=>{let e=await le([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=A?.overviewBanners??[];await Q({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},hn=async()=>{let e=z.trim();if(!A||!w(e))return;let t=A.overviewBanners??[];$e(``),await Q({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},gn=()=>void Q({overviewBanner:``}),_n=e=>void Q({overviewBanners:(A?.overviewBanners??[]).filter(t=>t!==e),...A?.overviewBanner===e||A?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),$=xe({axis:`y`,min:120,max:900,value:J,onChange:zt,onCommit:e=>void Q({overviewBannerHeight:e})}),vn=(e,t)=>{let n=Z.indexOf(e),r=n+t;if(n<0||r<0||r>=Z.length)return;let i=[...Z];[i[n],i[r]]=[i[r],i[n]],Q({overviewPanels:i})},yn=(e,t)=>{let n={...A?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],Q({overviewTitles:n})},bn=(e,t)=>void Q({overviewViews:{...A?.overviewViews,[e]:t}}),xn=e=>{let t=A?.overviewPinned??X.filter(e=>e.pinned).map(e=>e.id);Q({overviewPinned:X.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Sn=(e,t)=>K(n=>({...n,[e]:{...n[e]??fe(),...t}})),Cn=e=>{K(t=>{let n={...t};return delete n[e],n})},wn=e=>{V(null);let t=t=>{let n={...t};return delete n[e],n},n=A?.overviewPinned??X.filter(e=>e.pinned).map(e=>e.id);Q({overviewPanels:Z.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(A?.overviewTitles),overviewViews:t(A?.overviewViews),overviewIcons:t(A?.overviewIcons),panelPlaces:t(A?.panelPlaces)}),Cn(e)},Tn=(e,t)=>{let n={...A?.overviewIcons};t?n[e]=t:delete n[e],V(null),Q({overviewIcons:n})},En=async e=>{if(!A||!Je(e,D))return;if(e===`folder`){let e=await pe(l||void 0);if(!e)return;let t=`folder:${e}`;Z.includes(t)||await Q({overviewPanels:[...Z,t]});return}if(e===`quick`){let e=2;for(;Z.includes(`quick:${e}`);)e+=1;await Q({overviewPanels:[...Z,`quick:${e}`]});return}let t=e;for(let n=2;Z.includes(t);n+=1)t=`${e}:${n}`;await Q({overviewPanels:[...Z,t]})},Dn=async e=>{let t=await pe();if(!t)return;if(e.id===`quick`){await Q({quickAccess:[...new Set([...r.map(e=>e.path),t])]}),p(await S());return}let n=e.places??[];n.some(e=>T(e,t))||await Q({panelPlaces:{...A?.panelPlaces,[e.id]:[...n,t]}})},On=async(e,t)=>{V(null),e.id===`quick`?(await Q({quickAccess:r.filter(e=>!T(e.path,t)).map(e=>e.path)}),p(await S())):await Q({panelPlaces:{...A?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!T(e,t))}})},kn=async(e,t,n)=>{if(T(t,n))return;let i=e.id===`quick`?r.map(e=>e.path):e.places??[],a=i.findIndex(e=>T(e,t)),o=i.findIndex(e=>T(e,n));if(a<0||o<0)return;let s=[...i],[c]=s.splice(a,1);s.splice(o,0,c),e.id===`quick`?(await Q({quickAccess:s}),p(await S())):await Q({panelPlaces:{...A?.panelPlaces,[e.id]:s}})},An={places:r,drives:a,recent:o,recentLimit:s,homePath:l,platform:D,historyVersion:d,visibilityVersion:x,settings:A,editing:k,readOnly:Te,selectCards:Me,selectedPath:Dt,panelSizes:jt,iconEditor:B,placeRename:Ct,driveRename:St,pickCard:nn,openCardMenu:rn,save:Q,onOpen:f,onSelectionChange:Fe,onPick:Ee,onRecentCleared:m,onHistoryChanged:_,onPlacesChanged:p,setIconEditor:V,isPlaceIconOpen:sn,setPlaceIcon:cn,setPlaceRename:wt,renamePlaceName:ln,setDriveRename:W,startDriveRename:un,applyDriveRename:dn,addPlace:Dn,removePlace:On,placeDrop:(e,t)=>({draggable:k,onDragOver:e=>{k&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{k&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{k&&(n.preventDefault(),kn(e,n.dataTransfer.getData(`text/plain`),t))}})};return(0,I.jsx)(Ne.Provider,{value:An,children:(0,I.jsxs)(at,{$flush:!!A?.overviewBanner,ref:Bt,children:[!Te&&(0,I.jsxs)(Mt,{$overlay:!!A?.overviewBanner,children:[(0,I.jsx)(Nt,{role:`group`,title:O(`columns`),children:[1,2,3,4,5].map(e=>(0,I.jsx)(Pt,{$active:fn===e,onClick:()=>void Q({overviewColumns:e}),title:we(O,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),k&&(0,I.jsxs)(Ge,{children:[(0,I.jsxs)(qe,{onClick:()=>H(e=>!e),onPointerDown:e=>e.stopPropagation(),title:O(`add_a_panel`),type:`button`,children:[(0,I.jsx)(h,{size:12}),O(`add_panel`)]}),tt&&(0,I.jsx)(Oe,{onPointerDown:e=>e.stopPropagation(),children:He(D).map(e=>(0,I.jsx)(De,{onClick:()=>{H(!1),En(e.kind)},type:`button`,children:O(e.addLabel??e.title)},e.kind))})]}),k&&(0,I.jsxs)(qe,{onClick:()=>void pn(),title:O(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,I.jsx)(i,{size:12}),O(`restore_default_panels`)]}),It.available&&(0,I.jsx)(E,{onClick:e=>It.open(e.clientX,e.clientY),title:O(`selection_menu`),type:`button`,children:(0,I.jsx)(y,{size:14})}),(0,I.jsxs)(qe,{onClick:()=>{Ye(e=>!e),H(!1),V(null),wt(null),W(null)},title:O(k?`done`:`edit`),type:`button`,children:[k?(0,I.jsx)(n,{size:13}):(0,I.jsx)(e,{size:13}),O(k?`done`:`edit`)]})]}),Tt&&(0,I.jsx)(Ft,{children:Tt}),A?.overviewBanner&&(0,I.jsxs)(ot,{ref:Vt,style:{height:`${J}px`,"--banner-image-width":`${Xt}px`,"--banner-image-shift":`${$t}px`,"--banner-travel":`${Qt}px`,"--banner-overlap":`0px`},children:[(0,I.jsx)(st,{children:L?(0,I.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&Y({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:R??void 0}):(0,I.jsx)(`img`,{alt:``,onLoad:e=>{let t=N?1920:e.currentTarget.naturalWidth||1920,n=N?1080:e.currentTarget.naturalHeight||1080;Y({width:t,height:n})},ref:Ht,src:R??void 0})}),k&&(0,I.jsx)(ct,{onDoubleClick:()=>{zt(null),Q({overviewBannerHeight:220})},onPointerCancel:$.onPointerCancel,onPointerDown:$.onPointerDown,onPointerMove:$.onPointerMove,onPointerUp:$.onPointerUp,title:O(`drag_to_resize_double_click_to_reset`)})]}),(0,I.jsxs)(lt,{$offset:A?.overviewBanner?100:0,children:[k&&(0,I.jsxs)(ut,{children:[(0,I.jsxs)(dt,{children:[(0,I.jsx)(ft,{children:O(`banners`)}),A?.overviewBanner&&(0,I.jsxs)(qe,{onClick:()=>tn(!0),title:O(`adjust_framing`),type:`button`,children:[(0,I.jsx)(e,{size:12}),O(`adjust_framing`)]})]}),(0,I.jsxs)(pt,{children:[(0,I.jsx)(_t,{children:(0,I.jsx)(vt,{$active:!A?.overviewBanner,onClick:gn,title:O(`no_banner`),type:`button`,children:(0,I.jsxs)(xt,{children:[(0,I.jsx)(c,{size:16}),(0,I.jsx)(`span`,{children:O(`no_banner`)})]})})}),ve.map(e=>(0,I.jsx)(_t,{children:(0,I.jsx)(vt,{$active:A?.overviewBanner===e.id,onClick:()=>void Q({overviewBanner:e.id}),title:`${O(e.concept)} · ${O(e.preset)}`,type:`button`,children:(0,I.jsx)(nt,{source:e.id,theme:t})})},e.id)),_e.map(e=>(0,I.jsx)(_t,{children:(0,I.jsxs)(vt,{$active:A?.overviewBanner===e.id,onClick:()=>void Q({overviewBanner:e.id}),title:O(e.name),type:`button`,children:[(0,I.jsx)(nt,{poster:e.poster,source:e.id,theme:t}),(0,I.jsx)(bt,{children:(0,I.jsx)(v,{size:11})})]})},e.id)),(A?.overviewBanners??[]).map(e=>(0,I.jsxs)(_t,{children:[(0,I.jsx)(vt,{$active:A?.overviewBanner===e||A?.overviewBanner===`url:${e}`,onClick:()=>void Q({overviewBanner:w(e)?`url:${e}`:e}),title:e,type:`button`,children:(0,I.jsx)(nt,{source:e,theme:t})}),(0,I.jsx)(yt,{onClick:()=>_n(e),title:O(`remove`),type:`button`,children:(0,I.jsx)(c,{size:10})})]},e)),(0,I.jsxs)(At,{onClick:()=>void mn(),title:O(`add_banner`),type:`button`,children:[(0,I.jsx)(h,{size:18}),(0,I.jsx)(`span`,{children:O(`add_banner`)})]})]}),(0,I.jsxs)(mt,{children:[(0,I.jsx)(ht,{onChange:e=>$e(e.target.value),onKeyDown:e=>{e.key===`Enter`&&hn()},placeholder:`https://…`,value:z}),(0,I.jsx)(gt,{disabled:!w(z),onClick:()=>void hn(),type:`button`,children:O(`add_url`)})]})]}),(0,I.jsx)(Pe,{ref:on,$columns:fn,children:X.map(e=>(0,I.jsx)(et,{count:Z.length,index:Z.indexOf(e.id),onMove:t=>vn(e.id,t),onRemove:()=>wn(e.id),onRename:t=>yn(e.id,t),onSetIcon:t=>Tn(e.id,t),onSetSize:t=>Sn(e.id,t),onSetView:t=>bn(e.id,t),onTogglePin:()=>xn(e.id),panel:e},e.id))})]}),en&&R&&(0,I.jsx)(rt,{height:J,offset:Kt,onCancel:()=>tn(!1),onSave:e=>{Q({overviewBannerOffset:e}),tn(!1)},source:R,video:L}),q&&(0,I.jsx)(Ce,{directory:l,extraItems:q.extraItems,menu:{x:q.x,y:q.y,paths:[q.target.path]},onClose:()=>Lt(null),onCopy:(e,t)=>void Se(e,t),onAddToTray:Le,onAddFavorite:Re,onRemoveFavorite:ze,favoritePaths:Be,onExtractArchive:Ve,onOpenAsArchive:Ue,onAddToStartMenu:We,onOpen:an,onOpenFile:e=>Ee?Ee(e):void re(e),platform:D,shortcuts:de(),target:q.target})]})})}export{tt as n,K as t};