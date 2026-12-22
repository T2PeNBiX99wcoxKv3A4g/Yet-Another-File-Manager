import{I as e,Jt as t,O as n,Sn as r,_n as i,ht as a,ln as o,pn as s,r as c,u as l,un as u,yn as d}from"./panel-Co6G2Po3.js";import{t as f}from"./PathIcon-CG-x6GyA.js";import{t as p}from"./atoms-1N6FtGkf.js";import{H as m,U as h}from"./scrollbars-CataHMk5.js";var g=r(d(),1),_=u(),v=`application/x-yafm-paths`,y=`yafm.path-drag-end`,b=[v,`text/uri-list`,`text/plain`,`files`];function x(e){return e?(e.files?.length??0)>0?!0:e.types?.some(e=>b.includes(e.toLowerCase()))??!1:!1}function S(e){if(!e)return[];let t=[];for(let n of e.matchAll(/href\s*=\s*(["'])(.*?)\1/gi)){let e=E(C(n[2]));e!==null&&!t.includes(e)&&t.push(e)}return t}function C(e){return e.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi,(e,t)=>{let n=t.toLowerCase();return n===`amp`?`&`:n===`lt`?`<`:n===`gt`?`>`:n===`quot`?`"`:n===`apos`?`'`:n.startsWith(`#x`)?String.fromCodePoint(Number.parseInt(n.slice(2),16)):n.startsWith(`#`)?String.fromCodePoint(Number.parseInt(n.slice(1),10)):e})}function w(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(v);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(E).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}let i=S(t.getData(`text/html`));if(i.length>0)return{paths:i,move:!0};let a=[...t.files??[]].map(e=>e.path).filter(e=>typeof e==`string`&&e.length>0);if(a.length>0)return{paths:a,move:!0};let o=t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim());return{paths:o.filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!o.includes(`#yafm:copy`)}}var T=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function E(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return T?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function D(e){let t=h(e)===`\\`,n=t?e.replace(/\\/g,`/`):e,r=n.split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`);return/^[a-zA-Z]:/.test(n)?`file:///${r}`:t&&n.startsWith(`//`)?`file:${r}`:`file:///${r.replace(/^\/+/,``)}`}function O(e,t,n=!0){e.dataTransfer.setData(v,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`text/uri-list`,t.map(D).join(`\r
`))}function k(e,t,n=!0,r){if(!T){O(e,t,n);return}e.dataTransfer.setData(v,JSON.stringify({paths:t,move:n})),e.preventDefault();let i=r?.getBoundingClientRect(),a=Math.max(1,window.devicePixelRatio||1),o=i&&i.width>0&&i.height>0?{width:Math.max(1,Math.round(i.width*a)),height:Math.max(1,Math.round(i.height*a)),offsetX:Math.max(0,Math.round(((e.clientX??i.left)-i.left)*a)),offsetY:Math.max(0,Math.round(((e.clientY??i.top)-i.top)*a))}:void 0;s.request(`fs.drag.start`,{paths:[...t],move:n,dragImage:o},6e5).catch(()=>void 0).finally(()=>window.dispatchEvent(new Event(y)))}function A({items:r,clipboardItems:i,clipboardMove:s,currentDirectory:c,onAdd:l,onRemove:u,onClear:d,onClose:h,onCopyToClipboard:v,onTransfer:y,onDragActive:b}){let S=o(),C=t(),[T,E]=(0,g.useState)(()=>new Set),D=(0,g.useRef)(!1),O=(0,g.useMemo)(()=>r.filter(e=>T.has(e.path)),[r,T]),A=(0,g.useMemo)(()=>i.filter(e=>T.has(e.path)),[i,T]),q=(0,g.useRef)(null);(0,g.useEffect)(()=>{let e=e=>{let t=e.dataTransfer;t&&(e.preventDefault(),t.dropEffect=x(t)?`copy`:`none`,D.current||(D.current=!0,b?.()))},t=()=>{D.current=!1},n=e=>{if(t(),!e.dataTransfer)return;e.preventDefault();let{paths:n}=w(e);n.length>0&&l(n)};return window.addEventListener(`dragenter`,e,!0),window.addEventListener(`dragover`,e,!0),window.addEventListener(`drop`,n,!0),window.addEventListener(`dragend`,t,!0),()=>{window.removeEventListener(`dragenter`,e,!0),window.removeEventListener(`dragover`,e,!0),window.removeEventListener(`drop`,n,!0),window.removeEventListener(`dragend`,t,!0)}},[l,b]),(0,g.useEffect)(()=>{E(e=>{let t=new Set([...r,...i].map(e=>e.path)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[r,i]);let J=new Set([...r,...i].map(e=>e.path)),Y=J.size>0&&[...J].every(e=>T.has(e)),X=J.size,Z=e=>{E(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},Q=()=>{E(Y?new Set:J)},te=()=>{let e=O.map(e=>e.path);e.length!==0&&(u(e),E(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ne=()=>{let e=O.map(e=>e.path);e.length!==0&&v(e)},re=()=>{let e=new Map;for(let t of O)e.set(t.path,!0);for(let t of A)e.has(t.path)||e.set(t.path,s);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&y(t,c,!0),n.length>0&&y(n,c,!1),E(new Set)},$=(e,t)=>{let r=T.has(e.path);return(0,_.jsxs)(B,{$checked:r,draggable:!0,onClick:()=>Z(e.path),onDragStart:n=>{k(n,r&&T.size>0?[...new Set([...O,...A].map(e=>e.path))]:[e.path],t,n.currentTarget)},title:e.path,children:[(0,_.jsx)(V,{$checked:r,onClick:t=>{t.stopPropagation(),Z(e.path)},type:`button`,children:r&&(0,_.jsx)(n,{size:8})}),(0,_.jsx)(f,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,_.jsxs)(H,{children:[(0,_.jsx)(U,{children:e.name}),(0,_.jsx)(W,{children:m(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)};return(0,_.jsxs)(j,{"data-tray":`true`,ref:q,children:[(0,_.jsxs)(M,{onMouseDown:C.onMouseDown,children:[(0,_.jsxs)(N,{children:[(0,_.jsx)(a,{size:12}),S(`tray`),(0,_.jsx)(p,{filled:!0,padding:`0 5px`,tone:`count`,children:X})]}),(0,_.jsxs)(P,{onMouseDown:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,_.jsx)(F,{onClick:Q,title:S(Y?`select_none`:`select_all`),type:`button`,children:S(Y?`none`:`all`)}),(0,_.jsx)(F,{onClick:d,title:S(`remove_everything_from_the_tray`),type:`button`,children:S(`clear`)}),(0,_.jsx)(ee,{onClick:h,title:S(`hide_the_tray`),type:`button`,children:(0,_.jsx)(e,{size:10})})]})]}),(0,_.jsxs)(I,{children:[(0,_.jsxs)(R,{children:[S(`in_this_app`),(0,_.jsx)(p,{filled:!0,padding:`0 5px`,tone:`count`,children:r.length})]}),r.length===0&&(0,_.jsx)(L,{children:S(`drag_files_or_folders_here`)}),r.map(e=>$(e,!0)),i.length>0&&(0,_.jsxs)(_.Fragment,{children:[(0,_.jsxs)(R,{$clipboard:!0,children:[S(`clipboard`),(0,_.jsx)(p,{filled:!0,padding:`0 5px`,tone:`count`,children:i.length}),s&&(0,_.jsx)(z,{children:S(`cut`)})]}),i.map(e=>$(e,s))]})]}),(0,_.jsxs)(G,{children:[(0,_.jsx)(K,{$plain:!0,disabled:O.length===0,onClick:ne,title:S(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:S(`to_clipboard`)}),(0,_.jsx)(K,{disabled:T.size===0||!c,onClick:re,type:`button`,children:S(`move_here`)}),(0,_.jsx)(K,{$danger:!0,disabled:O.length===0,onClick:te,type:`button`,children:S(`remove`)})]})]})}var j=i.div`
    position: relative;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${c}
    ${l}
    overflow: hidden;
    user-select: none;
    -webkit-user-select: none;
`,M=i.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 9px 10px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
    cursor: grab;

    &:active {
        cursor: grabbing;
    }
`,N=i.span`
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,P=i.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,F=i.button`
    padding: 3px 7px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 9px;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,ee=i.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`,I=i.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,L=i.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,R=i.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: ${({$clipboard:e})=>e?`8px 6px 3px`:`3px 6px`};
    margin-top: ${({$clipboard:e})=>e?`4px`:`0`};
    border-top: ${({$clipboard:e})=>e?`1px solid var(--border-color)`:`0`};
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,z=i.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,B=i.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 5px 6px;
    border: 1px solid ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.4)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.1)`:`transparent`};
    cursor: grab;
    transition: background 120ms ease, border-color 120ms ease, transform 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.07);
        transform: translateX(1px);
    }

    &:active {
        cursor: grabbing;
    }
`,V=i.button`
    display: grid;
    place-items: center;
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid ${({$checked:e})=>e?`var(--border-color-focus)`:`var(--border-color-hover)`};
    border-radius: 4px;
    background: ${({$checked:e})=>e?`var(--accent-primary)`:`transparent`};
    color: #fff;
    cursor: pointer;
    transition: border-color 120ms ease, background 120ms ease;
`,H=i.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,U=i.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,W=i.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,G=i.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,K=i.button`
    flex: 1 1 30%;
    min-width: 78px;
    padding: 5px 6px;
    border: 1px solid ${({$danger:e,$plain:t})=>e?`rgba(248, 113, 113, 0.35)`:t?`var(--border-color)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$danger:e,$plain:t})=>e||t?`transparent`:`var(--accent-gradient)`};
    color: ${({$danger:e,$plain:t})=>e?`#fca5a5`:t?`var(--text-secondary)`:`#fff`};
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease, filter 130ms ease;

    &:hover:not(:disabled) {
        border-color: ${({$danger:e,$plain:t})=>e?`rgba(248, 113, 113, 0.6)`:t?`var(--border-color-hover)`:`transparent`};
        background: ${({$danger:e,$plain:t})=>e?`rgba(248, 113, 113, 0.14)`:t?`rgba(var(--accent-rgb), 0.10)`:`var(--accent-gradient)`};
        color: ${({$danger:e,$plain:t})=>e?`#fecaca`:t?`var(--text-primary)`:`#fff`};
        filter: ${({$danger:e,$plain:t})=>e||t?`none`:`brightness(1.08)`};
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`;export{k as a,w as i,y as n,x as r,A as t};