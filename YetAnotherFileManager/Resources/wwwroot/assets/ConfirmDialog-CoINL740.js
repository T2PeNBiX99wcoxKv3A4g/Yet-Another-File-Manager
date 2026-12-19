import{Sn as e,_n as t,ln as n,un as r,yn as i}from"./panel-Co6G2Po3.js";import{rt as a}from"./scrollbars-D7lLcZHm.js";import{n as o,s}from"./buttons-DLuGu8S5.js";import{i as c,n as l,r as u,t as d}from"./dialog-BH-0RR8g.js";var f=a(),p=e(i(),1);function m({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,p.useRef)(e);a.current=e;let o=(0,p.useRef)(t);o.current=t;let s=t!==void 0;(0,p.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var h=r();function g({open:e,title:t,message:r,confirmLabel:i,danger:a=!1,onConfirm:l,onCancel:g}){let y=n(),b=(0,p.useRef)(null);if(m({onCancel:g,initialFocus:b,open:e}),!e)return null;let x=a?o:s;return(0,f.createPortal)((0,h.jsx)(u,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&g()},children:(0,h.jsxs)(_,{role:`alertdialog`,"aria-modal":`true`,children:[(0,h.jsx)(c,{children:t}),(0,h.jsx)(v,{children:r}),(0,h.jsxs)(d,{children:[(0,h.jsx)(s,{onClick:g,type:`button`,children:y(`cancel`)}),(0,h.jsx)(x,{onClick:l,ref:b,type:`button`,children:i})]})]})}),document.body)}var _=t(l)`
    width: min(420px, 100%);
`,v=t.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;export{m as n,g as t};