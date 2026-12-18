import{$ as e,Ct as t,D as n,Dt as r,F as i,H as a,Tt as o,_n as s,a as c,bn as l,cn as ee,ct as u,et as d,fn as f,gn as p,gt as m,kt as h,ln as g,t as _,ut as v,vn as y,x as b,xn as x,xt as te,yt as ne,zt as re}from"./panel-DHniPmvt.js";import{J as ie,P as ae,T as S,U as oe,et as se,i as ce,k as le,r as ue,v as de,wt as fe,x as pe}from"./files-xvOp7v2F.js";import{B as me,L as he,S as ge,U as _e,_ as ve,g as ye,k as be,u as xe,v as Se,z as C}from"./theme-g_Z5L8NQ.js";import{t as Ce}from"./textSearch-BlJwp2LO.js";import{l as we,n as Te,o as Ee,t as De}from"./atoms-CS9JKiP_.js";import{C as Oe,D as ke,E as Ae,F as je,O as Me,P as Ne,S as Pe,T as Fe,V as Ie,Z as w,f as Le,k as Re,o as ze,p as Be}from"./share-BDIwL7Fr.js";import{C as Ve,D as He,_ as Ue,a as We,b as Ge,g as Ke,h as qe,i as Je,l as Ye,n as Xe,o as Ze,r as Qe,s as $e,t as T,u as E,v as D,w as et,y as O}from"./EntryTiles-DTTZd4mb.js";import{a as tt,i as nt,n as rt,r as it}from"./concepts-CWJ2Eqdw.js";import{i as at,o as ot,r as st,s as ct,t as k}from"./grouping-O5f-BXcH.js";import{l as A,n as j,o as M,r as lt,t as N,u as ut}from"./PathIcon-C-BpQkJ3.js";import{c as dt}from"./dialogs-FabxW6aj.js";import{n as ft,t as pt}from"./EntryMenu-CzD1mrnO.js";import{a as mt,o as ht}from"./inputs-BtFQAFmC.js";import{a as gt,i as _t,n as vt,o as yt,r as bt,t as xt}from"./panelChrome-CNy_R8CG.js";import{t as St}from"./IconPicker-BNhhYWte.js";var Ct=l({OverviewView:()=>Un}),P=x(y(),1),F=g();function wt({source:e,poster:t,theme:n}){let r=be(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=fe(a,0,i?`.${i}`:``),s=t??nt(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,F.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,F.jsx)(`img`,{alt:``,src:s}):null}function Tt({source:e,video:t,height:n,offset:r,onCancel:a,onSave:o}){let s=ee(),c=(0,P.useRef)(null),l=(0,P.useRef)(!1),[u,d]=(0,P.useState)(null),[f,p]=(0,P.useState)(null),[m,h]=(0,P.useState)(0),g=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},_=f&&u?Math.min(f.height,n*(f.width/u.width)):0,v=Math.max(0,(f?.height??0)-_);(0,P.useEffect)(()=>{f&&u&&!l.current&&(l.current=!0,h(Math.min(v,Math.max(0,r*v))))},[f,u,v,r]),(0,P.useEffect)(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,P.useEffect)(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let y=He({axis:`y`,min:0,max:v,value:m,onChange:h});return(0,F.jsx)(Wt,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,F.jsxs)(Gt,{children:[(0,F.jsxs)(Kt,{children:[(0,F.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,F.jsx)(Zt,{onClick:a,title:s(`cancel`),type:`button`,children:(0,F.jsx)(i,{size:12})})]}),(0,F.jsx)(qt,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,F.jsxs)(R,{children:[t?(0,F.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,F.jsx)(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{c.current=e},src:e}),_>0&&(0,F.jsx)(z,{onPointerCancel:y.onPointerCancel,onPointerDown:y.onPointerDown,onPointerMove:y.onPointerMove,onPointerUp:y.onPointerUp,style:{height:_,top:m},children:(0,F.jsx)(Jt,{})})]}),(0,F.jsxs)(Yt,{children:[(0,F.jsx)(Xt,{onClick:a,type:`button`,children:s(`cancel`)}),(0,F.jsx)(Xt,{$primary:!0,onClick:()=>o(v>0?m/v:r),type:`button`,children:s(`save`)})]})]})})}var I=150,Et=120,L=200,Dt=p.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,Ot=p.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,kt=p.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(100% + ${L}px);
    overflow: hidden;
    pointer-events: none;
    /* Opaque for the whole frame, then a long fade over the extra strip. The stops use the frame
       height, not a percentage, so a tall banner never fades inside its own picture. */
    -webkit-mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${L}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(L*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(L*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(L*.18)}px),
    transparent 100%);
    mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${L}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(L*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(L*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(L*.18)}px),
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
`,At=p.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${I}px);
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
`,jt=p.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,Mt=p.section`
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
`,Nt=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,Pt=p.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,Ft=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,It=p.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Lt=p.input`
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
`,Rt=p.button`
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
`,zt=p.div`
    position: relative;
    width: 132px;
    height: 72px;
`,Bt=p.button`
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
`,Vt=p.button`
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
`,Ht=p.span`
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
`,Ut=p.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,Wt=p.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,Gt=p.div`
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
`,Kt=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,qt=p.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,R=p.div`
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
`,z=p.div`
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
`,Jt=p.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,Yt=p.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Xt=p.button`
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
`,Zt=p.button`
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
`,Qt=p.button`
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
`,$t=68,en=p.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?s`
            position: absolute;
            z-index: 10;
            top: ${$t}px;
            right: 18px;
            padding: 4px;
            ${c}
        `:`padding-bottom: 14px;`}
