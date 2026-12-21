import{At as e,Bt as t,Et as n,I as r,O as i,Sn as a,St as o,_n as s,_t as c,a as l,bt as u,dt as d,ln as ee,lt as f,pn as p,t as m,tt as h,un as g,vn as _,wt as v,x as y,xn as b,yn as x}from"./panel-Co6G2Po3.js";import{A as te,F as ne,T as S,Tt as re,W as ie,Y as ae,tt as oe}from"./files-Cv2SO0m4.js";import{t as se}from"./textSearch-BNZowHbr.js";import{n as ce}from"./atoms-1N6FtGkf.js";import{A as le,C as ue,F as de,S as fe,j as pe,w as me}from"./share-L6A25McL.js";import{a as he,i as ge,n as _e,r as ve}from"./concepts-CWJ2Eqdw.js";import{i as ye,o as be}from"./grouping-D489msCZ.js";import{D as xe}from"./EntryTiles-D7uycM4x.js";import{c as Se}from"./dialogs-BKrKuJft.js";import{l as Ce}from"./ssh-BacMnjw-.js";import{I as C,K as w,W as we}from"./scrollbars-17r7fCYK.js";import{A as Te,C as Ee,D as De,E as Oe,F as ke,I as Ae,L as je,M as Me,N as Ne,O as Pe,P as Fe,R as Ie,S as Le,T as Re,b as ze,j as Be,k as Ve,n as He,r as Ue,t as We,v as Ge,w as T,x as Ke,y as E,z as qe}from"./glyph-C1qR81u-.js";import{t as Je}from"./IconPicker-SGnmGOX_.js";import{a as D,i as O,n as k,o as Ye,r as A,t as Xe}from"./panelChrome-CchYFl_X.js";import{n as j}from"./SelectMenu-DSDhYeAG.js";import{a as M,o as N}from"./inputs-Bv7C_c2g.js";var P=a(x(),1),F=g();function Ze({iconSize:t,gridSize:i,onChange:a}){let o=ee(),[s,l]=(0,P.useState)(!1),u=(0,P.useRef)(null),d=fe();return j(u,()=>l(!1),{enabled:s,escape:!0}),(0,F.jsxs)(Qe,{ref:u,children:[(0,F.jsx)(I,{$active:s,onClick:()=>l(e=>!e),title:o(`view`),type:`button`,children:(0,F.jsx)(e,{size:12})}),s&&(0,F.jsxs)(O,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,F.jsxs)(A,{children:[(0,F.jsxs)(D,{children:[(0,F.jsx)(c,{size:12}),o(`view`)]}),(0,F.jsx)(k,{onClick:()=>l(!1),title:o(`close`),type:`button`,children:(0,F.jsx)(r,{size:10})})]}),(0,F.jsx)(Xe,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,F.jsxs)($e,{children:[(0,F.jsxs)(L,{children:[(0,F.jsxs)(R,{children:[(0,F.jsx)(f,{size:11}),o(`list_icon_size`),(0,F.jsxs)(z,{children:[t,`px`]})]}),(0,F.jsxs)(B,{children:[(0,F.jsx)(M,{$fill:N(t,16,48),"aria-label":o(`list_icon_size`),max:48,min:16,onChange:e=>a({iconSize:Number(e.target.value)}),step:2,type:`range`,value:t}),(0,F.jsx)(V,{"aria-label":o(`reset`),disabled:t===d.iconSize,onClick:()=>a({iconSize:d.iconSize}),title:o(`reset`),type:`button`,children:(0,F.jsx)(n,{size:11})})]})]}),(0,F.jsxs)(L,{children:[(0,F.jsxs)(R,{children:[(0,F.jsx)(h,{size:11}),o(`grid_size`),(0,F.jsxs)(z,{children:[i,`px`]})]}),(0,F.jsxs)(B,{children:[(0,F.jsx)(M,{$fill:N(i,100,260),"aria-label":o(`grid_size`),max:260,min:100,onChange:e=>a({gridSize:Number(e.target.value)}),step:4,type:`range`,value:i}),(0,F.jsx)(V,{"aria-label":o(`reset`),disabled:i===d.gridSize,onClick:()=>a({gridSize:d.gridSize}),title:o(`reset`),type:`button`,children:(0,F.jsx)(n,{size:11})})]})]})]})})]})]})}var Qe=s.div`
    position: relative;
    display: inline-flex;
`,I=s(Ye)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,$e=s.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${m}
`,L=s.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,R=s.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,z=s.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,B=s.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,V=s.button`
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
`;function et({panel:e,index:t,count:n,onMove:i,onRename:a,onSetView:s,onTogglePin:c,onRemove:l,onSetIcon:u,onSetSize:d}){let p=ee(),{editing:m,panelSizes:g,iconEditor:_,setIconEditor:v}=Fe(),b=Ue(e.kind),x=b.overviewBody,te=b.overviewActions,ne=g[e.id]??fe(),S=_?.kind===`panel`&&_.id===e.id;return(0,F.jsxs)(Te,{children:[(0,F.jsxs)(ze,{children:[(0,F.jsxs)(Le,{children:[(0,F.jsxs)(Ee,{children:[m?(0,F.jsx)(Re,{onClick:()=>v(S?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:p(`change_icon`),type:`button`,children:(0,F.jsx)(We,{panel:e,size:15})}):(0,F.jsx)(We,{panel:e,size:15}),S&&(0,F.jsx)(Je,{onPick:e=>u(e),value:e.icon})]}),m?(0,F.jsx)(Me,{defaultValue:e.title,onBlur:e=>a(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,F.jsx)(Be,{children:p(e.title)})]}),(0,F.jsxs)(Ke,{children:[!m&&te&&(0,F.jsx)(te,{panel:e}),m&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(T,{$active:e.pinned,onClick:c,title:e.pinned?p(`unpin_from_the_sidebar`):p(`pin_to_the_sidebar`),type:`button`,children:(0,F.jsx)(o,{size:12})}),(0,F.jsx)(T,{$active:e.view===`list`,onClick:()=>s(`list`),title:p(`list`),type:`button`,children:(0,F.jsx)(f,{size:13})}),(0,F.jsx)(T,{$active:e.view===`grid`,onClick:()=>s(`grid`),title:p(`grid`),type:`button`,children:(0,F.jsx)(h,{size:13})}),b.resizable&&(0,F.jsx)(Ze,{gridSize:ne.gridSize,iconSize:ne.iconSize,onChange:d}),(0,F.jsx)(T,{disabled:t===0,onClick:()=>i(-1),title:p(`move_up`),type:`button`,children:(0,F.jsx)(y,{size:12})}),(0,F.jsx)(T,{disabled:t===n-1,onClick:()=>i(1),title:p(`move_down`),type:`button`,children:(0,F.jsx)(y,{size:12})}),(0,F.jsx)(T,{onClick:l,title:p(`remove_panel`),type:`button`,children:(0,F.jsx)(r,{size:12})})]})]})]}),b.selfFramed?(0,F.jsx)(x,{panel:e}):(0,F.jsx)(Ve,{children:(0,F.jsx)(x,{panel:e})})]})}var H=b({OverviewView:()=>q});function tt({source:e,poster:t,theme:n}){let r=C(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=re(a,0,i?`.${i}`:``),s=t??ge(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,F.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,F.jsx)(`img`,{alt:``,src:s}):null}function nt({source:e,video:t,height:n,offset:i,onCancel:a,onSave:o}){let s=ee(),c=(0,P.useRef)(null),l=(0,P.useRef)(!1),[u,d]=(0,P.useState)(null),[f,p]=(0,P.useState)(null),[m,h]=(0,P.useState)(0),g=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},_=f&&u?Math.min(f.height,n*(f.width/u.width)):0,v=Math.max(0,(f?.height??0)-_);(0,P.useEffect)(()=>{f&&u&&!l.current&&(l.current=!0,h(Math.min(v,Math.max(0,i*v))))},[f,u,v,i]),(0,P.useEffect)(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,P.useEffect)(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let y=xe({axis:`y`,min:0,max:v,value:m,onChange:h});return(0,F.jsx)(xt,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,F.jsxs)(G,{children:[(0,F.jsxs)(St,{children:[(0,F.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,F.jsx)(Ot,{onClick:a,title:s(`cancel`),type:`button`,children:(0,F.jsx)(r,{size:12})})]}),(0,F.jsx)(Ct,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,F.jsxs)(wt,{children:[t?(0,F.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,F.jsx)(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{c.current=e},src:e}),_>0&&(0,F.jsx)(Tt,{onPointerCancel:y.onPointerCancel,onPointerDown:y.onPointerDown,onPointerMove:y.onPointerMove,onPointerUp:y.onPointerUp,style:{height:_,top:m},children:(0,F.jsx)(Et,{})})]}),(0,F.jsxs)(Dt,{children:[(0,F.jsx)(K,{onClick:a,type:`button`,children:s(`cancel`)}),(0,F.jsx)(K,{$primary:!0,onClick:()=>o(v>0?m/v:i),type:`button`,children:s(`save`)})]})]})})}var U=150,rt=120,W=200,it=s.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,at=s.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,ot=s.div`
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
`,st=s.div`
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
`,ct=s.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,lt=s.section`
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
`,ut=s.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,dt=s.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,ft=s.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,pt=s.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,mt=s.input`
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
`,ht=s.button`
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
`,gt=s.div`
    position: relative;
    width: 132px;
    height: 72px;
