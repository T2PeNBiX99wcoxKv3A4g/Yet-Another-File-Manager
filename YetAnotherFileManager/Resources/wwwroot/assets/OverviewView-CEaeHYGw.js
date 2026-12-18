import{$ as e,Ct as t,D as n,Dt as r,F as i,H as a,Tt as o,_n as s,a as c,bn as l,cn as u,ct as d,et as f,fn as p,gn as m,gt as h,kt as g,ln as _,t as v,ut as y,vn as b,x,xn as S,xt as ee,yt as te,zt as ne}from"./panel-D-Okw_1B.js";import{J as re,P as ie,T as C,U as ae,et as oe,i as se,k as ce,r as le,v as ue,wt as de,x as fe}from"./files-DRPX1GMr.js";import{B as pe,L as me,S as he,U as ge,_ as _e,g as ve,k as ye,u as be,v as xe,z as w}from"./theme-IrLlCJd9.js";import{t as Se}from"./textSearch-_ZbaD20H.js";import{l as Ce,n as we,t as Te}from"./atoms-CjOsY9U5.js";import{C as Ee,D as De,E as Oe,F as ke,O as Ae,P as je,S as Me,T as Ne,V as Pe,Z as T,f as Fe,k as Ie,o as Le,p as Re}from"./share-Dn_7Iv80.js";import{C as ze,D as Be,_ as Ve,a as He,b as Ue,g as We,h as Ge,i as Ke,l as qe,n as Je,o as Ye,r as Xe,s as Ze,t as Qe,u as E,v as D,w as O,y as $e}from"./EntryTiles-DCNLlq1w.js";import{a as et,i as tt,n as nt,r as rt}from"./concepts-CWJ2Eqdw.js";import{i as it,o as at,r as k,s as ot,t as st}from"./grouping-Du_-v_iD.js";import{l as A,n as j,o as M,r as ct,t as N,u as lt}from"./PathIcon-CE5O29_f.js";import{c as ut}from"./dialogs-B0CD2tMi.js";import{n as dt,t as ft}from"./EntryMenu-Bi1_SPpR.js";import{a as P,o as pt}from"./inputs-D8n28To-.js";import{a as mt,i as ht,n as gt,o as _t,r as vt,t as yt}from"./panelChrome-DSwTlJNL.js";import{t as bt}from"./IconPicker-C5kuAJgS.js";var xt=l({OverviewView:()=>X}),F=S(b(),1),I=_();function St({source:e,poster:t,theme:n}){let r=ye(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=de(a,0,i?`.${i}`:``),s=t??tt(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,I.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,I.jsx)(`img`,{alt:``,src:s}):null}function Ct({source:e,video:t,height:n,offset:r,onCancel:a,onSave:o}){let s=u(),c=(0,F.useRef)(null),l=(0,F.useRef)(!1),[d,f]=(0,F.useState)(null),[p,m]=(0,F.useState)(null),[h,g]=(0,F.useState)(0),_=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?f({width:1920,height:1080}):n>0&&r>0&&f({width:n,height:r}),i.width>0&&i.height>0&&m({width:i.width,height:i.height})},v=p&&d?Math.min(p.height,n*(p.width/d.width)):0,y=Math.max(0,(p?.height??0)-v);(0,F.useEffect)(()=>{p&&d&&!l.current&&(l.current=!0,g(Math.min(y,Math.max(0,r*y))))},[p,d,y,r]),(0,F.useEffect)(()=>{let e=()=>_();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,F.useEffect)(()=>{let e=window.requestAnimationFrame(_);return()=>window.cancelAnimationFrame(e)},[e,t]);let b=Be({axis:`y`,min:0,max:y,value:h,onChange:g});return(0,I.jsx)(z,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,I.jsxs)(Ht,{children:[(0,I.jsxs)(Ut,{children:[(0,I.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,I.jsx)(Jt,{onClick:a,title:s(`cancel`),type:`button`,children:(0,I.jsx)(i,{size:12})})]}),(0,I.jsx)(Wt,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,I.jsxs)(Gt,{children:[t?(0,I.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{_(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,I.jsx)(`img`,{alt:``,draggable:!1,onLoad:_,ref:e=>{c.current=e},src:e}),v>0&&(0,I.jsx)(B,{onPointerCancel:b.onPointerCancel,onPointerDown:b.onPointerDown,onPointerMove:b.onPointerMove,onPointerUp:b.onPointerUp,style:{height:v,top:h},children:(0,I.jsx)(V,{})})]}),(0,I.jsxs)(Kt,{children:[(0,I.jsx)(qt,{onClick:a,type:`button`,children:s(`cancel`)}),(0,I.jsx)(qt,{$primary:!0,onClick:()=>o(y>0?h/y:r),type:`button`,children:s(`save`)})]})]})})}var L=150,wt=120,R=200,Tt=m.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,Et=m.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,Dt=m.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(100% + ${R}px);
    overflow: hidden;
    pointer-events: none;
    /* Opaque for the whole frame, then a long fade over the extra strip. The stops use the frame
       height, not a percentage, so a tall banner never fades inside its own picture. */
    -webkit-mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${R}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(R*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(R*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(R*.18)}px),
    transparent 100%);
    mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${R}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(R*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(R*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(R*.18)}px),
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
`,Ot=m.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${L}px);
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
`,kt=m.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,At=m.section`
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
`,jt=m.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,Mt=m.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,Nt=m.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,Pt=m.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Ft=m.input`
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
`,It=m.button`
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
`,Lt=m.div`
    position: relative;
    width: 132px;
    height: 72px;
`,Rt=m.button`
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
`,zt=m.button`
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
`,Bt=m.span`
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
`,Vt=m.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,z=m.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,Ht=m.div`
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
`,Ut=m.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,Wt=m.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,Gt=m.div`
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
`,B=m.div`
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
`,V=m.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,Kt=m.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,qt=m.button`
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
`,Jt=m.button`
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
`,Yt=m.button`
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
`,Xt=68,Zt=m.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?s`
            position: absolute;
            z-index: 10;
            top: ${Xt}px;
            right: 18px;
            padding: 4px;
            ${c}
        `:`padding-bottom: 14px;`}
