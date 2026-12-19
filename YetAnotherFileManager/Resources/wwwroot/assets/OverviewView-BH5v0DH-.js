import{At as e,Cn as t,Ct as n,Dn as r,Et as i,H as a,It as o,Kt as s,Mt as c,O as l,On as u,Ot as d,P as f,Tn as p,_t as m,c as h,f as g,gn as _,hn as ee,ht as v,st as y,wn as b,yn as x}from"./buttons-BdGfPVuI.js";import{D as S,Dt as C,K as w,L as te,M as ne,Z as re,rt as ie}from"./ConfirmDialog-CUK2PkD1.js";import{t as ae}from"./textSearch-DvkZeKnF.js";import{r as oe,u as se}from"./SelectMenu-CF9l4Igi.js";import{A as ce,C as le,L as ue,S as de,j as fe,w as pe}from"./share-cmbAXEFh.js";import{a as me,i as he,n as ge,r as _e}from"./concepts-CWJ2Eqdw.js";import{i as ve,o as ye}from"./grouping-Cvm7BS6h.js";import{D as be}from"./EntryTiles-BhIyuaD0.js";import{c as xe}from"./dialogs-CL2GoiIm.js";import{u as Se}from"./ssh-D0pZ0H9N.js";import{F as T,G as E,U as Ce}from"./scrollbars-CzGyfq-P.js";import{A as we,C as Te,D as Ee,E as De,F as Oe,I as ke,L as Ae,M as je,N as Me,O as Ne,P as Pe,R as Fe,S as Ie,T as Le,b as Re,j as ze,k as Be,n as Ve,r as He,t as Ue,v as We,w as D,x as Ge,y as Ke,z as qe}from"./glyph-BG6RRzO1.js";import{t as O}from"./IconPicker-F4IjCzda.js";import{a as k,i as A,n as Je,o as j,r as M,t as N}from"./panelChrome-_VGCWini.js";import{a as P,o as F}from"./inputs-G4k1WIq_.js";var I=u(p(),1),L=_();function Ye({iconSize:e,gridSize:t,onChange:r}){let i=ee(),[s,l]=(0,I.useState)(!1),u=(0,I.useRef)(null),d=de();return se(u,()=>l(!1),{enabled:s,escape:!0}),(0,L.jsxs)(Xe,{ref:u,children:[(0,L.jsx)(R,{$active:s,onClick:()=>l(e=>!e),title:i(`view`),type:`button`,children:(0,L.jsx)(o,{size:12})}),s&&(0,L.jsxs)(A,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,L.jsxs)(M,{children:[(0,L.jsxs)(k,{children:[(0,L.jsx)(n,{size:12}),i(`view`)]}),(0,L.jsx)(Je,{onClick:()=>l(!1),title:i(`close`),type:`button`,children:(0,L.jsx)(a,{size:10})})]}),(0,L.jsx)(N,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,L.jsxs)(Ze,{children:[(0,L.jsxs)(z,{children:[(0,L.jsxs)(B,{children:[(0,L.jsx)(v,{size:11}),i(`list_icon_size`),(0,L.jsxs)(Qe,{children:[e,`px`]})]}),(0,L.jsxs)(V,{children:[(0,L.jsx)(P,{$fill:F(e,16,48),"aria-label":i(`list_icon_size`),max:48,min:16,onChange:e=>r({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,L.jsx)(H,{"aria-label":i(`reset`),disabled:e===d.iconSize,onClick:()=>r({iconSize:d.iconSize}),title:i(`reset`),type:`button`,children:(0,L.jsx)(c,{size:11})})]})]}),(0,L.jsxs)(z,{children:[(0,L.jsxs)(B,{children:[(0,L.jsx)(y,{size:11}),i(`grid_size`),(0,L.jsxs)(Qe,{children:[t,`px`]})]}),(0,L.jsxs)(V,{children:[(0,L.jsx)(P,{$fill:F(t,100,260),"aria-label":i(`grid_size`),max:260,min:100,onChange:e=>r({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,L.jsx)(H,{"aria-label":i(`reset`),disabled:t===d.gridSize,onClick:()=>r({gridSize:d.gridSize}),title:i(`reset`),type:`button`,children:(0,L.jsx)(c,{size:11})})]})]})]})})]})]})}var Xe=t.div`
    position: relative;
    display: inline-flex;
`,R=t(j)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,Ze=t.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${h}
`,z=t.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,B=t.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Qe=t.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,V=t.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,H=t.button`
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
`;function $e({panel:e,index:t,count:n,onMove:r,onRename:i,onSetView:o,onTogglePin:s,onRemove:c,onSetIcon:u,onSetSize:f}){let p=ee(),{editing:m,panelSizes:h,iconEditor:g,setIconEditor:_}=Pe(),b=He(e.kind),x=b.overviewBody,S=b.overviewActions,C=h[e.id]??de(),w=g?.kind===`panel`&&g.id===e.id;return(0,L.jsxs)(we,{children:[(0,L.jsxs)(Re,{children:[(0,L.jsxs)(Ie,{children:[(0,L.jsxs)(Te,{children:[m?(0,L.jsx)(Le,{onClick:()=>_(w?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:p(`change_icon`),type:`button`,children:(0,L.jsx)(Ue,{panel:e,size:15})}):(0,L.jsx)(Ue,{panel:e,size:15}),w&&(0,L.jsx)(O,{onPick:e=>u(e),value:e.icon})]}),m?(0,L.jsx)(je,{defaultValue:e.title,onBlur:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,L.jsx)(ze,{children:p(e.title)})]}),(0,L.jsxs)(Ge,{children:[!m&&S&&(0,L.jsx)(S,{panel:e}),m&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(D,{$active:e.pinned,onClick:s,title:e.pinned?p(`unpin_from_the_sidebar`):p(`pin_to_the_sidebar`),type:`button`,children:(0,L.jsx)(d,{size:12})}),(0,L.jsx)(D,{$active:e.view===`list`,onClick:()=>o(`list`),title:p(`list`),type:`button`,children:(0,L.jsx)(v,{size:13})}),(0,L.jsx)(D,{$active:e.view===`grid`,onClick:()=>o(`grid`),title:p(`grid`),type:`button`,children:(0,L.jsx)(y,{size:13})}),b.resizable&&(0,L.jsx)(Ye,{gridSize:C.gridSize,iconSize:C.iconSize,onChange:f}),(0,L.jsx)(D,{disabled:t===0,onClick:()=>r(-1),title:p(`move_up`),type:`button`,children:(0,L.jsx)(l,{size:12})}),(0,L.jsx)(D,{disabled:t===n-1,onClick:()=>r(1),title:p(`move_down`),type:`button`,children:(0,L.jsx)(l,{size:12})}),(0,L.jsx)(D,{onClick:c,title:p(`remove_panel`),type:`button`,children:(0,L.jsx)(a,{size:12})})]})]})]}),b.selfFramed?(0,L.jsx)(x,{panel:e}):(0,L.jsx)(Be,{children:(0,L.jsx)(x,{panel:e})})]})}var et=r({OverviewView:()=>q});function tt({source:e,poster:t,theme:n}){let r=T(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=C(a,0,i?`.${i}`:``),s=t??he(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,L.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,L.jsx)(`img`,{alt:``,src:s}):null}function nt({source:e,video:t,height:n,offset:r,onCancel:i,onSave:o}){let s=ee(),c=(0,I.useRef)(null),l=(0,I.useRef)(!1),[u,d]=(0,I.useState)(null),[f,p]=(0,I.useState)(null),[m,h]=(0,I.useState)(0),g=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},_=f&&u?Math.min(f.height,n*(f.width/u.width)):0,v=Math.max(0,(f?.height??0)-_);(0,I.useEffect)(()=>{f&&u&&!l.current&&(l.current=!0,h(Math.min(v,Math.max(0,r*v))))},[f,u,v,r]),(0,I.useEffect)(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,I.useEffect)(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let y=be({axis:`y`,min:0,max:v,value:m,onChange:h});return(0,L.jsx)(xt,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,L.jsxs)(G,{children:[(0,L.jsxs)(St,{children:[(0,L.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,L.jsx)(Ot,{onClick:i,title:s(`cancel`),type:`button`,children:(0,L.jsx)(a,{size:12})})]}),(0,L.jsx)(Ct,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,L.jsxs)(wt,{children:[t?(0,L.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,L.jsx)(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{c.current=e},src:e}),_>0&&(0,L.jsx)(Tt,{onPointerCancel:y.onPointerCancel,onPointerDown:y.onPointerDown,onPointerMove:y.onPointerMove,onPointerUp:y.onPointerUp,style:{height:_,top:m},children:(0,L.jsx)(Et,{})})]}),(0,L.jsxs)(Dt,{children:[(0,L.jsx)(K,{onClick:i,type:`button`,children:s(`cancel`)}),(0,L.jsx)(K,{$primary:!0,onClick:()=>o(v>0?m/v:r),type:`button`,children:s(`save`)})]})]})})}var U=150,rt=120,W=200,it=t.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,at=t.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,ot=t.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(100% + ${W}px);
    overflow: hidden;
    pointer-events: none;
    /* Opaque for the whole frame, then a long fade over the extra strip. The stops use the frame
       height, not a percentage, so a tall banner never fades inside its own picture. */
    -webkit-mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${W}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(W*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(W*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(W*.18)}px),
    transparent 100%);
    mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${W}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(W*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(W*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(W*.18)}px),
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
`,st=t.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${U}px);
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
`,ct=t.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,lt=t.section`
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
`,ut=t.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,dt=t.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,ft=t.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,pt=t.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,mt=t.input`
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
`,ht=t.button`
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
`,gt=t.div`
    position: relative;
    width: 132px;
    height: 72px;
