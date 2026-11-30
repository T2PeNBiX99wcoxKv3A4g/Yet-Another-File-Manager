import{A as e,C as t,M as n,N as r,S as i,T as a,k as o}from"./dist-Ct-XC0S-.js";import{D as s,I as c,Q as l,W as u,Y as d,f,j as p,l as ee,p as te,u as ne,ut as m,w as h,x as g}from"./ConfirmDialog-Dai1wQMM.js";import{t as _}from"./textSearch-WvjoFiHR.js";import{$ as re,$t as v,At as ie,Bt as y,D as ae,Gt as oe,Ht as se,I as ce,It as le,J as b,L as ue,N as de,Pt as fe,Qt as pe,St as me,T as he,U as ge,W as x,Wt as S,X as _e,Y as ve,Z as ye,b as be,en as xe,fn as C,ht as Se,it as Ce,k as we,kt as Te,on as Ee,p as De,pn as Oe,pt as ke,qt as Ae,rt as je,v as Me,x as Ne,y as Pe,yt as w}from"./main-2VvywlgS.js";import{D as Fe,E as T,b as Ie,d as Le,f as Re,p as ze,u as Be,w as Ve}from"./theme-C8KR5QIf.js";var He=n({OverviewView:()=>on}),E=r(e(),1),D=t();function Ue({source:e,poster:t,theme:n}){let r=Ie(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=m(a,0,i?`.${i}`:``),s=t??be(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,D.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,D.jsx)(`img`,{alt:``,src:s}):null}function We({source:e,video:t,height:n,offset:r,onCancel:a,onSave:o}){let s=i(),c=(0,E.useRef)(null),l=(0,E.useRef)(null),u=(0,E.useRef)(!1),[d,f]=(0,E.useState)(null),[p,ee]=(0,E.useState)(null),[te,ne]=(0,E.useState)(0),m=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?f({width:1920,height:1080}):n>0&&r>0&&f({width:n,height:r}),i.width>0&&i.height>0&&ee({width:i.width,height:i.height})},h=p&&d?Math.min(p.height,n*(p.width/d.width)):0,g=Math.max(0,(p?.height??0)-h);(0,E.useEffect)(()=>{p&&d&&!u.current&&(u.current=!0,ne(Math.min(g,Math.max(0,r*g))))},[p,d,g,r]),(0,E.useEffect)(()=>{let e=()=>m();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,E.useEffect)(()=>{let e=window.requestAnimationFrame(m);return()=>window.cancelAnimationFrame(e)},[e,t]);let _=e=>{l.current={y:e.clientY,top:te},e.currentTarget.setPointerCapture(e.pointerId)},re=e=>{let t=l.current;t&&ne(Math.min(g,Math.max(0,t.top+e.clientY-t.y)))},v=e=>{l.current=null,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)};return(0,D.jsx)(ut,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,D.jsxs)(dt,{children:[(0,D.jsxs)(ft,{children:[(0,D.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,D.jsx)(yt,{onClick:a,title:s(`cancel`),type:`button`,children:(0,D.jsx)(w,{size:12})})]}),(0,D.jsx)(pt,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,D.jsxs)(mt,{children:[t?(0,D.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{m(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,D.jsx)(`img`,{alt:``,draggable:!1,onLoad:m,ref:e=>{c.current=e},src:e}),h>0&&(0,D.jsx)(ht,{onPointerCancel:v,onPointerDown:_,onPointerMove:re,onPointerUp:v,style:{height:h,top:te},children:(0,D.jsx)(gt,{})})]}),(0,D.jsxs)(_t,{children:[(0,D.jsx)(vt,{onClick:a,type:`button`,children:s(`cancel`)}),(0,D.jsx)(vt,{$primary:!0,onClick:()=>o(g>0?te/g:r),type:`button`,children:s(`save`)})]})]})})}var Ge=150,Ke=120,O=200,qe=o.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: ${({$flush:e})=>e?`0 26px 34px`:`14px 26px 34px`};
`,Je=o.div`
    position: relative;
    margin: 0 -26px 0;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,Ye=o.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(100% + ${O}px);
    overflow: hidden;
    pointer-events: none;
    /* Opaque for the whole frame, then a long fade over the extra strip. The stops use the frame
       height, not a percentage, so a tall banner never fades inside its own picture. */
    -webkit-mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${O}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(O*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(O*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(O*.18)}px),
    transparent 100%);
    mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${O}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(O*.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(O*.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(O*.18)}px),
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
`,Xe=o.div`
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
`,Ze=o.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,Qe=o.section`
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
`,$e=o.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,et=o.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,tt=o.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,nt=o.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,rt=o.input`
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
`,it=o.button`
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
`,at=o.div`
    position: relative;
    width: 132px;
    height: 72px;
`,ot=o.button`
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
`,st=o.button`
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
`,ct=o.span`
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
`,lt=o.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,ut=o.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,dt=o.div`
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
`,ft=o.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,pt=o.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,mt=o.div`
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
`,ht=o.div`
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
`,gt=o.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,_t=o.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,vt=o.button`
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
`,yt=o.button`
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
`,bt=o.button`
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
`,xt=o.div`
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
`,St=o.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Ct=o.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,k=o.button`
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
`,wt=o.div`
    position: relative;
    display: inline-flex;
