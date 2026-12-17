import{d as e,gn as t,i as n,vn as r,xn as i}from"./panel-C2XFgkgh.js";import{s as a}from"./atoms-bhPFQihN.js";var o=i(r(),1);function s({axis:e,inverted:t=!1,min:n,max:r,value:i,onChange:a,onCommit:s}){let c=(0,o.useRef)(null),[l,u]=(0,o.useState)(!1),d=(0,o.useRef)(a);d.current=a;let f=(0,o.useRef)(s);f.current=s,(0,o.useEffect)(()=>()=>{let e=c.current;e&&e.frame!==0&&cancelAnimationFrame(e.frame),c.current=null},[]);let p=e=>{e.frame=0,e.applied!==e.reached&&(e.applied=e.reached,d.current(e.reached))},m=t=>{let n=c.current;n&&n.frame!==0&&cancelAnimationFrame(n.frame),c.current={start:e===`x`?t.clientX:t.clientY,value:i,reached:i,applied:i,frame:0},u(!0),t.currentTarget.setPointerCapture(t.pointerId)},h=i=>{let a=c.current;if(!a)return;let o=(e===`x`?i.clientX:i.clientY)-a.start;a.reached=Math.min(r,Math.max(n,a.value+(t?-o:o))),a.frame===0&&(a.frame=requestAnimationFrame(()=>p(a)))},g=(e,t)=>{let n=c.current;n&&(c.current=null,u(!1),n.frame!==0&&(cancelAnimationFrame(n.frame),n.frame=0),n.applied!==n.reached&&(n.applied=n.reached,d.current(n.reached)),e.currentTarget.releasePointerCapture(e.pointerId),t&&n.reached!==n.value&&f.current?.(n.reached))};return{dragging:l,onPointerDown:m,onPointerMove:h,onPointerUp:e=>g(e,!0),onPointerCancel:e=>g(e,!1)}}var c=`cubic-bezier(0.22, 1, 0.36, 1)`;function l(t){let[n,r]=(0,o.useState)(t),[i,a]=(0,o.useState)(t),[s,c]=(0,o.useState)(!1),l=(0,o.useRef)(t),u=(0,o.useRef)(t),d=(0,o.useRef)(0),f=(0,o.useRef)(void 0),p=(0,o.useRef)(()=>void 0);u.current=t;let m=()=>{f.current!==void 0&&(window.clearTimeout(f.current),f.current=void 0)},h=()=>{m(),u.current||(l.current=!1,r(!1),c(!1))};return(0,o.useLayoutEffect)(()=>{if(d.current!==0&&(cancelAnimationFrame(d.current),d.current=0),m(),t){if(!l.current){if(l.current=!0,r(!0),a(!1),e()){a(!0),c(!1);return}c(!0),d.current=requestAnimationFrame(()=>{d.current=requestAnimationFrame(()=>{d.current=0,u.current&&(a(!0),f.current=window.setTimeout(()=>{f.current=void 0,c(!1)},280))})});return}if(a(!0),e()){c(!1);return}c(!0),f.current=window.setTimeout(()=>{f.current=void 0,c(!1)},280)}else a(!1),l.current?e()?(l.current=!1,r(!1),c(!1)):(c(!0),p.current=h,f.current=window.setTimeout(h,280)):c(!1)},[t]),(0,o.useEffect)(()=>()=>{d.current!==0&&cancelAnimationFrame(d.current),f.current!==void 0&&window.clearTimeout(f.current)},[]),{mounted:n,expanded:i,animating:s,onTransitionEnd:(0,o.useCallback)(e=>{e.propertyName===`height`&&(u.current?(m(),c(!1)):p.current())},[])}}function u(e,t){let[n,r]=(0,o.useState)(e);(0,o.useEffect)(()=>{r(e)},[e]);let i=s({axis:`y`,inverted:!0,min:120,max:Math.max(120,Math.round(window.innerHeight*.7)),value:n,onChange:r,onCommit:t}),a=()=>{r(190),t?.(190)};return{...i,height:n,reset:a}}var d=t.div`
    height: ${({$open:e=!0})=>e?6:0}px;
    flex-shrink: 0;
    overflow: hidden;
    opacity: ${({$open:e=!0})=>+!!e};
    pointer-events: ${({$open:e=!0})=>e?`auto`:`none`};
    cursor: row-resize;
    /* The accent hint only exists while the pointer is on the handle, so it fades instead of
       appearing at once; the gap should swell into a grab target, not blink. */
    transition:
        height ${180}ms ${c},
        opacity ${180}ms ${c},
        background 130ms ease;

    &:hover {
        background: linear-gradient(
            to bottom,
            transparent 2px,
            rgba(var(--accent-rgb), 0.35) 2px,
            rgba(var(--accent-rgb), 0.35) 4px,
            transparent 4px
        );
    }
`,f=t.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    /* The rounded corners clip the scrolling grid inside, which would square them off again. */
    overflow: hidden;
    ${n}
    margin-top: ${({$open:e=!0})=>e?6:0}px;
    margin-right: 10px;
    margin-bottom: ${({$open:e=!0})=>e?8:0}px;
    margin-left: 10px;
    border-width: ${({$open:e=!0})=>e?`1px`:`0`};
    opacity: ${({$open:e=!0})=>+!!e};
    pointer-events: ${({$open:e=!0})=>e?`auto`:`none`};
    /* The drag writes the height on every frame, so it must land at once; the open and close
       moves keep the same curve as the details pane so the two cards travel alike. */
    transition:
        height ${({$dragging:e})=>e?0:180}ms ${c},
        margin-top ${180}ms ${c},
        margin-bottom ${180}ms ${c},
        border-width ${180}ms ${c},
        opacity ${180}ms ${c};