`,Qt=m.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,$t=m.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,H=m.button`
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
`,en=m.div`
    position: relative;
    display: inline-flex;
`,tn=m.div`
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
`,nn=m.button`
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
`,rn=m.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,an=m.section`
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
`,on=m.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,sn=m.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,cn=m.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,ln=m.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,un=m.input`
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
`,U=m.button`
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
`,dn=m.div`
    position: relative;
    display: inline-flex;
`,fn=m(_t)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,pn=m.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${v}
`,mn=m.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,W=m.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,hn=m.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,gn=m.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,_n=m.button`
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
`,vn=m.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,yn=m.div`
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
`,G=m.span`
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
`,K=m.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,q=m.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,bn=m.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,xn=m.button`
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
`,Sn=m.button`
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
`,Cn=m.span`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,wn=m.span`
    display: block;
    height: 100%;
    opacity: 0.84;
    transition: width 130ms ease, background 130ms ease;
`,Tn=m.span`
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
`,En=m.span`
    flex-shrink: 0;
    margin-left: auto;
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: right;
`,Dn=m(q)`
    color: inherit;
    opacity: 0.8;
`,On=m(Je)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,kn=m(E)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,An=m(We)`
    user-select: none;
`,jn=m.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,Mn=m.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,Nn=m.button`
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
`,Pn=m.button`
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
`,Fn=m.button`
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
`,In=m.span`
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
`,Ln=m.button`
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
`,Rn=m(we)`
    margin-bottom: 12px;
