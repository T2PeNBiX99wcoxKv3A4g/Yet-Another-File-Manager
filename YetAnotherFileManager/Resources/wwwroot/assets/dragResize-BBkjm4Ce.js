import{A as e,C as t,D as n,E as r,P as i,j as a,k as o}from"./dist-CYaT4qoF.js";import{R as s,g as c}from"./scrollbars-D6wAuWGF.js";import{C as l,i as u,r as d,s as f,w as p}from"./panel-B7GEJYAG.js";var m={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},h={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function g(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=y(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=ee(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var _=`\0`,v=``;function y(e){return e.query!==_&&(_=e.query,v=e.query.toLowerCase()),v}var b=`\0`,x=null;function ee(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===b)return x;b=t;try{x=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{x=null}return x}function te(e,t){return g(e,t)!==null}var S=i(a(),1),C=s(),w=t(),T=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],ne={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function E(e){let t=c(e);for(let{kind:e}of T)if(ne[e].has(t))return e;return null}function re(e){return E(e)!==null}var D=new Map,O=new Map,k=0;function ie(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&D.set(e,t)}catch{}}function A(e){return r.available?D.get(e)??null:localStorage.getItem(e)}function j(e,t){r.available?(D.set(e,t),O.set(e,t),window.clearTimeout(k),k=window.setTimeout(ae,200)):localStorage.setItem(e,t)}function ae(){if(k=0,O.size===0)return;let e=Object.fromEntries(O);O.clear(),r.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function oe(){if(O.size===0)return;let e=Object.fromEntries(O);O.clear(),r.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function se(e,t){let n=A(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function ce(e,t){j(e,String(t))}function le(e){try{return JSON.parse(A(e)??`null`)}catch{return null}}function ue(e,t){j(e,JSON.stringify(t))}async function de(e){await navigator.clipboard.writeText(e).catch(()=>void 0)}function M(e,t,{enabled:n=!0,keep:r=[],escape:i=!1,scroll:a=!1,resize:o=!1,capture:s=!1}={}){let c=(0,S.useRef)(t);(0,S.useEffect)(()=>{c.current=t},[t]);let l=r.join(` `);(0,S.useEffect)(()=>{if(!n)return;let t=t=>{if(!(t instanceof Node)||e?.current?.contains(t))return!1;let n=t instanceof Element?t:t.parentElement;return!l.split(` `).some(e=>e.length>0&&n?.closest(e))},r=()=>c.current(),u=e=>{t(e.target)&&r()},d=e=>{e.key===`Escape`&&r()},f=e=>{t(e.target)&&r()};return window.addEventListener(`pointerdown`,u,s),window.addEventListener(`blur`,r),i&&window.addEventListener(`keydown`,d,s),a&&window.addEventListener(`scroll`,f,!0),o&&window.addEventListener(`resize`,r),()=>{window.removeEventListener(`pointerdown`,u,s),window.removeEventListener(`blur`,r),window.removeEventListener(`keydown`,d,s),window.removeEventListener(`scroll`,f,!0),window.removeEventListener(`resize`,r)}},[n,l,i,a,o,s,e])}var N=n`
    to {
        transform: rotate(360deg);
    }
`,fe=e.span`
    width: ${({$size:e})=>e}px;
    height: ${({$size:e})=>e}px;
    border: ${({$width:e})=>e}px solid ${({$track:e})=>e};
    border-top-color: ${({$head:e})=>e};
    border-radius: 50%;
    animation: ${N} ${({$duration:e})=>e}ms linear infinite;
`;function P({size:e,width:t,track:n,head:r,duration:i,className:a,...o}){return(0,w.jsx)(fe,{$duration:i,$head:r,$size:e,$track:n,$width:t,className:a,...o})}var F=e.span`
    display: block;
    width: ${({$width:e})=>e??`100%`};
    height: ${({$height:e})=>e??3}px;
    border-radius: ${({$radius:e})=>e??2}px;
    overflow: hidden;
    background: ${({$track:e})=>e??`rgba(148, 163, 184, 0.18)`};
`,I=e.span`
    display: block;
    width: ${({$ratio:e,$floor:t})=>{let n=Math.min(Math.max(e,0),1)*100;return t?`max(${n}%, ${t}px)`:`${n}%`}};
    height: 100%;
    border-radius: ${({$radius:e})=>e??2}px;
    background: ${({$tone:e})=>e};
    /* A refreshed figure slides to its new length instead of snapping, so the bar reads as the
       same bar getting longer or shorter rather than a different one being drawn. */
    transition: ${({$duration:e})=>e?`width ${e}ms ease`:`none`};
`;function L({ratio:e,tone:t,height:n,radius:r,track:i,width:a,duration:o,floor:s,className:c,...l}){return(0,w.jsx)(F,{$height:n,$radius:r,$track:i,$width:a,className:c,...l,children:(0,w.jsx)(I,{$duration:o,$floor:s,$radius:r,$ratio:e,$tone:t})})}var R={accent:{border:`rgba(var(--accent-rgb), 0.4)`,tint:`rgba(var(--accent-rgb), 0.14)`,ink:`var(--accent-primary)`},amber:{border:`rgba(251, 191, 36, 0.5)`,tint:`rgba(251, 191, 36, 0.15)`,ink:`#fbbf24`},danger:{border:`rgba(248, 113, 113, 0.5)`,tint:`rgba(248, 113, 113, 0.16)`,ink:`#f87171`},violet:{border:`rgba(167, 139, 250, 0.5)`,tint:`rgba(167, 139, 250, 0.15)`,ink:`#a78bfa`}},z=e.span`
    display: inline-flex;
    align-items: center;
    gap: ${({$gap:e})=>e??3}px;
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid ${({$tone:e})=>R[e].border};
    border-radius: 999px;
    background: ${({$tone:e})=>R[e].tint};
    color: ${({$tone:e})=>R[e].ink};
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
`;function B({tone:e,gap:t,className:n,...r}){return(0,w.jsx)(z,{$gap:t,$tone:e,className:n,...r})}var V={muted:{border:`rgba(148, 163, 184, 0.4)`,tint:`rgba(148, 163, 184, 0.12)`,ink:`var(--text-muted)`},amber:{border:`rgba(251, 191, 36, 0.35)`,tint:`rgba(251, 191, 36, 0.12)`,ink:`#fcd34d`},count:{border:`rgba(var(--accent-rgb), 0.4)`,tint:`rgba(var(--accent-rgb), 0.16)`,ink:`var(--text-secondary)`}},pe=e.span`
    flex-shrink: 0;
    padding: ${({$padding:e})=>e??`1px 6px`};
    border: ${({$filled:e,$tone:t})=>e?`0`:`1px solid ${V[t??`muted`].border}`};
    border-radius: 999px;
    background: ${({$filled:e,$tone:t})=>e?V[t??`muted`].tint:`transparent`};
    color: ${({$tone:e})=>V[e??`muted`].ink};
    font-family: var(--font-mono);
    font-size: ${({$size:e})=>e??9}px;
    font-weight: 400;
    letter-spacing: 0.04em;
    /* A tag keeps its own case inside the uppercase headers it often sits in, so a word reads as
       a word and not as a shouted label. */
    text-transform: none;
    white-space: nowrap;
`;function me({tone:e,filled:t,size:n,padding:r,className:i,...a}){return(0,w.jsx)(pe,{$filled:t,$padding:r,$size:n,$tone:e,className:i,...a})}var H=o`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`;e.span`${H}`;var he=e.p`
    padding: ${({$padding:e})=>e??`8px 10px`};
    border: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: var(--radius-sm);
    background: rgba(251, 191, 36, 0.08);
    font-size: ${({$size:e})=>e??12}px;
    line-height: ${({$lineHeight:e})=>e??`inherit`};
    color: #fcd34d;
`;function ge({padding:e,size:t,lineHeight:n,className:r,...i}){return(0,w.jsx)(he,{$lineHeight:n,$padding:e,$size:t,className:r,...i})}function _e({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,S.useState)([]),s=(0,S.useRef)(void 0);if(M(null,i,{escape:!0,keep:[`[data-yafm-menu]`],resize:!0,scroll:!0,capture:!0}),(0,S.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),u=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),d=()=>window.clearTimeout(s.current),f=e=>{d(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},m=(e,t,n)=>{d();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},h=e=>{i(),e.onSelect()},g=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,w.jsx)(W,{},`group-rule-${i}`)),n.push((0,w.jsx)(Te,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,w.jsx)(W,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,w.jsxs)(Se,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?m(n,e.children,t):h(e)},onPointerEnter:a?n=>m(n,e.children,t):void 0,onPointerLeave:a?()=>f(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,w.jsx)(Ce,{children:e.loading?(0,w.jsx)(P,{duration:700,head:`var(--accent-primary)`,size:10,track:`var(--border-color-hover)`,width:1}):e.icon}),(0,w.jsx)(we,{children:e.label}),a?(0,w.jsx)(p,{size:12}):e.checked&&(0,w.jsx)(l,{size:12})]},`${e.label}-${i}`))}),n};return(0,C.createPortal)((0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(U,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>f(0),role:`menu`,style:{left:c,top:u,maxHeight:Math.max(160,window.innerHeight-u-8)},children:[r.length>0&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ve,{children:r.map((e,t)=>(0,w.jsxs)(ye,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>h(e),title:e.label,type:`button`,children:[(0,w.jsx)(be,{children:e.icon}),(0,w.jsx)(xe,{children:e.label})]},`${e.label}-${t}`))}),(0,w.jsx)(W,{})]}),g(n,0)]}),a.map((e,t)=>(0,w.jsx)(U,{"data-yafm-menu":!0,onPointerEnter:d,onPointerLeave:()=>f(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:g(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var U=e.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${d}
    ${f}
    transform-origin: top left;
`,ve=e.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,ye=e.button`
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    min-width: 48px;
    padding: 5px 4px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: ${({$danger:e})=>e?`#fca5a5`:`var(--text-secondary)`};
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover:not(:disabled) {
        background: var(--bg-card-hover);
        color: ${({$danger:e})=>e?`#fecaca`:`var(--text-primary)`};
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }
`,be=e.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,xe=e.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Se=e.button`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 7px 10px 7px ${({$depth:e=0})=>10+e*14}px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: ${({$danger:e})=>e?`#fca5a5`:`var(--text-secondary)`};
    font: inherit;
    font-size: 13px;
    text-align: left;
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    &:hover:not(:disabled) {
        background: var(--bg-card-hover);
        color: ${({$danger:e})=>e?`#fecaca`:`var(--text-primary)`};
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,Ce=e.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,we=e.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Te=e.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,W=e.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,Ee=e.div`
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
`,De=e.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    /* The rounded corners clip the scrolling grid inside, which would square them off again. */
    overflow: hidden;
    ${u}
    margin: 6px 10px 8px;
`,Oe=e.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 6px 12px 0;
    margin-bottom: 5px;
    flex-shrink: 0;
    ${H}
`,ke=e.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,Ae=e.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,je=e.section`
    & + & {
        margin-top: 22px;
    }
`,Me=e.h3`
    ${H}
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    /* A section heading over a grid is one step louder than the caption over a strip. */
    font-size: 11px;
`,Ne=e.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Pe=e.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,Fe=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,Ie=e.div`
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
`,Le=e.div`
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
`,Re=e.span`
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
`,ze=e.div`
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
`,Be=e.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ve=e.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`;function He(e){return Math.max(24,Math.min(e-56,160))}var Ue=e.button`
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
`,We=e.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,Ge=e.div`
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
`,Ke=e.button`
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
`,G=new Map,K=new Set,q=0;function J(){q+=1;for(let e of K)e()}function qe(e,t){t?G.set(e,t):G.delete(e),J()}function Je(e){return G.has(e)}function Y(e,t,n){G.get(e)?.(t,n)}function X(e){return K.add(e),()=>K.delete(e)}function Z(){return q}function Ye(e){return(0,S.useSyncExternalStore)(X,Z,Z),{available:Je(e),open:(t,n)=>Y(e,t,n)}}function Q(e){return[...G.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function Xe(e){return(0,S.useSyncExternalStore)(X,Z,Z),{available:Q(e).length>0,open:(t,n)=>{let r=Q(e).at(-1);r&&Y(r,t,n)}}}var $=T.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.isDirectory&&E(t.name)===e})),Ze=[{id:`folders`,label:`folders`,match:e=>e.isDirectory},...$.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function Qe(e,t,n){let r=t.map(e=>({id:e.id,label:e.label,items:[]}));for(let i of e){let e=n(i),a=t.findIndex(t=>t.match(e));a>=0&&r[a].items.push(i)}return r.filter(e=>e.items.length>0)}function $e({axis:e,inverted:t=!1,min:n,max:r,value:i,onChange:a,onCommit:o}){let s=(0,S.useRef)(null),c=t=>{s.current={start:e===`x`?t.clientX:t.clientY,value:i,reached:i},t.currentTarget.setPointerCapture(t.pointerId)},l=i=>{let o=s.current;if(!o)return;let c=(e===`x`?i.clientX:i.clientY)-o.start,l=Math.min(r,Math.max(n,o.value+(t?-c:c)));o.reached=l,a(l)},u=(e,t)=>{let n=s.current;n&&(s.current=null,e.currentTarget.releasePointerCapture(e.pointerId),t&&n.reached!==n.value&&o?.(n.reached))};return{onPointerDown:c,onPointerMove:l,onPointerUp:e=>u(e,!0),onPointerCancel:e=>u(e,!1)}}export{me as A,ie as B,Re as C,Fe as D,Be as E,H as F,re as G,se as H,N as I,te as J,m as K,M as L,B as M,P as N,He as O,L as P,de as R,ze as S,Ve as T,ue as U,le as V,ce as W,g as Y,Ee as _,qe as a,Oe as b,We as c,Me as d,Pe as f,Ke as g,Ue as h,Qe as i,ge as j,_e as k,Ae as l,Ge as m,Ze as n,Ye as o,je as p,h as q,$ as r,Xe as s,$e as t,Ne as u,De as v,Le as w,Ie as x,ke as y,oe as z};