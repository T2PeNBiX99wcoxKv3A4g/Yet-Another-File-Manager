import{At as e,Cn as t,H as n,On as r,Tn as i,gn as a,hn as o,m as s}from"./buttons-BdGfPVuI.js";import{_ as c,rt as l}from"./scrollbars-CzGyfq-P.js";import{A as u,T as d}from"./share-pLVjK0LR.js";var f=r(i(),1),p=l(),m=a();function h({value:t,onPick:r,onClose:i,allowDefault:a=!0}){let s=o(),l=(0,f.useRef)(null),h=(0,f.useRef)(null),[v,y]=(0,f.useState)(null);return(0,f.useLayoutEffect)(()=>{let e=l.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();y({top:t.bottom+6,left:t.left})},[]),(0,f.useLayoutEffect)(()=>{if(!v||!h.current)return;let e=h.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,v.top-e.height-12):v.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):v.left;(t!==v.top||n!==v.left)&&y({top:t,left:n})},[v]),(0,f.useEffect)(()=>{if(!i)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||i()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,i),window.addEventListener(`resize`,i),document.addEventListener(`scroll`,i,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,i),window.removeEventListener(`resize`,i),document.removeEventListener(`scroll`,i,!0)}},[i]),(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`span`,{ref:l,style:{display:`none`}}),v&&(0,p.createPortal)((0,m.jsxs)(g,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:h,style:{position:`fixed`,top:v.top,left:v.left},children:[Object.keys(d).map(e=>(0,m.jsx)(_,{$active:t===e,onClick:()=>r(e),title:e,type:`button`,children:d[e](16)},e)),(0,m.jsx)(_,{onClick:async()=>{let e=await u(c);e&&r(`file:${e}`)},title:s(`choose_an_image`),type:`button`,children:(0,m.jsx)(e,{size:13})}),a&&(0,m.jsx)(_,{$active:!t,onClick:()=>r(null),title:s(`default`),type:`button`,children:(0,m.jsx)(n,{size:12})})]}),document.body)]})}var g=t.div`
    position: absolute;
    z-index: 3600;
    top: calc(100% + 6px);
    left: 0;
    display: grid;
    grid-template-columns: repeat(6, 24px);
    gap: 4px;
    width: max-content;
    max-height: 236px;
    overflow-y: auto;
    padding: 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-float);
    ${s}
    transform-origin: top left;
`,_=t.button`
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    padding: 0;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`transparent`};
    border-radius: 5px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.24)`:`transparent`};
    color: var(--text-secondary);
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`;export{h as t};