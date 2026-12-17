import{$ as e,D as t,Et as n,F as r,H as i,Ot as a,Rt as o,St as s,_n as c,a as l,bn as u,bt as d,ct as f,et as p,gn as m,ht as h,ln as ee,pn as g,t as _,un as v,ut as y,vn as b,vt as x,wt as te,x as ne,xn as re}from"./panel-C2XFgkgh.js";import{H as ie,N as ae,O as oe,Z as se,_ as ce,b as le,i as ue,pt as de,q as fe,r as pe,w as me}from"./files-oXH4124p.js";import{B as he,I as S,L as ge,O as _e,P as ve,_ as ye,g as be,u as xe,v as Se,x as Ce}from"./theme-BeRxJJcw.js";import{t as we}from"./textSearch-BjuuGntT.js";import{l as Te,n as Ee,o as De,t as Oe}from"./atoms-bhPFQihN.js";import{C as ke,D as Ae,E as je,F as Me,O as Ne,P as Pe,S as Fe,T as Ie,V as Le,Z as C,f as Re,k as ze,o as Be,p as Ve}from"./share-0LR6iuuV.js";import{C as He,E as Ue,S as We,_ as Ge,a as Ke,c as qe,g as Je,h as Ye,i as Xe,l as Ze,m as Qe,n as $e,o as et,r as w,s as T,t as E,v as tt,y as D}from"./EntryTiles-DBN2EFWv.js";import{a as nt,i as rt,n as it,r as at}from"./concepts-CWJ2Eqdw.js";import{i as ot,o as st,r as ct,s as lt,t as O}from"./grouping-Bp8XJ9yQ.js";import{l as k,n as A,o as j,r as ut,t as M,u as dt}from"./PathIcon-vJeznoSI.js";import{c as ft}from"./dialogs-DUkYcz9s.js";import{n as pt,t as mt}from"./EntryMenu-BMCYfbi_.js";import{a as ht,o as gt}from"./inputs-D-E-QWJJ.js";import{a as _t,i as vt,n as yt,o as bt,r as xt,t as St}from"./panelChrome-BS0zF6vY.js";import{t as Ct}from"./IconPicker-DWvSLvQ6.js";var N=u({OverviewView:()=>Wn}),P=re(b(),1),F=v();function wt({source:e,poster:t,theme:n}){let r=_e(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=de(a,0,i?`.${i}`:``),s=t??rt(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,F.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,F.jsx)(`img`,{alt:``,src:s}):null}function Tt({source:e,video:t,height:n,offset:i,onCancel:a,onSave:o}){let s=ee(),c=(0,P.useRef)(null),l=(0,P.useRef)(!1),[u,d]=(0,P.useState)(null),[f,p]=(0,P.useState)(null),[m,h]=(0,P.useState)(0),g=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},_=f&&u?Math.min(f.height,n*(f.width/u.width)):0,v=Math.max(0,(f?.height??0)-_);(0,P.useEffect)(()=>{f&&u&&!l.current&&(l.current=!0,h(Math.min(v,Math.max(0,i*v))))},[f,u,v,i]),(0,P.useEffect)(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,P.useEffect)(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let y=Ue({axis:`y`,min:0,max:v,value:m,onChange:h});return(0,F.jsx)(Wt,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,F.jsxs)(Gt,{children:[(0,F.jsxs)(Kt,{children:[(0,F.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,F.jsx)(Zt,{onClick:a,title:s(`cancel`),type:`button`,children:(0,F.jsx)(r,{size:12})})]}),(0,F.jsx)(qt,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,F.jsxs)(R,{children:[t?(0,F.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,F.jsx)(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{c.current=e},src:e}),_>0&&(0,F.jsx)(z,{onPointerCancel:y.onPointerCancel,onPointerDown:y.onPointerDown,onPointerMove:y.onPointerMove,onPointerUp:y.onPointerUp,style:{height:_,top:m},children:(0,F.jsx)(Jt,{})})]}),(0,F.jsxs)(Yt,{children:[(0,F.jsx)(Xt,{onClick:a,type:`button`,children:s(`cancel`)}),(0,F.jsx)(Xt,{$primary:!0,onClick:()=>o(v>0?m/v:i),type:`button`,children:s(`save`)})]})]})})}var I=150,Et=120,L=200,Dt=m.div`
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
`,Wt=m.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,Gt=m.div`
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
`,Kt=m.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,qt=m.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,R=m.div`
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
`,Jt=m.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,Yt=m.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Xt=m.button`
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
`,Zt=m.button`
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
`,Qt=m.button`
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
`,$t=68,en=m.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?c`
            position: absolute;
            z-index: 10;
            top: ${$t}px;
            right: 18px;
            padding: 4px;
            ${l}
        `:`padding-bottom: 14px;`}
`,tn=m.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,nn=m.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,B=m.button`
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
`,rn=m.div`
    position: relative;
    display: inline-flex;
`,an=m.div`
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
`,on=m.button`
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
`,sn=m.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,cn=m.section`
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
`,ln=m.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,un=m.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,dn=m.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,fn=m.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,pn=m.input`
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
`,V=m.button`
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
`,mn=m.div`
    position: relative;
    display: inline-flex;
