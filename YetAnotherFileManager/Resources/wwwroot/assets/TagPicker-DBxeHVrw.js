import{D as e,F as t,St as n,gn as r,ln as i,r as a,u as o,un as s,vn as c,xn as l}from"./panel-C2XFgkgh.js";import{H as u}from"./scrollbars-TS7cogIQ.js";import{l as d}from"./atoms-bhPFQihN.js";import{a as f,i as p,o as m}from"./inputs-D-E-QWJJ.js";import{a as h,r as g}from"./storage-DLJNkAnr.js";var _=u(),v=l(c(),1),y=`yafm.colors.saved`,b=`yafm.colors.history`,x=24,S=16,C=0,w=new Set;function T(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function E(e,t){let n=g(e),r=new Set,i=[];for(let e of n??[]){let n=T(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function D(){return E(y,x)}function O(){return E(b,S)}function k(){C+=1;for(let e of w)e()}function A(e){let t=T(e);if(!t)return;let n=[t,...O().filter(e=>e!==t)].slice(0,S);h(b,n),k()}function ee(e){let t=T(e);if(!t)return;let n=[t,...D().filter(e=>e!==t)].slice(0,x);h(y,n),k()}function te(e){let t=T(e);t&&(h(y,D().filter(e=>e!==t)),k())}function j(e){return w.add(e),()=>{w.delete(e)}}function ne(){let e=(0,v.useSyncExternalStore)(j,()=>C);return(0,v.useMemo)(()=>({saved:D(),history:O()}),[e])}var M=s();function N(e){let t=T(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function P({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function F({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function I({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function L({value:e,onChange:r,disabled:a=!1,title:o,ariaLabel:s,variant:c=`dot`}){let l=i(),u=(0,v.useRef)(null),d=(0,v.useRef)(null),f=(0,v.useRef)(null),p=(0,v.useRef)(!1),h=(0,v.useRef)(!1),[g,y]=(0,v.useState)(!1),[b,x]=(0,v.useState)(null),S=N(e)??{r:0,g:0,b:0},[C,w]=(0,v.useState)(()=>F(S)),[E,D]=(0,v.useState)(e),{saved:O,history:k}=ne(),j=P(I(C)),L=I(C),[U,W]=(0,v.useState)(()=>({r:String(Math.round(L.r)),g:String(Math.round(L.g)),b:String(Math.round(L.b))})),G=(0,v.useRef)(j);G.current=j;let K=(0,v.useCallback)(()=>{y(!1),h.current&&=(A(G.current),!1)},[]),q=e=>{w(e);let t=P(I(e));D(t),h.current=!0,r(t)},J=(e,t)=>{W(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||q(F({...L,[e]:n}))},_e=e=>W(t=>({...t,[e]:String(Math.round(L[e]))}));(0,v.useEffect)(()=>{if(g)return;let t=N(e);t&&(w(F(t)),D(e))},[e,g]),(0,v.useEffect)(()=>{W({r:String(Math.round(L.r)),g:String(Math.round(L.g)),b:String(Math.round(L.b))})},[j]),(0,v.useLayoutEffect)(()=>{if(!g||!u.current)return;let e=u.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;x({top:n,left:t})},[g]),(0,v.useEffect)(()=>{if(!g)return;let e=e=>{let t=e.target;d.current?.contains(t)||u.current?.contains(t)||K()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),K())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,K),window.addEventListener(`resize`,K),document.addEventListener(`scroll`,K,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,K),window.removeEventListener(`resize`,K),document.removeEventListener(`scroll`,K,!0)}},[g,K]);let ve=()=>{if(a)return;if(g){K();return}let t=N(e);t&&(w(F(t)),D(e)),y(!0)},Y=(0,v.useRef)(0),X=(0,v.useRef)(null),Z=(0,v.useRef)(q);Z.current=q;let Q=(e,t,n)=>{let r=f.current?.getBoundingClientRect();if(!r)return;let i=Math.max(0,Math.min(1,(e-r.left)/r.width)),a=1-Math.max(0,Math.min(1,(t-r.top)/r.height));Z.current({h:n,s:i,v:a})},$=e=>{X.current={x:e.clientX,y:e.clientY,h:C.h},Y.current===0&&(Y.current=requestAnimationFrame(()=>{Y.current=0;let e=X.current;X.current=null,e&&Q(e.x,e.y,e.h)}))},ye=()=>{Y.current!==0&&(cancelAnimationFrame(Y.current),Y.current=0);let e=X.current;X.current=null,e&&Q(e.x,e.y,e.h)};(0,v.useEffect)(()=>()=>{Y.current!==0&&cancelAnimationFrame(Y.current),Y.current=0,X.current=null},[]);let be=e=>{let t=N(e);t&&(w(F(t)),D(e),G.current=e,h.current=!1,r(e),A(e),y(!1))},xe=T(e)??j;return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(re,{$variant:c,"aria-label":s??o,disabled:a,onClick:ve,ref:u,title:o,type:`button`,children:(0,M.jsx)(ie,{$color:xe})}),g&&b&&(0,_.createPortal)((0,M.jsxs)(ae,{ref:d,style:{top:b.top,left:b.left},children:[(0,M.jsx)(oe,{$hue:C.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),p.current=!0,$(e)},onPointerMove:e=>{p.current&&$(e)},onPointerUp:e=>{p.current=!1,ye(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},onPointerCancel:e=>{p.current=!1,ye(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:f,children:(0,M.jsx)(se,{style:{left:`${C.s*100}%`,top:`${(1-C.v)*100}%`,background:xe}})}),(0,M.jsx)(ce,{$fill:m(C.h,0,359),"aria-label":l(`color`),max:359,min:0,onChange:e=>q({...C,h:Number(e.target.value)}),type:`range`,value:Math.round(C.h)}),(0,M.jsxs)(le,{children:[(0,M.jsx)(ue,{"aria-label":l(`hex_color`),maxLength:7,onBlur:()=>D(j),onChange:e=>{let t=e.target.value;D(t);let n=T(t),i=n?N(n):null;i&&(w(F(i)),h.current=!0,r(n))},spellCheck:!1,value:E}),(0,M.jsx)(he,{onClick:()=>ee(j),title:l(`save_color`),type:`button`,children:(0,M.jsx)(n,{size:11})})]}),(0,M.jsx)(de,{children:[`r`,`g`,`b`].map(e=>(0,M.jsxs)(fe,{children:[(0,M.jsx)(pe,{children:e.toUpperCase()}),(0,M.jsx)(me,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>_e(e),onChange:t=>J(e,t.target.value),value:U[e]})]},e))}),O.length>0&&(0,M.jsxs)(R,{children:[(0,M.jsx)(z,{children:l(`saved_colors`)}),(0,M.jsx)(B,{children:O.map(e=>(0,M.jsxs)(V,{children:[(0,M.jsx)(H,{$color:e,onClick:()=>be(e),title:e,type:`button`}),(0,M.jsx)(ge,{onClick:t=>{t.stopPropagation(),te(e)},title:l(`remove_saved_color`),type:`button`,children:(0,M.jsx)(t,{size:8})})]},e))})]}),k.length>0&&(0,M.jsxs)(R,{children:[(0,M.jsx)(z,{children:l(`color_history`)}),(0,M.jsx)(B,{children:k.map(e=>(0,M.jsx)(H,{$color:e,onClick:()=>be(e),title:e,type:`button`},e))})]})]}),document.body)]})}var re=r.button`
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
`,ie=r.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,ae=r.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${a}
    ${o}
`,oe=r.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,se=r.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,ce=r(f)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,le=r.div`
    display: flex;
    gap: 5px;
`,ue=r(p)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,de=r.div`
    display: flex;
    gap: 5px;
`,fe=r.label`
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
`,pe=r.span`
    color: var(--text-muted);
    font-size: 9px;
`,me=r.input`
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
`,he=r.button`    display: grid;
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
`,R=r.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,z=r.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,B=r.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,V=r.div`
    position: relative;
`,H=r.button`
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
`,ge=r.button`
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

    ${V}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,U=`#64748b`;function W(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function G({x:n,y:r,tags:a,allTags:o,colors:s,onChange:c,onClose:l}){let u=i(),[f,p]=(0,v.useState)(``),[m,h]=(0,v.useState)(`#2dd4bf`),g=(0,v.useRef)(null);d(g,l,{escape:!0});let y=[...new Set([...o,...a])].sort((e,t)=>e.localeCompare(t)),b=e=>s[e]??`#64748b`,x=e=>{c(a.includes(e)?a.filter(t=>t!==e):[...a,e])},S=(e,t)=>{c(a,{...s,[e]:t})},C=()=>{let e=f.trim();e.length!==0&&(c(a.includes(e)?a:[...a,e],{...s,[e]:m}),p(``))},w=Math.max(8,Math.min(n,window.innerWidth-272)),T=Math.max(8,Math.min(r+8,window.innerHeight-320));return(0,_.createPortal)((0,M.jsxs)(K,{"data-tag-menu":`true`,ref:g,style:{left:w,top:T},children:[(0,M.jsxs)(q,{children:[(0,M.jsx)(`span`,{children:u(`tags`)}),(0,M.jsx)(J,{onClick:l,title:u(`close`),type:`button`,children:(0,M.jsx)(t,{size:11})})]}),(0,M.jsxs)(_e,{children:[y.length===0&&(0,M.jsx)(X,{children:u(`no_tags_yet`)}),y.map(t=>{let n=b(t),r=a.includes(t);return(0,M.jsxs)(ve,{children:[(0,M.jsx)(L,{ariaLabel:u(`color_of_tag`,{tag:t}),title:u(`change_this_tag_s_color`),value:n,onChange:e=>S(t,e)}),(0,M.jsxs)(Y,{$color:n,$ink:W(n),$on:r,onClick:()=>x(t),type:`button`,children:[r&&(0,M.jsx)(e,{size:11}),(0,M.jsx)(`span`,{children:t})]})]},t)})]}),(0,M.jsxs)(Z,{children:[(0,M.jsx)(L,{ariaLabel:u(`color_of_the_new_tag`),title:u(`color_of_the_new_tag`),value:m,onChange:h}),(0,M.jsx)(Q,{onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),C())},placeholder:u(`new_tag`),spellCheck:!1,value:f}),(0,M.jsx)($,{onClick:C,type:`button`,children:u(`add`)})]})]}),document.body)}var K=r.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${o}
`,q=r.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,J=r.button`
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
`,_e=r.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,ve=r.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Y=r.button`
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
`,X=r.span`
    font-size: 11px;
    color: var(--text-muted);
`,Z=r.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,Q=r(p)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,$=r.button`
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
`;export{A as a,L as i,G as n,W as r,U as t};