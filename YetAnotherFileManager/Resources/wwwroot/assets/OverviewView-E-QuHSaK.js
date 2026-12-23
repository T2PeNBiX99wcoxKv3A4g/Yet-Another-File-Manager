import{Ai as e,En as t,Fi as n,Fn as r,Gn as i,J as a,Ln as o,Lt as s,Mn as c,Ni as l,Nr as u,Pi as d,Si as f,St as p,Ti as m,Ur as h,Ut as g,Vn as _,Vr as v,Zt as y,_t as b,c as x,d as S,et as ee,f as te,g as ne,gn as re,h as ie,ki as C,l as ae,m as oe,o as se,p as ce,s as le,tr as ue,tt as de,ut as et,vt as tt,wn as nt,xi as w,zn as rt}from"./scrollbars-BU36pviU.js";import{A as it,B as at,Bn as ot,C as st,D as ct,Dt as lt,E as ut,En as dt,Ft as en,M as tn,N as nn,Nn as rn,O as an,P as on,Pt as sn,Rn as cn,S as ln,Sn as T,T as un,Wt as dn,Xn as er,Xt as tr,_ as E,b as D,bt as nr,d as rr,f as O,g as ir,h as k,j as ar,k as A,kn as or,m as j,p as sr,rt as cr,tt as lr,u as M,v as N,vt as ur,w as P,x as dr,y as F,yt as ei}from"./main-CO3EXyp3.js";import{t as ti}from"./textSearch-CWa8SqyQ.js";var I=n(l(),1),L=f();function R({iconSize:e,gridSize:t,onChange:n}){let r=w(),[a,o]=I.useState(!1),s=I.useRef(null),l=ur();return b(s,()=>o(!1),{enabled:a,escape:!0}),L.jsxs(ni,{ref:s,children:[L.jsx(z,{$active:a,onClick:()=>o(e=>!e),title:r(`view`),type:`button`,children:L.jsx(i,{size:12})}),a&&L.jsxs(oe,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[L.jsxs(ce,{children:[L.jsxs(ie,{children:[L.jsx(c,{size:12}),r(`view`)]}),L.jsx(te,{onClick:()=>o(!1),title:r(`close`),type:`button`,children:L.jsx(y,{size:10})})]}),L.jsx(S,{$gap:`8px`,$padding:`10px 12px 12px`,children:L.jsxs(ri,{children:[L.jsxs(B,{children:[L.jsxs(V,{children:[L.jsx(nt,{size:11}),r(`list_icon_size`),L.jsxs(ii,{children:[e,`px`]})]}),L.jsxs(H,{children:[L.jsx(ee,{$fill:de(e,16,48),"aria-label":r(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),L.jsx(U,{"aria-label":r(`reset`),disabled:e===l.iconSize,onClick:()=>n({iconSize:l.iconSize}),title:r(`reset`),type:`button`,children:L.jsx(_,{size:11})})]})]}),L.jsxs(B,{children:[L.jsxs(V,{children:[L.jsx(re,{size:11}),r(`grid_size`),L.jsxs(ii,{children:[t,`px`]})]}),L.jsxs(H,{children:[L.jsx(ee,{$fill:de(t,100,260),"aria-label":r(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),L.jsx(U,{"aria-label":r(`reset`),disabled:t===l.gridSize,onClick:()=>n({gridSize:l.gridSize}),title:r(`reset`),type:`button`,children:L.jsx(_,{size:11})})]})]})]})})]})]})}var ni=C.div`
    position: relative;
    display: inline-flex;
`,z=C(ne)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,ri=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${tt}
`,B=C.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,V=C.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,ii=C.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,H=C.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,U=C.button`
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
`;function ai({panel:e,index:t,count:n,onMove:r,onRename:i,onSetView:a,onTogglePin:c,onRemove:l,onSetIcon:u,onSetSize:d}){let f=w(),{editing:p,panelSizes:m,iconEditor:h,setIconEditor:g}=A(),_=O(e.kind),v=_.overviewBody,b=_.overviewActions,x=m[e.id]??ur(),S=h?.kind===`panel`&&h.id===e.id;return L.jsxs(un,{children:[L.jsxs(k,{children:[L.jsxs(E,{children:[L.jsxs(N,{children:[p?L.jsx(D,{onClick:()=>g(S?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:f(`change_icon`),type:`button`,children:L.jsx(M,{panel:e,size:15})}):L.jsx(M,{panel:e,size:15}),S&&L.jsx(at,{onPick:e=>u(e),value:e.icon})]}),p?L.jsx(ct,{defaultValue:e.title,onBlur:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):L.jsx(ut,{children:f(e.title)})]}),L.jsxs(ir,{children:[!p&&b&&L.jsx(b,{panel:e}),p&&L.jsxs(L.Fragment,{children:[L.jsx(F,{$active:e.pinned,onClick:c,title:e.pinned?f(`unpin_from_the_sidebar`):f(`pin_to_the_sidebar`),type:`button`,children:L.jsx(o,{size:12})}),L.jsx(F,{$active:e.view===`list`,onClick:()=>a(`list`),title:f(`list`),type:`button`,children:L.jsx(nt,{size:13})}),L.jsx(F,{$active:e.view===`grid`,onClick:()=>a(`grid`),title:f(`grid`),type:`button`,children:L.jsx(re,{size:13})}),_.resizable&&L.jsx(R,{gridSize:x.gridSize,iconSize:x.iconSize,onChange:d}),L.jsx(F,{disabled:t===0,onClick:()=>r(-1),title:f(`move_up`),type:`button`,children:L.jsx(s,{size:12})}),L.jsx(F,{disabled:t===n-1,onClick:()=>r(1),title:f(`move_down`),type:`button`,children:L.jsx(s,{size:12})}),L.jsx(F,{onClick:l,title:f(`remove_panel`),type:`button`,children:L.jsx(y,{size:12})})]})]})]}),_.selfFramed?L.jsx(v,{panel:e}):L.jsx(P,{children:L.jsx(v,{panel:e})})]})}var oi=d({OverviewView:()=>q});function si({source:e,poster:t,theme:n}){let r=u(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=er(a,0,i?`.${i}`:``),s=t??x(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?L.jsx(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):L.jsx(`img`,{alt:``,src:s}):null}function ci({source:e,video:t,height:n,offset:r,onCancel:i,onSave:o}){let s=w(),c=I.useRef(null),l=I.useRef(!1),[u,d]=I.useState(null),[f,p]=I.useState(null),[m,h]=I.useState(0),g=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},_=f&&u?Math.min(f.height,n*(f.width/u.width)):0,v=Math.max(0,(f?.height??0)-_);I.useEffect(()=>{f&&u&&!l.current&&(l.current=!0,h(Math.min(v,Math.max(0,r*v))))},[f,u,v,r]),I.useEffect(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),I.useEffect(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let b=a({axis:`y`,min:0,max:v,value:m,onChange:h});return L.jsx(G,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:L.jsxs(ro,{children:[L.jsxs(K,{children:[L.jsx(`span`,{children:s(`adjust_banner_framing`)}),L.jsx(uo,{onClick:i,title:s(`cancel`),type:`button`,children:L.jsx(y,{size:12})})]}),L.jsx(io,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),L.jsxs(ao,{children:[t?L.jsx(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):L.jsx(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{c.current=e},src:e}),_>0&&L.jsx(oo,{onPointerCancel:b.onPointerCancel,onPointerDown:b.onPointerDown,onPointerMove:b.onPointerMove,onPointerUp:b.onPointerUp,style:{height:_,top:m},children:L.jsx(so,{})})]}),L.jsxs(co,{children:[L.jsx(lo,{onClick:i,type:`button`,children:s(`cancel`)}),L.jsx(lo,{$primary:!0,onClick:()=>o(v>0?m/v:r),type:`button`,children:s(`save`)})]})]})})}var li=120,W=200,ui=C.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,di=C.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,ea=C.div`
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
`,ta=C.div`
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
`,na=C.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,ra=C.section`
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
`,ia=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,aa=C.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,oa=C.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,sa=C.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,ca=C.input`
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
`,la=C.button`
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
`,ua=C.div`
    position: relative;
    width: 132px;
    height: 72px;
`,da=C.button`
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
`,eo=C.button`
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
`,to=C.span`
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
`,no=C.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,G=C.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,ro=C.div`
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
`,K=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,io=C.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,ao=C.div`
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
`,oo=C.div`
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
`,so=C.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,co=C.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,lo=C.button`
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
`,uo=C.button`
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
`,es=C.button`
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
`,ts=68,ns=C.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:t})=>t?e`
            position: absolute;
            z-index: 10;
            top: ${ts}px;
            right: 18px;
            padding: 4px;
            ${p}
        `:`padding-bottom: 14px;`}
`,rs=C.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,is=C.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,as=C(et)`
    margin-bottom: 12px;
`;function q({theme:e,places:n,drives:i,recent:o,recentLimit:s,homePath:c,historyVersion:l,onOpen:d,onPlacesChanged:f,onRecentCleared:p,onLayoutChanged:b,onHistoryChanged:S,onDrivesChanged:ee,visibilityVersion:te=0,find:ne,onSearchMatches:re,readOnly:ie=!1,onPick:C,selectCards:oe=!1,onSelectionChange:ce,onAddToTray:de,onAddFavorite:et,onRemoveFavorite:tt,favoritePaths:nt,onExtractArchive:at,onOpenAsArchive:ct,onAddToStartMenu:ut,settingsVersion:un=0,platform:E}){let D=w(),[O,ir]=I.useState(!1),[k,A]=I.useState(null),M=k?.overviewBanner??null,N=M?.startsWith(`builtin:`)??!1,P=M?.startsWith(`url:`)?M.slice(4):u(M)?M:null,R=N||P?``:M??``,ni=N?``:P?P.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:R.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,z=N?ae(M):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(ni),ri=er(R.length>0?R:null,0,ni?`.${ni}`:``),B=M?x(M,e)??P??ri:null,[V,ii]=I.useState(``),[H,U]=I.useState(null),[oi,G]=I.useState(!1),[ro,K]=I.useState(null),[io,ao]=I.useState(null),[oo,so]=I.useState(null),[co,lo]=I.useState(null),[uo,ts]=I.useState(null),[q,os]=I.useState(ei),ss=cr(`overview`),[J,cs]=I.useState(null),[ls,us]=I.useState(null),ds=I.useRef(null),ec=I.useRef(null),tc=I.useRef(null),Y=ls??k?.overviewBannerHeight??rn().overviewBannerHeight,[nc,rc]=I.useState(0),[ic,X]=I.useState(null),ac=Math.min(1,Math.max(0,k?.overviewBannerOffset??rn().overviewBannerOffset)),oc=Y+W,sc=ic&&nc>0?ic.height*(nc/ic.width):oc,cc=sc>0&&sc<oc+240?(oc+240)/sc:1,lc=Math.max(1,Math.round(nc*cc)),uc=Math.max(0,sc*cc-oc),dc=Math.min(li,uc/2,Math.max(20,Y*.42)),el=dc+ac*Math.max(0,uc-dc*2),[tl,nl]=I.useState(!1),rl=(e,t=!1)=>oe?(lo(e),ts({path:e,isDirectory:t}),ce?.([e]),!0):!1,il=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),lo(t),ts({path:t,isDirectory:n}),cs({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};I.useEffect(()=>(lr(`overview`,uo?(e,t)=>cs({x:e,y:t,target:uo}):null),()=>lr(`overview`,null)),[uo]);let al=(e,t)=>d(e,t);I.useEffect(()=>{cn().then(A,()=>A(null))},[un]),I.useEffect(()=>{nr(q)},[q]),I.useEffect(()=>{let e=ds.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),I.useEffect(()=>{if(N&&!z){X({width:1920,height:1080});return}X(null);let e=tc.current;e?.complete&&e.naturalWidth>0&&X({width:e.naturalWidth,height:e.naturalHeight})},[M,N,z]),I.useEffect(()=>{let e=ec.current;if(!e)return;let t=()=>rc(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[k?.overviewBanner]),I.useEffect(()=>{if(!H)return;let e=()=>U(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||U(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[H]),I.useEffect(()=>{if(!oi)return;let e=()=>G(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[oi]);let Z=ar(k,c,E),Q=Z.map(e=>e.id),ol=I.useRef(null),sl=e=>H?.kind===`place`&&H.id===e;I.useEffect(()=>{if(!m.available)return;let e=Z.filter(e=>e.kind===`folder`).map(e=>e.path??c).filter(e=>e.length>0);return m.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>m.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),c]),ti(ol,ne??null,`section`,re??(()=>void 0),[o.length,n.length,i.length,te]);let cl=async(e,t)=>{let n={...k?.placeIcons};t?n[e]=t:delete n[e],U(null),await $({placeIcons:n}),f(await T())},ll=async(e,t)=>{let n={...k?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],ao(null),await $({placeNames:n}),f(await T())},ul=e=>{it(e)&&(so(null),K({drive:e,label:e.label||`Local Disk`}))},dl=async()=>{if(!ro)return;let{drive:e,label:t}=ro;K(null);let n=await or(e.name,t.trim());n.ok?(so(null),ee?.()):so(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},eu=k?.overviewColumns??rn().overviewColumns,$=async e=>{if(!k)return;let t={...k,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[],overviewPanelCatalog:[...nn(E)]};A(await ot(t)),b?.()},tu=async()=>{await $({overviewPanels:[...tn(E)],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),f(await T()),ir(!1),os({})},nu=async()=>{let e=await sn([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=k?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},ru=async()=>{let e=V.trim();if(!k||!u(e))return;let t=k.overviewBanners??[];ii(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},iu=()=>void $({overviewBanner:``}),au=e=>void $({overviewBanners:(k?.overviewBanners??[]).filter(t=>t!==e),...k?.overviewBanner===e||k?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),ou=a({axis:`y`,min:120,max:900,value:Y,onChange:us,onCommit:e=>void $({overviewBannerHeight:e})}),su=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},cu=(e,t)=>{let n={...k?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},lu=(e,t)=>void $({overviewViews:{...k?.overviewViews,[e]:t}}),uu=e=>{let t=k?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},du=(e,t)=>os(n=>({...n,[e]:{...n[e]??ur(),...t}})),ed=e=>{os(t=>{let n={...t};return delete n[e],n})},td=e=>{U(null);let t=t=>{let n={...t};return delete n[e],n},n=k?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(k?.overviewTitles),overviewViews:t(k?.overviewViews),overviewIcons:t(k?.overviewIcons),panelPlaces:t(k?.panelPlaces)}),ed(e)},nd=(e,t)=>{let n={...k?.overviewIcons};t?n[e]=t:delete n[e],U(null),$({overviewIcons:n})},rd=async e=>{if(!k||!on(e,E))return;if(e===`folder`){let e=await en(c||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},id=async e=>{let t=await en();if(!t)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...n.map(e=>e.path),t])]}),f(await T());return}let r=e.places??[];r.some(e=>h(e,t))||await $({panelPlaces:{...k?.panelPlaces,[e.id]:[...r,t]}})},ad=async(e,t)=>{U(null),e.id===`quick`?(await $({quickAccess:n.filter(e=>!h(e.path,t)).map(e=>e.path)}),f(await T())):await $({panelPlaces:{...k?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!h(e,t))}})},od=async(e,t,r)=>{if(h(t,r))return;let i=e.id===`quick`?n.map(e=>e.path):e.places??[],a=i.findIndex(e=>h(e,t)),o=i.findIndex(e=>h(e,r));if(a<0||o<0)return;let s=[...i],[c]=s.splice(a,1);s.splice(o,0,c),e.id===`quick`?(await $({quickAccess:s}),f(await T())):await $({panelPlaces:{...k?.panelPlaces,[e.id]:s}})},sd={places:n,drives:i,recent:o,recentLimit:s,homePath:c,platform:E,historyVersion:l,visibilityVersion:te,settings:k,editing:O,readOnly:ie,selectCards:oe,selectedPath:co,panelSizes:q,iconEditor:H,placeRename:io,driveRename:ro,pickCard:rl,openCardMenu:il,save:$,onOpen:d,onSelectionChange:ce,onPick:C,onRecentCleared:p,onHistoryChanged:S,onPlacesChanged:f,setIconEditor:U,isPlaceIconOpen:sl,setPlaceIcon:cl,setPlaceRename:ao,renamePlaceName:ll,setDriveRename:K,startDriveRename:ul,applyDriveRename:dl,addPlace:id,removePlace:ad,placeDrop:(e,t)=>({draggable:O,onDragOver:e=>{O&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{O&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{O&&(n.preventDefault(),od(e,n.dataTransfer.getData(`text/plain`),t))}})};return L.jsx(an.Provider,{value:sd,children:L.jsxs(ui,{$flush:!!k?.overviewBanner,ref:ds,children:[!ie&&L.jsxs(ns,{$overlay:!!k?.overviewBanner,children:[L.jsx(rs,{role:`group`,title:D(`columns`),children:[1,2,3,4,5].map(e=>L.jsx(is,{$active:eu===e,onClick:()=>void $({overviewColumns:e}),title:v(D,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),O&&L.jsxs(sr,{children:[L.jsxs(j,{onClick:()=>G(e=>!e),onPointerDown:e=>e.stopPropagation(),title:D(`add_a_panel`),type:`button`,children:[L.jsx(rt,{size:12}),D(`add_panel`)]}),oi&&L.jsx(dr,{onPointerDown:e=>e.stopPropagation(),children:rr(E).map(e=>L.jsx(ln,{onClick:()=>{G(!1),rd(e.kind)},type:`button`,children:D(e.addLabel??e.title)},e.kind))})]}),O&&L.jsxs(j,{onClick:()=>void tu(),title:D(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[L.jsx(_,{size:12}),D(`restore_default_panels`)]}),ss.available&&L.jsx(F,{onClick:e=>ss.open(e.clientX,e.clientY),title:D(`selection_menu`),type:`button`,children:L.jsx(t,{size:14})}),L.jsxs(j,{onClick:()=>{ir(e=>!e),G(!1),U(null),ao(null),K(null)},title:D(O?`done`:`edit`),type:`button`,children:[O?L.jsx(g,{size:13}):L.jsx(r,{size:13}),D(O?`done`:`edit`)]})]}),oo&&L.jsx(as,{children:oo}),k?.overviewBanner&&L.jsxs(di,{ref:ec,style:{height:`${Y}px`,"--banner-image-width":`${lc}px`,"--banner-image-shift":`${el}px`,"--banner-travel":`${dc}px`,"--banner-overlap":`0px`},children:[L.jsx(ea,{children:z?L.jsx(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&X({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:B??void 0}):L.jsx(`img`,{alt:``,onLoad:e=>{let t=N?1920:e.currentTarget.naturalWidth||1920,n=N?1080:e.currentTarget.naturalHeight||1080;X({width:t,height:n})},ref:tc,src:B??void 0})}),O&&L.jsx(ta,{onDoubleClick:()=>{us(null),$({overviewBannerHeight:220})},onPointerCancel:ou.onPointerCancel,onPointerDown:ou.onPointerDown,onPointerMove:ou.onPointerMove,onPointerUp:ou.onPointerUp,title:D(`drag_to_resize_double_click_to_reset`)})]}),L.jsxs(na,{$offset:k?.overviewBanner?100:0,children:[O&&L.jsxs(ra,{children:[L.jsxs(ia,{children:[L.jsx(aa,{children:D(`banners`)}),k?.overviewBanner&&L.jsxs(j,{onClick:()=>nl(!0),title:D(`adjust_framing`),type:`button`,children:[L.jsx(r,{size:12}),D(`adjust_framing`)]})]}),L.jsxs(oa,{children:[L.jsx(ua,{children:L.jsx(da,{$active:!k?.overviewBanner,onClick:iu,title:D(`no_banner`),type:`button`,children:L.jsxs(no,{children:[L.jsx(y,{size:16}),L.jsx(`span`,{children:D(`no_banner`)})]})})}),le.map(t=>L.jsx(ua,{children:L.jsx(da,{$active:k?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:`${D(t.concept)} · ${D(t.preset)}`,type:`button`,children:L.jsx(si,{source:t.id,theme:e})})},t.id)),se.map(t=>L.jsx(ua,{children:L.jsxs(da,{$active:k?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:D(t.name),type:`button`,children:[L.jsx(si,{poster:t.poster,source:t.id,theme:e}),L.jsx(to,{children:L.jsx(ue,{size:11})})]})},t.id)),(k?.overviewBanners??[]).map(t=>L.jsxs(ua,{children:[L.jsx(da,{$active:k?.overviewBanner===t||k?.overviewBanner===`url:${t}`,onClick:()=>void $({overviewBanner:u(t)?`url:${t}`:t}),title:t,type:`button`,children:L.jsx(si,{source:t,theme:e})}),L.jsx(eo,{onClick:()=>au(t),title:D(`remove`),type:`button`,children:L.jsx(y,{size:10})})]},t)),L.jsxs(es,{onClick:()=>void nu(),title:D(`add_banner`),type:`button`,children:[L.jsx(rt,{size:18}),L.jsx(`span`,{children:D(`add_banner`)})]})]}),L.jsxs(sa,{children:[L.jsx(ca,{onChange:e=>ii(e.target.value),onKeyDown:e=>{e.key===`Enter`&&ru()},placeholder:`https://…`,value:V}),L.jsx(la,{disabled:!u(V),onClick:()=>void ru(),type:`button`,children:D(`add_url`)})]})]}),L.jsx(st,{ref:ol,$columns:eu,children:Z.map(e=>L.jsx(ai,{count:Q.length,index:Q.indexOf(e.id),onMove:t=>su(e.id,t),onRemove:()=>td(e.id),onRename:t=>cu(e.id,t),onSetIcon:t=>nd(e.id,t),onSetSize:t=>du(e.id,t),onSetView:t=>lu(e.id,t),onTogglePin:()=>uu(e.id),panel:e},e.id))})]}),tl&&B&&L.jsx(ci,{height:Y,offset:ac,onCancel:()=>nl(!1),onSave:e=>{$({overviewBannerOffset:e}),nl(!1)},source:B,video:z}),J&&L.jsx(lt,{directory:c,extraItems:J.extraItems,menu:{x:J.x,y:J.y,paths:[J.target.path]},onClose:()=>cs(null),onCopy:(e,t)=>void tr(e,t),onAddToTray:de,onAddFavorite:et,onRemoveFavorite:tt,favoritePaths:nt,onExtractArchive:at,onOpenAsArchive:ct,onAddToStartMenu:ut,onOpen:al,onOpenFile:e=>C?C(e):void dt(e),platform:E,shortcuts:dn(),target:J.target})]})})}export{oi as n,q as t};