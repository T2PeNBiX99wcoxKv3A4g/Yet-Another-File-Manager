import{D as e,Dt as t,En as n,F as r,Ft as i,H as a,L as o,U as s,Ut as c,X as l,_n as u,at as d,bn as f,c as p,gn as m,i as h,jt as g,kn as _,lt as v,nt as y,s as b,st as x,ut as S,wn as C,z as w,zt as T}from"./buttons-Dfz650f-.js";import{C as ee,G as E,K as D,O as te,S as ne,U as O,et as k,g as A,q as j,rt as M,w as N}from"./scrollbars-C8Mm-Bs4.js";import{C as re,G as ie,Tt as ae,a as oe,b as se,j as P,n as ce,o as le,t as ue}from"./ConfirmDialog-Btn60Pnf.js";import{c as de,r as fe,s as pe,t as me}from"./grouping-Bl9rekKp.js";import{A as he,i as F,k as ge,x as _e}from"./dialogs-Br6CQXax.js";import{A as ve,S as ye,T as be,f as xe,j as Se,o as Ce,p as we,q as I}from"./share-BwOHLDNs.js";import{_ as Te,a as Ee,c as L,g as R,i as De,l as z,n as Oe,p as ke,t as Ae}from"./ssh-DV_S1tWn.js";import{n as je,t as Me}from"./SelectMenu-Cp3865hu.js";import{i as Ne,n as Pe,r as Fe,t as Ie}from"./dialog-DbCYEBfP.js";import{i as Le}from"./inputs-CT2x_gAu.js";import{C as Re,_ as ze,a as Be,b as Ve,g as He,h as Ue,i as We,l as Ge,n as Ke,o as qe,r as Je,s as Ye,t as Xe,u as Ze,v as Qe,w as $e,y as et}from"./EntryTiles-CdoWb2uu.js";import{t as tt}from"./IconPicker-BtFJh6jZ.js";var nt=`home`;function rt(e){return e.split(`:`)[0]===nt}function it(e){return e.startsWith(`folder:`)||rt(e)?`folder`:e.split(`:`)[0]}function at(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function ot(e,t,n){return e.id===`quick`?t:(e.places??[]).map(e=>{let r=t.find(t=>E(t.path,e));return{name:n?.placeNames?.[e]??r?.name??(ne(e)||e),path:e,kind:`folder`,icon:r?.icon??n?.placeIcons?.[e]??null}})}var B=_(n(),1),V=u(),st=null,ct=null;function lt(e){st=e}function ut(e){ct=e}function dt(e){return st?st(e):Promise.resolve(null)}function ft(e){return ct?ct(e):Promise.resolve(!1)}function pt(e){let t=e.host?.trim()??``,n=e.username?.trim()??``;return`${n?`${n}@${t}`:t}${e.port&&e.port!==22?`:${e.port}`:``}`}function mt(e){return e.name?.trim()||pt(e)}function ht(e){let t=e.name?.trim(),n=pt(e);return t?`${t} (${n})`:n}var gt={authentication_failed:`Authentication failed. Check the username and password and try again.`,invalid_passphrase:`The passphrase did not unlock the private key. Try again.`,host_key_changed_message:`The host key for {host}:{port} has changed.
New key ({algorithm}): {fingerprint}
Previously trusted: {expected}
Forget the saved host key from the connection menu before connecting again.`,ssh_key_error:`The private key file could not be read: {error}`,ssh_public_key_selected:`That is a public key (.pub). Choose the matching private key without the .pub extension; the public key belongs on the server in ~/.ssh/authorized_keys.`,ssh_system_failed:`System SSH could not connect: {error}`,ssh_connection_failed:`Could not connect to the SSH server: {error}`,ssh_connection_not_found:`That SSH connection no longer exists.`,ssh_unavailable:`SSH connections need the desktop app.`,ssh_invalid_connection:`The SSH connection settings are not valid: {error}`};function _t(e,t){return t?e.replace(/\{(\w+)\}/g,(e,n)=>t[n]===void 0?e:String(t[n])):e}var vt=((e,t)=>_t(gt[e]??e,t));async function yt(e,t=vt){let n=t,r=ht(e),i=e.auth===`key`;if(e.client===`system`){try{let t=await Ae(e.id,{});if(t.ok)return t.location??null;await F(n(`ssh_system_failed`,{error:t.error?.trim()||t.errorCode||`unknown error`}))}catch(e){await F(n(`ssh_system_failed`,{error:e instanceof Error?e.message:String(e)}))}return null}let a,o,s,c,l=!1,u;for(;;){let t={};i?o!==void 0&&(t.passphrase=o):a!==void 0&&(t.password=a),l&&u&&(t.trustHostKey=!0,t.hostKeyFingerprint=u);let d;try{d=await Ae(e.id,t)}catch(e){return await F(n(`ssh_connection_failed`,{error:e instanceof Error?e.message:String(e)})),null}if(d.ok)return d.location??null;let f=d.errorCode??``;switch(f){case`password_required`:{let e=await dt({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`auth_failed`:{if(i)return await F(n(`authentication_failed`)),null;a=void 0,s=n(`authentication_failed`);let e=await dt({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`passphrase_required`:{let e=await dt({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`invalid_passphrase`:{o=void 0,c=n(`invalid_passphrase`);let e=await dt({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`host_key_unknown`:{let t=d.hostKeyAlgorithm??``,n=d.hostKeyFingerprint??``;if(!await ft({connectionLabel:r,host:e.host,port:e.port,algorithm:t,fingerprint:n}))return null;l=!0,u=n;break}case`host_key_changed`:return await F(n(`host_key_changed_message`,{host:e.host,port:e.port,algorithm:d.hostKeyAlgorithm??``,fingerprint:d.hostKeyFingerprint??``,expected:d.expectedHostKeyFingerprint??``})),null;case`key_error`:return await F(n(`ssh_key_error`,{error:d.error?.trim()||f})),null;case`public_key_selected`:return await F(n(`ssh_public_key_selected`)),null;case`connection_failed`:return await F(n(`ssh_connection_failed`,{error:d.error?.trim()||f})),null;case`not_found`:return await F(n(`ssh_connection_not_found`)),null;case`unavailable`:return await F(n(`ssh_unavailable`)),null;case`invalid`:return await F(n(`ssh_invalid_connection`,{error:d.error?.trim()||f})),null;default:return await F(d.error?.trim()||n(`ssh_connection_failed`,{error:f})),null}}}var bt={quick:{title:`quick_access`,addOrder:0,defaultOrder:0,defaultView:`grid`,addable:!0,defaultPinned:!0},recent:{title:`recent`,addOrder:1,defaultOrder:2,addable:!0,defaultPinned:!0},frequent:{title:`frequent`,addOrder:2,defaultOrder:1,addable:!0,defaultPinned:!0},drives:{title:`drives`,addLabel:`this_pc`,addOrder:3,defaultOrder:3,addable:!0,defaultPinned:!0},folder:{title:`folder_2`,addOrder:6,addable:!0,defaultPinned:!1,selfFramed:!0,resizable:!0},share:{title:`shared`,addOrder:4,defaultOrder:8,addable:!0,defaultPinned:!1},favorites:{title:`favorites`,addOrder:5,defaultOrder:9,addable:!0,defaultPinned:!1},network:{title:`network`,addOrder:7,defaultOrder:4,addable:!0,defaultPinned:!1},cloud:{title:`cloud`,addOrder:8,defaultOrder:5,addable:!0,defaultPinned:!1},wsl:{title:`wsl`,addOrder:9,defaultOrder:6,platforms:[`windows`],addable:!0,defaultPinned:!1},ssh:{title:`ssh`,addOrder:10,defaultOrder:7,addable:!0,defaultPinned:!1}},H=bt;function xt(e){return H[e]??H.folder}var St=Object.keys(bt),Ct=St.filter(e=>H[e].defaultOrder!==void 0).sort((e,t)=>(H[e].defaultOrder??0)-(H[t].defaultOrder??0));Object.fromEntries(St.map(e=>[e,H[e].title]));var wt=Ct.filter(e=>H[e].defaultPinned),Tt=St.filter(e=>H[e].addable).sort((e,t)=>(H[e].addOrder??2**53-1)-(H[t].addOrder??2**53-1));function Et(e,t){let n=H[e].platforms;if(!n||t===void 0)return!0;let r=t.toLowerCase();return n.some(e=>e===r)}function Dt(e){return St.filter(t=>Et(t,e))}function Ot(e){return Ct.filter(t=>Et(t,e))}function kt(e){return wt.filter(t=>Et(t,e))}function At(e){return Tt.filter(t=>Et(t,e))}var jt=[`quick`,`recent`,`frequent`,`drives`,`folder`,`share`,`favorites`];function Mt(e){let t=e&&e.length>0?e:jt;return new Set(t.map(e=>it(e)))}function Nt(e,t,n){let r=Ot(n),i=Mt(t),a=r.filter(e=>!i.has(e));if(a.length===0)return[...e];let o=[...e],s=new Set(o.map(e=>it(e))),c=new Map(r.map((e,t)=>[e,t]));for(let e of a){if(s.has(e))continue;let t=c.get(e)??r.length,n=o.findIndex(e=>{let n=c.get(it(e));return n!==void 0&&n>t});o.splice(n<0?o.length:n,0,e),s.add(e)}return o}function Pt(e){return e.startsWith(`folder:`)||rt(e)?!0:St.some(t=>t!==`folder`&&(e===t||e.startsWith(`${t}:`)))}function Ft(e,t=``,n){let r=e?.overviewPanels,i=e?.overviewHidden??[],a=r==null?Ot(n):Nt(r,e?.overviewPanelCatalog,n),o=[...new Set(a)].filter(e=>!i.includes(e)&&Pt(e)&&Et(it(e),n)),s=e?.overviewTitles??{},c=e?.overviewViews??{},l=e?.overviewIcons??{},u=e?.overviewPinned??kt(n);return o.map(n=>{let r=it(n),i=xt(r);return{id:n,kind:r,path:r===`folder`?rt(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:s[n]??It(n,r),view:c[n]===`grid`?`grid`:c[n]===`list`?`list`:i.defaultView??`list`,icon:l[n],pinned:u.includes(n)}})}function It(e,t){return rt(e)?`home`:t===`folder`?ne(e.slice(7))||e:`${xt(t).title}${at(e)}`}var Lt={onedrive:`OneDrive`,"google-drive":`Google Drive`,dropbox:`Dropbox`,icloud:`iCloud Drive`,nextcloud:`Nextcloud`,owncloud:`ownCloud`,pcloud:`pCloud`,mega:`MEGA`,box:`Box`,wsl:`WSL`,smb:`SMB`,nfs:`NFS`,ssh:`SSH`,webdav:`WebDAV`,afp:`AFP`,seafile:`Seafile`,"synology-drive":`Synology Drive`,"proton-drive":`Proton Drive`,filen:`Filen`,kdrive:`kDrive`,jottacloud:`Jottacloud`,"yandex-disk":`Yandex Disk`,koofr:`Koofr`};function Rt(e){return!e.kind||e.kind===`volume`}function zt(e){return e.provider&&Lt[e.provider]?Lt[e.provider]:e.format?e.format.toUpperCase():e.kind===`wsl`?`WSL`:e.kind===`cloud`?`Cloud`:e.kind===`network`?`Network`:``}function Bt({drive:e,size:t=18}){return e.kind===`cloud`?(0,V.jsx)(w,{size:t}):e.kind===`wsl`?(0,V.jsx)(c,{size:t}):e.kind===`network`?(0,V.jsx)(i,{size:t}):(0,V.jsx)(l,{size:t})}function Vt({value:e,onChange:t,onCommit:n,onCancel:i,maxLength:a=120}){let o=m();return(0,V.jsxs)(Ht,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,V.jsx)(`input`,{autoFocus:!0,maxLength:a,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&i()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,V.jsx)(Ut,{onClick:i,title:o(`cancel`),type:`button`,children:(0,V.jsx)(s,{size:11})}),(0,V.jsx)(Ut,{$apply:!0,onClick:n,title:o(`rename_volume`),type:`button`,children:(0,V.jsx)(r,{size:12})})]})}var Ht=C.span`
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
`,Ut=C.button`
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
`,Wt=(0,B.createContext)(null);function U(){let e=(0,B.useContext)(Wt);if(!e)throw Error(`Overview panel components must be rendered inside OverviewView.`);return e}var Gt=C.button`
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
`,Kt=C.button`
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
`,qt=C.div`
    position: relative;
    display: inline-flex;
`,Jt=C.div`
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
`,Yt=C.button`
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
`,Xt=C.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,Zt=C.section`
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
`,Qt=C.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    /* Headers without a trailing action are shorter than one with a clear/open button, which
       would move their panel bodies a few pixels up. Keep every head one height so each row's
       panel cards start on the same line. */
    min-height: 26px;
`,$t=C.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,en=C.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,tn=C.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,nn=C.input`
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
`,rn=C.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,an=C.div`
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
`,W=C.span`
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
`,G=C.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,K=C.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,q=C.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,J=C.button`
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
`,Y=C.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,on=C.button`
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
`,sn=C.span`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,cn=C.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,ln=C.span`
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
`,un=C.span`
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
`,dn=C(K)`
    color: inherit;
    opacity: 0.8;
`,fn=C.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,pn=C.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,mn=C.button`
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
`,hn=C.button`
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
`,gn=C.button`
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
`,X=C.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`;function _n({panel:e}){let n=m(),{drives:r,editing:i,platform:a,selectedPath:o,pickCard:s,onOpen:c,openCardMenu:l,driveRename:u,setDriveRename:d,startDriveRename:f,applyDriveRename:p}=U();if(r.length===0)return(0,V.jsx)(X,{children:n(`no_drives_are_available`)});let h=a===`windows`,g=r.map(r=>{let a=Rt(r),m=a&&r.totalSize>0?1-r.freeSpace/r.totalSize:0,g=Math.round(Math.min(Math.max(m,0),1)*100),_=j(m),v=a?(0,V.jsx)(sn,{"aria-hidden":`true`,children:(0,V.jsx)(cn,{style:{width:`${g}%`,background:_}})}):null,y=u?.drive.name===r.name,b=y?(0,V.jsx)(Vt,{maxLength:32,onCancel:()=>d(null),onChange:e=>d({drive:r,label:e}),onCommit:()=>void p(),value:u?.label??``}):(0,V.jsx)(V.Fragment,{children:N(r)}),x=!y&&i&&h&&a&&(0,V.jsx)(gn,{onClick:e=>{e.stopPropagation(),f(r)},title:n(`rename_volume`),type:`button`,children:(0,V.jsx)(t,{size:11})}),S=a?(0,V.jsx)(dn,{children:n(`free_free_of_total`,{free:te(r.freeSpace),total:te(r.totalSize)})}):(0,V.jsx)(dn,{children:zt(r)});return e.view===`grid`?(0,V.jsxs)(an,{$plain:!1,$selected:o===r.name,onClick:e=>{!y&&s(r.name,!0)||y||c(r.name,I(e))},onDoubleClick:()=>!y&&c(r.name,!1),onContextMenu:e=>!y&&l(e,r.name,!0),title:r.name,children:[v,(0,V.jsxs)(ln,{children:[(0,V.jsx)(W,{children:(0,V.jsx)(Bt,{drive:r,size:18})}),(0,V.jsxs)(G,{children:[(0,V.jsxs)(`strong`,{children:[b,y&&ee(r),x]}),S]}),a&&(0,V.jsxs)(un,{$ink:D(m),children:[g,`%`]})]})]},r.name):(0,V.jsxs)(J,{as:y?`div`:`button`,$selected:o===r.name,onClick:y?void 0:e=>{s(r.name,!0)||c(r.name,I(e))},onDoubleClick:y?void 0:()=>c(r.name,!1),onContextMenu:y?void 0:e=>l(e,r.name,!0),title:r.name,type:y?void 0:`button`,children:[v,(0,V.jsxs)(ln,{children:[(0,V.jsx)(Bt,{drive:r,size:18}),(0,V.jsxs)(Y,{children:[(0,V.jsxs)(`strong`,{children:[b,y&&ee(r),x]}),S]}),a&&(0,V.jsxs)(un,{$ink:D(m),children:[g,`%`]})]})]},r.name)});return e.view===`grid`?(0,V.jsx)(rn,{children:g}):(0,V.jsx)(q,{children:g})}function vn({editing:e=!1,renaming:t=!1}={}){return!e&&!t}function yn(t,n,r){return[{label:t(`open`),icon:(0,V.jsx)(e,{size:14}),onSelect:n},{label:t(`open_in_new_tab`),icon:(0,V.jsx)(g,{size:14}),onSelect:r}]}function bn(t,n){let r=n.local??!0,i=[{label:t(`open`),icon:(0,V.jsx)(e,{size:14}),onSelect:n.onOpen}];return n.onOpenInNewTab&&i.push({label:t(`open_in_new_tab`),icon:(0,V.jsx)(g,{size:14}),onSelect:n.onOpenInNewTab}),r&&(i.push({label:t(`copy_as_path`),icon:(0,V.jsx)(a,{size:14}),separatorBefore:!0,onSelect:()=>void de(n.path)}),n.isDirectory&&i.push({label:t(`open_in_terminal`),icon:(0,V.jsx)(c,{size:14}),onSelect:()=>void _e(n.path)}),n.favorite&&i.push({label:t(n.favorite.active?`remove_from_favorites`:`add_to_favorites`),icon:n.favorite.active?(0,V.jsx)(S,{size:14}):(0,V.jsx)(v,{size:14}),onSelect:n.favorite.onSelect})),n.remove&&i.push({label:t(n.remove.label),icon:(0,V.jsx)(s,{size:14}),onSelect:n.remove.onSelect}),r&&i.push({label:t(n.platform===`windows`?`show_in_explorer`:`show_in_file_manager`),icon:(0,V.jsx)(y,{size:14}),separatorBefore:!0,onSelect:()=>void ge(n.path)},{label:t(`properties`),icon:(0,V.jsx)(d,{size:14}),onSelect:()=>void he([n.path])}),i}function xn({panel:e}){let t=m(),n=Te(),{settings:r,save:i,editing:a,selectedPath:o,pickCard:c,onOpen:l,openCardMenu:u}=U(),d=r?.favorites??[],f=async e=>{await i({favorites:d.filter(t=>t.path!==e)})},p=async(e,t)=>{e&&!d.some(t=>E(t.path,e))&&await i({favorites:[...d,{path:e,name:ne(e)||e,isDirectory:t}]})},h=(e,t,n)=>{a||c(t,n)||(n?l(t,I(e)):P(t))},_=a?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(on,{$row:e.view===`list`,onClick:()=>void ve().then(e=>p(e,!1)),title:t(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,V.jsx)(g,{size:15}):(0,V.jsx)(W,{children:(0,V.jsx)(g,{size:15})}),e.view===`list`?(0,V.jsxs)(Y,{children:[(0,V.jsx)(`strong`,{children:t(`add_file`)}),(0,V.jsx)(K,{children:t(`pin_any_file_here`)})]}):(0,V.jsxs)(G,{children:[(0,V.jsx)(`strong`,{children:t(`add_file`)}),(0,V.jsx)(K,{children:t(`pin_any_file_here`)})]})]}),(0,V.jsxs)(on,{$row:e.view===`list`,onClick:()=>void Se().then(e=>p(e,!0)),title:t(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,V.jsx)(g,{size:15}):(0,V.jsx)(W,{children:(0,V.jsx)(g,{size:15})}),e.view===`list`?(0,V.jsxs)(Y,{children:[(0,V.jsx)(`strong`,{children:t(`add_folder`)}),(0,V.jsx)(K,{children:t(`pin_any_folder_here`)})]}):(0,V.jsxs)(G,{children:[(0,V.jsx)(`strong`,{children:t(`add_folder`)}),(0,V.jsx)(K,{children:t(`pin_any_folder_here`)})]})]})]}):null;return d.length===0&&!a?(0,V.jsx)(X,{children:t(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,V.jsxs)(rn,{children:[d.map(e=>{let r=R(n,e.path);return(0,V.jsxs)(an,{$plain:a,$selected:o===e.path,onClick:t=>h(t,e.path,e.isDirectory),onDoubleClick:()=>!a&&l(e.path,!1),onContextMenu:t=>vn({editing:a})&&u(t,e.path,e.isDirectory),title:e.path,children:[a&&(0,V.jsx)(hn,{onClick:t=>{t.stopPropagation(),f(e.path)},title:t(`remove_from_favorites`),type:`button`,children:(0,V.jsx)(s,{size:11})}),(0,V.jsx)(W,{children:r&&n.useIcons?(0,V.jsx)(z,{place:r,size:18}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,V.jsxs)(G,{children:[(0,V.jsx)(`strong`,{children:r?.name||e.name}),(0,V.jsx)(K,{children:e.path})]})]},e.path)}),_]}):(0,V.jsxs)(q,{children:[d.map(e=>{let r=R(n,e.path);return(0,V.jsxs)(J,{$selected:o===e.path,onClick:t=>h(t,e.path,e.isDirectory),onDoubleClick:()=>!a&&l(e.path,!1),onContextMenu:t=>vn({editing:a})&&u(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[r&&n.useIcons?(0,V.jsx)(z,{place:r,size:15}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,V.jsxs)(Y,{children:[(0,V.jsx)(`strong`,{children:r?.name||e.name}),(0,V.jsx)(K,{children:e.path})]}),a&&(0,V.jsx)(hn,{$inline:!0,onClick:t=>{t.stopPropagation(),f(e.path)},title:t(`remove_from_favorites`),type:`button`,children:(0,V.jsx)(s,{size:11})})]},e.path)}),_]})}function Sn({panel:e}){let{homePath:t,settings:n,panelSizes:r,visibilityVersion:i,openCardMenu:a,onOpen:o,onPick:s,onSelectionChange:c}=U(),l=r[e.id]??ye();return(0,V.jsx)(En,{gridSize:l.gridSize,iconSize:l.iconSize,mode:e.view,onContextMenu:a,onOpen:o,onPick:s,onSelectionChange:c,path:e.path??t,showCheckboxes:n?.showCheckboxes??ie().showCheckboxes,visibilityVersion:i})}var Cn=C(Ke)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,wn=C(Ze)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Tn=C(He)`
    user-select: none;
`;function En({path:e,mode:t,iconSize:n,gridSize:i,onOpen:a,onContextMenu:o,onPick:s,onSelectionChange:c,showCheckboxes:l,visibilityVersion:u}){let d=m(),[p,h]=(0,B.useState)(null),[g,_]=(0,B.useState)(()=>new Set),v=(0,B.useRef)(null),y=Te();(0,B.useEffect)(()=>{e&&(h(null),se(e).then(h,()=>h(null)))},[e,u]),(0,B.useEffect)(()=>{if(f.available)return A(`fs.changed`,t=>{typeof t?.path==`string`&&E(t.path,e)&&se(e,!1,!1,0,void 0,void 0,!0).then(h,()=>void 0)})},[e]),(0,B.useEffect)(()=>_(new Set),[e]);let b=(0,B.useMemo)(()=>p?fe(p.entries,me,e=>e):[],[p]),x=(0,B.useMemo)(()=>b.flatMap(e=>e.items.map(e=>e.fullPath)),[b]);if((0,B.useEffect)(()=>c?.([...g]),[g,c]),!p)return(0,V.jsx)(X,{children:d(`reading`)});let S=x.length>0&&g.size>=x.length,C=g.size>0&&!S,w=Math.max(34,n+14),T=(e,t)=>{let n=e.ctrlKey||e.metaKey;_(r=>{if(e.shiftKey&&v.current!==null){let e=x.indexOf(v.current),i=x.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(x[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),v.current=t,e}return v.current=t,new Set([t])})},ee=e=>{v.current=e,_(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=(e,t)=>{_(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},ne=()=>{S?_(new Set):(v.current=x[0]??null,_(new Set(x)))},O=(e,t)=>{t.isDirectory?a(t.fullPath,I(e)):s?s(t.fullPath):P(t.fullPath)},k=e=>{let t=ke(e.name,e.isDirectory,null,d);if(!e.isDirectory)return d(`type_size`,{type:t,size:te(e.size)});let n=p.counts[e.name];return n===void 0?t:d(`type_count_items`,{type:t,count:n})},j=e=>{let t=R(y,e.fullPath),n=g.has(e.fullPath);return(0,V.jsxs)(Ue,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:n,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>T(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>O(t,e),title:e.name,children:[l&&(0,V.jsx)(wn,{$checked:n,onClick:t=>{t.stopPropagation(),ee(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(n?`deselect`:`select`),type:`button`,children:n&&(0,V.jsx)(r,{size:10})}),(0,V.jsx)(Qe,{children:(0,V.jsx)(ze,{children:t&&y.useIcons?(0,V.jsx)(z,{place:t,size:$e(i)}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:$e(i)})})}),(0,V.jsxs)(Tn,{children:[(0,V.jsx)(Ve,{children:t?.name||e.name}),(0,V.jsx)(et,{children:k(e)})]})]},e.fullPath)},M=e=>{let t=R(y,e.fullPath),i=g.has(e.fullPath);return(0,V.jsxs)(J,{as:`div`,$height:w,$selected:i,"data-path":e.fullPath,onClick:t=>T(t,e.fullPath),onContextMenu:t=>o?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>O(t,e),title:e.name,children:[l&&(0,V.jsx)(Ze,{$checked:i,onClick:t=>{t.stopPropagation(),ee(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(i?`deselect`:`select`),type:`button`,children:i&&(0,V.jsx)(r,{size:10})}),t&&y.useIcons?(0,V.jsx)(z,{place:t,size:n}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:n}),(0,V.jsxs)(Y,{children:[(0,V.jsx)(`strong`,{children:t?.name||e.name}),(0,V.jsx)(K,{children:k(e)})]})]},e.fullPath)};return(0,V.jsx)(Cn,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||_(new Set)},children:p.entries.length===0?(0,V.jsx)(X,{children:d(`this_folder_is_empty`)}):(0,V.jsxs)(V.Fragment,{children:[l&&(0,V.jsxs)(Ye,{children:[(0,V.jsx)(Ge,{$checked:S,$partial:C,"aria-label":d(S?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),ne()},title:d(S?`select_none`:`select_all`),type:`button`,children:S?(0,V.jsx)(r,{size:10}):C?(0,V.jsx)(Xe,{}):null}),(0,V.jsx)(`span`,{children:d(S?`select_none`:`select_all`)})]}),b.map(e=>{let n=e.items.map(e=>e.fullPath),a=n.filter(e=>g.has(e)).length,o=n.length>0&&a===n.length;return(0,V.jsxs)(qe,{children:[(0,V.jsxs)(We,{children:[l&&(0,V.jsx)(Ge,{$checked:o,$partial:a>0&&!o,"aria-label":d(o?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),D(n,!o)},title:d(o?`select_none`:`select_all`),type:`button`,children:o?(0,V.jsx)(r,{size:10}):a>0?(0,V.jsx)(Xe,{}):null}),d(e.label),(0,V.jsx)(Je,{children:e.items.length}),(0,V.jsx)(Be,{})]}),t===`grid`?(0,V.jsx)(Re,{$size:i,children:e.items.map(j)}):(0,V.jsx)(q,{children:e.items.map(M)})]},e.id)})]})})}function Dn({panel:e}){let t=m(),n=Te(),{historyVersion:r,selectCards:i,onOpen:a,onSelectionChange:o,openCardMenu:s}=U(),[c,l]=(0,B.useState)(null),[u,d]=(0,B.useState)(null),f=e=>i?(d(e),o?.([e]),!0):!1;if((0,B.useEffect)(()=>{re().then(l,()=>l([]))},[r]),!c)return(0,V.jsx)(X,{children:t(`reading`)});if(c.length===0)return(0,V.jsx)(X,{children:t(`folders_you_open_often_show_up_here`)});let p=e=>O(t,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),h=(e,t)=>{f(e.path)||(e.isDirectory?a(e.path,t):P(e.path))};return e.view===`grid`?(0,V.jsx)(rn,{children:c.map(e=>{let t=R(n,e.path);return(0,V.jsxs)(an,{$plain:!1,$selected:u===e.path,onClick:t=>h(e,I(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):P(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,children:[(0,V.jsx)(W,{children:t&&n.useIcons?(0,V.jsx)(z,{place:t,size:18}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,V.jsxs)(G,{children:[(0,V.jsx)(`strong`,{children:t?.name||e.name}),(0,V.jsx)(K,{children:p(e)})]})]},e.path)})}):(0,V.jsx)(q,{children:c.map(e=>{let t=R(n,e.path);return(0,V.jsxs)(J,{$selected:u===e.path,onClick:t=>h(e,I(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):P(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?(0,V.jsx)(z,{place:t,size:15}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,V.jsxs)(Y,{children:[(0,V.jsx)(`strong`,{children:t?.name||e.name}),(0,V.jsx)(K,{children:p(e)})]})]},e.path)})})}function On({panel:e}){let n=m(),{places:r,editing:i,settings:a,selectedPath:o,readOnly:c,pickCard:l,onOpen:u,openCardMenu:d,setIconEditor:f,isPlaceIconOpen:p,setPlaceIcon:h,placeRename:_,setPlaceRename:v,renamePlaceName:y,placeDrop:b,addPlace:x,removePlace:S}=U(),C=ot(e,r,a),w=(t,r)=>d(t,r,!0,c?void 0:[{label:n(`remove_from_quick_access`),icon:(0,V.jsx)(s,{size:14}),onSelect:()=>void S(e,r)}]);return!i&&C.length===0?(0,V.jsx)(X,{children:n(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,V.jsxs)(rn,{children:[C.map(r=>(0,V.jsxs)(an,{$plain:i,$selected:o===r.path,...b(e,r.path),onClick:e=>{!i&&!l(r.path,!0)&&u(r.path,I(e))},onDoubleClick:()=>!i&&u(r.path,!1),onContextMenu:e=>vn({editing:i})&&w(e,r.path),title:r.path,children:[i&&(0,V.jsx)(hn,{onClick:t=>{t.stopPropagation(),S(e,r.path)},title:n(`remove_from_quick_access`),type:`button`,children:(0,V.jsx)(s,{size:11})}),(0,V.jsxs)(pn,{children:[i?(0,V.jsx)(mn,{onClick:e=>{e.stopPropagation(),f(p(r.path)?null:{kind:`place`,id:r.path})},onPointerDown:e=>e.stopPropagation(),title:n(`change_icon`),type:`button`,children:(0,V.jsx)(W,{children:(0,V.jsx)(z,{place:r})})}):(0,V.jsx)(W,{children:(0,V.jsx)(z,{place:r})}),p(r.path)&&(0,V.jsx)(tt,{onPick:e=>void h(r.path,e),value:a?.placeIcons?.[r.path]??r.icon})]}),(0,V.jsxs)(G,{children:[_?.path===r.path?(0,V.jsx)(`strong`,{children:(0,V.jsx)(Vt,{onCancel:()=>v(null),onChange:e=>v({path:r.path,name:e}),onCommit:()=>void y(r.path,_?.name??``),value:_?.name??``})}):(0,V.jsxs)(`strong`,{children:[r.name,i&&(0,V.jsx)(gn,{onClick:e=>{e.stopPropagation(),f(null),v({path:r.path,name:r.name})},title:n(`rename_folder`),type:`button`,children:(0,V.jsx)(t,{size:11})})]}),(0,V.jsx)(K,{children:r.path})]})]},r.path)),i&&(0,V.jsxs)(on,{onClick:()=>void x(e),title:n(`pin_a_folder_here`),type:`button`,children:[(0,V.jsx)(W,{children:(0,V.jsx)(g,{size:15})}),(0,V.jsxs)(G,{children:[(0,V.jsx)(`strong`,{children:n(`add_folder`)}),(0,V.jsx)(K,{children:n(`pin_a_directory_here`)})]})]})]}):(0,V.jsxs)(q,{children:[C.map(r=>(0,V.jsxs)(J,{$selected:o===r.path,...b(e,r.path),onClick:e=>{!i&&!l(r.path,!0)&&u(r.path,I(e))},onDoubleClick:()=>!i&&u(r.path,!1),onContextMenu:e=>vn({editing:i})&&w(e,r.path),title:r.path,type:`button`,children:[(0,V.jsxs)(pn,{children:[i?(0,V.jsx)(mn,{onClick:e=>{e.stopPropagation(),f(p(r.path)?null:{kind:`place`,id:r.path})},onPointerDown:e=>e.stopPropagation(),title:n(`change_icon`),type:`button`,children:(0,V.jsx)(z,{place:r,size:15})}):(0,V.jsx)(z,{place:r,size:15}),p(r.path)&&(0,V.jsx)(tt,{onPick:e=>void h(r.path,e),value:a?.placeIcons?.[r.path]??r.icon})]}),(0,V.jsxs)(Y,{children:[_?.path===r.path?(0,V.jsx)(`strong`,{children:(0,V.jsx)(Vt,{onCancel:()=>v(null),onChange:e=>v({path:r.path,name:e}),onCommit:()=>void y(r.path,_?.name??``),value:_?.name??``})}):(0,V.jsxs)(`strong`,{children:[r.name,i&&(0,V.jsx)(gn,{onClick:e=>{e.stopPropagation(),f(null),v({path:r.path,name:r.name})},title:n(`rename_folder`),type:`button`,children:(0,V.jsx)(t,{size:11})})]}),(0,V.jsx)(K,{children:r.path})]}),i&&(0,V.jsx)(hn,{$inline:!0,onClick:t=>{t.stopPropagation(),S(e,r.path)},title:n(`remove_from_quick_access`),type:`button`,children:(0,V.jsx)(s,{size:11})})]},r.path)),i&&(0,V.jsxs)(on,{$row:!0,onClick:()=>void x(e),title:n(`pin_a_folder_here`),type:`button`,children:[(0,V.jsx)(g,{size:15}),(0,V.jsxs)(Y,{children:[(0,V.jsx)(`strong`,{children:n(`add_folder`)}),(0,V.jsx)(K,{children:n(`pin_a_directory_here`)})]})]})]})}function kn({panel:e}){let t=m(),n=Te(),{recent:r,recentLimit:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c}=U();if(r.length===0)return(0,V.jsx)(X,{children:t(`files_and_folders_you_open_show_up_here`)});let l=r.slice(0,i);return e.view===`grid`?(0,V.jsx)(rn,{children:l.map(e=>{let t=R(n,e.path);return(0,V.jsxs)(an,{$plain:!1,$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,I(t)):P(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):P(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,children:[(0,V.jsx)(W,{children:t&&n.useIcons?(0,V.jsx)(z,{place:t,size:18}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,V.jsxs)(G,{children:[(0,V.jsx)(`strong`,{children:t?.name||e.name}),(0,V.jsx)(K,{children:e.path})]})]},e.path)})}):(0,V.jsx)(q,{children:l.map(e=>{let t=R(n,e.path);return(0,V.jsxs)(J,{$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,I(t)):P(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):P(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?(0,V.jsx)(z,{place:t,size:15}):(0,V.jsx)(L,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,V.jsxs)(Y,{children:[(0,V.jsx)(`strong`,{children:t?.name||e.name}),(0,V.jsx)(K,{children:e.path})]})]},e.path)})})}function An(){let e=m(),{onOpen:t,platform:n}=U(),[r,a]=(0,B.useState)([]),[o,s]=(0,B.useState)(null),[c,l]=(0,B.useState)(``),[u,d]=(0,B.useState)(null);(0,B.useEffect)(()=>{if(f.available)return we().then(a,()=>void 0),f.on(e=>{e.type===`share.peers`&&Ce().then(a,()=>void 0)})},[]);let p=async e=>{s(e.id);try{await xe(e.host,e.port)}finally{s(null)}},h=async()=>{let e=c.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){s(`manual`);try{await xe(n,r)}finally{s(null)}}};return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(jn,{children:[(0,V.jsxs)(Mn,{children:[(0,V.jsx)(Nn,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&h()},placeholder:e(`address_e_g_192_168_1_20_45701`),value:c}),(0,V.jsx)(Rn,{disabled:o!==null||!c.includes(`:`),onClick:()=>void h(),type:`button`,children:e(o===`manual`?`pairing`:`pair_by_address`)})]}),r.length===0&&(0,V.jsx)(X,{children:e(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),r.map(n=>(0,V.jsxs)(Pn,{children:[(0,V.jsxs)(Fn,{children:[(0,V.jsx)(i,{size:14}),(0,V.jsx)(In,{title:n.host,children:n.name}),(0,V.jsx)(Ln,{$online:n.online,filled:!0,padding:`1px 7px`,size:9.5,children:n.paired?n.online?e(`paired`):e(`offline`):e(`not_paired`)}),!n.paired&&n.online&&(0,V.jsx)(Rn,{disabled:o===n.id,onClick:()=>void p(n),type:`button`,children:o===n.id?e(`pairing`):e(`pair`)})]}),n.paired&&n.shares.length===0&&(0,V.jsx)(K,{children:e(`no_folders_are_shared_with_the_app_on_this_device`)}),n.shares.map(e=>(0,V.jsxs)(J,{onClick:r=>t(k(n.id,e.id),I(r)),onContextMenu:t=>{t.preventDefault(),t.stopPropagation(),d({x:t.clientX,y:t.clientY,location:k(n.id,e.id)})},title:`${n.name} · ${e.name}`,type:`button`,children:[(0,V.jsx)(i,{size:14}),(0,V.jsxs)(Y,{children:[(0,V.jsx)(`strong`,{children:e.name}),(0,V.jsx)(K,{children:n.name})]}),(0,V.jsx)(x,{size:12})]},e.id))]},n.id))]}),u&&(0,V.jsx)(pe,{items:bn(e,{path:u.location,isDirectory:!0,local:!1,platform:n,onOpen:()=>t(u.location,!1),onOpenInNewTab:()=>t(u.location,!0)}),onClose:()=>d(null),x:u.x,y:u.y})]})}var jn=C.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,Mn=C.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Nn=C.input`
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
`,Pn=C.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${p}
`,Fn=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,In=C.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ln=C(je)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,Rn=C.button`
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
`;function zn({panel:e}){let t=m(),{drives:n,selectedPath:r,pickCard:i,onOpen:a,openCardMenu:o}=U(),s=e.kind,c=n.filter(e=>e.kind===s);return c.length===0?(0,V.jsx)(X,{children:t(s===`network`?`no_network_locations_are_available`:s===`cloud`?`no_cloud_locations_are_available`:`no_wsl_distributions_are_available`)}):e.view===`grid`?(0,V.jsx)(rn,{children:c.map(e=>(0,V.jsx)(an,{$plain:!1,$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,I(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,children:(0,V.jsxs)(ln,{children:[(0,V.jsx)(W,{children:(0,V.jsx)(Bt,{drive:e,size:18})}),(0,V.jsxs)(G,{children:[(0,V.jsx)(`strong`,{children:N(e)}),(0,V.jsx)(dn,{children:zt(e)})]})]})},e.name))}):(0,V.jsx)(q,{children:c.map(e=>(0,V.jsx)(J,{$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,I(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,type:`button`,children:(0,V.jsxs)(ln,{children:[(0,V.jsx)(Bt,{drive:e,size:18}),(0,V.jsxs)(Y,{children:[(0,V.jsx)(`strong`,{children:N(e)}),(0,V.jsx)(dn,{children:zt(e)})]})]})},e.name))})}function Bn(e){try{let e=globalThis.crypto?.randomUUID?.();if(e)return e}catch{}return`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Vn(e){return e.trim().toLowerCase().endsWith(`.pub`)}function Hn(e){let t=e.trim().replace(/[\\/]+$/,``);return t.split(/[\\/]/).filter(Boolean).at(-1)??t}function Un(e){let t=e.trim().replace(/[\\/]+$/,``);return/^[a-zA-Z]:[\\/]/.test(t)||t.startsWith(`\\\\`)||t.startsWith(`//`)?t.replace(/\//g,`\\`).toLowerCase():t}function Wn(e,t,n){let r=new Set(n.map(e=>e.id)),i=new Map(t.filter(e=>!r.has(e.id)).map(e=>[e.id,e.path]));if(i.size===0)return null;let a=!1,o=e.map(e=>!e.keyId||!i.has(e.keyId)?e:(a=!0,{...e,keyId:null,keyPath:i.get(e.keyId)??e.keyPath}));return a?o:null}var Gn=M(),Kn=[{value:`password`,label:`authentication_password`},{value:`key`,label:`authentication_private_key`}],qn=[{value:`builtin`,label:`ssh_client_builtin`},{value:`system`,label:`ssh_client_system`}];function Jn({connection:e,keys:t,onSaveKeys:n,onCancel:r,onSave:i}){let a=m(),o=(0,B.useRef)(null),s=(0,B.useRef)(e?.id??Bn(`ssh`)),c=`__legacy__`,[l,u]=(0,B.useState)(e?.name??``),[d,f]=(0,B.useState)(e?.host??``),[p,h]=(0,B.useState)(String(e?.port??22)),[g,_]=(0,B.useState)(e?.username??``),[v,y]=(0,B.useState)(e?.client===`system`?`system`:`builtin`),[b,x]=(0,B.useState)(e?.auth===`key`?`key`:`password`),[S,C]=(0,B.useState)(()=>e?.keyId??(e?.keyPath?c:``)),[w,T]=(0,B.useState)(()=>[...t]),[ee,E]=(0,B.useState)(e?.defaultPath??``),[D,te]=(0,B.useState)(!1),[ne,O]=(0,B.useState)(!1),k=t.map(e=>`${e.id} ${e.name} ${e.path}`).join(``);(0,B.useEffect)(()=>{T([...t])},[k]),ce({onCancel:()=>{D||r()},initialFocus:o,stopOtherKeys:!1});let A=d.trim(),j=g.trim(),M=p.trim(),N=/^\d+$/.test(M)?Number(M):NaN,re=Number.isInteger(N)&&N>=1&&N<=65535,ie=v===`system`,ae=w.find(e=>e.id===S),oe=!ie&&b===`key`&&S.length>0&&S!==c&&!ae,se=S===c&&!!e?.keyPath,P=ae?.path??(se?e?.keyPath??``:``),le=!ie&&b===`key`&&Vn(P),ue=A.length>0&&(ie||j.length>0)&&re&&!le&&!oe&&!ne&&!D,de=async()=>{if(!ue)return;let t=ee.trim(),n={id:s.current,name:l.trim()||(j?`${j}@${A}`:A),host:A,port:N,username:j,auth:b,keyPath:b===`key`&&se&&e?.keyPath?.trim()||null,keyId:b===`key`&&ae?ae.id:null,defaultPath:t||null,client:v};te(!0);try{await i(n)}catch{}finally{te(!1)}},fe=e=>{e.key===`Enter`&&(e.preventDefault(),de())},pe=async()=>{let r=await ve();if(!r)return;if(Vn(r)){await F(a(`ssh_public_key_selected`));return}let i=r.trim(),o=Un(i),s=w.find(e=>Un(e.path)===o);if(s){C(s.id);return}let l={id:Bn(`key`),name:Hn(i),path:i},u=[...w,l];T(u),C(l.id),O(!0);try{await n(u)}catch{T([...t]),C(e?.keyId??(e?.keyPath?c:``))}finally{O(!1)}},me=[{value:``,label:a(`ssh_key_automatic`)},...e?.keyPath&&!e.keyId?[{value:c,label:Hn(e.keyPath),title:e.keyPath}]:[],...oe?[{value:S,label:a(`ssh_key_missing`)}]:[],...w.map(e=>({value:e.id,label:e.name||Hn(e.path),title:e.path}))];return(0,Gn.createPortal)((0,V.jsx)(Fe,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!D&&r()},children:(0,V.jsxs)(Yn,{"aria-modal":`true`,role:`dialog`,children:[(0,V.jsx)(Xn,{children:a(e?`edit_connection`:`add_connection`)}),(0,V.jsxs)(Z,{children:[(0,V.jsx)(Q,{children:a(`name`)}),(0,V.jsx)(Zn,{onChange:e=>u(e.target.value),onKeyDown:fe,value:l})]}),(0,V.jsxs)(Z,{children:[(0,V.jsx)(Q,{children:a(`ssh_client`)}),(0,V.jsx)(Me,{onChange:e=>y(e===`system`?`system`:`builtin`),options:qn.map(e=>({value:e.value,label:a(e.label)})),value:v,width:236,zIndex:3700})]}),ie&&(0,V.jsx)(tr,{children:a(`ssh_system_help`)}),(0,V.jsxs)(Z,{children:[(0,V.jsx)(Q,{children:a(`host`)}),(0,V.jsx)(Zn,{onChange:e=>f(e.target.value),onKeyDown:fe,ref:o,spellCheck:!1,value:d})]}),(0,V.jsxs)(Z,{children:[(0,V.jsx)(Q,{children:a(`port`)}),(0,V.jsx)(Qn,{inputMode:`numeric`,onChange:e=>h(e.target.value),onKeyDown:fe,value:p})]}),!re&&(0,V.jsx)(er,{children:a(`port_invalid`)}),(0,V.jsxs)(Z,{children:[(0,V.jsx)(Q,{children:a(`username`)}),(0,V.jsx)(Zn,{onChange:e=>_(e.target.value),onKeyDown:fe,spellCheck:!1,value:g})]}),!ie&&(0,V.jsxs)(Z,{children:[(0,V.jsx)(Q,{children:a(`authentication`)}),(0,V.jsx)(Me,{onChange:e=>x(e===`key`?`key`:`password`),options:Kn.map(e=>({value:e.value,label:a(e.label)})),value:b,width:236,zIndex:3700})]}),!ie&&b===`key`&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(Z,{children:[(0,V.jsx)(Q,{children:a(`private_key_path`)}),(0,V.jsxs)($n,{children:[(0,V.jsx)(Me,{onChange:e=>C(e),options:me,value:S,width:236,zIndex:3700}),(0,V.jsx)(ir,{disabled:ne,onClick:()=>void pe(),type:`button`,children:a(`add_key`)})]})]}),le?(0,V.jsx)(er,{children:a(`ssh_public_key_selected`)}):oe?(0,V.jsx)(er,{children:a(`ssh_key_missing`)}):ae?(0,V.jsx)(tr,{children:ae.path}):se?(0,V.jsx)(tr,{children:a(`ssh_existing_key_path`,{path:e?.keyPath??``})}):(0,V.jsx)(tr,{children:a(`private_key_help`)})]}),(0,V.jsxs)(Z,{children:[(0,V.jsx)(Q,{children:a(`default_remote_folder`)}),(0,V.jsx)(Zn,{onChange:e=>E(e.target.value),onKeyDown:fe,placeholder:a(`default_remote_folder_hint`),spellCheck:!1,value:ee})]}),(0,V.jsxs)(nr,{children:[(0,V.jsx)(rr,{disabled:D,onClick:r,type:`button`,children:a(`cancel`)}),(0,V.jsx)(ar,{disabled:!ue,onClick:()=>void de(),type:`button`,children:a(`save`)})]})]})}),document.body)}var Yn=C(Pe)`
    width: min(510px, 100%);
    padding: 18px;
`,Xn=C(Ne)`
    margin: 0 0 18px;
`,Z=C.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,Q=C.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Zn=C(Le)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Qn=C(Zn)`
    flex: 0 0 110px;
`,$n=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 0;
`,er=C.div`
    margin: -8px 0 12px 124px;
    color: #fca5a5;
    font-size: 10px;
    line-height: 1.45;
`,tr=C.div`
    margin: -8px 0 12px 124px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.45;
`,nr=C(Ie)`
    margin-top: 20px;
`,rr=C(b)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,ir=C(rr)`
    flex-shrink: 0;
`,ar=C(h)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function or({panel:e}){let n=m(),{settings:r,save:i,editing:a,onOpen:o}=U(),l=r?.sshConnections??[],[u,d]=(0,B.useState)([]),[p,h]=(0,B.useState)(null),[_,v]=(0,B.useState)(null),[y,b]=(0,B.useState)(null),[x,S]=(0,B.useState)(null),C=(0,B.useCallback)(()=>{f.available&&Ee().then(d,()=>void 0)},[]);(0,B.useEffect)(()=>{if(f.available)return C(),f.on(e=>{e.type===`ssh.changed`&&C()})},[C]);let w=new Map(u.map(e=>[e.id,e])),T=async(e,t)=>{if(!(a||p!==null)){h(e.id);try{let r=await yt(e,n);r&&(C(),o(r,t))}finally{h(null)}}},ee=async e=>{try{d(await Oe(e.id))}catch{C()}},E=async e=>{try{d(await De(e.id))}catch{C()}},D=async e=>{let t=r?.sshConnections??[],n=t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?e:t):[...t,e];await i({sshConnections:n}),b(null)},te=async e=>{let t=Wn(r?.sshConnections??[],r?.sshKeys??[],e);await i(t?{sshKeys:e,sshConnections:t}:{sshKeys:e})},ne=async()=>{let e=x;if(!e)return;S(null);let t=(r?.sshConnections??[]).filter(t=>t.id!==e.id);try{await i({sshConnections:t})}catch{return}w.get(e.id)?.connected&&Oe(e.id).then(d,()=>C())},O=(e,t)=>{a||(e.preventDefault(),e.stopPropagation(),v({x:e.clientX,y:e.clientY,connection:t}))},k=e=>(0,V.jsxs)(ur,{children:[(0,V.jsx)(dr,{onClick:t=>{t.stopPropagation(),b({connection:e})},title:n(`edit`),type:`button`,children:(0,V.jsx)(t,{size:11})}),(0,V.jsx)(dr,{$danger:!0,onClick:t=>{t.stopPropagation(),S(e)},title:n(`delete`),type:`button`,children:(0,V.jsx)(s,{size:11})})]}),A=e=>{let t=p===e.id?`busy`:w.get(e.id)?.connected?`connected`:`disconnected`;return(0,V.jsx)(fr,{$state:t,filled:!0,padding:`1px 7px`,size:9.5,children:n(t===`busy`?`connecting`:t===`connected`?`connected`:`disconnected`)})},j=(0,V.jsxs)(cr,{$row:e.view===`list`,onClick:()=>b({connection:null}),title:n(`add_connection`),type:`button`,children:[e.view===`list`?(0,V.jsx)(g,{size:15}):(0,V.jsx)(W,{children:(0,V.jsx)(g,{size:15})}),e.view===`list`?(0,V.jsx)(Y,{children:(0,V.jsx)(`strong`,{children:n(`add_connection`)})}):(0,V.jsx)(G,{children:(0,V.jsx)(`strong`,{children:n(`add_connection`)})})]}),M=[];if(_){let e=_.connection,t=w.get(e.id)?.connected??!1;M.push({label:n(`connect`),onSelect:()=>void T(e,!1),disabled:p!==null}),t&&M.push({label:n(`disconnect`),onSelect:()=>void ee(e)}),M.push({label:n(`edit`),onSelect:()=>b({connection:e}),separatorBefore:!0},{label:n(`forget_host_key`),onSelect:()=>void E(e)},{label:n(`delete`),onSelect:()=>S(e),danger:!0,separatorBefore:!0})}let N=(0,V.jsxs)(V.Fragment,{children:[y&&(0,V.jsx)(Jn,{connection:y.connection,keys:r?.sshKeys??[],onSaveKeys:te,onCancel:()=>b(null),onSave:D},y.connection?.id??`new`),(0,V.jsx)(ue,{confirmLabel:n(`delete`),danger:!0,message:x?n(`delete_connection_question`,{name:mt(x)}):``,onCancel:()=>S(null),onConfirm:()=>void ne(),open:x!==null,title:n(`delete_connection`)}),_&&(0,V.jsx)(pe,{items:M,onClose:()=>v(null),x:_.x,y:_.y})]});return l.length===0?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(X,{children:n(`no_ssh_connections_yet`)}),(0,V.jsx)(lr,{children:j}),N]}):e.view===`grid`?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(rn,{children:[l.map(e=>{let t=mt(e),n=pt(e);return(0,V.jsx)(an,{$plain:a,onClick:t=>{a||T(e,I(t))},onContextMenu:t=>{a||O(t,e)},title:n,children:(0,V.jsxs)(ln,{children:[(0,V.jsx)(W,{children:(0,V.jsx)(c,{size:18})}),(0,V.jsxs)(sr,{children:[(0,V.jsx)(`strong`,{children:t}),(0,V.jsx)(dn,{children:n})]}),a?k(e):A(e)]})},e.id)}),a&&j]}),N]}):(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(q,{children:[l.map(e=>{let t=mt(e),n=pt(e);return(0,V.jsxs)(J,{onClick:t=>{a||T(e,I(t))},onContextMenu:t=>{a||O(t,e)},title:n,type:`button`,children:[(0,V.jsx)(c,{size:15}),(0,V.jsxs)(Y,{children:[(0,V.jsx)(`strong`,{children:t}),(0,V.jsx)(K,{children:n})]}),a?k(e):A(e)]},e.id)}),a&&j]}),N]})}var sr=C(G)`
    flex: 1;
    overflow: hidden;

    strong {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`,cr=C(on)`
    width: 100%;
`,lr=C.div`
    margin-top: 8px;
`,ur=C.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    margin-left: auto;
`,dr=C.button`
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
`,fr=C(je)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$state:e})=>e===`connected`?`rgba(var(--accent-rgb), 0.14)`:e===`busy`?`rgba(251, 191, 36, 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$state:e})=>e===`connected`?`var(--accent-primary)`:e===`busy`?`#fcd34d`:`var(--text-muted)`};
`;function pr({keys:e,onCancel:t,onSave:n}){let r=m(),i=(0,B.useRef)(null),[a,o]=(0,B.useState)(()=>e.map(e=>({...e}))),[c,l]=(0,B.useState)(!1);ce({onCancel:()=>{c||t()},initialFocus:i,stopOtherKeys:!1});let u=async()=>{let e=await ve();if(!e)return;if(Vn(e)){await F(r(`ssh_public_key_selected`));return}let t=e.trim(),n=Un(t);a.some(e=>Un(e.path)===n)||o(e=>[...e,{id:Bn(`key`),name:Hn(t),path:t}])},d=(e,t)=>{o(n=>n.map(n=>n.id===e?{...n,name:t}:n))},f=e=>{o(t=>t.filter(t=>t.id!==e))},p=async()=>{if(!c){l(!0);try{await n(a.map(e=>({...e,name:e.name.trim()||Hn(e.path)})))}catch{}finally{l(!1)}}};return(0,Gn.createPortal)((0,V.jsx)(Fe,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!c&&t()},children:(0,V.jsxs)(mr,{"aria-modal":`true`,role:`dialog`,children:[(0,V.jsx)(hr,{children:r(`manage_ssh_keys`)}),(0,V.jsx)(gr,{children:r(`ssh_keys_note`)}),a.length===0?(0,V.jsx)(_r,{children:r(`no_ssh_keys_yet`)}):(0,V.jsx)(vr,{children:a.map(e=>(0,V.jsxs)(yr,{children:[(0,V.jsx)(br,{"aria-label":r(`name`),onChange:t=>d(e.id,t.target.value),spellCheck:!1,value:e.name}),(0,V.jsx)(xr,{title:e.path,children:e.path}),(0,V.jsx)(Sr,{onClick:()=>f(e.id),title:r(`remove`),type:`button`,children:(0,V.jsx)(s,{size:10})})]},e.id))}),(0,V.jsx)(Cr,{children:(0,V.jsxs)(b,{onClick:()=>void u(),type:`button`,children:[(0,V.jsx)(g,{size:12}),r(`add_key`)]})}),(0,V.jsxs)(wr,{children:[(0,V.jsx)(Tr,{disabled:c,onClick:t,type:`button`,children:r(`cancel`)}),(0,V.jsx)(Er,{disabled:c,onClick:()=>void p(),ref:i,type:`button`,children:r(`save`)})]})]})}),document.body)}var mr=C(Pe)`
    width: min(580px, 100%);
    padding: 18px;
`,hr=C(Ne)`
    margin: 0 0 8px;
`,gr=C.p`
    margin: 0 0 14px;
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,_r=C.p`
    margin: 0 0 6px;
    padding: 14px 12px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    color: var(--text-secondary);
    font-size: 11px;
    line-height: 1.5;
`,vr=C.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-height: 260px;
    overflow-y: auto;
`,yr=C.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,br=C(Le)`
    flex: 0 0 150px;
    height: 28px;
    padding: 0 7px;
    font-size: 11px;
`,xr=C.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sr=C.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: rgba(239, 68, 68, 0.14);
        color: #f87171;
    }
`,Cr=C.div`
    margin-top: 10px;
`,wr=C(Ie)`
    margin-top: 16px;
`,Tr=C(b)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;
`,Er=C(h)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;
`;function Dr(){let e=m(),{onRecentCleared:t}=U();return(0,V.jsx)(Kt,{onClick:()=>void le().then(t),title:e(`clear`),type:`button`,children:e(`clear`)})}function Or(){let e=m(),{onHistoryChanged:t}=U();return(0,V.jsx)(Kt,{onClick:()=>void oe().then(()=>t?.()),title:e(`clear_the_frequent_list`),type:`button`,children:e(`clear`)})}function kr({panel:e}){let t=m(),{homePath:n,onOpen:r}=U();return(0,V.jsx)(Kt,{onClick:()=>r(e.path??n),title:t(`open_folder`),type:`button`,children:t(`open`)})}function Ar(){let e=m(),{settings:t,save:n}=U(),[r,i]=(0,B.useState)(!1),[a,o]=(0,B.useState)(!1),s=async e=>{t&&(await n({sshConnections:[...t.sshConnections??[],e]}),i(!1))},c=async e=>{if(!t)return;let r=Wn(t.sshConnections??[],t.sshKeys??[],e);await n(r?{sshKeys:e,sshConnections:r}:{sshKeys:e})};return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Kt,{onClick:()=>o(!0),title:e(`manage_ssh_keys`),type:`button`,children:e(`manage_ssh_keys`)}),(0,V.jsx)(Kt,{onClick:()=>i(!0),title:e(`add_connection`),type:`button`,children:e(`add_connection`)}),r&&(0,V.jsx)(Jn,{connection:null,keys:t?.sshKeys??[],onSaveKeys:c,onCancel:()=>i(!1),onSave:s}),a&&(0,V.jsx)(pr,{keys:t?.sshKeys??[],onCancel:()=>o(!1),onSave:async e=>{await c(e),o(!1)}})]})}var jr=(0,B.createContext)(null);function $(){let e=(0,B.useContext)(jr);if(!e)throw Error(`Sidebar panel components must be rendered inside Sidebar.`);return e}var Mr=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function Nr(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{Mr(t)&&e(t)}}}function Pr(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}var Fr=C.aside`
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

    &:not(:hover):not(:focus-within) ${()=>Wr} {
        display: none;
    }

    &:hover ${()=>Ur},
    &:focus-within ${()=>Ur} {
        opacity: 1;
    }
`,Ir=C.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Lr=C(Ir)`
    margin-top: auto;
`,Rr=C.div`
    display: flex;
    flex-direction: column;
`,zr=C.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Fr}:hover ${Rr}:hover > &,
    ${Fr}:focus-within ${Rr}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Br=C.div`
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
`,Vr=C.button`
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
`,Hr=C.span`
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
`,Ur=C.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wr=C.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Gr=C.span`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,Kr=C.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,qr=C.span`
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
`,Jr=C(Ur)`
    flex: 1;
