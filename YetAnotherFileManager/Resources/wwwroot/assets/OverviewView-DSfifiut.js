import{A as e,C as t,E as n,N as r,P as i,S as a,j as o,k as s}from"./dist-CYaT4qoF.js";import{D as c,K as l,N as u,V as d,Y as f,c as ee,l as p,lt as te,s as m,u as ne,v as h,w as g,x as _}from"./ConfirmDialog-Bp1zr4I2.js";import{$ as v,Ct as re,E as ie,F as y,H as ae,Mt as oe,N as se,Nt as ce,Rt as le,St as ue,U as de,Ut as b,Wt as fe,Y as x,Zt as pe,_t as me,b as he,bt as ge,et as _e,jt as ve,k as ye,kt as be,nt as xe,p as Se,pn as Ce,rn as S,rt as we,tt as Te,v as Ee,vt as De,x as Oe,xt as ke,y as Ae,yt as je,z as Me,zt as Ne}from"./main-WfeT77AZ.js";import{t as Pe}from"./textSearch-18i90iGX.js";import{At as Fe,D as Ie,Et as Le,J as Re,Mt as ze,N as Be,Ot as C,V as w,Wt as Ve,at as He,f as Ue,gt as We,h as Ge,mt as Ke,ot as qe,wt as Je}from"./dialog-DB2lpIyg.js";import{r as Ye}from"./operations-AvbcYj-a.js";import{A as T,C as Xe,O as Ze,P as Qe,d as $e,f as et,g as tt,j as nt,p as rt}from"./theme-C11daZyH.js";var it=r({OverviewView:()=>pn}),E=i(o(),1),D=t();function at({source:e,poster:t,theme:n}){let r=Xe(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=te(a,0,i?`.${i}`:``),s=t??he(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,D.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,D.jsx)(`img`,{alt:``,src:s}):null}function ot({source:e,video:t,height:n,offset:r,onCancel:i,onSave:o}){let s=a(),c=(0,E.useRef)(null),l=(0,E.useRef)(!1),[u,d]=(0,E.useState)(null),[f,ee]=(0,E.useState)(null),[p,te]=(0,E.useState)(0),m=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?d({width:1920,height:1080}):n>0&&r>0&&d({width:n,height:r}),i.width>0&&i.height>0&&ee({width:i.width,height:i.height})},ne=f&&u?Math.min(f.height,n*(f.width/u.width)):0,h=Math.max(0,(f?.height??0)-ne);(0,E.useEffect)(()=>{f&&u&&!l.current&&(l.current=!0,te(Math.min(h,Math.max(0,r*h))))},[f,u,h,r]),(0,E.useEffect)(()=>{let e=()=>m();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,E.useEffect)(()=>{let e=window.requestAnimationFrame(m);return()=>window.cancelAnimationFrame(e)},[e,t]);let g=ye({axis:`y`,min:0,max:h,value:p,onChange:te});return(0,D.jsx)(Et,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,D.jsxs)(Dt,{children:[(0,D.jsxs)(Ot,{children:[(0,D.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,D.jsx)(jt,{onClick:i,title:s(`cancel`),type:`button`,children:(0,D.jsx)(w,{size:12})})]}),(0,D.jsx)(kt,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,D.jsxs)(k,{children:[t?(0,D.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{m(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,D.jsx)(`img`,{alt:``,draggable:!1,onLoad:m,ref:e=>{c.current=e},src:e}),ne>0&&(0,D.jsx)(A,{onPointerCancel:g.onPointerCancel,onPointerDown:g.onPointerDown,onPointerMove:g.onPointerMove,onPointerUp:g.onPointerUp,style:{height:ne,top:p},children:(0,D.jsx)(j,{})})]}),(0,D.jsxs)(At,{children:[(0,D.jsx)(M,{onClick:i,type:`button`,children:s(`cancel`)}),(0,D.jsx)(M,{$primary:!0,onClick:()=>o(h>0?p/h:r),type:`button`,children:s(`save`)})]})]})})}var st=150,ct=120,O=200,lt=e.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: ${({$flush:e})=>e?`0 26px 34px`:`14px 26px 34px`};
`,ut=e.div`
    position: relative;
    margin: 0 -26px 0;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,dt=e.div`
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
`,ft=e.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${st}px);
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
`,pt=e.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,mt=e.section`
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
`,ht=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,gt=e.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,_t=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,vt=e.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,yt=e.input`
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
`,bt=e.button`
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
`,xt=e.div`
    position: relative;
    width: 132px;
    height: 72px;
