import{At as e,Bt as t,Et as n,I as r,O as i,Sn as a,St as o,_n as s,_t as c,a as l,bt as u,dt as d,ln as ee,lt as f,pn as p,t as m,tt as h,un as g,vn as _,wt as v,x as y,xn as b,yn as x}from"./panel-Co6G2Po3.js";import{J as te,P as ne,U as S,et as re,k as ie,w as C,wt as ae}from"./files-BVLZ_xxe.js";import{t as oe}from"./textSearch-BNZowHbr.js";import{n as se}from"./atoms-1N6FtGkf.js";import{A as ce,C as le,F as ue,S as de,j as fe,w as pe}from"./share-BuSgsFxp.js";import{a as me,i as he,n as ge,r as _e}from"./concepts-CWJ2Eqdw.js";import{i as ve,o as ye}from"./grouping-DQZgo7fv.js";import{D as be}from"./EntryTiles-DXh-UrPf.js";import{c as xe}from"./dialogs-1sIEY37H.js";import{l as Se}from"./ssh-C9k4LHDm.js";import{F as w,G as T,U as Ce}from"./scrollbars-DXht8j6m.js";import{A as we,C as Te,D as Ee,E as De,F as Oe,I as ke,L as Ae,M as je,N as Me,O as Ne,P as Pe,R as Fe,S as Ie,T as Le,b as Re,j as ze,k as Be,n as Ve,r as He,t as Ue,v as We,w as E,x as Ge,y as Ke,z as qe}from"./glyph-DOL-IE_t.js";import{t as Je}from"./IconPicker-5qNs8OqL.js";import{a as D,i as O,n as k,o as Ye,r as A,t as Xe}from"./panelChrome-CchYFl_X.js";import{n as j}from"./SelectMenu-D6JXETiX.js";import{a as M,o as N}from"./inputs-Bv7C_c2g.js";var P=a(x(),1),F=g();function Ze({iconSize:t,gridSize:i,onChange:a}){let o=ee(),[s,l]=(0,P.useState)(!1),u=(0,P.useRef)(null),d=de();return j(u,()=>l(!1),{enabled:s,escape:!0}),(0,F.jsxs)(Qe,{ref:u,children:[(0,F.jsx)(I,{$active:s,onClick:()=>l(e=>!e),title:o(`view`),type:`button`,children:(0,F.jsx)(e,{size:12})}),s&&(0,F.jsxs)(O,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,F.jsxs)(A,{children:[(0,F.jsxs)(D,{children:[(0,F.jsx)(c,{size:12}),o(`view`)]}),(0,F.jsx)(k,{onClick:()=>l(!1),title:o(`close`),type:`button`,children:(0,F.jsx)(r,{size:10})})]}),(0,F.jsx)(Xe,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,F.jsxs)($e,{children:[(0,F.jsxs)(L,{children:[(0,F.jsxs)(R,{children:[(0,F.jsx)(f,{size:11}),o(`list_icon_size`),(0,F.jsxs)(et,{children:[t,`px`]})]}),(0,F.jsxs)(z,{children:[(0,F.jsx)(M,{$fill:N(t,16,48),"aria-label":o(`list_icon_size`),max:48,min:16,onChange:e=>a({iconSize:Number(e.target.value)}),step:2,type:`range`,value:t}),(0,F.jsx)(B,{"aria-label":o(`reset`),disabled:t===d.iconSize,onClick:()=>a({iconSize:d.iconSize}),title:o(`reset`),type:`button`,children:(0,F.jsx)(n,{size:11})})]})]}),(0,F.jsxs)(L,{children:[(0,F.jsxs)(R,{children:[(0,F.jsx)(h,{size:11}),o(`grid_size`),(0,F.jsxs)(et,{children:[i,`px`]})]}),(0,F.jsxs)(z,{children:[(0,F.jsx)(M,{$fill:N(i,100,260),"aria-label":o(`grid_size`),max:260,min:100,onChange:e=>a({gridSize:Number(e.target.value)}),step:4,type:`range`,value:i}),(0,F.jsx)(B,{"aria-label":o(`reset`),disabled:i===d.gridSize,onClick:()=>a({gridSize:d.gridSize}),title:o(`reset`),type:`button`,children:(0,F.jsx)(n,{size:11})})]})]})]})})]})]})}var Qe=s.div`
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
`,et=s.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,z=s.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,B=s.button`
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
`;function tt({panel:e,index:t,count:n,onMove:i,onRename:a,onSetView:s,onTogglePin:c,onRemove:l,onSetIcon:u,onSetSize:d}){let p=ee(),{editing:m,panelSizes:g,iconEditor:_,setIconEditor:v}=Pe(),b=He(e.kind),x=b.overviewBody,te=b.overviewActions,ne=g[e.id]??de(),S=_?.kind===`panel`&&_.id===e.id;return(0,F.jsxs)(we,{children:[(0,F.jsxs)(Re,{children:[(0,F.jsxs)(Ie,{children:[(0,F.jsxs)(Te,{children:[m?(0,F.jsx)(Le,{onClick:()=>v(S?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:p(`change_icon`),type:`button`,children:(0,F.jsx)(Ue,{panel:e,size:15})}):(0,F.jsx)(Ue,{panel:e,size:15}),S&&(0,F.jsx)(Je,{onPick:e=>u(e),value:e.icon})]}),m?(0,F.jsx)(je,{defaultValue:e.title,onBlur:e=>a(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,F.jsx)(ze,{children:p(e.title)})]}),(0,F.jsxs)(Ge,{children:[!m&&te&&(0,F.jsx)(te,{panel:e}),m&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(E,{$active:e.pinned,onClick:c,title:e.pinned?p(`unpin_from_the_sidebar`):p(`pin_to_the_sidebar`),type:`button`,children:(0,F.jsx)(o,{size:12})}),(0,F.jsx)(E,{$active:e.view===`list`,onClick:()=>s(`list`),title:p(`list`),type:`button`,children:(0,F.jsx)(f,{size:13})}),(0,F.jsx)(E,{$active:e.view===`grid`,onClick:()=>s(`grid`),title:p(`grid`),type:`button`,children:(0,F.jsx)(h,{size:13})}),b.resizable&&(0,F.jsx)(Ze,{gridSize:ne.gridSize,iconSize:ne.iconSize,onChange:d}),(0,F.jsx)(E,{disabled:t===0,onClick:()=>i(-1),title:p(`move_up`),type:`button`,children:(0,F.jsx)(y,{size:12})}),(0,F.jsx)(E,{disabled:t===n-1,onClick:()=>i(1),title:p(`move_down`),type:`button`,children:(0,F.jsx)(y,{size:12})}),(0,F.jsx)(E,{onClick:l,title:p(`remove_panel`),type:`button`,children:(0,F.jsx)(r,{size:12})})]})]})]}),b.selfFramed?(0,F.jsx)(x,{panel:e}):(0,F.jsx)(Be,{children:(0,F.jsx)(x,{panel:e})})]})}var nt=b({OverviewView:()=>G});function rt({source:e,poster:t,theme:n}){let r=w(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=ae(a,0,i?`.${i}`:``),s=t??he(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,F.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,F.jsx)(`img`,{alt:``,src:s}):null}function it({source:e,video:t,height:n,offset:i,onCancel:a,onSave:o}){let s=ee(),c=(0,P.useRef)(null),l=(0,P.useRef)(!1),[u,d]=(0,P.useState)(null),[f,p]=(0,P.useState)(null),[m,h]=(0,P.useState)(0),g=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},_=f&&u?Math.min(f.height,n*(f.width/u.width)):0,v=Math.max(0,(f?.height??0)-_);(0,P.useEffect)(()=>{f&&u&&!l.current&&(l.current=!0,h(Math.min(v,Math.max(0,i*v))))},[f,u,v,i]),(0,P.useEffect)(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,P.useEffect)(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let y=be({axis:`y`,min:0,max:v,value:m,onChange:h});return(0,F.jsx)(Ct,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,F.jsxs)(U,{children:[(0,F.jsxs)(wt,{children:[(0,F.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,F.jsx)(At,{onClick:a,title:s(`cancel`),type:`button`,children:(0,F.jsx)(r,{size:12})})]}),(0,F.jsx)(Tt,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,F.jsxs)(Et,{children:[t?(0,F.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,F.jsx)(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{c.current=e},src:e}),_>0&&(0,F.jsx)(Dt,{onPointerCancel:y.onPointerCancel,onPointerDown:y.onPointerDown,onPointerMove:y.onPointerMove,onPointerUp:y.onPointerUp,style:{height:_,top:m},children:(0,F.jsx)(Ot,{})})]}),(0,F.jsxs)(kt,{children:[(0,F.jsx)(W,{onClick:a,type:`button`,children:s(`cancel`)}),(0,F.jsx)(W,{$primary:!0,onClick:()=>o(v>0?m/v:i),type:`button`,children:s(`save`)})]})]})})}var V=150,at=120,H=200,ot=s.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,st=s.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,ct=s.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(100% + ${H}px);
    overflow: hidden;
    pointer-events: none;
    /* Opaque for the whole frame, then a long fade over the extra strip. The stops use the frame
       height, not a percentage, so a tall banner never fades inside its own picture. */
    -webkit-mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${H}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(H*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(H*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(H*.18)}px),
    transparent 100%);
    mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${H}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(H*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(H*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(H*.18)}px),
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
`,lt=s.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${V}px);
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
`,ut=s.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,dt=s.section`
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
`,ft=s.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,pt=s.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,mt=s.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,ht=s.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,gt=s.input`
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
`,_t=s.button`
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
`,vt=s.div`
    position: relative;
    width: 132px;
    height: 72px;
`,yt=s.button`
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
`,bt=s.button`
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
`,xt=s.span`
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
`,St=s.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,Ct=s.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,U=s.div`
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
`,wt=s.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,Tt=s.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,Et=s.div`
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
`,Dt=s.div`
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
`,Ot=s.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,kt=s.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,W=s.button`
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
`,At=s.button`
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
`,jt=s.button`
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
`,Mt=68,Nt=s.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?_`
            position: absolute;
            z-index: 10;
            top: ${Mt}px;
            right: 18px;
            padding: 4px;
            ${l}
        `:`padding-bottom: 14px;`}
