import{$ as e,Ct as t,D as n,Dt as r,F as i,Ft as a,H as o,J as s,P as c,Z as l,b as u,cn as d,fn as f,gn as p,j as m,jt as h,k as g,ln as _,nt as v,t as y,tt as b,vn as x,xn as S,yt as C}from"./panel-wmJ-hguL.js";import{B as w,L as ee,S as te,V as ne,W as T,_ as re,g as E,u as ie,v as D,z as O}from"./theme-Dlkk17CH.js";import{Ct as ae,U as oe,i as se,k,r as ce,v as le,x as ue}from"./files-BBD92-pH.js";import{A as de,k as fe,x as pe}from"./dialogs-tDyELU2i.js";import{A as me,S as he,T as ge,f as _e,j as ve,o as ye,p as be,q as A}from"./share-CxK_q_XJ.js";import{c as xe,r as Se,s as Ce,t as we}from"./grouping-B1LkZptj.js";import{l as j,n as M,o as Te,t as N,u as P}from"./PathIcon-Cw5v0FFl.js";import{t as Ee}from"./atoms-zroWfsm5.js";import{C as De,_ as Oe,a as ke,b as Ae,g as je,h as Me,i as Ne,l as Pe,n as Fe,o as Ie,r as Le,s as Re,t as ze,u as Be,v as Ve,w as He,y as Ue}from"./EntryTiles-9JYsaVcZ.js";import{t as We}from"./IconPicker-DIkBOPQp.js";var Ge=`home`;function Ke(e){return e.split(`:`)[0]===Ge}function qe(e){return e.startsWith(`folder:`)||Ke(e)?`folder`:e.split(`:`)[0]}function Je(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function Ye(e,t,n){return e.id===`quick`?t:(e.places??[]).map(e=>{let r=t.find(t=>O(t.path,e));return{name:n?.placeNames?.[e]??r?.name??(E(e)||e),path:e,kind:`folder`,icon:r?.icon??n?.placeIcons?.[e]??null}})}var Xe={quick:{title:`quick_access`,addOrder:0,defaultOrder:0,defaultView:`grid`,addable:!0,defaultPinned:!0},recent:{title:`recent`,addOrder:1,defaultOrder:2,addable:!0,defaultPinned:!0},frequent:{title:`frequent`,addOrder:2,defaultOrder:1,addable:!0,defaultPinned:!0},drives:{title:`drives`,addLabel:`this_pc`,addOrder:3,defaultOrder:3,addable:!0,defaultPinned:!0},folder:{title:`folder_2`,addOrder:6,addable:!0,defaultPinned:!1,selfFramed:!0,resizable:!0},share:{title:`shared`,addOrder:4,defaultOrder:7,addable:!0,defaultPinned:!1},favorites:{title:`favorites`,addOrder:5,defaultOrder:8,addable:!0,defaultPinned:!1},network:{title:`network`,addOrder:7,defaultOrder:4,addable:!0,defaultPinned:!1},cloud:{title:`cloud`,addOrder:8,defaultOrder:5,addable:!0,defaultPinned:!1},wsl:{title:`wsl`,addOrder:9,defaultOrder:6,addable:!0,defaultPinned:!1}},F=Xe;function Ze(e){return F[e]??F.folder}var I=Object.keys(Xe),L=I.filter(e=>F[e].defaultOrder!==void 0).sort((e,t)=>(F[e].defaultOrder??0)-(F[t].defaultOrder??0));Object.fromEntries(I.map(e=>[e,F[e].title]));var Qe=L.filter(e=>F[e].defaultPinned),$e=I.filter(e=>F[e].addable).sort((e,t)=>(F[e].addOrder??2**53-1)-(F[t].addOrder??2**53-1)),et=[`quick`,`recent`,`frequent`,`drives`,`folder`,`share`,`favorites`];function tt(e){let t=e&&e.length>0?e:et;return new Set(t.map(e=>qe(e)))}function nt(e,t){let n=tt(t),r=L.filter(e=>!n.has(e));if(r.length===0)return[...e];let i=[...e],a=new Set(i.map(e=>qe(e))),o=new Map(L.map((e,t)=>[e,t]));for(let e of r){if(a.has(e))continue;let t=o.get(e)??L.length,n=i.findIndex(e=>{let n=o.get(qe(e));return n!==void 0&&n>t});i.splice(n<0?i.length:n,0,e),a.add(e)}return i}function rt(e){return e.startsWith(`folder:`)||Ke(e)?!0:I.some(t=>t!==`folder`&&(e===t||e.startsWith(`${t}:`)))}function it(e,t=``){let n=e?.overviewPanels,r=e?.overviewHidden??[],i=n==null?L:nt(n,e?.overviewPanelCatalog),a=[...new Set(i)].filter(e=>!r.includes(e)&&rt(e)),o=e?.overviewTitles??{},s=e?.overviewViews??{},c=e?.overviewIcons??{},l=e?.overviewPinned??Qe;return a.map(n=>{let r=qe(n),i=Ze(r);return{id:n,kind:r,path:r===`folder`?Ke(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:o[n]??at(n,r),view:s[n]===`grid`?`grid`:s[n]===`list`?`list`:i.defaultView??`list`,icon:c[n],pinned:l.includes(n)}})}function at(e,t){return Ke(e)?`home`:t===`folder`?E(e.slice(7))||e:`${Ze(t).title}${Je(e)}`}var R=_(),ot={onedrive:`OneDrive`,"google-drive":`Google Drive`,dropbox:`Dropbox`,icloud:`iCloud Drive`,nextcloud:`Nextcloud`,owncloud:`ownCloud`,pcloud:`pCloud`,mega:`MEGA`,box:`Box`,wsl:`WSL`,smb:`SMB`,nfs:`NFS`,ssh:`SSH`,webdav:`WebDAV`,afp:`AFP`,seafile:`Seafile`,"synology-drive":`Synology Drive`,"proton-drive":`Proton Drive`,filen:`Filen`,kdrive:`kDrive`,jottacloud:`Jottacloud`,"yandex-disk":`Yandex Disk`,koofr:`Koofr`};function st(e){return!e.kind||e.kind===`volume`}function ct(e){return e.provider&&ot[e.provider]?ot[e.provider]:e.format?e.format.toUpperCase():e.kind===`wsl`?`WSL`:e.kind===`cloud`?`Cloud`:e.kind===`network`?`Network`:``}function z({drive:e,size:t=18}){return e.kind===`cloud`?(0,R.jsx)(m,{size:t}):e.kind===`wsl`?(0,R.jsx)(a,{size:t}):e.kind===`network`?(0,R.jsx)(r,{size:t}):(0,R.jsx)(o,{size:t})}function lt({value:e,onChange:t,onCommit:r,onCancel:a,maxLength:o=120}){let s=d();return(0,R.jsxs)(ut,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,R.jsx)(`input`,{autoFocus:!0,maxLength:o,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&r(),e.key===`Escape`&&a()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,R.jsx)(dt,{onClick:a,title:s(`cancel`),type:`button`,children:(0,R.jsx)(i,{size:11})}),(0,R.jsx)(dt,{$apply:!0,onClick:r,title:s(`rename_volume`),type:`button`,children:(0,R.jsx)(n,{size:12})})]})}var ut=p.span`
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
        /* The row or card around this editor refuses selection; the field itself must not, or a
           name could not be selected while it is being corrected. */
        user-select: text;
    }
`,dt=p.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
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
`,B=S(x(),1),ft=(0,B.createContext)(null);function V(){let e=(0,B.useContext)(ft);if(!e)throw Error(`Overview panel components must be rendered inside OverviewView.`);return e}var pt=p.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: 5px;
    background: ${({$active:e})=>e?`rgba(var(--accent-secondary-rgb), 0.24)`:`var(--bg-input)`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }

    img {
        width: 14px;
        height: 14px;
        object-fit: contain;
    }
`,mt=p.button`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 8px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,ht=p.div`
    position: relative;
    display: inline-flex;
