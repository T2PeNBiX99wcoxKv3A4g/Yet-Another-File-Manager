import{A as e,C as t,E as n,N as r,P as i,S as a,j as o,k as s}from"./dist-CYaT4qoF.js";import{B as c,C as l,E as u,G as d,J as f,M as p,_ as m,b as h,c as g,ct as _,l as ee,o as v,s as y}from"./ConfirmDialog-DPGhk1eR.js";import{$t as te,A as ne,Ct as re,Dt as b,E as ie,G as x,L as ae,Lt as oe,O as se,Ot as ce,P as le,Q as ue,R as de,St as fe,Ut as S,W as pe,X as me,Y as C,Z as he,b as ge,bt as _e,p as ve,v as ye,x as be,y as xe}from"./main-Cwohy3vv.js";import{t as Se}from"./textSearch-DK3Z84Kg.js";import{C as Ce,Pt as we,R as Te,St as Ee,X as De,Y as Oe,_ as ke,a as Ae,bt as je,gt as Me,it as Ne,j as w,mt as Pe,ot as Fe,t as Ie,vt as T}from"./panel-B7GEJYAG.js";import{r as Le}from"./operations-D0i31aCZ.js";import{D as Re,E,b as ze,d as Be,f as Ve,p as He,u as Ue,w as We}from"./theme-DZeTjFF1.js";var Ge=r({OverviewView:()=>B}),D=i(o(),1),O=t();function Ke({source:e,poster:t,theme:n}){let r=ze(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=_(a,0,i?`.${i}`:``),s=t??ge(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,O.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,O.jsx)(`img`,{alt:``,src:s}):null}function qe({source:e,video:t,height:n,offset:r,onCancel:i,onSave:o}){let s=a(),c=(0,D.useRef)(null),l=(0,D.useRef)(null),u=(0,D.useRef)(!1),[d,f]=(0,D.useState)(null),[p,m]=(0,D.useState)(null),[h,g]=(0,D.useState)(0),_=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?f({width:1920,height:1080}):n>0&&r>0&&f({width:n,height:r}),i.width>0&&i.height>0&&m({width:i.width,height:i.height})},ee=p&&d?Math.min(p.height,n*(p.width/d.width)):0,v=Math.max(0,(p?.height??0)-ee);(0,D.useEffect)(()=>{p&&d&&!u.current&&(u.current=!0,g(Math.min(v,Math.max(0,r*v))))},[p,d,v,r]),(0,D.useEffect)(()=>{let e=()=>_();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,D.useEffect)(()=>{let e=window.requestAnimationFrame(_);return()=>window.cancelAnimationFrame(e)},[e,t]);let y=e=>{l.current={y:e.clientY,top:h},e.currentTarget.setPointerCapture(e.pointerId)},te=e=>{let t=l.current;t&&g(Math.min(v,Math.max(0,t.top+e.clientY-t.y)))},ne=e=>{l.current=null,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)};return(0,O.jsx)(pt,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,O.jsxs)(mt,{children:[(0,O.jsxs)(ht,{children:[(0,O.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,O.jsx)(St,{onClick:i,title:s(`cancel`),type:`button`,children:(0,O.jsx)(w,{size:12})})]}),(0,O.jsx)(gt,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,O.jsxs)(_t,{children:[t?(0,O.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{_(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,O.jsx)(`img`,{alt:``,draggable:!1,onLoad:_,ref:e=>{c.current=e},src:e}),ee>0&&(0,O.jsx)(vt,{onPointerCancel:ne,onPointerDown:y,onPointerMove:te,onPointerUp:ne,style:{height:ee,top:h},children:(0,O.jsx)(yt,{})})]}),(0,O.jsxs)(bt,{children:[(0,O.jsx)(xt,{onClick:i,type:`button`,children:s(`cancel`)}),(0,O.jsx)(xt,{$primary:!0,onClick:()=>o(v>0?h/v:r),type:`button`,children:s(`save`)})]})]})})}var Je=150,Ye=120,k=200,Xe=e.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: ${({$flush:e})=>e?`0 26px 34px`:`14px 26px 34px`};
`,Ze=e.div`
    position: relative;
    margin: 0 -26px 0;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,Qe=e.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(100% + ${k}px);
    overflow: hidden;
    pointer-events: none;
    /* Opaque for the whole frame, then a long fade over the extra strip. The stops use the frame
       height, not a percentage, so a tall banner never fades inside its own picture. */
    -webkit-mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${k}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(k*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(k*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(k*.18)}px),
    transparent 100%);
    mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${k}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(k*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(k*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(k*.18)}px),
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
`,$e=e.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${Je}px);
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
`,et=e.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,tt=e.section`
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
`,nt=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,rt=e.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,it=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,at=e.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,ot=e.input`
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
`,st=e.button`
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
`,ct=e.div`
    position: relative;
    width: 132px;
    height: 72px;
`,lt=e.button`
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
`,ut=e.button`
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
`,dt=e.span`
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
`,ft=e.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,pt=e.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,mt=e.div`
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
`,ht=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,gt=e.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,_t=e.div`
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
`,vt=e.div`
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
`,yt=e.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,bt=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,xt=e.button`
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
`,St=e.button`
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
`,Ct=e.button`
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
`,wt=e.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?s`
            position: absolute;
            z-index: 10;
            top: 10px;
            right: 18px;
            padding: 4px;
            ${Ae}
        `:`padding-bottom: 14px;`}