`,tn=p.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,nn=p.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,B=p.button`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 8px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,rn=p.div`
    position: relative;
    display: inline-flex;
`,an=p.div`
    position: absolute;
    z-index: 40;
    top: calc(100% + 6px);
    right: 0;
    display: flex;
    flex-direction: column;
    min-width: 150px;
    padding: 5px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-float);
`,on=p.button`
    padding: 6px 10px;
    border: 0;
    border-radius: 7px;
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,sn=p.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,cn=p.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
    animation: yafm-overview-in 460ms cubic-bezier(0.22, 1, 0.36, 1) both;

    @keyframes yafm-overview-in {
        from {
            opacity: 0;
            transform: translateY(7px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`,ln=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,un=p.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,dn=p.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,fn=p.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,pn=p.input`
    width: 100%;
    max-width: 190px;
    padding: 3px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    outline: 0;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 13px;
    font-weight: 600;

    &:focus {
        border-color: var(--border-color-focus);
    }
`,V=p.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: 5px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.24)`:`var(--bg-input)`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }

    img {
        width: 14px;
        height: 14px;
        object-fit: contain;
    }
`,mn=p.div`
    position: relative;
    display: inline-flex;
`,hn=p(yt)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,gn=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${_}
`,H=p.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,_n=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,vn=p.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,yn=p.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,bn=p.button`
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
`,xn=p.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,Sn=p.div`
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 13px;
    border: 1px solid ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-md);
    background: ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`var(--bg-card)`};
    color: var(--text-primary);
    font: inherit;
    text-align: left;
    cursor: ${({$plain:e})=>e?`default`:`pointer`};
    /* A card is one place, not a paragraph: dragging across the grid picks cards instead of
       painting their names and paths blue. */
    user-select: none;
    transition: background 130ms ease, border-color 130ms ease, transform 140ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 140ms ease;

    ${({$selected:e})=>e?`box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);`:``}
    &:hover {
        border-color: ${({$plain:e})=>e?`var(--border-color)`:`var(--border-color-hover)`};
        background: ${({$plain:e})=>e?`var(--bg-card)`:`var(--bg-card-hover)`};
        box-shadow: ${({$plain:e})=>e?`none`:`0 8px 20px rgba(0, 0, 0, 0.22)`};
        transform: ${({$plain:e})=>e?`none`:`translateY(-1px)`};
    }
`,U=p.span`
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    border-radius: 8px;
    background: rgba(var(--accent-secondary-rgb), 0.16);
    color: var(--accent-primary);

    img {
        width: 18px;
        height: 18px;
        object-fit: contain;
    }
`,W=p.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,G=p.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cn=p.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,K=p.button`
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: ${({$height:e})=>e?`${e}px`:`0`};
    padding: 7px 10px;
    border: 1px solid ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$selected:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    text-align: left;
    cursor: pointer;
    /* The same rule as a card: a row is an entry of a list, so a drag over the panel selects
       entries and never the words written in them. */
    user-select: none;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }
`,q=p.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,wn=p.button`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: ${({$row:e})=>e?`7px 10px`:`11px 13px`};
    border: 1px dashed var(--border-color-hover);
    border-radius: ${({$row:e})=>e?`var(--radius-sm)`:`var(--radius-md)`};
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    text-align: left;
    cursor: pointer;
    /* The placeholder entry sits in the same list, so it follows the same rule. */
    user-select: none;

    strong {
        font-size: ${({$row:e})=>e?`12.5px`:`13px`};
        font-weight: ${({$row:e})=>e?500:600};
    }

    &:hover {
        border-color: var(--border-color-focus);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,Tn=p(Ee)`
    flex-shrink: 0;
`,En=p(Xe)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,Dn=p(E)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,J=p(Ke)`
    user-select: none;
`,On=p.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,kn=p.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,An=p.button`
    display: inline-grid;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: inherit;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-secondary-rgb), 0.22);
    }
`,jn=p.button`
    position: ${({$inline:e})=>e?`static`:`absolute`};
    top: 5px;
    right: 5px;
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: rgba(148, 163, 184, 0.18);
    color: var(--text-secondary);
    cursor: pointer;

    &:hover {
        background: rgba(239, 68, 68, 0.25);
        color: #fca5a5;
    }
`,Mn=p.button`
    display: inline-grid;
    place-items: center;
    width: 16px;
    height: 16px;
    margin-left: 4px;
    padding: 0;
    border: 0;
    border-radius: 4px;
    background: transparent;
    color: var(--text-muted);
    opacity: 0.55;
    vertical-align: -3px;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-secondary-rgb), 0.28);
        color: #c7d2fe;
        opacity: 1;
    }
`,Nn=p.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    max-width: 100%;
    padding: 1px 2px 1px 6px;
    border: 1px solid var(--border-color-focus);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);

    input {
        min-width: 4ch;
        border: 0;
        outline: 0;
        background: transparent;
        color: var(--text-primary);
        font: inherit;
        font-size: 12.5px;
        /* The row or card around this editor refuses selection; the field itself must not, or a
           name could not be selected while it is being corrected. */
        user-select: text;
    }
`,Y=p.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: ${({$apply:e})=>e?`rgba(34, 197, 94, 0.22)`:`rgba(148, 163, 184, 0.2)`};
        color: ${({$apply:e})=>e?`#4ade80`:`var(--text-primary)`};
    }
`,Pn=p(Te)`
    margin-bottom: 12px;
