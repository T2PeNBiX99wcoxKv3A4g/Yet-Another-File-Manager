import{$ as e,Ct as t,D as n,Dt as r,F as i,H as a,Tt as o,_n as s,a as c,bn as l,cn as u,ct as d,et as f,fn as p,gn as m,gt as h,kt as g,ln as _,t as v,ut as y,vn as b,x,xn as S,xt as ee,yt as te,zt as ne}from"./panel-wmJ-hguL.js";import{J as re,P as ie,T as C,U as ae,et as oe,i as se,k as ce,r as le,v as ue,wt as de,x as fe}from"./files-BBD92-pH.js";import{B as pe,L as me,S as he,V as ge,W as _e,_ as ve,g as ye,k as be,u as xe,v as Se,z as w}from"./theme-Dlkk17CH.js";import{t as Ce}from"./textSearch-Dp3Cm6PX.js";import{l as we,n as Te,t as Ee}from"./atoms-zroWfsm5.js";import{C as De,D as Oe,E as ke,F as Ae,O as je,P as Me,S as Ne,T as Pe,V as Fe,Z as T,f as Ie,k as Le,o as Re,p as ze}from"./share-BWjeS8mu.js";import{C as Be,D as Ve,_ as He,a as Ue,b as We,g as Ge,h as Ke,i as qe,l as Je,n as Ye,o as Xe,r as Ze,s as Qe,t as $e,u as E,v as D,w as O,y as et}from"./EntryTiles-9JYsaVcZ.js";import{a as tt,i as nt,n as rt,r as it}from"./concepts-CWJ2Eqdw.js";import{i as at,o as ot,r as k,s as st,t as ct}from"./grouping-B1LkZptj.js";import{l as A,n as j,o as M,r as lt,t as N,u as ut}from"./PathIcon-BBQPy8PW.js";import{c as dt}from"./dialogs-tDyELU2i.js";import{n as ft,t as pt}from"./EntryMenu-_tzQr61s.js";import{a as P,o as mt}from"./inputs-CB3q01qa.js";import{a as ht,i as gt,n as _t,o as vt,r as yt,t as bt}from"./panelChrome-B6GzF41y.js";import{t as xt}from"./IconPicker-B7XsltkN.js";var St=l({OverviewView:()=>X}),F=S(b(),1),I=_();function Ct({source:e,poster:t,theme:n}){let r=be(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=de(a,0,i?`.${i}`:``),s=t??nt(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,I.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,I.jsx)(`img`,{alt:``,src:s}):null}function wt({source:e,video:t,height:n,offset:r,onCancel:a,onSave:o}){let s=u(),c=(0,F.useRef)(null),l=(0,F.useRef)(!1),[d,f]=(0,F.useState)(null),[p,m]=(0,F.useState)(null),[h,g]=(0,F.useState)(0),_=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?f({width:1920,height:1080}):n>0&&r>0&&f({width:n,height:r}),i.width>0&&i.height>0&&m({width:i.width,height:i.height})},v=p&&d?Math.min(p.height,n*(p.width/d.width)):0,y=Math.max(0,(p?.height??0)-v);(0,F.useEffect)(()=>{p&&d&&!l.current&&(l.current=!0,g(Math.min(y,Math.max(0,r*y))))},[p,d,y,r]),(0,F.useEffect)(()=>{let e=()=>_();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,F.useEffect)(()=>{let e=window.requestAnimationFrame(_);return()=>window.cancelAnimationFrame(e)},[e,t]);let b=Ve({axis:`y`,min:0,max:y,value:h,onChange:g});return(0,I.jsx)(R,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,I.jsxs)(Wt,{children:[(0,I.jsxs)(Gt,{children:[(0,I.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,I.jsx)(Xt,{onClick:a,title:s(`cancel`),type:`button`,children:(0,I.jsx)(i,{size:12})})]}),(0,I.jsx)(Kt,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,I.jsxs)(qt,{children:[t?(0,I.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{_(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,I.jsx)(`img`,{alt:``,draggable:!1,onLoad:_,ref:e=>{c.current=e},src:e}),v>0&&(0,I.jsx)(z,{onPointerCancel:b.onPointerCancel,onPointerDown:b.onPointerDown,onPointerMove:b.onPointerMove,onPointerUp:b.onPointerUp,style:{height:v,top:h},children:(0,I.jsx)(B,{})})]}),(0,I.jsxs)(Jt,{children:[(0,I.jsx)(Yt,{onClick:a,type:`button`,children:s(`cancel`)}),(0,I.jsx)(Yt,{$primary:!0,onClick:()=>o(y>0?h/y:r),type:`button`,children:s(`save`)})]})]})})}var Tt=150,Et=120,L=200,Dt=m.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,Ot=m.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,kt=m.div`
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
`,At=m.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${Tt}px);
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
`,jt=m.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,Mt=m.section`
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
`,Nt=m.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,Pt=m.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,Ft=m.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,It=m.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Lt=m.input`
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
`,Rt=m.button`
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
`,zt=m.div`
    position: relative;
    width: 132px;
    height: 72px;
`,Bt=m.button`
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
`,Vt=m.button`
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
`,Ht=m.span`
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
`,Ut=m.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,R=m.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,Wt=m.div`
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
`,Gt=m.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,Kt=m.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,qt=m.div`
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
`,z=m.div`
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
`,B=m.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,Jt=m.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Yt=m.button`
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
`,Xt=m.button`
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
`,Zt=m.button`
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
`,Qt=68,$t=m.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?s`
            position: absolute;
            z-index: 10;
            top: ${Qt}px;
            right: 18px;
            padding: 4px;
            ${c}
        `:`padding-bottom: 14px;`}
`,en=m.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,tn=m.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,V=m.button`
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
`,nn=m.div`
    position: relative;
    display: inline-flex;
`,rn=m.div`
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
`,an=m.button`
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
`,on=m.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,sn=m.section`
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
`,cn=m.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    /* Headers without a trailing action are shorter than one with a clear/open button, which
       would move their panel bodies a few pixels up. Keep every head one height so each row's
       panel cards start on the same line. */
    min-height: 26px;
