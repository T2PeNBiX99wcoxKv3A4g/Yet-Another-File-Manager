import{At as e,Cn as t,D as n,Et as r,H as i,Ht as a,I as o,On as s,P as c,Pt as l,R as u,Rt as d,Tn as f,V as p,Y as m,c as h,ct as g,gn as _,hn as v,i as y,it as b,lt as x,ot as S,s as C,tt as w,yn as T}from"./buttons-BdGfPVuI.js";import{C as E,G as D,K as O,O as k,S as A,U as ee,et as j,g as te,q as ne,rt as re,w as ie}from"./scrollbars-rL5c0pEA.js";import{C as ae,G as oe,Tt as se,a as ce,b as le,j as M,n as ue,o as de,t as fe}from"./ConfirmDialog-cjBG2nLB.js";import{A as pe,i as N,k as me,x as he}from"./dialogs-CJW1jEY2.js";import{A as ge,S as _e,T as ve,f as ye,j as be,o as xe,p as Se,q as P}from"./share-DyxJiyWY.js";import{c as Ce,r as we,s as Te,t as Ee}from"./grouping-CUPgniLK.js";import{_ as De,a as Oe,c as F,g as I,i as ke,l as L,n as Ae,p as je,t as Me}from"./ssh-BzAAbrnb.js";import{t as Ne}from"./atoms-CCyGdX2b.js";import{i as Pe,n as Fe,r as Ie,t as Le}from"./dialog-Btuf-pZ0.js";import{a as Re,t as ze}from"./SelectMenu-D-xfhNRt.js";import{C as Be,_ as Ve,a as He,b as Ue,g as We,h as Ge,i as Ke,l as qe,n as Je,o as Ye,r as Xe,s as Ze,t as Qe,u as $e,v as et,w as tt,y as nt}from"./EntryTiles-BKAKa2E7.js";import{t as rt}from"./IconPicker-DkIVt-NN.js";var it=`home`;function at(e){return e.split(`:`)[0]===it}function ot(e){return e.startsWith(`folder:`)||at(e)?`folder`:e.split(`:`)[0]}function st(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function ct(e,t,n){return e.id===`quick`?t:(e.places??[]).map(e=>{let r=t.find(t=>D(t.path,e));return{name:n?.placeNames?.[e]??r?.name??(A(e)||e),path:e,kind:`folder`,icon:r?.icon??n?.placeIcons?.[e]??null}})}var R=s(f(),1),z=_(),lt=null,ut=null;function dt(e){lt=e}function ft(e){ut=e}function pt(e){return lt?lt(e):Promise.resolve(null)}function mt(e){return ut?ut(e):Promise.resolve(!1)}function ht(e){let t=e.port&&e.port!==22?`:${e.port}`:``;return`${e.username}@${e.host}${t}`}function gt(e){return e.name?.trim()||ht(e)}function _t(e){let t=e.name?.trim(),n=ht(e);return t?`${t} (${n})`:n}var vt={authentication_failed:`Authentication failed. Check the username and password and try again.`,invalid_passphrase:`The passphrase did not unlock the private key. Try again.`,host_key_changed_message:`The host key for {host}:{port} has changed.
New key ({algorithm}): {fingerprint}
Previously trusted: {expected}
Forget the saved host key from the connection menu before connecting again.`,ssh_key_error:`The private key could not be read: {error}`,ssh_connection_failed:`Could not connect to the SSH server: {error}`,ssh_connection_not_found:`That SSH connection no longer exists.`,ssh_unavailable:`SSH connections need the desktop app.`,ssh_invalid_connection:`The SSH connection settings are not valid: {error}`};function yt(e,t){return t?e.replace(/\{(\w+)\}/g,(e,n)=>t[n]===void 0?e:String(t[n])):e}var bt=((e,t)=>yt(vt[e]??e,t));async function xt(e,t=bt){let n=t,r=_t(e),i=e.auth===`key`,a,o,s,c,l=!1,u;for(;;){let t={};i?o!==void 0&&(t.passphrase=o):a!==void 0&&(t.password=a),l&&u&&(t.trustHostKey=!0,t.hostKeyFingerprint=u);let d;try{d=await Me(e.id,t)}catch(e){return await N(n(`ssh_connection_failed`,{error:e instanceof Error?e.message:String(e)})),null}if(d.ok)return d.location??null;let f=d.errorCode??``;switch(f){case`password_required`:{let e=await pt({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`auth_failed`:{if(i)return await N(n(`authentication_failed`)),null;a=void 0,s=n(`authentication_failed`);let e=await pt({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`passphrase_required`:{let e=await pt({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`invalid_passphrase`:{o=void 0,c=n(`invalid_passphrase`);let e=await pt({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`host_key_unknown`:{let t=d.hostKeyAlgorithm??``,n=d.hostKeyFingerprint??``;if(!await mt({connectionLabel:r,host:e.host,port:e.port,algorithm:t,fingerprint:n}))return null;l=!0,u=n;break}case`host_key_changed`:return await N(n(`host_key_changed_message`,{host:e.host,port:e.port,algorithm:d.hostKeyAlgorithm??``,fingerprint:d.hostKeyFingerprint??``,expected:d.expectedHostKeyFingerprint??``})),null;case`key_error`:return await N(n(`ssh_key_error`,{error:d.error?.trim()||f})),null;case`connection_failed`:return await N(n(`ssh_connection_failed`,{error:d.error?.trim()||f})),null;case`not_found`:return await N(n(`ssh_connection_not_found`)),null;case`unavailable`:return await N(n(`ssh_unavailable`)),null;case`invalid`:return await N(n(`ssh_invalid_connection`,{error:d.error?.trim()||f})),null;default:return await N(d.error?.trim()||n(`ssh_connection_failed`,{error:f})),null}}}var St={quick:{title:`quick_access`,addOrder:0,defaultOrder:0,defaultView:`grid`,addable:!0,defaultPinned:!0},recent:{title:`recent`,addOrder:1,defaultOrder:2,addable:!0,defaultPinned:!0},frequent:{title:`frequent`,addOrder:2,defaultOrder:1,addable:!0,defaultPinned:!0},drives:{title:`drives`,addLabel:`this_pc`,addOrder:3,defaultOrder:3,addable:!0,defaultPinned:!0},folder:{title:`folder_2`,addOrder:6,addable:!0,defaultPinned:!1,selfFramed:!0,resizable:!0},share:{title:`shared`,addOrder:4,defaultOrder:8,addable:!0,defaultPinned:!1},favorites:{title:`favorites`,addOrder:5,defaultOrder:9,addable:!0,defaultPinned:!1},network:{title:`network`,addOrder:7,defaultOrder:4,addable:!0,defaultPinned:!1},cloud:{title:`cloud`,addOrder:8,defaultOrder:5,addable:!0,defaultPinned:!1},wsl:{title:`wsl`,addOrder:9,defaultOrder:6,addable:!0,defaultPinned:!1},ssh:{title:`ssh`,addOrder:10,defaultOrder:7,addable:!0,defaultPinned:!1}},B=St;function Ct(e){return B[e]??B.folder}var wt=Object.keys(St),Tt=wt.filter(e=>B[e].defaultOrder!==void 0).sort((e,t)=>(B[e].defaultOrder??0)-(B[t].defaultOrder??0));Object.fromEntries(wt.map(e=>[e,B[e].title]));var Et=Tt.filter(e=>B[e].defaultPinned),Dt=wt.filter(e=>B[e].addable).sort((e,t)=>(B[e].addOrder??2**53-1)-(B[t].addOrder??2**53-1)),Ot=[`quick`,`recent`,`frequent`,`drives`,`folder`,`share`,`favorites`];function kt(e){let t=e&&e.length>0?e:Ot;return new Set(t.map(e=>ot(e)))}function At(e,t){let n=kt(t),r=Tt.filter(e=>!n.has(e));if(r.length===0)return[...e];let i=[...e],a=new Set(i.map(e=>ot(e))),o=new Map(Tt.map((e,t)=>[e,t]));for(let e of r){if(a.has(e))continue;let t=o.get(e)??Tt.length,n=i.findIndex(e=>{let n=o.get(ot(e));return n!==void 0&&n>t});i.splice(n<0?i.length:n,0,e),a.add(e)}return i}function jt(e){return e.startsWith(`folder:`)||at(e)?!0:wt.some(t=>t!==`folder`&&(e===t||e.startsWith(`${t}:`)))}function Mt(e,t=``){let n=e?.overviewPanels,r=e?.overviewHidden??[],i=n==null?Tt:At(n,e?.overviewPanelCatalog),a=[...new Set(i)].filter(e=>!r.includes(e)&&jt(e)),o=e?.overviewTitles??{},s=e?.overviewViews??{},c=e?.overviewIcons??{},l=e?.overviewPinned??Et;return a.map(n=>{let r=ot(n),i=Ct(r);return{id:n,kind:r,path:r===`folder`?at(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:o[n]??Nt(n,r),view:s[n]===`grid`?`grid`:s[n]===`list`?`list`:i.defaultView??`list`,icon:c[n],pinned:l.includes(n)}})}function Nt(e,t){return at(e)?`home`:t===`folder`?A(e.slice(7))||e:`${Ct(t).title}${st(e)}`}var Pt={onedrive:`OneDrive`,"google-drive":`Google Drive`,dropbox:`Dropbox`,icloud:`iCloud Drive`,nextcloud:`Nextcloud`,owncloud:`ownCloud`,pcloud:`pCloud`,mega:`MEGA`,box:`Box`,wsl:`WSL`,smb:`SMB`,nfs:`NFS`,ssh:`SSH`,webdav:`WebDAV`,afp:`AFP`,seafile:`Seafile`,"synology-drive":`Synology Drive`,"proton-drive":`Proton Drive`,filen:`Filen`,kdrive:`kDrive`,jottacloud:`Jottacloud`,"yandex-disk":`Yandex Disk`,koofr:`Koofr`};function Ft(e){return!e.kind||e.kind===`volume`}function It(e){return e.provider&&Pt[e.provider]?Pt[e.provider]:e.format?e.format.toUpperCase():e.kind===`wsl`?`WSL`:e.kind===`cloud`?`Cloud`:e.kind===`network`?`Network`:``}function Lt({drive:e,size:t=18}){return e.kind===`cloud`?(0,z.jsx)(u,{size:t}):e.kind===`wsl`?(0,z.jsx)(a,{size:t}):e.kind===`network`?(0,z.jsx)(l,{size:t}):(0,z.jsx)(m,{size:t})}function Rt({value:e,onChange:t,onCommit:n,onCancel:r,maxLength:a=120}){let o=v();return(0,z.jsxs)(zt,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,z.jsx)(`input`,{autoFocus:!0,maxLength:a,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&r()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,z.jsx)(Bt,{onClick:r,title:o(`cancel`),type:`button`,children:(0,z.jsx)(i,{size:11})}),(0,z.jsx)(Bt,{$apply:!0,onClick:n,title:o(`rename_volume`),type:`button`,children:(0,z.jsx)(c,{size:12})})]})}var zt=t.span`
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
`,Bt=t.button`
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
`,Vt=(0,R.createContext)(null);function V(){let e=(0,R.useContext)(Vt);if(!e)throw Error(`Overview panel components must be rendered inside OverviewView.`);return e}var Ht=t.button`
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
`,Ut=t.button`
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
`,Wt=t.div`
    position: relative;
    display: inline-flex;
`,Gt=t.div`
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
`,Kt=t.button`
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
`,qt=t.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,Jt=t.section`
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
`,Yt=t.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    /* Headers without a trailing action are shorter than one with a clear/open button, which
       would move their panel bodies a few pixels up. Keep every head one height so each row's
       panel cards start on the same line. */
    min-height: 26px;
`,Xt=t.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Zt=t.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Qt=t.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,$t=t.input`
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
`,H=t.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,U=t.div`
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
`,W=t.span`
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
`,G=t.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,K=t.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,q=t.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,J=t.button`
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
`,Y=t.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,en=t.button`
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
`,tn=t.span`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,nn=t.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,rn=t.span`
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
`,an=t.span`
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
`,on=t(K)`
    color: inherit;
    opacity: 0.8;
`,sn=t.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,cn=t.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,ln=t.button`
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
`,un=t.button`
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
`,dn=t.button`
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
`,X=t.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`;function fn({panel:e}){let t=v(),{drives:n,editing:i,platform:a,selectedPath:o,pickCard:s,onOpen:c,openCardMenu:l,driveRename:u,setDriveRename:d,startDriveRename:f,applyDriveRename:p}=V();if(n.length===0)return(0,z.jsx)(X,{children:t(`no_drives_are_available`)});let m=a===`windows`,h=n.map(n=>{let a=Ft(n),h=a&&n.totalSize>0?1-n.freeSpace/n.totalSize:0,g=Math.round(Math.min(Math.max(h,0),1)*100),_=ne(h),v=a?(0,z.jsx)(tn,{"aria-hidden":`true`,children:(0,z.jsx)(nn,{style:{width:`${g}%`,background:_}})}):null,y=u?.drive.name===n.name,b=y?(0,z.jsx)(Rt,{maxLength:32,onCancel:()=>d(null),onChange:e=>d({drive:n,label:e}),onCommit:()=>void p(),value:u?.label??``}):(0,z.jsx)(z.Fragment,{children:ie(n)}),x=!y&&i&&m&&a&&(0,z.jsx)(dn,{onClick:e=>{e.stopPropagation(),f(n)},title:t(`rename_volume`),type:`button`,children:(0,z.jsx)(r,{size:11})}),S=a?(0,z.jsx)(on,{children:t(`free_free_of_total`,{free:k(n.freeSpace),total:k(n.totalSize)})}):(0,z.jsx)(on,{children:It(n)});return e.view===`grid`?(0,z.jsxs)(U,{$plain:!1,$selected:o===n.name,onClick:e=>{!y&&s(n.name,!0)||y||c(n.name,P(e))},onDoubleClick:()=>!y&&c(n.name,!1),onContextMenu:e=>!y&&l(e,n.name,!0),title:n.name,children:[v,(0,z.jsxs)(rn,{children:[(0,z.jsx)(W,{children:(0,z.jsx)(Lt,{drive:n,size:18})}),(0,z.jsxs)(G,{children:[(0,z.jsxs)(`strong`,{children:[b,y&&E(n),x]}),S]}),a&&(0,z.jsxs)(an,{$ink:O(h),children:[g,`%`]})]})]},n.name):(0,z.jsxs)(J,{as:y?`div`:`button`,$selected:o===n.name,onClick:y?void 0:e=>{s(n.name,!0)||c(n.name,P(e))},onDoubleClick:y?void 0:()=>c(n.name,!1),onContextMenu:y?void 0:e=>l(e,n.name,!0),title:n.name,type:y?void 0:`button`,children:[v,(0,z.jsxs)(rn,{children:[(0,z.jsx)(Lt,{drive:n,size:18}),(0,z.jsxs)(Y,{children:[(0,z.jsxs)(`strong`,{children:[b,y&&E(n),x]}),S]}),a&&(0,z.jsxs)(an,{$ink:O(h),children:[g,`%`]})]})]},n.name)});return e.view===`grid`?(0,z.jsx)(H,{children:h}):(0,z.jsx)(q,{children:h})}function pn({editing:e=!1,renaming:t=!1}={}){return!e&&!t}function mn(t,r,i){return[{label:t(`open`),icon:(0,z.jsx)(n,{size:14}),onSelect:r},{label:t(`open_in_new_tab`),icon:(0,z.jsx)(e,{size:14}),onSelect:i}]}function hn(t,r){let o=r.local??!0,s=[{label:t(`open`),icon:(0,z.jsx)(n,{size:14}),onSelect:r.onOpen}];return r.onOpenInNewTab&&s.push({label:t(`open_in_new_tab`),icon:(0,z.jsx)(e,{size:14}),onSelect:r.onOpenInNewTab}),o&&(s.push({label:t(`copy_as_path`),icon:(0,z.jsx)(p,{size:14}),separatorBefore:!0,onSelect:()=>void Ce(r.path)}),r.isDirectory&&s.push({label:t(`open_in_terminal`),icon:(0,z.jsx)(a,{size:14}),onSelect:()=>void he(r.path)}),r.favorite&&s.push({label:t(r.favorite.active?`remove_from_favorites`:`add_to_favorites`),icon:r.favorite.active?(0,z.jsx)(x,{size:14}):(0,z.jsx)(g,{size:14}),onSelect:r.favorite.onSelect})),r.remove&&s.push({label:t(r.remove.label),icon:(0,z.jsx)(i,{size:14}),onSelect:r.remove.onSelect}),o&&s.push({label:t(r.platform===`windows`?`show_in_explorer`:`show_in_file_manager`),icon:(0,z.jsx)(w,{size:14}),separatorBefore:!0,onSelect:()=>void me(r.path)},{label:t(`properties`),icon:(0,z.jsx)(b,{size:14}),onSelect:()=>void pe([r.path])}),s}function gn({panel:t}){let n=v(),r=De(),{settings:a,save:o,editing:s,selectedPath:c,pickCard:l,onOpen:u,openCardMenu:d}=V(),f=a?.favorites??[],p=async e=>{await o({favorites:f.filter(t=>t.path!==e)})},m=async(e,t)=>{e&&!f.some(t=>D(t.path,e))&&await o({favorites:[...f,{path:e,name:A(e)||e,isDirectory:t}]})},h=(e,t,n)=>{s||l(t,n)||(n?u(t,P(e)):M(t))},g=s?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(en,{$row:t.view===`list`,onClick:()=>void ge().then(e=>m(e,!1)),title:n(`pin_any_file_here`),type:`button`,children:[t.view===`list`?(0,z.jsx)(e,{size:15}):(0,z.jsx)(W,{children:(0,z.jsx)(e,{size:15})}),t.view===`list`?(0,z.jsxs)(Y,{children:[(0,z.jsx)(`strong`,{children:n(`add_file`)}),(0,z.jsx)(K,{children:n(`pin_any_file_here`)})]}):(0,z.jsxs)(G,{children:[(0,z.jsx)(`strong`,{children:n(`add_file`)}),(0,z.jsx)(K,{children:n(`pin_any_file_here`)})]})]}),(0,z.jsxs)(en,{$row:t.view===`list`,onClick:()=>void be().then(e=>m(e,!0)),title:n(`pin_any_folder_here`),type:`button`,children:[t.view===`list`?(0,z.jsx)(e,{size:15}):(0,z.jsx)(W,{children:(0,z.jsx)(e,{size:15})}),t.view===`list`?(0,z.jsxs)(Y,{children:[(0,z.jsx)(`strong`,{children:n(`add_folder`)}),(0,z.jsx)(K,{children:n(`pin_any_folder_here`)})]}):(0,z.jsxs)(G,{children:[(0,z.jsx)(`strong`,{children:n(`add_folder`)}),(0,z.jsx)(K,{children:n(`pin_any_folder_here`)})]})]})]}):null;return f.length===0&&!s?(0,z.jsx)(X,{children:n(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):t.view===`grid`?(0,z.jsxs)(H,{children:[f.map(e=>{let t=I(r,e.path);return(0,z.jsxs)(U,{$plain:s,$selected:c===e.path,onClick:t=>h(t,e.path,e.isDirectory),onDoubleClick:()=>!s&&u(e.path,!1),onContextMenu:t=>pn({editing:s})&&d(t,e.path,e.isDirectory),title:e.path,children:[s&&(0,z.jsx)(un,{onClick:t=>{t.stopPropagation(),p(e.path)},title:n(`remove_from_favorites`),type:`button`,children:(0,z.jsx)(i,{size:11})}),(0,z.jsx)(W,{children:t&&r.useIcons?(0,z.jsx)(L,{place:t,size:18}):(0,z.jsx)(F,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,z.jsxs)(G,{children:[(0,z.jsx)(`strong`,{children:t?.name||e.name}),(0,z.jsx)(K,{children:e.path})]})]},e.path)}),g]}):(0,z.jsxs)(q,{children:[f.map(e=>{let t=I(r,e.path);return(0,z.jsxs)(J,{$selected:c===e.path,onClick:t=>h(t,e.path,e.isDirectory),onDoubleClick:()=>!s&&u(e.path,!1),onContextMenu:t=>pn({editing:s})&&d(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&r.useIcons?(0,z.jsx)(L,{place:t,size:15}):(0,z.jsx)(F,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,z.jsxs)(Y,{children:[(0,z.jsx)(`strong`,{children:t?.name||e.name}),(0,z.jsx)(K,{children:e.path})]}),s&&(0,z.jsx)(un,{$inline:!0,onClick:t=>{t.stopPropagation(),p(e.path)},title:n(`remove_from_favorites`),type:`button`,children:(0,z.jsx)(i,{size:11})})]},e.path)}),g]})}function _n({panel:e}){let{homePath:t,settings:n,panelSizes:r,visibilityVersion:i,openCardMenu:a,onOpen:o,onPick:s,onSelectionChange:c}=V(),l=r[e.id]??_e();return(0,z.jsx)(xn,{gridSize:l.gridSize,iconSize:l.iconSize,mode:e.view,onContextMenu:a,onOpen:o,onPick:s,onSelectionChange:c,path:e.path??t,showCheckboxes:n?.showCheckboxes??oe().showCheckboxes,visibilityVersion:i})}var vn=t(Je)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,yn=t($e)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,bn=t(We)`
    user-select: none;
`;function xn({path:e,mode:t,iconSize:n,gridSize:r,onOpen:i,onContextMenu:a,onPick:o,onSelectionChange:s,showCheckboxes:l,visibilityVersion:u}){let d=v(),[f,p]=(0,R.useState)(null),[m,h]=(0,R.useState)(()=>new Set),g=(0,R.useRef)(null),_=De();(0,R.useEffect)(()=>{e&&(p(null),le(e).then(p,()=>p(null)))},[e,u]),(0,R.useEffect)(()=>{if(T.available)return te(`fs.changed`,t=>{typeof t?.path==`string`&&D(t.path,e)&&le(e,!1,!1,0,void 0,void 0,!0).then(p,()=>void 0)})},[e]),(0,R.useEffect)(()=>h(new Set),[e]);let y=(0,R.useMemo)(()=>f?we(f.entries,Ee,e=>e):[],[f]),b=(0,R.useMemo)(()=>y.flatMap(e=>e.items.map(e=>e.fullPath)),[y]);if((0,R.useEffect)(()=>s?.([...m]),[m,s]),!f)return(0,z.jsx)(X,{children:d(`reading`)});let x=b.length>0&&m.size>=b.length,S=m.size>0&&!x,C=Math.max(34,n+14),w=(e,t)=>{let n=e.ctrlKey||e.metaKey;h(r=>{if(e.shiftKey&&g.current!==null){let e=b.indexOf(g.current),i=b.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(b[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),g.current=t,e}return g.current=t,new Set([t])})},E=e=>{g.current=e,h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=(e,t)=>{h(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},A=()=>{x?h(new Set):(g.current=b[0]??null,h(new Set(b)))},ee=(e,t)=>{t.isDirectory?i(t.fullPath,P(e)):o?o(t.fullPath):M(t.fullPath)},j=e=>{let t=je(e.name,e.isDirectory,null,d);if(!e.isDirectory)return d(`type_size`,{type:t,size:k(e.size)});let n=f.counts[e.name];return n===void 0?t:d(`type_count_items`,{type:t,count:n})},ne=e=>{let t=I(_,e.fullPath),n=m.has(e.fullPath);return(0,z.jsxs)(Ge,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:n,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>w(t,e.fullPath),onContextMenu:t=>a?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>ee(t,e),title:e.name,children:[l&&(0,z.jsx)(yn,{$checked:n,onClick:t=>{t.stopPropagation(),E(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(n?`deselect`:`select`),type:`button`,children:n&&(0,z.jsx)(c,{size:10})}),(0,z.jsx)(et,{children:(0,z.jsx)(Ve,{children:t&&_.useIcons?(0,z.jsx)(L,{place:t,size:tt(r)}):(0,z.jsx)(F,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:tt(r)})})}),(0,z.jsxs)(bn,{children:[(0,z.jsx)(Ue,{children:t?.name||e.name}),(0,z.jsx)(nt,{children:j(e)})]})]},e.fullPath)},re=e=>{let t=I(_,e.fullPath),r=m.has(e.fullPath);return(0,z.jsxs)(J,{as:`div`,$height:C,$selected:r,"data-path":e.fullPath,onClick:t=>w(t,e.fullPath),onContextMenu:t=>a?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>ee(t,e),title:e.name,children:[l&&(0,z.jsx)($e,{$checked:r,onClick:t=>{t.stopPropagation(),E(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(r?`deselect`:`select`),type:`button`,children:r&&(0,z.jsx)(c,{size:10})}),t&&_.useIcons?(0,z.jsx)(L,{place:t,size:n}):(0,z.jsx)(F,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:n}),(0,z.jsxs)(Y,{children:[(0,z.jsx)(`strong`,{children:t?.name||e.name}),(0,z.jsx)(K,{children:j(e)})]})]},e.fullPath)};return(0,z.jsx)(vn,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||h(new Set)},children:f.entries.length===0?(0,z.jsx)(X,{children:d(`this_folder_is_empty`)}):(0,z.jsxs)(z.Fragment,{children:[l&&(0,z.jsxs)(Ze,{children:[(0,z.jsx)(qe,{$checked:x,$partial:S,"aria-label":d(x?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),A()},title:d(x?`select_none`:`select_all`),type:`button`,children:x?(0,z.jsx)(c,{size:10}):S?(0,z.jsx)(Qe,{}):null}),(0,z.jsx)(`span`,{children:d(x?`select_none`:`select_all`)})]}),y.map(e=>{let n=e.items.map(e=>e.fullPath),i=n.filter(e=>m.has(e)).length,a=n.length>0&&i===n.length;return(0,z.jsxs)(Ye,{children:[(0,z.jsxs)(Ke,{children:[l&&(0,z.jsx)(qe,{$checked:a,$partial:i>0&&!a,"aria-label":d(a?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),O(n,!a)},title:d(a?`select_none`:`select_all`),type:`button`,children:a?(0,z.jsx)(c,{size:10}):i>0?(0,z.jsx)(Qe,{}):null}),d(e.label),(0,z.jsx)(Xe,{children:e.items.length}),(0,z.jsx)(He,{})]}),t===`grid`?(0,z.jsx)(Be,{$size:r,children:e.items.map(ne)}):(0,z.jsx)(q,{children:e.items.map(re)})]},e.id)})]})})}function Sn({panel:e}){let t=v(),n=De(),{historyVersion:r,selectCards:i,onOpen:a,onSelectionChange:o,openCardMenu:s}=V(),[c,l]=(0,R.useState)(null),[u,d]=(0,R.useState)(null),f=e=>i?(d(e),o?.([e]),!0):!1;if((0,R.useEffect)(()=>{ae().then(l,()=>l([]))},[r]),!c)return(0,z.jsx)(X,{children:t(`reading`)});if(c.length===0)return(0,z.jsx)(X,{children:t(`folders_you_open_often_show_up_here`)});let p=e=>ee(t,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path});return e.view===`grid`?(0,z.jsx)(H,{children:c.map(e=>{let t=I(n,e.path);return(0,z.jsxs)(U,{$plain:!1,$selected:u===e.path,onClick:t=>{f(e.path)||a(e.path,P(t))},onDoubleClick:()=>a(e.path,!1),onContextMenu:t=>s(t,e.path,!0),title:e.path,children:[(0,z.jsx)(W,{children:t&&n.useIcons?(0,z.jsx)(L,{place:t,size:18}):(0,z.jsx)(F,{isDirectory:!0,name:e.name,path:e.path,size:18})}),(0,z.jsxs)(G,{children:[(0,z.jsx)(`strong`,{children:t?.name||e.name}),(0,z.jsx)(K,{children:p(e)})]})]},e.path)})}):(0,z.jsx)(q,{children:c.map(e=>{let t=I(n,e.path);return(0,z.jsxs)(J,{$selected:u===e.path,onClick:t=>{f(e.path)||a(e.path,P(t))},onDoubleClick:()=>a(e.path,!1),onContextMenu:t=>s(t,e.path,!0),title:e.path,type:`button`,children:[t&&n.useIcons?(0,z.jsx)(L,{place:t,size:15}):(0,z.jsx)(F,{isDirectory:!0,name:e.name,path:e.path,size:15}),(0,z.jsxs)(Y,{children:[(0,z.jsx)(`strong`,{children:t?.name||e.name}),(0,z.jsx)(K,{children:p(e)})]})]},e.path)})})}function Cn({panel:t}){let n=v(),{places:a,editing:o,settings:s,selectedPath:c,readOnly:l,pickCard:u,onOpen:d,openCardMenu:f,setIconEditor:p,isPlaceIconOpen:m,setPlaceIcon:h,placeRename:g,setPlaceRename:_,renamePlaceName:y,placeDrop:b,addPlace:x,removePlace:S}=V(),C=ct(t,a,s),w=(e,r)=>f(e,r,!0,l?void 0:[{label:n(`remove_from_quick_access`),icon:(0,z.jsx)(i,{size:14}),onSelect:()=>void S(t,r)}]);return!o&&C.length===0?(0,z.jsx)(X,{children:n(`no_folders_in_this_quick_access_panel_yet`)}):t.view===`grid`?(0,z.jsxs)(H,{children:[C.map(e=>(0,z.jsxs)(U,{$plain:o,$selected:c===e.path,...b(t,e.path),onClick:t=>{!o&&!u(e.path,!0)&&d(e.path,P(t))},onDoubleClick:()=>!o&&d(e.path,!1),onContextMenu:t=>pn({editing:o})&&w(t,e.path),title:e.path,children:[o&&(0,z.jsx)(un,{onClick:n=>{n.stopPropagation(),S(t,e.path)},title:n(`remove_from_quick_access`),type:`button`,children:(0,z.jsx)(i,{size:11})}),(0,z.jsxs)(cn,{children:[o?(0,z.jsx)(ln,{onClick:t=>{t.stopPropagation(),p(m(e.path)?null:{kind:`place`,id:e.path})},onPointerDown:e=>e.stopPropagation(),title:n(`change_icon`),type:`button`,children:(0,z.jsx)(W,{children:(0,z.jsx)(L,{place:e})})}):(0,z.jsx)(W,{children:(0,z.jsx)(L,{place:e})}),m(e.path)&&(0,z.jsx)(rt,{onPick:t=>void h(e.path,t),value:s?.placeIcons?.[e.path]??e.icon})]}),(0,z.jsxs)(G,{children:[g?.path===e.path?(0,z.jsx)(`strong`,{children:(0,z.jsx)(Rt,{onCancel:()=>_(null),onChange:t=>_({path:e.path,name:t}),onCommit:()=>void y(e.path,g?.name??``),value:g?.name??``})}):(0,z.jsxs)(`strong`,{children:[e.name,o&&(0,z.jsx)(dn,{onClick:t=>{t.stopPropagation(),p(null),_({path:e.path,name:e.name})},title:n(`rename_folder`),type:`button`,children:(0,z.jsx)(r,{size:11})})]}),(0,z.jsx)(K,{children:e.path})]})]},e.path)),o&&(0,z.jsxs)(en,{onClick:()=>void x(t),title:n(`pin_a_folder_here`),type:`button`,children:[(0,z.jsx)(W,{children:(0,z.jsx)(e,{size:15})}),(0,z.jsxs)(G,{children:[(0,z.jsx)(`strong`,{children:n(`add_folder`)}),(0,z.jsx)(K,{children:n(`pin_a_directory_here`)})]})]})]}):(0,z.jsxs)(q,{children:[C.map(e=>(0,z.jsxs)(J,{$selected:c===e.path,...b(t,e.path),onClick:t=>{!o&&!u(e.path,!0)&&d(e.path,P(t))},onDoubleClick:()=>!o&&d(e.path,!1),onContextMenu:t=>pn({editing:o})&&w(t,e.path),title:e.path,type:`button`,children:[(0,z.jsxs)(cn,{children:[o?(0,z.jsx)(ln,{onClick:t=>{t.stopPropagation(),p(m(e.path)?null:{kind:`place`,id:e.path})},onPointerDown:e=>e.stopPropagation(),title:n(`change_icon`),type:`button`,children:(0,z.jsx)(L,{place:e,size:15})}):(0,z.jsx)(L,{place:e,size:15}),m(e.path)&&(0,z.jsx)(rt,{onPick:t=>void h(e.path,t),value:s?.placeIcons?.[e.path]??e.icon})]}),(0,z.jsxs)(Y,{children:[g?.path===e.path?(0,z.jsx)(`strong`,{children:(0,z.jsx)(Rt,{onCancel:()=>_(null),onChange:t=>_({path:e.path,name:t}),onCommit:()=>void y(e.path,g?.name??``),value:g?.name??``})}):(0,z.jsxs)(`strong`,{children:[e.name,o&&(0,z.jsx)(dn,{onClick:t=>{t.stopPropagation(),p(null),_({path:e.path,name:e.name})},title:n(`rename_folder`),type:`button`,children:(0,z.jsx)(r,{size:11})})]}),(0,z.jsx)(K,{children:e.path})]}),o&&(0,z.jsx)(un,{$inline:!0,onClick:n=>{n.stopPropagation(),S(t,e.path)},title:n(`remove_from_quick_access`),type:`button`,children:(0,z.jsx)(i,{size:11})})]},e.path)),o&&(0,z.jsxs)(en,{$row:!0,onClick:()=>void x(t),title:n(`pin_a_folder_here`),type:`button`,children:[(0,z.jsx)(e,{size:15}),(0,z.jsxs)(Y,{children:[(0,z.jsx)(`strong`,{children:n(`add_folder`)}),(0,z.jsx)(K,{children:n(`pin_a_directory_here`)})]})]})]})}function wn({panel:e}){let t=v(),n=De(),{recent:r,recentLimit:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c}=V();if(r.length===0)return(0,z.jsx)(X,{children:t(`files_and_folders_you_open_show_up_here`)});let l=r.slice(0,i);return e.view===`grid`?(0,z.jsx)(H,{children:l.map(e=>{let t=I(n,e.path);return(0,z.jsxs)(U,{$plain:!1,$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,P(t)):M(e.path))},onDoubleClick:()=>s(e.path,!1),onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,children:[(0,z.jsx)(W,{children:t&&n.useIcons?(0,z.jsx)(L,{place:t,size:18}):(0,z.jsx)(F,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,z.jsxs)(G,{children:[(0,z.jsx)(`strong`,{children:t?.name||e.name}),(0,z.jsx)(K,{children:e.path})]})]},e.path)})}):(0,z.jsx)(q,{children:l.map(e=>{let t=I(n,e.path);return(0,z.jsxs)(J,{$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,P(t)):M(e.path))},onDoubleClick:()=>s(e.path,!1),onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?(0,z.jsx)(L,{place:t,size:15}):(0,z.jsx)(F,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,z.jsxs)(Y,{children:[(0,z.jsx)(`strong`,{children:t?.name||e.name}),(0,z.jsx)(K,{children:e.path})]})]},e.path)})})}function Tn(){let e=v(),{onOpen:t,platform:n}=V(),[r,i]=(0,R.useState)([]),[a,o]=(0,R.useState)(null),[s,c]=(0,R.useState)(``),[u,d]=(0,R.useState)(null);(0,R.useEffect)(()=>{if(T.available)return Se().then(i,()=>void 0),T.on(e=>{e.type===`share.peers`&&xe().then(i,()=>void 0)})},[]);let f=async e=>{o(e.id);try{await ye(e.host,e.port)}finally{o(null)}},p=async()=>{let e=s.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){o(`manual`);try{await ye(n,r)}finally{o(null)}}};return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(En,{children:[(0,z.jsxs)(Dn,{children:[(0,z.jsx)(On,{onChange:e=>c(e.target.value),onKeyDown:e=>{e.key===`Enter`&&p()},placeholder:e(`address_e_g_192_168_1_20_45701`),value:s}),(0,z.jsx)(Nn,{disabled:a!==null||!s.includes(`:`),onClick:()=>void p(),type:`button`,children:e(a===`manual`?`pairing`:`pair_by_address`)})]}),r.length===0&&(0,z.jsx)(X,{children:e(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),r.map(n=>(0,z.jsxs)(kn,{children:[(0,z.jsxs)(An,{children:[(0,z.jsx)(l,{size:14}),(0,z.jsx)(jn,{title:n.host,children:n.name}),(0,z.jsx)(Mn,{$online:n.online,filled:!0,padding:`1px 7px`,size:9.5,children:n.paired?n.online?e(`paired`):e(`offline`):e(`not_paired`)}),!n.paired&&n.online&&(0,z.jsx)(Nn,{disabled:a===n.id,onClick:()=>void f(n),type:`button`,children:a===n.id?e(`pairing`):e(`pair`)})]}),n.paired&&n.shares.length===0&&(0,z.jsx)(K,{children:e(`no_folders_are_shared_with_the_app_on_this_device`)}),n.shares.map(e=>(0,z.jsxs)(J,{onClick:r=>t(j(n.id,e.id),P(r)),onContextMenu:t=>{t.preventDefault(),t.stopPropagation(),d({x:t.clientX,y:t.clientY,location:j(n.id,e.id)})},title:`${n.name} · ${e.name}`,type:`button`,children:[(0,z.jsx)(l,{size:14}),(0,z.jsxs)(Y,{children:[(0,z.jsx)(`strong`,{children:e.name}),(0,z.jsx)(K,{children:n.name})]}),(0,z.jsx)(S,{size:12})]},e.id))]},n.id))]}),u&&(0,z.jsx)(Te,{items:hn(e,{path:u.location,isDirectory:!0,local:!1,platform:n,onOpen:()=>t(u.location,!1),onOpenInNewTab:()=>t(u.location,!0)}),onClose:()=>d(null),x:u.x,y:u.y})]})}var En=t.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,Dn=t.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,On=t.input`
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
`,kn=t.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${h}
`,An=t.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,jn=t.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mn=t(Ne)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,Nn=t.button`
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
`;function Pn({panel:e}){let t=v(),{drives:n,selectedPath:r,pickCard:i,onOpen:a,openCardMenu:o}=V(),s=e.kind,c=n.filter(e=>e.kind===s);return c.length===0?(0,z.jsx)(X,{children:t(s===`network`?`no_network_locations_are_available`:s===`cloud`?`no_cloud_locations_are_available`:`no_wsl_distributions_are_available`)}):e.view===`grid`?(0,z.jsx)(H,{children:c.map(e=>(0,z.jsx)(U,{$plain:!1,$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,P(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,children:(0,z.jsxs)(rn,{children:[(0,z.jsx)(W,{children:(0,z.jsx)(Lt,{drive:e,size:18})}),(0,z.jsxs)(G,{children:[(0,z.jsx)(`strong`,{children:ie(e)}),(0,z.jsx)(on,{children:It(e)})]})]})},e.name))}):(0,z.jsx)(q,{children:c.map(e=>(0,z.jsx)(J,{$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,P(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,type:`button`,children:(0,z.jsxs)(rn,{children:[(0,z.jsx)(Lt,{drive:e,size:18}),(0,z.jsxs)(Y,{children:[(0,z.jsx)(`strong`,{children:ie(e)}),(0,z.jsx)(on,{children:It(e)})]})]})},e.name))})}var Fn=re(),In=[{value:`password`,label:`authentication_password`},{value:`key`,label:`authentication_private_key`}];function Ln(){try{let e=globalThis.crypto?.randomUUID?.();if(e)return e}catch{}return`ssh-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Rn({connection:e,onCancel:t,onSave:n}){let r=v(),i=(0,R.useRef)(null),a=(0,R.useRef)(e?.id??Ln()),[o,s]=(0,R.useState)(e?.name??``),[c,l]=(0,R.useState)(e?.host??``),[u,d]=(0,R.useState)(String(e?.port??22)),[f,p]=(0,R.useState)(e?.username??``),[m,h]=(0,R.useState)(e?.auth===`key`?`key`:`password`),[g,_]=(0,R.useState)(e?.keyPath??``),[y,b]=(0,R.useState)(e?.defaultPath??``),[x,S]=(0,R.useState)(!1);ue({onCancel:()=>{x||t()},initialFocus:i,stopOtherKeys:!1});let C=c.trim(),w=f.trim(),T=u.trim(),E=/^\d+$/.test(T)?Number(T):NaN,D=Number.isInteger(E)&&E>=1&&E<=65535,O=C.length>0&&w.length>0&&D&&!x,k=async()=>{if(!O)return;let e=g.trim(),t=y.trim(),r={id:a.current,name:o.trim()||`${w}@${C}`,host:C,port:E,username:w,auth:m,keyPath:m===`key`&&e||null,defaultPath:t||null};S(!0);try{await n(r)}catch{}finally{S(!1)}},A=e=>{e.key===`Enter`&&(e.preventDefault(),k())};return(0,Fn.createPortal)((0,z.jsx)(Ie,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!x&&t()},children:(0,z.jsxs)(zn,{"aria-modal":`true`,role:`dialog`,children:[(0,z.jsx)(Bn,{children:r(e?`edit_connection`:`add_connection`)}),(0,z.jsxs)(Z,{children:[(0,z.jsx)(Vn,{children:r(`name`)}),(0,z.jsx)(Hn,{onChange:e=>s(e.target.value),onKeyDown:A,value:o})]}),(0,z.jsxs)(Z,{children:[(0,z.jsx)(Vn,{children:r(`host`)}),(0,z.jsx)(Hn,{onChange:e=>l(e.target.value),onKeyDown:A,ref:i,spellCheck:!1,value:c})]}),(0,z.jsxs)(Z,{children:[(0,z.jsx)(Vn,{children:r(`port`)}),(0,z.jsx)(Un,{inputMode:`numeric`,onChange:e=>d(e.target.value),onKeyDown:A,value:u})]}),!D&&(0,z.jsx)(Gn,{children:r(`port_invalid`)}),(0,z.jsxs)(Z,{children:[(0,z.jsx)(Vn,{children:r(`username`)}),(0,z.jsx)(Hn,{onChange:e=>p(e.target.value),onKeyDown:A,spellCheck:!1,value:f})]}),(0,z.jsxs)(Z,{children:[(0,z.jsx)(Vn,{children:r(`authentication`)}),(0,z.jsx)(ze,{onChange:e=>h(e===`key`?`key`:`password`),options:In.map(e=>({value:e.value,label:r(e.label)})),value:m,width:236,zIndex:3700})]}),m===`key`&&(0,z.jsxs)(Z,{children:[(0,z.jsx)(Vn,{children:r(`private_key_path`)}),(0,z.jsxs)(Wn,{children:[(0,z.jsx)(Hn,{onChange:e=>_(e.target.value),onKeyDown:A,placeholder:r(`private_key_hint`),spellCheck:!1,value:g}),(0,z.jsx)(Jn,{onClick:()=>{ge().then(e=>{e&&_(e)})},type:`button`,children:r(`choose_a_file`)})]})]}),(0,z.jsxs)(Z,{children:[(0,z.jsx)(Vn,{children:r(`default_remote_folder`)}),(0,z.jsx)(Hn,{onChange:e=>b(e.target.value),onKeyDown:A,placeholder:r(`default_remote_folder_hint`),spellCheck:!1,value:y})]}),(0,z.jsxs)(Kn,{children:[(0,z.jsx)(qn,{disabled:x,onClick:t,type:`button`,children:r(`cancel`)}),(0,z.jsx)(Yn,{disabled:!O,onClick:()=>void k(),type:`button`,children:r(`save`)})]})]})}),document.body)}var zn=t(Fe)`
    width: min(510px, 100%);
    padding: 18px;
`,Bn=t(Pe)`
    margin: 0 0 18px;
`,Z=t.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,Vn=t.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Hn=t(Re)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Un=t(Hn)`
    flex: 0 0 110px;
`,Wn=t.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 0;
`,Gn=t.div`
    margin: -8px 0 12px 124px;
    color: #fca5a5;
    font-size: 10px;
`,Kn=t(Le)`
    margin-top: 20px;
`,qn=t(C)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,Jn=t(qn)`
    flex-shrink: 0;
`,Yn=t(y)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function Xn({panel:t}){let n=v(),{settings:o,save:s,editing:c,onOpen:l}=V(),u=o?.sshConnections??[],[d,f]=(0,R.useState)([]),[p,m]=(0,R.useState)(null),[h,g]=(0,R.useState)(null),[_,y]=(0,R.useState)(null),[b,x]=(0,R.useState)(null),S=(0,R.useCallback)(()=>{T.available&&Oe().then(f,()=>void 0)},[]);(0,R.useEffect)(()=>{if(T.available)return S(),T.on(e=>{e.type===`ssh.changed`&&S()})},[S]);let C=new Map(d.map(e=>[e.id,e])),w=async(e,t)=>{if(!(c||p!==null)){m(e.id);try{let r=await xt(e,n);r&&(S(),l(r,t))}finally{m(null)}}},E=async e=>{try{f(await Ae(e.id))}catch{S()}},D=async e=>{try{f(await ke(e.id))}catch{S()}},O=async e=>{let t=o?.sshConnections??[],n=t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?e:t):[...t,e];await s({sshConnections:n}),y(null)},k=async()=>{let e=b;if(!e)return;x(null);let t=(o?.sshConnections??[]).filter(t=>t.id!==e.id);try{await s({sshConnections:t})}catch{return}C.get(e.id)?.connected&&Ae(e.id).then(f,()=>S())},A=(e,t)=>{c||(e.preventDefault(),e.stopPropagation(),g({x:e.clientX,y:e.clientY,connection:t}))},ee=e=>(0,z.jsxs)(er,{children:[(0,z.jsx)(tr,{onClick:t=>{t.stopPropagation(),y({connection:e})},title:n(`edit`),type:`button`,children:(0,z.jsx)(r,{size:11})}),(0,z.jsx)(tr,{$danger:!0,onClick:t=>{t.stopPropagation(),x(e)},title:n(`delete`),type:`button`,children:(0,z.jsx)(i,{size:11})})]}),j=e=>{let t=p===e.id?`busy`:C.get(e.id)?.connected?`connected`:`disconnected`;return(0,z.jsx)(nr,{$state:t,filled:!0,padding:`1px 7px`,size:9.5,children:n(t===`busy`?`connecting`:t===`connected`?`connected`:`disconnected`)})},te=(0,z.jsxs)(Qn,{$row:t.view===`list`,onClick:()=>y({connection:null}),title:n(`add_connection`),type:`button`,children:[t.view===`list`?(0,z.jsx)(e,{size:15}):(0,z.jsx)(W,{children:(0,z.jsx)(e,{size:15})}),t.view===`list`?(0,z.jsx)(Y,{children:(0,z.jsx)(`strong`,{children:n(`add_connection`)})}):(0,z.jsx)(G,{children:(0,z.jsx)(`strong`,{children:n(`add_connection`)})})]}),ne=[];if(h){let e=h.connection,t=C.get(e.id)?.connected??!1;ne.push({label:n(`connect`),onSelect:()=>void w(e,!1),disabled:p!==null}),t&&ne.push({label:n(`disconnect`),onSelect:()=>void E(e)}),ne.push({label:n(`edit`),onSelect:()=>y({connection:e}),separatorBefore:!0},{label:n(`forget_host_key`),onSelect:()=>void D(e)},{label:n(`delete`),onSelect:()=>x(e),danger:!0,separatorBefore:!0})}let re=(0,z.jsxs)(z.Fragment,{children:[_&&(0,z.jsx)(Rn,{connection:_.connection,onCancel:()=>y(null),onSave:O},_.connection?.id??`new`),(0,z.jsx)(fe,{confirmLabel:n(`delete`),danger:!0,message:b?n(`delete_connection_question`,{name:gt(b)}):``,onCancel:()=>x(null),onConfirm:()=>void k(),open:b!==null,title:n(`delete_connection`)}),h&&(0,z.jsx)(Te,{items:ne,onClose:()=>g(null),x:h.x,y:h.y})]});return u.length===0?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(X,{children:n(`no_ssh_connections_yet`)}),(0,z.jsx)($n,{children:te}),re]}):t.view===`grid`?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(H,{children:[u.map(e=>{let t=gt(e),n=ht(e);return(0,z.jsx)(U,{$plain:c,onClick:t=>{c||w(e,P(t))},onContextMenu:t=>{c||A(t,e)},title:n,children:(0,z.jsxs)(rn,{children:[(0,z.jsx)(W,{children:(0,z.jsx)(a,{size:18})}),(0,z.jsxs)(Zn,{children:[(0,z.jsx)(`strong`,{children:t}),(0,z.jsx)(on,{children:n})]}),c?ee(e):j(e)]})},e.id)}),c&&te]}),re]}):(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(q,{children:[u.map(e=>{let t=gt(e),n=ht(e);return(0,z.jsxs)(J,{onClick:t=>{c||w(e,P(t))},onContextMenu:t=>{c||A(t,e)},title:n,type:`button`,children:[(0,z.jsx)(a,{size:15}),(0,z.jsxs)(Y,{children:[(0,z.jsx)(`strong`,{children:t}),(0,z.jsx)(K,{children:n})]}),c?ee(e):j(e)]},e.id)}),c&&te]}),re]})}var Zn=t(G)`
    flex: 1;
    overflow: hidden;

    strong {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`,Qn=t(en)`
    width: 100%;
`,$n=t.div`
    margin-top: 8px;
`,er=t.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    margin-left: auto;
`,tr=t.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: ${({$danger:e})=>e?`rgba(248, 113, 113, 0.16)`:`rgba(var(--accent-secondary-rgb), 0.24)`};
        color: ${({$danger:e})=>e?`#fca5a5`:`var(--text-primary)`};
    }
`,nr=t(Ne)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$state:e})=>e===`connected`?`rgba(var(--accent-rgb), 0.14)`:e===`busy`?`rgba(251, 191, 36, 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$state:e})=>e===`connected`?`var(--accent-primary)`:e===`busy`?`#fcd34d`:`var(--text-muted)`};
`;function rr(){let e=v(),{onRecentCleared:t}=V();return(0,z.jsx)(Ut,{onClick:()=>void de().then(t),title:e(`clear`),type:`button`,children:e(`clear`)})}function ir(){let e=v(),{onHistoryChanged:t}=V();return(0,z.jsx)(Ut,{onClick:()=>void ce().then(()=>t?.()),title:e(`clear_the_frequent_list`),type:`button`,children:e(`clear`)})}function ar({panel:e}){let t=v(),{homePath:n,onOpen:r}=V();return(0,z.jsx)(Ut,{onClick:()=>r(e.path??n),title:t(`open_folder`),type:`button`,children:t(`open`)})}function or(){let e=v(),{settings:t,save:n}=V(),[r,i]=(0,R.useState)(!1);return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Ut,{onClick:()=>i(!0),title:e(`add_connection`),type:`button`,children:e(`add_connection`)}),r&&(0,z.jsx)(Rn,{connection:null,onCancel:()=>i(!1),onSave:async e=>{t&&(await n({sshConnections:[...t.sshConnections??[],e]}),i(!1))}})]})}var sr=(0,R.createContext)(null);function Q(){let e=(0,R.useContext)(sr);if(!e)throw Error(`Sidebar panel components must be rendered inside Sidebar.`);return e}var cr=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function lr(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{cr(t)&&e(t)}}}function ur(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}var dr=t.aside`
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

    &:not(:hover):not(:focus-within) ${()=>yr} {
        display: none;
    }

    &:hover ${()=>$},
    &:focus-within ${()=>$} {
        opacity: 1;
    }
`,fr=t.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,pr=t(fr)`
    margin-top: auto;
`,mr=t.div`
    display: flex;
    flex-direction: column;
`,hr=t.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${dr}:hover ${mr}:hover > &,
    ${dr}:focus-within ${mr}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,gr=t.div`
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
`,_r=t.button`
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
`,vr=t.span`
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
`,$=t.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yr=t.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,br=t.span`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,xr=t.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,Sr=t.span`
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
`,Cr=t($)`
    flex: 1;
`,wr=t.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Tr=t.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Er=t.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    opacity: 0.85;
    transition: color 130ms ease;
`,Dr=t(yr)`
    color: inherit;
    opacity: 0.78;
`;function Or({children:e}){return(0,z.jsx)(_r,{as:`div`,$active:!1,children:(0,z.jsx)($,{children:e})})}function kr({path:e,name:t,isDirectory:n=!1,active:r=!1,trackActive:i=!1,label:a,icon:o,title:s,onActivate:c,onPathMenu:l}){let u=De(),d=I(u,e),f=o??(d&&u.useIcons?(0,z.jsx)(L,{place:d}):(0,z.jsx)(F,{isDirectory:n,name:t,path:e,size:18}));return(0,z.jsxs)(_r,{$active:r,"data-sidebar-active":i&&r?`true`:void 0,onClick:c,...lr(l),title:s??e,type:`button`,children:[f,(0,z.jsx)($,{children:a??(d?.name||t)})]})}function Ar({drive:e,active:t,trackActive:n=!1,showUsage:r=!1,onActivate:i,onPathMenu:a}){let o=Ft(e),s=o&&e.totalSize>0?1-e.freeSpace/e.totalSize:0,c=Math.round(Math.min(Math.max(s,0),1)*100),l=ne(s),u=r&&o;return(0,z.jsxs)(_r,{$active:t,"data-sidebar-active":n&&t?`true`:void 0,onClick:i,...lr(a),title:e.name,type:`button`,children:[u&&(0,z.jsx)(br,{"aria-hidden":`true`,children:(0,z.jsx)(xr,{style:{width:`${c}%`,background:l}})}),(0,z.jsxs)(Sr,{children:[(0,z.jsx)(Lt,{drive:e}),(0,z.jsxs)(Cr,{children:[(0,z.jsxs)(wr,{children:[(0,z.jsx)(Tr,{children:ie(e)}),u&&(0,z.jsxs)(Er,{$ink:O(s),children:[c,`%`]})]}),(0,z.jsx)(Dr,{children:u?`${k(e.freeSpace)} free`:It(e)})]})]})]})}function jr(){let{drives:e,currentPath:t,showFiles:n,onNavigate:r,openPathMenu:i}=Q();return(0,z.jsx)(z.Fragment,{children:e.map(e=>(0,z.jsx)(Ar,{drive:e,active:n&&D(t,e.name),showUsage:!0,onActivate:t=>r(e.name,P(t)),onPathMenu:t=>i(t,e.name,!0,{favorite:!1,onOpen:()=>r(e.name,!1),onOpenInNewTab:()=>r(e.name,!0)})},e.name))})}function Mr(){let e=v(),{settings:t,onNavigate:n,openPathMenu:r}=Q(),i=t?.favorites??[];return i.length===0?(0,z.jsx)(Or,{children:e(`no_favorites_yet`)}):(0,z.jsx)(z.Fragment,{children:i.map(e=>(0,z.jsx)(kr,{path:e.path,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.path,P(t)):void M(e.path),onPathMenu:t=>r(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?n(e.path,!1):void M(e.path),onOpenInNewTab:e.isDirectory?()=>n(e.path,!0):void 0})},e.path))})}var Nr=10,Pr=40;function Fr({panel:e}){let{homePath:t,onNavigate:n,openPathMenu:r}=Q(),i=e.path||t,[a,o]=(0,R.useState)(null);(0,R.useEffect)(()=>{i&&(o(null),le(i,!1).then(o,()=>o(null)))},[i]),(0,R.useEffect)(()=>{if(i&&T.available)return te(`fs.changed`,e=>{typeof e?.path==`string`&&D(e.path,i)&&le(i,!1,!1,0,void 0,void 0,!0).then(o,()=>void 0)})},[i]);let s=a?.entries??[],c=s.filter(e=>e.isDirectory).slice(0,Nr),l=s.filter(e=>!e.isDirectory).slice(0,Pr),u=e=>{let t=()=>e.isDirectory?n(e.fullPath,!1):void M(e.fullPath);return(0,z.jsx)(kr,{path:e.fullPath,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.fullPath,P(t)):void M(e.fullPath),onPathMenu:i=>r(i,e.fullPath,e.isDirectory,{onOpen:t,onOpenInNewTab:e.isDirectory?()=>n(e.fullPath,!0):void 0})},e.fullPath)};return(0,z.jsxs)(z.Fragment,{children:[c.map(u),l.map(u)]})}function Ir(){let e=v(),{historyVersion:t,onNavigate:n,openPathMenu:r}=Q(),[i,a]=(0,R.useState)(null);return(0,R.useEffect)(()=>{ae().then(a,()=>a([]))},[t]),(0,z.jsx)(z.Fragment,{children:(i??[]).slice(0,15).map(t=>(0,z.jsx)(kr,{path:t.path,name:t.name,isDirectory:!0,title:ee(e,t.count,`k_1_visit_path`,`count_visits_path`,{path:t.path}),onActivate:e=>n(t.path,P(e)),onPathMenu:e=>r(e,t.path,!0,{onOpen:()=>n(t.path,!1),onOpenInNewTab:()=>n(t.path,!0)})},t.path))})}function Lr({panel:e}){let{places:t,settings:n,currentPath:r,showFiles:i,onNavigate:a,openPathMenu:o,removeQuickPlace:s,onSettingsChanged:c}=Q();return(0,z.jsx)(z.Fragment,{children:ct(e,t,n).map(t=>{let n=i&&D(r,t.path);return(0,z.jsx)(kr,{path:t.path,name:t.name,label:t.name,icon:(0,z.jsx)(L,{place:t}),isDirectory:!0,active:n,trackActive:!0,onActivate:e=>a(t.path,P(e)),onPathMenu:n=>o(n,t.path,!0,{onOpen:()=>a(t.path,!1),onOpenInNewTab:()=>a(t.path,!0),remove:c?{label:`remove_from_quick_access`,onSelect:()=>s(e,t.path)}:void 0})},t.path)})})}function Rr(){let{recent:e,recentLimit:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=Q();return(0,z.jsx)(z.Fragment,{children:e.slice(0,t).map(e=>{let t=r&&D(n,e.path);return(0,z.jsx)(kr,{path:e.path,name:e.name,isDirectory:e.isDirectory,active:t,onActivate:t=>e.isDirectory?i(e.path,P(t)):void M(e.path),onPathMenu:t=>a(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?i(e.path,!1):void M(e.path),onOpenInNewTab:e.isDirectory?()=>i(e.path,!0):void 0})},e.path)})})}function zr(){let e=v(),{onNavigate:t,openPathMenu:n}=Q(),[r,i]=(0,R.useState)(null);(0,R.useEffect)(()=>{xe().then(i,()=>i([]))},[]),(0,R.useEffect)(()=>T.on(e=>{e.type===`share.peers`&&xe().then(i,()=>void 0)}),[]);let a=(r??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return a.length===0?(0,z.jsx)(Or,{children:e(`nothing_is_shared_yet`)}):(0,z.jsx)(z.Fragment,{children:a.map(({peer:e,share:r})=>(0,z.jsxs)(_r,{$active:!1,onClick:n=>t(j(e.id,r.id),P(n)),...lr(i=>n(i,j(e.id,r.id),!0,{local:!1,favorite:!1,onOpen:()=>t(j(e.id,r.id),!1),onOpenInNewTab:()=>t(j(e.id,r.id),!0)})),title:`${e.name} · ${r.name}`,type:`button`,children:[(0,z.jsx)(l,{size:16}),(0,z.jsxs)($,{children:[r.name,(0,z.jsx)(yr,{children:e.name})]})]},`${e.id}:${r.id}`))})}function Br({panel:e}){let{drives:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=Q();return(0,z.jsx)(z.Fragment,{children:t.filter(t=>t.kind===e.kind).map(e=>(0,z.jsx)(Ar,{drive:e,active:r&&D(n,e.name),trackActive:!0,onActivate:t=>i(e.name,P(t)),onPathMenu:t=>a(t,e.name,!0,{favorite:!1,onOpen:()=>i(e.name,!1),onOpenInNewTab:()=>i(e.name,!0)})},e.name))})}function Vr(){let e=v(),{settings:t,onNavigate:n}=Q(),[r,i]=(0,R.useState)(null),o=t?.sshConnections??[];if(o.length===0)return(0,z.jsx)(Or,{children:e(`no_ssh_connections_yet`)});let s=async(t,a)=>{if(r===null){i(t.id);try{let r=await xt(t,e);r&&n(r,a)}finally{i(null)}}};return(0,z.jsx)(z.Fragment,{children:o.map(t=>{let n=gt(t),i=ht(t);return(0,z.jsxs)(_r,{$active:!1,onClick:e=>void s(t,P(e)),title:`${n} · ${i}`,type:`button`,children:[(0,z.jsx)(a,{size:16}),(0,z.jsxs)($,{children:[n,(0,z.jsx)(yr,{children:r===t.id?e(`connecting`):i})]})]},t.id)})})}var Hr={quick:{icon:w,overviewBody:Cn,sidebarBody:Lr},recent:{icon:o,overviewBody:wn,overviewActions:rr,sidebarBody:Rr},frequent:{icon:d,overviewBody:Sn,overviewActions:ir,sidebarBody:Ir},drives:{icon:m,overviewBody:fn,sidebarBody:jr},folder:{icon:w,overviewBody:_n,overviewActions:ar,sidebarBody:Fr},share:{icon:l,overviewBody:Tn,sidebarBody:zr},favorites:{icon:g,overviewBody:gn,sidebarBody:Mr},network:{icon:S,overviewBody:Pn,sidebarBody:Br},cloud:{icon:u,overviewBody:Pn,sidebarBody:Br},wsl:{icon:a,overviewBody:Pn,sidebarBody:Br},ssh:{icon:a,overviewBody:Xn,overviewActions:or,sidebarBody:Vr}},Ur=Object.fromEntries(wt.map(e=>[e,{kind:e,...B[e],...Hr[e]}]));function Wr(e){return Ur[e]??Ur.folder}var Gr=Dt.map(e=>Ur[e]);function Kr({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=se(n);if(r)return(0,z.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?ve[e.icon]:void 0;if(i)return(0,z.jsx)(z.Fragment,{children:i(t)});let a=Wr(e.kind).icon;return(0,z.jsx)(a,{size:t})}export{Jt as A,dt as B,cn as C,Kt as D,Gt as E,Ft as F,Mt as I,Tt as L,$t as M,Vt as N,qt as O,V as P,wt as R,Xt as S,ln as T,mn as _,pr as a,Yt as b,_r as c,mr as d,hr as f,hn as g,sr as h,dr as i,Qt as j,sn as k,$ as l,lr as m,Gr as n,vr as o,ur as p,Wr as r,gr as s,Kr as t,fr as u,Wt as v,Ht as w,Zt as x,Ut as y,ft as z};