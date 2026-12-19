import{Cn as e,F as t,On as n,P as r,Sn as i,Tn as a,gn as o,hn as s,m as c,wn as l}from"./buttons-BdGfPVuI.js";import{rt as u}from"./scrollbars-CzGyfq-P.js";var d=u(),f=o(),p=n(a(),1);function m(e,t,{enabled:n=!0,keep:r=[],escape:i=!1,scroll:a=!1,resize:o=!1,capture:s=!1}={}){let c=(0,p.useRef)(t);(0,p.useEffect)(()=>{c.current=t},[t]);let l=r.join(` `);(0,p.useEffect)(()=>{if(!n)return;let t=t=>{if(!(t instanceof Node)||e?.current?.contains(t))return!1;let n=t instanceof Element?t:t.parentElement;return!l.split(` `).some(e=>e.length>0&&n?.closest(e))},r=()=>c.current(),u=e=>{t(e.target)&&r()},d=e=>{e.key===`Escape`&&r()},f=e=>{t(e.target)&&r()};return window.addEventListener(`pointerdown`,u,s),window.addEventListener(`blur`,r),i&&window.addEventListener(`keydown`,d,s),a&&window.addEventListener(`scroll`,f,!0),o&&window.addEventListener(`resize`,r),()=>{window.removeEventListener(`pointerdown`,u,s),window.removeEventListener(`blur`,r),window.removeEventListener(`keydown`,d,s),window.removeEventListener(`scroll`,f,!0),window.removeEventListener(`resize`,r)}},[n,l,i,a,o,s,e])}var h=i`
    to {
        transform: rotate(360deg);
    }
`,g=e.span`
    width: ${({$size:e})=>e}px;
    height: ${({$size:e})=>e}px;
    border: ${({$width:e})=>e}px solid ${({$track:e})=>e};
    border-top-color: ${({$head:e})=>e};
    border-radius: 50%;
    animation: ${h} ${({$duration:e})=>e}ms linear infinite;
`;function _({size:e,width:t,track:n,head:r,duration:i,className:a,...o}){return(0,f.jsx)(g,{$duration:i,$head:r,$size:e,$track:n,$width:t,className:a,...o})}var v=e.span`
    display: block;
    overflow: hidden;
`,y=e.span`
    display: block;
    height: 100%;
`;function b({ratio:e,tone:t,height:n,radius:r,track:i,width:a,duration:o,floor:s,className:c,style:l,...u}){let d=`${r??2}px`,p=Math.min(Math.max(e,0),1)*100;return(0,f.jsx)(v,{className:c,style:{width:a??`100%`,height:`${n??3}px`,borderRadius:d,background:i??`rgba(148, 163, 184, 0.18)`,...l},...u,children:(0,f.jsx)(y,{style:{width:s?`max(${p}%, ${s}px)`:`${p}%`,borderRadius:d,background:t,transition:o?`width ${o}ms ease`:`none`}})})}var x={accent:{border:`rgba(var(--accent-rgb), 0.4)`,tint:`rgba(var(--accent-rgb), 0.14)`,ink:`var(--accent-primary)`},amber:{border:`rgba(251, 191, 36, 0.5)`,tint:`rgba(251, 191, 36, 0.15)`,ink:`#fbbf24`},danger:{border:`rgba(248, 113, 113, 0.5)`,tint:`rgba(248, 113, 113, 0.16)`,ink:`#f87171`},violet:{border:`rgba(167, 139, 250, 0.5)`,tint:`rgba(167, 139, 250, 0.15)`,ink:`#a78bfa`}},S=e.span`
    display: inline-flex;
    align-items: center;
    gap: ${({$gap:e})=>e??3}px;
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid ${({$tone:e})=>x[e].border};
    border-radius: 999px;
    background: ${({$tone:e})=>x[e].tint};
    color: ${({$tone:e})=>x[e].ink};
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
`;function C({tone:e,gap:t,className:n,...r}){return(0,f.jsx)(S,{$gap:t,$tone:e,className:n,...r})}var w={muted:{border:`rgba(148, 163, 184, 0.4)`,tint:`rgba(148, 163, 184, 0.12)`,ink:`var(--text-muted)`},amber:{border:`rgba(251, 191, 36, 0.35)`,tint:`rgba(251, 191, 36, 0.12)`,ink:`#fcd34d`},count:{border:`rgba(var(--accent-rgb), 0.4)`,tint:`rgba(var(--accent-rgb), 0.16)`,ink:`var(--text-secondary)`}},T=e.span`
    flex-shrink: 0;
    padding: ${({$padding:e})=>e??`1px 6px`};
    border: ${({$filled:e,$tone:t})=>e?`0`:`1px solid ${w[t??`muted`].border}`};
    border-radius: 999px;
    background: ${({$filled:e,$tone:t})=>e?w[t??`muted`].tint:`transparent`};
    color: ${({$tone:e})=>w[e??`muted`].ink};
    font-family: var(--font-mono);
    font-size: ${({$size:e})=>e??9}px;
    font-weight: 400;
    letter-spacing: 0.04em;
    /* A tag keeps its own case inside the uppercase headers it often sits in, so a word reads as
       a word and not as a shouted label. */
    text-transform: none;
    white-space: nowrap;
`;function E({tone:e,filled:t,size:n,padding:r,className:i,...a}){return(0,f.jsx)(T,{$filled:t,$padding:r,$size:n,$tone:e,className:i,...a})}var D=l`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,O=e.span`${D}`;function k({className:e,...t}){return(0,f.jsx)(O,{className:e,...t})}var A=e.p`
    padding: ${({$padding:e})=>e??`8px 10px`};
    border: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: var(--radius-sm);
    background: rgba(251, 191, 36, 0.08);
    font-size: ${({$size:e})=>e??12}px;
    line-height: ${({$lineHeight:e})=>e??`inherit`};
    color: #fcd34d;
