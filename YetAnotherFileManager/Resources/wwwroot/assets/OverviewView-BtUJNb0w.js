import{Br as e,En as t,Fn as n,Gn as r,Hr as i,J as a,Ln as o,Lt as s,Mi as c,Mn as l,Mr as u,Ni as d,Oi as f,Pi as p,St as m,Ut as h,Vn as g,Zt as _,_t as v,bi as ee,c as y,d as b,et as x,f as te,g as ne,gn as re,h as ie,ki as ae,l as oe,m as se,o as ce,p as le,s as ue,tr as de,tt as et,ut as tt,vt as nt,wi as rt,wn as it,xi as at,zn as ot}from"./scrollbars-C0UqbDr_.js";import{A as st,B as ct,Bn as lt,C as ut,D as dt,Dt as en,E as tn,En as nn,Ft as rn,M as an,N as on,Nn as sn,O as cn,P as ln,Pt as un,Rn as dn,S as er,Sn as S,T as tr,Wt as nr,Xn as rr,Xt as ir,_ as C,b as w,bt as ar,d as or,f as T,g as sr,h as E,j as cr,k as D,kn as lr,m as O,p as ur,rt as dr,tt as ei,u as k,v as A,vt as ti,w as j,x as ni,y as M,yt as ri}from"./main-DuzNZTM5.js";import{t as ii}from"./textSearch-BCpQCZC5.js";var N=p(c(),1),P=at();function F({iconSize:e,gridSize:t,onChange:n}){let i=ee(),[a,o]=N.useState(!1),s=N.useRef(null),c=ti();return v(s,()=>o(!1),{enabled:a,escape:!0}),P.jsxs(I,{ref:s,children:[P.jsx(L,{$active:a,onClick:()=>o(e=>!e),title:i(`view`),type:`button`,children:P.jsx(r,{size:12})}),a&&P.jsxs(se,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[P.jsxs(le,{children:[P.jsxs(ie,{children:[P.jsx(l,{size:12}),i(`view`)]}),P.jsx(te,{onClick:()=>o(!1),title:i(`close`),type:`button`,children:P.jsx(_,{size:10})})]}),P.jsx(b,{$gap:`8px`,$padding:`10px 12px 12px`,children:P.jsxs(ai,{children:[P.jsxs(R,{children:[P.jsxs(z,{children:[P.jsx(it,{size:11}),i(`list_icon_size`),P.jsxs(B,{children:[e,`px`]})]}),P.jsxs(V,{children:[P.jsx(x,{$fill:et(e,16,48),"aria-label":i(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),P.jsx(H,{"aria-label":i(`reset`),disabled:e===c.iconSize,onClick:()=>n({iconSize:c.iconSize}),title:i(`reset`),type:`button`,children:P.jsx(g,{size:11})})]})]}),P.jsxs(R,{children:[P.jsxs(z,{children:[P.jsx(re,{size:11}),i(`grid_size`),P.jsxs(B,{children:[t,`px`]})]}),P.jsxs(V,{children:[P.jsx(x,{$fill:et(t,100,260),"aria-label":i(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),P.jsx(H,{"aria-label":i(`reset`),disabled:t===c.gridSize,onClick:()=>n({gridSize:c.gridSize}),title:i(`reset`),type:`button`,children:P.jsx(g,{size:11})})]})]})]})})]})]})}var I=f.div`
    position: relative;
    display: inline-flex;
`,L=f(ne)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,ai=f.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${nt}
`,R=f.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,z=f.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,B=f.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,V=f.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,H=f.button`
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
`;function oi({panel:e,index:t,count:n,onMove:r,onRename:i,onSetView:a,onTogglePin:c,onRemove:l,onSetIcon:u,onSetSize:d}){let f=ee(),{editing:p,panelSizes:m,iconEditor:h,setIconEditor:g}=D(),v=T(e.kind),y=v.overviewBody,b=v.overviewActions,x=m[e.id]??ti(),te=h?.kind===`panel`&&h.id===e.id;return P.jsxs(tr,{children:[P.jsxs(E,{children:[P.jsxs(C,{children:[P.jsxs(A,{children:[p?P.jsx(w,{onClick:()=>g(te?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:f(`change_icon`),type:`button`,children:P.jsx(k,{panel:e,size:15})}):P.jsx(k,{panel:e,size:15}),te&&P.jsx(ct,{onPick:e=>u(e),value:e.icon})]}),p?P.jsx(dt,{defaultValue:e.title,onBlur:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):P.jsx(tn,{children:f(e.title)})]}),P.jsxs(sr,{children:[!p&&b&&P.jsx(b,{panel:e}),p&&P.jsxs(P.Fragment,{children:[P.jsx(M,{$active:e.pinned,onClick:c,title:e.pinned?f(`unpin_from_the_sidebar`):f(`pin_to_the_sidebar`),type:`button`,children:P.jsx(o,{size:12})}),P.jsx(M,{$active:e.view===`list`,onClick:()=>a(`list`),title:f(`list`),type:`button`,children:P.jsx(it,{size:13})}),P.jsx(M,{$active:e.view===`grid`,onClick:()=>a(`grid`),title:f(`grid`),type:`button`,children:P.jsx(re,{size:13})}),v.resizable&&P.jsx(F,{gridSize:x.gridSize,iconSize:x.iconSize,onChange:d}),P.jsx(M,{disabled:t===0,onClick:()=>r(-1),title:f(`move_up`),type:`button`,children:P.jsx(s,{size:12})}),P.jsx(M,{disabled:t===n-1,onClick:()=>r(1),title:f(`move_down`),type:`button`,children:P.jsx(s,{size:12})}),P.jsx(M,{onClick:l,title:f(`remove_panel`),type:`button`,children:P.jsx(_,{size:12})})]})]})]}),v.selfFramed?P.jsx(y,{panel:e}):P.jsx(j,{children:P.jsx(y,{panel:e})})]})}var U=d({OverviewView:()=>q});function si({source:e,poster:t,theme:n}){let r=u(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=rr(a,0,i?`.${i}`:``),s=t??y(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?P.jsx(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):P.jsx(`img`,{alt:``,src:s}):null}function ci({source:e,video:t,height:n,offset:r,onCancel:i,onSave:o}){let s=ee(),c=N.useRef(null),l=N.useRef(!1),[u,d]=N.useState(null),[f,p]=N.useState(null),[m,h]=N.useState(0),g=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},v=f&&u?Math.min(f.height,n*(f.width/u.width)):0,y=Math.max(0,(f?.height??0)-v);N.useEffect(()=>{f&&u&&!l.current&&(l.current=!0,h(Math.min(y,Math.max(0,r*y))))},[f,u,y,r]),N.useEffect(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),N.useEffect(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let b=a({axis:`y`,min:0,max:y,value:m,onChange:h});return P.jsx(G,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:P.jsxs(ro,{children:[P.jsxs(K,{children:[P.jsx(`span`,{children:s(`adjust_banner_framing`)}),P.jsx(uo,{onClick:i,title:s(`cancel`),type:`button`,children:P.jsx(_,{size:12})})]}),P.jsx(io,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),P.jsxs(ao,{children:[t?P.jsx(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):P.jsx(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{c.current=e},src:e}),v>0&&P.jsx(oo,{onPointerCancel:b.onPointerCancel,onPointerDown:b.onPointerDown,onPointerMove:b.onPointerMove,onPointerUp:b.onPointerUp,style:{height:v,top:m},children:P.jsx(so,{})})]}),P.jsxs(co,{children:[P.jsx(lo,{onClick:i,type:`button`,children:s(`cancel`)}),P.jsx(lo,{$primary:!0,onClick:()=>o(y>0?m/y:r),type:`button`,children:s(`save`)})]})]})})}var li=120,W=200,ui=f.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,di=f.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,ea=f.div`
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
`,ta=f.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${150}px);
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
`,na=f.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,ra=f.section`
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
`,ia=f.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,aa=f.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,oa=f.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,sa=f.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,ca=f.input`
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
`,la=f.button`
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
`,ua=f.div`
    position: relative;
    width: 132px;
    height: 72px;
`,da=f.button`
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
`,eo=f.button`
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
`,to=f.span`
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
`,no=f.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,G=f.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,ro=f.div`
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
`,K=f.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,io=f.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,ao=f.div`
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
`,oo=f.div`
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
`,so=f.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,co=f.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,lo=f.button`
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
`,uo=f.button`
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
`,es=f.button`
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
`,ts=68,ns=f.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?ae`
            position: absolute;
            z-index: 10;
            top: ${ts}px;
            right: 18px;
            padding: 4px;
            ${m}
        `:`padding-bottom: 14px;`}
`,rs=f.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,is=f.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,as=f(tt)`
    margin-bottom: 12px;
`;function q({theme:r,places:o,drives:s,recent:c,recentLimit:l,homePath:d,historyVersion:f,onOpen:p,onPlacesChanged:m,onRecentCleared:v,onLayoutChanged:b,onHistoryChanged:x,onDrivesChanged:te,visibilityVersion:ne=0,find:re,onSearchMatches:ie,readOnly:ae=!1,onPick:se,selectCards:le=!1,onSelectionChange:et,onAddToTray:tt,onAddFavorite:nt,onRemoveFavorite:it,favoritePaths:at,onExtractArchive:ct,onOpenAsArchive:dt,onAddToStartMenu:tn,settingsVersion:tr=0,platform:C}){let w=ee(),[T,sr]=N.useState(!1),[E,D]=N.useState(null),k=E?.overviewBanner??null,A=k?.startsWith(`builtin:`)??!1,j=k?.startsWith(`url:`)?k.slice(4):u(k)?k:null,F=A||j?``:k??``,I=A?``:j?j.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:F.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,L=A?oe(k):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(I),ai=rr(F.length>0?F:null,0,I?`.${I}`:``),R=k?y(k,r)??j??ai:null,[z,B]=N.useState(``),[V,H]=N.useState(null),[U,G]=N.useState(!1),[ro,K]=N.useState(null),[io,ao]=N.useState(null),[oo,so]=N.useState(null),[co,lo]=N.useState(null),[uo,ts]=N.useState(null),[q,os]=N.useState(ri),ss=dr(`overview`),[J,cs]=N.useState(null),[ls,us]=N.useState(null),ds=N.useRef(null),ec=N.useRef(null),tc=N.useRef(null),Y=ls??E?.overviewBannerHeight??sn().overviewBannerHeight,[nc,rc]=N.useState(0),[ic,X]=N.useState(null),ac=Math.min(1,Math.max(0,E?.overviewBannerOffset??sn().overviewBannerOffset)),oc=Y+W,sc=ic&&nc>0?ic.height*(nc/ic.width):oc,cc=sc>0&&sc<oc+240?(oc+240)/sc:1,lc=Math.max(1,Math.round(nc*cc)),uc=Math.max(0,sc*cc-oc),dc=Math.min(li,uc/2,Math.max(20,Y*.42)),el=dc+ac*Math.max(0,uc-dc*2),[tl,nl]=N.useState(!1),rl=(e,t=!1)=>le?(lo(e),ts({path:e,isDirectory:t}),et?.([e]),!0):!1,il=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),lo(t),ts({path:t,isDirectory:n}),cs({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};N.useEffect(()=>(ei(`overview`,uo?(e,t)=>cs({x:e,y:t,target:uo}):null),()=>ei(`overview`,null)),[uo]);let al=(e,t)=>p(e,t);N.useEffect(()=>{dn().then(D,()=>D(null))},[tr]),N.useEffect(()=>{ar(q)},[q]),N.useEffect(()=>{let e=ds.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),N.useEffect(()=>{if(A&&!L){X({width:1920,height:1080});return}X(null);let e=tc.current;e?.complete&&e.naturalWidth>0&&X({width:e.naturalWidth,height:e.naturalHeight})},[k,A,L]),N.useEffect(()=>{let e=ec.current;if(!e)return;let t=()=>rc(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[E?.overviewBanner]),N.useEffect(()=>{if(!V)return;let e=()=>H(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||H(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[V]),N.useEffect(()=>{if(!U)return;let e=()=>G(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[U]);let Z=cr(E,d,C),Q=Z.map(e=>e.id),ol=N.useRef(null),sl=e=>V?.kind===`place`&&V.id===e;N.useEffect(()=>{if(!rt.available)return;let e=Z.filter(e=>e.kind===`folder`).map(e=>e.path??d).filter(e=>e.length>0);return rt.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>rt.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),d]),ii(ol,re??null,`section`,ie??(()=>void 0),[c.length,o.length,s.length,ne]);let cl=async(e,t)=>{let n={...E?.placeIcons};t?n[e]=t:delete n[e],H(null),await $({placeIcons:n}),m(await S())},ll=async(e,t)=>{let n={...E?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],ao(null),await $({placeNames:n}),m(await S())},ul=e=>{st(e)&&(so(null),K({drive:e,label:e.label||`Local Disk`}))},dl=async()=>{if(!ro)return;let{drive:e,label:t}=ro;K(null);let n=await lr(e.name,t.trim());n.ok?(so(null),te?.()):so(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},eu=E?.overviewColumns??sn().overviewColumns,$=async e=>{if(!E)return;let t={...E,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[],overviewPanelCatalog:[...on(C)]};D(await lt(t)),b?.()},tu=async()=>{await $({overviewPanels:[...an(C)],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),m(await S()),sr(!1),os({})},nu=async()=>{let e=await un([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=E?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},ru=async()=>{let e=z.trim();if(!E||!u(e))return;let t=E.overviewBanners??[];B(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},iu=()=>void $({overviewBanner:``}),au=e=>void $({overviewBanners:(E?.overviewBanners??[]).filter(t=>t!==e),...E?.overviewBanner===e||E?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),ou=a({axis:`y`,min:120,max:900,value:Y,onChange:us,onCommit:e=>void $({overviewBannerHeight:e})}),su=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},cu=(e,t)=>{let n={...E?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},lu=(e,t)=>void $({overviewViews:{...E?.overviewViews,[e]:t}}),uu=e=>{let t=E?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},du=(e,t)=>os(n=>({...n,[e]:{...n[e]??ti(),...t}})),ed=e=>{os(t=>{let n={...t};return delete n[e],n})},td=e=>{H(null);let t=t=>{let n={...t};return delete n[e],n},n=E?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(E?.overviewTitles),overviewViews:t(E?.overviewViews),overviewIcons:t(E?.overviewIcons),panelPlaces:t(E?.panelPlaces)}),ed(e)},nd=(e,t)=>{let n={...E?.overviewIcons};t?n[e]=t:delete n[e],H(null),$({overviewIcons:n})},rd=async e=>{if(!E||!ln(e,C))return;if(e===`folder`){let e=await rn(d||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},id=async e=>{let t=await rn();if(!t)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...o.map(e=>e.path),t])]}),m(await S());return}let n=e.places??[];n.some(e=>i(e,t))||await $({panelPlaces:{...E?.panelPlaces,[e.id]:[...n,t]}})},ad=async(e,t)=>{H(null),e.id===`quick`?(await $({quickAccess:o.filter(e=>!i(e.path,t)).map(e=>e.path)}),m(await S())):await $({panelPlaces:{...E?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!i(e,t))}})},od=async(e,t,n)=>{if(i(t,n))return;let r=e.id===`quick`?o.map(e=>e.path):e.places??[],a=r.findIndex(e=>i(e,t)),s=r.findIndex(e=>i(e,n));if(a<0||s<0)return;let c=[...r],[l]=c.splice(a,1);c.splice(s,0,l),e.id===`quick`?(await $({quickAccess:c}),m(await S())):await $({panelPlaces:{...E?.panelPlaces,[e.id]:c}})},sd={places:o,drives:s,recent:c,recentLimit:l,homePath:d,platform:C,historyVersion:f,visibilityVersion:ne,settings:E,editing:T,readOnly:ae,selectCards:le,selectedPath:co,panelSizes:q,iconEditor:V,placeRename:io,driveRename:ro,pickCard:rl,openCardMenu:il,save:$,onOpen:p,onSelectionChange:et,onPick:se,onRecentCleared:v,onHistoryChanged:x,onPlacesChanged:m,setIconEditor:H,isPlaceIconOpen:sl,setPlaceIcon:cl,setPlaceRename:ao,renamePlaceName:ll,setDriveRename:K,startDriveRename:ul,applyDriveRename:dl,addPlace:id,removePlace:ad,placeDrop:(e,t)=>({draggable:T,onDragOver:e=>{T&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{T&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{T&&(n.preventDefault(),od(e,n.dataTransfer.getData(`text/plain`),t))}})};return P.jsx(cn.Provider,{value:sd,children:P.jsxs(ui,{$flush:!!E?.overviewBanner,ref:ds,children:[!ae&&P.jsxs(ns,{$overlay:!!E?.overviewBanner,children:[P.jsx(rs,{role:`group`,title:w(`columns`),children:[1,2,3,4,5].map(t=>P.jsx(is,{$active:eu===t,onClick:()=>void $({overviewColumns:t}),title:e(w,t,`k_1_column`,`count_columns`),type:`button`,children:t},t))}),T&&P.jsxs(ur,{children:[P.jsxs(O,{onClick:()=>G(e=>!e),onPointerDown:e=>e.stopPropagation(),title:w(`add_a_panel`),type:`button`,children:[P.jsx(ot,{size:12}),w(`add_panel`)]}),U&&P.jsx(ni,{onPointerDown:e=>e.stopPropagation(),children:or(C).map(e=>P.jsx(er,{onClick:()=>{G(!1),rd(e.kind)},type:`button`,children:w(e.addLabel??e.title)},e.kind))})]}),T&&P.jsxs(O,{onClick:()=>void tu(),title:w(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[P.jsx(g,{size:12}),w(`restore_default_panels`)]}),ss.available&&P.jsx(M,{onClick:e=>ss.open(e.clientX,e.clientY),title:w(`selection_menu`),type:`button`,children:P.jsx(t,{size:14})}),P.jsxs(O,{onClick:()=>{sr(e=>!e),G(!1),H(null),ao(null),K(null)},title:w(T?`done`:`edit`),type:`button`,children:[T?P.jsx(h,{size:13}):P.jsx(n,{size:13}),w(T?`done`:`edit`)]})]}),oo&&P.jsx(as,{children:oo}),E?.overviewBanner&&P.jsxs(di,{ref:ec,style:{height:`${Y}px`,"--banner-image-width":`${lc}px`,"--banner-image-shift":`${el}px`,"--banner-travel":`${dc}px`,"--banner-overlap":`0px`},children:[P.jsx(ea,{children:L?P.jsx(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&X({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:R??void 0}):P.jsx(`img`,{alt:``,onLoad:e=>{let t=A?1920:e.currentTarget.naturalWidth||1920,n=A?1080:e.currentTarget.naturalHeight||1080;X({width:t,height:n})},ref:tc,src:R??void 0})}),T&&P.jsx(ta,{onDoubleClick:()=>{us(null),$({overviewBannerHeight:220})},onPointerCancel:ou.onPointerCancel,onPointerDown:ou.onPointerDown,onPointerMove:ou.onPointerMove,onPointerUp:ou.onPointerUp,title:w(`drag_to_resize_double_click_to_reset`)})]}),P.jsxs(na,{$offset:E?.overviewBanner?100:0,children:[T&&P.jsxs(ra,{children:[P.jsxs(ia,{children:[P.jsx(aa,{children:w(`banners`)}),E?.overviewBanner&&P.jsxs(O,{onClick:()=>nl(!0),title:w(`adjust_framing`),type:`button`,children:[P.jsx(n,{size:12}),w(`adjust_framing`)]})]}),P.jsxs(oa,{children:[P.jsx(ua,{children:P.jsx(da,{$active:!E?.overviewBanner,onClick:iu,title:w(`no_banner`),type:`button`,children:P.jsxs(no,{children:[P.jsx(_,{size:16}),P.jsx(`span`,{children:w(`no_banner`)})]})})}),ue.map(e=>P.jsx(ua,{children:P.jsx(da,{$active:E?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:`${w(e.concept)} · ${w(e.preset)}`,type:`button`,children:P.jsx(si,{source:e.id,theme:r})})},e.id)),ce.map(e=>P.jsx(ua,{children:P.jsxs(da,{$active:E?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:w(e.name),type:`button`,children:[P.jsx(si,{poster:e.poster,source:e.id,theme:r}),P.jsx(to,{children:P.jsx(de,{size:11})})]})},e.id)),(E?.overviewBanners??[]).map(e=>P.jsxs(ua,{children:[P.jsx(da,{$active:E?.overviewBanner===e||E?.overviewBanner===`url:${e}`,onClick:()=>void $({overviewBanner:u(e)?`url:${e}`:e}),title:e,type:`button`,children:P.jsx(si,{source:e,theme:r})}),P.jsx(eo,{onClick:()=>au(e),title:w(`remove`),type:`button`,children:P.jsx(_,{size:10})})]},e)),P.jsxs(es,{onClick:()=>void nu(),title:w(`add_banner`),type:`button`,children:[P.jsx(ot,{size:18}),P.jsx(`span`,{children:w(`add_banner`)})]})]}),P.jsxs(sa,{children:[P.jsx(ca,{onChange:e=>B(e.target.value),onKeyDown:e=>{e.key===`Enter`&&ru()},placeholder:`https://…`,value:z}),P.jsx(la,{disabled:!u(z),onClick:()=>void ru(),type:`button`,children:w(`add_url`)})]})]}),P.jsx(ut,{ref:ol,$columns:eu,children:Z.map(e=>P.jsx(oi,{count:Q.length,index:Q.indexOf(e.id),onMove:t=>su(e.id,t),onRemove:()=>td(e.id),onRename:t=>cu(e.id,t),onSetIcon:t=>nd(e.id,t),onSetSize:t=>du(e.id,t),onSetView:t=>lu(e.id,t),onTogglePin:()=>uu(e.id),panel:e},e.id))})]}),tl&&R&&P.jsx(ci,{height:Y,offset:ac,onCancel:()=>nl(!1),onSave:e=>{$({overviewBannerOffset:e}),nl(!1)},source:R,video:L}),J&&P.jsx(en,{directory:d,extraItems:J.extraItems,menu:{x:J.x,y:J.y,paths:[J.target.path]},onClose:()=>cs(null),onCopy:(e,t)=>void ir(e,t),onAddToTray:tt,onAddFavorite:nt,onRemoveFavorite:it,favoritePaths:at,onExtractArchive:ct,onOpenAsArchive:dt,onAddToStartMenu:tn,onOpen:al,onOpenFile:e=>se?se(e):void nn(e),platform:C,shortcuts:nr(),target:J.target})]})})}export{U as n,q as t};