import{A as e,C as t,E as n,N as r,P as i,S as a,j as o}from"./dist-CYaT4qoF.js";import{A as s,D as c,N as l,Q as u,g as d,h as f,ht as p,m as ee,p as m,q as h,tt as g,w as _,z as v}from"./ConfirmDialog-BaReAls1.js";import{$t as te,A as y,E as ne,Ft as re,G as b,Kt as ie,L as ae,Nt as oe,O as se,Ot as ce,P as le,Q as ue,Qt as x,R as de,Ut as S,Vt as fe,W as pe,Wt as me,X as he,Y as C,Z as ge,Zt as _e,an as ve,b as ye,dn as w,et as be,ft as xe,it as Se,kt as Ce,mt as we,p as Te,rt as Ee,v as De,vt as T,x as Oe,xn as ke,xt as Ae,y as je,zt as Me}from"./main-BDtT2mXe.js";import{t as Ne}from"./textSearch-FJS5M4C7.js";import{r as Pe}from"./operations-BLbCfOjM.js";import{D as Fe,E,b as Ie,d as Le,f as Re,p as ze,u as Be,w as Ve}from"./theme-DZeTjFF1.js";var He=r({OverviewView:()=>on}),D=i(o(),1),O=t();function Ue({source:e,poster:t,theme:n}){let r=Ie(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=p(a,0,i?`.${i}`:``),s=t??ye(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,O.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,O.jsx)(`img`,{alt:``,src:s}):null}function We({source:e,video:t,height:n,offset:r,onCancel:i,onSave:o}){let s=a(),c=(0,D.useRef)(null),l=(0,D.useRef)(null),u=(0,D.useRef)(!1),[d,f]=(0,D.useState)(null),[p,ee]=(0,D.useState)(null),[m,h]=(0,D.useState)(0),g=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?f({width:1920,height:1080}):n>0&&r>0&&f({width:n,height:r}),i.width>0&&i.height>0&&ee({width:i.width,height:i.height})},_=p&&d?Math.min(p.height,n*(p.width/d.width)):0,v=Math.max(0,(p?.height??0)-_);(0,D.useEffect)(()=>{p&&d&&!u.current&&(u.current=!0,h(Math.min(v,Math.max(0,r*v))))},[p,d,v,r]),(0,D.useEffect)(()=>{let e=()=>g();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,D.useEffect)(()=>{let e=window.requestAnimationFrame(g);return()=>window.cancelAnimationFrame(e)},[e,t]);let te=e=>{l.current={y:e.clientY,top:m},e.currentTarget.setPointerCapture(e.pointerId)},y=e=>{let t=l.current;t&&h(Math.min(v,Math.max(0,t.top+e.clientY-t.y)))},ne=e=>{l.current=null,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)};return(0,O.jsx)(ut,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,O.jsxs)(dt,{children:[(0,O.jsxs)(ft,{children:[(0,O.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,O.jsx)(yt,{onClick:i,title:s(`cancel`),type:`button`,children:(0,O.jsx)(T,{size:12})})]}),(0,O.jsx)(pt,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,O.jsxs)(mt,{children:[t?(0,O.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{g(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,O.jsx)(`img`,{alt:``,draggable:!1,onLoad:g,ref:e=>{c.current=e},src:e}),_>0&&(0,O.jsx)(ht,{onPointerCancel:ne,onPointerDown:te,onPointerMove:y,onPointerUp:ne,style:{height:_,top:m},children:(0,O.jsx)(gt,{})})]}),(0,O.jsxs)(_t,{children:[(0,O.jsx)(vt,{onClick:i,type:`button`,children:s(`cancel`)}),(0,O.jsx)(vt,{$primary:!0,onClick:()=>o(v>0?m/v:r),type:`button`,children:s(`save`)})]})]})})}var Ge=150,Ke=120,k=200,qe=e.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: ${({$flush:e})=>e?`0 26px 34px`:`14px 26px 34px`};
`,Je=e.div`
    position: relative;
    margin: 0 -26px 0;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,Ye=e.div`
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
`,Xe=e.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${Ge}px);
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
`,Ze=e.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,Qe=e.section`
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
`,$e=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,et=e.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,tt=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,nt=e.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,rt=e.input`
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
`,it=e.button`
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
`,at=e.div`
    position: relative;
    width: 132px;
    height: 72px;
`,ot=e.button`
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
`,st=e.button`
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
`,ct=e.span`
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
`,lt=e.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,ut=e.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,dt=e.div`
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
`,ft=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,pt=e.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,mt=e.div`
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
`,ht=e.div`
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
`,gt=e.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,_t=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,vt=e.button`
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
`,yt=e.button`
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
`,bt=e.button`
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
`,xt=e.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?`
            position: absolute;
            z-index: 10;
            top: 10px;
            right: 18px;
            padding: 4px;
            border: 1px solid rgba(var(--accent-rgb), 0.14);
            border-radius: var(--radius-md);
            background: rgba(var(--bg-rgb), 0.42);
            backdrop-filter: blur(14px) saturate(1.2);
            -webkit-backdrop-filter: blur(14px) saturate(1.2);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);
        `:`padding-bottom: 14px;`}
`,St=e.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Ct=e.button`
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
`,wt=e.div`
    position: relative;
    display: inline-flex;
`,Tt=e.div`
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
`,Et=e.button`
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
`,Dt=e.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,Ot=e.section`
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
`,kt=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,At=e.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,jt=e.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Mt=e.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,Nt=e.input`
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
`,Pt=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,Ft=e.div`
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
`,It=e.div`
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
`,Lt=e.button`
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
`,Rt=e.span`
    width: 100px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,zt=e.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 3px;
    background: ${({$tone:e})=>e};
`,Bt=e.div`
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
`,Vt=e.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,Ht=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 4px;
`,Ut=e.button`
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
`,Wt=e.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,Gt=e.button`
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
`,Kt=e.button`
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
`,qt=e.button`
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
`,Jt=e.span`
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
`,Yt=e.button`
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
`,Xt=e.p`
    margin-bottom: 12px;
    padding: 8px 10px;
    border: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: var(--radius-sm);
    background: rgba(251, 191, 36, 0.08);
    font-size: 12px;
    color: #fcd34d;
