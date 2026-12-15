import{D as e,O as t,gn as n,ln as r,s as i,un as a,vn as o,xn as s}from"./panel-C2XFgkgh.js";import{H as c}from"./scrollbars-TS7cogIQ.js";import{l}from"./atoms-bhPFQihN.js";var u=s(o(),1),d=c(),f=a();function p({value:n,options:i,onChange:a,disabled:o,width:s,icon:c,tooltip:p,zIndex:x=3200}){let S=r(),[C,w]=(0,u.useState)(null),T=(0,u.useRef)(null),E=(0,u.useRef)(null),[D,O]=(0,u.useState)(null),k=i.find(e=>e.value===n)??i[0];return(0,u.useLayoutEffect)(()=>{let e=E.current;C&&e&&O(Math.max(8,Math.min(C.left,window.innerWidth-e.offsetWidth-8)))},[C]),l(T,()=>w(null),{enabled:C!==null,escape:!0,keep:[`[data-select-menu]`],resize:!0,scroll:!0,capture:!0}),(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(m,{$icon:c!==void 0,"aria-expanded":C!==null,"aria-haspopup":`listbox`,disabled:o,onClick:()=>{if(C){w(null);return}let e=T.current?.getBoundingClientRect();if(!e)return;let t=i.length*31+10,n=e.bottom+4+t>window.innerHeight;O(null),w({left:e.left,width:e.width,top:n?void 0:e.bottom+4,bottom:n?window.innerHeight-e.top+4:void 0})},ref:T,style:s&&!c?{width:s}:void 0,title:p??k?.title,type:`button`,children:[c===void 0?(0,f.jsx)(h,{children:k?.label??``}):(0,f.jsx)(g,{children:c}),c===void 0&&(0,f.jsx)(_,{children:(0,f.jsx)(t,{size:11})})]}),C&&(0,d.createPortal)((0,f.jsx)(v,{"aria-label":S(`options`),"data-select-menu":`true`,$menuZIndex:x,ref:E,role:`listbox`,style:{bottom:C.bottom,left:D??C.left,minWidth:C.width,top:C.top},children:i.map(t=>(0,f.jsxs)(y,{$active:t.value===n,"aria-selected":t.value===n,onClick:()=>{a(t.value),w(null)},role:`option`,title:t.title,type:`button`,children:[(0,f.jsx)(b,{children:t.label}),t.value===n&&(0,f.jsx)(e,{size:11})]},t.value))}),document.body)]})}var m=n.button`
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
    ${i}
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
`,x=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],S=`yafm.reset-column-widths`;export{x as n,p as r,S as t};