`;function j({padding:e,size:t,lineHeight:n,className:r,...i}){return(0,f.jsx)(A,{$lineHeight:n,$padding:e,$size:t,className:r,...i})}function M({value:e,options:n,onChange:i,disabled:a,width:o,icon:c,tooltip:l,zIndex:u=3200}){let h=s(),[g,_]=(0,p.useState)(null),v=(0,p.useRef)(null),y=(0,p.useRef)(null),[b,x]=(0,p.useState)(null),S=n.find(t=>t.value===e)??n[0];return(0,p.useLayoutEffect)(()=>{let e=y.current;g&&e&&x(Math.max(8,Math.min(g.left,window.innerWidth-e.offsetWidth-8)))},[g]),m(v,()=>_(null),{enabled:g!==null,escape:!0,keep:[`[data-select-menu]`],resize:!0,scroll:!0,capture:!0}),(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(N,{$icon:c!==void 0,"aria-expanded":g!==null,"aria-haspopup":`listbox`,disabled:a,onClick:()=>{if(g){_(null);return}let e=v.current?.getBoundingClientRect();if(!e)return;let t=n.length*31+10,r=e.bottom+4+t>window.innerHeight;x(null),_({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:v,style:o&&!c?{width:o}:void 0,title:l??S?.title,type:`button`,children:[c===void 0?(0,f.jsx)(P,{children:S?.label??``}):(0,f.jsx)(F,{children:c}),c===void 0&&(0,f.jsx)(I,{children:(0,f.jsx)(t,{size:11})})]}),g&&(0,d.createPortal)((0,f.jsx)(L,{"aria-label":h(`options`),"data-select-menu":`true`,$menuZIndex:u,ref:y,role:`listbox`,style:{bottom:g.bottom,left:b??g.left,minWidth:g.width,top:g.top},children:n.map(t=>(0,f.jsxs)(R,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{i(t.value),_(null)},role:`option`,title:t.title,type:`button`,children:[(0,f.jsx)(z,{children:t.label}),t.value===e&&(0,f.jsx)(r,{size:11})]},t.value))}),document.body)]})}var N=e.button`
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
`,P=e.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,F=e.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,I=e.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,L=e.div`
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
    ${c}
`,R=e.button`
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
`,z=e.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{k as a,D as c,C as i,h as l,E as n,_ as o,j as r,b as s,M as t,m as u};