`,gt=p.div`
    position: absolute;
    z-index: 40;
    top: calc(100% + 6px);
    right: 0;
    display: flex;
    flex-direction: column;
    min-width: 150px;
    padding: 5px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-float);
`,_t=p.button`
    padding: 6px 10px;
    border: 0;
    border-radius: 7px;
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,vt=p.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,yt=p.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
    animation: yafm-overview-in 460ms cubic-bezier(0.22, 1, 0.36, 1) both;

    @keyframes yafm-overview-in {
        from {
            opacity: 0;
            transform: translateY(7px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`,bt=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    /* Headers without a trailing action are shorter than one with a clear/open button, which
       would move their panel bodies a few pixels up. Keep every head one height so each row's
       panel cards start on the same line. */
    min-height: 26px;
`,xt=p.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,St=p.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Ct=p.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,wt=p.input`
    width: 100%;
    max-width: 190px;
    padding: 3px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    outline: 0;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 13px;
    font-weight: 600;

    &:focus {
        border-color: var(--border-color-focus);
    }
`,H=p.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,U=p.div`
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    overflow: hidden;
    padding: 11px 13px;
    border: 1px solid ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-md);
    background: ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`var(--bg-card)`};
    color: var(--text-primary);
    font: inherit;
    text-align: left;
    cursor: ${({$plain:e})=>e?`default`:`pointer`};
    /* A card is one place, not a paragraph: dragging across the grid picks cards instead of
       painting their names and paths blue. */
    user-select: none;
    transition: background 130ms ease, border-color 130ms ease, transform 140ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 140ms ease;

    ${({$selected:e})=>e?`box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);`:``}
    &:hover {
        border-color: ${({$plain:e})=>e?`var(--border-color)`:`var(--border-color-hover)`};
        background: ${({$plain:e})=>e?`var(--bg-card)`:`var(--bg-card-hover)`};
        box-shadow: ${({$plain:e})=>e?`none`:`0 8px 20px rgba(0, 0, 0, 0.22)`};
        transform: ${({$plain:e})=>e?`none`:`translateY(-1px)`};
    }
`,W=p.span`
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    border-radius: 8px;
    background: rgba(var(--accent-secondary-rgb), 0.16);
    color: var(--accent-primary);

    img {
        width: 18px;
        height: 18px;
        object-fit: contain;
    }
`,G=p.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,K=p.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,q=p.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,J=p.button`
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    overflow: hidden;
    min-height: ${({$height:e})=>e?`${e}px`:`0`};
    padding: 7px 10px;
    border: 1px solid ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$selected:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    text-align: left;
    cursor: pointer;
    /* The same rule as a card: a row is an entry of a list, so a drag over the panel selects
       entries and never the words written in them. */
    user-select: none;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }
`,Y=p.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,Tt=p.button`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: ${({$row:e})=>e?`7px 10px`:`11px 13px`};
    border: 1px dashed var(--border-color-hover);
    border-radius: ${({$row:e})=>e?`var(--radius-sm)`:`var(--radius-md)`};
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    text-align: left;
    cursor: pointer;
    /* The placeholder entry sits in the same list, so it follows the same rule. */
    user-select: none;

    strong {
        font-size: ${({$row:e})=>e?`12.5px`:`13px`};
        font-weight: ${({$row:e})=>e?500:600};
    }

    &:hover {
        border-color: var(--border-color-focus);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,Et=p.span`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,Dt=p.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,Ot=p.span`
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-width: 0;
    color: var(--text-primary);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);

    svg {
        color: inherit;
        opacity: 0.9;
    }
`,kt=p.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: right;
    opacity: 0.85;
    transition: color 130ms ease;
`,At=p(K)`
    color: inherit;
    opacity: 0.8;
`,jt=p.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,Mt=p.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,Nt=p.button`
    display: inline-grid;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: inherit;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-secondary-rgb), 0.22);
    }
`,Pt=p.button`
    position: ${({$inline:e})=>e?`static`:`absolute`};
    top: 5px;
    right: 5px;
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: rgba(148, 163, 184, 0.18);
    color: var(--text-secondary);
    cursor: pointer;

    &:hover {
        background: rgba(239, 68, 68, 0.25);
        color: #fca5a5;
    }
`,Ft=p.button`
    display: inline-grid;
    place-items: center;
    width: 16px;
    height: 16px;
    margin-left: 4px;
    padding: 0;
    border: 0;
    border-radius: 4px;
    background: transparent;
    color: var(--text-muted);
    opacity: 0.55;
    vertical-align: -3px;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-secondary-rgb), 0.28);
        color: #c7d2fe;
        opacity: 1;
    }
