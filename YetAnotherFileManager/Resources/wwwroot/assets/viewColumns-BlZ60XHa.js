import{D as e,O as t,gn as n,ln as r,s as i,un as a,vn as o,xn as s}from"./panel-C2XFgkgh.js";import{L as c}from"./theme-Dv0UyHvj.js";import{l}from"./atoms-bhPFQihN.js";var u=s(o(),1),d=c(),f=a();function p({value:n,options:i,onChange:a,disabled:o,width:s,icon:c,tooltip:p,zIndex:x=3200}){let S=r(),[C,w]=(0,u.useState)(null),T=(0,u.useRef)(null),E=(0,u.useRef)(null),[D,O]=(0,u.useState)(null),k=i.find(e=>e.value===n)??i[0];return(0,u.useLayoutEffect)(()=>{let e=E.current;C&&e&&O(Math.max(8,Math.min(C.left,window.innerWidth-e.offsetWidth-8)))},[C]),l(T,()=>w(null),{enabled:C!==null,escape:!0,keep:[`[data-select-menu]`],resize:!0,scroll:!0,capture:!0}),(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(m,{$icon:c!==void 0,"aria-expanded":C!==null,"aria-haspopup":`listbox`,disabled:o,onClick:()=>{if(C){w(null);return}let e=T.current?.getBoundingClientRect();if(!e)return;let t=i.length*31+10,n=e.bottom+4+t>window.innerHeight;O(null),w({left:e.left,width:e.width,top:n?void 0:e.bottom+4,bottom:n?window.innerHeight-e.top+4:void 0})},ref:T,style:s&&!c?{width:s}:void 0,title:p??k?.title,type:`button`,children:[c===void 0?(0,f.jsx)(h,{children:k?.label??``}):(0,f.jsx)(g,{children:c}),c===void 0&&(0,f.jsx)(_,{children:(0,f.jsx)(t,{size:11})})]}),C&&(0,d.createPortal)((0,f.jsx)(v,{"aria-label":S(`options`),"data-select-menu":`true`,$menuZIndex:x,ref:E,role:`listbox`,style:{bottom:C.bottom,left:D??C.left,minWidth:C.width,top:C.top},children:i.map(t=>(0,f.jsxs)(y,{$active:t.value===n,"aria-selected":t.value===n,onClick:()=>{a(t.value),w(null)},role:`option`,title:t.title,type:`button`,children:[(0,f.jsx)(b,{children:t.label}),t.value===n&&(0,f.jsx)(e,{size:11})]},t.value))}),document.body)]})}var m=n.button`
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
`,x=110,S=55,C=55,w=24,T=16,E=.5,D=2,O=`(prefers-reduced-motion: reduce)`,k=new Set([`auto`,`scroll`,`overlay`]),A=[`x`,`y`],j=(e,t)=>t===`y`?e.scrollTop:e.scrollLeft;function M(e,t,n){t===`y`?e.scrollTo({top:n,behavior:`instant`}):e.scrollTo({left:n,behavior:`instant`})}var N=(e,t)=>Math.max(0,t===`y`?e.scrollHeight-e.clientHeight:e.scrollWidth-e.clientWidth);function P(e,t,n,r){if(r===0)return!1;let i=n===`y`;if(!k.has(i?t.overflowY:t.overflowX))return!1;let a=i?e.clientHeight:e.clientWidth,o=i?e.scrollHeight:e.scrollWidth;return o<=a+1?!1:r>0?j(e,n)<o-a-1:j(e,n)>1}function F(e,t,n){for(let r=e;r!==null;r=r.parentElement){if(!(r instanceof HTMLElement)||r.scrollHeight<=r.clientHeight+1&&r.scrollWidth<=r.clientWidth+1)continue;let e=getComputedStyle(r),i=P(r,e,`y`,n),a=P(r,e,`x`,t);if(a||i)return{element:r,deltaX:a?t:0,deltaY:i?n:0}}return null}function I(e,t,n,r){if(r===WheelEvent.DOM_DELTA_LINE){let r=Number.parseFloat(getComputedStyle(e).lineHeight)||T;return{x:t*r,y:n*r}}return r===WheelEvent.DOM_DELTA_PAGE?{x:t*e.clientWidth,y:n*e.clientHeight}:{x:t,y:n}}function L(){let e=new Map,t=!1,n=!1,r=null,i=(t,n)=>{window.cancelAnimationFrame(n.frame),n.frame=0,e.delete(t)},a=()=>{for(let[t,n]of e)i(t,n)},o=(e,t,n,r)=>{let i=n===`y`?t.y:t.x;if(!i.moving)return!1;let a=j(e,n);if(Math.abs(a-i.written)>D)return i.target=a,i.written=a,i.moving=!1,!1;i.target=Math.min(Math.max(i.target,0),N(e,n));let o=i.target-a;return Math.abs(o)<E?(M(e,n,i.target),i.written=j(e,n),i.moving=!1,!1):(M(e,n,a+o*r),i.written=j(e,n),!0)},s=(e,t,n)=>{if(t.frame=0,!e.isConnected){i(e,t);return}let r=Math.max(1,n-t.at);t.at=n;let a=1-Math.exp(-r/t.tau),c=!1;for(let n of A)c=o(e,t,n,a)||c;c?t.frame=window.requestAnimationFrame(n=>s(e,t,n)):i(e,t)},c=t=>{let n={frame:0,at:performance.now(),tau:x,x:{target:t.scrollLeft,written:t.scrollLeft,moving:!1},y:{target:t.scrollTop,written:t.scrollTop,moving:!1}};return e.set(t,n),n},l=(e,t,n,r)=>{if(r===0)return;let i=n===`y`?t.y:t.x;i.moving||(i.moving=!0,i.target=j(e,n),i.written=i.target),i.target=Math.min(Math.max(i.target+r,0),N(e,n))},u=(t,n,i,a)=>{let o=I(t,n,i,a);if(o.x===0&&o.y===0)return;if(r?.matches===!0){o.x!==0&&M(t,`x`,j(t,`x`)+o.x),o.y!==0&&M(t,`y`,j(t,`y`)+o.y);return}let u=e.get(t)??c(t),d=Math.max(Math.abs(o.x),Math.abs(o.y));u.tau=a===WheelEvent.DOM_DELTA_PIXEL&&d<=w?S:x,l(t,u,`x`,o.x),l(t,u,`y`,o.y),u.frame===0&&(u.at=performance.now(),u.frame=window.requestAnimationFrame(e=>s(t,u,e)))},d=(t,n)=>{let a=Math.min(Math.max(n,0),N(t,`y`));if(r?.matches===!0){let n=e.get(t);n&&i(t,n),M(t,`y`,a);return}let o=e.get(t)??c(t);o.tau=C;let l=o.y;l.moving=!0,l.target=a,l.written=j(t,`y`),o.frame===0&&(o.at=performance.now(),o.frame=window.requestAnimationFrame(e=>s(t,o,e)))},f=t=>{if(t===void 0){a();return}let n=e.get(t);n&&i(t,n)},p=e=>{if(e.ctrlKey||e.defaultPrevented)return;let t=F(e.target instanceof Element?e.target:null,e.deltaX,e.deltaY);t!==null&&(e.preventDefault(),u(t.element,t.deltaX,t.deltaY,e.deltaMode))},m=()=>{t||=(window.addEventListener(`wheel`,p,{capture:!0,passive:!1}),!0)},h=()=>{t&&(window.removeEventListener(`wheel`,p,!0),t=!1,a())},g=()=>{r?.matches===!0?h():m()};return{install:()=>{n||(n=!0,r=window.matchMedia(O),r.addEventListener(`change`,g)),g()},by:u,to:d,cancel:f}}function R(){let e=window.yafmSmoothScroll;return e||(e=L(),window.yafmSmoothScroll=e),e}function z(){R().install()}function B(e,t,n,r=WheelEvent.DOM_DELTA_PIXEL){R().by(e,t,n,r)}function V(e,t){R().to(e,t)}function H(e){R().cancel(e)}var U=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],W=`yafm.reset-column-widths`;export{B as a,z as i,U as n,V as o,H as r,p as s,W as t};