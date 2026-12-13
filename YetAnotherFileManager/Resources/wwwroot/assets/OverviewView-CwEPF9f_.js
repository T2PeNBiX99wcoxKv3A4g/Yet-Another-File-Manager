import{A as e,C as t,E as n,N as r,P as i,S as a,j as o,k as s}from"./dist-CYaT4qoF.js";import{D as c,K as l,N as u,V as d,Y as f,c as p,l as ee,lt as m,s as te,u as h,v as g,w as _,x as v}from"./ConfirmDialog-D1iZ-nUX.js";import{A as ne,At as re,E as ie,Et as ae,Ft as y,G as b,Gt as oe,It as se,L as ce,O as le,P as ue,Q as de,R as fe,St as pe,Tt as me,W as he,X as ge,Y as x,Z as _e,Zt as S,b as ve,jt as ye,p as be,sn as xe,v as Se,wt as Ce,x as we,y as Te}from"./main-D1w_Kv8I.js";import{t as Ee}from"./textSearch-BPIT72OX.js";import{$ as De,D as Oe,Et as ke,F as C,H as Ae,Rt as je,St as w,bt as Me,ct as Ne,et as Pe,l as Fe,o as Ie,ut as Le,vt as Re,wt as ze,x as Be}from"./dialog-BM0CoyNM.js";import{r as Ve}from"./operations-BkfuFjxi.js";import{D as He,E as T,b as Ue,d as We,f as Ge,p as Ke,u as qe,w as Je}from"./theme-DZeTjFF1.js";var Ye=r({OverviewView:()=>H}),E=i(o(),1),D=t();function Xe({source:e,poster:t,theme:n}){let r=Ue(e),i=e.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,a=e.startsWith(`builtin:`)||r?null:e,o=m(a,0,i?`.${i}`:``),s=t??ve(e,n)??(r?e:o),c=!t&&[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(i);return s?c?(0,D.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s}):(0,D.jsx)(`img`,{alt:``,src:s}):null}function Ze({source:e,video:t,height:n,offset:r,onCancel:i,onSave:o}){let s=a(),c=(0,E.useRef)(null),l=(0,E.useRef)(null),u=(0,E.useRef)(!1),[d,f]=(0,E.useState)(null),[p,ee]=(0,E.useState)(null),[m,te]=(0,E.useState)(0),h=()=>{let t=c.current;if(!t)return;let n=t instanceof HTMLVideoElement?t.videoWidth:t.naturalWidth,r=t instanceof HTMLVideoElement?t.videoHeight:t.naturalHeight,i=t.getBoundingClientRect();e.startsWith(`data:image/svg`)?f({width:1920,height:1080}):n>0&&r>0&&f({width:n,height:r}),i.width>0&&i.height>0&&ee({width:i.width,height:i.height})},g=p&&d?Math.min(p.height,n*(p.width/d.width)):0,_=Math.max(0,(p?.height??0)-g);(0,E.useEffect)(()=>{p&&d&&!u.current&&(u.current=!0,te(Math.min(_,Math.max(0,r*_))))},[p,d,_,r]),(0,E.useEffect)(()=>{let e=()=>h();return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,E.useEffect)(()=>{let e=window.requestAnimationFrame(h);return()=>window.cancelAnimationFrame(e)},[e,t]);let v=e=>{l.current={y:e.clientY,top:m},e.currentTarget.setPointerCapture(e.pointerId)},ne=e=>{let t=l.current;t&&te(Math.min(_,Math.max(0,t.top+e.clientY-t.y)))},re=e=>{l.current=null,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)};return(0,D.jsx)(_t,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,D.jsxs)(vt,{children:[(0,D.jsxs)(yt,{children:[(0,D.jsx)(`span`,{children:s(`adjust_banner_framing`)}),(0,D.jsx)(Et,{onClick:i,title:s(`cancel`),type:`button`,children:(0,D.jsx)(C,{size:12})})]}),(0,D.jsx)(bt,{children:s(`drag_the_frame_to_choose_the_visible_part`)}),(0,D.jsxs)(xt,{children:[t?(0,D.jsx)(`video`,{muted:!0,onLoadedMetadata:e=>{h(),e.currentTarget.currentTime=Math.min(.1,e.currentTarget.duration||0)},playsInline:!0,preload:`metadata`,ref:e=>{c.current=e},src:e}):(0,D.jsx)(`img`,{alt:``,draggable:!1,onLoad:h,ref:e=>{c.current=e},src:e}),g>0&&(0,D.jsx)(St,{onPointerCancel:re,onPointerDown:v,onPointerMove:ne,onPointerUp:re,style:{height:g,top:m},children:(0,D.jsx)(Ct,{})})]}),(0,D.jsxs)(wt,{children:[(0,D.jsx)(Tt,{onClick:i,type:`button`,children:s(`cancel`)}),(0,D.jsx)(Tt,{$primary:!0,onClick:()=>o(_>0?m/_:r),type:`button`,children:s(`save`)})]})]})})}var Qe=150,$e=120,O=200,et=e.div`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: ${({$flush:e})=>e?`0 26px 34px`:`14px 26px 34px`};
`,tt=e.div`
    position: relative;
    margin: 0 -26px 0;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`,nt=e.div`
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
`,rt=e.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${Qe}px);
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
`,it=e.div`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset:e})=>e?`${e}px`:`0`};
`,at=e.section`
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
`,ot=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`,st=e.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`,ct=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`,lt=e.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,ut=e.input`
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
`,dt=e.button`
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
`,ft=e.div`
    position: relative;
    width: 132px;
    height: 72px;
`,pt=e.button`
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
`,mt=e.button`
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
`,ht=e.span`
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
`,gt=e.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`,_t=e.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`,vt=e.div`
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
`,yt=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`,bt=e.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`,xt=e.div`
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
`,St=e.div`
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
`,Ct=e.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`,wt=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Tt=e.button`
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
`,Et=e.button`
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
`,Dt=e.button`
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
`,k=68,Ot=e.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay:e})=>e?s`
            position: absolute;
            z-index: 10;
            top: ${k}px;
            right: 18px;
            padding: 4px;
            ${Fe}
        `:`padding-bottom: 14px;`}
`,kt=e.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,At=e.button`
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
`,jt=e.div`
    position: relative;
    display: inline-flex;
`,Mt=e.div`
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
`,Nt=e.button`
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
`,Pt=e.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,Ft=e.section`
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
`,It=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Lt=e.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Rt=e.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,zt=e.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,Bt=e.input`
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
`,Vt=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,Ht=e.div`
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
`,F=e.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,I=e.button`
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
`,L=e.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,Ut=e.button`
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
`,Wt=e(ae)`
    flex-shrink: 0;
`,R=e.div`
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
`,Gt=e.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,z=e.div`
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
`,B=e.span`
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
`,Zt=e.button`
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
`,Qt=e(me)`
    margin-bottom: 12px;
`,V=e.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`,$t=e.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,en=e.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,tn=e.input`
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
`,nn=e.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${Ie}
`,rn=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,an=e.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,on=e(Ce)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,sn=e.button`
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
`;function H({theme:e,places:t,drives:r,recent:i,recentLimit:o,homePath:s,historyVersion:ee,onOpen:h,onPlacesChanged:g,onRecentCleared:v,onLayoutChanged:ie,onHistoryChanged:ae,onDrivesChanged:me,visibilityVersion:xe=0,find:Ce,onSearchMatches:Fe,readOnly:Ie=!1,onPick:Ye,selectCards:Qe=!1,onSelectionChange:_t,onAddToTray:vt,onAddFavorite:yt,onRemoveFavorite:bt,favoritePaths:xt,onExtractArchive:St,onOpenAsArchive:Ct,onAddToStartMenu:wt,settingsVersion:Tt=0,platform:Et}){let k=a(),R=se(),[z,Kt]=(0,E.useState)(!1),[B,Zt]=(0,E.useState)(null),H=B?.overviewBanner??null,U=H?.startsWith(`builtin:`)??!1,dn=H?.startsWith(`url:`)?H.slice(4):Ue(H)?H:null,fn=U||dn?``:H??``,pn=U?``:dn?dn.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``:fn.split(/[?#]/)[0].split(`.`).pop()?.toLowerCase()??``,mn=U?we(H):[`mp4`,`webm`,`mkv`,`mov`,`m4v`,`ogv`].includes(pn),hn=m(fn.length>0?fn:null,0,pn?`.${pn}`:``),gn=H?ve(H,e)??dn??hn:null,[_n,vn]=(0,E.useState)(``),[W,G]=(0,E.useState)(null),[yn,bn]=(0,E.useState)(!1),[xn,Sn]=(0,E.useState)(null),[K,q]=(0,E.useState)(null),[Cn,wn]=(0,E.useState)(null),[Tn,En]=(0,E.useState)([]),[Dn,On]=(0,E.useState)(null),[kn,An]=(0,E.useState)(``),[J,jn]=(0,E.useState)(null),[Mn,Nn]=(0,E.useState)(null),Pn=ne(`overview`),[Fn,In]=(0,E.useState)(null),[Ln,Rn]=(0,E.useState)(null),zn=(0,E.useRef)(null),Bn=(0,E.useRef)(null),Vn=(0,E.useRef)(null),Hn=(0,E.useRef)(null),Un=(0,E.useRef)(null),Wn=Ln??B?.overviewBannerHeight??d().overviewBannerHeight,[Gn,Kn]=(0,E.useState)(0),[qn,Jn]=(0,E.useState)(null),Yn=Math.min(1,Math.max(0,B?.overviewBannerOffset??d().overviewBannerOffset)),Xn=Wn+O,Zn=qn&&Gn>0?qn.height*(Gn/qn.width):Xn,Qn=Zn>0&&Zn<Xn+240?(Xn+240)/Zn:1,$n=Math.max(1,Math.round(Gn*Qn)),er=Math.max(0,Zn*Qn-Xn),tr=Math.min($e,er/2,Math.max(20,Wn*.42)),nr=tr+Yn*Math.max(0,er-tr*2),[rr,ir]=(0,E.useState)(!1),Y=(e,t=!1)=>Qe?(jn(e),Nn({path:e,isDirectory:t}),_t?.([e]),!0):!1,X=(e,t,n)=>{e.preventDefault(),e.stopPropagation(),jn(t),Nn({path:t,isDirectory:n}),In({x:e.clientX,y:e.clientY,target:{path:t,isDirectory:n}})};(0,E.useEffect)(()=>(le(`overview`,Mn?(e,t)=>In({x:e,y:t,target:Mn}):null),()=>le(`overview`,null)),[Mn]);let ar=(e,t)=>h(e,t);(0,E.useEffect)(()=>{l().then(Zt,()=>Zt(null))},[Tt]),(0,E.useEffect)(()=>{if(n.available)return fe().then(En,()=>void 0),n.on(e=>{e.type===`share.peers`&&ue().then(En,()=>void 0)})},[]),(0,E.useEffect)(()=>{let e=Vn.current;if(!e)return;let t=0,n=()=>{t=0;let n=Math.max(e.scrollHeight-e.clientHeight,1),r=Math.min(Math.max(e.scrollTop/n,0),1);e.style.setProperty(`--banner-progress`,`${r}`)},r=()=>{t===0&&(t=window.requestAnimationFrame(n))};return e.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{e.removeEventListener(`scroll`,r),t!==0&&window.cancelAnimationFrame(t)}},[]),(0,E.useEffect)(()=>{if(U&&!mn){Jn({width:1920,height:1080});return}Jn(null);let e=Un.current;e?.complete&&e.naturalWidth>0&&Jn({width:e.naturalWidth,height:e.naturalHeight})},[H,U,mn]),(0,E.useEffect)(()=>{let e=Hn.current;if(!e)return;let t=()=>Kn(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[B?.overviewBanner]),(0,E.useEffect)(()=>{if(!W)return;let e=()=>G(null),t=e=>{e.target?.closest(`[data-icon-menu]`)||G(null)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),document.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e),document.removeEventListener(`scroll`,e,!0)}},[W]),(0,E.useEffect)(()=>{if(!yn)return;let e=()=>bn(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[yn]);let Z=de(B),Q=Z.map(e=>e.id),or=(0,E.useRef)(null),sr=e=>W?.kind===`panel`&&W.id===e,cr=e=>W?.kind===`place`&&W.id===e;(0,E.useEffect)(()=>{if(!n.available)return;let e=Z.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path??s).filter(e=>e.length>0);return n.send({type:`fs.watch`,payload:{paths:e,owner:`overview`}}),()=>n.send({type:`fs.watch`,payload:{paths:[],owner:`overview`}})},[Z.map(e=>e.path??e.id).join(`|`),s]),Ee(or,Ce??null,`section`,Fe??(()=>void 0),[i.length,t.length,r.length,xe]);let lr=async(e,t)=>{let n={...B?.placeIcons};t?n[e]=t:delete n[e],G(null),await $({placeIcons:n}),g(await _())},ur=async(e,t)=>{let n={...B?.placeNames},r=t.trim();r.length>0?n[e]=r:delete n[e],q(null),await $({placeNames:n}),g(await _())},dr=e=>{wn(null),Sn({drive:e,label:e.label||`Local Disk`})},fr=async()=>{if(!xn)return;let{drive:e,label:t}=xn;Sn(null);let n=await u(e.name,t.trim());n.ok?(wn(null),me?.()):wn(n.needsAdmin?`Windows needs administrator rights to rename a volume. Restart the app as administrator and try again.`:n.error??`Windows refused the volume label.`)},pr=Et===`windows`,mr=B?.overviewColumns??d().overviewColumns,$=async e=>{if(!B)return;let t={...B,...e,overviewPanels:e.overviewPanels??Q,overviewHidden:[]};Zt(await f(t)),ie?.()},hr=async()=>{await $({overviewPanels:[...ge],overviewTitles:null,overviewViews:null,overviewIcons:null,overviewPinned:null,panelPlaces:null,quickAccess:null,placeNames:null,placeIcons:null,favorites:[]}),g(await _()),Kt(!1)},gr=async()=>{let e=await re([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.avif`,`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`]);if(!e)return;let t=B?.overviewBanners??[];await $({overviewBanner:e,overviewBanners:t.includes(e)?t:[...t,e]})},_r=async()=>{let e=_n.trim();if(!B||!Ue(e))return;let t=B.overviewBanners??[];vn(``),await $({overviewBanner:`url:${e}`,overviewBanners:t.includes(e)?t:[...t,e]})},vr=()=>void $({overviewBanner:null}),yr=e=>void $({overviewBanners:(B?.overviewBanners??[]).filter(t=>t!==e),...B?.overviewBanner===e||B?.overviewBanner===`url:${e}`?{overviewBanner:null}:{}}),br=e=>{zn.current={y:e.clientY,height:Wn},e.currentTarget.setPointerCapture(e.pointerId)},xr=e=>{let t=zn.current;if(!t)return;let n=Math.min(900,Math.max(120,t.height+e.clientY-t.y));Bn.current=n,Rn(n)},Sr=e=>{zn.current=null,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId),Bn.current!==null&&($({overviewBannerHeight:Bn.current}),Bn.current=null)},Cr=(e,t)=>{let n=Q.indexOf(e),r=n+t;if(n<0||r<0||r>=Q.length)return;let i=[...Q];[i[n],i[r]]=[i[r],i[n]],$({overviewPanels:i})},wr=(e,t)=>{let n={...B?.overviewTitles},r=t.trim();r.length>0?n[e]=r:delete n[e],$({overviewTitles:n})},Tr=(e,t)=>void $({overviewViews:{...B?.overviewViews,[e]:t}}),Er=e=>{let t=B?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPinned:Z.find(t=>t.id===e)?.pinned?t.filter(t=>t!==e):[...t,e]})},Dr=e=>{G(null);let t=t=>{let n={...t};return delete n[e],n},n=B?.overviewPinned??Z.filter(e=>e.pinned).map(e=>e.id);$({overviewPanels:Q.filter(t=>t!==e),overviewPinned:n.filter(t=>t!==e),overviewTitles:t(B?.overviewTitles),overviewViews:t(B?.overviewViews),overviewIcons:t(B?.overviewIcons),panelPlaces:t(B?.panelPlaces)})},Or=(e,t)=>{let n={...B?.overviewIcons};t?n[e]=t:delete n[e],G(null),$({overviewIcons:n})},kr=async e=>{if(!B)return;if(e===`folder`){let e=await ye();if(!e)return;let t=`folder:${e}`;Q.includes(t)||await $({overviewPanels:[...Q,t]});return}if(e===`quick`){let e=2;for(;Q.includes(`quick:${e}`);)e+=1;await $({overviewPanels:[...Q,`quick:${e}`]});return}let t=e;for(let n=2;Q.includes(t);n+=1)t=`${e}:${n}`;await $({overviewPanels:[...Q,t]})},Ar=async e=>{let n=await ye();if(!n)return;if(e.id===`quick`){await $({quickAccess:[...new Set([...t.map(e=>e.path),n])]}),g(await _());return}let r=e.places??[];r.some(e=>T(e,n))||await $({panelPlaces:{...B?.panelPlaces,[e.id]:[...r,n]}})},jr=async(e,n)=>{G(null),e.id===`quick`?(await $({quickAccess:t.filter(e=>!T(e.path,n)).map(e=>e.path)}),g(await _())):await $({panelPlaces:{...B?.panelPlaces,[e.id]:(e.places??[]).filter(e=>!T(e,n))}})},Mr=async(e,n,r)=>{if(T(n,r))return;let i=e.id===`quick`?t.map(e=>e.path):e.places??[],a=i.findIndex(e=>T(e,n)),o=i.findIndex(e=>T(e,r));if(a<0||o<0)return;let s=[...i],[c]=s.splice(a,1);s.splice(o,0,c),e.id===`quick`?(await $({quickAccess:s}),g(await _())):await $({panelPlaces:{...B?.panelPlaces,[e.id]:s}})},Nr=(e,t)=>({draggable:z,onDragOver:e=>{z&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`)},onDragStart:e=>{z&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t))},onDrop:n=>{z&&(n.preventDefault(),Mr(e,n.dataTransfer.getData(`text/plain`),t))}}),Pr=e=>e.id===`quick`?t:(e.places??[]).map(e=>{let n=t.find(t=>T(t.path,e));return{name:B?.placeNames?.[e]??n?.name??(qe(e)||e),path:e,kind:`folder`,icon:n?.icon??B?.placeIcons?.[e]??null}}),Fr=e=>{if(i.length===0)return(0,D.jsx)(V,{children:k(`files_and_folders_you_open_show_up_here`)});let t=i.slice(0,o);return e.view===`grid`?(0,D.jsx)(Vt,{children:t.map(e=>{let t=y(R,e.path);return(0,D.jsxs)(Ht,{$plain:!1,$selected:J===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?h(e.path,S(t)):c(e.path))},onDoubleClick:()=>h(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,children:[(0,D.jsx)(M,{children:t&&R.useIcons?(0,D.jsx)(x,{place:t,size:18}):(0,D.jsx)(b,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,D.jsxs)(N,{children:[(0,D.jsx)(`strong`,{children:t?.name||e.name}),(0,D.jsx)(P,{children:e.path})]})]},e.path)})}):(0,D.jsx)(F,{children:t.map(e=>{let t=y(R,e.path);return(0,D.jsxs)(I,{$selected:J===e.path,onClick:t=>{Y(e.path,e.isDirectory)||(e.isDirectory?h(e.path,S(t)):c(e.path))},onDoubleClick:()=>h(e.path,!1),onContextMenu:t=>X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&R.useIcons?(0,D.jsx)(x,{place:t,size:15}):(0,D.jsx)(b,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,D.jsxs)(L,{children:[(0,D.jsx)(`strong`,{children:t?.name||e.name}),(0,D.jsx)(P,{children:e.path})]})]},e.path)})})},Ir=e=>{let t=B?.favorites??[],n=async e=>{await $({favorites:t.filter(t=>t.path!==e)})},r=async(e,n)=>{e&&!t.some(t=>T(t.path,e))&&await $({favorites:[...t,{path:e,name:qe(e)||e,isDirectory:n}]})},i=(e,t,n)=>{z||Y(t,n)||(n?h(t,S(e)):c(t))},a=z?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(Ut,{$row:e.view===`list`,onClick:()=>void re().then(e=>r(e,!1)),title:k(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,D.jsx)(w,{size:15}):(0,D.jsx)(M,{children:(0,D.jsx)(w,{size:15})}),e.view===`list`?(0,D.jsxs)(L,{children:[(0,D.jsx)(`strong`,{children:k(`add_file`)}),(0,D.jsx)(P,{children:k(`pin_any_file_here`)})]}):(0,D.jsxs)(N,{children:[(0,D.jsx)(`strong`,{children:k(`add_file`)}),(0,D.jsx)(P,{children:k(`pin_any_file_here`)})]})]}),(0,D.jsxs)(Ut,{$row:e.view===`list`,onClick:()=>void ye().then(e=>r(e,!0)),title:k(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,D.jsx)(w,{size:15}):(0,D.jsx)(M,{children:(0,D.jsx)(w,{size:15})}),e.view===`list`?(0,D.jsxs)(L,{children:[(0,D.jsx)(`strong`,{children:k(`add_folder`)}),(0,D.jsx)(P,{children:k(`pin_any_folder_here`)})]}):(0,D.jsxs)(N,{children:[(0,D.jsx)(`strong`,{children:k(`add_folder`)}),(0,D.jsx)(P,{children:k(`pin_any_folder_here`)})]})]})]}):null;return t.length===0&&!z?(0,D.jsx)(V,{children:k(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,D.jsxs)(Vt,{children:[t.map(e=>{let t=y(R,e.path);return(0,D.jsxs)(Ht,{$plain:z,$selected:J===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!z&&h(e.path,!1),onContextMenu:t=>!z&&X(t,e.path,e.isDirectory),title:e.path,children:[z&&(0,D.jsx)(Yt,{onClick:t=>{t.stopPropagation(),n(e.path)},title:k(`remove_from_favorites`),type:`button`,children:(0,D.jsx)(C,{size:11})}),(0,D.jsx)(M,{children:t&&R.useIcons?(0,D.jsx)(x,{place:t,size:18}):(0,D.jsx)(b,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,D.jsxs)(N,{children:[(0,D.jsx)(`strong`,{children:t?.name||e.name}),(0,D.jsx)(P,{children:e.path})]})]},e.path)}),a]}):(0,D.jsxs)(F,{children:[t.map(e=>{let t=y(R,e.path);return(0,D.jsxs)(I,{$selected:J===e.path,onClick:t=>i(t,e.path,e.isDirectory),onDoubleClick:()=>!z&&h(e.path,!1),onContextMenu:t=>!z&&X(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&R.useIcons?(0,D.jsx)(x,{place:t,size:15}):(0,D.jsx)(b,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,D.jsxs)(L,{children:[(0,D.jsx)(`strong`,{children:t?.name||e.name}),(0,D.jsx)(P,{children:e.path})]}),z&&(0,D.jsx)(Yt,{$inline:!0,onClick:t=>{t.stopPropagation(),n(e.path)},title:k(`remove_from_favorites`),type:`button`,children:(0,D.jsx)(C,{size:11})})]},e.path)}),a]})},Lr=e=>{if(r.length===0)return(0,D.jsx)(V,{children:k(`no_drives_are_available`)});let t=r.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0,r=xn?.drive.name===t.name,i=r?(0,D.jsx)(cn,{maxLength:32,onCancel:()=>Sn(null),onChange:e=>Sn({...xn,label:e}),onCommit:()=>void fr(),value:xn?.label??``}):(0,D.jsx)(D.Fragment,{children:Ge(t)}),a=!r&&z&&pr&&(0,D.jsx)(Xt,{onClick:e=>{e.stopPropagation(),dr(t)},title:k(`rename_volume`),type:`button`,children:(0,D.jsx)(Re,{size:11})}),o=(0,D.jsx)(P,{children:k(`free_free_of_total`,{free:Ke(t.freeSpace),total:Ke(t.totalSize)})});return e.view===`grid`?(0,D.jsxs)(Ht,{$plain:!1,$selected:J===t.name,onClick:e=>{!r&&Y(t.name,!0)||r||h(t.name,S(e))},onDoubleClick:()=>!r&&h(t.name,!1),onContextMenu:e=>!r&&X(e,t.name,!0),title:t.name,children:[(0,D.jsx)(M,{children:(0,D.jsx)(Ae,{size:18})}),(0,D.jsxs)(N,{children:[(0,D.jsxs)(`strong`,{children:[i,r&&We(t),a]}),o]})]},t.name):(0,D.jsxs)(I,{as:r?`div`:`button`,$selected:J===t.name,onClick:r?void 0:e=>{Y(t.name,!0)||h(t.name,S(e))},onDoubleClick:r?void 0:()=>h(t.name,!1),onContextMenu:r?void 0:e=>X(e,t.name,!0),title:t.name,type:r?void 0:`button`,children:[(0,D.jsx)(Ae,{size:18}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(`strong`,{children:[i,r&&We(t),a]}),o]}),(0,D.jsx)(Wt,{height:5,radius:3,ratio:n,tone:He(n),width:`100px`})]},t.name)});return e.view===`grid`?(0,D.jsx)(Vt,{children:t}):(0,D.jsx)(F,{children:t})},Rr=()=>{let e=async e=>{On(e.id);try{await ce(e.host,e.port)}finally{On(null)}},t=async()=>{let e=kn.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){On(`manual`);try{await ce(n,r)}finally{On(null)}}};return(0,D.jsxs)($t,{children:[(0,D.jsxs)(en,{children:[(0,D.jsx)(tn,{onChange:e=>An(e.target.value),onKeyDown:e=>{e.key===`Enter`&&t()},placeholder:k(`address_e_g_192_168_1_20_45701`),value:kn}),(0,D.jsx)(sn,{disabled:Dn!==null||!kn.includes(`:`),onClick:()=>void t(),type:`button`,children:k(Dn===`manual`?`pairing`:`pair_by_address`)})]}),Tn.length===0&&(0,D.jsx)(V,{children:k(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),Tn.map(t=>(0,D.jsxs)(nn,{children:[(0,D.jsxs)(rn,{children:[(0,D.jsx)(ke,{size:14}),(0,D.jsx)(an,{title:t.host,children:t.name}),(0,D.jsx)(on,{$online:t.online,filled:!0,padding:`1px 7px`,size:9.5,children:t.paired?t.online?k(`paired`):k(`offline`):k(`not_paired`)}),!t.paired&&t.online&&(0,D.jsx)(sn,{disabled:Dn===t.id,onClick:()=>void e(t),type:`button`,children:Dn===t.id?k(`pairing`):k(`pair`)})]}),t.paired&&t.shares.length===0&&(0,D.jsx)(P,{children:k(`no_folders_are_shared_with_the_app_on_this_device`)}),t.shares.map(e=>(0,D.jsxs)(I,{onClick:n=>h(he(t.id,e.id),S(n)),title:`${t.name} · ${e.name}`,type:`button`,children:[(0,D.jsx)(ke,{size:14}),(0,D.jsxs)(L,{children:[(0,D.jsx)(`strong`,{children:e.name}),(0,D.jsx)(P,{children:t.name})]}),(0,D.jsx)(De,{size:12})]},e.id))]},t.id))]})},zr=e=>{switch(e.kind){case`share`:return Rr();case`favorites`:return Ir(e);case`quick`:{let t=Pr(e);return!z&&t.length===0?(0,D.jsx)(V,{children:k(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,D.jsxs)(Vt,{children:[t.map(t=>(0,D.jsxs)(Ht,{$plain:z,$selected:J===t.path,...Nr(e,t.path),onClick:e=>{!z&&!Y(t.path,!0)&&h(t.path,S(e))},onDoubleClick:()=>!z&&h(t.path,!1),onContextMenu:e=>!z&&X(e,t.path,!0),title:t.path,children:[z&&(0,D.jsx)(Yt,{onClick:n=>{n.stopPropagation(),jr(e,t.path)},title:k(`remove_from_quick_access`),type:`button`,children:(0,D.jsx)(C,{size:11})}),(0,D.jsxs)(qt,{children:[z?(0,D.jsx)(Jt,{onClick:e=>{e.stopPropagation(),G(cr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:k(`change_icon`),type:`button`,children:(0,D.jsx)(M,{children:(0,D.jsx)(x,{place:t})})}):(0,D.jsx)(M,{children:(0,D.jsx)(x,{place:t})}),cr(t.path)&&(0,D.jsx)(be,{onPick:e=>void lr(t.path,e),value:B?.placeIcons?.[t.path]??t.icon})]}),(0,D.jsxs)(N,{children:[K?.path===t.path?(0,D.jsx)(`strong`,{children:(0,D.jsx)(cn,{onCancel:()=>q(null),onChange:e=>q({path:t.path,name:e}),onCommit:()=>void ur(t.path,K?.name??``),value:K?.name??``})}):(0,D.jsxs)(`strong`,{children:[t.name,z&&(0,D.jsx)(Xt,{onClick:e=>{e.stopPropagation(),G(null),q({path:t.path,name:t.name})},title:k(`rename_folder`),type:`button`,children:(0,D.jsx)(Re,{size:11})})]}),(0,D.jsx)(P,{children:t.path})]})]},t.path)),z&&(0,D.jsxs)(Ut,{onClick:()=>void Ar(e),title:k(`pin_a_folder_here`),type:`button`,children:[(0,D.jsx)(M,{children:(0,D.jsx)(w,{size:15})}),(0,D.jsxs)(N,{children:[(0,D.jsx)(`strong`,{children:k(`add_folder`)}),(0,D.jsx)(P,{children:k(`pin_a_directory_here`)})]})]})]}):(0,D.jsxs)(F,{children:[t.map(t=>(0,D.jsxs)(I,{$selected:J===t.path,...Nr(e,t.path),onClick:e=>{!z&&!Y(t.path,!0)&&h(t.path,S(e))},onDoubleClick:()=>!z&&h(t.path,!1),onContextMenu:e=>!z&&X(e,t.path,!0),title:t.path,type:`button`,children:[(0,D.jsxs)(qt,{children:[z?(0,D.jsx)(Jt,{onClick:e=>{e.stopPropagation(),G(cr(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:k(`change_icon`),type:`button`,children:(0,D.jsx)(x,{place:t,size:15})}):(0,D.jsx)(x,{place:t,size:15}),cr(t.path)&&(0,D.jsx)(be,{onPick:e=>void lr(t.path,e),value:B?.placeIcons?.[t.path]??t.icon})]}),(0,D.jsxs)(L,{children:[K?.path===t.path?(0,D.jsx)(`strong`,{children:(0,D.jsx)(cn,{onCancel:()=>q(null),onChange:e=>q({path:t.path,name:e}),onCommit:()=>void ur(t.path,K?.name??``),value:K?.name??``})}):(0,D.jsxs)(`strong`,{children:[t.name,z&&(0,D.jsx)(Xt,{onClick:e=>{e.stopPropagation(),G(null),q({path:t.path,name:t.name})},title:k(`rename_folder`),type:`button`,children:(0,D.jsx)(Re,{size:11})})]}),(0,D.jsx)(P,{children:t.path})]}),z&&(0,D.jsx)(Yt,{$inline:!0,onClick:n=>{n.stopPropagation(),jr(e,t.path)},title:k(`remove_from_quick_access`),type:`button`,children:(0,D.jsx)(C,{size:11})})]},t.path)),z&&(0,D.jsxs)(Ut,{$row:!0,onClick:()=>void Ar(e),title:k(`pin_a_folder_here`),type:`button`,children:[(0,D.jsx)(w,{size:15}),(0,D.jsxs)(L,{children:[(0,D.jsx)(`strong`,{children:k(`add_folder`)}),(0,D.jsx)(P,{children:k(`pin_a_directory_here`)})]})]})]})}case`frequent`:return(0,D.jsx)(ln,{mode:e.view,onContextMenu:X,onOpen:h,onSelectionChange:_t,selectCards:Qe,version:ee});case`recent`:return Fr(e);case`drives`:return Lr(e);default:return(0,D.jsx)(un,{mode:e.view,onContextMenu:X,onOpen:h,onPick:Ye,onSelectionChange:_t,selectCards:Qe,openOnSingleClick:B?.openOnSingleClick??d().openOnSingleClick,path:e.path??s,platform:Et,selectionMenuId:`overview:${e.id}`,showCheckboxes:B?.showCheckboxes??d().showCheckboxes,visibilityVersion:xe})}};return(0,D.jsxs)(et,{$flush:!!B?.overviewBanner,ref:Vn,children:[!Ie&&(0,D.jsxs)(Ot,{$overlay:!!B?.overviewBanner,children:[(0,D.jsx)(kt,{role:`group`,title:k(`columns`),children:[1,2,3,4,5].map(e=>(0,D.jsx)(At,{$active:mr===e,onClick:()=>void $({overviewColumns:e}),title:Je(k,e,`k_1_column`,`count_columns`),type:`button`,children:e},e))}),z&&(0,D.jsxs)(jt,{children:[(0,D.jsxs)(A,{onClick:()=>bn(e=>!e),onPointerDown:e=>e.stopPropagation(),title:k(`add_a_panel`),type:`button`,children:[(0,D.jsx)(w,{size:12}),k(`add_panel`)]}),yn&&(0,D.jsx)(Mt,{onPointerDown:e=>e.stopPropagation(),children:[`quick`,`recent`,`frequent`,`home`,`drives`,`share`,`favorites`,`folder`].map(e=>(0,D.jsx)(Nt,{onClick:()=>{bn(!1),kr(e)},type:`button`,children:k(e===`quick`?`quick_access`:e===`recent`?`recent`:e===`frequent`?`frequent`:e===`home`?`home`:e===`drives`?`this_pc`:e===`share`?`shared`:e===`favorites`?`favorites`:`folder_2`)},e))})]}),z&&(0,D.jsxs)(A,{onClick:()=>void hr(),title:k(`put_every_panel_back_the_way_the_app_ships_it`),type:`button`,children:[(0,D.jsx)(ze,{size:12}),k(`restore_default_panels`)]}),Pn.available&&(0,D.jsx)(j,{onClick:e=>Pn.open(e.clientX,e.clientY),title:k(`selection_menu`),type:`button`,children:(0,D.jsx)(Le,{size:14})}),(0,D.jsxs)(A,{onClick:()=>{Kt(e=>!e),bn(!1),G(null),q(null),Sn(null)},title:k(z?`done`:`edit`),type:`button`,children:[z?(0,D.jsx)(Oe,{size:13}):(0,D.jsx)(Re,{size:13}),k(z?`done`:`edit`)]})]}),Cn&&(0,D.jsx)(Qt,{children:Cn}),B?.overviewBanner&&(0,D.jsxs)(tt,{ref:Hn,style:{height:`${Wn}px`,"--banner-image-width":`${$n}px`,"--banner-image-shift":`${nr}px`,"--banner-travel":`${tr}px`,"--banner-overlap":`0px`},children:[(0,D.jsx)(nt,{children:mn?(0,D.jsx)(`video`,{autoPlay:!0,loop:!0,muted:!0,onLoadedMetadata:e=>{e.currentTarget.videoWidth>0&&e.currentTarget.videoHeight>0&&Jn({width:e.currentTarget.videoWidth,height:e.currentTarget.videoHeight})},playsInline:!0,src:gn??void 0}):(0,D.jsx)(`img`,{alt:``,onLoad:e=>{let t=U?1920:e.currentTarget.naturalWidth||1920,n=U?1080:e.currentTarget.naturalHeight||1080;Jn({width:t,height:n})},ref:Un,src:gn??void 0})}),z&&(0,D.jsx)(rt,{onDoubleClick:()=>{Bn.current=null,Rn(null),$({overviewBannerHeight:220})},onPointerCancel:Sr,onPointerDown:br,onPointerMove:xr,onPointerUp:Sr,title:k(`drag_to_resize_double_click_to_reset`)})]}),(0,D.jsxs)(it,{$offset:B?.overviewBanner?100:0,children:[z&&(0,D.jsxs)(at,{children:[(0,D.jsxs)(ot,{children:[(0,D.jsx)(st,{children:k(`banners`)}),B?.overviewBanner&&(0,D.jsxs)(A,{onClick:()=>ir(!0),title:k(`adjust_framing`),type:`button`,children:[(0,D.jsx)(Re,{size:12}),k(`adjust_framing`)]})]}),(0,D.jsxs)(ct,{children:[(0,D.jsx)(ft,{children:(0,D.jsx)(pt,{$active:!B?.overviewBanner,onClick:vr,title:k(`no_banner`),type:`button`,children:(0,D.jsxs)(gt,{children:[(0,D.jsx)(C,{size:16}),(0,D.jsx)(`span`,{children:k(`no_banner`)})]})})}),Te.map(t=>(0,D.jsx)(ft,{children:(0,D.jsx)(pt,{$active:B?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:`${k(t.concept)} · ${k(t.preset)}`,type:`button`,children:(0,D.jsx)(Xe,{source:t.id,theme:e})})},t.id)),Se.map(t=>(0,D.jsx)(ft,{children:(0,D.jsxs)(pt,{$active:B?.overviewBanner===t.id,onClick:()=>void $({overviewBanner:t.id}),title:k(t.name),type:`button`,children:[(0,D.jsx)(Xe,{poster:t.poster,source:t.id,theme:e}),(0,D.jsx)(ht,{children:(0,D.jsx)(je,{size:11})})]})},t.id)),(B?.overviewBanners??[]).map(t=>(0,D.jsxs)(ft,{children:[(0,D.jsx)(pt,{$active:B?.overviewBanner===t||B?.overviewBanner===`url:${t}`,onClick:()=>void $({overviewBanner:Ue(t)?`url:${t}`:t}),title:t,type:`button`,children:(0,D.jsx)(Xe,{source:t,theme:e})}),(0,D.jsx)(mt,{onClick:()=>yr(t),title:k(`remove`),type:`button`,children:(0,D.jsx)(C,{size:10})})]},t)),(0,D.jsxs)(Dt,{onClick:()=>void gr(),title:k(`add_banner`),type:`button`,children:[(0,D.jsx)(w,{size:18}),(0,D.jsx)(`span`,{children:k(`add_banner`)})]})]}),(0,D.jsxs)(lt,{children:[(0,D.jsx)(ut,{onChange:e=>vn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&_r()},placeholder:`https://…`,value:_n}),(0,D.jsx)(dt,{disabled:!Ue(_n),onClick:()=>void _r(),type:`button`,children:k(`add_url`)})]})]}),(0,D.jsx)(Pt,{ref:or,$columns:mr,children:Z.map(e=>{let t=Q.indexOf(e.id);return(0,D.jsxs)(Ft,{children:[(0,D.jsxs)(It,{children:[(0,D.jsxs)(Lt,{children:[(0,D.jsxs)(qt,{children:[z?(0,D.jsx)(Jt,{onClick:()=>G(sr(e.id)?null:{kind:`panel`,id:e.id}),onPointerDown:e=>e.stopPropagation(),title:k(`change_icon`),type:`button`,children:(0,D.jsx)(_e,{panel:e,size:15})}):(0,D.jsx)(_e,{panel:e,size:15}),sr(e.id)&&(0,D.jsx)(be,{onPick:t=>Or(e.id,t),value:e.icon})]}),z?(0,D.jsx)(Bt,{defaultValue:e.title,onBlur:t=>wr(e.id,t.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}):(0,D.jsx)(zt,{children:k(e.title)})]}),(0,D.jsxs)(Rt,{children:[!z&&e.kind===`recent`&&(0,D.jsx)(A,{onClick:()=>void p().then(v),title:k(`clear`),type:`button`,children:k(`clear`)}),!z&&e.kind===`frequent`&&(0,D.jsx)(A,{onClick:()=>void te().then(()=>ae?.()),title:k(`clear_the_frequent_list`),type:`button`,children:k(`clear`)}),!z&&(e.kind===`home`||e.kind===`folder`)&&(0,D.jsx)(A,{onClick:()=>h(e.path??s),title:k(`open_folder`),type:`button`,children:k(`open`)}),z&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(j,{$active:e.pinned,onClick:()=>Er(e.id),title:e.pinned?k(`unpin_from_the_sidebar`):k(`pin_to_the_sidebar`),type:`button`,children:(0,D.jsx)(Me,{size:12})}),(0,D.jsx)(j,{$active:e.view===`list`,onClick:()=>Tr(e.id,`list`),title:k(`list`),type:`button`,children:(0,D.jsx)(Ne,{size:13})}),(0,D.jsx)(j,{$active:e.view===`grid`,onClick:()=>Tr(e.id,`grid`),title:k(`grid`),type:`button`,children:(0,D.jsx)(Pe,{size:13})}),(0,D.jsx)(j,{disabled:t===0,onClick:()=>Cr(e.id,-1),title:k(`move_up`),type:`button`,children:(0,D.jsx)(Be,{size:12})}),(0,D.jsx)(j,{disabled:t===Q.length-1,onClick:()=>Cr(e.id,1),title:k(`move_down`),type:`button`,children:(0,D.jsx)(Be,{size:12})}),(0,D.jsx)(j,{onClick:()=>Dr(e.id),title:k(`remove_panel`),type:`button`,children:(0,D.jsx)(C,{size:12})})]})]})]}),e.kind===`home`||e.kind===`folder`?zr(e):(0,D.jsx)(Gt,{children:zr(e)})]},e.id)})})]}),rr&&gn&&(0,D.jsx)(Ze,{height:Wn,offset:Yn,onCancel:()=>ir(!1),onSave:e=>{$({overviewBannerOffset:e}),ir(!1)},source:gn,video:mn}),Fn&&(0,D.jsx)(pe,{directory:s,menu:{x:Fn.x,y:Fn.y,paths:[Fn.target.path]},onClose:()=>In(null),onCopy:(e,t)=>void Ve(e,t),onAddToTray:vt,onAddFavorite:yt,onRemoveFavorite:bt,favoritePaths:xt,onExtractArchive:St,onOpenAsArchive:Ct,onAddToStartMenu:wt,onOpen:ar,onOpenFile:e=>Ye?Ye(e):void c(e),shortcuts:oe(),target:Fn.target})]})}function cn({value:e,onChange:t,onCommit:n,onCancel:r,maxLength:i=120}){let o=a();return(0,D.jsxs)(B,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,D.jsx)(`input`,{autoFocus:!0,maxLength:i,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&r()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,D.jsx)(Zt,{onClick:r,title:o(`cancel`),type:`button`,children:(0,D.jsx)(C,{size:11})}),(0,D.jsx)(Zt,{$apply:!0,onClick:n,title:o(`rename_volume`),type:`button`,children:(0,D.jsx)(Oe,{size:12})})]})}function ln({mode:e,onOpen:t,onContextMenu:n,onSelectionChange:r,selectCards:i=!1,version:o}){let s=a(),[c,l]=(0,E.useState)(null),[u,d]=(0,E.useState)(null),f=se(),p=e=>i?(d(e),r?.([e]),!0):!1;if((0,E.useEffect)(()=>{v().then(l,()=>l([]))},[o]),!c)return(0,D.jsx)(V,{children:s(`reading`)});if(c.length===0)return(0,D.jsx)(V,{children:s(`folders_you_open_often_show_up_here`)});let ee=e=>Je(s,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e===`grid`?(0,D.jsx)(Vt,{children:c.map(e=>{let r=y(f,e.path);return(0,D.jsxs)(Ht,{$plain:!1,$selected:u===e.path,onClick:n=>{p(e.path)||t(e.path,S(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,children:[(0,D.jsx)(M,{children:r&&f.useIcons?(0,D.jsx)(x,{place:r,size:18}):(0,D.jsx)(b,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,D.jsxs)(N,{children:[(0,D.jsx)(`strong`,{children:r?.name||e.name}),(0,D.jsx)(P,{children:ee(e)})]})]},e.path)})}):(0,D.jsx)(F,{children:c.map(e=>{let r=y(f,e.path);return(0,D.jsxs)(I,{$selected:u===e.path,onClick:n=>{p(e.path)||t(e.path,S(n))},onDoubleClick:()=>t(e.path,!1),onContextMenu:t=>n?.(t,e.path,!0),title:e.path,type:`button`,children:[r&&f.useIcons?(0,D.jsx)(x,{place:r,size:15}):(0,D.jsx)(b,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,D.jsxs)(L,{children:[(0,D.jsx)(`strong`,{children:r?.name||e.name}),(0,D.jsx)(P,{children:ee(e)})]})]},e.path)})})}function un({path:e,mode:t,onOpen:r,onContextMenu:i,onPick:o,onSelectionChange:s,selectCards:l=!1,selectionMenuId:u,showCheckboxes:d,openOnSingleClick:f,visibilityVersion:p,platform:m}){let te=a(),[_,v]=(0,E.useState)(null),[ne,re]=(0,E.useState)(null),ae=se();return(0,E.useEffect)(()=>{e&&(v(null),g(e).then(v,()=>v(null)))},[e,p]),(0,E.useEffect)(()=>{if(n.available)return xe(`fs.changed`,t=>{typeof t?.path==`string`&&T(t.path,e)&&g(e,!1).then(v,()=>void 0)})},[e]),_?t===`list`?(0,D.jsx)(R,{children:(0,D.jsx)(ie,{platform:m,error:null,listing:_,loading:!1,onOpen:r,onOpenFile:o??(e=>void c(e)),onRefresh:()=>void g(e,!1).then(v,()=>void 0),onRename:(e,t)=>v(n=>n&&{...n,entries:n.entries.map(n=>T(n.fullPath,e)?{...n,name:qe(t),fullPath:t}:n)}),onSelectionChange:s,selectionMenuId:u,onSort:()=>void 0,openOnSingleClick:f,enableShortcuts:!1,showCheckboxes:d,showDetails:!1,showImages:!1,view:{...ee(),columns:h().columns??[]}})}):(0,D.jsx)(Gt,{children:_.entries.length===0?(0,D.jsx)(V,{children:te(`this_folder_is_empty`)}):(0,D.jsx)(z,{children:_.entries.map(e=>{let t=y(ae,e.fullPath);return(0,D.jsxs)(Kt,{$selected:ne===e.fullPath,onClick:t=>{l?(re(e.fullPath),s?.([e.fullPath])):e.isDirectory?r(e.fullPath,S(t)):c(e.fullPath)},onDoubleClick:()=>e.isDirectory?r(e.fullPath,!1):o?.(e.fullPath),onContextMenu:t=>i?.(t,e.fullPath,e.isDirectory),title:e.name,type:`button`,children:[t&&ae.useIcons?(0,D.jsx)(x,{place:t,size:16}):(0,D.jsx)(b,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:16}),(0,D.jsx)(`span`,{children:t?.name||e.name})]},e.fullPath)})})}):(0,D.jsx)(V,{children:te(`reading`)})}export{Ye as n,H as t};