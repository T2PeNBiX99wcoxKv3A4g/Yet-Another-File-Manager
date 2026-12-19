import{At as e,Cn as t,D as n,Et as r,H as i,Ht as a,I as o,On as s,P as c,Pt as l,R as u,Rt as d,Tn as f,V as p,Y as m,c as h,ct as g,gn as _,hn as v,i as y,it as b,lt as x,ot as S,s as C,tt as w,yn as T}from"./buttons-BdGfPVuI.js";import{C as E,G as D,K as O,O as k,S as A,U as j,et as M,g as ee,q as N,rt as te,w as ne}from"./scrollbars-rL5c0pEA.js";import{C as re,G as ie,Tt as ae,a as oe,b as se,j as P,n as ce,o as le,t as ue}from"./ConfirmDialog-cjBG2nLB.js";import{A as de,i as F,k as fe,x as pe}from"./dialogs-CJW1jEY2.js";import{A as me,S as he,T as ge,f as _e,j as ve,o as ye,p as be,q as I}from"./share-DyxJiyWY.js";import{c as xe,r as Se,s as Ce,t as we}from"./grouping-CUPgniLK.js";import{_ as Te,a as Ee,c as L,g as R,i as De,l as z,n as Oe,p as ke,t as Ae}from"./ssh-BzAAbrnb.js";import{t as je}from"./atoms-CCyGdX2b.js";import{i as Me,n as Ne,r as Pe,t as Fe}from"./dialog-Btuf-pZ0.js";import{a as Ie,t as Le}from"./SelectMenu-D-xfhNRt.js";import{C as Re,_ as ze,a as Be,b as Ve,g as He,h as Ue,i as We,l as Ge,n as Ke,o as qe,r as Je,s as Ye,t as Xe,u as Ze,v as Qe,w as $e,y as et}from"./EntryTiles-BKAKa2E7.js";import{t as tt}from"./IconPicker-DkIVt-NN.js";var nt=`home`;function rt(e){return e.split(`:`)[0]===nt}function it(e){return e.startsWith(`folder:`)||rt(e)?`folder`:e.split(`:`)[0]}function at(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function ot(e,t,n){return e.id===`quick`?t:(e.places??[]).map(e=>{let r=t.find(t=>D(t.path,e));return{name:n?.placeNames?.[e]??r?.name??(A(e)||e),path:e,kind:`folder`,icon:r?.icon??n?.placeIcons?.[e]??null}})}var B=s(f(),1),V=_(),st=null,ct=null;function lt(e){st=e}function ut(e){ct=e}function dt(e){return st?st(e):Promise.resolve(null)}function ft(e){return ct?ct(e):Promise.resolve(!1)}function pt(e){let t=e.port&&e.port!==22?`:${e.port}`:``;return`${e.username}@${e.host}${t}`}function mt(e){return e.name?.trim()||pt(e)}function ht(e){let t=e.name?.trim(),n=pt(e);return t?`${t} (${n})`:n}var gt={authentication_failed:`Authentication failed. Check the username and password and try again.`,invalid_passphrase:`The passphrase did not unlock the private key. Try again.`,host_key_changed_message:`The host key for {host}:{port} has changed.
New key ({algorithm}): {fingerprint}
Previously trusted: {expected}
Forget the saved host key from the connection menu before connecting again.`,ssh_key_error:`The private key file could not be read: {error}`,ssh_public_key_selected:`That is a public key (.pub). Choose the matching private key without the .pub extension; the public key belongs on the server in ~/.ssh/authorized_keys.`,ssh_connection_failed:`Could not connect to the SSH server: {error}`,ssh_connection_not_found:`That SSH connection no longer exists.`,ssh_unavailable:`SSH connections need the desktop app.`,ssh_invalid_connection:`The SSH connection settings are not valid: {error}`};function _t(e,t){return t?e.replace(/\{(\w+)\}/g,(e,n)=>t[n]===void 0?e:String(t[n])):e}var vt=((e,t)=>_t(gt[e]??e,t));async function yt(e,t=vt){let n=t,r=ht(e),i=e.auth===`key`,a,o,s,c,l=!1,u;for(;;){let t={};i?o!==void 0&&(t.passphrase=o):a!==void 0&&(t.password=a),l&&u&&(t.trustHostKey=!0,t.hostKeyFingerprint=u);let d;try{d=await Ae(e.id,t)}catch(e){return await F(n(`ssh_connection_failed`,{error:e instanceof Error?e.message:String(e)})),null}if(d.ok)return d.location??null;let f=d.errorCode??``;switch(f){case`password_required`:{let e=await dt({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`auth_failed`:{if(i)return await F(n(`authentication_failed`)),null;a=void 0,s=n(`authentication_failed`);let e=await dt({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`passphrase_required`:{let e=await dt({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`invalid_passphrase`:{o=void 0,c=n(`invalid_passphrase`);let e=await dt({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`host_key_unknown`:{let t=d.hostKeyAlgorithm??``,n=d.hostKeyFingerprint??``;if(!await ft({connectionLabel:r,host:e.host,port:e.port,algorithm:t,fingerprint:n}))return null;l=!0,u=n;break}case`host_key_changed`:return await F(n(`host_key_changed_message`,{host:e.host,port:e.port,algorithm:d.hostKeyAlgorithm??``,fingerprint:d.hostKeyFingerprint??``,expected:d.expectedHostKeyFingerprint??``})),null;case`key_error`:return await F(n(`ssh_key_error`,{error:d.error?.trim()||f})),null;case`public_key_selected`:return await F(n(`ssh_public_key_selected`)),null;case`connection_failed`:return await F(n(`ssh_connection_failed`,{error:d.error?.trim()||f})),null;case`not_found`:return await F(n(`ssh_connection_not_found`)),null;case`unavailable`:return await F(n(`ssh_unavailable`)),null;case`invalid`:return await F(n(`ssh_invalid_connection`,{error:d.error?.trim()||f})),null;default:return await F(d.error?.trim()||n(`ssh_connection_failed`,{error:f})),null}}}var bt={quick:{title:`quick_access`,addOrder:0,defaultOrder:0,defaultView:`grid`,addable:!0,defaultPinned:!0},recent:{title:`recent`,addOrder:1,defaultOrder:2,addable:!0,defaultPinned:!0},frequent:{title:`frequent`,addOrder:2,defaultOrder:1,addable:!0,defaultPinned:!0},drives:{title:`drives`,addLabel:`this_pc`,addOrder:3,defaultOrder:3,addable:!0,defaultPinned:!0},folder:{title:`folder_2`,addOrder:6,addable:!0,defaultPinned:!1,selfFramed:!0,resizable:!0},share:{title:`shared`,addOrder:4,defaultOrder:8,addable:!0,defaultPinned:!1},favorites:{title:`favorites`,addOrder:5,defaultOrder:9,addable:!0,defaultPinned:!1},network:{title:`network`,addOrder:7,defaultOrder:4,addable:!0,defaultPinned:!1},cloud:{title:`cloud`,addOrder:8,defaultOrder:5,addable:!0,defaultPinned:!1},wsl:{title:`wsl`,addOrder:9,defaultOrder:6,platforms:[`windows`],addable:!0,defaultPinned:!1},ssh:{title:`ssh`,addOrder:10,defaultOrder:7,addable:!0,defaultPinned:!1}},H=bt;function xt(e){return H[e]??H.folder}var St=Object.keys(bt),Ct=St.filter(e=>H[e].defaultOrder!==void 0).sort((e,t)=>(H[e].defaultOrder??0)-(H[t].defaultOrder??0));Object.fromEntries(St.map(e=>[e,H[e].title]));var wt=Ct.filter(e=>H[e].defaultPinned),Tt=St.filter(e=>H[e].addable).sort((e,t)=>(H[e].addOrder??2**53-1)-(H[t].addOrder??2**53-1));function Et(e,t){let n=H[e].platforms;if(!n||t===void 0)return!0;let r=t.toLowerCase();return n.some(e=>e===r)}function Dt(e){return St.filter(t=>Et(t,e))}function Ot(e){return Ct.filter(t=>Et(t,e))}function kt(e){return wt.filter(t=>Et(t,e))}function At(e){return Tt.filter(t=>Et(t,e))}var jt=[`quick`,`recent`,`frequent`,`drives`,`folder`,`share`,`favorites`];function Mt(e){let t=e&&e.length>0?e:jt;return new Set(t.map(e=>it(e)))}function Nt(e,t,n){let r=Ot(n),i=Mt(t),a=r.filter(e=>!i.has(e));if(a.length===0)return[...e];let o=[...e],s=new Set(o.map(e=>it(e))),c=new Map(r.map((e,t)=>[e,t]));for(let e of a){if(s.has(e))continue;let t=c.get(e)??r.length,n=o.findIndex(e=>{let n=c.get(it(e));return n!==void 0&&n>t});o.splice(n<0?o.length:n,0,e),s.add(e)}return o}function Pt(e){return e.startsWith(`folder:`)||rt(e)?!0:St.some(t=>t!==`folder`&&(e===t||e.startsWith(`${t}:`)))}function Ft(e,t=``,n){let r=e?.overviewPanels,i=e?.overviewHidden??[],a=r==null?Ot(n):Nt(r,e?.overviewPanelCatalog,n),o=[...new Set(a)].filter(e=>!i.includes(e)&&Pt(e)&&Et(it(e),n)),s=e?.overviewTitles??{},c=e?.overviewViews??{},l=e?.overviewIcons??{},u=e?.overviewPinned??kt(n);return o.map(n=>{let r=it(n),i=xt(r);return{id:n,kind:r,path:r===`folder`?rt(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:s[n]??It(n,r),view:c[n]===`grid`?`grid`:c[n]===`list`?`list`:i.defaultView??`list`,icon:l[n],pinned:u.includes(n)}})}function It(e,t){return rt(e)?`home`:t===`folder`?A(e.slice(7))||e:`${xt(t).title}${at(e)}`}var Lt={onedrive:`OneDrive`,"google-drive":`Google Drive`,dropbox:`Dropbox`,icloud:`iCloud Drive`,nextcloud:`Nextcloud`,owncloud:`ownCloud`,pcloud:`pCloud`,mega:`MEGA`,box:`Box`,wsl:`WSL`,smb:`SMB`,nfs:`NFS`,ssh:`SSH`,webdav:`WebDAV`,afp:`AFP`,seafile:`Seafile`,"synology-drive":`Synology Drive`,"proton-drive":`Proton Drive`,filen:`Filen`,kdrive:`kDrive`,jottacloud:`Jottacloud`,"yandex-disk":`Yandex Disk`,koofr:`Koofr`};function Rt(e){return!e.kind||e.kind===`volume`}function zt(e){return e.provider&&Lt[e.provider]?Lt[e.provider]:e.format?e.format.toUpperCase():e.kind===`wsl`?`WSL`:e.kind===`cloud`?`Cloud`:e.kind===`network`?`Network`:``}function Bt({drive:e,size:t=18}){return e.kind===`cloud`?(0,V.jsx)(u,{size:t}):e.kind===`wsl`?(0,V.jsx)(a,{size:t}):e.kind===`network`?(0,V.jsx)(l,{size:t}):(0,V.jsx)(m,{size:t})}function Vt({value:e,onChange:t,onCommit:n,onCancel:r,maxLength:a=120}){let o=v();return(0,V.jsxs)(Ht,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,V.jsx)(`input`,{autoFocus:!0,maxLength:a,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&r()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,V.jsx)(Ut,{onClick:r,title:o(`cancel`),type:`button`,children:(0,V.jsx)(i,{size:11})}),(0,V.jsx)(Ut,{$apply:!0,onClick:n,title:o(`rename_volume`),type:`button`,children:(0,V.jsx)(c,{size:12})})]})}var Ht=t.span`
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
`,Ut=t.button`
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
`,Wt=(0,B.createContext)(null);function U(){let e=(0,B.useContext)(Wt);if(!e)throw Error(`Overview panel components must be rendered inside OverviewView.`);return e}var Gt=t.button`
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
`,Kt=t.button`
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
`,qt=t.div`
    position: relative;
    display: inline-flex;
`,Jt=t.div`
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
`,Yt=t.button`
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
`,Xt=t.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,Zt=t.section`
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
`,Qt=t.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    /* Headers without a trailing action are shorter than one with a clear/open button, which
       would move their panel bodies a few pixels up. Keep every head one height so each row's
       panel cards start on the same line. */
    min-height: 26px;
`,$t=t.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,en=t.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,tn=t.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,nn=t.input`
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
`,W=t.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,rn=t.div`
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
`,G=t.span`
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
`,K=t.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,q=t.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,J=t.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,Y=t.button`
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
`,X=t.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,an=t.button`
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
`,on=t.span`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,sn=t.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,cn=t.span`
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
`,ln=t.span`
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
`,un=t(q)`
    color: inherit;
    opacity: 0.8;
`,dn=t.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,fn=t.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,pn=t.button`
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
`,mn=t.button`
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
`,hn=t.button`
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
`,Z=t.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`;function gn({panel:e}){let t=v(),{drives:n,editing:i,platform:a,selectedPath:o,pickCard:s,onOpen:c,openCardMenu:l,driveRename:u,setDriveRename:d,startDriveRename:f,applyDriveRename:p}=U();if(n.length===0)return(0,V.jsx)(Z,{children:t(`no_drives_are_available`)});let m=a===`windows`,h=n.map(n=>{let a=Rt(n),h=a&&n.totalSize>0?1-n.freeSpace/n.totalSize:0,g=Math.round(Math.min(Math.max(h,0),1)*100),_=N(h),v=a?(0,V.jsx)(on,{"aria-hidden":`true`,children:(0,V.jsx)(sn,{style:{width:`${g}%`,background:_}})}):null,y=u?.drive.name===n.name,b=y?(0,V.jsx)(Vt,{maxLength:32,onCancel:()=>d(null),onChange:e=>d({drive:n,label:e}),onCommit:()=>void p(),value:u?.label??``}):(0,V.jsx)(V.Fragment,{children:ne(n)}),x=!y&&i&&m&&a&&(0,V.jsx)(hn,{onClick:e=>{e.stopPropagation(),f(n)},title:t(`rename_volume`),type:`button`,children:(0,V.jsx)(r,{size:11})}),S=a?(0,V.jsx)(un,{children:t(`free_free_of_total`,{free:k(n.freeSpace),total:k(n.totalSize)})}):(0,V.jsx)(un,{children:zt(n)});return e.view===`grid`?(0,V.jsxs)(rn,{$plain:!1,$selected:o===n.name,onClick:e=>{!y&&s(n.name,!0)||y||c(n.name,I(e))},onDoubleClick:()=>!y&&c(n.name,!1),onContextMenu:e=>!y&&l(e,n.name,!0),title:n.name,children:[v,(0,V.jsxs)(cn,{children:[(0,V.jsx)(G,{children:(0,V.jsx)(Bt,{drive:n,size:18})}),(0,V.jsxs)(K,{children:[(0,V.jsxs)(`strong`,{children:[b,y&&E(n),x]}),S]}),a&&(0,V.jsxs)(ln,{$ink:O(h),children:[g,`%`]})]})]},n.name):(0,V.jsxs)(Y,{as:y?`div`:`button`,$selected:o===n.name,onClick:y?void 0:e=>{s(n.name,!0)||c(n.name,I(e))},onDoubleClick:y?void 0:()=>c(n.name,!1),onContextMenu:y?void 0:e=>l(e,n.name,!0),title:n.name,type:y?void 0:`button`,children:[v,(0,V.jsxs)(cn,{children:[(0,V.jsx)(Bt,{drive:n,size:18}),(0,V.jsxs)(X,{children:[(0,V.jsxs)(`strong`,{children:[b,y&&E(n),x]}),S]}),a&&(0,V.jsxs)(ln,{$ink:O(h),children:[g,`%`]})]})]},n.name)});return e.view===`grid`?(0,V.jsx)(W,{children:h}):(0,V.jsx)(J,{children:h})}function _n({editing:e=!1,renaming:t=!1}={}){return!e&&!t}function vn(t,r,i){return[{label:t(`open`),icon:(0,V.jsx)(n,{size:14}),onSelect:r},{label:t(`open_in_new_tab`),icon:(0,V.jsx)(e,{size:14}),onSelect:i}]}function yn(t,r){let o=r.local??!0,s=[{label:t(`open`),icon:(0,V.jsx)(n,{size:14}),onSelect:r.onOpen}];return r.onOpenInNewTab&&s.push({label:t(`open_in_new_tab`),icon:(0,V.jsx)(e,{size:14}),onSelect:r.onOpenInNewTab}),o&&(s.push({label:t(`copy_as_path`),icon:(0,V.jsx)(p,{size:14}),separatorBefore:!0,onSelect:()=>void xe(r.path)}),r.isDirectory&&s.push({label:t(`open_in_terminal`),icon:(0,V.jsx)(a,{size:14}),onSelect:()=>void pe(r.path)}),r.favorite&&s.push({label:t(r.favorite.active?`remove_from_favorites`:`add_to_favorites`),icon:r.favorite.active?(0,V.jsx)(x,{size:14}):(0,V.jsx)(g,{size:14}),onSelect:r.favorite.onSelect})),r.remove&&s.push({label:t(r.remove.label),icon:(0,V.jsx)(i,{size:14}),onSelect:r.remove.onSelect}),o&&s.push({label:t(r.platform===`windows`?`show_in_explorer`:`show_in_file_manager`),icon:(0,V.jsx)(w,{size:14}),separatorBefore:!0,onSelect:()=>void fe(r.path)},{label:t(`properties`),icon:(0,V.jsx)(b,{size:14}),onSelect:()=>void de([r.path])}),s}function bn({panel:t}){let n=v(),r=Te(),{settings:a,save:o,editing:s,selectedPath:c,pickCard:l,onOpen:u,openCardMenu:d}=U(),f=a?.favorites??[],p=async e=>{await o({favorites:f.filter(t=>t.path!==e)})},m=async(e,t)=>{e&&!f.some(t=>D(t.path,e))&&await o({favorites:[...f,{path:e,name:A(e)||e,isDirectory:t}]})},h=(e,t,n)=>{s||l(t,n)||(n?u(t,I(e)):P(t))},g=s?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(an,{$row:t.view===`list`,onClick:()=>void me().then(e=>m(e,!1)),title:n(`pin_any_file_here`),type:`button`,children:[t.view===`list`?(0,V.jsx)(e,{size:15}):(0,V.jsx)(G,{children:(0,V.jsx)(e,{size:15})}),t.view===`list`?(0,V.jsxs)(X,{children:[(0,V.jsx)(`strong`,{children:n(`add_file`)}),(0,V.jsx)(q,{children:n(`pin_any_file_here`)})]}):(0,V.jsxs)(K,{children:[(0,V.jsx)(`strong`,{children:n(`add_file`)}),(0,V.jsx)(q,{children:n(`pin_any_file_here`)})]})]}),(0,V.jsxs)(an,{$row:t.view===`list`,onClick:()=>void ve().then(e=>m(e,!0)),title:n(`pin_any_folder_here`),type:`button`,children:[t.view===`list`?(0,V.jsx)(e,{size:15}):(0,V.jsx)(G,{children:(0,V.jsx)(e,{size:15})}),t.view===`list`?(0,V.jsxs)(X,{children:[(0,V.jsx)(`strong`,{children:n(`add_folder`)}),(0,V.jsx)(q,{children:n(`pin_any_folder_here`)})]}):(0,V.jsxs)(K,{children:[(0,V.jsx)(`strong`,{children:n(`add_folder`)}),(0,V.jsx)(q,{children:n(`pin_any_folder_here`)})]})]})]}):null;return f.length===0&&!s?(0,V.jsx)(Z,{children:n(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):t.view===`grid`?(0,V.jsxs)(W,{children:[f.map(e=>{let t=R(r,e.path);return(0,V.jsxs)(rn,{$plain:s,$selected:c===e.path,onClick:t=>h(t,e.path,e.isDirectory),onDoubleClick:()=>!s&&u(e.path,!1),onContextMenu:t=>_n({editing:s})&&d(t,e.path,e.isDirectory),title:e.path,children:[s&&(0,V.jsx)(mn,{onClick:t=>{t.stopPropagation(),p(e.path)},title:n(`remove_from_favorites`),type:`button`,children:(0,V.jsx)(i,{size:11})}),(0,V.jsx)(G,{children:t&&r.useIcons?(0,V.jsx)(z,{place:t,size:18}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,V.jsxs)(K,{children:[(0,V.jsx)(`strong`,{children:t?.name||e.name}),(0,V.jsx)(q,{children:e.path})]})]},e.path)}),g]}):(0,V.jsxs)(J,{children:[f.map(e=>{let t=R(r,e.path);return(0,V.jsxs)(Y,{$selected:c===e.path,onClick:t=>h(t,e.path,e.isDirectory),onDoubleClick:()=>!s&&u(e.path,!1),onContextMenu:t=>_n({editing:s})&&d(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&r.useIcons?(0,V.jsx)(z,{place:t,size:15}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,V.jsxs)(X,{children:[(0,V.jsx)(`strong`,{children:t?.name||e.name}),(0,V.jsx)(q,{children:e.path})]}),s&&(0,V.jsx)(mn,{$inline:!0,onClick:t=>{t.stopPropagation(),p(e.path)},title:n(`remove_from_favorites`),type:`button`,children:(0,V.jsx)(i,{size:11})})]},e.path)}),g]})}function xn({panel:e}){let{homePath:t,settings:n,panelSizes:r,visibilityVersion:i,openCardMenu:a,onOpen:o,onPick:s,onSelectionChange:c}=U(),l=r[e.id]??he();return(0,V.jsx)(Tn,{gridSize:l.gridSize,iconSize:l.iconSize,mode:e.view,onContextMenu:a,onOpen:o,onPick:s,onSelectionChange:c,path:e.path??t,showCheckboxes:n?.showCheckboxes??ie().showCheckboxes,visibilityVersion:i})}var Sn=t(Ke)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,Cn=t(Ze)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,wn=t(He)`
    user-select: none;
`;function Tn({path:e,mode:t,iconSize:n,gridSize:r,onOpen:i,onContextMenu:a,onPick:o,onSelectionChange:s,showCheckboxes:l,visibilityVersion:u}){let d=v(),[f,p]=(0,B.useState)(null),[m,h]=(0,B.useState)(()=>new Set),g=(0,B.useRef)(null),_=Te();(0,B.useEffect)(()=>{e&&(p(null),se(e).then(p,()=>p(null)))},[e,u]),(0,B.useEffect)(()=>{if(T.available)return ee(`fs.changed`,t=>{typeof t?.path==`string`&&D(t.path,e)&&se(e,!1,!1,0,void 0,void 0,!0).then(p,()=>void 0)})},[e]),(0,B.useEffect)(()=>h(new Set),[e]);let y=(0,B.useMemo)(()=>f?Se(f.entries,we,e=>e):[],[f]),b=(0,B.useMemo)(()=>y.flatMap(e=>e.items.map(e=>e.fullPath)),[y]);if((0,B.useEffect)(()=>s?.([...m]),[m,s]),!f)return(0,V.jsx)(Z,{children:d(`reading`)});let x=b.length>0&&m.size>=b.length,S=m.size>0&&!x,C=Math.max(34,n+14),w=(e,t)=>{let n=e.ctrlKey||e.metaKey;h(r=>{if(e.shiftKey&&g.current!==null){let e=b.indexOf(g.current),i=b.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(b[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),g.current=t,e}return g.current=t,new Set([t])})},E=e=>{g.current=e,h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=(e,t)=>{h(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},A=()=>{x?h(new Set):(g.current=b[0]??null,h(new Set(b)))},j=(e,t)=>{t.isDirectory?i(t.fullPath,I(e)):o?o(t.fullPath):P(t.fullPath)},M=e=>{let t=ke(e.name,e.isDirectory,null,d);if(!e.isDirectory)return d(`type_size`,{type:t,size:k(e.size)});let n=f.counts[e.name];return n===void 0?t:d(`type_count_items`,{type:t,count:n})},N=e=>{let t=R(_,e.fullPath),n=m.has(e.fullPath);return(0,V.jsxs)(Ue,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:n,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>w(t,e.fullPath),onContextMenu:t=>a?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>j(t,e),title:e.name,children:[l&&(0,V.jsx)(Cn,{$checked:n,onClick:t=>{t.stopPropagation(),E(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(n?`deselect`:`select`),type:`button`,children:n&&(0,V.jsx)(c,{size:10})}),(0,V.jsx)(Qe,{children:(0,V.jsx)(ze,{children:t&&_.useIcons?(0,V.jsx)(z,{place:t,size:$e(r)}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:$e(r)})})}),(0,V.jsxs)(wn,{children:[(0,V.jsx)(Ve,{children:t?.name||e.name}),(0,V.jsx)(et,{children:M(e)})]})]},e.fullPath)},te=e=>{let t=R(_,e.fullPath),r=m.has(e.fullPath);return(0,V.jsxs)(Y,{as:`div`,$height:C,$selected:r,"data-path":e.fullPath,onClick:t=>w(t,e.fullPath),onContextMenu:t=>a?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>j(t,e),title:e.name,children:[l&&(0,V.jsx)(Ze,{$checked:r,onClick:t=>{t.stopPropagation(),E(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(r?`deselect`:`select`),type:`button`,children:r&&(0,V.jsx)(c,{size:10})}),t&&_.useIcons?(0,V.jsx)(z,{place:t,size:n}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:n}),(0,V.jsxs)(X,{children:[(0,V.jsx)(`strong`,{children:t?.name||e.name}),(0,V.jsx)(q,{children:M(e)})]})]},e.fullPath)};return(0,V.jsx)(Sn,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||h(new Set)},children:f.entries.length===0?(0,V.jsx)(Z,{children:d(`this_folder_is_empty`)}):(0,V.jsxs)(V.Fragment,{children:[l&&(0,V.jsxs)(Ye,{children:[(0,V.jsx)(Ge,{$checked:x,$partial:S,"aria-label":d(x?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),A()},title:d(x?`select_none`:`select_all`),type:`button`,children:x?(0,V.jsx)(c,{size:10}):S?(0,V.jsx)(Xe,{}):null}),(0,V.jsx)(`span`,{children:d(x?`select_none`:`select_all`)})]}),y.map(e=>{let n=e.items.map(e=>e.fullPath),i=n.filter(e=>m.has(e)).length,a=n.length>0&&i===n.length;return(0,V.jsxs)(qe,{children:[(0,V.jsxs)(We,{children:[l&&(0,V.jsx)(Ge,{$checked:a,$partial:i>0&&!a,"aria-label":d(a?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),O(n,!a)},title:d(a?`select_none`:`select_all`),type:`button`,children:a?(0,V.jsx)(c,{size:10}):i>0?(0,V.jsx)(Xe,{}):null}),d(e.label),(0,V.jsx)(Je,{children:e.items.length}),(0,V.jsx)(Be,{})]}),t===`grid`?(0,V.jsx)(Re,{$size:r,children:e.items.map(N)}):(0,V.jsx)(J,{children:e.items.map(te)})]},e.id)})]})})}function En({panel:e}){let t=v(),n=Te(),{historyVersion:r,selectCards:i,onOpen:a,onSelectionChange:o,openCardMenu:s}=U(),[c,l]=(0,B.useState)(null),[u,d]=(0,B.useState)(null),f=e=>i?(d(e),o?.([e]),!0):!1;if((0,B.useEffect)(()=>{re().then(l,()=>l([]))},[r]),!c)return(0,V.jsx)(Z,{children:t(`reading`)});if(c.length===0)return(0,V.jsx)(Z,{children:t(`folders_you_open_often_show_up_here`)});let p=e=>j(t,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),m=(e,t)=>{f(e.path)||(e.isDirectory?a(e.path,t):P(e.path))};return e.view===`grid`?(0,V.jsx)(W,{children:c.map(e=>{let t=R(n,e.path);return(0,V.jsxs)(rn,{$plain:!1,$selected:u===e.path,onClick:t=>m(e,I(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):P(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,children:[(0,V.jsx)(G,{children:t&&n.useIcons?(0,V.jsx)(z,{place:t,size:18}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,V.jsxs)(K,{children:[(0,V.jsx)(`strong`,{children:t?.name||e.name}),(0,V.jsx)(q,{children:p(e)})]})]},e.path)})}):(0,V.jsx)(J,{children:c.map(e=>{let t=R(n,e.path);return(0,V.jsxs)(Y,{$selected:u===e.path,onClick:t=>m(e,I(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):P(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?(0,V.jsx)(z,{place:t,size:15}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,V.jsxs)(X,{children:[(0,V.jsx)(`strong`,{children:t?.name||e.name}),(0,V.jsx)(q,{children:p(e)})]})]},e.path)})})}function Dn({panel:t}){let n=v(),{places:a,editing:o,settings:s,selectedPath:c,readOnly:l,pickCard:u,onOpen:d,openCardMenu:f,setIconEditor:p,isPlaceIconOpen:m,setPlaceIcon:h,placeRename:g,setPlaceRename:_,renamePlaceName:y,placeDrop:b,addPlace:x,removePlace:S}=U(),C=ot(t,a,s),w=(e,r)=>f(e,r,!0,l?void 0:[{label:n(`remove_from_quick_access`),icon:(0,V.jsx)(i,{size:14}),onSelect:()=>void S(t,r)}]);return!o&&C.length===0?(0,V.jsx)(Z,{children:n(`no_folders_in_this_quick_access_panel_yet`)}):t.view===`grid`?(0,V.jsxs)(W,{children:[C.map(e=>(0,V.jsxs)(rn,{$plain:o,$selected:c===e.path,...b(t,e.path),onClick:t=>{!o&&!u(e.path,!0)&&d(e.path,I(t))},onDoubleClick:()=>!o&&d(e.path,!1),onContextMenu:t=>_n({editing:o})&&w(t,e.path),title:e.path,children:[o&&(0,V.jsx)(mn,{onClick:n=>{n.stopPropagation(),S(t,e.path)},title:n(`remove_from_quick_access`),type:`button`,children:(0,V.jsx)(i,{size:11})}),(0,V.jsxs)(fn,{children:[o?(0,V.jsx)(pn,{onClick:t=>{t.stopPropagation(),p(m(e.path)?null:{kind:`place`,id:e.path})},onPointerDown:e=>e.stopPropagation(),title:n(`change_icon`),type:`button`,children:(0,V.jsx)(G,{children:(0,V.jsx)(z,{place:e})})}):(0,V.jsx)(G,{children:(0,V.jsx)(z,{place:e})}),m(e.path)&&(0,V.jsx)(tt,{onPick:t=>void h(e.path,t),value:s?.placeIcons?.[e.path]??e.icon})]}),(0,V.jsxs)(K,{children:[g?.path===e.path?(0,V.jsx)(`strong`,{children:(0,V.jsx)(Vt,{onCancel:()=>_(null),onChange:t=>_({path:e.path,name:t}),onCommit:()=>void y(e.path,g?.name??``),value:g?.name??``})}):(0,V.jsxs)(`strong`,{children:[e.name,o&&(0,V.jsx)(hn,{onClick:t=>{t.stopPropagation(),p(null),_({path:e.path,name:e.name})},title:n(`rename_folder`),type:`button`,children:(0,V.jsx)(r,{size:11})})]}),(0,V.jsx)(q,{children:e.path})]})]},e.path)),o&&(0,V.jsxs)(an,{onClick:()=>void x(t),title:n(`pin_a_folder_here`),type:`button`,children:[(0,V.jsx)(G,{children:(0,V.jsx)(e,{size:15})}),(0,V.jsxs)(K,{children:[(0,V.jsx)(`strong`,{children:n(`add_folder`)}),(0,V.jsx)(q,{children:n(`pin_a_directory_here`)})]})]})]}):(0,V.jsxs)(J,{children:[C.map(e=>(0,V.jsxs)(Y,{$selected:c===e.path,...b(t,e.path),onClick:t=>{!o&&!u(e.path,!0)&&d(e.path,I(t))},onDoubleClick:()=>!o&&d(e.path,!1),onContextMenu:t=>_n({editing:o})&&w(t,e.path),title:e.path,type:`button`,children:[(0,V.jsxs)(fn,{children:[o?(0,V.jsx)(pn,{onClick:t=>{t.stopPropagation(),p(m(e.path)?null:{kind:`place`,id:e.path})},onPointerDown:e=>e.stopPropagation(),title:n(`change_icon`),type:`button`,children:(0,V.jsx)(z,{place:e,size:15})}):(0,V.jsx)(z,{place:e,size:15}),m(e.path)&&(0,V.jsx)(tt,{onPick:t=>void h(e.path,t),value:s?.placeIcons?.[e.path]??e.icon})]}),(0,V.jsxs)(X,{children:[g?.path===e.path?(0,V.jsx)(`strong`,{children:(0,V.jsx)(Vt,{onCancel:()=>_(null),onChange:t=>_({path:e.path,name:t}),onCommit:()=>void y(e.path,g?.name??``),value:g?.name??``})}):(0,V.jsxs)(`strong`,{children:[e.name,o&&(0,V.jsx)(hn,{onClick:t=>{t.stopPropagation(),p(null),_({path:e.path,name:e.name})},title:n(`rename_folder`),type:`button`,children:(0,V.jsx)(r,{size:11})})]}),(0,V.jsx)(q,{children:e.path})]}),o&&(0,V.jsx)(mn,{$inline:!0,onClick:n=>{n.stopPropagation(),S(t,e.path)},title:n(`remove_from_quick_access`),type:`button`,children:(0,V.jsx)(i,{size:11})})]},e.path)),o&&(0,V.jsxs)(an,{$row:!0,onClick:()=>void x(t),title:n(`pin_a_folder_here`),type:`button`,children:[(0,V.jsx)(e,{size:15}),(0,V.jsxs)(X,{children:[(0,V.jsx)(`strong`,{children:n(`add_folder`)}),(0,V.jsx)(q,{children:n(`pin_a_directory_here`)})]})]})]})}function On({panel:e}){let t=v(),n=Te(),{recent:r,recentLimit:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c}=U();if(r.length===0)return(0,V.jsx)(Z,{children:t(`files_and_folders_you_open_show_up_here`)});let l=r.slice(0,i);return e.view===`grid`?(0,V.jsx)(W,{children:l.map(e=>{let t=R(n,e.path);return(0,V.jsxs)(rn,{$plain:!1,$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,I(t)):P(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):P(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,children:[(0,V.jsx)(G,{children:t&&n.useIcons?(0,V.jsx)(z,{place:t,size:18}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,V.jsxs)(K,{children:[(0,V.jsx)(`strong`,{children:t?.name||e.name}),(0,V.jsx)(q,{children:e.path})]})]},e.path)})}):(0,V.jsx)(J,{children:l.map(e=>{let t=R(n,e.path);return(0,V.jsxs)(Y,{$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,I(t)):P(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):P(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?(0,V.jsx)(z,{place:t,size:15}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,V.jsxs)(X,{children:[(0,V.jsx)(`strong`,{children:t?.name||e.name}),(0,V.jsx)(q,{children:e.path})]})]},e.path)})})}function kn(){let e=v(),{onOpen:t,platform:n}=U(),[r,i]=(0,B.useState)([]),[a,o]=(0,B.useState)(null),[s,c]=(0,B.useState)(``),[u,d]=(0,B.useState)(null);(0,B.useEffect)(()=>{if(T.available)return be().then(i,()=>void 0),T.on(e=>{e.type===`share.peers`&&ye().then(i,()=>void 0)})},[]);let f=async e=>{o(e.id);try{await _e(e.host,e.port)}finally{o(null)}},p=async()=>{let e=s.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){o(`manual`);try{await _e(n,r)}finally{o(null)}}};return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(An,{children:[(0,V.jsxs)(jn,{children:[(0,V.jsx)(Mn,{onChange:e=>c(e.target.value),onKeyDown:e=>{e.key===`Enter`&&p()},placeholder:e(`address_e_g_192_168_1_20_45701`),value:s}),(0,V.jsx)(Ln,{disabled:a!==null||!s.includes(`:`),onClick:()=>void p(),type:`button`,children:e(a===`manual`?`pairing`:`pair_by_address`)})]}),r.length===0&&(0,V.jsx)(Z,{children:e(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),r.map(n=>(0,V.jsxs)(Nn,{children:[(0,V.jsxs)(Pn,{children:[(0,V.jsx)(l,{size:14}),(0,V.jsx)(Fn,{title:n.host,children:n.name}),(0,V.jsx)(In,{$online:n.online,filled:!0,padding:`1px 7px`,size:9.5,children:n.paired?n.online?e(`paired`):e(`offline`):e(`not_paired`)}),!n.paired&&n.online&&(0,V.jsx)(Ln,{disabled:a===n.id,onClick:()=>void f(n),type:`button`,children:a===n.id?e(`pairing`):e(`pair`)})]}),n.paired&&n.shares.length===0&&(0,V.jsx)(q,{children:e(`no_folders_are_shared_with_the_app_on_this_device`)}),n.shares.map(e=>(0,V.jsxs)(Y,{onClick:r=>t(M(n.id,e.id),I(r)),onContextMenu:t=>{t.preventDefault(),t.stopPropagation(),d({x:t.clientX,y:t.clientY,location:M(n.id,e.id)})},title:`${n.name} · ${e.name}`,type:`button`,children:[(0,V.jsx)(l,{size:14}),(0,V.jsxs)(X,{children:[(0,V.jsx)(`strong`,{children:e.name}),(0,V.jsx)(q,{children:n.name})]}),(0,V.jsx)(S,{size:12})]},e.id))]},n.id))]}),u&&(0,V.jsx)(Ce,{items:yn(e,{path:u.location,isDirectory:!0,local:!1,platform:n,onOpen:()=>t(u.location,!1),onOpenInNewTab:()=>t(u.location,!0)}),onClose:()=>d(null),x:u.x,y:u.y})]})}var An=t.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,jn=t.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Mn=t.input`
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
`,Nn=t.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${h}
`,Pn=t.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Fn=t.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,In=t(je)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,Ln=t.button`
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
`;function Rn({panel:e}){let t=v(),{drives:n,selectedPath:r,pickCard:i,onOpen:a,openCardMenu:o}=U(),s=e.kind,c=n.filter(e=>e.kind===s);return c.length===0?(0,V.jsx)(Z,{children:t(s===`network`?`no_network_locations_are_available`:s===`cloud`?`no_cloud_locations_are_available`:`no_wsl_distributions_are_available`)}):e.view===`grid`?(0,V.jsx)(W,{children:c.map(e=>(0,V.jsx)(rn,{$plain:!1,$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,I(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,children:(0,V.jsxs)(cn,{children:[(0,V.jsx)(G,{children:(0,V.jsx)(Bt,{drive:e,size:18})}),(0,V.jsxs)(K,{children:[(0,V.jsx)(`strong`,{children:ne(e)}),(0,V.jsx)(un,{children:zt(e)})]})]})},e.name))}):(0,V.jsx)(J,{children:c.map(e=>(0,V.jsx)(Y,{$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,I(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,type:`button`,children:(0,V.jsxs)(cn,{children:[(0,V.jsx)(Bt,{drive:e,size:18}),(0,V.jsxs)(X,{children:[(0,V.jsx)(`strong`,{children:ne(e)}),(0,V.jsx)(un,{children:zt(e)})]})]})},e.name))})}var zn=te(),Bn=[{value:`password`,label:`authentication_password`},{value:`key`,label:`authentication_private_key`}];function Vn(){try{let e=globalThis.crypto?.randomUUID?.();if(e)return e}catch{}return`ssh-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Hn({connection:e,onCancel:t,onSave:n}){let r=v(),i=(0,B.useRef)(null),a=(0,B.useRef)(e?.id??Vn()),[o,s]=(0,B.useState)(e?.name??``),[c,l]=(0,B.useState)(e?.host??``),[u,d]=(0,B.useState)(String(e?.port??22)),[f,p]=(0,B.useState)(e?.username??``),[m,h]=(0,B.useState)(e?.auth===`key`?`key`:`password`),[g,_]=(0,B.useState)(e?.keyPath??``),[y,b]=(0,B.useState)(e?.defaultPath??``),[x,S]=(0,B.useState)(!1);ce({onCancel:()=>{x||t()},initialFocus:i,stopOtherKeys:!1});let C=c.trim(),w=f.trim(),T=u.trim(),E=/^\d+$/.test(T)?Number(T):NaN,D=Number.isInteger(E)&&E>=1&&E<=65535,O=m===`key`&&/\.pub$/i.test(g.trim()),k=C.length>0&&w.length>0&&D&&!O&&!x,A=async()=>{if(!k)return;let e=g.trim(),t=y.trim(),r={id:a.current,name:o.trim()||`${w}@${C}`,host:C,port:E,username:w,auth:m,keyPath:m===`key`&&e||null,defaultPath:t||null};S(!0);try{await n(r)}catch{}finally{S(!1)}},j=e=>{e.key===`Enter`&&(e.preventDefault(),A())};return(0,zn.createPortal)((0,V.jsx)(Pe,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!x&&t()},children:(0,V.jsxs)(Un,{"aria-modal":`true`,role:`dialog`,children:[(0,V.jsx)(Wn,{children:r(e?`edit_connection`:`add_connection`)}),(0,V.jsxs)(Gn,{children:[(0,V.jsx)(Kn,{children:r(`name`)}),(0,V.jsx)(qn,{onChange:e=>s(e.target.value),onKeyDown:j,value:o})]}),(0,V.jsxs)(Gn,{children:[(0,V.jsx)(Kn,{children:r(`host`)}),(0,V.jsx)(qn,{onChange:e=>l(e.target.value),onKeyDown:j,ref:i,spellCheck:!1,value:c})]}),(0,V.jsxs)(Gn,{children:[(0,V.jsx)(Kn,{children:r(`port`)}),(0,V.jsx)(Jn,{inputMode:`numeric`,onChange:e=>d(e.target.value),onKeyDown:j,value:u})]}),!D&&(0,V.jsx)(Xn,{children:r(`port_invalid`)}),(0,V.jsxs)(Gn,{children:[(0,V.jsx)(Kn,{children:r(`username`)}),(0,V.jsx)(qn,{onChange:e=>p(e.target.value),onKeyDown:j,spellCheck:!1,value:f})]}),(0,V.jsxs)(Gn,{children:[(0,V.jsx)(Kn,{children:r(`authentication`)}),(0,V.jsx)(Le,{onChange:e=>h(e===`key`?`key`:`password`),options:Bn.map(e=>({value:e.value,label:r(e.label)})),value:m,width:236,zIndex:3700})]}),m===`key`&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(Gn,{children:[(0,V.jsx)(Kn,{children:r(`private_key_path`)}),(0,V.jsxs)(Yn,{children:[(0,V.jsx)(qn,{onChange:e=>_(e.target.value),onKeyDown:j,placeholder:r(`private_key_hint`),spellCheck:!1,value:g}),(0,V.jsx)(er,{onClick:()=>{me().then(e=>{e&&_(e)})},type:`button`,children:r(`choose_a_file`)})]})]}),O?(0,V.jsx)(Xn,{children:r(`ssh_public_key_selected`)}):(0,V.jsx)(Zn,{children:r(`private_key_help`)})]}),(0,V.jsxs)(Gn,{children:[(0,V.jsx)(Kn,{children:r(`default_remote_folder`)}),(0,V.jsx)(qn,{onChange:e=>b(e.target.value),onKeyDown:j,placeholder:r(`default_remote_folder_hint`),spellCheck:!1,value:y})]}),(0,V.jsxs)(Qn,{children:[(0,V.jsx)($n,{disabled:x,onClick:t,type:`button`,children:r(`cancel`)}),(0,V.jsx)(tr,{disabled:!k,onClick:()=>void A(),type:`button`,children:r(`save`)})]})]})}),document.body)}var Un=t(Ne)`
    width: min(510px, 100%);
    padding: 18px;
`,Wn=t(Me)`
    margin: 0 0 18px;
`,Gn=t.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,Kn=t.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,qn=t(Ie)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Jn=t(qn)`
    flex: 0 0 110px;
`,Yn=t.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 0;
`,Xn=t.div`
    margin: -8px 0 12px 124px;
    color: #fca5a5;
    font-size: 10px;
    line-height: 1.45;
`,Zn=t.div`
    margin: -8px 0 12px 124px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.45;
`,Qn=t(Fe)`
    margin-top: 20px;
`,$n=t(C)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,er=t($n)`
    flex-shrink: 0;
`,tr=t(y)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function nr({panel:t}){let n=v(),{settings:o,save:s,editing:c,onOpen:l}=U(),u=o?.sshConnections??[],[d,f]=(0,B.useState)([]),[p,m]=(0,B.useState)(null),[h,g]=(0,B.useState)(null),[_,y]=(0,B.useState)(null),[b,x]=(0,B.useState)(null),S=(0,B.useCallback)(()=>{T.available&&Ee().then(f,()=>void 0)},[]);(0,B.useEffect)(()=>{if(T.available)return S(),T.on(e=>{e.type===`ssh.changed`&&S()})},[S]);let C=new Map(d.map(e=>[e.id,e])),w=async(e,t)=>{if(!(c||p!==null)){m(e.id);try{let r=await yt(e,n);r&&(S(),l(r,t))}finally{m(null)}}},E=async e=>{try{f(await Oe(e.id))}catch{S()}},D=async e=>{try{f(await De(e.id))}catch{S()}},O=async e=>{let t=o?.sshConnections??[],n=t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?e:t):[...t,e];await s({sshConnections:n}),y(null)},k=async()=>{let e=b;if(!e)return;x(null);let t=(o?.sshConnections??[]).filter(t=>t.id!==e.id);try{await s({sshConnections:t})}catch{return}C.get(e.id)?.connected&&Oe(e.id).then(f,()=>S())},A=(e,t)=>{c||(e.preventDefault(),e.stopPropagation(),g({x:e.clientX,y:e.clientY,connection:t}))},j=e=>(0,V.jsxs)(or,{children:[(0,V.jsx)(sr,{onClick:t=>{t.stopPropagation(),y({connection:e})},title:n(`edit`),type:`button`,children:(0,V.jsx)(r,{size:11})}),(0,V.jsx)(sr,{$danger:!0,onClick:t=>{t.stopPropagation(),x(e)},title:n(`delete`),type:`button`,children:(0,V.jsx)(i,{size:11})})]}),M=e=>{let t=p===e.id?`busy`:C.get(e.id)?.connected?`connected`:`disconnected`;return(0,V.jsx)(cr,{$state:t,filled:!0,padding:`1px 7px`,size:9.5,children:n(t===`busy`?`connecting`:t===`connected`?`connected`:`disconnected`)})},ee=(0,V.jsxs)(ir,{$row:t.view===`list`,onClick:()=>y({connection:null}),title:n(`add_connection`),type:`button`,children:[t.view===`list`?(0,V.jsx)(e,{size:15}):(0,V.jsx)(G,{children:(0,V.jsx)(e,{size:15})}),t.view===`list`?(0,V.jsx)(X,{children:(0,V.jsx)(`strong`,{children:n(`add_connection`)})}):(0,V.jsx)(K,{children:(0,V.jsx)(`strong`,{children:n(`add_connection`)})})]}),N=[];if(h){let e=h.connection,t=C.get(e.id)?.connected??!1;N.push({label:n(`connect`),onSelect:()=>void w(e,!1),disabled:p!==null}),t&&N.push({label:n(`disconnect`),onSelect:()=>void E(e)}),N.push({label:n(`edit`),onSelect:()=>y({connection:e}),separatorBefore:!0},{label:n(`forget_host_key`),onSelect:()=>void D(e)},{label:n(`delete`),onSelect:()=>x(e),danger:!0,separatorBefore:!0})}let te=(0,V.jsxs)(V.Fragment,{children:[_&&(0,V.jsx)(Hn,{connection:_.connection,onCancel:()=>y(null),onSave:O},_.connection?.id??`new`),(0,V.jsx)(ue,{confirmLabel:n(`delete`),danger:!0,message:b?n(`delete_connection_question`,{name:mt(b)}):``,onCancel:()=>x(null),onConfirm:()=>void k(),open:b!==null,title:n(`delete_connection`)}),h&&(0,V.jsx)(Ce,{items:N,onClose:()=>g(null),x:h.x,y:h.y})]});return u.length===0?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Z,{children:n(`no_ssh_connections_yet`)}),(0,V.jsx)(ar,{children:ee}),te]}):t.view===`grid`?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(W,{children:[u.map(e=>{let t=mt(e),n=pt(e);return(0,V.jsx)(rn,{$plain:c,onClick:t=>{c||w(e,I(t))},onContextMenu:t=>{c||A(t,e)},title:n,children:(0,V.jsxs)(cn,{children:[(0,V.jsx)(G,{children:(0,V.jsx)(a,{size:18})}),(0,V.jsxs)(rr,{children:[(0,V.jsx)(`strong`,{children:t}),(0,V.jsx)(un,{children:n})]}),c?j(e):M(e)]})},e.id)}),c&&ee]}),te]}):(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(J,{children:[u.map(e=>{let t=mt(e),n=pt(e);return(0,V.jsxs)(Y,{onClick:t=>{c||w(e,I(t))},onContextMenu:t=>{c||A(t,e)},title:n,type:`button`,children:[(0,V.jsx)(a,{size:15}),(0,V.jsxs)(X,{children:[(0,V.jsx)(`strong`,{children:t}),(0,V.jsx)(q,{children:n})]}),c?j(e):M(e)]},e.id)}),c&&ee]}),te]})}var rr=t(K)`
    flex: 1;
    overflow: hidden;

    strong {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`,ir=t(an)`
    width: 100%;
`,ar=t.div`
    margin-top: 8px;
`,or=t.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    margin-left: auto;
`,sr=t.button`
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
`,cr=t(je)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$state:e})=>e===`connected`?`rgba(var(--accent-rgb), 0.14)`:e===`busy`?`rgba(251, 191, 36, 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$state:e})=>e===`connected`?`var(--accent-primary)`:e===`busy`?`#fcd34d`:`var(--text-muted)`};
`;function lr(){let e=v(),{onRecentCleared:t}=U();return(0,V.jsx)(Kt,{onClick:()=>void le().then(t),title:e(`clear`),type:`button`,children:e(`clear`)})}function ur(){let e=v(),{onHistoryChanged:t}=U();return(0,V.jsx)(Kt,{onClick:()=>void oe().then(()=>t?.()),title:e(`clear_the_frequent_list`),type:`button`,children:e(`clear`)})}function dr({panel:e}){let t=v(),{homePath:n,onOpen:r}=U();return(0,V.jsx)(Kt,{onClick:()=>r(e.path??n),title:t(`open_folder`),type:`button`,children:t(`open`)})}function fr(){let e=v(),{settings:t,save:n}=U(),[r,i]=(0,B.useState)(!1);return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Kt,{onClick:()=>i(!0),title:e(`add_connection`),type:`button`,children:e(`add_connection`)}),r&&(0,V.jsx)(Hn,{connection:null,onCancel:()=>i(!1),onSave:async e=>{t&&(await n({sshConnections:[...t.sshConnections??[],e]}),i(!1))}})]})}var pr=(0,B.createContext)(null);function Q(){let e=(0,B.useContext)(pr);if(!e)throw Error(`Sidebar panel components must be rendered inside Sidebar.`);return e}var mr=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function hr(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{mr(t)&&e(t)}}}function gr(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}var _r=t.aside`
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

    &:not(:hover):not(:focus-within) ${()=>Tr} {
        display: none;
    }

    &:hover ${()=>$},
    &:focus-within ${()=>$} {
        opacity: 1;
    }
`,vr=t.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,yr=t(vr)`
    margin-top: auto;
`,br=t.div`
    display: flex;
    flex-direction: column;
`,xr=t.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${_r}:hover ${br}:hover > &,
    ${_r}:focus-within ${br}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Sr=t.div`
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
`,Cr=t.button`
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
`,wr=t.span`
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
`,Tr=t.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Er=t.span`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,Dr=t.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,Or=t.span`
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
`,kr=t($)`
    flex: 1;
`,Ar=t.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,jr=t.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mr=t.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    opacity: 0.85;
    transition: color 130ms ease;
`,Nr=t(Tr)`
    color: inherit;
    opacity: 0.78;
`;function Pr({children:e}){return(0,V.jsx)(Cr,{as:`div`,$active:!1,children:(0,V.jsx)($,{children:e})})}function Fr({path:e,name:t,isDirectory:n=!1,active:r=!1,trackActive:i=!1,label:a,icon:o,title:s,onActivate:c,onPathMenu:l}){let u=Te(),d=R(u,e),f=o??(d&&u.useIcons?(0,V.jsx)(z,{place:d}):(0,V.jsx)(L,{isDirectory:n,name:t,path:e,size:18}));return(0,V.jsxs)(Cr,{$active:r,"data-sidebar-active":i&&r?`true`:void 0,onClick:c,...hr(l),title:s??e,type:`button`,children:[f,(0,V.jsx)($,{children:a??(d?.name||t)})]})}function Ir({drive:e,active:t,trackActive:n=!1,showUsage:r=!1,onActivate:i,onPathMenu:a}){let o=Rt(e),s=o&&e.totalSize>0?1-e.freeSpace/e.totalSize:0,c=Math.round(Math.min(Math.max(s,0),1)*100),l=N(s),u=r&&o;return(0,V.jsxs)(Cr,{$active:t,"data-sidebar-active":n&&t?`true`:void 0,onClick:i,...hr(a),title:e.name,type:`button`,children:[u&&(0,V.jsx)(Er,{"aria-hidden":`true`,children:(0,V.jsx)(Dr,{style:{width:`${c}%`,background:l}})}),(0,V.jsxs)(Or,{children:[(0,V.jsx)(Bt,{drive:e}),(0,V.jsxs)(kr,{children:[(0,V.jsxs)(Ar,{children:[(0,V.jsx)(jr,{children:ne(e)}),u&&(0,V.jsxs)(Mr,{$ink:O(s),children:[c,`%`]})]}),(0,V.jsx)(Nr,{children:u?`${k(e.freeSpace)} free`:zt(e)})]})]})]})}function Lr(){let{drives:e,currentPath:t,showFiles:n,onNavigate:r,openPathMenu:i}=Q();return(0,V.jsx)(V.Fragment,{children:e.map(e=>(0,V.jsx)(Ir,{drive:e,active:n&&D(t,e.name),showUsage:!0,onActivate:t=>r(e.name,I(t)),onPathMenu:t=>i(t,e.name,!0,{favorite:!1,onOpen:()=>r(e.name,!1),onOpenInNewTab:()=>r(e.name,!0)})},e.name))})}function Rr(){let e=v(),{settings:t,onNavigate:n,openPathMenu:r}=Q(),i=t?.favorites??[];return i.length===0?(0,V.jsx)(Pr,{children:e(`no_favorites_yet`)}):(0,V.jsx)(V.Fragment,{children:i.map(e=>(0,V.jsx)(Fr,{path:e.path,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.path,I(t)):void P(e.path),onPathMenu:t=>r(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?n(e.path,!1):void P(e.path),onOpenInNewTab:e.isDirectory?()=>n(e.path,!0):void 0})},e.path))})}var zr=10,Br=40;function Vr({panel:e}){let{homePath:t,onNavigate:n,openPathMenu:r}=Q(),i=e.path||t,[a,o]=(0,B.useState)(null);(0,B.useEffect)(()=>{i&&(o(null),se(i,!1).then(o,()=>o(null)))},[i]),(0,B.useEffect)(()=>{if(i&&T.available)return ee(`fs.changed`,e=>{typeof e?.path==`string`&&D(e.path,i)&&se(i,!1,!1,0,void 0,void 0,!0).then(o,()=>void 0)})},[i]);let s=a?.entries??[],c=s.filter(e=>e.isDirectory).slice(0,zr),l=s.filter(e=>!e.isDirectory).slice(0,Br),u=e=>{let t=()=>e.isDirectory?n(e.fullPath,!1):void P(e.fullPath);return(0,V.jsx)(Fr,{path:e.fullPath,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.fullPath,I(t)):void P(e.fullPath),onPathMenu:i=>r(i,e.fullPath,e.isDirectory,{onOpen:t,onOpenInNewTab:e.isDirectory?()=>n(e.fullPath,!0):void 0})},e.fullPath)};return(0,V.jsxs)(V.Fragment,{children:[c.map(u),l.map(u)]})}function Hr(){let e=v(),{historyVersion:t,onNavigate:n,openPathMenu:r}=Q(),[i,a]=(0,B.useState)(null);return(0,B.useEffect)(()=>{re().then(a,()=>a([]))},[t]),(0,V.jsx)(V.Fragment,{children:(i??[]).slice(0,15).map(t=>(0,V.jsx)(Fr,{path:t.path,name:t.name,isDirectory:t.isDirectory,title:j(e,t.count,`k_1_visit_path`,`count_visits_path`,{path:t.path}),onActivate:e=>t.isDirectory?n(t.path,I(e)):void P(t.path),onPathMenu:e=>r(e,t.path,t.isDirectory,{onOpen:()=>t.isDirectory?n(t.path,!1):void P(t.path),onOpenInNewTab:t.isDirectory?()=>n(t.path,!0):void 0})},t.path))})}function Ur({panel:e}){let{places:t,settings:n,currentPath:r,showFiles:i,onNavigate:a,openPathMenu:o,removeQuickPlace:s,onSettingsChanged:c}=Q();return(0,V.jsx)(V.Fragment,{children:ot(e,t,n).map(t=>{let n=i&&D(r,t.path);return(0,V.jsx)(Fr,{path:t.path,name:t.name,label:t.name,icon:(0,V.jsx)(z,{place:t}),isDirectory:!0,active:n,trackActive:!0,onActivate:e=>a(t.path,I(e)),onPathMenu:n=>o(n,t.path,!0,{onOpen:()=>a(t.path,!1),onOpenInNewTab:()=>a(t.path,!0),remove:c?{label:`remove_from_quick_access`,onSelect:()=>s(e,t.path)}:void 0})},t.path)})})}function Wr(){let{recent:e,recentLimit:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=Q();return(0,V.jsx)(V.Fragment,{children:e.slice(0,t).map(e=>{let t=r&&D(n,e.path);return(0,V.jsx)(Fr,{path:e.path,name:e.name,isDirectory:e.isDirectory,active:t,onActivate:t=>e.isDirectory?i(e.path,I(t)):void P(e.path),onPathMenu:t=>a(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?i(e.path,!1):void P(e.path),onOpenInNewTab:e.isDirectory?()=>i(e.path,!0):void 0})},e.path)})})}function Gr(){let e=v(),{onNavigate:t,openPathMenu:n}=Q(),[r,i]=(0,B.useState)(null);(0,B.useEffect)(()=>{ye().then(i,()=>i([]))},[]),(0,B.useEffect)(()=>T.on(e=>{e.type===`share.peers`&&ye().then(i,()=>void 0)}),[]);let a=(r??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return a.length===0?(0,V.jsx)(Pr,{children:e(`nothing_is_shared_yet`)}):(0,V.jsx)(V.Fragment,{children:a.map(({peer:e,share:r})=>(0,V.jsxs)(Cr,{$active:!1,onClick:n=>t(M(e.id,r.id),I(n)),...hr(i=>n(i,M(e.id,r.id),!0,{local:!1,favorite:!1,onOpen:()=>t(M(e.id,r.id),!1),onOpenInNewTab:()=>t(M(e.id,r.id),!0)})),title:`${e.name} · ${r.name}`,type:`button`,children:[(0,V.jsx)(l,{size:16}),(0,V.jsxs)($,{children:[r.name,(0,V.jsx)(Tr,{children:e.name})]})]},`${e.id}:${r.id}`))})}function Kr({panel:e}){let{drives:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=Q();return(0,V.jsx)(V.Fragment,{children:t.filter(t=>t.kind===e.kind).map(e=>(0,V.jsx)(Ir,{drive:e,active:r&&D(n,e.name),trackActive:!0,onActivate:t=>i(e.name,I(t)),onPathMenu:t=>a(t,e.name,!0,{favorite:!1,onOpen:()=>i(e.name,!1),onOpenInNewTab:()=>i(e.name,!0)})},e.name))})}function qr(){let e=v(),{settings:t,onNavigate:n}=Q(),[r,i]=(0,B.useState)(null),o=t?.sshConnections??[];if(o.length===0)return(0,V.jsx)(Pr,{children:e(`no_ssh_connections_yet`)});let s=async(t,a)=>{if(r===null){i(t.id);try{let r=await yt(t,e);r&&n(r,a)}finally{i(null)}}};return(0,V.jsx)(V.Fragment,{children:o.map(t=>{let n=mt(t),i=pt(t);return(0,V.jsxs)(Cr,{$active:!1,onClick:e=>void s(t,I(e)),title:`${n} · ${i}`,type:`button`,children:[(0,V.jsx)(a,{size:16}),(0,V.jsxs)($,{children:[n,(0,V.jsx)(Tr,{children:r===t.id?e(`connecting`):i})]})]},t.id)})})}var Jr={quick:{icon:w,overviewBody:Dn,sidebarBody:Ur},recent:{icon:o,overviewBody:On,overviewActions:lr,sidebarBody:Wr},frequent:{icon:d,overviewBody:En,overviewActions:ur,sidebarBody:Hr},drives:{icon:m,overviewBody:gn,sidebarBody:Lr},folder:{icon:w,overviewBody:xn,overviewActions:dr,sidebarBody:Vr},share:{icon:l,overviewBody:kn,sidebarBody:Gr},favorites:{icon:g,overviewBody:bn,sidebarBody:Rr},network:{icon:S,overviewBody:Rn,sidebarBody:Kr},cloud:{icon:u,overviewBody:Rn,sidebarBody:Kr},wsl:{icon:a,overviewBody:Rn,sidebarBody:Kr},ssh:{icon:a,overviewBody:nr,overviewActions:fr,sidebarBody:qr}},Yr=Object.fromEntries(St.map(e=>[e,{kind:e,...H[e],...Jr[e]}]));function Xr(e){return Yr[e]??Yr.folder}Tt.map(e=>Yr[e]);function Zr(e){return At(e).map(e=>Yr[e])}function Qr({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=ae(n);if(r)return(0,V.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?ge[e.icon]:void 0;if(i)return(0,V.jsx)(V.Fragment,{children:i(t)});let a=Xr(e.kind).icon;return(0,V.jsx)(a,{size:t})}export{Zt as A,ut as B,fn as C,Yt as D,Jt as E,Rt as F,Ft as I,Ot as L,nn as M,Wt as N,Xt as O,U as P,Dt as R,$t as S,pn as T,lt as V,vn as _,yr as a,Qt as b,Cr as c,br as d,xr as f,yn as g,pr as h,_r as i,tn as j,dn as k,$ as l,hr as m,Zr as n,wr as o,gr as p,Xr as r,Sr as s,Qr as t,vr as u,qt as v,Gt as w,en as x,Kt as y,Et as z};