import{$ as e,D as t,Et as n,F as r,H as i,Ot as a,Rt as o,St as s,_n as c,a as l,bn as u,bt as d,ct as f,et as p,gn as m,ht as h,ln as ee,pn as g,t as _,un as v,ut as y,vn as b,vt as x,wt as te,x as ne,xn as re}from"./panel-AAnf0LTj.js";import{B as ie,D as ae,F as oe,W as se,at as ce,f as le,h as ue,n as de,t as fe,v as pe,x as me}from"./files-B5YW2WAu.js";import{D as S,E as he,O as ge,R as _e,S as C,d as ve,v as w,w as ye}from"./main-BpZgila9.js";import{t as be}from"./textSearch-DBinxMzq.js";import{A as xe,B as Se,Bt as Ce,C as we,Ct as Te,D as Ee,Dt as De,E as Oe,F as ke,H as Ae,Ht as T,I as je,J as Me,Kt as Ne,L as Pe,O as Fe,Pt as Ie,R as Le,S as Re,St as ze,T as Be,Ut as Ve,V as He,Y as E,_ as D,c as Ue,ct as O,dt as We,f as k,g as Ge,h as A,it as j,k as Ke,l as qe,m as Je,p as Ye,rt as Xe,s as Ze,u as Qe,w as $e,wt as et,x as tt,z as nt}from"./scrollbars-BR8qbMB9.js";import{C as rt,D as it,E as at,F as ot,O as st,P as ct,S as lt,T as ut,V as dt,Z as M,f as ft,k as pt,o as mt,p as ht}from"./share-B0ArbYho.js";import{i as gt,o as _t,r as vt,t as yt}from"./grouping-CC4UXlKC.js";import{r as bt}from"./operations-DEauG_HD.js";var N=u({OverviewView:()=>Hn}),P=re(b(),1),F=v();function xt({source:e,poster:t,theme:n}){let r=Ie(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=ce(a,0,i?`.${i}`:``),s=t??qe(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,F.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,F.jsx)(`img`,{alt:``,src:s}):null}function St({source:e,video:t,height:n,offset:i,onCancel:a,onSave:o}){let s=ee(),c=(0,P.useRef)(null),l=(0,P.useRef)(!1),[u,d]=(0,P.useState)(null),[f,p]=(0,P.useState)(null),[m,h]=(0,P.useState)(0),g=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&p({width:i.width,height:i.height})},_=f&&u?Math.min(f.height,n*(f.width/u.width)):0,v=Math.max(0,(f?.height??0)-_);(0,P.useEffect)(()=>{f&&u&&!l.current&&(l.current=!0,h(Math.min(v,Math.max(0,i*v))))},[f,u,v,i]),(0,P.useEffect)(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,P.useEffect)(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let y=tt({axis:`y`,min:0,max:v,value:m,onChange:h});return(0,F.jsx)(Vt,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,F.jsxs)(Ht,{children:[(0,F.jsxs)(Ut,{children:[(0,F.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,F.jsx)(Jt,{onClick:a,title:s(`cancel`),type:`button`,children:(0,F.jsx)(r,{size:12})})]}),(0,F.jsx)(Wt,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,F.jsxs)(R,{children:[t?(0,F.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,F.jsx)(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{c.current=e},src:e}),_>0&&(0,F.jsx)(z,{onPointerCancel:y.onPointerCancel,onPointerDown:y.onPointerDown,onPointerMove:y.onPointerMove,onPointerUp:y.onPointerUp,style:{height:_,top:m},children:(0,F.jsx)(Gt,{})})]}),(0,F.jsxs)(Kt,{children:[(0,F.jsx)(qt,{onClick:a,type:`button`,children:s(`cancel`)}),(0,F.jsx)(qt,{$primary:!0,onClick:()=>o(v>0?m/v:i),type:`button`,children:s(`save`)})]})]})})}var I=150,Ct=120,L=200,wt=c.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: ${({$flush:e})=>e?`0 26px 34px`:`14px 26px 34px`};
`,Tt=c.div`
    position: relative;
    margin: 0 -26px 0;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,Et=c.div`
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
`,Dt=c.div`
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
`,Ot=c.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,kt=c.section`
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
`,At=c.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,jt=c.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,Mt=c.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,Nt=c.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Pt=c.input`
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
`,Ft=c.button`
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
`,It=c.div`
    position: relative;
    width: 132px;
    height: 72px;
`,Lt=c.button`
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
`,Rt=c.button`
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
`,zt=c.span`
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
`,Bt=c.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,Vt=c.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,Ht=c.div`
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
`,Ut=c.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,Wt=c.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,R=c.div`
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
`,z=c.div`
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
`,Gt=c.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,Kt=c.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,qt=c.button`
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
`,Jt=c.button`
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
`,Yt=c.button`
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
`,Xt=68,Zt=c.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?m`
            position: absolute;
            z-index: 10;
            top: ${Xt}px;
            right: 18px;
            padding: 4px;
            ${l}
        `:`padding-bottom: 14px;`}
`,Qt=c.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,$t=c.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,B=c.button`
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
`,en=c.div`
    position: relative;
    display: inline-flex;
`,tn=c.div`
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
`,nn=c.button`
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
`,rn=c.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,an=c.section`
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
`,on=c.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,sn=c.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,cn=c.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,ln=c.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,un=c.input`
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
`,V=c.button`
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
`,dn=c.div`
    position: relative;
    display: inline-flex;
