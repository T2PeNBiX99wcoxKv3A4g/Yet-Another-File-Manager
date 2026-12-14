import{$ as e,Ct as t,D as n,Dt as r,F as i,H as a,Sn as o,Tt as s,_n as c,a as l,ct as u,dn as d,et as f,ht as p,kt as m,mn as h,t as g,un as ee,ut as _,vn as v,x as y,xn as b,xt as x,yn as te,yt as ne,zt as re}from"./panel-CuJdu0_t.js";import{A as ie,R as ae,U as oe,b as S,g as se,lt as ce,n as le,p as ue,q as de,t as fe,w as pe}from"./files-DgIc87fF.js";import{D as C,E as me,O as he,R as ge,S as w,d as _e,v as T,w as ve}from"./main-ZR5U5-zw.js";import{t as ye}from"./textSearch-BuBtDwYB.js";import{A as be,B as xe,C as Se,Ct as Ce,D as we,E as Te,F as Ee,Ft as De,H as Oe,I as ke,L as Ae,O as je,Ot as Me,R as Ne,S as Pe,T as Fe,Tt as Ie,U as Le,Ut as E,Vt as Re,Wt as ze,X as Be,Y as D,_ as O,at as k,c as Ve,f as He,ft as A,g as Ue,h as j,it as M,k as We,l as Ge,lt as Ke,m as qe,p as Je,qt as Ye,s as Xe,u as Ze,w as Qe,wt as $e,x as et,z as tt}from"./scrollbars-B4MydRL5.js";import{C as nt,D as rt,E as it,F as at,O as ot,P as st,S as ct,T as lt,V as ut,Z as N,f as dt,k as ft,o as pt,p as mt}from"./share-BN5yq5zt.js";import{i as ht,o as gt,r as _t,t as vt}from"./grouping-BTCQunqq.js";import{i as yt}from"./operations-DO3faEQN.js";var P=b({OverviewView:()=>Vn}),F=o(te(),1),I=d();function bt({source:e,poster:t,theme:n}){let r=De(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=ce(a,0,i?`.${i}`:``),s=t??Ge(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,I.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,I.jsx)(`img`,{alt:``,src:s}):null}function xt({source:e,video:t,height:n,offset:r,onCancel:a,onSave:o}){let s=ee(),c=(0,F.useRef)(null),l=(0,F.useRef)(!1),[u,d]=(0,F.useState)(null),[f,p]=(0,F.useState)(null),[m,h]=(0,F.useState)(0),g=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},_=f&&u?Math.min(f.height,n*(f.width/u.width)):0,v=Math.max(0,(f?.height??0)-_);(0,F.useEffect)(()=>{f&&u&&!l.current&&(l.current=!0,h(Math.min(v,Math.max(0,r*v))))},[f,u,v,r]),(0,F.useEffect)(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,F.useEffect)(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let y=et({axis:`y`,min:0,max:v,value:m,onChange:h});return(0,I.jsx)(Bt,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,I.jsxs)(Vt,{children:[(0,I.jsxs)(Ht,{children:[(0,I.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,I.jsx)(qt,{onClick:a,title:s(`cancel`),type:`button`,children:(0,I.jsx)(i,{size:12})})]}),(0,I.jsx)(Ut,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,I.jsxs)(z,{children:[t?(0,I.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,I.jsx)(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{c.current=e},src:e}),_>0&&(0,I.jsx)(B,{onPointerCancel:y.onPointerCancel,onPointerDown:y.onPointerDown,onPointerMove:y.onPointerMove,onPointerUp:y.onPointerUp,style:{height:_,top:m},children:(0,I.jsx)(Wt,{})})]}),(0,I.jsxs)(Gt,{children:[(0,I.jsx)(Kt,{onClick:a,type:`button`,children:s(`cancel`)}),(0,I.jsx)(Kt,{$primary:!0,onClick:()=>o(v>0?m/v:r),type:`button`,children:s(`save`)})]})]})})}var L=150,St=120,R=200,Ct=v.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: ${({$flush:e})=>e?`0 26px 34px`:`14px 26px 34px`};
`,wt=v.div`
    position: relative;
    margin: 0 -26px 0;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,Tt=v.div`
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
`,Et=v.div`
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
`,Dt=v.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,Ot=v.section`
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
`,kt=v.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,At=v.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,jt=v.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,Mt=v.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Nt=v.input`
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
`,Pt=v.button`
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
`,Ft=v.div`
    position: relative;
    width: 132px;
    height: 72px;
`,It=v.button`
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
`,Lt=v.button`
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
`,Rt=v.span`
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
`,zt=v.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,Bt=v.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,Vt=v.div`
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
`,Ht=v.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,Ut=v.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,z=v.div`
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
`,B=v.div`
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
`,Wt=v.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,Gt=v.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Kt=v.button`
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
`,qt=v.button`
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
`,Jt=v.button`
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
`,Yt=68,Xt=v.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?c`
            position: absolute;
            z-index: 10;
            top: ${Yt}px;
            right: 18px;
            padding: 4px;
            ${l}
        `:`padding-bottom: 14px;`}
`,Zt=v.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Qt=v.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,V=v.button`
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
`,$t=v.div`
    position: relative;
    display: inline-flex;
`,en=v.div`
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
`,tn=v.button`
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
`,nn=v.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,rn=v.section`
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
`,an=v.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,on=v.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,sn=v.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,cn=v.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,ln=v.input`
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
`,H=v.button`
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
`,un=v.div`
    position: relative;
    display: inline-flex;
