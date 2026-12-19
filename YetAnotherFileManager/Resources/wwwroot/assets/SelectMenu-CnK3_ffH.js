import{O as e,Sn as t,_n as n,k as r,ln as i,s as a,un as o,yn as s}from"./panel-Co6G2Po3.js";import{rt as c}from"./scrollbars-DhRzuMpc.js";var l=c(),u=t(s(),1);function d(e,t,{enabled:n=!0,keep:r=[],escape:i=!1,scroll:a=!1,resize:o=!1,capture:s=!1}={}){let c=(0,u.useRef)(t);(0,u.useEffect)(()=>{c.current=t},[t]);let l=r.join(` `);(0,u.useEffect)(()=>{if(!n)return;let t=t=>{if(!(t instanceof Node)||e?.current?.contains(t))return!1;let n=t instanceof Element?t:t.parentElement;return!l.split(` `).some(e=>e.length>0&&n?.closest(e))},r=()=>c.current(),u=e=>{t(e.target)&&r()},d=e=>{e.key===`Escape`&&r()},f=e=>{t(e.target)&&r()};return window.addEventListener(`pointerdown`,u,s),window.addEventListener(`blur`,r),i&&window.addEventListener(`keydown`,d,s),a&&window.addEventListener(`scroll`,f,!0),o&&window.addEventListener(`resize`,r),()=>{window.removeEventListener(`pointerdown`,u,s),window.removeEventListener(`blur`,r),window.removeEventListener(`keydown`,d,s),window.removeEventListener(`scroll`,f,!0),window.removeEventListener(`resize`,r)}},[n,l,i,a,o,s,e])}var f=o();function p({value:t,options:n,onChange:a,disabled:o,width:s,icon:c,tooltip:p,zIndex:x=3200}){let S=i(),[C,w]=(0,u.useState)(null),T=(0,u.useRef)(null),E=(0,u.useRef)(null),[D,O]=(0,u.useState)(null),k=n.find(e=>e.value===t)??n[0];return(0,u.useLayoutEffect)(()=>{let e=E.current;C&&e&&O(Math.max(8,Math.min(C.left,window.innerWidth-e.offsetWidth-8)))},[C]),d(T,()=>w(null),{enabled:C!==null,escape:!0,keep:[`[data-select-menu]`],resize:!0,scroll:!0,capture:!0}),(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(m,{$icon:c!==void 0,"aria-expanded":C!==null,"aria-haspopup":`listbox`,disabled:o,onClick:()=>{if(C){w(null);return}let e=T.current?.getBoundingClientRect();if(!e)return;let t=n.length*31+10,r=e.bottom+4+t>window.innerHeight;O(null),w({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:T,style:s&&!c?{width:s}:void 0,title:p??k?.title,type:`button`,children:[c===void 0?(0,f.jsx)(h,{children:k?.label??``}):(0,f.jsx)(g,{children:c}),c===void 0&&(0,f.jsx)(_,{children:(0,f.jsx)(r,{size:11})})]}),C&&(0,l.createPortal)((0,f.jsx)(v,{"aria-label":S(`options`),"data-select-menu":`true`,$menuZIndex:x,ref:E,role:`listbox`,style:{bottom:C.bottom,left:D??C.left,minWidth:C.width,top:C.top},children:n.map(n=>(0,f.jsxs)(y,{$active:n.value===t,"aria-selected":n.value===t,onClick:()=>{a(n.value),w(null)},role:`option`,title:n.title,type:`button`,children:[(0,f.jsx)(b,{children:n.label}),n.value===t&&(0,f.jsx)(e,{size:11})]},n.value))}),document.body)]})}var m=n.button`
    display: inline-flex;
    align-items: center;
    justify-content: ${({$icon:e})=>e?`center`:`space-between`};
    gap: 10px;
    min-width: ${({$icon:e})=>e?`34px`:`120px`};
    width: ${({$icon:e})=>e?`34px`:void 0};
    height: 32px;
    padding: ${({$icon:e})=>e?`0`:`0 9px 0 10px`};
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: ${({$icon:e})=>e?`transparent`:`var(--bg-input)`};
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease, transform 130ms ease;

    &:hover {
        border-color: ${({$icon:e})=>`var(--border-color-hover)`};
        background: ${({$icon:e})=>e?`rgba(var(--accent-rgb), 0.10)`:`var(--bg-input)`};
        color: var(--text-primary);
        transform: ${({$icon:e})=>e?`translateY(-1px)`:`none`};
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }

    &:disabled {
        opacity: 0.55;
        cursor: default;
    }
`,h=n.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,g=n.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,_=n.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,v=n.div`
    position: fixed;
    z-index: ${({$menuZIndex:e})=>e};
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-width: min(520px, 90vw);
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${a}
`,y=n.button`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 7px 9px;
    border: 0;
    border-radius: var(--radius-sm);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11px;
    text-align: left;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.12);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: -2px;
    }
`,b=n.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{d as n,p as t};