import{$ as e,D as t,Et as n,F as r,H as i,Ot as a,Rt as o,St as s,_n as c,a as l,bn as u,bt as d,ct as f,et as p,gn as m,ht as h,ln as ee,pn as g,t as _,un as v,ut as y,vn as b,vt as x,wt as te,x as ne,xn as re}from"./panel-C2XFgkgh.js";import{B as ie,C as S,D as ae,G as oe,M as se,Y as ce,dt as le,g as ue,i as de,r as fe,y as pe}from"./files-Dh6UwHLC.js";import{B as me,I as C,L as he,O as ge,P as _e,_ as ve,g as ye,u as be,v as xe,x as Se}from"./theme-BeRxJJcw.js";import{t as Ce}from"./textSearch-BjuuGntT.js";import{l as we,n as Te,o as Ee,t as De}from"./atoms-bhPFQihN.js";import{C as Oe,D as ke,E as Ae,F as je,O as Me,P as Ne,S as Pe,T as Fe,V as Ie,Z as w,f as Le,k as Re,o as ze,p as Be}from"./share-BONgoA3j.js";import{C as Ve,E as He,S as Ue,_ as We,a as Ge,c as Ke,g as qe,h as Je,i as Ye,l as Xe,m as Ze,n as Qe,o as $e,r as T,s as E,t as D,v as et,y as O}from"./EntryTiles-DBN2EFWv.js";import{a as tt,i as nt,n as rt,r as it}from"./concepts-CWJ2Eqdw.js";import{i as at,o as ot,r as st,s as ct,t as k}from"./grouping-BkxWkglN.js";import{l as A,n as j,o as M,r as lt,t as N,u as ut}from"./PathIcon-gGqOGA8O.js";import{c as dt}from"./dialogs-CStLhUZI.js";import{n as ft,t as pt}from"./EntryMenu-D1bLE3-M.js";import{a as mt,o as ht}from"./inputs-D-E-QWJJ.js";import{a as gt,i as _t,n as vt,o as yt,r as bt,t as xt}from"./panelChrome-BS0zF6vY.js";import{t as St}from"./IconPicker-D2JeWCcQ.js";var P=u({OverviewView:()=>Wn}),F=re(b(),1),I=v();function Ct({source:e,poster:t,theme:n}){let r=ge(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=le(a,0,i?`.${i}`:``),s=t??nt(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,I.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,I.jsx)(`img`,{alt:``,src:s}):null}function wt({source:e,video:t,height:n,offset:i,onCancel:a,onSave:o}){let s=ee(),c=(0,F.useRef)(null),l=(0,F.useRef)(!1),[u,d]=(0,F.useState)(null),[f,p]=(0,F.useState)(null),[m,h]=(0,F.useState)(0),g=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},_=f&&u?Math.min(f.height,n*(f.width/u.width)):0,v=Math.max(0,(f?.height??0)-_);(0,F.useEffect)(()=>{f&&u&&!l.current&&(l.current=!0,h(Math.min(v,Math.max(0,i*v))))},[f,u,v,i]),(0,F.useEffect)(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,F.useEffect)(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let y=He({axis:`y`,min:0,max:v,value:m,onChange:h});return(0,I.jsx)(Ut,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,I.jsxs)(Wt,{children:[(0,I.jsxs)(Gt,{children:[(0,I.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,I.jsx)(Xt,{onClick:a,title:s(`cancel`),type:`button`,children:(0,I.jsx)(r,{size:12})})]}),(0,I.jsx)(Kt,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,I.jsxs)(z,{children:[t?(0,I.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,I.jsx)(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{c.current=e},src:e}),_>0&&(0,I.jsx)(B,{onPointerCancel:y.onPointerCancel,onPointerDown:y.onPointerDown,onPointerMove:y.onPointerMove,onPointerUp:y.onPointerUp,style:{height:_,top:m},children:(0,I.jsx)(qt,{})})]}),(0,I.jsxs)(Jt,{children:[(0,I.jsx)(Yt,{onClick:a,type:`button`,children:s(`cancel`)}),(0,I.jsx)(Yt,{$primary:!0,onClick:()=>o(v>0?m/v:i),type:`button`,children:s(`save`)})]})]})})}var L=150,Tt=120,R=200,Et=m.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush:e})=>e?`-68px`:`0`};
    padding: ${({$flush:e})=>e?`0 26px 34px 94px`:`14px 26px 34px`};
`,Dt=m.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,Ot=m.div`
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
`,kt=m.div`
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
`,At=m.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,jt=m.section`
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
`,Mt=m.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,Nt=m.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,Pt=m.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,Ft=m.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,It=m.input`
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
`,Lt=m.button`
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
`,Rt=m.div`
    position: relative;
    width: 132px;
    height: 72px;