`,hn=m(bt)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,gn=m.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${_}
`,H=m.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,_n=m.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,vn=m.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,yn=m.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,bn=m.button`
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
`,xn=m.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,Sn=m.div`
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
`,U=m.span`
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
`,W=m.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,G=m.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cn=m.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,K=m.button`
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
`,Tn=m(De)`
    flex-shrink: 0;
`,En=m($e)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,Dn=m(Ze)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,On=m(Ye)`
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
`,Fn=m(Ee)`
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
`,Hn=m(Oe)`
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
`;function Wn({theme:a,places:c,drives:l,recent:u,recentLimit:m,homePath:h,historyVersion:_,onOpen:v,onPlacesChanged:b,onRecentCleared:re,onLayoutChanged:ce,onHistoryChanged:le,onDrivesChanged:xe,visibilityVersion:Te=0,find:Ee,onSearchMatches:De,readOnly:Oe=!1,onPick:He,selectCards:We=!1,onSelectionChange:Ge,onAddToTray:Ke,onAddFavorite:qe,onRemoveFavorite:Je,favoritePaths:Ye,onExtractArchive:Xe,onOpenAsArchive:Ze,onAddToStartMenu:Qe,settingsVersion:$e=0,platform:et}){let w=ee(),T=dt(),[E,tt]=(0,P.useState)(!1),[D,ct]=(0,P.useState)(null),O=D?.overviewBanner??null,j=O?.startsWith(`builtin:`)??!1,ht=O?.startsWith(`url:`)?O.slice(4):_e(O)?O:null,gt=j||ht?``:O??``,_t=j?``:ht?ht.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:gt.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,vt=j?nt(O):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(_t),yt=de(gt.length>0?gt:null,0,_t?`.${_t}`:``),bt=O?rt(O,a)??ht??yt:null,[xt,St]=(0,P.useState)(``),[N,I]=(0,P.useState)(null),[Wt,Gt]=(0,P.useState)(!1),[Kt,qt]=(0,P.useState)(null),[R,z]=(0,P.useState)(null),[Jt,Yt]=(0,P.useState)(null),[Xt,Zt]=(0,P.useState)([]),[$t,mn]=(0,P.useState)(null),[hn,gn]=(0,P.useState)(``),[H,_n]=(0,P.useState)(null),[vn,yn]=(0,P.useState)(null),[bn,En]=(0,P.useState)(Ne),Dn=st(`overview`),[On,Pn]=(0,P.useState)(null),[J,Wn]=(0,P.useState)(null),[Yn,Xn]=(0,P.useState)(null),Zn=(0,P.useRef)(null),Qn=(0,P.useRef)(null),$n=(0,P.useRef)(null),er=Yn??D?.overviewBannerHeight??ie().overviewBannerHeight,[tr,nr]=(0,P.useState)(0),[rr,ir]=(0,P.useState)(null),ar=Math.min(1,Math.max(0,D?.overviewBannerOffset??ie().overviewBannerOffset)),or=er+L,sr=rr&&tr>0?rr.height*(tr/rr.width):or,cr=sr>0&&sr<or+240?(or+240)/sr:1,lr=Math.max(1,Math.round(tr*cr)),ur=Math.max(0,sr*cr-or),dr=Math.min(Et,ur/2,Math.max(20,er*.42)),fr=dr+ar*Math.max(0,ur-dr*2),[pr,mr]=(0,P.useState)(!1),hr=(e,t=!1)=>We?(_n(e),yn({path:e,isDirectory:t}),Ge?.([e]),!0):!1,X=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),_n(t),yn({path:t,isDirectory:n}),Pn({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};(0,P.useEffect)(()=>(ot(`overview`,vn?(e,t)=>Pn({x:e,y:t,target:vn}):null),()=>ot(`overview`,null)),[vn]);let gr=(e,t)=>v(e,t);(0,P.useEffect)(()=>{fe().then(ct,()=>ct(null))},[$e]),(0,P.useEffect)(()=>{ze(bn)},[bn]),(0,P.useEffect)(()=>{if(g.available)return Ve().then(Zt,()=>void 0),g.on(e=>{e.type===`share.peers`&&Be().then(Zt,()=>void 0)})},[]),(0,P.useEffect)(()=>{let e=Zn.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,P.useEffect)(()=>{if(j&&!vt){ir({width:1920,height:1080});return}ir(null);let e=$n.current;e?.complete&&e.naturalWidth>0&&ir({width:e.naturalWidth,height:e.naturalHeight})},[O,j,vt]),(0,P.useEffect)(()=>{let e=Qn.current;if(!e)return;let t=()=>nr(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[D?.overviewBanner]),(0,P.useEffect)(()=>{if(!N)return;let e=()=>I(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||I(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[N]),(0,P.useEffect)(()=>{if(!Wt)return;let e=()=>Gt(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[Wt]);let Z=Ie(D,h),Q=Z.map(e=>e.id),_r=(0,P.useRef)(null),vr=e=>N?.kind===`panel`&&N.id===e,yr=e=>N?.kind===`place`&&N.id===e;(0,P.useEffect)(()=>{if(!g.available)return;let e=Z.filter(e=>e.kind===`folder`).map(e=>e.path??h).filter(e=>e.length>0);return g.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>g.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),h]),we(_r,Ee??null,`section`,De??(()=>void 0),[u.length,c.length,l.length,Te]);let br=async(e,t)=>{let n={...D?.placeIcons};t?n[e]=t:delete n[e],I(null),await $({placeIcons:n}),b(await me())},xr=async(e,t)=>{let n={...D?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],z(null),await $({placeNames:n}),b(await me())},Sr=e=>{Yt(null),qt({drive:e,label:e.label||`Local Disk`})},Cr=async()=>{if(!Kt)return;let{drive:e,label:t}=Kt;qt(null);let n=await ae(e.name,t.trim());n.ok?(Yt(null),xe?.()):Yt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},wr=et===`windows`,Tr=D?.overviewColumns??ie().overviewColumns,$=async e=>{if(!D)return;let t={...D,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};ct(await se(t)),ce?.()},Er=async()=>{await $({overviewPanels:[...Fe],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),b(await me()),tt(!1),En({})},Dr=async()=>{let e=await Pe([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=D?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},Or=async()=>{let e=xt.trim();if(!D||!_e(e))return;let t=D.overviewBanners??[];St(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},kr=()=>void $({overviewBanner:``}),Ar=e=>void $({overviewBanners:(D?.overviewBanners??[]).filter(t=>t!==e),...D?.overviewBanner===e||D?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),jr=Ue({axis:`y`,min:120,max:900,value:er,onChange:Xn,onCommit:e=>void $({overviewBannerHeight:e})}),Mr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Nr=(e,t)=>{let n={...D?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},Pr=(e,t)=>void $({overviewViews:{...D?.overviewViews,[e]:t}}),Fr=e=>{let t=D?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Ir=(e,t)=>En(n=>({...n,[e]:{...n[e]??je(),...t}})),Lr=e=>{En(t=>{let n={...t};return delete n[e],n})},Rr=e=>{I(null);let t=t=>{let n={...t};return delete n[e],n},n=D?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(D?.overviewTitles),overviewViews:t(D?.overviewViews),overviewIcons:t(D?.overviewIcons),panelPlaces:t(D?.panelPlaces)}),Lr(e)},zr=(e,t)=>{let n={...D?.overviewIcons};t?n[e]=t:delete n[e],I(null),$({overviewIcons:n})},Br=async e=>{if(!D)return;if(e===`folder`){let e=await Me(h||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},Vr=async e=>{let t=await Me();if(!t)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...c.map(e=>e.path),t])]}),b(await me());return}let n=e.places??[];n.some(e=>S(e,t))||await $({panelPlaces:{...D?.panelPlaces,[e.id]:[...n,t]}})},Hr=async(e,t)=>{I(null),e.id===`quick`?(await $({quickAccess:c.filter(e=>!S(e.path,t)).map(e=>e.path)}),b(await me())):await $({panelPlaces:{...D?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!S(e,t))}})},Ur=async(e,t,n)=>{if(S(t,n))return;let r=e.id===`quick`?c.map(e=>e.path):e.places??[],i=r.findIndex(e=>S(e,t)),a=r.findIndex(e=>S(e,n));if(i<0||a<0)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),e.id===`quick`?(await $({quickAccess:o}),b(await me())):await $({panelPlaces:{...D?.panelPlaces,[e.id]:o}})},Wr=(e,t)=>({draggable:E,onDragOver:e=>{E&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{E&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{E&&(n.preventDefault(),Ur(e,n.dataTransfer.getData(`text/plain`),t))}}),Gr=e=>{if(u.length===0)return(0,F.jsx)(Y,{children:w(`files_and_folders_you_open_show_up_here`)});let t=u.slice(0,m);return e.view===`grid`?(0,F.jsx)(xn,{children:t.map(e=>{let t=k(T,e.path);return(0,F.jsxs)(Sn,{$plain:!1,$selected:H===e.path,onClick:t=>{hr(e.path,e.isDirectory)||(e.isDirectory?v(e.path,C(t)):oe(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,children:[(0,F.jsx)(U,{children:t&&T.useIcons?(0,F.jsx)(A,{place:t,size:18}):(0,F.jsx)(M,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:t?.name||e.name}),(0,F.jsx)(G,{children:e.path})]})]},e.path)})}):(0,F.jsx)(Cn,{children:t.map(e=>{let t=k(T,e.path);return(0,F.jsxs)(K,{$selected:H===e.path,onClick:t=>{hr(e.path,e.isDirectory)||(e.isDirectory?v(e.path,C(t)):oe(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&T.useIcons?(0,F.jsx)(A,{place:t,size:15}):(0,F.jsx)(M,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:t?.name||e.name}),(0,F.jsx)(G,{children:e.path})]})]},e.path)})})},Kr=e=>{let t=D?.favorites??[],n=async e=>{await $({favorites:t.filter(t=>t.path!==e)})},i=async(e,n)=>{e&&!t.some(t=>S(t.path,e))&&await $({favorites:[...t,{path:e,name:be(e)||e,isDirectory:n}]})},a=(e,t,n)=>{E||hr(t,n)||(n?v(t,C(e)):oe(t))},o=E?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(wn,{$row:e.view===`list`,onClick:()=>void Pe().then(e=>i(e,!1)),title:w(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,F.jsx)(s,{size:15}):(0,F.jsx)(U,{children:(0,F.jsx)(s,{size:15})}),e.view===`list`?(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:w(`add_file`)}),(0,F.jsx)(G,{children:w(`pin_any_file_here`)})]}):(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:w(`add_file`)}),(0,F.jsx)(G,{children:w(`pin_any_file_here`)})]})]}),(0,F.jsxs)(wn,{$row:e.view===`list`,onClick:()=>void Me().then(e=>i(e,!0)),title:w(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,F.jsx)(s,{size:15}):(0,F.jsx)(U,{children:(0,F.jsx)(s,{size:15})}),e.view===`list`?(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:w(`add_folder`)}),(0,F.jsx)(G,{children:w(`pin_any_folder_here`)})]}):(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:w(`add_folder`)}),(0,F.jsx)(G,{children:w(`pin_any_folder_here`)})]})]})]}):null;return t.length===0&&!E?(0,F.jsx)(Y,{children:w(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,F.jsxs)(xn,{children:[t.map(e=>{let t=k(T,e.path);return(0,F.jsxs)(Sn,{$plain:E,$selected:H===e.path,onClick:t=>a(t,e.path,e.isDirectory),onDoubleClick:()=>!E&&v(e.path,!1),onContextMenu:t=>mt({editing:E})&&X(t,e.path,e.isDirectory),title:e.path,children:[E&&(0,F.jsx)(Mn,{onClick:t=>{t.stopPropagation(),n(e.path)},title:w(`remove_from_favorites`),type:`button`,children:(0,F.jsx)(r,{size:11})}),(0,F.jsx)(U,{children:t&&T.useIcons?(0,F.jsx)(A,{place:t,size:18}):(0,F.jsx)(M,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:t?.name||e.name}),(0,F.jsx)(G,{children:e.path})]})]},e.path)}),o]}):(0,F.jsxs)(Cn,{children:[t.map(e=>{let t=k(T,e.path);return(0,F.jsxs)(K,{$selected:H===e.path,onClick:t=>a(t,e.path,e.isDirectory),onDoubleClick:()=>!E&&v(e.path,!1),onContextMenu:t=>mt({editing:E})&&X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&T.useIcons?(0,F.jsx)(A,{place:t,size:15}):(0,F.jsx)(M,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:t?.name||e.name}),(0,F.jsx)(G,{children:e.path})]}),E&&(0,F.jsx)(Mn,{$inline:!0,onClick:t=>{t.stopPropagation(),n(e.path)},title:w(`remove_from_favorites`),type:`button`,children:(0,F.jsx)(r,{size:11})})]},e.path)}),o]})},qr=(e,t,n)=>X(e,n,!0,Oe?void 0:[{label:w(`remove_from_quick_access`),icon:(0,F.jsx)(r,{size:14}),onSelect:()=>void Hr(t,n)}]),Jr=e=>{if(l.length===0)return(0,F.jsx)(Y,{children:w(`no_drives_are_available`)});let t=l.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=Kt?.drive.name===t.name,a=r?(0,F.jsx)(Gn,{maxLength:32,onCancel:()=>qt(null),onChange:e=>qt({...Kt,label:e}),onCommit:()=>void Cr(),value:Kt?.label??``}):(0,F.jsx)(F.Fragment,{children:Se(t)}),o=!r&&E&&wr&&(0,F.jsx)(Nn,{onClick:e=>{e.stopPropagation(),Sr(t)},title:w(`rename_volume`),type:`button`,children:(0,F.jsx)(x,{size:11})}),s=(0,F.jsx)(G,{children:w(`free_free_of_total`,{free:Ce(t.freeSpace),total:Ce(t.totalSize)})});return e.view===`grid`?(0,F.jsxs)(Sn,{$plain:!1,$selected:H===t.name,onClick:e=>{!r&&hr(t.name,!0)||r||v(t.name,C(e))},onDoubleClick:()=>!r&&v(t.name,!1),onContextMenu:e=>!r&&X(e,t.name,!0),title:t.name,children:[(0,F.jsx)(U,{children:(0,F.jsx)(i,{size:18})}),(0,F.jsxs)(W,{children:[(0,F.jsxs)(`strong`,{children:[a,r&&ye(t),o]}),s]})]},t.name):(0,F.jsxs)(K,{as:r?`div`:`button`,$selected:H===t.name,onClick:r?void 0:e=>{hr(t.name,!0)||v(t.name,C(e))},onDoubleClick:r?void 0:()=>v(t.name,!1),onContextMenu:r?void 0:e=>X(e,t.name,!0),title:t.name,type:r?void 0:`button`,children:[(0,F.jsx)(i,{size:18}),(0,F.jsxs)(q,{children:[(0,F.jsxs)(`strong`,{children:[a,r&&ye(t),o]}),s]}),(0,F.jsx)(Tn,{height:5,radius:3,ratio:n,tone:ge(n),width:`100px`})]},t.name)});return e.view===`grid`?(0,F.jsx)(xn,{children:t}):(0,F.jsx)(Cn,{children:t})},Yr=()=>{let t=async e=>{mn(e.id);try{await Re(e.host,e.port)}finally{mn(null)}},r=async()=>{let e=hn.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){mn(`manual`);try{await Re(n,r)}finally{mn(null)}}};return(0,F.jsxs)(In,{children:[(0,F.jsxs)(Ln,{children:[(0,F.jsx)(Rn,{onChange:e=>gn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&r()},placeholder:w(`address_e_g_192_168_1_20_45701`),value:hn}),(0,F.jsx)(Un,{disabled:$t!==null||!hn.includes(`:`),onClick:()=>void r(),type:`button`,children:w($t===`manual`?`pairing`:`pair_by_address`)})]}),Xt.length===0&&(0,F.jsx)(Y,{children:w(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),Xt.map(r=>(0,F.jsxs)(zn,{children:[(0,F.jsxs)(Bn,{children:[(0,F.jsx)(n,{size:14}),(0,F.jsx)(Vn,{title:r.host,children:r.name}),(0,F.jsx)(Hn,{$online:r.online,filled:!0,padding:`1px 7px`,size:9.5,children:r.paired?r.online?w(`paired`):w(`offline`):w(`not_paired`)}),!r.paired&&r.online&&(0,F.jsx)(Un,{disabled:$t===r.id,onClick:()=>void t(r),type:`button`,children:$t===r.id?w(`pairing`):w(`pair`)})]}),r.paired&&r.shares.length===0&&(0,F.jsx)(G,{children:w(`no_folders_are_shared_with_the_app_on_this_device`)}),r.shares.map(t=>(0,F.jsxs)(K,{onClick:e=>v(he(r.id,t.id),C(e)),onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Wn({x:e.clientX,y:e.clientY,location:he(r.id,t.id)})},title:`${r.name} · ${t.name}`,type:`button`,children:[(0,F.jsx)(n,{size:14}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:t.name}),(0,F.jsx)(G,{children:r.name})]}),(0,F.jsx)(e,{size:12})]},t.id))]},r.id))]})},Xr=e=>{switch(e.kind){case`share`:return Yr();case`favorites`:return Kr(e);case`quick`:{let t=Ae(e,c,D);return!E&&t.length===0?(0,F.jsx)(Y,{children:w(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,F.jsxs)(xn,{children:[t.map(t=>(0,F.jsxs)(Sn,{$plain:E,$selected:H===t.path,...Wr(e,t.path),onClick:e=>{!E&&!hr(t.path,!0)&&v(t.path,C(e))},onDoubleClick:()=>!E&&v(t.path,!1),onContextMenu:n=>mt({editing:E})&&qr(n,e,t.path),title:t.path,children:[E&&(0,F.jsx)(Mn,{onClick:n=>{n.stopPropagation(),Hr(e,t.path)},title:w(`remove_from_quick_access`),type:`button`,children:(0,F.jsx)(r,{size:11})}),(0,F.jsxs)(An,{children:[E?(0,F.jsx)(jn,{onClick:e=>{e.stopPropagation(),I(yr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:w(`change_icon`),type:`button`,children:(0,F.jsx)(U,{children:(0,F.jsx)(A,{place:t})})}):(0,F.jsx)(U,{children:(0,F.jsx)(A,{place:t})}),yr(t.path)&&(0,F.jsx)(Ct,{onPick:e=>void br(t.path,e),value:D?.placeIcons?.[t.path]??t.icon})]}),(0,F.jsxs)(W,{children:[R?.path===t.path?(0,F.jsx)(`strong`,{children:(0,F.jsx)(Gn,{onCancel:()=>z(null),onChange:e=>z({path:t.path,name:e}),onCommit:()=>void xr(t.path,R?.name??``),value:R?.name??``})}):(0,F.jsxs)(`strong`,{children:[t.name,E&&(0,F.jsx)(Nn,{onClick:e=>{e.stopPropagation(),I(null),z({path:t.path,name:t.name})},title:w(`rename_folder`),type:`button`,children:(0,F.jsx)(x,{size:11})})]}),(0,F.jsx)(G,{children:t.path})]})]},t.path)),E&&(0,F.jsxs)(wn,{onClick:()=>void Vr(e),title:w(`pin_a_folder_here`),type:`button`,children:[(0,F.jsx)(U,{children:(0,F.jsx)(s,{size:15})}),(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:w(`add_folder`)}),(0,F.jsx)(G,{children:w(`pin_a_directory_here`)})]})]})]}):(0,F.jsxs)(Cn,{children:[t.map(t=>(0,F.jsxs)(K,{$selected:H===t.path,...Wr(e,t.path),onClick:e=>{!E&&!hr(t.path,!0)&&v(t.path,C(e))},onDoubleClick:()=>!E&&v(t.path,!1),onContextMenu:n=>mt({editing:E})&&qr(n,e,t.path),title:t.path,type:`button`,children:[(0,F.jsxs)(An,{children:[E?(0,F.jsx)(jn,{onClick:e=>{e.stopPropagation(),I(yr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:w(`change_icon`),type:`button`,children:(0,F.jsx)(A,{place:t,size:15})}):(0,F.jsx)(A,{place:t,size:15}),yr(t.path)&&(0,F.jsx)(Ct,{onPick:e=>void br(t.path,e),value:D?.placeIcons?.[t.path]??t.icon})]}),(0,F.jsxs)(q,{children:[R?.path===t.path?(0,F.jsx)(`strong`,{children:(0,F.jsx)(Gn,{onCancel:()=>z(null),onChange:e=>z({path:t.path,name:e}),onCommit:()=>void xr(t.path,R?.name??``),value:R?.name??``})}):(0,F.jsxs)(`strong`,{children:[t.name,E&&(0,F.jsx)(Nn,{onClick:e=>{e.stopPropagation(),I(null),z({path:t.path,name:t.name})},title:w(`rename_folder`),type:`button`,children:(0,F.jsx)(x,{size:11})})]}),(0,F.jsx)(G,{children:t.path})]}),E&&(0,F.jsx)(Mn,{$inline:!0,onClick:n=>{n.stopPropagation(),Hr(e,t.path)},title:w(`remove_from_quick_access`),type:`button`,children:(0,F.jsx)(r,{size:11})})]},t.path)),E&&(0,F.jsxs)(wn,{$row:!0,onClick:()=>void Vr(e),title:w(`pin_a_folder_here`),type:`button`,children:[(0,F.jsx)(s,{size:15}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:w(`add_folder`)}),(0,F.jsx)(G,{children:w(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,F.jsx)(Kn,{mode:e.view,onContextMenu:X,onOpen:v,onSelectionChange:Ge,selectCards:We,version:_});case`recent`:return Gr(e);case`drives`:return Jr(e);default:{let t=bn[e.id]??je();return(0,F.jsx)(Jn,{gridSize:t.gridSize,iconSize:t.iconSize,mode:e.view,onContextMenu:X,onOpen:v,onPick:He,onSelectionChange:Ge,path:e.path??h,showCheckboxes:D?.showCheckboxes??ie().showCheckboxes,visibilityVersion:Te})}}};return(0,F.jsxs)(Dt,{$flush:!!D?.overviewBanner,ref:Zn,children:[!Oe&&(0,F.jsxs)(en,{$overlay:!!D?.overviewBanner,children:[(0,F.jsx)(tn,{role:`group`,title:w(`columns`),children:[1,2,3,4,5].map(e=>(0,F.jsx)(nn,{$active:Tr===e,onClick:()=>void $({overviewColumns:e}),title:ve(w,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),E&&(0,F.jsxs)(rn,{children:[(0,F.jsxs)(B,{onClick:()=>Gt(e=>!e),onPointerDown:e=>e.stopPropagation(),title:w(`add_a_panel`),type:`button`,children:[(0,F.jsx)(s,{size:12}),w(`add_panel`)]}),Wt&&(0,F.jsx)(an,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,F.jsx)(on,{onClick:()=>{Gt(!1),Br(e)},type:`button`,children:w(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),E&&(0,F.jsxs)(B,{onClick:()=>void Er(),title:w(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,F.jsx)(te,{size:12}),w(`restore_default_panels`)]}),Dn.available&&(0,F.jsx)(V,{onClick:e=>Dn.open(e.clientX,e.clientY),title:w(`selection_menu`),type:`button`,children:(0,F.jsx)(y,{size:14})}),(0,F.jsxs)(B,{onClick:()=>{tt(e=>!e),Gt(!1),I(null),z(null),qt(null)},title:w(E?`done`:`edit`),type:`button`,children:[E?(0,F.jsx)(t,{size:13}):(0,F.jsx)(x,{size:13}),w(E?`done`:`edit`)]})]}),Jt&&(0,F.jsx)(Fn,{children:Jt}),D?.overviewBanner&&(0,F.jsxs)(Ot,{ref:Qn,style:{height:`${er}px`,"--banner-image-width":`${lr}px`,"--banner-image-shift":`${fr}px`,"--banner-travel":`${dr}px`,"--banner-overlap":`0px`},children:[(0,F.jsx)(kt,{children:vt?(0,F.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&ir({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:bt??void 0}):(0,F.jsx)(`img`,{alt:``,onLoad:e=>{let t=j?1920:e.currentTarget.naturalWidth||1920,n=j?1080:e.currentTarget.naturalHeight||1080;ir({width:t,height:n})},ref:$n,src:bt??void 0})}),E&&(0,F.jsx)(At,{onDoubleClick:()=>{Xn(null),$({overviewBannerHeight:220})},onPointerCancel:jr.onPointerCancel,onPointerDown:jr.onPointerDown,onPointerMove:jr.onPointerMove,onPointerUp:jr.onPointerUp,title:w(`drag_to_resize_double_click_to_reset`)})]}),(0,F.jsxs)(jt,{$offset:D?.overviewBanner?100:0,children:[E&&(0,F.jsxs)(Mt,{children:[(0,F.jsxs)(Nt,{children:[(0,F.jsx)(Pt,{children:w(`banners`)}),D?.overviewBanner&&(0,F.jsxs)(B,{onClick:()=>mr(!0),title:w(`adjust_framing`),type:`button`,children:[(0,F.jsx)(x,{size:12}),w(`adjust_framing`)]})]}),(0,F.jsxs)(Ft,{children:[(0,F.jsx)(zt,{children:(0,F.jsx)(Bt,{$active:!D?.overviewBanner,onClick:kr,title:w(`no_banner`),type:`button`,children:(0,F.jsxs)(Ut,{children:[(0,F.jsx)(r,{size:16}),(0,F.jsx)(`span`,{children:w(`no_banner`)})]})})}),at.map(e=>(0,F.jsx)(zt,{children:(0,F.jsx)(Bt,{$active:D?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:`${w(e.concept)} · ${w(e.preset)}`,type:`button`,children:(0,F.jsx)(wt,{source:e.id,theme:a})})},e.id)),it.map(e=>(0,F.jsx)(zt,{children:(0,F.jsxs)(Bt,{$active:D?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:w(e.name),type:`button`,children:[(0,F.jsx)(wt,{poster:e.poster,source:e.id,theme:a}),(0,F.jsx)(Ht,{children:(0,F.jsx)(o,{size:11})})]})},e.id)),(D?.overviewBanners??[]).map(e=>(0,F.jsxs)(zt,{children:[(0,F.jsx)(Bt,{$active:D?.overviewBanner===e||D?.overviewBanner===`url:${e}`,onClick:()=>void $({overviewBanner:_e(e)?`url:${e}`:e}),title:e,type:`button`,children:(0,F.jsx)(wt,{source:e,theme:a})}),(0,F.jsx)(Vt,{onClick:()=>Ar(e),title:w(`remove`),type:`button`,children:(0,F.jsx)(r,{size:10})})]},e)),(0,F.jsxs)(Qt,{onClick:()=>void Dr(),title:w(`add_banner`),type:`button`,children:[(0,F.jsx)(s,{size:18}),(0,F.jsx)(`span`,{children:w(`add_banner`)})]})]}),(0,F.jsxs)(It,{children:[(0,F.jsx)(Lt,{onChange:e=>St(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Or()},placeholder:`https://…`,value:xt}),(0,F.jsx)(Rt,{disabled:!_e(xt),onClick:()=>void Or(),type:`button`,children:w(`add_url`)})]})]}),(0,F.jsx)(sn,{ref:_r,$columns:Tr,children:Z.map(e=>{let t=Q.indexOf(e.id),n=bn[e.id]??je();return(0,F.jsxs)(cn,{children:[(0,F.jsxs)(ln,{children:[(0,F.jsxs)(un,{children:[(0,F.jsxs)(An,{children:[E?(0,F.jsx)(jn,{onClick:()=>I(vr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:w(`change_icon`),type:`button`,children:(0,F.jsx)(ke,{panel:e,size:15})}):(0,F.jsx)(ke,{panel:e,size:15}),vr(e.id)&&(0,F.jsx)(Ct,{onPick:t=>zr(e.id,t),value:e.icon})]}),E?(0,F.jsx)(pn,{defaultValue:e.title,onBlur:t=>Nr(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,F.jsx)(fn,{children:w(e.title)})]}),(0,F.jsxs)(dn,{children:[!E&&e.kind===`recent`&&(0,F.jsx)(B,{onClick:()=>void ue().then(re),title:w(`clear`),type:`button`,children:w(`clear`)}),!E&&e.kind===`frequent`&&(0,F.jsx)(B,{onClick:()=>void pe().then(()=>le?.()),title:w(`clear_the_frequent_list`),type:`button`,children:w(`clear`)}),!E&&e.kind===`folder`&&(0,F.jsx)(B,{onClick:()=>v(e.path??h),title:w(`open_folder`),type:`button`,children:w(`open`)}),E&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(V,{$active:e.pinned,onClick:()=>Fr(e.id),title:e.pinned?w(`unpin_from_the_sidebar`):w(`pin_to_the_sidebar`),type:`button`,children:(0,F.jsx)(d,{size:12})}),(0,F.jsx)(V,{$active:e.view===`list`,onClick:()=>Pr(e.id,`list`),title:w(`list`),type:`button`,children:(0,F.jsx)(f,{size:13})}),(0,F.jsx)(V,{$active:e.view===`grid`,onClick:()=>Pr(e.id,`grid`),title:w(`grid`),type:`button`,children:(0,F.jsx)(p,{size:13})}),e.kind===`folder`&&(0,F.jsx)(qn,{gridSize:n.gridSize,iconSize:n.iconSize,onChange:t=>Ir(e.id,t)}),(0,F.jsx)(V,{disabled:t===0,onClick:()=>Mr(e.id,-1),title:w(`move_up`),type:`button`,children:(0,F.jsx)(ne,{size:12})}),(0,F.jsx)(V,{disabled:t===Q.length-1,onClick:()=>Mr(e.id,1),title:w(`move_down`),type:`button`,children:(0,F.jsx)(ne,{size:12})}),(0,F.jsx)(V,{onClick:()=>Rr(e.id),title:w(`remove_panel`),type:`button`,children:(0,F.jsx)(r,{size:12})})]})]})]}),e.kind===`folder`?Xr(e):(0,F.jsx)(kn,{children:Xr(e)})]},e.id)})})]}),pr&&bt&&(0,F.jsx)(Tt,{height:er,offset:ar,onCancel:()=>mr(!1),onSave:e=>{$({overviewBannerOffset:e}),mr(!1)},source:bt,video:vt}),On&&(0,F.jsx)(ut,{directory:h,extraItems:On.extraItems,menu:{x:On.x,y:On.y,paths:[On.target.path]},onClose:()=>Pn(null),onCopy:(e,t)=>void ft(e,t),onAddToTray:Ke,onAddFavorite:qe,onRemoveFavorite:Je,favoritePaths:Ye,onExtractArchive:Xe,onOpenAsArchive:Ze,onAddToStartMenu:Qe,onOpen:gr,onOpenFile:e=>He?He(e):void oe(e),platform:et,shortcuts:Le(),target:On.target}),J&&(0,F.jsx)(lt,{items:pt(w,{path:J.location,isDirectory:!0,local:!1,platform:et,onOpen:()=>v(J.location,!1),onOpenInNewTab:()=>v(J.location,!0)}),onClose:()=>Wn(null),x:J.x,y:J.y})]})}function Gn({value:e,onChange:n,onCommit:i,onCancel:a,maxLength:o=120}){let s=ee();return(0,F.jsxs)(Pn,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,F.jsx)(`input`,{autoFocus:!0,maxLength:o,onChange:e=>n(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&i(),e.key===`Escape`&&a()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,F.jsx)(J,{onClick:a,title:s(`cancel`),type:`button`,children:(0,F.jsx)(r,{size:11})}),(0,F.jsx)(J,{$apply:!0,onClick:i,title:s(`rename_volume`),type:`button`,children:(0,F.jsx)(t,{size:12})})]})}function Kn({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:a}){let o=ee(),[s,c]=(0,P.useState)(null),[l,u]=(0,P.useState)(null),d=dt(),f=e=>i?(u(e),r?.([e]),!0):!1;if((0,P.useEffect)(()=>{le().then(c,()=>c([]))},[a]),!s)return(0,F.jsx)(Y,{children:o(`reading`)});if(s.length===0)return(0,F.jsx)(Y,{children:o(`folders_you_open_often_show_up_here`)});let p=e=>ve(o,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,F.jsx)(xn,{children:s.map(e=>{let r=k(d,e.path);return(0,F.jsxs)(Sn,{$plain:!1,$selected:l===e.path,onClick:n=>{f(e.path)||t(e.path,C(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,F.jsx)(U,{children:r&&d.useIcons?(0,F.jsx)(A,{place:r,size:18}):(0,F.jsx)(M,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:r?.name||e.name}),(0,F.jsx)(G,{children:p(e)})]})]},e.path)})}):(0,F.jsx)(Cn,{children:s.map(e=>{let r=k(d,e.path);return(0,F.jsxs)(K,{$selected:l===e.path,onClick:n=>{f(e.path)||t(e.path,C(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&d.useIcons?(0,F.jsx)(A,{place:r,size:15}):(0,F.jsx)(M,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:r?.name||e.name}),(0,F.jsx)(G,{children:p(e)})]})]},e.path)})})}function qn({iconSize:e,gridSize:t,onChange:n}){let i=ee(),[o,s]=(0,P.useState)(!1),c=(0,P.useRef)(null),l=je();return Te(c,()=>s(!1),{enabled:o,escape:!0}),(0,F.jsxs)(mn,{ref:c,children:[(0,F.jsx)(hn,{$active:o,onClick:()=>s(e=>!e),title:i(`view`),type:`button`,children:(0,F.jsx)(a,{size:12})}),o&&(0,F.jsxs)(vt,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,F.jsxs)(xt,{children:[(0,F.jsxs)(_t,{children:[(0,F.jsx)(h,{size:12}),i(`view`)]}),(0,F.jsx)(yt,{onClick:()=>s(!1),title:i(`close`),type:`button`,children:(0,F.jsx)(r,{size:10})})]}),(0,F.jsx)(St,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,F.jsxs)(gn,{children:[(0,F.jsxs)(H,{children:[(0,F.jsxs)(_n,{children:[(0,F.jsx)(f,{size:11}),i(`list_icon_size`),(0,F.jsxs)(vn,{children:[e,`px`]})]}),(0,F.jsxs)(yn,{children:[(0,F.jsx)(ht,{$fill:gt(e,16,48),"aria-label":i(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,F.jsx)(bn,{"aria-label":i(`reset`),disabled:e===l.iconSize,onClick:()=>n({iconSize:l.iconSize}),title:i(`reset`),type:`button`,children:(0,F.jsx)(te,{size:11})})]})]}),(0,F.jsxs)(H,{children:[(0,F.jsxs)(_n,{children:[(0,F.jsx)(p,{size:11}),i(`grid_size`),(0,F.jsxs)(vn,{children:[t,`px`]})]}),(0,F.jsxs)(yn,{children:[(0,F.jsx)(ht,{$fill:gt(t,100,260),"aria-label":i(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,F.jsx)(bn,{"aria-label":i(`reset`),disabled:t===l.gridSize,onClick:()=>n({gridSize:l.gridSize}),title:i(`reset`),type:`button`,children:(0,F.jsx)(te,{size:11})})]})]})]})})]})]})}function Jn({path:e,mode:n,iconSize:r,gridSize:i,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:c,showCheckboxes:l,visibilityVersion:u}){let d=ee(),[f,p]=(0,P.useState)(null),[m,h]=(0,P.useState)(()=>new Set),_=(0,P.useRef)(null),v=dt();(0,P.useEffect)(()=>{e&&(p(null),ce(e).then(p,()=>p(null)))},[e,u]),(0,P.useEffect)(()=>{if(g.available)return xe(`fs.changed`,t=>{typeof t?.path==`string`&&S(t.path,e)&&ce(e,!1,!1,0,void 0,void 0,!0).then(p,()=>void 0)})},[e]),(0,P.useEffect)(()=>h(new Set),[e]);let y=(0,P.useMemo)(()=>f?ct(f.entries,O,e=>e):[],[f]),b=(0,P.useMemo)(()=>y.flatMap(e=>e.items.map(e=>e.fullPath)),[y]);if((0,P.useEffect)(()=>c?.([...m]),[m,c]),!f)return(0,F.jsx)(Y,{children:d(`reading`)});let x=b.length>0&&m.size>=b.length,te=m.size>0&&!x,ne=Math.max(34,r+14),re=(e,t)=>{let n=e.ctrlKey||e.metaKey;h(r=>{if(e.shiftKey&&_.current!==null){let e=b.indexOf(_.current),i=b.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(b[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),_.current=t,e}return _.current=t,new Set([t])})},ie=e=>{_.current=e,h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},ae=(e,t)=>{h(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},se=()=>{x?h(new Set):(_.current=b[0]??null,h(new Set(b)))},le=(e,t)=>{t.isDirectory?a(t.fullPath,C(e)):s?s(t.fullPath):oe(t.fullPath)},ue=e=>{let t=j(e.name,e.isDirectory,null,d);if(!e.isDirectory)return d(`type_size`,{type:t,size:Ce(e.size)});let n=f.counts[e.name];return n===void 0?t:d(`type_count_items`,{type:t,count:n})},de=e=>{let n=k(v,e.fullPath),r=m.has(e.fullPath);return(0,F.jsxs)(Qe,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:r,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>re(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>le(t,e),title:e.name,children:[l&&(0,F.jsx)(Dn,{$checked:r,onClick:t=>{t.stopPropagation(),ie(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(r?`deselect`:`select`),type:`button`,children:r&&(0,F.jsx)(t,{size:10})}),(0,F.jsx)(Ge,{children:(0,F.jsx)(Je,{children:n&&v.useIcons?(0,F.jsx)(A,{place:n,size:He(i)}):(0,F.jsx)(M,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:He(i)})})}),(0,F.jsxs)(On,{children:[(0,F.jsx)(D,{children:n?.name||e.name}),(0,F.jsx)(tt,{children:ue(e)})]})]},e.fullPath)},fe=e=>{let n=k(v,e.fullPath),i=m.has(e.fullPath);return(0,F.jsxs)(K,{as:`div`,$height:ne,$selected:i,"data-path":e.fullPath,onClick:t=>re(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>le(t,e),title:e.name,children:[l&&(0,F.jsx)(Ze,{$checked:i,onClick:t=>{t.stopPropagation(),ie(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(i?`deselect`:`select`),type:`button`,children:i&&(0,F.jsx)(t,{size:10})}),n&&v.useIcons?(0,F.jsx)(A,{place:n,size:r}):(0,F.jsx)(M,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:r}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:n?.name||e.name}),(0,F.jsx)(G,{children:ue(e)})]})]},e.fullPath)};return(0,F.jsx)(En,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||h(new Set)},children:f.entries.length===0?(0,F.jsx)(Y,{children:d(`this_folder_is_empty`)}):(0,F.jsxs)(F.Fragment,{children:[l&&(0,F.jsxs)(T,{children:[(0,F.jsx)(qe,{$checked:x,$partial:te,"aria-label":d(x?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),se()},title:d(x?`select_none`:`select_all`),type:`button`,children:x?(0,F.jsx)(t,{size:10}):te?(0,F.jsx)(E,{}):null}),(0,F.jsx)(`span`,{children:d(x?`select_none`:`select_all`)})]}),y.map(e=>{let r=e.items.map(e=>e.fullPath),a=r.filter(e=>m.has(e)).length,o=r.length>0&&a===r.length;return(0,F.jsxs)(et,{children:[(0,F.jsxs)(Xe,{children:[l&&(0,F.jsx)(qe,{$checked:o,$partial:a>0&&!o,"aria-label":d(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),ae(r,!o)},title:d(o?`select_none`:`select_all`),type:`button`,children:o?(0,F.jsx)(t,{size:10}):a>0?(0,F.jsx)(E,{}):null}),d(e.label),(0,F.jsx)(w,{children:e.items.length}),(0,F.jsx)(Ke,{})]}),n===`grid`?(0,F.jsx)(We,{$size:i,children:e.items.map(de)}):(0,F.jsx)(Cn,{children:e.items.map(fe)})]},e.id)})]})})}export{N as n,Wn as t};