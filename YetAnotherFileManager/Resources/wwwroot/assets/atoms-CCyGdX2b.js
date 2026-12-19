import{Cn as e,On as t,Sn as n,Tn as r,gn as i,wn as a}from"./buttons-BdGfPVuI.js";var o=t(r(),1);function s(e,t,{enabled:n=!0,keep:r=[],escape:i=!1,scroll:a=!1,resize:s=!1,capture:c=!1}={}){let l=(0,o.useRef)(t);(0,o.useEffect)(()=>{l.current=t},[t]);let u=r.join(` `);(0,o.useEffect)(()=>{if(!n)return;let t=t=>{if(!(t instanceof Node)||e?.current?.contains(t))return!1;let n=t instanceof Element?t:t.parentElement;return!u.split(` `).some(e=>e.length>0&&n?.closest(e))},r=()=>l.current(),o=e=>{t(e.target)&&r()},d=e=>{e.key===`Escape`&&r()},f=e=>{t(e.target)&&r()};return window.addEventListener(`pointerdown`,o,c),window.addEventListener(`blur`,r),i&&window.addEventListener(`keydown`,d,c),a&&window.addEventListener(`scroll`,f,!0),s&&window.addEventListener(`resize`,r),()=>{window.removeEventListener(`pointerdown`,o,c),window.removeEventListener(`blur`,r),window.removeEventListener(`keydown`,d,c),window.removeEventListener(`scroll`,f,!0),window.removeEventListener(`resize`,r)}},[n,u,i,a,s,c,e])}var c=i(),l=n`
    to {
        transform: rotate(360deg);
    }
`,u=e.span`
    width: ${({$size:e})=>e}px;
    height: ${({$size:e})=>e}px;
    border: ${({$width:e})=>e}px solid ${({$track:e})=>e};
    border-top-color: ${({$head:e})=>e};
    border-radius: 50%;
    animation: ${l} ${({$duration:e})=>e}ms linear infinite;
`;function d({size:e,width:t,track:n,head:r,duration:i,className:a,...o}){return(0,c.jsx)(u,{$duration:i,$head:r,$size:e,$track:n,$width:t,className:a,...o})}var f=e.span`
    display: block;
    overflow: hidden;
`,p=e.span`
    display: block;
    height: 100%;
`;function m({ratio:e,tone:t,height:n,radius:r,track:i,width:a,duration:o,floor:s,className:l,style:u,...d}){let m=`${r??2}px`,h=Math.min(Math.max(e,0),1)*100;return(0,c.jsx)(f,{className:l,style:{width:a??`100%`,height:`${n??3}px`,borderRadius:m,background:i??`rgba(148, 163, 184, 0.18)`,...u},...d,children:(0,c.jsx)(p,{style:{width:s?`max(${h}%, ${s}px)`:`${h}%`,borderRadius:m,background:t,transition:o?`width ${o}ms ease`:`none`}})})}var h={accent:{border:`rgba(var(--accent-rgb), 0.4)`,tint:`rgba(var(--accent-rgb), 0.14)`,ink:`var(--accent-primary)`},amber:{border:`rgba(251, 191, 36, 0.5)`,tint:`rgba(251, 191, 36, 0.15)`,ink:`#fbbf24`},danger:{border:`rgba(248, 113, 113, 0.5)`,tint:`rgba(248, 113, 113, 0.16)`,ink:`#f87171`},violet:{border:`rgba(167, 139, 250, 0.5)`,tint:`rgba(167, 139, 250, 0.15)`,ink:`#a78bfa`}},g=e.span`
    display: inline-flex;
    align-items: center;
    gap: ${({$gap:e})=>e??3}px;
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid ${({$tone:e})=>h[e].border};
    border-radius: 999px;
    background: ${({$tone:e})=>h[e].tint};
    color: ${({$tone:e})=>h[e].ink};
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
`;function _({tone:e,gap:t,className:n,...r}){return(0,c.jsx)(g,{$gap:t,$tone:e,className:n,...r})}var v={muted:{border:`rgba(148, 163, 184, 0.4)`,tint:`rgba(148, 163, 184, 0.12)`,ink:`var(--text-muted)`},amber:{border:`rgba(251, 191, 36, 0.35)`,tint:`rgba(251, 191, 36, 0.12)`,ink:`#fcd34d`},count:{border:`rgba(var(--accent-rgb), 0.4)`,tint:`rgba(var(--accent-rgb), 0.16)`,ink:`var(--text-secondary)`}},y=e.span`
    flex-shrink: 0;
    padding: ${({$padding:e})=>e??`1px 6px`};
    border: ${({$filled:e,$tone:t})=>e?`0`:`1px solid ${v[t??`muted`].border}`};
    border-radius: 999px;
    background: ${({$filled:e,$tone:t})=>e?v[t??`muted`].tint:`transparent`};
    color: ${({$tone:e})=>v[e??`muted`].ink};
    font-family: var(--font-mono);
    font-size: ${({$size:e})=>e??9}px;
    font-weight: 400;
    letter-spacing: 0.04em;
    /* A tag keeps its own case inside the uppercase headers it often sits in, so a word reads as
       a word and not as a shouted label. */
    text-transform: none;
    white-space: nowrap;
`;function b({tone:e,filled:t,size:n,padding:r,className:i,...a}){return(0,c.jsx)(y,{$filled:t,$padding:r,$size:n,$tone:e,className:i,...a})}var x=a`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,S=e.span`${x}`;function C({className:e,...t}){return(0,c.jsx)(S,{className:e,...t})}var w=e.p`
    padding: ${({$padding:e})=>e??`8px 10px`};
    border: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: var(--radius-sm);
    background: rgba(251, 191, 36, 0.08);
    font-size: ${({$size:e})=>e??12}px;
    line-height: ${({$lineHeight:e})=>e??`inherit`};
    color: #fcd34d;
`;function T({padding:e,size:t,lineHeight:n,className:r,...i}){return(0,c.jsx)(w,{$lineHeight:n,$padding:e,$size:t,className:r,...i})}export{d as a,l as c,C as i,s as l,T as n,m as o,_ as r,x as s,b as t};