`,Yr=C.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Xr=C.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zr=C.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    opacity: 0.85;
    transition: color 130ms ease;
`,Qr=C(Wr)`
    color: inherit;
    opacity: 0.78;
`;function $r({children:e}){return(0,V.jsx)(Vr,{as:`div`,$active:!1,children:(0,V.jsx)(Ur,{children:e})})}function ei({path:e,name:t,isDirectory:n=!1,active:r=!1,trackActive:i=!1,label:a,icon:o,title:s,onActivate:c,onPathMenu:l}){let u=Te(),d=R(u,e),f=o??(d&&u.useIcons?(0,V.jsx)(z,{place:d}):(0,V.jsx)(L,{isDirectory:n,name:t,path:e,size:18}));return(0,V.jsxs)(Vr,{$active:r,"data-sidebar-active":i&&r?`true`:void 0,onClick:c,...Nr(l),title:s??e,type:`button`,children:[f,(0,V.jsx)(Ur,{children:a??(d?.name||t)})]})}function ti({drive:e,active:t,trackActive:n=!1,showUsage:r=!1,onActivate:i,onPathMenu:a}){let o=Rt(e),s=o&&e.totalSize>0?1-e.freeSpace/e.totalSize:0,c=Math.round(Math.min(Math.max(s,0),1)*100),l=j(s),u=r&&o;return(0,V.jsxs)(Vr,{$active:t,"data-sidebar-active":n&&t?`true`:void 0,onClick:i,...Nr(a),title:e.name,type:`button`,children:[u&&(0,V.jsx)(Gr,{"aria-hidden":`true`,children:(0,V.jsx)(Kr,{style:{width:`${c}%`,background:l}})}),(0,V.jsxs)(qr,{children:[(0,V.jsx)(Bt,{drive:e}),(0,V.jsxs)(Jr,{children:[(0,V.jsxs)(Yr,{children:[(0,V.jsx)(Xr,{children:N(e)}),u&&(0,V.jsxs)(Zr,{$ink:D(s),children:[c,`%`]})]}),(0,V.jsx)(Qr,{children:u?`${te(e.freeSpace)} free`:zt(e)})]})]})]})}function ni(){let{drives:e,currentPath:t,showFiles:n,onNavigate:r,openPathMenu:i}=$();return(0,V.jsx)(V.Fragment,{children:e.map(e=>(0,V.jsx)(ti,{drive:e,active:n&&E(t,e.name),showUsage:!0,onActivate:t=>r(e.name,I(t)),onPathMenu:t=>i(t,e.name,!0,{favorite:!1,onOpen:()=>r(e.name,!1),onOpenInNewTab:()=>r(e.name,!0)})},e.name))})}function ri(){let e=m(),{settings:t,onNavigate:n,openPathMenu:r}=$(),i=t?.favorites??[];return i.length===0?(0,V.jsx)($r,{children:e(`no_favorites_yet`)}):(0,V.jsx)(V.Fragment,{children:i.map(e=>(0,V.jsx)(ei,{path:e.path,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.path,I(t)):void P(e.path),onPathMenu:t=>r(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?n(e.path,!1):void P(e.path),onOpenInNewTab:e.isDirectory?()=>n(e.path,!0):void 0})},e.path))})}var ii=10,ai=40;function oi({panel:e}){let{homePath:t,onNavigate:n,openPathMenu:r}=$(),i=e.path||t,[a,o]=(0,B.useState)(null);(0,B.useEffect)(()=>{i&&(o(null),se(i,!1).then(o,()=>o(null)))},[i]),(0,B.useEffect)(()=>{if(i&&f.available)return A(`fs.changed`,e=>{typeof e?.path==`string`&&E(e.path,i)&&se(i,!1,!1,0,void 0,void 0,!0).then(o,()=>void 0)})},[i]);let s=a?.entries??[],c=s.filter(e=>e.isDirectory).slice(0,ii),l=s.filter(e=>!e.isDirectory).slice(0,ai),u=e=>{let t=()=>e.isDirectory?n(e.fullPath,!1):void P(e.fullPath);return(0,V.jsx)(ei,{path:e.fullPath,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.fullPath,I(t)):void P(e.fullPath),onPathMenu:i=>r(i,e.fullPath,e.isDirectory,{onOpen:t,onOpenInNewTab:e.isDirectory?()=>n(e.fullPath,!0):void 0})},e.fullPath)};return(0,V.jsxs)(V.Fragment,{children:[c.map(u),l.map(u)]})}function si(){let e=m(),{historyVersion:t,onNavigate:n,openPathMenu:r}=$(),[i,a]=(0,B.useState)(null);return(0,B.useEffect)(()=>{re().then(a,()=>a([]))},[t]),(0,V.jsx)(V.Fragment,{children:(i??[]).slice(0,15).map(t=>(0,V.jsx)(ei,{path:t.path,name:t.name,isDirectory:t.isDirectory,title:O(e,t.count,`k_1_visit_path`,`count_visits_path`,{path:t.path}),onActivate:e=>t.isDirectory?n(t.path,I(e)):void P(t.path),onPathMenu:e=>r(e,t.path,t.isDirectory,{onOpen:()=>t.isDirectory?n(t.path,!1):void P(t.path),onOpenInNewTab:t.isDirectory?()=>n(t.path,!0):void 0})},t.path))})}function ci({panel:e}){let{places:t,settings:n,currentPath:r,showFiles:i,onNavigate:a,openPathMenu:o,removeQuickPlace:s,onSettingsChanged:c}=$();return(0,V.jsx)(V.Fragment,{children:ot(e,t,n).map(t=>{let n=i&&E(r,t.path);return(0,V.jsx)(ei,{path:t.path,name:t.name,label:t.name,icon:(0,V.jsx)(z,{place:t}),isDirectory:!0,active:n,trackActive:!0,onActivate:e=>a(t.path,I(e)),onPathMenu:n=>o(n,t.path,!0,{onOpen:()=>a(t.path,!1),onOpenInNewTab:()=>a(t.path,!0),remove:c?{label:`remove_from_quick_access`,onSelect:()=>s(e,t.path)}:void 0})},t.path)})})}function li(){let{recent:e,recentLimit:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=$();return(0,V.jsx)(V.Fragment,{children:e.slice(0,t).map(e=>{let t=r&&E(n,e.path);return(0,V.jsx)(ei,{path:e.path,name:e.name,isDirectory:e.isDirectory,active:t,onActivate:t=>e.isDirectory?i(e.path,I(t)):void P(e.path),onPathMenu:t=>a(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?i(e.path,!1):void P(e.path),onOpenInNewTab:e.isDirectory?()=>i(e.path,!0):void 0})},e.path)})})}function ui(){let e=m(),{onNavigate:t,openPathMenu:n}=$(),[r,a]=(0,B.useState)(null);(0,B.useEffect)(()=>{Ce().then(a,()=>a([]))},[]),(0,B.useEffect)(()=>f.on(e=>{e.type===`share.peers`&&Ce().then(a,()=>void 0)}),[]);let o=(r??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return o.length===0?(0,V.jsx)($r,{children:e(`nothing_is_shared_yet`)}):(0,V.jsx)(V.Fragment,{children:o.map(({peer:e,share:r})=>(0,V.jsxs)(Vr,{$active:!1,onClick:n=>t(k(e.id,r.id),I(n)),...Nr(i=>n(i,k(e.id,r.id),!0,{local:!1,favorite:!1,onOpen:()=>t(k(e.id,r.id),!1),onOpenInNewTab:()=>t(k(e.id,r.id),!0)})),title:`${e.name} · ${r.name}`,type:`button`,children:[(0,V.jsx)(i,{size:16}),(0,V.jsxs)(Ur,{children:[r.name,(0,V.jsx)(Wr,{children:e.name})]})]},`${e.id}:${r.id}`))})}function di({panel:e}){let{drives:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=$();return(0,V.jsx)(V.Fragment,{children:t.filter(t=>t.kind===e.kind).map(e=>(0,V.jsx)(ti,{drive:e,active:r&&E(n,e.name),trackActive:!0,onActivate:t=>i(e.name,I(t)),onPathMenu:t=>a(t,e.name,!0,{favorite:!1,onOpen:()=>i(e.name,!1),onOpenInNewTab:()=>i(e.name,!0)})},e.name))})}function fi(){let e=m(),{settings:t,onNavigate:n}=$(),[r,i]=(0,B.useState)(null),a=t?.sshConnections??[];if(a.length===0)return(0,V.jsx)($r,{children:e(`no_ssh_connections_yet`)});let o=async(t,a)=>{if(r===null){i(t.id);try{let r=await yt(t,e);r&&n(r,a)}finally{i(null)}}};return(0,V.jsx)(V.Fragment,{children:a.map(t=>{let n=mt(t),i=pt(t);return(0,V.jsxs)(Vr,{$active:!1,onClick:e=>void o(t,I(e)),title:`${n} · ${i}`,type:`button`,children:[(0,V.jsx)(c,{size:16}),(0,V.jsxs)(Ur,{children:[n,(0,V.jsx)(Wr,{children:r===t.id?e(`connecting`):i})]})]},t.id)})})}var pi={quick:{icon:y,overviewBody:On,sidebarBody:ci},recent:{icon:o,overviewBody:kn,overviewActions:Dr,sidebarBody:li},frequent:{icon:T,overviewBody:Dn,overviewActions:Or,sidebarBody:si},drives:{icon:l,overviewBody:_n,sidebarBody:ni},folder:{icon:y,overviewBody:Sn,overviewActions:kr,sidebarBody:oi},share:{icon:i,overviewBody:An,sidebarBody:ui},favorites:{icon:v,overviewBody:xn,sidebarBody:ri},network:{icon:x,overviewBody:zn,sidebarBody:di},cloud:{icon:w,overviewBody:zn,sidebarBody:di},wsl:{icon:c,overviewBody:zn,sidebarBody:di},ssh:{icon:c,overviewBody:or,overviewActions:Ar,sidebarBody:fi}},mi=Object.fromEntries(St.map(e=>[e,{kind:e,...H[e],...pi[e]}]));function hi(e){return mi[e]??mi.folder}Tt.map(e=>mi[e]);function gi(e){return At(e).map(e=>mi[e])}function _i({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=ae(n);if(r)return(0,V.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?be[e.icon]:void 0;if(i)return(0,V.jsx)(V.Fragment,{children:i(t)});let a=hi(e.kind).icon;return(0,V.jsx)(a,{size:t})}export{Zt as A,ut as B,pn as C,Yt as D,Jt as E,Rt as F,Ft as I,Ot as L,nn as M,Wt as N,Xt as O,U as P,Dt as R,$t as S,mn as T,lt as V,yn as _,Lr as a,Qt as b,Vr as c,Rr as d,zr as f,bn as g,jr as h,Fr as i,tn as j,fn as k,Ur as l,Nr as m,gi as n,Hr as o,Pr as p,hi as r,Br as s,_i as t,Ir as u,qt as v,Gt as w,en as x,Kt as y,Et as z};