`,Pt=s.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Ft=s.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,It=s(se)`
    margin-bottom: 12px;
`;function G({theme:e,places:a,drives:o,recent:s,recentLimit:c,homePath:l,historyVersion:f,onOpen:m,onPlacesChanged:h,onRecentCleared:g,onLayoutChanged:_,onHistoryChanged:y,onDrivesChanged:b,visibilityVersion:x=0,find:se,onSearchMatches:we,readOnly:Te=!1,onPick:je,selectCards:Pe=!1,onSelectionChange:Ie,onAddToTray:Le,onAddFavorite:Re,onRemoveFavorite:ze,favoritePaths:Be,onExtractArchive:He,onOpenAsArchive:Ue,onAddToStartMenu:Ge,settingsVersion:Je=0,platform:D}){let O=ee(),[k,Ye]=(0,P.useState)(!1),[A,Xe]=(0,P.useState)(null),j=A?.overviewBanner??null,M=j?.startsWith(`builtin:`)??!1,N=j?.startsWith(`url:`)?j.slice(4):w(j)?j:null,Ze=M||N?``:j??``,Qe=M?``:N?N.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:Ze.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,I=M?me(j):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(Qe),$e=ae(Ze.length>0?Ze:null,0,Qe?`.${Qe}`:``),L=j?he(j,e)??N??$e:null,[R,et]=(0,P.useState)(``),[z,B]=(0,P.useState)(null),[nt,V]=(0,P.useState)(!1),[Ct,U]=(0,P.useState)(null),[wt,Tt]=(0,P.useState)(null),[Et,Dt]=(0,P.useState)(null),[Ot,kt]=(0,P.useState)(null),[W,At]=(0,P.useState)(null),[Mt,G]=(0,P.useState)(le),Lt=ye(`overview`),[K,Rt]=(0,P.useState)(null),[zt,Bt]=(0,P.useState)(null),Vt=(0,P.useRef)(null),Ht=(0,P.useRef)(null),Ut=(0,P.useRef)(null),q=zt??A?.overviewBannerHeight??S().overviewBannerHeight,[Wt,Gt]=(0,P.useState)(0),[Kt,J]=(0,P.useState)(null),qt=Math.min(1,Math.max(0,A?.overviewBannerOffset??S().overviewBannerOffset)),Jt=q+H,Y=Kt&&Wt>0?Kt.height*(Wt/Kt.width):Jt,Yt=Y>0&&Y<Jt+240?(Jt+240)/Y:1,Xt=Math.max(1,Math.round(Wt*Yt)),Zt=Math.max(0,Y*Yt-Jt),Qt=Math.min(at,Zt/2,Math.max(20,q*.42)),$t=Qt+qt*Math.max(0,Zt-Qt*2),[en,tn]=(0,P.useState)(!1),nn=(e,t=!1)=>Pe?(kt(e),At({path:e,isDirectory:t}),Ie?.([e]),!0):!1,rn=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),kt(t),At({path:t,isDirectory:n}),Rt({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};(0,P.useEffect)(()=>(ve(`overview`,W?(e,t)=>Rt({x:e,y:t,target:W}):null),()=>ve(`overview`,null)),[W]);let an=(e,t)=>m(e,t);(0,P.useEffect)(()=>{te().then(Xe,()=>Xe(null))},[Je]),(0,P.useEffect)(()=>{pe(Mt)},[Mt]),(0,P.useEffect)(()=>{let e=Vt.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,P.useEffect)(()=>{if(M&&!I){J({width:1920,height:1080});return}J(null);let e=Ut.current;e?.complete&&e.naturalWidth>0&&J({width:e.naturalWidth,height:e.naturalHeight})},[j,M,I]),(0,P.useEffect)(()=>{let e=Ht.current;if(!e)return;let t=()=>Gt(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[A?.overviewBanner]),(0,P.useEffect)(()=>{if(!z)return;let e=()=>B(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||B(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[z]),(0,P.useEffect)(()=>{if(!nt)return;let e=()=>V(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[nt]);let X=ke(A,l,D),Z=X.map(e=>e.id),on=(0,P.useRef)(null),sn=e=>z?.kind===`place`&&z.id===e;(0,P.useEffect)(()=>{if(!p.available)return;let e=X.filter(e=>e.kind===`folder`).map(e=>e.path??l).filter(e=>e.length>0);return p.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>p.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[X.map(e=>e.path??e.id).join(`|`),l]),oe(on,se??null,`section`,we??(()=>void 0),[s.length,a.length,o.length,x]);let cn=async(e,t)=>{let n={...A?.placeIcons};t?n[e]=t:delete n[e],B(null),await Q({placeIcons:n}),h(await C())},ln=async(e,t)=>{let n={...A?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],Tt(null),await Q({placeNames:n}),h(await C())},un=e=>{Oe(e)&&(Dt(null),U({drive:e,label:e.label||`Local Disk`}))},dn=async()=>{if(!Ct)return;let{drive:e,label:t}=Ct;U(null);let n=await ne(e.name,t.trim());n.ok?(Dt(null),b?.()):Dt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},fn=A?.overviewColumns??S().overviewColumns,Q=async e=>{if(!A)return;let t={...A,...e,overviewPanels:e.overviewPanels??Z,overviewHidden:[],overviewPanelCatalog:[...Fe(D)]};Xe(await re(t)),_?.()},pn=async()=>{await Q({overviewPanels:[...Ae(D)],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),h(await C()),Ye(!1),G({})},mn=async()=>{let e=await ce([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=A?.overviewBanners??[];await Q({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},hn=async()=>{let e=R.trim();if(!A||!w(e))return;let t=A.overviewBanners??[];et(``),await Q({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},gn=()=>void Q({overviewBanner:``}),_n=e=>void Q({overviewBanners:(A?.overviewBanners??[]).filter(t=>t!==e),...A?.overviewBanner===e||A?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),$=be({axis:`y`,min:120,max:900,value:q,onChange:Bt,onCommit:e=>void Q({overviewBannerHeight:e})}),vn=(e,t)=>{let n=Z.indexOf(e),r=n+t;if(n<0||r<0||r>=Z.length)return;let i=[...Z];[i[n],i[r]]=[i[r],i[n]],Q({overviewPanels:i})},yn=(e,t)=>{let n={...A?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],Q({overviewTitles:n})},bn=(e,t)=>void Q({overviewViews:{...A?.overviewViews,[e]:t}}),xn=e=>{let t=A?.overviewPinned??X.filter(e=>e.pinned).map(e=>e.id);Q({overviewPinned:X.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Sn=(e,t)=>G(n=>({...n,[e]:{...n[e]??de(),...t}})),Cn=e=>{G(t=>{let n={...t};return delete n[e],n})},wn=e=>{B(null);let t=t=>{let n={...t};return delete n[e],n},n=A?.overviewPinned??X.filter(e=>e.pinned).map(e=>e.id);Q({overviewPanels:Z.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(A?.overviewTitles),overviewViews:t(A?.overviewViews),overviewIcons:t(A?.overviewIcons),panelPlaces:t(A?.panelPlaces)}),Cn(e)},Tn=(e,t)=>{let n={...A?.overviewIcons};t?n[e]=t:delete n[e],B(null),Q({overviewIcons:n})},En=async e=>{if(!A||!qe(e,D))return;if(e===`folder`){let e=await fe(l||void 0);if(!e)return;let t=`folder:${e}`;Z.includes(t)||await Q({overviewPanels:[...Z,t]});return}if(e===`quick`){let e=2;for(;Z.includes(`quick:${e}`);)e+=1;await Q({overviewPanels:[...Z,`quick:${e}`]});return}let t=e;for(let n=2;Z.includes(t);n+=1)t=`${e}:${n}`;await Q({overviewPanels:[...Z,t]})},Dn=async e=>{let t=await fe();if(!t)return;if(e.id===`quick`){await Q({quickAccess:[...new Set([...a.map(e=>e.path),t])]}),h(await C());return}let n=e.places??[];n.some(e=>T(e,t))||await Q({panelPlaces:{...A?.panelPlaces,[e.id]:[...n,t]}})},On=async(e,t)=>{B(null),e.id===`quick`?(await Q({quickAccess:a.filter(e=>!T(e.path,t)).map(e=>e.path)}),h(await C())):await Q({panelPlaces:{...A?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!T(e,t))}})},kn=async(e,t,n)=>{if(T(t,n))return;let r=e.id===`quick`?a.map(e=>e.path):e.places??[],i=r.findIndex(e=>T(e,t)),o=r.findIndex(e=>T(e,n));if(i<0||o<0)return;let s=[...r],[c]=s.splice(i,1);s.splice(o,0,c),e.id===`quick`?(await Q({quickAccess:s}),h(await C())):await Q({panelPlaces:{...A?.panelPlaces,[e.id]:s}})},An={places:a,drives:o,recent:s,recentLimit:c,homePath:l,platform:D,historyVersion:f,visibilityVersion:x,settings:A,editing:k,readOnly:Te,selectCards:Pe,selectedPath:Ot,panelSizes:Mt,iconEditor:z,placeRename:wt,driveRename:Ct,pickCard:nn,openCardMenu:rn,save:Q,onOpen:m,onSelectionChange:Ie,onPick:je,onRecentCleared:g,onHistoryChanged:y,onPlacesChanged:h,setIconEditor:B,isPlaceIconOpen:sn,setPlaceIcon:cn,setPlaceRename:Tt,renamePlaceName:ln,setDriveRename:U,startDriveRename:un,applyDriveRename:dn,addPlace:Dn,removePlace:On,placeDrop:(e,t)=>({draggable:k,onDragOver:e=>{k&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{k&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{k&&(n.preventDefault(),kn(e,n.dataTransfer.getData(`text/plain`),t))}})};return(0,F.jsx)(Me.Provider,{value:An,children:(0,F.jsxs)(ot,{$flush:!!A?.overviewBanner,ref:Vt,children:[!Te&&(0,F.jsxs)(Nt,{$overlay:!!A?.overviewBanner,children:[(0,F.jsx)(Pt,{role:`group`,title:O(`columns`),children:[1,2,3,4,5].map(e=>(0,F.jsx)(Ft,{$active:fn===e,onClick:()=>void Q({overviewColumns:e}),title:Ce(O,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),k&&(0,F.jsxs)(We,{children:[(0,F.jsxs)(Ke,{onClick:()=>V(e=>!e),onPointerDown:e=>e.stopPropagation(),title:O(`add_a_panel`),type:`button`,children:[(0,F.jsx)(v,{size:12}),O(`add_panel`)]}),nt&&(0,F.jsx)(De,{onPointerDown:e=>e.stopPropagation(),children:Ve(D).map(e=>(0,F.jsx)(Ee,{onClick:()=>{V(!1),En(e.kind)},type:`button`,children:O(e.addLabel??e.title)},e.kind))})]}),k&&(0,F.jsxs)(Ke,{onClick:()=>void pn(),title:O(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,F.jsx)(n,{size:12}),O(`restore_default_panels`)]}),Lt.available&&(0,F.jsx)(E,{onClick:e=>Lt.open(e.clientX,e.clientY),title:O(`selection_menu`),type:`button`,children:(0,F.jsx)(d,{size:14})}),(0,F.jsxs)(Ke,{onClick:()=>{Ye(e=>!e),V(!1),B(null),Tt(null),U(null)},title:O(k?`done`:`edit`),type:`button`,children:[k?(0,F.jsx)(i,{size:13}):(0,F.jsx)(u,{size:13}),O(k?`done`:`edit`)]})]}),Et&&(0,F.jsx)(It,{children:Et}),A?.overviewBanner&&(0,F.jsxs)(st,{ref:Ht,style:{height:`${q}px`,"--banner-image-width":`${Xt}px`,"--banner-image-shift":`${$t}px`,"--banner-travel":`${Qt}px`,"--banner-overlap":`0px`},children:[(0,F.jsx)(ct,{children:I?(0,F.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&J({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:L??void 0}):(0,F.jsx)(`img`,{alt:``,onLoad:e=>{let t=M?1920:e.currentTarget.naturalWidth||1920,n=M?1080:e.currentTarget.naturalHeight||1080;J({width:t,height:n})},ref:Ut,src:L??void 0})}),k&&(0,F.jsx)(lt,{onDoubleClick:()=>{Bt(null),Q({overviewBannerHeight:220})},onPointerCancel:$.onPointerCancel,onPointerDown:$.onPointerDown,onPointerMove:$.onPointerMove,onPointerUp:$.onPointerUp,title:O(`drag_to_resize_double_click_to_reset`)})]}),(0,F.jsxs)(ut,{$offset:A?.overviewBanner?100:0,children:[k&&(0,F.jsxs)(dt,{children:[(0,F.jsxs)(ft,{children:[(0,F.jsx)(pt,{children:O(`banners`)}),A?.overviewBanner&&(0,F.jsxs)(Ke,{onClick:()=>tn(!0),title:O(`adjust_framing`),type:`button`,children:[(0,F.jsx)(u,{size:12}),O(`adjust_framing`)]})]}),(0,F.jsxs)(mt,{children:[(0,F.jsx)(vt,{children:(0,F.jsx)(yt,{$active:!A?.overviewBanner,onClick:gn,title:O(`no_banner`),type:`button`,children:(0,F.jsxs)(St,{children:[(0,F.jsx)(r,{size:16}),(0,F.jsx)(`span`,{children:O(`no_banner`)})]})})}),_e.map(t=>(0,F.jsx)(vt,{children:(0,F.jsx)(yt,{$active:A?.overviewBanner===t.id,onClick:()=>void Q({overviewBanner:t.id}),title:`${O(t.concept)} · ${O(t.preset)}`,type:`button`,children:(0,F.jsx)(rt,{source:t.id,theme:e})})},t.id)),ge.map(n=>(0,F.jsx)(vt,{children:(0,F.jsxs)(yt,{$active:A?.overviewBanner===n.id,onClick:()=>void Q({overviewBanner:n.id}),title:O(n.name),type:`button`,children:[(0,F.jsx)(rt,{poster:n.poster,source:n.id,theme:e}),(0,F.jsx)(xt,{children:(0,F.jsx)(t,{size:11})})]})},n.id)),(A?.overviewBanners??[]).map(t=>(0,F.jsxs)(vt,{children:[(0,F.jsx)(yt,{$active:A?.overviewBanner===t||A?.overviewBanner===`url:${t}`,onClick:()=>void Q({overviewBanner:w(t)?`url:${t}`:t}),title:t,type:`button`,children:(0,F.jsx)(rt,{source:t,theme:e})}),(0,F.jsx)(bt,{onClick:()=>_n(t),title:O(`remove`),type:`button`,children:(0,F.jsx)(r,{size:10})})]},t)),(0,F.jsxs)(jt,{onClick:()=>void mn(),title:O(`add_banner`),type:`button`,children:[(0,F.jsx)(v,{size:18}),(0,F.jsx)(`span`,{children:O(`add_banner`)})]})]}),(0,F.jsxs)(ht,{children:[(0,F.jsx)(gt,{onChange:e=>et(e.target.value),onKeyDown:e=>{e.key===`Enter`&&hn()},placeholder:`https://…`,value:R}),(0,F.jsx)(_t,{disabled:!w(R),onClick:()=>void hn(),type:`button`,children:O(`add_url`)})]})]}),(0,F.jsx)(Ne,{ref:on,$columns:fn,children:X.map(e=>(0,F.jsx)(tt,{count:Z.length,index:Z.indexOf(e.id),onMove:t=>vn(e.id,t),onRemove:()=>wn(e.id),onRename:t=>yn(e.id,t),onSetIcon:t=>Tn(e.id,t),onSetSize:t=>Sn(e.id,t),onSetView:t=>bn(e.id,t),onTogglePin:()=>xn(e.id),panel:e},e.id))})]}),en&&L&&(0,F.jsx)(it,{height:q,offset:qt,onCancel:()=>tn(!1),onSave:e=>{Q({overviewBannerOffset:e}),tn(!1)},source:L,video:I}),K&&(0,F.jsx)(Se,{directory:l,extraItems:K.extraItems,menu:{x:K.x,y:K.y,paths:[K.target.path]},onClose:()=>Rt(null),onCopy:(e,t)=>void xe(e,t),onAddToTray:Le,onAddFavorite:Re,onRemoveFavorite:ze,favoritePaths:Be,onExtractArchive:He,onOpenAsArchive:Ue,onAddToStartMenu:Ge,onOpen:an,onOpenFile:e=>je?je(e):void ie(e),platform:D,shortcuts:ue(),target:K.target})]})})}export{nt as n,G as t};