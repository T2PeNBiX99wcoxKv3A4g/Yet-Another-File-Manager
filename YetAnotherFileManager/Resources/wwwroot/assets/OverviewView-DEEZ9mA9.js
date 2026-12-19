import{At as e,Cn as t,Ct as n,Dn as r,Et as i,H as a,It as o,Kt as s,Mt as c,O as l,On as u,Ot as d,P as f,Tn as p,_t as m,c as h,f as g,gn as _,hn as ee,ht as v,st as y,wn as b,yn as x}from"./buttons-BdGfPVuI.js";import{D as S,Et as te,G as C,I as ne,X as re,j as ie,nt as ae}from"./ConfirmDialog-cjBG2nLB.js";import{t as oe}from"./textSearch-DvkZeKnF.js";import{l as se,n as ce}from"./atoms-CCyGdX2b.js";import{A as le,C as ue,L as de,S as fe,j as pe,w as me}from"./share-DyxJiyWY.js";import{a as he,i as ge,n as _e,r as ve}from"./concepts-CWJ2Eqdw.js";import{i as ye,o as be}from"./grouping-CUPgniLK.js";import{D as xe}from"./EntryTiles-BKAKa2E7.js";import{c as Se}from"./dialogs-CJW1jEY2.js";import{u as Ce}from"./ssh-BzAAbrnb.js";import{F as w,G as T,U as we}from"./scrollbars-rL5c0pEA.js";import{A as Te,C as Ee,D as De,E as Oe,F as ke,I as Ae,L as je,M as Me,N as Ne,O as Pe,P as Fe,R as Ie,S as Le,T as Re,b as ze,j as Be,k as Ve,n as He,r as Ue,t as We,v as Ge,w as E,x as Ke,y as qe}from"./glyph-DFTrPE-8.js";import{t as Je}from"./IconPicker-DkIVt-NN.js";import{a as D,i as O,n as Ye,o as k,r as Xe,t as A}from"./panelChrome-_VGCWini.js";import{o as j,s as M}from"./SelectMenu-D-xfhNRt.js";var N=u(p(),1),P=_();function Ze({iconSize:e,gridSize:t,onChange:r}){let i=ee(),[s,l]=(0,N.useState)(!1),u=(0,N.useRef)(null),d=fe();return se(u,()=>l(!1),{enabled:s,escape:!0}),(0,P.jsxs)(Qe,{ref:u,children:[(0,P.jsx)(F,{$active:s,onClick:()=>l(e=>!e),title:i(`view`),type:`button`,children:(0,P.jsx)(o,{size:12})}),s&&(0,P.jsxs)(O,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,P.jsxs)(Xe,{children:[(0,P.jsxs)(D,{children:[(0,P.jsx)(n,{size:12}),i(`view`)]}),(0,P.jsx)(Ye,{onClick:()=>l(!1),title:i(`close`),type:`button`,children:(0,P.jsx)(a,{size:10})})]}),(0,P.jsx)(A,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,P.jsxs)($e,{children:[(0,P.jsxs)(I,{children:[(0,P.jsxs)(L,{children:[(0,P.jsx)(v,{size:11}),i(`list_icon_size`),(0,P.jsxs)(et,{children:[e,`px`]})]}),(0,P.jsxs)(R,{children:[(0,P.jsx)(j,{$fill:M(e,16,48),"aria-label":i(`list_icon_size`),max:48,min:16,onChange:e=>r({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,P.jsx)(z,{"aria-label":i(`reset`),disabled:e===d.iconSize,onClick:()=>r({iconSize:d.iconSize}),title:i(`reset`),type:`button`,children:(0,P.jsx)(c,{size:11})})]})]}),(0,P.jsxs)(I,{children:[(0,P.jsxs)(L,{children:[(0,P.jsx)(y,{size:11}),i(`grid_size`),(0,P.jsxs)(et,{children:[t,`px`]})]}),(0,P.jsxs)(R,{children:[(0,P.jsx)(j,{$fill:M(t,100,260),"aria-label":i(`grid_size`),max:260,min:100,onChange:e=>r({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,P.jsx)(z,{"aria-label":i(`reset`),disabled:t===d.gridSize,onClick:()=>r({gridSize:d.gridSize}),title:i(`reset`),type:`button`,children:(0,P.jsx)(c,{size:11})})]})]})]})})]})]})}var Qe=t.div`
    position: relative;
    display: inline-flex;
`,F=t(k)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,$e=t.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${h}
`,I=t.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,L=t.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,et=t.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,R=t.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,z=t.button`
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
`;function tt({panel:e,index:t,count:n,onMove:r,onRename:i,onSetView:o,onTogglePin:s,onRemove:c,onSetIcon:u,onSetSize:f}){let p=ee(),{editing:m,panelSizes:h,iconEditor:g,setIconEditor:_}=Fe(),b=Ue(e.kind),x=b.overviewBody,S=b.overviewActions,te=h[e.id]??fe(),C=g?.kind===`panel`&&g.id===e.id;return(0,P.jsxs)(Te,{children:[(0,P.jsxs)(ze,{children:[(0,P.jsxs)(Le,{children:[(0,P.jsxs)(Ee,{children:[m?(0,P.jsx)(Re,{onClick:()=>_(C?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:p(`change_icon`),type:`button`,children:(0,P.jsx)(We,{panel:e,size:15})}):(0,P.jsx)(We,{panel:e,size:15}),C&&(0,P.jsx)(Je,{onPick:e=>u(e),value:e.icon})]}),m?(0,P.jsx)(Me,{defaultValue:e.title,onBlur:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,P.jsx)(Be,{children:p(e.title)})]}),(0,P.jsxs)(Ke,{children:[!m&&S&&(0,P.jsx)(S,{panel:e}),m&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(E,{$active:e.pinned,onClick:s,title:e.pinned?p(`unpin_from_the_sidebar`):p(`pin_to_the_sidebar`),type:`button`,children:(0,P.jsx)(d,{size:12})}),(0,P.jsx)(E,{$active:e.view===`list`,onClick:()=>o(`list`),title:p(`list`),type:`button`,children:(0,P.jsx)(v,{size:13})}),(0,P.jsx)(E,{$active:e.view===`grid`,onClick:()=>o(`grid`),title:p(`grid`),type:`button`,children:(0,P.jsx)(y,{size:13})}),b.resizable&&(0,P.jsx)(Ze,{gridSize:te.gridSize,iconSize:te.iconSize,onChange:f}),(0,P.jsx)(E,{disabled:t===0,onClick:()=>r(-1),title:p(`move_up`),type:`button`,children:(0,P.jsx)(l,{size:12})}),(0,P.jsx)(E,{disabled:t===n-1,onClick:()=>r(1),title:p(`move_down`),type:`button`,children:(0,P.jsx)(l,{size:12})}),(0,P.jsx)(E,{onClick:c,title:p(`remove_panel`),type:`button`,children:(0,P.jsx)(a,{size:12})})]})]})]}),b.selfFramed?(0,P.jsx)(x,{panel:e}):(0,P.jsx)(Ve,{children:(0,P.jsx)(x,{panel:e})})]})}var nt=r({OverviewView:()=>K});function rt({source:e,poster:t,theme:n}){let r=w(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=te(a,0,i?`.${i}`:``),s=t??ge(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,P.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,P.jsx)(`img`,{alt:``,src:s}):null}function it({source:e,video:t,height:n,offset:r,onCancel:i,onSave:o}){let s=ee(),c=(0,N.useRef)(null),l=(0,N.useRef)(!1),[u,d]=(0,N.useState)(null),[f,p]=(0,N.useState)(null),[m,h]=(0,N.useState)(0),g=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},_=f&&u?Math.min(f.height,n*(f.width/u.width)):0,v=Math.max(0,(f?.height??0)-_);(0,N.useEffect)(()=>{f&&u&&!l.current&&(l.current=!0,h(Math.min(v,Math.max(0,r*v))))},[f,u,v,r]),(0,N.useEffect)(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,N.useEffect)(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let y=xe({axis:`y`,min:0,max:v,value:m,onChange:h});return(0,P.jsx)(xt,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,P.jsxs)(W,{children:[(0,P.jsxs)(St,{children:[(0,P.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,P.jsx)(Ot,{onClick:i,title:s(`cancel`),type:`button`,children:(0,P.jsx)(a,{size:12})})]}),(0,P.jsx)(Ct,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,P.jsxs)(wt,{children:[t?(0,P.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,P.jsx)(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{c.current=e},src:e}),_>0&&(0,P.jsx)(Tt,{onPointerCancel:y.onPointerCancel,onPointerDown:y.onPointerDown,onPointerMove:y.onPointerMove,onPointerUp:y.onPointerUp,style:{height:_,top:m},children:(0,P.jsx)(Et,{})})]}),(0,P.jsxs)(Dt,{children:[(0,P.jsx)(G,{onClick:i,type:`button`,children:s(`cancel`)}),(0,P.jsx)(G,{$primary:!0,onClick:()=>o(v>0?m/v:r),type:`button`,children:s(`save`)})]})]})})}var B=150,at=120,V=200,ot=t.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,st=t.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,ct=t.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(100% + ${V}px);
    overflow: hidden;
    pointer-events: none;
    /* Opaque for the whole frame, then a long fade over the extra strip. The stops use the frame
       height, not a percentage, so a tall banner never fades inside its own picture. */
    -webkit-mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${V}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(V*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(V*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(V*.18)}px),
    transparent 100%);
    mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${V}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(V*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(V*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(V*.18)}px),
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
`,lt=t.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${B}px);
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
`,ut=t.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,dt=t.section`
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
`,ft=t.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,pt=t.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,mt=t.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,ht=t.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,gt=t.input`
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
`,_t=t.button`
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
`,H=t.div`
    position: relative;
    width: 132px;
    height: 72px;
