import{A as e,C as t,E as n,N as r,P as i,S as a,j as o,k as s}from"./dist-CYaT4qoF.js";import{J as c,S as l,T as u,W as d,a as f,g as ee,j as p,lt as m,o as h,y as g,z as _}from"./dialogs-CVt4BX27.js";import{$ as v,A as y,Ct as te,D as b,E as x,H as ne,J as S,O as re,Q as C,R as ie,V as ae,_t as oe,at as se,b as ce,bt as w,dt as le,et as ue,ft as de,gt as fe,it as pe,j as me,k as he,kt as T,nt as ge,p as _e,rt as ve,tt as ye,ut as be,v as xe,vt as Se,x as Ce,xt as we,y as Te,zt as Ee}from"./main-CzW5JPzd.js";import{t as De}from"./textSearch-BaSTO2Vy.js";import{C as Oe,Pt as ke,R as Ae,St as je,X as Me,Y as Ne,_ as Pe,a as Fe,bt as Ie,dt as Le,gt as Re,it as ze,j as E,mt as Be,ot as Ve,t as He,vt as D,wt as Ue}from"./panel-B7GEJYAG.js";import{A as We,C as Ge,D as Ke,E as qe,L as Je,O as Ye,P as Xe,S as O,T as k,a as Ze,c as A,d as Qe,f as j,g as $e,h as M,i as N,j as et,l as tt,m as nt,n as rt,p as it,s as at,t as ot,u as st,w as ct,x as lt}from"./dragResize-BBkjm4Ce.js";import{r as ut}from"./operations-CmlIKHmr.js";import{F as dt,M as ft,_ as pt,f as mt,j as P,k as ht,m as gt,p as _t,w as vt}from"./scrollbars-D6wAuWGF.js";var F=r({OverviewView:()=>Bn}),I=i(o(),1),L=t();function yt({source:e,poster:t,theme:n}){let r=vt(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=m(a,0,i?`.${i}`:``),s=t??ce(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,L.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,L.jsx)(`img`,{alt:``,src:s}):null}function bt({source:e,video:t,height:n,offset:r,onCancel:i,onSave:o}){let s=a(),c=(0,I.useRef)(null),l=(0,I.useRef)(!1),[u,d]=(0,I.useState)(null),[f,ee]=(0,I.useState)(null),[p,m]=(0,I.useState)(0),h=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&ee({width:i.width,height:i.height})},g=f&&u?Math.min(f.height,n*(f.width/u.width)):0,_=Math.max(0,(f?.height??0)-g);(0,I.useEffect)(()=>{f&&u&&!l.current&&(l.current=!0,m(Math.min(_,Math.max(0,r*_))))},[f,u,_,r]),(0,I.useEffect)(()=>{let e=()=>h();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,I.useEffect)(()=>{let e=window.requestAnimationFrame(h);return()=>window.cancelAnimationFrame(e)},[e,t]);let v=ot({axis:`y`,min:0,max:_,value:p,onChange:m});return(0,L.jsx)(zt,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,L.jsxs)(Bt,{children:[(0,L.jsxs)(Vt,{children:[(0,L.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,L.jsx)(Kt,{onClick:i,title:s(`cancel`),type:`button`,children:(0,L.jsx)(E,{size:12})})]}),(0,L.jsx)(Ht,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,L.jsxs)(B,{children:[t?(0,L.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{h(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,L.jsx)(`img`,{alt:``,draggable:!1,onLoad:h,ref:e=>{c.current=e},src:e}),g>0&&(0,L.jsx)(V,{onPointerCancel:v.onPointerCancel,onPointerDown:v.onPointerDown,onPointerMove:v.onPointerMove,onPointerUp:v.onPointerUp,style:{height:g,top:p},children:(0,L.jsx)(Ut,{})})]}),(0,L.jsxs)(Wt,{children:[(0,L.jsx)(Gt,{onClick:i,type:`button`,children:s(`cancel`)}),(0,L.jsx)(Gt,{$primary:!0,onClick:()=>o(_>0?p/_:r),type:`button`,children:s(`save`)})]})]})})}var R=150,xt=120,z=200,St=e.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: ${({$flush:e})=>e?`0 26px 34px`:`14px 26px 34px`};
`,Ct=e.div`
    position: relative;
    margin: 0 -26px 0;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,wt=e.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(100% + ${z}px);
    overflow: hidden;
    pointer-events: none;
    /* Opaque for the whole frame, then a long fade over the extra strip. The stops use the frame
       height, not a percentage, so a tall banner never fades inside its own picture. */
    -webkit-mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${z}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(z*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(z*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(z*.18)}px),
    transparent 100%);
    mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${z}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(z*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(z*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(z*.18)}px),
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
`,Tt=e.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${R}px);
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
`,Et=e.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,Dt=e.section`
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
`,Ot=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,kt=e.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,At=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,jt=e.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Mt=e.input`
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
`,Nt=e.button`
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
`,Pt=e.div`
    position: relative;
    width: 132px;
    height: 72px;
`,Ft=e.button`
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
`,It=e.button`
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
`,Lt=e.span`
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
`,Rt=e.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,zt=e.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,Bt=e.div`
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
`,Vt=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,Ht=e.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,B=e.div`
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
`,V=e.div`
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
`,Ut=e.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,Wt=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Gt=e.button`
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
`,Kt=e.button`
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
`,qt=e.button`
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
`,Jt=68,Yt=e.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?s`
            position: absolute;
            z-index: 10;
            top: ${Jt}px;
            right: 18px;
            padding: 4px;
            ${Fe}
        `:`padding-bottom: 14px;`}
`,Xt=e.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Zt=e.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,H=e.button`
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
`,Qt=e.div`
    position: relative;
    display: inline-flex;
`,$t=e.div`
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
`,en=e.button`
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
`,tn=e.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,nn=e.section`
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
`,rn=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,an=e.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,on=e.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,sn=e.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,cn=e.input`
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
`,U=e.button`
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
`,ln=e.div`
    position: relative;
    display: inline-flex;
