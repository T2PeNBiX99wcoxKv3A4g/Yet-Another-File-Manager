import{_n as e,gn as t,un as n,vn as r}from"./panel-Co6G2Po3.js";var i=n(),a=t`
    to {
        transform: rotate(360deg);
    }
`,o=e.span`
    width: ${({$size:e})=>e}px;
    height: ${({$size:e})=>e}px;
    border: ${({$width:e})=>e}px solid ${({$track:e})=>e};
    border-top-color: ${({$head:e})=>e};
    border-radius: 50%;
    animation: ${a} ${({$duration:e})=>e}ms linear infinite;
`;function s({size:e,width:t,track:n,head:r,duration:a,className:s,...c}){return(0,i.jsx)(o,{$duration:a,$head:r,$size:e,$track:n,$width:t,className:s,...c})}var c=e.span`
    display: block;
    overflow: hidden;
`,l=e.span`
    display: block;
    height: 100%;
`;function u({ratio:e,tone:t,height:n,radius:r,track:a,width:o,duration:s,floor:u,className:d,style:f,...p}){let m=`${r??2}px`,h=Math.min(Math.max(e,0),1)*100;return(0,i.jsx)(c,{className:d,style:{width:o??`100%`,height:`${n??3}px`,borderRadius:m,background:a??`rgba(148, 163, 184, 0.18)`,...f},...p,children:(0,i.jsx)(l,{style:{width:u?`max(${h}%, ${u}px)`:`${h}%`,borderRadius:m,background:t,transition:s?`width ${s}ms ease`:`none`}})})}var d={accent:{border:`rgba(var(--accent-rgb), 0.4)`,tint:`rgba(var(--accent-rgb), 0.14)`,ink:`var(--accent-primary)`},amber:{border:`rgba(251, 191, 36, 0.5)`,tint:`rgba(251, 191, 36, 0.15)`,ink:`#fbbf24`},danger:{border:`rgba(248, 113, 113, 0.5)`,tint:`rgba(248, 113, 113, 0.16)`,ink:`#f87171`},violet:{border:`rgba(167, 139, 250, 0.5)`,tint:`rgba(167, 139, 250, 0.15)`,ink:`#a78bfa`}},f=e.span`
    display: inline-flex;
    align-items: center;
    gap: ${({$gap:e})=>e??3}px;
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid ${({$tone:e})=>d[e].border};
    border-radius: 999px;
    background: ${({$tone:e})=>d[e].tint};
    color: ${({$tone:e})=>d[e].ink};
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
`;function p({tone:e,gap:t,className:n,...r}){return(0,i.jsx)(f,{$gap:t,$tone:e,className:n,...r})}var m={muted:{border:`rgba(148, 163, 184, 0.4)`,tint:`rgba(148, 163, 184, 0.12)`,ink:`var(--text-muted)`},amber:{border:`rgba(251, 191, 36, 0.35)`,tint:`rgba(251, 191, 36, 0.12)`,ink:`#fcd34d`},count:{border:`rgba(var(--accent-rgb), 0.4)`,tint:`rgba(var(--accent-rgb), 0.16)`,ink:`var(--text-secondary)`}},h=e.span`
    flex-shrink: 0;
    padding: ${({$padding:e})=>e??`1px 6px`};
    border: ${({$filled:e,$tone:t})=>e?`0`:`1px solid ${m[t??`muted`].border}`};
    border-radius: 999px;
    background: ${({$filled:e,$tone:t})=>e?m[t??`muted`].tint:`transparent`};
    color: ${({$tone:e})=>m[e??`muted`].ink};
    font-family: var(--font-mono);
    font-size: ${({$size:e})=>e??9}px;
    font-weight: 400;
    letter-spacing: 0.04em;
    /* A tag keeps its own case inside the uppercase headers it often sits in, so a word reads as
       a word and not as a shouted label. */
    text-transform: none;
    white-space: nowrap;
`;function g({tone:e,filled:t,size:n,padding:r,className:a,...o}){return(0,i.jsx)(h,{$filled:t,$padding:r,$size:n,$tone:e,className:a,...o})}var _=r`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,v=e.span`${_}`;function y({className:e,...t}){return(0,i.jsx)(v,{className:e,...t})}var b=e.p`
    padding: ${({$padding:e})=>e??`8px 10px`};
    border: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: var(--radius-sm);
    background: rgba(251, 191, 36, 0.08);
    font-size: ${({$size:e})=>e??12}px;
    line-height: ${({$lineHeight:e})=>e??`inherit`};
    color: #fcd34d;
`;function x({padding:e,size:t,lineHeight:n,className:r,...a}){return(0,i.jsx)(b,{$lineHeight:n,$padding:e,$size:t,className:r,...a})}export{s as a,a as c,y as i,x as n,u as o,p as r,_ as s,g as t};