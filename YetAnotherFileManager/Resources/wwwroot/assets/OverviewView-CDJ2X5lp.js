import{$ as e,D as t,Et as n,F as r,H as i,Ot as a,Rt as o,St as s,_n as c,a as l,bn as u,bt as d,ct as f,et as p,gn as m,ht as h,ln as ee,pn as g,t as _,un as v,ut as y,vn as b,vt as x,wt as te,x as ne,xn as re}from"./panel-D5xGElg4.js";import{A as ie,R as ae,U as oe,b as S,g as se,lt as ce,n as le,p as ue,q as de,t as fe,w as pe}from"./files-CWWWkeCW.js";import{B as me,C,D as w,E as he,O as ge,T as _e,f as ve,s as ye,y as T}from"./main-BO6IU0zN.js";import{t as be}from"./textSearch-_1fXWtDW.js";import{A as xe,B as Se,C as Ce,D as we,E as Te,Et as Ee,Gt as De,Ht as Oe,I as ke,It as Ae,Jt as je,L as Me,O as Ne,R as Pe,S as Fe,T as Ie,Tt as Le,U as Re,V as ze,W as Be,Wt as E,X as Ve,Z as He,_ as D,at as O,c as Ue,d as We,g as k,h as Ge,j as A,k as Ke,kt as qe,l as Je,m as j,ot as M,p as Ye,pt as Xe,u as Ze,ut as Qe,v as $e,w as et,wt as tt,z as nt}from"./scrollbars-B2Js2pWY.js";import{C as rt,D as it,E as at,F as ot,O as st,P as ct,S as lt,T as ut,V as dt,Z as N,f as ft,k as pt,o as mt,p as ht}from"./share-jipDYYan.js";import{i as gt,o as _t,r as vt,s as yt,t as bt}from"./grouping-lVbCb8XG.js";import{c as xt}from"./dialogs-0wRZUUfL.js";var P=u({OverviewView:()=>Hn}),F=re(b(),1),I=v();function St({source:e,poster:t,theme:n}){let r=Ae(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=ce(a,0,i?`.${i}`:``),s=t??Ze(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,I.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,I.jsx)(`img`,{alt:``,src:s}):null}function Ct({source:e,video:t,height:n,offset:i,onCancel:a,onSave:o}){let s=ee(),c=(0,F.useRef)(null),l=(0,F.useRef)(!1),[u,d]=(0,F.useState)(null),[f,p]=(0,F.useState)(null),[m,h]=(0,F.useState)(0),g=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},_=f&&u?Math.min(f.height,n*(f.width/u.width)):0,v=Math.max(0,(f?.height??0)-_);(0,F.useEffect)(()=>{f&&u&&!l.current&&(l.current=!0,h(Math.min(v,Math.max(0,i*v))))},[f,u,v,i]),(0,F.useEffect)(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,F.useEffect)(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let y=Fe({axis:`y`,min:0,max:v,value:m,onChange:h});return(0,I.jsx)(Ht,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,I.jsxs)(Ut,{children:[(0,I.jsxs)(Wt,{children:[(0,I.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,I.jsx)(Yt,{onClick:a,title:s(`cancel`),type:`button`,children:(0,I.jsx)(r,{size:12})})]}),(0,I.jsx)(Gt,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,I.jsxs)(z,{children:[t?(0,I.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,I.jsx)(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{c.current=e},src:e}),_>0&&(0,I.jsx)(B,{onPointerCancel:y.onPointerCancel,onPointerDown:y.onPointerDown,onPointerMove:y.onPointerMove,onPointerUp:y.onPointerUp,style:{height:_,top:m},children:(0,I.jsx)(Kt,{})})]}),(0,I.jsxs)(qt,{children:[(0,I.jsx)(Jt,{onClick:a,type:`button`,children:s(`cancel`)}),(0,I.jsx)(Jt,{$primary:!0,onClick:()=>o(v>0?m/v:i),type:`button`,children:s(`save`)})]})]})})}var L=150,wt=120,R=200,Tt=c.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: ${({$flush:e})=>e?`0 26px 34px`:`14px 26px 34px`};
`,Et=c.div`
    position: relative;
    margin: 0 -26px 0;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,Dt=c.div`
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
`,Ot=c.div`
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
`,kt=c.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,At=c.section`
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
`,jt=c.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,Mt=c.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,Nt=c.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,Pt=c.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Ft=c.input`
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
`,It=c.button`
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
`,Lt=c.div`
    position: relative;
    width: 132px;
    height: 72px;
`,Rt=c.button`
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
`,zt=c.button`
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
`,Bt=c.span`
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
`,Vt=c.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,Ht=c.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,Ut=c.div`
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
`,Wt=c.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,Gt=c.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,z=c.div`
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
`,B=c.div`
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
`,Kt=c.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,qt=c.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Jt=c.button`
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
`,Yt=c.button`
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
`,Xt=c.button`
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
`,Zt=68,Qt=c.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?m`
            position: absolute;
            z-index: 10;
            top: ${Zt}px;
            right: 18px;
            padding: 4px;
            ${l}
        `:`padding-bottom: 14px;`}
`,$t=c.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,en=c.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,V=c.button`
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
`,tn=c.div`
    position: relative;
    display: inline-flex;
`,nn=c.div`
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
`,rn=c.button`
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
`,an=c.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,on=c.section`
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
`,sn=c.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,cn=c.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,ln=c.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,un=c.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,dn=c.input`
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
`,H=c.button`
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
`,fn=c.div`
    position: relative;
    display: inline-flex;