`,U=t.button`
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
`,W=t.div`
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
`,G=t.button`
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
`,Pt=t(ce)`
    margin-bottom: 12px;
`;function K({theme:t,places:n,drives:r,recent:o,recentLimit:l,homePath:u,historyVersion:d,onOpen:p,onPlacesChanged:h,onRecentCleared:g,onLayoutChanged:_,onHistoryChanged:v,onDrivesChanged:y,visibilityVersion:b=0,find:se,onSearchMatches:ce,readOnly:Te=!1,onPick:Ee,selectCards:Me=!1,onSelectionChange:Fe,onAddToTray:Le,onAddFavorite:Re,onRemoveFavorite:ze,favoritePaths:Be,onExtractArchive:Ve,onOpenAsArchive:Ue,onAddToStartMenu:We,settingsVersion:Ke=0,platform:Je}){let D=ee(),[O,Ye]=(0,N.useState)(!1),[k,Xe]=(0,N.useState)(null),A=k?.overviewBanner??null,j=A?.startsWith(`builtin:`)??!1,M=A?.startsWith(`url:`)?A.slice(4):w(A)?A:null,Ze=j||M?``:A??``,Qe=j?``:M?M.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:Ze.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,F=j?he(A):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(Qe),$e=te(Ze.length>0?Ze:null,0,Qe?`.${Qe}`:``),I=A?ge(A,t)??M??$e:null,[L,et]=(0,N.useState)(``),[R,z]=(0,N.useState)(null),[nt,B]=(0,N.useState)(!1),[xt,W]=(0,N.useState)(null),[St,Ct]=(0,N.useState)(null),[wt,Tt]=(0,N.useState)(null),[Et,Dt]=(0,N.useState)(null),[G,Ot]=(0,N.useState)(null),[At,K]=(0,N.useState)(ue),Ft=be(`overview`),[q,It]=(0,N.useState)(null),[Lt,Rt]=(0,N.useState)(null),zt=(0,N.useRef)(null),Bt=(0,N.useRef)(null),Vt=(0,N.useRef)(null),J=Lt??k?.overviewBannerHeight??C().overviewBannerHeight,[Ht,Ut]=(0,N.useState)(0),[Wt,Y]=(0,N.useState)(null),Gt=Math.min(1,Math.max(0,k?.overviewBannerOffset??C().overviewBannerOffset)),Kt=J+V,qt=Wt&&Ht>0?Wt.height*(Ht/Wt.width):Kt,Jt=qt>0&&qt<Kt+240?(Kt+240)/qt:1,Yt=Math.max(1,Math.round(Ht*Jt)),Xt=Math.max(0,qt*Jt-Kt),Zt=Math.min(at,Xt/2,Math.max(20,J*.42)),Qt=Zt+Gt*Math.max(0,Xt-Zt*2),[$t,en]=(0,N.useState)(!1),tn=(e,t=!1)=>Me?(Dt(e),Ot({path:e,isDirectory:t}),Fe?.([e]),!0):!1,nn=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),Dt(t),Ot({path:t,isDirectory:n}),It({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};(0,N.useEffect)(()=>(ye(`overview`,G?(e,t)=>It({x:e,y:t,target:G}):null),()=>ye(`overview`,null)),[G]);let rn=(e,t)=>p(e,t);(0,N.useEffect)(()=>{re().then(Xe,()=>Xe(null))},[Ke]),(0,N.useEffect)(()=>{me(At)},[At]),(0,N.useEffect)(()=>{let e=zt.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,N.useEffect)(()=>{if(j&&!F){Y({width:1920,height:1080});return}Y(null);let e=Vt.current;e?.complete&&e.naturalWidth>0&&Y({width:e.naturalWidth,height:e.naturalHeight})},[A,j,F]),(0,N.useEffect)(()=>{let e=Bt.current;if(!e)return;let t=()=>Ut(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[k?.overviewBanner]),(0,N.useEffect)(()=>{if(!R)return;let e=()=>z(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||z(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[R]),(0,N.useEffect)(()=>{if(!nt)return;let e=()=>B(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[nt]);let X=Ae(k,u),Z=X.map(e=>e.id),an=(0,N.useRef)(null),on=e=>R?.kind===`place`&&R.id===e;(0,N.useEffect)(()=>{if(!x.available)return;let e=X.filter(e=>e.kind===`folder`).map(e=>e.path??u).filter(e=>e.length>0);return x.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>x.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[X.map(e=>e.path??e.id).join(`|`),u]),oe(an,se??null,`section`,ce??(()=>void 0),[o.length,n.length,r.length,b]);let sn=async(e,t)=>{let n={...k?.placeIcons};t?n[e]=t:delete n[e],z(null),await Q({placeIcons:n}),h(await S())},cn=async(e,t)=>{let n={...k?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],Ct(null),await Q({placeNames:n}),h(await S())},ln=e=>{ke(e)&&(Tt(null),W({drive:e,label:e.label||`Local Disk`}))},un=async()=>{if(!xt)return;let{drive:e,label:t}=xt;W(null);let n=await ne(e.name,t.trim());n.ok?(Tt(null),y?.()):Tt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},dn=k?.overviewColumns??C().overviewColumns,Q=async e=>{if(!k)return;let t={...k,...e,overviewPanels:e.overviewPanels??Z,overviewHidden:[],overviewPanelCatalog:[...Ie]};Xe(await ae(t)),_?.()},fn=async()=>{await Q({overviewPanels:[...je],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),h(await S()),Ye(!1),K({})},pn=async()=>{let e=await le([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=k?.overviewBanners??[];await Q({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},mn=async()=>{let e=L.trim();if(!k||!w(e))return;let t=k.overviewBanners??[];et(``),await Q({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},hn=()=>void Q({overviewBanner:``}),gn=e=>void Q({overviewBanners:(k?.overviewBanners??[]).filter(t=>t!==e),...k?.overviewBanner===e||k?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),$=xe({axis:`y`,min:120,max:900,value:J,onChange:Rt,onCommit:e=>void Q({overviewBannerHeight:e})}),_n=(e,t)=>{let n=Z.indexOf(e),r=n+t;if(n<0||r<0||r>=Z.length)return;let i=[...Z];[i[n],i[r]]=[i[r],i[n]],Q({overviewPanels:i})},vn=(e,t)=>{let n={...k?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],Q({overviewTitles:n})},yn=(e,t)=>void Q({overviewViews:{...k?.overviewViews,[e]:t}}),bn=e=>{let t=k?.overviewPinned??X.filter(e=>e.pinned).map(e=>e.id);Q({overviewPinned:X.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},xn=(e,t)=>K(n=>({...n,[e]:{...n[e]??fe(),...t}})),Sn=e=>{K(t=>{let n={...t};return delete n[e],n})},Cn=e=>{z(null);let t=t=>{let n={...t};return delete n[e],n},n=k?.overviewPinned??X.filter(e=>e.pinned).map(e=>e.id);Q({overviewPanels:Z.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(k?.overviewTitles),overviewViews:t(k?.overviewViews),overviewIcons:t(k?.overviewIcons),panelPlaces:t(k?.panelPlaces)}),Sn(e)},wn=(e,t)=>{let n={...k?.overviewIcons};t?n[e]=t:delete n[e],z(null),Q({overviewIcons:n})},Tn=async e=>{if(!k)return;if(e===`folder`){let e=await pe(u||void 0);if(!e)return;let t=`folder:${e}`;Z.includes(t)||await Q({overviewPanels:[...Z,t]});return}if(e===`quick`){let e=2;for(;Z.includes(`quick:${e}`);)e+=1;await Q({overviewPanels:[...Z,`quick:${e}`]});return}let t=e;for(let n=2;Z.includes(t);n+=1)t=`${e}:${n}`;await Q({overviewPanels:[...Z,t]})},En=async e=>{let t=await pe();if(!t)return;if(e.id===`quick`){await Q({quickAccess:[...new Set([...n.map(e=>e.path),t])]}),h(await S());return}let r=e.places??[];r.some(e=>T(e,t))||await Q({panelPlaces:{...k?.panelPlaces,[e.id]:[...r,t]}})},Dn=async(e,t)=>{z(null),e.id===`quick`?(await Q({quickAccess:n.filter(e=>!T(e.path,t)).map(e=>e.path)}),h(await S())):await Q({panelPlaces:{...k?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!T(e,t))}})},On=async(e,t,r)=>{if(T(t,r))return;let i=e.id===`quick`?n.map(e=>e.path):e.places??[],a=i.findIndex(e=>T(e,t)),o=i.findIndex(e=>T(e,r));if(a<0||o<0)return;let s=[...i],[c]=s.splice(a,1);s.splice(o,0,c),e.id===`quick`?(await Q({quickAccess:s}),h(await S())):await Q({panelPlaces:{...k?.panelPlaces,[e.id]:s}})},kn={places:n,drives:r,recent:o,recentLimit:l,homePath:u,platform:Je,historyVersion:d,visibilityVersion:b,settings:k,editing:O,readOnly:Te,selectCards:Me,selectedPath:Et,panelSizes:At,iconEditor:R,placeRename:St,driveRename:xt,pickCard:tn,openCardMenu:nn,save:Q,onOpen:p,onSelectionChange:Fe,onPick:Ee,onRecentCleared:g,onHistoryChanged:v,onPlacesChanged:h,setIconEditor:z,isPlaceIconOpen:on,setPlaceIcon:sn,setPlaceRename:Ct,renamePlaceName:cn,setDriveRename:W,startDriveRename:ln,applyDriveRename:un,addPlace:En,removePlace:Dn,placeDrop:(e,t)=>({draggable:O,onDragOver:e=>{O&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{O&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{O&&(n.preventDefault(),On(e,n.dataTransfer.getData(`text/plain`),t))}})};return(0,P.jsx)(Ne.Provider,{value:kn,children:(0,P.jsxs)(ot,{$flush:!!k?.overviewBanner,ref:zt,children:[!Te&&(0,P.jsxs)(jt,{$overlay:!!k?.overviewBanner,children:[(0,P.jsx)(Mt,{role:`group`,title:D(`columns`),children:[1,2,3,4,5].map(e=>(0,P.jsx)(Nt,{$active:dn===e,onClick:()=>void Q({overviewColumns:e}),title:we(D,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),O&&(0,P.jsxs)(Ge,{children:[(0,P.jsxs)(qe,{onClick:()=>B(e=>!e),onPointerDown:e=>e.stopPropagation(),title:D(`add_a_panel`),type:`button`,children:[(0,P.jsx)(e,{size:12}),D(`add_panel`)]}),nt&&(0,P.jsx)(Oe,{onPointerDown:e=>e.stopPropagation(),children:He.map(e=>(0,P.jsx)(De,{onClick:()=>{B(!1),Tn(e.kind)},type:`button`,children:D(e.addLabel??e.title)},e.kind))})]}),O&&(0,P.jsxs)(qe,{onClick:()=>void fn(),title:D(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,P.jsx)(c,{size:12}),D(`restore_default_panels`)]}),Ft.available&&(0,P.jsx)(E,{onClick:e=>Ft.open(e.clientX,e.clientY),title:D(`selection_menu`),type:`button`,children:(0,P.jsx)(m,{size:14})}),(0,P.jsxs)(qe,{onClick:()=>{Ye(e=>!e),B(!1),z(null),Ct(null),W(null)},title:D(O?`done`:`edit`),type:`button`,children:[O?(0,P.jsx)(f,{size:13}):(0,P.jsx)(i,{size:13}),D(O?`done`:`edit`)]})]}),wt&&(0,P.jsx)(Pt,{children:wt}),k?.overviewBanner&&(0,P.jsxs)(st,{ref:Bt,style:{height:`${J}px`,"--banner-image-width":`${Yt}px`,"--banner-image-shift":`${Qt}px`,"--banner-travel":`${Zt}px`,"--banner-overlap":`0px`},children:[(0,P.jsx)(ct,{children:F?(0,P.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&Y({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:I??void 0}):(0,P.jsx)(`img`,{alt:``,onLoad:e=>{let t=j?1920:e.currentTarget.naturalWidth||1920,n=j?1080:e.currentTarget.naturalHeight||1080;Y({width:t,height:n})},ref:Vt,src:I??void 0})}),O&&(0,P.jsx)(lt,{onDoubleClick:()=>{Rt(null),Q({overviewBannerHeight:220})},onPointerCancel:$.onPointerCancel,onPointerDown:$.onPointerDown,onPointerMove:$.onPointerMove,onPointerUp:$.onPointerUp,title:D(`drag_to_resize_double_click_to_reset`)})]}),(0,P.jsxs)(ut,{$offset:k?.overviewBanner?100:0,children:[O&&(0,P.jsxs)(dt,{children:[(0,P.jsxs)(ft,{children:[(0,P.jsx)(pt,{children:D(`banners`)}),k?.overviewBanner&&(0,P.jsxs)(qe,{onClick:()=>en(!0),title:D(`adjust_framing`),type:`button`,children:[(0,P.jsx)(i,{size:12}),D(`adjust_framing`)]})]}),(0,P.jsxs)(mt,{children:[(0,P.jsx)(H,{children:(0,P.jsx)(U,{$active:!k?.overviewBanner,onClick:hn,title:D(`no_banner`),type:`button`,children:(0,P.jsxs)(bt,{children:[(0,P.jsx)(a,{size:16}),(0,P.jsx)(`span`,{children:D(`no_banner`)})]})})}),ve.map(e=>(0,P.jsx)(H,{children:(0,P.jsx)(U,{$active:k?.overviewBanner===e.id,onClick:()=>void Q({overviewBanner:e.id}),title:`${D(e.concept)} · ${D(e.preset)}`,type:`button`,children:(0,P.jsx)(rt,{source:e.id,theme:t})})},e.id)),_e.map(e=>(0,P.jsx)(H,{children:(0,P.jsxs)(U,{$active:k?.overviewBanner===e.id,onClick:()=>void Q({overviewBanner:e.id}),title:D(e.name),type:`button`,children:[(0,P.jsx)(rt,{poster:e.poster,source:e.id,theme:t}),(0,P.jsx)(yt,{children:(0,P.jsx)(s,{size:11})})]})},e.id)),(k?.overviewBanners??[]).map(e=>(0,P.jsxs)(H,{children:[(0,P.jsx)(U,{$active:k?.overviewBanner===e||k?.overviewBanner===`url:${e}`,onClick:()=>void Q({overviewBanner:w(e)?`url:${e}`:e}),title:e,type:`button`,children:(0,P.jsx)(rt,{source:e,theme:t})}),(0,P.jsx)(vt,{onClick:()=>gn(e),title:D(`remove`),type:`button`,children:(0,P.jsx)(a,{size:10})})]},e)),(0,P.jsxs)(kt,{onClick:()=>void pn(),title:D(`add_banner`),type:`button`,children:[(0,P.jsx)(e,{size:18}),(0,P.jsx)(`span`,{children:D(`add_banner`)})]})]}),(0,P.jsxs)(ht,{children:[(0,P.jsx)(gt,{onChange:e=>et(e.target.value),onKeyDown:e=>{e.key===`Enter`&&mn()},placeholder:`https://…`,value:L}),(0,P.jsx)(_t,{disabled:!w(L),onClick:()=>void mn(),type:`button`,children:D(`add_url`)})]})]}),(0,P.jsx)(Pe,{ref:an,$columns:dn,children:X.map(e=>(0,P.jsx)(tt,{count:Z.length,index:Z.indexOf(e.id),onMove:t=>_n(e.id,t),onRemove:()=>Cn(e.id),onRename:t=>vn(e.id,t),onSetIcon:t=>wn(e.id,t),onSetSize:t=>xn(e.id,t),onSetView:t=>yn(e.id,t),onTogglePin:()=>bn(e.id),panel:e},e.id))})]}),$t&&I&&(0,P.jsx)(it,{height:J,offset:Gt,onCancel:()=>en(!1),onSave:e=>{Q({overviewBannerOffset:e}),en(!1)},source:I,video:F}),q&&(0,P.jsx)(Ce,{directory:u,extraItems:q.extraItems,menu:{x:q.x,y:q.y,paths:[q.target.path]},onClose:()=>It(null),onCopy:(e,t)=>void Se(e,t),onAddToTray:Le,onAddFavorite:Re,onRemoveFavorite:ze,favoritePaths:Be,onExtractArchive:Ve,onOpenAsArchive:Ue,onAddToStartMenu:We,onOpen:rn,onOpenFile:e=>Ee?Ee(e):void ie(e),platform:Je,shortcuts:de(),target:q.target})]})})}export{nt as n,K as t};