`,St=e.button`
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
`,Ct=e.button`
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
`,wt=e.span`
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
`,Tt=e.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,Et=e.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,Dt=e.div`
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
`,Ot=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,kt=e.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,k=e.div`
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
`,A=e.div`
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
`,j=e.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,At=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,M=e.button`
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
`,jt=e.button`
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
`,Mt=e.button`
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
`,N=68,Nt=e.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?s`
            position: absolute;
            z-index: 10;
            top: ${N}px;
            right: 18px;
            padding: 4px;
            ${Ge}
        `:`padding-bottom: 14px;`}
`,Pt=e.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Ft=e.button`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.22)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`,P=e.button`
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
`,It=e.div`
    position: relative;
    display: inline-flex;
`,Lt=e.div`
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
`,Rt=e.button`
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
`,zt=e.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,Bt=e.section`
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
`,Vt=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Ht=e.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Ut=e.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Wt=e.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,Gt=e.input`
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
`,F=e.button`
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
`,I=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,Kt=e.div`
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
`,L=e.span`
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
`,R=e.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,z=e.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,qt=e.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,B=e.button`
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
`,V=e.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,Jt=e.button`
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
`,Yt=e(ce)`
    flex-shrink: 0;
`,H=e.div`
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
`,Xt=e.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,Zt=e.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,Qt=e.button`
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
`,$t=e.button`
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
`,en=e.button`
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
`,tn=e.span`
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
`,nn=e.button`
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
`,rn=e(oe)`
    margin-bottom: 12px;
`,U=e.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`,an=e.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,on=e.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,sn=e.input`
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
`,cn=e.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${Ue}
`,ln=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,un=e.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dn=e(ve)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,fn=e.button`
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
`;function pn({theme:e,places:t,drives:r,recent:i,recentLimit:o,homePath:s,historyVersion:p,onOpen:h,onPlacesChanged:_,onRecentCleared:re,onLayoutChanged:ie,onHistoryChanged:oe,onDrivesChanged:ce,visibilityVersion:ue=0,find:me,onSearchMatches:ge,readOnly:ve=!1,onPick:Ce,selectCards:De=!1,onSelectionChange:ke,onAddToTray:je,onAddFavorite:Ue,onRemoveFavorite:Ge,favoritePaths:it,onExtractArchive:st,onOpenAsArchive:Et,onAddToStartMenu:Dt,settingsVersion:Ot=0,platform:kt}){let k=a(),A=fe(),[j,At]=(0,E.useState)(!1),[M,jt]=(0,E.useState)(null),N=M?.overviewBanner??null,H=N?.startsWith(`builtin:`)??!1,tn=N?.startsWith(`url:`)?N.slice(4):Xe(N)?N:null,nn=H||tn?``:N??``,pn=H?``:tn?tn.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:nn.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,_n=H?Oe(N):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(pn),vn=te(nn.length>0?nn:null,0,pn?`.${pn}`:``),yn=N?he(N,e)??tn??vn:null,[bn,xn]=(0,E.useState)(``),[W,G]=(0,E.useState)(null),[Sn,Cn]=(0,E.useState)(!1),[wn,Tn]=(0,E.useState)(null),[K,q]=(0,E.useState)(null),[En,Dn]=(0,E.useState)(null),[On,kn]=(0,E.useState)([]),[An,jn]=(0,E.useState)(null),[Mn,Nn]=(0,E.useState)(``),[J,Pn]=(0,E.useState)(null),[Fn,In]=(0,E.useState)(null),Ln=y(`overview`),[Rn,zn]=(0,E.useState)(null),[Bn,Vn]=(0,E.useState)(null),Hn=(0,E.useRef)(null),Un=(0,E.useRef)(null),Wn=(0,E.useRef)(null),Gn=Bn??M?.overviewBannerHeight??d().overviewBannerHeight,[Kn,qn]=(0,E.useState)(0),[Jn,Yn]=(0,E.useState)(null),Xn=Math.min(1,Math.max(0,M?.overviewBannerOffset??d().overviewBannerOffset)),Zn=Gn+O,Qn=Jn&&Kn>0?Jn.height*(Kn/Jn.width):Zn,$n=Qn>0&&Qn<Zn+240?(Zn+240)/Qn:1,er=Math.max(1,Math.round(Kn*$n)),tr=Math.max(0,Qn*$n-Zn),nr=Math.min(ct,tr/2,Math.max(20,Gn*.42)),rr=nr+Xn*Math.max(0,tr-nr*2),[ir,ar]=(0,E.useState)(!1),Y=(e,t=!1)=>De?(Pn(e),In({path:e,isDirectory:t}),ke?.([e]),!0):!1,X=(e,t,n)=>{e.preventDefault(),e.stopPropagation(),Pn(t),In({path:t,isDirectory:n}),zn({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n}})};(0,E.useEffect)(()=>(se(`overview`,Fn?(e,t)=>zn({x:e,y:t,target:Fn}):null),()=>se(`overview`,null)),[Fn]);let or=(e,t)=>h(e,t);(0,E.useEffect)(()=>{l().then(jt,()=>jt(null))},[Ot]),(0,E.useEffect)(()=>{if(n.available)return de().then(kn,()=>void 0),n.on(e=>{e.type===`share.peers`&&Me().then(kn,()=>void 0)})},[]),(0,E.useEffect)(()=>{let e=Hn.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,E.useEffect)(()=>{if(H&&!_n){Yn({width:1920,height:1080});return}Yn(null);let e=Wn.current;e?.complete&&e.naturalWidth>0&&Yn({width:e.naturalWidth,height:e.naturalHeight})},[N,H,_n]),(0,E.useEffect)(()=>{let e=Un.current;if(!e)return;let t=()=>qn(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[M?.overviewBanner]),(0,E.useEffect)(()=>{if(!W)return;let e=()=>G(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||G(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[W]),(0,E.useEffect)(()=>{if(!Sn)return;let e=()=>Cn(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[Sn]);let Z=xe(M,s),Q=Z.map(e=>e.id),sr=(0,E.useRef)(null),cr=e=>W?.kind===`panel`&&W.id===e,lr=e=>W?.kind===`place`&&W.id===e;(0,E.useEffect)(()=>{if(!n.available)return;let e=Z.filter(e=>e.kind===`folder`).map(e=>e.path??s).filter(e=>e.length>0);return n.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>n.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),s]),Pe(sr,me??null,`section`,ge??(()=>void 0),[i.length,t.length,r.length,ue]);let ur=async(e,t)=>{let n={...M?.placeIcons};t?n[e]=t:delete n[e],G(null),await $({placeIcons:n}),_(await g())},dr=async(e,t)=>{let n={...M?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],q(null),await $({placeNames:n}),_(await g())},fr=e=>{Dn(null),Tn({drive:e,label:e.label||`Local Disk`})},pr=async()=>{if(!wn)return;let{drive:e,label:t}=wn;Tn(null);let n=await u(e.name,t.trim());n.ok?(Dn(null),ce?.()):Dn(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},mr=kt===`windows`,hr=M?.overviewColumns??d().overviewColumns,$=async e=>{if(!M)return;let t={...M,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};jt(await f(t)),ie?.()},gr=async()=>{await $({overviewPanels:[..._e],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),_(await g()),At(!1)},_r=async()=>{let e=await le([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=M?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},vr=async()=>{let e=bn.trim();if(!M||!Xe(e))return;let t=M.overviewBanners??[];xn(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},yr=()=>void $({overviewBanner:null}),br=e=>void $({overviewBanners:(M?.overviewBanners??[]).filter(t=>t!==e),...M?.overviewBanner===e||M?.overviewBanner===`url:${e}`?{overviewBanner:null}:{}}),xr=ye({axis:`y`,min:120,max:900,value:Gn,onChange:Vn,onCommit:e=>void $({overviewBannerHeight:e})}),Sr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},Cr=(e,t)=>{let n={...M?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},wr=(e,t)=>void $({overviewViews:{...M?.overviewViews,[e]:t}}),Tr=e=>{let t=M?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Er=e=>{G(null);let t=t=>{let n={...t};return delete n[e],n},n=M?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(M?.overviewTitles),overviewViews:t(M?.overviewViews),overviewIcons:t(M?.overviewIcons),panelPlaces:t(M?.panelPlaces)})},Dr=(e,t)=>{let n={...M?.overviewIcons};t?n[e]=t:delete n[e],G(null),$({overviewIcons:n})},Or=async e=>{if(!M)return;if(e===`folder`){let e=await Ne(s||void 0);if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},kr=async e=>{let n=await Ne();if(!n)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...t.map(e=>e.path),n])]}),_(await g());return}let r=e.places??[];r.some(e=>T(e,n))||await $({panelPlaces:{...M?.panelPlaces,[e.id]:[...r,n]}})},Ar=async(e,n)=>{G(null),e.id===`quick`?(await $({quickAccess:t.filter(e=>!T(e.path,n)).map(e=>e.path)}),_(await g())):await $({panelPlaces:{...M?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!T(e,n))}})},jr=async(e,n,r)=>{if(T(n,r))return;let i=e.id===`quick`?t.map(e=>e.path):e.places??[],a=i.findIndex(e=>T(e,n)),o=i.findIndex(e=>T(e,r));if(a<0||o<0)return;let s=[...i],[c]=s.splice(a,1);s.splice(o,0,c),e.id===`quick`?(await $({quickAccess:s}),_(await g())):await $({panelPlaces:{...M?.panelPlaces,[e.id]:s}})},Mr=(e,t)=>({draggable:j,onDragOver:e=>{j&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{j&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{j&&(n.preventDefault(),jr(e,n.dataTransfer.getData(`text/plain`),t))}}),Nr=e=>{if(i.length===0)return(0,D.jsx)(U,{children:k(`files_and_folders_you_open_show_up_here`)});let t=i.slice(0,o);return e.view===`grid`?(0,D.jsx)(I,{children:t.map(e=>{let t=b(A,e.path);return(0,D.jsxs)(Kt,{$plain:!1,$selected:J===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?h(e.path,S(t)):c(e.path))},onDoubleClick:()=>h(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,children:[(0,D.jsx)(L,{children:t&&A.useIcons?(0,D.jsx)(v,{place:t,size:18}):(0,D.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,D.jsxs)(R,{children:[(0,D.jsx)(`strong`,{children:t?.name||e.name}),(0,D.jsx)(z,{children:e.path})]})]},e.path)})}):(0,D.jsx)(qt,{children:t.map(e=>{let t=b(A,e.path);return(0,D.jsxs)(B,{$selected:J===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?h(e.path,S(t)):c(e.path))},onDoubleClick:()=>h(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&A.useIcons?(0,D.jsx)(v,{place:t,size:15}):(0,D.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,D.jsxs)(V,{children:[(0,D.jsx)(`strong`,{children:t?.name||e.name}),(0,D.jsx)(z,{children:e.path})]})]},e.path)})})},Pr=e=>{let t=M?.favorites??[],n=async e=>{await $({favorites:t.filter(t=>t.path!==e)})},r=async(e,n)=>{e&&!t.some(t=>T(t.path,e))&&await $({favorites:[...t,{path:e,name:$e(e)||e,isDirectory:n}]})},i=(e,t,n)=>{j||Y(t,n)||(n?h(t,S(e)):c(t))},a=j?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(Jt,{$row:e.view===`list`,onClick:()=>void le().then(e=>r(e,!1)),title:k(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,D.jsx)(C,{size:15}):(0,D.jsx)(L,{children:(0,D.jsx)(C,{size:15})}),e.view===`list`?(0,D.jsxs)(V,{children:[(0,D.jsx)(`strong`,{children:k(`add_file`)}),(0,D.jsx)(z,{children:k(`pin_any_file_here`)})]}):(0,D.jsxs)(R,{children:[(0,D.jsx)(`strong`,{children:k(`add_file`)}),(0,D.jsx)(z,{children:k(`pin_any_file_here`)})]})]}),(0,D.jsxs)(Jt,{$row:e.view===`list`,onClick:()=>void Ne().then(e=>r(e,!0)),title:k(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,D.jsx)(C,{size:15}):(0,D.jsx)(L,{children:(0,D.jsx)(C,{size:15})}),e.view===`list`?(0,D.jsxs)(V,{children:[(0,D.jsx)(`strong`,{children:k(`add_folder`)}),(0,D.jsx)(z,{children:k(`pin_any_folder_here`)})]}):(0,D.jsxs)(R,{children:[(0,D.jsx)(`strong`,{children:k(`add_folder`)}),(0,D.jsx)(z,{children:k(`pin_any_folder_here`)})]})]})]}):null;return t.length===0&&!j?(0,D.jsx)(U,{children:k(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,D.jsxs)(I,{children:[t.map(e=>{let t=b(A,e.path);return(0,D.jsxs)(Kt,{$plain:j,$selected:J===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!j&&h(e.path,!1),onContextMenu:t=>!j&&X(t,e.path,e.isDirectory),title:e.path,children:[j&&(0,D.jsx)($t,{onClick:t=>{t.stopPropagation(),n(e.path)},title:k(`remove_from_favorites`),type:`button`,children:(0,D.jsx)(w,{size:11})}),(0,D.jsx)(L,{children:t&&A.useIcons?(0,D.jsx)(v,{place:t,size:18}):(0,D.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,D.jsxs)(R,{children:[(0,D.jsx)(`strong`,{children:t?.name||e.name}),(0,D.jsx)(z,{children:e.path})]})]},e.path)}),a]}):(0,D.jsxs)(qt,{children:[t.map(e=>{let t=b(A,e.path);return(0,D.jsxs)(B,{$selected:J===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!j&&h(e.path,!1),onContextMenu:t=>!j&&X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&A.useIcons?(0,D.jsx)(v,{place:t,size:15}):(0,D.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,D.jsxs)(V,{children:[(0,D.jsx)(`strong`,{children:t?.name||e.name}),(0,D.jsx)(z,{children:e.path})]}),j&&(0,D.jsx)($t,{$inline:!0,onClick:t=>{t.stopPropagation(),n(e.path)},title:k(`remove_from_favorites`),type:`button`,children:(0,D.jsx)(w,{size:11})})]},e.path)}),a]})},Fr=e=>{if(r.length===0)return(0,D.jsx)(U,{children:k(`no_drives_are_available`)});let t=r.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=wn?.drive.name===t.name,i=r?(0,D.jsx)(mn,{maxLength:32,onCancel:()=>Tn(null),onChange:e=>Tn({...wn,label:e}),onCommit:()=>void pr(),value:wn?.label??``}):(0,D.jsx)(D.Fragment,{children:rt(t)}),a=!r&&j&&mr&&(0,D.jsx)(en,{onClick:e=>{e.stopPropagation(),fr(t)},title:k(`rename_volume`),type:`button`,children:(0,D.jsx)(Je,{size:11})}),o=(0,D.jsx)(z,{children:k(`free_free_of_total`,{free:tt(t.freeSpace),total:tt(t.totalSize)})});return e.view===`grid`?(0,D.jsxs)(Kt,{$plain:!1,$selected:J===t.name,onClick:e=>{!r&&Y(t.name,!0)||r||h(t.name,S(e))},onDoubleClick:()=>!r&&h(t.name,!1),onContextMenu:e=>!r&&X(e,t.name,!0),title:t.name,children:[(0,D.jsx)(L,{children:(0,D.jsx)(Re,{size:18})}),(0,D.jsxs)(R,{children:[(0,D.jsxs)(`strong`,{children:[i,r&&et(t),a]}),o]})]},t.name):(0,D.jsxs)(B,{as:r?`div`:`button`,$selected:J===t.name,onClick:r?void 0:e=>{Y(t.name,!0)||h(t.name,S(e))},onDoubleClick:r?void 0:()=>h(t.name,!1),onContextMenu:r?void 0:e=>X(e,t.name,!0),title:t.name,type:r?void 0:`button`,children:[(0,D.jsx)(Re,{size:18}),(0,D.jsxs)(V,{children:[(0,D.jsxs)(`strong`,{children:[i,r&&et(t),a]}),o]}),(0,D.jsx)(Yt,{height:5,radius:3,ratio:n,tone:nt(n),width:`100px`})]},t.name)});return e.view===`grid`?(0,D.jsx)(I,{children:t}):(0,D.jsx)(qt,{children:t})},Ir=()=>{let e=async e=>{jn(e.id);try{await ae(e.host,e.port)}finally{jn(null)}},t=async()=>{let e=Mn.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){jn(`manual`);try{await ae(n,r)}finally{jn(null)}}};return(0,D.jsxs)(an,{children:[(0,D.jsxs)(on,{children:[(0,D.jsx)(sn,{onChange:e=>Nn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&t()},placeholder:k(`address_e_g_192_168_1_20_45701`),value:Mn}),(0,D.jsx)(fn,{disabled:An!==null||!Mn.includes(`:`),onClick:()=>void t(),type:`button`,children:k(An===`manual`?`pairing`:`pair_by_address`)})]}),On.length===0&&(0,D.jsx)(U,{children:k(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),On.map(t=>(0,D.jsxs)(cn,{children:[(0,D.jsxs)(ln,{children:[(0,D.jsx)(ze,{size:14}),(0,D.jsx)(un,{title:t.host,children:t.name}),(0,D.jsx)(dn,{$online:t.online,filled:!0,padding:`1px 7px`,size:9.5,children:t.paired?t.online?k(`paired`):k(`offline`):k(`not_paired`)}),!t.paired&&t.online&&(0,D.jsx)(fn,{disabled:An===t.id,onClick:()=>void e(t),type:`button`,children:An===t.id?k(`pairing`):k(`pair`)})]}),t.paired&&t.shares.length===0&&(0,D.jsx)(z,{children:k(`no_folders_are_shared_with_the_app_on_this_device`)}),t.shares.map(e=>(0,D.jsxs)(B,{onClick:n=>h(Qe(t.id,e.id),S(n)),title:`${t.name} · ${e.name}`,type:`button`,children:[(0,D.jsx)(ze,{size:14}),(0,D.jsxs)(V,{children:[(0,D.jsx)(`strong`,{children:e.name}),(0,D.jsx)(z,{children:t.name})]}),(0,D.jsx)(He,{size:12})]},e.id))]},t.id))]})},Lr=e=>{switch(e.kind){case`share`:return Ir();case`favorites`:return Pr(e);case`quick`:{let n=we(e,t,M);return!j&&n.length===0?(0,D.jsx)(U,{children:k(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,D.jsxs)(I,{children:[n.map(t=>(0,D.jsxs)(Kt,{$plain:j,$selected:J===t.path,...Mr(e,t.path),onClick:e=>{!j&&!Y(t.path,!0)&&h(t.path,S(e))},onDoubleClick:()=>!j&&h(t.path,!1),onContextMenu:e=>!j&&X(e,t.path,!0),title:t.path,children:[j&&(0,D.jsx)($t,{onClick:n=>{n.stopPropagation(),Ar(e,t.path)},title:k(`remove_from_quick_access`),type:`button`,children:(0,D.jsx)(w,{size:11})}),(0,D.jsxs)(Zt,{children:[j?(0,D.jsx)(Qt,{onClick:e=>{e.stopPropagation(),G(lr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:k(`change_icon`),type:`button`,children:(0,D.jsx)(L,{children:(0,D.jsx)(v,{place:t})})}):(0,D.jsx)(L,{children:(0,D.jsx)(v,{place:t})}),lr(t.path)&&(0,D.jsx)(Se,{onPick:e=>void ur(t.path,e),value:M?.placeIcons?.[t.path]??t.icon})]}),(0,D.jsxs)(R,{children:[K?.path===t.path?(0,D.jsx)(`strong`,{children:(0,D.jsx)(mn,{onCancel:()=>q(null),onChange:e=>q({path:t.path,name:e}),onCommit:()=>void dr(t.path,K?.name??``),value:K?.name??``})}):(0,D.jsxs)(`strong`,{children:[t.name,j&&(0,D.jsx)(en,{onClick:e=>{e.stopPropagation(),G(null),q({path:t.path,name:t.name})},title:k(`rename_folder`),type:`button`,children:(0,D.jsx)(Je,{size:11})})]}),(0,D.jsx)(z,{children:t.path})]})]},t.path)),j&&(0,D.jsxs)(Jt,{onClick:()=>void kr(e),title:k(`pin_a_folder_here`),type:`button`,children:[(0,D.jsx)(L,{children:(0,D.jsx)(C,{size:15})}),(0,D.jsxs)(R,{children:[(0,D.jsx)(`strong`,{children:k(`add_folder`)}),(0,D.jsx)(z,{children:k(`pin_a_directory_here`)})]})]})]}):(0,D.jsxs)(qt,{children:[n.map(t=>(0,D.jsxs)(B,{$selected:J===t.path,...Mr(e,t.path),onClick:e=>{!j&&!Y(t.path,!0)&&h(t.path,S(e))},onDoubleClick:()=>!j&&h(t.path,!1),onContextMenu:e=>!j&&X(e,t.path,!0),title:t.path,type:`button`,children:[(0,D.jsxs)(Zt,{children:[j?(0,D.jsx)(Qt,{onClick:e=>{e.stopPropagation(),G(lr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:k(`change_icon`),type:`button`,children:(0,D.jsx)(v,{place:t,size:15})}):(0,D.jsx)(v,{place:t,size:15}),lr(t.path)&&(0,D.jsx)(Se,{onPick:e=>void ur(t.path,e),value:M?.placeIcons?.[t.path]??t.icon})]}),(0,D.jsxs)(V,{children:[K?.path===t.path?(0,D.jsx)(`strong`,{children:(0,D.jsx)(mn,{onCancel:()=>q(null),onChange:e=>q({path:t.path,name:e}),onCommit:()=>void dr(t.path,K?.name??``),value:K?.name??``})}):(0,D.jsxs)(`strong`,{children:[t.name,j&&(0,D.jsx)(en,{onClick:e=>{e.stopPropagation(),G(null),q({path:t.path,name:t.name})},title:k(`rename_folder`),type:`button`,children:(0,D.jsx)(Je,{size:11})})]}),(0,D.jsx)(z,{children:t.path})]}),j&&(0,D.jsx)($t,{$inline:!0,onClick:n=>{n.stopPropagation(),Ar(e,t.path)},title:k(`remove_from_quick_access`),type:`button`,children:(0,D.jsx)(w,{size:11})})]},t.path)),j&&(0,D.jsxs)(Jt,{$row:!0,onClick:()=>void kr(e),title:k(`pin_a_folder_here`),type:`button`,children:[(0,D.jsx)(C,{size:15}),(0,D.jsxs)(V,{children:[(0,D.jsx)(`strong`,{children:k(`add_folder`)}),(0,D.jsx)(z,{children:k(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,D.jsx)(hn,{mode:e.view,onContextMenu:X,onOpen:h,onSelectionChange:ke,selectCards:De,version:p});case`recent`:return Nr(e);case`drives`:return Fr(e);default:return(0,D.jsx)(gn,{gridSize:e.tileSize??ne().gridSize,mode:e.view,onContextMenu:X,onOpen:h,onPick:Ce,onSelectionChange:ke,selectCards:De,openOnSingleClick:M?.openOnSingleClick??d().openOnSingleClick,path:e.path??s,platform:kt,selectionMenuId:`overview:${e.id}`,showCheckboxes:M?.showCheckboxes??d().showCheckboxes,visibilityVersion:ue})}};return(0,D.jsxs)(lt,{$flush:!!M?.overviewBanner,ref:Hn,children:[!ve&&(0,D.jsxs)(Nt,{$overlay:!!M?.overviewBanner,children:[(0,D.jsx)(Pt,{role:`group`,title:k(`columns`),children:[1,2,3,4,5].map(e=>(0,D.jsx)(Ft,{$active:hr===e,onClick:()=>void $({overviewColumns:e}),title:Ze(k,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),j&&(0,D.jsxs)(It,{children:[(0,D.jsxs)(P,{onClick:()=>Cn(e=>!e),onPointerDown:e=>e.stopPropagation(),title:k(`add_a_panel`),type:`button`,children:[(0,D.jsx)(C,{size:12}),k(`add_panel`)]}),Sn&&(0,D.jsx)(Lt,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,D.jsx)(Rt,{onClick:()=>{Cn(!1),Or(e)},type:`button`,children:k(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),j&&(0,D.jsxs)(P,{onClick:()=>void gr(),title:k(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,D.jsx)(Fe,{size:12}),k(`restore_default_panels`)]}),Ln.available&&(0,D.jsx)(F,{onClick:e=>Ln.open(e.clientX,e.clientY),title:k(`selection_menu`),type:`button`,children:(0,D.jsx)(We,{size:14})}),(0,D.jsxs)(P,{onClick:()=>{At(e=>!e),Cn(!1),G(null),q(null),Tn(null)},title:k(j?`done`:`edit`),type:`button`,children:[j?(0,D.jsx)(Be,{size:13}):(0,D.jsx)(Je,{size:13}),k(j?`done`:`edit`)]})]}),En&&(0,D.jsx)(rn,{children:En}),M?.overviewBanner&&(0,D.jsxs)(ut,{ref:Un,style:{height:`${Gn}px`,"--banner-image-width":`${er}px`,"--banner-image-shift":`${rr}px`,"--banner-travel":`${nr}px`,"--banner-overlap":`0px`},children:[(0,D.jsx)(dt,{children:_n?(0,D.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&Yn({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:yn??void 0}):(0,D.jsx)(`img`,{alt:``,onLoad:e=>{let t=H?1920:e.currentTarget.naturalWidth||1920,n=H?1080:e.currentTarget.naturalHeight||1080;Yn({width:t,height:n})},ref:Wn,src:yn??void 0})}),j&&(0,D.jsx)(ft,{onDoubleClick:()=>{Vn(null),$({overviewBannerHeight:220})},onPointerCancel:xr.onPointerCancel,onPointerDown:xr.onPointerDown,onPointerMove:xr.onPointerMove,onPointerUp:xr.onPointerUp,title:k(`drag_to_resize_double_click_to_reset`)})]}),(0,D.jsxs)(pt,{$offset:M?.overviewBanner?100:0,children:[j&&(0,D.jsxs)(mt,{children:[(0,D.jsxs)(ht,{children:[(0,D.jsx)(gt,{children:k(`banners`)}),M?.overviewBanner&&(0,D.jsxs)(P,{onClick:()=>ar(!0),title:k(`adjust_framing`),type:`button`,children:[(0,D.jsx)(Je,{size:12}),k(`adjust_framing`)]})]}),(0,D.jsxs)(_t,{children:[(0,D.jsx)(xt,{children:(0,D.jsx)(St,{$active:!M?.overviewBanner,onClick:yr,title:k(`no_banner`),type:`button`,children:(0,D.jsxs)(Tt,{children:[(0,D.jsx)(w,{size:16}),(0,D.jsx)(`span`,{children:k(`no_banner`)})]})})}),Ae.map(t=>(0,D.jsx)(xt,{children:(0,D.jsx)(St,{$active:M?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:`${k(t.concept)} · ${k(t.preset)}`,type:`button`,children:(0,D.jsx)(at,{source:t.id,theme:e})})},t.id)),Ee.map(t=>(0,D.jsx)(xt,{children:(0,D.jsxs)(St,{$active:M?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:k(t.name),type:`button`,children:[(0,D.jsx)(at,{poster:t.poster,source:t.id,theme:e}),(0,D.jsx)(wt,{children:(0,D.jsx)(Ve,{size:11})})]})},t.id)),(M?.overviewBanners??[]).map(t=>(0,D.jsxs)(xt,{children:[(0,D.jsx)(St,{$active:M?.overviewBanner===t||M?.overviewBanner===`url:${t}`,onClick:()=>void $({overviewBanner:Xe(t)?`url:${t}`:t}),title:t,type:`button`,children:(0,D.jsx)(at,{source:t,theme:e})}),(0,D.jsx)(Ct,{onClick:()=>br(t),title:k(`remove`),type:`button`,children:(0,D.jsx)(w,{size:10})})]},t)),(0,D.jsxs)(Mt,{onClick:()=>void _r(),title:k(`add_banner`),type:`button`,children:[(0,D.jsx)(C,{size:18}),(0,D.jsx)(`span`,{children:k(`add_banner`)})]})]}),(0,D.jsxs)(vt,{children:[(0,D.jsx)(yt,{onChange:e=>xn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&vr()},placeholder:`https://…`,value:bn}),(0,D.jsx)(bt,{disabled:!Xe(bn),onClick:()=>void vr(),type:`button`,children:k(`add_url`)})]})]}),(0,D.jsx)(zt,{ref:sr,$columns:hr,children:Z.map(e=>{let t=Q.indexOf(e.id);return(0,D.jsxs)(Bt,{children:[(0,D.jsxs)(Vt,{children:[(0,D.jsxs)(Ht,{children:[(0,D.jsxs)(Zt,{children:[j?(0,D.jsx)(Qt,{onClick:()=>G(cr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:k(`change_icon`),type:`button`,children:(0,D.jsx)(Te,{panel:e,size:15})}):(0,D.jsx)(Te,{panel:e,size:15}),cr(e.id)&&(0,D.jsx)(Se,{onPick:t=>Dr(e.id,t),value:e.icon})]}),j?(0,D.jsx)(Gt,{defaultValue:e.title,onBlur:t=>Cr(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,D.jsx)(Wt,{children:k(e.title)})]}),(0,D.jsxs)(Ut,{children:[!j&&e.kind===`recent`&&(0,D.jsx)(P,{onClick:()=>void ee().then(re),title:k(`clear`),type:`button`,children:k(`clear`)}),!j&&e.kind===`frequent`&&(0,D.jsx)(P,{onClick:()=>void m().then(()=>oe?.()),title:k(`clear_the_frequent_list`),type:`button`,children:k(`clear`)}),!j&&e.kind===`folder`&&(0,D.jsx)(P,{onClick:()=>h(e.path??s),title:k(`open_folder`),type:`button`,children:k(`open`)}),j&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(F,{$active:e.pinned,onClick:()=>Tr(e.id),title:e.pinned?k(`unpin_from_the_sidebar`):k(`pin_to_the_sidebar`),type:`button`,children:(0,D.jsx)(Le,{size:12})}),(0,D.jsx)(F,{$active:e.view===`list`,onClick:()=>wr(e.id,`list`),title:k(`list`),type:`button`,children:(0,D.jsx)(Ke,{size:13})}),(0,D.jsx)(F,{$active:e.view===`grid`,onClick:()=>wr(e.id,`grid`),title:k(`grid`),type:`button`,children:(0,D.jsx)(qe,{size:13})}),(0,D.jsx)(F,{disabled:t===0,onClick:()=>Sr(e.id,-1),title:k(`move_up`),type:`button`,children:(0,D.jsx)(Ie,{size:12})}),(0,D.jsx)(F,{disabled:t===Q.length-1,onClick:()=>Sr(e.id,1),title:k(`move_down`),type:`button`,children:(0,D.jsx)(Ie,{size:12})}),(0,D.jsx)(F,{onClick:()=>Er(e.id),title:k(`remove_panel`),type:`button`,children:(0,D.jsx)(w,{size:12})})]})]})]}),e.kind===`folder`?Lr(e):(0,D.jsx)(Xt,{children:Lr(e)})]},e.id)})})]}),ir&&yn&&(0,D.jsx)(ot,{height:Gn,offset:Xn,onCancel:()=>ar(!1),onSave:e=>{$({overviewBannerOffset:e}),ar(!1)},source:yn,video:_n}),Rn&&(0,D.jsx)(be,{directory:s,menu:{x:Rn.x,y:Rn.y,paths:[Rn.target.path]},onClose:()=>zn(null),onCopy:(e,t)=>void Ye(e,t),onAddToTray:je,onAddFavorite:Ue,onRemoveFavorite:Ge,favoritePaths:it,onExtractArchive:st,onOpenAsArchive:Et,onAddToStartMenu:Dt,onOpen:or,onOpenFile:e=>Ce?Ce(e):void c(e),shortcuts:pe(),target:Rn.target})]})}function mn({value:e,onChange:t,onCommit:n,onCancel:r,maxLength:i=120}){let o=a();return(0,D.jsxs)(tn,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,D.jsx)(`input`,{autoFocus:!0,maxLength:i,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&r()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,D.jsx)(nn,{onClick:r,title:o(`cancel`),type:`button`,children:(0,D.jsx)(w,{size:11})}),(0,D.jsx)(nn,{$apply:!0,onClick:n,title:o(`rename_volume`),type:`button`,children:(0,D.jsx)(Be,{size:12})})]})}function hn({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:o}){let s=a(),[c,l]=(0,E.useState)(null),[u,d]=(0,E.useState)(null),f=fe(),ee=e=>i?(d(e),r?.([e]),!0):!1;if((0,E.useEffect)(()=>{_().then(l,()=>l([]))},[o]),!c)return(0,D.jsx)(U,{children:s(`reading`)});if(c.length===0)return(0,D.jsx)(U,{children:s(`folders_you_open_often_show_up_here`)});let p=e=>Ze(s,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,D.jsx)(I,{children:c.map(e=>{let r=b(f,e.path);return(0,D.jsxs)(Kt,{$plain:!1,$selected:u===e.path,onClick:n=>{ee(e.path)||t(e.path,S(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,D.jsx)(L,{children:r&&f.useIcons?(0,D.jsx)(v,{place:r,size:18}):(0,D.jsx)(x,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,D.jsxs)(R,{children:[(0,D.jsx)(`strong`,{children:r?.name||e.name}),(0,D.jsx)(z,{children:p(e)})]})]},e.path)})}):(0,D.jsx)(qt,{children:c.map(e=>{let r=b(f,e.path);return(0,D.jsxs)(B,{$selected:u===e.path,onClick:n=>{ee(e.path)||t(e.path,S(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&f.useIcons?(0,D.jsx)(v,{place:r,size:15}):(0,D.jsx)(x,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,D.jsxs)(V,{children:[(0,D.jsx)(`strong`,{children:r?.name||e.name}),(0,D.jsx)(z,{children:p(e)})]})]},e.path)})})}function gn({path:e,mode:t,gridSize:r,onOpen:i,onContextMenu:o,onPick:s,onSelectionChange:l,selectCards:u=!1,selectionMenuId:d,showCheckboxes:f,openOnSingleClick:ee,visibilityVersion:te,platform:m}){let g=a(),[_,y]=(0,E.useState)(null),[ae,oe]=(0,E.useState)(null),se=fe();return(0,E.useEffect)(()=>{e&&(y(null),h(e).then(y,()=>y(null)))},[e,te]),(0,E.useEffect)(()=>{if(n.available)return Ce(`fs.changed`,t=>{typeof t?.path==`string`&&T(t.path,e)&&h(e,!1).then(y,()=>void 0)})},[e]),_?t===`list`?(0,D.jsx)(H,{children:(0,D.jsx)(ie,{platform:m,error:null,listing:_,loading:!1,onOpen:i,onOpenFile:s??(e=>void c(e)),onRefresh:()=>void h(e,!1).then(y,()=>void 0),onRename:(e,t)=>y(n=>n&&{...n,entries:n.entries.map(n=>T(n.fullPath,e)?{...n,name:$e(t),fullPath:t}:n)}),onSelectionChange:l,selectionMenuId:d,onSort:()=>void 0,openOnSingleClick:ee,enableShortcuts:!1,showCheckboxes:f,showDetails:!1,showImages:!1,view:{...p(),columns:ne().columns??[]}})}):(0,D.jsx)(Xt,{children:_.entries.length===0?(0,D.jsx)(U,{children:g(`this_folder_is_empty`)}):(0,D.jsx)(ue,{$size:r,children:_.entries.map(e=>{let t=b(se,e.fullPath),n=re(r);return(0,D.jsxs)(me,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:ae===e.fullPath,onClick:t=>{u?(oe(e.fullPath),l?.([e.fullPath])):e.isDirectory?i(e.fullPath,S(t)):c(e.fullPath)},onDoubleClick:()=>e.isDirectory?i(e.fullPath,!1):s?.(e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),title:e.name,children:[(0,D.jsx)(ge,{children:(0,D.jsx)(je,{children:t&&se.useIcons?(0,D.jsx)(v,{place:t,size:n}):(0,D.jsx)(x,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:n})})}),(0,D.jsx)(De,{children:(0,D.jsx)(ke,{children:t?.name||e.name})})]},e.fullPath)})})}):(0,D.jsx)(U,{children:g(`reading`)})}export{it as n,pn as t};