`,pn=c($e)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,mn=c.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${_}
`,U=c.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,hn=c.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,gn=c.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,_n=c.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,vn=c.button`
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
`,yn=c.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,bn=c.div`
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
`,W=c.span`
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
`,G=c.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,K=c.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,xn=c.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,q=c.button`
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
`,J=c.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,Sn=c.button`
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
`,Cn=c(Qe)`
    flex-shrink: 0;
`,wn=c(et)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,Tn=c(A)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,En=c(Me)`
    user-select: none;
`,Dn=c.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,On=c.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,kn=c.button`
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
`,An=c.button`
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
`,jn=c.button`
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
`,Mn=c.span`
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
`,Y=c.button`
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
`,Nn=c(M)`
    margin-bottom: 12px;
`,X=c.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`,Pn=c.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,Fn=c.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,In=c.input`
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
`,Ln=c.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${_}
`,Rn=c.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,zn=c.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bn=c(O)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,Vn=c.button`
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
`;function Hn({theme:a,places:c,drives:l,recent:u,recentLimit:m,homePath:h,historyVersion:_,onOpen:v,onPlacesChanged:b,onRecentCleared:re,onLayoutChanged:se,onHistoryChanged:ue,onDrivesChanged:me,visibilityVersion:he=0,find:xe,onSearchMatches:Se,readOnly:Ce=!1,onPick:we,selectCards:Te=!1,onSelectionChange:ke,onAddToTray:Me,onAddFavorite:Ne,onRemoveFavorite:Pe,favoritePaths:Ie,onExtractArchive:Re,onOpenAsArchive:ze,onAddToStartMenu:Be,settingsVersion:Ve=0,platform:He}){let D=ee(),O=ge(),[k,Ge]=(0,F.useState)(!1),[A,Ke]=(0,F.useState)(null),j=A?.overviewBanner??null,M=j?.startsWith(`builtin:`)??!1,Ye=j?.startsWith(`url:`)?j.slice(4):Ae(j)?j:null,Xe=M||Ye?``:j??``,Qe=M?``:Ye?Ye.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:Xe.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,$e=M?We(j):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(Qe),et=ce(Xe.length>0?Xe:null,0,Qe?`.${Qe}`:``),nt=j?Ze(j,a)??Ye??et:null,[vt,bt]=(0,F.useState)(``),[P,L]=(0,F.useState)(null),[Ht,Ut]=(0,F.useState)(!1),[Wt,Gt]=(0,F.useState)(null),[z,B]=(0,F.useState)(null),[Kt,qt]=(0,F.useState)(null),[Jt,Yt]=(0,F.useState)([]),[Zt,fn]=(0,F.useState)(null),[pn,mn]=(0,F.useState)(``),[U,hn]=(0,F.useState)(null),[gn,_n]=(0,F.useState)(null),[vn,wn]=(0,F.useState)(st),Tn=_t(`overview`),[En,Mn]=(0,F.useState)(null),[Y,Hn]=(0,F.useState)(null),[qn,Jn]=(0,F.useState)(null),Yn=(0,F.useRef)(null),Xn=(0,F.useRef)(null),Zn=(0,F.useRef)(null),Qn=qn??A?.overviewBannerHeight??ae().overviewBannerHeight,[$n,er]=(0,F.useState)(0),[tr,nr]=(0,F.useState)(null),rr=Math.min(1,Math.max(0,A?.overviewBannerOffset??ae().overviewBannerOffset)),ir=Qn+R,ar=tr&&$n>0?tr.height*($n/tr.width):ir,or=ar>0&&ar<ir+240?(ir+240)/ar:1,sr=Math.max(1,Math.round($n*or)),cr=Math.max(0,ar*or-ir),lr=Math.min(wt,cr/2,Math.max(20,Qn*.42)),ur=lr+rr*Math.max(0,cr-lr*2),[dr,fr]=(0,F.useState)(!1),pr=(e,t=!1)=>Te?(hn(e),_n({path:e,isDirectory:t}),ke?.([e]),!0):!1,Z=(e,t,n,r)=>{e.preventDefault(),e.stopPropagation(),hn(t),_n({path:t,isDirectory:n}),Mn({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n},extraItems:r})};(0,F.useEffect)(()=>(gt(`overview`,gn?(e,t)=>Mn({x:e,y:t,target:gn}):null),()=>gt(`overview`,null)),[gn]);let mr=(e,t)=>v(e,t);(0,F.useEffect)(()=>{oe().then(Ke,()=>Ke(null))},[Ve]),(0,F.useEffect)(()=>{pt(vn)},[vn]),(0,F.useEffect)(()=>{if(g.available)return ht().then(Yt,()=>void 0),g.on(e=>{e.type===`share.peers`&&mt().then(Yt,()=>void 0)})},[]),(0,F.useEffect)(()=>{let e=Yn.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,F.useEffect)(()=>{if(M&&!$e){nr({width:1920,height:1080});return}nr(null);let e=Zn.current;e?.complete&&e.naturalWidth>0&&nr({width:e.naturalWidth,height:e.naturalHeight})},[j,M,$e]),(0,F.useEffect)(()=>{let e=Xn.current;if(!e)return;let t=()=>er(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[A?.overviewBanner]),(0,F.useEffect)(()=>{if(!P)return;let e=()=>L(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||L(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[P]),(0,F.useEffect)(()=>{if(!Ht)return;let e=()=>Ut(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[Ht]);let hr=ut(A,h),Q=hr.map(e=>e.id),gr=(0,F.useRef)(null),_r=e=>P?.kind===`panel`&&P.id===e,vr=e=>P?.kind===`place`&&P.id===e;(0,F.useEffect)(()=>{if(!g.available)return;let e=hr.filter(e=>e.kind===`folder`).map(e=>e.path??h).filter(e=>e.length>0);return g.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>g.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[hr.map(e=>e.path??e.id).join(`|`),h]),be(gr,xe??null,`section`,Se??(()=>void 0),[u.length,c.length,l.length,he]);let yr=async(e,t)=>{let n={...A?.placeIcons};t?n[e]=t:delete n[e],L(null),await $({placeIcons:n}),b(await S())},br=async(e,t)=>{let n={...A?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],B(null),await $({placeNames:n}),b(await S())},xr=e=>{qt(null),Gt({drive:e,label:e.label||`Local Disk`})},Sr=async()=>{if(!Wt)return;let{drive:e,label:t}=Wt;Gt(null);let n=await ie(e.name,t.trim());n.ok?(qt(null),me?.()):qt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},Cr=He===`windows`,wr=A?.overviewColumns??ae().overviewColumns,$=async e=>{if(!A)return;let t={...A,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};Ke(await de(t)),se?.()},Tr=async()=>{await $({overviewPanels:[...lt],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),b(await S()),Ge(!1),wn({})},Er=async()=>{let e=await ct([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=A?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},Dr=async()=>{let e=vt.trim();if(!A||!Ae(e))return;let t=A.overviewBanners??[];bt(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},Or=()=>void $({overviewBanner:``}),kr=e=>void $({overviewBanners:(A?.overviewBanners??[]).filter(t=>t!==e),...A?.overviewBanner===e||A?.overviewBanner===`url:${e}`?{overviewBanner:``}:{}}),Ar=Fe({axis:`y`,min:120,max:900,value:Qn,onChange:Jn,onCommit:e=>void $({overviewBannerHeight:e})}),jr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Mr=(e,t)=>{let n={...A?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},Nr=(e,t)=>void $({overviewViews:{...A?.overviewViews,[e]:t}}),Pr=e=>{let t=A?.overviewPinned??hr.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:hr.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Fr=(e,t)=>wn(n=>({...n,[e]:{...n[e]??at(),...t}})),Ir=e=>{wn(t=>{let n={...t};return delete n[e],n})},Lr=e=>{L(null);let t=t=>{let n={...t};return delete n[e],n},n=A?.overviewPinned??hr.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(A?.overviewTitles),overviewViews:t(A?.overviewViews),overviewIcons:t(A?.overviewIcons),panelPlaces:t(A?.panelPlaces)}),Ir(e)},Rr=(e,t)=>{let n={...A?.overviewIcons};t?n[e]=t:delete n[e],L(null),$({overviewIcons:n})},zr=async e=>{if(!A)return;if(e===`folder`){let e=await ot(h||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},Br=async e=>{let t=await ot();if(!t)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...c.map(e=>e.path),t])]}),b(await S());return}let n=e.places??[];n.some(e=>E(e,t))||await $({panelPlaces:{...A?.panelPlaces,[e.id]:[...n,t]}})},Vr=async(e,t)=>{L(null),e.id===`quick`?(await $({quickAccess:c.filter(e=>!E(e.path,t)).map(e=>e.path)}),b(await S())):await $({panelPlaces:{...A?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!E(e,t))}})},Hr=async(e,t,n)=>{if(E(t,n))return;let r=e.id===`quick`?c.map(e=>e.path):e.places??[],i=r.findIndex(e=>E(e,t)),a=r.findIndex(e=>E(e,n));if(i<0||a<0)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),e.id===`quick`?(await $({quickAccess:o}),b(await S())):await $({panelPlaces:{...A?.panelPlaces,[e.id]:o}})},Ur=(e,t)=>({draggable:k,onDragOver:e=>{k&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{k&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{k&&(n.preventDefault(),Hr(e,n.dataTransfer.getData(`text/plain`),t))}}),Wr=e=>{if(u.length===0)return(0,I.jsx)(X,{children:D(`files_and_folders_you_open_show_up_here`)});let t=u.slice(0,m);return e.view===`grid`?(0,I.jsx)(yn,{children:t.map(e=>{let t=w(O,e.path);return(0,I.jsxs)(bn,{$plain:!1,$selected:U===e.path,onClick:t=>{pr(e.path,e.isDirectory)||(e.isDirectory?v(e.path,N(t)):pe(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,children:[(0,I.jsx)(W,{children:t&&O.useIcons?(0,I.jsx)(C,{place:t,size:18}):(0,I.jsx)(T,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]})]},e.path)})}):(0,I.jsx)(xn,{children:t.map(e=>{let t=w(O,e.path);return(0,I.jsxs)(q,{$selected:U===e.path,onClick:t=>{pr(e.path,e.isDirectory)||(e.isDirectory?v(e.path,N(t)):pe(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&O.useIcons?(0,I.jsx)(C,{place:t,size:15}):(0,I.jsx)(T,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]})]},e.path)})})},Gr=e=>{let t=A?.favorites??[],n=async e=>{await $({favorites:t.filter(t=>t.path!==e)})},i=async(e,n)=>{e&&!t.some(t=>E(t.path,e))&&await $({favorites:[...t,{path:e,name:tt(e)||e,isDirectory:n}]})},a=(e,t,n)=>{k||pr(t,n)||(n?v(t,N(e)):pe(t))},o=k?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(Sn,{$row:e.view===`list`,onClick:()=>void ct().then(e=>i(e,!1)),title:D(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,I.jsx)(s,{size:15}):(0,I.jsx)(W,{children:(0,I.jsx)(s,{size:15})}),e.view===`list`?(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:D(`add_file`)}),(0,I.jsx)(K,{children:D(`pin_any_file_here`)})]}):(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:D(`add_file`)}),(0,I.jsx)(K,{children:D(`pin_any_file_here`)})]})]}),(0,I.jsxs)(Sn,{$row:e.view===`list`,onClick:()=>void ot().then(e=>i(e,!0)),title:D(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,I.jsx)(s,{size:15}):(0,I.jsx)(W,{children:(0,I.jsx)(s,{size:15})}),e.view===`list`?(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:D(`add_folder`)}),(0,I.jsx)(K,{children:D(`pin_any_folder_here`)})]}):(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:D(`add_folder`)}),(0,I.jsx)(K,{children:D(`pin_any_folder_here`)})]})]})]}):null;return t.length===0&&!k?(0,I.jsx)(X,{children:D(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,I.jsxs)(yn,{children:[t.map(e=>{let t=w(O,e.path);return(0,I.jsxs)(bn,{$plain:k,$selected:U===e.path,onClick:t=>a(t,e.path,e.isDirectory),onDoubleClick:()=>!k&&v(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,children:[k&&(0,I.jsx)(An,{onClick:t=>{t.stopPropagation(),n(e.path)},title:D(`remove_from_favorites`),type:`button`,children:(0,I.jsx)(r,{size:11})}),(0,I.jsx)(W,{children:t&&O.useIcons?(0,I.jsx)(C,{place:t,size:18}):(0,I.jsx)(T,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]})]},e.path)}),o]}):(0,I.jsxs)(xn,{children:[t.map(e=>{let t=w(O,e.path);return(0,I.jsxs)(q,{$selected:U===e.path,onClick:t=>a(t,e.path,e.isDirectory),onDoubleClick:()=>!k&&v(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&O.useIcons?(0,I.jsx)(C,{place:t,size:15}):(0,I.jsx)(T,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t?.name||e.name}),(0,I.jsx)(K,{children:e.path})]}),k&&(0,I.jsx)(An,{$inline:!0,onClick:t=>{t.stopPropagation(),n(e.path)},title:D(`remove_from_favorites`),type:`button`,children:(0,I.jsx)(r,{size:11})})]},e.path)}),o]})},Kr=(e,t,n)=>Z(e,n,!0,Ce?void 0:[{label:D(`remove_from_quick_access`),icon:(0,I.jsx)(r,{size:14}),onSelect:()=>void Vr(t,n)}]),qr=e=>{if(l.length===0)return(0,I.jsx)(X,{children:D(`no_drives_are_available`)});let t=l.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=Wt?.drive.name===t.name,a=r?(0,I.jsx)(Un,{maxLength:32,onCancel:()=>Gt(null),onChange:e=>Gt({...Wt,label:e}),onCommit:()=>void Sr(),value:Wt?.label??``}):(0,I.jsx)(I.Fragment,{children:Ee(t)}),o=!r&&k&&Cr&&(0,I.jsx)(jn,{onClick:e=>{e.stopPropagation(),xr(t)},title:D(`rename_volume`),type:`button`,children:(0,I.jsx)(x,{size:11})}),s=(0,I.jsx)(K,{children:D(`free_free_of_total`,{free:qe(t.freeSpace),total:qe(t.totalSize)})});return e.view===`grid`?(0,I.jsxs)(bn,{$plain:!1,$selected:U===t.name,onClick:e=>{!r&&pr(t.name,!0)||r||v(t.name,N(e))},onDoubleClick:()=>!r&&v(t.name,!1),onContextMenu:e=>!r&&Z(e,t.name,!0),title:t.name,children:[(0,I.jsx)(W,{children:(0,I.jsx)(i,{size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsxs)(`strong`,{children:[a,r&&Le(t),o]}),s]})]},t.name):(0,I.jsxs)(q,{as:r?`div`:`button`,$selected:U===t.name,onClick:r?void 0:e=>{pr(t.name,!0)||v(t.name,N(e))},onDoubleClick:r?void 0:()=>v(t.name,!1),onContextMenu:r?void 0:e=>Z(e,t.name,!0),title:t.name,type:r?void 0:`button`,children:[(0,I.jsx)(i,{size:18}),(0,I.jsxs)(J,{children:[(0,I.jsxs)(`strong`,{children:[a,r&&Le(t),o]}),s]}),(0,I.jsx)(Cn,{height:5,radius:3,ratio:n,tone:De(n),width:`100px`})]},t.name)});return e.view===`grid`?(0,I.jsx)(yn,{children:t}):(0,I.jsx)(xn,{children:t})},Jr=()=>{let t=async e=>{fn(e.id);try{await ft(e.host,e.port)}finally{fn(null)}},r=async()=>{let e=pn.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){fn(`manual`);try{await ft(n,r)}finally{fn(null)}}};return(0,I.jsxs)(Pn,{children:[(0,I.jsxs)(Fn,{children:[(0,I.jsx)(In,{onChange:e=>mn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&r()},placeholder:D(`address_e_g_192_168_1_20_45701`),value:pn}),(0,I.jsx)(Vn,{disabled:Zt!==null||!pn.includes(`:`),onClick:()=>void r(),type:`button`,children:D(Zt===`manual`?`pairing`:`pair_by_address`)})]}),Jt.length===0&&(0,I.jsx)(X,{children:D(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),Jt.map(r=>(0,I.jsxs)(Ln,{children:[(0,I.jsxs)(Rn,{children:[(0,I.jsx)(n,{size:14}),(0,I.jsx)(zn,{title:r.host,children:r.name}),(0,I.jsx)(Bn,{$online:r.online,filled:!0,padding:`1px 7px`,size:9.5,children:r.paired?r.online?D(`paired`):D(`offline`):D(`not_paired`)}),!r.paired&&r.online&&(0,I.jsx)(Vn,{disabled:Zt===r.id,onClick:()=>void t(r),type:`button`,children:Zt===r.id?D(`pairing`):D(`pair`)})]}),r.paired&&r.shares.length===0&&(0,I.jsx)(K,{children:D(`no_folders_are_shared_with_the_app_on_this_device`)}),r.shares.map(t=>(0,I.jsxs)(q,{onClick:e=>v(je(r.id,t.id),N(e)),onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Hn({x:e.clientX,y:e.clientY,location:je(r.id,t.id)})},title:`${r.name} · ${t.name}`,type:`button`,children:[(0,I.jsx)(n,{size:14}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:t.name}),(0,I.jsx)(K,{children:r.name})]}),(0,I.jsx)(e,{size:12})]},t.id))]},r.id))]})},Yr=e=>{switch(e.kind){case`share`:return Jr();case`favorites`:return Gr(e);case`quick`:{let t=it(e,c,A);return!k&&t.length===0?(0,I.jsx)(X,{children:D(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,I.jsxs)(yn,{children:[t.map(t=>(0,I.jsxs)(bn,{$plain:k,$selected:U===t.path,...Ur(e,t.path),onClick:e=>{!k&&!pr(t.path,!0)&&v(t.path,N(e))},onDoubleClick:()=>!k&&v(t.path,!1),onContextMenu:n=>Kr(n,e,t.path),title:t.path,children:[k&&(0,I.jsx)(An,{onClick:n=>{n.stopPropagation(),Vr(e,t.path)},title:D(`remove_from_quick_access`),type:`button`,children:(0,I.jsx)(r,{size:11})}),(0,I.jsxs)(On,{children:[k?(0,I.jsx)(kn,{onClick:e=>{e.stopPropagation(),L(vr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:D(`change_icon`),type:`button`,children:(0,I.jsx)(W,{children:(0,I.jsx)(C,{place:t})})}):(0,I.jsx)(W,{children:(0,I.jsx)(C,{place:t})}),vr(t.path)&&(0,I.jsx)(ve,{onPick:e=>void yr(t.path,e),value:A?.placeIcons?.[t.path]??t.icon})]}),(0,I.jsxs)(G,{children:[z?.path===t.path?(0,I.jsx)(`strong`,{children:(0,I.jsx)(Un,{onCancel:()=>B(null),onChange:e=>B({path:t.path,name:e}),onCommit:()=>void br(t.path,z?.name??``),value:z?.name??``})}):(0,I.jsxs)(`strong`,{children:[t.name,k&&(0,I.jsx)(jn,{onClick:e=>{e.stopPropagation(),L(null),B({path:t.path,name:t.name})},title:D(`rename_folder`),type:`button`,children:(0,I.jsx)(x,{size:11})})]}),(0,I.jsx)(K,{children:t.path})]})]},t.path)),k&&(0,I.jsxs)(Sn,{onClick:()=>void Br(e),title:D(`pin_a_folder_here`),type:`button`,children:[(0,I.jsx)(W,{children:(0,I.jsx)(s,{size:15})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:D(`add_folder`)}),(0,I.jsx)(K,{children:D(`pin_a_directory_here`)})]})]})]}):(0,I.jsxs)(xn,{children:[t.map(t=>(0,I.jsxs)(q,{$selected:U===t.path,...Ur(e,t.path),onClick:e=>{!k&&!pr(t.path,!0)&&v(t.path,N(e))},onDoubleClick:()=>!k&&v(t.path,!1),onContextMenu:n=>Kr(n,e,t.path),title:t.path,type:`button`,children:[(0,I.jsxs)(On,{children:[k?(0,I.jsx)(kn,{onClick:e=>{e.stopPropagation(),L(vr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:D(`change_icon`),type:`button`,children:(0,I.jsx)(C,{place:t,size:15})}):(0,I.jsx)(C,{place:t,size:15}),vr(t.path)&&(0,I.jsx)(ve,{onPick:e=>void yr(t.path,e),value:A?.placeIcons?.[t.path]??t.icon})]}),(0,I.jsxs)(J,{children:[z?.path===t.path?(0,I.jsx)(`strong`,{children:(0,I.jsx)(Un,{onCancel:()=>B(null),onChange:e=>B({path:t.path,name:e}),onCommit:()=>void br(t.path,z?.name??``),value:z?.name??``})}):(0,I.jsxs)(`strong`,{children:[t.name,k&&(0,I.jsx)(jn,{onClick:e=>{e.stopPropagation(),L(null),B({path:t.path,name:t.name})},title:D(`rename_folder`),type:`button`,children:(0,I.jsx)(x,{size:11})})]}),(0,I.jsx)(K,{children:t.path})]}),k&&(0,I.jsx)(An,{$inline:!0,onClick:n=>{n.stopPropagation(),Vr(e,t.path)},title:D(`remove_from_quick_access`),type:`button`,children:(0,I.jsx)(r,{size:11})})]},t.path)),k&&(0,I.jsxs)(Sn,{$row:!0,onClick:()=>void Br(e),title:D(`pin_a_folder_here`),type:`button`,children:[(0,I.jsx)(s,{size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:D(`add_folder`)}),(0,I.jsx)(K,{children:D(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,I.jsx)(Wn,{mode:e.view,onContextMenu:Z,onOpen:v,onSelectionChange:ke,selectCards:Te,version:_});case`recent`:return Wr(e);case`drives`:return qr(e);default:{let t=vn[e.id]??at();return(0,I.jsx)(Kn,{gridSize:t.gridSize,iconSize:t.iconSize,mode:e.view,onContextMenu:Z,onOpen:v,onPick:we,onSelectionChange:ke,path:e.path??h,showCheckboxes:A?.showCheckboxes??ae().showCheckboxes,visibilityVersion:he})}}};return(0,I.jsxs)(Tt,{$flush:!!A?.overviewBanner,ref:Yn,children:[!Ce&&(0,I.jsxs)(Qt,{$overlay:!!A?.overviewBanner,children:[(0,I.jsx)($t,{role:`group`,title:D(`columns`),children:[1,2,3,4,5].map(e=>(0,I.jsx)(en,{$active:wr===e,onClick:()=>void $({overviewColumns:e}),title:Oe(D,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),k&&(0,I.jsxs)(tn,{children:[(0,I.jsxs)(V,{onClick:()=>Ut(e=>!e),onPointerDown:e=>e.stopPropagation(),title:D(`add_a_panel`),type:`button`,children:[(0,I.jsx)(s,{size:12}),D(`add_panel`)]}),Ht&&(0,I.jsx)(nn,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,I.jsx)(rn,{onClick:()=>{Ut(!1),zr(e)},type:`button`,children:D(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),k&&(0,I.jsxs)(V,{onClick:()=>void Tr(),title:D(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,I.jsx)(te,{size:12}),D(`restore_default_panels`)]}),Tn.available&&(0,I.jsx)(H,{onClick:e=>Tn.open(e.clientX,e.clientY),title:D(`selection_menu`),type:`button`,children:(0,I.jsx)(y,{size:14})}),(0,I.jsxs)(V,{onClick:()=>{Ge(e=>!e),Ut(!1),L(null),B(null),Gt(null)},title:D(k?`done`:`edit`),type:`button`,children:[k?(0,I.jsx)(t,{size:13}):(0,I.jsx)(x,{size:13}),D(k?`done`:`edit`)]})]}),Kt&&(0,I.jsx)(Nn,{children:Kt}),A?.overviewBanner&&(0,I.jsxs)(Et,{ref:Xn,style:{height:`${Qn}px`,"--banner-image-width":`${sr}px`,"--banner-image-shift":`${ur}px`,"--banner-travel":`${lr}px`,"--banner-overlap":`0px`},children:[(0,I.jsx)(Dt,{children:$e?(0,I.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&nr({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:nt??void 0}):(0,I.jsx)(`img`,{alt:``,onLoad:e=>{let t=M?1920:e.currentTarget.naturalWidth||1920,n=M?1080:e.currentTarget.naturalHeight||1080;nr({width:t,height:n})},ref:Zn,src:nt??void 0})}),k&&(0,I.jsx)(Ot,{onDoubleClick:()=>{Jn(null),$({overviewBannerHeight:220})},onPointerCancel:Ar.onPointerCancel,onPointerDown:Ar.onPointerDown,onPointerMove:Ar.onPointerMove,onPointerUp:Ar.onPointerUp,title:D(`drag_to_resize_double_click_to_reset`)})]}),(0,I.jsxs)(kt,{$offset:A?.overviewBanner?100:0,children:[k&&(0,I.jsxs)(At,{children:[(0,I.jsxs)(jt,{children:[(0,I.jsx)(Mt,{children:D(`banners`)}),A?.overviewBanner&&(0,I.jsxs)(V,{onClick:()=>fr(!0),title:D(`adjust_framing`),type:`button`,children:[(0,I.jsx)(x,{size:12}),D(`adjust_framing`)]})]}),(0,I.jsxs)(Nt,{children:[(0,I.jsx)(Lt,{children:(0,I.jsx)(Rt,{$active:!A?.overviewBanner,onClick:Or,title:D(`no_banner`),type:`button`,children:(0,I.jsxs)(Vt,{children:[(0,I.jsx)(r,{size:16}),(0,I.jsx)(`span`,{children:D(`no_banner`)})]})})}),Je.map(e=>(0,I.jsx)(Lt,{children:(0,I.jsx)(Rt,{$active:A?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:`${D(e.concept)} · ${D(e.preset)}`,type:`button`,children:(0,I.jsx)(St,{source:e.id,theme:a})})},e.id)),Ue.map(e=>(0,I.jsx)(Lt,{children:(0,I.jsxs)(Rt,{$active:A?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:D(e.name),type:`button`,children:[(0,I.jsx)(St,{poster:e.poster,source:e.id,theme:a}),(0,I.jsx)(Bt,{children:(0,I.jsx)(o,{size:11})})]})},e.id)),(A?.overviewBanners??[]).map(e=>(0,I.jsxs)(Lt,{children:[(0,I.jsx)(Rt,{$active:A?.overviewBanner===e||A?.overviewBanner===`url:${e}`,onClick:()=>void $({overviewBanner:Ae(e)?`url:${e}`:e}),title:e,type:`button`,children:(0,I.jsx)(St,{source:e,theme:a})}),(0,I.jsx)(zt,{onClick:()=>kr(e),title:D(`remove`),type:`button`,children:(0,I.jsx)(r,{size:10})})]},e)),(0,I.jsxs)(Xt,{onClick:()=>void Er(),title:D(`add_banner`),type:`button`,children:[(0,I.jsx)(s,{size:18}),(0,I.jsx)(`span`,{children:D(`add_banner`)})]})]}),(0,I.jsxs)(Pt,{children:[(0,I.jsx)(Ft,{onChange:e=>bt(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Dr()},placeholder:`https://…`,value:vt}),(0,I.jsx)(It,{disabled:!Ae(vt),onClick:()=>void Dr(),type:`button`,children:D(`add_url`)})]})]}),(0,I.jsx)(an,{ref:gr,$columns:wr,children:hr.map(e=>{let t=Q.indexOf(e.id),n=vn[e.id]??at();return(0,I.jsxs)(on,{children:[(0,I.jsxs)(sn,{children:[(0,I.jsxs)(cn,{children:[(0,I.jsxs)(On,{children:[k?(0,I.jsx)(kn,{onClick:()=>L(_r(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:D(`change_icon`),type:`button`,children:(0,I.jsx)(rt,{panel:e,size:15})}):(0,I.jsx)(rt,{panel:e,size:15}),_r(e.id)&&(0,I.jsx)(ve,{onPick:t=>Rr(e.id,t),value:e.icon})]}),k?(0,I.jsx)(dn,{defaultValue:e.title,onBlur:t=>Mr(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,I.jsx)(un,{children:D(e.title)})]}),(0,I.jsxs)(ln,{children:[!k&&e.kind===`recent`&&(0,I.jsx)(V,{onClick:()=>void le().then(re),title:D(`clear`),type:`button`,children:D(`clear`)}),!k&&e.kind===`frequent`&&(0,I.jsx)(V,{onClick:()=>void fe().then(()=>ue?.()),title:D(`clear_the_frequent_list`),type:`button`,children:D(`clear`)}),!k&&e.kind===`folder`&&(0,I.jsx)(V,{onClick:()=>v(e.path??h),title:D(`open_folder`),type:`button`,children:D(`open`)}),k&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(H,{$active:e.pinned,onClick:()=>Pr(e.id),title:e.pinned?D(`unpin_from_the_sidebar`):D(`pin_to_the_sidebar`),type:`button`,children:(0,I.jsx)(d,{size:12})}),(0,I.jsx)(H,{$active:e.view===`list`,onClick:()=>Nr(e.id,`list`),title:D(`list`),type:`button`,children:(0,I.jsx)(f,{size:13})}),(0,I.jsx)(H,{$active:e.view===`grid`,onClick:()=>Nr(e.id,`grid`),title:D(`grid`),type:`button`,children:(0,I.jsx)(p,{size:13})}),e.kind===`folder`&&(0,I.jsx)(Gn,{gridSize:n.gridSize,iconSize:n.iconSize,onChange:t=>Fr(e.id,t)}),(0,I.jsx)(H,{disabled:t===0,onClick:()=>jr(e.id,-1),title:D(`move_up`),type:`button`,children:(0,I.jsx)(ne,{size:12})}),(0,I.jsx)(H,{disabled:t===Q.length-1,onClick:()=>jr(e.id,1),title:D(`move_down`),type:`button`,children:(0,I.jsx)(ne,{size:12})}),(0,I.jsx)(H,{onClick:()=>Lr(e.id),title:D(`remove_panel`),type:`button`,children:(0,I.jsx)(r,{size:12})})]})]})]}),e.kind===`folder`?Yr(e):(0,I.jsx)(Dn,{children:Yr(e)})]},e.id)})})]}),dr&&nt&&(0,I.jsx)(Ct,{height:Qn,offset:rr,onCancel:()=>fr(!1),onSave:e=>{$({overviewBannerOffset:e}),fr(!1)},source:nt,video:$e}),En&&(0,I.jsx)(_e,{directory:h,extraItems:En.extraItems,menu:{x:En.x,y:En.y,paths:[En.target.path]},onClose:()=>Mn(null),onCopy:(e,t)=>void xt(e,t),onAddToTray:Me,onAddFavorite:Ne,onRemoveFavorite:Pe,favoritePaths:Ie,onExtractArchive:Re,onOpenAsArchive:ze,onAddToStartMenu:Be,onOpen:mr,onOpenFile:e=>we?we(e):void pe(e),platform:He,shortcuts:dt(),target:En.target}),Y&&(0,I.jsx)(yt,{items:ye(D,{path:Y.location,isDirectory:!0,local:!1,platform:He,onOpen:()=>v(Y.location,!1),onOpenInNewTab:()=>v(Y.location,!0)}),onClose:()=>Hn(null),x:Y.x,y:Y.y})]})}function Un({value:e,onChange:n,onCommit:i,onCancel:a,maxLength:o=120}){let s=ee();return(0,I.jsxs)(Mn,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,I.jsx)(`input`,{autoFocus:!0,maxLength:o,onChange:e=>n(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&i(),e.key===`Escape`&&a()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,I.jsx)(Y,{onClick:a,title:s(`cancel`),type:`button`,children:(0,I.jsx)(r,{size:11})}),(0,I.jsx)(Y,{$apply:!0,onClick:i,title:s(`rename_volume`),type:`button`,children:(0,I.jsx)(t,{size:12})})]})}function Wn({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:a}){let o=ee(),[s,c]=(0,F.useState)(null),[l,u]=(0,F.useState)(null),d=ge(),f=e=>i?(u(e),r?.([e]),!0):!1;if((0,F.useEffect)(()=>{se().then(c,()=>c([]))},[a]),!s)return(0,I.jsx)(X,{children:o(`reading`)});if(s.length===0)return(0,I.jsx)(X,{children:o(`folders_you_open_often_show_up_here`)});let p=e=>Oe(o,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,I.jsx)(yn,{children:s.map(e=>{let r=w(d,e.path);return(0,I.jsxs)(bn,{$plain:!1,$selected:l===e.path,onClick:n=>{f(e.path)||t(e.path,N(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,I.jsx)(W,{children:r&&d.useIcons?(0,I.jsx)(C,{place:r,size:18}):(0,I.jsx)(T,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,I.jsxs)(G,{children:[(0,I.jsx)(`strong`,{children:r?.name||e.name}),(0,I.jsx)(K,{children:p(e)})]})]},e.path)})}):(0,I.jsx)(xn,{children:s.map(e=>{let r=w(d,e.path);return(0,I.jsxs)(q,{$selected:l===e.path,onClick:n=>{f(e.path)||t(e.path,N(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&d.useIcons?(0,I.jsx)(C,{place:r,size:15}):(0,I.jsx)(T,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:r?.name||e.name}),(0,I.jsx)(K,{children:p(e)})]})]},e.path)})})}function Gn({iconSize:e,gridSize:t,onChange:n}){let i=ee(),[o,s]=(0,F.useState)(!1),c=(0,F.useRef)(null),l=at();return Xe(c,()=>s(!1),{enabled:o,escape:!0}),(0,I.jsxs)(fn,{ref:c,children:[(0,I.jsx)(pn,{$active:o,onClick:()=>s(e=>!e),title:i(`view`),type:`button`,children:(0,I.jsx)(a,{size:12})}),o&&(0,I.jsxs)(k,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,I.jsxs)(Ge,{children:[(0,I.jsxs)(D,{children:[(0,I.jsx)(h,{size:12}),i(`view`)]}),(0,I.jsx)(j,{onClick:()=>s(!1),title:i(`close`),type:`button`,children:(0,I.jsx)(r,{size:10})})]}),(0,I.jsx)(Ye,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,I.jsxs)(mn,{children:[(0,I.jsxs)(U,{children:[(0,I.jsxs)(hn,{children:[(0,I.jsx)(f,{size:11}),i(`list_icon_size`),(0,I.jsxs)(gn,{children:[e,`px`]})]}),(0,I.jsxs)(_n,{children:[(0,I.jsx)(Ve,{$fill:He(e,16,48),"aria-label":i(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,I.jsx)(vn,{"aria-label":i(`reset`),disabled:e===l.iconSize,onClick:()=>n({iconSize:l.iconSize}),title:i(`reset`),type:`button`,children:(0,I.jsx)(te,{size:11})})]})]}),(0,I.jsxs)(U,{children:[(0,I.jsxs)(hn,{children:[(0,I.jsx)(p,{size:11}),i(`grid_size`),(0,I.jsxs)(gn,{children:[t,`px`]})]}),(0,I.jsxs)(_n,{children:[(0,I.jsx)(Ve,{$fill:He(t,100,260),"aria-label":i(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,I.jsx)(vn,{"aria-label":i(`reset`),disabled:t===l.gridSize,onClick:()=>n({gridSize:l.gridSize}),title:i(`reset`),type:`button`,children:(0,I.jsx)(te,{size:11})})]})]})]})})]})]})}function Kn({path:e,mode:n,iconSize:r,gridSize:i,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:c,showCheckboxes:l,visibilityVersion:u}){let d=ee(),[f,p]=(0,F.useState)(null),[m,h]=(0,F.useState)(()=>new Set),_=(0,F.useRef)(null),v=ge();(0,F.useEffect)(()=>{e&&(p(null),ue(e).then(p,()=>p(null)))},[e,u]),(0,F.useEffect)(()=>{if(g.available)return me(`fs.changed`,t=>{typeof t?.path==`string`&&E(t.path,e)&&ue(e,!1,!1,0,void 0,void 0,!0).then(p,()=>void 0)})},[e]),(0,F.useEffect)(()=>h(new Set),[e]);let y=(0,F.useMemo)(()=>f?vt(f.entries,bt,e=>e):[],[f]),b=(0,F.useMemo)(()=>y.flatMap(e=>e.items.map(e=>e.fullPath)),[y]);if((0,F.useEffect)(()=>c?.([...m]),[m,c]),!f)return(0,I.jsx)(X,{children:d(`reading`)});let x=b.length>0&&m.size>=b.length,te=m.size>0&&!x,ne=Math.max(34,r+14),re=(e,t)=>{let n=e.ctrlKey||e.metaKey;h(r=>{if(e.shiftKey&&_.current!==null){let e=b.indexOf(_.current),i=b.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(b[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),_.current=t,e}return _.current=t,new Set([t])})},ie=e=>{_.current=e,h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},ae=(e,t)=>{h(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},oe=()=>{x?h(new Set):(_.current=b[0]??null,h(new Set(b)))},S=(e,t)=>{t.isDirectory?a(t.fullPath,N(e)):s?s(t.fullPath):pe(t.fullPath)},se=e=>{let t=he(e.name,e.isDirectory,null,d);if(!e.isDirectory)return d(`type_size`,{type:t,size:qe(e.size)});let n=f.counts[e.name];return n===void 0?t:d(`type_count_items`,{type:t,count:n})},ce=e=>{let n=w(v,e.fullPath),r=m.has(e.fullPath);return(0,I.jsxs)(ke,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:r,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>re(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>S(t,e),title:e.name,children:[l&&(0,I.jsx)(Tn,{$checked:r,onClick:t=>{t.stopPropagation(),ie(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(r?`deselect`:`select`),type:`button`,children:r&&(0,I.jsx)(t,{size:10})}),(0,I.jsx)(nt,{children:(0,I.jsx)(Pe,{children:n&&v.useIcons?(0,I.jsx)(C,{place:n,size:Be(i)}):(0,I.jsx)(T,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:Be(i)})})}),(0,I.jsxs)(En,{children:[(0,I.jsx)(ze,{children:n?.name||e.name}),(0,I.jsx)(Se,{children:se(e)})]})]},e.fullPath)},le=e=>{let n=w(v,e.fullPath),i=m.has(e.fullPath);return(0,I.jsxs)(q,{as:`div`,$height:ne,$selected:i,"data-path":e.fullPath,onClick:t=>re(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>S(t,e),title:e.name,children:[l&&(0,I.jsx)(A,{$checked:i,onClick:t=>{t.stopPropagation(),ie(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(i?`deselect`:`select`),type:`button`,children:i&&(0,I.jsx)(t,{size:10})}),n&&v.useIcons?(0,I.jsx)(C,{place:n,size:r}):(0,I.jsx)(T,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:r}),(0,I.jsxs)(J,{children:[(0,I.jsx)(`strong`,{children:n?.name||e.name}),(0,I.jsx)(K,{children:se(e)})]})]},e.fullPath)};return(0,I.jsx)(wn,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||h(new Set)},children:f.entries.length===0?(0,I.jsx)(X,{children:d(`this_folder_is_empty`)}):(0,I.jsxs)(I.Fragment,{children:[l&&(0,I.jsxs)(Ke,{children:[(0,I.jsx)(xe,{$checked:x,$partial:te,"aria-label":d(x?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),oe()},title:d(x?`select_none`:`select_all`),type:`button`,children:x?(0,I.jsx)(t,{size:10}):te?(0,I.jsx)(Ce,{}):null}),(0,I.jsx)(`span`,{children:d(x?`select_none`:`select_all`)})]}),y.map(e=>{let r=e.items.map(e=>e.fullPath),a=r.filter(e=>m.has(e)).length,o=r.length>0&&a===r.length;return(0,I.jsxs)(Ne,{children:[(0,I.jsxs)(Te,{children:[l&&(0,I.jsx)(xe,{$checked:o,$partial:a>0&&!o,"aria-label":d(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),ae(r,!o)},title:d(o?`select_none`:`select_all`),type:`button`,children:o?(0,I.jsx)(t,{size:10}):a>0?(0,I.jsx)(Ce,{}):null}),d(e.label),(0,I.jsx)(Ie,{children:e.items.length}),(0,I.jsx)(we,{})]}),n===`grid`?(0,I.jsx)(Re,{$size:i,children:e.items.map(ce)}):(0,I.jsx)(xn,{children:e.items.map(le)})]},e.id)})]})})}export{P as n,Hn as t};