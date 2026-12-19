import{Cn as e,F as t,On as n,P as r,Tn as i,gn as a,hn as o,m as s,wn as c}from"./buttons-BdGfPVuI.js";import{rt as l}from"./scrollbars-CzGyfq-P.js";import{l as u}from"./atoms-CCyGdX2b.js";var d=(e,t,n)=>n<=t?0:Math.min(100,Math.max(0,(e-t)/(n-t)*100)),f=e.input`
    width: 100%;
    height: 14px;
    margin: 0;
    background: transparent;
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;

    &::-webkit-slider-runnable-track {
        height: 4px;
        border-radius: 999px;
        background: linear-gradient(
            to right,
            var(--accent-primary) 0%,
            var(--accent-primary) ${({$fill:e})=>e}%,
            rgba(var(--accent-rgb), 0.26) ${({$fill:e})=>e}%,
            rgba(var(--accent-rgb), 0.26) 100%
        );
    }

    // Firefox has no gradient on its track, so the filled part is its own pseudo-element; without
    // these two the page showed a bare thumb with no track at all.
    &::-moz-range-track {
        height: 4px;
        border-radius: 999px;
        background: rgba(var(--accent-rgb), 0.26);
    }

    &::-moz-range-progress {
        height: 4px;
        border-radius: 999px;
        background: var(--accent-primary);
    }

    &::-webkit-slider-thumb {
        appearance: none;
        -webkit-appearance: none;
        width: 12px;
        height: 12px;
        margin-top: -4px;
        border: 0;
        border-radius: 50%;
        background: var(--accent-primary);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.18), 0 1px 3px rgba(2, 6, 23, 0.5);
        transition: box-shadow 130ms ease;
    }

    &::-moz-range-thumb {
        width: 12px;
        height: 12px;
        border: 0;
        border-radius: 50%;
        background: var(--accent-primary);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.18), 0 1px 3px rgba(2, 6, 23, 0.5);
        transition: box-shadow 130ms ease;
    }

    &:hover::-webkit-slider-thumb {
        box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.24), 0 1px 3px rgba(2, 6, 23, 0.5);
    }

    &:hover::-moz-range-thumb {
        box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.24), 0 1px 3px rgba(2, 6, 23, 0.5);
    }

    &:focus-visible {
        outline: none;

        &::-webkit-slider-thumb {
            box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.32);
        }

        &::-moz-range-thumb {
            box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.32);
        }
    }
`,p=c`
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    outline: none;

    &:focus {
        border-color: var(--border-color-focus);
    }
`,m=e.input`
    ${p}

    &:focus {
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`,h=e.input`
    ${p}
`,g=e.span`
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
`,_=e.button`
    display: grid;
    place-items: center;
    width: ${({$size:e})=>e??22}px;
    height: ${({$size:e})=>e??22}px;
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
`,v=n(i(),1),y=l(),b=a();function x({value:e,options:n,onChange:i,disabled:a,width:s,icon:c,tooltip:l,zIndex:d=3200}){let f=o(),[p,m]=(0,v.useState)(null),h=(0,v.useRef)(null),g=(0,v.useRef)(null),[_,x]=(0,v.useState)(null),k=n.find(t=>t.value===e)??n[0];return(0,v.useLayoutEffect)(()=>{let e=g.current;p&&e&&x(Math.max(8,Math.min(p.left,window.innerWidth-e.offsetWidth-8)))},[p]),u(h,()=>m(null),{enabled:p!==null,escape:!0,keep:[`[data-select-menu]`],resize:!0,scroll:!0,capture:!0}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(S,{$icon:c!==void 0,"aria-expanded":p!==null,"aria-haspopup":`listbox`,disabled:a,onClick:()=>{if(p){m(null);return}let e=h.current?.getBoundingClientRect();if(!e)return;let t=n.length*31+10,r=e.bottom+4+t>window.innerHeight;x(null),m({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:h,style:s&&!c?{width:s}:void 0,title:l??k?.title,type:`button`,children:[c===void 0?(0,b.jsx)(C,{children:k?.label??``}):(0,b.jsx)(w,{children:c}),c===void 0&&(0,b.jsx)(T,{children:(0,b.jsx)(t,{size:11})})]}),p&&(0,y.createPortal)((0,b.jsx)(E,{"aria-label":f(`options`),"data-select-menu":`true`,$menuZIndex:d,ref:g,role:`listbox`,style:{bottom:p.bottom,left:_??p.left,minWidth:p.width,top:p.top},children:n.map(t=>(0,b.jsxs)(D,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{i(t.value),m(null)},role:`option`,title:t.title,type:`button`,children:[(0,b.jsx)(O,{children:t.label}),t.value===e&&(0,b.jsx)(r,{size:11})]},t.value))}),document.body)]})}var S=e.button`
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
`,C=e.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,w=e.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,T=e.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,E=e.div`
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
    ${s}
`,D=e.button`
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
`,O=e.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{h as a,g as i,_ as n,f as o,m as r,d as s,x as t};