`,_t=s.button`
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
`,vt=s.button`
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
`,yt=s.span`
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
`,bt=s.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,xt=s.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,G=s.div`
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
`,St=s.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,Ct=s.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,wt=s.div`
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
`,Tt=s.div`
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
`,Et=s.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,Dt=s.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,K=s.button`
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
`,Ot=s.button`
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
`,kt=s.button`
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
`,At=68,jt=s.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?_`
            position: absolute;
            z-index: 10;
            top: ${At}px;
            right: 18px;
            padding: 4px;
            ${l}
        `:`padding-bottom: 14px;`}
`,Mt=s.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Nt=s.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,Pt=s(ce)`
    margin-bottom: 12px;
`;function q({theme:e,places:a,drives:o,recent:s,recentLimit:c,homePath:l,historyVersion:f,onOpen:m,onPlacesChanged:h,onRecentCleared:g,onLayoutChanged:_,onHistoryChanged:y,onDrivesChanged:b,visibilityVersion:x=0,find:ce,onSearchMatches:Te,readOnly:Ee=!1,onPick:Me,selectCards:Fe=!1,onSelectionChange:Le,onAddToTray:Re,onAddFavorite:ze,onRemoveFavorite:Be,favoritePaths:Ve,onExtractArchive:Ue,onOpenAsArchive:We,onAddToStartMenu:Ke,settingsVersion:Je=0,platform:D}){let O=ee(),[k,Ye]=(0,P.useState)(!1),[A,Xe]=(0,P.useState)(null),j=A?.overviewBanner??null,M=j?.startsWith(`builtin:`)??!1,N=j?.startsWith(`url:`)?j.slice(4):C(j)?j:null,Ze=M||N?``:j??``,Qe=M?``:N?N.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:Ze.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,I=M?he(j):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(Qe),$e=re(Ze.length>0?Ze:null,0,Qe?`.${Qe}`:``),L=j?ge(j,e)??N??$e:null,[R,z]=(0,P.useState)(``),[B,V]=(0,P.useState)(null),[H,U]=(0,P.useState)(!1),[xt,G]=(0,P.useState)(null),[St,Ct]=(0,P.useState)(null),[wt,Tt]=(0,P.useState)(null),[Et,Dt]=(0,P.useState)(null),[K,Ot]=(0,P.useState)(null),[At,q]=(0,P.useState)(ue),Ft=be(`overview`),[J,It]=(0,P.useState)(null),[Lt,Rt]=(0,P.useState)(null),zt=(0,P.useRef)(null),Bt=(0,P.useRef)(null),Vt=(0,P.useRef)(null),Y=Lt??A?.overviewBannerHeight??ie().overviewBannerHeight,[Ht,Ut]=(0,P.useState)(0),[Wt,X]=(0,P.useState)(null),Gt=Math.min(1,Math.max(0,A?.overviewBannerOffset??ie().overviewBannerOffset)),Kt=Y+W,qt=Wt&&Ht>0?Wt.height*(Ht/Wt.width):Kt,Jt=qt>0&&qt<Kt+240?(Kt+240)/qt:1,Yt=Math.max(1,Math.round(Ht*Jt)),Xt=Math.max(0,qt*Jt-Kt),Zt=Math.min(rt,Xt/2,Math.max(20,Y*.42)),Qt=Zt+Gt*Math.max(0,Xt-Zt*2),[$t,en]=(0,P.useState)(!1),tn=(e,t=!1)=>Fe?(Dt(e),Ot({path:e,isDirectory:t}),Le?.([e]),!0):!1,nn=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),Dt(t),Ot({path:t,isDirectory:n}),It({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};(0,P.useEffect)(()=>(ye(`overview`,K?(e,t)=>It({x:e,y:t,target:K}):null),()=>ye(`overview`,null)),[K]);let rn=(e,t)=>m(e,t);(0,P.useEffect)(()=>{ae().then(Xe,()=>Xe(null))},[Je]),(0,P.useEffect)(()=>{me(At)},[At]),(0,P.useEffect)(()=>{let e=zt.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,P.useEffect)(()=>{if(M&&!I){X({width:1920,height:1080});return}X(null);let e=Vt.current;e?.complete&&e.naturalWidth>0&&X({width:e.naturalWidth,height:e.naturalHeight})},[j,M,I]),(0,P.useEffect)(()=>{let e=Bt.current;if(!e)return;let t=()=>Ut(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[A?.overviewBanner]),(0,P.useEffect)(()=>{if(!B)return;let e=()=>V(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||V(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[B]),(0,P.useEffect)(()=>{if(!H)return;let e=()=>U(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[H]);let Z=Ae(A,l,D),Q=Z.map(e=>e.id),an=(0,P.useRef)(null),on=e=>B?.kind===`place`&&B.id===e;(0,P.useEffect)(()=>{if(!p.available)return;let e=Z.filter(e=>e.kind===`folder`).map(e=>e.path??l).filter(e=>e.length>0);return p.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>p.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),l]),se(an,ce??null,`section`,Te??(()=>void 0),[s.length,a.length,o.length,x]);let sn=async(e,t)=>{let n={...A?.placeIcons};t?n[e]=t:delete n[e],V(null),await $({placeIcons:n}),h(await S())},cn=async(e,t)=>{let n={...A?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],Ct(null),await $({placeNames:n}),h(await S())},ln=e=>{ke(e)&&(Tt(null),G({drive:e,label:e.label||`Local Disk`}))},un=async()=>{if(!xt)return;let{drive:e,label:t}=xt;G(null);let n=await ne(e.name,t.trim());n.ok?(Tt(null),b?.()):Tt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},dn=A?.overviewColumns??ie().overviewColumns,$=async e=>{if(!A)return;let t={...A,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[],overviewPanelCatalog:[...Ie(D)]};Xe(await oe(t)),_?.()},fn=async()=>{await $({overviewPanels:[...je(D)],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),h(await S()),Ye(!1),q({})},pn=async()=>{let e=await le([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=A?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},mn=async()=>{let e=R.trim();if(!A||!C(e))return;let t=A.overviewBanners??[];z(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},hn=()=>void $({overviewBanner:``}),gn=e=>void $({overviewBanners:(A?.overviewBanners??[]).filter(t=>t!==e),...A?.overviewBanner===e||A?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),_n=xe({axis:`y`,min:120,max:900,value:Y,onChange:Rt,onCommit:e=>void $({overviewBannerHeight:e})}),vn=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},yn=(e,t)=>{let n={...A?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},bn=(e,t)=>void $({overviewViews:{...A?.overviewViews,[e]:t}}),xn=e=>{let t=A?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Sn=(e,t)=>q(n=>({...n,[e]:{...n[e]??fe(),...t}})),Cn=e=>{q(t=>{let n={...t};return delete n[e],n})},wn=e=>{V(null);let t=t=>{let n={...t};return delete n[e],n},n=A?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(A?.overviewTitles),overviewViews:t(A?.overviewViews),overviewIcons:t(A?.overviewIcons),panelPlaces:t(A?.panelPlaces)}),Cn(e)},Tn=(e,t)=>{let n={...A?.overviewIcons};t?n[e]=t:delete n[e],V(null),$({overviewIcons:n})},En=async e=>{if(!A||!qe(e,D))return;if(e===`folder`){let e=await pe(l||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},Dn=async e=>{let t=await pe();if(!t)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...a.map(e=>e.path),t])]}),h(await S());return}let n=e.places??[];n.some(e=>w(e,t))||await $({panelPlaces:{...A?.panelPlaces,[e.id]:[...n,t]}})},On=async(e,t)=>{V(null),e.id===`quick`?(await $({quickAccess:a.filter(e=>!w(e.path,t)).map(e=>e.path)}),h(await S())):await $({panelPlaces:{...A?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!w(e,t))}})},kn=async(e,t,n)=>{if(w(t,n))return;let r=e.id===`quick`?a.map(e=>e.path):e.places??[],i=r.findIndex(e=>w(e,t)),o=r.findIndex(e=>w(e,n));if(i<0||o<0)return;let s=[...r],[c]=s.splice(i,1);s.splice(o,0,c),e.id===`quick`?(await $({quickAccess:s}),h(await S())):await $({panelPlaces:{...A?.panelPlaces,[e.id]:s}})},An={places:a,drives:o,recent:s,recentLimit:c,homePath:l,platform:D,historyVersion:f,visibilityVersion:x,settings:A,editing:k,readOnly:Ee,selectCards:Fe,selectedPath:Et,panelSizes:At,iconEditor:B,placeRename:St,driveRename:xt,pickCard:tn,openCardMenu:nn,save:$,onOpen:m,onSelectionChange:Le,onPick:Me,onRecentCleared:g,onHistoryChanged:y,onPlacesChanged:h,setIconEditor:V,isPlaceIconOpen:on,setPlaceIcon:sn,setPlaceRename:Ct,renamePlaceName:cn,setDriveRename:G,startDriveRename:ln,applyDriveRename:un,addPlace:Dn,removePlace:On,placeDrop:(e,t)=>({draggable:k,onDragOver:e=>{k&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{k&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{k&&(n.preventDefault(),kn(e,n.dataTransfer.getData(`text/plain`),t))}})};return(0,F.jsx)(Ne.Provider,{value:An,children:(0,F.jsxs)(it,{$flush:!!A?.overviewBanner,ref:zt,children:[!Ee&&(0,F.jsxs)(jt,{$overlay:!!A?.overviewBanner,children:[(0,F.jsx)(Mt,{role:`group`,title:O(`columns`),children:[1,2,3,4,5].map(e=>(0,F.jsx)(Nt,{$active:dn===e,onClick:()=>void $({overviewColumns:e}),title:we(O,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),k&&(0,F.jsxs)(Ge,{children:[(0,F.jsxs)(E,{onClick:()=>U(e=>!e),onPointerDown:e=>e.stopPropagation(),title:O(`add_a_panel`),type:`button`,children:[(0,F.jsx)(v,{size:12}),O(`add_panel`)]}),H&&(0,F.jsx)(Oe,{onPointerDown:e=>e.stopPropagation(),children:He(D).map(e=>(0,F.jsx)(De,{onClick:()=>{U(!1),En(e.kind)},type:`button`,children:O(e.addLabel??e.title)},e.kind))})]}),k&&(0,F.jsxs)(E,{onClick:()=>void fn(),title:O(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,F.jsx)(n,{size:12}),O(`restore_default_panels`)]}),Ft.available&&(0,F.jsx)(T,{onClick:e=>Ft.open(e.clientX,e.clientY),title:O(`selection_menu`),type:`button`,children:(0,F.jsx)(d,{size:14})}),(0,F.jsxs)(E,{onClick:()=>{Ye(e=>!e),U(!1),V(null),Ct(null),G(null)},title:O(k?`done`:`edit`),type:`button`,children:[k?(0,F.jsx)(i,{size:13}):(0,F.jsx)(u,{size:13}),O(k?`done`:`edit`)]})]}),wt&&(0,F.jsx)(Pt,{children:wt}),A?.overviewBanner&&(0,F.jsxs)(at,{ref:Bt,style:{height:`${Y}px`,"--banner-image-width":`${Yt}px`,"--banner-image-shift":`${Qt}px`,"--banner-travel":`${Zt}px`,"--banner-overlap":`0px`},children:[(0,F.jsx)(ot,{children:I?(0,F.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&X({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:L??void 0}):(0,F.jsx)(`img`,{alt:``,onLoad:e=>{let t=M?1920:e.currentTarget.naturalWidth||1920,n=M?1080:e.currentTarget.naturalHeight||1080;X({width:t,height:n})},ref:Vt,src:L??void 0})}),k&&(0,F.jsx)(st,{onDoubleClick:()=>{Rt(null),$({overviewBannerHeight:220})},onPointerCancel:_n.onPointerCancel,onPointerDown:_n.onPointerDown,onPointerMove:_n.onPointerMove,onPointerUp:_n.onPointerUp,title:O(`drag_to_resize_double_click_to_reset`)})]}),(0,F.jsxs)(ct,{$offset:A?.overviewBanner?100:0,children:[k&&(0,F.jsxs)(lt,{children:[(0,F.jsxs)(ut,{children:[(0,F.jsx)(dt,{children:O(`banners`)}),A?.overviewBanner&&(0,F.jsxs)(E,{onClick:()=>en(!0),title:O(`adjust_framing`),type:`button`,children:[(0,F.jsx)(u,{size:12}),O(`adjust_framing`)]})]}),(0,F.jsxs)(ft,{children:[(0,F.jsx)(gt,{children:(0,F.jsx)(_t,{$active:!A?.overviewBanner,onClick:hn,title:O(`no_banner`),type:`button`,children:(0,F.jsxs)(bt,{children:[(0,F.jsx)(r,{size:16}),(0,F.jsx)(`span`,{children:O(`no_banner`)})]})})}),ve.map(t=>(0,F.jsx)(gt,{children:(0,F.jsx)(_t,{$active:A?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:`${O(t.concept)} · ${O(t.preset)}`,type:`button`,children:(0,F.jsx)(tt,{source:t.id,theme:e})})},t.id)),_e.map(n=>(0,F.jsx)(gt,{children:(0,F.jsxs)(_t,{$active:A?.overviewBanner===n.id,onClick:()=>void $({overviewBanner:n.id}),title:O(n.name),type:`button`,children:[(0,F.jsx)(tt,{poster:n.poster,source:n.id,theme:e}),(0,F.jsx)(yt,{children:(0,F.jsx)(t,{size:11})})]})},n.id)),(A?.overviewBanners??[]).map(t=>(0,F.jsxs)(gt,{children:[(0,F.jsx)(_t,{$active:A?.overviewBanner===t||A?.overviewBanner===`url:${t}`,onClick:()=>void $({overviewBanner:C(t)?`url:${t}`:t}),title:t,type:`button`,children:(0,F.jsx)(tt,{source:t,theme:e})}),(0,F.jsx)(vt,{onClick:()=>gn(t),title:O(`remove`),type:`button`,children:(0,F.jsx)(r,{size:10})})]},t)),(0,F.jsxs)(kt,{onClick:()=>void pn(),title:O(`add_banner`),type:`button`,children:[(0,F.jsx)(v,{size:18}),(0,F.jsx)(`span`,{children:O(`add_banner`)})]})]}),(0,F.jsxs)(pt,{children:[(0,F.jsx)(mt,{onChange:e=>z(e.target.value),onKeyDown:e=>{e.key===`Enter`&&mn()},placeholder:`https://…`,value:R}),(0,F.jsx)(ht,{disabled:!C(R),onClick:()=>void mn(),type:`button`,children:O(`add_url`)})]})]}),(0,F.jsx)(Pe,{ref:an,$columns:dn,children:Z.map(e=>(0,F.jsx)(et,{count:Q.length,index:Q.indexOf(e.id),onMove:t=>vn(e.id,t),onRemove:()=>wn(e.id),onRename:t=>yn(e.id,t),onSetIcon:t=>Tn(e.id,t),onSetSize:t=>Sn(e.id,t),onSetView:t=>bn(e.id,t),onTogglePin:()=>xn(e.id),panel:e},e.id))})]}),$t&&L&&(0,F.jsx)(nt,{height:Y,offset:Gt,onCancel:()=>en(!1),onSave:e=>{$({overviewBannerOffset:e}),en(!1)},source:L,video:I}),J&&(0,F.jsx)(Ce,{directory:l,extraItems:J.extraItems,menu:{x:J.x,y:J.y,paths:[J.target.path]},onClose:()=>It(null),onCopy:(e,t)=>void Se(e,t),onAddToTray:Re,onAddFavorite:ze,onRemoveFavorite:Be,favoritePaths:Ve,onExtractArchive:Ue,onOpenAsArchive:We,onAddToStartMenu:Ke,onOpen:rn,onOpenFile:e=>Me?Me(e):void te(e),platform:D,shortcuts:de(),target:J.target})]})})}export{H as n,q as t};