`,fn=c(D)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,pn=c.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${_}
`,H=c.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,mn=c.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,hn=c.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,gn=c.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,_n=c.button`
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
`,vn=c.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,yn=c.div`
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
`,U=c.span`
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
`,W=c.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,G=c.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,bn=c.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,K=c.button`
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
`,q=c.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,xn=c.button`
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
`,Sn=c(O)`
    flex-shrink: 0;
`,Cn=c(we)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,wn=c(xe)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Tn=c(je)`
    user-select: none;
`,En=c.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,Dn=c.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,On=c.button`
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
`,kn=c.button`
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
`,An=c.button`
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
`,jn=c.span`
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
`,Mn=c.button`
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
`,Nn=c(j)`
    margin-bottom: 12px;
`,J=c.p`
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
`,Bn=c(Xe)`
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
`;function Hn({theme:a,places:c,drives:l,recent:u,recentLimit:m,homePath:h,historyVersion:_,onOpen:v,onPlacesChanged:b,onRecentCleared:re,onLayoutChanged:le,onHistoryChanged:ue,onDrivesChanged:he,visibilityVersion:_e=0,find:xe,onSearchMatches:Se,readOnly:we=!1,onPick:Ee,selectCards:Oe=!1,onSelectionChange:ke,onAddToTray:Ae,onAddFavorite:je,onRemoveFavorite:Me,favoritePaths:Pe,onExtractArchive:Fe,onOpenAsArchive:Le,onAddToStartMenu:Re,settingsVersion:Be=0,platform:He}){let E=ee(),D=ge(),[O,We]=(0,P.useState)(!1),[k,Ge]=(0,P.useState)(null),A=k?.overviewBanner??null,j=A?.startsWith(`builtin:`)??!1,Ke=A?.startsWith(`url:`)?A.slice(4):Ie(A)?A:null,Je=j||Ke?``:A??``,Ye=j?``:Ke?Ke.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:Je.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,Xe=j?Qe(A):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(Ye),$e=ce(Je.length>0?Je:null,0,Ye?`.${Ye}`:``),nt=A?qe(A,a)??Ke??$e:null,[vt,yt]=(0,P.useState)(``),[N,I]=(0,P.useState)(null),[Vt,Ht]=(0,P.useState)(!1),[Ut,Wt]=(0,P.useState)(null),[R,z]=(0,P.useState)(null),[Gt,Kt]=(0,P.useState)(null),[qt,Jt]=(0,P.useState)([]),[Xt,dn]=(0,P.useState)(null),[fn,pn]=(0,P.useState)(``),[H,mn]=(0,P.useState)(null),[hn,gn]=(0,P.useState)(null),[_n,Cn]=(0,P.useState)(st),wn=_t(`overview`),[Tn,jn]=(0,P.useState)(null),[Mn,Hn]=(0,P.useState)(null),qn=(0,P.useRef)(null),Jn=(0,P.useRef)(null),Yn=(0,P.useRef)(null),Xn=Mn??k?.overviewBannerHeight??oe().overviewBannerHeight,[Zn,Qn]=(0,P.useState)(0),[$n,er]=(0,P.useState)(null),tr=Math.min(1,Math.max(0,k?.overviewBannerOffset??oe().overviewBannerOffset)),nr=Xn+L,rr=$n&&Zn>0?$n.height*(Zn/$n.width):nr,ir=rr>0&&rr<nr+240?(nr+240)/rr:1,ar=Math.max(1,Math.round(Zn*ir)),or=Math.max(0,rr*ir-nr),sr=Math.min(Ct,or/2,Math.max(20,Xn*.42)),cr=sr+tr*Math.max(0,or-sr*2),[lr,ur]=(0,P.useState)(!1),Y=(e,t=!1)=>Oe?(mn(e),gn({path:e,isDirectory:t}),ke?.([e]),!0):!1,X=(e,t,n)=>{e.preventDefault(),e.stopPropagation(),mn(t),gn({path:t,isDirectory:n}),jn({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n}})};(0,P.useEffect)(()=>(gt(`overview`,hn?(e,t)=>jn({x:e,y:t,target:hn}):null),()=>gt(`overview`,null)),[hn]);let dr=(e,t)=>v(e,t);(0,P.useEffect)(()=>{ie().then(Ge,()=>Ge(null))},[Be]),(0,P.useEffect)(()=>{pt(_n)},[_n]),(0,P.useEffect)(()=>{if(g.available)return ht().then(Jt,()=>void 0),g.on(e=>{e.type===`share.peers`&&mt().then(Jt,()=>void 0)})},[]),(0,P.useEffect)(()=>{let e=qn.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,P.useEffect)(()=>{if(j&&!Xe){er({width:1920,height:1080});return}er(null);let e=Yn.current;e?.complete&&e.naturalWidth>0&&er({width:e.naturalWidth,height:e.naturalHeight})},[A,j,Xe]),(0,P.useEffect)(()=>{let e=Jn.current;if(!e)return;let t=()=>Qn(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[k?.overviewBanner]),(0,P.useEffect)(()=>{if(!N)return;let e=()=>I(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||I(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[N]),(0,P.useEffect)(()=>{if(!Vt)return;let e=()=>Ht(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[Vt]);let Z=ut(k,h),Q=Z.map(e=>e.id),fr=(0,P.useRef)(null),pr=e=>N?.kind===`panel`&&N.id===e,mr=e=>N?.kind===`place`&&N.id===e;(0,P.useEffect)(()=>{if(!g.available)return;let e=Z.filter(e=>e.kind===`folder`).map(e=>e.path??h).filter(e=>e.length>0);return g.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>g.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),h]),be(fr,xe??null,`section`,Se??(()=>void 0),[u.length,c.length,l.length,_e]);let hr=async(e,t)=>{let n={...k?.placeIcons};t?n[e]=t:delete n[e],I(null),await $({placeIcons:n}),b(await pe())},gr=async(e,t)=>{let n={...k?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],z(null),await $({placeNames:n}),b(await pe())},_r=e=>{Kt(null),Wt({drive:e,label:e.label||`Local Disk`})},vr=async()=>{if(!Ut)return;let{drive:e,label:t}=Ut;Wt(null);let n=await ae(e.name,t.trim());n.ok?(Kt(null),he?.()):Kt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},yr=He===`windows`,br=k?.overviewColumns??oe().overviewColumns,$=async e=>{if(!k)return;let t={...k,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};Ge(await se(t)),le?.()},xr=async()=>{await $({overviewPanels:[...lt],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),b(await pe()),We(!1),Cn({})},Sr=async()=>{let e=await ct([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=k?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},Cr=async()=>{let e=vt.trim();if(!k||!Ie(e))return;let t=k.overviewBanners??[];yt(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},wr=()=>void $({overviewBanner:null}),Tr=e=>void $({overviewBanners:(k?.overviewBanners??[]).filter(t=>t!==e),...k?.overviewBanner===e||k?.overviewBanner===`url:${e}`?{overviewBanner:null}:{}}),Er=tt({axis:`y`,min:120,max:900,value:Xn,onChange:Hn,onCommit:e=>void $({overviewBannerHeight:e})}),Dr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Or=(e,t)=>{let n={...k?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},kr=(e,t)=>void $({overviewViews:{...k?.overviewViews,[e]:t}}),Ar=e=>{let t=k?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},jr=(e,t)=>Cn(n=>({...n,[e]:{...n[e]??at(),...t}})),Mr=e=>{Cn(t=>{let n={...t};return delete n[e],n})},Nr=e=>{I(null);let t=t=>{let n={...t};return delete n[e],n},n=k?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(k?.overviewTitles),overviewViews:t(k?.overviewViews),overviewIcons:t(k?.overviewIcons),panelPlaces:t(k?.panelPlaces)}),Mr(e)},Pr=(e,t)=>{let n={...k?.overviewIcons};t?n[e]=t:delete n[e],I(null),$({overviewIcons:n})},Fr=async e=>{if(!k)return;if(e===`folder`){let e=await ot(h||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},Ir=async e=>{let t=await ot();if(!t)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...c.map(e=>e.path),t])]}),b(await pe());return}let n=e.places??[];n.some(e=>T(e,t))||await $({panelPlaces:{...k?.panelPlaces,[e.id]:[...n,t]}})},Lr=async(e,t)=>{I(null),e.id===`quick`?(await $({quickAccess:c.filter(e=>!T(e.path,t)).map(e=>e.path)}),b(await pe())):await $({panelPlaces:{...k?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!T(e,t))}})},Rr=async(e,t,n)=>{if(T(t,n))return;let r=e.id===`quick`?c.map(e=>e.path):e.places??[],i=r.findIndex(e=>T(e,t)),a=r.findIndex(e=>T(e,n));if(i<0||a<0)return;let o=[...r],[s]=o.splice(i,1);o.splice(a,0,s),e.id===`quick`?(await $({quickAccess:o}),b(await pe())):await $({panelPlaces:{...k?.panelPlaces,[e.id]:o}})},zr=(e,t)=>({draggable:O,onDragOver:e=>{O&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{O&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{O&&(n.preventDefault(),Rr(e,n.dataTransfer.getData(`text/plain`),t))}}),Br=e=>{if(u.length===0)return(0,F.jsx)(J,{children:E(`files_and_folders_you_open_show_up_here`)});let t=u.slice(0,m);return e.view===`grid`?(0,F.jsx)(vn,{children:t.map(e=>{let t=S(D,e.path);return(0,F.jsxs)(yn,{$plain:!1,$selected:H===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?v(e.path,M(t)):me(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,children:[(0,F.jsx)(U,{children:t&&D.useIcons?(0,F.jsx)(C,{place:t,size:18}):(0,F.jsx)(w,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:t?.name||e.name}),(0,F.jsx)(G,{children:e.path})]})]},e.path)})}):(0,F.jsx)(bn,{children:t.map(e=>{let t=S(D,e.path);return(0,F.jsxs)(K,{$selected:H===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?v(e.path,M(t)):me(e.path))},onDoubleClick:()=>v(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&D.useIcons?(0,F.jsx)(C,{place:t,size:15}):(0,F.jsx)(w,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:t?.name||e.name}),(0,F.jsx)(G,{children:e.path})]})]},e.path)})})},Vr=e=>{let t=k?.favorites??[],n=async e=>{await $({favorites:t.filter(t=>t.path!==e)})},i=async(e,n)=>{e&&!t.some(t=>T(t.path,e))&&await $({favorites:[...t,{path:e,name:ze(e)||e,isDirectory:n}]})},a=(e,t,n)=>{O||Y(t,n)||(n?v(t,M(e)):me(t))},o=O?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(xn,{$row:e.view===`list`,onClick:()=>void ct().then(e=>i(e,!1)),title:E(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,F.jsx)(s,{size:15}):(0,F.jsx)(U,{children:(0,F.jsx)(s,{size:15})}),e.view===`list`?(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:E(`add_file`)}),(0,F.jsx)(G,{children:E(`pin_any_file_here`)})]}):(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:E(`add_file`)}),(0,F.jsx)(G,{children:E(`pin_any_file_here`)})]})]}),(0,F.jsxs)(xn,{$row:e.view===`list`,onClick:()=>void ot().then(e=>i(e,!0)),title:E(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,F.jsx)(s,{size:15}):(0,F.jsx)(U,{children:(0,F.jsx)(s,{size:15})}),e.view===`list`?(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:E(`add_folder`)}),(0,F.jsx)(G,{children:E(`pin_any_folder_here`)})]}):(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:E(`add_folder`)}),(0,F.jsx)(G,{children:E(`pin_any_folder_here`)})]})]})]}):null;return t.length===0&&!O?(0,F.jsx)(J,{children:E(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,F.jsxs)(vn,{children:[t.map(e=>{let t=S(D,e.path);return(0,F.jsxs)(yn,{$plain:O,$selected:H===e.path,onClick:t=>a(t,e.path,e.isDirectory),onDoubleClick:()=>!O&&v(e.path,!1),onContextMenu:t=>!O&&X(t,e.path,e.isDirectory),title:e.path,children:[O&&(0,F.jsx)(kn,{onClick:t=>{t.stopPropagation(),n(e.path)},title:E(`remove_from_favorites`),type:`button`,children:(0,F.jsx)(r,{size:11})}),(0,F.jsx)(U,{children:t&&D.useIcons?(0,F.jsx)(C,{place:t,size:18}):(0,F.jsx)(w,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:t?.name||e.name}),(0,F.jsx)(G,{children:e.path})]})]},e.path)}),o]}):(0,F.jsxs)(bn,{children:[t.map(e=>{let t=S(D,e.path);return(0,F.jsxs)(K,{$selected:H===e.path,onClick:t=>a(t,e.path,e.isDirectory),onDoubleClick:()=>!O&&v(e.path,!1),onContextMenu:t=>!O&&X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&D.useIcons?(0,F.jsx)(C,{place:t,size:15}):(0,F.jsx)(w,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:t?.name||e.name}),(0,F.jsx)(G,{children:e.path})]}),O&&(0,F.jsx)(kn,{$inline:!0,onClick:t=>{t.stopPropagation(),n(e.path)},title:E(`remove_from_favorites`),type:`button`,children:(0,F.jsx)(r,{size:11})})]},e.path)}),o]})},Hr=e=>{if(l.length===0)return(0,F.jsx)(J,{children:E(`no_drives_are_available`)});let t=l.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=Ut?.drive.name===t.name,a=r?(0,F.jsx)(Un,{maxLength:32,onCancel:()=>Wt(null),onChange:e=>Wt({...Ut,label:e}),onCommit:()=>void vr(),value:Ut?.label??``}):(0,F.jsx)(F.Fragment,{children:et(t)}),o=!r&&O&&yr&&(0,F.jsx)(An,{onClick:e=>{e.stopPropagation(),_r(t)},title:E(`rename_volume`),type:`button`,children:(0,F.jsx)(x,{size:11})}),s=(0,F.jsx)(G,{children:E(`free_free_of_total`,{free:De(t.freeSpace),total:De(t.totalSize)})});return e.view===`grid`?(0,F.jsxs)(yn,{$plain:!1,$selected:H===t.name,onClick:e=>{!r&&Y(t.name,!0)||r||v(t.name,M(e))},onDoubleClick:()=>!r&&v(t.name,!1),onContextMenu:e=>!r&&X(e,t.name,!0),title:t.name,children:[(0,F.jsx)(U,{children:(0,F.jsx)(i,{size:18})}),(0,F.jsxs)(W,{children:[(0,F.jsxs)(`strong`,{children:[a,r&&Te(t),o]}),s]})]},t.name):(0,F.jsxs)(K,{as:r?`div`:`button`,$selected:H===t.name,onClick:r?void 0:e=>{Y(t.name,!0)||v(t.name,M(e))},onDoubleClick:r?void 0:()=>v(t.name,!1),onContextMenu:r?void 0:e=>X(e,t.name,!0),title:t.name,type:r?void 0:`button`,children:[(0,F.jsx)(i,{size:18}),(0,F.jsxs)(q,{children:[(0,F.jsxs)(`strong`,{children:[a,r&&Te(t),o]}),s]}),(0,F.jsx)(Sn,{height:5,radius:3,ratio:n,tone:Ve(n),width:`100px`})]},t.name)});return e.view===`grid`?(0,F.jsx)(vn,{children:t}):(0,F.jsx)(bn,{children:t})},Ur=()=>{let t=async e=>{dn(e.id);try{await ft(e.host,e.port)}finally{dn(null)}},r=async()=>{let e=fn.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){dn(`manual`);try{await ft(n,r)}finally{dn(null)}}};return(0,F.jsxs)(Pn,{children:[(0,F.jsxs)(Fn,{children:[(0,F.jsx)(In,{onChange:e=>pn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&r()},placeholder:E(`address_e_g_192_168_1_20_45701`),value:fn}),(0,F.jsx)(Vn,{disabled:Xt!==null||!fn.includes(`:`),onClick:()=>void r(),type:`button`,children:E(Xt===`manual`?`pairing`:`pair_by_address`)})]}),qt.length===0&&(0,F.jsx)(J,{children:E(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),qt.map(r=>(0,F.jsxs)(Ln,{children:[(0,F.jsxs)(Rn,{children:[(0,F.jsx)(n,{size:14}),(0,F.jsx)(zn,{title:r.host,children:r.name}),(0,F.jsx)(Bn,{$online:r.online,filled:!0,padding:`1px 7px`,size:9.5,children:r.paired?r.online?E(`paired`):E(`offline`):E(`not_paired`)}),!r.paired&&r.online&&(0,F.jsx)(Vn,{disabled:Xt===r.id,onClick:()=>void t(r),type:`button`,children:Xt===r.id?E(`pairing`):E(`pair`)})]}),r.paired&&r.shares.length===0&&(0,F.jsx)(G,{children:E(`no_folders_are_shared_with_the_app_on_this_device`)}),r.shares.map(t=>(0,F.jsxs)(K,{onClick:e=>v(Ne(r.id,t.id),M(e)),title:`${r.name} · ${t.name}`,type:`button`,children:[(0,F.jsx)(n,{size:14}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:t.name}),(0,F.jsx)(G,{children:r.name})]}),(0,F.jsx)(e,{size:12})]},t.id))]},r.id))]})},Wr=e=>{switch(e.kind){case`share`:return Ur();case`favorites`:return Vr(e);case`quick`:{let t=it(e,c,k);return!O&&t.length===0?(0,F.jsx)(J,{children:E(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,F.jsxs)(vn,{children:[t.map(t=>(0,F.jsxs)(yn,{$plain:O,$selected:H===t.path,...zr(e,t.path),onClick:e=>{!O&&!Y(t.path,!0)&&v(t.path,M(e))},onDoubleClick:()=>!O&&v(t.path,!1),onContextMenu:e=>!O&&X(e,t.path,!0),title:t.path,children:[O&&(0,F.jsx)(kn,{onClick:n=>{n.stopPropagation(),Lr(e,t.path)},title:E(`remove_from_quick_access`),type:`button`,children:(0,F.jsx)(r,{size:11})}),(0,F.jsxs)(Dn,{children:[O?(0,F.jsx)(On,{onClick:e=>{e.stopPropagation(),I(mr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:E(`change_icon`),type:`button`,children:(0,F.jsx)(U,{children:(0,F.jsx)(C,{place:t})})}):(0,F.jsx)(U,{children:(0,F.jsx)(C,{place:t})}),mr(t.path)&&(0,F.jsx)(ve,{onPick:e=>void hr(t.path,e),value:k?.placeIcons?.[t.path]??t.icon})]}),(0,F.jsxs)(W,{children:[R?.path===t.path?(0,F.jsx)(`strong`,{children:(0,F.jsx)(Un,{onCancel:()=>z(null),onChange:e=>z({path:t.path,name:e}),onCommit:()=>void gr(t.path,R?.name??``),value:R?.name??``})}):(0,F.jsxs)(`strong`,{children:[t.name,O&&(0,F.jsx)(An,{onClick:e=>{e.stopPropagation(),I(null),z({path:t.path,name:t.name})},title:E(`rename_folder`),type:`button`,children:(0,F.jsx)(x,{size:11})})]}),(0,F.jsx)(G,{children:t.path})]})]},t.path)),O&&(0,F.jsxs)(xn,{onClick:()=>void Ir(e),title:E(`pin_a_folder_here`),type:`button`,children:[(0,F.jsx)(U,{children:(0,F.jsx)(s,{size:15})}),(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:E(`add_folder`)}),(0,F.jsx)(G,{children:E(`pin_a_directory_here`)})]})]})]}):(0,F.jsxs)(bn,{children:[t.map(t=>(0,F.jsxs)(K,{$selected:H===t.path,...zr(e,t.path),onClick:e=>{!O&&!Y(t.path,!0)&&v(t.path,M(e))},onDoubleClick:()=>!O&&v(t.path,!1),onContextMenu:e=>!O&&X(e,t.path,!0),title:t.path,type:`button`,children:[(0,F.jsxs)(Dn,{children:[O?(0,F.jsx)(On,{onClick:e=>{e.stopPropagation(),I(mr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:E(`change_icon`),type:`button`,children:(0,F.jsx)(C,{place:t,size:15})}):(0,F.jsx)(C,{place:t,size:15}),mr(t.path)&&(0,F.jsx)(ve,{onPick:e=>void hr(t.path,e),value:k?.placeIcons?.[t.path]??t.icon})]}),(0,F.jsxs)(q,{children:[R?.path===t.path?(0,F.jsx)(`strong`,{children:(0,F.jsx)(Un,{onCancel:()=>z(null),onChange:e=>z({path:t.path,name:e}),onCommit:()=>void gr(t.path,R?.name??``),value:R?.name??``})}):(0,F.jsxs)(`strong`,{children:[t.name,O&&(0,F.jsx)(An,{onClick:e=>{e.stopPropagation(),I(null),z({path:t.path,name:t.name})},title:E(`rename_folder`),type:`button`,children:(0,F.jsx)(x,{size:11})})]}),(0,F.jsx)(G,{children:t.path})]}),O&&(0,F.jsx)(kn,{$inline:!0,onClick:n=>{n.stopPropagation(),Lr(e,t.path)},title:E(`remove_from_quick_access`),type:`button`,children:(0,F.jsx)(r,{size:11})})]},t.path)),O&&(0,F.jsxs)(xn,{$row:!0,onClick:()=>void Ir(e),title:E(`pin_a_folder_here`),type:`button`,children:[(0,F.jsx)(s,{size:15}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:E(`add_folder`)}),(0,F.jsx)(G,{children:E(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,F.jsx)(Wn,{mode:e.view,onContextMenu:X,onOpen:v,onSelectionChange:ke,selectCards:Oe,version:_});case`recent`:return Br(e);case`drives`:return Hr(e);default:{let t=_n[e.id]??at();return(0,F.jsx)(Kn,{gridSize:t.gridSize,iconSize:t.iconSize,mode:e.view,onContextMenu:X,onOpen:v,onPick:Ee,onSelectionChange:ke,path:e.path??h,showCheckboxes:k?.showCheckboxes??oe().showCheckboxes,visibilityVersion:_e})}}};return(0,F.jsxs)(wt,{$flush:!!k?.overviewBanner,ref:qn,children:[!we&&(0,F.jsxs)(Zt,{$overlay:!!k?.overviewBanner,children:[(0,F.jsx)(Qt,{role:`group`,title:E(`columns`),children:[1,2,3,4,5].map(e=>(0,F.jsx)($t,{$active:br===e,onClick:()=>void $({overviewColumns:e}),title:Ce(E,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),O&&(0,F.jsxs)(en,{children:[(0,F.jsxs)(B,{onClick:()=>Ht(e=>!e),onPointerDown:e=>e.stopPropagation(),title:E(`add_a_panel`),type:`button`,children:[(0,F.jsx)(s,{size:12}),E(`add_panel`)]}),Vt&&(0,F.jsx)(tn,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,F.jsx)(nn,{onClick:()=>{Ht(!1),Fr(e)},type:`button`,children:E(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),O&&(0,F.jsxs)(B,{onClick:()=>void xr(),title:E(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,F.jsx)(te,{size:12}),E(`restore_default_panels`)]}),wn.available&&(0,F.jsx)(V,{onClick:e=>wn.open(e.clientX,e.clientY),title:E(`selection_menu`),type:`button`,children:(0,F.jsx)(y,{size:14})}),(0,F.jsxs)(B,{onClick:()=>{We(e=>!e),Ht(!1),I(null),z(null),Wt(null)},title:E(O?`done`:`edit`),type:`button`,children:[O?(0,F.jsx)(t,{size:13}):(0,F.jsx)(x,{size:13}),E(O?`done`:`edit`)]})]}),Gt&&(0,F.jsx)(Nn,{children:Gt}),k?.overviewBanner&&(0,F.jsxs)(Tt,{ref:Jn,style:{height:`${Xn}px`,"--banner-image-width":`${ar}px`,"--banner-image-shift":`${cr}px`,"--banner-travel":`${sr}px`,"--banner-overlap":`0px`},children:[(0,F.jsx)(Et,{children:Xe?(0,F.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&er({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:nt??void 0}):(0,F.jsx)(`img`,{alt:``,onLoad:e=>{let t=j?1920:e.currentTarget.naturalWidth||1920,n=j?1080:e.currentTarget.naturalHeight||1080;er({width:t,height:n})},ref:Yn,src:nt??void 0})}),O&&(0,F.jsx)(Dt,{onDoubleClick:()=>{Hn(null),$({overviewBannerHeight:220})},onPointerCancel:Er.onPointerCancel,onPointerDown:Er.onPointerDown,onPointerMove:Er.onPointerMove,onPointerUp:Er.onPointerUp,title:E(`drag_to_resize_double_click_to_reset`)})]}),(0,F.jsxs)(Ot,{$offset:k?.overviewBanner?100:0,children:[O&&(0,F.jsxs)(kt,{children:[(0,F.jsxs)(At,{children:[(0,F.jsx)(jt,{children:E(`banners`)}),k?.overviewBanner&&(0,F.jsxs)(B,{onClick:()=>ur(!0),title:E(`adjust_framing`),type:`button`,children:[(0,F.jsx)(x,{size:12}),E(`adjust_framing`)]})]}),(0,F.jsxs)(Mt,{children:[(0,F.jsx)(It,{children:(0,F.jsx)(Lt,{$active:!k?.overviewBanner,onClick:wr,title:E(`no_banner`),type:`button`,children:(0,F.jsxs)(Bt,{children:[(0,F.jsx)(r,{size:16}),(0,F.jsx)(`span`,{children:E(`no_banner`)})]})})}),Ue.map(e=>(0,F.jsx)(It,{children:(0,F.jsx)(Lt,{$active:k?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:`${E(e.concept)} · ${E(e.preset)}`,type:`button`,children:(0,F.jsx)(xt,{source:e.id,theme:a})})},e.id)),Ze.map(e=>(0,F.jsx)(It,{children:(0,F.jsxs)(Lt,{$active:k?.overviewBanner===e.id,onClick:()=>void $({overviewBanner:e.id}),title:E(e.name),type:`button`,children:[(0,F.jsx)(xt,{poster:e.poster,source:e.id,theme:a}),(0,F.jsx)(zt,{children:(0,F.jsx)(o,{size:11})})]})},e.id)),(k?.overviewBanners??[]).map(e=>(0,F.jsxs)(It,{children:[(0,F.jsx)(Lt,{$active:k?.overviewBanner===e||k?.overviewBanner===`url:${e}`,onClick:()=>void $({overviewBanner:Ie(e)?`url:${e}`:e}),title:e,type:`button`,children:(0,F.jsx)(xt,{source:e,theme:a})}),(0,F.jsx)(Rt,{onClick:()=>Tr(e),title:E(`remove`),type:`button`,children:(0,F.jsx)(r,{size:10})})]},e)),(0,F.jsxs)(Yt,{onClick:()=>void Sr(),title:E(`add_banner`),type:`button`,children:[(0,F.jsx)(s,{size:18}),(0,F.jsx)(`span`,{children:E(`add_banner`)})]})]}),(0,F.jsxs)(Nt,{children:[(0,F.jsx)(Pt,{onChange:e=>yt(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Cr()},placeholder:`https://…`,value:vt}),(0,F.jsx)(Ft,{disabled:!Ie(vt),onClick:()=>void Cr(),type:`button`,children:E(`add_url`)})]})]}),(0,F.jsx)(rn,{ref:fr,$columns:br,children:Z.map(e=>{let t=Q.indexOf(e.id),n=_n[e.id]??at();return(0,F.jsxs)(an,{children:[(0,F.jsxs)(on,{children:[(0,F.jsxs)(sn,{children:[(0,F.jsxs)(Dn,{children:[O?(0,F.jsx)(On,{onClick:()=>I(pr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:E(`change_icon`),type:`button`,children:(0,F.jsx)(rt,{panel:e,size:15})}):(0,F.jsx)(rt,{panel:e,size:15}),pr(e.id)&&(0,F.jsx)(ve,{onPick:t=>Pr(e.id,t),value:e.icon})]}),O?(0,F.jsx)(un,{defaultValue:e.title,onBlur:t=>Or(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,F.jsx)(ln,{children:E(e.title)})]}),(0,F.jsxs)(cn,{children:[!O&&e.kind===`recent`&&(0,F.jsx)(B,{onClick:()=>void de().then(re),title:E(`clear`),type:`button`,children:E(`clear`)}),!O&&e.kind===`frequent`&&(0,F.jsx)(B,{onClick:()=>void fe().then(()=>ue?.()),title:E(`clear_the_frequent_list`),type:`button`,children:E(`clear`)}),!O&&e.kind===`folder`&&(0,F.jsx)(B,{onClick:()=>v(e.path??h),title:E(`open_folder`),type:`button`,children:E(`open`)}),O&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(V,{$active:e.pinned,onClick:()=>Ar(e.id),title:e.pinned?E(`unpin_from_the_sidebar`):E(`pin_to_the_sidebar`),type:`button`,children:(0,F.jsx)(d,{size:12})}),(0,F.jsx)(V,{$active:e.view===`list`,onClick:()=>kr(e.id,`list`),title:E(`list`),type:`button`,children:(0,F.jsx)(f,{size:13})}),(0,F.jsx)(V,{$active:e.view===`grid`,onClick:()=>kr(e.id,`grid`),title:E(`grid`),type:`button`,children:(0,F.jsx)(p,{size:13})}),e.kind===`folder`&&(0,F.jsx)(Gn,{gridSize:n.gridSize,iconSize:n.iconSize,onChange:t=>jr(e.id,t)}),(0,F.jsx)(V,{disabled:t===0,onClick:()=>Dr(e.id,-1),title:E(`move_up`),type:`button`,children:(0,F.jsx)(ne,{size:12})}),(0,F.jsx)(V,{disabled:t===Q.length-1,onClick:()=>Dr(e.id,1),title:E(`move_down`),type:`button`,children:(0,F.jsx)(ne,{size:12})}),(0,F.jsx)(V,{onClick:()=>Nr(e.id),title:E(`remove_panel`),type:`button`,children:(0,F.jsx)(r,{size:12})})]})]})]}),e.kind===`folder`?Wr(e):(0,F.jsx)(En,{children:Wr(e)})]},e.id)})})]}),lr&&nt&&(0,F.jsx)(St,{height:Xn,offset:tr,onCancel:()=>ur(!1),onSave:e=>{$({overviewBannerOffset:e}),ur(!1)},source:nt,video:Xe}),Tn&&(0,F.jsx)(ye,{directory:h,menu:{x:Tn.x,y:Tn.y,paths:[Tn.target.path]},onClose:()=>jn(null),onCopy:(e,t)=>void bt(e,t),onAddToTray:Ae,onAddFavorite:je,onRemoveFavorite:Me,favoritePaths:Pe,onExtractArchive:Fe,onOpenAsArchive:Le,onAddToStartMenu:Re,onOpen:dr,onOpenFile:e=>Ee?Ee(e):void me(e),shortcuts:dt(),target:Tn.target})]})}function Un({value:e,onChange:n,onCommit:i,onCancel:a,maxLength:o=120}){let s=ee();return(0,F.jsxs)(jn,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,F.jsx)(`input`,{autoFocus:!0,maxLength:o,onChange:e=>n(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&i(),e.key===`Escape`&&a()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,F.jsx)(Mn,{onClick:a,title:s(`cancel`),type:`button`,children:(0,F.jsx)(r,{size:11})}),(0,F.jsx)(Mn,{$apply:!0,onClick:i,title:s(`rename_volume`),type:`button`,children:(0,F.jsx)(t,{size:12})})]})}function Wn({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:a}){let o=ee(),[s,c]=(0,P.useState)(null),[l,u]=(0,P.useState)(null),d=ge(),f=e=>i?(u(e),r?.([e]),!0):!1;if((0,P.useEffect)(()=>{ue().then(c,()=>c([]))},[a]),!s)return(0,F.jsx)(J,{children:o(`reading`)});if(s.length===0)return(0,F.jsx)(J,{children:o(`folders_you_open_often_show_up_here`)});let p=e=>Ce(o,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,F.jsx)(vn,{children:s.map(e=>{let r=S(d,e.path);return(0,F.jsxs)(yn,{$plain:!1,$selected:l===e.path,onClick:n=>{f(e.path)||t(e.path,M(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,F.jsx)(U,{children:r&&d.useIcons?(0,F.jsx)(C,{place:r,size:18}):(0,F.jsx)(w,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,F.jsxs)(W,{children:[(0,F.jsx)(`strong`,{children:r?.name||e.name}),(0,F.jsx)(G,{children:p(e)})]})]},e.path)})}):(0,F.jsx)(bn,{children:s.map(e=>{let r=S(d,e.path);return(0,F.jsxs)(K,{$selected:l===e.path,onClick:n=>{f(e.path)||t(e.path,M(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&d.useIcons?(0,F.jsx)(C,{place:r,size:15}):(0,F.jsx)(w,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:r?.name||e.name}),(0,F.jsx)(G,{children:p(e)})]})]},e.path)})})}function Gn({iconSize:e,gridSize:t,onChange:n}){let i=ee(),[o,s]=(0,P.useState)(!1),c=(0,P.useRef)(null),l=at();return We(c,()=>s(!1),{enabled:o,escape:!0}),(0,F.jsxs)(dn,{ref:c,children:[(0,F.jsx)(fn,{$active:o,onClick:()=>s(e=>!e),title:i(`view`),type:`button`,children:(0,F.jsx)(a,{size:12})}),o&&(0,F.jsxs)(A,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,F.jsxs)(Je,{children:[(0,F.jsxs)(Ge,{children:[(0,F.jsx)(h,{size:12}),i(`view`)]}),(0,F.jsx)(Ye,{onClick:()=>s(!1),title:i(`close`),type:`button`,children:(0,F.jsx)(r,{size:10})})]}),(0,F.jsx)(k,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,F.jsxs)(pn,{children:[(0,F.jsxs)(H,{children:[(0,F.jsxs)(mn,{children:[(0,F.jsx)(f,{size:11}),i(`list_icon_size`),(0,F.jsxs)(hn,{children:[e,`px`]})]}),(0,F.jsxs)(gn,{children:[(0,F.jsx)(Me,{$fill:E(e,16,48),"aria-label":i(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,F.jsx)(_n,{"aria-label":i(`reset`),disabled:e===l.iconSize,onClick:()=>n({iconSize:l.iconSize}),title:i(`reset`),type:`button`,children:(0,F.jsx)(te,{size:11})})]})]}),(0,F.jsxs)(H,{children:[(0,F.jsxs)(mn,{children:[(0,F.jsx)(p,{size:11}),i(`grid_size`),(0,F.jsxs)(hn,{children:[t,`px`]})]}),(0,F.jsxs)(gn,{children:[(0,F.jsx)(Me,{$fill:E(t,100,260),"aria-label":i(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,F.jsx)(_n,{"aria-label":i(`reset`),disabled:t===l.gridSize,onClick:()=>n({gridSize:l.gridSize}),title:i(`reset`),type:`button`,children:(0,F.jsx)(te,{size:11})})]})]})]})})]})]})}function Kn({path:e,mode:n,iconSize:r,gridSize:i,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:c,showCheckboxes:l,visibilityVersion:u}){let d=ee(),[f,p]=(0,P.useState)(null),[m,h]=(0,P.useState)(()=>new Set),_=(0,P.useRef)(null),v=ge();(0,P.useEffect)(()=>{e&&(p(null),le(e).then(p,()=>p(null)))},[e,u]),(0,P.useEffect)(()=>{if(g.available)return _e(`fs.changed`,t=>{typeof t?.path==`string`&&T(t.path,e)&&le(e,!1).then(p,()=>void 0)})},[e]),(0,P.useEffect)(()=>h(new Set),[e]);let y=(0,P.useMemo)(()=>f?vt(f.entries,yt,e=>e):[],[f]),b=(0,P.useMemo)(()=>y.flatMap(e=>e.items.map(e=>e.fullPath)),[y]);if((0,P.useEffect)(()=>c?.([...m]),[m,c]),!f)return(0,F.jsx)(J,{children:d(`reading`)});let x=b.length>0&&m.size>=b.length,te=m.size>0&&!x,ne=Math.max(34,r+14),re=(e,t)=>{let n=e.ctrlKey||e.metaKey;h(r=>{if(e.shiftKey&&_.current!==null){let e=b.indexOf(_.current),i=b.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(b[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),_.current=t,e}return _.current=t,new Set([t])})},ie=e=>{_.current=e,h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},ae=(e,t)=>{h(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},oe=()=>{x?h(new Set):(_.current=b[0]??null,h(new Set(b)))},se=(e,t)=>{t.isDirectory?a(t.fullPath,M(e)):s?s(t.fullPath):me(t.fullPath)},ce=e=>{let t=he(e.name,e.isDirectory,null,d);if(!e.isDirectory)return d(`type_size`,{type:t,size:De(e.size)});let n=f.counts[e.name];return n===void 0?t:d(`type_count_items`,{type:t,count:n})},ue=e=>{let n=S(v,e.fullPath),r=m.has(e.fullPath);return(0,F.jsxs)(ke,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:r,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>re(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>se(t,e),title:e.name,children:[l&&(0,F.jsx)(wn,{$checked:r,onClick:t=>{t.stopPropagation(),ie(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(r?`deselect`:`select`),type:`button`,children:r&&(0,F.jsx)(t,{size:10})}),(0,F.jsx)(Le,{children:(0,F.jsx)(Pe,{children:n&&v.useIcons?(0,F.jsx)(C,{place:n,size:Ae(i)}):(0,F.jsx)(w,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:Ae(i)})})}),(0,F.jsxs)(Tn,{children:[(0,F.jsx)(Se,{children:n?.name||e.name}),(0,F.jsx)(nt,{children:ce(e)})]})]},e.fullPath)},de=e=>{let n=S(v,e.fullPath),i=m.has(e.fullPath);return(0,F.jsxs)(K,{as:`div`,$height:ne,$selected:i,"data-path":e.fullPath,onClick:t=>re(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>se(t,e),title:e.name,children:[l&&(0,F.jsx)(xe,{$checked:i,onClick:t=>{t.stopPropagation(),ie(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(i?`deselect`:`select`),type:`button`,children:i&&(0,F.jsx)(t,{size:10})}),n&&v.useIcons?(0,F.jsx)(C,{place:n,size:r}):(0,F.jsx)(w,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:r}),(0,F.jsxs)(q,{children:[(0,F.jsx)(`strong`,{children:n?.name||e.name}),(0,F.jsx)(G,{children:ce(e)})]})]},e.fullPath)};return(0,F.jsx)(Cn,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||h(new Set)},children:f.entries.length===0?(0,F.jsx)(J,{children:d(`this_folder_is_empty`)}):(0,F.jsxs)(F.Fragment,{children:[l&&(0,F.jsxs)(Fe,{children:[(0,F.jsx)(Ke,{$checked:x,$partial:te,"aria-label":d(x?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),oe()},title:d(x?`select_none`:`select_all`),type:`button`,children:x?(0,F.jsx)(t,{size:10}):te?(0,F.jsx)(Re,{}):null}),(0,F.jsx)(`span`,{children:d(x?`select_none`:`select_all`)})]}),y.map(e=>{let r=e.items.map(e=>e.fullPath),a=r.filter(e=>m.has(e)).length,o=r.length>0&&a===r.length;return(0,F.jsxs)(Ee,{children:[(0,F.jsxs)(Be,{children:[l&&(0,F.jsx)(Ke,{$checked:o,$partial:a>0&&!o,"aria-label":d(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),ae(r,!o)},title:d(o?`select_none`:`select_all`),type:`button`,children:o?(0,F.jsx)(t,{size:10}):a>0?(0,F.jsx)(Re,{}):null}),d(e.label),(0,F.jsx)($e,{children:e.items.length}),(0,F.jsx)(Oe,{})]}),n===`grid`?(0,F.jsx)(He,{$size:i,children:e.items.map(ue)}):(0,F.jsx)(bn,{children:e.items.map(de)})]},e.id)})]})})}export{N as n,Hn as t};