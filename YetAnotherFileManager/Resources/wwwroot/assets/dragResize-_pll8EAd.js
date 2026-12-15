import{gn as e,i as t,vn as n,xn as r}from"./panel-C2XFgkgh.js";import{s as i}from"./atoms-bhPFQihN.js";var a=e.div`
    height: 6px;
    flex-shrink: 0;
    cursor: row-resize;
    /* The accent hint only exists while the pointer is on the handle, so it fades instead of
       appearing at once; the gap should swell into a grab target, not blink. */
    transition: background 130ms ease;

    &:hover {
        background: linear-gradient(
            to bottom,
            transparent 2px,
            rgba(var(--accent-rgb), 0.35) 2px,
            rgba(var(--accent-rgb), 0.35) 4px,
            transparent 4px
        );
    }
`,o=e.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    /* The rounded corners clip the scrolling grid inside, which would square them off again. */
    overflow: hidden;
    ${t}
    margin: 6px 10px 8px;
`,s=e.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 6px 12px 0;
    margin-bottom: 5px;
    flex-shrink: 0;
    ${i}
`,c=e.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,l=e.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,u=e.section`
    & + & {
        margin-top: 22px;
    }
`,d=e.h3`
    ${i}
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    /* A section heading over a grid is one step louder than the caption over a strip. */
    font-size: 11px;
`,f=e.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,p=e.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,m=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,h=e.div`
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
`,g=e.div`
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
`,_=e.img`
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: ${({$shown:e})=>+!!e};
`,v=e.span`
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
`,y=e.div`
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
`,b=e.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,x=e.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`;function S(e){return Math.max(24,Math.min(e-56,160))}var C=e.button`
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
`,w=e.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,T=e.div`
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
`,E=e.button`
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
`,D=r(n(),1);function O({axis:e,inverted:t=!1,min:n,max:r,value:i,onChange:a,onCommit:o}){let s=(0,D.useRef)(null),c=(0,D.useRef)(a);c.current=a;let l=(0,D.useRef)(o);l.current=o,(0,D.useEffect)(()=>()=>{let e=s.current;e&&e.frame!==0&&cancelAnimationFrame(e.frame),s.current=null},[]);let u=e=>{e.frame=0,e.applied!==e.reached&&(e.applied=e.reached,c.current(e.reached))},d=t=>{let n=s.current;n&&n.frame!==0&&cancelAnimationFrame(n.frame),s.current={start:e===`x`?t.clientX:t.clientY,value:i,reached:i,applied:i,frame:0},t.currentTarget.setPointerCapture(t.pointerId)},f=i=>{let a=s.current;if(!a)return;let o=(e===`x`?i.clientX:i.clientY)-a.start;a.reached=Math.min(r,Math.max(n,a.value+(t?-o:o))),a.frame===0&&(a.frame=requestAnimationFrame(()=>u(a)))},p=(e,t)=>{let n=s.current;n&&(s.current=null,n.frame!==0&&(cancelAnimationFrame(n.frame),n.frame=0),n.applied!==n.reached&&(n.applied=n.reached,c.current(n.reached)),e.currentTarget.releasePointerCapture(e.pointerId),t&&n.reached!==n.value&&l.current?.(n.reached))};return{onPointerDown:d,onPointerMove:f,onPointerUp:e=>p(e,!0),onPointerCancel:e=>p(e,!1)}}export{S as C,m as S,v as _,d as a,b,T as c,a as d,o as f,y as g,h,f as i,C as l,s as m,w as n,p as o,c as p,l as r,u as s,O as t,E as u,g as v,_ as x,x as y};