`,L=e.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`,Zt=e.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,Qt=e.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,$t=e.input`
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
`,en=e.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.28);
`,tn=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,nn=e.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rn=e.span`
    margin-left: auto;
    padding: 1px 7px;
    border-radius: 999px;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
    font-size: 9.5px;
    white-space: nowrap;
`,an=e.button`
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
`;function on({theme:e,places:t,drives:r,recent:i,recentLimit:o,homePath:c,historyVersion:d,onOpen:f,onPlacesChanged:_,onRecentCleared:ne,onLayoutChanged:ke,onHistoryChanged:He,onDrivesChanged:Ge,visibilityVersion:ut=0,find:dt,onSearchMatches:ft,readOnly:pt=!1,onPick:mt,selectCards:ht=!1,onSelectionChange:gt,onAddToTray:_t,onAddFavorite:vt,onRemoveFavorite:yt,favoritePaths:Bt,onExtractArchive:Ht,onOpenAsArchive:Ut,onAddToStartMenu:Jt,settingsVersion:Yt=0,platform:on}){let R=a(),z=te(),[B,un]=(0,D.useState)(!1),[V,dn]=(0,D.useState)(null),H=V?.overviewBanner??null,U=H?.startsWith(`builtin:`)??!1,fn=H?.startsWith(`url:`)?H.slice(4):Ie(H)?H:null,pn=U||fn?``:H??``,mn=U?``:fn?fn.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:pn.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,hn=U?Oe(H):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(mn),gn=p(pn.length>0?pn:null,0,mn?`.${mn}`:``),_n=H?ye(H,e)??fn??gn:null,[vn,yn]=(0,D.useState)(``),[W,G]=(0,D.useState)(null),[bn,xn]=(0,D.useState)(!1),[Sn,Cn]=(0,D.useState)(null),[K,q]=(0,D.useState)(null),[wn,Tn]=(0,D.useState)(null),[En,Dn]=(0,D.useState)([]),[On,kn]=(0,D.useState)(null),[An,jn]=(0,D.useState)(``),[J,Mn]=(0,D.useState)(null),[Nn,Pn]=(0,D.useState)(null),Fn=y(`overview`),[In,Ln]=(0,D.useState)(null),[Rn,zn]=(0,D.useState)(null),Bn=(0,D.useRef)(null),Vn=(0,D.useRef)(null),Hn=(0,D.useRef)(null),Un=(0,D.useRef)(null),Wn=(0,D.useRef)(null),Gn=Rn??V?.overviewBannerHeight??h().overviewBannerHeight,[Kn,qn]=(0,D.useState)(0),[Jn,Yn]=(0,D.useState)(null),Xn=Math.min(1,Math.max(0,V?.overviewBannerOffset??h().overviewBannerOffset)),Zn=Gn+k,Qn=Jn&&Kn>0?Jn.height*(Kn/Jn.width):Zn,$n=Qn>0&&Qn<Zn+240?(Zn+240)/Qn:1,er=Math.max(1,Math.round(Kn*$n)),tr=Math.max(0,Qn*$n-Zn),nr=Math.min(Ke,tr/2,Math.max(20,Gn*.42)),rr=nr+Xn*Math.max(0,tr-nr*2),[ir,ar]=(0,D.useState)(!1),Y=(e,t=!1)=>ht?(Mn(e),Pn({path:e,isDirectory:t}),gt?.([e]),!0):!1,X=(e,t,n)=>{e.preventDefault(),e.stopPropagation(),Mn(t),Pn({path:t,isDirectory:n}),Ln({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n}})};(0,D.useEffect)(()=>(se(`overview`,Nn?(e,t)=>Ln({x:e,y:t,target:Nn}):null),()=>se(`overview`,null)),[Nn]);let or=(e,t)=>f(e,t);(0,D.useEffect)(()=>{u().then(dn,()=>dn(null))},[Yt]),(0,D.useEffect)(()=>{if(n.available)return de().then(Dn,()=>void 0),n.on(e=>{e.type===`share.peers`&&le().then(Dn,()=>void 0)})},[]),(0,D.useEffect)(()=>{let e=Hn.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,D.useEffect)(()=>{if(U&&!hn){Yn({width:1920,height:1080});return}Yn(null);let e=Wn.current;e?.complete&&e.naturalWidth>0&&Yn({width:e.naturalWidth,height:e.naturalHeight})},[H,U,hn]),(0,D.useEffect)(()=>{let e=Un.current;if(!e)return;let t=()=>qn(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[V?.overviewBanner]),(0,D.useEffect)(()=>{if(!W)return;let e=()=>G(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||G(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[W]),(0,D.useEffect)(()=>{if(!bn)return;let e=()=>xn(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[bn]);let Z=ue(V),Q=Z.map(e=>e.id),sr=(0,D.useRef)(null),cr=e=>W?.kind===`panel`&&W.id===e,lr=e=>W?.kind===`place`&&W.id===e;(0,D.useEffect)(()=>{if(!n.available)return;let e=Z.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path??c).filter(e=>e.length>0);return n.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>n.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),c]),Ne(sr,dt??null,`section`,ft??(()=>void 0),[i.length,t.length,r.length,ut]);let ur=async(e,t)=>{let n={...V?.placeIcons};t?n[e]=t:delete n[e],G(null),await $({placeIcons:n}),_(await s())},dr=async(e,t)=>{let n={...V?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],q(null),await $({placeNames:n}),_(await s())},fr=e=>{Tn(null),Cn({drive:e,label:e.label||`Local Disk`})},pr=async()=>{if(!Sn)return;let{drive:e,label:t}=Sn;Cn(null);let n=await v(e.name,t.trim());n.ok?(Tn(null),Ge?.()):Tn(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},mr=on===`windows`,hr=V?.overviewColumns??h().overviewColumns,$=async e=>{if(!V)return;let t={...V,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};dn(await g(t)),ke?.()},gr=async()=>{await $({overviewPanels:[...he],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),_(await s()),un(!1)},_r=async()=>{let e=await Ee([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=V?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},vr=async()=>{let e=vn.trim();if(!V||!Ie(e))return;let t=V.overviewBanners??[];yn(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},yr=()=>void $({overviewBanner:null}),br=e=>void $({overviewBanners:(V?.overviewBanners??[]).filter(t=>t!==e),...V?.overviewBanner===e||V?.overviewBanner===`url:${e}`?{overviewBanner:null}:{}}),xr=e=>{Bn.current={y:e.clientY,height:Gn},e.currentTarget.setPointerCapture(e.pointerId)},Sr=e=>{let t=Bn.current;if(!t)return;let n=Math.min(900,Math.max(120,t.height+e.clientY-t.y));Vn.current=n,zn(n)},Cr=e=>{Bn.current=null,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId),Vn.current!==null&&($({overviewBannerHeight:Vn.current}),Vn.current=null)},wr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Tr=(e,t)=>{let n={...V?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},Er=(e,t)=>void $({overviewViews:{...V?.overviewViews,[e]:t}}),Dr=e=>{let t=V?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Or=e=>{G(null);let t=t=>{let n={...t};return delete n[e],n},n=V?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(V?.overviewTitles),overviewViews:t(V?.overviewViews),overviewIcons:t(V?.overviewIcons),panelPlaces:t(V?.panelPlaces)})},kr=(e,t)=>{let n={...V?.overviewIcons};t?n[e]=t:delete n[e],G(null),$({overviewIcons:n})},Ar=async e=>{if(!V)return;if(e===`folder`){let e=await Se();if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},jr=async e=>{let n=await Se();if(!n)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...t.map(e=>e.path),n])]}),_(await s());return}let r=e.places??[];r.some(e=>E(e,n))||await $({panelPlaces:{...V?.panelPlaces,[e.id]:[...r,n]}})},Mr=async(e,n)=>{G(null),e.id===`quick`?(await $({quickAccess:t.filter(e=>!E(e.path,n)).map(e=>e.path)}),_(await s())):await $({panelPlaces:{...V?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!E(e,n))}})},Nr=async(e,n,r)=>{if(E(n,r))return;let i=e.id===`quick`?t.map(e=>e.path):e.places??[],a=i.findIndex(e=>E(e,n)),o=i.findIndex(e=>E(e,r));if(a<0||o<0)return;let c=[...i],[l]=c.splice(a,1);c.splice(o,0,l),e.id===`quick`?(await $({quickAccess:c}),_(await s())):await $({panelPlaces:{...V?.panelPlaces,[e.id]:c}})},Pr=(e,t)=>({draggable:B,onDragOver:e=>{B&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{B&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{B&&(n.preventDefault(),Nr(e,n.dataTransfer.getData(`text/plain`),t))}}),Fr=e=>e.id===`quick`?t:(e.places??[]).map(e=>{let n=t.find(t=>E(t.path,e));return{name:V?.placeNames?.[e]??n?.name??(Be(e)||e),path:e,kind:`folder`,icon:n?.icon??V?.placeIcons?.[e]??null}}),Ir=e=>{if(i.length===0)return(0,O.jsx)(L,{children:R(`files_and_folders_you_open_show_up_here`)});let t=i.slice(0,o);return e.view===`grid`?(0,O.jsx)(Pt,{children:t.map(e=>{let t=x(z,e.path);return(0,O.jsxs)(Ft,{$plain:!1,$selected:J===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?f(e.path,w(t)):l(e.path))},onDoubleClick:()=>f(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,children:[(0,O.jsx)(M,{children:t&&z.useIcons?(0,O.jsx)(C,{place:t,size:18}):(0,O.jsx)(b,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,O.jsxs)(N,{children:[(0,O.jsx)(`strong`,{children:t?.name||e.name}),(0,O.jsx)(P,{children:e.path})]})]},e.path)})}):(0,O.jsx)(It,{children:t.map(e=>{let t=x(z,e.path);return(0,O.jsxs)(F,{$selected:J===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?f(e.path,w(t)):l(e.path))},onDoubleClick:()=>f(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&z.useIcons?(0,O.jsx)(C,{place:t,size:15}):(0,O.jsx)(b,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:t?.name||e.name}),(0,O.jsx)(P,{children:e.path})]})]},e.path)})})},Lr=e=>{let t=V?.favorites??[],n=async e=>{await $({favorites:t.filter(t=>t.path!==e)})},r=async(e,n)=>{e&&!t.some(t=>E(t.path,e))&&await $({favorites:[...t,{path:e,name:Be(e)||e,isDirectory:n}]})},i=(e,t,n)=>{B||Y(t,n)||(n?f(t,w(e)):l(t))},a=B?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(Lt,{$row:e.view===`list`,onClick:()=>void Ee().then(e=>r(e,!1)),title:R(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,O.jsx)(S,{size:15}):(0,O.jsx)(M,{children:(0,O.jsx)(S,{size:15})}),e.view===`list`?(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:R(`add_file`)}),(0,O.jsx)(P,{children:R(`pin_any_file_here`)})]}):(0,O.jsxs)(N,{children:[(0,O.jsx)(`strong`,{children:R(`add_file`)}),(0,O.jsx)(P,{children:R(`pin_any_file_here`)})]})]}),(0,O.jsxs)(Lt,{$row:e.view===`list`,onClick:()=>void Se().then(e=>r(e,!0)),title:R(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,O.jsx)(S,{size:15}):(0,O.jsx)(M,{children:(0,O.jsx)(S,{size:15})}),e.view===`list`?(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:R(`add_folder`)}),(0,O.jsx)(P,{children:R(`pin_any_folder_here`)})]}):(0,O.jsxs)(N,{children:[(0,O.jsx)(`strong`,{children:R(`add_folder`)}),(0,O.jsx)(P,{children:R(`pin_any_folder_here`)})]})]})]}):null;return t.length===0&&!B?(0,O.jsx)(L,{children:R(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,O.jsxs)(Pt,{children:[t.map(e=>{let t=x(z,e.path);return(0,O.jsxs)(Ft,{$plain:B,$selected:J===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!B&&f(e.path,!1),onContextMenu:t=>!B&&X(t,e.path,e.isDirectory),title:e.path,children:[B&&(0,O.jsx)(Kt,{onClick:t=>{t.stopPropagation(),n(e.path)},title:R(`remove_from_favorites`),type:`button`,children:(0,O.jsx)(T,{size:11})}),(0,O.jsx)(M,{children:t&&z.useIcons?(0,O.jsx)(C,{place:t,size:18}):(0,O.jsx)(b,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,O.jsxs)(N,{children:[(0,O.jsx)(`strong`,{children:t?.name||e.name}),(0,O.jsx)(P,{children:e.path})]})]},e.path)}),a]}):(0,O.jsxs)(It,{children:[t.map(e=>{let t=x(z,e.path);return(0,O.jsxs)(F,{$selected:J===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!B&&f(e.path,!1),onContextMenu:t=>!B&&X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&z.useIcons?(0,O.jsx)(C,{place:t,size:15}):(0,O.jsx)(b,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:t?.name||e.name}),(0,O.jsx)(P,{children:e.path})]}),B&&(0,O.jsx)(Kt,{$inline:!0,onClick:t=>{t.stopPropagation(),n(e.path)},title:R(`remove_from_favorites`),type:`button`,children:(0,O.jsx)(T,{size:11})})]},e.path)}),a]})},Rr=e=>{if(r.length===0)return(0,O.jsx)(L,{children:R(`no_drives_are_available`)});let t=r.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=Sn?.drive.name===t.name,i=r?(0,O.jsx)(sn,{maxLength:32,onCancel:()=>Cn(null),onChange:e=>Cn({...Sn,label:e}),onCommit:()=>void pr(),value:Sn?.label??``}):(0,O.jsx)(O.Fragment,{children:Re(t)}),a=!r&&B&&mr&&(0,O.jsx)(qt,{onClick:e=>{e.stopPropagation(),fr(t)},title:R(`rename_volume`),type:`button`,children:(0,O.jsx)(Me,{size:11})}),o=(0,O.jsx)(P,{children:R(`free_free_of_total`,{free:ze(t.freeSpace),total:ze(t.totalSize)})});return e.view===`grid`?(0,O.jsxs)(Ft,{$plain:!1,$selected:J===t.name,onClick:e=>{!r&&Y(t.name,!0)||r||f(t.name,w(e))},onDoubleClick:()=>!r&&f(t.name,!1),onContextMenu:e=>!r&&X(e,t.name,!0),title:t.name,children:[(0,O.jsx)(M,{children:(0,O.jsx)(Ae,{size:18})}),(0,O.jsxs)(N,{children:[(0,O.jsxs)(`strong`,{children:[i,r&&Le(t),a]}),o]})]},t.name):(0,O.jsxs)(F,{as:r?`div`:`button`,$selected:J===t.name,onClick:r?void 0:e=>{Y(t.name,!0)||f(t.name,w(e))},onDoubleClick:r?void 0:()=>f(t.name,!1),onContextMenu:r?void 0:e=>X(e,t.name,!0),title:t.name,type:r?void 0:`button`,children:[(0,O.jsx)(Ae,{size:18}),(0,O.jsxs)(I,{children:[(0,O.jsxs)(`strong`,{children:[i,r&&Le(t),a]}),o]}),(0,O.jsx)(Rt,{children:(0,O.jsx)(zt,{$used:n,$tone:Fe(n)})})]},t.name)});return e.view===`grid`?(0,O.jsx)(Pt,{children:t}):(0,O.jsx)(It,{children:t})},zr=()=>{let e=async e=>{kn(e.id);try{await ae(e.host,e.port)}finally{kn(null)}},t=async()=>{let e=An.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){kn(`manual`);try{await ae(n,r)}finally{kn(null)}}};return(0,O.jsxs)(Zt,{children:[(0,O.jsxs)(Qt,{children:[(0,O.jsx)($t,{onChange:e=>jn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&t()},placeholder:R(`address_e_g_192_168_1_20_45701`),value:An}),(0,O.jsx)(an,{disabled:On!==null||!An.includes(`:`),onClick:()=>void t(),type:`button`,children:R(On===`manual`?`pairing`:`pair_by_address`)})]}),En.length===0&&(0,O.jsx)(L,{children:R(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),En.map(t=>(0,O.jsxs)(en,{children:[(0,O.jsxs)(tn,{children:[(0,O.jsx)(ie,{size:14}),(0,O.jsx)(nn,{title:t.host,children:t.name}),(0,O.jsx)(rn,{$online:t.online,children:t.paired?t.online?R(`paired`):R(`offline`):R(`not_paired`)}),!t.paired&&t.online&&(0,O.jsx)(an,{disabled:On===t.id,onClick:()=>void e(t),type:`button`,children:On===t.id?R(`pairing`):R(`pair`)})]}),t.paired&&t.shares.length===0&&(0,O.jsx)(P,{children:R(`no_folders_are_shared_with_the_app_on_this_device`)}),t.shares.map(e=>(0,O.jsxs)(F,{onClick:n=>f(pe(t.id,e.id),w(n)),title:`${t.name} · ${e.name}`,type:`button`,children:[(0,O.jsx)(ie,{size:14}),(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:e.name}),(0,O.jsx)(P,{children:t.name})]}),(0,O.jsx)(ce,{size:12})]},e.id))]},t.id))]})},Br=e=>{switch(e.kind){case`share`:return zr();case`favorites`:return Lr(e);case`quick`:{let t=Fr(e);return!B&&t.length===0?(0,O.jsx)(L,{children:R(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,O.jsxs)(Pt,{children:[t.map(t=>(0,O.jsxs)(Ft,{$plain:B,$selected:J===t.path,...Pr(e,t.path),onClick:e=>{!B&&!Y(t.path,!0)&&f(t.path,w(e))},onDoubleClick:()=>!B&&f(t.path,!1),onContextMenu:e=>!B&&X(e,t.path,!0),title:t.path,children:[B&&(0,O.jsx)(Kt,{onClick:n=>{n.stopPropagation(),Mr(e,t.path)},title:R(`remove_from_quick_access`),type:`button`,children:(0,O.jsx)(T,{size:11})}),(0,O.jsxs)(Wt,{children:[B?(0,O.jsx)(Gt,{onClick:e=>{e.stopPropagation(),G(lr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:R(`change_icon`),type:`button`,children:(0,O.jsx)(M,{children:(0,O.jsx)(C,{place:t})})}):(0,O.jsx)(M,{children:(0,O.jsx)(C,{place:t})}),lr(t.path)&&(0,O.jsx)(Te,{onPick:e=>void ur(t.path,e),value:V?.placeIcons?.[t.path]??t.icon})]}),(0,O.jsxs)(N,{children:[K?.path===t.path?(0,O.jsx)(`strong`,{children:(0,O.jsx)(sn,{onCancel:()=>q(null),onChange:e=>q({path:t.path,name:e}),onCommit:()=>void dr(t.path,K?.name??``),value:K?.name??``})}):(0,O.jsxs)(`strong`,{children:[t.name,B&&(0,O.jsx)(qt,{onClick:e=>{e.stopPropagation(),G(null),q({path:t.path,name:t.name})},title:R(`rename_folder`),type:`button`,children:(0,O.jsx)(Me,{size:11})})]}),(0,O.jsx)(P,{children:t.path})]})]},t.path)),B&&(0,O.jsxs)(Lt,{onClick:()=>void jr(e),title:R(`pin_a_folder_here`),type:`button`,children:[(0,O.jsx)(M,{children:(0,O.jsx)(S,{size:15})}),(0,O.jsxs)(N,{children:[(0,O.jsx)(`strong`,{children:R(`add_folder`)}),(0,O.jsx)(P,{children:R(`pin_a_directory_here`)})]})]})]}):(0,O.jsxs)(It,{children:[t.map(t=>(0,O.jsxs)(F,{$selected:J===t.path,...Pr(e,t.path),onClick:e=>{!B&&!Y(t.path,!0)&&f(t.path,w(e))},onDoubleClick:()=>!B&&f(t.path,!1),onContextMenu:e=>!B&&X(e,t.path,!0),title:t.path,type:`button`,children:[(0,O.jsxs)(Wt,{children:[B?(0,O.jsx)(Gt,{onClick:e=>{e.stopPropagation(),G(lr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:R(`change_icon`),type:`button`,children:(0,O.jsx)(C,{place:t,size:15})}):(0,O.jsx)(C,{place:t,size:15}),lr(t.path)&&(0,O.jsx)(Te,{onPick:e=>void ur(t.path,e),value:V?.placeIcons?.[t.path]??t.icon})]}),(0,O.jsxs)(I,{children:[K?.path===t.path?(0,O.jsx)(`strong`,{children:(0,O.jsx)(sn,{onCancel:()=>q(null),onChange:e=>q({path:t.path,name:e}),onCommit:()=>void dr(t.path,K?.name??``),value:K?.name??``})}):(0,O.jsxs)(`strong`,{children:[t.name,B&&(0,O.jsx)(qt,{onClick:e=>{e.stopPropagation(),G(null),q({path:t.path,name:t.name})},title:R(`rename_folder`),type:`button`,children:(0,O.jsx)(Me,{size:11})})]}),(0,O.jsx)(P,{children:t.path})]}),B&&(0,O.jsx)(Kt,{$inline:!0,onClick:n=>{n.stopPropagation(),Mr(e,t.path)},title:R(`remove_from_quick_access`),type:`button`,children:(0,O.jsx)(T,{size:11})})]},t.path)),B&&(0,O.jsxs)(Lt,{$row:!0,onClick:()=>void jr(e),title:R(`pin_a_folder_here`),type:`button`,children:[(0,O.jsx)(S,{size:15}),(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:R(`add_folder`)}),(0,O.jsx)(P,{children:R(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,O.jsx)(cn,{mode:e.view,onContextMenu:X,onOpen:f,onSelectionChange:gt,selectCards:ht,version:d});case`recent`:return Ir(e);case`drives`:return Rr(e);default:return(0,O.jsx)(ln,{mode:e.view,onContextMenu:X,onOpen:f,onPick:mt,onSelectionChange:gt,selectCards:ht,openOnSingleClick:V?.openOnSingleClick??h().openOnSingleClick,path:e.path??c,platform:on,selectionMenuId:`overview:${e.id}`,showCheckboxes:V?.showCheckboxes??h().showCheckboxes,visibilityVersion:ut})}};return(0,O.jsxs)(qe,{$flush:!!V?.overviewBanner,ref:Hn,children:[!pt&&(0,O.jsxs)(xt,{$overlay:!!V?.overviewBanner,children:[(0,O.jsx)(St,{role:`group`,title:R(`columns`),children:[1,2,3,4,5].map(e=>(0,O.jsx)(Ct,{$active:hr===e,onClick:()=>void $({overviewColumns:e}),title:Ve(R,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),B&&(0,O.jsxs)(wt,{children:[(0,O.jsxs)(A,{onClick:()=>xn(e=>!e),onPointerDown:e=>e.stopPropagation(),title:R(`add_a_panel`),type:`button`,children:[(0,O.jsx)(S,{size:12}),R(`add_panel`)]}),bn&&(0,O.jsx)(Tt,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`home`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,O.jsx)(Et,{onClick:()=>{xn(!1),Ar(e)},type:`button`,children:R(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`home`?`home`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),B&&(0,O.jsxs)(A,{onClick:()=>void gr(),title:R(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,O.jsx)(me,{size:12}),R(`restore_default_panels`)]}),Fn.available&&(0,O.jsx)(j,{onClick:e=>Fn.open(e.clientX,e.clientY),title:R(`selection_menu`),type:`button`,children:(0,O.jsx)(re,{size:14})}),(0,O.jsxs)(A,{onClick:()=>{un(e=>!e),xn(!1),G(null),q(null),Cn(null)},title:R(B?`done`:`edit`),type:`button`,children:[B?(0,O.jsx)(we,{size:13}):(0,O.jsx)(Me,{size:13}),R(B?`done`:`edit`)]})]}),wn&&(0,O.jsx)(Xt,{children:wn}),V?.overviewBanner&&(0,O.jsxs)(Je,{ref:Un,style:{height:`${Gn}px`,"--banner-image-width":`${er}px`,"--banner-image-shift":`${rr}px`,"--banner-travel":`${nr}px`,"--banner-overlap":`0px`},children:[(0,O.jsx)(Ye,{children:hn?(0,O.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&Yn({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:_n??void 0}):(0,O.jsx)(`img`,{alt:``,onLoad:e=>{let t=U?1920:e.currentTarget.naturalWidth||1920,n=U?1080:e.currentTarget.naturalHeight||1080;Yn({width:t,height:n})},ref:Wn,src:_n??void 0})}),B&&(0,O.jsx)(Xe,{onDoubleClick:()=>{Vn.current=null,zn(null),$({overviewBannerHeight:220})},onPointerCancel:Cr,onPointerDown:xr,onPointerMove:Sr,onPointerUp:Cr,title:R(`drag_to_resize_double_click_to_reset`)})]}),(0,O.jsxs)(Ze,{$offset:V?.overviewBanner?100:0,children:[B&&(0,O.jsxs)(Qe,{children:[(0,O.jsxs)($e,{children:[(0,O.jsx)(et,{children:R(`banners`)}),V?.overviewBanner&&(0,O.jsxs)(A,{onClick:()=>ar(!0),title:R(`adjust_framing`),type:`button`,children:[(0,O.jsx)(Me,{size:12}),R(`adjust_framing`)]})]}),(0,O.jsxs)(tt,{children:[(0,O.jsx)(at,{children:(0,O.jsx)(ot,{$active:!V?.overviewBanner,onClick:yr,title:R(`no_banner`),type:`button`,children:(0,O.jsxs)(lt,{children:[(0,O.jsx)(T,{size:16}),(0,O.jsx)(`span`,{children:R(`no_banner`)})]})})}),je.map(t=>(0,O.jsx)(at,{children:(0,O.jsx)(ot,{$active:V?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:`${R(t.concept)} · ${R(t.preset)}`,type:`button`,children:(0,O.jsx)(Ue,{source:t.id,theme:e})})},t.id)),De.map(t=>(0,O.jsx)(at,{children:(0,O.jsxs)(ot,{$active:V?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:R(t.name),type:`button`,children:[(0,O.jsx)(Ue,{poster:t.poster,source:t.id,theme:e}),(0,O.jsx)(ct,{children:(0,O.jsx)(_e,{size:11})})]})},t.id)),(V?.overviewBanners??[]).map(t=>(0,O.jsxs)(at,{children:[(0,O.jsx)(ot,{$active:V?.overviewBanner===t||V?.overviewBanner===`url:${t}`,onClick:()=>void $({overviewBanner:Ie(t)?`url:${t}`:t}),title:t,type:`button`,children:(0,O.jsx)(Ue,{source:t,theme:e})}),(0,O.jsx)(st,{onClick:()=>br(t),title:R(`remove`),type:`button`,children:(0,O.jsx)(T,{size:10})})]},t)),(0,O.jsxs)(bt,{onClick:()=>void _r(),title:R(`add_banner`),type:`button`,children:[(0,O.jsx)(S,{size:18}),(0,O.jsx)(`span`,{children:R(`add_banner`)})]})]}),(0,O.jsxs)(nt,{children:[(0,O.jsx)(rt,{onChange:e=>yn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&vr()},placeholder:`https://…`,value:vn}),(0,O.jsx)(it,{disabled:!Ie(vn),onClick:()=>void vr(),type:`button`,children:R(`add_url`)})]})]}),(0,O.jsx)(Dt,{ref:sr,$columns:hr,children:Z.map(e=>{let t=Q.indexOf(e.id);return(0,O.jsxs)(Ot,{children:[(0,O.jsxs)(kt,{children:[(0,O.jsxs)(At,{children:[(0,O.jsxs)(Wt,{children:[B?(0,O.jsx)(Gt,{onClick:()=>G(cr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:R(`change_icon`),type:`button`,children:(0,O.jsx)(ge,{panel:e,size:15})}):(0,O.jsx)(ge,{panel:e,size:15}),cr(e.id)&&(0,O.jsx)(Te,{onPick:t=>kr(e.id,t),value:e.icon})]}),B?(0,O.jsx)(Nt,{defaultValue:e.title,onBlur:t=>Tr(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,O.jsx)(Mt,{children:R(e.title)})]}),(0,O.jsxs)(jt,{children:[!B&&e.kind===`recent`&&(0,O.jsx)(A,{onClick:()=>void ee().then(ne),title:R(`clear`),type:`button`,children:R(`clear`)}),!B&&e.kind===`frequent`&&(0,O.jsx)(A,{onClick:()=>void m().then(()=>He?.()),title:R(`clear_the_frequent_list`),type:`button`,children:R(`clear`)}),!B&&(e.kind===`home`||e.kind===`folder`)&&(0,O.jsx)(A,{onClick:()=>f(e.path??c),title:R(`open_folder`),type:`button`,children:R(`open`)}),B&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(j,{$active:e.pinned,onClick:()=>Dr(e.id),title:e.pinned?R(`unpin_from_the_sidebar`):R(`pin_to_the_sidebar`),type:`button`,children:(0,O.jsx)(fe,{size:12})}),(0,O.jsx)(j,{$active:e.view===`list`,onClick:()=>Er(e.id,`list`),title:R(`list`),type:`button`,children:(0,O.jsx)(oe,{size:13})}),(0,O.jsx)(j,{$active:e.view===`grid`,onClick:()=>Er(e.id,`grid`),title:R(`grid`),type:`button`,children:(0,O.jsx)(Ce,{size:13})}),(0,O.jsx)(j,{disabled:t===0,onClick:()=>wr(e.id,-1),title:R(`move_up`),type:`button`,children:(0,O.jsx)(xe,{size:12})}),(0,O.jsx)(j,{disabled:t===Q.length-1,onClick:()=>wr(e.id,1),title:R(`move_down`),type:`button`,children:(0,O.jsx)(xe,{size:12})}),(0,O.jsx)(j,{onClick:()=>Or(e.id),title:R(`remove_panel`),type:`button`,children:(0,O.jsx)(T,{size:12})})]})]})]}),e.kind===`home`||e.kind===`folder`?Br(e):(0,O.jsx)(Vt,{children:Br(e)})]},e.id)})})]}),ir&&_n&&(0,O.jsx)(We,{height:Gn,offset:Xn,onCancel:()=>ar(!1),onSave:e=>{$({overviewBannerOffset:e}),ar(!1)},source:_n,video:hn}),In&&(0,O.jsx)(be,{directory:c,menu:{x:In.x,y:In.y,paths:[In.target.path]},onClose:()=>Ln(null),onCopy:(e,t)=>void Pe(e,t),onAddToTray:_t,onAddFavorite:vt,onRemoveFavorite:yt,favoritePaths:Bt,onExtractArchive:Ht,onOpenAsArchive:Ut,onAddToStartMenu:Jt,onOpen:or,onOpenFile:e=>mt?mt(e):void l(e),shortcuts:ve(),target:In.target})]})}function sn({value:e,onChange:t,onCommit:n,onCancel:r,maxLength:i=120}){let o=a();return(0,O.jsxs)(Jt,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,O.jsx)(`input`,{autoFocus:!0,maxLength:i,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&r()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,O.jsx)(Yt,{onClick:r,title:o(`cancel`),type:`button`,children:(0,O.jsx)(T,{size:11})}),(0,O.jsx)(Yt,{$apply:!0,onClick:n,title:o(`rename_volume`),type:`button`,children:(0,O.jsx)(we,{size:12})})]})}function cn({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:o}){let s=a(),[l,u]=(0,D.useState)(null),[d,f]=(0,D.useState)(null),p=te(),ee=e=>i?(f(e),r?.([e]),!0):!1;if((0,D.useEffect)(()=>{c().then(u,()=>u([]))},[o]),!l)return(0,O.jsx)(L,{children:s(`reading`)});if(l.length===0)return(0,O.jsx)(L,{children:s(`folders_you_open_often_show_up_here`)});let m=e=>Ve(s,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,O.jsx)(Pt,{children:l.map(e=>{let r=x(p,e.path);return(0,O.jsxs)(Ft,{$plain:!1,$selected:d===e.path,onClick:n=>{ee(e.path)||t(e.path,w(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,O.jsx)(M,{children:r&&p.useIcons?(0,O.jsx)(C,{place:r,size:18}):(0,O.jsx)(b,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,O.jsxs)(N,{children:[(0,O.jsx)(`strong`,{children:r?.name||e.name}),(0,O.jsx)(P,{children:m(e)})]})]},e.path)})}):(0,O.jsx)(It,{children:l.map(e=>{let r=x(p,e.path);return(0,O.jsxs)(F,{$selected:d===e.path,onClick:n=>{ee(e.path)||t(e.path,w(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&p.useIcons?(0,O.jsx)(C,{place:r,size:15}):(0,O.jsx)(b,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,O.jsxs)(I,{children:[(0,O.jsx)(`strong`,{children:r?.name||e.name}),(0,O.jsx)(P,{children:m(e)})]})]},e.path)})})}function ln({path:e,mode:t,onOpen:r,onContextMenu:i,onPick:o,onSelectionChange:s,selectCards:c=!1,selectionMenuId:u,showCheckboxes:p,openOnSingleClick:ee,visibilityVersion:m,platform:h}){let g=a(),[v,y]=(0,D.useState)(null),[re,ie]=(0,D.useState)(null),ae=te();return(0,D.useEffect)(()=>{e&&(y(null),_(e).then(y,()=>y(null)))},[e,m]),(0,D.useEffect)(()=>{if(n.available)return ke(`fs.changed`,t=>{typeof t?.path==`string`&&E(t.path,e)&&_(e,!1).then(y,()=>void 0)})},[e]),v?t===`list`?(0,O.jsx)(Bt,{children:(0,O.jsx)(ne,{platform:h,error:null,listing:v,loading:!1,onOpen:r,onOpenFile:o??(e=>void l(e)),onRefresh:()=>void _(e,!1).then(y,()=>void 0),onRename:(e,t)=>y(n=>n&&{...n,entries:n.entries.map(n=>E(n.fullPath,e)?{...n,name:Be(t),fullPath:t}:n)}),onSelectionChange:s,selectionMenuId:u,onSort:()=>void 0,openOnSingleClick:ee,enableShortcuts:!1,showCheckboxes:p,showDetails:!1,showImages:!1,view:{...f(),columns:d().columns??[]}})}):(0,O.jsx)(Vt,{children:v.entries.length===0?(0,O.jsx)(L,{children:g(`this_folder_is_empty`)}):(0,O.jsx)(Ht,{children:v.entries.map(e=>{let t=x(ae,e.fullPath);return(0,O.jsxs)(Ut,{$selected:re===e.fullPath,onClick:t=>{c?(ie(e.fullPath),s?.([e.fullPath])):e.isDirectory?r(e.fullPath,w(t)):l(e.fullPath)},onDoubleClick:()=>e.isDirectory?r(e.fullPath,!1):o?.(e.fullPath),onContextMenu:t=>i?.(t,e.fullPath,e.isDirectory),title:e.name,type:`button`,children:[t&&ae.useIcons?(0,O.jsx)(C,{place:t,size:16}):(0,O.jsx)(b,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:16}),(0,O.jsx)(`span`,{children:t?.name||e.name})]},e.fullPath)})})}):(0,O.jsx)(L,{children:g(`reading`)})}export{He as n,on as t};