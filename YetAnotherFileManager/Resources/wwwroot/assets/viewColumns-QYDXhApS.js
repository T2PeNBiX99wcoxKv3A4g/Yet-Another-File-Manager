import{D as e,O as t,cn as n,gn as r,ln as i,s as a,vn as o,xn as s}from"./panel-CZBHuY-S.js";import{K as c,c as l}from"./theme-ChXVtuU5.js";import{l as u}from"./atoms-C-ZZItiW.js";var d=s(o(),1),f=c(),p=i();function m({value:r,options:i,onChange:a,disabled:o,width:s,icon:c,tooltip:l,zIndex:m=3200}){let S=n(),[C,w]=(0,d.useState)(null),T=(0,d.useRef)(null),E=(0,d.useRef)(null),[D,O]=(0,d.useState)(null),k=i.find(e=>e.value===r)??i[0];return(0,d.useLayoutEffect)(()=>{let e=E.current;C&&e&&O(Math.max(8,Math.min(C.left,window.innerWidth-e.offsetWidth-8)))},[C]),u(T,()=>w(null),{enabled:C!==null,escape:!0,keep:[`[data-select-menu]`],resize:!0,scroll:!0,capture:!0}),(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)(h,{$icon:c!==void 0,"aria-expanded":C!==null,"aria-haspopup":`listbox`,disabled:o,onClick:()=>{if(C){w(null);return}let e=T.current?.getBoundingClientRect();if(!e)return;let t=i.length*31+10,n=e.bottom+4+t>window.innerHeight;O(null),w({left:e.left,width:e.width,top:n?void 0:e.bottom+4,bottom:n?window.innerHeight-e.top+4:void 0})},ref:T,style:s&&!c?{width:s}:void 0,title:l??k?.title,type:`button`,children:[c===void 0?(0,p.jsx)(g,{children:k?.label??``}):(0,p.jsx)(_,{children:c}),c===void 0&&(0,p.jsx)(v,{children:(0,p.jsx)(t,{size:11})})]}),C&&(0,f.createPortal)((0,p.jsx)(y,{"aria-label":S(`options`),"data-select-menu":`true`,$menuZIndex:m,ref:E,role:`listbox`,style:{bottom:C.bottom,left:D??C.left,minWidth:C.width,top:C.top},children:i.map(t=>(0,p.jsxs)(b,{$active:t.value===r,"aria-selected":t.value===r,onClick:()=>{a(t.value),w(null)},role:`option`,title:t.title,type:`button`,children:[(0,p.jsx)(x,{children:t.label}),t.value===r&&(0,p.jsx)(e,{size:11})]},t.value))}),document.body)]})}var h=r.button`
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
`,g=r.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_=r.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,v=r.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,y=r.div`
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
`,b=r.button`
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
`,x=r.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,S=110,C=55,w=55,T=24,E=16,D=.5,O=2,k=`(prefers-reduced-motion: reduce)`,A=new Set([`auto`,`scroll`,`overlay`]),j=[`x`,`y`],M=(e,t)=>t===`y`?e.scrollTop:e.scrollLeft;function N(e,t,n){t===`y`?e.scrollTo({top:n,behavior:`instant`}):e.scrollTo({left:n,behavior:`instant`})}var P=(e,t)=>Math.max(0,t===`y`?e.scrollHeight-e.clientHeight:e.scrollWidth-e.clientWidth);function F(e,t,n,r){if(r===0)return!1;let i=n===`y`;if(!A.has(i?t.overflowY:t.overflowX))return!1;let a=i?e.clientHeight:e.clientWidth,o=i?e.scrollHeight:e.scrollWidth;return o<=a+1?!1:r>0?M(e,n)<o-a-1:M(e,n)>1}function I(e,t,n){for(let r=e;r!==null;r=r.parentElement){if(!(r instanceof HTMLElement)||r.scrollHeight<=r.clientHeight+1&&r.scrollWidth<=r.clientWidth+1)continue;let e=getComputedStyle(r),i=F(r,e,`y`,n),a=F(r,e,`x`,t);if(a||i)return{element:r,deltaX:a?t:0,deltaY:i?n:0}}return null}function L(e,t,n,r){if(r===WheelEvent.DOM_DELTA_LINE){let r=Number.parseFloat(getComputedStyle(e).lineHeight)||E;return{x:t*r,y:n*r}}return r===WheelEvent.DOM_DELTA_PAGE?{x:t*e.clientWidth,y:n*e.clientHeight}:{x:t,y:n}}function R(){let e=new Map,t=!1,n=!1,r=null,i=(t,n)=>{window.cancelAnimationFrame(n.frame),n.frame=0,e.delete(t)},a=()=>{for(let[t,n]of e)i(t,n)},o=(e,t,n,r)=>{let i=n===`y`?t.y:t.x;if(!i.moving)return!1;let a=M(e,n);if(Math.abs(a-i.written)>O)return i.target=a,i.written=a,i.moving=!1,!1;i.target=Math.min(Math.max(i.target,0),P(e,n));let o=i.target-a;return Math.abs(o)<D?(N(e,n,i.target),i.written=M(e,n),i.moving=!1,!1):(N(e,n,a+o*r),i.written=M(e,n),!0)},s=(e,t,n)=>{if(t.frame=0,!e.isConnected){i(e,t);return}let r=Math.max(1,n-t.at);t.at=n;let a=1-Math.exp(-r/t.tau),c=!1;for(let n of j)c=o(e,t,n,a)||c;c?t.frame=window.requestAnimationFrame(n=>s(e,t,n)):i(e,t)},c=t=>{let n={frame:0,at:performance.now(),tau:S,x:{target:t.scrollLeft,written:t.scrollLeft,moving:!1},y:{target:t.scrollTop,written:t.scrollTop,moving:!1}};return e.set(t,n),n},l=(e,t,n,r)=>{if(r===0)return;let i=n===`y`?t.y:t.x;i.moving||(i.moving=!0,i.target=M(e,n),i.written=i.target),i.target=Math.min(Math.max(i.target+r,0),P(e,n))},u=(t,n,i,a)=>{let o=L(t,n,i,a);if(o.x===0&&o.y===0)return;if(r?.matches===!0){o.x!==0&&N(t,`x`,M(t,`x`)+o.x),o.y!==0&&N(t,`y`,M(t,`y`)+o.y);return}let u=e.get(t)??c(t),d=Math.max(Math.abs(o.x),Math.abs(o.y));u.tau=a===WheelEvent.DOM_DELTA_PIXEL&&d<=T?C:S,l(t,u,`x`,o.x),l(t,u,`y`,o.y),u.frame===0&&(u.at=performance.now(),u.frame=window.requestAnimationFrame(e=>s(t,u,e)))},d=(t,n)=>{let a=Math.min(Math.max(n,0),P(t,`y`));if(r?.matches===!0){let n=e.get(t);n&&i(t,n),N(t,`y`,a);return}let o=e.get(t)??c(t);o.tau=w;let l=o.y;l.moving=!0,l.target=a,l.written=M(t,`y`),o.frame===0&&(o.at=performance.now(),o.frame=window.requestAnimationFrame(e=>s(t,o,e)))},f=t=>{if(t===void 0){a();return}let n=e.get(t);n&&i(t,n)},p=e=>{if(e.ctrlKey||e.defaultPrevented)return;let t=I(e.target instanceof Element?e.target:null,e.deltaX,e.deltaY);t!==null&&(e.preventDefault(),u(t.element,t.deltaX,t.deltaY,e.deltaMode))},m=()=>{t||=(window.addEventListener(`wheel`,p,{capture:!0,passive:!1}),!0)},h=()=>{t&&(window.removeEventListener(`wheel`,p,!0),t=!1,a())},g=()=>{r?.matches===!0?h():m()};return{install:()=>{n||(n=!0,r=window.matchMedia(k),r.addEventListener(`change`,g)),g()},by:u,to:d,cancel:f}}function z(){let e=window.yafmSmoothScroll;return e||(e=R(),window.yafmSmoothScroll=e),e}function B(){z().install(),l(()=>z().cancel())}function V(e,t,n,r=WheelEvent.DOM_DELTA_PIXEL){z().by(e,t,n,r)}function H(e,t){z().to(e,t)}function U(e){z().cancel(e)}var W=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],G=`yafm.reset-column-widths`;export{V as a,B as i,W as n,H as o,U as r,m as s,G as t};