`,un=e(me)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`,dn=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${He}
`,W=e.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,fn=e.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,pn=e.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,mn=e.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,hn=e.button`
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
`,gn=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,_n=e.div`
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
`,G=e.span`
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
`,K=e.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,q=e.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,vn=e.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,J=e.button`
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
`,Y=e.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,yn=e.button`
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
`,bn=e(Xe)`
    flex-shrink: 0;
`,xn=e(tt)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,Sn=e($e)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Cn=e(O)`
    user-select: none;
`,wn=e.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,Tn=e.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,En=e.button`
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
`,Dn=e.button`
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
`,On=e.button`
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
`,kn=e.span`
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
`,An=e.button`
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
`,jn=e(et)`
    margin-bottom: 12px;
`,X=e.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`,Mn=e.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,Nn=e.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Pn=e.input`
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
`,Fn=e.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${He}
`,In=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Ln=e.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rn=e(We)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,zn=e.button`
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
`;function Bn({theme:e,places:t,drives:r,recent:i,recentLimit:o,homePath:s,historyVersion:ee,onOpen:g,onPlacesChanged:y,onRecentCleared:b,onLayoutChanged:x,onHistoryChanged:re,onDrivesChanged:le,visibilityVersion:me=0,find:he,onSearchMatches:be,readOnly:Se=!1,onPick:Ee,selectCards:Fe=!1,onSelectionChange:Le,onAddToTray:He,onAddFavorite:Ue,onRemoveFavorite:We,favoritePaths:Ge,onExtractArchive:Ke,onOpenAsArchive:qe,onAddToStartMenu:Je,settingsVersion:Ye=0,platform:Xe}){let O=a(),k=we(),[A,Qe]=(0,I.useState)(!1),[j,$e]=(0,I.useState)(null),M=j?.overviewBanner??null,N=M?.startsWith(`builtin:`)??!1,et=M?.startsWith(`url:`)?M.slice(4):vt(M)?M:null,tt=N||et?``:M??``,nt=N?``:et?et.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:tt.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,rt=N?Ce(M):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(nt),it=m(tt.length>0?tt:null,0,nt?`.${nt}`:``),st=M?ce(M,e)??et??it:null,[ct,lt]=(0,I.useState)(``),[F,R]=(0,I.useState)(null),[zt,Bt]=(0,I.useState)(!1),[Vt,Ht]=(0,I.useState)(null),[B,V]=(0,I.useState)(null),[Ut,Wt]=(0,I.useState)(null),[Gt,Kt]=(0,I.useState)([]),[Jt,ln]=(0,I.useState)(null),[un,dn]=(0,I.useState)(``),[W,fn]=(0,I.useState)(null),[pn,mn]=(0,I.useState)(null),[hn,xn]=(0,I.useState)(pe),Sn=at(`overview`),[Cn,kn]=(0,I.useState)(null),[An,Bn]=(0,I.useState)(null),Gn=(0,I.useRef)(null),Kn=(0,I.useRef)(null),qn=(0,I.useRef)(null),Jn=An??j?.overviewBannerHeight??_().overviewBannerHeight,[Yn,Xn]=(0,I.useState)(0),[Zn,Qn]=(0,I.useState)(null),$n=Math.min(1,Math.max(0,j?.overviewBannerOffset??_().overviewBannerOffset)),er=Jn+z,tr=Zn&&Yn>0?Zn.height*(Yn/Zn.width):er,nr=tr>0&&tr<er+240?(er+240)/tr:1,rr=Math.max(1,Math.round(Yn*nr)),ir=Math.max(0,tr*nr-er),ar=Math.min(xt,ir/2,Math.max(20,Jn*.42)),or=ar+$n*Math.max(0,ir-ar*2),[sr,cr]=(0,I.useState)(!1),lr=(e,t=!1)=>Fe?(fn(e),mn({path:e,isDirectory:t}),Le?.([e]),!0):!1,Z=(e,t,n)=>{e.preventDefault(),e.stopPropagation(),fn(t),mn({path:t,isDirectory:n}),kn({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n}})};(0,I.useEffect)(()=>(Ze(`overview`,pn?(e,t)=>kn({x:e,y:t,target:pn}):null),()=>Ze(`overview`,null)),[pn]);let ur=(e,t)=>g(e,t);(0,I.useEffect)(()=>{d().then($e,()=>$e(null))},[Ye]),(0,I.useEffect)(()=>{se(hn)},[hn]),(0,I.useEffect)(()=>{if(n.available)return ne().then(Kt,()=>void 0),n.on(e=>{e.type===`share.peers`&&ie().then(Kt,()=>void 0)})},[]),(0,I.useEffect)(()=>{let e=Gn.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,I.useEffect)(()=>{if(N&&!rt){Qn({width:1920,height:1080});return}Qn(null);let e=qn.current;e?.complete&&e.naturalWidth>0&&Qn({width:e.naturalWidth,height:e.naturalHeight})},[M,N,rt]),(0,I.useEffect)(()=>{let e=Kn.current;if(!e)return;let t=()=>Xn(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[j?.overviewBanner]),(0,I.useEffect)(()=>{if(!F)return;let e=()=>R(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||R(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[F]),(0,I.useEffect)(()=>{if(!zt)return;let e=()=>Bt(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[zt]);let dr=ye(j,s),Q=dr.map(e=>e.id),fr=(0,I.useRef)(null),pr=e=>F?.kind===`panel`&&F.id===e,mr=e=>F?.kind===`place`&&F.id===e;(0,I.useEffect)(()=>{if(!n.available)return;let e=dr.filter(e=>e.kind===`folder`).map(e=>e.path??s).filter(e=>e.length>0);return n.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>n.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[dr.map(e=>e.path??e.id).join(`|`),s]),De(fr,he??null,`section`,be??(()=>void 0),[i.length,t.length,r.length,me]);let hr=async(e,t)=>{let n={...j?.placeIcons};t?n[e]=t:delete n[e],R(null),await $({placeIcons:n}),y(await l())},gr=async(e,t)=>{let n={...j?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],V(null),await $({placeNames:n}),y(await l())},_r=e=>{Wt(null),Ht({drive:e,label:e.label||`Local Disk`})},vr=async()=>{if(!Vt)return;let{drive:e,label:t}=Vt;Ht(null);let n=await p(e.name,t.trim());n.ok?(Wt(null),le?.()):Wt(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},yr=Xe===`windows`,br=j?.overviewColumns??_().overviewColumns,$=async e=>{if(!j)return;let t={...j,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};$e(await c(t)),x?.()},xr=async()=>{await $({overviewPanels:[...v],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),y(await l()),Qe(!1),xn({})},Sr=async()=>{let e=await fe([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=j?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},Cr=async()=>{let e=ct.trim();if(!j||!vt(e))return;let t=j.overviewBanners??[];lt(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},wr=()=>void $({overviewBanner:null}),Tr=e=>void $({overviewBanners:(j?.overviewBanners??[]).filter(t=>t!==e),...j?.overviewBanner===e||j?.overviewBanner===`url:${e}`?{overviewBanner:null}:{}}),Er=ot({axis:`y`,min:120,max:900,value:Jn,onChange:Bn,onCommit:e=>void $({overviewBannerHeight:e})}),Dr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Or=(e,t)=>{let n={...j?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},kr=(e,t)=>void $({overviewViews:{...j?.overviewViews,[e]:t}}),Ar=e=>{let t=j?.overviewPinned??dr.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:dr.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},jr=(e,t)=>xn(n=>({...n,[e]:{...n[e]??ge(),...t}})),Mr=e=>{xn(t=>{let n={...t};return delete n[e],n})},Nr=e=>{R(null);let t=t=>{let n={...t};return delete n[e],n},n=j?.overviewPinned??dr.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(j?.overviewTitles),overviewViews:t(j?.overviewViews),overviewIcons:t(j?.overviewIcons),panelPlaces:t(j?.panelPlaces)}),Mr(e)},Pr=(e,t)=>{let n={...j?.overviewIcons};t?n[e]=t:delete n[e],R(null),$({overviewIcons:n})},Fr=async e=>{if(!j)return;if(e===`folder`){let e=await oe(s||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},Ir=async e=>{let n=await oe();if(!n)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...t.map(e=>e.path),n])]}),y(await l());return}let r=e.places??[];r.some(e=>P(e,n))||await $({panelPlaces:{...j?.panelPlaces,[e.id]:[...r,n]}})},Lr=async(e,n)=>{R(null),e.id===`quick`?(await $({quickAccess:t.filter(e=>!P(e.path,n)).map(e=>e.path)}),y(await l())):await $({panelPlaces:{...j?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!P(e,n))}})},Rr=async(e,n,r)=>{if(P(n,r))return;let i=e.id===`quick`?t.map(e=>e.path):e.places??[],a=i.findIndex(e=>P(e,n)),o=i.findIndex(e=>P(e,r));if(a<0||o<0)return;let s=[...i],[c]=s.splice(a,1);s.splice(o,0,c),e.id===`quick`?(await $({quickAccess:s}),y(await l())):await $({panelPlaces:{...j?.panelPlaces,[e.id]:s}})},zr=(e,t)=>({draggable:A,onDragOver:e=>{A&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{A&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{A&&(n.preventDefault(),Rr(e,n.dataTransfer.getData(`text/plain`),t))}}),Br=e=>{if(i.length===0)return(0,L.jsx)(X,{children:O(`files_and_folders_you_open_show_up_here`)});let t=i.slice(0,o);return e.view===`grid`?(0,L.jsx)(gn,{children:t.map(e=>{let t=w(k,e.path);return(0,L.jsxs)(_n,{$plain:!1,$selected:W===e.path,onClick:t=>{lr(e.path,e.isDirectory)||(e.isDirectory?g(e.path,T(t)):u(e.path))},onDoubleClick:()=>g(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,children:[(0,L.jsx)(G,{children:t&&k.useIcons?(0,L.jsx)(C,{place:t,size:18}):(0,L.jsx)(S,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,L.jsxs)(K,{children:[(0,L.jsx)(`strong`,{children:t?.name||e.name}),(0,L.jsx)(q,{children:e.path})]})]},e.path)})}):(0,L.jsx)(vn,{children:t.map(e=>{let t=w(k,e.path);return(0,L.jsxs)(J,{$selected:W===e.path,onClick:t=>{lr(e.path,e.isDirectory)||(e.isDirectory?g(e.path,T(t)):u(e.path))},onDoubleClick:()=>g(e.path,!1),onContextMenu:t=>Z(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&k.useIcons?(0,L.jsx)(C,{place:t,size:15}):(0,L.jsx)(S,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,L.jsxs)(Y,{children:[(0,L.jsx)(`strong`,{children:t?.name||e.name}),(0,L.jsx)(q,{children:e.path})]})]},e.path)})})},Vr=e=>{let t=j?.favorites??[],n=async e=>{await $({favorites:t.filter(t=>t.path!==e)})},r=async(e,n)=>{e&&!t.some(t=>P(t.path,e))&&await $({favorites:[...t,{path:e,name:mt(e)||e,isDirectory:n}]})},i=(e,t,n)=>{A||lr(t,n)||(n?g(t,T(e)):u(t))},a=A?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(yn,{$row:e.view===`list`,onClick:()=>void fe().then(e=>r(e,!1)),title:O(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,L.jsx)(D,{size:15}):(0,L.jsx)(G,{children:(0,L.jsx)(D,{size:15})}),e.view===`list`?(0,L.jsxs)(Y,{children:[(0,L.jsx)(`strong`,{children:O(`add_file`)}),(0,L.jsx)(q,{children:O(`pin_any_file_here`)})]}):(0,L.jsxs)(K,{children:[(0,L.jsx)(`strong`,{children:O(`add_file`)}),(0,L.jsx)(q,{children:O(`pin_any_file_here`)})]})]}),(0,L.jsxs)(yn,{$row:e.view===`list`,onClick:()=>void oe().then(e=>r(e,!0)),title:O(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,L.jsx)(D,{size:15}):(0,L.jsx)(G,{children:(0,L.jsx)(D,{size:15})}),e.view===`list`?(0,L.jsxs)(Y,{children:[(0,L.jsx)(`strong`,{children:O(`add_folder`)}),(0,L.jsx)(q,{children:O(`pin_any_folder_here`)})]}):(0,L.jsxs)(K,{children:[(0,L.jsx)(`strong`,{children:O(`add_folder`)}),(0,L.jsx)(q,{children:O(`pin_any_folder_here`)})]})]})]}):null;return t.length===0&&!A?(0,L.jsx)(X,{children:O(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,L.jsxs)(gn,{children:[t.map(e=>{let t=w(k,e.path);return(0,L.jsxs)(_n,{$plain:A,$selected:W===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!A&&g(e.path,!1),onContextMenu:t=>!A&&Z(t,e.path,e.isDirectory),title:e.path,children:[A&&(0,L.jsx)(Dn,{onClick:t=>{t.stopPropagation(),n(e.path)},title:O(`remove_from_favorites`),type:`button`,children:(0,L.jsx)(E,{size:11})}),(0,L.jsx)(G,{children:t&&k.useIcons?(0,L.jsx)(C,{place:t,size:18}):(0,L.jsx)(S,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,L.jsxs)(K,{children:[(0,L.jsx)(`strong`,{children:t?.name||e.name}),(0,L.jsx)(q,{children:e.path})]})]},e.path)}),a]}):(0,L.jsxs)(vn,{children:[t.map(e=>{let t=w(k,e.path);return(0,L.jsxs)(J,{$selected:W===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!A&&g(e.path,!1),onContextMenu:t=>!A&&Z(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&k.useIcons?(0,L.jsx)(C,{place:t,size:15}):(0,L.jsx)(S,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,L.jsxs)(Y,{children:[(0,L.jsx)(`strong`,{children:t?.name||e.name}),(0,L.jsx)(q,{children:e.path})]}),A&&(0,L.jsx)(Dn,{$inline:!0,onClick:t=>{t.stopPropagation(),n(e.path)},title:O(`remove_from_favorites`),type:`button`,children:(0,L.jsx)(E,{size:11})})]},e.path)}),a]})},Hr=e=>{if(r.length===0)return(0,L.jsx)(X,{children:O(`no_drives_are_available`)});let t=r.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=Vt?.drive.name===t.name,i=r?(0,L.jsx)(Vn,{maxLength:32,onCancel:()=>Ht(null),onChange:e=>Ht({...Vt,label:e}),onCommit:()=>void vr(),value:Vt?.label??``}):(0,L.jsx)(L.Fragment,{children:gt(t)}),a=!r&&A&&yr&&(0,L.jsx)(On,{onClick:e=>{e.stopPropagation(),_r(t)},title:O(`rename_volume`),type:`button`,children:(0,L.jsx)(Be,{size:11})}),o=(0,L.jsx)(q,{children:O(`free_free_of_total`,{free:pt(t.freeSpace),total:pt(t.totalSize)})});return e.view===`grid`?(0,L.jsxs)(_n,{$plain:!1,$selected:W===t.name,onClick:e=>{!r&&lr(t.name,!0)||r||g(t.name,T(e))},onDoubleClick:()=>!r&&g(t.name,!1),onContextMenu:e=>!r&&Z(e,t.name,!0),title:t.name,children:[(0,L.jsx)(G,{children:(0,L.jsx)(Ae,{size:18})}),(0,L.jsxs)(K,{children:[(0,L.jsxs)(`strong`,{children:[i,r&&_t(t),a]}),o]})]},t.name):(0,L.jsxs)(J,{as:r?`div`:`button`,$selected:W===t.name,onClick:r?void 0:e=>{lr(t.name,!0)||g(t.name,T(e))},onDoubleClick:r?void 0:()=>g(t.name,!1),onContextMenu:r?void 0:e=>Z(e,t.name,!0),title:t.name,type:r?void 0:`button`,children:[(0,L.jsx)(Ae,{size:18}),(0,L.jsxs)(Y,{children:[(0,L.jsxs)(`strong`,{children:[i,r&&_t(t),a]}),o]}),(0,L.jsx)(bn,{height:5,radius:3,ratio:n,tone:ft(n),width:`100px`})]},t.name)});return e.view===`grid`?(0,L.jsx)(gn,{children:t}):(0,L.jsx)(vn,{children:t})},Ur=()=>{let e=async e=>{ln(e.id);try{await ae(e.host,e.port)}finally{ln(null)}},t=async()=>{let e=un.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){ln(`manual`);try{await ae(n,r)}finally{ln(null)}}};return(0,L.jsxs)(Mn,{children:[(0,L.jsxs)(Nn,{children:[(0,L.jsx)(Pn,{onChange:e=>dn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&t()},placeholder:O(`address_e_g_192_168_1_20_45701`),value:un}),(0,L.jsx)(zn,{disabled:Jt!==null||!un.includes(`:`),onClick:()=>void t(),type:`button`,children:O(Jt===`manual`?`pairing`:`pair_by_address`)})]}),Gt.length===0&&(0,L.jsx)(X,{children:O(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),Gt.map(t=>(0,L.jsxs)(Fn,{children:[(0,L.jsxs)(In,{children:[(0,L.jsx)(je,{size:14}),(0,L.jsx)(Ln,{title:t.host,children:t.name}),(0,L.jsx)(Rn,{$online:t.online,filled:!0,padding:`1px 7px`,size:9.5,children:t.paired?t.online?O(`paired`):O(`offline`):O(`not_paired`)}),!t.paired&&t.online&&(0,L.jsx)(zn,{disabled:Jt===t.id,onClick:()=>void e(t),type:`button`,children:Jt===t.id?O(`pairing`):O(`pair`)})]}),t.paired&&t.shares.length===0&&(0,L.jsx)(q,{children:O(`no_folders_are_shared_with_the_app_on_this_device`)}),t.shares.map(e=>(0,L.jsxs)(J,{onClick:n=>g(dt(t.id,e.id),T(n)),title:`${t.name} · ${e.name}`,type:`button`,children:[(0,L.jsx)(je,{size:14}),(0,L.jsxs)(Y,{children:[(0,L.jsx)(`strong`,{children:e.name}),(0,L.jsx)(q,{children:t.name})]}),(0,L.jsx)(Ne,{size:12})]},e.id))]},t.id))]})},Wr=e=>{switch(e.kind){case`share`:return Ur();case`favorites`:return Vr(e);case`quick`:{let n=ve(e,t,j);return!A&&n.length===0?(0,L.jsx)(X,{children:O(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,L.jsxs)(gn,{children:[n.map(t=>(0,L.jsxs)(_n,{$plain:A,$selected:W===t.path,...zr(e,t.path),onClick:e=>{!A&&!lr(t.path,!0)&&g(t.path,T(e))},onDoubleClick:()=>!A&&g(t.path,!1),onContextMenu:e=>!A&&Z(e,t.path,!0),title:t.path,children:[A&&(0,L.jsx)(Dn,{onClick:n=>{n.stopPropagation(),Lr(e,t.path)},title:O(`remove_from_quick_access`),type:`button`,children:(0,L.jsx)(E,{size:11})}),(0,L.jsxs)(Tn,{children:[A?(0,L.jsx)(En,{onClick:e=>{e.stopPropagation(),R(mr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:O(`change_icon`),type:`button`,children:(0,L.jsx)(G,{children:(0,L.jsx)(C,{place:t})})}):(0,L.jsx)(G,{children:(0,L.jsx)(C,{place:t})}),mr(t.path)&&(0,L.jsx)(_e,{onPick:e=>void hr(t.path,e),value:j?.placeIcons?.[t.path]??t.icon})]}),(0,L.jsxs)(K,{children:[B?.path===t.path?(0,L.jsx)(`strong`,{children:(0,L.jsx)(Vn,{onCancel:()=>V(null),onChange:e=>V({path:t.path,name:e}),onCommit:()=>void gr(t.path,B?.name??``),value:B?.name??``})}):(0,L.jsxs)(`strong`,{children:[t.name,A&&(0,L.jsx)(On,{onClick:e=>{e.stopPropagation(),R(null),V({path:t.path,name:t.name})},title:O(`rename_folder`),type:`button`,children:(0,L.jsx)(Be,{size:11})})]}),(0,L.jsx)(q,{children:t.path})]})]},t.path)),A&&(0,L.jsxs)(yn,{onClick:()=>void Ir(e),title:O(`pin_a_folder_here`),type:`button`,children:[(0,L.jsx)(G,{children:(0,L.jsx)(D,{size:15})}),(0,L.jsxs)(K,{children:[(0,L.jsx)(`strong`,{children:O(`add_folder`)}),(0,L.jsx)(q,{children:O(`pin_a_directory_here`)})]})]})]}):(0,L.jsxs)(vn,{children:[n.map(t=>(0,L.jsxs)(J,{$selected:W===t.path,...zr(e,t.path),onClick:e=>{!A&&!lr(t.path,!0)&&g(t.path,T(e))},onDoubleClick:()=>!A&&g(t.path,!1),onContextMenu:e=>!A&&Z(e,t.path,!0),title:t.path,type:`button`,children:[(0,L.jsxs)(Tn,{children:[A?(0,L.jsx)(En,{onClick:e=>{e.stopPropagation(),R(mr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:O(`change_icon`),type:`button`,children:(0,L.jsx)(C,{place:t,size:15})}):(0,L.jsx)(C,{place:t,size:15}),mr(t.path)&&(0,L.jsx)(_e,{onPick:e=>void hr(t.path,e),value:j?.placeIcons?.[t.path]??t.icon})]}),(0,L.jsxs)(Y,{children:[B?.path===t.path?(0,L.jsx)(`strong`,{children:(0,L.jsx)(Vn,{onCancel:()=>V(null),onChange:e=>V({path:t.path,name:e}),onCommit:()=>void gr(t.path,B?.name??``),value:B?.name??``})}):(0,L.jsxs)(`strong`,{children:[t.name,A&&(0,L.jsx)(On,{onClick:e=>{e.stopPropagation(),R(null),V({path:t.path,name:t.name})},title:O(`rename_folder`),type:`button`,children:(0,L.jsx)(Be,{size:11})})]}),(0,L.jsx)(q,{children:t.path})]}),A&&(0,L.jsx)(Dn,{$inline:!0,onClick:n=>{n.stopPropagation(),Lr(e,t.path)},title:O(`remove_from_quick_access`),type:`button`,children:(0,L.jsx)(E,{size:11})})]},t.path)),A&&(0,L.jsxs)(yn,{$row:!0,onClick:()=>void Ir(e),title:O(`pin_a_folder_here`),type:`button`,children:[(0,L.jsx)(D,{size:15}),(0,L.jsxs)(Y,{children:[(0,L.jsx)(`strong`,{children:O(`add_folder`)}),(0,L.jsx)(q,{children:O(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,L.jsx)(Hn,{mode:e.view,onContextMenu:Z,onOpen:g,onSelectionChange:Le,selectCards:Fe,version:ee});case`recent`:return Br(e);case`drives`:return Hr(e);default:{let t=hn[e.id]??ge();return(0,L.jsx)(Wn,{gridSize:t.gridSize,iconSize:t.iconSize,mode:e.view,onContextMenu:Z,onOpen:g,onPick:Ee,onSelectionChange:Le,path:e.path??s,showCheckboxes:j?.showCheckboxes??_().showCheckboxes,visibilityVersion:me})}}};return(0,L.jsxs)(St,{$flush:!!j?.overviewBanner,ref:Gn,children:[!Se&&(0,L.jsxs)(Yt,{$overlay:!!j?.overviewBanner,children:[(0,L.jsx)(Xt,{role:`group`,title:O(`columns`),children:[1,2,3,4,5].map(e=>(0,L.jsx)(Zt,{$active:br===e,onClick:()=>void $({overviewColumns:e}),title:ht(O,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),A&&(0,L.jsxs)(Qt,{children:[(0,L.jsxs)(H,{onClick:()=>Bt(e=>!e),onPointerDown:e=>e.stopPropagation(),title:O(`add_a_panel`),type:`button`,children:[(0,L.jsx)(D,{size:12}),O(`add_panel`)]}),zt&&(0,L.jsx)($t,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,L.jsx)(en,{onClick:()=>{Bt(!1),Fr(e)},type:`button`,children:O(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),A&&(0,L.jsxs)(H,{onClick:()=>void xr(),title:O(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,L.jsx)(Ie,{size:12}),O(`restore_default_panels`)]}),Sn.available&&(0,L.jsx)(U,{onClick:e=>Sn.open(e.clientX,e.clientY),title:O(`selection_menu`),type:`button`,children:(0,L.jsx)(Ve,{size:14})}),(0,L.jsxs)(H,{onClick:()=>{Qe(e=>!e),Bt(!1),R(null),V(null),Ht(null)},title:O(A?`done`:`edit`),type:`button`,children:[A?(0,L.jsx)(Oe,{size:13}):(0,L.jsx)(Be,{size:13}),O(A?`done`:`edit`)]})]}),Ut&&(0,L.jsx)(jn,{children:Ut}),j?.overviewBanner&&(0,L.jsxs)(Ct,{ref:Kn,style:{height:`${Jn}px`,"--banner-image-width":`${rr}px`,"--banner-image-shift":`${or}px`,"--banner-travel":`${ar}px`,"--banner-overlap":`0px`},children:[(0,L.jsx)(wt,{children:rt?(0,L.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&Qn({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:st??void 0}):(0,L.jsx)(`img`,{alt:``,onLoad:e=>{let t=N?1920:e.currentTarget.naturalWidth||1920,n=N?1080:e.currentTarget.naturalHeight||1080;Qn({width:t,height:n})},ref:qn,src:st??void 0})}),A&&(0,L.jsx)(Tt,{onDoubleClick:()=>{Bn(null),$({overviewBannerHeight:220})},onPointerCancel:Er.onPointerCancel,onPointerDown:Er.onPointerDown,onPointerMove:Er.onPointerMove,onPointerUp:Er.onPointerUp,title:O(`drag_to_resize_double_click_to_reset`)})]}),(0,L.jsxs)(Et,{$offset:j?.overviewBanner?100:0,children:[A&&(0,L.jsxs)(Dt,{children:[(0,L.jsxs)(Ot,{children:[(0,L.jsx)(kt,{children:O(`banners`)}),j?.overviewBanner&&(0,L.jsxs)(H,{onClick:()=>cr(!0),title:O(`adjust_framing`),type:`button`,children:[(0,L.jsx)(Be,{size:12}),O(`adjust_framing`)]})]}),(0,L.jsxs)(At,{children:[(0,L.jsx)(Pt,{children:(0,L.jsx)(Ft,{$active:!j?.overviewBanner,onClick:wr,title:O(`no_banner`),type:`button`,children:(0,L.jsxs)(Rt,{children:[(0,L.jsx)(E,{size:16}),(0,L.jsx)(`span`,{children:O(`no_banner`)})]})})}),Te.map(t=>(0,L.jsx)(Pt,{children:(0,L.jsx)(Ft,{$active:j?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:`${O(t.concept)} · ${O(t.preset)}`,type:`button`,children:(0,L.jsx)(yt,{source:t.id,theme:e})})},t.id)),xe.map(t=>(0,L.jsx)(Pt,{children:(0,L.jsxs)(Ft,{$active:j?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:O(t.name),type:`button`,children:[(0,L.jsx)(yt,{poster:t.poster,source:t.id,theme:e}),(0,L.jsx)(Lt,{children:(0,L.jsx)(ke,{size:11})})]})},t.id)),(j?.overviewBanners??[]).map(t=>(0,L.jsxs)(Pt,{children:[(0,L.jsx)(Ft,{$active:j?.overviewBanner===t||j?.overviewBanner===`url:${t}`,onClick:()=>void $({overviewBanner:vt(t)?`url:${t}`:t}),title:t,type:`button`,children:(0,L.jsx)(yt,{source:t,theme:e})}),(0,L.jsx)(It,{onClick:()=>Tr(t),title:O(`remove`),type:`button`,children:(0,L.jsx)(E,{size:10})})]},t)),(0,L.jsxs)(qt,{onClick:()=>void Sr(),title:O(`add_banner`),type:`button`,children:[(0,L.jsx)(D,{size:18}),(0,L.jsx)(`span`,{children:O(`add_banner`)})]})]}),(0,L.jsxs)(jt,{children:[(0,L.jsx)(Mt,{onChange:e=>lt(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Cr()},placeholder:`https://…`,value:ct}),(0,L.jsx)(Nt,{disabled:!vt(ct),onClick:()=>void Cr(),type:`button`,children:O(`add_url`)})]})]}),(0,L.jsx)(tn,{ref:fr,$columns:br,children:dr.map(e=>{let t=Q.indexOf(e.id),n=hn[e.id]??ge();return(0,L.jsxs)(nn,{children:[(0,L.jsxs)(rn,{children:[(0,L.jsxs)(an,{children:[(0,L.jsxs)(Tn,{children:[A?(0,L.jsx)(En,{onClick:()=>R(pr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:O(`change_icon`),type:`button`,children:(0,L.jsx)(ue,{panel:e,size:15})}):(0,L.jsx)(ue,{panel:e,size:15}),pr(e.id)&&(0,L.jsx)(_e,{onPick:t=>Pr(e.id,t),value:e.icon})]}),A?(0,L.jsx)(cn,{defaultValue:e.title,onBlur:t=>Or(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,L.jsx)(sn,{children:O(e.title)})]}),(0,L.jsxs)(on,{children:[!A&&e.kind===`recent`&&(0,L.jsx)(H,{onClick:()=>void h().then(b),title:O(`clear`),type:`button`,children:O(`clear`)}),!A&&e.kind===`frequent`&&(0,L.jsx)(H,{onClick:()=>void f().then(()=>re?.()),title:O(`clear_the_frequent_list`),type:`button`,children:O(`clear`)}),!A&&e.kind===`folder`&&(0,L.jsx)(H,{onClick:()=>g(e.path??s),title:O(`open_folder`),type:`button`,children:O(`open`)}),A&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(U,{$active:e.pinned,onClick:()=>Ar(e.id),title:e.pinned?O(`unpin_from_the_sidebar`):O(`pin_to_the_sidebar`),type:`button`,children:(0,L.jsx)(Re,{size:12})}),(0,L.jsx)(U,{$active:e.view===`list`,onClick:()=>kr(e.id,`list`),title:O(`list`),type:`button`,children:(0,L.jsx)(ze,{size:13})}),(0,L.jsx)(U,{$active:e.view===`grid`,onClick:()=>kr(e.id,`grid`),title:O(`grid`),type:`button`,children:(0,L.jsx)(Me,{size:13})}),e.kind===`folder`&&(0,L.jsx)(Un,{gridSize:n.gridSize,iconSize:n.iconSize,onChange:t=>jr(e.id,t)}),(0,L.jsx)(U,{disabled:t===0,onClick:()=>Dr(e.id,-1),title:O(`move_up`),type:`button`,children:(0,L.jsx)(Pe,{size:12})}),(0,L.jsx)(U,{disabled:t===Q.length-1,onClick:()=>Dr(e.id,1),title:O(`move_down`),type:`button`,children:(0,L.jsx)(Pe,{size:12})}),(0,L.jsx)(U,{onClick:()=>Nr(e.id),title:O(`remove_panel`),type:`button`,children:(0,L.jsx)(E,{size:12})})]})]})]}),e.kind===`folder`?Wr(e):(0,L.jsx)(wn,{children:Wr(e)})]},e.id)})})]}),sr&&st&&(0,L.jsx)(bt,{height:Jn,offset:$n,onCancel:()=>cr(!1),onSave:e=>{$({overviewBannerOffset:e}),cr(!1)},source:st,video:rt}),Cn&&(0,L.jsx)(de,{directory:s,menu:{x:Cn.x,y:Cn.y,paths:[Cn.target.path]},onClose:()=>kn(null),onCopy:(e,t)=>void ut(e,t),onAddToTray:He,onAddFavorite:Ue,onRemoveFavorite:We,favoritePaths:Ge,onExtractArchive:Ke,onOpenAsArchive:qe,onAddToStartMenu:Je,onOpen:ur,onOpenFile:e=>Ee?Ee(e):void u(e),shortcuts:te(),target:Cn.target})]})}function Vn({value:e,onChange:t,onCommit:n,onCancel:r,maxLength:i=120}){let o=a();return(0,L.jsxs)(kn,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,L.jsx)(`input`,{autoFocus:!0,maxLength:i,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&r()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,L.jsx)(An,{onClick:r,title:o(`cancel`),type:`button`,children:(0,L.jsx)(E,{size:11})}),(0,L.jsx)(An,{$apply:!0,onClick:n,title:o(`rename_volume`),type:`button`,children:(0,L.jsx)(Oe,{size:12})})]})}function Hn({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:o}){let s=a(),[c,l]=(0,I.useState)(null),[u,d]=(0,I.useState)(null),f=we(),ee=e=>i?(d(e),r?.([e]),!0):!1;if((0,I.useEffect)(()=>{g().then(l,()=>l([]))},[o]),!c)return(0,L.jsx)(X,{children:s(`reading`)});if(c.length===0)return(0,L.jsx)(X,{children:s(`folders_you_open_often_show_up_here`)});let p=e=>ht(s,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,L.jsx)(gn,{children:c.map(e=>{let r=w(f,e.path);return(0,L.jsxs)(_n,{$plain:!1,$selected:u===e.path,onClick:n=>{ee(e.path)||t(e.path,T(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,L.jsx)(G,{children:r&&f.useIcons?(0,L.jsx)(C,{place:r,size:18}):(0,L.jsx)(S,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,L.jsxs)(K,{children:[(0,L.jsx)(`strong`,{children:r?.name||e.name}),(0,L.jsx)(q,{children:p(e)})]})]},e.path)})}):(0,L.jsx)(vn,{children:c.map(e=>{let r=w(f,e.path);return(0,L.jsxs)(J,{$selected:u===e.path,onClick:n=>{ee(e.path)||t(e.path,T(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&f.useIcons?(0,L.jsx)(C,{place:r,size:15}):(0,L.jsx)(S,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,L.jsxs)(Y,{children:[(0,L.jsx)(`strong`,{children:r?.name||e.name}),(0,L.jsx)(q,{children:p(e)})]})]},e.path)})})}function Un({iconSize:e,gridSize:t,onChange:n}){let r=a(),[i,o]=(0,I.useState)(!1),s=(0,I.useRef)(null),c=ge();return Je(s,()=>o(!1),{enabled:i,escape:!0}),(0,L.jsxs)(ln,{ref:s,children:[(0,L.jsx)(un,{$active:i,onClick:()=>o(e=>!e),title:r(`view`),type:`button`,children:(0,L.jsx)(Ue,{size:12})}),i&&(0,L.jsxs)(he,{$maxHeight:`min(320px, calc(100vh - 90px))`,$width:`252px`,children:[(0,L.jsxs)(re,{children:[(0,L.jsxs)(y,{children:[(0,L.jsx)(Le,{size:12}),r(`view`)]}),(0,L.jsx)(b,{onClick:()=>o(!1),title:r(`close`),type:`button`,children:(0,L.jsx)(E,{size:10})})]}),(0,L.jsx)(x,{$gap:`8px`,$padding:`10px 12px 12px`,children:(0,L.jsxs)(dn,{children:[(0,L.jsxs)(W,{children:[(0,L.jsxs)(fn,{children:[(0,L.jsx)(ze,{size:11}),r(`list_icon_size`),(0,L.jsxs)(pn,{children:[e,`px`]})]}),(0,L.jsxs)(mn,{children:[(0,L.jsx)(be,{$fill:le(e,16,48),"aria-label":r(`list_icon_size`),max:48,min:16,onChange:e=>n({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e}),(0,L.jsx)(hn,{"aria-label":r(`reset`),disabled:e===c.iconSize,onClick:()=>n({iconSize:c.iconSize}),title:r(`reset`),type:`button`,children:(0,L.jsx)(Ie,{size:11})})]})]}),(0,L.jsxs)(W,{children:[(0,L.jsxs)(fn,{children:[(0,L.jsx)(Me,{size:11}),r(`grid_size`),(0,L.jsxs)(pn,{children:[t,`px`]})]}),(0,L.jsxs)(mn,{children:[(0,L.jsx)(be,{$fill:le(t,100,260),"aria-label":r(`grid_size`),max:260,min:100,onChange:e=>n({gridSize:Number(e.target.value)}),step:4,type:`range`,value:t}),(0,L.jsx)(hn,{"aria-label":r(`reset`),disabled:t===c.gridSize,onClick:()=>n({gridSize:c.gridSize}),title:r(`reset`),type:`button`,children:(0,L.jsx)(Ie,{size:11})})]})]})]})})]})]})}function Wn({path:e,mode:t,iconSize:r,gridSize:i,onOpen:o,onContextMenu:s,onPick:c,onSelectionChange:l,showCheckboxes:d,visibilityVersion:f}){let p=a(),[m,h]=(0,I.useState)(null),[g,_]=(0,I.useState)(()=>new Set),v=(0,I.useRef)(null),y=we();(0,I.useEffect)(()=>{e&&(h(null),ee(e).then(h,()=>h(null)))},[e,f]),(0,I.useEffect)(()=>{if(n.available)return Ee(`fs.changed`,t=>{typeof t?.path==`string`&&P(t.path,e)&&ee(e,!1).then(h,()=>void 0)})},[e]),(0,I.useEffect)(()=>_(new Set),[e]);let te=(0,I.useMemo)(()=>m?N(m.entries,rt,e=>e):[],[m]),b=(0,I.useMemo)(()=>te.flatMap(e=>e.items.map(e=>e.fullPath)),[te]);if((0,I.useEffect)(()=>l?.([...g]),[g,l]),!m)return(0,L.jsx)(X,{children:p(`reading`)});let x=b.length>0&&g.size>=b.length,ne=g.size>0&&!x,re=Math.max(34,r+14),ie=(e,t)=>{let n=e.ctrlKey||e.metaKey;_(r=>{if(e.shiftKey&&v.current!==null){let e=b.indexOf(v.current),i=b.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(b[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),v.current=t,e}return v.current=t,new Set([t])})},ae=e=>{v.current=e,_(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},oe=(e,t)=>{_(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},se=()=>{x?_(new Set):(v.current=b[0]??null,_(new Set(b)))},ce=(e,t)=>{t.isDirectory?o(t.fullPath,T(e)):c?c(t.fullPath):u(t.fullPath)},le=e=>{let t=Se(e.name,e.isDirectory,null,p);if(!e.isDirectory)return p(`type_size`,{type:t,size:pt(e.size)});let n=m.counts[e.name];return n===void 0?t:p(`type_count_items`,{type:t,count:n})},ue=e=>{let t=w(y,e.fullPath),n=g.has(e.fullPath);return(0,L.jsxs)(lt,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:n,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>ie(t,e.fullPath),onContextMenu:t=>s?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>ce(t,e),title:e.name,children:[d&&(0,L.jsx)(Sn,{$checked:n,onClick:t=>{t.stopPropagation(),ae(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:p(n?`deselect`:`select`),type:`button`,children:n&&(0,L.jsx)(Oe,{size:10})}),(0,L.jsx)(ct,{children:(0,L.jsx)(Ge,{children:t&&y.useIcons?(0,L.jsx)(C,{place:t,size:Ye(i)}):(0,L.jsx)(S,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:Ye(i)})})}),(0,L.jsxs)(Cn,{children:[(0,L.jsx)(qe,{children:t?.name||e.name}),(0,L.jsx)(k,{children:le(e)})]})]},e.fullPath)},de=e=>{let t=w(y,e.fullPath),n=g.has(e.fullPath);return(0,L.jsxs)(J,{as:`div`,$height:re,$selected:n,"data-path":e.fullPath,onClick:t=>ie(t,e.fullPath),onContextMenu:t=>s?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>ce(t,e),title:e.name,children:[d&&(0,L.jsx)($e,{$checked:n,onClick:t=>{t.stopPropagation(),ae(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:p(n?`deselect`:`select`),type:`button`,children:n&&(0,L.jsx)(Oe,{size:10})}),t&&y.useIcons?(0,L.jsx)(C,{place:t,size:r}):(0,L.jsx)(S,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:r}),(0,L.jsxs)(Y,{children:[(0,L.jsx)(`strong`,{children:t?.name||e.name}),(0,L.jsx)(q,{children:le(e)})]})]},e.fullPath)};return(0,L.jsx)(xn,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||_(new Set)},children:m.entries.length===0?(0,L.jsx)(X,{children:p(`this_folder_is_empty`)}):(0,L.jsxs)(L.Fragment,{children:[d&&(0,L.jsxs)(nt,{children:[(0,L.jsx)(M,{$checked:x,$partial:ne,"aria-label":p(x?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),se()},title:p(x?`select_none`:`select_all`),type:`button`,children:x?(0,L.jsx)(Oe,{size:10}):ne?(0,L.jsx)(A,{}):null}),(0,L.jsx)(`span`,{children:p(x?`select_none`:`select_all`)})]}),te.map(e=>{let n=e.items.map(e=>e.fullPath),r=n.filter(e=>g.has(e)).length,a=n.length>0&&r===n.length;return(0,L.jsxs)(it,{children:[(0,L.jsxs)(Qe,{children:[d&&(0,L.jsx)(M,{$checked:a,$partial:r>0&&!a,"aria-label":p(a?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),oe(n,!a)},title:p(a?`select_none`:`select_all`),type:`button`,children:a?(0,L.jsx)(Oe,{size:10}):r>0?(0,L.jsx)(A,{}):null}),p(e.label),(0,L.jsx)(st,{children:e.items.length}),(0,L.jsx)(j,{})]}),t===`grid`?(0,L.jsx)(Ke,{$size:i,children:e.items.map(ue)}):(0,L.jsx)(vn,{children:e.items.map(de)})]},e.id)})]})})}export{F as n,Bn as t};