`,_t=t.button`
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
`,vt=t.button`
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
`,yt=t.span`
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
`,bt=t.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,xt=t.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,G=t.div`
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
`,St=t.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,Ct=t.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,wt=t.div`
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
`,Tt=t.div`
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
`,Et=t.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,Dt=t.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,K=t.button`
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
`,Ot=t.button`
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
`,kt=t.button`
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
`,At=68,jt=t.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?b`
            position: absolute;
            z-index: 10;
            top: ${At}px;
            right: 18px;
            padding: 4px;
            ${g}
        `:`padding-bottom: 14px;`}
`,Mt=t.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Nt=t.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,Pt=t(oe)`
    margin-bottom: 12px;
`;function q({theme:t,places:n,drives:r,recent:o,recentLimit:l,homePath:u,historyVersion:d,onOpen:p,onPlacesChanged:h,onRecentCleared:g,onLayoutChanged:_,onHistoryChanged:v,onDrivesChanged:y,visibilityVersion:b=0,find:oe,onSearchMatches:se,readOnly:we=!1,onPick:Te,selectCards:je=!1,onSelectionChange:Pe,onAddToTray:Ie,onAddFavorite:Le,onRemoveFavorite:Re,favoritePaths:ze,onExtractArchive:Be,onOpenAsArchive:He,onAddToStartMenu:Ue,settingsVersion:Ge=0,platform:O}){let k=ee(),[A,Je]=(0,I.useState)(!1),[j,M]=(0,I.useState)(null),N=j?.overviewBanner??null,P=N?.startsWith(`builtin:`)??!1,F=N?.startsWith(`url:`)?N.slice(4):T(N)?N:null,Ye=P||F?``:N??``,Xe=P?``:F?F.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:Ye.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,R=P?me(N):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(Xe),Ze=C(Ye.length>0?Ye:null,0,Xe?`.${Xe}`:``),z=N?he(N,t)??F??Ze:null,[B,Qe]=(0,I.useState)(``),[V,H]=(0,I.useState)(null),[et,U]=(0,I.useState)(!1),[xt,G]=(0,I.useState)(null),[St,Ct]=(0,I.useState)(null),[wt,Tt]=(0,I.useState)(null),[Et,Dt]=(0,I.useState)(null),[K,Ot]=(0,I.useState)(null),[At,q]=(0,I.useState)(le),Ft=ye(`overview`),[J,It]=(0,I.useState)(null),[Lt,Rt]=(0,I.useState)(null),zt=(0,I.useRef)(null),Bt=(0,I.useRef)(null),Vt=(0,I.useRef)(null),Y=Lt??j?.overviewBannerHeight??w().overviewBannerHeight,[Ht,Ut]=(0,I.useState)(0),[Wt,X]=(0,I.useState)(null),Gt=Math.min(1,Math.max(0,j?.overviewBannerOffset??w().overviewBannerOffset)),Kt=Y+W,qt=Wt&&Ht>0?Wt.height*(Ht/Wt.width):Kt,Jt=qt>0&&qt<Kt+240?(Kt+240)/qt:1,Yt=Math.max(1,Math.round(Ht*Jt)),Xt=Math.max(0,qt*Jt-Kt),Zt=Math.min(rt,Xt/2,Math.max(20,Y*.42)),Qt=Zt+Gt*Math.max(0,Xt-Zt*2),[$t,en]=(0,I.useState)(!1),tn=(e,t=!1)=>je?(Dt(e),Ot({path:e,isDirectory:t}),Pe?.([e]),!0):!1,nn=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),Dt(t),Ot({path:t,isDirectory:n}),It({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};(0,I.useEffect)(()=>(ve(`overview`,K?(e,t)=>It({x:e,y:t,target:K}):null),()=>ve(`overview`,null)),[K]);let rn=(e,t)=>p(e,t);(0,I.useEffect)(()=>{re().then(M,()=>M(null))},[Ge]),(0,I.useEffect)(()=>{pe(At)},[At]),(0,I.useEffect)(()=>{let e=zt.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,I.useEffect)(()=>{if(P&&!R){X({width:1920,height:1080});return}X(null);let e=Vt.current;e?.complete&&e.naturalWidth>0&&X({width:e.naturalWidth,height:e.naturalHeight})},[N,P,R]),(0,I.useEffect)(()=>{let e=Bt.current;if(!e)return;let t=()=>Ut(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[j?.overviewBanner]),(0,I.useEffect)(()=>{if(!V)return;let e=()=>H(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||H(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[V]),(0,I.useEffect)(()=>{if(!et)return;let e=()=>U(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[et]);let Z=ke(j,u,O),Q=Z.map(e=>e.id),an=(0,I.useRef)(null),on=e=>V?.kind===`place`&&V.id===e;(0,I.useEffect)(()=>{if(!x.available)return;let e=Z.filter(e=>e.kind===`folder`).map(e=>e.path??u).filter(e=>e.length>0);return x.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>x.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),u]),ae(an,oe??null,`section`,se??(()=>void 0),[o.length,n.length,r.length,b]);let sn=async(e,t)=>{let n={...j?.placeIcons};t?n[e]=t:delete n[e],H(null),await $({placeIcons:n}),h(await S())},cn=async(e,t)=>{let n={...j?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],Ct(null),await $({placeNames:n}),h(await S())},ln=e=>{Oe(e)&&(Tt(null),G({drive:e,label:e.label||`Local Disk`}))},un=async()=>{if(!xt)return;let{drive:e,label:t}=xt;G(null);let n=await te(e.name,t.trim());n.ok?(Tt(null),y?.()):Tt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},dn=j?.overviewColumns??w().overviewColumns,$=async e=>{if(!j)return;let t={...j,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[],overviewPanelCatalog:[...Fe(O)]};M(await ie(t)),_?.()},fn=async()=>{await $({overviewPanels:[...Ae(O)],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),h(await S()),Je(!1),q({})},pn=async()=>{let e=await ce([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=j?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},mn=async()=>{let e=B.trim();if(!j||!T(e))return;let t=j.overviewBanners??[];Qe(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},hn=()=>void $({overviewBanner:``}),gn=e=>void $({overviewBanners:(j?.overviewBanners??[]).filter(t=>t!==e),...j?.overviewBanner===e||j?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),_n=be({axis:`y`,min:120,max:900,value:Y,onChange:Rt,onCommit:e=>void $({overviewBannerHeight:e})}),vn=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},yn=(e,t)=>{let n={...j?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},bn=(e,t)=>void $({overviewViews:{...j?.overviewViews,[e]:t}}),xn=e=>{let t=j?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Sn=(e,t)=>q(n=>({...n,[e]:{...n[e]??de(),...t}})),Cn=e=>{q(t=>{let n={...t};return delete n[e],n})},wn=e=>{H(null);let t=t=>{let n={...t};return delete n[e],n},n=j?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(j?.overviewTitles),overviewViews:t(j?.overviewViews),overviewIcons:t(j?.overviewIcons),panelPlaces:t(j?.panelPlaces)}),Cn(e)},Tn=(e,t)=>{let n={...j?.overviewIcons};t?n[e]=t:delete n[e],H(null),$({overviewIcons:n})},En=async e=>{if(!j||!qe(e,O))return;if(e===`folder`){let e=await fe(u||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},Dn=async e=>{let t=await fe();if(!t)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...n.map(e=>e.path),t])]}),h(await S());return}let r=e.places??[];r.some(e=>E(e,t))||await $({panelPlaces:{...j?.panelPlaces,[e.id]:[...r,t]}})},On=async(e,t)=>{H(null),e.id===`quick`?(await $({quickAccess:n.filter(e=>!E(e.path,t)).map(e=>e.path)}),h(await S())):await $({panelPlaces:{...j?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!E(e,t))}})},kn=async(e,t,r)=>{if(E(t,r))return;let i=e.id===`quick`?n.map(e=>e.path):e.places??[],a=i.findIndex(e=>E(e,t)),o=i.findIndex(e=>E(e,r));if(a<0||o<0)return;let s=[...i],[c]=s.splice(a,1);s.splice(o,0,c),e.id===`quick`?(await $({quickAccess:s}),h(await S())):await $({panelPlaces:{...j?.panelPlaces,[e.id]:s}})},An={places:n,drives:r,recent:o,recentLimit:l,homePath:u,platform:O,historyVersion:d,visibilityVersion:b,settings:j,editing:A,readOnly:we,selectCards:je,selectedPath:Et,panelSizes:At,iconEditor:V,placeRename:St,driveRename:xt,pickCard:tn,openCardMenu:nn,save:$,onOpen:p,onSelectionChange:Pe,onPick:Te,onRecentCleared:g,onHistoryChanged:v,onPlacesChanged:h,setIconEditor:H,isPlaceIconOpen:on,setPlaceIcon:sn,setPlaceRename:Ct,renamePlaceName:cn,setDriveRename:G,startDriveRename:ln,applyDriveRename:un,addPlace:Dn,removePlace:On,placeDrop:(e,t)=>({draggable:A,onDragOver:e=>{A&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{A&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{A&&(n.preventDefault(),kn(e,n.dataTransfer.getData(`text/plain`),t))}})};return(0,L.jsx)(Me.Provider,{value:An,children:(0,L.jsxs)(it,{$flush:!!j?.overviewBanner,ref:zt,children:[!we&&(0,L.jsxs)(jt,{$overlay:!!j?.overviewBanner,children:[(0,L.jsx)(Mt,{role:`group`,title:k(`columns`),children:[1,2,3,4,5].map(e=>(0,L.jsx)(Nt,{$active:dn===e,onClick:()=>void $({overviewColumns:e}),title:Ce(k,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),A&&(0,L.jsxs)(We,{children:[(0,L.jsxs)(Ke,{onClick:()=>U(e=>!e),onPointerDown:e=>e.stopPropagation(),title:k(`add_a_panel`),type:`button`,children:[(0,L.jsx)(e,{size:12}),k(`add_panel`)]}),et&&(0,L.jsx)(De,{onPointerDown:e=>e.stopPropagation(),children:Ve(O).map(e=>(0,L.jsx)(Ee,{onClick:()=>{U(!1),En(e.kind)},type:`button`,children:k(e.addLabel??e.title)},e.kind))})]}),A&&(0,L.jsxs)(Ke,{onClick:()=>void fn(),title:k(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,L.jsx)(c,{size:12}),k(`restore_default_panels`)]}),Ft.available&&(0,L.jsx)(D,{onClick:e=>Ft.open(e.clientX,e.clientY),title:k(`selection_menu`),type:`button`,children:(0,L.jsx)(m,{size:14})}),(0,L.jsxs)(Ke,{onClick:()=>{Je(e=>!e),U(!1),H(null),Ct(null),G(null)},title:k(A?`done`:`edit`),type:`button`,children:[A?(0,L.jsx)(f,{size:13}):(0,L.jsx)(i,{size:13}),k(A?`done`:`edit`)]})]}),wt&&(0,L.jsx)(Pt,{children:wt}),j?.overviewBanner&&(0,L.jsxs)(at,{ref:Bt,style:{height:`${Y}px`,"--banner-image-width":`${Yt}px`,"--banner-image-shift":`${Qt}px`,"--banner-travel":`${Zt}px`,"--banner-overlap":`0px`},children:[(0,L.jsx)(ot,{children:R?(0,L.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&X({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:z??void 0}):(0,L.jsx)(`img`,{alt:``,onLoad:e=>{let t=P?1920:e.currentTarget.naturalWidth||1920,n=P?1080:e.currentTarget.naturalHeight||1080;X({width:t,height:n})},ref:Vt,src:z??void 0})}),A&&(0,L.jsx)(st,{onDoubleClick:()=>{Rt(null),$({overviewBannerHeight:220})},onPointerCancel:_n.onPointerCancel,onPointerDown:_n.onPointerDown,onPointerMove:_n.onPointerMove,onPointerUp:_n.onPointerUp,title:k(`drag_to_resize_double_click_to_reset`)})]}),(0,L.jsxs)(ct,{$offset:j?.overviewBanner?100:0,children:[A&&(0,L.jsxs)(lt,{children:[(0,L.jsxs)(ut,{children:[(0,L.jsx)(dt,{children:k(`banners`)}),j?.overviewBanner&&(0,L.jsxs)(Ke,{onClick:()=>en(!0),title:k(`adjust_framing`),type:`button`,children:[(0,L.jsx)(i,{size:12}),k(`adjust_framing`)]})]}),(0,L.jsxs)(ft,{children:[(0,L.jsx)(gt,{children:(0,L.jsx)(_t,{$active:!j?.overviewBanner,onClick:hn,title:k(`no_banner`),type:`button`,children:(0,L.jsxs)(bt,{children:[(0,L.jsx)(a,{size:16}),(0,L.jsx)(`span`,{children:k(`no_banner`)})]})})}),_e.map(e=>(0,L.jsx)(gt,{children:(0,L.jsx)(_t,{$active:j?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:`${k(e.concept)} · ${k(e.preset)}`,type:`button`,children:(0,L.jsx)(tt,{source:e.id,theme:t})})},e.id)),ge.map(e=>(0,L.jsx)(gt,{children:(0,L.jsxs)(_t,{$active:j?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:k(e.name),type:`button`,children:[(0,L.jsx)(tt,{poster:e.poster,source:e.id,theme:t}),(0,L.jsx)(yt,{children:(0,L.jsx)(s,{size:11})})]})},e.id)),(j?.overviewBanners??[]).map(e=>(0,L.jsxs)(gt,{children:[(0,L.jsx)(_t,{$active:j?.overviewBanner===e||j?.overviewBanner===`url:${e}`,onClick:()=>void $({overviewBanner:T(e)?`url:${e}`:e}),title:e,type:`button`,children:(0,L.jsx)(tt,{source:e,theme:t})}),(0,L.jsx)(vt,{onClick:()=>gn(e),title:k(`remove`),type:`button`,children:(0,L.jsx)(a,{size:10})})]},e)),(0,L.jsxs)(kt,{onClick:()=>void pn(),title:k(`add_banner`),type:`button`,children:[(0,L.jsx)(e,{size:18}),(0,L.jsx)(`span`,{children:k(`add_banner`)})]})]}),(0,L.jsxs)(pt,{children:[(0,L.jsx)(mt,{onChange:e=>Qe(e.target.value),onKeyDown:e=>{e.key===`Enter`&&mn()},placeholder:`https://…`,value:B}),(0,L.jsx)(ht,{disabled:!T(B),onClick:()=>void mn(),type:`button`,children:k(`add_url`)})]})]}),(0,L.jsx)(Ne,{ref:an,$columns:dn,children:Z.map(e=>(0,L.jsx)($e,{count:Q.length,index:Q.indexOf(e.id),onMove:t=>vn(e.id,t),onRemove:()=>wn(e.id),onRename:t=>yn(e.id,t),onSetIcon:t=>Tn(e.id,t),onSetSize:t=>Sn(e.id,t),onSetView:t=>bn(e.id,t),onTogglePin:()=>xn(e.id),panel:e},e.id))})]}),$t&&z&&(0,L.jsx)(nt,{height:Y,offset:Gt,onCancel:()=>en(!1),onSave:e=>{$({overviewBannerOffset:e}),en(!1)},source:z,video:R}),J&&(0,L.jsx)(Se,{directory:u,extraItems:J.extraItems,menu:{x:J.x,y:J.y,paths:[J.target.path]},onClose:()=>It(null),onCopy:(e,t)=>void xe(e,t),onAddToTray:Ie,onAddFavorite:Le,onRemoveFavorite:Re,favoritePaths:ze,onExtractArchive:Be,onOpenAsArchive:He,onAddToStartMenu:Ue,onOpen:rn,onOpenFile:e=>Te?Te(e):void ne(e),platform:O,shortcuts:ue(),target:J.target})]})})}export{et as n,q as t};