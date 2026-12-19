import{O as e,Sn as t,_n as n,k as r,r as i,s as a,un as o,yn as s}from"./panel-Co6G2Po3.js";import{E as c,rt as l}from"./scrollbars-DhRzuMpc.js";import{n as u}from"./SelectMenu-CnK3_ffH.js";import{a as d}from"./atoms-1N6FtGkf.js";var f=t(s(),1),p=l(),m=o(),h=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`model`,label:`models`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],g={image:new Set(`.jpg,.jpeg,.png,.gif,.webp,.bmp,.avif,.heic,.heif,.tif,.tiff,.svg,.svgz,.ico,.cur,.tga,.dds,.hdr,.exr,.pcx,.dib,.jxl,.jpe,.jfif,.apng,.qoi,.pnm,.pbm,.pgm,.ppm,.pam,.ff`.split(`,`)),video:new Set(`.mp4,.m4v,.mov,.wmv,.avi,.mkv,.webm,.mpg,.mpeg,.3gp,.3g2,.ts,.m2ts,.mts,.flv,.ogv,.asf,.vob,.rm,.rmvb,.f4v,.mxf,.nut,.dv,.m1v,.m2v,.mpv,.divx,.xvid`.split(`,`)),model:new Set([`.stl`,`.obj`,`.ply`,`.gltf`,`.glb`,`.3mf`,`.fbx`,`.dae`,`.3ds`,`.off`,`.amf`,`.vrm`,`.usdz`,`.blend`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function _(e){let t=c(e);for(let{kind:e}of h)if(g[e].has(t))return e;return null}function v(e){return _(e)!==null}async function y(e){await navigator.clipboard.writeText(e).catch(()=>void 0)}function b({x:t,y:n,items:i,quick:a=[],onClose:o}){let[s,c]=(0,f.useState)([]),l=(0,f.useRef)(void 0);if(u(null,o,{escape:!0,keep:[`[data-yafm-menu]`],resize:!0,scroll:!0,capture:!0}),(0,f.useEffect)(()=>()=>window.clearTimeout(l.current),[]),i.length===0&&a.length===0)return null;let h=Math.max(8,Math.min(t,window.innerWidth-280)),g=Math.max(8,Math.min(n,window.innerHeight-(i.length*32+76))),_=()=>window.clearTimeout(l.current),v=e=>{_(),l.current=window.setTimeout(()=>c(t=>t.slice(0,e)),180)},y=(e,t,n)=>{_();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),o=Math.max(8,Math.min(r.top,window.innerHeight-a-8));c(e=>[...e.slice(0,n),{items:t,left:i,top:o}])},b=e=>{o(),e.onSelect()},j=(t,n)=>{let i=[],a;return t.forEach((t,o)=>{t.group&&t.group!==a&&(i.length>0&&i.push((0,m.jsx)(A,{},`group-rule-${o}`)),i.push((0,m.jsx)(k,{children:t.group},`group-${o}`)),a=t.group),t.separatorBefore&&i.length>0&&i.push((0,m.jsx)(A,{},`rule-${o}`));let s=(t.children?.length??0)>0;i.push((0,m.jsxs)(E,{$danger:t.danger,$depth:t.depth,"data-shortcut":t.shortcut,disabled:t.disabled,onClick:e=>{s?y(e,t.children,n):b(t)},onPointerEnter:s?e=>y(e,t.children,n):void 0,onPointerLeave:s?()=>v(n):void 0,role:`menuitem`,title:t.tooltip??t.label,type:`button`,children:[(0,m.jsx)(D,{children:t.loading?(0,m.jsx)(d,{duration:700,head:`var(--accent-primary)`,size:10,track:`var(--border-color-hover)`,width:1}):t.icon}),(0,m.jsx)(O,{children:t.label}),s?(0,m.jsx)(r,{size:12}):t.checked&&(0,m.jsx)(e,{size:12})]},`${t.label}-${o}`))}),i};return(0,p.createPortal)((0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(x,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>v(0),role:`menu`,style:{left:h,top:g,maxHeight:Math.max(160,window.innerHeight-g-8)},children:[a.length>0&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(S,{children:a.map((e,t)=>(0,m.jsxs)(C,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>b(e),title:e.label,type:`button`,children:[(0,m.jsx)(w,{children:e.icon}),(0,m.jsx)(T,{children:e.label})]},`${e.label}-${t}`))}),(0,m.jsx)(A,{})]}),j(i,0)]}),s.map((e,t)=>(0,m.jsx)(x,{"data-yafm-menu":!0,onPointerEnter:_,onPointerLeave:()=>v(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:j(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var x=n.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${i}
    ${a}
    transform-origin: top left;
`,S=n.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,C=n.button`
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
`,w=n.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,T=n.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,E=n.button`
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
`,D=n.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,O=n.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,k=n.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,A=n.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`,j=new Map,M=new Set,N=0;function P(){N+=1;for(let e of M)e()}function F(e,t){t?j.set(e,t):j.delete(e),P()}function I(e){return j.has(e)}function L(e,t,n){j.get(e)?.(t,n)}function R(e){return M.add(e),()=>M.delete(e)}function z(){return N}function B(e){return(0,f.useSyncExternalStore)(R,z,z),{available:I(e),open:(t,n)=>L(e,t,n)}}function V(e){return[...j.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function H(e){return(0,f.useSyncExternalStore)(R,z,z),{available:V(e).length>0,open:(t,n)=>{let r=V(e).at(-1);r&&L(r,t,n)}}}var U=h.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.isDirectory&&_(t.name)===e})),W=[{id:`folders`,label:`folders`,match:e=>e.isDirectory},...U.filter(e=>e.id===`image`||e.id===`video`||e.id===`model`),{id:`files`,label:`other_files`,match:()=>!0}];function G(e,t,n){let r=t.map(e=>({id:e.id,label:e.label,items:[]}));for(let i of e){let e=n(i),a=t.findIndex(t=>t.match(e));a>=0&&r[a].items.push(i)}return r.filter(e=>e.items.length>0)}export{B as a,y as c,F as i,v as l,U as n,H as o,G as r,b as s,W as t,_ as u};