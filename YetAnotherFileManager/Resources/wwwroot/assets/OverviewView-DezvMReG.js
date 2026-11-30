import{A as e,C as t,E as n,N as r,P as i,S as a,j as o}from"./dist-CYaT4qoF.js";import{A as s,D as c,K as l,N as u,R as d,Z as ee,et as f,g as te,h as p,m as ne,mt as m,p as h,w as g}from"./ConfirmDialog-D3N2jgYM.js";import{$t as re,A as _,E as ie,Ft as ae,G as v,Kt as oe,L as se,Nt as ce,O as le,Ot as ue,P as de,Q as fe,Qt as y,R as pe,Ut as b,Vt as me,W as he,Wt as ge,X as _e,Y as x,Z as ve,Zt as ye,an as be,b as xe,bn as Se,dn as S,et as Ce,ft as we,it as Te,kt as Ee,mt as De,p as Oe,rt as ke,v as Ae,vt as C,x as je,xt as Me,y as Ne,zt as Pe}from"./main-BUJIUs5s.js";import{t as Fe}from"./textSearch-Bx-drVVB.js";import{r as Ie}from"./operations-ljCtIp4j.js";import{D as Le,E as w,b as Re,d as ze,f as Be,p as Ve,u as He,w as Ue}from"./theme-DZeTjFF1.js";var We=r({OverviewView:()=>on}),T=i(o(),1),E=t();function Ge({source:e,poster:t,theme:n}){let r=Re(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=m(a,0,i?`.${i}`:``),s=t??xe(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,E.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,E.jsx)(`img`,{alt:``,src:s}):null}function Ke({source:e,video:t,height:n,offset:r,onCancel:i,onSave:o}){let s=a(),c=(0,T.useRef)(null),l=(0,T.useRef)(null),u=(0,T.useRef)(!1),[d,ee]=(0,T.useState)(null),[f,te]=(0,T.useState)(null),[p,ne]=(0,T.useState)(0),m=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?ee({width:1920,height:1080}):n>0&&r>0&&ee({width:n,height:r}),i.width>0&&i.height>0&&te({width:i.width,height:i.height})},h=f&&d?Math.min(f.height,n*(f.width/d.width)):0,g=Math.max(0,(f?.height??0)-h);(0,T.useEffect)(()=>{f&&d&&!u.current&&(u.current=!0,ne(Math.min(g,Math.max(0,r*g))))},[f,d,g,r]),(0,T.useEffect)(()=>{let e=()=>m();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,T.useEffect)(()=>{let e=window.requestAnimationFrame(m);return()=>window.cancelAnimationFrame(e)},[e,t]);let re=e=>{l.current={y:e.clientY,top:p},e.currentTarget.setPointerCapture(e.pointerId)},_=e=>{let t=l.current;t&&ne(Math.min(g,Math.max(0,t.top+e.clientY-t.y)))},ie=e=>{l.current=null,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)};return(0,E.jsx)(ft,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,E.jsxs)(pt,{children:[(0,E.jsxs)(mt,{children:[(0,E.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,E.jsx)(xt,{onClick:i,title:s(`cancel`),type:`button`,children:(0,E.jsx)(C,{size:12})})]}),(0,E.jsx)(ht,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,E.jsxs)(gt,{children:[t?(0,E.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{m(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,E.jsx)(`img`,{alt:``,draggable:!1,onLoad:m,ref:e=>{c.current=e},src:e}),h>0&&(0,E.jsx)(_t,{onPointerCancel:ie,onPointerDown:re,onPointerMove:_,onPointerUp:ie,style:{height:h,top:p},children:(0,E.jsx)(vt,{})})]}),(0,E.jsxs)(yt,{children:[(0,E.jsx)(bt,{onClick:i,type:`button`,children:s(`cancel`)}),(0,E.jsx)(bt,{$primary:!0,onClick:()=>o(g>0?p/g:r),type:`button`,children:s(`save`)})]})]})})}var qe=150,Je=120,D=200,Ye=e.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: ${({$flush:e})=>e?`0 26px 34px`:`14px 26px 34px`};
`,Xe=e.div`
    position: relative;
    margin: 0 -26px 0;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,Ze=e.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(100% + ${D}px);
    overflow: hidden;
    pointer-events: none;
    /* Opaque for the whole frame, then a long fade over the extra strip. The stops use the frame
       height, not a percentage, so a tall banner never fades inside its own picture. */
    -webkit-mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${D}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(D*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(D*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(D*.18)}px),
    transparent 100%);
    mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${D}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(D*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(D*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(D*.18)}px),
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
`,Qe=e.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${qe}px);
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
`,$e=e.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,et=e.section`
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
`,tt=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,nt=e.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,rt=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,it=e.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,at=e.input`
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
`,ot=e.button`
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
`,st=e.div`
    position: relative;
    width: 132px;
    height: 72px;
`,ct=e.button`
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
`,lt=e.button`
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
`,ut=e.span`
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
`,dt=e.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,ft=e.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,pt=e.div`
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
`,mt=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,ht=e.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,gt=e.div`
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
`,_t=e.div`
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
`,vt=e.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,yt=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,bt=e.button`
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
`,xt=e.button`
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
`,St=e.button`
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
`,Ct=e.div`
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
`,wt=e.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Tt=e.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,O=e.button`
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
`,Et=e.div`
    position: relative;
    display: inline-flex;
`,Dt=e.div`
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
`,Ot=e.button`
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
`,kt=e.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,At=e.section`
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
`,jt=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Mt=e.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Nt=e.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Pt=e.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,Ft=e.input`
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
`,k=e.button`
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
`,A=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,j=e.div`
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
`;function on({theme:e,places:t,drives:r,recent:i,recentLimit:o,homePath:c,historyVersion:te,onOpen:p,onPlacesChanged:g,onRecentCleared:ie,onLayoutChanged:Se,onHistoryChanged:We,onDrivesChanged:qe,visibilityVersion:ft=0,find:pt,onSearchMatches:mt,readOnly:ht=!1,onPick:gt,selectCards:_t=!1,onSelectionChange:vt,onAddToTray:yt,onAddFavorite:bt,onRemoveFavorite:xt,favoritePaths:Bt,onExtractArchive:Ht,onOpenAsArchive:Ut,onAddToStartMenu:Jt,settingsVersion:Yt=0,platform:on}){let R=a(),z=re(),[B,un]=(0,T.useState)(!1),[V,dn]=(0,T.useState)(null),H=V?.overviewBanner??null,U=H?.startsWith(`builtin:`)??!1,fn=H?.startsWith(`url:`)?H.slice(4):Re(H)?H:null,pn=U||fn?``:H??``,mn=U?``:fn?fn.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:pn.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,hn=U?je(H):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(mn),gn=m(pn.length>0?pn:null,0,mn?`.${mn}`:``),_n=H?xe(H,e)??fn??gn:null,[vn,yn]=(0,T.useState)(``),[W,G]=(0,T.useState)(null),[bn,xn]=(0,T.useState)(!1),[Sn,Cn]=(0,T.useState)(null),[K,q]=(0,T.useState)(null),[wn,Tn]=(0,T.useState)(null),[En,Dn]=(0,T.useState)([]),[On,kn]=(0,T.useState)(null),[An,jn]=(0,T.useState)(``),[J,Mn]=(0,T.useState)(null),[Nn,Pn]=(0,T.useState)(null),Fn=_(`overview`),[In,Ln]=(0,T.useState)(null),[Rn,zn]=(0,T.useState)(null),Bn=(0,T.useRef)(null),Vn=(0,T.useRef)(null),Hn=(0,T.useRef)(null),Un=(0,T.useRef)(null),Wn=(0,T.useRef)(null),Gn=Rn??V?.overviewBannerHeight??l().overviewBannerHeight,[Kn,qn]=(0,T.useState)(0),[Jn,Yn]=(0,T.useState)(null),Xn=Math.min(1,Math.max(0,V?.overviewBannerOffset??l().overviewBannerOffset)),Zn=Gn+D,Qn=Jn&&Kn>0?Jn.height*(Kn/Jn.width):Zn,$n=Qn>0&&Qn<Zn+240?(Zn+240)/Qn:1,er=Math.max(1,Math.round(Kn*$n)),tr=Math.max(0,Qn*$n-Zn),nr=Math.min(Je,tr/2,Math.max(20,Gn*.42)),rr=nr+Xn*Math.max(0,tr-nr*2),[ir,ar]=(0,T.useState)(!1),Y=(e,t=!1)=>_t?(Mn(e),Pn({path:e,isDirectory:t}),vt?.([e]),!0):!1,X=(e,t,n)=>{e.preventDefault(),e.stopPropagation(),Mn(t),Pn({path:t,isDirectory:n}),Ln({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n}})};(0,T.useEffect)(()=>(le(`overview`,Nn?(e,t)=>Ln({x:e,y:t,target:Nn}):null),()=>le(`overview`,null)),[Nn]);let or=(e,t)=>p(e,t);(0,T.useEffect)(()=>{ee().then(dn,()=>dn(null))},[Yt]),(0,T.useEffect)(()=>{if(n.available)return pe().then(Dn,()=>void 0),n.on(e=>{e.type===`share.peers`&&de().then(Dn,()=>void 0)})},[]),(0,T.useEffect)(()=>{let e=Hn.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,T.useEffect)(()=>{if(U&&!hn){Yn({width:1920,height:1080});return}Yn(null);let e=Wn.current;e?.complete&&e.naturalWidth>0&&Yn({width:e.naturalWidth,height:e.naturalHeight})},[H,U,hn]),(0,T.useEffect)(()=>{let e=Un.current;if(!e)return;let t=()=>qn(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[V?.overviewBanner]),(0,T.useEffect)(()=>{if(!W)return;let e=()=>G(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||G(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[W]),(0,T.useEffect)(()=>{if(!bn)return;let e=()=>xn(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[bn]);let Z=fe(V),Q=Z.map(e=>e.id),sr=(0,T.useRef)(null),cr=e=>W?.kind===`panel`&&W.id===e,lr=e=>W?.kind===`place`&&W.id===e;(0,T.useEffect)(()=>{if(!n.available)return;let e=Z.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path??c).filter(e=>e.length>0);return n.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>n.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),c]),Fe(sr,pt??null,`section`,mt??(()=>void 0),[i.length,t.length,r.length,ft]);let ur=async(e,t)=>{let n={...V?.placeIcons};t?n[e]=t:delete n[e],G(null),await $({placeIcons:n}),g(await s())},dr=async(e,t)=>{let n={...V?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],q(null),await $({placeNames:n}),g(await s())},fr=e=>{Tn(null),Cn({drive:e,label:e.label||`Local Disk`})},pr=async()=>{if(!Sn)return;let{drive:e,label:t}=Sn;Cn(null);let n=await d(e.name,t.trim());n.ok?(Tn(null),qe?.()):Tn(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},mr=on===`windows`,hr=V?.overviewColumns??l().overviewColumns,$=async e=>{if(!V)return;let t={...V,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};dn(await f(t)),Se?.()},gr=async()=>{await $({overviewPanels:[..._e],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),g(await s()),un(!1)},_r=async()=>{let e=await ke([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=V?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},vr=async()=>{let e=vn.trim();if(!V||!Re(e))return;let t=V.overviewBanners??[];yn(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},yr=()=>void $({overviewBanner:null}),br=e=>void $({overviewBanners:(V?.overviewBanners??[]).filter(t=>t!==e),...V?.overviewBanner===e||V?.overviewBanner===`url:${e}`?{overviewBanner:null}:{}}),xr=e=>{Bn.current={y:e.clientY,height:Gn},e.currentTarget.setPointerCapture(e.pointerId)},Sr=e=>{let t=Bn.current;if(!t)return;let n=Math.min(900,Math.max(120,t.height+e.clientY-t.y));Vn.current=n,zn(n)},Cr=e=>{Bn.current=null,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId),Vn.current!==null&&($({overviewBannerHeight:Vn.current}),Vn.current=null)},wr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Tr=(e,t)=>{let n={...V?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},Er=(e,t)=>void $({overviewViews:{...V?.overviewViews,[e]:t}}),Dr=e=>{let t=V?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Or=e=>{G(null);let t=t=>{let n={...t};return delete n[e],n},n=V?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(V?.overviewTitles),overviewViews:t(V?.overviewViews),overviewIcons:t(V?.overviewIcons),panelPlaces:t(V?.panelPlaces)})},kr=(e,t)=>{let n={...V?.overviewIcons};t?n[e]=t:delete n[e],G(null),$({overviewIcons:n})},Ar=async e=>{if(!V)return;if(e===`folder`){let e=await Te();if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},jr=async e=>{let n=await Te();if(!n)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...t.map(e=>e.path),n])]}),g(await s());return}let r=e.places??[];r.some(e=>w(e,n))||await $({panelPlaces:{...V?.panelPlaces,[e.id]:[...r,n]}})},Mr=async(e,n)=>{G(null),e.id===`quick`?(await $({quickAccess:t.filter(e=>!w(e.path,n)).map(e=>e.path)}),g(await s())):await $({panelPlaces:{...V?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!w(e,n))}})},Nr=async(e,n,r)=>{if(w(n,r))return;let i=e.id===`quick`?t.map(e=>e.path):e.places??[],a=i.findIndex(e=>w(e,n)),o=i.findIndex(e=>w(e,r));if(a<0||o<0)return;let c=[...i],[l]=c.splice(a,1);c.splice(o,0,l),e.id===`quick`?(await $({quickAccess:c}),g(await s())):await $({panelPlaces:{...V?.panelPlaces,[e.id]:c}})},Pr=(e,t)=>({draggable:B,onDragOver:e=>{B&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{B&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{B&&(n.preventDefault(),Nr(e,n.dataTransfer.getData(`text/plain`),t))}}),Fr=e=>e.id===`quick`?t:(e.places??[]).map(e=>{let n=t.find(t=>w(t.path,e));return{name:V?.placeNames?.[e]??n?.name??(He(e)||e),path:e,kind:`folder`,icon:n?.icon??V?.placeIcons?.[e]??null}}),Ir=e=>{if(i.length===0)return(0,E.jsx)(L,{children:R(`files_and_folders_you_open_show_up_here`)});let t=i.slice(0,o);return e.view===`grid`?(0,E.jsx)(A,{children:t.map(e=>{let t=y(z,e.path);return(0,E.jsxs)(j,{$plain:!1,$selected:J===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?p(e.path,S(t)):u(e.path))},onDoubleClick:()=>p(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,children:[(0,E.jsx)(M,{children:t&&z.useIcons?(0,E.jsx)(x,{place:t,size:18}):(0,E.jsx)(v,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,E.jsxs)(N,{children:[(0,E.jsx)(`strong`,{children:t?.name||e.name}),(0,E.jsx)(P,{children:e.path})]})]},e.path)})}):(0,E.jsx)(It,{children:t.map(e=>{let t=y(z,e.path);return(0,E.jsxs)(F,{$selected:J===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?p(e.path,S(t)):u(e.path))},onDoubleClick:()=>p(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&z.useIcons?(0,E.jsx)(x,{place:t,size:15}):(0,E.jsx)(v,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,E.jsxs)(I,{children:[(0,E.jsx)(`strong`,{children:t?.name||e.name}),(0,E.jsx)(P,{children:e.path})]})]},e.path)})})},Lr=e=>{let t=V?.favorites??[],n=async e=>{await $({favorites:t.filter(t=>t.path!==e)})},r=async(e,n)=>{e&&!t.some(t=>w(t.path,e))&&await $({favorites:[...t,{path:e,name:He(e)||e,isDirectory:n}]})},i=(e,t,n)=>{B||Y(t,n)||(n?p(t,S(e)):u(t))},a=B?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(Lt,{$row:e.view===`list`,onClick:()=>void ke().then(e=>r(e,!1)),title:R(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,E.jsx)(b,{size:15}):(0,E.jsx)(M,{children:(0,E.jsx)(b,{size:15})}),e.view===`list`?(0,E.jsxs)(I,{children:[(0,E.jsx)(`strong`,{children:R(`add_file`)}),(0,E.jsx)(P,{children:R(`pin_any_file_here`)})]}):(0,E.jsxs)(N,{children:[(0,E.jsx)(`strong`,{children:R(`add_file`)}),(0,E.jsx)(P,{children:R(`pin_any_file_here`)})]})]}),(0,E.jsxs)(Lt,{$row:e.view===`list`,onClick:()=>void Te().then(e=>r(e,!0)),title:R(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,E.jsx)(b,{size:15}):(0,E.jsx)(M,{children:(0,E.jsx)(b,{size:15})}),e.view===`list`?(0,E.jsxs)(I,{children:[(0,E.jsx)(`strong`,{children:R(`add_folder`)}),(0,E.jsx)(P,{children:R(`pin_any_folder_here`)})]}):(0,E.jsxs)(N,{children:[(0,E.jsx)(`strong`,{children:R(`add_folder`)}),(0,E.jsx)(P,{children:R(`pin_any_folder_here`)})]})]})]}):null;return t.length===0&&!B?(0,E.jsx)(L,{children:R(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,E.jsxs)(A,{children:[t.map(e=>{let t=y(z,e.path);return(0,E.jsxs)(j,{$plain:B,$selected:J===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!B&&p(e.path,!1),onContextMenu:t=>!B&&X(t,e.path,e.isDirectory),title:e.path,children:[B&&(0,E.jsx)(Kt,{onClick:t=>{t.stopPropagation(),n(e.path)},title:R(`remove_from_favorites`),type:`button`,children:(0,E.jsx)(C,{size:11})}),(0,E.jsx)(M,{children:t&&z.useIcons?(0,E.jsx)(x,{place:t,size:18}):(0,E.jsx)(v,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,E.jsxs)(N,{children:[(0,E.jsx)(`strong`,{children:t?.name||e.name}),(0,E.jsx)(P,{children:e.path})]})]},e.path)}),a]}):(0,E.jsxs)(It,{children:[t.map(e=>{let t=y(z,e.path);return(0,E.jsxs)(F,{$selected:J===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!B&&p(e.path,!1),onContextMenu:t=>!B&&X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&z.useIcons?(0,E.jsx)(x,{place:t,size:15}):(0,E.jsx)(v,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,E.jsxs)(I,{children:[(0,E.jsx)(`strong`,{children:t?.name||e.name}),(0,E.jsx)(P,{children:e.path})]}),B&&(0,E.jsx)(Kt,{$inline:!0,onClick:t=>{t.stopPropagation(),n(e.path)},title:R(`remove_from_favorites`),type:`button`,children:(0,E.jsx)(C,{size:11})})]},e.path)}),a]})},Rr=e=>{if(r.length===0)return(0,E.jsx)(L,{children:R(`no_drives_are_available`)});let t=r.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=Sn?.drive.name===t.name,i=r?(0,E.jsx)(sn,{maxLength:32,onCancel:()=>Cn(null),onChange:e=>Cn({...Sn,label:e}),onCommit:()=>void pr(),value:Sn?.label??``}):(0,E.jsx)(E.Fragment,{children:Be(t)}),a=!r&&B&&mr&&(0,E.jsx)(qt,{onClick:e=>{e.stopPropagation(),fr(t)},title:R(`rename_volume`),type:`button`,children:(0,E.jsx)(Pe,{size:11})}),o=(0,E.jsx)(P,{children:R(`free_free_of_total`,{free:Ve(t.freeSpace),total:Ve(t.totalSize)})});return e.view===`grid`?(0,E.jsxs)(j,{$plain:!1,$selected:J===t.name,onClick:e=>{!r&&Y(t.name,!0)||r||p(t.name,S(e))},onDoubleClick:()=>!r&&p(t.name,!1),onContextMenu:e=>!r&&X(e,t.name,!0),title:t.name,children:[(0,E.jsx)(M,{children:(0,E.jsx)(Me,{size:18})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(`strong`,{children:[i,r&&ze(t),a]}),o]})]},t.name):(0,E.jsxs)(F,{as:r?`div`:`button`,$selected:J===t.name,onClick:r?void 0:e=>{Y(t.name,!0)||p(t.name,S(e))},onDoubleClick:r?void 0:()=>p(t.name,!1),onContextMenu:r?void 0:e=>X(e,t.name,!0),title:t.name,type:r?void 0:`button`,children:[(0,E.jsx)(Me,{size:18}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(`strong`,{children:[i,r&&ze(t),a]}),o]}),(0,E.jsx)(Rt,{children:(0,E.jsx)(zt,{$used:n,$tone:Le(n)})})]},t.name)});return e.view===`grid`?(0,E.jsx)(A,{children:t}):(0,E.jsx)(It,{children:t})},zr=()=>{let e=async e=>{kn(e.id);try{await se(e.host,e.port)}finally{kn(null)}},t=async()=>{let e=An.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){kn(`manual`);try{await se(n,r)}finally{kn(null)}}};return(0,E.jsxs)(Zt,{children:[(0,E.jsxs)(Qt,{children:[(0,E.jsx)($t,{onChange:e=>jn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&t()},placeholder:R(`address_e_g_192_168_1_20_45701`),value:An}),(0,E.jsx)(an,{disabled:On!==null||!An.includes(`:`),onClick:()=>void t(),type:`button`,children:R(On===`manual`?`pairing`:`pair_by_address`)})]}),En.length===0&&(0,E.jsx)(L,{children:R(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),En.map(t=>(0,E.jsxs)(en,{children:[(0,E.jsxs)(tn,{children:[(0,E.jsx)(oe,{size:14}),(0,E.jsx)(nn,{title:t.host,children:t.name}),(0,E.jsx)(rn,{$online:t.online,children:t.paired?t.online?R(`paired`):R(`offline`):R(`not_paired`)}),!t.paired&&t.online&&(0,E.jsx)(an,{disabled:On===t.id,onClick:()=>void e(t),type:`button`,children:On===t.id?R(`pairing`):R(`pair`)})]}),t.paired&&t.shares.length===0&&(0,E.jsx)(P,{children:R(`no_folders_are_shared_with_the_app_on_this_device`)}),t.shares.map(e=>(0,E.jsxs)(F,{onClick:n=>p(he(t.id,e.id),S(n)),title:`${t.name} · ${e.name}`,type:`button`,children:[(0,E.jsx)(oe,{size:14}),(0,E.jsxs)(I,{children:[(0,E.jsx)(`strong`,{children:e.name}),(0,E.jsx)(P,{children:t.name})]}),(0,E.jsx)(ue,{size:12})]},e.id))]},t.id))]})},Br=e=>{switch(e.kind){case`share`:return zr();case`favorites`:return Lr(e);case`quick`:{let t=Fr(e);return!B&&t.length===0?(0,E.jsx)(L,{children:R(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,E.jsxs)(A,{children:[t.map(t=>(0,E.jsxs)(j,{$plain:B,$selected:J===t.path,...Pr(e,t.path),onClick:e=>{!B&&!Y(t.path,!0)&&p(t.path,S(e))},onDoubleClick:()=>!B&&p(t.path,!1),onContextMenu:e=>!B&&X(e,t.path,!0),title:t.path,children:[B&&(0,E.jsx)(Kt,{onClick:n=>{n.stopPropagation(),Mr(e,t.path)},title:R(`remove_from_quick_access`),type:`button`,children:(0,E.jsx)(C,{size:11})}),(0,E.jsxs)(Wt,{children:[B?(0,E.jsx)(Gt,{onClick:e=>{e.stopPropagation(),G(lr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:R(`change_icon`),type:`button`,children:(0,E.jsx)(M,{children:(0,E.jsx)(x,{place:t})})}):(0,E.jsx)(M,{children:(0,E.jsx)(x,{place:t})}),lr(t.path)&&(0,E.jsx)(Oe,{onPick:e=>void ur(t.path,e),value:V?.placeIcons?.[t.path]??t.icon})]}),(0,E.jsxs)(N,{children:[K?.path===t.path?(0,E.jsx)(`strong`,{children:(0,E.jsx)(sn,{onCancel:()=>q(null),onChange:e=>q({path:t.path,name:e}),onCommit:()=>void dr(t.path,K?.name??``),value:K?.name??``})}):(0,E.jsxs)(`strong`,{children:[t.name,B&&(0,E.jsx)(qt,{onClick:e=>{e.stopPropagation(),G(null),q({path:t.path,name:t.name})},title:R(`rename_folder`),type:`button`,children:(0,E.jsx)(Pe,{size:11})})]}),(0,E.jsx)(P,{children:t.path})]})]},t.path)),B&&(0,E.jsxs)(Lt,{onClick:()=>void jr(e),title:R(`pin_a_folder_here`),type:`button`,children:[(0,E.jsx)(M,{children:(0,E.jsx)(b,{size:15})}),(0,E.jsxs)(N,{children:[(0,E.jsx)(`strong`,{children:R(`add_folder`)}),(0,E.jsx)(P,{children:R(`pin_a_directory_here`)})]})]})]}):(0,E.jsxs)(It,{children:[t.map(t=>(0,E.jsxs)(F,{$selected:J===t.path,...Pr(e,t.path),onClick:e=>{!B&&!Y(t.path,!0)&&p(t.path,S(e))},onDoubleClick:()=>!B&&p(t.path,!1),onContextMenu:e=>!B&&X(e,t.path,!0),title:t.path,type:`button`,children:[(0,E.jsxs)(Wt,{children:[B?(0,E.jsx)(Gt,{onClick:e=>{e.stopPropagation(),G(lr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:R(`change_icon`),type:`button`,children:(0,E.jsx)(x,{place:t,size:15})}):(0,E.jsx)(x,{place:t,size:15}),lr(t.path)&&(0,E.jsx)(Oe,{onPick:e=>void ur(t.path,e),value:V?.placeIcons?.[t.path]??t.icon})]}),(0,E.jsxs)(I,{children:[K?.path===t.path?(0,E.jsx)(`strong`,{children:(0,E.jsx)(sn,{onCancel:()=>q(null),onChange:e=>q({path:t.path,name:e}),onCommit:()=>void dr(t.path,K?.name??``),value:K?.name??``})}):(0,E.jsxs)(`strong`,{children:[t.name,B&&(0,E.jsx)(qt,{onClick:e=>{e.stopPropagation(),G(null),q({path:t.path,name:t.name})},title:R(`rename_folder`),type:`button`,children:(0,E.jsx)(Pe,{size:11})})]}),(0,E.jsx)(P,{children:t.path})]}),B&&(0,E.jsx)(Kt,{$inline:!0,onClick:n=>{n.stopPropagation(),Mr(e,t.path)},title:R(`remove_from_quick_access`),type:`button`,children:(0,E.jsx)(C,{size:11})})]},t.path)),B&&(0,E.jsxs)(Lt,{$row:!0,onClick:()=>void jr(e),title:R(`pin_a_folder_here`),type:`button`,children:[(0,E.jsx)(b,{size:15}),(0,E.jsxs)(I,{children:[(0,E.jsx)(`strong`,{children:R(`add_folder`)}),(0,E.jsx)(P,{children:R(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,E.jsx)(cn,{mode:e.view,onContextMenu:X,onOpen:p,onSelectionChange:vt,selectCards:_t,version:te});case`recent`:return Ir(e);case`drives`:return Rr(e);default:return(0,E.jsx)(ln,{mode:e.view,onContextMenu:X,onOpen:p,onPick:gt,onSelectionChange:vt,selectCards:_t,openOnSingleClick:V?.openOnSingleClick??l().openOnSingleClick,path:e.path??c,platform:on,selectionMenuId:`overview:${e.id}`,showCheckboxes:V?.showCheckboxes??l().showCheckboxes,visibilityVersion:ft})}};return(0,E.jsxs)(Ye,{$flush:!!V?.overviewBanner,ref:Hn,children:[!ht&&(0,E.jsxs)(Ct,{$overlay:!!V?.overviewBanner,children:[(0,E.jsx)(wt,{role:`group`,title:R(`columns`),children:[1,2,3,4,5].map(e=>(0,E.jsx)(Tt,{$active:hr===e,onClick:()=>void $({overviewColumns:e}),title:Ue(R,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),B&&(0,E.jsxs)(Et,{children:[(0,E.jsxs)(O,{onClick:()=>xn(e=>!e),onPointerDown:e=>e.stopPropagation(),title:R(`add_a_panel`),type:`button`,children:[(0,E.jsx)(b,{size:12}),R(`add_panel`)]}),bn&&(0,E.jsx)(Dt,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`home`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,E.jsx)(Ot,{onClick:()=>{xn(!1),Ar(e)},type:`button`,children:R(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`home`?`home`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),B&&(0,E.jsxs)(O,{onClick:()=>void gr(),title:R(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,E.jsx)(ge,{size:12}),R(`restore_default_panels`)]}),Fn.available&&(0,E.jsx)(k,{onClick:e=>Fn.open(e.clientX,e.clientY),title:R(`selection_menu`),type:`button`,children:(0,E.jsx)(ae,{size:14})}),(0,E.jsxs)(O,{onClick:()=>{un(e=>!e),xn(!1),G(null),q(null),Cn(null)},title:R(B?`done`:`edit`),type:`button`,children:[B?(0,E.jsx)(De,{size:13}):(0,E.jsx)(Pe,{size:13}),R(B?`done`:`edit`)]})]}),wn&&(0,E.jsx)(Xt,{children:wn}),V?.overviewBanner&&(0,E.jsxs)(Xe,{ref:Un,style:{height:`${Gn}px`,"--banner-image-width":`${er}px`,"--banner-image-shift":`${rr}px`,"--banner-travel":`${nr}px`,"--banner-overlap":`0px`},children:[(0,E.jsx)(Ze,{children:hn?(0,E.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&Yn({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:_n??void 0}):(0,E.jsx)(`img`,{alt:``,onLoad:e=>{let t=U?1920:e.currentTarget.naturalWidth||1920,n=U?1080:e.currentTarget.naturalHeight||1080;Yn({width:t,height:n})},ref:Wn,src:_n??void 0})}),B&&(0,E.jsx)(Qe,{onDoubleClick:()=>{Vn.current=null,zn(null),$({overviewBannerHeight:220})},onPointerCancel:Cr,onPointerDown:xr,onPointerMove:Sr,onPointerUp:Cr,title:R(`drag_to_resize_double_click_to_reset`)})]}),(0,E.jsxs)($e,{$offset:V?.overviewBanner?100:0,children:[B&&(0,E.jsxs)(et,{children:[(0,E.jsxs)(tt,{children:[(0,E.jsx)(nt,{children:R(`banners`)}),V?.overviewBanner&&(0,E.jsxs)(O,{onClick:()=>ar(!0),title:R(`adjust_framing`),type:`button`,children:[(0,E.jsx)(Pe,{size:12}),R(`adjust_framing`)]})]}),(0,E.jsxs)(rt,{children:[(0,E.jsx)(st,{children:(0,E.jsx)(ct,{$active:!V?.overviewBanner,onClick:yr,title:R(`no_banner`),type:`button`,children:(0,E.jsxs)(dt,{children:[(0,E.jsx)(C,{size:16}),(0,E.jsx)(`span`,{children:R(`no_banner`)})]})})}),Ne.map(t=>(0,E.jsx)(st,{children:(0,E.jsx)(ct,{$active:V?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:`${R(t.concept)} · ${R(t.preset)}`,type:`button`,children:(0,E.jsx)(Ge,{source:t.id,theme:e})})},t.id)),Ae.map(t=>(0,E.jsx)(st,{children:(0,E.jsxs)(ct,{$active:V?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:R(t.name),type:`button`,children:[(0,E.jsx)(Ge,{poster:t.poster,source:t.id,theme:e}),(0,E.jsx)(ut,{children:(0,E.jsx)(ye,{size:11})})]})},t.id)),(V?.overviewBanners??[]).map(t=>(0,E.jsxs)(st,{children:[(0,E.jsx)(ct,{$active:V?.overviewBanner===t||V?.overviewBanner===`url:${t}`,onClick:()=>void $({overviewBanner:Re(t)?`url:${t}`:t}),title:t,type:`button`,children:(0,E.jsx)(Ge,{source:t,theme:e})}),(0,E.jsx)(lt,{onClick:()=>br(t),title:R(`remove`),type:`button`,children:(0,E.jsx)(C,{size:10})})]},t)),(0,E.jsxs)(St,{onClick:()=>void _r(),title:R(`add_banner`),type:`button`,children:[(0,E.jsx)(b,{size:18}),(0,E.jsx)(`span`,{children:R(`add_banner`)})]})]}),(0,E.jsxs)(it,{children:[(0,E.jsx)(at,{onChange:e=>yn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&vr()},placeholder:`https://…`,value:vn}),(0,E.jsx)(ot,{disabled:!Re(vn),onClick:()=>void vr(),type:`button`,children:R(`add_url`)})]})]}),(0,E.jsx)(kt,{ref:sr,$columns:hr,children:Z.map(e=>{let t=Q.indexOf(e.id);return(0,E.jsxs)(At,{children:[(0,E.jsxs)(jt,{children:[(0,E.jsxs)(Mt,{children:[(0,E.jsxs)(Wt,{children:[B?(0,E.jsx)(Gt,{onClick:()=>G(cr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:R(`change_icon`),type:`button`,children:(0,E.jsx)(ve,{panel:e,size:15})}):(0,E.jsx)(ve,{panel:e,size:15}),cr(e.id)&&(0,E.jsx)(Oe,{onPick:t=>kr(e.id,t),value:e.icon})]}),B?(0,E.jsx)(Ft,{defaultValue:e.title,onBlur:t=>Tr(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,E.jsx)(Pt,{children:R(e.title)})]}),(0,E.jsxs)(Nt,{children:[!B&&e.kind===`recent`&&(0,E.jsx)(O,{onClick:()=>void ne().then(ie),title:R(`clear`),type:`button`,children:R(`clear`)}),!B&&e.kind===`frequent`&&(0,E.jsx)(O,{onClick:()=>void h().then(()=>We?.()),title:R(`clear_the_frequent_list`),type:`button`,children:R(`clear`)}),!B&&(e.kind===`home`||e.kind===`folder`)&&(0,E.jsx)(O,{onClick:()=>p(e.path??c),title:R(`open_folder`),type:`button`,children:R(`open`)}),B&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(k,{$active:e.pinned,onClick:()=>Dr(e.id),title:e.pinned?R(`unpin_from_the_sidebar`):R(`pin_to_the_sidebar`),type:`button`,children:(0,E.jsx)(me,{size:12})}),(0,E.jsx)(k,{$active:e.view===`list`,onClick:()=>Er(e.id,`list`),title:R(`list`),type:`button`,children:(0,E.jsx)(ce,{size:13})}),(0,E.jsx)(k,{$active:e.view===`grid`,onClick:()=>Er(e.id,`grid`),title:R(`grid`),type:`button`,children:(0,E.jsx)(Ee,{size:13})}),(0,E.jsx)(k,{disabled:t===0,onClick:()=>wr(e.id,-1),title:R(`move_up`),type:`button`,children:(0,E.jsx)(we,{size:12})}),(0,E.jsx)(k,{disabled:t===Q.length-1,onClick:()=>wr(e.id,1),title:R(`move_down`),type:`button`,children:(0,E.jsx)(we,{size:12})}),(0,E.jsx)(k,{onClick:()=>Or(e.id),title:R(`remove_panel`),type:`button`,children:(0,E.jsx)(C,{size:12})})]})]})]}),e.kind===`home`||e.kind===`folder`?Br(e):(0,E.jsx)(Vt,{children:Br(e)})]},e.id)})})]}),ir&&_n&&(0,E.jsx)(Ke,{height:Gn,offset:Xn,onCancel:()=>ar(!1),onSave:e=>{$({overviewBannerOffset:e}),ar(!1)},source:_n,video:hn}),In&&(0,E.jsx)(Ce,{directory:c,menu:{x:In.x,y:In.y,paths:[In.target.path]},onClose:()=>Ln(null),onCopy:(e,t)=>void Ie(e,t),onAddToTray:yt,onAddFavorite:bt,onRemoveFavorite:xt,favoritePaths:Bt,onExtractArchive:Ht,onOpenAsArchive:Ut,onAddToStartMenu:Jt,onOpen:or,onOpenFile:e=>gt?gt(e):void u(e),shortcuts:be(),target:In.target})]})}function sn({value:e,onChange:t,onCommit:n,onCancel:r,maxLength:i=120}){let o=a();return(0,E.jsxs)(Jt,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,E.jsx)(`input`,{autoFocus:!0,maxLength:i,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&r()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,E.jsx)(Yt,{onClick:r,title:o(`cancel`),type:`button`,children:(0,E.jsx)(C,{size:11})}),(0,E.jsx)(Yt,{$apply:!0,onClick:n,title:o(`rename_volume`),type:`button`,children:(0,E.jsx)(De,{size:12})})]})}function cn({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:o}){let s=a(),[l,u]=(0,T.useState)(null),[d,ee]=(0,T.useState)(null),f=re(),te=e=>i?(ee(e),r?.([e]),!0):!1;if((0,T.useEffect)(()=>{c().then(u,()=>u([]))},[o]),!l)return(0,E.jsx)(L,{children:s(`reading`)});if(l.length===0)return(0,E.jsx)(L,{children:s(`folders_you_open_often_show_up_here`)});let p=e=>Ue(s,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,E.jsx)(A,{children:l.map(e=>{let r=y(f,e.path);return(0,E.jsxs)(j,{$plain:!1,$selected:d===e.path,onClick:n=>{te(e.path)||t(e.path,S(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,E.jsx)(M,{children:r&&f.useIcons?(0,E.jsx)(x,{place:r,size:18}):(0,E.jsx)(v,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,E.jsxs)(N,{children:[(0,E.jsx)(`strong`,{children:r?.name||e.name}),(0,E.jsx)(P,{children:p(e)})]})]},e.path)})}):(0,E.jsx)(It,{children:l.map(e=>{let r=y(f,e.path);return(0,E.jsxs)(F,{$selected:d===e.path,onClick:n=>{te(e.path)||t(e.path,S(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&f.useIcons?(0,E.jsx)(x,{place:r,size:15}):(0,E.jsx)(v,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,E.jsxs)(I,{children:[(0,E.jsx)(`strong`,{children:r?.name||e.name}),(0,E.jsx)(P,{children:p(e)})]})]},e.path)})})}function ln({path:e,mode:t,onOpen:r,onContextMenu:i,onPick:o,onSelectionChange:s,selectCards:c=!1,selectionMenuId:l,showCheckboxes:d,openOnSingleClick:ee,visibilityVersion:f,platform:ne}){let m=a(),[h,_]=(0,T.useState)(null),[ae,oe]=(0,T.useState)(null),se=re();return(0,T.useEffect)(()=>{e&&(_(null),g(e).then(_,()=>_(null)))},[e,f]),(0,T.useEffect)(()=>{if(n.available)return Se(`fs.changed`,t=>{typeof t?.path==`string`&&w(t.path,e)&&g(e,!1).then(_,()=>void 0)})},[e]),h?t===`list`?(0,E.jsx)(Bt,{children:(0,E.jsx)(ie,{platform:ne,error:null,listing:h,loading:!1,onOpen:r,onOpenFile:o??(e=>void u(e)),onRefresh:()=>void g(e,!1).then(_,()=>void 0),onRename:(e,t)=>_(n=>n&&{...n,entries:n.entries.map(n=>w(n.fullPath,e)?{...n,name:He(t),fullPath:t}:n)}),onSelectionChange:s,selectionMenuId:l,onSort:()=>void 0,openOnSingleClick:ee,enableShortcuts:!1,showCheckboxes:d,showDetails:!1,showImages:!1,view:{...p(),columns:te().columns??[]}})}):(0,E.jsx)(Vt,{children:h.entries.length===0?(0,E.jsx)(L,{children:m(`this_folder_is_empty`)}):(0,E.jsx)(Ht,{children:h.entries.map(e=>{let t=y(se,e.fullPath);return(0,E.jsxs)(Ut,{$selected:ae===e.fullPath,onClick:t=>{c?(oe(e.fullPath),s?.([e.fullPath])):e.isDirectory?r(e.fullPath,S(t)):u(e.fullPath)},onDoubleClick:()=>e.isDirectory?r(e.fullPath,!1):o?.(e.fullPath),onContextMenu:t=>i?.(t,e.fullPath,e.isDirectory),title:e.name,type:`button`,children:[t&&se.useIcons?(0,E.jsx)(x,{place:t,size:16}):(0,E.jsx)(v,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:16}),(0,E.jsx)(`span`,{children:t?.name||e.name})]},e.fullPath)})})}):(0,E.jsx)(L,{children:m(`reading`)})}export{We as n,on as t};