`,p=t.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 6px 12px 0;
    margin-bottom: 5px;
    flex-shrink: 0;
    ${a}
`,m=t.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,h=t.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,g=t.section`
    & + & {
        margin-top: 22px;
    }
`,_=t.h3`
    ${a}
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    /* A section heading over a grid is one step louder than the caption over a strip. */
    font-size: 11px;
`,v=t.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,y=t.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,b=t.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,x=t.div`
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    border: 1px solid ${({$current:e,$selected:t})=>e?`rgba(var(--accent-rgb), 0.5)`:t?`rgba(var(--accent-rgb), 0.4)`:`var(--border-color)`};
    border-radius: var(--radius-lg);
    /* A picture tile has no surface of its own, so a transparent image shows the wallpaper. The
       other tiles only carry a tint: over the wallpaper an opaque card reads as a hole in the
       window, while a tinted one blends the way a list row does. */
    background: ${({$image:e,$current:t,$selected:n})=>t?`rgba(var(--accent-rgb), 0.14)`:n?`rgba(var(--accent-rgb), 0.1)`:e?`transparent`:`rgba(var(--bg-rgb), 0.24)`};
    opacity: ${({$dim:e,$busy:t})=>t?.55:e?.3:1};
    cursor: default;
    user-select: none;
    content-visibility: auto;
    transition: background 120ms ease, border-color 120ms ease, opacity 120ms ease,
    transform 140ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 140ms ease;

    &:hover {
        background: ${({$image:e})=>e?`rgba(var(--bg-rgb), 0.2)`:`rgba(var(--bg-rgb), 0.45)`};
        border-color: var(--border-color-hover);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
        transform: translateY(-1px);
    }
`,S=t.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
    overflow: hidden;

    img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
`,C=t.img`
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: ${({$shown:e})=>+!!e};
`,w=t.span`
    display: grid;
    place-items: start;
    width: 100%;
    height: 100%;
    padding: 6px;
    overflow: hidden;

    svg {
        color: var(--text-muted);
    }

    img {
        display: block;
        object-fit: contain;
    }
`,T=t.pre`
    position: absolute;
    inset: 8px 10px 30px;
    margin: 0;
    padding: 7px 8px;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: 4px;
    background: linear-gradient(
        to bottom,
        rgba(var(--bg-rgb), 0.82),
        rgba(var(--bg-rgb), 0.62)
    );
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 8px;
    line-height: 1.45;
    text-align: left;
    white-space: pre;
    pointer-events: none;
`,E=t.div`
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
    padding: 18px 8px 6px;
    font-size: 11px;
    background: linear-gradient(to top, rgba(var(--bg-rgb), 0.92), rgba(var(--bg-rgb), 0));
    overflow: hidden;
`,D=t.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,O=t.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`;function k(e){return Math.max(24,Math.min(e-56,160))}var A=t.button`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid ${({$checked:e,$partial:t})=>e||t?`var(--border-color-focus)`:`var(--border-color-hover)`};
    border-radius: 4px;
    background: ${({$checked:e,$partial:t})=>e||t?`rgba(var(--accent-rgb), 0.8)`:`transparent`};
    color: #fff;
    cursor: pointer;
    transition: background 100ms ease, border-color 100ms ease;

    &:hover {
        border-color: var(--border-color-focus);
        background: ${({$checked:e,$partial:t})=>e||t?`rgba(var(--accent-rgb), 0.9)`:`rgba(148, 163, 184, 0.16)`};
    }

    &:disabled {
        opacity: 0.32;
        cursor: default;

        &:hover {
            border-color: var(--border-color-hover);
            background: transparent;
        }
    }
`,j=t.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,M=t.div`
    position: sticky;
    top: -12px;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 8px;
    margin: -12px -14px 10px;
    padding: 9px 14px;
    background: var(--bg-primary);
    color: var(--text-muted);
    font-size: 11px;

    html.has-wallpaper & {
        background: rgba(var(--bg-rgb), 0.65);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
    }
`,N=t.button`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid ${({$checked:e})=>e?`var(--border-color-focus)`:`var(--border-color-hover)`};
    border-radius: 4px;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.8)`:`transparent`};
    color: #fff;
    cursor: pointer;
    transition: background 100ms ease, border-color 100ms ease;

    &:hover {
        border-color: var(--border-color-focus);
        background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(148, 163, 184, 0.16)`};
    }
`;export{k as C,s as E,b as S,l as T,S as _,y as a,C as b,A as c,f as d,m as f,w as g,E as h,_ as i,N as l,x as m,h as n,g as o,p,v as r,M as s,j as t,d as u,O as v,u as w,T as x,D as y};