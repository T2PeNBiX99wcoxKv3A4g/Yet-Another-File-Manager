import{Ct as e,D as t,F as n,Tt as r,_n as i,a,bn as o,cn as s,ct as c,et as l,fn as u,gn as d,gt as f,kt as p,ln as m,t as h,ut as ee,vn as g,x as _,xn as v,xt as y,yt as b,zt as te}from"./panel-wmJ-hguL.js";import{J as ne,P as re,T as x,U as ie,et as ae,k as oe,wt as se}from"./files-BBD92-pH.js";import{t as ce}from"./textSearch-Dp3Cm6PX.js";import{l as le,n as ue}from"./atoms-zroWfsm5.js";import{A as de,C as fe,L as pe,S as me,j as he,w as ge}from"./share-CxK_q_XJ.js";import{a as _e,i as ve,n as ye,r as be}from"./concepts-CWJ2Eqdw.js";import{i as xe,o as Se}from"./grouping-B1LkZptj.js";import{D as Ce}from"./EntryTiles-9JYsaVcZ.js";import{c as we}from"./dialogs-tDyELU2i.js";import{r as Te}from"./PathIcon-Cw5v0FFl.js";import{L as Ee,k as S,z as C}from"./theme-Dlkk17CH.js";import{A as De,C as Oe,D as ke,E as Ae,F as je,I as Me,L as Ne,M as Pe,N as Fe,O as Ie,P as Le,R as Re,S as ze,T as Be,b as Ve,j as He,k as Ue,n as We,r as Ge,t as Ke,v as qe,w,x as Je,y as T}from"./glyph-d9wZBVAW.js";import{t as Ye}from"./IconPicker-DIkBOPQp.js";import{a as E,i as D,n as Xe,o as O,r as Ze,t as k}from"./panelChrome-B6GzF41y.js";import{a as A,o as j}from"./inputs-CB3q01qa.js";var M=v(g(),1),N=m();function P({iconSize:e,gridSize:t,onChange:i}){let a=s(),[o,u]=(0,M.useState)(!1),d=(0,M.useRef)(null),m=me();return le(d,()=>u(!1),{enabled:o,escape:!0}),(0,N.jsxs)(F,{ref:d,children:[(0,N.jsx)(I,{$active:o,onClick:()=>u(e=>!e),title:a(`view`),type:`button`,children:(0,N.jsx)(p,{size:12})}),o&&(0,N.jsxs)(D,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,N.jsxs)(Ze,{children:[(0,N.jsxs)(E,{children:[(0,N.jsx)(f,{size:12}),a(`view`)]}),(0,N.jsx)(Xe,{onClick:()=>u(!1),title:a(`close`),type:`button`,children:(0,N.jsx)(n,{size:10})})]}),(0,N.jsx)(k,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,N.jsxs)(Qe,{children:[(0,N.jsxs)(L,{children:[(0,N.jsxs)(R,{children:[(0,N.jsx)(c,{size:11}),a(`list_icon_size`),(0,N.jsxs)(z,{children:[e,`px`]})]}),(0,N.jsxs)(B,{children:[(0,N.jsx)(A,{$fill:j(e,16,48),"aria-label":a(`list_icon_size`),max:48,min:16,onChange:e=>i({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,N.jsx)(V,{"aria-label":a(`reset`),disabled:e===m.iconSize,onClick:()=>i({iconSize:m.iconSize}),title:a(`reset`),type:`button`,children:(0,N.jsx)(r,{size:11})})]})]}),(0,N.jsxs)(L,{children:[(0,N.jsxs)(R,{children:[(0,N.jsx)(l,{size:11}),a(`grid_size`),(0,N.jsxs)(z,{children:[t,`px`]})]}),(0,N.jsxs)(B,{children:[(0,N.jsx)(A,{$fill:j(t,100,260),"aria-label":a(`grid_size`),max:260,min:100,onChange:e=>i({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,N.jsx)(V,{"aria-label":a(`reset`),disabled:t===m.gridSize,onClick:()=>i({gridSize:m.gridSize}),title:a(`reset`),type:`button`,children:(0,N.jsx)(r,{size:11})})]})]})]})})]})]})}var F=d.div`
    position: relative;
    display: inline-flex;
`,I=d(O)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,Qe=d.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${h}
`,L=d.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,R=d.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,z=d.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,B=d.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,V=d.button`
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
`;function $e({panel:e,index:t,count:r,onMove:i,onRename:a,onSetView:o,onTogglePin:u,onRemove:d,onSetIcon:f,onSetSize:p}){let m=s(),{editing:h,panelSizes:ee,iconEditor:g,setIconEditor:v}=Le(),b=Ge(e.kind),te=b.overviewBody,ne=b.overviewActions,re=ee[e.id]??me(),x=g?.kind===`panel`&&g.id===e.id;return(0,N.jsxs)(De,{children:[(0,N.jsxs)(Ve,{children:[(0,N.jsxs)(ze,{children:[(0,N.jsxs)(Oe,{children:[h?(0,N.jsx)(Be,{onClick:()=>v(x?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:m(`change_icon`),type:`button`,children:(0,N.jsx)(Ke,{panel:e,size:15})}):(0,N.jsx)(Ke,{panel:e,size:15}),x&&(0,N.jsx)(Ye,{onPick:e=>f(e),value:e.icon})]}),h?(0,N.jsx)(Pe,{defaultValue:e.title,onBlur:e=>a(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,N.jsx)(He,{children:m(e.title)})]}),(0,N.jsxs)(Je,{children:[!h&&ne&&(0,N.jsx)(ne,{panel:e}),h&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(w,{$active:e.pinned,onClick:u,title:e.pinned?m(`unpin_from_the_sidebar`):m(`pin_to_the_sidebar`),type:`button`,children:(0,N.jsx)(y,{size:12})}),(0,N.jsx)(w,{$active:e.view===`list`,onClick:()=>o(`list`),title:m(`list`),type:`button`,children:(0,N.jsx)(c,{size:13})}),(0,N.jsx)(w,{$active:e.view===`grid`,onClick:()=>o(`grid`),title:m(`grid`),type:`button`,children:(0,N.jsx)(l,{size:13})}),b.resizable&&(0,N.jsx)(P,{gridSize:re.gridSize,iconSize:re.iconSize,onChange:p}),(0,N.jsx)(w,{disabled:t===0,onClick:()=>i(-1),title:m(`move_up`),type:`button`,children:(0,N.jsx)(_,{size:12})}),(0,N.jsx)(w,{disabled:t===r-1,onClick:()=>i(1),title:m(`move_down`),type:`button`,children:(0,N.jsx)(_,{size:12})}),(0,N.jsx)(w,{onClick:d,title:m(`remove_panel`),type:`button`,children:(0,N.jsx)(n,{size:12})})]})]})]}),b.selfFramed?(0,N.jsx)(te,{panel:e}):(0,N.jsx)(Ue,{children:(0,N.jsx)(te,{panel:e})})]})}var et=o({OverviewView:()=>K});function tt({source:e,poster:t,theme:n}){let r=S(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=se(a,0,i?`.${i}`:``),s=t??ve(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,N.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,N.jsx)(`img`,{alt:``,src:s}):null}function nt({source:e,video:t,height:r,offset:i,onCancel:a,onSave:o}){let c=s(),l=(0,M.useRef)(null),u=(0,M.useRef)(!1),[d,f]=(0,M.useState)(null),[p,m]=(0,M.useState)(null),[h,ee]=(0,M.useState)(0),g=()=>{let t=l.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?f({width:1920,height:1080}):n>0&&r>0&&f({width:n,height:r}),i.width>0&&i.height>0&&m({width:i.width,height:i.height})},_=p&&d?Math.min(p.height,r*(p.width/d.width)):0,v=Math.max(0,(p?.height??0)-_);(0,M.useEffect)(()=>{p&&d&&!u.current&&(u.current=!0,ee(Math.min(v,Math.max(0,i*v))))},[p,d,v,i]),(0,M.useEffect)(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,M.useEffect)(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let y=Ce({axis:`y`,min:0,max:v,value:h,onChange:ee});return(0,N.jsx)(xt,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,N.jsxs)(W,{children:[(0,N.jsxs)(St,{children:[(0,N.jsx)(`span`,{children:c(`adjust_banner_framing`)}),(0,N.jsx)(Ot,{onClick:a,title:c(`cancel`),type:`button`,children:(0,N.jsx)(n,{size:12})})]}),(0,N.jsx)(Ct,{children:c(`drag_the_frame_to_choose_the_visible_part`)}),(0,N.jsxs)(wt,{children:[t?(0,N.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{l.current=e},src:e}):(0,N.jsx)(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{l.current=e},src:e}),_>0&&(0,N.jsx)(Tt,{onPointerCancel:y.onPointerCancel,onPointerDown:y.onPointerDown,onPointerMove:y.onPointerMove,onPointerUp:y.onPointerUp,style:{height:_,top:h},children:(0,N.jsx)(Et,{})})]}),(0,N.jsxs)(Dt,{children:[(0,N.jsx)(G,{onClick:a,type:`button`,children:c(`cancel`)}),(0,N.jsx)(G,{$primary:!0,onClick:()=>o(v>0?h/v:i),type:`button`,children:c(`save`)})]})]})})}var H=150,rt=120,U=200,it=d.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,at=d.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,ot=d.div`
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
`,st=d.div`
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
`,ct=d.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,lt=d.section`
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
`,ut=d.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,dt=d.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,ft=d.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,pt=d.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,mt=d.input`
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
`,ht=d.button`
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
`,gt=d.div`
    position: relative;
    width: 132px;
    height: 72px;
`,_t=d.button`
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
`,vt=d.button`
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
`,yt=d.span`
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
`,bt=d.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,xt=d.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,W=d.div`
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
`,St=d.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,Ct=d.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,wt=d.div`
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
`,Tt=d.div`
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
`,Et=d.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,Dt=d.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,G=d.button`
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
`,Ot=d.button`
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
`,kt=d.button`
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
`,At=68,jt=d.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?i`
            position: absolute;
            z-index: 10;
            top: ${At}px;
            right: 18px;
            padding: 4px;
            ${a}
        `:`padding-bottom: 14px;`}
`,Mt=d.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Nt=d.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,Pt=d(ue)`
    margin-bottom: 12px;
`;function K({theme:i,places:a,drives:o,recent:c,recentLimit:l,homePath:d,historyVersion:f,onOpen:p,onPlacesChanged:m,onRecentCleared:h,onLayoutChanged:g,onHistoryChanged:_,onDrivesChanged:v,visibilityVersion:y=0,find:le,onSearchMatches:ue,readOnly:De=!1,onPick:Oe,selectCards:Pe=!1,onSelectionChange:Le,onAddToTray:ze,onAddFavorite:Be,onRemoveFavorite:Ve,favoritePaths:He,onExtractArchive:Ue,onOpenAsArchive:Ge,onAddToStartMenu:Ke,settingsVersion:Je=0,platform:Ye}){let E=s(),[D,Xe]=(0,M.useState)(!1),[O,Ze]=(0,M.useState)(null),k=O?.overviewBanner??null,A=k?.startsWith(`builtin:`)??!1,j=k?.startsWith(`url:`)?k.slice(4):S(k)?k:null,P=A||j?``:k??``,F=A?``:j?j.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:P.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,I=A?_e(k):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(F),Qe=se(P.length>0?P:null,0,F?`.${F}`:``),L=k?ve(k,i)??j??Qe:null,[R,z]=(0,M.useState)(``),[B,V]=(0,M.useState)(null),[et,H]=(0,M.useState)(!1),[xt,W]=(0,M.useState)(null),[St,Ct]=(0,M.useState)(null),[wt,Tt]=(0,M.useState)(null),[Et,Dt]=(0,M.useState)(null),[G,Ot]=(0,M.useState)(null),[At,K]=(0,M.useState)(fe),Ft=Se(`overview`),[q,It]=(0,M.useState)(null),[Lt,Rt]=(0,M.useState)(null),zt=(0,M.useRef)(null),Bt=(0,M.useRef)(null),Vt=(0,M.useRef)(null),J=Lt??O?.overviewBannerHeight??ie().overviewBannerHeight,[Ht,Ut]=(0,M.useState)(0),[Wt,Y]=(0,M.useState)(null),Gt=Math.min(1,Math.max(0,O?.overviewBannerOffset??ie().overviewBannerOffset)),Kt=J+U,qt=Wt&&Ht>0?Wt.height*(Ht/Wt.width):Kt,Jt=qt>0&&qt<Kt+240?(Kt+240)/qt:1,Yt=Math.max(1,Math.round(Ht*Jt)),Xt=Math.max(0,qt*Jt-Kt),Zt=Math.min(rt,Xt/2,Math.max(20,J*.42)),Qt=Zt+Gt*Math.max(0,Xt-Zt*2),[$t,en]=(0,M.useState)(!1),tn=(e,t=!1)=>Pe?(Dt(e),Ot({path:e,isDirectory:t}),Le?.([e]),!0):!1,nn=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),Dt(t),Ot({path:t,isDirectory:n}),It({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};(0,M.useEffect)(()=>(xe(`overview`,G?(e,t)=>It({x:e,y:t,target:G}):null),()=>xe(`overview`,null)),[G]);let rn=(e,t)=>p(e,t);(0,M.useEffect)(()=>{ne().then(Ze,()=>Ze(null))},[Je]),(0,M.useEffect)(()=>{ge(At)},[At]),(0,M.useEffect)(()=>{let e=zt.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,M.useEffect)(()=>{if(A&&!I){Y({width:1920,height:1080});return}Y(null);let e=Vt.current;e?.complete&&e.naturalWidth>0&&Y({width:e.naturalWidth,height:e.naturalHeight})},[k,A,I]),(0,M.useEffect)(()=>{let e=Bt.current;if(!e)return;let t=()=>Ut(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[O?.overviewBanner]),(0,M.useEffect)(()=>{if(!B)return;let e=()=>V(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||V(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[B]),(0,M.useEffect)(()=>{if(!et)return;let e=()=>H(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[et]);let X=Me(O,d),Z=X.map(e=>e.id),an=(0,M.useRef)(null),on=e=>B?.kind===`place`&&B.id===e;(0,M.useEffect)(()=>{if(!u.available)return;let e=X.filter(e=>e.kind===`folder`).map(e=>e.path??d).filter(e=>e.length>0);return u.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>u.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[X.map(e=>e.path??e.id).join(`|`),d]),ce(an,le??null,`section`,ue??(()=>void 0),[c.length,a.length,o.length,y]);let sn=async(e,t)=>{let n={...O?.placeIcons};t?n[e]=t:delete n[e],V(null),await Q({placeIcons:n}),m(await x())},cn=async(e,t)=>{let n={...O?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],Ct(null),await Q({placeNames:n}),m(await x())},ln=e=>{je(e)&&(Tt(null),W({drive:e,label:e.label||`Local Disk`}))},un=async()=>{if(!xt)return;let{drive:e,label:t}=xt;W(null);let n=await re(e.name,t.trim());n.ok?(Tt(null),v?.()):Tt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},dn=O?.overviewColumns??ie().overviewColumns,Q=async e=>{if(!O)return;let t={...O,...e,overviewPanels:e.overviewPanels??Z,overviewHidden:[],overviewPanelCatalog:[...Re]};Ze(await ae(t)),g?.()},fn=async()=>{await Q({overviewPanels:[...Ne],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),m(await x()),Xe(!1),K({})},pn=async()=>{let e=await de([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=O?.overviewBanners??[];await Q({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},mn=async()=>{let e=R.trim();if(!O||!S(e))return;let t=O.overviewBanners??[];z(``),await Q({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},hn=()=>void Q({overviewBanner:``}),gn=e=>void Q({overviewBanners:(O?.overviewBanners??[]).filter(t=>t!==e),...O?.overviewBanner===e||O?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),$=Ce({axis:`y`,min:120,max:900,value:J,onChange:Rt,onCommit:e=>void Q({overviewBannerHeight:e})}),_n=(e,t)=>{let n=Z.indexOf(e),r=n+t;if(n<0||r<0||r>=Z.length)return;let i=[...Z];[i[n],i[r]]=[i[r],i[n]],Q({overviewPanels:i})},vn=(e,t)=>{let n={...O?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],Q({overviewTitles:n})},yn=(e,t)=>void Q({overviewViews:{...O?.overviewViews,[e]:t}}),bn=e=>{let t=O?.overviewPinned??X.filter(e=>e.pinned).map(e=>e.id);Q({overviewPinned:X.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},xn=(e,t)=>K(n=>({...n,[e]:{...n[e]??me(),...t}})),Sn=e=>{K(t=>{let n={...t};return delete n[e],n})},Cn=e=>{V(null);let t=t=>{let n={...t};return delete n[e],n},n=O?.overviewPinned??X.filter(e=>e.pinned).map(e=>e.id);Q({overviewPanels:Z.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(O?.overviewTitles),overviewViews:t(O?.overviewViews),overviewIcons:t(O?.overviewIcons),panelPlaces:t(O?.panelPlaces)}),Sn(e)},wn=(e,t)=>{let n={...O?.overviewIcons};t?n[e]=t:delete n[e],V(null),Q({overviewIcons:n})},Tn=async e=>{if(!O)return;if(e===`folder`){let e=await he(d||void 0);if(!e)return;let t=`folder:${e}`;Z.includes(t)||await Q({overviewPanels:[...Z,t]});return}if(e===`quick`){let e=2;for(;Z.includes(`quick:${e}`);)e+=1;await Q({overviewPanels:[...Z,`quick:${e}`]});return}let t=e;for(let n=2;Z.includes(t);n+=1)t=`${e}:${n}`;await Q({overviewPanels:[...Z,t]})},En=async e=>{let t=await he();if(!t)return;if(e.id===`quick`){await Q({quickAccess:[...new Set([...a.map(e=>e.path),t])]}),m(await x());return}let n=e.places??[];n.some(e=>C(e,t))||await Q({panelPlaces:{...O?.panelPlaces,[e.id]:[...n,t]}})},Dn=async(e,t)=>{V(null),e.id===`quick`?(await Q({quickAccess:a.filter(e=>!C(e.path,t)).map(e=>e.path)}),m(await x())):await Q({panelPlaces:{...O?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!C(e,t))}})},On=async(e,t,n)=>{if(C(t,n))return;let r=e.id===`quick`?a.map(e=>e.path):e.places??[],i=r.findIndex(e=>C(e,t)),o=r.findIndex(e=>C(e,n));if(i<0||o<0)return;let s=[...r],[c]=s.splice(i,1);s.splice(o,0,c),e.id===`quick`?(await Q({quickAccess:s}),m(await x())):await Q({panelPlaces:{...O?.panelPlaces,[e.id]:s}})},kn={places:a,drives:o,recent:c,recentLimit:l,homePath:d,platform:Ye,historyVersion:f,visibilityVersion:y,settings:O,editing:D,readOnly:De,selectCards:Pe,selectedPath:Et,panelSizes:At,iconEditor:B,placeRename:St,driveRename:xt,pickCard:tn,openCardMenu:nn,save:Q,onOpen:p,onSelectionChange:Le,onPick:Oe,onRecentCleared:h,onHistoryChanged:_,onPlacesChanged:m,setIconEditor:V,isPlaceIconOpen:on,setPlaceIcon:sn,setPlaceRename:Ct,renamePlaceName:cn,setDriveRename:W,startDriveRename:ln,applyDriveRename:un,addPlace:En,removePlace:Dn,placeDrop:(e,t)=>({draggable:D,onDragOver:e=>{D&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{D&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{D&&(n.preventDefault(),On(e,n.dataTransfer.getData(`text/plain`),t))}})};return(0,N.jsx)(Fe.Provider,{value:kn,children:(0,N.jsxs)(it,{$flush:!!O?.overviewBanner,ref:zt,children:[!De&&(0,N.jsxs)(jt,{$overlay:!!O?.overviewBanner,children:[(0,N.jsx)(Mt,{role:`group`,title:E(`columns`),children:[1,2,3,4,5].map(e=>(0,N.jsx)(Nt,{$active:dn===e,onClick:()=>void Q({overviewColumns:e}),title:Ee(E,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),D&&(0,N.jsxs)(qe,{children:[(0,N.jsxs)(T,{onClick:()=>H(e=>!e),onPointerDown:e=>e.stopPropagation(),title:E(`add_a_panel`),type:`button`,children:[(0,N.jsx)(e,{size:12}),E(`add_panel`)]}),et&&(0,N.jsx)(Ae,{onPointerDown:e=>e.stopPropagation(),children:We.map(e=>(0,N.jsx)(ke,{onClick:()=>{H(!1),Tn(e.kind)},type:`button`,children:E(e.addLabel??e.title)},e.kind))})]}),D&&(0,N.jsxs)(T,{onClick:()=>void fn(),title:E(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,N.jsx)(r,{size:12}),E(`restore_default_panels`)]}),Ft.available&&(0,N.jsx)(w,{onClick:e=>Ft.open(e.clientX,e.clientY),title:E(`selection_menu`),type:`button`,children:(0,N.jsx)(ee,{size:14})}),(0,N.jsxs)(T,{onClick:()=>{Xe(e=>!e),H(!1),V(null),Ct(null),W(null)},title:E(D?`done`:`edit`),type:`button`,children:[D?(0,N.jsx)(t,{size:13}):(0,N.jsx)(b,{size:13}),E(D?`done`:`edit`)]})]}),wt&&(0,N.jsx)(Pt,{children:wt}),O?.overviewBanner&&(0,N.jsxs)(at,{ref:Bt,style:{height:`${J}px`,"--banner-image-width":`${Yt}px`,"--banner-image-shift":`${Qt}px`,"--banner-travel":`${Zt}px`,"--banner-overlap":`0px`},children:[(0,N.jsx)(ot,{children:I?(0,N.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&Y({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:L??void 0}):(0,N.jsx)(`img`,{alt:``,onLoad:e=>{let t=A?1920:e.currentTarget.naturalWidth||1920,n=A?1080:e.currentTarget.naturalHeight||1080;Y({width:t,height:n})},ref:Vt,src:L??void 0})}),D&&(0,N.jsx)(st,{onDoubleClick:()=>{Rt(null),Q({overviewBannerHeight:220})},onPointerCancel:$.onPointerCancel,onPointerDown:$.onPointerDown,onPointerMove:$.onPointerMove,onPointerUp:$.onPointerUp,title:E(`drag_to_resize_double_click_to_reset`)})]}),(0,N.jsxs)(ct,{$offset:O?.overviewBanner?100:0,children:[D&&(0,N.jsxs)(lt,{children:[(0,N.jsxs)(ut,{children:[(0,N.jsx)(dt,{children:E(`banners`)}),O?.overviewBanner&&(0,N.jsxs)(T,{onClick:()=>en(!0),title:E(`adjust_framing`),type:`button`,children:[(0,N.jsx)(b,{size:12}),E(`adjust_framing`)]})]}),(0,N.jsxs)(ft,{children:[(0,N.jsx)(gt,{children:(0,N.jsx)(_t,{$active:!O?.overviewBanner,onClick:hn,title:E(`no_banner`),type:`button`,children:(0,N.jsxs)(bt,{children:[(0,N.jsx)(n,{size:16}),(0,N.jsx)(`span`,{children:E(`no_banner`)})]})})}),be.map(e=>(0,N.jsx)(gt,{children:(0,N.jsx)(_t,{$active:O?.overviewBanner===e.id,onClick:()=>void Q({overviewBanner:e.id}),title:`${E(e.concept)} · ${E(e.preset)}`,type:`button`,children:(0,N.jsx)(tt,{source:e.id,theme:i})})},e.id)),ye.map(e=>(0,N.jsx)(gt,{children:(0,N.jsxs)(_t,{$active:O?.overviewBanner===e.id,onClick:()=>void Q({overviewBanner:e.id}),title:E(e.name),type:`button`,children:[(0,N.jsx)(tt,{poster:e.poster,source:e.id,theme:i}),(0,N.jsx)(yt,{children:(0,N.jsx)(te,{size:11})})]})},e.id)),(O?.overviewBanners??[]).map(e=>(0,N.jsxs)(gt,{children:[(0,N.jsx)(_t,{$active:O?.overviewBanner===e||O?.overviewBanner===`url:${e}`,onClick:()=>void Q({overviewBanner:S(e)?`url:${e}`:e}),title:e,type:`button`,children:(0,N.jsx)(tt,{source:e,theme:i})}),(0,N.jsx)(vt,{onClick:()=>gn(e),title:E(`remove`),type:`button`,children:(0,N.jsx)(n,{size:10})})]},e)),(0,N.jsxs)(kt,{onClick:()=>void pn(),title:E(`add_banner`),type:`button`,children:[(0,N.jsx)(e,{size:18}),(0,N.jsx)(`span`,{children:E(`add_banner`)})]})]}),(0,N.jsxs)(pt,{children:[(0,N.jsx)(mt,{onChange:e=>z(e.target.value),onKeyDown:e=>{e.key===`Enter`&&mn()},placeholder:`https://…`,value:R}),(0,N.jsx)(ht,{disabled:!S(R),onClick:()=>void mn(),type:`button`,children:E(`add_url`)})]})]}),(0,N.jsx)(Ie,{ref:an,$columns:dn,children:X.map(e=>(0,N.jsx)($e,{count:Z.length,index:Z.indexOf(e.id),onMove:t=>_n(e.id,t),onRemove:()=>Cn(e.id),onRename:t=>vn(e.id,t),onSetIcon:t=>wn(e.id,t),onSetSize:t=>xn(e.id,t),onSetView:t=>yn(e.id,t),onTogglePin:()=>bn(e.id),panel:e},e.id))})]}),$t&&L&&(0,N.jsx)(nt,{height:J,offset:Gt,onCancel:()=>en(!1),onSave:e=>{Q({overviewBannerOffset:e}),en(!1)},source:L,video:I}),q&&(0,N.jsx)(Te,{directory:d,extraItems:q.extraItems,menu:{x:q.x,y:q.y,paths:[q.target.path]},onClose:()=>It(null),onCopy:(e,t)=>void we(e,t),onAddToTray:ze,onAddFavorite:Be,onRemoveFavorite:Ve,favoritePaths:He,onExtractArchive:Ue,onOpenAsArchive:Ge,onAddToStartMenu:Ke,onOpen:rn,onOpenFile:e=>Oe?Oe(e):void oe(e),platform:Ye,shortcuts:pe(),target:q.target})]})})}export{et as n,K as t};