`,Tt=o.div`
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
`,Et=o.button`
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
`,Dt=o.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,Ot=o.section`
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
`,kt=o.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,At=o.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,jt=o.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Mt=o.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,Nt=o.input`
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
`,A=o.button`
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
`,Pt=o.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,Ft=o.div`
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
`,j=o.span`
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
`,M=o.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,N=o.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,It=o.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,P=o.button`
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
`,F=o.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,Lt=o.button`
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
`,Rt=o.span`
    width: 100px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,zt=o.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 3px;
    background: ${({$tone:e})=>e};
`,Bt=o.div`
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
`,Vt=o.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,Ht=o.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 4px;
`,Ut=o.button`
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
`,Wt=o.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,Gt=o.button`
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
`,Kt=o.button`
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
`,qt=o.button`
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
`,Jt=o.span`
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
`,Yt=o.button`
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
`,Xt=o.p`
    margin-bottom: 12px;
    padding: 8px 10px;
    border: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: var(--radius-sm);
    background: rgba(251, 191, 36, 0.08);
    font-size: 12px;
    color: #fcd34d;
`,I=o.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`,Zt=o.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,Qt=o.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,$t=o.input`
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
`,en=o.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.28);
`,tn=o.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,nn=o.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rn=o.span`
    margin-left: auto;
    padding: 1px 7px;
    border-radius: 999px;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
    font-size: 9.5px;
    white-space: nowrap;
`,an=o.button`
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
`;function on({theme:e,places:t,drives:n,recent:r,recentLimit:o,homePath:f,historyVersion:te,onOpen:h,onPlacesChanged:g,onRecentCleared:he,onLayoutChanged:He,onHistoryChanged:Ge,onDrivesChanged:ut,visibilityVersion:dt=0,find:ft,onSearchMatches:pt,readOnly:mt=!1,onPick:ht,selectCards:gt=!1,onSelectionChange:_t,onAddToTray:vt,onAddFavorite:yt,onRemoveFavorite:Bt,favoritePaths:Ht,onExtractArchive:Ut,onOpenAsArchive:Jt,onAddToStartMenu:Yt,settingsVersion:on=0,platform:un}){let L=i(),R=xe(),[z,dn]=(0,E.useState)(!1),[B,fn]=(0,E.useState)(null),V=B?.overviewBanner??null,H=V?.startsWith(`builtin:`)??!1,pn=V?.startsWith(`url:`)?V.slice(4):Ie(V)?V:null,mn=H||pn?``:V??``,hn=H?``:pn?pn.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:mn.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,gn=H?Ne(V):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(hn),_n=m(mn.length>0?mn:null,0,hn?`.${hn}`:``),vn=V?be(V,e)??pn??_n:null,[yn,bn]=(0,E.useState)(``),[U,W]=(0,E.useState)(null),[xn,Sn]=(0,E.useState)(!1),[Cn,wn]=(0,E.useState)(null),[G,K]=(0,E.useState)(null),[Tn,En]=(0,E.useState)(null),[Dn,On]=(0,E.useState)([]),[kn,An]=(0,E.useState)(null),[jn,Mn]=(0,E.useState)(``),[q,Nn]=(0,E.useState)(null),[Pn,Fn]=(0,E.useState)(null),In=we(`overview`),[Ln,Rn]=(0,E.useState)(null),[zn,Bn]=(0,E.useState)(null),Vn=(0,E.useRef)(null),Hn=(0,E.useRef)(null),Un=(0,E.useRef)(null),Wn=(0,E.useRef)(null),Gn=(0,E.useRef)(null),Kn=zn??B?.overviewBannerHeight??u().overviewBannerHeight,[qn,Jn]=(0,E.useState)(0),[Yn,J]=(0,E.useState)(null),Xn=Math.min(1,Math.max(0,B?.overviewBannerOffset??u().overviewBannerOffset)),Zn=Kn+O,Qn=Yn&&qn>0?Yn.height*(qn/Yn.width):Zn,$n=Qn>0&&Qn<Zn+240?(Zn+240)/Qn:1,er=Math.max(1,Math.round(qn*$n)),tr=Math.max(0,Qn*$n-Zn),nr=Math.min(Ke,tr/2,Math.max(20,Kn*.42)),rr=nr+Xn*Math.max(0,tr-nr*2),[ir,ar]=(0,E.useState)(!1),Y=(e,t=!1)=>gt?(Nn(e),Fn({path:e,isDirectory:t}),_t?.([e]),!0):!1,X=(e,t,n)=>{e.preventDefault(),e.stopPropagation(),Nn(t),Fn({path:t,isDirectory:n}),Rn({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n}})};(0,E.useEffect)(()=>(ae(`overview`,Pn?(e,t)=>Rn({x:e,y:t,target:Pn}):null),()=>ae(`overview`,null)),[Pn]);let or=(e,t)=>h(e,t);(0,E.useEffect)(()=>{d().then(fn,()=>fn(null))},[on]),(0,E.useEffect)(()=>{if(a.available)return ue().then(On,()=>void 0),a.on(e=>{e.type===`share.peers`&&de().then(On,()=>void 0)})},[]),(0,E.useEffect)(()=>{let e=Un.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,E.useEffect)(()=>{if(H&&!gn){J({width:1920,height:1080});return}J(null);let e=Gn.current;e?.complete&&e.naturalWidth>0&&J({width:e.naturalWidth,height:e.naturalHeight})},[V,H,gn]),(0,E.useEffect)(()=>{let e=Wn.current;if(!e)return;let t=()=>Jn(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[B?.overviewBanner]),(0,E.useEffect)(()=>{if(!U)return;let e=()=>W(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||W(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[U]),(0,E.useEffect)(()=>{if(!xn)return;let e=()=>Sn(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[xn]);let Z=ye(B),Q=Z.map(e=>e.id),sr=(0,E.useRef)(null),cr=e=>U?.kind===`panel`&&U.id===e,lr=e=>U?.kind===`place`&&U.id===e;(0,E.useEffect)(()=>{if(!a.available)return;let e=Z.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path??f).filter(e=>e.length>0);return a.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>a.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),f]),_(sr,ft??null,`section`,pt??(()=>void 0),[r.length,t.length,n.length,dt]);let ur=async(e,t)=>{let n={...B?.placeIcons};t?n[e]=t:delete n[e],W(null),await $({placeIcons:n}),g(await s())},dr=async(e,t)=>{let n={...B?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],K(null),await $({placeNames:n}),g(await s())},fr=e=>{En(null),wn({drive:e,label:e.label||`Local Disk`})},pr=async()=>{if(!Cn)return;let{drive:e,label:t}=Cn;wn(null);let n=await c(e.name,t.trim());n.ok?(En(null),ut?.()):En(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},mr=un===`windows`,hr=B?.overviewColumns??u().overviewColumns,$=async e=>{if(!B)return;let t={...B,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};fn(await l(t)),He?.()},gr=async()=>{await $({overviewPanels:[...ve],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),g(await s()),dn(!1)},_r=async()=>{let e=await je([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=B?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},vr=async()=>{let e=yn.trim();if(!B||!Ie(e))return;let t=B.overviewBanners??[];bn(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},yr=()=>void $({overviewBanner:null}),br=e=>void $({overviewBanners:(B?.overviewBanners??[]).filter(t=>t!==e),...B?.overviewBanner===e||B?.overviewBanner===`url:${e}`?{overviewBanner:null}:{}}),xr=e=>{Vn.current={y:e.clientY,height:Kn},e.currentTarget.setPointerCapture(e.pointerId)},Sr=e=>{let t=Vn.current;if(!t)return;let n=Math.min(900,Math.max(120,t.height+e.clientY-t.y));Hn.current=n,Bn(n)},Cr=e=>{Vn.current=null,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId),Hn.current!==null&&($({overviewBannerHeight:Hn.current}),Hn.current=null)},wr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Tr=(e,t)=>{let n={...B?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},Er=(e,t)=>void $({overviewViews:{...B?.overviewViews,[e]:t}}),Dr=e=>{let t=B?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Or=e=>{W(null);let t=t=>{let n={...t};return delete n[e],n},n=B?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(B?.overviewTitles),overviewViews:t(B?.overviewViews),overviewIcons:t(B?.overviewIcons),panelPlaces:t(B?.panelPlaces)})},kr=(e,t)=>{let n={...B?.overviewIcons};t?n[e]=t:delete n[e],W(null),$({overviewIcons:n})},Ar=async e=>{if(!B)return;if(e===`folder`){let e=await Ce();if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},jr=async e=>{let n=await Ce();if(!n)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...t.map(e=>e.path),n])]}),g(await s());return}let r=e.places??[];r.some(e=>T(e,n))||await $({panelPlaces:{...B?.panelPlaces,[e.id]:[...r,n]}})},Mr=async(e,n)=>{W(null),e.id===`quick`?(await $({quickAccess:t.filter(e=>!T(e.path,n)).map(e=>e.path)}),g(await s())):await $({panelPlaces:{...B?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!T(e,n))}})},Nr=async(e,n,r)=>{if(T(n,r))return;let i=e.id===`quick`?t.map(e=>e.path):e.places??[],a=i.findIndex(e=>T(e,n)),o=i.findIndex(e=>T(e,r));if(a<0||o<0)return;let c=[...i],[l]=c.splice(a,1);c.splice(o,0,l),e.id===`quick`?(await $({quickAccess:c}),g(await s())):await $({panelPlaces:{...B?.panelPlaces,[e.id]:c}})},Pr=(e,t)=>({draggable:z,onDragOver:e=>{z&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{z&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{z&&(n.preventDefault(),Nr(e,n.dataTransfer.getData(`text/plain`),t))}}),Fr=e=>e.id===`quick`?t:(e.places??[]).map(e=>{let n=t.find(t=>T(t.path,e));return{name:B?.placeNames?.[e]??n?.name??(Be(e)||e),path:e,kind:`folder`,icon:n?.icon??B?.placeIcons?.[e]??null}}),Ir=e=>{if(r.length===0)return(0,D.jsx)(I,{children:L(`files_and_folders_you_open_show_up_here`)});let t=r.slice(0,o);return e.view===`grid`?(0,D.jsx)(Pt,{children:t.map(e=>{let t=v(R,e.path);return(0,D.jsxs)(Ft,{$plain:!1,$selected:q===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?h(e.path,C(t)):p(e.path))},onDoubleClick:()=>h(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,children:[(0,D.jsx)(j,{children:t&&R.useIcons?(0,D.jsx)(b,{place:t,size:18}):(0,D.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,D.jsxs)(M,{children:[(0,D.jsx)(`strong`,{children:t?.name||e.name}),(0,D.jsx)(N,{children:e.path})]})]},e.path)})}):(0,D.jsx)(It,{children:t.map(e=>{let t=v(R,e.path);return(0,D.jsxs)(P,{$selected:q===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?h(e.path,C(t)):p(e.path))},onDoubleClick:()=>h(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&R.useIcons?(0,D.jsx)(b,{place:t,size:15}):(0,D.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,D.jsxs)(F,{children:[(0,D.jsx)(`strong`,{children:t?.name||e.name}),(0,D.jsx)(N,{children:e.path})]})]},e.path)})})},Lr=e=>{let t=B?.favorites??[],n=async e=>{await $({favorites:t.filter(t=>t.path!==e)})},r=async(e,n)=>{e&&!t.some(t=>T(t.path,e))&&await $({favorites:[...t,{path:e,name:Be(e)||e,isDirectory:n}]})},i=(e,t,n)=>{z||Y(t,n)||(n?h(t,C(e)):p(t))},a=z?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(Lt,{$row:e.view===`list`,onClick:()=>void je().then(e=>r(e,!1)),title:L(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,D.jsx)(S,{size:15}):(0,D.jsx)(j,{children:(0,D.jsx)(S,{size:15})}),e.view===`list`?(0,D.jsxs)(F,{children:[(0,D.jsx)(`strong`,{children:L(`add_file`)}),(0,D.jsx)(N,{children:L(`pin_any_file_here`)})]}):(0,D.jsxs)(M,{children:[(0,D.jsx)(`strong`,{children:L(`add_file`)}),(0,D.jsx)(N,{children:L(`pin_any_file_here`)})]})]}),(0,D.jsxs)(Lt,{$row:e.view===`list`,onClick:()=>void Ce().then(e=>r(e,!0)),title:L(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,D.jsx)(S,{size:15}):(0,D.jsx)(j,{children:(0,D.jsx)(S,{size:15})}),e.view===`list`?(0,D.jsxs)(F,{children:[(0,D.jsx)(`strong`,{children:L(`add_folder`)}),(0,D.jsx)(N,{children:L(`pin_any_folder_here`)})]}):(0,D.jsxs)(M,{children:[(0,D.jsx)(`strong`,{children:L(`add_folder`)}),(0,D.jsx)(N,{children:L(`pin_any_folder_here`)})]})]})]}):null;return t.length===0&&!z?(0,D.jsx)(I,{children:L(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,D.jsxs)(Pt,{children:[t.map(e=>{let t=v(R,e.path);return(0,D.jsxs)(Ft,{$plain:z,$selected:q===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!z&&h(e.path,!1),onContextMenu:t=>!z&&X(t,e.path,e.isDirectory),title:e.path,children:[z&&(0,D.jsx)(Kt,{onClick:t=>{t.stopPropagation(),n(e.path)},title:L(`remove_from_favorites`),type:`button`,children:(0,D.jsx)(w,{size:11})}),(0,D.jsx)(j,{children:t&&R.useIcons?(0,D.jsx)(b,{place:t,size:18}):(0,D.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,D.jsxs)(M,{children:[(0,D.jsx)(`strong`,{children:t?.name||e.name}),(0,D.jsx)(N,{children:e.path})]})]},e.path)}),a]}):(0,D.jsxs)(It,{children:[t.map(e=>{let t=v(R,e.path);return(0,D.jsxs)(P,{$selected:q===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!z&&h(e.path,!1),onContextMenu:t=>!z&&X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&R.useIcons?(0,D.jsx)(b,{place:t,size:15}):(0,D.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,D.jsxs)(F,{children:[(0,D.jsx)(`strong`,{children:t?.name||e.name}),(0,D.jsx)(N,{children:e.path})]}),z&&(0,D.jsx)(Kt,{$inline:!0,onClick:t=>{t.stopPropagation(),n(e.path)},title:L(`remove_from_favorites`),type:`button`,children:(0,D.jsx)(w,{size:11})})]},e.path)}),a]})},Rr=e=>{if(n.length===0)return(0,D.jsx)(I,{children:L(`no_drives_are_available`)});let t=n.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=Cn?.drive.name===t.name,i=r?(0,D.jsx)(sn,{maxLength:32,onCancel:()=>wn(null),onChange:e=>wn({...Cn,label:e}),onCommit:()=>void pr(),value:Cn?.label??``}):(0,D.jsx)(D.Fragment,{children:Re(t)}),a=!r&&z&&mr&&(0,D.jsx)(qt,{onClick:e=>{e.stopPropagation(),fr(t)},title:L(`rename_volume`),type:`button`,children:(0,D.jsx)(y,{size:11})}),o=(0,D.jsx)(N,{children:L(`free_free_of_total`,{free:ze(t.freeSpace),total:ze(t.totalSize)})});return e.view===`grid`?(0,D.jsxs)(Ft,{$plain:!1,$selected:q===t.name,onClick:e=>{!r&&Y(t.name,!0)||r||h(t.name,C(e))},onDoubleClick:()=>!r&&h(t.name,!1),onContextMenu:e=>!r&&X(e,t.name,!0),title:t.name,children:[(0,D.jsx)(j,{children:(0,D.jsx)(me,{size:18})}),(0,D.jsxs)(M,{children:[(0,D.jsxs)(`strong`,{children:[i,r&&Le(t),a]}),o]})]},t.name):(0,D.jsxs)(P,{as:r?`div`:`button`,$selected:q===t.name,onClick:r?void 0:e=>{Y(t.name,!0)||h(t.name,C(e))},onDoubleClick:r?void 0:()=>h(t.name,!1),onContextMenu:r?void 0:e=>X(e,t.name,!0),title:t.name,type:r?void 0:`button`,children:[(0,D.jsx)(me,{size:18}),(0,D.jsxs)(F,{children:[(0,D.jsxs)(`strong`,{children:[i,r&&Le(t),a]}),o]}),(0,D.jsx)(Rt,{children:(0,D.jsx)(zt,{$used:n,$tone:Fe(n)})})]},t.name)});return e.view===`grid`?(0,D.jsx)(Pt,{children:t}):(0,D.jsx)(It,{children:t})},zr=()=>{let e=async e=>{An(e.id);try{await ce(e.host,e.port)}finally{An(null)}},t=async()=>{let e=jn.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){An(`manual`);try{await ce(n,r)}finally{An(null)}}};return(0,D.jsxs)(Zt,{children:[(0,D.jsxs)(Qt,{children:[(0,D.jsx)($t,{onChange:e=>Mn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&t()},placeholder:L(`address_e_g_192_168_1_20_45701`),value:jn}),(0,D.jsx)(an,{disabled:kn!==null||!jn.includes(`:`),onClick:()=>void t(),type:`button`,children:L(kn===`manual`?`pairing`:`pair_by_address`)})]}),Dn.length===0&&(0,D.jsx)(I,{children:L(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),Dn.map(t=>(0,D.jsxs)(en,{children:[(0,D.jsxs)(tn,{children:[(0,D.jsx)(Ae,{size:14}),(0,D.jsx)(nn,{title:t.host,children:t.name}),(0,D.jsx)(rn,{$online:t.online,children:t.paired?t.online?L(`paired`):L(`offline`):L(`not_paired`)}),!t.paired&&t.online&&(0,D.jsx)(an,{disabled:kn===t.id,onClick:()=>void e(t),type:`button`,children:kn===t.id?L(`pairing`):L(`pair`)})]}),t.paired&&t.shares.length===0&&(0,D.jsx)(N,{children:L(`no_folders_are_shared_with_the_app_on_this_device`)}),t.shares.map(e=>(0,D.jsxs)(P,{onClick:n=>h(ge(t.id,e.id),C(n)),title:`${t.name} · ${e.name}`,type:`button`,children:[(0,D.jsx)(Ae,{size:14}),(0,D.jsxs)(F,{children:[(0,D.jsx)(`strong`,{children:e.name}),(0,D.jsx)(N,{children:t.name})]}),(0,D.jsx)(Te,{size:12})]},e.id))]},t.id))]})},Br=e=>{switch(e.kind){case`share`:return zr();case`favorites`:return Lr(e);case`quick`:{let t=Fr(e);return!z&&t.length===0?(0,D.jsx)(I,{children:L(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,D.jsxs)(Pt,{children:[t.map(t=>(0,D.jsxs)(Ft,{$plain:z,$selected:q===t.path,...Pr(e,t.path),onClick:e=>{!z&&!Y(t.path,!0)&&h(t.path,C(e))},onDoubleClick:()=>!z&&h(t.path,!1),onContextMenu:e=>!z&&X(e,t.path,!0),title:t.path,children:[z&&(0,D.jsx)(Kt,{onClick:n=>{n.stopPropagation(),Mr(e,t.path)},title:L(`remove_from_quick_access`),type:`button`,children:(0,D.jsx)(w,{size:11})}),(0,D.jsxs)(Wt,{children:[z?(0,D.jsx)(Gt,{onClick:e=>{e.stopPropagation(),W(lr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:L(`change_icon`),type:`button`,children:(0,D.jsx)(j,{children:(0,D.jsx)(b,{place:t})})}):(0,D.jsx)(j,{children:(0,D.jsx)(b,{place:t})}),lr(t.path)&&(0,D.jsx)(De,{onPick:e=>void ur(t.path,e),value:B?.placeIcons?.[t.path]??t.icon})]}),(0,D.jsxs)(M,{children:[G?.path===t.path?(0,D.jsx)(`strong`,{children:(0,D.jsx)(sn,{onCancel:()=>K(null),onChange:e=>K({path:t.path,name:e}),onCommit:()=>void dr(t.path,G?.name??``),value:G?.name??``})}):(0,D.jsxs)(`strong`,{children:[t.name,z&&(0,D.jsx)(qt,{onClick:e=>{e.stopPropagation(),W(null),K({path:t.path,name:t.name})},title:L(`rename_folder`),type:`button`,children:(0,D.jsx)(y,{size:11})})]}),(0,D.jsx)(N,{children:t.path})]})]},t.path)),z&&(0,D.jsxs)(Lt,{onClick:()=>void jr(e),title:L(`pin_a_folder_here`),type:`button`,children:[(0,D.jsx)(j,{children:(0,D.jsx)(S,{size:15})}),(0,D.jsxs)(M,{children:[(0,D.jsx)(`strong`,{children:L(`add_folder`)}),(0,D.jsx)(N,{children:L(`pin_a_directory_here`)})]})]})]}):(0,D.jsxs)(It,{children:[t.map(t=>(0,D.jsxs)(P,{$selected:q===t.path,...Pr(e,t.path),onClick:e=>{!z&&!Y(t.path,!0)&&h(t.path,C(e))},onDoubleClick:()=>!z&&h(t.path,!1),onContextMenu:e=>!z&&X(e,t.path,!0),title:t.path,type:`button`,children:[(0,D.jsxs)(Wt,{children:[z?(0,D.jsx)(Gt,{onClick:e=>{e.stopPropagation(),W(lr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:L(`change_icon`),type:`button`,children:(0,D.jsx)(b,{place:t,size:15})}):(0,D.jsx)(b,{place:t,size:15}),lr(t.path)&&(0,D.jsx)(De,{onPick:e=>void ur(t.path,e),value:B?.placeIcons?.[t.path]??t.icon})]}),(0,D.jsxs)(F,{children:[G?.path===t.path?(0,D.jsx)(`strong`,{children:(0,D.jsx)(sn,{onCancel:()=>K(null),onChange:e=>K({path:t.path,name:e}),onCommit:()=>void dr(t.path,G?.name??``),value:G?.name??``})}):(0,D.jsxs)(`strong`,{children:[t.name,z&&(0,D.jsx)(qt,{onClick:e=>{e.stopPropagation(),W(null),K({path:t.path,name:t.name})},title:L(`rename_folder`),type:`button`,children:(0,D.jsx)(y,{size:11})})]}),(0,D.jsx)(N,{children:t.path})]}),z&&(0,D.jsx)(Kt,{$inline:!0,onClick:n=>{n.stopPropagation(),Mr(e,t.path)},title:L(`remove_from_quick_access`),type:`button`,children:(0,D.jsx)(w,{size:11})})]},t.path)),z&&(0,D.jsxs)(Lt,{$row:!0,onClick:()=>void jr(e),title:L(`pin_a_folder_here`),type:`button`,children:[(0,D.jsx)(S,{size:15}),(0,D.jsxs)(F,{children:[(0,D.jsx)(`strong`,{children:L(`add_folder`)}),(0,D.jsx)(N,{children:L(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,D.jsx)(cn,{mode:e.view,onContextMenu:X,onOpen:h,onSelectionChange:_t,selectCards:gt,version:te});case`recent`:return Ir(e);case`drives`:return Rr(e);default:return(0,D.jsx)(ln,{mode:e.view,onContextMenu:X,onOpen:h,onPick:ht,onSelectionChange:_t,selectCards:gt,openOnSingleClick:B?.openOnSingleClick??u().openOnSingleClick,path:e.path??f,platform:un,selectionMenuId:`overview:${e.id}`,showCheckboxes:B?.showCheckboxes??u().showCheckboxes,visibilityVersion:dt})}};return(0,D.jsxs)(qe,{$flush:!!B?.overviewBanner,ref:Un,children:[!mt&&(0,D.jsxs)(xt,{$overlay:!!B?.overviewBanner,children:[(0,D.jsx)(St,{role:`group`,title:L(`columns`),children:[1,2,3,4,5].map(e=>(0,D.jsx)(Ct,{$active:hr===e,onClick:()=>void $({overviewColumns:e}),title:Ve(L,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),z&&(0,D.jsxs)(wt,{children:[(0,D.jsxs)(k,{onClick:()=>Sn(e=>!e),onPointerDown:e=>e.stopPropagation(),title:L(`add_a_panel`),type:`button`,children:[(0,D.jsx)(S,{size:12}),L(`add_panel`)]}),xn&&(0,D.jsx)(Tt,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`home`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,D.jsx)(Et,{onClick:()=>{Sn(!1),Ar(e)},type:`button`,children:L(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`home`?`home`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),z&&(0,D.jsxs)(k,{onClick:()=>void gr(),title:L(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,D.jsx)(oe,{size:12}),L(`restore_default_panels`)]}),In.available&&(0,D.jsx)(A,{onClick:e=>In.open(e.clientX,e.clientY),title:L(`selection_menu`),type:`button`,children:(0,D.jsx)(le,{size:14})}),(0,D.jsxs)(k,{onClick:()=>{dn(e=>!e),Sn(!1),W(null),K(null),wn(null)},title:L(z?`done`:`edit`),type:`button`,children:[z?(0,D.jsx)(Se,{size:13}):(0,D.jsx)(y,{size:13}),L(z?`done`:`edit`)]})]}),Tn&&(0,D.jsx)(Xt,{children:Tn}),B?.overviewBanner&&(0,D.jsxs)(Je,{ref:Wn,style:{height:`${Kn}px`,"--banner-image-width":`${er}px`,"--banner-image-shift":`${rr}px`,"--banner-travel":`${nr}px`,"--banner-overlap":`0px`},children:[(0,D.jsx)(Ye,{children:gn?(0,D.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&J({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:vn??void 0}):(0,D.jsx)(`img`,{alt:``,onLoad:e=>{let t=H?1920:e.currentTarget.naturalWidth||1920,n=H?1080:e.currentTarget.naturalHeight||1080;J({width:t,height:n})},ref:Gn,src:vn??void 0})}),z&&(0,D.jsx)(Xe,{onDoubleClick:()=>{Hn.current=null,Bn(null),$({overviewBannerHeight:220})},onPointerCancel:Cr,onPointerDown:xr,onPointerMove:Sr,onPointerUp:Cr,title:L(`drag_to_resize_double_click_to_reset`)})]}),(0,D.jsxs)(Ze,{$offset:B?.overviewBanner?100:0,children:[z&&(0,D.jsxs)(Qe,{children:[(0,D.jsxs)($e,{children:[(0,D.jsx)(et,{children:L(`banners`)}),B?.overviewBanner&&(0,D.jsxs)(k,{onClick:()=>ar(!0),title:L(`adjust_framing`),type:`button`,children:[(0,D.jsx)(y,{size:12}),L(`adjust_framing`)]})]}),(0,D.jsxs)(tt,{children:[(0,D.jsx)(at,{children:(0,D.jsx)(ot,{$active:!B?.overviewBanner,onClick:yr,title:L(`no_banner`),type:`button`,children:(0,D.jsxs)(lt,{children:[(0,D.jsx)(w,{size:16}),(0,D.jsx)(`span`,{children:L(`no_banner`)})]})})}),Pe.map(t=>(0,D.jsx)(at,{children:(0,D.jsx)(ot,{$active:B?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:`${L(t.concept)} · ${L(t.preset)}`,type:`button`,children:(0,D.jsx)(Ue,{source:t.id,theme:e})})},t.id)),Me.map(t=>(0,D.jsx)(at,{children:(0,D.jsxs)(ot,{$active:B?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:L(t.name),type:`button`,children:[(0,D.jsx)(Ue,{poster:t.poster,source:t.id,theme:e}),(0,D.jsx)(ct,{children:(0,D.jsx)(pe,{size:11})})]})},t.id)),(B?.overviewBanners??[]).map(t=>(0,D.jsxs)(at,{children:[(0,D.jsx)(ot,{$active:B?.overviewBanner===t||B?.overviewBanner===`url:${t}`,onClick:()=>void $({overviewBanner:Ie(t)?`url:${t}`:t}),title:t,type:`button`,children:(0,D.jsx)(Ue,{source:t,theme:e})}),(0,D.jsx)(st,{onClick:()=>br(t),title:L(`remove`),type:`button`,children:(0,D.jsx)(w,{size:10})})]},t)),(0,D.jsxs)(bt,{onClick:()=>void _r(),title:L(`add_banner`),type:`button`,children:[(0,D.jsx)(S,{size:18}),(0,D.jsx)(`span`,{children:L(`add_banner`)})]})]}),(0,D.jsxs)(nt,{children:[(0,D.jsx)(rt,{onChange:e=>bn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&vr()},placeholder:`https://…`,value:yn}),(0,D.jsx)(it,{disabled:!Ie(yn),onClick:()=>void vr(),type:`button`,children:L(`add_url`)})]})]}),(0,D.jsx)(Dt,{ref:sr,$columns:hr,children:Z.map(e=>{let t=Q.indexOf(e.id);return(0,D.jsxs)(Ot,{children:[(0,D.jsxs)(kt,{children:[(0,D.jsxs)(At,{children:[(0,D.jsxs)(Wt,{children:[z?(0,D.jsx)(Gt,{onClick:()=>W(cr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:L(`change_icon`),type:`button`,children:(0,D.jsx)(_e,{panel:e,size:15})}):(0,D.jsx)(_e,{panel:e,size:15}),cr(e.id)&&(0,D.jsx)(De,{onPick:t=>kr(e.id,t),value:e.icon})]}),z?(0,D.jsx)(Nt,{defaultValue:e.title,onBlur:t=>Tr(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,D.jsx)(Mt,{children:L(e.title)})]}),(0,D.jsxs)(jt,{children:[!z&&e.kind===`recent`&&(0,D.jsx)(k,{onClick:()=>void ne().then(he),title:L(`clear`),type:`button`,children:L(`clear`)}),!z&&e.kind===`frequent`&&(0,D.jsx)(k,{onClick:()=>void ee().then(()=>Ge?.()),title:L(`clear_the_frequent_list`),type:`button`,children:L(`clear`)}),!z&&(e.kind===`home`||e.kind===`folder`)&&(0,D.jsx)(k,{onClick:()=>h(e.path??f),title:L(`open_folder`),type:`button`,children:L(`open`)}),z&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(A,{$active:e.pinned,onClick:()=>Dr(e.id),title:e.pinned?L(`unpin_from_the_sidebar`):L(`pin_to_the_sidebar`),type:`button`,children:(0,D.jsx)(se,{size:12})}),(0,D.jsx)(A,{$active:e.view===`list`,onClick:()=>Er(e.id,`list`),title:L(`list`),type:`button`,children:(0,D.jsx)(fe,{size:13})}),(0,D.jsx)(A,{$active:e.view===`grid`,onClick:()=>Er(e.id,`grid`),title:L(`grid`),type:`button`,children:(0,D.jsx)(ie,{size:13})}),(0,D.jsx)(A,{disabled:t===0,onClick:()=>wr(e.id,-1),title:L(`move_up`),type:`button`,children:(0,D.jsx)(ke,{size:12})}),(0,D.jsx)(A,{disabled:t===Q.length-1,onClick:()=>wr(e.id,1),title:L(`move_down`),type:`button`,children:(0,D.jsx)(ke,{size:12})}),(0,D.jsx)(A,{onClick:()=>Or(e.id),title:L(`remove_panel`),type:`button`,children:(0,D.jsx)(w,{size:12})})]})]})]}),e.kind===`home`||e.kind===`folder`?Br(e):(0,D.jsx)(Vt,{children:Br(e)})]},e.id)})})]}),ir&&vn&&(0,D.jsx)(We,{height:Kn,offset:Xn,onCancel:()=>ar(!1),onSave:e=>{$({overviewBannerOffset:e}),ar(!1)},source:vn,video:gn}),Ln&&(0,D.jsx)(re,{directory:f,menu:{x:Ln.x,y:Ln.y,paths:[Ln.target.path]},onClose:()=>Rn(null),onCopy:(e,t)=>void Oe(e,t),onAddToTray:vt,onAddFavorite:yt,onRemoveFavorite:Bt,favoritePaths:Ht,onExtractArchive:Ut,onOpenAsArchive:Jt,onAddToStartMenu:Yt,onOpen:or,onOpenFile:e=>ht?ht(e):void p(e),shortcuts:Ee(),target:Ln.target})]})}function sn({value:e,onChange:t,onCommit:n,onCancel:r,maxLength:a=120}){let o=i();return(0,D.jsxs)(Jt,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,D.jsx)(`input`,{autoFocus:!0,maxLength:a,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&r()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,D.jsx)(Yt,{onClick:r,title:o(`cancel`),type:`button`,children:(0,D.jsx)(w,{size:11})}),(0,D.jsx)(Yt,{$apply:!0,onClick:n,title:o(`rename_volume`),type:`button`,children:(0,D.jsx)(Se,{size:12})})]})}function cn({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:a=!1,version:o}){let s=i(),[c,l]=(0,E.useState)(null),[u,d]=(0,E.useState)(null),f=xe(),p=e=>a?(d(e),r?.([e]),!0):!1;if((0,E.useEffect)(()=>{h().then(l,()=>l([]))},[o]),!c)return(0,D.jsx)(I,{children:s(`reading`)});if(c.length===0)return(0,D.jsx)(I,{children:s(`folders_you_open_often_show_up_here`)});let ee=e=>Ve(s,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,D.jsx)(Pt,{children:c.map(e=>{let r=v(f,e.path);return(0,D.jsxs)(Ft,{$plain:!1,$selected:u===e.path,onClick:n=>{p(e.path)||t(e.path,C(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,D.jsx)(j,{children:r&&f.useIcons?(0,D.jsx)(b,{place:r,size:18}):(0,D.jsx)(x,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,D.jsxs)(M,{children:[(0,D.jsx)(`strong`,{children:r?.name||e.name}),(0,D.jsx)(N,{children:ee(e)})]})]},e.path)})}):(0,D.jsx)(It,{children:c.map(e=>{let r=v(f,e.path);return(0,D.jsxs)(P,{$selected:u===e.path,onClick:n=>{p(e.path)||t(e.path,C(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&f.useIcons?(0,D.jsx)(b,{place:r,size:15}):(0,D.jsx)(x,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,D.jsxs)(F,{children:[(0,D.jsx)(`strong`,{children:r?.name||e.name}),(0,D.jsx)(N,{children:ee(e)})]})]},e.path)})})}function ln({path:e,mode:t,onOpen:n,onContextMenu:r,onPick:o,onSelectionChange:s,selectCards:c=!1,selectionMenuId:l,showCheckboxes:u,openOnSingleClick:d,visibilityVersion:ee,platform:ne}){let m=i(),[h,_]=(0,E.useState)(null),[re,ie]=(0,E.useState)(null),y=xe();return(0,E.useEffect)(()=>{e&&(_(null),g(e).then(_,()=>_(null)))},[e,ee]),(0,E.useEffect)(()=>{if(a.available)return a.on(t=>{let n=t;n.type===`fs.changed`&&typeof n.data?.path==`string`&&T(n.data.path,e)&&g(e,!1).then(_,()=>void 0)})},[e]),h?t===`list`?(0,D.jsx)(Bt,{children:(0,D.jsx)(he,{platform:ne,error:null,listing:h,loading:!1,onOpen:n,onOpenFile:o??(e=>void p(e)),onRefresh:()=>void g(e,!1).then(_,()=>void 0),onRename:(e,t)=>_(n=>n&&{...n,entries:n.entries.map(n=>T(n.fullPath,e)?{...n,name:Be(t),fullPath:t}:n)}),onSelectionChange:s,selectionMenuId:l,onSort:()=>void 0,openOnSingleClick:d,enableShortcuts:!1,showCheckboxes:u,showDetails:!1,showImages:!1,view:{...f(),columns:te().columns??[]}})}):(0,D.jsx)(Vt,{children:h.entries.length===0?(0,D.jsx)(I,{children:m(`this_folder_is_empty`)}):(0,D.jsx)(Ht,{children:h.entries.map(e=>{let t=v(y,e.fullPath);return(0,D.jsxs)(Ut,{$selected:re===e.fullPath,onClick:t=>{c?(ie(e.fullPath),s?.([e.fullPath])):e.isDirectory?n(e.fullPath,C(t)):p(e.fullPath)},onDoubleClick:()=>e.isDirectory?n(e.fullPath,!1):o?.(e.fullPath),onContextMenu:t=>r?.(t,e.fullPath,e.isDirectory),title:e.name,type:`button`,children:[t&&y.useIcons?(0,D.jsx)(b,{place:t,size:16}):(0,D.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:16}),(0,D.jsx)(`span`,{children:t?.name||e.name})]},e.fullPath)})})}):(0,D.jsx)(I,{children:m(`reading`)})}export{He as n,on as t};