`,X=p.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`;function It({panel:e}){let t=d(),{drives:n,editing:r,platform:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c,driveRename:l,setDriveRename:u,startDriveRename:f,applyDriveRename:p}=V();if(n.length===0)return(0,R.jsx)(X,{children:t(`no_drives_are_available`)});let m=i===`windows`,h=n.map(n=>{let i=st(n),d=i&&n.totalSize>0?1-n.freeSpace/n.totalSize:0,h=Math.round(Math.min(Math.max(d,0),1)*100),g=ne(d),_=i?(0,R.jsx)(Et,{"aria-hidden":`true`,children:(0,R.jsx)(Dt,{style:{width:`${h}%`,background:g}})}):null,v=l?.drive.name===n.name,y=v?(0,R.jsx)(lt,{maxLength:32,onCancel:()=>u(null),onChange:e=>u({drive:n,label:e}),onCommit:()=>void p(),value:l?.label??``}):(0,R.jsx)(R.Fragment,{children:D(n)}),b=!v&&r&&m&&i&&(0,R.jsx)(Ft,{onClick:e=>{e.stopPropagation(),f(n)},title:t(`rename_volume`),type:`button`,children:(0,R.jsx)(C,{size:11})}),x=i?(0,R.jsx)(At,{children:t(`free_free_of_total`,{free:te(n.freeSpace),total:te(n.totalSize)})}):(0,R.jsx)(At,{children:ct(n)});return e.view===`grid`?(0,R.jsxs)(U,{$plain:!1,$selected:a===n.name,onClick:e=>{!v&&o(n.name,!0)||v||s(n.name,A(e))},onDoubleClick:()=>!v&&s(n.name,!1),onContextMenu:e=>!v&&c(e,n.name,!0),title:n.name,children:[_,(0,R.jsxs)(Ot,{children:[(0,R.jsx)(W,{children:(0,R.jsx)(z,{drive:n,size:18})}),(0,R.jsxs)(G,{children:[(0,R.jsxs)(`strong`,{children:[y,v&&re(n),b]}),x]}),i&&(0,R.jsxs)(kt,{$ink:w(d),children:[h,`%`]})]})]},n.name):(0,R.jsxs)(J,{as:v?`div`:`button`,$selected:a===n.name,onClick:v?void 0:e=>{o(n.name,!0)||s(n.name,A(e))},onDoubleClick:v?void 0:()=>s(n.name,!1),onContextMenu:v?void 0:e=>c(e,n.name,!0),title:n.name,type:v?void 0:`button`,children:[_,(0,R.jsxs)(Ot,{children:[(0,R.jsx)(z,{drive:n,size:18}),(0,R.jsxs)(Y,{children:[(0,R.jsxs)(`strong`,{children:[y,v&&re(n),b]}),x]}),i&&(0,R.jsxs)(kt,{$ink:w(d),children:[h,`%`]})]})]},n.name)});return e.view===`grid`?(0,R.jsx)(H,{children:h}):(0,R.jsx)(q,{children:h})}function Lt({editing:e=!1,renaming:t=!1}={}){return!e&&!t}function Rt(e,n,r){return[{label:e(`open`),icon:(0,R.jsx)(u,{size:14}),onSelect:n},{label:e(`open_in_new_tab`),icon:(0,R.jsx)(t,{size:14}),onSelect:r}]}function zt(e,n){let r=n.local??!0,o=[{label:e(`open`),icon:(0,R.jsx)(u,{size:14}),onSelect:n.onOpen}];return n.onOpenInNewTab&&o.push({label:e(`open_in_new_tab`),icon:(0,R.jsx)(t,{size:14}),onSelect:n.onOpenInNewTab}),r&&(o.push({label:e(`copy_as_path`),icon:(0,R.jsx)(c,{size:14}),separatorBefore:!0,onSelect:()=>void xe(n.path)}),n.isDirectory&&o.push({label:e(`open_in_terminal`),icon:(0,R.jsx)(a,{size:14}),onSelect:()=>void pe(n.path)}),n.favorite&&o.push({label:e(n.favorite.active?`remove_from_favorites`:`add_to_favorites`),icon:n.favorite.active?(0,R.jsx)(v,{size:14}):(0,R.jsx)(b,{size:14}),onSelect:n.favorite.onSelect})),n.remove&&o.push({label:e(n.remove.label),icon:(0,R.jsx)(i,{size:14}),onSelect:n.remove.onSelect}),r&&o.push({label:e(n.platform===`windows`?`show_in_explorer`:`show_in_file_manager`),icon:(0,R.jsx)(s,{size:14}),separatorBefore:!0,onSelect:()=>void fe(n.path)},{label:e(`properties`),icon:(0,R.jsx)(l,{size:14}),onSelect:()=>void de([n.path])}),o}function Bt({panel:e}){let n=d(),r=P(),{settings:a,save:o,editing:s,selectedPath:c,pickCard:l,onOpen:u,openCardMenu:f}=V(),p=a?.favorites??[],m=async e=>{await o({favorites:p.filter(t=>t.path!==e)})},h=async(e,t)=>{e&&!p.some(t=>O(t.path,e))&&await o({favorites:[...p,{path:e,name:E(e)||e,isDirectory:t}]})},g=(e,t,n)=>{s||l(t,n)||(n?u(t,A(e)):k(t))},_=s?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(Tt,{$row:e.view===`list`,onClick:()=>void me().then(e=>h(e,!1)),title:n(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,R.jsx)(t,{size:15}):(0,R.jsx)(W,{children:(0,R.jsx)(t,{size:15})}),e.view===`list`?(0,R.jsxs)(Y,{children:[(0,R.jsx)(`strong`,{children:n(`add_file`)}),(0,R.jsx)(K,{children:n(`pin_any_file_here`)})]}):(0,R.jsxs)(G,{children:[(0,R.jsx)(`strong`,{children:n(`add_file`)}),(0,R.jsx)(K,{children:n(`pin_any_file_here`)})]})]}),(0,R.jsxs)(Tt,{$row:e.view===`list`,onClick:()=>void ve().then(e=>h(e,!0)),title:n(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,R.jsx)(t,{size:15}):(0,R.jsx)(W,{children:(0,R.jsx)(t,{size:15})}),e.view===`list`?(0,R.jsxs)(Y,{children:[(0,R.jsx)(`strong`,{children:n(`add_folder`)}),(0,R.jsx)(K,{children:n(`pin_any_folder_here`)})]}):(0,R.jsxs)(G,{children:[(0,R.jsx)(`strong`,{children:n(`add_folder`)}),(0,R.jsx)(K,{children:n(`pin_any_folder_here`)})]})]})]}):null;return p.length===0&&!s?(0,R.jsx)(X,{children:n(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,R.jsxs)(H,{children:[p.map(e=>{let t=j(r,e.path);return(0,R.jsxs)(U,{$plain:s,$selected:c===e.path,onClick:t=>g(t,e.path,e.isDirectory),onDoubleClick:()=>!s&&u(e.path,!1),onContextMenu:t=>Lt({editing:s})&&f(t,e.path,e.isDirectory),title:e.path,children:[s&&(0,R.jsx)(Pt,{onClick:t=>{t.stopPropagation(),m(e.path)},title:n(`remove_from_favorites`),type:`button`,children:(0,R.jsx)(i,{size:11})}),(0,R.jsx)(W,{children:t&&r.useIcons?(0,R.jsx)(M,{place:t,size:18}):(0,R.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,R.jsxs)(G,{children:[(0,R.jsx)(`strong`,{children:t?.name||e.name}),(0,R.jsx)(K,{children:e.path})]})]},e.path)}),_]}):(0,R.jsxs)(q,{children:[p.map(e=>{let t=j(r,e.path);return(0,R.jsxs)(J,{$selected:c===e.path,onClick:t=>g(t,e.path,e.isDirectory),onDoubleClick:()=>!s&&u(e.path,!1),onContextMenu:t=>Lt({editing:s})&&f(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&r.useIcons?(0,R.jsx)(M,{place:t,size:15}):(0,R.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,R.jsxs)(Y,{children:[(0,R.jsx)(`strong`,{children:t?.name||e.name}),(0,R.jsx)(K,{children:e.path})]}),s&&(0,R.jsx)(Pt,{$inline:!0,onClick:t=>{t.stopPropagation(),m(e.path)},title:n(`remove_from_favorites`),type:`button`,children:(0,R.jsx)(i,{size:11})})]},e.path)}),_]})}function Vt({panel:e}){let{homePath:t,settings:n,panelSizes:r,visibilityVersion:i,openCardMenu:a,onOpen:o,onPick:s,onSelectionChange:c}=V(),l=r[e.id]??he();return(0,R.jsx)(Gt,{gridSize:l.gridSize,iconSize:l.iconSize,mode:e.view,onContextMenu:a,onOpen:o,onPick:s,onSelectionChange:c,path:e.path??t,showCheckboxes:n?.showCheckboxes??oe().showCheckboxes,visibilityVersion:i})}var Ht=p(Fe)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,Ut=p(Be)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Wt=p(je)`
    user-select: none;
`;function Gt({path:e,mode:t,iconSize:r,gridSize:i,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:c,showCheckboxes:l,visibilityVersion:u}){let p=d(),[m,h]=(0,B.useState)(null),[g,_]=(0,B.useState)(()=>new Set),v=(0,B.useRef)(null),y=P();(0,B.useEffect)(()=>{e&&(h(null),le(e).then(h,()=>h(null)))},[e,u]),(0,B.useEffect)(()=>{if(f.available)return ie(`fs.changed`,t=>{typeof t?.path==`string`&&O(t.path,e)&&le(e,!1,!1,0,void 0,void 0,!0).then(h,()=>void 0)})},[e]),(0,B.useEffect)(()=>_(new Set),[e]);let b=(0,B.useMemo)(()=>m?Se(m.entries,we,e=>e):[],[m]),x=(0,B.useMemo)(()=>b.flatMap(e=>e.items.map(e=>e.fullPath)),[b]);if((0,B.useEffect)(()=>c?.([...g]),[g,c]),!m)return(0,R.jsx)(X,{children:p(`reading`)});let S=x.length>0&&g.size>=x.length,C=g.size>0&&!S,w=Math.max(34,r+14),ee=(e,t)=>{let n=e.ctrlKey||e.metaKey;_(r=>{if(e.shiftKey&&v.current!==null){let e=x.indexOf(v.current),i=x.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(x[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),v.current=t,e}return v.current=t,new Set([t])})},ne=e=>{v.current=e,_(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},T=(e,t)=>{_(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},re=()=>{S?_(new Set):(v.current=x[0]??null,_(new Set(x)))},E=(e,t)=>{t.isDirectory?a(t.fullPath,A(e)):s?s(t.fullPath):k(t.fullPath)},D=e=>{let t=Te(e.name,e.isDirectory,null,p);if(!e.isDirectory)return p(`type_size`,{type:t,size:te(e.size)});let n=m.counts[e.name];return n===void 0?t:p(`type_count_items`,{type:t,count:n})},ae=e=>{let t=j(y,e.fullPath),r=g.has(e.fullPath);return(0,R.jsxs)(Me,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:r,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>ee(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>E(t,e),title:e.name,children:[l&&(0,R.jsx)(Ut,{$checked:r,onClick:t=>{t.stopPropagation(),ne(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:p(r?`deselect`:`select`),type:`button`,children:r&&(0,R.jsx)(n,{size:10})}),(0,R.jsx)(Ve,{children:(0,R.jsx)(Oe,{children:t&&y.useIcons?(0,R.jsx)(M,{place:t,size:He(i)}):(0,R.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:He(i)})})}),(0,R.jsxs)(Wt,{children:[(0,R.jsx)(Ae,{children:t?.name||e.name}),(0,R.jsx)(Ue,{children:D(e)})]})]},e.fullPath)},oe=e=>{let t=j(y,e.fullPath),i=g.has(e.fullPath);return(0,R.jsxs)(J,{as:`div`,$height:w,$selected:i,"data-path":e.fullPath,onClick:t=>ee(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>E(t,e),title:e.name,children:[l&&(0,R.jsx)(Be,{$checked:i,onClick:t=>{t.stopPropagation(),ne(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:p(i?`deselect`:`select`),type:`button`,children:i&&(0,R.jsx)(n,{size:10})}),t&&y.useIcons?(0,R.jsx)(M,{place:t,size:r}):(0,R.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:r}),(0,R.jsxs)(Y,{children:[(0,R.jsx)(`strong`,{children:t?.name||e.name}),(0,R.jsx)(K,{children:D(e)})]})]},e.fullPath)};return(0,R.jsx)(Ht,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||_(new Set)},children:m.entries.length===0?(0,R.jsx)(X,{children:p(`this_folder_is_empty`)}):(0,R.jsxs)(R.Fragment,{children:[l&&(0,R.jsxs)(Re,{children:[(0,R.jsx)(Pe,{$checked:S,$partial:C,"aria-label":p(S?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),re()},title:p(S?`select_none`:`select_all`),type:`button`,children:S?(0,R.jsx)(n,{size:10}):C?(0,R.jsx)(ze,{}):null}),(0,R.jsx)(`span`,{children:p(S?`select_none`:`select_all`)})]}),b.map(e=>{let r=e.items.map(e=>e.fullPath),a=r.filter(e=>g.has(e)).length,o=r.length>0&&a===r.length;return(0,R.jsxs)(Ie,{children:[(0,R.jsxs)(Ne,{children:[l&&(0,R.jsx)(Pe,{$checked:o,$partial:a>0&&!o,"aria-label":p(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),T(r,!o)},title:p(o?`select_none`:`select_all`),type:`button`,children:o?(0,R.jsx)(n,{size:10}):a>0?(0,R.jsx)(ze,{}):null}),p(e.label),(0,R.jsx)(Le,{children:e.items.length}),(0,R.jsx)(ke,{})]}),t===`grid`?(0,R.jsx)(De,{$size:i,children:e.items.map(ae)}):(0,R.jsx)(q,{children:e.items.map(oe)})]},e.id)})]})})}function Kt({panel:e}){let t=d(),n=P(),{historyVersion:r,selectCards:i,onOpen:a,onSelectionChange:o,openCardMenu:s}=V(),[c,l]=(0,B.useState)(null),[u,f]=(0,B.useState)(null),p=e=>i?(f(e),o?.([e]),!0):!1;if((0,B.useEffect)(()=>{ue().then(l,()=>l([]))},[r]),!c)return(0,R.jsx)(X,{children:t(`reading`)});if(c.length===0)return(0,R.jsx)(X,{children:t(`folders_you_open_often_show_up_here`)});let m=e=>ee(t,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e.view===`grid`?(0,R.jsx)(H,{children:c.map(e=>{let t=j(n,e.path);return(0,R.jsxs)(U,{$plain:!1,$selected:u===e.path,onClick:t=>{p(e.path)||a(e.path,A(t))},onDoubleClick:()=>a(e.path,!1),onContextMenu:t=>s(t,e.path,!0),title:e.path,children:[(0,R.jsx)(W,{children:t&&n.useIcons?(0,R.jsx)(M,{place:t,size:18}):(0,R.jsx)(N,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,R.jsxs)(G,{children:[(0,R.jsx)(`strong`,{children:t?.name||e.name}),(0,R.jsx)(K,{children:m(e)})]})]},e.path)})}):(0,R.jsx)(q,{children:c.map(e=>{let t=j(n,e.path);return(0,R.jsxs)(J,{$selected:u===e.path,onClick:t=>{p(e.path)||a(e.path,A(t))},onDoubleClick:()=>a(e.path,!1),onContextMenu:t=>s(t,e.path,!0),title:e.path,type:`button`,children:[t&&n.useIcons?(0,R.jsx)(M,{place:t,size:15}):(0,R.jsx)(N,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,R.jsxs)(Y,{children:[(0,R.jsx)(`strong`,{children:t?.name||e.name}),(0,R.jsx)(K,{children:m(e)})]})]},e.path)})})}function qt({panel:e}){let n=d(),{places:r,editing:a,settings:o,selectedPath:s,readOnly:c,pickCard:l,onOpen:u,openCardMenu:f,setIconEditor:p,isPlaceIconOpen:m,setPlaceIcon:h,placeRename:g,setPlaceRename:_,renamePlaceName:v,placeDrop:y,addPlace:b,removePlace:x}=V(),S=Ye(e,r,o),w=(t,r)=>f(t,r,!0,c?void 0:[{label:n(`remove_from_quick_access`),icon:(0,R.jsx)(i,{size:14}),onSelect:()=>void x(e,r)}]);return!a&&S.length===0?(0,R.jsx)(X,{children:n(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,R.jsxs)(H,{children:[S.map(t=>(0,R.jsxs)(U,{$plain:a,$selected:s===t.path,...y(e,t.path),onClick:e=>{!a&&!l(t.path,!0)&&u(t.path,A(e))},onDoubleClick:()=>!a&&u(t.path,!1),onContextMenu:e=>Lt({editing:a})&&w(e,t.path),title:t.path,children:[a&&(0,R.jsx)(Pt,{onClick:n=>{n.stopPropagation(),x(e,t.path)},title:n(`remove_from_quick_access`),type:`button`,children:(0,R.jsx)(i,{size:11})}),(0,R.jsxs)(Mt,{children:[a?(0,R.jsx)(Nt,{onClick:e=>{e.stopPropagation(),p(m(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:n(`change_icon`),type:`button`,children:(0,R.jsx)(W,{children:(0,R.jsx)(M,{place:t})})}):(0,R.jsx)(W,{children:(0,R.jsx)(M,{place:t})}),m(t.path)&&(0,R.jsx)(We,{onPick:e=>void h(t.path,e),value:o?.placeIcons?.[t.path]??t.icon})]}),(0,R.jsxs)(G,{children:[g?.path===t.path?(0,R.jsx)(`strong`,{children:(0,R.jsx)(lt,{onCancel:()=>_(null),onChange:e=>_({path:t.path,name:e}),onCommit:()=>void v(t.path,g?.name??``),value:g?.name??``})}):(0,R.jsxs)(`strong`,{children:[t.name,a&&(0,R.jsx)(Ft,{onClick:e=>{e.stopPropagation(),p(null),_({path:t.path,name:t.name})},title:n(`rename_folder`),type:`button`,children:(0,R.jsx)(C,{size:11})})]}),(0,R.jsx)(K,{children:t.path})]})]},t.path)),a&&(0,R.jsxs)(Tt,{onClick:()=>void b(e),title:n(`pin_a_folder_here`),type:`button`,children:[(0,R.jsx)(W,{children:(0,R.jsx)(t,{size:15})}),(0,R.jsxs)(G,{children:[(0,R.jsx)(`strong`,{children:n(`add_folder`)}),(0,R.jsx)(K,{children:n(`pin_a_directory_here`)})]})]})]}):(0,R.jsxs)(q,{children:[S.map(t=>(0,R.jsxs)(J,{$selected:s===t.path,...y(e,t.path),onClick:e=>{!a&&!l(t.path,!0)&&u(t.path,A(e))},onDoubleClick:()=>!a&&u(t.path,!1),onContextMenu:e=>Lt({editing:a})&&w(e,t.path),title:t.path,type:`button`,children:[(0,R.jsxs)(Mt,{children:[a?(0,R.jsx)(Nt,{onClick:e=>{e.stopPropagation(),p(m(t.path)?null:{kind:`place`,id:t.path})},onPointerDown:e=>e.stopPropagation(),title:n(`change_icon`),type:`button`,children:(0,R.jsx)(M,{place:t,size:15})}):(0,R.jsx)(M,{place:t,size:15}),m(t.path)&&(0,R.jsx)(We,{onPick:e=>void h(t.path,e),value:o?.placeIcons?.[t.path]??t.icon})]}),(0,R.jsxs)(Y,{children:[g?.path===t.path?(0,R.jsx)(`strong`,{children:(0,R.jsx)(lt,{onCancel:()=>_(null),onChange:e=>_({path:t.path,name:e}),onCommit:()=>void v(t.path,g?.name??``),value:g?.name??``})}):(0,R.jsxs)(`strong`,{children:[t.name,a&&(0,R.jsx)(Ft,{onClick:e=>{e.stopPropagation(),p(null),_({path:t.path,name:t.name})},title:n(`rename_folder`),type:`button`,children:(0,R.jsx)(C,{size:11})})]}),(0,R.jsx)(K,{children:t.path})]}),a&&(0,R.jsx)(Pt,{$inline:!0,onClick:n=>{n.stopPropagation(),x(e,t.path)},title:n(`remove_from_quick_access`),type:`button`,children:(0,R.jsx)(i,{size:11})})]},t.path)),a&&(0,R.jsxs)(Tt,{$row:!0,onClick:()=>void b(e),title:n(`pin_a_folder_here`),type:`button`,children:[(0,R.jsx)(t,{size:15}),(0,R.jsxs)(Y,{children:[(0,R.jsx)(`strong`,{children:n(`add_folder`)}),(0,R.jsx)(K,{children:n(`pin_a_directory_here`)})]})]})]})}function Jt({panel:e}){let t=d(),n=P(),{recent:r,recentLimit:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c}=V();if(r.length===0)return(0,R.jsx)(X,{children:t(`files_and_folders_you_open_show_up_here`)});let l=r.slice(0,i);return e.view===`grid`?(0,R.jsx)(H,{children:l.map(e=>{let t=j(n,e.path);return(0,R.jsxs)(U,{$plain:!1,$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,A(t)):k(e.path))},onDoubleClick:()=>s(e.path,!1),onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,children:[(0,R.jsx)(W,{children:t&&n.useIcons?(0,R.jsx)(M,{place:t,size:18}):(0,R.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,R.jsxs)(G,{children:[(0,R.jsx)(`strong`,{children:t?.name||e.name}),(0,R.jsx)(K,{children:e.path})]})]},e.path)})}):(0,R.jsx)(q,{children:l.map(e=>{let t=j(n,e.path);return(0,R.jsxs)(J,{$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,A(t)):k(e.path))},onDoubleClick:()=>s(e.path,!1),onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?(0,R.jsx)(M,{place:t,size:15}):(0,R.jsx)(N,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,R.jsxs)(Y,{children:[(0,R.jsx)(`strong`,{children:t?.name||e.name}),(0,R.jsx)(K,{children:e.path})]})]},e.path)})})}function Yt(){let t=d(),{onOpen:n,platform:i}=V(),[a,o]=(0,B.useState)([]),[s,c]=(0,B.useState)(null),[l,u]=(0,B.useState)(``),[p,m]=(0,B.useState)(null);(0,B.useEffect)(()=>{if(f.available)return be().then(o,()=>void 0),f.on(e=>{e.type===`share.peers`&&ye().then(o,()=>void 0)})},[]);let h=async e=>{c(e.id);try{await _e(e.host,e.port)}finally{c(null)}},g=async()=>{let e=l.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){c(`manual`);try{await _e(n,r)}finally{c(null)}}};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(Xt,{children:[(0,R.jsxs)(Zt,{children:[(0,R.jsx)(Qt,{onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&g()},placeholder:t(`address_e_g_192_168_1_20_45701`),value:l}),(0,R.jsx)(rn,{disabled:s!==null||!l.includes(`:`),onClick:()=>void g(),type:`button`,children:t(s===`manual`?`pairing`:`pair_by_address`)})]}),a.length===0&&(0,R.jsx)(X,{children:t(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),a.map(i=>(0,R.jsxs)($t,{children:[(0,R.jsxs)(en,{children:[(0,R.jsx)(r,{size:14}),(0,R.jsx)(tn,{title:i.host,children:i.name}),(0,R.jsx)(nn,{$online:i.online,filled:!0,padding:`1px 7px`,size:9.5,children:i.paired?i.online?t(`paired`):t(`offline`):t(`not_paired`)}),!i.paired&&i.online&&(0,R.jsx)(rn,{disabled:s===i.id,onClick:()=>void h(i),type:`button`,children:s===i.id?t(`pairing`):t(`pair`)})]}),i.paired&&i.shares.length===0&&(0,R.jsx)(K,{children:t(`no_folders_are_shared_with_the_app_on_this_device`)}),i.shares.map(t=>(0,R.jsxs)(J,{onClick:e=>n(T(i.id,t.id),A(e)),onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),m({x:e.clientX,y:e.clientY,location:T(i.id,t.id)})},title:`${i.name} · ${t.name}`,type:`button`,children:[(0,R.jsx)(r,{size:14}),(0,R.jsxs)(Y,{children:[(0,R.jsx)(`strong`,{children:t.name}),(0,R.jsx)(K,{children:i.name})]}),(0,R.jsx)(e,{size:12})]},t.id))]},i.id))]}),p&&(0,R.jsx)(Ce,{items:zt(t,{path:p.location,isDirectory:!0,local:!1,platform:i,onOpen:()=>n(p.location,!1),onOpenInNewTab:()=>n(p.location,!0)}),onClose:()=>m(null),x:p.x,y:p.y})]})}var Xt=p.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,Zt=p.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Qt=p.input`
    flex: 1;
    min-width: 0;
    height: 28px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11px;
    outline: none;

    &:focus {
        border-color: var(--border-color-focus);
    }

    &::placeholder {
        color: var(--text-muted);
    }
`,$t=p.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${y}
`,en=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,tn=p.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nn=p(Ee)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,rn=p.button`
    padding: 3px 10px;
    border: 1px solid var(--border-color-focus);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.12);
    color: var(--text-primary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.22);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;function an({panel:e}){let t=d(),{drives:n,selectedPath:r,pickCard:i,onOpen:a,openCardMenu:o}=V(),s=e.kind,c=n.filter(e=>e.kind===s);return c.length===0?(0,R.jsx)(X,{children:t(s===`network`?`no_network_locations_are_available`:s===`cloud`?`no_cloud_locations_are_available`:`no_wsl_distributions_are_available`)}):e.view===`grid`?(0,R.jsx)(H,{children:c.map(e=>(0,R.jsx)(U,{$plain:!1,$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,A(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,children:(0,R.jsxs)(Ot,{children:[(0,R.jsx)(W,{children:(0,R.jsx)(z,{drive:e,size:18})}),(0,R.jsxs)(G,{children:[(0,R.jsx)(`strong`,{children:D(e)}),(0,R.jsx)(At,{children:ct(e)})]})]})},e.name))}):(0,R.jsx)(q,{children:c.map(e=>(0,R.jsx)(J,{$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,A(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,type:`button`,children:(0,R.jsxs)(Ot,{children:[(0,R.jsx)(z,{drive:e,size:18}),(0,R.jsxs)(Y,{children:[(0,R.jsx)(`strong`,{children:D(e)}),(0,R.jsx)(At,{children:ct(e)})]})]})},e.name))})}function on(){let e=d(),{onRecentCleared:t}=V();return(0,R.jsx)(mt,{onClick:()=>void se().then(t),title:e(`clear`),type:`button`,children:e(`clear`)})}function sn(){let e=d(),{onHistoryChanged:t}=V();return(0,R.jsx)(mt,{onClick:()=>void ce().then(()=>t?.()),title:e(`clear_the_frequent_list`),type:`button`,children:e(`clear`)})}function cn({panel:e}){let t=d(),{homePath:n,onOpen:r}=V();return(0,R.jsx)(mt,{onClick:()=>r(e.path??n),title:t(`open_folder`),type:`button`,children:t(`open`)})}var ln=(0,B.createContext)(null);function Z(){let e=(0,B.useContext)(ln);if(!e)throw Error(`Sidebar panel components must be rendered inside Sidebar.`);return e}var un=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function dn(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{un(t)&&e(t)}}}function fn(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}var pn=p.aside`
    position: absolute;
    z-index: 20;
    top: 8px;
    bottom: 8px;
    left: 8px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 52px;
    padding: 10px 8px;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), 0.78);
    backdrop-filter: blur(16px) saturate(115%);
    -webkit-backdrop-filter: blur(16px) saturate(115%);
    box-shadow: var(--shadow-float);
    transition: width 150ms ease, padding 150ms ease, box-shadow 150ms ease, background 150ms ease;

    html.has-wallpaper & {
        background: rgba(var(--bg-rgb), 0.52);
    }

    &::-webkit-scrollbar {
        display: none;
    }

    &:hover,
    &:focus-within {
        width: 228px;
        padding: 10px 10px;
        background: rgba(var(--bg-rgb), 0.90);
        box-shadow: var(--shadow-menu), 0 0 28px rgba(var(--accent-secondary-rgb), 0.06);
        overflow-y: auto;
        scrollbar-width: none;
    }

    &:not(:hover):not(:focus-within) ${()=>bn} {
        display: none;
    }

    &:hover ${()=>$},
    &:focus-within ${()=>$} {
        opacity: 1;
    }
`,mn=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,hn=p(mn)`
    margin-top: auto;
`,gn=p.div`
    display: flex;
    flex-direction: column;
`,_n=p.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${pn}:hover ${gn}:hover > &,
    ${pn}:focus-within ${gn}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,vn=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-height: 0;
    max-height: 40vh;
    padding-left: 10px;
    overflow-y: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        width: 0;
    }
`,Q=p.button`
    position: relative;
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    padding: 7px 8px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 12.5px;
    text-align: left;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease, transform 130ms ease;

    &::before {
        content: "";
        position: absolute;
        z-index: 2;
        left: -1px;
        top: 50%;
        width: 2px;
        height: 0;
        border-radius: 2px;
        background: var(--accent-primary);
        transform: translateY(-50%);
        transition: height 160ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    ${({$active:e})=>e&&`&::before { height: 56%; }`}
    svg {
        flex-shrink: 0;
        color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
        transition: color 130ms ease, transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
        transform: scale(${({$active:e})=>e?1.08:1});
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        border-color: var(--border-color);
        color: var(--text-primary);

        svg {
            transform: scale(1.08);
        }
    }

    &:active {
        transform: scale(0.99);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,yn=p.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;

    img {
        width: 16px;
        height: 16px;
        object-fit: contain;
    }
`,$=p.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bn=p.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,xn=p.span`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,Sn=p.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,Cn=p.span`
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    min-width: 0;
    color: var(--text-primary);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);

    svg {
        color: inherit;
        opacity: 0.9;
    }
`,wn=p($)`
    flex: 1;
`,Tn=p.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,En=p.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Dn=p.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    opacity: 0.85;
    transition: color 130ms ease;
`,On=p(bn)`
    color: inherit;
    opacity: 0.78;
`;function kn({children:e}){return(0,R.jsx)(Q,{as:`div`,$active:!1,children:(0,R.jsx)($,{children:e})})}function An({path:e,name:t,isDirectory:n=!1,active:r=!1,trackActive:i=!1,label:a,icon:o,title:s,onActivate:c,onPathMenu:l}){let u=P(),d=j(u,e),f=o??(d&&u.useIcons?(0,R.jsx)(M,{place:d}):(0,R.jsx)(N,{isDirectory:n,name:t,path:e,size:18}));return(0,R.jsxs)(Q,{$active:r,"data-sidebar-active":i&&r?`true`:void 0,onClick:c,...dn(l),title:s??e,type:`button`,children:[f,(0,R.jsx)($,{children:a??(d?.name||t)})]})}function jn({drive:e,active:t,trackActive:n=!1,showUsage:r=!1,onActivate:i,onPathMenu:a}){let o=st(e),s=o&&e.totalSize>0?1-e.freeSpace/e.totalSize:0,c=Math.round(Math.min(Math.max(s,0),1)*100),l=ne(s),u=r&&o;return(0,R.jsxs)(Q,{$active:t,"data-sidebar-active":n&&t?`true`:void 0,onClick:i,...dn(a),title:e.name,type:`button`,children:[u&&(0,R.jsx)(xn,{"aria-hidden":`true`,children:(0,R.jsx)(Sn,{style:{width:`${c}%`,background:l}})}),(0,R.jsxs)(Cn,{children:[(0,R.jsx)(z,{drive:e}),(0,R.jsxs)(wn,{children:[(0,R.jsxs)(Tn,{children:[(0,R.jsx)(En,{children:D(e)}),u&&(0,R.jsxs)(Dn,{$ink:w(s),children:[c,`%`]})]}),(0,R.jsx)(On,{children:u?`${te(e.freeSpace)} free`:ct(e)})]})]})]})}function Mn(){let{drives:e,currentPath:t,showFiles:n,onNavigate:r,openPathMenu:i}=Z();return(0,R.jsx)(R.Fragment,{children:e.map(e=>(0,R.jsx)(jn,{drive:e,active:n&&O(t,e.name),showUsage:!0,onActivate:t=>r(e.name,A(t)),onPathMenu:t=>i(t,e.name,!0,{favorite:!1,onOpen:()=>r(e.name,!1),onOpenInNewTab:()=>r(e.name,!0)})},e.name))})}function Nn(){let e=d(),{settings:t,onNavigate:n,openPathMenu:r}=Z(),i=t?.favorites??[];return i.length===0?(0,R.jsx)(kn,{children:e(`no_favorites_yet`)}):(0,R.jsx)(R.Fragment,{children:i.map(e=>(0,R.jsx)(An,{path:e.path,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.path,A(t)):void k(e.path),onPathMenu:t=>r(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?n(e.path,!1):void k(e.path),onOpenInNewTab:e.isDirectory?()=>n(e.path,!0):void 0})},e.path))})}var Pn=10,Fn=40;function In({panel:e}){let{homePath:t,onNavigate:n,openPathMenu:r}=Z(),i=e.path||t,[a,o]=(0,B.useState)(null);(0,B.useEffect)(()=>{i&&(o(null),le(i,!1).then(o,()=>o(null)))},[i]),(0,B.useEffect)(()=>{if(i&&f.available)return ie(`fs.changed`,e=>{typeof e?.path==`string`&&O(e.path,i)&&le(i,!1,!1,0,void 0,void 0,!0).then(o,()=>void 0)})},[i]);let s=a?.entries??[],c=s.filter(e=>e.isDirectory).slice(0,Pn),l=s.filter(e=>!e.isDirectory).slice(0,Fn),u=e=>{let t=()=>e.isDirectory?n(e.fullPath,!1):void k(e.fullPath);return(0,R.jsx)(An,{path:e.fullPath,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.fullPath,A(t)):void k(e.fullPath),onPathMenu:i=>r(i,e.fullPath,e.isDirectory,{onOpen:t,onOpenInNewTab:e.isDirectory?()=>n(e.fullPath,!0):void 0})},e.fullPath)};return(0,R.jsxs)(R.Fragment,{children:[c.map(u),l.map(u)]})}function Ln(){let e=d(),{historyVersion:t,onNavigate:n,openPathMenu:r}=Z(),[i,a]=(0,B.useState)(null);return(0,B.useEffect)(()=>{ue().then(a,()=>a([]))},[t]),(0,R.jsx)(R.Fragment,{children:(i??[]).slice(0,15).map(t=>(0,R.jsx)(An,{path:t.path,name:t.name,isDirectory:!0,title:ee(e,t.count,`k_1_visit_path`,`count_visits_path`,{path:t.path}),onActivate:e=>n(t.path,A(e)),onPathMenu:e=>r(e,t.path,!0,{onOpen:()=>n(t.path,!1),onOpenInNewTab:()=>n(t.path,!0)})},t.path))})}function Rn({panel:e}){let{places:t,settings:n,currentPath:r,showFiles:i,onNavigate:a,openPathMenu:o,removeQuickPlace:s,onSettingsChanged:c}=Z();return(0,R.jsx)(R.Fragment,{children:Ye(e,t,n).map(t=>{let n=i&&O(r,t.path);return(0,R.jsx)(An,{path:t.path,name:t.name,label:t.name,icon:(0,R.jsx)(M,{place:t}),isDirectory:!0,active:n,trackActive:!0,onActivate:e=>a(t.path,A(e)),onPathMenu:n=>o(n,t.path,!0,{onOpen:()=>a(t.path,!1),onOpenInNewTab:()=>a(t.path,!0),remove:c?{label:`remove_from_quick_access`,onSelect:()=>s(e,t.path)}:void 0})},t.path)})})}function zn(){let{recent:e,recentLimit:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=Z();return(0,R.jsx)(R.Fragment,{children:e.slice(0,t).map(e=>{let t=r&&O(n,e.path);return(0,R.jsx)(An,{path:e.path,name:e.name,isDirectory:e.isDirectory,active:t,onActivate:t=>e.isDirectory?i(e.path,A(t)):void k(e.path),onPathMenu:t=>a(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?i(e.path,!1):void k(e.path),onOpenInNewTab:e.isDirectory?()=>i(e.path,!0):void 0})},e.path)})})}function Bn(){let e=d(),{onNavigate:t,openPathMenu:n}=Z(),[i,a]=(0,B.useState)(null);(0,B.useEffect)(()=>{ye().then(a,()=>a([]))},[]),(0,B.useEffect)(()=>f.on(e=>{e.type===`share.peers`&&ye().then(a,()=>void 0)}),[]);let o=(i??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return o.length===0?(0,R.jsx)(kn,{children:e(`nothing_is_shared_yet`)}):(0,R.jsx)(R.Fragment,{children:o.map(({peer:e,share:i})=>(0,R.jsxs)(Q,{$active:!1,onClick:n=>t(T(e.id,i.id),A(n)),...dn(r=>n(r,T(e.id,i.id),!0,{local:!1,favorite:!1,onOpen:()=>t(T(e.id,i.id),!1),onOpenInNewTab:()=>t(T(e.id,i.id),!0)})),title:`${e.name} · ${i.name}`,type:`button`,children:[(0,R.jsx)(r,{size:16}),(0,R.jsxs)($,{children:[i.name,(0,R.jsx)(bn,{children:e.name})]})]},`${e.id}:${i.id}`))})}function Vn({panel:e}){let{drives:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=Z();return(0,R.jsx)(R.Fragment,{children:t.filter(t=>t.kind===e.kind).map(e=>(0,R.jsx)(jn,{drive:e,active:r&&O(n,e.name),trackActive:!0,onActivate:t=>i(e.name,A(t)),onPathMenu:t=>a(t,e.name,!0,{favorite:!1,onOpen:()=>i(e.name,!1),onOpenInNewTab:()=>i(e.name,!0)})},e.name))})}var Hn={quick:{icon:s,overviewBody:qt,sidebarBody:Rn},recent:{icon:g,overviewBody:Jt,overviewActions:on,sidebarBody:zn},frequent:{icon:h,overviewBody:Kt,overviewActions:sn,sidebarBody:Ln},drives:{icon:o,overviewBody:It,sidebarBody:Mn},folder:{icon:s,overviewBody:Vt,overviewActions:cn,sidebarBody:In},share:{icon:r,overviewBody:Yt,sidebarBody:Bn},favorites:{icon:b,overviewBody:Bt,sidebarBody:Nn},network:{icon:e,overviewBody:an,sidebarBody:Vn},cloud:{icon:m,overviewBody:an,sidebarBody:Vn},wsl:{icon:a,overviewBody:an,sidebarBody:Vn}},Un=Object.fromEntries(I.map(e=>[e,{kind:e,...F[e],...Hn[e]}]));function Wn(e){return Un[e]??Un.folder}var Gn=$e.map(e=>Un[e]);function Kn({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=ae(n);if(r)return(0,R.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?ge[e.icon]:void 0;if(i)return(0,R.jsx)(R.Fragment,{children:i(t)});let a=Wn(e.kind).icon;return(0,R.jsx)(a,{size:t})}export{yt as A,Mt as C,_t as D,gt as E,st as F,it as I,L,wt as M,ft as N,vt as O,V as P,I as R,xt as S,Nt as T,Rt as _,hn as a,bt as b,Q as c,gn as d,_n as f,zt as g,ln as h,pn as i,Ct as j,jt as k,$ as l,dn as m,Gn as n,yn as o,fn as p,Wn as r,vn as s,Kn as t,mn as u,ht as v,pt as w,St as x,mt as y};