`,Y=m.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`,zn=m.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,Bn=m.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Vn=m.input`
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
`,Hn=m.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${v}
`,Un=m.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Wn=m.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gn=m(Te)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,Kn=m.button`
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
`;function X({theme:s,places:c,drives:l,recent:m,recentLimit:h,homePath:g,historyVersion:_,onOpen:v,onPlacesChanged:b,onRecentCleared:S,onLayoutChanged:ue,onHistoryChanged:fe,onDrivesChanged:be,visibilityVersion:Ce=0,find:we,onSearchMatches:Te,readOnly:ze=!1,onPick:Ve,selectCards:He=!1,onSelectionChange:Ue,onAddToTray:We,onAddFavorite:Ge,onRemoveFavorite:Ke,favoritePaths:qe,onExtractArchive:Je,onOpenAsArchive:Ye,onAddToStartMenu:Xe,settingsVersion:Ze=0,platform:Qe}){let E=u(),D=lt(),[O,$e]=(0,F.useState)(!1),[k,st]=(0,F.useState)(null),M=k?.overviewBanner??null,P=M?.startsWith(`builtin:`)??!1,pt=M?.startsWith(`url:`)?M.slice(4):ye(M)?M:null,mt=P||pt?``:M??``,ht=P?``:pt?pt.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:mt.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,gt=P?et(M):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(ht),_t=de(mt.length>0?mt:null,0,ht?`.${ht}`:``),vt=M?tt(M,s)??pt??_t:null,[yt,xt]=(0,F.useState)(``),[L,z]=(0,F.useState)(null),[Ht,Ut]=(0,F.useState)(!1),[Wt,Gt]=(0,F.useState)(null),[B,V]=(0,F.useState)(null),[Kt,qt]=(0,F.useState)(null),[Jt,Xt]=(0,F.useState)([]),[dn,fn]=(0,F.useState)(null),[pn,mn]=(0,F.useState)(``),[W,hn]=(0,F.useState)(null),[gn,_n]=(0,F.useState)(null),[On,kn]=(0,F.useState)(Ae),An=at(`overview`),[In,Ln]=(0,F.useState)(null),[X,Zn]=(0,F.useState)(null),[Qn,$n]=(0,F.useState)(null),er=(0,F.useRef)(null),tr=(0,F.useRef)(null),nr=(0,F.useRef)(null),rr=Qn??k?.overviewBannerHeight??ae().overviewBannerHeight,[ir,ar]=(0,F.useState)(0),[or,sr]=(0,F.useState)(null),cr=Math.min(1,Math.max(0,k?.overviewBannerOffset??ae().overviewBannerOffset)),lr=rr+R,ur=or&&ir>0?or.height*(ir/or.width):lr,dr=ur>0&&ur<lr+240?(lr+240)/ur:1,fr=Math.max(1,Math.round(ir*dr)),pr=Math.max(0,ur*dr-lr),mr=Math.min(wt,pr/2,Math.max(20,rr*.42)),hr=mr+cr*Math.max(0,pr-mr*2),[gr,_r]=(0,F.useState)(!1),vr=(e,t=!1)=>He?(hn(e),_n({path:e,isDirectory:t}),Ue?.([e]),!0):!1,Z=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),hn(t),_n({path:t,isDirectory:n}),Ln({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};(0,F.useEffect)(()=>(it(`overview`,gn?(e,t)=>Ln({x:e,y:t,target:gn}):null),()=>it(`overview`,null)),[gn]);let yr=(e,t)=>v(e,t);(0,F.useEffect)(()=>{re().then(st,()=>st(null))},[Ze]),(0,F.useEffect)(()=>{Ie(On)},[On]),(0,F.useEffect)(()=>{if(p.available)return Re().then(Xt,()=>void 0),p.on(e=>{e.type===`share.peers`&&Le().then(Xt,()=>void 0)})},[]),(0,F.useEffect)(()=>{let e=er.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,F.useEffect)(()=>{if(P&&!gt){sr({width:1920,height:1080});return}sr(null);let e=nr.current;e?.complete&&e.naturalWidth>0&&sr({width:e.naturalWidth,height:e.naturalHeight})},[M,P,gt]),(0,F.useEffect)(()=>{let e=tr.current;if(!e)return;let t=()=>ar(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[k?.overviewBanner]),(0,F.useEffect)(()=>{if(!L)return;let e=()=>z(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||z(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[L]),(0,F.useEffect)(()=>{if(!Ht)return;let e=()=>Ut(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[Ht]);let br=Ne(k,g),Q=br.map(e=>e.id),xr=(0,F.useRef)(null),Sr=e=>L?.kind===`panel`&&L.id===e,Cr=e=>L?.kind===`place`&&L.id===e;(0,F.useEffect)(()=>{if(!p.available)return;let e=br.filter(e=>e.kind===`folder`).map(e=>e.path??g).filter(e=>e.length>0);return p.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>p.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[br.map(e=>e.path??e.id).join(`|`),g]),Se(xr,we??null,`section`,Te??(()=>void 0),[m.length,c.length,l.length,Ce]);let wr=async(e,t)=>{let n={...k?.placeIcons};t?n[e]=t:delete n[e],z(null),await $({placeIcons:n}),b(await C())},Tr=async(e,t)=>{let n={...k?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],V(null),await $({placeNames:n}),b(await C())},Er=e=>{qt(null),Gt({drive:e,label:e.label||`Local Disk`})},Dr=async()=>{if(!Wt)return;let{drive:e,label:t}=Wt;Gt(null);let n=await ie(e.name,t.trim());n.ok?(qt(null),be?.()):qt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},Or=Qe===`windows`,kr=k?.overviewColumns??ae().overviewColumns,$=async e=>{if(!k)return;let t={...k,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};st(await oe(t)),ue?.()},Ar=async()=>{await $({overviewPanels:[...Me],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),b(await C()),$e(!1),kn({})},jr=async()=>{let e=await je([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=k?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},Mr=async()=>{let e=yt.trim();if(!k||!ye(e))return;let t=k.overviewBanners??[];xt(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},Nr=()=>void $({overviewBanner:``}),Pr=e=>void $({overviewBanners:(k?.overviewBanners??[]).filter(t=>t!==e),...k?.overviewBanner===e||k?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),Fr=Be({axis:`y`,min:120,max:900,value:rr,onChange:$n,onCommit:e=>void $({overviewBannerHeight:e})}),Ir=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Lr=(e,t)=>{let n={...k?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},Rr=(e,t)=>void $({overviewViews:{...k?.overviewViews,[e]:t}}),zr=e=>{let t=k?.overviewPinned??br.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:br.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Br=(e,t)=>kn(n=>({...n,[e]:{...n[e]??Oe(),...t}})),Vr=e=>{kn(t=>{let n={...t};return delete n[e],n})},Hr=e=>{z(null);let t=t=>{let n={...t};return delete n[e],n},n=k?.overviewPinned??br.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(k?.overviewTitles),overviewViews:t(k?.overviewViews),overviewIcons:t(k?.overviewIcons),panelPlaces:t(k?.panelPlaces)}),Vr(e)},Ur=(e,t)=>{let n={...k?.overviewIcons};t?n[e]=t:delete n[e],z(null),$({overviewIcons:n})},Wr=async e=>{if(!k)return;if(e===`folder`){let e=await ke(g||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},Gr=async e=>{let t=await ke();if(!t)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...c.map(e=>e.path),t])]}),b(await C());return}let n=e.places??[];n.some(e=>w(e,t))||await $({panelPlaces:{...k?.panelPlaces,[e.id]:[...n,t]}})},Kr=async(e,t)=>{z(null),e.id===`quick`?(await $({quickAccess:c.filter(e=>!w(e.path,t)).map(e=>e.path)}),b(await C())):await $({panelPlaces:{...k?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!w(e,t))}})},qr=async(e,t,n)=>{if(w(t,n))return;let r=e.id===`quick`?c.map(e=>e.path):e.places??[],i=r.findIndex(e=>w(e,t)),a=r.findIndex(e=>w(e,n));if(i<0||a<0)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),e.id===`quick`?(await $({quickAccess:o}),b(await C())):await $({panelPlaces:{...k?.panelPlaces,[e.id]:o}})},Jr=(e,t)=>({draggable:O,onDragOver:e=>{O&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{O&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{O&&(n.preventDefault(),qr(e,n.dataTransfer.getData(`text/plain`),t))}}),Yr=e=>{if(m.length===0)return(0,I.jsx)(Y,{children:E(`files_and_folders_you_open_show_up_here`)});let t=m.slice(0,h);return e.view===`grid`?(0,I.jsx)(vn,{children:t.map(e=>{let t=A(D,e.path);return(0,I.jsxs)(yn,{$plain:!1,$selected:W===e.path,onClick:t=>{vr(e.path,e.isDirectory)||(e.isDirectory?v(e.path,T(t)):ce(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,children:[(0,I.jsx)(G,{children:t&&D.useIcons?(0,I.jsx)(j,{place:t,size:18}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(K,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(q,{children:e.path})]})]},e.path)})}):(0,I.jsx)(bn,{children:t.map(e=>{let t=A(D,e.path);return(0,I.jsxs)(xn,{$selected:W===e.path,onClick:t=>{vr(e.path,e.isDirectory)||(e.isDirectory?v(e.path,T(t)):ce(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&D.useIcons?(0,I.jsx)(j,{place:t,size:15}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(q,{children:e.path})]})]},e.path)})})},Xr=e=>{let n=k?.favorites??[],r=async e=>{await $({favorites:n.filter(t=>t.path!==e)})},a=async(e,t)=>{e&&!n.some(t=>w(t.path,e))&&await $({favorites:[...n,{path:e,name:ve(e)||e,isDirectory:t}]})},o=(e,t,n)=>{O||vr(t,n)||(n?v(t,T(e)):ce(t))},s=O?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(Sn,{$row:e.view===`list`,onClick:()=>void je().then(e=>a(e,!1)),title:E(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,I.jsx)(t,{size:15}):(0,I.jsx)(G,{children:(0,I.jsx)(t,{size:15})}),e.view===`list`?(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:E(`add_file`)}),(0,I.jsx)(q,{children:E(`pin_any_file_here`)})]}):(0,I.jsxs)(K,{children:[(0,I.jsx)(`strong`,{children:E(`add_file`)}),(0,I.jsx)(q,{children:E(`pin_any_file_here`)})]})]}),(0,I.jsxs)(Sn,{$row:e.view===`list`,onClick:()=>void ke().then(e=>a(e,!0)),title:E(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,I.jsx)(t,{size:15}):(0,I.jsx)(G,{children:(0,I.jsx)(t,{size:15})}),e.view===`list`?(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:E(`add_folder`)}),(0,I.jsx)(q,{children:E(`pin_any_folder_here`)})]}):(0,I.jsxs)(K,{children:[(0,I.jsx)(`strong`,{children:E(`add_folder`)}),(0,I.jsx)(q,{children:E(`pin_any_folder_here`)})]})]})]}):null;return n.length===0&&!O?(0,I.jsx)(Y,{children:E(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,I.jsxs)(vn,{children:[n.map(e=>{let t=A(D,e.path);return(0,I.jsxs)(yn,{$plain:O,$selected:W===e.path,onClick:t=>o(t,e.path,e.isDirectory),onDoubleClick:()=>!O&&v(e.path,!1),onContextMenu:t=>ft({editing:O})&&Z(t,e.path,e.isDirectory),title:e.path,children:[O&&(0,I.jsx)(Pn,{onClick:t=>{t.stopPropagation(),r(e.path)},title:E(`remove_from_favorites`),type:`button`,children:(0,I.jsx)(i,{size:11})}),(0,I.jsx)(G,{children:t&&D.useIcons?(0,I.jsx)(j,{place:t,size:18}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(K,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(q,{children:e.path})]})]},e.path)}),s]}):(0,I.jsxs)(bn,{children:[n.map(e=>{let t=A(D,e.path);return(0,I.jsxs)(xn,{$selected:W===e.path,onClick:t=>o(t,e.path,e.isDirectory),onDoubleClick:()=>!O&&v(e.path,!1),onContextMenu:t=>ft({editing:O})&&Z(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&D.useIcons?(0,I.jsx)(j,{place:t,size:15}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(q,{children:e.path})]}),O&&(0,I.jsx)(Pn,{$inline:!0,onClick:t=>{t.stopPropagation(),r(e.path)},title:E(`remove_from_favorites`),type:`button`,children:(0,I.jsx)(i,{size:11})})]},e.path)}),s]})},Zr=(e,t,n)=>Z(e,n,!0,ze?void 0:[{label:E(`remove_from_quick_access`),icon:(0,I.jsx)(i,{size:14}),onSelect:()=>void Kr(t,n)}]),Qr=e=>{if(l.length===0)return(0,I.jsx)(Y,{children:E(`no_drives_are_available`)});let t=l.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=Math.round(Math.min(Math.max(n,0),1)*100),i=pe(n),o=(0,I.jsx)(Cn,{"aria-hidden":`true`,children:(0,I.jsx)(wn,{style:{width:`${r}%`,background:i}})}),s=Wt?.drive.name===t.name,c=s?(0,I.jsx)(qn,{maxLength:32,onCancel:()=>Gt(null),onChange:e=>Gt({...Wt,label:e}),onCommit:()=>void Dr(),value:Wt?.label??``}):(0,I.jsx)(I.Fragment,{children:xe(t)}),l=!s&&O&&Or&&(0,I.jsx)(Fn,{onClick:e=>{e.stopPropagation(),Er(t)},title:E(`rename_volume`),type:`button`,children:(0,I.jsx)(te,{size:11})}),u=(0,I.jsx)(Dn,{children:E(`free_free_of_total`,{free:he(t.freeSpace),total:he(t.totalSize)})});return e.view===`grid`?(0,I.jsxs)(yn,{$plain:!1,$selected:W===t.name,onClick:e=>{!s&&vr(t.name,!0)||s||v(t.name,T(e))},onDoubleClick:()=>!s&&v(t.name,!1),onContextMenu:e=>!s&&Z(e,t.name,!0),title:t.name,children:[o,(0,I.jsxs)(Tn,{children:[(0,I.jsx)(G,{children:(0,I.jsx)(a,{size:18})}),(0,I.jsxs)(K,{children:[(0,I.jsxs)(`strong`,{children:[c,s&&_e(t),l]}),u]}),(0,I.jsxs)(En,{children:[r,`%`]})]})]},t.name):(0,I.jsxs)(xn,{as:s?`div`:`button`,$selected:W===t.name,onClick:s?void 0:e=>{vr(t.name,!0)||v(t.name,T(e))},onDoubleClick:s?void 0:()=>v(t.name,!1),onContextMenu:s?void 0:e=>Z(e,t.name,!0),title:t.name,type:s?void 0:`button`,children:[o,(0,I.jsxs)(Tn,{children:[(0,I.jsx)(a,{size:18}),(0,I.jsxs)(J,{children:[(0,I.jsxs)(`strong`,{children:[c,s&&_e(t),l]}),u]}),(0,I.jsxs)(En,{children:[r,`%`]})]})]},t.name)});return e.view===`grid`?(0,I.jsx)(vn,{children:t}):(0,I.jsx)(bn,{children:t})},$r=()=>{let t=async e=>{fn(e.id);try{await Fe(e.host,e.port)}finally{fn(null)}},n=async()=>{let e=pn.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){fn(`manual`);try{await Fe(n,r)}finally{fn(null)}}};return(0,I.jsxs)(zn,{children:[(0,I.jsxs)(Bn,{children:[(0,I.jsx)(Vn,{onChange:e=>mn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&n()},placeholder:E(`address_e_g_192_168_1_20_45701`),value:pn}),(0,I.jsx)(Kn,{disabled:dn!==null||!pn.includes(`:`),onClick:()=>void n(),type:`button`,children:E(dn===`manual`?`pairing`:`pair_by_address`)})]}),Jt.length===0&&(0,I.jsx)(Y,{children:E(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),Jt.map(n=>(0,I.jsxs)(Hn,{children:[(0,I.jsxs)(Un,{children:[(0,I.jsx)(r,{size:14}),(0,I.jsx)(Wn,{title:n.host,children:n.name}),(0,I.jsx)(Gn,{$online:n.online,filled:!0,padding:`1px 7px`,size:9.5,children:n.paired?n.online?E(`paired`):E(`offline`):E(`not_paired`)}),!n.paired&&n.online&&(0,I.jsx)(Kn,{disabled:dn===n.id,onClick:()=>void t(n),type:`button`,children:dn===n.id?E(`pairing`):E(`pair`)})]}),n.paired&&n.shares.length===0&&(0,I.jsx)(q,{children:E(`no_folders_are_shared_with_the_app_on_this_device`)}),n.shares.map(t=>(0,I.jsxs)(xn,{onClick:e=>v(ge(n.id,t.id),T(e)),onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Zn({x:e.clientX,y:e.clientY,location:ge(n.id,t.id)})},title:`${n.name} · ${t.name}`,type:`button`,children:[(0,I.jsx)(r,{size:14}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t.name}),(0,I.jsx)(q,{children:n.name})]}),(0,I.jsx)(e,{size:12})]},t.id))]},n.id))]})},ei=e=>{switch(e.kind){case`share`:return $r();case`favorites`:return Xr(e);case`quick`:{let n=De(e,c,k);return!O&&n.length===0?(0,I.jsx)(Y,{children:E(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,I.jsxs)(vn,{children:[n.map(t=>(0,I.jsxs)(yn,{$plain:O,$selected:W===t.path,...Jr(e,t.path),onClick:e=>{!O&&!vr(t.path,!0)&&v(t.path,T(e))},onDoubleClick:()=>!O&&v(t.path,!1),onContextMenu:n=>ft({editing:O})&&Zr(n,e,t.path),title:t.path,children:[O&&(0,I.jsx)(Pn,{onClick:n=>{n.stopPropagation(),Kr(e,t.path)},title:E(`remove_from_quick_access`),type:`button`,children:(0,I.jsx)(i,{size:11})}),(0,I.jsxs)(Mn,{children:[O?(0,I.jsx)(Nn,{onClick:e=>{e.stopPropagation(),z(Cr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:E(`change_icon`),type:`button`,children:(0,I.jsx)(G,{children:(0,I.jsx)(j,{place:t})})}):(0,I.jsx)(G,{children:(0,I.jsx)(j,{place:t})}),Cr(t.path)&&(0,I.jsx)(bt,{onPick:e=>void wr(t.path,e),value:k?.placeIcons?.[t.path]??t.icon})]}),(0,I.jsxs)(K,{children:[B?.path===t.path?(0,I.jsx)(`strong`,{children:(0,I.jsx)(qn,{onCancel:()=>V(null),onChange:e=>V({path:t.path,name:e}),onCommit:()=>void Tr(t.path,B?.name??``),value:B?.name??``})}):(0,I.jsxs)(`strong`,{children:[t.name,O&&(0,I.jsx)(Fn,{onClick:e=>{e.stopPropagation(),z(null),V({path:t.path,name:t.name})},title:E(`rename_folder`),type:`button`,children:(0,I.jsx)(te,{size:11})})]}),(0,I.jsx)(q,{children:t.path})]})]},t.path)),O&&(0,I.jsxs)(Sn,{onClick:()=>void Gr(e),title:E(`pin_a_folder_here`),type:`button`,children:[(0,I.jsx)(G,{children:(0,I.jsx)(t,{size:15})}),(0,I.jsxs)(K,{children:[(0,I.jsx)(`strong`,{children:E(`add_folder`)}),(0,I.jsx)(q,{children:E(`pin_a_directory_here`)})]})]})]}):(0,I.jsxs)(bn,{children:[n.map(t=>(0,I.jsxs)(xn,{$selected:W===t.path,...Jr(e,t.path),onClick:e=>{!O&&!vr(t.path,!0)&&v(t.path,T(e))},onDoubleClick:()=>!O&&v(t.path,!1),onContextMenu:n=>ft({editing:O})&&Zr(n,e,t.path),title:t.path,type:`button`,children:[(0,I.jsxs)(Mn,{children:[O?(0,I.jsx)(Nn,{onClick:e=>{e.stopPropagation(),z(Cr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:E(`change_icon`),type:`button`,children:(0,I.jsx)(j,{place:t,size:15})}):(0,I.jsx)(j,{place:t,size:15}),Cr(t.path)&&(0,I.jsx)(bt,{onPick:e=>void wr(t.path,e),value:k?.placeIcons?.[t.path]??t.icon})]}),(0,I.jsxs)(J,{children:[B?.path===t.path?(0,I.jsx)(`strong`,{children:(0,I.jsx)(qn,{onCancel:()=>V(null),onChange:e=>V({path:t.path,name:e}),onCommit:()=>void Tr(t.path,B?.name??``),value:B?.name??``})}):(0,I.jsxs)(`strong`,{children:[t.name,O&&(0,I.jsx)(Fn,{onClick:e=>{e.stopPropagation(),z(null),V({path:t.path,name:t.name})},title:E(`rename_folder`),type:`button`,children:(0,I.jsx)(te,{size:11})})]}),(0,I.jsx)(q,{children:t.path})]}),O&&(0,I.jsx)(Pn,{$inline:!0,onClick:n=>{n.stopPropagation(),Kr(e,t.path)},title:E(`remove_from_quick_access`),type:`button`,children:(0,I.jsx)(i,{size:11})})]},t.path)),O&&(0,I.jsxs)(Sn,{$row:!0,onClick:()=>void Gr(e),title:E(`pin_a_folder_here`),type:`button`,children:[(0,I.jsx)(t,{size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:E(`add_folder`)}),(0,I.jsx)(q,{children:E(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,I.jsx)(Jn,{mode:e.view,onContextMenu:Z,onOpen:v,onSelectionChange:Ue,selectCards:He,version:_});case`recent`:return Yr(e);case`drives`:return Qr(e);default:{let t=On[e.id]??Oe();return(0,I.jsx)(Xn,{gridSize:t.gridSize,iconSize:t.iconSize,mode:e.view,onContextMenu:Z,onOpen:v,onPick:Ve,onSelectionChange:Ue,path:e.path??g,showCheckboxes:k?.showCheckboxes??ae().showCheckboxes,visibilityVersion:Ce})}}};return(0,I.jsxs)(Tt,{$flush:!!k?.overviewBanner,ref:er,children:[!ze&&(0,I.jsxs)(Zt,{$overlay:!!k?.overviewBanner,children:[(0,I.jsx)(Qt,{role:`group`,title:E(`columns`),children:[1,2,3,4,5].map(e=>(0,I.jsx)($t,{$active:kr===e,onClick:()=>void $({overviewColumns:e}),title:me(E,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),O&&(0,I.jsxs)(en,{children:[(0,I.jsxs)(H,{onClick:()=>Ut(e=>!e),onPointerDown:e=>e.stopPropagation(),title:E(`add_a_panel`),type:`button`,children:[(0,I.jsx)(t,{size:12}),E(`add_panel`)]}),Ht&&(0,I.jsx)(tn,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,I.jsx)(nn,{onClick:()=>{Ut(!1),Wr(e)},type:`button`,children:E(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),O&&(0,I.jsxs)(H,{onClick:()=>void Ar(),title:E(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,I.jsx)(o,{size:12}),E(`restore_default_panels`)]}),An.available&&(0,I.jsx)(U,{onClick:e=>An.open(e.clientX,e.clientY),title:E(`selection_menu`),type:`button`,children:(0,I.jsx)(y,{size:14})}),(0,I.jsxs)(H,{onClick:()=>{$e(e=>!e),Ut(!1),z(null),V(null),Gt(null)},title:E(O?`done`:`edit`),type:`button`,children:[O?(0,I.jsx)(n,{size:13}):(0,I.jsx)(te,{size:13}),E(O?`done`:`edit`)]})]}),Kt&&(0,I.jsx)(Rn,{children:Kt}),k?.overviewBanner&&(0,I.jsxs)(Et,{ref:tr,style:{height:`${rr}px`,"--banner-image-width":`${fr}px`,"--banner-image-shift":`${hr}px`,"--banner-travel":`${mr}px`,"--banner-overlap":`0px`},children:[(0,I.jsx)(Dt,{children:gt?(0,I.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&sr({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:vt??void 0}):(0,I.jsx)(`img`,{alt:``,onLoad:e=>{let t=P?1920:e.currentTarget.naturalWidth||1920,n=P?1080:e.currentTarget.naturalHeight||1080;sr({width:t,height:n})},ref:nr,src:vt??void 0})}),O&&(0,I.jsx)(Ot,{onDoubleClick:()=>{$n(null),$({overviewBannerHeight:220})},onPointerCancel:Fr.onPointerCancel,onPointerDown:Fr.onPointerDown,onPointerMove:Fr.onPointerMove,onPointerUp:Fr.onPointerUp,title:E(`drag_to_resize_double_click_to_reset`)})]}),(0,I.jsxs)(kt,{$offset:k?.overviewBanner?100:0,children:[O&&(0,I.jsxs)(At,{children:[(0,I.jsxs)(jt,{children:[(0,I.jsx)(Mt,{children:E(`banners`)}),k?.overviewBanner&&(0,I.jsxs)(H,{onClick:()=>_r(!0),title:E(`adjust_framing`),type:`button`,children:[(0,I.jsx)(te,{size:12}),E(`adjust_framing`)]})]}),(0,I.jsxs)(Nt,{children:[(0,I.jsx)(Lt,{children:(0,I.jsx)(Rt,{$active:!k?.overviewBanner,onClick:Nr,title:E(`no_banner`),type:`button`,children:(0,I.jsxs)(Vt,{children:[(0,I.jsx)(i,{size:16}),(0,I.jsx)(`span`,{children:E(`no_banner`)})]})})}),rt.map(e=>(0,I.jsx)(Lt,{children:(0,I.jsx)(Rt,{$active:k?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:`${E(e.concept)} · ${E(e.preset)}`,type:`button`,children:(0,I.jsx)(St,{source:e.id,theme:s})})},e.id)),nt.map(e=>(0,I.jsx)(Lt,{children:(0,I.jsxs)(Rt,{$active:k?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:E(e.name),type:`button`,children:[(0,I.jsx)(St,{poster:e.poster,source:e.id,theme:s}),(0,I.jsx)(Bt,{children:(0,I.jsx)(ne,{size:11})})]})},e.id)),(k?.overviewBanners??[]).map(e=>(0,I.jsxs)(Lt,{children:[(0,I.jsx)(Rt,{$active:k?.overviewBanner===e||k?.overviewBanner===`url:${e}`,onClick:()=>void $({overviewBanner:ye(e)?`url:${e}`:e}),title:e,type:`button`,children:(0,I.jsx)(St,{source:e,theme:s})}),(0,I.jsx)(zt,{onClick:()=>Pr(e),title:E(`remove`),type:`button`,children:(0,I.jsx)(i,{size:10})})]},e)),(0,I.jsxs)(Yt,{onClick:()=>void jr(),title:E(`add_banner`),type:`button`,children:[(0,I.jsx)(t,{size:18}),(0,I.jsx)(`span`,{children:E(`add_banner`)})]})]}),(0,I.jsxs)(Pt,{children:[(0,I.jsx)(Ft,{onChange:e=>xt(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Mr()},placeholder:`https://…`,value:yt}),(0,I.jsx)(It,{disabled:!ye(yt),onClick:()=>void Mr(),type:`button`,children:E(`add_url`)})]})]}),(0,I.jsx)(rn,{ref:xr,$columns:kr,children:br.map(e=>{let t=Q.indexOf(e.id),n=On[e.id]??Oe();return(0,I.jsxs)(an,{children:[(0,I.jsxs)(on,{children:[(0,I.jsxs)(sn,{children:[(0,I.jsxs)(Mn,{children:[O?(0,I.jsx)(Nn,{onClick:()=>z(Sr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:E(`change_icon`),type:`button`,children:(0,I.jsx)(Ee,{panel:e,size:15})}):(0,I.jsx)(Ee,{panel:e,size:15}),Sr(e.id)&&(0,I.jsx)(bt,{onPick:t=>Ur(e.id,t),value:e.icon})]}),O?(0,I.jsx)(un,{defaultValue:e.title,onBlur:t=>Lr(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,I.jsx)(ln,{children:E(e.title)})]}),(0,I.jsxs)(cn,{children:[!O&&e.kind===`recent`&&(0,I.jsx)(H,{onClick:()=>void se().then(S),title:E(`clear`),type:`button`,children:E(`clear`)}),!O&&e.kind===`frequent`&&(0,I.jsx)(H,{onClick:()=>void le().then(()=>fe?.()),title:E(`clear_the_frequent_list`),type:`button`,children:E(`clear`)}),!O&&e.kind===`folder`&&(0,I.jsx)(H,{onClick:()=>v(e.path??g),title:E(`open_folder`),type:`button`,children:E(`open`)}),O&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(U,{$active:e.pinned,onClick:()=>zr(e.id),title:e.pinned?E(`unpin_from_the_sidebar`):E(`pin_to_the_sidebar`),type:`button`,children:(0,I.jsx)(ee,{size:12})}),(0,I.jsx)(U,{$active:e.view===`list`,onClick:()=>Rr(e.id,`list`),title:E(`list`),type:`button`,children:(0,I.jsx)(d,{size:13})}),(0,I.jsx)(U,{$active:e.view===`grid`,onClick:()=>Rr(e.id,`grid`),title:E(`grid`),type:`button`,children:(0,I.jsx)(f,{size:13})}),e.kind===`folder`&&(0,I.jsx)(Yn,{gridSize:n.gridSize,iconSize:n.iconSize,onChange:t=>Br(e.id,t)}),(0,I.jsx)(U,{disabled:t===0,onClick:()=>Ir(e.id,-1),title:E(`move_up`),type:`button`,children:(0,I.jsx)(x,{size:12})}),(0,I.jsx)(U,{disabled:t===Q.length-1,onClick:()=>Ir(e.id,1),title:E(`move_down`),type:`button`,children:(0,I.jsx)(x,{size:12})}),(0,I.jsx)(U,{onClick:()=>Hr(e.id),title:E(`remove_panel`),type:`button`,children:(0,I.jsx)(i,{size:12})})]})]})]}),e.kind===`folder`?ei(e):(0,I.jsx)(jn,{children:ei(e)})]},e.id)})})]}),gr&&vt&&(0,I.jsx)(Ct,{height:rr,offset:cr,onCancel:()=>_r(!1),onSave:e=>{$({overviewBannerOffset:e}),_r(!1)},source:vt,video:gt}),In&&(0,I.jsx)(ct,{directory:g,extraItems:In.extraItems,menu:{x:In.x,y:In.y,paths:[In.target.path]},onClose:()=>Ln(null),onCopy:(e,t)=>void ut(e,t),onAddToTray:We,onAddFavorite:Ge,onRemoveFavorite:Ke,favoritePaths:qe,onExtractArchive:Je,onOpenAsArchive:Ye,onAddToStartMenu:Xe,onOpen:yr,onOpenFile:e=>Ve?Ve(e):void ce(e),platform:Qe,shortcuts:Pe(),target:In.target}),X&&(0,I.jsx)(ot,{items:dt(E,{path:X.location,isDirectory:!0,local:!1,platform:Qe,onOpen:()=>v(X.location,!1),onOpenInNewTab:()=>v(X.location,!0)}),onClose:()=>Zn(null),x:X.x,y:X.y})]})}function qn({value:e,onChange:t,onCommit:r,onCancel:a,maxLength:o=120}){let s=u();return(0,I.jsxs)(In,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,I.jsx)(`input`,{autoFocus:!0,maxLength:o,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&r(),e.key===`Escape`&&a()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,I.jsx)(Ln,{onClick:a,title:s(`cancel`),type:`button`,children:(0,I.jsx)(i,{size:11})}),(0,I.jsx)(Ln,{$apply:!0,onClick:r,title:s(`rename_volume`),type:`button`,children:(0,I.jsx)(n,{size:12})})]})}function Jn({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:a}){let o=u(),[s,c]=(0,F.useState)(null),[l,d]=(0,F.useState)(null),f=lt(),p=e=>i?(d(e),r?.([e]),!0):!1;if((0,F.useEffect)(()=>{fe().then(c,()=>c([]))},[a]),!s)return(0,I.jsx)(Y,{children:o(`reading`)});if(s.length===0)return(0,I.jsx)(Y,{children:o(`folders_you_open_often_show_up_here`)});let m=e=>me(o,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,I.jsx)(vn,{children:s.map(e=>{let r=A(f,e.path);return(0,I.jsxs)(yn,{$plain:!1,$selected:l===e.path,onClick:n=>{p(e.path)||t(e.path,T(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,I.jsx)(G,{children:r&&f.useIcons?(0,I.jsx)(j,{place:r,size:18}):(0,I.jsx)(N,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(K,{children:[(0,I.jsx)(`strong`,{children:r?.name||e.name}),(0,I.jsx)(q,{children:m(e)})]})]},e.path)})}):(0,I.jsx)(bn,{children:s.map(e=>{let r=A(f,e.path);return(0,I.jsxs)(xn,{$selected:l===e.path,onClick:n=>{p(e.path)||t(e.path,T(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&f.useIcons?(0,I.jsx)(j,{place:r,size:15}):(0,I.jsx)(N,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:r?.name||e.name}),(0,I.jsx)(q,{children:m(e)})]})]},e.path)})})}function Yn({iconSize:e,gridSize:t,onChange:n}){let r=u(),[a,s]=(0,F.useState)(!1),c=(0,F.useRef)(null),l=Oe();return Ce(c,()=>s(!1),{enabled:a,escape:!0}),(0,I.jsxs)(dn,{ref:c,children:[(0,I.jsx)(fn,{$active:a,onClick:()=>s(e=>!e),title:r(`view`),type:`button`,children:(0,I.jsx)(g,{size:12})}),a&&(0,I.jsxs)(ht,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,I.jsxs)(vt,{children:[(0,I.jsxs)(mt,{children:[(0,I.jsx)(h,{size:12}),r(`view`)]}),(0,I.jsx)(gt,{onClick:()=>s(!1),title:r(`close`),type:`button`,children:(0,I.jsx)(i,{size:10})})]}),(0,I.jsx)(yt,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,I.jsxs)(pn,{children:[(0,I.jsxs)(mn,{children:[(0,I.jsxs)(W,{children:[(0,I.jsx)(d,{size:11}),r(`list_icon_size`),(0,I.jsxs)(hn,{children:[e,`px`]})]}),(0,I.jsxs)(gn,{children:[(0,I.jsx)(P,{$fill:pt(e,16,48),"aria-label":r(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,I.jsx)(_n,{"aria-label":r(`reset`),disabled:e===l.iconSize,onClick:()=>n({iconSize:l.iconSize}),title:r(`reset`),type:`button`,children:(0,I.jsx)(o,{size:11})})]})]}),(0,I.jsxs)(mn,{children:[(0,I.jsxs)(W,{children:[(0,I.jsx)(f,{size:11}),r(`grid_size`),(0,I.jsxs)(hn,{children:[t,`px`]})]}),(0,I.jsxs)(gn,{children:[(0,I.jsx)(P,{$fill:pt(t,100,260),"aria-label":r(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,I.jsx)(_n,{"aria-label":r(`reset`),disabled:t===l.gridSize,onClick:()=>n({gridSize:l.gridSize}),title:r(`reset`),type:`button`,children:(0,I.jsx)(o,{size:11})})]})]})]})})]})]})}function Xn({path:e,mode:t,iconSize:r,gridSize:i,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:c,showCheckboxes:l,visibilityVersion:d}){let f=u(),[m,h]=(0,F.useState)(null),[g,_]=(0,F.useState)(()=>new Set),v=(0,F.useRef)(null),y=lt();(0,F.useEffect)(()=>{e&&(h(null),ue(e).then(h,()=>h(null)))},[e,d]),(0,F.useEffect)(()=>{if(p.available)return be(`fs.changed`,t=>{typeof t?.path==`string`&&w(t.path,e)&&ue(e,!1,!1,0,void 0,void 0,!0).then(h,()=>void 0)})},[e]),(0,F.useEffect)(()=>_(new Set),[e]);let b=(0,F.useMemo)(()=>m?k(m.entries,st,e=>e):[],[m]),x=(0,F.useMemo)(()=>b.flatMap(e=>e.items.map(e=>e.fullPath)),[b]);if((0,F.useEffect)(()=>c?.([...g]),[g,c]),!m)return(0,I.jsx)(Y,{children:f(`reading`)});let S=x.length>0&&g.size>=x.length,ee=g.size>0&&!S,te=Math.max(34,r+14),ne=(e,t)=>{let n=e.ctrlKey||e.metaKey;_(r=>{if(e.shiftKey&&v.current!==null){let e=x.indexOf(v.current),i=x.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(x[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),v.current=t,e}return v.current=t,new Set([t])})},re=e=>{v.current=e,_(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},ie=(e,t)=>{_(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},C=()=>{S?_(new Set):(v.current=x[0]??null,_(new Set(x)))},ae=(e,t)=>{t.isDirectory?a(t.fullPath,T(e)):s?s(t.fullPath):ce(t.fullPath)},oe=e=>{let t=M(e.name,e.isDirectory,null,f);if(!e.isDirectory)return f(`type_size`,{type:t,size:he(e.size)});let n=m.counts[e.name];return n===void 0?t:f(`type_count_items`,{type:t,count:n})},se=e=>{let t=A(y,e.fullPath),r=g.has(e.fullPath);return(0,I.jsxs)(Ge,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:r,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>ne(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>ae(t,e),title:e.name,children:[l&&(0,I.jsx)(kn,{$checked:r,onClick:t=>{t.stopPropagation(),re(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:f(r?`deselect`:`select`),type:`button`,children:r&&(0,I.jsx)(n,{size:10})}),(0,I.jsx)(D,{children:(0,I.jsx)(Ve,{children:t&&y.useIcons?(0,I.jsx)(j,{place:t,size:O(i)}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:O(i)})})}),(0,I.jsxs)(An,{children:[(0,I.jsx)(Ue,{children:t?.name||e.name}),(0,I.jsx)($e,{children:oe(e)})]})]},e.fullPath)},le=e=>{let t=A(y,e.fullPath),i=g.has(e.fullPath);return(0,I.jsxs)(xn,{as:`div`,$height:te,$selected:i,"data-path":e.fullPath,onClick:t=>ne(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>ae(t,e),title:e.name,children:[l&&(0,I.jsx)(E,{$checked:i,onClick:t=>{t.stopPropagation(),re(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:f(i?`deselect`:`select`),type:`button`,children:i&&(0,I.jsx)(n,{size:10})}),t&&y.useIcons?(0,I.jsx)(j,{place:t,size:r}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:r}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(q,{children:oe(e)})]})]},e.fullPath)};return(0,I.jsx)(On,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||_(new Set)},children:m.entries.length===0?(0,I.jsx)(Y,{children:f(`this_folder_is_empty`)}):(0,I.jsxs)(I.Fragment,{children:[l&&(0,I.jsxs)(Ze,{children:[(0,I.jsx)(qe,{$checked:S,$partial:ee,"aria-label":f(S?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),C()},title:f(S?`select_none`:`select_all`),type:`button`,children:S?(0,I.jsx)(n,{size:10}):ee?(0,I.jsx)(Qe,{}):null}),(0,I.jsx)(`span`,{children:f(S?`select_none`:`select_all`)})]}),b.map(e=>{let r=e.items.map(e=>e.fullPath),a=r.filter(e=>g.has(e)).length,o=r.length>0&&a===r.length;return(0,I.jsxs)(Ye,{children:[(0,I.jsxs)(Ke,{children:[l&&(0,I.jsx)(qe,{$checked:o,$partial:a>0&&!o,"aria-label":f(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),ie(r,!o)},title:f(o?`select_none`:`select_all`),type:`button`,children:o?(0,I.jsx)(n,{size:10}):a>0?(0,I.jsx)(Qe,{}):null}),f(e.label),(0,I.jsx)(Xe,{children:e.items.length}),(0,I.jsx)(He,{})]}),t===`grid`?(0,I.jsx)(ze,{$size:i,children:e.items.map(se)}):(0,I.jsx)(bn,{children:e.items.map(le)})]},e.id)})]})})}export{xt as n,X as t};