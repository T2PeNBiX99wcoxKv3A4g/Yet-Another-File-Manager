import{At as e,Cn as t,H as n,On as r,P as i,Tn as a,_ as o,gn as s,hn as c,u as l}from"./buttons-BdGfPVuI.js";import{rt as u}from"./scrollbars-CzGyfq-P.js";import{a as d,r as f}from"./storage-DLiW4MCN.js";import{u as p}from"./SelectMenu-CF9l4Igi.js";import{a as m,i as h,o as g}from"./inputs-G4k1WIq_.js";var _=`modulepreload`,v=function(e){return`/`+e},y={},b={},x=function(e){return e.pathname.endsWith(`.css`)},S=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},C=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=v(t,n);let r=s(t),i=x(r);return S(y,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?b[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:_,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete b[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(b[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ee=u(),w=r(a(),1),T=`yafm.colors.saved`,E=`yafm.colors.history`,D=24,O=16,k=0,A=new Set;function j(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function M(e,t){let n=f(e),r=new Set,i=[];for(let e of n??[]){let n=j(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function N(){return M(T,D)}function P(){return M(E,O)}function F(){k+=1;for(let e of A)e()}function I(e){let t=j(e);if(!t)return;let n=[t,...P().filter(e=>e!==t)].slice(0,O);d(E,n),F()}function te(e){let t=j(e);if(!t)return;let n=[t,...N().filter(e=>e!==t)].slice(0,D);d(T,n),F()}function ne(e){let t=j(e);t&&(d(T,N().filter(e=>e!==t)),F())}function L(e){return A.add(e),()=>{A.delete(e)}}function re(){let e=(0,w.useSyncExternalStore)(L,()=>k);return(0,w.useMemo)(()=>({saved:N(),history:P()}),[e])}var R=s();function z(e){let t=j(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function ie({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function B({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function V({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function H({value:t,onChange:r,disabled:i=!1,title:a,ariaLabel:o,variant:s=`dot`}){let l=c(),u=(0,w.useRef)(null),d=(0,w.useRef)(null),f=(0,w.useRef)(null),p=(0,w.useRef)(!1),m=(0,w.useRef)(!1),[h,_]=(0,w.useState)(!1),[v,y]=(0,w.useState)(null),b=z(t)??{r:0,g:0,b:0},[x,S]=(0,w.useState)(()=>B(b)),[C,T]=(0,w.useState)(t),{saved:E,history:D}=re(),O=ie(V(x)),k=V(x),[A,M]=(0,w.useState)(()=>({r:String(Math.round(k.r)),g:String(Math.round(k.g)),b:String(Math.round(k.b))})),N=(0,w.useRef)(O);N.current=O;let P=(0,w.useCallback)(()=>{_(!1),m.current&&=(I(N.current),!1)},[]),F=e=>{S(e);let t=ie(V(e));T(t),m.current=!0,r(t)},L=(e,t)=>{M(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||F(B({...k,[e]:n}))},H=e=>M(t=>({...t,[e]:String(Math.round(k[e]))}));(0,w.useEffect)(()=>{if(h)return;let e=z(t);e&&(S(B(e)),T(t))},[t,h]),(0,w.useEffect)(()=>{M({r:String(Math.round(k.r)),g:String(Math.round(k.g)),b:String(Math.round(k.b))})},[O]),(0,w.useLayoutEffect)(()=>{if(!h||!u.current)return;let e=u.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;y({top:n,left:t})},[h]),(0,w.useEffect)(()=>{if(!h)return;let e=e=>{let t=e.target;d.current?.contains(t)||u.current?.contains(t)||P()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),P())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,P),window.addEventListener(`resize`,P),document.addEventListener(`scroll`,P,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,P),window.removeEventListener(`resize`,P),document.removeEventListener(`scroll`,P,!0)}},[h,P]);let xe=()=>{if(i)return;if(h){P();return}let e=z(t);e&&(S(B(e)),T(t)),_(!0)},K=(0,w.useRef)(0),q=(0,w.useRef)(null),J=(0,w.useRef)(F);J.current=F;let Y=(e,t,n)=>{let r=f.current?.getBoundingClientRect();if(!r)return;let i=Math.max(0,Math.min(1,(e-r.left)/r.width)),a=1-Math.max(0,Math.min(1,(t-r.top)/r.height));J.current({h:n,s:i,v:a})},X=e=>{q.current={x:e.clientX,y:e.clientY,h:x.h},K.current===0&&(K.current=requestAnimationFrame(()=>{K.current=0;let e=q.current;q.current=null,e&&Y(e.x,e.y,e.h)}))},Z=()=>{K.current!==0&&(cancelAnimationFrame(K.current),K.current=0);let e=q.current;q.current=null,e&&Y(e.x,e.y,e.h)};(0,w.useEffect)(()=>()=>{K.current!==0&&cancelAnimationFrame(K.current),K.current=0,q.current=null},[]);let Q=e=>{let t=z(e);t&&(S(B(t)),T(e),N.current=e,m.current=!1,r(e),I(e),_(!1))},$=j(t)??O;return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(ae,{$variant:s,"aria-label":o??a,disabled:i,onClick:xe,ref:u,title:a,type:`button`,children:(0,R.jsx)(oe,{$color:$})}),h&&v&&(0,ee.createPortal)((0,R.jsxs)(se,{ref:d,style:{top:v.top,left:v.left},children:[(0,R.jsx)(ce,{$hue:x.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),p.current=!0,X(e)},onPointerMove:e=>{p.current&&X(e)},onPointerUp:e=>{p.current=!1,Z(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},onPointerCancel:e=>{p.current=!1,Z(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:f,children:(0,R.jsx)(le,{style:{left:`${x.s*100}%`,top:`${(1-x.v)*100}%`,background:$}})}),(0,R.jsx)(ue,{$fill:g(x.h,0,359),"aria-label":l(`color`),max:359,min:0,onChange:e=>F({...x,h:Number(e.target.value)}),type:`range`,value:Math.round(x.h)}),(0,R.jsxs)(de,{children:[(0,R.jsx)(fe,{"aria-label":l(`hex_color`),maxLength:7,onBlur:()=>T(O),onChange:e=>{let t=e.target.value;T(t);let n=j(t),i=n?z(n):null;i&&(S(B(i)),m.current=!0,r(n))},spellCheck:!1,value:C}),(0,R.jsx)(_e,{onClick:()=>te(O),title:l(`save_color`),type:`button`,children:(0,R.jsx)(e,{size:11})})]}),(0,R.jsx)(pe,{children:[`r`,`g`,`b`].map(e=>(0,R.jsxs)(me,{children:[(0,R.jsx)(he,{children:e.toUpperCase()}),(0,R.jsx)(ge,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>H(e),onChange:t=>L(e,t.target.value),value:A[e]})]},e))}),E.length>0&&(0,R.jsxs)(U,{children:[(0,R.jsx)(W,{children:l(`saved_colors`)}),(0,R.jsx)(G,{children:E.map(e=>(0,R.jsxs)(ve,{children:[(0,R.jsx)(ye,{$color:e,onClick:()=>Q(e),title:e,type:`button`}),(0,R.jsx)(be,{onClick:t=>{t.stopPropagation(),ne(e)},title:l(`remove_saved_color`),type:`button`,children:(0,R.jsx)(n,{size:8})})]},e))})]}),D.length>0&&(0,R.jsxs)(U,{children:[(0,R.jsx)(W,{children:l(`color_history`)}),(0,R.jsx)(G,{children:D.map(e=>(0,R.jsx)(ye,{$color:e,onClick:()=>Q(e),title:e,type:`button`},e))})]})]}),document.body)]})}var ae=t.button`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: ${({$variant:e})=>e===`well`?`26px`:`18px`};
    height: ${({$variant:e})=>e===`well`?`26px`:`18px`};
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: ${({$variant:e})=>e===`well`?`6px`:`50%`};
    background: transparent;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,oe=t.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,se=t.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${l}
    ${o}
`,ce=t.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,le=t.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,ue=t(m)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,de=t.div`
    display: flex;
    gap: 5px;
`,fe=t(h)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,pe=t.div`
    display: flex;
    gap: 5px;
`,me=t.label`
    display: flex;
    flex: 1;
    align-items: center;
    gap: 4px;
    min-width: 0;
    padding: 3px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);

    &:focus-within {
        border-color: var(--border-color-focus);
    }
`,he=t.span`
    color: var(--text-muted);
    font-size: 9px;
`,ge=t.input`
    flex: 1;
    width: 100%;
    min-width: 0;
    padding: 0;
    border: 0;
    background: none;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 10.5px;
    outline: none;
`,_e=t.button`    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 26px;
    height: 26px;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,U=t.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,W=t.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,G=t.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,ve=t.div`
    position: relative;
`,ye=t.button`
    width: 18px;
    height: 18px;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: 50%;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-focus);
    }
`,be=t.button`
    position: absolute;
    top: -4px;
    right: -4px;
    display: none;
    place-items: center;
    width: 12px;
    height: 12px;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: 50%;
    background: var(--bg-secondary);
    color: var(--text-muted);
    cursor: pointer;

    ${ve}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,xe=`#64748b`;function K(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function q({x:e,y:t,tags:r,allTags:a,colors:o,onChange:s,onClose:l}){let u=c(),[d,f]=(0,w.useState)(``),[m,h]=(0,w.useState)(`#2dd4bf`),g=(0,w.useRef)(null);p(g,l,{escape:!0});let _=[...new Set([...a,...r])].sort((e,t)=>e.localeCompare(t)),v=e=>o[e]??`#64748b`,y=e=>{s(r.includes(e)?r.filter(t=>t!==e):[...r,e])},b=(e,t)=>{s(r,{...o,[e]:t})},x=()=>{let e=d.trim();e.length!==0&&(s(r.includes(e)?r:[...r,e],{...o,[e]:m}),f(``))},S=Math.max(8,Math.min(e,window.innerWidth-272)),C=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,ee.createPortal)((0,R.jsxs)(J,{"data-tag-menu":`true`,ref:g,style:{left:S,top:C},children:[(0,R.jsxs)(Y,{children:[(0,R.jsx)(`span`,{children:u(`tags`)}),(0,R.jsx)(X,{onClick:l,title:u(`close`),type:`button`,children:(0,R.jsx)(n,{size:11})})]}),(0,R.jsxs)(Z,{children:[_.length===0&&(0,R.jsx)(Se,{children:u(`no_tags_yet`)}),_.map(e=>{let t=v(e),n=r.includes(e);return(0,R.jsxs)(Q,{children:[(0,R.jsx)(H,{ariaLabel:u(`color_of_tag`,{tag:e}),title:u(`change_this_tag_s_color`),value:t,onChange:t=>b(e,t)}),(0,R.jsxs)($,{$color:t,$ink:K(t),$on:n,onClick:()=>y(e),type:`button`,children:[n&&(0,R.jsx)(i,{size:11}),(0,R.jsx)(`span`,{children:e})]})]},e)})]}),(0,R.jsxs)(Ce,{children:[(0,R.jsx)(H,{ariaLabel:u(`color_of_the_new_tag`),title:u(`color_of_the_new_tag`),value:m,onChange:h}),(0,R.jsx)(we,{onChange:e=>f(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),x())},placeholder:u(`new_tag`),spellCheck:!1,value:d}),(0,R.jsx)(Te,{onClick:x,type:`button`,children:u(`add`)})]})]}),document.body)}var J=t.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${o}
`,Y=t.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,X=t.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,Z=t.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Q=t.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,$=t.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 100%;
    padding: 3px 9px;
    border: 1px solid ${({$on:e,$color:t})=>e?t:`var(--border-color)`};
    border-radius: 999px;
    background: ${({$on:e,$color:t})=>e?t:`transparent`};
    color: ${({$on:e,$ink:t})=>e?t:`var(--text-secondary)`};
    font-size: 11px;
    text-align: left;
    cursor: pointer;

    span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    &:hover {
        border-color: ${({$color:e})=>e};
    }
`,Se=t.span`
    font-size: 11px;
    color: var(--text-muted);
`,Ce=t.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,we=t(h)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,Te=t.button`
    padding: 4px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font-size: 11px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`;export{I as a,H as i,q as n,C as o,K as r,xe as t};