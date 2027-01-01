import{An as e,Ct as t,Ei as n,Et as r,Gn as i,Gr as a,In as o,J as s,Li as c,Lr as l,Ni as u,On as d,Pi as f,Ri as p,St as m,Ti as h,Un as g,Vn as _,Vt as v,Yn as y,ar as b,bn as x,c as S,d as C,et as w,f as ee,g as te,h as ne,ht as re,ki as ie,l as ae,m as oe,o as se,p as ce,qr as T,qt as le,s as ue,tn as E,tt as de,zi as et,zn as tt}from"./scrollbars-D52j5MTj.js";import{A as nt,An as rt,B as it,C as at,Cn as ot,D as st,E as ct,En as lt,Fn as ut,Ln as dt,M as en,Mt as tn,N as nn,O as rn,P as an,S as on,T as sn,Vt as cn,_ as D,b as O,bt as ln,d as un,f as k,g as dn,h as A,j as er,jt as tr,k as nr,m as j,p as rr,qn as ir,qt as ar,rt as or,tt as sr,u as M,v as N,vt as cr,w as P,wt as lr,x as ur,y as F,yn as I,yt as dr}from"./main-DdNz3Q6G.js";import{t as ei}from"./textSearch-BIEn5f6f.js";var L=et(c(),1),R=n();function ti({iconSize:e,gridSize:t,onChange:n}){let r=h(),[a,s]=L.useState(!1),c=L.useRef(null),l=cr();return m(c,()=>s(!1),{enabled:a,escape:!0}),R.jsxs(ni,{ref:c,children:[R.jsx(z,{$active:a,onClick:()=>s(e=>!e),title:r(`view`),type:`button`,children:R.jsx(y,{size:12})}),a&&R.jsxs(oe,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[R.jsxs(ce,{children:[R.jsxs(ne,{children:[R.jsx(o,{size:12}),r(`view`)]}),R.jsx(ee,{onClick:()=>s(!1),title:r(`close`),type:`button`,children:R.jsx(E,{size:10})})]}),R.jsx(C,{$gap:`8px`,$padding:`10px 12px 12px`,children:R.jsxs(ri,{children:[R.jsxs(B,{children:[R.jsxs(V,{children:[R.jsx(d,{size:11}),r(`list_icon_size`),R.jsxs(ii,{children:[e,`px`]})]}),R.jsxs(H,{children:[R.jsx(w,{$fill:de(e,16,48),"aria-label":r(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),R.jsx(U,{"aria-label":r(`reset`),disabled:e===l.iconSize,onClick:()=>n({iconSize:l.iconSize}),title:r(`reset`),type:`button`,children:R.jsx(i,{size:11})})]})]}),R.jsxs(B,{children:[R.jsxs(V,{children:[R.jsx(x,{size:11}),r(`grid_size`),R.jsxs(ii,{children:[t,`px`]})]}),R.jsxs(H,{children:[R.jsx(w,{$fill:de(t,100,260),"aria-label":r(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),R.jsx(U,{"aria-label":r(`reset`),disabled:t===l.gridSize,onClick:()=>n({gridSize:l.gridSize}),title:r(`reset`),type:`button`,children:R.jsx(i,{size:11})})]})]})]})})]})]})}var ni=u.div`
    position: relative;
    display: inline-flex;
`,z=u(te)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,ri=u.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${t}
`,B=u.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,V=u.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,ii=u.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,H=u.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,U=u.button`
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
`;function ai({panel:e,index:t,count:n,onMove:r,onRename:i,onSetView:a,onTogglePin:o,onRemove:s,onSetIcon:c,onSetSize:l}){let u=h(),{editing:f,panelSizes:p,iconEditor:m,setIconEditor:g}=nr(),y=k(e.kind),b=y.overviewBody,S=y.overviewActions,C=p[e.id]??cr(),w=m?.kind===`panel`&&m.id===e.id;return R.jsxs(sn,{children:[R.jsxs(A,{children:[R.jsxs(D,{children:[R.jsxs(N,{children:[f?R.jsx(O,{onClick:()=>g(w?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:u(`change_icon`),type:`button`,children:R.jsx(M,{panel:e,size:15})}):R.jsx(M,{panel:e,size:15}),w&&R.jsx(it,{onPick:e=>c(e),value:e.icon})]}),f?R.jsx(st,{defaultValue:e.title,onBlur:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):R.jsx(ct,{children:u(e.title)})]}),R.jsxs(dn,{children:[!f&&S&&R.jsx(S,{panel:e}),f&&R.jsxs(R.Fragment,{children:[R.jsx(F,{$active:e.pinned,onClick:o,title:e.pinned?u(`unpin_from_the_sidebar`):u(`pin_to_the_sidebar`),type:`button`,children:R.jsx(_,{size:12})}),R.jsx(F,{$active:e.view===`list`,onClick:()=>a(`list`),title:u(`list`),type:`button`,children:R.jsx(d,{size:13})}),R.jsx(F,{$active:e.view===`grid`,onClick:()=>a(`grid`),title:u(`grid`),type:`button`,children:R.jsx(x,{size:13})}),y.resizable&&R.jsx(ti,{gridSize:C.gridSize,iconSize:C.iconSize,onChange:l}),R.jsx(F,{disabled:t===0,onClick:()=>r(-1),title:u(`move_up`),type:`button`,children:R.jsx(v,{size:12})}),R.jsx(F,{disabled:t===n-1,onClick:()=>r(1),title:u(`move_down`),type:`button`,children:R.jsx(v,{size:12})}),R.jsx(F,{onClick:s,title:u(`remove_panel`),type:`button`,children:R.jsx(E,{size:12})})]})]})]}),y.selfFramed?R.jsx(b,{panel:e}):R.jsx(P,{children:R.jsx(b,{panel:e})})]})}var oi=p({OverviewView:()=>q});function si({source:e,poster:t,theme:n}){let r=l(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=ir(a,0,i?`.${i}`:``),s=t??S(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?R.jsx(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):R.jsx(`img`,{alt:``,src:s}):null}function ci({source:e,video:t,height:n,offset:r,onCancel:i,onSave:a}){let o=h(),c=L.useRef(null),l=L.useRef(!1),[u,d]=L.useState(null),[f,p]=L.useState(null),[m,g]=L.useState(0),_=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},v=f&&u?Math.min(f.height,n*(f.width/u.width)):0,y=Math.max(0,(f?.height??0)-v);L.useEffect(()=>{f&&u&&!l.current&&(l.current=!0,g(Math.min(y,Math.max(0,r*y))))},[f,u,y,r]),L.useEffect(()=>{let e=()=>_();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),L.useEffect(()=>{let e=window.requestAnimationFrame(_);return()=>window.cancelAnimationFrame(e)},[e,t]);let b=s({axis:`y`,min:0,max:y,value:m,onChange:g});return R.jsx(G,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:R.jsxs(ro,{children:[R.jsxs(K,{children:[R.jsx(`span`,{children:o(`adjust_banner_framing`)}),R.jsx(uo,{onClick:i,title:o(`cancel`),type:`button`,children:R.jsx(E,{size:12})})]}),R.jsx(io,{children:o(`drag_the_frame_to_choose_the_visible_part`)}),R.jsxs(ao,{children:[t?R.jsx(`video`,{muted:!0,onLoadedMetadata:e=>{_(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):R.jsx(`img`,{alt:``,draggable:!1,onLoad:_,ref:e=>{c.current=e},src:e}),v>0&&R.jsx(oo,{onPointerCancel:b.onPointerCancel,onPointerDown:b.onPointerDown,onPointerMove:b.onPointerMove,onPointerUp:b.onPointerUp,style:{height:v,top:m},children:R.jsx(so,{})})]}),R.jsxs(co,{children:[R.jsx(lo,{onClick:i,type:`button`,children:o(`cancel`)}),R.jsx(lo,{$primary:!0,onClick:()=>a(y>0?m/y:r),type:`button`,children:o(`save`)})]})]})})}var li=120,W=200,ui=u.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,di=u.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,ea=u.div`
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
`,ta=u.div`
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
`,na=u.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,ra=u.section`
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
`,ia=u.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,aa=u.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,oa=u.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,sa=u.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,ca=u.input`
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
`,la=u.button`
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
`,ua=u.div`
    position: relative;
    width: 132px;
    height: 72px;
`,da=u.button`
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
`,eo=u.button`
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
`,to=u.span`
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
`,no=u.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,G=u.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,ro=u.div`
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
`,K=u.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,io=u.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,ao=u.div`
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
`,oo=u.div`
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
`,so=u.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,co=u.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,lo=u.button`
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
`,uo=u.button`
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
`,es=u.button`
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
`,ts=68,ns=u.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?f`
            position: absolute;
            z-index: 10;
            top: ${ts}px;
            right: 18px;
            padding: 4px;
            ${r}
        `:`padding-bottom: 14px;`}
`,rs=u.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,is=u.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,as=u(re)`
    margin-bottom: 12px;
`;function q({theme:t,places:n,drives:r,recent:o,recentLimit:c,homePath:u,historyVersion:d,onOpen:f,onPlacesChanged:p,onRecentCleared:m,onLayoutChanged:_,onHistoryChanged:v,onDrivesChanged:y,visibilityVersion:x=0,find:C,onSearchMatches:w,readOnly:ee=!1,onPick:te,selectCards:ne=!1,onSelectionChange:re,onAddToTray:oe,onAddFavorite:ce,onRemoveFavorite:de,favoritePaths:et,onExtractArchive:it,onOpenAsArchive:st,onAddToStartMenu:ct,settingsVersion:sn=0,platform:D}){let O=h(),[k,dn]=L.useState(!1),[A,nr]=L.useState(null),M=A?.overviewBanner??null,N=M?.startsWith(`builtin:`)??!1,P=M?.startsWith(`url:`)?M.slice(4):l(M)?M:null,ti=N||P?``:M??``,ni=N?``:P?P.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:ti.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,z=N?ae(M):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(ni),ri=ir(ti.length>0?ti:null,0,ni?`.${ni}`:``),B=M?S(M,t)??P??ri:null,[V,ii]=L.useState(``),[H,U]=L.useState(null),[oi,G]=L.useState(!1),[ro,K]=L.useState(null),[io,ao]=L.useState(null),[oo,so]=L.useState(null),[co,lo]=L.useState(null),[uo,ts]=L.useState(null),[q,os]=L.useState(dr),ss=or(`overview`),[J,cs]=L.useState(null),[ls,us]=L.useState(null),ds=L.useRef(null),ec=L.useRef(null),tc=L.useRef(null),Y=ls??A?.overviewBannerHeight??rt().overviewBannerHeight,[nc,rc]=L.useState(0),[ic,X]=L.useState(null),ac=Math.min(1,Math.max(0,A?.overviewBannerOffset??rt().overviewBannerOffset)),oc=Y+W,sc=ic&&nc>0?ic.height*(nc/ic.width):oc,cc=sc>0&&sc<oc+240?(oc+240)/sc:1,lc=Math.max(1,Math.round(nc*cc)),uc=Math.max(0,sc*cc-oc),dc=Math.min(li,uc/2,Math.max(20,Y*.42)),el=dc+ac*Math.max(0,uc-dc*2),[tl,nl]=L.useState(!1),rl=(e,t=!1)=>ne?(lo(e),ts({path:e,isDirectory:t}),re?.([e]),!0):!1,il=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),lo(t),ts({path:t,isDirectory:n}),cs({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};L.useEffect(()=>(sr(`overview`,uo?(e,t)=>cs({x:e,y:t,target:uo}):null),()=>sr(`overview`,null)),[uo]);let al=(e,t)=>f(e,t);L.useEffect(()=>{ut().then(nr,()=>nr(null))},[sn]),L.useEffect(()=>{ln(q)},[q]),L.useEffect(()=>{let e=ds.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),L.useEffect(()=>{if(N&&!z){X({width:1920,height:1080});return}X(null);let e=tc.current;e?.complete&&e.naturalWidth>0&&X({width:e.naturalWidth,height:e.naturalHeight})},[M,N,z]),L.useEffect(()=>{let e=ec.current;if(!e)return;let t=()=>rc(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[A?.overviewBanner]),L.useEffect(()=>{if(!H)return;let e=()=>U(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||U(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[H]),L.useEffect(()=>{if(!oi)return;let e=()=>G(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[oi]);let Z=er(A,u,D),Q=Z.map(e=>e.id),ol=L.useRef(null),sl=e=>H?.kind===`place`&&H.id===e;L.useEffect(()=>{if(!ie.available)return;let e=Z.filter(e=>e.kind===`folder`).map(e=>e.path??u).filter(e=>e.length>0);return ie.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>ie.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),u]),ei(ol,C??null,`section`,w??(()=>void 0),[o.length,n.length,r.length,x]);let cl=async(e,t)=>{let n={...A?.placeIcons};t?n[e]=t:delete n[e],U(null),await $({placeIcons:n}),p(await I())},ll=async(e,t)=>{let n={...A?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],ao(null),await $({placeNames:n}),p(await I())},ul=e=>{nt(e)&&(so(null),K({drive:e,label:e.label||`Local Disk`}))},dl=async()=>{if(!ro)return;let{drive:e,label:t}=ro;K(null);let n=await lt(e.name,t.trim());n.ok?(so(null),y?.()):so(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},eu=A?.overviewColumns??rt().overviewColumns,$=async e=>{if(!A)return;let t={...A,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[],overviewPanelCatalog:[...nn(D)]};nr(await dt(t)),_?.()},tu=async()=>{await $({overviewPanels:[...en(D)],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),p(await I()),dn(!1),os({})},nu=async()=>{let e=await tr([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=A?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},ru=async()=>{let e=V.trim();if(!A||!l(e))return;let t=A.overviewBanners??[];ii(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},iu=()=>void $({overviewBanner:``}),au=e=>void $({overviewBanners:(A?.overviewBanners??[]).filter(t=>t!==e),...A?.overviewBanner===e||A?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),ou=s({axis:`y`,min:120,max:900,value:Y,onChange:us,onCommit:e=>void $({overviewBannerHeight:e})}),su=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},cu=(e,t)=>{let n={...A?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},lu=(e,t)=>void $({overviewViews:{...A?.overviewViews,[e]:t}}),uu=e=>{let t=A?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},du=(e,t)=>os(n=>({...n,[e]:{...n[e]??cr(),...t}})),ed=e=>{os(t=>{let n={...t};return delete n[e],n})},td=e=>{U(null);let t=t=>{let n={...t};return delete n[e],n},n=A?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(A?.overviewTitles),overviewViews:t(A?.overviewViews),overviewIcons:t(A?.overviewIcons),panelPlaces:t(A?.panelPlaces)}),ed(e)},nd=(e,t)=>{let n={...A?.overviewIcons};t?n[e]=t:delete n[e],U(null),$({overviewIcons:n})},rd=async e=>{if(!A||!an(e,D))return;if(e===`folder`){let e=await tn(u||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},id=async e=>{let t=await tn();if(!t)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...n.map(e=>e.path),t])]}),p(await I());return}let r=e.places??[];r.some(e=>T(e,t))||await $({panelPlaces:{...A?.panelPlaces,[e.id]:[...r,t]}})},ad=async(e,t)=>{U(null),e.id===`quick`?(await $({quickAccess:n.filter(e=>!T(e.path,t)).map(e=>e.path)}),p(await I())):await $({panelPlaces:{...A?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!T(e,t))}})},od=async(e,t,r)=>{if(T(t,r))return;let i=e.id===`quick`?n.map(e=>e.path):e.places??[],a=i.findIndex(e=>T(e,t)),o=i.findIndex(e=>T(e,r));if(a<0||o<0)return;let s=[...i],[c]=s.splice(a,1);s.splice(o,0,c),e.id===`quick`?(await $({quickAccess:s}),p(await I())):await $({panelPlaces:{...A?.panelPlaces,[e.id]:s}})},sd={places:n,drives:r,recent:o,recentLimit:c,homePath:u,platform:D,historyVersion:d,visibilityVersion:x,settings:A,editing:k,readOnly:ee,selectCards:ne,selectedPath:co,panelSizes:q,iconEditor:H,placeRename:io,driveRename:ro,pickCard:rl,openCardMenu:il,save:$,onOpen:f,onSelectionChange:re,onPick:te,onRecentCleared:m,onHistoryChanged:v,onPlacesChanged:p,setIconEditor:U,isPlaceIconOpen:sl,setPlaceIcon:cl,setPlaceRename:ao,renamePlaceName:ll,setDriveRename:K,startDriveRename:ul,applyDriveRename:dl,addPlace:id,removePlace:ad,placeDrop:(e,t)=>({draggable:k,onDragOver:e=>{k&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{k&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{k&&(n.preventDefault(),od(e,n.dataTransfer.getData(`text/plain`),t))}})};return R.jsx(rn.Provider,{value:sd,children:R.jsxs(ui,{$flush:!!A?.overviewBanner,ref:ds,children:[!ee&&R.jsxs(ns,{$overlay:!!A?.overviewBanner,children:[R.jsx(rs,{role:`group`,title:O(`columns`),children:[1,2,3,4,5].map(e=>R.jsx(is,{$active:eu===e,onClick:()=>void $({overviewColumns:e}),title:a(O,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),k&&R.jsxs(rr,{children:[R.jsxs(j,{onClick:()=>G(e=>!e),onPointerDown:e=>e.stopPropagation(),title:O(`add_a_panel`),type:`button`,children:[R.jsx(g,{size:12}),O(`add_panel`)]}),oi&&R.jsx(ur,{onPointerDown:e=>e.stopPropagation(),children:un(D).map(e=>R.jsx(on,{onClick:()=>{G(!1),rd(e.kind)},type:`button`,children:O(e.addLabel??e.title)},e.kind))})]}),k&&R.jsxs(j,{onClick:()=>void tu(),title:O(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[R.jsx(i,{size:12}),O(`restore_default_panels`)]}),ss.available&&R.jsx(F,{onClick:e=>ss.open(e.clientX,e.clientY),title:O(`selection_menu`),type:`button`,children:R.jsx(e,{size:14})}),R.jsxs(j,{onClick:()=>{dn(e=>!e),G(!1),U(null),ao(null),K(null)},title:O(k?`done`:`edit`),type:`button`,children:[k?R.jsx(le,{size:13}):R.jsx(tt,{size:13}),O(k?`done`:`edit`)]})]}),oo&&R.jsx(as,{children:oo}),A?.overviewBanner&&R.jsxs(di,{ref:ec,style:{height:`${Y}px`,"--banner-image-width":`${lc}px`,"--banner-image-shift":`${el}px`,"--banner-travel":`${dc}px`,"--banner-overlap":`0px`},children:[R.jsx(ea,{children:z?R.jsx(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&X({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:B??void 0}):R.jsx(`img`,{alt:``,onLoad:e=>{let t=N?1920:e.currentTarget.naturalWidth||1920,n=N?1080:e.currentTarget.naturalHeight||1080;X({width:t,height:n})},ref:tc,src:B??void 0})}),k&&R.jsx(ta,{onDoubleClick:()=>{us(null),$({overviewBannerHeight:220})},onPointerCancel:ou.onPointerCancel,onPointerDown:ou.onPointerDown,onPointerMove:ou.onPointerMove,onPointerUp:ou.onPointerUp,title:O(`drag_to_resize_double_click_to_reset`)})]}),R.jsxs(na,{$offset:A?.overviewBanner?100:0,children:[k&&R.jsxs(ra,{children:[R.jsxs(ia,{children:[R.jsx(aa,{children:O(`banners`)}),A?.overviewBanner&&R.jsxs(j,{onClick:()=>nl(!0),title:O(`adjust_framing`),type:`button`,children:[R.jsx(tt,{size:12}),O(`adjust_framing`)]})]}),R.jsxs(oa,{children:[R.jsx(ua,{children:R.jsx(da,{$active:!A?.overviewBanner,onClick:iu,title:O(`no_banner`),type:`button`,children:R.jsxs(no,{children:[R.jsx(E,{size:16}),R.jsx(`span`,{children:O(`no_banner`)})]})})}),ue.map(e=>R.jsx(ua,{children:R.jsx(da,{$active:A?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:`${O(e.concept)} · ${O(e.preset)}`,type:`button`,children:R.jsx(si,{source:e.id,theme:t})})},e.id)),se.map(e=>R.jsx(ua,{children:R.jsxs(da,{$active:A?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:O(e.name),type:`button`,children:[R.jsx(si,{poster:e.poster,source:e.id,theme:t}),R.jsx(to,{children:R.jsx(b,{size:11})})]})},e.id)),(A?.overviewBanners??[]).map(e=>R.jsxs(ua,{children:[R.jsx(da,{$active:A?.overviewBanner===e||A?.overviewBanner===`url:${e}`,onClick:()=>void $({overviewBanner:l(e)?`url:${e}`:e}),title:e,type:`button`,children:R.jsx(si,{source:e,theme:t})}),R.jsx(eo,{onClick:()=>au(e),title:O(`remove`),type:`button`,children:R.jsx(E,{size:10})})]},e)),R.jsxs(es,{onClick:()=>void nu(),title:O(`add_banner`),type:`button`,children:[R.jsx(g,{size:18}),R.jsx(`span`,{children:O(`add_banner`)})]})]}),R.jsxs(sa,{children:[R.jsx(ca,{onChange:e=>ii(e.target.value),onKeyDown:e=>{e.key===`Enter`&&ru()},placeholder:`https://…`,value:V}),R.jsx(la,{disabled:!l(V),onClick:()=>void ru(),type:`button`,children:O(`add_url`)})]})]}),R.jsx(at,{ref:ol,$columns:eu,children:Z.map(e=>R.jsx(ai,{count:Q.length,index:Q.indexOf(e.id),onMove:t=>su(e.id,t),onRemove:()=>td(e.id),onRename:t=>cu(e.id,t),onSetIcon:t=>nd(e.id,t),onSetSize:t=>du(e.id,t),onSetView:t=>lu(e.id,t),onTogglePin:()=>uu(e.id),panel:e},e.id))})]}),tl&&B&&R.jsx(ci,{height:Y,offset:ac,onCancel:()=>nl(!1),onSave:e=>{$({overviewBannerOffset:e}),nl(!1)},source:B,video:z}),J&&R.jsx(lr,{directory:u,extraItems:J.extraItems,menu:{x:J.x,y:J.y,paths:[J.target.path]},onClose:()=>cs(null),onCopy:(e,t)=>void ar(e,t),onAddToTray:oe,onAddFavorite:ce,onRemoveFavorite:de,favoritePaths:et,onExtractArchive:it,onOpenAsArchive:st,onAddToStartMenu:ct,onOpen:al,onOpenFile:e=>te?te(e):void ot(e),platform:D,shortcuts:cn(),target:J.target})]})})}export{oi as n,q as t};