`,zt=m.button`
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
`,Bt=m.button`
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
`,Vt=m.span`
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
`,Ht=m.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,Ut=m.div`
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
`,z=m.div`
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
`,qt=m.span`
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

    ${({$overlay:e})=>e?c`
            position: absolute;
            z-index: 10;
            top: ${Qt}px;
            right: 18px;
            padding: 4px;
            ${l}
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
`,mn=m(yt)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,hn=m.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${_}
`,U=m.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,gn=m.span`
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
`,Cn=m.button`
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
`,q=m.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,wn=m.button`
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
`,Tn=m(Ee)`
    flex-shrink: 0;
`,En=m(Qe)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,Dn=m(Xe)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,On=m(Je)`
    user-select: none;
`,kn=m.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,An=m.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,jn=m.button`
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
`,Mn=m.button`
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
`,Nn=m.button`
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
`,Pn=m.span`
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
`,J=m.button`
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
`,Fn=m(Te)`
    margin-bottom: 12px;
`,Y=m.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`,In=m.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,Ln=m.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Rn=m.input`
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
`,zn=m.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${_}
`,Bn=m.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Vn=m.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hn=m(De)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,Un=m.button`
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
`;function Wn({theme:a,places:c,drives:l,recent:u,recentLimit:m,homePath:h,historyVersion:_,onOpen:v,onPlacesChanged:b,onRecentCleared:re,onLayoutChanged:ue,onHistoryChanged:pe,onDrivesChanged:be,visibilityVersion:we=0,find:Te,onSearchMatches:Ee,readOnly:De=!1,onPick:Ve,selectCards:Ue=!1,onSelectionChange:We,onAddToTray:Ge,onAddFavorite:Ke,onRemoveFavorite:qe,favoritePaths:Je,onExtractArchive:Ye,onOpenAsArchive:Xe,onAddToStartMenu:Ze,settingsVersion:Qe=0,platform:$e}){let T=ee(),E=ut(),[D,et]=(0,F.useState)(!1),[O,st]=(0,F.useState)(null),k=O?.overviewBanner??null,M=k?.startsWith(`builtin:`)??!1,mt=k?.startsWith(`url:`)?k.slice(4):ge(k)?k:null,ht=M||mt?``:k??``,gt=M?``:mt?mt.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:ht.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,_t=M?tt(k):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(gt),vt=le(ht.length>0?ht:null,0,gt?`.${gt}`:``),yt=k?nt(k,a)??mt??vt:null,[bt,xt]=(0,F.useState)(``),[P,L]=(0,F.useState)(null),[Ut,Wt]=(0,F.useState)(!1),[Gt,Kt]=(0,F.useState)(null),[z,B]=(0,F.useState)(null),[qt,Jt]=(0,F.useState)(null),[Yt,Xt]=(0,F.useState)([]),[Qt,pn]=(0,F.useState)(null),[mn,hn]=(0,F.useState)(``),[U,gn]=(0,F.useState)(null),[_n,vn]=(0,F.useState)(null),[yn,En]=(0,F.useState)(Me),Dn=ot(`overview`),[On,Pn]=(0,F.useState)(null),[J,Wn]=(0,F.useState)(null),[Yn,Xn]=(0,F.useState)(null),Zn=(0,F.useRef)(null),Qn=(0,F.useRef)(null),$n=(0,F.useRef)(null),er=Yn??O?.overviewBannerHeight??ie().overviewBannerHeight,[tr,nr]=(0,F.useState)(0),[rr,ir]=(0,F.useState)(null),ar=Math.min(1,Math.max(0,O?.overviewBannerOffset??ie().overviewBannerOffset)),or=er+R,sr=rr&&tr>0?rr.height*(tr/rr.width):or,cr=sr>0&&sr<or+240?(or+240)/sr:1,lr=Math.max(1,Math.round(tr*cr)),ur=Math.max(0,sr*cr-or),dr=Math.min(Tt,ur/2,Math.max(20,er*.42)),fr=dr+ar*Math.max(0,ur-dr*2),[pr,mr]=(0,F.useState)(!1),hr=(e,t=!1)=>Ue?(gn(e),vn({path:e,isDirectory:t}),We?.([e]),!0):!1,X=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),gn(t),vn({path:t,isDirectory:n}),Pn({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};(0,F.useEffect)(()=>(at(`overview`,_n?(e,t)=>Pn({x:e,y:t,target:_n}):null),()=>at(`overview`,null)),[_n]);let gr=(e,t)=>v(e,t);(0,F.useEffect)(()=>{oe().then(st,()=>st(null))},[Qe]),(0,F.useEffect)(()=>{Re(yn)},[yn]),(0,F.useEffect)(()=>{if(g.available)return Be().then(Xt,()=>void 0),g.on(e=>{e.type===`share.peers`&&ze().then(Xt,()=>void 0)})},[]),(0,F.useEffect)(()=>{let e=Zn.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,F.useEffect)(()=>{if(M&&!_t){ir({width:1920,height:1080});return}ir(null);let e=$n.current;e?.complete&&e.naturalWidth>0&&ir({width:e.naturalWidth,height:e.naturalHeight})},[k,M,_t]),(0,F.useEffect)(()=>{let e=Qn.current;if(!e)return;let t=()=>nr(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[O?.overviewBanner]),(0,F.useEffect)(()=>{if(!P)return;let e=()=>L(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||L(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[P]),(0,F.useEffect)(()=>{if(!Ut)return;let e=()=>Wt(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[Ut]);let Z=Fe(O,h),Q=Z.map(e=>e.id),_r=(0,F.useRef)(null),vr=e=>P?.kind===`panel`&&P.id===e,yr=e=>P?.kind===`place`&&P.id===e;(0,F.useEffect)(()=>{if(!g.available)return;let e=Z.filter(e=>e.kind===`folder`).map(e=>e.path??h).filter(e=>e.length>0);return g.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>g.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),h]),Ce(_r,Te??null,`section`,Ee??(()=>void 0),[u.length,c.length,l.length,we]);let br=async(e,t)=>{let n={...O?.placeIcons};t?n[e]=t:delete n[e],L(null),await $({placeIcons:n}),b(await S())},xr=async(e,t)=>{let n={...O?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],B(null),await $({placeNames:n}),b(await S())},Sr=e=>{Jt(null),Kt({drive:e,label:e.label||`Local Disk`})},Cr=async()=>{if(!Gt)return;let{drive:e,label:t}=Gt;Kt(null);let n=await se(e.name,t.trim());n.ok?(Jt(null),be?.()):Jt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},wr=$e===`windows`,Tr=O?.overviewColumns??ie().overviewColumns,$=async e=>{if(!O)return;let t={...O,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};st(await ce(t)),ue?.()},Er=async()=>{await $({overviewPanels:[...Pe],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),b(await S()),et(!1),En({})},Dr=async()=>{let e=await Ne([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=O?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},Or=async()=>{let e=bt.trim();if(!O||!ge(e))return;let t=O.overviewBanners??[];xt(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},kr=()=>void $({overviewBanner:``}),Ar=e=>void $({overviewBanners:(O?.overviewBanners??[]).filter(t=>t!==e),...O?.overviewBanner===e||O?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),jr=He({axis:`y`,min:120,max:900,value:er,onChange:Xn,onCommit:e=>void $({overviewBannerHeight:e})}),Mr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Nr=(e,t)=>{let n={...O?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},Pr=(e,t)=>void $({overviewViews:{...O?.overviewViews,[e]:t}}),Fr=e=>{let t=O?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Ir=(e,t)=>En(n=>({...n,[e]:{...n[e]??Ae(),...t}})),Lr=e=>{En(t=>{let n={...t};return delete n[e],n})},Rr=e=>{L(null);let t=t=>{let n={...t};return delete n[e],n},n=O?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(O?.overviewTitles),overviewViews:t(O?.overviewViews),overviewIcons:t(O?.overviewIcons),panelPlaces:t(O?.panelPlaces)}),Lr(e)},zr=(e,t)=>{let n={...O?.overviewIcons};t?n[e]=t:delete n[e],L(null),$({overviewIcons:n})},Br=async e=>{if(!O)return;if(e===`folder`){let e=await je(h||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},Vr=async e=>{let t=await je();if(!t)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...c.map(e=>e.path),t])]}),b(await S());return}let n=e.places??[];n.some(e=>C(e,t))||await $({panelPlaces:{...O?.panelPlaces,[e.id]:[...n,t]}})},Hr=async(e,t)=>{L(null),e.id===`quick`?(await $({quickAccess:c.filter(e=>!C(e.path,t)).map(e=>e.path)}),b(await S())):await $({panelPlaces:{...O?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!C(e,t))}})},Ur=async(e,t,n)=>{if(C(t,n))return;let r=e.id===`quick`?c.map(e=>e.path):e.places??[],i=r.findIndex(e=>C(e,t)),a=r.findIndex(e=>C(e,n));if(i<0||a<0)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),e.id===`quick`?(await $({quickAccess:o}),b(await S())):await $({panelPlaces:{...O?.panelPlaces,[e.id]:o}})},Wr=(e,t)=>({draggable:D,onDragOver:e=>{D&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{D&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{D&&(n.preventDefault(),Ur(e,n.dataTransfer.getData(`text/plain`),t))}}),Gr=e=>{if(u.length===0)return(0,I.jsx)(Y,{children:T(`files_and_folders_you_open_show_up_here`)});let t=u.slice(0,m);return e.view===`grid`?(0,I.jsx)(bn,{children:t.map(e=>{let t=A(E,e.path);return(0,I.jsxs)(xn,{$plain:!1,$selected:U===e.path,onClick:t=>{hr(e.path,e.isDirectory)||(e.isDirectory?v(e.path,w(t)):ae(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,children:[(0,I.jsx)(W,{children:t&&E.useIcons?(0,I.jsx)(j,{place:t,size:18}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]})]},e.path)})}):(0,I.jsx)(Sn,{children:t.map(e=>{let t=A(E,e.path);return(0,I.jsxs)(Cn,{$selected:U===e.path,onClick:t=>{hr(e.path,e.isDirectory)||(e.isDirectory?v(e.path,w(t)):ae(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&E.useIcons?(0,I.jsx)(j,{place:t,size:15}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,I.jsxs)(q,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]})]},e.path)})})},Kr=e=>{let t=O?.favorites??[],n=async e=>{await $({favorites:t.filter(t=>t.path!==e)})},i=async(e,n)=>{e&&!t.some(t=>C(t.path,e))&&await $({favorites:[...t,{path:e,name:ye(e)||e,isDirectory:n}]})},a=(e,t,n)=>{D||hr(t,n)||(n?v(t,w(e)):ae(t))},o=D?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(wn,{$row:e.view===`list`,onClick:()=>void Ne().then(e=>i(e,!1)),title:T(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,I.jsx)(s,{size:15}):(0,I.jsx)(W,{children:(0,I.jsx)(s,{size:15})}),e.view===`list`?(0,I.jsxs)(q,{children:[(0,I.jsx)(`strong`,{children:T(`add_file`)}),(0,I.jsx)(K,{children:T(`pin_any_file_here`)})]}):(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:T(`add_file`)}),(0,I.jsx)(K,{children:T(`pin_any_file_here`)})]})]}),(0,I.jsxs)(wn,{$row:e.view===`list`,onClick:()=>void je().then(e=>i(e,!0)),title:T(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,I.jsx)(s,{size:15}):(0,I.jsx)(W,{children:(0,I.jsx)(s,{size:15})}),e.view===`list`?(0,I.jsxs)(q,{children:[(0,I.jsx)(`strong`,{children:T(`add_folder`)}),(0,I.jsx)(K,{children:T(`pin_any_folder_here`)})]}):(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:T(`add_folder`)}),(0,I.jsx)(K,{children:T(`pin_any_folder_here`)})]})]})]}):null;return t.length===0&&!D?(0,I.jsx)(Y,{children:T(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,I.jsxs)(bn,{children:[t.map(e=>{let t=A(E,e.path);return(0,I.jsxs)(xn,{$plain:D,$selected:U===e.path,onClick:t=>a(t,e.path,e.isDirectory),onDoubleClick:()=>!D&&v(e.path,!1),onContextMenu:t=>pt({editing:D})&&X(t,e.path,e.isDirectory),title:e.path,children:[D&&(0,I.jsx)(Mn,{onClick:t=>{t.stopPropagation(),n(e.path)},title:T(`remove_from_favorites`),type:`button`,children:(0,I.jsx)(r,{size:11})}),(0,I.jsx)(W,{children:t&&E.useIcons?(0,I.jsx)(j,{place:t,size:18}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]})]},e.path)}),o]}):(0,I.jsxs)(Sn,{children:[t.map(e=>{let t=A(E,e.path);return(0,I.jsxs)(Cn,{$selected:U===e.path,onClick:t=>a(t,e.path,e.isDirectory),onDoubleClick:()=>!D&&v(e.path,!1),onContextMenu:t=>pt({editing:D})&&X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&E.useIcons?(0,I.jsx)(j,{place:t,size:15}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,I.jsxs)(q,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]}),D&&(0,I.jsx)(Mn,{$inline:!0,onClick:t=>{t.stopPropagation(),n(e.path)},title:T(`remove_from_favorites`),type:`button`,children:(0,I.jsx)(r,{size:11})})]},e.path)}),o]})},qr=(e,t,n)=>X(e,n,!0,De?void 0:[{label:T(`remove_from_quick_access`),icon:(0,I.jsx)(r,{size:14}),onSelect:()=>void Hr(t,n)}]),Jr=e=>{if(l.length===0)return(0,I.jsx)(Y,{children:T(`no_drives_are_available`)});let t=l.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=Gt?.drive.name===t.name,a=r?(0,I.jsx)(Gn,{maxLength:32,onCancel:()=>Kt(null),onChange:e=>Kt({...Gt,label:e}),onCommit:()=>void Cr(),value:Gt?.label??``}):(0,I.jsx)(I.Fragment,{children:xe(t)}),o=!r&&D&&wr&&(0,I.jsx)(Nn,{onClick:e=>{e.stopPropagation(),Sr(t)},title:T(`rename_volume`),type:`button`,children:(0,I.jsx)(x,{size:11})}),s=(0,I.jsx)(K,{children:T(`free_free_of_total`,{free:Se(t.freeSpace),total:Se(t.totalSize)})});return e.view===`grid`?(0,I.jsxs)(xn,{$plain:!1,$selected:U===t.name,onClick:e=>{!r&&hr(t.name,!0)||r||v(t.name,w(e))},onDoubleClick:()=>!r&&v(t.name,!1),onContextMenu:e=>!r&&X(e,t.name,!0),title:t.name,children:[(0,I.jsx)(W,{children:(0,I.jsx)(i,{size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsxs)(`strong`,{children:[a,r&&ve(t),o]}),s]})]},t.name):(0,I.jsxs)(Cn,{as:r?`div`:`button`,$selected:U===t.name,onClick:r?void 0:e=>{hr(t.name,!0)||v(t.name,w(e))},onDoubleClick:r?void 0:()=>v(t.name,!1),onContextMenu:r?void 0:e=>X(e,t.name,!0),title:t.name,type:r?void 0:`button`,children:[(0,I.jsx)(i,{size:18}),(0,I.jsxs)(q,{children:[(0,I.jsxs)(`strong`,{children:[a,r&&ve(t),o]}),s]}),(0,I.jsx)(Tn,{height:5,radius:3,ratio:n,tone:he(n),width:`100px`})]},t.name)});return e.view===`grid`?(0,I.jsx)(bn,{children:t}):(0,I.jsx)(Sn,{children:t})},Yr=()=>{let t=async e=>{pn(e.id);try{await Le(e.host,e.port)}finally{pn(null)}},r=async()=>{let e=mn.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){pn(`manual`);try{await Le(n,r)}finally{pn(null)}}};return(0,I.jsxs)(In,{children:[(0,I.jsxs)(Ln,{children:[(0,I.jsx)(Rn,{onChange:e=>hn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&r()},placeholder:T(`address_e_g_192_168_1_20_45701`),value:mn}),(0,I.jsx)(Un,{disabled:Qt!==null||!mn.includes(`:`),onClick:()=>void r(),type:`button`,children:T(Qt===`manual`?`pairing`:`pair_by_address`)})]}),Yt.length===0&&(0,I.jsx)(Y,{children:T(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),Yt.map(r=>(0,I.jsxs)(zn,{children:[(0,I.jsxs)(Bn,{children:[(0,I.jsx)(n,{size:14}),(0,I.jsx)(Vn,{title:r.host,children:r.name}),(0,I.jsx)(Hn,{$online:r.online,filled:!0,padding:`1px 7px`,size:9.5,children:r.paired?r.online?T(`paired`):T(`offline`):T(`not_paired`)}),!r.paired&&r.online&&(0,I.jsx)(Un,{disabled:Qt===r.id,onClick:()=>void t(r),type:`button`,children:Qt===r.id?T(`pairing`):T(`pair`)})]}),r.paired&&r.shares.length===0&&(0,I.jsx)(K,{children:T(`no_folders_are_shared_with_the_app_on_this_device`)}),r.shares.map(t=>(0,I.jsxs)(Cn,{onClick:e=>v(me(r.id,t.id),w(e)),onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Wn({x:e.clientX,y:e.clientY,location:me(r.id,t.id)})},title:`${r.name} · ${t.name}`,type:`button`,children:[(0,I.jsx)(n,{size:14}),(0,I.jsxs)(q,{children:[(0,I.jsx)(`strong`,{children:t.name}),(0,I.jsx)(K,{children:r.name})]}),(0,I.jsx)(e,{size:12})]},t.id))]},r.id))]})},Xr=e=>{switch(e.kind){case`share`:return Yr();case`favorites`:return Kr(e);case`quick`:{let t=ke(e,c,O);return!D&&t.length===0?(0,I.jsx)(Y,{children:T(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,I.jsxs)(bn,{children:[t.map(t=>(0,I.jsxs)(xn,{$plain:D,$selected:U===t.path,...Wr(e,t.path),onClick:e=>{!D&&!hr(t.path,!0)&&v(t.path,w(e))},onDoubleClick:()=>!D&&v(t.path,!1),onContextMenu:n=>pt({editing:D})&&qr(n,e,t.path),title:t.path,children:[D&&(0,I.jsx)(Mn,{onClick:n=>{n.stopPropagation(),Hr(e,t.path)},title:T(`remove_from_quick_access`),type:`button`,children:(0,I.jsx)(r,{size:11})}),(0,I.jsxs)(An,{children:[D?(0,I.jsx)(jn,{onClick:e=>{e.stopPropagation(),L(yr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:T(`change_icon`),type:`button`,children:(0,I.jsx)(W,{children:(0,I.jsx)(j,{place:t})})}):(0,I.jsx)(W,{children:(0,I.jsx)(j,{place:t})}),yr(t.path)&&(0,I.jsx)(St,{onPick:e=>void br(t.path,e),value:O?.placeIcons?.[t.path]??t.icon})]}),(0,I.jsxs)(G,{children:[z?.path===t.path?(0,I.jsx)(`strong`,{children:(0,I.jsx)(Gn,{onCancel:()=>B(null),onChange:e=>B({path:t.path,name:e}),onCommit:()=>void xr(t.path,z?.name??``),value:z?.name??``})}):(0,I.jsxs)(`strong`,{children:[t.name,D&&(0,I.jsx)(Nn,{onClick:e=>{e.stopPropagation(),L(null),B({path:t.path,name:t.name})},title:T(`rename_folder`),type:`button`,children:(0,I.jsx)(x,{size:11})})]}),(0,I.jsx)(K,{children:t.path})]})]},t.path)),D&&(0,I.jsxs)(wn,{onClick:()=>void Vr(e),title:T(`pin_a_folder_here`),type:`button`,children:[(0,I.jsx)(W,{children:(0,I.jsx)(s,{size:15})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:T(`add_folder`)}),(0,I.jsx)(K,{children:T(`pin_a_directory_here`)})]})]})]}):(0,I.jsxs)(Sn,{children:[t.map(t=>(0,I.jsxs)(Cn,{$selected:U===t.path,...Wr(e,t.path),onClick:e=>{!D&&!hr(t.path,!0)&&v(t.path,w(e))},onDoubleClick:()=>!D&&v(t.path,!1),onContextMenu:n=>pt({editing:D})&&qr(n,e,t.path),title:t.path,type:`button`,children:[(0,I.jsxs)(An,{children:[D?(0,I.jsx)(jn,{onClick:e=>{e.stopPropagation(),L(yr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:T(`change_icon`),type:`button`,children:(0,I.jsx)(j,{place:t,size:15})}):(0,I.jsx)(j,{place:t,size:15}),yr(t.path)&&(0,I.jsx)(St,{onPick:e=>void br(t.path,e),value:O?.placeIcons?.[t.path]??t.icon})]}),(0,I.jsxs)(q,{children:[z?.path===t.path?(0,I.jsx)(`strong`,{children:(0,I.jsx)(Gn,{onCancel:()=>B(null),onChange:e=>B({path:t.path,name:e}),onCommit:()=>void xr(t.path,z?.name??``),value:z?.name??``})}):(0,I.jsxs)(`strong`,{children:[t.name,D&&(0,I.jsx)(Nn,{onClick:e=>{e.stopPropagation(),L(null),B({path:t.path,name:t.name})},title:T(`rename_folder`),type:`button`,children:(0,I.jsx)(x,{size:11})})]}),(0,I.jsx)(K,{children:t.path})]}),D&&(0,I.jsx)(Mn,{$inline:!0,onClick:n=>{n.stopPropagation(),Hr(e,t.path)},title:T(`remove_from_quick_access`),type:`button`,children:(0,I.jsx)(r,{size:11})})]},t.path)),D&&(0,I.jsxs)(wn,{$row:!0,onClick:()=>void Vr(e),title:T(`pin_a_folder_here`),type:`button`,children:[(0,I.jsx)(s,{size:15}),(0,I.jsxs)(q,{children:[(0,I.jsx)(`strong`,{children:T(`add_folder`)}),(0,I.jsx)(K,{children:T(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,I.jsx)(Kn,{mode:e.view,onContextMenu:X,onOpen:v,onSelectionChange:We,selectCards:Ue,version:_});case`recent`:return Gr(e);case`drives`:return Jr(e);default:{let t=yn[e.id]??Ae();return(0,I.jsx)(Jn,{gridSize:t.gridSize,iconSize:t.iconSize,mode:e.view,onContextMenu:X,onOpen:v,onPick:Ve,onSelectionChange:We,path:e.path??h,showCheckboxes:O?.showCheckboxes??ie().showCheckboxes,visibilityVersion:we})}}};return(0,I.jsxs)(Et,{$flush:!!O?.overviewBanner,ref:Zn,children:[!De&&(0,I.jsxs)($t,{$overlay:!!O?.overviewBanner,children:[(0,I.jsx)(en,{role:`group`,title:T(`columns`),children:[1,2,3,4,5].map(e=>(0,I.jsx)(tn,{$active:Tr===e,onClick:()=>void $({overviewColumns:e}),title:_e(T,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),D&&(0,I.jsxs)(nn,{children:[(0,I.jsxs)(V,{onClick:()=>Wt(e=>!e),onPointerDown:e=>e.stopPropagation(),title:T(`add_a_panel`),type:`button`,children:[(0,I.jsx)(s,{size:12}),T(`add_panel`)]}),Ut&&(0,I.jsx)(rn,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,I.jsx)(an,{onClick:()=>{Wt(!1),Br(e)},type:`button`,children:T(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),D&&(0,I.jsxs)(V,{onClick:()=>void Er(),title:T(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,I.jsx)(te,{size:12}),T(`restore_default_panels`)]}),Dn.available&&(0,I.jsx)(H,{onClick:e=>Dn.open(e.clientX,e.clientY),title:T(`selection_menu`),type:`button`,children:(0,I.jsx)(y,{size:14})}),(0,I.jsxs)(V,{onClick:()=>{et(e=>!e),Wt(!1),L(null),B(null),Kt(null)},title:T(D?`done`:`edit`),type:`button`,children:[D?(0,I.jsx)(t,{size:13}):(0,I.jsx)(x,{size:13}),T(D?`done`:`edit`)]})]}),qt&&(0,I.jsx)(Fn,{children:qt}),O?.overviewBanner&&(0,I.jsxs)(Dt,{ref:Qn,style:{height:`${er}px`,"--banner-image-width":`${lr}px`,"--banner-image-shift":`${fr}px`,"--banner-travel":`${dr}px`,"--banner-overlap":`0px`},children:[(0,I.jsx)(Ot,{children:_t?(0,I.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&ir({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:yt??void 0}):(0,I.jsx)(`img`,{alt:``,onLoad:e=>{let t=M?1920:e.currentTarget.naturalWidth||1920,n=M?1080:e.currentTarget.naturalHeight||1080;ir({width:t,height:n})},ref:$n,src:yt??void 0})}),D&&(0,I.jsx)(kt,{onDoubleClick:()=>{Xn(null),$({overviewBannerHeight:220})},onPointerCancel:jr.onPointerCancel,onPointerDown:jr.onPointerDown,onPointerMove:jr.onPointerMove,onPointerUp:jr.onPointerUp,title:T(`drag_to_resize_double_click_to_reset`)})]}),(0,I.jsxs)(At,{$offset:O?.overviewBanner?100:0,children:[D&&(0,I.jsxs)(jt,{children:[(0,I.jsxs)(Mt,{children:[(0,I.jsx)(Nt,{children:T(`banners`)}),O?.overviewBanner&&(0,I.jsxs)(V,{onClick:()=>mr(!0),title:T(`adjust_framing`),type:`button`,children:[(0,I.jsx)(x,{size:12}),T(`adjust_framing`)]})]}),(0,I.jsxs)(Pt,{children:[(0,I.jsx)(Rt,{children:(0,I.jsx)(zt,{$active:!O?.overviewBanner,onClick:kr,title:T(`no_banner`),type:`button`,children:(0,I.jsxs)(Ht,{children:[(0,I.jsx)(r,{size:16}),(0,I.jsx)(`span`,{children:T(`no_banner`)})]})})}),it.map(e=>(0,I.jsx)(Rt,{children:(0,I.jsx)(zt,{$active:O?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:`${T(e.concept)} · ${T(e.preset)}`,type:`button`,children:(0,I.jsx)(Ct,{source:e.id,theme:a})})},e.id)),rt.map(e=>(0,I.jsx)(Rt,{children:(0,I.jsxs)(zt,{$active:O?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:T(e.name),type:`button`,children:[(0,I.jsx)(Ct,{poster:e.poster,source:e.id,theme:a}),(0,I.jsx)(Vt,{children:(0,I.jsx)(o,{size:11})})]})},e.id)),(O?.overviewBanners??[]).map(e=>(0,I.jsxs)(Rt,{children:[(0,I.jsx)(zt,{$active:O?.overviewBanner===e||O?.overviewBanner===`url:${e}`,onClick:()=>void $({overviewBanner:ge(e)?`url:${e}`:e}),title:e,type:`button`,children:(0,I.jsx)(Ct,{source:e,theme:a})}),(0,I.jsx)(Bt,{onClick:()=>Ar(e),title:T(`remove`),type:`button`,children:(0,I.jsx)(r,{size:10})})]},e)),(0,I.jsxs)(Zt,{onClick:()=>void Dr(),title:T(`add_banner`),type:`button`,children:[(0,I.jsx)(s,{size:18}),(0,I.jsx)(`span`,{children:T(`add_banner`)})]})]}),(0,I.jsxs)(Ft,{children:[(0,I.jsx)(It,{onChange:e=>xt(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Or()},placeholder:`https://…`,value:bt}),(0,I.jsx)(Lt,{disabled:!ge(bt),onClick:()=>void Or(),type:`button`,children:T(`add_url`)})]})]}),(0,I.jsx)(on,{ref:_r,$columns:Tr,children:Z.map(e=>{let t=Q.indexOf(e.id),n=yn[e.id]??Ae();return(0,I.jsxs)(sn,{children:[(0,I.jsxs)(cn,{children:[(0,I.jsxs)(ln,{children:[(0,I.jsxs)(An,{children:[D?(0,I.jsx)(jn,{onClick:()=>L(vr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:T(`change_icon`),type:`button`,children:(0,I.jsx)(Oe,{panel:e,size:15})}):(0,I.jsx)(Oe,{panel:e,size:15}),vr(e.id)&&(0,I.jsx)(St,{onPick:t=>zr(e.id,t),value:e.icon})]}),D?(0,I.jsx)(fn,{defaultValue:e.title,onBlur:t=>Nr(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,I.jsx)(dn,{children:T(e.title)})]}),(0,I.jsxs)(un,{children:[!D&&e.kind===`recent`&&(0,I.jsx)(V,{onClick:()=>void de().then(re),title:T(`clear`),type:`button`,children:T(`clear`)}),!D&&e.kind===`frequent`&&(0,I.jsx)(V,{onClick:()=>void fe().then(()=>pe?.()),title:T(`clear_the_frequent_list`),type:`button`,children:T(`clear`)}),!D&&e.kind===`folder`&&(0,I.jsx)(V,{onClick:()=>v(e.path??h),title:T(`open_folder`),type:`button`,children:T(`open`)}),D&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(H,{$active:e.pinned,onClick:()=>Fr(e.id),title:e.pinned?T(`unpin_from_the_sidebar`):T(`pin_to_the_sidebar`),type:`button`,children:(0,I.jsx)(d,{size:12})}),(0,I.jsx)(H,{$active:e.view===`list`,onClick:()=>Pr(e.id,`list`),title:T(`list`),type:`button`,children:(0,I.jsx)(f,{size:13})}),(0,I.jsx)(H,{$active:e.view===`grid`,onClick:()=>Pr(e.id,`grid`),title:T(`grid`),type:`button`,children:(0,I.jsx)(p,{size:13})}),e.kind===`folder`&&(0,I.jsx)(qn,{gridSize:n.gridSize,iconSize:n.iconSize,onChange:t=>Ir(e.id,t)}),(0,I.jsx)(H,{disabled:t===0,onClick:()=>Mr(e.id,-1),title:T(`move_up`),type:`button`,children:(0,I.jsx)(ne,{size:12})}),(0,I.jsx)(H,{disabled:t===Q.length-1,onClick:()=>Mr(e.id,1),title:T(`move_down`),type:`button`,children:(0,I.jsx)(ne,{size:12})}),(0,I.jsx)(H,{onClick:()=>Rr(e.id),title:T(`remove_panel`),type:`button`,children:(0,I.jsx)(r,{size:12})})]})]})]}),e.kind===`folder`?Xr(e):(0,I.jsx)(kn,{children:Xr(e)})]},e.id)})})]}),pr&&yt&&(0,I.jsx)(wt,{height:er,offset:ar,onCancel:()=>mr(!1),onSave:e=>{$({overviewBannerOffset:e}),mr(!1)},source:yt,video:_t}),On&&(0,I.jsx)(lt,{directory:h,extraItems:On.extraItems,menu:{x:On.x,y:On.y,paths:[On.target.path]},onClose:()=>Pn(null),onCopy:(e,t)=>void dt(e,t),onAddToTray:Ge,onAddFavorite:Ke,onRemoveFavorite:qe,favoritePaths:Je,onExtractArchive:Ye,onOpenAsArchive:Xe,onAddToStartMenu:Ze,onOpen:gr,onOpenFile:e=>Ve?Ve(e):void ae(e),platform:$e,shortcuts:Ie(),target:On.target}),J&&(0,I.jsx)(ct,{items:ft(T,{path:J.location,isDirectory:!0,local:!1,platform:$e,onOpen:()=>v(J.location,!1),onOpenInNewTab:()=>v(J.location,!0)}),onClose:()=>Wn(null),x:J.x,y:J.y})]})}function Gn({value:e,onChange:n,onCommit:i,onCancel:a,maxLength:o=120}){let s=ee();return(0,I.jsxs)(Pn,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,I.jsx)(`input`,{autoFocus:!0,maxLength:o,onChange:e=>n(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&i(),e.key===`Escape`&&a()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,I.jsx)(J,{onClick:a,title:s(`cancel`),type:`button`,children:(0,I.jsx)(r,{size:11})}),(0,I.jsx)(J,{$apply:!0,onClick:i,title:s(`rename_volume`),type:`button`,children:(0,I.jsx)(t,{size:12})})]})}function Kn({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:a}){let o=ee(),[s,c]=(0,F.useState)(null),[l,u]=(0,F.useState)(null),d=ut(),f=e=>i?(u(e),r?.([e]),!0):!1;if((0,F.useEffect)(()=>{pe().then(c,()=>c([]))},[a]),!s)return(0,I.jsx)(Y,{children:o(`reading`)});if(s.length===0)return(0,I.jsx)(Y,{children:o(`folders_you_open_often_show_up_here`)});let p=e=>_e(o,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,I.jsx)(bn,{children:s.map(e=>{let r=A(d,e.path);return(0,I.jsxs)(xn,{$plain:!1,$selected:l===e.path,onClick:n=>{f(e.path)||t(e.path,w(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,I.jsx)(W,{children:r&&d.useIcons?(0,I.jsx)(j,{place:r,size:18}):(0,I.jsx)(N,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:r?.name||e.name}),(0,I.jsx)(K,{children:p(e)})]})]},e.path)})}):(0,I.jsx)(Sn,{children:s.map(e=>{let r=A(d,e.path);return(0,I.jsxs)(Cn,{$selected:l===e.path,onClick:n=>{f(e.path)||t(e.path,w(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&d.useIcons?(0,I.jsx)(j,{place:r,size:15}):(0,I.jsx)(N,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,I.jsxs)(q,{children:[(0,I.jsx)(`strong`,{children:r?.name||e.name}),(0,I.jsx)(K,{children:p(e)})]})]},e.path)})})}function qn({iconSize:e,gridSize:t,onChange:n}){let i=ee(),[o,s]=(0,F.useState)(!1),c=(0,F.useRef)(null),l=Ae();return we(c,()=>s(!1),{enabled:o,escape:!0}),(0,I.jsxs)(pn,{ref:c,children:[(0,I.jsx)(mn,{$active:o,onClick:()=>s(e=>!e),title:i(`view`),type:`button`,children:(0,I.jsx)(a,{size:12})}),o&&(0,I.jsxs)(_t,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,I.jsxs)(bt,{children:[(0,I.jsxs)(gt,{children:[(0,I.jsx)(h,{size:12}),i(`view`)]}),(0,I.jsx)(vt,{onClick:()=>s(!1),title:i(`close`),type:`button`,children:(0,I.jsx)(r,{size:10})})]}),(0,I.jsx)(xt,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,I.jsxs)(hn,{children:[(0,I.jsxs)(U,{children:[(0,I.jsxs)(gn,{children:[(0,I.jsx)(f,{size:11}),i(`list_icon_size`),(0,I.jsxs)(_n,{children:[e,`px`]})]}),(0,I.jsxs)(vn,{children:[(0,I.jsx)(mt,{$fill:ht(e,16,48),"aria-label":i(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,I.jsx)(yn,{"aria-label":i(`reset`),disabled:e===l.iconSize,onClick:()=>n({iconSize:l.iconSize}),title:i(`reset`),type:`button`,children:(0,I.jsx)(te,{size:11})})]})]}),(0,I.jsxs)(U,{children:[(0,I.jsxs)(gn,{children:[(0,I.jsx)(p,{size:11}),i(`grid_size`),(0,I.jsxs)(_n,{children:[t,`px`]})]}),(0,I.jsxs)(vn,{children:[(0,I.jsx)(mt,{$fill:ht(t,100,260),"aria-label":i(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,I.jsx)(yn,{"aria-label":i(`reset`),disabled:t===l.gridSize,onClick:()=>n({gridSize:l.gridSize}),title:i(`reset`),type:`button`,children:(0,I.jsx)(te,{size:11})})]})]})]})})]})]})}function Jn({path:e,mode:n,iconSize:r,gridSize:i,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:c,showCheckboxes:l,visibilityVersion:u}){let d=ee(),[f,p]=(0,F.useState)(null),[m,h]=(0,F.useState)(()=>new Set),_=(0,F.useRef)(null),v=ut();(0,F.useEffect)(()=>{e&&(p(null),ue(e).then(p,()=>p(null)))},[e,u]),(0,F.useEffect)(()=>{if(g.available)return be(`fs.changed`,t=>{typeof t?.path==`string`&&C(t.path,e)&&ue(e,!1,!1,0,void 0,void 0,!0).then(p,()=>void 0)})},[e]),(0,F.useEffect)(()=>h(new Set),[e]);let y=(0,F.useMemo)(()=>f?st(f.entries,k,e=>e):[],[f]),b=(0,F.useMemo)(()=>y.flatMap(e=>e.items.map(e=>e.fullPath)),[y]);if((0,F.useEffect)(()=>c?.([...m]),[m,c]),!f)return(0,I.jsx)(Y,{children:d(`reading`)});let x=b.length>0&&m.size>=b.length,te=m.size>0&&!x,ne=Math.max(34,r+14),re=(e,t)=>{let n=e.ctrlKey||e.metaKey;h(r=>{if(e.shiftKey&&_.current!==null){let e=b.indexOf(_.current),i=b.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(b[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),_.current=t,e}return _.current=t,new Set([t])})},ie=e=>{_.current=e,h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},S=(e,t)=>{h(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},oe=()=>{x?h(new Set):(_.current=b[0]??null,h(new Set(b)))},se=(e,t)=>{t.isDirectory?a(t.fullPath,w(e)):s?s(t.fullPath):ae(t.fullPath)},ce=e=>{let t=M(e.name,e.isDirectory,null,d);if(!e.isDirectory)return d(`type_size`,{type:t,size:Se(e.size)});let n=f.counts[e.name];return n===void 0?t:d(`type_count_items`,{type:t,count:n})},le=e=>{let n=A(v,e.fullPath),r=m.has(e.fullPath);return(0,I.jsxs)(Ze,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:r,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>re(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>se(t,e),title:e.name,children:[l&&(0,I.jsx)(Dn,{$checked:r,onClick:t=>{t.stopPropagation(),ie(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(r?`deselect`:`select`),type:`button`,children:r&&(0,I.jsx)(t,{size:10})}),(0,I.jsx)(We,{children:(0,I.jsx)(qe,{children:n&&v.useIcons?(0,I.jsx)(j,{place:n,size:Ve(i)}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:Ve(i)})})}),(0,I.jsxs)(On,{children:[(0,I.jsx)(O,{children:n?.name||e.name}),(0,I.jsx)(et,{children:ce(e)})]})]},e.fullPath)},de=e=>{let n=A(v,e.fullPath),i=m.has(e.fullPath);return(0,I.jsxs)(Cn,{as:`div`,$height:ne,$selected:i,"data-path":e.fullPath,onClick:t=>re(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>se(t,e),title:e.name,children:[l&&(0,I.jsx)(Xe,{$checked:i,onClick:t=>{t.stopPropagation(),ie(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(i?`deselect`:`select`),type:`button`,children:i&&(0,I.jsx)(t,{size:10})}),n&&v.useIcons?(0,I.jsx)(j,{place:n,size:r}):(0,I.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:r}),(0,I.jsxs)(q,{children:[(0,I.jsx)(`strong`,{children:n?.name||e.name}),(0,I.jsx)(K,{children:ce(e)})]})]},e.fullPath)};return(0,I.jsx)(En,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||h(new Set)},children:f.entries.length===0?(0,I.jsx)(Y,{children:d(`this_folder_is_empty`)}):(0,I.jsxs)(I.Fragment,{children:[l&&(0,I.jsxs)(E,{children:[(0,I.jsx)(Ke,{$checked:x,$partial:te,"aria-label":d(x?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),oe()},title:d(x?`select_none`:`select_all`),type:`button`,children:x?(0,I.jsx)(t,{size:10}):te?(0,I.jsx)(D,{}):null}),(0,I.jsx)(`span`,{children:d(x?`select_none`:`select_all`)})]}),y.map(e=>{let r=e.items.map(e=>e.fullPath),a=r.filter(e=>m.has(e)).length,o=r.length>0&&a===r.length;return(0,I.jsxs)($e,{children:[(0,I.jsxs)(Ye,{children:[l&&(0,I.jsx)(Ke,{$checked:o,$partial:a>0&&!o,"aria-label":d(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),S(r,!o)},title:d(o?`select_none`:`select_all`),type:`button`,children:o?(0,I.jsx)(t,{size:10}):a>0?(0,I.jsx)(D,{}):null}),d(e.label),(0,I.jsx)(T,{children:e.items.length}),(0,I.jsx)(Ge,{})]}),n===`grid`?(0,I.jsx)(Ue,{$size:i,children:e.items.map(le)}):(0,I.jsx)(Sn,{children:e.items.map(de)})]},e.id)})]})})}export{P as n,Wn as t};