`,ln=m.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,un=m.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,dn=m.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,fn=m.input`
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
`,H=m.button`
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
`,pn=m.div`
    position: relative;
    display: inline-flex;
`,mn=m(vt)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,hn=m.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${v}
`,gn=m.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,U=m.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,_n=m.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,vn=m.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,yn=m.button`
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
`,bn=m.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,xn=m.div`
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    overflow: hidden;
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
`,W=m.span`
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
`,G=m.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,K=m.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sn=m.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,q=m.button`
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    overflow: hidden;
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
`,J=m.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,Cn=m.button`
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
`,wn=m.span`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,Tn=m.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,En=m.span`
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-width: 0;
    color: var(--text-primary);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);

    svg {
        color: inherit;
        opacity: 0.9;
    }
`,Dn=m.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: right;
    opacity: 0.85;
    transition: color 130ms ease;
`,On=m(K)`
    color: inherit;
    opacity: 0.8;
`,kn=m(Ye)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,An=m(E)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,jn=m(Ge)`
    user-select: none;
`,Mn=m.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,Nn=m.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,Pn=m.button`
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
`,Fn=m.button`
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
`,In=m.button`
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
`,Ln=m.span`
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
`,Rn=m.button`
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
`,zn=m(Te)`
    margin-bottom: 12px;
`,Y=m.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`,Bn=m.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,Vn=m.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Hn=m.input`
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
`,Un=m.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${v}
`,Wn=m.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Gn=m.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Kn=m(Ee)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,qn=m.button`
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
`;function X({theme:s,places:c,drives:l,recent:m,recentLimit:h,homePath:g,historyVersion:_,onOpen:v,onPlacesChanged:b,onRecentCleared:S,onLayoutChanged:ue,onHistoryChanged:fe,onDrivesChanged:xe,visibilityVersion:we=0,find:Te,onSearchMatches:Ee,readOnly:Be=!1,onPick:He,selectCards:Ue=!1,onSelectionChange:We,onAddToTray:Ge,onAddFavorite:Ke,onRemoveFavorite:qe,favoritePaths:Je,onExtractArchive:Ye,onOpenAsArchive:Xe,onAddToStartMenu:Ze,settingsVersion:Qe=0,platform:$e}){let E=u(),D=ut(),[O,et]=(0,F.useState)(!1),[k,ct]=(0,F.useState)(null),M=k?.overviewBanner??null,P=M?.startsWith(`builtin:`)??!1,mt=M?.startsWith(`url:`)?M.slice(4):be(M)?M:null,ht=P||mt?``:M??``,gt=P?``:mt?mt.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:ht.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,_t=P?tt(M):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(gt),vt=de(ht.length>0?ht:null,0,gt?`.${gt}`:``),yt=M?nt(M,s)??mt??vt:null,[bt,St]=(0,F.useState)(``),[Tt,R]=(0,F.useState)(null),[Wt,Gt]=(0,F.useState)(!1),[Kt,qt]=(0,F.useState)(null),[z,B]=(0,F.useState)(null),[Jt,Yt]=(0,F.useState)(null),[Xt,Qt]=(0,F.useState)([]),[pn,mn]=(0,F.useState)(null),[hn,gn]=(0,F.useState)(``),[U,_n]=(0,F.useState)(null),[vn,yn]=(0,F.useState)(null),[kn,An]=(0,F.useState)(je),jn=ot(`overview`),[Ln,Rn]=(0,F.useState)(null),[X,Qn]=(0,F.useState)(null),[$n,er]=(0,F.useState)(null),tr=(0,F.useRef)(null),nr=(0,F.useRef)(null),rr=(0,F.useRef)(null),ir=$n??k?.overviewBannerHeight??ae().overviewBannerHeight,[ar,or]=(0,F.useState)(0),[sr,cr]=(0,F.useState)(null),lr=Math.min(1,Math.max(0,k?.overviewBannerOffset??ae().overviewBannerOffset)),ur=ir+L,dr=sr&&ar>0?sr.height*(ar/sr.width):ur,fr=dr>0&&dr<ur+240?(ur+240)/dr:1,pr=Math.max(1,Math.round(ar*fr)),mr=Math.max(0,dr*fr-ur),hr=Math.min(Et,mr/2,Math.max(20,ir*.42)),gr=hr+lr*Math.max(0,mr-hr*2),[_r,vr]=(0,F.useState)(!1),yr=(e,t=!1)=>Ue?(_n(e),yn({path:e,isDirectory:t}),We?.([e]),!0):!1,Z=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),_n(t),yn({path:t,isDirectory:n}),Rn({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};(0,F.useEffect)(()=>(at(`overview`,vn?(e,t)=>Rn({x:e,y:t,target:vn}):null),()=>at(`overview`,null)),[vn]);let br=(e,t)=>v(e,t);(0,F.useEffect)(()=>{re().then(ct,()=>ct(null))},[Qe]),(0,F.useEffect)(()=>{Le(kn)},[kn]),(0,F.useEffect)(()=>{if(p.available)return ze().then(Qt,()=>void 0),p.on(e=>{e.type===`share.peers`&&Re().then(Qt,()=>void 0)})},[]),(0,F.useEffect)(()=>{let e=tr.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,F.useEffect)(()=>{if(P&&!_t){cr({width:1920,height:1080});return}cr(null);let e=rr.current;e?.complete&&e.naturalWidth>0&&cr({width:e.naturalWidth,height:e.naturalHeight})},[M,P,_t]),(0,F.useEffect)(()=>{let e=nr.current;if(!e)return;let t=()=>or(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[k?.overviewBanner]),(0,F.useEffect)(()=>{if(!Tt)return;let e=()=>R(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||R(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[Tt]),(0,F.useEffect)(()=>{if(!Wt)return;let e=()=>Gt(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[Wt]);let xr=Pe(k,g),Q=xr.map(e=>e.id),Sr=(0,F.useRef)(null),Cr=e=>Tt?.kind===`panel`&&Tt.id===e,wr=e=>Tt?.kind===`place`&&Tt.id===e;(0,F.useEffect)(()=>{if(!p.available)return;let e=xr.filter(e=>e.kind===`folder`).map(e=>e.path??g).filter(e=>e.length>0);return p.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>p.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[xr.map(e=>e.path??e.id).join(`|`),g]),Ce(Sr,Te??null,`section`,Ee??(()=>void 0),[m.length,c.length,l.length,we]);let Tr=async(e,t)=>{let n={...k?.placeIcons};t?n[e]=t:delete n[e],R(null),await $({placeIcons:n}),b(await C())},Er=async(e,t)=>{let n={...k?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],B(null),await $({placeNames:n}),b(await C())},Dr=e=>{Yt(null),qt({drive:e,label:e.label||`Local Disk`})},Or=async()=>{if(!Kt)return;let{drive:e,label:t}=Kt;qt(null);let n=await ie(e.name,t.trim());n.ok?(Yt(null),xe?.()):Yt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},kr=$e===`windows`,Ar=k?.overviewColumns??ae().overviewColumns,$=async e=>{if(!k)return;let t={...k,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};ct(await oe(t)),ue?.()},jr=async()=>{await $({overviewPanels:[...Ne],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),b(await C()),et(!1),An({})},Mr=async()=>{let e=await Me([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=k?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},Nr=async()=>{let e=bt.trim();if(!k||!be(e))return;let t=k.overviewBanners??[];St(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},Pr=()=>void $({overviewBanner:``}),Fr=e=>void $({overviewBanners:(k?.overviewBanners??[]).filter(t=>t!==e),...k?.overviewBanner===e||k?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),Ir=Ve({axis:`y`,min:120,max:900,value:ir,onChange:er,onCommit:e=>void $({overviewBannerHeight:e})}),Lr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Rr=(e,t)=>{let n={...k?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},zr=(e,t)=>void $({overviewViews:{...k?.overviewViews,[e]:t}}),Br=e=>{let t=k?.overviewPinned??xr.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:xr.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Vr=(e,t)=>An(n=>({...n,[e]:{...n[e]??ke(),...t}})),Hr=e=>{An(t=>{let n={...t};return delete n[e],n})},Ur=e=>{R(null);let t=t=>{let n={...t};return delete n[e],n},n=k?.overviewPinned??xr.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(k?.overviewTitles),overviewViews:t(k?.overviewViews),overviewIcons:t(k?.overviewIcons),panelPlaces:t(k?.panelPlaces)}),Hr(e)},Wr=(e,t)=>{let n={...k?.overviewIcons};t?n[e]=t:delete n[e],R(null),$({overviewIcons:n})},Gr=async e=>{if(!k)return;if(e===`folder`){let e=await Ae(g||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},Kr=async e=>{let t=await Ae();if(!t)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...c.map(e=>e.path),t])]}),b(await C());return}let n=e.places??[];n.some(e=>w(e,t))||await $({panelPlaces:{...k?.panelPlaces,[e.id]:[...n,t]}})},qr=async(e,t)=>{R(null),e.id===`quick`?(await $({quickAccess:c.filter(e=>!w(e.path,t)).map(e=>e.path)}),b(await C())):await $({panelPlaces:{...k?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!w(e,t))}})},Jr=async(e,t,n)=>{if(w(t,n))return;let r=e.id===`quick`?c.map(e=>e.path):e.places??[],i=r.findIndex(e=>w(e,t)),a=r.findIndex(e=>w(e,n));if(i<0||a<0)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),e.id===`quick`?(await $({quickAccess:o}),b(await C())):await $({panelPlaces:{...k?.panelPlaces,[e.id]:o}})},Yr=(e,t)=>({draggable:O,onDragOver:e=>{O&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{O&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{O&&(n.preventDefault(),Jr(e,n.dataTransfer.getData(`text/plain`),t))}}),Xr=e=>{if(m.length===0)return(0,I.jsx)(Y,{children:E(`files_and_folders_you_open_show_up_here`)});let t=m.slice(0,h);return e.view===`grid`?(0,I.jsx)(bn,{children:t.map(e=>{let t=A(D,e.path);return(0,I.jsxs)(xn,{$plain:!1,$selected:U===e.path,onClick:t=>{yr(e.path,e.isDirectory)||(e.isDirectory?v(e.path,T(t)):ce(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,children:[(0,I.jsx)(W,{children:t&&D.useIcons?(0,I.jsx)(j,{place:t,size:18}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]})]},e.path)})}):(0,I.jsx)(Sn,{children:t.map(e=>{let t=A(D,e.path);return(0,I.jsxs)(q,{$selected:U===e.path,onClick:t=>{yr(e.path,e.isDirectory)||(e.isDirectory?v(e.path,T(t)):ce(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&D.useIcons?(0,I.jsx)(j,{place:t,size:15}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]})]},e.path)})})},Zr=e=>{let n=k?.favorites??[],r=async e=>{await $({favorites:n.filter(t=>t.path!==e)})},a=async(e,t)=>{e&&!n.some(t=>w(t.path,e))&&await $({favorites:[...n,{path:e,name:ye(e)||e,isDirectory:t}]})},o=(e,t,n)=>{O||yr(t,n)||(n?v(t,T(e)):ce(t))},s=O?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(Cn,{$row:e.view===`list`,onClick:()=>void Me().then(e=>a(e,!1)),title:E(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,I.jsx)(t,{size:15}):(0,I.jsx)(W,{children:(0,I.jsx)(t,{size:15})}),e.view===`list`?(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:E(`add_file`)}),(0,I.jsx)(K,{children:E(`pin_any_file_here`)})]}):(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:E(`add_file`)}),(0,I.jsx)(K,{children:E(`pin_any_file_here`)})]})]}),(0,I.jsxs)(Cn,{$row:e.view===`list`,onClick:()=>void Ae().then(e=>a(e,!0)),title:E(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,I.jsx)(t,{size:15}):(0,I.jsx)(W,{children:(0,I.jsx)(t,{size:15})}),e.view===`list`?(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:E(`add_folder`)}),(0,I.jsx)(K,{children:E(`pin_any_folder_here`)})]}):(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:E(`add_folder`)}),(0,I.jsx)(K,{children:E(`pin_any_folder_here`)})]})]})]}):null;return n.length===0&&!O?(0,I.jsx)(Y,{children:E(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,I.jsxs)(bn,{children:[n.map(e=>{let t=A(D,e.path);return(0,I.jsxs)(xn,{$plain:O,$selected:U===e.path,onClick:t=>o(t,e.path,e.isDirectory),onDoubleClick:()=>!O&&v(e.path,!1),onContextMenu:t=>pt({editing:O})&&Z(t,e.path,e.isDirectory),title:e.path,children:[O&&(0,I.jsx)(Fn,{onClick:t=>{t.stopPropagation(),r(e.path)},title:E(`remove_from_favorites`),type:`button`,children:(0,I.jsx)(i,{size:11})}),(0,I.jsx)(W,{children:t&&D.useIcons?(0,I.jsx)(j,{place:t,size:18}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]})]},e.path)}),s]}):(0,I.jsxs)(Sn,{children:[n.map(e=>{let t=A(D,e.path);return(0,I.jsxs)(q,{$selected:U===e.path,onClick:t=>o(t,e.path,e.isDirectory),onDoubleClick:()=>!O&&v(e.path,!1),onContextMenu:t=>pt({editing:O})&&Z(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&D.useIcons?(0,I.jsx)(j,{place:t,size:15}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]}),O&&(0,I.jsx)(Fn,{$inline:!0,onClick:t=>{t.stopPropagation(),r(e.path)},title:E(`remove_from_favorites`),type:`button`,children:(0,I.jsx)(i,{size:11})})]},e.path)}),s]})},Qr=(e,t,n)=>Z(e,n,!0,Be?void 0:[{label:E(`remove_from_quick_access`),icon:(0,I.jsx)(i,{size:14}),onSelect:()=>void qr(t,n)}]),$r=e=>{if(l.length===0)return(0,I.jsx)(Y,{children:E(`no_drives_are_available`)});let t=l.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=Math.round(Math.min(Math.max(n,0),1)*100),i=ge(n),o=(0,I.jsx)(wn,{"aria-hidden":`true`,children:(0,I.jsx)(Tn,{style:{width:`${r}%`,background:i}})}),s=Kt?.drive.name===t.name,c=s?(0,I.jsx)(Jn,{maxLength:32,onCancel:()=>qt(null),onChange:e=>qt({...Kt,label:e}),onCommit:()=>void Or(),value:Kt?.label??``}):(0,I.jsx)(I.Fragment,{children:Se(t)}),l=!s&&O&&kr&&(0,I.jsx)(In,{onClick:e=>{e.stopPropagation(),Dr(t)},title:E(`rename_volume`),type:`button`,children:(0,I.jsx)(te,{size:11})}),u=(0,I.jsx)(On,{children:E(`free_free_of_total`,{free:he(t.freeSpace),total:he(t.totalSize)})});return e.view===`grid`?(0,I.jsxs)(xn,{$plain:!1,$selected:U===t.name,onClick:e=>{!s&&yr(t.name,!0)||s||v(t.name,T(e))},onDoubleClick:()=>!s&&v(t.name,!1),onContextMenu:e=>!s&&Z(e,t.name,!0),title:t.name,children:[o,(0,I.jsxs)(En,{children:[(0,I.jsx)(W,{children:(0,I.jsx)(a,{size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsxs)(`strong`,{children:[c,s&&ve(t),l]}),u]}),(0,I.jsxs)(Dn,{$ink:pe(n),children:[r,`%`]})]})]},t.name):(0,I.jsxs)(q,{as:s?`div`:`button`,$selected:U===t.name,onClick:s?void 0:e=>{yr(t.name,!0)||v(t.name,T(e))},onDoubleClick:s?void 0:()=>v(t.name,!1),onContextMenu:s?void 0:e=>Z(e,t.name,!0),title:t.name,type:s?void 0:`button`,children:[o,(0,I.jsxs)(En,{children:[(0,I.jsx)(a,{size:18}),(0,I.jsxs)(J,{children:[(0,I.jsxs)(`strong`,{children:[c,s&&ve(t),l]}),u]}),(0,I.jsxs)(Dn,{$ink:pe(n),children:[r,`%`]})]})]},t.name)});return e.view===`grid`?(0,I.jsx)(bn,{children:t}):(0,I.jsx)(Sn,{children:t})},ei=()=>{let t=async e=>{mn(e.id);try{await Ie(e.host,e.port)}finally{mn(null)}},n=async()=>{let e=hn.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){mn(`manual`);try{await Ie(n,r)}finally{mn(null)}}};return(0,I.jsxs)(Bn,{children:[(0,I.jsxs)(Vn,{children:[(0,I.jsx)(Hn,{onChange:e=>gn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&n()},placeholder:E(`address_e_g_192_168_1_20_45701`),value:hn}),(0,I.jsx)(qn,{disabled:pn!==null||!hn.includes(`:`),onClick:()=>void n(),type:`button`,children:E(pn===`manual`?`pairing`:`pair_by_address`)})]}),Xt.length===0&&(0,I.jsx)(Y,{children:E(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),Xt.map(n=>(0,I.jsxs)(Un,{children:[(0,I.jsxs)(Wn,{children:[(0,I.jsx)(r,{size:14}),(0,I.jsx)(Gn,{title:n.host,children:n.name}),(0,I.jsx)(Kn,{$online:n.online,filled:!0,padding:`1px 7px`,size:9.5,children:n.paired?n.online?E(`paired`):E(`offline`):E(`not_paired`)}),!n.paired&&n.online&&(0,I.jsx)(qn,{disabled:pn===n.id,onClick:()=>void t(n),type:`button`,children:pn===n.id?E(`pairing`):E(`pair`)})]}),n.paired&&n.shares.length===0&&(0,I.jsx)(K,{children:E(`no_folders_are_shared_with_the_app_on_this_device`)}),n.shares.map(t=>(0,I.jsxs)(q,{onClick:e=>v(_e(n.id,t.id),T(e)),onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Qn({x:e.clientX,y:e.clientY,location:_e(n.id,t.id)})},title:`${n.name} · ${t.name}`,type:`button`,children:[(0,I.jsx)(r,{size:14}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t.name}),(0,I.jsx)(K,{children:n.name})]}),(0,I.jsx)(e,{size:12})]},t.id))]},n.id))]})},ti=e=>{switch(e.kind){case`share`:return ei();case`favorites`:return Zr(e);case`quick`:{let n=Oe(e,c,k);return!O&&n.length===0?(0,I.jsx)(Y,{children:E(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,I.jsxs)(bn,{children:[n.map(t=>(0,I.jsxs)(xn,{$plain:O,$selected:U===t.path,...Yr(e,t.path),onClick:e=>{!O&&!yr(t.path,!0)&&v(t.path,T(e))},onDoubleClick:()=>!O&&v(t.path,!1),onContextMenu:n=>pt({editing:O})&&Qr(n,e,t.path),title:t.path,children:[O&&(0,I.jsx)(Fn,{onClick:n=>{n.stopPropagation(),qr(e,t.path)},title:E(`remove_from_quick_access`),type:`button`,children:(0,I.jsx)(i,{size:11})}),(0,I.jsxs)(Nn,{children:[O?(0,I.jsx)(Pn,{onClick:e=>{e.stopPropagation(),R(wr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:E(`change_icon`),type:`button`,children:(0,I.jsx)(W,{children:(0,I.jsx)(j,{place:t})})}):(0,I.jsx)(W,{children:(0,I.jsx)(j,{place:t})}),wr(t.path)&&(0,I.jsx)(xt,{onPick:e=>void Tr(t.path,e),value:k?.placeIcons?.[t.path]??t.icon})]}),(0,I.jsxs)(G,{children:[z?.path===t.path?(0,I.jsx)(`strong`,{children:(0,I.jsx)(Jn,{onCancel:()=>B(null),onChange:e=>B({path:t.path,name:e}),onCommit:()=>void Er(t.path,z?.name??``),value:z?.name??``})}):(0,I.jsxs)(`strong`,{children:[t.name,O&&(0,I.jsx)(In,{onClick:e=>{e.stopPropagation(),R(null),B({path:t.path,name:t.name})},title:E(`rename_folder`),type:`button`,children:(0,I.jsx)(te,{size:11})})]}),(0,I.jsx)(K,{children:t.path})]})]},t.path)),O&&(0,I.jsxs)(Cn,{onClick:()=>void Kr(e),title:E(`pin_a_folder_here`),type:`button`,children:[(0,I.jsx)(W,{children:(0,I.jsx)(t,{size:15})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:E(`add_folder`)}),(0,I.jsx)(K,{children:E(`pin_a_directory_here`)})]})]})]}):(0,I.jsxs)(Sn,{children:[n.map(t=>(0,I.jsxs)(q,{$selected:U===t.path,...Yr(e,t.path),onClick:e=>{!O&&!yr(t.path,!0)&&v(t.path,T(e))},onDoubleClick:()=>!O&&v(t.path,!1),onContextMenu:n=>pt({editing:O})&&Qr(n,e,t.path),title:t.path,type:`button`,children:[(0,I.jsxs)(Nn,{children:[O?(0,I.jsx)(Pn,{onClick:e=>{e.stopPropagation(),R(wr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:E(`change_icon`),type:`button`,children:(0,I.jsx)(j,{place:t,size:15})}):(0,I.jsx)(j,{place:t,size:15}),wr(t.path)&&(0,I.jsx)(xt,{onPick:e=>void Tr(t.path,e),value:k?.placeIcons?.[t.path]??t.icon})]}),(0,I.jsxs)(J,{children:[z?.path===t.path?(0,I.jsx)(`strong`,{children:(0,I.jsx)(Jn,{onCancel:()=>B(null),onChange:e=>B({path:t.path,name:e}),onCommit:()=>void Er(t.path,z?.name??``),value:z?.name??``})}):(0,I.jsxs)(`strong`,{children:[t.name,O&&(0,I.jsx)(In,{onClick:e=>{e.stopPropagation(),R(null),B({path:t.path,name:t.name})},title:E(`rename_folder`),type:`button`,children:(0,I.jsx)(te,{size:11})})]}),(0,I.jsx)(K,{children:t.path})]}),O&&(0,I.jsx)(Fn,{$inline:!0,onClick:n=>{n.stopPropagation(),qr(e,t.path)},title:E(`remove_from_quick_access`),type:`button`,children:(0,I.jsx)(i,{size:11})})]},t.path)),O&&(0,I.jsxs)(Cn,{$row:!0,onClick:()=>void Kr(e),title:E(`pin_a_folder_here`),type:`button`,children:[(0,I.jsx)(t,{size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:E(`add_folder`)}),(0,I.jsx)(K,{children:E(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,I.jsx)(Yn,{mode:e.view,onContextMenu:Z,onOpen:v,onSelectionChange:We,selectCards:Ue,version:_});case`recent`:return Xr(e);case`drives`:return $r(e);default:{let t=kn[e.id]??ke();return(0,I.jsx)(Zn,{gridSize:t.gridSize,iconSize:t.iconSize,mode:e.view,onContextMenu:Z,onOpen:v,onPick:He,onSelectionChange:We,path:e.path??g,showCheckboxes:k?.showCheckboxes??ae().showCheckboxes,visibilityVersion:we})}}};return(0,I.jsxs)(Dt,{$flush:!!k?.overviewBanner,ref:tr,children:[!Be&&(0,I.jsxs)($t,{$overlay:!!k?.overviewBanner,children:[(0,I.jsx)(en,{role:`group`,title:E(`columns`),children:[1,2,3,4,5].map(e=>(0,I.jsx)(tn,{$active:Ar===e,onClick:()=>void $({overviewColumns:e}),title:me(E,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),O&&(0,I.jsxs)(nn,{children:[(0,I.jsxs)(V,{onClick:()=>Gt(e=>!e),onPointerDown:e=>e.stopPropagation(),title:E(`add_a_panel`),type:`button`,children:[(0,I.jsx)(t,{size:12}),E(`add_panel`)]}),Wt&&(0,I.jsx)(rn,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,I.jsx)(an,{onClick:()=>{Gt(!1),Gr(e)},type:`button`,children:E(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),O&&(0,I.jsxs)(V,{onClick:()=>void jr(),title:E(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,I.jsx)(o,{size:12}),E(`restore_default_panels`)]}),jn.available&&(0,I.jsx)(H,{onClick:e=>jn.open(e.clientX,e.clientY),title:E(`selection_menu`),type:`button`,children:(0,I.jsx)(y,{size:14})}),(0,I.jsxs)(V,{onClick:()=>{et(e=>!e),Gt(!1),R(null),B(null),qt(null)},title:E(O?`done`:`edit`),type:`button`,children:[O?(0,I.jsx)(n,{size:13}):(0,I.jsx)(te,{size:13}),E(O?`done`:`edit`)]})]}),Jt&&(0,I.jsx)(zn,{children:Jt}),k?.overviewBanner&&(0,I.jsxs)(Ot,{ref:nr,style:{height:`${ir}px`,"--banner-image-width":`${pr}px`,"--banner-image-shift":`${gr}px`,"--banner-travel":`${hr}px`,"--banner-overlap":`0px`},children:[(0,I.jsx)(kt,{children:_t?(0,I.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&cr({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:yt??void 0}):(0,I.jsx)(`img`,{alt:``,onLoad:e=>{let t=P?1920:e.currentTarget.naturalWidth||1920,n=P?1080:e.currentTarget.naturalHeight||1080;cr({width:t,height:n})},ref:rr,src:yt??void 0})}),O&&(0,I.jsx)(At,{onDoubleClick:()=>{er(null),$({overviewBannerHeight:220})},onPointerCancel:Ir.onPointerCancel,onPointerDown:Ir.onPointerDown,onPointerMove:Ir.onPointerMove,onPointerUp:Ir.onPointerUp,title:E(`drag_to_resize_double_click_to_reset`)})]}),(0,I.jsxs)(jt,{$offset:k?.overviewBanner?100:0,children:[O&&(0,I.jsxs)(Mt,{children:[(0,I.jsxs)(Nt,{children:[(0,I.jsx)(Pt,{children:E(`banners`)}),k?.overviewBanner&&(0,I.jsxs)(V,{onClick:()=>vr(!0),title:E(`adjust_framing`),type:`button`,children:[(0,I.jsx)(te,{size:12}),E(`adjust_framing`)]})]}),(0,I.jsxs)(Ft,{children:[(0,I.jsx)(zt,{children:(0,I.jsx)(Bt,{$active:!k?.overviewBanner,onClick:Pr,title:E(`no_banner`),type:`button`,children:(0,I.jsxs)(Ut,{children:[(0,I.jsx)(i,{size:16}),(0,I.jsx)(`span`,{children:E(`no_banner`)})]})})}),it.map(e=>(0,I.jsx)(zt,{children:(0,I.jsx)(Bt,{$active:k?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:`${E(e.concept)} · ${E(e.preset)}`,type:`button`,children:(0,I.jsx)(Ct,{source:e.id,theme:s})})},e.id)),rt.map(e=>(0,I.jsx)(zt,{children:(0,I.jsxs)(Bt,{$active:k?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:E(e.name),type:`button`,children:[(0,I.jsx)(Ct,{poster:e.poster,source:e.id,theme:s}),(0,I.jsx)(Ht,{children:(0,I.jsx)(ne,{size:11})})]})},e.id)),(k?.overviewBanners??[]).map(e=>(0,I.jsxs)(zt,{children:[(0,I.jsx)(Bt,{$active:k?.overviewBanner===e||k?.overviewBanner===`url:${e}`,onClick:()=>void $({overviewBanner:be(e)?`url:${e}`:e}),title:e,type:`button`,children:(0,I.jsx)(Ct,{source:e,theme:s})}),(0,I.jsx)(Vt,{onClick:()=>Fr(e),title:E(`remove`),type:`button`,children:(0,I.jsx)(i,{size:10})})]},e)),(0,I.jsxs)(Zt,{onClick:()=>void Mr(),title:E(`add_banner`),type:`button`,children:[(0,I.jsx)(t,{size:18}),(0,I.jsx)(`span`,{children:E(`add_banner`)})]})]}),(0,I.jsxs)(It,{children:[(0,I.jsx)(Lt,{onChange:e=>St(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Nr()},placeholder:`https://…`,value:bt}),(0,I.jsx)(Rt,{disabled:!be(bt),onClick:()=>void Nr(),type:`button`,children:E(`add_url`)})]})]}),(0,I.jsx)(on,{ref:Sr,$columns:Ar,children:xr.map(e=>{let t=Q.indexOf(e.id),n=kn[e.id]??ke();return(0,I.jsxs)(sn,{children:[(0,I.jsxs)(cn,{children:[(0,I.jsxs)(ln,{children:[(0,I.jsxs)(Nn,{children:[O?(0,I.jsx)(Pn,{onClick:()=>R(Cr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:E(`change_icon`),type:`button`,children:(0,I.jsx)(De,{panel:e,size:15})}):(0,I.jsx)(De,{panel:e,size:15}),Cr(e.id)&&(0,I.jsx)(xt,{onPick:t=>Wr(e.id,t),value:e.icon})]}),O?(0,I.jsx)(fn,{defaultValue:e.title,onBlur:t=>Rr(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,I.jsx)(dn,{children:E(e.title)})]}),(0,I.jsxs)(un,{children:[!O&&e.kind===`recent`&&(0,I.jsx)(V,{onClick:()=>void se().then(S),title:E(`clear`),type:`button`,children:E(`clear`)}),!O&&e.kind===`frequent`&&(0,I.jsx)(V,{onClick:()=>void le().then(()=>fe?.()),title:E(`clear_the_frequent_list`),type:`button`,children:E(`clear`)}),!O&&e.kind===`folder`&&(0,I.jsx)(V,{onClick:()=>v(e.path??g),title:E(`open_folder`),type:`button`,children:E(`open`)}),O&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(H,{$active:e.pinned,onClick:()=>Br(e.id),title:e.pinned?E(`unpin_from_the_sidebar`):E(`pin_to_the_sidebar`),type:`button`,children:(0,I.jsx)(ee,{size:12})}),(0,I.jsx)(H,{$active:e.view===`list`,onClick:()=>zr(e.id,`list`),title:E(`list`),type:`button`,children:(0,I.jsx)(d,{size:13})}),(0,I.jsx)(H,{$active:e.view===`grid`,onClick:()=>zr(e.id,`grid`),title:E(`grid`),type:`button`,children:(0,I.jsx)(f,{size:13})}),e.kind===`folder`&&(0,I.jsx)(Xn,{gridSize:n.gridSize,iconSize:n.iconSize,onChange:t=>Vr(e.id,t)}),(0,I.jsx)(H,{disabled:t===0,onClick:()=>Lr(e.id,-1),title:E(`move_up`),type:`button`,children:(0,I.jsx)(x,{size:12})}),(0,I.jsx)(H,{disabled:t===Q.length-1,onClick:()=>Lr(e.id,1),title:E(`move_down`),type:`button`,children:(0,I.jsx)(x,{size:12})}),(0,I.jsx)(H,{onClick:()=>Ur(e.id),title:E(`remove_panel`),type:`button`,children:(0,I.jsx)(i,{size:12})})]})]})]}),e.kind===`folder`?ti(e):(0,I.jsx)(Mn,{children:ti(e)})]},e.id)})})]}),_r&&yt&&(0,I.jsx)(wt,{height:ir,offset:lr,onCancel:()=>vr(!1),onSave:e=>{$({overviewBannerOffset:e}),vr(!1)},source:yt,video:_t}),Ln&&(0,I.jsx)(lt,{directory:g,extraItems:Ln.extraItems,menu:{x:Ln.x,y:Ln.y,paths:[Ln.target.path]},onClose:()=>Rn(null),onCopy:(e,t)=>void dt(e,t),onAddToTray:Ge,onAddFavorite:Ke,onRemoveFavorite:qe,favoritePaths:Je,onExtractArchive:Ye,onOpenAsArchive:Xe,onAddToStartMenu:Ze,onOpen:br,onOpenFile:e=>He?He(e):void ce(e),platform:$e,shortcuts:Fe(),target:Ln.target}),X&&(0,I.jsx)(st,{items:ft(E,{path:X.location,isDirectory:!0,local:!1,platform:$e,onOpen:()=>v(X.location,!1),onOpenInNewTab:()=>v(X.location,!0)}),onClose:()=>Qn(null),x:X.x,y:X.y})]})}function Jn({value:e,onChange:t,onCommit:r,onCancel:a,maxLength:o=120}){let s=u();return(0,I.jsxs)(Ln,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,I.jsx)(`input`,{autoFocus:!0,maxLength:o,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&r(),e.key===`Escape`&&a()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,I.jsx)(Rn,{onClick:a,title:s(`cancel`),type:`button`,children:(0,I.jsx)(i,{size:11})}),(0,I.jsx)(Rn,{$apply:!0,onClick:r,title:s(`rename_volume`),type:`button`,children:(0,I.jsx)(n,{size:12})})]})}function Yn({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:a}){let o=u(),[s,c]=(0,F.useState)(null),[l,d]=(0,F.useState)(null),f=ut(),p=e=>i?(d(e),r?.([e]),!0):!1;if((0,F.useEffect)(()=>{fe().then(c,()=>c([]))},[a]),!s)return(0,I.jsx)(Y,{children:o(`reading`)});if(s.length===0)return(0,I.jsx)(Y,{children:o(`folders_you_open_often_show_up_here`)});let m=e=>me(o,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,I.jsx)(bn,{children:s.map(e=>{let r=A(f,e.path);return(0,I.jsxs)(xn,{$plain:!1,$selected:l===e.path,onClick:n=>{p(e.path)||t(e.path,T(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,I.jsx)(W,{children:r&&f.useIcons?(0,I.jsx)(j,{place:r,size:18}):(0,I.jsx)(N,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:r?.name||e.name}),(0,I.jsx)(K,{children:m(e)})]})]},e.path)})}):(0,I.jsx)(Sn,{children:s.map(e=>{let r=A(f,e.path);return(0,I.jsxs)(q,{$selected:l===e.path,onClick:n=>{p(e.path)||t(e.path,T(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&f.useIcons?(0,I.jsx)(j,{place:r,size:15}):(0,I.jsx)(N,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:r?.name||e.name}),(0,I.jsx)(K,{children:m(e)})]})]},e.path)})})}function Xn({iconSize:e,gridSize:t,onChange:n}){let r=u(),[a,s]=(0,F.useState)(!1),c=(0,F.useRef)(null),l=ke();return we(c,()=>s(!1),{enabled:a,escape:!0}),(0,I.jsxs)(pn,{ref:c,children:[(0,I.jsx)(mn,{$active:a,onClick:()=>s(e=>!e),title:r(`view`),type:`button`,children:(0,I.jsx)(g,{size:12})}),a&&(0,I.jsxs)(gt,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,I.jsxs)(yt,{children:[(0,I.jsxs)(ht,{children:[(0,I.jsx)(h,{size:12}),r(`view`)]}),(0,I.jsx)(_t,{onClick:()=>s(!1),title:r(`close`),type:`button`,children:(0,I.jsx)(i,{size:10})})]}),(0,I.jsx)(bt,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,I.jsxs)(hn,{children:[(0,I.jsxs)(gn,{children:[(0,I.jsxs)(U,{children:[(0,I.jsx)(d,{size:11}),r(`list_icon_size`),(0,I.jsxs)(_n,{children:[e,`px`]})]}),(0,I.jsxs)(vn,{children:[(0,I.jsx)(P,{$fill:mt(e,16,48),"aria-label":r(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,I.jsx)(yn,{"aria-label":r(`reset`),disabled:e===l.iconSize,onClick:()=>n({iconSize:l.iconSize}),title:r(`reset`),type:`button`,children:(0,I.jsx)(o,{size:11})})]})]}),(0,I.jsxs)(gn,{children:[(0,I.jsxs)(U,{children:[(0,I.jsx)(f,{size:11}),r(`grid_size`),(0,I.jsxs)(_n,{children:[t,`px`]})]}),(0,I.jsxs)(vn,{children:[(0,I.jsx)(P,{$fill:mt(t,100,260),"aria-label":r(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,I.jsx)(yn,{"aria-label":r(`reset`),disabled:t===l.gridSize,onClick:()=>n({gridSize:l.gridSize}),title:r(`reset`),type:`button`,children:(0,I.jsx)(o,{size:11})})]})]})]})})]})]})}function Zn({path:e,mode:t,iconSize:r,gridSize:i,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:c,showCheckboxes:l,visibilityVersion:d}){let f=u(),[m,h]=(0,F.useState)(null),[g,_]=(0,F.useState)(()=>new Set),v=(0,F.useRef)(null),y=ut();(0,F.useEffect)(()=>{e&&(h(null),ue(e).then(h,()=>h(null)))},[e,d]),(0,F.useEffect)(()=>{if(p.available)return xe(`fs.changed`,t=>{typeof t?.path==`string`&&w(t.path,e)&&ue(e,!1,!1,0,void 0,void 0,!0).then(h,()=>void 0)})},[e]),(0,F.useEffect)(()=>_(new Set),[e]);let b=(0,F.useMemo)(()=>m?k(m.entries,ct,e=>e):[],[m]),x=(0,F.useMemo)(()=>b.flatMap(e=>e.items.map(e=>e.fullPath)),[b]);if((0,F.useEffect)(()=>c?.([...g]),[g,c]),!m)return(0,I.jsx)(Y,{children:f(`reading`)});let S=x.length>0&&g.size>=x.length,ee=g.size>0&&!S,te=Math.max(34,r+14),ne=(e,t)=>{let n=e.ctrlKey||e.metaKey;_(r=>{if(e.shiftKey&&v.current!==null){let e=x.indexOf(v.current),i=x.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(x[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),v.current=t,e}return v.current=t,new Set([t])})},re=e=>{v.current=e,_(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},ie=(e,t)=>{_(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},C=()=>{S?_(new Set):(v.current=x[0]??null,_(new Set(x)))},ae=(e,t)=>{t.isDirectory?a(t.fullPath,T(e)):s?s(t.fullPath):ce(t.fullPath)},oe=e=>{let t=M(e.name,e.isDirectory,null,f);if(!e.isDirectory)return f(`type_size`,{type:t,size:he(e.size)});let n=m.counts[e.name];return n===void 0?t:f(`type_count_items`,{type:t,count:n})},se=e=>{let t=A(y,e.fullPath),r=g.has(e.fullPath);return(0,I.jsxs)(Ke,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:r,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>ne(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>ae(t,e),title:e.name,children:[l&&(0,I.jsx)(An,{$checked:r,onClick:t=>{t.stopPropagation(),re(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:f(r?`deselect`:`select`),type:`button`,children:r&&(0,I.jsx)(n,{size:10})}),(0,I.jsx)(D,{children:(0,I.jsx)(He,{children:t&&y.useIcons?(0,I.jsx)(j,{place:t,size:O(i)}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:O(i)})})}),(0,I.jsxs)(jn,{children:[(0,I.jsx)(We,{children:t?.name||e.name}),(0,I.jsx)(et,{children:oe(e)})]})]},e.fullPath)},le=e=>{let t=A(y,e.fullPath),i=g.has(e.fullPath);return(0,I.jsxs)(q,{as:`div`,$height:te,$selected:i,"data-path":e.fullPath,onClick:t=>ne(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>ae(t,e),title:e.name,children:[l&&(0,I.jsx)(E,{$checked:i,onClick:t=>{t.stopPropagation(),re(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:f(i?`deselect`:`select`),type:`button`,children:i&&(0,I.jsx)(n,{size:10})}),t&&y.useIcons?(0,I.jsx)(j,{place:t,size:r}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:r}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:oe(e)})]})]},e.fullPath)};return(0,I.jsx)(kn,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||_(new Set)},children:m.entries.length===0?(0,I.jsx)(Y,{children:f(`this_folder_is_empty`)}):(0,I.jsxs)(I.Fragment,{children:[l&&(0,I.jsxs)(Qe,{children:[(0,I.jsx)(Je,{$checked:S,$partial:ee,"aria-label":f(S?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),C()},title:f(S?`select_none`:`select_all`),type:`button`,children:S?(0,I.jsx)(n,{size:10}):ee?(0,I.jsx)($e,{}):null}),(0,I.jsx)(`span`,{children:f(S?`select_none`:`select_all`)})]}),b.map(e=>{let r=e.items.map(e=>e.fullPath),a=r.filter(e=>g.has(e)).length,o=r.length>0&&a===r.length;return(0,I.jsxs)(Xe,{children:[(0,I.jsxs)(qe,{children:[l&&(0,I.jsx)(Je,{$checked:o,$partial:a>0&&!o,"aria-label":f(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),ie(r,!o)},title:f(o?`select_none`:`select_all`),type:`button`,children:o?(0,I.jsx)(n,{size:10}):a>0?(0,I.jsx)($e,{}):null}),f(e.label),(0,I.jsx)(Ze,{children:e.items.length}),(0,I.jsx)(Ue,{})]}),t===`grid`?(0,I.jsx)(Be,{$size:i,children:e.items.map(se)}):(0,I.jsx)(Sn,{children:e.items.map(le)})]},e.id)})]})})}export{St as n,X as t};