`,Tt=e.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Et=e.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,A=e.button`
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
`,Dt=e.div`
    position: relative;
    display: inline-flex;
`,Ot=e.div`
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
`,kt=e.button`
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
`,At=e.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,jt=e.section`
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
`,Mt=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Nt=e.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Pt=e.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Ft=e.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,It=e.input`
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
`,j=e.button`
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
`,Lt=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,Rt=e.div`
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
    transition: background 130ms ease, border-color 130ms ease, transform 140ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 140ms ease;

    ${({$selected:e})=>e?`box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);`:``}
    &:hover {
        border-color: ${({$plain:e})=>e?`var(--border-color)`:`var(--border-color-hover)`};
        background: ${({$plain:e})=>e?`var(--bg-card)`:`var(--bg-card-hover)`};
        box-shadow: ${({$plain:e})=>e?`none`:`0 8px 20px rgba(0, 0, 0, 0.22)`};
        transform: ${({$plain:e})=>e?`none`:`translateY(-1px)`};
    }
`,M=e.span`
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
`,N=e.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,P=e.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,zt=e.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,F=e.button`
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 7px 10px;
    border: 1px solid ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$selected:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    text-align: left;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }
`,I=e.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,Bt=e.button`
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

    strong {
        font-size: ${({$row:e})=>e?`12.5px`:`13px`};
        font-weight: ${({$row:e})=>e?500:600};
    }

    &:hover {
        border-color: var(--border-color-focus);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,Vt=e.span`
    width: 100px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,Ht=e.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 3px;
    background: ${({$tone:e})=>e};
`,Ut=e.div`
    display: flex;
    flex-direction: column;
    height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow: hidden;

    & > div {
        min-height: 0;
    }
`,Wt=e.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,Gt=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 4px;
`,Kt=e.button`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 7px 9px;
    border: 1px solid ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`var(--bg-card)`};
    color: ${({$selected:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;
    content-visibility: auto;
    contain-intrinsic-size: auto 35px;

    span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    img {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
        object-fit: contain;
    }

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }

    &:hover {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,qt=e.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,Jt=e.button`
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
`,Yt=e.button`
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
`,Xt=e.button`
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
`,L=e.span`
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
    }
`,R=e.button`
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
`,Zt=e.p`
    margin-bottom: 12px;
    padding: 8px 10px;
    border: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: var(--radius-sm);
    background: rgba(251, 191, 36, 0.08);
    font-size: 12px;
    color: #fcd34d;
`,z=e.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`,Qt=e.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,$t=e.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,en=e.input`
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
`,tn=e.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${Ie}
`,nn=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,rn=e.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,an=e.span`
    margin-left: auto;
    padding: 1px 7px;
    border-radius: 999px;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
    font-size: 9.5px;
    white-space: nowrap;
`,on=e.button`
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
`;function B({theme:e,places:t,drives:r,recent:i,recentLimit:o,homePath:s,historyVersion:m,onOpen:h,onPlacesChanged:g,onRecentCleared:ee,onLayoutChanged:te,onHistoryChanged:ie,onDrivesChanged:Ae,visibilityVersion:Ie=0,find:Ge,onSearchMatches:Je,readOnly:pt=!1,onPick:mt,selectCards:ht=!1,onSelectionChange:gt,onAddToTray:_t,onAddFavorite:vt,onRemoveFavorite:yt,favoritePaths:bt,onExtractArchive:xt,onOpenAsArchive:St,onAddToStartMenu:Ut,settingsVersion:Gt=0,platform:Kt}){let L=a(),R=ce(),[B,un]=(0,D.useState)(!1),[V,dn]=(0,D.useState)(null),H=V?.overviewBanner??null,U=H?.startsWith(`builtin:`)??!1,fn=H?.startsWith(`url:`)?H.slice(4):ze(H)?H:null,pn=U||fn?``:H??``,mn=U?``:fn?fn.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:pn.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,hn=U?be(H):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(mn),gn=_(pn.length>0?pn:null,0,mn?`.${mn}`:``),_n=H?ge(H,e)??fn??gn:null,[vn,yn]=(0,D.useState)(``),[W,G]=(0,D.useState)(null),[bn,xn]=(0,D.useState)(!1),[Sn,Cn]=(0,D.useState)(null),[K,q]=(0,D.useState)(null),[wn,Tn]=(0,D.useState)(null),[En,Dn]=(0,D.useState)([]),[On,kn]=(0,D.useState)(null),[An,jn]=(0,D.useState)(``),[J,Mn]=(0,D.useState)(null),[Nn,Pn]=(0,D.useState)(null),Fn=ne(`overview`),[In,Ln]=(0,D.useState)(null),[Rn,zn]=(0,D.useState)(null),Bn=(0,D.useRef)(null),Vn=(0,D.useRef)(null),Hn=(0,D.useRef)(null),Un=(0,D.useRef)(null),Wn=(0,D.useRef)(null),Gn=Rn??V?.overviewBannerHeight??c().overviewBannerHeight,[Kn,qn]=(0,D.useState)(0),[Jn,Yn]=(0,D.useState)(null),Xn=Math.min(1,Math.max(0,V?.overviewBannerOffset??c().overviewBannerOffset)),Zn=Gn+k,Qn=Jn&&Kn>0?Jn.height*(Kn/Jn.width):Zn,$n=Qn>0&&Qn<Zn+240?(Zn+240)/Qn:1,er=Math.max(1,Math.round(Kn*$n)),tr=Math.max(0,Qn*$n-Zn),nr=Math.min(Ye,tr/2,Math.max(20,Gn*.42)),rr=nr+Xn*Math.max(0,tr-nr*2),[ir,ar]=(0,D.useState)(!1),Y=(e,t=!1)=>ht?(Mn(e),Pn({path:e,isDirectory:t}),gt?.([e]),!0):!1,X=(e,t,n)=>{e.preventDefault(),e.stopPropagation(),Mn(t),Pn({path:t,isDirectory:n}),Ln({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n}})};(0,D.useEffect)(()=>(se(`overview`,Nn?(e,t)=>Ln({x:e,y:t,target:Nn}):null),()=>se(`overview`,null)),[Nn]);let or=(e,t)=>h(e,t);(0,D.useEffect)(()=>{d().then(dn,()=>dn(null))},[Gt]),(0,D.useEffect)(()=>{if(n.available)return de().then(Dn,()=>void 0),n.on(e=>{e.type===`share.peers`&&le().then(Dn,()=>void 0)})},[]),(0,D.useEffect)(()=>{let e=Hn.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,D.useEffect)(()=>{if(U&&!hn){Yn({width:1920,height:1080});return}Yn(null);let e=Wn.current;e?.complete&&e.naturalWidth>0&&Yn({width:e.naturalWidth,height:e.naturalHeight})},[H,U,hn]),(0,D.useEffect)(()=>{let e=Un.current;if(!e)return;let t=()=>qn(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[V?.overviewBanner]),(0,D.useEffect)(()=>{if(!W)return;let e=()=>G(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||G(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[W]),(0,D.useEffect)(()=>{if(!bn)return;let e=()=>xn(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[bn]);let Z=ue(V),Q=Z.map(e=>e.id),sr=(0,D.useRef)(null),cr=e=>W?.kind===`panel`&&W.id===e,lr=e=>W?.kind===`place`&&W.id===e;(0,D.useEffect)(()=>{if(!n.available)return;let e=Z.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path??s).filter(e=>e.length>0);return n.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>n.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),s]),Se(sr,Ge??null,`section`,Je??(()=>void 0),[i.length,t.length,r.length,Ie]);let ur=async(e,t)=>{let n={...V?.placeIcons};t?n[e]=t:delete n[e],G(null),await $({placeIcons:n}),g(await l())},dr=async(e,t)=>{let n={...V?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],q(null),await $({placeNames:n}),g(await l())},fr=e=>{Tn(null),Cn({drive:e,label:e.label||`Local Disk`})},pr=async()=>{if(!Sn)return;let{drive:e,label:t}=Sn;Cn(null);let n=await p(e.name,t.trim());n.ok?(Tn(null),Ae?.()):Tn(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},mr=Kt===`windows`,hr=V?.overviewColumns??c().overviewColumns,$=async e=>{if(!V)return;let t={...V,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};dn(await f(t)),te?.()},gr=async()=>{await $({overviewPanels:[...me],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),g(await l()),un(!1)},_r=async()=>{let e=await fe([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=V?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},vr=async()=>{let e=vn.trim();if(!V||!ze(e))return;let t=V.overviewBanners??[];yn(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},yr=()=>void $({overviewBanner:null}),br=e=>void $({overviewBanners:(V?.overviewBanners??[]).filter(t=>t!==e),...V?.overviewBanner===e||V?.overviewBanner===`url:${e}`?{overviewBanner:null}:{}}),xr=e=>{Bn.current={y:e.clientY,height:Gn},e.currentTarget.setPointerCapture(e.pointerId)},Sr=e=>{let t=Bn.current;if(!t)return;let n=Math.min(900,Math.max(120,t.height+e.clientY-t.y));Vn.current=n,zn(n)},Cr=e=>{Bn.current=null,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId),Vn.current!==null&&($({overviewBannerHeight:Vn.current}),Vn.current=null)},wr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Tr=(e,t)=>{let n={...V?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},Er=(e,t)=>void $({overviewViews:{...V?.overviewViews,[e]:t}}),Dr=e=>{let t=V?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Or=e=>{G(null);let t=t=>{let n={...t};return delete n[e],n},n=V?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(V?.overviewTitles),overviewViews:t(V?.overviewViews),overviewIcons:t(V?.overviewIcons),panelPlaces:t(V?.panelPlaces)})},kr=(e,t)=>{let n={...V?.overviewIcons};t?n[e]=t:delete n[e],G(null),$({overviewIcons:n})},Ar=async e=>{if(!V)return;if(e===`folder`){let e=await re();if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},jr=async e=>{let n=await re();if(!n)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...t.map(e=>e.path),n])]}),g(await l());return}let r=e.places??[];r.some(e=>E(e,n))||await $({panelPlaces:{...V?.panelPlaces,[e.id]:[...r,n]}})},Mr=async(e,n)=>{G(null),e.id===`quick`?(await $({quickAccess:t.filter(e=>!E(e.path,n)).map(e=>e.path)}),g(await l())):await $({panelPlaces:{...V?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!E(e,n))}})},Nr=async(e,n,r)=>{if(E(n,r))return;let i=e.id===`quick`?t.map(e=>e.path):e.places??[],a=i.findIndex(e=>E(e,n)),o=i.findIndex(e=>E(e,r));if(a<0||o<0)return;let s=[...i],[c]=s.splice(a,1);s.splice(o,0,c),e.id===`quick`?(await $({quickAccess:s}),g(await l())):await $({panelPlaces:{...V?.panelPlaces,[e.id]:s}})},Pr=(e,t)=>({draggable:B,onDragOver:e=>{B&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{B&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{B&&(n.preventDefault(),Nr(e,n.dataTransfer.getData(`text/plain`),t))}}),Fr=e=>e.id===`quick`?t:(e.places??[]).map(e=>{let n=t.find(t=>E(t.path,e));return{name:V?.placeNames?.[e]??n?.name??(Ue(e)||e),path:e,kind:`folder`,icon:n?.icon??V?.placeIcons?.[e]??null}}),Ir=e=>{if(i.length===0)return(0,O.jsx)(z,{children:L(`files_and_folders_you_open_show_up_here`)});let t=i.slice(0,o);return e.view===`grid`?(0,O.jsx)(Lt,{children:t.map(e=>{let t=b(R,e.path);return(0,O.jsxs)(Rt,{$plain:!1,$selected:J===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?h(e.path,S(t)):u(e.path))},onDoubleClick:()=>h(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,children:[(0,O.jsx)(M,{children:t&&R.useIcons?(0,O.jsx)(C,{place:t,size:18}):(0,O.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,O.jsxs)(N,{children:[(0,O.jsx)(`strong`,{children:t?.name||e.name}),(0,O.jsx)(P,{children:e.path})]})]},e.path)})}):(0,O.jsx)(zt,{children:t.map(e=>{let t=b(R,e.path);return(0,O.jsxs)(F,{$selected:J===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?h(e.path,S(t)):u(e.path))},onDoubleClick:()=>h(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&R.useIcons?(0,O.jsx)(C,{place:t,size:15}):(0,O.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:t?.name||e.name}),(0,O.jsx)(P,{children:e.path})]})]},e.path)})})},Lr=e=>{let t=V?.favorites??[],n=async e=>{await $({favorites:t.filter(t=>t.path!==e)})},r=async(e,n)=>{e&&!t.some(t=>E(t.path,e))&&await $({favorites:[...t,{path:e,name:Ue(e)||e,isDirectory:n}]})},i=(e,t,n)=>{B||Y(t,n)||(n?h(t,S(e)):u(t))},a=B?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(Bt,{$row:e.view===`list`,onClick:()=>void fe().then(e=>r(e,!1)),title:L(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,O.jsx)(T,{size:15}):(0,O.jsx)(M,{children:(0,O.jsx)(T,{size:15})}),e.view===`list`?(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:L(`add_file`)}),(0,O.jsx)(P,{children:L(`pin_any_file_here`)})]}):(0,O.jsxs)(N,{children:[(0,O.jsx)(`strong`,{children:L(`add_file`)}),(0,O.jsx)(P,{children:L(`pin_any_file_here`)})]})]}),(0,O.jsxs)(Bt,{$row:e.view===`list`,onClick:()=>void re().then(e=>r(e,!0)),title:L(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,O.jsx)(T,{size:15}):(0,O.jsx)(M,{children:(0,O.jsx)(T,{size:15})}),e.view===`list`?(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:L(`add_folder`)}),(0,O.jsx)(P,{children:L(`pin_any_folder_here`)})]}):(0,O.jsxs)(N,{children:[(0,O.jsx)(`strong`,{children:L(`add_folder`)}),(0,O.jsx)(P,{children:L(`pin_any_folder_here`)})]})]})]}):null;return t.length===0&&!B?(0,O.jsx)(z,{children:L(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,O.jsxs)(Lt,{children:[t.map(e=>{let t=b(R,e.path);return(0,O.jsxs)(Rt,{$plain:B,$selected:J===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!B&&h(e.path,!1),onContextMenu:t=>!B&&X(t,e.path,e.isDirectory),title:e.path,children:[B&&(0,O.jsx)(Yt,{onClick:t=>{t.stopPropagation(),n(e.path)},title:L(`remove_from_favorites`),type:`button`,children:(0,O.jsx)(w,{size:11})}),(0,O.jsx)(M,{children:t&&R.useIcons?(0,O.jsx)(C,{place:t,size:18}):(0,O.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,O.jsxs)(N,{children:[(0,O.jsx)(`strong`,{children:t?.name||e.name}),(0,O.jsx)(P,{children:e.path})]})]},e.path)}),a]}):(0,O.jsxs)(zt,{children:[t.map(e=>{let t=b(R,e.path);return(0,O.jsxs)(F,{$selected:J===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!B&&h(e.path,!1),onContextMenu:t=>!B&&X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&R.useIcons?(0,O.jsx)(C,{place:t,size:15}):(0,O.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:t?.name||e.name}),(0,O.jsx)(P,{children:e.path})]}),B&&(0,O.jsx)(Yt,{$inline:!0,onClick:t=>{t.stopPropagation(),n(e.path)},title:L(`remove_from_favorites`),type:`button`,children:(0,O.jsx)(w,{size:11})})]},e.path)}),a]})},Rr=e=>{if(r.length===0)return(0,O.jsx)(z,{children:L(`no_drives_are_available`)});let t=r.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=Sn?.drive.name===t.name,i=r?(0,O.jsx)(sn,{maxLength:32,onCancel:()=>Cn(null),onChange:e=>Cn({...Sn,label:e}),onCommit:()=>void pr(),value:Sn?.label??``}):(0,O.jsx)(O.Fragment,{children:Ve(t)}),a=!r&&B&&mr&&(0,O.jsx)(Xt,{onClick:e=>{e.stopPropagation(),fr(t)},title:L(`rename_volume`),type:`button`,children:(0,O.jsx)(Pe,{size:11})}),o=(0,O.jsx)(P,{children:L(`free_free_of_total`,{free:He(t.freeSpace),total:He(t.totalSize)})});return e.view===`grid`?(0,O.jsxs)(Rt,{$plain:!1,$selected:J===t.name,onClick:e=>{!r&&Y(t.name,!0)||r||h(t.name,S(e))},onDoubleClick:()=>!r&&h(t.name,!1),onContextMenu:e=>!r&&X(e,t.name,!0),title:t.name,children:[(0,O.jsx)(M,{children:(0,O.jsx)(Te,{size:18})}),(0,O.jsxs)(N,{children:[(0,O.jsxs)(`strong`,{children:[i,r&&Be(t),a]}),o]})]},t.name):(0,O.jsxs)(F,{as:r?`div`:`button`,$selected:J===t.name,onClick:r?void 0:e=>{Y(t.name,!0)||h(t.name,S(e))},onDoubleClick:r?void 0:()=>h(t.name,!1),onContextMenu:r?void 0:e=>X(e,t.name,!0),title:t.name,type:r?void 0:`button`,children:[(0,O.jsx)(Te,{size:18}),(0,O.jsxs)(I,{children:[(0,O.jsxs)(`strong`,{children:[i,r&&Be(t),a]}),o]}),(0,O.jsx)(Vt,{children:(0,O.jsx)(Ht,{$used:n,$tone:Re(n)})})]},t.name)});return e.view===`grid`?(0,O.jsx)(Lt,{children:t}):(0,O.jsx)(zt,{children:t})},zr=()=>{let e=async e=>{kn(e.id);try{await ae(e.host,e.port)}finally{kn(null)}},t=async()=>{let e=An.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){kn(`manual`);try{await ae(n,r)}finally{kn(null)}}};return(0,O.jsxs)(Qt,{children:[(0,O.jsxs)($t,{children:[(0,O.jsx)(en,{onChange:e=>jn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&t()},placeholder:L(`address_e_g_192_168_1_20_45701`),value:An}),(0,O.jsx)(on,{disabled:On!==null||!An.includes(`:`),onClick:()=>void t(),type:`button`,children:L(On===`manual`?`pairing`:`pair_by_address`)})]}),En.length===0&&(0,O.jsx)(z,{children:L(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),En.map(t=>(0,O.jsxs)(tn,{children:[(0,O.jsxs)(nn,{children:[(0,O.jsx)(Ee,{size:14}),(0,O.jsx)(rn,{title:t.host,children:t.name}),(0,O.jsx)(an,{$online:t.online,children:t.paired?t.online?L(`paired`):L(`offline`):L(`not_paired`)}),!t.paired&&t.online&&(0,O.jsx)(on,{disabled:On===t.id,onClick:()=>void e(t),type:`button`,children:On===t.id?L(`pairing`):L(`pair`)})]}),t.paired&&t.shares.length===0&&(0,O.jsx)(P,{children:L(`no_folders_are_shared_with_the_app_on_this_device`)}),t.shares.map(e=>(0,O.jsxs)(F,{onClick:n=>h(pe(t.id,e.id),S(n)),title:`${t.name} · ${e.name}`,type:`button`,children:[(0,O.jsx)(Ee,{size:14}),(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:e.name}),(0,O.jsx)(P,{children:t.name})]}),(0,O.jsx)(Oe,{size:12})]},e.id))]},t.id))]})},Br=e=>{switch(e.kind){case`share`:return zr();case`favorites`:return Lr(e);case`quick`:{let t=Fr(e);return!B&&t.length===0?(0,O.jsx)(z,{children:L(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,O.jsxs)(Lt,{children:[t.map(t=>(0,O.jsxs)(Rt,{$plain:B,$selected:J===t.path,...Pr(e,t.path),onClick:e=>{!B&&!Y(t.path,!0)&&h(t.path,S(e))},onDoubleClick:()=>!B&&h(t.path,!1),onContextMenu:e=>!B&&X(e,t.path,!0),title:t.path,children:[B&&(0,O.jsx)(Yt,{onClick:n=>{n.stopPropagation(),Mr(e,t.path)},title:L(`remove_from_quick_access`),type:`button`,children:(0,O.jsx)(w,{size:11})}),(0,O.jsxs)(qt,{children:[B?(0,O.jsx)(Jt,{onClick:e=>{e.stopPropagation(),G(lr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:L(`change_icon`),type:`button`,children:(0,O.jsx)(M,{children:(0,O.jsx)(C,{place:t})})}):(0,O.jsx)(M,{children:(0,O.jsx)(C,{place:t})}),lr(t.path)&&(0,O.jsx)(ve,{onPick:e=>void ur(t.path,e),value:V?.placeIcons?.[t.path]??t.icon})]}),(0,O.jsxs)(N,{children:[K?.path===t.path?(0,O.jsx)(`strong`,{children:(0,O.jsx)(sn,{onCancel:()=>q(null),onChange:e=>q({path:t.path,name:e}),onCommit:()=>void dr(t.path,K?.name??``),value:K?.name??``})}):(0,O.jsxs)(`strong`,{children:[t.name,B&&(0,O.jsx)(Xt,{onClick:e=>{e.stopPropagation(),G(null),q({path:t.path,name:t.name})},title:L(`rename_folder`),type:`button`,children:(0,O.jsx)(Pe,{size:11})})]}),(0,O.jsx)(P,{children:t.path})]})]},t.path)),B&&(0,O.jsxs)(Bt,{onClick:()=>void jr(e),title:L(`pin_a_folder_here`),type:`button`,children:[(0,O.jsx)(M,{children:(0,O.jsx)(T,{size:15})}),(0,O.jsxs)(N,{children:[(0,O.jsx)(`strong`,{children:L(`add_folder`)}),(0,O.jsx)(P,{children:L(`pin_a_directory_here`)})]})]})]}):(0,O.jsxs)(zt,{children:[t.map(t=>(0,O.jsxs)(F,{$selected:J===t.path,...Pr(e,t.path),onClick:e=>{!B&&!Y(t.path,!0)&&h(t.path,S(e))},onDoubleClick:()=>!B&&h(t.path,!1),onContextMenu:e=>!B&&X(e,t.path,!0),title:t.path,type:`button`,children:[(0,O.jsxs)(qt,{children:[B?(0,O.jsx)(Jt,{onClick:e=>{e.stopPropagation(),G(lr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:L(`change_icon`),type:`button`,children:(0,O.jsx)(C,{place:t,size:15})}):(0,O.jsx)(C,{place:t,size:15}),lr(t.path)&&(0,O.jsx)(ve,{onPick:e=>void ur(t.path,e),value:V?.placeIcons?.[t.path]??t.icon})]}),(0,O.jsxs)(I,{children:[K?.path===t.path?(0,O.jsx)(`strong`,{children:(0,O.jsx)(sn,{onCancel:()=>q(null),onChange:e=>q({path:t.path,name:e}),onCommit:()=>void dr(t.path,K?.name??``),value:K?.name??``})}):(0,O.jsxs)(`strong`,{children:[t.name,B&&(0,O.jsx)(Xt,{onClick:e=>{e.stopPropagation(),G(null),q({path:t.path,name:t.name})},title:L(`rename_folder`),type:`button`,children:(0,O.jsx)(Pe,{size:11})})]}),(0,O.jsx)(P,{children:t.path})]}),B&&(0,O.jsx)(Yt,{$inline:!0,onClick:n=>{n.stopPropagation(),Mr(e,t.path)},title:L(`remove_from_quick_access`),type:`button`,children:(0,O.jsx)(w,{size:11})})]},t.path)),B&&(0,O.jsxs)(Bt,{$row:!0,onClick:()=>void jr(e),title:L(`pin_a_folder_here`),type:`button`,children:[(0,O.jsx)(T,{size:15}),(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:L(`add_folder`)}),(0,O.jsx)(P,{children:L(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,O.jsx)(cn,{mode:e.view,onContextMenu:X,onOpen:h,onSelectionChange:gt,selectCards:ht,version:m});case`recent`:return Ir(e);case`drives`:return Rr(e);default:return(0,O.jsx)(ln,{mode:e.view,onContextMenu:X,onOpen:h,onPick:mt,onSelectionChange:gt,selectCards:ht,openOnSingleClick:V?.openOnSingleClick??c().openOnSingleClick,path:e.path??s,platform:Kt,selectionMenuId:`overview:${e.id}`,showCheckboxes:V?.showCheckboxes??c().showCheckboxes,visibilityVersion:Ie})}};return(0,O.jsxs)(Xe,{$flush:!!V?.overviewBanner,ref:Hn,children:[!pt&&(0,O.jsxs)(wt,{$overlay:!!V?.overviewBanner,children:[(0,O.jsx)(Tt,{role:`group`,title:L(`columns`),children:[1,2,3,4,5].map(e=>(0,O.jsx)(Et,{$active:hr===e,onClick:()=>void $({overviewColumns:e}),title:We(L,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),B&&(0,O.jsxs)(Dt,{children:[(0,O.jsxs)(A,{onClick:()=>xn(e=>!e),onPointerDown:e=>e.stopPropagation(),title:L(`add_a_panel`),type:`button`,children:[(0,O.jsx)(T,{size:12}),L(`add_panel`)]}),bn&&(0,O.jsx)(Ot,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`home`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,O.jsx)(kt,{onClick:()=>{xn(!1),Ar(e)},type:`button`,children:L(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`home`?`home`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),B&&(0,O.jsxs)(A,{onClick:()=>void gr(),title:L(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,O.jsx)(je,{size:12}),L(`restore_default_panels`)]}),Fn.available&&(0,O.jsx)(j,{onClick:e=>Fn.open(e.clientX,e.clientY),title:L(`selection_menu`),type:`button`,children:(0,O.jsx)(Fe,{size:14})}),(0,O.jsxs)(A,{onClick:()=>{un(e=>!e),xn(!1),G(null),q(null),Cn(null)},title:L(B?`done`:`edit`),type:`button`,children:[B?(0,O.jsx)(Ce,{size:13}):(0,O.jsx)(Pe,{size:13}),L(B?`done`:`edit`)]})]}),wn&&(0,O.jsx)(Zt,{children:wn}),V?.overviewBanner&&(0,O.jsxs)(Ze,{ref:Un,style:{height:`${Gn}px`,"--banner-image-width":`${er}px`,"--banner-image-shift":`${rr}px`,"--banner-travel":`${nr}px`,"--banner-overlap":`0px`},children:[(0,O.jsx)(Qe,{children:hn?(0,O.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&Yn({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:_n??void 0}):(0,O.jsx)(`img`,{alt:``,onLoad:e=>{let t=U?1920:e.currentTarget.naturalWidth||1920,n=U?1080:e.currentTarget.naturalHeight||1080;Yn({width:t,height:n})},ref:Wn,src:_n??void 0})}),B&&(0,O.jsx)($e,{onDoubleClick:()=>{Vn.current=null,zn(null),$({overviewBannerHeight:220})},onPointerCancel:Cr,onPointerDown:xr,onPointerMove:Sr,onPointerUp:Cr,title:L(`drag_to_resize_double_click_to_reset`)})]}),(0,O.jsxs)(et,{$offset:V?.overviewBanner?100:0,children:[B&&(0,O.jsxs)(tt,{children:[(0,O.jsxs)(nt,{children:[(0,O.jsx)(rt,{children:L(`banners`)}),V?.overviewBanner&&(0,O.jsxs)(A,{onClick:()=>ar(!0),title:L(`adjust_framing`),type:`button`,children:[(0,O.jsx)(Pe,{size:12}),L(`adjust_framing`)]})]}),(0,O.jsxs)(it,{children:[(0,O.jsx)(ct,{children:(0,O.jsx)(lt,{$active:!V?.overviewBanner,onClick:yr,title:L(`no_banner`),type:`button`,children:(0,O.jsxs)(ft,{children:[(0,O.jsx)(w,{size:16}),(0,O.jsx)(`span`,{children:L(`no_banner`)})]})})}),xe.map(t=>(0,O.jsx)(ct,{children:(0,O.jsx)(lt,{$active:V?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:`${L(t.concept)} · ${L(t.preset)}`,type:`button`,children:(0,O.jsx)(Ke,{source:t.id,theme:e})})},t.id)),ye.map(t=>(0,O.jsx)(ct,{children:(0,O.jsxs)(lt,{$active:V?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:L(t.name),type:`button`,children:[(0,O.jsx)(Ke,{poster:t.poster,source:t.id,theme:e}),(0,O.jsx)(dt,{children:(0,O.jsx)(we,{size:11})})]})},t.id)),(V?.overviewBanners??[]).map(t=>(0,O.jsxs)(ct,{children:[(0,O.jsx)(lt,{$active:V?.overviewBanner===t||V?.overviewBanner===`url:${t}`,onClick:()=>void $({overviewBanner:ze(t)?`url:${t}`:t}),title:t,type:`button`,children:(0,O.jsx)(Ke,{source:t,theme:e})}),(0,O.jsx)(ut,{onClick:()=>br(t),title:L(`remove`),type:`button`,children:(0,O.jsx)(w,{size:10})})]},t)),(0,O.jsxs)(Ct,{onClick:()=>void _r(),title:L(`add_banner`),type:`button`,children:[(0,O.jsx)(T,{size:18}),(0,O.jsx)(`span`,{children:L(`add_banner`)})]})]}),(0,O.jsxs)(at,{children:[(0,O.jsx)(ot,{onChange:e=>yn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&vr()},placeholder:`https://…`,value:vn}),(0,O.jsx)(st,{disabled:!ze(vn),onClick:()=>void vr(),type:`button`,children:L(`add_url`)})]})]}),(0,O.jsx)(At,{ref:sr,$columns:hr,children:Z.map(e=>{let t=Q.indexOf(e.id);return(0,O.jsxs)(jt,{children:[(0,O.jsxs)(Mt,{children:[(0,O.jsxs)(Nt,{children:[(0,O.jsxs)(qt,{children:[B?(0,O.jsx)(Jt,{onClick:()=>G(cr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:L(`change_icon`),type:`button`,children:(0,O.jsx)(he,{panel:e,size:15})}):(0,O.jsx)(he,{panel:e,size:15}),cr(e.id)&&(0,O.jsx)(ve,{onPick:t=>kr(e.id,t),value:e.icon})]}),B?(0,O.jsx)(It,{defaultValue:e.title,onBlur:t=>Tr(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,O.jsx)(Ft,{children:L(e.title)})]}),(0,O.jsxs)(Pt,{children:[!B&&e.kind===`recent`&&(0,O.jsx)(A,{onClick:()=>void y().then(ee),title:L(`clear`),type:`button`,children:L(`clear`)}),!B&&e.kind===`frequent`&&(0,O.jsx)(A,{onClick:()=>void v().then(()=>ie?.()),title:L(`clear_the_frequent_list`),type:`button`,children:L(`clear`)}),!B&&(e.kind===`home`||e.kind===`folder`)&&(0,O.jsx)(A,{onClick:()=>h(e.path??s),title:L(`open_folder`),type:`button`,children:L(`open`)}),B&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(j,{$active:e.pinned,onClick:()=>Dr(e.id),title:e.pinned?L(`unpin_from_the_sidebar`):L(`pin_to_the_sidebar`),type:`button`,children:(0,O.jsx)(Me,{size:12})}),(0,O.jsx)(j,{$active:e.view===`list`,onClick:()=>Er(e.id,`list`),title:L(`list`),type:`button`,children:(0,O.jsx)(Ne,{size:13})}),(0,O.jsx)(j,{$active:e.view===`grid`,onClick:()=>Er(e.id,`grid`),title:L(`grid`),type:`button`,children:(0,O.jsx)(De,{size:13})}),(0,O.jsx)(j,{disabled:t===0,onClick:()=>wr(e.id,-1),title:L(`move_up`),type:`button`,children:(0,O.jsx)(ke,{size:12})}),(0,O.jsx)(j,{disabled:t===Q.length-1,onClick:()=>wr(e.id,1),title:L(`move_down`),type:`button`,children:(0,O.jsx)(ke,{size:12})}),(0,O.jsx)(j,{onClick:()=>Or(e.id),title:L(`remove_panel`),type:`button`,children:(0,O.jsx)(w,{size:12})})]})]})]}),e.kind===`home`||e.kind===`folder`?Br(e):(0,O.jsx)(Wt,{children:Br(e)})]},e.id)})})]}),ir&&_n&&(0,O.jsx)(qe,{height:Gn,offset:Xn,onCancel:()=>ar(!1),onSave:e=>{$({overviewBannerOffset:e}),ar(!1)},source:_n,video:hn}),In&&(0,O.jsx)(_e,{directory:s,menu:{x:In.x,y:In.y,paths:[In.target.path]},onClose:()=>Ln(null),onCopy:(e,t)=>void Le(e,t),onAddToTray:_t,onAddFavorite:vt,onRemoveFavorite:yt,favoritePaths:bt,onExtractArchive:xt,onOpenAsArchive:St,onAddToStartMenu:Ut,onOpen:or,onOpenFile:e=>mt?mt(e):void u(e),shortcuts:oe(),target:In.target})]})}function sn({value:e,onChange:t,onCommit:n,onCancel:r,maxLength:i=120}){let o=a();return(0,O.jsxs)(L,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,O.jsx)(`input`,{autoFocus:!0,maxLength:i,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&r()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,O.jsx)(R,{onClick:r,title:o(`cancel`),type:`button`,children:(0,O.jsx)(w,{size:11})}),(0,O.jsx)(R,{$apply:!0,onClick:n,title:o(`rename_volume`),type:`button`,children:(0,O.jsx)(Ce,{size:12})})]})}function cn({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:o}){let s=a(),[c,l]=(0,D.useState)(null),[u,d]=(0,D.useState)(null),f=ce(),p=e=>i?(d(e),r?.([e]),!0):!1;if((0,D.useEffect)(()=>{h().then(l,()=>l([]))},[o]),!c)return(0,O.jsx)(z,{children:s(`reading`)});if(c.length===0)return(0,O.jsx)(z,{children:s(`folders_you_open_often_show_up_here`)});let m=e=>We(s,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,O.jsx)(Lt,{children:c.map(e=>{let r=b(f,e.path);return(0,O.jsxs)(Rt,{$plain:!1,$selected:u===e.path,onClick:n=>{p(e.path)||t(e.path,S(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,O.jsx)(M,{children:r&&f.useIcons?(0,O.jsx)(C,{place:r,size:18}):(0,O.jsx)(x,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,O.jsxs)(N,{children:[(0,O.jsx)(`strong`,{children:r?.name||e.name}),(0,O.jsx)(P,{children:m(e)})]})]},e.path)})}):(0,O.jsx)(zt,{children:c.map(e=>{let r=b(f,e.path);return(0,O.jsxs)(F,{$selected:u===e.path,onClick:n=>{p(e.path)||t(e.path,S(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&f.useIcons?(0,O.jsx)(C,{place:r,size:15}):(0,O.jsx)(x,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:r?.name||e.name}),(0,O.jsx)(P,{children:m(e)})]})]},e.path)})})}function ln({path:e,mode:t,onOpen:r,onContextMenu:i,onPick:o,onSelectionChange:s,selectCards:c=!1,selectionMenuId:l,showCheckboxes:d,openOnSingleClick:f,visibilityVersion:p,platform:h}){let _=a(),[v,y]=(0,D.useState)(null),[ne,re]=(0,D.useState)(null),ae=ce();return(0,D.useEffect)(()=>{e&&(y(null),m(e).then(y,()=>y(null)))},[e,p]),(0,D.useEffect)(()=>{if(n.available)return te(`fs.changed`,t=>{typeof t?.path==`string`&&E(t.path,e)&&m(e,!1).then(y,()=>void 0)})},[e]),v?t===`list`?(0,O.jsx)(Ut,{children:(0,O.jsx)(ie,{platform:h,error:null,listing:v,loading:!1,onOpen:r,onOpenFile:o??(e=>void u(e)),onRefresh:()=>void m(e,!1).then(y,()=>void 0),onRename:(e,t)=>y(n=>n&&{...n,entries:n.entries.map(n=>E(n.fullPath,e)?{...n,name:Ue(t),fullPath:t}:n)}),onSelectionChange:s,selectionMenuId:l,onSort:()=>void 0,openOnSingleClick:f,enableShortcuts:!1,showCheckboxes:d,showDetails:!1,showImages:!1,view:{...g(),columns:ee().columns??[]}})}):(0,O.jsx)(Wt,{children:v.entries.length===0?(0,O.jsx)(z,{children:_(`this_folder_is_empty`)}):(0,O.jsx)(Gt,{children:v.entries.map(e=>{let t=b(ae,e.fullPath);return(0,O.jsxs)(Kt,{$selected:ne===e.fullPath,onClick:t=>{c?(re(e.fullPath),s?.([e.fullPath])):e.isDirectory?r(e.fullPath,S(t)):u(e.fullPath)},onDoubleClick:()=>e.isDirectory?r(e.fullPath,!1):o?.(e.fullPath),onContextMenu:t=>i?.(t,e.fullPath,e.isDirectory),title:e.name,type:`button`,children:[t&&ae.useIcons?(0,O.jsx)(C,{place:t,size:16}):(0,O.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:16}),(0,O.jsx)(`span`,{children:t?.name||e.name})]},e.fullPath)})})}):(0,O.jsx)(z,{children:_(`reading`)})}export{Ge as n,B as t};