`,X=p.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`,Fn=p.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,In=p.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Ln=p.input`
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
`,Rn=p.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${_}
`,zn=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Bn=p.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vn=p(De)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,Hn=p.button`
    padding: 3px 10px;
    border: 1px solid var(--border-color-focus);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.12);
    color: var(--text-primary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.22);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;function Un({theme:s,places:c,drives:l,recent:p,recentLimit:m,homePath:h,historyVersion:g,onOpen:_,onPlacesChanged:y,onRecentCleared:x,onLayoutChanged:de,onHistoryChanged:pe,onDrivesChanged:xe,visibilityVersion:we=0,find:Te,onSearchMatches:Ee,readOnly:De=!1,onPick:Ve,selectCards:Ue=!1,onSelectionChange:We,onAddToTray:Ge,onAddFavorite:Ke,onRemoveFavorite:qe,favoritePaths:Je,onExtractArchive:Ye,onOpenAsArchive:Xe,onAddToStartMenu:Ze,settingsVersion:Qe=0,platform:$e}){let T=ee(),E=ut(),[D,et]=(0,P.useState)(!1),[O,st]=(0,P.useState)(null),k=O?.overviewBanner??null,M=k?.startsWith(`builtin:`)??!1,mt=k?.startsWith(`url:`)?k.slice(4):be(k)?k:null,ht=M||mt?``:k??``,gt=M?``:mt?mt.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:ht.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,_t=M?tt(k):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(gt),vt=fe(ht.length>0?ht:null,0,gt?`.${gt}`:``),yt=k?nt(k,s)??mt??vt:null,[bt,xt]=(0,P.useState)(``),[Ct,I]=(0,P.useState)(null),[Wt,Gt]=(0,P.useState)(!1),[Kt,qt]=(0,P.useState)(null),[R,z]=(0,P.useState)(null),[Jt,Yt]=(0,P.useState)(null),[Xt,Zt]=(0,P.useState)([]),[$t,mn]=(0,P.useState)(null),[hn,gn]=(0,P.useState)(``),[H,_n]=(0,P.useState)(null),[vn,yn]=(0,P.useState)(null),[bn,En]=(0,P.useState)(Me),Dn=ot(`overview`),[J,Nn]=(0,P.useState)(null),[Y,Un]=(0,P.useState)(null),[Jn,Yn]=(0,P.useState)(null),Xn=(0,P.useRef)(null),Zn=(0,P.useRef)(null),Qn=(0,P.useRef)(null),$n=Jn??O?.overviewBannerHeight??oe().overviewBannerHeight,[er,tr]=(0,P.useState)(0),[nr,rr]=(0,P.useState)(null),ir=Math.min(1,Math.max(0,O?.overviewBannerOffset??oe().overviewBannerOffset)),ar=$n+L,or=nr&&er>0?nr.height*(er/nr.width):ar,sr=or>0&&or<ar+240?(ar+240)/or:1,cr=Math.max(1,Math.round(er*sr)),lr=Math.max(0,or*sr-ar),ur=Math.min(Et,lr/2,Math.max(20,$n*.42)),dr=ur+ir*Math.max(0,lr-ur*2),[fr,pr]=(0,P.useState)(!1),mr=(e,t=!1)=>Ue?(_n(e),yn({path:e,isDirectory:t}),We?.([e]),!0):!1,Z=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),_n(t),yn({path:t,isDirectory:n}),Nn({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};(0,P.useEffect)(()=>(at(`overview`,vn?(e,t)=>Nn({x:e,y:t,target:vn}):null),()=>at(`overview`,null)),[vn]);let hr=(e,t)=>_(e,t);(0,P.useEffect)(()=>{ie().then(st,()=>st(null))},[Qe]),(0,P.useEffect)(()=>{Re(bn)},[bn]),(0,P.useEffect)(()=>{if(f.available)return Be().then(Zt,()=>void 0),f.on(e=>{e.type===`share.peers`&&ze().then(Zt,()=>void 0)})},[]),(0,P.useEffect)(()=>{let e=Xn.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,P.useEffect)(()=>{if(M&&!_t){rr({width:1920,height:1080});return}rr(null);let e=Qn.current;e?.complete&&e.naturalWidth>0&&rr({width:e.naturalWidth,height:e.naturalHeight})},[k,M,_t]),(0,P.useEffect)(()=>{let e=Zn.current;if(!e)return;let t=()=>tr(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[O?.overviewBanner]),(0,P.useEffect)(()=>{if(!Ct)return;let e=()=>I(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||I(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[Ct]),(0,P.useEffect)(()=>{if(!Wt)return;let e=()=>Gt(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[Wt]);let gr=Fe(O,h),Q=gr.map(e=>e.id),_r=(0,P.useRef)(null),vr=e=>Ct?.kind===`panel`&&Ct.id===e,yr=e=>Ct?.kind===`place`&&Ct.id===e;(0,P.useEffect)(()=>{if(!f.available)return;let e=gr.filter(e=>e.kind===`folder`).map(e=>e.path??h).filter(e=>e.length>0);return f.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>f.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[gr.map(e=>e.path??e.id).join(`|`),h]),Ce(_r,Te??null,`section`,Ee??(()=>void 0),[p.length,c.length,l.length,we]);let br=async(e,t)=>{let n={...O?.placeIcons};t?n[e]=t:delete n[e],I(null),await $({placeIcons:n}),y(await S())},xr=async(e,t)=>{let n={...O?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],z(null),await $({placeNames:n}),y(await S())},Sr=e=>{Yt(null),qt({drive:e,label:e.label||`Local Disk`})},Cr=async()=>{if(!Kt)return;let{drive:e,label:t}=Kt;qt(null);let n=await ae(e.name,t.trim());n.ok?(Yt(null),xe?.()):Yt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},wr=$e===`windows`,Tr=O?.overviewColumns??oe().overviewColumns,$=async e=>{if(!O)return;let t={...O,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};st(await se(t)),de?.()},Er=async()=>{await $({overviewPanels:[...Pe],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),y(await S()),et(!1),En({})},Dr=async()=>{let e=await Ne([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=O?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},Or=async()=>{let e=bt.trim();if(!O||!be(e))return;let t=O.overviewBanners??[];xt(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},kr=()=>void $({overviewBanner:``}),Ar=e=>void $({overviewBanners:(O?.overviewBanners??[]).filter(t=>t!==e),...O?.overviewBanner===e||O?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),jr=He({axis:`y`,min:120,max:900,value:$n,onChange:Yn,onCommit:e=>void $({overviewBannerHeight:e})}),Mr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Nr=(e,t)=>{let n={...O?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},Pr=(e,t)=>void $({overviewViews:{...O?.overviewViews,[e]:t}}),Fr=e=>{let t=O?.overviewPinned??gr.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:gr.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Ir=(e,t)=>En(n=>({...n,[e]:{...n[e]??Ae(),...t}})),Lr=e=>{En(t=>{let n={...t};return delete n[e],n})},Rr=e=>{I(null);let t=t=>{let n={...t};return delete n[e],n},n=O?.overviewPinned??gr.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(O?.overviewTitles),overviewViews:t(O?.overviewViews),overviewIcons:t(O?.overviewIcons),panelPlaces:t(O?.panelPlaces)}),Lr(e)},zr=(e,t)=>{let n={...O?.overviewIcons};t?n[e]=t:delete n[e],I(null),$({overviewIcons:n})},Br=async e=>{if(!O)return;if(e===`folder`){let e=await je(h||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},Vr=async e=>{let t=await je();if(!t)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...c.map(e=>e.path),t])]}),y(await S());return}let n=e.places??[];n.some(e=>C(e,t))||await $({panelPlaces:{...O?.panelPlaces,[e.id]:[...n,t]}})},Hr=async(e,t)=>{I(null),e.id===`quick`?(await $({quickAccess:c.filter(e=>!C(e.path,t)).map(e=>e.path)}),y(await S())):await $({panelPlaces:{...O?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!C(e,t))}})},Ur=async(e,t,n)=>{if(C(t,n))return;let r=e.id===`quick`?c.map(e=>e.path):e.places??[],i=r.findIndex(e=>C(e,t)),a=r.findIndex(e=>C(e,n));if(i<0||a<0)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),e.id===`quick`?(await $({quickAccess:o}),y(await S())):await $({panelPlaces:{...O?.panelPlaces,[e.id]:o}})},Wr=(e,t)=>({draggable:D,onDragOver:e=>{D&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{D&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{D&&(n.preventDefault(),Ur(e,n.dataTransfer.getData(`text/plain`),t))}}),Gr=e=>{if(p.length===0)return(0,F.jsx)(X,{children:T(`files_and_folders_you_open_show_up_here`)});let t=p.slice(0,m);return e.view===`grid`?(0,F.jsx)(xn,{children:t.map(e=>{let t=A(E,e.path);return(0,F.jsxs)(Sn,{$plain:!1,$selected:H===e.path,onClick:t=>{mr(e.path,e.isDirectory)||(e.isDirectory?_(e.path,w(t)):le(e.path))},onDoubleClick:()=>_(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,children:[(0,F.jsx)(U,{children:t&&E.useIcons?(0,F.jsx)(j,{place:t,size:18}):(0,F.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:t?.name||e.name}),(0,F.jsx)(G,{children:e.path})]})]},e.path)})}):(0,F.jsx)(Cn,{children:t.map(e=>{let t=A(E,e.path);return(0,F.jsxs)(K,{$selected:H===e.path,onClick:t=>{mr(e.path,e.isDirectory)||(e.isDirectory?_(e.path,w(t)):le(e.path))},onDoubleClick:()=>_(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&E.useIcons?(0,F.jsx)(j,{place:t,size:15}):(0,F.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:t?.name||e.name}),(0,F.jsx)(G,{children:e.path})]})]},e.path)})})},Kr=e=>{let n=O?.favorites??[],r=async e=>{await $({favorites:n.filter(t=>t.path!==e)})},a=async(e,t)=>{e&&!n.some(t=>C(t.path,e))&&await $({favorites:[...n,{path:e,name:ye(e)||e,isDirectory:t}]})},o=(e,t,n)=>{D||mr(t,n)||(n?_(t,w(e)):le(t))},s=D?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(wn,{$row:e.view===`list`,onClick:()=>void Ne().then(e=>a(e,!1)),title:T(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,F.jsx)(t,{size:15}):(0,F.jsx)(U,{children:(0,F.jsx)(t,{size:15})}),e.view===`list`?(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:T(`add_file`)}),(0,F.jsx)(G,{children:T(`pin_any_file_here`)})]}):(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:T(`add_file`)}),(0,F.jsx)(G,{children:T(`pin_any_file_here`)})]})]}),(0,F.jsxs)(wn,{$row:e.view===`list`,onClick:()=>void je().then(e=>a(e,!0)),title:T(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,F.jsx)(t,{size:15}):(0,F.jsx)(U,{children:(0,F.jsx)(t,{size:15})}),e.view===`list`?(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:T(`add_folder`)}),(0,F.jsx)(G,{children:T(`pin_any_folder_here`)})]}):(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:T(`add_folder`)}),(0,F.jsx)(G,{children:T(`pin_any_folder_here`)})]})]})]}):null;return n.length===0&&!D?(0,F.jsx)(X,{children:T(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,F.jsxs)(xn,{children:[n.map(e=>{let t=A(E,e.path);return(0,F.jsxs)(Sn,{$plain:D,$selected:H===e.path,onClick:t=>o(t,e.path,e.isDirectory),onDoubleClick:()=>!D&&_(e.path,!1),onContextMenu:t=>pt({editing:D})&&Z(t,e.path,e.isDirectory),title:e.path,children:[D&&(0,F.jsx)(jn,{onClick:t=>{t.stopPropagation(),r(e.path)},title:T(`remove_from_favorites`),type:`button`,children:(0,F.jsx)(i,{size:11})}),(0,F.jsx)(U,{children:t&&E.useIcons?(0,F.jsx)(j,{place:t,size:18}):(0,F.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:t?.name||e.name}),(0,F.jsx)(G,{children:e.path})]})]},e.path)}),s]}):(0,F.jsxs)(Cn,{children:[n.map(e=>{let t=A(E,e.path);return(0,F.jsxs)(K,{$selected:H===e.path,onClick:t=>o(t,e.path,e.isDirectory),onDoubleClick:()=>!D&&_(e.path,!1),onContextMenu:t=>pt({editing:D})&&Z(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&E.useIcons?(0,F.jsx)(j,{place:t,size:15}):(0,F.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:t?.name||e.name}),(0,F.jsx)(G,{children:e.path})]}),D&&(0,F.jsx)(jn,{$inline:!0,onClick:t=>{t.stopPropagation(),r(e.path)},title:T(`remove_from_favorites`),type:`button`,children:(0,F.jsx)(i,{size:11})})]},e.path)}),s]})},qr=(e,t,n)=>Z(e,n,!0,De?void 0:[{label:T(`remove_from_quick_access`),icon:(0,F.jsx)(i,{size:14}),onSelect:()=>void Hr(t,n)}]),Jr=e=>{if(l.length===0)return(0,F.jsx)(X,{children:T(`no_drives_are_available`)});let t=l.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=Kt?.drive.name===t.name,i=r?(0,F.jsx)(Wn,{maxLength:32,onCancel:()=>qt(null),onChange:e=>qt({...Kt,label:e}),onCommit:()=>void Cr(),value:Kt?.label??``}):(0,F.jsx)(F.Fragment,{children:Se(t)}),o=!r&&D&&wr&&(0,F.jsx)(Mn,{onClick:e=>{e.stopPropagation(),Sr(t)},title:T(`rename_volume`),type:`button`,children:(0,F.jsx)(ne,{size:11})}),s=(0,F.jsx)(G,{children:T(`free_free_of_total`,{free:ge(t.freeSpace),total:ge(t.totalSize)})});return e.view===`grid`?(0,F.jsxs)(Sn,{$plain:!1,$selected:H===t.name,onClick:e=>{!r&&mr(t.name,!0)||r||_(t.name,w(e))},onDoubleClick:()=>!r&&_(t.name,!1),onContextMenu:e=>!r&&Z(e,t.name,!0),title:t.name,children:[(0,F.jsx)(U,{children:(0,F.jsx)(a,{size:18})}),(0,F.jsxs)(W,{children:[(0,F.jsxs)(`strong`,{children:[i,r&&ve(t),o]}),s]})]},t.name):(0,F.jsxs)(K,{as:r?`div`:`button`,$selected:H===t.name,onClick:r?void 0:e=>{mr(t.name,!0)||_(t.name,w(e))},onDoubleClick:r?void 0:()=>_(t.name,!1),onContextMenu:r?void 0:e=>Z(e,t.name,!0),title:t.name,type:r?void 0:`button`,children:[(0,F.jsx)(a,{size:18}),(0,F.jsxs)(q,{children:[(0,F.jsxs)(`strong`,{children:[i,r&&ve(t),o]}),s]}),(0,F.jsx)(Tn,{height:5,radius:3,ratio:n,tone:me(n),width:`100px`})]},t.name)});return e.view===`grid`?(0,F.jsx)(xn,{children:t}):(0,F.jsx)(Cn,{children:t})},Yr=()=>{let t=async e=>{mn(e.id);try{await Le(e.host,e.port)}finally{mn(null)}},n=async()=>{let e=hn.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){mn(`manual`);try{await Le(n,r)}finally{mn(null)}}};return(0,F.jsxs)(Fn,{children:[(0,F.jsxs)(In,{children:[(0,F.jsx)(Ln,{onChange:e=>gn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&n()},placeholder:T(`address_e_g_192_168_1_20_45701`),value:hn}),(0,F.jsx)(Hn,{disabled:$t!==null||!hn.includes(`:`),onClick:()=>void n(),type:`button`,children:T($t===`manual`?`pairing`:`pair_by_address`)})]}),Xt.length===0&&(0,F.jsx)(X,{children:T(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),Xt.map(n=>(0,F.jsxs)(Rn,{children:[(0,F.jsxs)(zn,{children:[(0,F.jsx)(r,{size:14}),(0,F.jsx)(Bn,{title:n.host,children:n.name}),(0,F.jsx)(Vn,{$online:n.online,filled:!0,padding:`1px 7px`,size:9.5,children:n.paired?n.online?T(`paired`):T(`offline`):T(`not_paired`)}),!n.paired&&n.online&&(0,F.jsx)(Hn,{disabled:$t===n.id,onClick:()=>void t(n),type:`button`,children:$t===n.id?T(`pairing`):T(`pair`)})]}),n.paired&&n.shares.length===0&&(0,F.jsx)(G,{children:T(`no_folders_are_shared_with_the_app_on_this_device`)}),n.shares.map(t=>(0,F.jsxs)(K,{onClick:e=>_(_e(n.id,t.id),w(e)),onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Un({x:e.clientX,y:e.clientY,location:_e(n.id,t.id)})},title:`${n.name} · ${t.name}`,type:`button`,children:[(0,F.jsx)(r,{size:14}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:t.name}),(0,F.jsx)(G,{children:n.name})]}),(0,F.jsx)(e,{size:12})]},t.id))]},n.id))]})},Xr=e=>{switch(e.kind){case`share`:return Yr();case`favorites`:return Kr(e);case`quick`:{let n=ke(e,c,O);return!D&&n.length===0?(0,F.jsx)(X,{children:T(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,F.jsxs)(xn,{children:[n.map(t=>(0,F.jsxs)(Sn,{$plain:D,$selected:H===t.path,...Wr(e,t.path),onClick:e=>{!D&&!mr(t.path,!0)&&_(t.path,w(e))},onDoubleClick:()=>!D&&_(t.path,!1),onContextMenu:n=>pt({editing:D})&&qr(n,e,t.path),title:t.path,children:[D&&(0,F.jsx)(jn,{onClick:n=>{n.stopPropagation(),Hr(e,t.path)},title:T(`remove_from_quick_access`),type:`button`,children:(0,F.jsx)(i,{size:11})}),(0,F.jsxs)(kn,{children:[D?(0,F.jsx)(An,{onClick:e=>{e.stopPropagation(),I(yr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:T(`change_icon`),type:`button`,children:(0,F.jsx)(U,{children:(0,F.jsx)(j,{place:t})})}):(0,F.jsx)(U,{children:(0,F.jsx)(j,{place:t})}),yr(t.path)&&(0,F.jsx)(St,{onPick:e=>void br(t.path,e),value:O?.placeIcons?.[t.path]??t.icon})]}),(0,F.jsxs)(W,{children:[R?.path===t.path?(0,F.jsx)(`strong`,{children:(0,F.jsx)(Wn,{onCancel:()=>z(null),onChange:e=>z({path:t.path,name:e}),onCommit:()=>void xr(t.path,R?.name??``),value:R?.name??``})}):(0,F.jsxs)(`strong`,{children:[t.name,D&&(0,F.jsx)(Mn,{onClick:e=>{e.stopPropagation(),I(null),z({path:t.path,name:t.name})},title:T(`rename_folder`),type:`button`,children:(0,F.jsx)(ne,{size:11})})]}),(0,F.jsx)(G,{children:t.path})]})]},t.path)),D&&(0,F.jsxs)(wn,{onClick:()=>void Vr(e),title:T(`pin_a_folder_here`),type:`button`,children:[(0,F.jsx)(U,{children:(0,F.jsx)(t,{size:15})}),(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:T(`add_folder`)}),(0,F.jsx)(G,{children:T(`pin_a_directory_here`)})]})]})]}):(0,F.jsxs)(Cn,{children:[n.map(t=>(0,F.jsxs)(K,{$selected:H===t.path,...Wr(e,t.path),onClick:e=>{!D&&!mr(t.path,!0)&&_(t.path,w(e))},onDoubleClick:()=>!D&&_(t.path,!1),onContextMenu:n=>pt({editing:D})&&qr(n,e,t.path),title:t.path,type:`button`,children:[(0,F.jsxs)(kn,{children:[D?(0,F.jsx)(An,{onClick:e=>{e.stopPropagation(),I(yr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:T(`change_icon`),type:`button`,children:(0,F.jsx)(j,{place:t,size:15})}):(0,F.jsx)(j,{place:t,size:15}),yr(t.path)&&(0,F.jsx)(St,{onPick:e=>void br(t.path,e),value:O?.placeIcons?.[t.path]??t.icon})]}),(0,F.jsxs)(q,{children:[R?.path===t.path?(0,F.jsx)(`strong`,{children:(0,F.jsx)(Wn,{onCancel:()=>z(null),onChange:e=>z({path:t.path,name:e}),onCommit:()=>void xr(t.path,R?.name??``),value:R?.name??``})}):(0,F.jsxs)(`strong`,{children:[t.name,D&&(0,F.jsx)(Mn,{onClick:e=>{e.stopPropagation(),I(null),z({path:t.path,name:t.name})},title:T(`rename_folder`),type:`button`,children:(0,F.jsx)(ne,{size:11})})]}),(0,F.jsx)(G,{children:t.path})]}),D&&(0,F.jsx)(jn,{$inline:!0,onClick:n=>{n.stopPropagation(),Hr(e,t.path)},title:T(`remove_from_quick_access`),type:`button`,children:(0,F.jsx)(i,{size:11})})]},t.path)),D&&(0,F.jsxs)(wn,{$row:!0,onClick:()=>void Vr(e),title:T(`pin_a_folder_here`),type:`button`,children:[(0,F.jsx)(t,{size:15}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:T(`add_folder`)}),(0,F.jsx)(G,{children:T(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,F.jsx)(Gn,{mode:e.view,onContextMenu:Z,onOpen:_,onSelectionChange:We,selectCards:Ue,version:g});case`recent`:return Gr(e);case`drives`:return Jr(e);default:{let t=bn[e.id]??Ae();return(0,F.jsx)(qn,{gridSize:t.gridSize,iconSize:t.iconSize,mode:e.view,onContextMenu:Z,onOpen:_,onPick:Ve,onSelectionChange:We,path:e.path??h,showCheckboxes:O?.showCheckboxes??oe().showCheckboxes,visibilityVersion:we})}}};return(0,F.jsxs)(Dt,{$flush:!!O?.overviewBanner,ref:Xn,children:[!De&&(0,F.jsxs)(en,{$overlay:!!O?.overviewBanner,children:[(0,F.jsx)(tn,{role:`group`,title:T(`columns`),children:[1,2,3,4,5].map(e=>(0,F.jsx)(nn,{$active:Tr===e,onClick:()=>void $({overviewColumns:e}),title:he(T,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),D&&(0,F.jsxs)(rn,{children:[(0,F.jsxs)(B,{onClick:()=>Gt(e=>!e),onPointerDown:e=>e.stopPropagation(),title:T(`add_a_panel`),type:`button`,children:[(0,F.jsx)(t,{size:12}),T(`add_panel`)]}),Wt&&(0,F.jsx)(an,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,F.jsx)(on,{onClick:()=>{Gt(!1),Br(e)},type:`button`,children:T(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),D&&(0,F.jsxs)(B,{onClick:()=>void Er(),title:T(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,F.jsx)(o,{size:12}),T(`restore_default_panels`)]}),Dn.available&&(0,F.jsx)(V,{onClick:e=>Dn.open(e.clientX,e.clientY),title:T(`selection_menu`),type:`button`,children:(0,F.jsx)(v,{size:14})}),(0,F.jsxs)(B,{onClick:()=>{et(e=>!e),Gt(!1),I(null),z(null),qt(null)},title:T(D?`done`:`edit`),type:`button`,children:[D?(0,F.jsx)(n,{size:13}):(0,F.jsx)(ne,{size:13}),T(D?`done`:`edit`)]})]}),Jt&&(0,F.jsx)(Pn,{children:Jt}),O?.overviewBanner&&(0,F.jsxs)(Ot,{ref:Zn,style:{height:`${$n}px`,"--banner-image-width":`${cr}px`,"--banner-image-shift":`${dr}px`,"--banner-travel":`${ur}px`,"--banner-overlap":`0px`},children:[(0,F.jsx)(kt,{children:_t?(0,F.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&rr({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:yt??void 0}):(0,F.jsx)(`img`,{alt:``,onLoad:e=>{let t=M?1920:e.currentTarget.naturalWidth||1920,n=M?1080:e.currentTarget.naturalHeight||1080;rr({width:t,height:n})},ref:Qn,src:yt??void 0})}),D&&(0,F.jsx)(At,{onDoubleClick:()=>{Yn(null),$({overviewBannerHeight:220})},onPointerCancel:jr.onPointerCancel,onPointerDown:jr.onPointerDown,onPointerMove:jr.onPointerMove,onPointerUp:jr.onPointerUp,title:T(`drag_to_resize_double_click_to_reset`)})]}),(0,F.jsxs)(jt,{$offset:O?.overviewBanner?100:0,children:[D&&(0,F.jsxs)(Mt,{children:[(0,F.jsxs)(Nt,{children:[(0,F.jsx)(Pt,{children:T(`banners`)}),O?.overviewBanner&&(0,F.jsxs)(B,{onClick:()=>pr(!0),title:T(`adjust_framing`),type:`button`,children:[(0,F.jsx)(ne,{size:12}),T(`adjust_framing`)]})]}),(0,F.jsxs)(Ft,{children:[(0,F.jsx)(zt,{children:(0,F.jsx)(Bt,{$active:!O?.overviewBanner,onClick:kr,title:T(`no_banner`),type:`button`,children:(0,F.jsxs)(Ut,{children:[(0,F.jsx)(i,{size:16}),(0,F.jsx)(`span`,{children:T(`no_banner`)})]})})}),it.map(e=>(0,F.jsx)(zt,{children:(0,F.jsx)(Bt,{$active:O?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:`${T(e.concept)} · ${T(e.preset)}`,type:`button`,children:(0,F.jsx)(wt,{source:e.id,theme:s})})},e.id)),rt.map(e=>(0,F.jsx)(zt,{children:(0,F.jsxs)(Bt,{$active:O?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:T(e.name),type:`button`,children:[(0,F.jsx)(wt,{poster:e.poster,source:e.id,theme:s}),(0,F.jsx)(Ht,{children:(0,F.jsx)(re,{size:11})})]})},e.id)),(O?.overviewBanners??[]).map(e=>(0,F.jsxs)(zt,{children:[(0,F.jsx)(Bt,{$active:O?.overviewBanner===e||O?.overviewBanner===`url:${e}`,onClick:()=>void $({overviewBanner:be(e)?`url:${e}`:e}),title:e,type:`button`,children:(0,F.jsx)(wt,{source:e,theme:s})}),(0,F.jsx)(Vt,{onClick:()=>Ar(e),title:T(`remove`),type:`button`,children:(0,F.jsx)(i,{size:10})})]},e)),(0,F.jsxs)(Qt,{onClick:()=>void Dr(),title:T(`add_banner`),type:`button`,children:[(0,F.jsx)(t,{size:18}),(0,F.jsx)(`span`,{children:T(`add_banner`)})]})]}),(0,F.jsxs)(It,{children:[(0,F.jsx)(Lt,{onChange:e=>xt(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Or()},placeholder:`https://…`,value:bt}),(0,F.jsx)(Rt,{disabled:!be(bt),onClick:()=>void Or(),type:`button`,children:T(`add_url`)})]})]}),(0,F.jsx)(sn,{ref:_r,$columns:Tr,children:gr.map(e=>{let t=Q.indexOf(e.id),n=bn[e.id]??Ae();return(0,F.jsxs)(cn,{children:[(0,F.jsxs)(ln,{children:[(0,F.jsxs)(un,{children:[(0,F.jsxs)(kn,{children:[D?(0,F.jsx)(An,{onClick:()=>I(vr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:T(`change_icon`),type:`button`,children:(0,F.jsx)(Oe,{panel:e,size:15})}):(0,F.jsx)(Oe,{panel:e,size:15}),vr(e.id)&&(0,F.jsx)(St,{onPick:t=>zr(e.id,t),value:e.icon})]}),D?(0,F.jsx)(pn,{defaultValue:e.title,onBlur:t=>Nr(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,F.jsx)(fn,{children:T(e.title)})]}),(0,F.jsxs)(dn,{children:[!D&&e.kind===`recent`&&(0,F.jsx)(B,{onClick:()=>void ce().then(x),title:T(`clear`),type:`button`,children:T(`clear`)}),!D&&e.kind===`frequent`&&(0,F.jsx)(B,{onClick:()=>void ue().then(()=>pe?.()),title:T(`clear_the_frequent_list`),type:`button`,children:T(`clear`)}),!D&&e.kind===`folder`&&(0,F.jsx)(B,{onClick:()=>_(e.path??h),title:T(`open_folder`),type:`button`,children:T(`open`)}),D&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(V,{$active:e.pinned,onClick:()=>Fr(e.id),title:e.pinned?T(`unpin_from_the_sidebar`):T(`pin_to_the_sidebar`),type:`button`,children:(0,F.jsx)(te,{size:12})}),(0,F.jsx)(V,{$active:e.view===`list`,onClick:()=>Pr(e.id,`list`),title:T(`list`),type:`button`,children:(0,F.jsx)(u,{size:13})}),(0,F.jsx)(V,{$active:e.view===`grid`,onClick:()=>Pr(e.id,`grid`),title:T(`grid`),type:`button`,children:(0,F.jsx)(d,{size:13})}),e.kind===`folder`&&(0,F.jsx)(Kn,{gridSize:n.gridSize,iconSize:n.iconSize,onChange:t=>Ir(e.id,t)}),(0,F.jsx)(V,{disabled:t===0,onClick:()=>Mr(e.id,-1),title:T(`move_up`),type:`button`,children:(0,F.jsx)(b,{size:12})}),(0,F.jsx)(V,{disabled:t===Q.length-1,onClick:()=>Mr(e.id,1),title:T(`move_down`),type:`button`,children:(0,F.jsx)(b,{size:12})}),(0,F.jsx)(V,{onClick:()=>Rr(e.id),title:T(`remove_panel`),type:`button`,children:(0,F.jsx)(i,{size:12})})]})]})]}),e.kind===`folder`?Xr(e):(0,F.jsx)(On,{children:Xr(e)})]},e.id)})})]}),fr&&yt&&(0,F.jsx)(Tt,{height:$n,offset:ir,onCancel:()=>pr(!1),onSave:e=>{$({overviewBannerOffset:e}),pr(!1)},source:yt,video:_t}),J&&(0,F.jsx)(lt,{directory:h,extraItems:J.extraItems,menu:{x:J.x,y:J.y,paths:[J.target.path]},onClose:()=>Nn(null),onCopy:(e,t)=>void dt(e,t),onAddToTray:Ge,onAddFavorite:Ke,onRemoveFavorite:qe,favoritePaths:Je,onExtractArchive:Ye,onOpenAsArchive:Xe,onAddToStartMenu:Ze,onOpen:hr,onOpenFile:e=>Ve?Ve(e):void le(e),platform:$e,shortcuts:Ie(),target:J.target}),Y&&(0,F.jsx)(ct,{items:ft(T,{path:Y.location,isDirectory:!0,local:!1,platform:$e,onOpen:()=>_(Y.location,!1),onOpenInNewTab:()=>_(Y.location,!0)}),onClose:()=>Un(null),x:Y.x,y:Y.y})]})}function Wn({value:e,onChange:t,onCommit:r,onCancel:a,maxLength:o=120}){let s=ee();return(0,F.jsxs)(Nn,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,F.jsx)(`input`,{autoFocus:!0,maxLength:o,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&r(),e.key===`Escape`&&a()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,F.jsx)(Y,{onClick:a,title:s(`cancel`),type:`button`,children:(0,F.jsx)(i,{size:11})}),(0,F.jsx)(Y,{$apply:!0,onClick:r,title:s(`rename_volume`),type:`button`,children:(0,F.jsx)(n,{size:12})})]})}function Gn({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:a}){let o=ee(),[s,c]=(0,P.useState)(null),[l,u]=(0,P.useState)(null),d=ut(),f=e=>i?(u(e),r?.([e]),!0):!1;if((0,P.useEffect)(()=>{pe().then(c,()=>c([]))},[a]),!s)return(0,F.jsx)(X,{children:o(`reading`)});if(s.length===0)return(0,F.jsx)(X,{children:o(`folders_you_open_often_show_up_here`)});let p=e=>he(o,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,F.jsx)(xn,{children:s.map(e=>{let r=A(d,e.path);return(0,F.jsxs)(Sn,{$plain:!1,$selected:l===e.path,onClick:n=>{f(e.path)||t(e.path,w(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,F.jsx)(U,{children:r&&d.useIcons?(0,F.jsx)(j,{place:r,size:18}):(0,F.jsx)(N,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:r?.name||e.name}),(0,F.jsx)(G,{children:p(e)})]})]},e.path)})}):(0,F.jsx)(Cn,{children:s.map(e=>{let r=A(d,e.path);return(0,F.jsxs)(K,{$selected:l===e.path,onClick:n=>{f(e.path)||t(e.path,w(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&d.useIcons?(0,F.jsx)(j,{place:r,size:15}):(0,F.jsx)(N,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:r?.name||e.name}),(0,F.jsx)(G,{children:p(e)})]})]},e.path)})})}function Kn({iconSize:e,gridSize:t,onChange:n}){let r=ee(),[a,s]=(0,P.useState)(!1),c=(0,P.useRef)(null),l=Ae();return we(c,()=>s(!1),{enabled:a,escape:!0}),(0,F.jsxs)(mn,{ref:c,children:[(0,F.jsx)(hn,{$active:a,onClick:()=>s(e=>!e),title:r(`view`),type:`button`,children:(0,F.jsx)(h,{size:12})}),a&&(0,F.jsxs)(_t,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,F.jsxs)(bt,{children:[(0,F.jsxs)(gt,{children:[(0,F.jsx)(m,{size:12}),r(`view`)]}),(0,F.jsx)(vt,{onClick:()=>s(!1),title:r(`close`),type:`button`,children:(0,F.jsx)(i,{size:10})})]}),(0,F.jsx)(xt,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,F.jsxs)(gn,{children:[(0,F.jsxs)(H,{children:[(0,F.jsxs)(_n,{children:[(0,F.jsx)(u,{size:11}),r(`list_icon_size`),(0,F.jsxs)(vn,{children:[e,`px`]})]}),(0,F.jsxs)(yn,{children:[(0,F.jsx)(mt,{$fill:ht(e,16,48),"aria-label":r(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,F.jsx)(bn,{"aria-label":r(`reset`),disabled:e===l.iconSize,onClick:()=>n({iconSize:l.iconSize}),title:r(`reset`),type:`button`,children:(0,F.jsx)(o,{size:11})})]})]}),(0,F.jsxs)(H,{children:[(0,F.jsxs)(_n,{children:[(0,F.jsx)(d,{size:11}),r(`grid_size`),(0,F.jsxs)(vn,{children:[t,`px`]})]}),(0,F.jsxs)(yn,{children:[(0,F.jsx)(mt,{$fill:ht(t,100,260),"aria-label":r(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,F.jsx)(bn,{"aria-label":r(`reset`),disabled:t===l.gridSize,onClick:()=>n({gridSize:l.gridSize}),title:r(`reset`),type:`button`,children:(0,F.jsx)(o,{size:11})})]})]})]})})]})]})}function qn({path:e,mode:t,iconSize:r,gridSize:i,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:c,showCheckboxes:l,visibilityVersion:u}){let d=ee(),[p,m]=(0,P.useState)(null),[h,g]=(0,P.useState)(()=>new Set),_=(0,P.useRef)(null),v=ut();(0,P.useEffect)(()=>{e&&(m(null),de(e).then(m,()=>m(null)))},[e,u]),(0,P.useEffect)(()=>{if(f.available)return xe(`fs.changed`,t=>{typeof t?.path==`string`&&C(t.path,e)&&de(e,!1,!1,0,void 0,void 0,!0).then(m,()=>void 0)})},[e]),(0,P.useEffect)(()=>g(new Set),[e]);let y=(0,P.useMemo)(()=>p?st(p.entries,k,e=>e):[],[p]),b=(0,P.useMemo)(()=>y.flatMap(e=>e.items.map(e=>e.fullPath)),[y]);if((0,P.useEffect)(()=>c?.([...h]),[h,c]),!p)return(0,F.jsx)(X,{children:d(`reading`)});let x=b.length>0&&h.size>=b.length,te=h.size>0&&!x,ne=Math.max(34,r+14),re=(e,t)=>{let n=e.ctrlKey||e.metaKey;g(r=>{if(e.shiftKey&&_.current!==null){let e=b.indexOf(_.current),i=b.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(b[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),_.current=t,e}return _.current=t,new Set([t])})},ie=e=>{_.current=e,g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},ae=(e,t)=>{g(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},S=()=>{x?g(new Set):(_.current=b[0]??null,g(new Set(b)))},oe=(e,t)=>{t.isDirectory?a(t.fullPath,w(e)):s?s(t.fullPath):le(t.fullPath)},se=e=>{let t=M(e.name,e.isDirectory,null,d);if(!e.isDirectory)return d(`type_size`,{type:t,size:ge(e.size)});let n=p.counts[e.name];return n===void 0?t:d(`type_count_items`,{type:t,count:n})},ce=e=>{let t=A(v,e.fullPath),r=h.has(e.fullPath);return(0,F.jsxs)(qe,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:r,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>re(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>oe(t,e),title:e.name,children:[l&&(0,F.jsx)(Dn,{$checked:r,onClick:t=>{t.stopPropagation(),ie(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(r?`deselect`:`select`),type:`button`,children:r&&(0,F.jsx)(n,{size:10})}),(0,F.jsx)(D,{children:(0,F.jsx)(Ue,{children:t&&v.useIcons?(0,F.jsx)(j,{place:t,size:et(i)}):(0,F.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:et(i)})})}),(0,F.jsxs)(J,{children:[(0,F.jsx)(Ge,{children:t?.name||e.name}),(0,F.jsx)(O,{children:se(e)})]})]},e.fullPath)},ue=e=>{let t=A(v,e.fullPath),i=h.has(e.fullPath);return(0,F.jsxs)(K,{as:`div`,$height:ne,$selected:i,"data-path":e.fullPath,onClick:t=>re(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>oe(t,e),title:e.name,children:[l&&(0,F.jsx)(E,{$checked:i,onClick:t=>{t.stopPropagation(),ie(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(i?`deselect`:`select`),type:`button`,children:i&&(0,F.jsx)(n,{size:10})}),t&&v.useIcons?(0,F.jsx)(j,{place:t,size:r}):(0,F.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:r}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:t?.name||e.name}),(0,F.jsx)(G,{children:se(e)})]})]},e.fullPath)};return(0,F.jsx)(En,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||g(new Set)},children:p.entries.length===0?(0,F.jsx)(X,{children:d(`this_folder_is_empty`)}):(0,F.jsxs)(F.Fragment,{children:[l&&(0,F.jsxs)($e,{children:[(0,F.jsx)(Ye,{$checked:x,$partial:te,"aria-label":d(x?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),S()},title:d(x?`select_none`:`select_all`),type:`button`,children:x?(0,F.jsx)(n,{size:10}):te?(0,F.jsx)(T,{}):null}),(0,F.jsx)(`span`,{children:d(x?`select_none`:`select_all`)})]}),y.map(e=>{let r=e.items.map(e=>e.fullPath),a=r.filter(e=>h.has(e)).length,o=r.length>0&&a===r.length;return(0,F.jsxs)(Ze,{children:[(0,F.jsxs)(Je,{children:[l&&(0,F.jsx)(Ye,{$checked:o,$partial:a>0&&!o,"aria-label":d(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),ae(r,!o)},title:d(o?`select_none`:`select_all`),type:`button`,children:o?(0,F.jsx)(n,{size:10}):a>0?(0,F.jsx)(T,{}):null}),d(e.label),(0,F.jsx)(Qe,{children:e.items.length}),(0,F.jsx)(We,{})]}),t===`grid`?(0,F.jsx)(Ve,{$size:i,children:e.items.map(ce)}):(0,F.jsx)(Cn,{children:e.items.map(ue)})]},e.id)})]})})}export{Ct as n,Un as t};