`,dn=v(O)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,fn=v.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${g}
`,U=v.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,pn=v.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,mn=v.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,hn=v.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,gn=v.button`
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
`,_n=v.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,vn=v.div`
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
`,W=v.span`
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
`,G=v.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,K=v.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,yn=v.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,q=v.button`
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
`,J=v.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,bn=v.button`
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
`,xn=v(Ke)`
    flex-shrink: 0;
`,Sn=v(Se)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,Cn=v(be)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,wn=v(ke)`
    user-select: none;
`,Tn=v.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,En=v.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,Dn=v.button`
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
`,On=v.button`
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
`,kn=v.button`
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
`,An=v.span`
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
`,jn=v.button`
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
`,Mn=v(k)`
    margin-bottom: 12px;
`,Y=v.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`,Nn=v.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,Pn=v.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Fn=v.input`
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
`,In=v.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${g}
`,Ln=v.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Rn=v.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zn=v(M)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,Bn=v.button`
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
`;function Vn({theme:o,places:c,drives:l,recent:d,recentLimit:p,homePath:m,historyVersion:g,onOpen:v,onPlacesChanged:b,onRecentCleared:te,onLayoutChanged:se,onHistoryChanged:ue,onDrivesChanged:me,visibilityVersion:ge=0,find:be,onSearchMatches:xe,readOnly:Se=!1,onPick:we,selectCards:Te=!1,onSelectionChange:Ee,onAddToTray:Oe,onAddFavorite:ke,onRemoveFavorite:Ae,favoritePaths:je,onExtractArchive:Ne,onOpenAsArchive:Pe,onAddToStartMenu:Fe,settingsVersion:Le=0,platform:Be}){let D=ee(),O=he(),[k,He]=(0,F.useState)(!1),[A,Ue]=(0,F.useState)(null),j=A?.overviewBanner??null,M=j?.startsWith(`builtin:`)??!1,We=j?.startsWith(`url:`)?j.slice(4):De(j)?j:null,Ke=M||We?``:j??``,qe=M?``:We?We.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:Ke.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,Je=M?Ze(j):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(qe),Qe=ce(Ke.length>0?Ke:null,0,qe?`.${qe}`:``),tt=j?Ge(j,o)??We??Qe:null,[_t,vt]=(0,F.useState)(``),[P,L]=(0,F.useState)(null),[Bt,Vt]=(0,F.useState)(!1),[Ht,Ut]=(0,F.useState)(null),[z,B]=(0,F.useState)(null),[Wt,Gt]=(0,F.useState)(null),[Kt,qt]=(0,F.useState)([]),[Yt,un]=(0,F.useState)(null),[dn,fn]=(0,F.useState)(``),[U,pn]=(0,F.useState)(null),[mn,hn]=(0,F.useState)(null),[gn,Sn]=(0,F.useState)(ot),Cn=gt(`overview`),[wn,An]=(0,F.useState)(null),[jn,Vn]=(0,F.useState)(null),Kn=(0,F.useRef)(null),qn=(0,F.useRef)(null),Jn=(0,F.useRef)(null),Yn=jn??A?.overviewBannerHeight??ae().overviewBannerHeight,[Xn,Zn]=(0,F.useState)(0),[Qn,$n]=(0,F.useState)(null),er=Math.min(1,Math.max(0,A?.overviewBannerOffset??ae().overviewBannerOffset)),tr=Yn+R,nr=Qn&&Xn>0?Qn.height*(Xn/Qn.width):tr,rr=nr>0&&nr<tr+240?(tr+240)/nr:1,ir=Math.max(1,Math.round(Xn*rr)),ar=Math.max(0,nr*rr-tr),or=Math.min(St,ar/2,Math.max(20,Yn*.42)),sr=or+er*Math.max(0,ar-or*2),[cr,lr]=(0,F.useState)(!1),X=(e,t=!1)=>Te?(pn(e),hn({path:e,isDirectory:t}),Ee?.([e]),!0):!1,Z=(e,t,n)=>{e.preventDefault(),e.stopPropagation(),pn(t),hn({path:t,isDirectory:n}),An({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n}})};(0,F.useEffect)(()=>(ht(`overview`,mn?(e,t)=>An({x:e,y:t,target:mn}):null),()=>ht(`overview`,null)),[mn]);let ur=(e,t)=>v(e,t);(0,F.useEffect)(()=>{oe().then(Ue,()=>Ue(null))},[Le]),(0,F.useEffect)(()=>{ft(gn)},[gn]),(0,F.useEffect)(()=>{if(h.available)return mt().then(qt,()=>void 0),h.on(e=>{e.type===`share.peers`&&pt().then(qt,()=>void 0)})},[]),(0,F.useEffect)(()=>{let e=Kn.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,F.useEffect)(()=>{if(M&&!Je){$n({width:1920,height:1080});return}$n(null);let e=Jn.current;e?.complete&&e.naturalWidth>0&&$n({width:e.naturalWidth,height:e.naturalHeight})},[j,M,Je]),(0,F.useEffect)(()=>{let e=qn.current;if(!e)return;let t=()=>Zn(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[A?.overviewBanner]),(0,F.useEffect)(()=>{if(!P)return;let e=()=>L(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||L(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[P]),(0,F.useEffect)(()=>{if(!Bt)return;let e=()=>Vt(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[Bt]);let dr=lt(A,m),Q=dr.map(e=>e.id),fr=(0,F.useRef)(null),pr=e=>P?.kind===`panel`&&P.id===e,mr=e=>P?.kind===`place`&&P.id===e;(0,F.useEffect)(()=>{if(!h.available)return;let e=dr.filter(e=>e.kind===`folder`).map(e=>e.path??m).filter(e=>e.length>0);return h.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>h.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[dr.map(e=>e.path??e.id).join(`|`),m]),ye(fr,be??null,`section`,xe??(()=>void 0),[d.length,c.length,l.length,ge]);let hr=async(e,t)=>{let n={...A?.placeIcons};t?n[e]=t:delete n[e],L(null),await $({placeIcons:n}),b(await S())},gr=async(e,t)=>{let n={...A?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],B(null),await $({placeNames:n}),b(await S())},_r=e=>{Gt(null),Ut({drive:e,label:e.label||`Local Disk`})},vr=async()=>{if(!Ht)return;let{drive:e,label:t}=Ht;Ut(null);let n=await ie(e.name,t.trim());n.ok?(Gt(null),me?.()):Gt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},yr=Be===`windows`,br=A?.overviewColumns??ae().overviewColumns,$=async e=>{if(!A)return;let t={...A,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};Ue(await de(t)),se?.()},xr=async()=>{await $({overviewPanels:[...ct],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),b(await S()),He(!1),Sn({})},Sr=async()=>{let e=await st([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=A?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},Cr=async()=>{let e=_t.trim();if(!A||!De(e))return;let t=A.overviewBanners??[];vt(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},wr=()=>void $({overviewBanner:null}),Tr=e=>void $({overviewBanners:(A?.overviewBanners??[]).filter(t=>t!==e),...A?.overviewBanner===e||A?.overviewBanner===`url:${e}`?{overviewBanner:null}:{}}),Er=et({axis:`y`,min:120,max:900,value:Yn,onChange:Vn,onCommit:e=>void $({overviewBannerHeight:e})}),Dr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Or=(e,t)=>{let n={...A?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},kr=(e,t)=>void $({overviewViews:{...A?.overviewViews,[e]:t}}),Ar=e=>{let t=A?.overviewPinned??dr.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:dr.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},jr=(e,t)=>Sn(n=>({...n,[e]:{...n[e]??it(),...t}})),Mr=e=>{Sn(t=>{let n={...t};return delete n[e],n})},Nr=e=>{L(null);let t=t=>{let n={...t};return delete n[e],n},n=A?.overviewPinned??dr.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(A?.overviewTitles),overviewViews:t(A?.overviewViews),overviewIcons:t(A?.overviewIcons),panelPlaces:t(A?.panelPlaces)}),Mr(e)},Pr=(e,t)=>{let n={...A?.overviewIcons};t?n[e]=t:delete n[e],L(null),$({overviewIcons:n})},Fr=async e=>{if(!A)return;if(e===`folder`){let e=await at(m||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},Ir=async e=>{let t=await at();if(!t)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...c.map(e=>e.path),t])]}),b(await S());return}let n=e.places??[];n.some(e=>E(e,t))||await $({panelPlaces:{...A?.panelPlaces,[e.id]:[...n,t]}})},Lr=async(e,t)=>{L(null),e.id===`quick`?(await $({quickAccess:c.filter(e=>!E(e.path,t)).map(e=>e.path)}),b(await S())):await $({panelPlaces:{...A?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!E(e,t))}})},Rr=async(e,t,n)=>{if(E(t,n))return;let r=e.id===`quick`?c.map(e=>e.path):e.places??[],i=r.findIndex(e=>E(e,t)),a=r.findIndex(e=>E(e,n));if(i<0||a<0)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),e.id===`quick`?(await $({quickAccess:o}),b(await S())):await $({panelPlaces:{...A?.panelPlaces,[e.id]:o}})},zr=(e,t)=>({draggable:k,onDragOver:e=>{k&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{k&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{k&&(n.preventDefault(),Rr(e,n.dataTransfer.getData(`text/plain`),t))}}),Br=e=>{if(d.length===0)return(0,I.jsx)(Y,{children:D(`files_and_folders_you_open_show_up_here`)});let t=d.slice(0,p);return e.view===`grid`?(0,I.jsx)(_n,{children:t.map(e=>{let t=C(O,e.path);return(0,I.jsxs)(vn,{$plain:!1,$selected:U===e.path,onClick:t=>{X(e.path,e.isDirectory)||(e.isDirectory?v(e.path,N(t)):pe(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,children:[(0,I.jsx)(W,{children:t&&O.useIcons?(0,I.jsx)(w,{place:t,size:18}):(0,I.jsx)(T,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]})]},e.path)})}):(0,I.jsx)(yn,{children:t.map(e=>{let t=C(O,e.path);return(0,I.jsxs)(q,{$selected:U===e.path,onClick:t=>{X(e.path,e.isDirectory)||(e.isDirectory?v(e.path,N(t)):pe(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&O.useIcons?(0,I.jsx)(w,{place:t,size:15}):(0,I.jsx)(T,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]})]},e.path)})})},Vr=e=>{let n=A?.favorites??[],r=async e=>{await $({favorites:n.filter(t=>t.path!==e)})},a=async(e,t)=>{e&&!n.some(t=>E(t.path,e))&&await $({favorites:[...n,{path:e,name:Ce(e)||e,isDirectory:t}]})},o=(e,t,n)=>{k||X(t,n)||(n?v(t,N(e)):pe(t))},s=k?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(bn,{$row:e.view===`list`,onClick:()=>void st().then(e=>a(e,!1)),title:D(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,I.jsx)(t,{size:15}):(0,I.jsx)(W,{children:(0,I.jsx)(t,{size:15})}),e.view===`list`?(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:D(`add_file`)}),(0,I.jsx)(K,{children:D(`pin_any_file_here`)})]}):(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:D(`add_file`)}),(0,I.jsx)(K,{children:D(`pin_any_file_here`)})]})]}),(0,I.jsxs)(bn,{$row:e.view===`list`,onClick:()=>void at().then(e=>a(e,!0)),title:D(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,I.jsx)(t,{size:15}):(0,I.jsx)(W,{children:(0,I.jsx)(t,{size:15})}),e.view===`list`?(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:D(`add_folder`)}),(0,I.jsx)(K,{children:D(`pin_any_folder_here`)})]}):(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:D(`add_folder`)}),(0,I.jsx)(K,{children:D(`pin_any_folder_here`)})]})]})]}):null;return n.length===0&&!k?(0,I.jsx)(Y,{children:D(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,I.jsxs)(_n,{children:[n.map(e=>{let t=C(O,e.path);return(0,I.jsxs)(vn,{$plain:k,$selected:U===e.path,onClick:t=>o(t,e.path,e.isDirectory),onDoubleClick:()=>!k&&v(e.path,!1),onContextMenu:t=>!k&&Z(t,e.path,e.isDirectory),title:e.path,children:[k&&(0,I.jsx)(On,{onClick:t=>{t.stopPropagation(),r(e.path)},title:D(`remove_from_favorites`),type:`button`,children:(0,I.jsx)(i,{size:11})}),(0,I.jsx)(W,{children:t&&O.useIcons?(0,I.jsx)(w,{place:t,size:18}):(0,I.jsx)(T,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]})]},e.path)}),s]}):(0,I.jsxs)(yn,{children:[n.map(e=>{let t=C(O,e.path);return(0,I.jsxs)(q,{$selected:U===e.path,onClick:t=>o(t,e.path,e.isDirectory),onDoubleClick:()=>!k&&v(e.path,!1),onContextMenu:t=>!k&&Z(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&O.useIcons?(0,I.jsx)(w,{place:t,size:15}):(0,I.jsx)(T,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]}),k&&(0,I.jsx)(On,{$inline:!0,onClick:t=>{t.stopPropagation(),r(e.path)},title:D(`remove_from_favorites`),type:`button`,children:(0,I.jsx)(i,{size:11})})]},e.path)}),s]})},Hr=e=>{if(l.length===0)return(0,I.jsx)(Y,{children:D(`no_drives_are_available`)});let t=l.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=Ht?.drive.name===t.name,i=r?(0,I.jsx)(Hn,{maxLength:32,onCancel:()=>Ut(null),onChange:e=>Ut({...Ht,label:e}),onCommit:()=>void vr(),value:Ht?.label??``}):(0,I.jsx)(I.Fragment,{children:Ie(t)}),o=!r&&k&&yr&&(0,I.jsx)(kn,{onClick:e=>{e.stopPropagation(),_r(t)},title:D(`rename_volume`),type:`button`,children:(0,I.jsx)(ne,{size:11})}),s=(0,I.jsx)(K,{children:D(`free_free_of_total`,{free:Me(t.freeSpace),total:Me(t.totalSize)})});return e.view===`grid`?(0,I.jsxs)(vn,{$plain:!1,$selected:U===t.name,onClick:e=>{!r&&X(t.name,!0)||r||v(t.name,N(e))},onDoubleClick:()=>!r&&v(t.name,!1),onContextMenu:e=>!r&&Z(e,t.name,!0),title:t.name,children:[(0,I.jsx)(W,{children:(0,I.jsx)(a,{size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsxs)(`strong`,{children:[i,r&&$e(t),o]}),s]})]},t.name):(0,I.jsxs)(q,{as:r?`div`:`button`,$selected:U===t.name,onClick:r?void 0:e=>{X(t.name,!0)||v(t.name,N(e))},onDoubleClick:r?void 0:()=>v(t.name,!1),onContextMenu:r?void 0:e=>Z(e,t.name,!0),title:t.name,type:r?void 0:`button`,children:[(0,I.jsx)(a,{size:18}),(0,I.jsxs)(J,{children:[(0,I.jsxs)(`strong`,{children:[i,r&&$e(t),o]}),s]}),(0,I.jsx)(xn,{height:5,radius:3,ratio:n,tone:ze(n),width:`100px`})]},t.name)});return e.view===`grid`?(0,I.jsx)(_n,{children:t}):(0,I.jsx)(yn,{children:t})},Ur=()=>{let t=async e=>{un(e.id);try{await dt(e.host,e.port)}finally{un(null)}},n=async()=>{let e=dn.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){un(`manual`);try{await dt(n,r)}finally{un(null)}}};return(0,I.jsxs)(Nn,{children:[(0,I.jsxs)(Pn,{children:[(0,I.jsx)(Fn,{onChange:e=>fn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&n()},placeholder:D(`address_e_g_192_168_1_20_45701`),value:dn}),(0,I.jsx)(Bn,{disabled:Yt!==null||!dn.includes(`:`),onClick:()=>void n(),type:`button`,children:D(Yt===`manual`?`pairing`:`pair_by_address`)})]}),Kt.length===0&&(0,I.jsx)(Y,{children:D(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),Kt.map(n=>(0,I.jsxs)(In,{children:[(0,I.jsxs)(Ln,{children:[(0,I.jsx)(r,{size:14}),(0,I.jsx)(Rn,{title:n.host,children:n.name}),(0,I.jsx)(zn,{$online:n.online,filled:!0,padding:`1px 7px`,size:9.5,children:n.paired?n.online?D(`paired`):D(`offline`):D(`not_paired`)}),!n.paired&&n.online&&(0,I.jsx)(Bn,{disabled:Yt===n.id,onClick:()=>void t(n),type:`button`,children:Yt===n.id?D(`pairing`):D(`pair`)})]}),n.paired&&n.shares.length===0&&(0,I.jsx)(K,{children:D(`no_folders_are_shared_with_the_app_on_this_device`)}),n.shares.map(t=>(0,I.jsxs)(q,{onClick:e=>v(Ye(n.id,t.id),N(e)),title:`${n.name} · ${t.name}`,type:`button`,children:[(0,I.jsx)(r,{size:14}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t.name}),(0,I.jsx)(K,{children:n.name})]}),(0,I.jsx)(e,{size:12})]},t.id))]},n.id))]})},Wr=e=>{switch(e.kind){case`share`:return Ur();case`favorites`:return Vr(e);case`quick`:{let n=rt(e,c,A);return!k&&n.length===0?(0,I.jsx)(Y,{children:D(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,I.jsxs)(_n,{children:[n.map(t=>(0,I.jsxs)(vn,{$plain:k,$selected:U===t.path,...zr(e,t.path),onClick:e=>{!k&&!X(t.path,!0)&&v(t.path,N(e))},onDoubleClick:()=>!k&&v(t.path,!1),onContextMenu:e=>!k&&Z(e,t.path,!0),title:t.path,children:[k&&(0,I.jsx)(On,{onClick:n=>{n.stopPropagation(),Lr(e,t.path)},title:D(`remove_from_quick_access`),type:`button`,children:(0,I.jsx)(i,{size:11})}),(0,I.jsxs)(En,{children:[k?(0,I.jsx)(Dn,{onClick:e=>{e.stopPropagation(),L(mr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:D(`change_icon`),type:`button`,children:(0,I.jsx)(W,{children:(0,I.jsx)(w,{place:t})})}):(0,I.jsx)(W,{children:(0,I.jsx)(w,{place:t})}),mr(t.path)&&(0,I.jsx)(_e,{onPick:e=>void hr(t.path,e),value:A?.placeIcons?.[t.path]??t.icon})]}),(0,I.jsxs)(G,{children:[z?.path===t.path?(0,I.jsx)(`strong`,{children:(0,I.jsx)(Hn,{onCancel:()=>B(null),onChange:e=>B({path:t.path,name:e}),onCommit:()=>void gr(t.path,z?.name??``),value:z?.name??``})}):(0,I.jsxs)(`strong`,{children:[t.name,k&&(0,I.jsx)(kn,{onClick:e=>{e.stopPropagation(),L(null),B({path:t.path,name:t.name})},title:D(`rename_folder`),type:`button`,children:(0,I.jsx)(ne,{size:11})})]}),(0,I.jsx)(K,{children:t.path})]})]},t.path)),k&&(0,I.jsxs)(bn,{onClick:()=>void Ir(e),title:D(`pin_a_folder_here`),type:`button`,children:[(0,I.jsx)(W,{children:(0,I.jsx)(t,{size:15})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:D(`add_folder`)}),(0,I.jsx)(K,{children:D(`pin_a_directory_here`)})]})]})]}):(0,I.jsxs)(yn,{children:[n.map(t=>(0,I.jsxs)(q,{$selected:U===t.path,...zr(e,t.path),onClick:e=>{!k&&!X(t.path,!0)&&v(t.path,N(e))},onDoubleClick:()=>!k&&v(t.path,!1),onContextMenu:e=>!k&&Z(e,t.path,!0),title:t.path,type:`button`,children:[(0,I.jsxs)(En,{children:[k?(0,I.jsx)(Dn,{onClick:e=>{e.stopPropagation(),L(mr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:D(`change_icon`),type:`button`,children:(0,I.jsx)(w,{place:t,size:15})}):(0,I.jsx)(w,{place:t,size:15}),mr(t.path)&&(0,I.jsx)(_e,{onPick:e=>void hr(t.path,e),value:A?.placeIcons?.[t.path]??t.icon})]}),(0,I.jsxs)(J,{children:[z?.path===t.path?(0,I.jsx)(`strong`,{children:(0,I.jsx)(Hn,{onCancel:()=>B(null),onChange:e=>B({path:t.path,name:e}),onCommit:()=>void gr(t.path,z?.name??``),value:z?.name??``})}):(0,I.jsxs)(`strong`,{children:[t.name,k&&(0,I.jsx)(kn,{onClick:e=>{e.stopPropagation(),L(null),B({path:t.path,name:t.name})},title:D(`rename_folder`),type:`button`,children:(0,I.jsx)(ne,{size:11})})]}),(0,I.jsx)(K,{children:t.path})]}),k&&(0,I.jsx)(On,{$inline:!0,onClick:n=>{n.stopPropagation(),Lr(e,t.path)},title:D(`remove_from_quick_access`),type:`button`,children:(0,I.jsx)(i,{size:11})})]},t.path)),k&&(0,I.jsxs)(bn,{$row:!0,onClick:()=>void Ir(e),title:D(`pin_a_folder_here`),type:`button`,children:[(0,I.jsx)(t,{size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:D(`add_folder`)}),(0,I.jsx)(K,{children:D(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,I.jsx)(Un,{mode:e.view,onContextMenu:Z,onOpen:v,onSelectionChange:Ee,selectCards:Te,version:g});case`recent`:return Br(e);case`drives`:return Hr(e);default:{let t=gn[e.id]??it();return(0,I.jsx)(Gn,{gridSize:t.gridSize,iconSize:t.iconSize,mode:e.view,onContextMenu:Z,onOpen:v,onPick:we,onSelectionChange:Ee,path:e.path??m,showCheckboxes:A?.showCheckboxes??ae().showCheckboxes,visibilityVersion:ge})}}};return(0,I.jsxs)(Ct,{$flush:!!A?.overviewBanner,ref:Kn,children:[!Se&&(0,I.jsxs)(Xt,{$overlay:!!A?.overviewBanner,children:[(0,I.jsx)(Zt,{role:`group`,title:D(`columns`),children:[1,2,3,4,5].map(e=>(0,I.jsx)(Qt,{$active:br===e,onClick:()=>void $({overviewColumns:e}),title:Re(D,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),k&&(0,I.jsxs)($t,{children:[(0,I.jsxs)(V,{onClick:()=>Vt(e=>!e),onPointerDown:e=>e.stopPropagation(),title:D(`add_a_panel`),type:`button`,children:[(0,I.jsx)(t,{size:12}),D(`add_panel`)]}),Bt&&(0,I.jsx)(en,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,I.jsx)(tn,{onClick:()=>{Vt(!1),Fr(e)},type:`button`,children:D(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),k&&(0,I.jsxs)(V,{onClick:()=>void xr(),title:D(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,I.jsx)(s,{size:12}),D(`restore_default_panels`)]}),Cn.available&&(0,I.jsx)(H,{onClick:e=>Cn.open(e.clientX,e.clientY),title:D(`selection_menu`),type:`button`,children:(0,I.jsx)(_,{size:14})}),(0,I.jsxs)(V,{onClick:()=>{He(e=>!e),Vt(!1),L(null),B(null),Ut(null)},title:D(k?`done`:`edit`),type:`button`,children:[k?(0,I.jsx)(n,{size:13}):(0,I.jsx)(ne,{size:13}),D(k?`done`:`edit`)]})]}),Wt&&(0,I.jsx)(Mn,{children:Wt}),A?.overviewBanner&&(0,I.jsxs)(wt,{ref:qn,style:{height:`${Yn}px`,"--banner-image-width":`${ir}px`,"--banner-image-shift":`${sr}px`,"--banner-travel":`${or}px`,"--banner-overlap":`0px`},children:[(0,I.jsx)(Tt,{children:Je?(0,I.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&$n({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:tt??void 0}):(0,I.jsx)(`img`,{alt:``,onLoad:e=>{let t=M?1920:e.currentTarget.naturalWidth||1920,n=M?1080:e.currentTarget.naturalHeight||1080;$n({width:t,height:n})},ref:Jn,src:tt??void 0})}),k&&(0,I.jsx)(Et,{onDoubleClick:()=>{Vn(null),$({overviewBannerHeight:220})},onPointerCancel:Er.onPointerCancel,onPointerDown:Er.onPointerDown,onPointerMove:Er.onPointerMove,onPointerUp:Er.onPointerUp,title:D(`drag_to_resize_double_click_to_reset`)})]}),(0,I.jsxs)(Dt,{$offset:A?.overviewBanner?100:0,children:[k&&(0,I.jsxs)(Ot,{children:[(0,I.jsxs)(kt,{children:[(0,I.jsx)(At,{children:D(`banners`)}),A?.overviewBanner&&(0,I.jsxs)(V,{onClick:()=>lr(!0),title:D(`adjust_framing`),type:`button`,children:[(0,I.jsx)(ne,{size:12}),D(`adjust_framing`)]})]}),(0,I.jsxs)(jt,{children:[(0,I.jsx)(Ft,{children:(0,I.jsx)(It,{$active:!A?.overviewBanner,onClick:wr,title:D(`no_banner`),type:`button`,children:(0,I.jsxs)(zt,{children:[(0,I.jsx)(i,{size:16}),(0,I.jsx)(`span`,{children:D(`no_banner`)})]})})}),Ve.map(e=>(0,I.jsx)(Ft,{children:(0,I.jsx)(It,{$active:A?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:`${D(e.concept)} · ${D(e.preset)}`,type:`button`,children:(0,I.jsx)(bt,{source:e.id,theme:o})})},e.id)),Xe.map(e=>(0,I.jsx)(Ft,{children:(0,I.jsxs)(It,{$active:A?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:D(e.name),type:`button`,children:[(0,I.jsx)(bt,{poster:e.poster,source:e.id,theme:o}),(0,I.jsx)(Rt,{children:(0,I.jsx)(re,{size:11})})]})},e.id)),(A?.overviewBanners??[]).map(e=>(0,I.jsxs)(Ft,{children:[(0,I.jsx)(It,{$active:A?.overviewBanner===e||A?.overviewBanner===`url:${e}`,onClick:()=>void $({overviewBanner:De(e)?`url:${e}`:e}),title:e,type:`button`,children:(0,I.jsx)(bt,{source:e,theme:o})}),(0,I.jsx)(Lt,{onClick:()=>Tr(e),title:D(`remove`),type:`button`,children:(0,I.jsx)(i,{size:10})})]},e)),(0,I.jsxs)(Jt,{onClick:()=>void Sr(),title:D(`add_banner`),type:`button`,children:[(0,I.jsx)(t,{size:18}),(0,I.jsx)(`span`,{children:D(`add_banner`)})]})]}),(0,I.jsxs)(Mt,{children:[(0,I.jsx)(Nt,{onChange:e=>vt(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Cr()},placeholder:`https://…`,value:_t}),(0,I.jsx)(Pt,{disabled:!De(_t),onClick:()=>void Cr(),type:`button`,children:D(`add_url`)})]})]}),(0,I.jsx)(nn,{ref:fr,$columns:br,children:dr.map(e=>{let t=Q.indexOf(e.id),n=gn[e.id]??it();return(0,I.jsxs)(rn,{children:[(0,I.jsxs)(an,{children:[(0,I.jsxs)(on,{children:[(0,I.jsxs)(En,{children:[k?(0,I.jsx)(Dn,{onClick:()=>L(pr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:D(`change_icon`),type:`button`,children:(0,I.jsx)(nt,{panel:e,size:15})}):(0,I.jsx)(nt,{panel:e,size:15}),pr(e.id)&&(0,I.jsx)(_e,{onPick:t=>Pr(e.id,t),value:e.icon})]}),k?(0,I.jsx)(ln,{defaultValue:e.title,onBlur:t=>Or(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,I.jsx)(cn,{children:D(e.title)})]}),(0,I.jsxs)(sn,{children:[!k&&e.kind===`recent`&&(0,I.jsx)(V,{onClick:()=>void le().then(te),title:D(`clear`),type:`button`,children:D(`clear`)}),!k&&e.kind===`frequent`&&(0,I.jsx)(V,{onClick:()=>void fe().then(()=>ue?.()),title:D(`clear_the_frequent_list`),type:`button`,children:D(`clear`)}),!k&&e.kind===`folder`&&(0,I.jsx)(V,{onClick:()=>v(e.path??m),title:D(`open_folder`),type:`button`,children:D(`open`)}),k&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(H,{$active:e.pinned,onClick:()=>Ar(e.id),title:e.pinned?D(`unpin_from_the_sidebar`):D(`pin_to_the_sidebar`),type:`button`,children:(0,I.jsx)(x,{size:12})}),(0,I.jsx)(H,{$active:e.view===`list`,onClick:()=>kr(e.id,`list`),title:D(`list`),type:`button`,children:(0,I.jsx)(u,{size:13})}),(0,I.jsx)(H,{$active:e.view===`grid`,onClick:()=>kr(e.id,`grid`),title:D(`grid`),type:`button`,children:(0,I.jsx)(f,{size:13})}),e.kind===`folder`&&(0,I.jsx)(Wn,{gridSize:n.gridSize,iconSize:n.iconSize,onChange:t=>jr(e.id,t)}),(0,I.jsx)(H,{disabled:t===0,onClick:()=>Dr(e.id,-1),title:D(`move_up`),type:`button`,children:(0,I.jsx)(y,{size:12})}),(0,I.jsx)(H,{disabled:t===Q.length-1,onClick:()=>Dr(e.id,1),title:D(`move_down`),type:`button`,children:(0,I.jsx)(y,{size:12})}),(0,I.jsx)(H,{onClick:()=>Nr(e.id),title:D(`remove_panel`),type:`button`,children:(0,I.jsx)(i,{size:12})})]})]})]}),e.kind===`folder`?Wr(e):(0,I.jsx)(Tn,{children:Wr(e)})]},e.id)})})]}),cr&&tt&&(0,I.jsx)(xt,{height:Yn,offset:er,onCancel:()=>lr(!1),onSave:e=>{$({overviewBannerOffset:e}),lr(!1)},source:tt,video:Je}),wn&&(0,I.jsx)(ve,{directory:m,menu:{x:wn.x,y:wn.y,paths:[wn.target.path]},onClose:()=>An(null),onCopy:(e,t)=>void yt(e,t),onAddToTray:Oe,onAddFavorite:ke,onRemoveFavorite:Ae,favoritePaths:je,onExtractArchive:Ne,onOpenAsArchive:Pe,onAddToStartMenu:Fe,onOpen:ur,onOpenFile:e=>we?we(e):void pe(e),shortcuts:ut(),target:wn.target})]})}function Hn({value:e,onChange:t,onCommit:r,onCancel:a,maxLength:o=120}){let s=ee();return(0,I.jsxs)(An,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,I.jsx)(`input`,{autoFocus:!0,maxLength:o,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&r(),e.key===`Escape`&&a()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,I.jsx)(jn,{onClick:a,title:s(`cancel`),type:`button`,children:(0,I.jsx)(i,{size:11})}),(0,I.jsx)(jn,{$apply:!0,onClick:r,title:s(`rename_volume`),type:`button`,children:(0,I.jsx)(n,{size:12})})]})}function Un({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:a}){let o=ee(),[s,c]=(0,F.useState)(null),[l,u]=(0,F.useState)(null),d=he(),f=e=>i?(u(e),r?.([e]),!0):!1;if((0,F.useEffect)(()=>{se().then(c,()=>c([]))},[a]),!s)return(0,I.jsx)(Y,{children:o(`reading`)});if(s.length===0)return(0,I.jsx)(Y,{children:o(`folders_you_open_often_show_up_here`)});let p=e=>Re(o,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,I.jsx)(_n,{children:s.map(e=>{let r=C(d,e.path);return(0,I.jsxs)(vn,{$plain:!1,$selected:l===e.path,onClick:n=>{f(e.path)||t(e.path,N(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,I.jsx)(W,{children:r&&d.useIcons?(0,I.jsx)(w,{place:r,size:18}):(0,I.jsx)(T,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:r?.name||e.name}),(0,I.jsx)(K,{children:p(e)})]})]},e.path)})}):(0,I.jsx)(yn,{children:s.map(e=>{let r=C(d,e.path);return(0,I.jsxs)(q,{$selected:l===e.path,onClick:n=>{f(e.path)||t(e.path,N(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&d.useIcons?(0,I.jsx)(w,{place:r,size:15}):(0,I.jsx)(T,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:r?.name||e.name}),(0,I.jsx)(K,{children:p(e)})]})]},e.path)})})}function Wn({iconSize:e,gridSize:t,onChange:n}){let r=ee(),[a,o]=(0,F.useState)(!1),c=(0,F.useRef)(null),l=it();return A(c,()=>o(!1),{enabled:a,escape:!0}),(0,I.jsxs)(un,{ref:c,children:[(0,I.jsx)(dn,{$active:a,onClick:()=>o(e=>!e),title:r(`view`),type:`button`,children:(0,I.jsx)(m,{size:12})}),a&&(0,I.jsxs)(j,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,I.jsxs)(qe,{children:[(0,I.jsxs)(Ue,{children:[(0,I.jsx)(p,{size:12}),r(`view`)]}),(0,I.jsx)(Je,{onClick:()=>o(!1),title:r(`close`),type:`button`,children:(0,I.jsx)(i,{size:10})})]}),(0,I.jsx)(He,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,I.jsxs)(fn,{children:[(0,I.jsxs)(U,{children:[(0,I.jsxs)(pn,{children:[(0,I.jsx)(u,{size:11}),r(`list_icon_size`),(0,I.jsxs)(mn,{children:[e,`px`]})]}),(0,I.jsxs)(hn,{children:[(0,I.jsx)(D,{$fill:Be(e,16,48),"aria-label":r(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,I.jsx)(gn,{"aria-label":r(`reset`),disabled:e===l.iconSize,onClick:()=>n({iconSize:l.iconSize}),title:r(`reset`),type:`button`,children:(0,I.jsx)(s,{size:11})})]})]}),(0,I.jsxs)(U,{children:[(0,I.jsxs)(pn,{children:[(0,I.jsx)(f,{size:11}),r(`grid_size`),(0,I.jsxs)(mn,{children:[t,`px`]})]}),(0,I.jsxs)(hn,{children:[(0,I.jsx)(D,{$fill:Be(t,100,260),"aria-label":r(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,I.jsx)(gn,{"aria-label":r(`reset`),disabled:t===l.gridSize,onClick:()=>n({gridSize:l.gridSize}),title:r(`reset`),type:`button`,children:(0,I.jsx)(s,{size:11})})]})]})]})})]})]})}function Gn({path:e,mode:t,iconSize:r,gridSize:i,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:c,showCheckboxes:l,visibilityVersion:u}){let d=ee(),[f,p]=(0,F.useState)(null),[m,g]=(0,F.useState)(()=>new Set),_=(0,F.useRef)(null),v=he();(0,F.useEffect)(()=>{e&&(p(null),ue(e).then(p,()=>p(null)))},[e,u]),(0,F.useEffect)(()=>{if(h.available)return ge(`fs.changed`,t=>{typeof t?.path==`string`&&E(t.path,e)&&ue(e,!1,!1,0,void 0,void 0,!0).then(p,()=>void 0)})},[e]),(0,F.useEffect)(()=>g(new Set),[e]);let y=(0,F.useMemo)(()=>f?_t(f.entries,vt,e=>e):[],[f]),b=(0,F.useMemo)(()=>y.flatMap(e=>e.items.map(e=>e.fullPath)),[y]);if((0,F.useEffect)(()=>c?.([...m]),[m,c]),!f)return(0,I.jsx)(Y,{children:d(`reading`)});let x=b.length>0&&m.size>=b.length,te=m.size>0&&!x,ne=Math.max(34,r+14),re=(e,t)=>{let n=e.ctrlKey||e.metaKey;g(r=>{if(e.shiftKey&&_.current!==null){let e=b.indexOf(_.current),i=b.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(b[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),_.current=t,e}return _.current=t,new Set([t])})},ie=e=>{_.current=e,g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},ae=(e,t)=>{g(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},oe=()=>{x?g(new Set):(_.current=b[0]??null,g(new Set(b)))},S=(e,t)=>{t.isDirectory?a(t.fullPath,N(e)):s?s(t.fullPath):pe(t.fullPath)},se=e=>{let t=me(e.name,e.isDirectory,null,d);if(!e.isDirectory)return d(`type_size`,{type:t,size:Me(e.size)});let n=f.counts[e.name];return n===void 0?t:d(`type_count_items`,{type:t,count:n})},ce=e=>{let t=C(v,e.fullPath),r=m.has(e.fullPath);return(0,I.jsxs)(Ee,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:r,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>re(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>S(t,e),title:e.name,children:[l&&(0,I.jsx)(Cn,{$checked:r,onClick:t=>{t.stopPropagation(),ie(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(r?`deselect`:`select`),type:`button`,children:r&&(0,I.jsx)(n,{size:10})}),(0,I.jsx)(Ne,{children:(0,I.jsx)(Ae,{children:t&&v.useIcons?(0,I.jsx)(w,{place:t,size:Le(i)}):(0,I.jsx)(T,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:Le(i)})})}),(0,I.jsxs)(wn,{children:[(0,I.jsx)(xe,{children:t?.name||e.name}),(0,I.jsx)(tt,{children:se(e)})]})]},e.fullPath)},le=e=>{let t=C(v,e.fullPath),i=m.has(e.fullPath);return(0,I.jsxs)(q,{as:`div`,$height:ne,$selected:i,"data-path":e.fullPath,onClick:t=>re(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>S(t,e),title:e.name,children:[l&&(0,I.jsx)(be,{$checked:i,onClick:t=>{t.stopPropagation(),ie(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(i?`deselect`:`select`),type:`button`,children:i&&(0,I.jsx)(n,{size:10})}),t&&v.useIcons?(0,I.jsx)(w,{place:t,size:r}):(0,I.jsx)(T,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:r}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:se(e)})]})]},e.fullPath)};return(0,I.jsx)(Sn,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||g(new Set)},children:f.entries.length===0?(0,I.jsx)(Y,{children:d(`this_folder_is_empty`)}):(0,I.jsxs)(I.Fragment,{children:[l&&(0,I.jsxs)(je,{children:[(0,I.jsx)(We,{$checked:x,$partial:te,"aria-label":d(x?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),oe()},title:d(x?`select_none`:`select_all`),type:`button`,children:x?(0,I.jsx)(n,{size:10}):te?(0,I.jsx)(Pe,{}):null}),(0,I.jsx)(`span`,{children:d(x?`select_none`:`select_all`)})]}),y.map(e=>{let r=e.items.map(e=>e.fullPath),a=r.filter(e=>m.has(e)).length,o=r.length>0&&a===r.length;return(0,I.jsxs)(we,{children:[(0,I.jsxs)(Fe,{children:[l&&(0,I.jsx)(We,{$checked:o,$partial:a>0&&!o,"aria-label":d(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),ae(r,!o)},title:d(o?`select_none`:`select_all`),type:`button`,children:o?(0,I.jsx)(n,{size:10}):a>0?(0,I.jsx)(Pe,{}):null}),d(e.label),(0,I.jsx)(Qe,{children:e.items.length}),(0,I.jsx)(Te,{})]}),t===`grid`?(0,I.jsx)(Oe,{$size:i,children:e.items.map(ce)}):(0,I.jsx)(yn,{children:e.items.map(le)})]},e.id)})]})})}export{P as n,Vn as t};